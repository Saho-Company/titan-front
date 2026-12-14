import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {requests} from './requests.mjs'
createServer(async(req,res)=>{
 if(req.url==='/api/request')return requests(req,res)
 const path=req.url.split('?')[0].replace(/^\/$/,'/index.html')
 const mime={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2'}[path.split('.').pop()]
 try{
 if(!mime||!/^\/[\w/-]+\.\w+$/.test(path))throw Error()
 const data=await readFile('dist'+path)
 res.writeHead(200,{'Content-Type':mime});res.end(data)
 }catch{res.writeHead(404);res.end()}
}).listen(process.env.PORT||3000,'127.0.0.1')
