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
      '<span class="reserve">'+(canOrder(menu.get(name))?'Réserver':'Demander')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 pages, disponible en arabe et en anglais</span>
        <span>📩 Une copie électronique en PDF, à vous pour toujours</span>
        <span>🎁 Offert aux élèves du cours de thèmes astraux</span>
      </div>
      <details class="book-details">
        <summary>Détails et contenu du livre</summary>
        <div class="book-description">
          <p>Un livre qui interprète toutes les positions du thème (planètes, maisons, angles, ascendants, maîtres des maisons, astéroïdes, aspects, et les indications de mariage, d'émigration, de divorce et plus encore)</p>
          <h3>Qu'allez-vous apprendre dans ce livre ?</h3>
          <ul class="book-topics">
            <li>Les bases pour lire un thème et comprendre ses symboles</li>
            <li>Les 12 signes dans chaque maison, en détail</li>
            <li>Les maîtres des maisons et l'effet de leurs positions, en détail</li>
            <li>Chaque planète dans les signes et les maisons</li>
            <li>Les planètes rétrogrades, leurs effets et comment travailler avec elles, en détail</li>
            <li>Tous les astéroïdes, les nœuds lunaires, la Part de Fortune et Lilith, en détail</li>
            <li>Les aspects harmonieux et tendus expliqués en détail</li>
            <li>Les signes d'un mariage d'amour, de divorce, et de la façon dont vous rencontrez votre partenaire</li>
            <li>Les signes d'intelligence et de génie</li>
            <li>Les signes de richesse et de gains d'argent</li>
            <li>Les signes de toutes les formes de célébrité</li>
          </ul>
          <p>Et bien d'autres détails et indications qui vous aident à comprendre votre propre thème et à lire celui de votre entourage ou de vos clients</p>
          <p>Ce livre convient à tous : débutants, professionnels, et à ceux qui ont déjà quelques connaissances et veulent progresser</p>
          <p class="book-author">Écrit par l'astrologue Emy 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'Tout'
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
  offerTab.textContent='Offres passées'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
