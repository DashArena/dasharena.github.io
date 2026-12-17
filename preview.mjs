import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {fileURLToPath} from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
import {DatabaseSync} from 'node:sqlite'
import {query,valid} from './backend/worker.mjs'
const port=Number(process.env.PORT||4173)
const local='http://127.0.0.1:'+port
const filePath=path.join(os.tmpdir(),'dasharena-preview-votes.sqlite')
const db=new DatabaseSync(filePath)
db.exec(fs.readFileSync(path.join(root,'backend/schema.sql'),'utf8'))
const types = {html:'text/html',css:'text/css',js:'text/javascript',json:'application/json',svg:'image/svg+xml',pdf:'application/pdf',png:'image/png',md:'text/plain',woff2:'font/woff2'}
if(process.argv.includes('--report')){
  console.log(filePath)
  console.table(db.prepare('SELECT * FROM votes ORDER BY pair,side').all())
  process.exit(0)
}
http.createServer(async (req,res)=>{
  function end(status,body=''){res.writeHead(status);res.end(body)}
  if(req.headers.host!==new URL(local).host)return end(403)
  try{
    const url=new URL(req.url,local)
    if(url.pathname==='/_votes'){
      if(req.method==='GET')return end(200,'local-votes')
      if(req.method!=='POST'||req.headers.origin!==local||req.headers['content-type']!=='application/json')return end(403)
      let body=''
      for await(const chunk of req){body+=chunk;if(body.length>128)return end(413)}
      const data=JSON.parse(body)
      if(!valid(data))return end(400)
      db.prepare(query).run(data.pair,data.side)
      return end(204)
    }
    const file=path.resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname))
    const type=types[path.extname(file).slice(1)]
    if(!file.startsWith(root+path.sep)||!type||file.endsWith('index.html')&&file!==path.join(root,'index.html')||!fs.existsSync(file))return end(404)
    res.setHeader('Content-Type',type)
    res.setHeader('X-Content-Type-Options','nosniff')
    fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res)
  }catch(error){
    if(error instanceof SyntaxError)return end(400)
    console.error(error.code,error.message)
    end(500)
  }
}).listen(port,'127.0.0.1',()=>console.log(local,filePath))
