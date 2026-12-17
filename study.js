function sizeMatrix(){
  const table=$('.heat')
  if(!table)return
  const labels=matchMedia('(max-width:540px)').matches?136:164
  const cell=Math.max(79,Math.floor(($('#board').clientWidth-labels-40)/8))
  table.style.width=(labels+40+cell*8)+'px'
}
new ResizeObserver(sizeMatrix).observe($('#board'))
function matrixView(keys){
  const table=document.createElement('table')
  table.className='heat'
  const short=['GPT',t('Human','人类'),'GLM','Claude','DeepSeek','Gemini','Kimi','Grok']
  table.innerHTML='<thead><tr><th>'+t('Win rate','胜率')+'</th>'+short.map(k=>'<th scope="col">'+k+'</th>').join('')+'</tr></thead>'
  const body=table.createTBody()
  const cap=$('#caption')
  const explain=t('Select a cell for the exact win count. Each row competes against the columns.','行对列的胜率。选择单元格可查看胜场数。')
  $('#board').replaceChildren(table)
  sizeMatrix()
  cap.textContent=explain
  keys.forEach((k,i)=>{
    const row=body.insertRow()
    row.innerHTML='<th scope="row">'+label(k)+'</th>'
    keys.forEach((other,j)=>{
      const cell=row.insertCell()
      if(i===j){cell.textContent='—';return}
      const a=wins[k][j],n=a+wins[other][i],r=a/n
      const b=document.createElement('button')
      const color=r>=.5?[34,70,192]:[175,65,18]
      const f=Math.abs(2*r-1)
      b.style.background='rgb('+color.map((v,h)=>Math.round([246,248,253][h]*(1-f)+v*f)).join(',')+')'
      b.style.color=f>.61?'#fff':'#101a35'
      b.textContent=(100*r).toFixed(1)+'%'
      const detail=label(k)+t(' won ',' 对 ')+(cn?label(other)+' 取得 ': '')+a+' / '+n+t(' against '+label(other),' 胜')+' · '+b.textContent
      b.setAttribute('aria-label',detail)
      b.onmouseenter=b.onfocus=b.onclick=()=>{
        cap.textContent=detail
        table.querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'))
        row.cells[0].classList.add('lit')
        table.rows[0].cells[j+1].classList.add('lit')
      }
      cell.append(b)
    })
  })
}

function buttons(root,labels,index,run){
  const nodes=labels.map((text,i)=>{
    const btn=document.createElement('button')
    btn.textContent=text
    btn.setAttribute('aria-pressed',i===index)
    btn.onclick=()=>run(i)
    return btn
  })
  root.replaceChildren(...nodes)
}
