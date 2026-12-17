function replayBridge(){
  const wait=ms=>new Promise(done=>setTimeout(done,ms))
  function snapshot(){
    const nodes=[...document.querySelectorAll('[data-test-id],select,input,button,[role=tab]')]
    const controls=nodes.filter(el=>el.getClientRects().length).map(el=>[
      el.dataset.testId,el.value,el.checked,el.className,el.ariaSelected,el.ariaPressed
    ])
    const charts=[...document.querySelectorAll('[_echarts_instance_]')].filter(el=>el.getClientRects().length).map(el=>{
      const option=window.echarts?.getInstanceByDom(el)?.getOption()
      return [option?.series?.map(s=>s.data),option?.dataset?.map(d=>d.source),option?.legend?.map(l=>l.selected)]
    })
    return JSON.stringify([document.body.innerText,controls,charts])
  }
  function point(el,datum){
    const chart=window.echarts?.getInstanceByDom(el)
    if(!chart)return null
    const label=String(datum.name??datum.year)
    for(const s of chart.getModel().getSeries()){
      const data=s.getData()
      for(let i=0;i<data.count();i++){
        const raw=data.getRawDataItem(i)
        if(![data.getName(i),raw?.name,raw?.year,raw?.[0]].some(k=>String(k)===label))continue
        const shape=data.getItemGraphicEl(i)
        if(!shape)continue
        const r=shape.getBoundingRect()
        let x=r.x+r.width/2,y=r.y+r.height/2
        if(shape.type==='sector'){
          const a=(shape.shape.startAngle+shape.shape.endAngle)/2
          const radius=(shape.shape.r0+shape.shape.r)/2
          x=shape.shape.cx+radius*Math.cos(a)
          y=shape.shape.cy+radius*Math.sin(a)
        }
        const [px,py]=shape.transformCoordToGlobal(x,y)
        let hit=chart.getZr().findHover(px,py).target
        while(hit&&hit!==shape)hit=hit.parent
        if(!hit)continue
        const rect=el.getBoundingClientRect()
        return [rect.left+px,rect.top+py]
      }
    }
    return null
  }
  async function apply(action){
    const el=document.querySelector('[data-test-id="'+CSS.escape(action.target)+'"]')
    if(!el||!el.getClientRects().length||el.disabled)return 'missing'
    el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
    const r=el.getBoundingClientRect()
    const chart=action.type==='chart.click'
    const xy=chart?point(el,action.datum):[r.left+r.width/2,r.top+r.height/2]
    if(!xy)return 'datum'
    const [x,y]=xy
    const target=document.elementFromPoint(x,y)
    if(!target||!el.contains(target))return 'covered'
    const mark=document.createElement('div')
    mark.style.cssText='position:fixed;z-index:2147483647;pointer-events:none;border:4px solid #ff5426;border-radius:50%;width:48px;height:48px;box-shadow:0 0 0 3px white;background:#ff552624;left:'+(x-24)+'px;top:'+(y-24)+'px'
    document.body.append(mark)
    setTimeout(()=>mark.remove(),1000)
    await wait(240)
    if(!target.isConnected||!el.contains(document.elementFromPoint(x,y)))return 'covered'
    const previous=snapshot()
    let failed=false
    const flag=()=>{failed=true}
    window.addEventListener('error',flag)
    window.addEventListener('unhandledrejection',flag)
    try{
    if(action.type==='control.set'){
      const opt=Array.from(el.options||[]).find(o=>o.value===action.value||o.text.trim()===action.value)
      if(!opt||opt.disabled)return 'option'
      el.value=opt.value
      for(const type of ['input','change'])el.dispatchEvent(new Event(type,{bubbles:true}))
    }else{
      for(const type of ['mousemove','mousedown','mouseup','click'])target.dispatchEvent(new MouseEvent(type,{clientX:x,clientY:y,view:window,bubbles:true,cancelable:true}))
    }
    await wait(550)
    if(failed)return 'error'
    return snapshot()===previous?'unchanged':'changed'
    }finally{
      window.removeEventListener('error',flag)
      window.removeEventListener('unhandledrejection',flag)
    }
  }
  window.addEventListener('message',async e=>{
    if(e.source!==parent||e.data?.kind!=='replay')return
    const {action,id}=e.data
    let status='error'
    try{status=await apply(action)}catch{}
    parent.postMessage({kind:'played',id,status},'*')
  })
}
