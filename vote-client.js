let enabled=remote
const submitted=new Set()
const consent=$('#consent')
const preference='dasharena-share-votes'
consent.checked=true
try{consent.checked=sessionStorage.getItem(preference)!=='off'}catch{}
consent.onchange=()=>{
  try{sessionStorage.setItem(preference,consent.checked?'on':'off')}catch{}
  sharing()
}
let receipt=''
function sharing(){
  $('#opt').hidden=!enabled
  $('#optText').textContent=t('Share my vote anonymously with the researchers','将我的投票结果匿名分享给研究者')
  $('#previewNote').hidden=!enabled||remote
  const messages={
    private:['Vote kept in this tab','本票仅留在当前页面'],
    pending:['Submitting…','提交中…'],
    shared:remote?['Vote counted','已计票']:['Counted locally','已在本机计票'],
    duplicate:['Already submitted on this page','本页已提交过这组投票'],
    failed:['Submission not confirmed','未能确认是否提交成功'],
    skip:['No vote submitted','未提交选票']
  }
  $('#receipt').textContent=receipt?t(...messages[receipt]):enabled?'':t('Votes stay in this tab.','投票仅留在当前页面。')
}
$('#privacy').onclick=()=>{
  const intro=t('Your choice is compared with DashJudge in this tab. Revealing the answer without voting never sends a vote.','本页会在浏览器内比较你和 DashJudge 的选择。直接揭晓不会提交选票。')
  const detail=remote?t('When you vote with sharing on, we send only the pair ID and A, B or tie to our Cloudflare Worker to compare visitor preferences with DashJudge. The database stores totals by pair and choice. Cloudflare processes network requests, including IP addresses.','分享开启时，投票只向研究团队的 Cloudflare Worker 提交对局编号及 A、B 或平局，用于比较访客与 DashJudge 的偏好。数据库按对局和选项累计票数。Cloudflare 处理网络请求时会接触 IP 地址。'):t('In this preview, shared votes count only toward local test totals.','本地预览中，分享的选票仅计入本机测试票数。')
  $('#policy').textContent=intro+(enabled?' '+detail+' '+t('Sharing is on by default. Uncheck before voting to keep future choices private. This tab remembers your setting.','分享默认开启。投票前取消勾选即可停止分享后续投票。当前标签页会记住你的选择。'):t(' Vote sharing is off.',' 当前未启用收票服务。'))
  $('#prefs').showModal()
}
async function submitVote(side){
  const pair=current.id
  if(side==='skip'||!enabled||!consent.checked||submitted.has(pair)){
    receipt=side==='skip'?'skip':submitted.has(pair)?'duplicate':'private'
    sharing()
    return
  }
  submitted.add(pair)
  receipt='pending'
  sharing()
  let ok=false
  try{
    const response=await fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({pair,side}),signal:AbortSignal.timeout(8000)})
    ok=response.status===204
  }catch{}
  if(current.id===pair&&receipt==='pending'){receipt=ok?'shared':'failed';sharing()}
}
document.addEventListener('languagechange',sharing)
sharing()
if(location.hostname==='127.0.0.1')fetch('/_votes').then(r=>r.text()).then(value=>{enabled=value==='local-votes';sharing()}).catch(()=>{})
