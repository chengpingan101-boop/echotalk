'use strict';
const $=id=>document.getElementById(id)
const paths={
 head:'M3 15v-3a9 9 0 0 1 18 0v3 M3 14a2 2 0 0 1 2-2h2v9H5a2 2 0 0 1-2-2z M21 14a2 2 0 0 0-2-2h-2v9h2a2 2 0 0 0 2-2z',
 library:'M3 4v16M7 4v16M11 5v15M15 4l5 15',
 star:'M12 2l3.1 6.4 7 1-5.1 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-5 7-1Z',
 plus:'M5 12h14M12 5v14',close:'M6 6l12 12M6 18 18 6',
 settings:'M10 2h4l.7 2.5 2 .9 2.4-1.2 2.2 3.6-1.9 2v4.3l1.9 2-2.2 3.7-2.5-1.2-2 .9L14 22h-4l-.7-2.5-2-.9-2.5 1.2-2.1-3.7 1.9-2v-4.3l-1.9-2 2.1-3.6 2.5 1.2 2-.9z M15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0',
 wave:'M3 10v4m4.5-8v12M12 3v18m4.5-14v10M21 10v4',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2M12 17h.01',
 play:'M6 4.6Q6 3 7.5 3.8l12.2 7.3q1.5.9 0 1.8L7.5 20.2Q6 21 6 19.4Z',
 pause:'M6 4h3v16H6zM15 4h3v16h-3z',stop:'M5 5h14v14H5Z',
 volume:'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5',
 expand:'M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5',
 bulb:'M9 18h6m-5 3h4M9 15c0-2-4-3-4-7a7 7 0 1 1 14 0c0 4-4 5-4 7Z',
 prev:'M5 5v14M19 5 9 12l10 7Z',next:'M19 5v14M5 5l10 7-10 7Z',
 replay:'M4 4v6h6M4 10a8 8 0 1 1 .9 6',
 mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6',
 loop:'M17 2l4 4-4 4M21 6H7a4 4 0 0 0-4 4v2m4 10-4-4 4-4m-4 4h14a4 4 0 0 0 4-4v-2',
 list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
 check:'M4 12l5 5 11-11',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 folder:'M2 6a2 2 0 0 1 2-2h6l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z'
}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path '+(['play','pause','prev','next','stop'].includes(k)?'fill="currentColor" ':'')+'d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i))
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pad=n=>String(n).padStart(2,'0')
const clock=n=>Math.floor(n/60)+':'+pad(Math.floor(n%60))
const cafe={title:'在咖啡店点单',id:'cafe',type:'日常口语',rows:["Could I get a latte, please?","Can I have that with oat milk?","I'll go with a medium.","Could you make it a little less sweet?","What do you recommend?","That sounds really good.","I'll have one of those as well.","Could you warm it up for me?","That's all for today, thanks.","Can I get it to go?","Do you take credit cards?","Thanks! Have a great day!"].map((en,i)=>({en,zh:[
'请给我一杯拿铁，好吗？','可以帮我换成燕麦奶吗？','我要中杯的。','可以做得稍微少甜一点吗？','你有什么推荐吗？','听起来很不错。','那个也给我来一个。','能帮我加热一下吗？','今天就这些，谢谢。','可以帮我打包带走吗？','你们收信用卡吗？','谢谢！祝你今天过得愉快！'][i],tip:[
'把 Could I 连起来读。latte /ˈlɑːteɪ/ 的重音在第一音节，please 结尾发 /z/，声带要振动。',
'oat /oʊt/ 从圆唇元音滑向 /ʊ/。读 milk 时，舌尖先抵上齿龈，再用舌根收住 /k/。',
'I’ll /aɪl/ 只有一个音节。medium /ˈmiːdiəm/ 的重音在开头。',
'Could you 常连成 /kʊdʒə/。less sweet 中两个相邻的 /s/ 可以连成稍长的一声。',
'recommend /ˌrekəˈmend/ 重读最后的 mend，结尾要收住 /d/。',
'读 that 时舌尖轻触上下齿之间并振动声带。sounds 末尾是 /dz/。',
'one of 可以连成 /wʌnəv/。those 的开头是浊辅音 /ð/，结尾是 /z/。',
'把 warm it up 连成一组，上一词的尾辅音自然滑到下一词的元音上。',
'重读 all 和 today 的第二音节。thanks 开头的 /θ/ 要让气流从齿间通过。',
'get it 连读，to 可以弱读成 /tə/。重读最后的 go，句尾稍微上扬。',
'credit /ˈkredɪt/ 重读第一音节。cards 结尾 /dz/ 不要多加一个元音。',
'have a 可以连成 /hævə/。great 和 day 都包含双元音 /eɪ/。'][i]}))}
function pack(id,title,type,pairs){return {id,title,type,rows:pairs.map(([en,zh])=>({en,zh}))}}
const defaults=[cafe,pack('travel','在机场办理登机','旅行英语',[
['Where can I check in?','在哪里办理登机手续？'],['Could I have a window seat?','能给我一个靠窗的座位吗？'],['I only have a carry-on.','我只有一件随身行李。'],['Which gate should I go to?','我应该去哪个登机口？'],['Has the flight been delayed?','航班延误了吗？'],['What time does boarding start?','什么时候开始登机？'],['Where is the baggage claim area?','行李提取处在哪里？'],['I seem to have lost my bag.','我的包好像丢了。']]),pack('work','在会议中表达观点','职场英语',[
['Can I add something here?','我能补充一点吗？'],['Let me give you an example.','我来举个例子。'],['I see what you mean.','我明白你的意思。'],['Could you walk me through it?','能给我详细讲一下吗？'],['What if we try a different approach?','要不我们换个办法试试？'],["I'm not sure I agree.","我不太同意。"],['That works for me.','我觉得可以。'],["Let's pick this up tomorrow.",'我们明天接着讨论吧。']])]
const films=filmsFor(defaults)
const state={days:{},history:[],words:[],wrong:[],bookmarks:[],checks:[],reviewed:{},cc:0,engine:'basic',chats:{},id:'cafe',positions:{},stars:[],done:[],custom:[],shadow:true,translate:true,rate:1,gap:1,accent:'en-US'}
try{Object.assign(state,JSON.parse(localStorage.getItem('echo.1')||'{}'))}catch{}
let toastTimer
function toast(s){clearTimeout(toastTimer);$('toast').textContent=s;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,3000)}
function save(){try{localStorage.setItem('echo.1',JSON.stringify(state))}catch{toast('浏览器存储空间不足，本次进度只能临时保留。')}}
const all=()=>films.concat(units,state.custom)
let lesson=all().find(l=>l.id===state.id)||films.at(-1), index=state.positions[lesson.id]||0
const row=()=>lesson.rows[index], key=(i=index)=>lesson.id+':'+i
let loop=false,synthetic=false,rec=null,url=null,player=null,ready=false,playing=false,serial=0,timer,watch,finished,utter
const track=new Audio()
function pressed(id,val){$(id).setAttribute('aria-pressed',String(val))}
function progress(){
 const n=lesson.rows.filter((r,i)=>state.done.includes(key(i))).length
 $('done').style.width=n/lesson.rows.length*100+'%';$('ratio').textContent=n+' / '+lesson.rows.length
}
function renderList(){
 const list=$('sentences'),old=list.scrollTop
 list.innerHTML=lesson.rows.map((r,i)=>'<button class="row '+(i===index?'current':'')+'" data-n="'+i+'" aria-current="'+(i===index)+'"><span class="num">'+(i===index?icon('wave'):state.done.includes(key(i))?'<span class="completed">'+icon('check')+'</span>':pad(i+1))+'</span><span class="copy" lang="en">'+esc(r.en)+(state.translate&&r.zh?'<span lang="zh">'+esc(r.zh)+'</span>':'')+'</span>'+(state.stars.includes(key(i))?icon('star'):'')+'</button>').join('')
 list.scrollTop=old
 const item=list.children[index],offset=item.getBoundingClientRect().top-list.getBoundingClientRect().top
 if(offset<0||offset+item.offsetHeight>list.clientHeight)list.scrollTop+=offset-10
 $('fav').classList.toggle('selected',state.stars.includes(key()))
 pressed('fav',state.stars.includes(key()));progress()
}
function phrase(status=[]){
 let n=0
 $('phrase').innerHTML=row().en.split(/([a-z0-9]+(?:['’][a-z0-9]+)*)/gi).map((w,i)=>i%2?'<span class="word '+(status[n++]||'')+'" tabindex="0" role="button" title="听单词发音">'+esc(w)+'</span>':esc(w)).join('')
 $('translation').textContent=state.translate?row().zh||'':''
}
function setLesson(l,i=state.positions[l.id]||0){
 stop();lesson=l;synthetic=false;ready=false
 if(player?.destroy)player.destroy()
 player=null;$('youtube').replaceChildren()
 $('title').textContent=l.title
 $('level').hidden=!l.level;$('level').textContent=(l.level||'')+' '+(levelsZH[levels.indexOf(l.level)]||'')
 $('meta').innerHTML=icon('folder')+esc(l.type)+'<em></em>'+l.rows.length+' 句<em></em>'+(l.film?'视频示范':l.video?'YouTube 原声':'合成语音')
 setupFilm(l)
 $('count').textContent=l.rows.length
 $('translate').hidden=!l.rows.some(r=>r.zh)
 $('cover').classList.toggle('generic',l.id!=='cafe')
 $('cover').hidden=!!l.video||!!l.film;$('youtube').hidden=!l.video;$('ytbar').hidden=!l.video
 $('voice').textContent='切换合成语音'
 $('clip').hidden=false;$('ytSpeed').hidden=false
 if(l.video)loadYT()
 choose(i)
}
function choose(i,play=false){
 if(i<0||i>=lesson.rows.length)return
 stop();index=i;state.id=lesson.id;state.positions[lesson.id]=i;save()
 $('prev').disabled=!i;$('next').disabled=i===lesson.rows.length-1
 $('which').innerHTML=pad(i+1)+' <span>/ '+pad(lesson.rows.length)+'</span>'
 $('feedback').hidden=true;$('feedback').replaceChildren();$('advice').hidden=true;pressed('hint',false)
 if(url){URL.revokeObjectURL(url);url=null}
 if(lesson.id==='cafe')track.src='cafe'+index+'.wav'
 pressed('translate',state.translate);pressed('mode',state.shadow)
 $('clip').textContent='播放本句 '+clock(row().start||0)
 rateLabel();seekDisplay(0);phrase();renderList();syncStudio()
 if(play)listen()
}
function stop(){
 serial++;stopFilm();clearTimeout(timer);clearInterval(watch);finished=null
 if(rec)endMic(true)
 track.onended=null;track.onerror=null;track.pause()
 if(utter){speechSynthesis.cancel();utter=null}
 if(ready)player?.pauseVideo?.()
 $('feedback').querySelector('audio')?.pause()
 showPlaying(false);$('status').textContent=''
}
function showPlaying(v){playing=v;$('big').hidden=v;$('play').innerHTML=icon(v?'pause':'play');$('clip').textContent=v?'暂停':'播放本句 '+clock(row()?.start||0)}
function seekDisplay(value){
 const duration=lesson.id==='cafe'?3.2:Math.max(1,Core.words(row().en).length*.42)
 $('progress').value=value*1000;$('progress').style.setProperty('--p',value*100+'%')
 $('progress').disabled=lesson.id!=='cafe';$('time').textContent=clock(value*duration)+' / '+clock(duration)
}
track.ontimeupdate=()=>{if(lesson.id==='cafe')seekDisplay(Math.min(1,track.currentTime/3.2))}
function rateLabel(){$('filmRate').textContent=state.rate+'×';$('speed').textContent=$('ytSpeed').textContent=state.rate===1?'1.0×':state.rate+'×'}
function changeRate(){
 let rates=[.5,.75,1,1.25,1.5]
 state.rate=rates[(rates.indexOf(state.rate)+1)%rates.length]
 rateLabel();save();track.playbackRate=state.rate;$('movie').playbackRate=state.rate
 if(ready)player.setPlaybackRate(state.rate)
 if(utter)listen()
}
function speak(t,done,speed=state.rate){
 if(!window.speechSynthesis){stop();toast('此浏览器不支持朗读，请使用 Chrome 或 Edge。');return}
 const u=utter=new SpeechSynthesisUtterance(t)
 u.lang=state.accent;u.rate=speed;u.volume=track.muted?0:1
 u.voice=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-')===state.accent)||null
 u.onend=()=>{if(utter===u){utter=null;done()}}
 u.onerror=()=>{if(utter===u){utter=null;stop();toast('朗读失败，请检查浏览器的英语语音包。')}}
 speechSynthesis.speak(u)
}
function listen(after=null,resume=false){
 stop();const id=serial
 showPlaying(true)
 function done(){
 if(id!==serial)return
 clearInterval(watch);showPlaying(false);finished=null;activity('listen',lesson,index)
 if(after)after()
 else if(loop){$('status').textContent='单句循环中 · 点击循环按钮停止';timer=setTimeout(()=>listen(),state.gap*1000)}
 }
 if(lesson.film&&!filmBroken){playClip(done,id)}else if(lesson.id==='cafe'){
 if(!resume||track.ended)track.currentTime=0
 track.playbackRate=state.rate;track.onended=done
 track.play().catch(()=>{if(id===serial)speak(row().en,done)})
 }else if(lesson.video&&!synthetic){
 if(!ready){stop();toast('视频尚未就绪，可先切换合成语音。');return}
 const {start,end}=row()
 finished=done
 player.loadVideoById({videoId:lesson.video,startSeconds:start,endSeconds:end})
 player.setPlaybackRate(state.rate)
 let began=false
 watch=setInterval(()=>{
 if(id!==serial)return
 const pos=player.getCurrentTime()
 if(player.getPlayerState()===1&&pos>=start-.6&&pos<end)began=true
 if(began&&pos>=end-.03){player.pauseVideo();done()}
 },60)
 timer=setTimeout(()=>{if(!began&&playing){stop();toast('未能起播，请在视频内点播放或切换合成语音。')}},12000)
 }else{
 let now=performance.now()
 watch=setInterval(()=>seekDisplay(Math.min(.98,(performance.now()-now)*state.rate/(Math.max(1,Core.words(row().en).length*.42)*1000))),80)
 speak(row().en,()=>{seekDisplay(1);done()})
 }
}
function loadYT(){
 const video=lesson.video
 $('youtube').innerHTML='<div id="yt"></div>'
 function setup(){
 if(video!==lesson.video||!$('yt'))return
 player=new YT.Player('yt',{videoId:video,playerVars:{playsinline:1,origin:location.origin},events:{
 onReady:e=>{if(e.target===player)ready=true},
 onStateChange:e=>{if(e.target===player&&e.data===0&&finished)finished()},
 onError:e=>{if(e.target===player){stop();toast('这个视频暂时无法嵌入，可切换合成语音练习。')}}
 }})
 }
 if(window.YT?.Player)setup()
 else{
 window.onYouTubeIframeAPIReady=setup
 if(!$('ytapi')){
 const s=document.createElement('script');s.id='ytapi';s.src='https://www.youtube.com/iframe_api'
 s.onerror=()=>{s.remove();toast('YouTube 未能加载，可切换合成语音。')}
 document.head.append(s)
 }}
}

const tips={
 'could':'/kʊd/ 嘴唇略圆，元音要短，字母 l 不发音。',
 'latte':'/ˈlɑːteɪ/ 张嘴放松，重读第一音节，结尾由 /e/ 滑向 /ɪ/。',
 'please':'/pliːz/ 一口气读出 pl，拉长 /iː/，最后用浊音 /z/ 收尾。',
 'milk':'/mɪlk/ 元音短促，最后舌根抬起发 /k/。',
 'get':'/ɡet/ 舌根起音，结尾用舌尖抵住上齿龈。',
 'a':'弱读为 /ə/，下巴放松，一带而过。','i':'/aɪ/ 从开口滑向小口。',
 'with':'舌尖轻放在上下门牙之间，让气流通过，不要读成 /s/。',
 'thanks':'/θæŋks/ 舌尖轻触齿间送气，再把舌根抬起发 /ŋ/。',
 'that':'/ðæt/ 舌尖轻触上下门牙，同时振动声带。',
 'would':'/wʊd/ 先收圆双唇，字母 l 不发音。',
 'can':'单独读 /kæn/，非重读时常弱读成 /kən/。',
 'you':'/juː/ 从 /j/ 滑向圆唇的长元音。'
}
function tip(word=''){
 const w=word.toLowerCase()
 if(tips[w]||coaching[w])return tips[w]||coaching[w]
 if(/^th/.test(w))return '注意 th 的发音，舌尖轻触上下门牙，留缝让气流通过。'
 if(/^r/.test(w))return '发开头的 /r/ 时，舌尖抬起但不要碰到上颚，双唇略圆。'
 if(/^v/.test(w))return '用上齿轻触下唇发 /v/，让声带振动。'
 if(/ing$/.test(w))return '注意 -ing 的尾音 /ŋ/，舌根抬起，不要多加一个 /ɡ/。'
 return row().tip||coaching[row().focus]||'点击英文单词听慢速示范。先模仿重读音节，再把相邻的词连起来读，最后对照自己的录音。'
}
function coach(word){
 stop();$('advice').hidden=false;pressed('hint',true)
 wordDetail(word)
 speak(word,()=>{},.72)
}
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition
function micButton(on){
 $('record').classList.toggle('hot',on)
 $('record').innerHTML=on?icon('stop')+'结束跟读':icon('mic')+'开始跟读'
}
function endMic(abort=false){
 const r=rec;if(!r)return
 if(abort){r.abort=true;rec=null}
 if(r.finishing){if(abort){r.asr?.abort();r.stream?.getTracks().forEach(t=>t.stop());micButton(false)}return}
 r.finishing=true;clearTimeout(r.timeout);clearInterval(r.count)
 if(!abort)$('status').textContent='正在整理录音…'
 if(r.asr){try{if(abort)r.asr.abort();else r.asr.stop()}catch{}}
 if(r.media?.state==='recording')r.media.stop()
 else r.audioDone=true
 r.stream?.getTracks().forEach(t=>t.stop())
 if(!abort){
 r.show()
 setTimeout(()=>{if(rec===r){r.asrDone=true;r.show()}},2200)
 }else micButton(false)
}
async function showRhythm(blob,box){
 const Context=window.OfflineAudioContext||window.webkitOfflineAudioContext
 if(!Context)return
 const ref=lesson.film?row().ref:null,rate=state.rate
 async function analyze(buffer){
 const ctx=new Context(1,1,24000)
 const data=await ctx.decodeAudioData(buffer)
 const samples=data.getChannelData(0),value=Core.rhythm(samples,data.sampleRate)
 if(value)value.tone=Core.ending(samples,data.sampleRate)
 return value
 }
 let mine
 try{mine=await analyze(await blob.arrayBuffer())}catch{return}
 if(!box.isConnected)return
 if(!mine){box.textContent='没有检测到清晰的声音起伏，请检查麦克风或换到更安静的环境。';return}
 recordProgress()
 if(!box.isConnected)return
 function meter(name,data,speed){
 const bars=data.peaks.map(v=>'<b style="height:'+Math.max(5,v)+'%"></b>').join('')
 const d=(data.duration/speed).toFixed(1)
 return '<div class="meter"><span>'+name+'</span><div aria-hidden="true">'+bars+'</div><span>'+d+' 秒</span></div>'
 }
 let message='每条图都从开口到收音，竖条越高，声音越响。'
 if(mine.pause>Math.max(.6,(ref?.pause||0)/rate+.28)){
 message='开口约 '+mine.pauseAt.toFixed(1)+' 秒后有一段约 '+mine.pause.toFixed(1)+' 秒的低音量间隔。回听这里，试着把同一意群内的词连起来。'
 }else if(ref){
 const ratio=mine.duration*rate/ref.duration
 if(ratio>1.22)message='比示范用时长。先慢练词组，再连成整句，注意弱读非重读词。'
 else if(ratio<.78)message='比示范用时短。听听有没有漏词或吞掉尾音，试着放慢一点。'
 else message='整句时长和示范接近。对比两条音量图，听听重读的位置是否相似。'
 }
 const pitch=mine.tone&&ref?.tone?('句尾音高估计 · 示范'+ref.tone+'，你的录音'+mine.tone+'。'+(mine.tone===ref.tone?'试着保持这个走向，连读整句。':'重听最后几个音节，模仿声音的高低变化。')+' 语调可随意图变化。'):'句尾音高信息不足，暂不比较语调。'
 box.innerHTML='<b>跟读节奏</b>'+(ref?meter('示范',ref,rate):'')+meter('我',mine,1)+'<p>'+message+'</p><p>'+pitch+'</p>'
}
function recordProgress(){
 if(!state.done.includes(key())){state.done.push(key());renderList()}
 state.reviewed[key()]=localDate()
 activity('record',lesson,index)
}
function report(r){
 const heard=r.heard.trim()
 const feedback=$('feedback');feedback.hidden=false
 const blob=r.parts.length?new Blob(r.parts,{type:r.parts[0].type}):null
 if(blob?.size)url=URL.createObjectURL(blob)
 let html=''
 if(heard&&Core.words(heard).length){
 const a=Core.match(row().en,heard)
 phrase(a.status)
 const words=Core.words(row().en)
 const missed=words.filter((w,i)=>a.status[i]==='miss'),retry=words.filter((w,i)=>a.status[i]==='retry')
 html='<strong>识别匹配度 '+a.score+'%</strong><div>听到的是 “'+esc(heard)+'”</div>'
 if(a.score===100)html+='<p>整句都识别到了。再听一次，比较重音和停顿。</p>'
 if(missed.length)html+='<div>可能漏读了 '+esc(missed.join(' · '))+'</div>'
 if(retry.length)html+='<div>建议重练 '+esc(retry.join(' · '))+'</div>'
 if(a.extra.length)html+='<div>额外识别到 '+esc(a.extra.join(' · '))+'</div>'
 const w=retry[0]||missed[0]
 if(w)html+='<p>'+esc(w)+' · '+esc(tip(w))+'</p>'
 html+='<div>点击上方单词听慢读。匹配度仅反映识别文本与原句的接近程度。</div>'
 }else{
 html='<strong>'+(url?'已录音，暂时没有逐词反馈':'没有收到语音')+'</strong><p>'+(state.engine==='basic'?'基础模式只分析节奏。点击上方识别设置，可选择本地英语识别。':r.failure?esc(r.failure):!Recognition&&state.engine==='browser'?'浏览器不支持语音识别，请使用新版 Chrome。':r.error==='network'?'浏览器语音服务连接失败，请检查网络。':r.error==='not-allowed'?'请允许浏览器使用语音识别。':'请靠近麦克风，等到提示后再读一遍。')+'</p><p>'+esc(tip())+'</p>'
 }
 feedback.innerHTML=html;analysisFeedback(r,feedback)
 if(url){
 const audio=document.createElement('audio'),box=document.createElement('div')
 audio.controls=true;audio.src=url;audio.setAttribute('aria-label','我的跟读录音')
 audio.onplay=()=>{if(playing||rec||loop||utter){loop=false;pressed('loop',false);stop();audio.play().catch(()=>{})}}
 box.className='rhythm';feedback.append('我的录音',audio,box)
 showRhythm(blob,box)
 }
 if(heard&&!url)recordProgress()
}
async function startMic(){
 stop();loop=false;pressed('loop',false);phrase()
 if(!navigator.mediaDevices?.getUserMedia){toast('需要 HTTPS 和支持录音的浏览器。');return}
 const useBrowser=state.engine==='browser'&&Recognition
 const r=rec={parts:[],heard:'',asrDone:!useBrowser,show(){
 if(rec!==r||r.abort||!r.finishing||!r.asrDone||!r.audioDone)return
 rec=null;micButton(false);$('status').textContent='';finishSpeech(r,serial)
 }}
 micButton(true)
 $('feedback').hidden=true;$('status').textContent='请允许麦克风访问…'
 try{
 const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})
 if(rec!==r||r.finishing){stream.getTracks().forEach(t=>t.stop());return}
 r.stream=stream
 }catch{
 if(rec===r){endMic(true);$('status').textContent='无法使用麦克风，请检查网站权限和输入设备。'}
 return
 }
 if(url){URL.revokeObjectURL(url);url=null}
 const begin=()=>{
 if(rec!==r||r.finishing)return
 clearTimeout(r.timeout)
 try{
 const m=r.media=new MediaRecorder(r.stream)
 m.ondataavailable=e=>{if(e.data.size)r.parts.push(e.data)}
 m.onstop=()=>{r.audioDone=true;r.show()};m.start()
 }catch{r.audioDone=true}
 if(useBrowser){
 try{
 const asr=r.asr=new Recognition()
 asr.lang=state.accent;asr.continuous=true;asr.interimResults=true
 asr.onresult=e=>{r.heard=Array.from(e.results,x=>x[0].transcript.trim()).join(' ')}
 asr.onerror=e=>{r.error=e.error}
 asr.onend=()=>{r.asrDone=true;r.show()}
 asr.start()
 }catch{r.asrDone=true}
 }
 if(r.audioDone&&r.asrDone){stop();$('status').textContent='浏览器不支持录音或识别，请使用新版 Chrome。';return}
 let remaining=Math.min(30,Math.max(8,Math.ceil(Core.words(row().en).length*.7+4)))
 const tick=()=>{$('status').textContent='正在录音 · '+remaining+' 秒后停止，读完可提前结束'}
 tick();r.count=setInterval(()=>{if(--remaining<=0)endMic();else tick()},1000)
 }
 if(state.shadow){
 if(lesson.film)movie.muted=false
 rec=null
 listen(()=>{
 if(rec!==r||r.finishing)return
 clearTimeout(r.timeout)
 $('status').textContent='准备跟读…';r.timeout=setTimeout(begin,state.gap*1000)
 })
 rec=r
 if(!playing){endMic(true);return}
 if(track.muted){track.muted=false;$('volume').innerHTML=icon('volume')}
 $('status').textContent='先听示范，看到录音提示后再开口'
 r.timeout=setTimeout(()=>{if(rec===r&&!r.media&&!r.asr){stop();toast('示范播放失败，请关闭影子跟读后直接录音。')}},45000)
 }else begin()
}
function record(){
 if(!rec){startMic();return}
 if(!rec.media&&!rec.asr){stop();return}
 endMic()
}
function togglePlay(){if(playing||rec)stop();else listen(null,true)}
$('play').onclick=$('big').onclick=$('clip').onclick=togglePlay
$('speed').onclick=$('ytSpeed').onclick=changeRate
$('expand').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('media').requestFullscreen()}catch{toast('此浏览器无法全屏，请尝试横屏。')}}
$('volume').onclick=()=>{track.muted=!track.muted;$('volume').innerHTML=icon(track.muted?'mute':'volume');if(utter)listen()}
$('progress').oninput=e=>{track.currentTime=3.2*e.target.value/1000;seekDisplay(e.target.value/1000)}
$('sentences').onclick=e=>{const el=e.target.closest('.row');if(el){choose(+el.dataset.n,true);if(innerWidth<=840)$('media').scrollIntoView({block:'start'})}}
$('prev').onclick=()=>choose(index-1,true);$('next').onclick=()=>choose(index+1,true)
$('loop').onclick=()=>{loop=!loop;pressed('loop',loop);if(loop)listen();else stop()}
$('replay').onclick=()=>listen()
$('record').onclick=record
$('mode').onclick=()=>{stop();state.shadow=!state.shadow;pressed('mode',state.shadow);save();toast(state.shadow?'先听示范，再自动开始录音':'点击开始跟读即可直接录音')}
$('translate').onclick=()=>{state.translate=!state.translate;pressed('translate',state.translate);$('translation').textContent=state.translate?row().zh||'':'';renderList();save()}
$('voice').onclick=()=>{
 stop();synthetic=!synthetic;$('cover').hidden=!synthetic;$('youtube').hidden=synthetic
 $('voice').textContent=synthetic?'切换视频原声':'切换合成语音';$('clip').hidden=synthetic;$('ytSpeed').hidden=synthetic
 if(!synthetic&&!ready&&!player)loadYT()
}
$('phrase').onclick=e=>{if(e.target.matches('.word'))coach(e.target.textContent)}
$('hint').onclick=()=>{const el=$('advice');el.hidden=!el.hidden;el.textContent=tip();pressed('hint',!el.hidden)}
function star(k){if(state.stars.includes(k))state.stars=state.stars.filter(x=>x!==k);else state.stars.unshift(k);save();renderList()}
$('fav').onclick=()=>{star(key());toast(state.stars.includes(key())?'已添加到我的收藏':'已取消收藏')}


