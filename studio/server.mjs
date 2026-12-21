import {createServer} from 'node:http'
import fs from 'node:fs'
import {createServer as vite} from 'vite'
import {sections,read,validate} from '../scripts/content.mjs'

const host='127.0.0.1:4186'
const preview=await vite({server:{host:'127.0.0.1',port:4187,strictPort:true}})
await preview.listen()
const app=createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('X-Frame-Options','DENY')
  function reply(code,data,type='application/json'){
    res.writeHead(code,{'Content-Type':type+'; charset=utf-8'})
    res.end(type==='application/json'?JSON.stringify(data):data)
  }
  if(req.headers.host!==host) return reply(403,'Invalid host')
  if(req.method==='GET' && req.url==='/') return reply(200,fs.readFileSync('studio/index.html'),'text/html')
  if(req.method==='GET' && req.url==='/sections') return reply(200,sections.map(s=>({...s,value:read(s)})))
  if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json') return reply(403,'Local editor only')
  const section=sections.find(s=>req.url==='/save/'+s.name)
  if(!section) return reply(404,'Unknown section')
  try{
    let body=''
    req.setEncoding('utf8')
    for await(const chunk of req){
      body+=chunk
      if(body.length>1000000) throw Error('Section too large')
    }
    const {base,value}=JSON.parse(body)
    if(JSON.stringify(read(section))!==JSON.stringify(base))return reply(409,'File changed. Reload before editing again.')
    if(!value)throw Error('Missing content')
    validate({[section.name]:value})
    const file=section.path+'.tmp'
    fs.writeFileSync(file,JSON.stringify(value,null,2)+'\n',{flag:'wx'})
    fs.renameSync(file,section.path)
    reply(200,'Saved locally. Open the preview to review.')
  }catch(error){reply(400,error.message)}
})
app.listen(4186,'127.0.0.1',()=>console.log('Editor at http://'+host))
