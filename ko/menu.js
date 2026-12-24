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
      '<span class="reserve">'+(canOrder(menu.get(name))?'예약':'문의')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145쪽, 아랍어와 영어 제공</span>
        <span>📩 평생 소장하는 전자 PDF</span>
        <span>🎁 점성 차트 강좌 수강생은 무료</span>
      </div>
      <details class="book-details">
        <summary>책 안내와 목차</summary>
        <div class="book-description">
          <p>모든 차트 배치를 해석하는 책 (행성, 하우스, 앵글, 어센던트, 하우스 지배성, 소행성, 애스펙트, 결혼·이주·이혼의 징후 등)</p>
          <h3>책에서 무엇을 배우나요?</h3>
          <ul class="book-topics">
            <li>차트 읽기의 기초와 기호 이해</li>
            <li>모든 하우스의 12별자리, 상세 설명</li>
            <li>하우스 지배성과 배치의 영향, 상세 설명</li>
            <li>별자리와 하우스의 모든 행성</li>
            <li>역행 행성의 이해, 영향과 다루는 법 상세</li>
            <li>모든 소행성, 교점, 행운의 점, 릴리트 상세</li>
            <li>조화·긴장 애스펙트 상세 설명</li>
            <li>연애결혼, 이혼의 징후와 배우자를 만나는 방식</li>
            <li>지능과 천재성의 징후</li>
            <li>부와 재물 획득의 징후</li>
            <li>모든 종류의 명성의 징후</li>
          </ul>
          <p>그 밖에도 자신의 차트를 이해하고 주변 사람이나 고객의 차트를 읽는 데 도움이 되는 많은 세부와 징후</p>
          <p>초보자, 전문가, 어느 정도 알고 리딩 실력을 키우고 싶은 분 모두에게 맞는 책</p>
          <p class="book-author">점성가 Emy 지음 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'전체'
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
  offerTab.textContent='지난 특가'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
