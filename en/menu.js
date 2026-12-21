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
      '<span class="reserve">'+(canOrder(menu.get(name))?'Book':'Ask')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 pages, available in Arabic and English</span>
        <span>📩 An electronic PDF copy that is yours for life</span>
        <span>🎁 Free for students of the astrology chart course</span>
      </div>
      <details class="book-details">
        <summary>Book details and contents</summary>
        <div class="book-description">
          <p>A book that interprets every chart placement (planets, houses, angles, ascendants, house rulers, asteroids, aspects, and the indications of marriage, emigration, divorce and more)</p>
          <h3>What will you learn from the book?</h3>
          <ul class="book-topics">
            <li>The basics of reading a chart and understanding its symbols</li>
            <li>The 12 signs in every house, in detail</li>
            <li>The house rulers and the effect of their placements, in detail</li>
            <li>Every planet in the signs and houses</li>
            <li>Understanding retrograde planets, their effects and how to work with them, in detail</li>
            <li>All the asteroids, the lunar nodes, the Part of Fortune and Lilith, in detail</li>
            <li>Harmonious and challenging aspects explained in detail</li>
            <li>Signs of a love marriage, of divorce, and of how you meet your partner</li>
            <li>Signs of intelligence and genius</li>
            <li>Signs of wealth and of gaining money</li>
            <li>Signs of every kind of fame</li>
          </ul>
          <p>And many other details and indications that help you understand your own chart and read the charts of the people around you or your clients</p>
          <p>The book suits everyone: beginners, professionals, and those with some knowledge who want to develop their reading skills</p>
          <p class="book-author">Written by astrologer Emy 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'All'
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
  offerTab.textContent='Past offers'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
