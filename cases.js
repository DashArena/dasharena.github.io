let examples=[],example=0,phase=0,side='a',player=null
const caseRoot=x=>'assets/examples/'+x.slug+'/'
const sleep=ms=>new Promise(done=>setTimeout(done,ms))
const statusLabels={
  changed:['Executed · change detected','执行成功 · 检测到变化'],unchanged:['Executed · no change detected','已执行 · 未检测到变化'],
  missing:['Control unavailable','控件不可用'],covered:['Target obscured','目标被遮挡'],
  option:['Option unavailable','选项不可用'],datum:['Chart mark unavailable','找不到对应图形'],error:['Unable to execute','无法执行']
}
function resultText(status){
  if(!status)return t('Pending','待执行')
  return (['changed','unchanged'].includes(status)?'':t('Failed · ','执行失败 · '))+t(...statusLabels[status])
}
function stopPlayer(){
  player?.observer.disconnect()
  if(player)player.playing=false
  player=null
}
function paint(p){
  if(p!==player)return
  const index=Math.max(0,p.index)
  const a=p.steps[index]
  $('#play').textContent=p.playing?t('Pause','暂停'):p.index===p.steps.length-1?t('Replay','重新播放'):p.index<0?t('Play trajectory','播放轨迹'):t('Resume','继续播放')
  $('#play').disabled=!p.ready||(!p.playing&&p.busy)
  $('#advance').disabled=!p.ready||p.busy||p.playing||p.index===p.steps.length-1
  $('#position').textContent=(p.index+1)+' / '+p.steps.length
  $('#action').textContent=a.intent
  $('#target').textContent=a.target+(a.value?' → '+a.value:a.datum?' → '+(a.datum.name??a.datum.year):'')
  $('#outcome').textContent=p.error?t('Load failed','加载失败'):!p.ready?t('Loading…','加载中…'):p.busy?t('Running…','操作中…'):p.index<0?t('First action','第一步'):resultText(p.status[p.index])
  $('#outcome').dataset.state=p.status[p.index]||''
  $('#sequence').querySelectorAll('button').forEach((b,i)=>{
    b.setAttribute('aria-pressed',i===p.index)
    b.disabled=!p.ready||p.busy||p.playing
    const state=p.status[i]
    b.dataset.state=state||''
    b.textContent=(i+1)+(state==='changed'?' ✓':state==='unchanged'?' ≈':state?' ×':p.busy&&i===p.index?' …':'')
    b.title=aTitle(p.steps[i])+' · '+resultText(state)
    b.setAttribute('aria-label',(i+1)+' · '+b.title)
  })
}
function aTitle(a){return a.target+' · '+a.intent}
async function execute(p){
  if(p!==player||p.busy||!p.ready||p.index>=p.steps.length-1)return
  p.busy=true
  const id=++p.index
  paint(p)
  p.status[id]=await new Promise(done=>{
    function finish(value){
      clearTimeout(timer)
      window.removeEventListener('message',listener)
      done(value)
    }
    function listener(e){
      if(e.source===p.frame.contentWindow&&e.data?.kind==='played'&&e.data.id===id)finish(e.data.status)
    }
    const timer=setTimeout(()=>finish('error'),4000)
    window.addEventListener('message',listener)
    p.frame.contentWindow.postMessage({kind:'replay',action:p.steps[id],id},'*')
  })
  p.busy=false
  paint(p)
}
async function playTo(p,last){
  if(p!==player||p.busy||p.playing)return
  p.playing=true
  const token=++p.run
  while(p===player&&p.playing&&p.run===token&&p.index<last){
    await execute(p)
    if(p.index<last)await sleep(1100)
  }
  if(p.run===token){p.playing=false;paint(p)}
}
async function mount(last=-1){
  stopPlayer()
  const x=examples[example]
  const frame=document.createElement('iframe')
  frame.sandbox='allow-scripts'
  frame.title=names[x.record[side]]
  frame.referrerPolicy='no-referrer'
  const win=$('#stage .window')
  win.replaceChildren(frame)
  const observer=new ResizeObserver(()=>fit($('#stage')))
  observer.observe(win)
  const p=player={frame,observer,steps:x[side].steps,run:0,index:-1,status:[],playing:false,ready:false,busy:false}
  buttons($('#sequence'),p.steps.map((_,i)=>i+1),-1,i=>i<=p.index?mount(i):playTo(p,i))
  if(!$('#key'))$('#sequence').insertAdjacentHTML('afterend','<div id="key">'+t('✓ Executed with change　 ≈ Executed without detected change　 × Failed','✓ 执行后有变化　 ≈ 已执行，未检测到变化　 × 执行失败')+'</div>')
  $('#play').onclick=()=>{
    if(p.playing){p.playing=false;paint(p)}
    else if(p.index===p.steps.length-1)mount(p.steps.length-1)
    else playTo(p,p.steps.length-1)
  }
  $('#advance').onclick=()=>execute(p)
  $('#restart').onclick=()=>mount()
  paint(p)
  try{
    const html=await source(x.slug,side)
    if(player!==p)return
    frame.onload=async()=>{
      await sleep(900)
      if(player!==p)return
      p.ready=true
      paint(p)
      if(last>=0)playTo(p,last)
    }
    frame.srcdoc=html
  }catch{p.error=true;paint(p)}
}
function study(){
  if(!examples.length)return
  stopPlayer()
  const x=examples[example],base=caseRoot(x),output=$('#evidence')
  const stages=cn?['任务与数据','模型生成与交互回放','评判结果']:['Task & Data','Model Generation & Interaction Replay','Judgment']
  buttons($('#cases'),cn?['雅典房源','货运车队']:['Athens rentals','Cargo fleet'],example,i=>{
    example=i;side='a';study()
  })
  buttons($('#steps'),stages.map((s,i)=>'0'+(i+1)+'   '+s),phase,i=>{phase=i;study()})
  output.classList.toggle('liveStudy',phase===1)
  if(phase===1){
    output.innerHTML='<div id="stage"><div class="playerBar"><div class="sides"></div><div class="transport"><button id="restart">'+icon('reload')+'</button><button id="play"></button><button id="advance">'+t('Next step','下一步')+'</button><button id="enlarge">'+icon('expand')+'</button></div></div><div class="window"></div><div class="stepInfo"><div id="sequence"></div><div class="details"><b id="position"></b><code id="target"></code><span id="outcome" role="status"></span></div><p id="action"></p></div></div>'
    buttons($('.sides'),['a','b'].map(k=>k.toUpperCase()+' · '+names[x.record[k]]),side==='a'?0:1,i=>{side=i?'b':'a';study()})
    const stage=$('#stage')
    $('#restart').title=t('Reset dashboard','重置仪表盘')
    $('#enlarge').title=t('Expand','放大')
    $('#enlarge').onclick=()=>{stage.classList.toggle('wide');$('#enlarge').innerHTML=icon(stage.classList.contains('wide')?'close':'expand');fit(stage)}
    mount()
    return
  }
  let path,title,content
  if(phase===0){
    const tables=x.schema.tables
    path='reference/initial.png'
    title=t('Human dashboard','人类原作')
    content='<h3>'+x.task.title+'</h3><div class="stats">'+[tables.length,tables.reduce((a,v)=>a+v.rows,0).toLocaleString('en-US'),x.task.analytical_goals.length].map((v,i)=>'<span><b>'+v+'</b>'+t(['Tables','Rows','Goals'][i],['表格','数据行','目标'][i])+'</span>').join('')+'</div><strong>Task</strong><p id="fullTask" lang="en"></p><a href="'+base+'generation_task.md">'+t('Full task document','完整任务文档')+' ↗</a>'
  }else{
    const win=x.judge.preference[0].toLowerCase()
    title=t('DashJudge chose ','DashJudge 选择了 ')+win.toUpperCase()+' · '+names[x.record[win]]
    path='candidate_'+win+'/initial.png'
    content='<h3>'+t('Why this dashboard?','为什么选它？')+'</h3><p lang="en">'+x.judge.result.reason+'</p>'
  }
  output.innerHTML='<figure><figcaption>'+title+'</figcaption><a target="_blank" rel="noopener" href="'+base+path+'"><img src="'+base+path+'" alt="'+title+'"></a></figure><div class="reading">'+content+'</div>'
  if(phase===0)$('#fullTask').textContent=x.task.task
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.wide')&&!$('#picker').open)$('#enlarge').click()})
window.addEventListener('message',e=>{if(e.data==='escape'&&player&&e.source===player.frame.contentWindow&&$('.wide'))$('#enlarge').click()})
async function loadStudy(){
  const json=async url=>(await fetch(url)).json()
  const manifest=await json('assets/examples/manifest.json')
  examples=await Promise.all(['athens','cargo'].map(async slug=>{
    const [task,schema,a,b,judge]=await Promise.all(['generation_task','dataset_schema','candidate_a/trajectory','candidate_b/trajectory','judge'].map(f=>json('assets/examples/'+slug+'/'+f+'.json')))
    return {slug,task,schema,a,b,judge,record:manifest.find(v=>v.slug===slug)}
  }))
  study()
}
document.addEventListener('languagechange',study)
loadStudy()
