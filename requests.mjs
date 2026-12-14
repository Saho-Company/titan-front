import {appendFile} from 'node:fs/promises'
import {homedir} from 'node:os'
import {join} from 'node:path'
export async function requests(req,res){
 const end=status=>{res.writeHead(status);res.end()}
 if(req.method!=='POST'||req.headers['content-type']!=='application/json') return end(400)
 let body=''
 req.setEncoding('utf8')
 for await(const part of req){body+=part;if(body.length>2000)return end(413)}
 try{
  const {name,phone,course,type}=JSON.parse(body)
  if(![name,phone,course,type].every(x=>typeof x==='string'&&x.trim().length>=2&&x.length<=80)||!/^09[0-9]{9}$/.test(phone))return end(400)
  await appendFile(process.env.TITAN_FILE||join(homedir(),'titan-requests.jsonl'),JSON.stringify({name,phone,course,type,date:new Date()})+'\n',{mode:0o600})
  end(201)
 }catch(e){end(e instanceof SyntaxError?400:500)}
}
