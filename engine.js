'use strict'
const Engine=(()=>{
 let model=null,preparing=null
 const deadline=(p,ms)=>new Promise((resolve,reject)=>{
 const t=setTimeout(()=>reject(new Error('服务等待超时')),ms)
 Promise.resolve(p).then(x=>{clearTimeout(t);resolve(x)},e=>{clearTimeout(t);reject(e)})
 })
 async function load(){
 if(model)return model
 if(!preparing)preparing=(async()=>{
 if(!window.Vosk)await deadline(new Promise((ok,bad)=>{
 const script=document.createElement('script');script.src='vendor/vosk.js';script.onload=ok;script.onerror=bad;document.head.append(script)
 }),45000)
 const worker=new Vosk.Model(new URL('vendor/en.tar.gz',location.href).href,-1)
 try{
 await deadline(new Promise((ok,bad)=>{
 worker.on('load',m=>m.result?ok():bad(new Error('模型加载失败')))
 worker.on('error',bad)
 }),180000)
 model=worker;return model
 }catch(e){worker.terminate();throw e}
 })().finally(()=>{preparing=null})
 return preparing
 }
 async function transcribe(blob){
 const audio=await new OfflineAudioContext(1,1,16000).decodeAudioData(await blob.arrayBuffer())
 if(!Core.rhythm(audio.getChannelData(0),audio.sampleRate))return ''
 const m=await load(),rec=new m.KaldiRecognizer(audio.sampleRate)
 try{
 return await deadline(new Promise((resolve,reject)=>{
 let text=[],finalizing=false
 const receive=r=>{
 if(r.result?.text)text.push(r.result.text)
 if(finalizing)resolve(text.join(' '))
 else {finalizing=true;rec.retrieveFinalResult()}
 }
 rec.on('result',receive)
 rec.on('error',reject)
 rec.on('partialresult',receive)
 rec.acceptWaveform(audio)
 }),15000)
 }finally{rec.remove()}
 }
 return {load,transcribe,ready:()=>!!model}
})()
