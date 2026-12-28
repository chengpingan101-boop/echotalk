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
// Estimate phrase boundaries using 20 ms RMS frames. Trim silence at both ends.
// The envelope is a relative loudness trace, not an estimate of pronunciation accuracy.
function rhythm(samples,sampleRate){
 const size=Math.round(sampleRate*.02)
 if(!size||samples.length<size*8)return null
 const frames=[]
 for(let i=0;i+size<=samples.length;i+=size){
 let energy=0
 for(let j=i;j<i+size;j++)energy+=samples[j]*samples[j]
 frames.push(Math.sqrt(energy/size))
 }
 const sorted=frames.slice().sort((a,b)=>a-b)
 const low=sorted[Math.floor(sorted.length*.08)],high=sorted[Math.floor(sorted.length*.95)]
 if(high<.002||high<low*2.25)return null
 const threshold=Math.max(.001,Math.min(high*.38,Math.max(low*2.7,high*.078)))
 let start=-1,last=-1,gap=0,gapStart=0
 for(let i=1;i<frames.length-1;i++){
 if(frames[i]<threshold||(frames[i-1]<threshold&&frames[i+1]<threshold))continue
 if(start<0)start=i
 if(last>=0&&i-last-1>gap){gap=i-last-1;gapStart=last+1-start}
 last=i
 }
 if(last-start<7)return null
 const trace=frames.slice(start,last+1)
 const peaks=Array.from({length:64},(_,i)=>{
 const region=trace.slice(Math.floor(i*trace.length/64),Math.ceil((i+1)*trace.length/64))
 return Math.min(100,Math.round(90*Math.sqrt(Math.max(0,Math.max(...region)-threshold*.45)/high)))
 })
 return {peaks,duration:trace.length*.02,pause:gap*.02,pauseAt:gapStart*.02}
}
// Estimate a phrase-final pitch trend only when both windows have periodic speech.
function ending(samples,rate){
 const votes=[0,.006,.012].map(shift=>toneWindow(samples.subarray(0,Math.max(0,samples.length-Math.round(shift*rate))),rate))
 return votes[0]&&votes.every(t=>t===votes[0])?votes[0]:null
}
function toneWindow(samples,rate){
 const stride=Math.max(1,Math.round(rate/8000)),hz=rate/stride
 const length=Math.round(hz*.04),hop=Math.round(hz*.02),periods=[]
 const lo=Math.floor(hz/380),hi=Math.ceil(hz/85)
 for(let pos=samples.length-1-length*stride;pos>=0;pos-=hop*stride){
 if(periods.length&&periods[0].pos-pos>rate*.68)break
 let sum=0
 for(let j=0;j<length;j++)sum+=samples[pos+j*stride]**2
 if(sum/length<.000035)continue
 let best=.72,lag=0
 for(let k=lo;k<=hi;k++){
 let num=0,den=0
 for(let j=0;j<length-k;j++){
 const x=samples[pos+j*stride],y=samples[pos+(j+k)*stride]
 num+=x*y;den+=x*x+y*y
 }
 const quality=2*num/den
 if(quality>best+.022){lag=k;best=quality}
 }
 if(lag)periods.push({pos,f:hz/lag})
 }
 if(periods.length<9)return null
 const median=values=>values.sort((a,b)=>a-b)[Math.floor(values.length/2)]
 const first=periods.filter(p=>periods[0].pos-p.pos>rate*.22)
 if(first.length<4)return null
 const change=12*Math.log2(median(periods.slice(0,4).map(p=>p.f))/median(first.slice(0,8).map(p=>p.f)))
 if(Math.abs(change)>9)return null
 if(Math.abs(change)>1.1&&Math.abs(change)<2.8)return null
 return change>=2.8?'上扬':change<= -2.8?'下降':'平稳'
}
return {parse,words,videoID,match,highlights,rhythm,ending}
})()
if(typeof module!=='undefined')module.exports=Core