function modal(title,html){
 stop();$('dialogtitle').textContent=title;$('body').innerHTML=html
 if(!$('modal').open)$('modal').showModal()
}
const closeDialog=()=>$('modal').close()
$('close').onclick=closeDialog
$('modal').onclick=e=>{if(e.target===$('modal')&&e.target.getBoundingClientRect().left>e.clientX)closeDialog()}
$('home').onclick=$('practice').onclick=()=>{closeDialog();window.scrollTo({top:0,behavior:'smooth'})}
function collection(stars=false){
 const data=stars?state.stars.map(k=>{const [id,i]=k.split(':');return [all().find(l=>l.id===id),+i]}).filter(([l,i])=>l?.rows[i]):all().map(l=>[l])
 modal(stars?'我的收藏':'素材库',data.map(([l,i],j)=>'<div class="item"><button data-go="'+j+'">'+esc(stars?l.rows[i].en:l.title)+'<span>'+esc(stars?l.title+' · 第 '+(i+1)+' 句':l.type+' · '+l.rows.length+' 句 · '+(l.video?'视频原声':l.film?'视频示范':'合成语音'))+'</span></button>'+(stars||state.custom.includes(l)?'<button data-remove="'+j+'" class="icon" title="'+(stars?'取消收藏':'删除素材')+'">'+icon('close')+'</button>':'')+'</div>').join('')+(data.length?'':'<p>点击练习页上的星标，把想复习的句子收藏到这里。</p>')+(!stars?'<button class="green" id="more">导入新素材</button>':''))
 $('body').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{closeDialog();const [target,pos]=data[b.dataset.go];openLesson(target.id,pos)})
 $('body').querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
 const [l,i]=data[b.dataset.remove]
 if(stars)star(l.id+':'+i)
 else if(confirm('删除本机的「'+l.title+'」以及相关收藏和进度？')){
 state.custom=state.custom.filter(x=>x.id!==l.id)
 for(const k of ['stars','done'])state[k]=state[k].filter(v=>!v.startsWith(l.id+':'))
 delete state.positions[l.id]
 if(l===lesson){state.id='cafe';openLesson('cafe')}
 save()
 }
 collection(stars)
 })
 if($('more'))$('more').onclick=importer
}
$('library').onclick=()=>collection()
$('stars').onclick=()=>collection(true)
function importer(){
 modal('导入 YouTube 素材','<label>视频链接<input id="link" placeholder="https://www.youtube.com/watch?v=…" type="url"></label><p>在 YouTube 视频说明中打开“显示文字稿”，复制带时间戳的英文字幕，或选择本地字幕文件。请使用有权使用的内容。</p><a id="openYT" hidden target="_blank" rel="noopener noreferrer">打开视频，复制文字稿 ↗</a><label>英语文字稿或字幕<textarea id="script" rows="5" placeholder="0:00 Could you tell me a little about yourself?&#10;0:04 Sure, where should I start?"></textarea></label><input type="file" accept=".srt,.vtt,.txt" id="file"><label>素材名称<input id="name" maxlength="64" placeholder="选填，默认使用首句"></label><label><input type="checkbox" id="pick"> 只选常用表达，最多 30 句</label><p id="preview">不带时间戳的纯文本将使用英语合成语音。素材只保存在当前浏览器。</p><div id="error" role="alert"></div><button class="green" id="build">生成逐句练习</button>')
 let rows=[],timed=false
 function update(){
 $('error').textContent=''
 const text=$('script').value
 if(text.length>500000){rows=[];$('error').textContent='文字稿过长，请分段导入。';return}
 rows=Core.parse(text)
 if($('pick').checked)rows=Core.highlights(rows)
 timed=rows[0]?.start!=null
 $('preview').textContent='识别到 '+rows.length+' 句 · '+(timed&&$('link').value.trim()?'按时间戳播放视频原声，长字幕内分句的时间为估算值。':'使用英语合成语音。视频原声需要链接和带时间戳的字幕。')
 const id=Core.videoID($('link').value.trim())
 $('openYT').hidden=!id
 if(id)$('openYT').href='https://www.youtube.com/watch?v='+id
 }
 for(const k of ['script','pick','link'])$(k).oninput=update
 $('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 if(f.size>1500000){$('error').textContent='文件过大，请分段导入。';return}
 $('script').value=await f.text()
 if(!$('name').value)$('name').value=f.name.replace(/\.\w+$/,'').slice(0,64)
 update()
 }
 $('build').onclick=()=>{
 update()
 const link=$('link').value.trim(),id=Core.videoID(link)
 if($('error').textContent)return
 if(link&&!id){$('error').textContent='请检查 YouTube 链接是否完整。';return}
 if(!rows.length){$('error').textContent=$('pick').checked?'未筛选到常用表达，请取消勾选或更换文字稿。':'请粘贴英文文字稿，或选择 SRT、VTT、TXT 文件。';return}
 if(rows.length>1500){$('error').textContent='每次最多 1500 句，请分段导入或勾选只选常用表达。';return}
 const l={id:'local'+Date.now(),title:$('name').value.trim()||rows[0].en.slice(0,48),type:id?'YouTube 素材':'自选素材',video:timed?id:null,rows}
 state.custom.unshift(l);save();closeDialog();openLesson(l.id,0);toast('已生成 '+rows.length+' 句练习')
 }
}
$('add').onclick=importer
$('help').onclick=()=>modal('怎样练习影子跟读','<b>先听节奏，再跟着说</b><p>点击播放熟悉原句。打开单句循环，戴上耳机，落后示范约半拍，边听边模仿重音和语调。</p><b>录下自己的声音</b><p>点击“开始跟读”，先听一遍示范，看到录音提示后开口，读完点击“结束跟读”。关闭影子跟读开关可直接录音。</p><b>检查发音</b><p>点击英文单词听慢读，点击灯泡查看技巧。橙色下划线表示与识别结果不一致的词。识别匹配度不是音素分数，口音、环境和网络都会影响识别。</p><b>键盘快捷键</b><p>空格重听 · ← → 切换句子 · R 录音 · L 循环</p><p>建议使用新版 Chrome。录音不会上传到本站或 GitHub，浏览器的语音识别服务可能在线处理声音。</p>')
$('prefs').onclick=()=>{
 modal('练习设置','<label>播放速度<select id="rate">'+[.5,.75,1,1.25,1.5].map(v=>'<option value="'+v+'">'+v+'×</option>').join('')+'</select></label><label>循环与录音前的间隔<select id="gap">'+[.5,1,2,3,5].map(v=>'<option value="'+v+'">'+v+' 秒</option>').join('')+'</select></label><label>语音识别与合成口音<select id="accent"><option value="en-US">美式英语</option><option value="en-GB">英式英语</option></select></label><p>原声不随口音设置改变。录音只在本页临时保存，切换句子后清除。浏览器可能将声音交给在线语音服务识别。</p><button class="green" id="apply">保存设置</button>')
 for(const k of ['rate','gap','accent'])$(k).value=state[k]
 $('apply').onclick=()=>{state.rate=+$('rate').value;$('movie').playbackRate=state.rate;state.gap=+$('gap').value;state.accent=$('accent').value;rateLabel();save();closeDialog()}
}
document.addEventListener('keydown',e=>{
 if($('studio').hidden||$('modal').open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
 if(e.target.matches('.word')&&['Enter',' '].includes(e.key)){e.preventDefault();coach(e.target.textContent);return}
 if(e.target.matches('audio,input,textarea,select')||e.key===' '&&e.target.matches('button:focus-visible'))return
 const id={ArrowLeft:'prev',ArrowRight:'next',' ':'replay',r:'record',l:'loop'}[e.key]
 if(id){e.preventDefault();$(id).click()}
})
window.addEventListener('pagehide',stop)

