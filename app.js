const $=s=>document.querySelector(s)
const deployedCollector='https://dasharena-votes.xtitx327.workers.dev/vote'
const remote=location.origin==='https://dasharena.github.io'&&deployedCollector.startsWith('https://')
const endpoint=remote?deployedCollector:'/_votes'
const $$=s=>[...document.querySelectorAll(s)]
let cn=new URLSearchParams(location.search).get('lang')==='zh'
const t=(a,b)=>cn?b:a
const paths={
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  paper:'M14 2H5v20h14V7l-5-5v6h5M8 12h8m-8 4h6',
  arrow:'M5 19 19 5M6 5h13v13',
  data:'M4 6C4 1 20 1 20 6S4 11 4 6v12c0 5 16 5 16 0V6M4 12c0 5 16 5 16 0',
  cube:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  filters:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 5-4m4-6q2-2 4-2h3m-3-3 3 3-3 3',
  target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5m0 5L22 2m-1 5h-4V3',
  expand:'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6',
  close:'M5 5l14 14M5 19 19 5',
  reload:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
  menu:'M3 6h18M3 12h18M3 18h18',
  link:'M9 15l6-6M8 10l-3 3a4.25 4.25 0 1 0 6 6l3-3m-4-8 3-3a4.25 4.25 0 1 1 6 6l-3 3',
  copy:'M9 9h12v12H9ZM4 15H3V3h12v1'
}
const icon=name=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(name==='github'?'<path fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.03 1.76 2.7 1.25 3.36.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.3 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.77.12 3.06.73.8 1.17 1.84 1.17 3.1 0 4.42-2.69 5.39-5.26 5.67.42.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z"/>':'<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85" fill="none" d="'+paths[name]+'"/>')+'</svg>'
$$('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i))
const info={
  '197':['Marketing campaigns','Which channels drive traffic, and how does daily spend compare?','营销活动','哪些渠道带来更多访问？每天的广告支出又如何？','1'],
  '175':['Hotel performance','Compare occupancy and room revenue across hotels and regions.','酒店经营','比较各地区和酒店的入住率与客房收入。','012'],
  '321':['Ride hailing','Compare demand, cancellations and booking value across vehicle types.','网约车运营','比较不同车型的订单需求、取消情况与订单金额。','01'],
  '061':['Cryptocurrency','Compare price trends and returns across currencies over time.','加密货币','比较不同货币的价格趋势和收益表现。','012'],
  '208':['Merchandise sales','Compare sales by product, location and customer segment.','商品销售','对比产品、地区和不同顾客群体的销售表现。',''],
  '323':['Used cars','Choose a car by budget, brand and model year.','二手车选购','根据预算、品牌和年份筛选合适的车型。','012']
}
const names={'gpt-5.5':'GPT-5.5','human_baseline':'Human dashboards','glm-5.2':'GLM-5.2','claude-opus-4-6':'Claude Opus 4.6','deepseek-v4-pro':'DeepSeek V4 Pro','gemini-3.5-flash':'Gemini 3.5 Flash','kimi-k2.7-code':'Kimi K2.7 Code','grok-4.3':'Grok 4.3'}
let all=[],current,choice=null,wins,heat=false,historySet=new Set()
const votes=new Map()
const label=k=>cn&&k==='human_baseline'?'人类原作':names[k]
let toastTimer
function notify(msg){
  $('#toast').textContent=msg
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>$('#toast').textContent='',2400)
}
async function copy(str){
  try{await navigator.clipboard.writeText(str);notify(t('Copied','复制成功'))}
  catch{window.prompt(t('Copy this text','请复制'),str)}
}
$('#copy').onclick=()=>copy($('pre').textContent)
$('#menu').onclick=()=>$('nav').classList.toggle('open')
$('nav').onclick=()=>$('nav').classList.remove('open')
function pairLink(){
  const url=new URL(location.href)
  url.searchParams.set('pair',current.id)
  url.hash='arena'
  return url.href
}
$('#share').onclick=()=>copy(pairLink())
function fit(panel){
  const win=panel.querySelector('.window')
  const scale=panel.classList.contains('big')&&innerWidth<=820?0.86:win.clientWidth/1440
  panel.querySelector('iframe').style.transform='scale('+scale+')'
}
function toggle(panel){
  const big=panel.classList.toggle('big')
  const btn=panel.querySelector('.expand')
  btn.innerHTML=icon(big?'close':'expand')
  btn.title=big?t('Close','关闭'):t('Expand','放大')
  btn.setAttribute('aria-label',btn.title)
  for(let e of $$('header,footer,main>section:not(#arena),#arena>.wrap>*:not(#duel),.panel'))if(e!==panel)e.inert=big
  fit(panel)
  btn.focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.big'))toggle($('.big'))})
const size=new ResizeObserver(entries=>entries.forEach(entry=>fit(entry.target.parentElement)))
window.addEventListener('message',e=>{
  if(e.data==='escape'&&$('.big iframe')?.contentWindow===e.source)toggle($('.big'))
})
async function render(pair){
  if(!pair)return
  current=pair
  choice=null
  receipt=''
  sharing()
  historySet.add(pair.id)
  $('#decision').hidden=true
  $('#choices').hidden=$('#reveal').hidden=false
  size.disconnect()
  $('#duel').innerHTML=['a','b'].map(s=>`<article class="panel" data-side="`+s+`"><div class="panelTitle"><span class="letter">`+s.toUpperCase()+`</span><span class="who"></span><button class="reload">`+icon('reload')+`</button><button class="expand">`+icon('expand')+`</button></div><div class="window"><iframe referrerpolicy="no-referrer" sandbox="allow-scripts" data-side="`+s+`" title="Dashboard `+s.toUpperCase()+`"></iframe></div></article>`).join('')
  describe()
  for(const panel of $$('.panel')){
    const side=panel.dataset.side
    size.observe(panel.querySelector('.window'))
    panel.querySelector('.expand').onclick=()=>toggle(panel)
    const frame=panel.querySelector('iframe')
    const load=async()=>{
      try{frame.srcdoc=await source(pair.task.id,pair.task.models[pair[side]])}
      catch{notify(t('Could not load dashboard. Please retry.','仪表盘加载失败，请重试。'))}
    }
    panel.querySelector('.reload').onclick=load
    load()
  }
}
function describe(){
  if(!current)return
  const item=info[current.task.id]
  $('#topic').textContent=item[cn?2:0]
  $('#goal').textContent=item[cn?3:1]
  const agree=[...votes.values()].filter(Boolean).length
  $('#progress').textContent=votes.size?t('Agreed with DashJudge on '+agree+'/'+votes.size,'与 DashJudge 一致 '+agree+'/'+votes.size+' 次'):''
  $$('.panel').forEach(panel=>{
    const side=panel.dataset.side
    panel.querySelector('.who').textContent=choice?names[current[side]]:t('Dashboard ','仪表盘 ')+side.toUpperCase()
    for(const cls of ['reload','expand']){
      const b=panel.querySelector('.'+cls)
      b.title=cls==='reload'?t('Reload','重新加载'):t('Expand','放大')
      b.setAttribute('aria-label',b.title)
    }
  })
  if(!choice)return
  const verdict=choice==='skip'?'':choice==='tie'?t('You chose a tie. ','你选择了平局。'):t('You picked ','你选择了 ')+choice.toUpperCase()+t('. ','。')
  const win=current.w.toUpperCase()
  $('#decision').innerHTML='<div class="line"><h3>'+verdict+t('DashJudge picked ','DashJudge 选择了 ')+win+' · '+names[current[current.w]]+'</h3><button class="btn primary" id="next">'+t('Next pair','下一组')+icon('shuffle')+'</button></div><p lang="en"></p><a href="https://huggingface.co/datasets/xiaotongwang/DashArena/tree/main/dasharena_benchmark_234/cases/'+current.task.key+'">'+t('Explore the task','查看原任务')+' ↗</a>'
  $('#decision p').textContent=current.reason
  $('#next').onclick=()=>{shuffle();$('#arena').scrollIntoView()}
  $('#next').disabled=matches().length<2
}
function reveal(v){
  if(!current||choice)return
  choice=v
  if(v!=='skip')votes.set(current.id,v===current.w)
  submitVote(v)
  $('#choices').hidden=$('#reveal').hidden=true
  $('#decision').hidden=false
  describe()
  $('#decision').scrollIntoView({block:'nearest'})
}
$$('[data-v]').forEach(b=>b.onclick=()=>reveal(b.dataset.v))
$('#reveal').onclick=()=>reveal('skip')
function matches(){
  return all.filter(p=>(!$('#task').value||$('#task').value===p.task.id)&&(!$('#theme').value||p.theme===$('#theme').value))
}
function counts(){
  const n=matches().length
  $('#matches').textContent=t(n+' matching pairs',n+' 组符合条件')
  $('#shuffle').disabled=n<2
  $('#filter').classList.toggle('active',!!($('#task').value||$('#theme').value))
  for(const o of $('#theme').options)o.disabled=!!o.value&&!all.some(p=>p.theme===o.value&&(!$('#task').value||p.task.id===$('#task').value))
  if($('#next'))$('#next').disabled=n<2
}
function shuffle(filter=false){
  const pool=matches()
  if(!pool.length)return
  let available=pool.filter(p=>!historySet.has(p.id))
  if(!available.length){historySet.clear();available=pool.filter(p=>p!==current)}
  if(!available.length)return
  render(available[Math.floor(Math.random()*available.length)])
  if(location.search.includes('pair='))history.replaceState(null,'',pairLink())
}
$('#shuffle').onclick=()=>shuffle()
$('#filter').onclick=()=>{
  $('#filters').hidden=!$('#filters').hidden
  $('#filter').setAttribute('aria-expanded',!$('#filters').hidden)
}
function filter(){
  if(!matches().length)$('#theme').value=''
  counts()
  if(!matches().includes(current))shuffle(true)
}
$('#reset').onclick=()=>{$('#task').value=$('#theme').value='';filter()}
$('#task').onchange=$('#theme').onchange=filter
function board(){
  if(!wins)return
  const keys=Object.keys(wins)
  $('#rank').classList.toggle('on',!heat)
  $('#matrix').classList.toggle('on',heat)
  const scores=[1448.7,1321.3,1224.1,941.7,886.5,867.2,859.2,451.3]
  if(!heat)$('#board').innerHTML=keys.map((k,i)=>'<div class="row"><small>0'+(i+1)+'</small><span>'+label(k)+'</span><div class="track"><div style="width:'+scores[i]/15+'%"></div></div><strong>'+scores[i].toFixed(1)+'</strong></div>').join('')
  else return matrixView(keys)
  $('#caption').textContent=heat?t('Each cell shows how often the row beat the column. Hover for counts.','每格显示行胜过列的比例，悬停可查看次数。'):t('Bradley–Terry scores. The task-bootstrap confidence intervals for GPT-5.5 and human dashboards overlap.','Bradley–Terry 分数。按任务重采样后，GPT-5.5 与人类原作的置信区间有重叠。')
}
$('#matrix').onclick=()=>{heat=true;board()}
$('#rank').onclick=()=>{heat=false;board()}
function language(){
  document.documentElement.lang=t('en','zh-CN')
  $$('[data-cn]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=t(e.dataset.en,e.dataset.cn)})
  const previous=$('#task').value
  $('#task').innerHTML='<option value="">'+t('All tasks','所有任务')+'</option>'+Object.keys(info).map(k=>'<option value="'+k+'">'+info[k][cn?2:0]+'</option>').join('')
  $('#task').value=previous
  describe();counts();board()
  document.dispatchEvent(new Event('languagechange'))
}
$('#lang').onclick=()=>{
  cn=!cn
  const u=new URL(location.href)
  if(cn)u.searchParams.set('lang','zh')
  else u.searchParams.delete('lang')
  history.replaceState(null,'',u)
  language()
}
language()
document.addEventListener('DOMContentLoaded',()=>Promise.all(['cases.json','wins.json'].map(fetchText)).then(([cases,results])=>{
  wins=JSON.parse(results)
  all=JSON.parse(cases).flatMap(task=>task.pairs.map(p=>{
    const dark=[p.a,p.b].filter(k=>info[task.id][4].includes(String(task.models[k]))).length
    return {...p,task,theme:['light','mixed','dark'][dark]}
  }))
  render(all.find(p=>p.id===new URLSearchParams(location.search).get('pair'))||all[0])
  counts();board()
}).catch(()=>notify(t('Open this page through the preview server.','请使用本地服务器打开页面。'))))
