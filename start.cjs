const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',jpg:'image/jpeg',png:'image/png',mp4:'video/mp4',wav:'audio/wav',gz:'application/gzip',vtt:'text/vtt',json:'application/json',webp:'image/webp'}
const server=http.createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html',file=path.join(__dirname,name)
 const type=types[name.split('.').pop()]
 if(!type||!/^([a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(name)||!fs.existsSync(file)||!fs.statSync(file).isFile()){
 res.writeHead(404);res.end();return
 }
 const size=fs.statSync(file).size, range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
 const start=range?Number(range[1]):0,end=Math.min(size-1,range?.[2]?Number(range[2]):size-1)
 if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});res.end();return}
 res.writeHead(range?206:200,{'Accept-Ranges':'bytes','Content-Type':type,'Content-Length':end-start+1,...(range?{'Content-Range':'bytes '+start+'-'+end+'/'+size}:{})})
 if(req.method==='HEAD')res.end()
 else fs.createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res)
})
module.exports=server
if(require.main===module)server.listen(Number(process.env.PORT||5186),'127.0.0.1',()=>console.log('EchoTalk http://127.0.0.1:'+server.address().port+'/'))
