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
      '<span class="reserve">'+(canOrder(menu.get(name))?'Zarezerwuj':'Zapytaj')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 stron, po arabsku i angielsku</span>
        <span>📩 Elektroniczna kopia PDF na zawsze</span>
        <span>🎁 Za darmo dla uczestników kursu czytania horoskopu</span>
      </div>
      <details class="book-details">
        <summary>Szczegóły i spis treści książki</summary>
        <div class="book-description">
          <p>Książka interpretująca wszystkie położenia w horoskopie (planety, domy, osie, ascendenty, władców domów, asteroidy, aspekty oraz wskazania małżeństwa, emigracji, rozwodu i inne)</p>
          <h3>Czego nauczysz się z książki?</h3>
          <ul class="book-topics">
            <li>Podstawy czytania horoskopu i rozumienia symboli</li>
            <li>12 znaków w każdym domu, szczegółowo</li>
            <li>Władcy domów i wpływ ich położeń, szczegółowo</li>
            <li>Każda planeta w znakach i domach</li>
            <li>Planety w retrogradacji, ich wpływ i jak z nimi pracować, szczegółowo</li>
            <li>Wszystkie asteroidy, Węzły Księżycowe, Punkt Fortuny i Lilith, szczegółowo</li>
            <li>Aspekty harmonijne i napięte, szczegółowo wyjaśnione</li>
            <li>Znaki małżeństwa z miłości, rozwodu i tego, jak poznasz partnera</li>
            <li>Znaki inteligencji i geniuszu</li>
            <li>Znaki bogactwa i zdobywania pieniędzy</li>
            <li>Znaki wszelkiego rodzaju sławy</li>
          </ul>
          <p>I wiele innych szczegółów i wskazań, które pomagają zrozumieć własny horoskop i czytać horoskopy bliskich lub klientów</p>
          <p>Książka jest dla wszystkich: początkujących, profesjonalistów i osób z pewną wiedzą, które chcą rozwijać umiejętność czytania</p>
          <p class="book-author">Autorka: astrolożka Emy 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'Wszystko'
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
  offerTab.textContent='Poprzednie oferty'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
