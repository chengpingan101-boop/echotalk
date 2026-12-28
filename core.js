'use strict';
const Core=(()=>{
function videoID(value){
 try{
 const url=new URL(/^https?:\/\//i.test(value)?value:'https://'+value)
 const host=url.hostname.replace(/^(www\.|m\.|music\.)/,'')
 const p=url.pathname.split('/')
 const id=host==='youtu.be'?p[1]:['youtube.com','youtube-nocookie.com'].includes(host)?(p[1]==='watch'?url.searchParams.get('v'):['embed','live','shorts'].includes(p[1])?p[2]:''):''
 return /^[a-zA-Z0-9_-]{11}$/.test(id||'')?id:null
 }catch{return null}
}
const words=t=>t.toLowerCase().replace(/’/g,"'").match(/[a-z0-9]+(?:'[a-z0-9]+)*/g)||[]
const seconds=s=>s.replace(',','.').split(':').reduce((a,v)=>a*60+Number(v),0)
function clean(t){return t.replace(/<[^>]*>|\[[^\]]{0,50}\]|♪/g,' ').replace(/&amp;/gi,'&').replace(/&(?:#39|apos);/gi,"'").replace(/&quot;/gi,'"').replace(/&nbsp;/gi,' ').replace(/\s+/g,' ').trim()}
function parse(text){
 const cues=[],out=[]
 let current
 for(let raw of text.replace(/\r/g,'').split('\n')){
 const line=raw.trim()
 if(!line||/^\d+$|^WEBVTT|^NOTE|^Kind:|^Language:/i.test(line))continue
 const m=line.match(/^\[?((?:\d+:)?\d{1,3}:\d\d(?:[,.]\d+)?)\]?(?:\s*-->\s*((?:\d+:)?\d+:\d\d(?:[,.]\d+)?).*)?\s*(.*)$/)
 if(m){current={start:seconds(m[1]),end:m[2]?seconds(m[2]):null,lines:[clean(m[3])]};cues.push(current)}
 else if(current)current.lines.push(clean(line))
 }
 function emit(en,start=null,end=null){if(words(en).length)out.push({en:en.trim(),start,end})}
 function pieces(t){return t.match(/[^.!?]+[.!?]*['"”]?/g)||[]}
 if(!cues.length){
 for(const l of text.split('\n'))for(const s of pieces(clean(l)))emit(s)
 }else{
 let pending='',from,until,prev=''
 function flush(){if(pending)emit(pending,from,until);pending=''}
 for(let i=0;i<cues.length;i++){
 let {start,end,lines}=cues[i]
 let t=lines.filter(Boolean).join(' ')
 if(prev&&t.startsWith(prev+' '))t=t.slice(prev.length).trim()
 prev=lines.filter(Boolean).at(-1)||''
 if(!words(t).length)continue
 const next=cues[i+1]?.start
 if(!end||end<=start)end=next>start?next:start+Math.max(2,words(t).length*.45)
 if(pending&&(start-until>1.3||end-from>9||words(pending+' '+t).length>18))flush()
 let cursor=start
 for(const sentence of pieces(t)){
 const s=sentence.trim()
 if(!s)continue
 if(!pending)from=cursor
 pending=(pending+' '+s).trim()
 cursor=Math.min(end,cursor+(end-start)*sentence.length/t.length)
 until=cursor
 if(/[.!?]['"”]?$/.test(s)||(!/[.!?]/.test(t)&&words(pending).length>=7))flush()
 }
 }
 flush()
 }
 const result=[]
 for(const row of out){
 let chunks=row.en.match(/(?:\S+\s*){1,22}/g)||[]
 for(const part of chunks){
 const fraction=row.start===null?0:(row.end-row.start)/row.en.length
 const a=row.start===null?null:row.start+fraction*row.en.indexOf(part)
 result.push({en:part.trim(),start:a,end:a===null?null:a+fraction*part.length})
 }
 }
 return result
}
function highlights(rows){
 const seen=new Set()
 const items=rows.map((r,i)=>{
 const len=words(r.en).length
 const key=words(r.en).join(' ')
 const useful=/\b(could|would|should|let's|how|what|why|think|need|feel|can|want|have to|if|mind|don't|really|mean|wonder)\b/i.test(r.en)
 const rank=(useful?4:0)+(/[.?!]$/.test(r.en)?3:0)+(len>=5&&len<=12?3:0)+(/^[A-Z]/.test(r.en)?1:0)
 const ok=!seen.has(key)&&len>=3&&len<=17
 seen.add(key)
 return {i,ok,rank}
 }).filter(x=>x.ok).sort((a,b)=>b.rank-a.rank).slice(0,Math.min(30,Math.max(3,Math.ceil(rows.length*.35))))
 return items.sort((a,b)=>a.i-b.i).map(x=>rows[x.i])
}
function match(en,spoken){
 const a=words(en),b=words(spoken),m=a.length,n=b.length
 const d=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i||j))
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
 d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+Number(a[i-1]!==b[j-1]))
 let i=m,j=n,status=[],extra=[]
 while(i||j){
 if(i&&j&&a[i-1]===b[j-1]){status[--i]='ok';j--}
 else if(i&&d[i][j]===d[i-1][j]+1)status[--i]='miss'
 else if(j&&d[i][j]===d[i][j-1]+1)extra.unshift(b[--j])
 else {status[--i]='retry';j--}
 }
 return {score:Math.max(0,Math.round(100*(1-d[m][n]/Math.max(m,1)))),status,extra}
}
return {parse,words,videoID,match,highlights}
})()
if(typeof module!=='undefined')module.exports=Core
