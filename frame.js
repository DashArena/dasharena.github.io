const live = 'assets/live/'
const fetchText = async path => {
  const r = await fetch(live+path)
  if(!r.ok)throw Error(path)
  return r.text()
}
const libs = Promise.all(['echarts.min.js','papaparse.min.js'].map(fetchText))
function selectBridge(){
  const style=document.createElement('style')
  style.textContent='.toast,#toast,[data-test-id="toast"]{pointer-events:none!important}'
  document.head.append(style)
  let active,token=0
  function open(e){
    const el=e.target.closest?.('select')
    if(!el||el.disabled||el.multiple||el.size>1)return
    if(e.type==='keydown'&&!['Enter',' ','ArrowDown','ArrowUp'].includes(e.key))return
    if(e.type==='mousedown'&&e.button!==0)return
    e.preventDefault()
    if(e.type==='mousedown')return
    active=el
    el.focus({preventScroll:true})
    const {left,top,bottom,width}=el.getBoundingClientRect()
    const options=Array.from(el.options,o=>({text:o.label,disabled:o.matches(':disabled')||o.hidden}))
    parent.postMessage({kind:'options',token:++token,options,index:el.selectedIndex,left,top,bottom,width},'*')
  }
  for(const name of ['mousedown','click','keydown'])document.addEventListener(name,open,true)
  window.addEventListener('message',e=>{
    if(e.source!==parent||e.data?.kind!=='pick'||e.data.token!==token||!active)return
    const el=active,i=e.data.index
    active=null
    if(!el.options[i]||el.options[i].matches(':disabled')||i===el.selectedIndex)return
    el.selectedIndex=i
    for(const type of ['input','change'])el.dispatchEvent(new Event(type,{bubbles:true}))
  })
}
async function source(task,model){
  const [js,data,html]=await Promise.all([libs,fetchText(task+'/data.json'),fetchText(task+'/'+model+'.json')])
  const script = s => '<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>'
  const guard='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; font-src data:; base-uri \'none\'; form-action \'none\'"><meta name="referrer" content="no-referrer">'
  const bridge=script(`(()=>{
    const tables=`+data+`
    window.fetch=async url=>{
      const key=decodeURIComponent(String(url).split('?')[0].split('/').pop())
      if(!Object.hasOwn(tables,key))throw Error('Missing table '+key)
      return new Response(tables[key])
    }
    document.addEventListener('keydown',e=>{if(e.key==='Escape')parent.postMessage('escape','*')},true)
  })()`)
  const replay=['athens','cargo'].includes(task)?script('('+replayBridge.toString()+')()'):''
  return JSON.parse(html).replace(/<head[^>]*>/i,()=>'<head>'+guard+bridge+script('('+selectBridge.toString()+')()')+js.map(script).join('')+replay)
}
window.addEventListener('message',e=>{
  const msg=e.data
  if(msg?.kind!=='options'||!Array.isArray(msg.options))return
  const frame=Array.from(document.querySelectorAll('#duel iframe,#evidence iframe')).find(f=>f.contentWindow===e.source)
  const box=document.querySelector('#picker')
  if(!frame||box.open||frame.closest('[inert]'))return
  const rect=frame.getBoundingClientRect(),scale=rect.width/1440
  let picked=-1
  box.replaceChildren()
  msg.options.forEach((o,i)=>{
    const btn=document.createElement('button')
    btn.disabled=o.disabled
    btn.textContent=o.text
    btn.setAttribute('aria-pressed',String(i===msg.index))
    btn.onclick=()=>{picked=i;box.close()}
    box.append(btn)
  })
  box.onclose=()=>e.source.postMessage({kind:'pick',token:msg.token,index:picked},'*')
  box.onclick=ev=>{if(ev.target===box)box.close()}
  box.onkeydown=ev=>{
    if(!['ArrowUp','ArrowDown','Home','End'].includes(ev.key))return
    ev.preventDefault()
    const opts=[...box.querySelectorAll('button:enabled')]
    const n=opts.indexOf(document.activeElement)+(ev.key==='ArrowUp'?-1:1)
    opts[ev.key==='Home'?0:ev.key==='End'?opts.length-1:(n+opts.length)%opts.length]?.focus()
  }
  box.style.width=Math.min(innerWidth-24,Math.max(220,msg.width*scale))+'px'
  box.showModal()
  const y=rect.top+msg.bottom*scale+4
  box.style.left=Math.max(10,Math.min(innerWidth-box.offsetWidth-10,rect.left+msg.left*scale))+'px'
  box.style.top=Math.max(10,Math.min(innerHeight-box.offsetHeight-10,y+box.offsetHeight>innerHeight?rect.top+msg.top*scale-box.offsetHeight-4:y))+'px'
  box.children[msg.index]?.focus({preventScroll:true})
  box.children[msg.index]?.scrollIntoView({block:'nearest',behavior:'instant'})
})
