'use strict'
Object.assign(paths,{
 arrow:'M4 12h16m-7-7 7 7-7 7',right:'M9 5l7 7-7 7',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
 mark:'M6 3h12v18l-6-4-6 4z',chat:'M21 11a9 9 0 0 1-9 9c-1.5 0-3-.3-4-.9L3 21l1.5-5A9 9 0 1 1 21 11M8 11h.2m3.8 0h.2m3.8 0h.2',
 film:'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3M10 9l5 3-5 3Z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 local:'M12 2l8 3v7q0 6-8 10-8-4-8-10V5zM8 11l3 3 5-5',
 spark:'M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9M19 2v6m-3-3h6',
 fire:'M13 2q1 6-3 8-2-1-2-4C0 14 6 22 12 22S24 14 13 2z'
})
const movie=$('movie'),screenEl=$('screen'),studio=$('studio')
const getCourse=id=>all().find(l=>l.id===id)
const localDate=(offset=0)=>{const d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')}
function activity(type,l,i){
 const day=localDate()
 const d=state.days[day]??={listen:0,record:0,chat:0,study:0}
 d[type]=(d[type]||0)+1
 const item={id:l.id,i,type,time:Date.now()}
 if(state.history[0]?.id===l.id&&state.history[0].type===type)state.history.shift()
 state.history.unshift(item);state.history.length=Math.min(state.history.length,180);save()
}
function streak(){let n=0,start=state.days[localDate()]?0:1;while(state.days[localDate(-start-n)])n++;return n}
function flip(arr,t){const i=arr.indexOf(t);if(i<0)arr.unshift(t);else arr.splice(i,1);save()}
const saved=id=>state.bookmarks.includes(id)
const doneCount=l=>l.rows.filter((_,i)=>state.done.includes(l.id+':'+i)).length
const outOf=l=>state.checks.includes(l.id)?'已通过自测':doneCount(l)+' / '+l.rows.length+' 句'
const daily=()=>films[(Math.floor(Date.parse(localDate())/86400000)+1)%films.length]
let filmBroken=false,segment=null,frame,continuous=false,played=-1
function captions(){
 const r=row()
 $('cc').innerHTML=state.cc===2?'':esc(r.en)+(state.cc===0?`<span>${esc(r.zh||'')}</span>`:'')
 $('subMode').textContent=['双语字幕','英文字幕','隐藏字幕'][state.cc]
}
function stopFilm(){cancelAnimationFrame(frame);segment=null;continuous=false;movie.pause();$('loading').hidden=true}
function setupFilm(l){
 filmBroken=false;played=-1
 $('cinema').hidden=$('filmTools').hidden=!l.film
 $('bookmark').hidden=!l.film
 bookmarkLabel()
 if(!l.film){movie.removeAttribute('src');movie.removeAttribute('poster');movie.load();return}
 movie.poster='media/'+l.id+'.jpg'
 movie.src='media/'+l.id+'.mp4'
 movie.defaultPlaybackRate=movie.playbackRate=state.rate
}
function bookmarkLabel(){$('bookmark').innerHTML=icon('mark')+(saved(lesson.id)?'已收藏':'收藏视频');$('bookmark').classList.toggle('marked',saved(lesson.id))}
$('bookmark').onclick=()=>{flip(state.bookmarks,lesson.id);bookmarkLabel()}
function videoFailure(){
 if(!lesson.film||!movie.hasAttribute('src'))return
 stop();filmBroken=true;$('loading').hidden=false;$('loading').textContent='视频加载失败，点击重试。仍可点击重听使用备用朗读。'
}
movie.onerror=videoFailure
$('loading').onclick=()=>{if(filmBroken){setupFilm(lesson);choose(index)}}
movie.onwaiting=()=>{if(!filmBroken){$('loading').textContent='正在载入视频…';$('loading').hidden=false}}
movie.oncanplay=movie.onplaying=()=>{$('loading').hidden=true}
function syncStudio(){
 studio.classList.toggle('blind',lesson.skill==='听力')
 $('reveal').hidden=lesson.skill!=='听力'
 $('reveal').textContent='显示原文'
 if(lesson.film){movie.currentTime=row().start;captions()}
 privacyLabel();exercise()
}
$('reveal').onclick=()=>{$('reveal').textContent=studio.classList.toggle('blind')?'显示原文':'隐藏原文'}
function playClip(done,id){
 segment={id,done,idx:index}
 movie.currentTime=row().start;movie.playbackRate=state.rate
 movie.play().catch(e=>{if(id===serial&&e.name!=='AbortError')videoFailure()})
}
function updateTime(){
 if(!lesson.film||studio.hidden)return
 const now=movie.currentTime
 if(segment){
 if(now>=row().end-.035||movie.ended){
 const {id,done}=segment;segment=null;movie.pause();if(id===serial)done()
 }
 return
 }
 const i=lesson.rows.findIndex(r=>r.end>now)
 if(i>=0&&index!==i&&(continuous||movie.seeking)){
 index=i;state.positions[lesson.id]=i;save();$('prev').disabled=!i;$('next').disabled=i===lesson.rows.length-1
 $('which').innerHTML=pad(i+1)+' <span>/ '+pad(lesson.rows.length)+'</span>'
 $('feedback').hidden=$('advice').hidden=true;$('feedback').replaceChildren()
 if(url){URL.revokeObjectURL(url);url=null}
 pressed('hint',false);phrase();captions();renderList();exercise()
 }
 if(continuous&&played!==index&&now>=row().start+.75&&!movie.paused){
 played=index;activity('listen',lesson,index)
 }
}
function animate(){updateTime();if(!movie.paused)frame=requestAnimationFrame(animate)}
movie.onplay=()=>{
 if(!segment){
 if(rec)endMic(true)
 $('feedback').querySelector('audio')?.pause()
 if(utter){speechSynthesis.cancel();utter=null}
 clearTimeout(timer);continuous=true;loop=false;pressed('loop',false)
 }
 cancelAnimationFrame(frame);animate()
}
movie.onended=movie.ontimeupdate=movie.onseeking=updateTime
movie.onratechange=()=>{if(lesson.film&&[.5,.75,1,1.25,1.5].includes(movie.playbackRate)){$('filmRate').textContent=movie.playbackRate+'×'}}
$('part').onclick=()=>listen()
$('whole').onclick=()=>{stop();if(movie.ended||movie.currentTime>=lesson.duration-.05)movie.currentTime=0;movie.playbackRate=state.rate;movie.play().catch(videoFailure)}
$('filmRate').onclick=changeRate
$('subMode').onclick=()=>{state.cc=(state.cc+1)%3;captions();save()}
function wordDetail(word){
 const w=word.toLowerCase().replaceAll('’',"'")
 const paint=()=>{
 $('advice').innerHTML=`<b>${esc(word)}</b>　${esc(Object.hasOwn(dict,w)?dict[w]:'自选词暂无内置释义')} <button class="soft" id="saveWord">${state.words.includes(w)?'移出生词本':'加入生词本'}</button><p>${esc(tip(w))}</p>`
 $('saveWord').onclick=()=>{flip(state.words,w);paint()}
 }
 paint()
}
function privacyLabel(){
 $('privacy').innerHTML=`<button data-act="engine">${icon('local')}${{basic:'仅录音与节奏分析',browser:'浏览器语音识别 · 可能联网',local:'本地 AI 识别'}[state.engine]} · 切换识别方式</button>`
}
function engineMenu(){
 modal('语音识别设置',`<p>识别只用于提供词句参考。模型听错、背景音和口音都可能影响结果，当前不提供音素评分。</p>
 <label>选择识别方式<select id="selectAsr"><option value="basic">基础录音 · 节奏与回听</option><option value="local">本地 AI · Vosk 英语模型</option><option value="browser">浏览器识别 · 可能在线处理语音</option></select></label>
 <p id="asrHelp"></p><button id="asrSave" class="green">应用</button>`)
 const select=$('selectAsr');select.value=state.engine
 select.onchange=()=>{$('asrHelp').textContent={local:'首次使用下载约 41 MB 的美式英语模型，音频在本机处理。请等待下载完成。',basic:'仅在本机录音和计算节奏。对话使用文字输入。',browser:Recognition?'浏览器可能将音频发送至其在线识别服务。':'当前浏览器没有语音识别接口，请选本地 AI。'}[select.value]}
 select.onchange()
 $('asrSave').onclick=async()=>{
 const mode=select.value,button=$('asrSave')
 if(mode==='browser'&&!Recognition)return
 if(mode==='local'){
 button.textContent='正在准备英语模型…';select.disabled=button.disabled=true
 try{await Engine.load()}catch{$('asrHelp').textContent='模型加载失败。请检查网络与可用空间，或改用基础模式。';select.disabled=button.disabled=false;button.textContent='重试或应用';return}
 if(!select.isConnected||!$('modal').open)return
 }
 state.engine=mode;save();closeDialog();privacyLabel();if(page==='chat')chatPage();toast('设置已保存')
 }
}
async function finishSpeech(r,id){
 if(state.engine==='local'&&r.parts.length){
 $('status').textContent='正在本机识别英语…'
 try{r.heard=await Engine.transcribe(new Blob(r.parts,{type:r.parts[0].type}))}
 catch{r.failure='本地识别暂不可用，请检查模型加载情况。录音仍可回放。'}
 if(id!==serial)return
 $('status').textContent=''
 }
 report(r)
}
function analysisFeedback(r,box){
 studio.classList.remove('blind');$('reveal').textContent='隐藏原文'
 if(!r.heard||!Core.words(r.heard).length)return
 const a=Core.match(row().en,r.heard)
 if(a.score<100&&!state.wrong.includes(key()))state.wrong.unshift(key())
 if(a.score===100)state.wrong=state.wrong.filter(k=>k!==key())
 save()
 const div=document.createElement('section');div.className='correction'
 div.innerHTML=languageNotes(r.heard,lesson.type)+`<p>${state.engine==='local'?'Vosk 本地识别':'浏览器识别'} · 未启用音素分析，发音提示供模仿参考。</p>`
 box.append(div)
}
function exercise(){
 const l=lesson,idx=index
 const other=l.rows[(idx+1)%l.rows.length]
 const prompt=row().zh
 const listenOnly=l.skill==='听力'
 $('drill').innerHTML=`<h2>${icon('bulb')}${l.skill?l.skill+'练习':'学以致用'}</h2><p>${esc(l.tip||'先听一遍，合上字幕复述，再录下自己的版本。')}</p>`+
 (prompt&&other.zh&&other!==row()?`<div class="quiz"><button class="soft" id="quizAudio">${icon('volume')}听原句</button> ${listenOnly?'听完选择意思':'这句英语是什么意思？'}<div>${[row(),other].sort((a,b)=>a.en.localeCompare(b.en)).map(r=>`<button data-correct="${r===row()}">${esc(r.zh)}</button>`).join('')}</div><p id="answer" role="status"></p></div>`:'')+
 `<button class="textlink" data-scene="${topics.indexOf(l.type)<0?0:topics.indexOf(l.type)}">去情景对话中试一试 ${icon('arrow')}</button>`
 if(l.skill){
 const tasks={口语:'不看原文，用你自己的信息改写这句话，然后录下来。',听力:'先不看文字听两遍。第一遍听大意，第二遍找动作和时间。',发音:'先慢读，再恢复原速。回听时特别留意本课的音和停顿。',词汇:'点一个生词查看意思，再用这个词造一句新句子。',实用表达:'把自己想象成说话人。保留礼貌用语，换一个具体请求。',语法:'替换句中的主语或时间，留意动词形式是否需要一起改变。'}
 const prompt=document.createElement('p');prompt.className='prompt';prompt.textContent=tasks[l.skill]
 $('drill').querySelector('h2').after(prompt)
 }
 if(!$('quizAudio'))return
 $('quizAudio').onclick=()=>listen()
 $('drill').querySelectorAll('[data-correct]').forEach(b=>b.onclick=()=>{
 const ok=b.dataset.correct==='true'
 state.quiz??={}
 if(ok){
 studio.classList.remove('blind');$('reveal').textContent='隐藏原文'
 state.reviewed[key()]=localDate()
 state.quiz[key()]=true
 if(l.rows.every((r,i)=>state.quiz[key(i)])&&!state.checks.includes(l.id))state.checks.push(l.id)
 state.wrong=state.wrong.filter(k=>k!==key())
 }else{
 if(!state.wrong.includes(key()))state.wrong.unshift(key())
 delete state.reviewed[key()]
 delete state.quiz[key()]
 state.checks=state.checks.filter(id=>id!==l.id)
 }
 $('answer').textContent=ok?'理解正确，试着不看提示再说一次。':'再听一遍，留意关键词。已加入错题复习。'
 b.className=ok?'correct':'incorrect';activity('study',l,idx)
 })
}

let page='home',profileTab='历史',lastScene=0
const filters={videos:{q:'',level:'',type:'',length:''},courses:{q:'',level:'',type:'',skill:''}}
function navigate(h){
 if(location.hash==='#'+h)route()
 else location.hash=h
}
function openLesson(id,i){
 const l=getCourse(id);if(!l)return toast('找不到这节课')
 if(i!=null)state.positions[id]=i
 navigate('learn/'+id)
}
const titleBlock=(title,sub)=>`<div class="pageTitle"><h1>${title}</h1><p>${sub}</p></div>`
const rowLink=(title,sub,attr,ico='head')=>`<button class="entry" ${attr}><i>${icon(ico)}</i><div><b>${esc(title)}</b><span>${esc(sub)}</span></div>${icon('right')}</button>`
const chip=(id,label)=>`<button data-to="${id}" class="textlink">${label} ${icon('right')}</button>`
function card(l){
 return `<article class="filmCard"><button data-open="${l.id}" aria-label="学习${esc(l.title)}"><div class="photo"><img src="media/${l.id}.jpg" alt=""><span class="duration">${icon('play')}${clock(Math.round(l.duration))}</span></div><h3>${esc(l.title)}</h3><div class="desc"><b>${l.level}</b> ${l.type}英语 <em></em> ${l.rows.length} 句</div></button>
 <button data-book="${l.id}" aria-label="${saved(l.id)?'取消收藏':'收藏视频'}" aria-pressed="${saved(l.id)}">${icon('mark')}</button></article>`
}
function homePage(){
 const l=daily(),d=state.days[localDate()]||{},n=[d.listen,d.record,d.study||d.chat].filter(Boolean).length
 const last=getCourse(state.history.find(x=>x.type!=='chat')?.id)
 const spot=last?.film?last:films.at(-1)
 const due=[...new Set([...state.wrong,...state.done,...state.stars])].filter(k=>{
 const [id,i]=k.split(':')
 return getCourse(id)?.rows[i]&&(state.wrong.includes(k)||!state.reviewed[k]||state.reviewed[k]<=localDate(-3))
 })
 const step=(label,sub,attr,ico,ok)=>`<button class="goal" ${attr}><i>${icon(ico)}</i><div><b>${label}</b><span>${sub}</span></div>${ok?'<strong>'+icon('check')+'</strong>':icon('right')}</button>`
 screenEl.innerHTML=`<div class="topline"><div><h1>今天想练点什么？</h1><p>${last?'上次练到「'+esc(last.title)+'」':'从一段真实情景出发，听一句，说一句。'}</p></div><button class="streak" data-to="me">${icon('fire')} 连续学习 <b>${streak()}</b> 天</button></div>
 <div class="featured"><div class="hero" style="background-image:linear-gradient(90deg,rgba(9,25,24,.85),rgba(14,28,26,.44) 45%,transparent 85%),url(media/${spot.id}.jpg)">
 <div class="cap">${icon('head')} ${last?.film?'继续学习':'精选视频课程'}</div>
 <h2>${esc(spot.title)}</h2><p>${spot.level} ${levelsZH[levels.indexOf(spot.level)]}　 ·　 ${spot.type}英语　 ·　 ${spot.rows.length} 句</p>
 <button class="heroBtn" data-open="${spot.id}">${icon('play')}${last?.film?'继续练习':'开始学习'}</button>
 </div>
 <section class="card agenda"><div class="sectionTitle"><h2>每日练习</h2><span>${n} / 3 已完成</span></div><div class="dayBar"><div style="width:${n/3*100}%"></div></div>
 ${step('今日听力',l.title,'data-open="'+l.id+'"','film',d.listen)}
 ${step('口语挑战','模仿语调，录下一句英语','data-to="practice"','mic',d.record)}
 ${step(state.wrong.length?'错句复习':'情景应用',state.wrong.length?'有 '+state.wrong.length+' 句待复习':'用英语完成一次交流',state.wrong.length?'data-profile="错题"':'data-to="chat"','chat',d.study||d.chat)}
 </section></div>
 ${due.length?`<div class="reviewLine"><span>复习提醒 · 有 ${due.length} 句可以重新听一遍，先试着自己说。</span><button class="textlink" data-open="${due[0].split(':')[0]}" data-idx="${+due[0].split(':')[1]}">开始复习 ${icon('arrow')}</button></div>`:''}
 <div class="sectionTitle feedTitle"><h2>热门场景</h2>${chip('videos','全部视频')}</div>
 <div class="filmGrid">${['travel','work','campus','shop'].map(id=>card(getCourse(id))).join('')}</div>
 <div class="sectionTitle feedTitle"><h2>按水平学习</h2>${chip('courses','系统课程')}</div><div class="levelGrid">${levels.map((v,i)=>`<button class="card" data-level="${v}"><strong>${v}</strong>${levelsZH[i]}${icon('right')}</button>`).join('')}</div>
 ${last&&!last.film?rowLink(last.title,'继续上次练习','data-open="'+last.id+'"'):''}`
}
function browsable(kind){
 const f=filters[kind],video=kind==='videos'
 const groups={type:['全部主题',...topics],level:['全部水平',...levels],...(video?{length:['全部时长','20 秒以内','20–30 秒','30 秒以上']}:{skill:['全部技能',...skills]})}
 screenEl.innerHTML=titleBlock(video?'视频学习':'系统课程',video?'看情景短课，逐句听懂常用表达。':'六个水平，六项技能。每个单元都有示范、跟读和理解自测。')+
 `<div class="filters"><label>${icon('search')}<input type="search" placeholder="搜索标题、英文或中文" value="${esc(f.q)}" aria-label="搜索课程"></label>
 ${Object.entries(groups).map(([key,values])=>`<select data-filter="${key}" aria-label="${values[0]}">${values.map((v,n)=>`<option value="${n?v:''}" ${f[key]===v?'selected':''}>${v}</option>`).join('')}</select>`).join('')}
 <button class="textlink" id="clear">重置</button></div><div class="sectionTitle"><h2 id="total"></h2>${video?'<button class="textlink" data-act="custom">我的导入</button>':''}</div><section id="results"></section>`
 function update(){
 const list=(video?films:units).filter(l=>(!f.type||l.type===f.type)&&(!f.level||l.level===f.level)&&(!f.skill||l.skill===f.skill)&&(!f.length||groups.length.indexOf(f.length)===(l.duration<=20?1:l.duration<=30?2:3))&&[l.title,l.type,l.skill,l.level,l.tip,...l.rows.flatMap(r=>[r.en,r.zh])].join(' ').toLowerCase().includes(f.q.trim().toLowerCase()))
 $('total').textContent=list.length+(video?' 节视频课':' 个单元')
 $('results').className=list.length?(video?'filmGrid':'unitGrid'):''
 $('results').innerHTML=list.map(l=>video?card(l):`<button class="card unit" data-open="${l.id}"><div><strong>${l.level}</strong>${l.skill} · ${l.type}</div><h3>${l.title}</h3><p>${esc(l.rows[0].en)}</p><span>${outOf(l)} ${icon('arrow')}</span></button>`).join('')||'<p class="empty">没有匹配的课程，试试调整筛选条件或重置。</p>'
 }
 screenEl.querySelector('input').oninput=e=>{f.q=e.target.value;update()}
 screenEl.querySelectorAll('select').forEach(s=>s.onchange=()=>{f[s.dataset.filter]=s.value;update()})
 $('clear').onclick=()=>{Object.keys(f).forEach(k=>f[k]='');browsable(kind)}
 update()
}
function practicePage(){
 const last=getCourse(state.id)||films.at(-1)
 screenEl.innerHTML=titleBlock('口语练习','从一句话开始，听原声、练节奏、再听自己的声音。')+
 `<div class="practiceGrid"><section class="card pane"><h2>影子跟读</h2>${rowLink(last.title,'继续第 '+((state.positions[last.id]||0)+1)+' 句','data-open="'+last.id+'"','mic')}
 ${rowLink('选择素材','视频、分级课程与自选文字稿','data-act="custom"','library')}
 ${rowLink('复习错句',state.wrong.length+' 句待复习','data-profile="错题"','replay')}
 ${rowLink('语音识别设置',engineName(),'data-act="engine"','local')}</section>
 <section class="card pane"><h2>自由表达</h2><p>${esc(challenge())}</p>
 <textarea rows="4" id="freeText" maxlength="800" placeholder="用英文回答，或点击语音输入…" aria-label="口语挑战回答"></textarea>
 <div class="buttons"><button class="soft" id="dictate">${icon('mic')} 语音输入</button><button id="reviewText" class="green">检查表达</button></div>
 <div id="freeNotes" aria-live="polite"></div></section></div>
 <div class="sectionTitle feedTitle"><h2>发音专项</h2>${chip('courses','更多课程')}</div><div class="practiceGrid">${units.filter(u=>u.skill==='发音').map(l=>rowLink(l.title,l.level+' · '+l.rows[0].en,'data-open="'+l.id+'"','wave')).join('')}</div>`
 bindDictation('freeText')
 $('reviewText').onclick=async()=>{
 const text=$('freeText').value.trim(),notes=$('freeNotes')
 if(!/[a-z]/i.test(text)){notes.textContent='先输入一句英语。';return}
 activity('study',daily(),0)
 notes.innerHTML=languageNotes(text,daily().type)
 await extraFeedback(text,notes)
 }
}
function profile(){
 const tabs=['历史','收藏视频','收藏句子','生词本','错题','学习进度']
 screenEl.innerHTML=titleBlock('个人中心','学习数据保存在当前浏览器，可导出备份或在其他设备恢复。')+
 `<section class="stats card">${[['学习天数',Object.keys(state.days).length],['连续学习',streak()+' 天'],['已练句子',state.done.length],['生词',state.words.length],['待复习',state.wrong.length]].map(([k,v])=>`<div><strong>${v}</strong>${k}</div>`).join('')}</section>
 <div class="tabs">${tabs.map(t=>`<button class="${t===profileTab?'on':''}" data-tab="${t}">${t}</button>`).join('')}</div><section id="personal"></section>
 <div class="buttons backup"><button class="soft" id="export">导出学习数据</button><button class="soft" id="restore">恢复备份</button><input id="upload" type="file" accept="application/json" hidden></div>`
 let html=''
 const target=$('personal')
 if(profileTab==='历史')html=state.history.map(h=>{
 const l=getCourse(h.id);if(!l)return ''
 return rowLink(h.type==='chat'?'情景对话 · '+l.type:l.title,({record:'跟读',listen:'听力',study:'练习',chat:'对话'}[h.type])+' · '+new Date(h.time).toLocaleString('zh-CN'),h.type==='chat'?'data-scene="'+Math.max(0,topics.indexOf(l.type))+'"':'data-open="'+l.id+'" data-idx="'+h.i+'"','clock')
 }).join('')
 else if(profileTab==='收藏视频'){target.className='filmGrid';html=films.filter(l=>saved(l.id)).map(card).join('')}
 else if(profileTab==='生词本')html=state.words.map(w=>`<div class="item"><button data-pron="${esc(w)}">${icon('volume')} ${esc(w)}<span>${esc(Object.hasOwn(dict,w)?dict[w]:'自选词汇')}</span></button><button class="soft" data-forget="${esc(w)}">已掌握</button></div>`).join('')
 else if(profileTab==='学习进度')html=all().map(l=>rowLink(l.title,outOf(l)+' · '+(l.level||'自选'),'data-open="'+l.id+'"','list')).join('')
 else html=(profileTab==='错题'?state.wrong:state.stars).map(k=>{
 const [id,n]=k.split(':'),l=getCourse(id),r=l?.rows[n];if(!r)return ''
 return `<div class="item">${rowLink(r.en,(r.zh||'')+' · '+l.title,'data-open="'+id+'" data-idx="'+n+'"','replay')}<button class="soft" data-remove-key="${k}">${profileTab==='错题'?'已掌握':'取消收藏'}</button></div>`
 }).join('')
 target.innerHTML=html||`<div class="empty">这里还没有记录。<br>${chip('videos','去选一节课')}</div>`
 $('export').onclick=()=>{
 const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify({version:3,data:state})],{type:'application/json'}))
 a.href=u;a.download='EchoTalk-'+localDate()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)
 }
 $('restore').onclick=()=>$('upload').click()
 $('upload').onchange=restoreFile
}
async function restoreFile(e){
 const file=e.target.files[0];if(!file)return
 try{
 if(file.size>6000000)throw Error()
 const {version,data:d}=JSON.parse(await file.text())
 if(version!==3||!d||!Array.isArray(d.custom)||!/^(basic|browser|local)$/.test(d.engine)||d.quiz&&typeof d.quiz!=='object')throw Error()
 const ident=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]+$/.test(s)
 for(const l of d.custom){
 if(!/^local\d+$/.test(l.id)||typeof l.title!=='string'||typeof l.type!=='string'||l.film||l.video&&!/^[a-zA-Z0-9_-]{11}$/.test(l.video)||!Array.isArray(l.rows)||!l.rows.length||l.rows.length>1500||l.rows.some(r=>typeof r.en!=='string'||r.start!=null&&(!Number.isFinite(r.start)||!Number.isFinite(r.end))))throw Error()
 }
 for(const k of ['stars','done','words','bookmarks','wrong','checks'])if(!Array.isArray(d[k])||d[k].some(s=>typeof s!=='string'||!/^[-a-zA-Z0-9:']+$/.test(s)))throw Error()
 if(!Array.isArray(d.history)||d.history.some(h=>!ident(h.id)||!Number.isInteger(h.i))||!ident(d.id))throw Error()
 for(const k of ['days','reviewed','positions','chats'])if(!d[k]||typeof d[k]!=='object'||Array.isArray(d[k]))throw Error()
 if(Object.values(d.days).some(v=>!v||Object.values(v).some(n=>!Number.isSafeInteger(n)||n<0)))throw Error()
 for(const v of Object.values(d.chats))if(!Array.isArray(v)||v.some(m=>typeof m.en!=='string'||typeof m.zh!=='string'||typeof m.user!=='boolean'))throw Error()
 if(![0,1,2].includes(d.cc)||![.5,.75,1,1.25,1.5].includes(d.rate)||![.5,1,2,3,5].includes(d.gap))throw Error()
 for(const l of [...films,...units,...d.custom])if(!Number.isInteger(d.positions[l.id])||!l.rows[d.positions[l.id]])d.positions[l.id]=0
 if(confirm('用备份替换此浏览器的当前记录？请先导出现有记录。')){
 localStorage.setItem('echo.1',JSON.stringify(d));location.reload()
 }
 }catch{toast('备份格式无效或没有足够空间，原记录未改动。')}
}
function route(){
 if($('modal').open)closeDialog()
 stop();cancelDictation();chatEpoch++;loop=false;pressed('loop',false)
 if(ready)player?.pauseVideo?.()
 const [key,id]=location.hash.slice(1).split('/')
 page=['home','videos','learn','practice','chat','courses','me'].includes(key)?key:'home'
 studio.hidden=page!=='learn';screenEl.hidden=!studio.hidden
 screenEl.replaceChildren()
 if(page==='learn'){
 const l=getCourse(id)||getCourse(state.id)||films[0]
 setLesson(l)
 $('backlist').onclick=()=>navigate(l.film?'videos':l.skill?'courses':'practice')
 }else if(page==='home')homePage()
 else if(page==='practice')practicePage()
 else if(page==='chat')chatPage()
 else if(page==='me')profile()
 else browsable(page)
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.to===(page==='learn'?(lesson.film?'videos':lesson.skill?'courses':'practice'):page)))
 window.scrollTo(0,0)
}
for(const id of ['practice','library','stars'])$(id).onclick=null
$('home').onclick=()=>navigate('home')
$('other').onclick=()=>collection()
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const a=b.dataset
 if(a.to)navigate(a.to)
 if(a.open)openLesson(a.open,a.idx==null?undefined:+a.idx)
 if(a.book){
 flip(state.bookmarks,a.book);b.setAttribute('aria-pressed',saved(a.book));b.setAttribute('aria-label',saved(a.book)?'取消收藏':'收藏视频')
 if(page==='me')profile()
 }
 if(a.level){filters.courses={q:'',level:a.level,type:'',skill:''};navigate('courses')}
 if(a.act==='engine')engineMenu()
 if(a.act==='custom')collection()
 if(a.scene!=null){lastScene=+a.scene;navigate('chat')}
 if(a.profile){profileTab=a.profile;navigate('me')}
 if(a.tab){profileTab=a.tab;profile()}
 if(a.forget){flip(state.words,a.forget);profile()}
 if(a.pron){stop();speak(a.pron,()=>{},.8)}
 if(a.removeKey){flip(profileTab==='错题'?state.wrong:state.stars,a.removeKey);profile()}
})
window.addEventListener('hashchange',route)

