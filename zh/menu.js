const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const nav=document.getElementById('filters'),main=document.getElementById('catalog')
const offerTab=document.getElementById('offer-tab'),regularTab=document.getElementById('regular-tab')
const menuLinks=new Map()
const chartIds=['natal','compatibility','annual','geo','month','event-chart','composite']
let activeList
let archived=false
const sections=groups.map(([n,d,rows],groupIndex)=>{
  const section=document.createElement('section')
  section.innerHTML='<h2>'+icon(d)+n+'</h2><div class="grid"></div>'
  const grid=section.querySelector('.grid')
  rows.forEach(([name,p,o,b],i)=>{
    const link=document.createElement('a')
    link.className='row'
    link.target='_blank'
    link.rel='noopener noreferrer'
    link.href='https://t.me/iplan4'
    if(groupIndex===seasonalGroups.length)link.id=chartIds[i]
    link.innerHTML='<div class="info"><div class="name">'+name+'</div>'+(b?'<p class="desc">'+b+'</p>':'')+'</div>'+
      (p>0?'<div dir="ltr" class="cost"></div>':'')+
      '<span class="reserve">'+(canOrder(menu.get(name))?'预约':'咨询')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 页，有阿拉伯文版和英文版</span>
        <span>📩 电子版 PDF，永久归你所有</span>
        <span>🎁 占星课程学员免费</span>
      </div>
      <details class="book-details">
        <summary>书籍详情与目录</summary>
        <div class="book-description">
          <p>一本解读星盘中每一个位置的书（行星、宫位、四轴、上升、宫主星、小行星、相位，以及婚姻、移民、离婚等迹象）</p>
          <h3>你能从这本书学到什么？</h3>
          <ul class="book-topics">
            <li>解读星盘的基础和理解星盘符号</li>
            <li>12 个星座落在每个宫位，详细讲解</li>
            <li>宫主星及其位置的影响，详细讲解</li>
            <li>每颗行星落在各星座和各宫位</li>
            <li>理解逆行行星、它们的影响以及如何应对，详细讲解</li>
            <li>所有小行星、月交点、福点和莉莉丝，详细讲解</li>
            <li>和谐相位与紧张相位的详细讲解</li>
            <li>恋爱结婚、离婚以及你如何遇见伴侣的迹象</li>
            <li>聪明和天才的迹象</li>
            <li>财富和赚钱的迹象</li>
            <li>各种名气的迹象</li>
          </ul>
          <p>还有许多其他细节和迹象，帮助你理解自己的星盘，并解读身边的人或客户的星盘</p>
          <p>这本书适合所有人：初学者、专业人士，以及有一定基础、想提升解读能力的人</p>
          <p class="book-author">作者：占星师 Emy 🪐</p>
        </div>
      </details>`
    section.append(details)
    main.prepend(section)
  }
  else main.append(section)
  return section
})
function displayList(list){
  activeList=list
  const isRegular=list===regularGroups
  const visibleList=[bookGroup,...list]
  regularTab.setAttribute('aria-pressed',String(isRegular))
  offerTab.setAttribute('aria-pressed',String(!isRegular))
  document.querySelector('.season-line').hidden=isRegular||archived
  document.getElementById('archive-note').hidden=isRegular||!archived
  nav.replaceChildren()
  function filter(chosen){
    sections.forEach((section,i)=>section.hidden=!visibleList.includes(groups[i])||!!chosen&&chosen!==groups[i])
    Array.from(nav.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===visibleList.indexOf(chosen)+1)))
  }
  for(const group of [null,...visibleList]){
    const button=document.createElement('button')
    button.type='button'
    button.innerHTML=group?icon(group[1])+group[0]:'全部'
    button.onclick=()=>filter(group)
    nav.append(button)
  }
  filter(null)
}
function selectList(list){
  displayList(list)
  try{history.replaceState(null,'',list===regularGroups?'#regular':'#prices')}catch{}
}
offerTab.onclick=()=>selectList(seasonalGroups)
regularTab.onclick=()=>selectList(regularGroups)
function openCatalogLink(){
  const hash=location.hash.slice(1)
  const chart=chartIds.includes(hash)?hash:null
  displayList(chart||hash==='regular'||offersEnded()?regularGroups:seasonalGroups)
  if(hash==='book')requestAnimationFrame(()=>document.getElementById('book').scrollIntoView({block:'start'}))
  if(chart||hash==='regular'){
    requestAnimationFrame(()=>{
      if(activeList===regularGroups)document.getElementById(chart||'prices').scrollIntoView({block:chart?'center':'start'})
    })
  }
}
window.addEventListener('hashchange',openCatalogLink)
openCatalogLink()
function expiry(){
  if(!offersEnded()||archived)return
  archived=true
  offerTab.textContent='往期优惠'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
