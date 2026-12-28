const scratch=require('node:fs').mkdtempSync(require('node:path').join(require('node:os').tmpdir(),'echotalk-test-'))
console.log('Test outputs',scratch)
const {chromium}=require('playwright-core'),path=require('path'),assert=require('assert/strict'),server=require('./start.cjs')
server.listen(0,'127.0.0.1',async()=>{
const b=await chromium.launch({channel:'chrome',headless:true,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-audio-capture='+path.resolve(__dirname,'./cafe0.wav')]})
const root='http://127.0.0.1:'+server.address().port+'/'
const errors=[]
try{
const p=await b.newPage({viewport:{width:360,height:800}})
p.on('pageerror',e=>errors.push(e.message))
await p.goto(root+'#learn/cafe')
p.setDefaultTimeout(6500)
const click=s=>p.locator(s).first().click()
const check=await p.evaluate(async()=>{
 const tests=[],bad=[]
 for(const l of films){
 setLesson(l,0)
 await new Promise((ok,bad)=>{movie.onloadedmetadata=ok;setTimeout(bad,5000)})
 if(Math.abs(movie.duration-l.duration)>.14)bad.push(l.id)
 for(let i=0;i<l.rows.length;i++){
 const r=l.rows[i],t=(r.start+r.end)/2
 continuous=true
 await new Promise(ok=>{movie.onseeked=ok;movie.currentTime=t})
 updateTime()
 if(!$('cc').textContent.includes(r.en)||!$('cc').textContent.includes(r.zh)||index!==i)bad.push([l.id,i])
 tests.push(t)
 }
 }
 return {n:tests.length,bad}
})
console.log('seek tests',check);assert.deepEqual(check.bad,[])
await p.goto(root+'#learn/work')
await p.waitForFunction(()=>lesson.id==='work')
await p.screenshot({path:scratch+'/player360.png'})
for(const width of [320,360,768,870,915,1024,1366]){
 await p.setViewportSize({width,height:820})
 for(const key of ['home','videos','courses','practice','me','chat','learn/cafe']){
 await p.goto(root+'#'+key)
 await p.waitForFunction(k=>page===k,key.split('/')[0])
 const bad=await p.evaluate(()=>document.body.scrollWidth>innerWidth+1)
 if(bad)errors.push('overflow '+width+' '+key)
 }
}
console.log('Responsive 49 checks',errors)
await p.goto(root+'#chat')
await click('[data-act=engine]');await p.selectOption('#selectAsr','local');await click('#asrSave')
await p.waitForSelector('dialog',{state:'hidden',timeout:30000})
await click('#dictate');await p.waitForFunction(()=>document.getElementById('dictate').innerText.includes('结束语音'))
await new Promise(r=>setTimeout(r,2930));await click('#dictate')
await p.waitForFunction(()=>document.getElementById('reply').value.length>0)
console.log('Voice input:',await p.inputValue('#reply'))
await click('#send')
for(let i=0;i<3;i++){await click('#tryHint');await click('#send')}
console.log('Script completion:',await p.locator('#suggestion').innerText())
await p.reload();console.log('Restored messages:',await p.locator('.bubble').count())
await p.goto(root+'#learn/travel')
await click('#mode');await click('#record')
await p.waitForFunction(()=>document.getElementById('status').innerText.includes('正在录音'))
await new Promise(r=>setTimeout(r,3000))
await click('#record')
await p.waitForSelector('.meter')
console.log('Mismatched test', (await p.locator('#feedback').innerText()).slice(0,280))
assert.ok(await p.evaluate(()=>state.wrong.length>0))
await p.goto(root+'#home')
await click('#add')
await p.fill('#link','https://www.youtube.com/watch?v=jNQXAC9IVRw')
await p.fill('#script','00:00:02,000 --> 00:00:05,000\nTest segment one.\n\n00:00:05,000 --> 00:00:08,000\nTest segment two.')
await click('#build')
try{
 await p.waitForFunction(()=>ready&&!!player,null,{timeout:18000})
 await click('#clip')
 await p.waitForFunction(()=>player.getCurrentTime()>2.1&&player.getPlayerState()===1,null,{timeout:12000})
 console.log('YT started',await p.evaluate(()=>player.getCurrentTime()))
 await p.waitForFunction(()=>!playing)
 console.log('YT ended',await p.evaluate(()=>player.getCurrentTime()))
}catch(e){console.log('YouTube unable to verify',String(e).slice(0,80),await p.evaluate(()=>[$('toast').textContent,player?.getPlayerState?.()]))}
await click('#voice');await p.waitForSelector('#cover');console.log('YT fallback visible')
console.log(errors)
}finally{await b.close();server.close()}
})

