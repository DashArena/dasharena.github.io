import pairs from './pairs.mjs'

export const query='INSERT INTO votes(pair,side,total) VALUES(?,?,1) ON CONFLICT(pair,side) DO UPDATE SET total=total+1'
export function valid(data){
  return data && pairs.has(data.pair) && ['a','b','tie'].includes(data.side) && Object.keys(data).length===2
}
export default {
  async fetch(request,env){
    const origin='https://dasharena.github.io'
    if(request.headers.get('Origin')!==origin||new URL(request.url).pathname!=='/vote')return new Response(null,{status:403})
    const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400'}
    const reply=status=>new Response(null,{status,headers})
    if(request.method==='OPTIONS')return reply(204)
    if(request.method!=='POST'||request.headers.get('Content-Type')!=='application/json')return reply(405)
    const length=Number(request.headers.get('Content-Length'))
    if(!length||length>128)return reply(413)
    const data=await request.json().catch(()=>null)
    if(!valid(data))return reply(400)
    const result=await env.DB.prepare(query).bind(data.pair,data.side).run()
    return reply(result.success?204:500)
  }
}
