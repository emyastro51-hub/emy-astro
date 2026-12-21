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
      '<span class="reserve">'+(canOrder(menu.get(name))?'Reservar':'Preguntar')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 páginas, disponible en árabe y en inglés</span>
        <span>📩 Una copia electrónica en PDF que es tuya para siempre</span>
        <span>🎁 Gratis para los alumnos del curso de cartas astrales</span>
      </div>
      <details class="book-details">
        <summary>Detalles y contenido del libro</summary>
        <div class="book-description">
          <p>Un libro que interpreta todas las posiciones de la carta (planetas, casas, ángulos, ascendentes, regentes de las casas, asteroides, aspectos, y las indicaciones de matrimonio, emigración, divorcio y más)</p>
          <h3>¿Qué aprenderás con el libro?</h3>
          <ul class="book-topics">
            <li>Las bases para leer una carta y entender sus símbolos</li>
            <li>Los 12 signos en cada casa, en detalle</li>
            <li>Los regentes de las casas y el efecto de sus posiciones, en detalle</li>
            <li>Cada planeta en los signos y en las casas</li>
            <li>Los planetas retrógrados, sus efectos y cómo trabajar con ellos, en detalle</li>
            <li>Todos los asteroides, los nodos lunares, la Parte de la Fortuna y Lilith, en detalle</li>
            <li>Los aspectos armónicos y tensos explicados en detalle</li>
            <li>Señales de un matrimonio por amor, de divorcio y de cómo conoces a tu pareja</li>
            <li>Señales de inteligencia y genialidad</li>
            <li>Señales de riqueza y de ganar dinero</li>
            <li>Señales de todo tipo de fama</li>
          </ul>
          <p>Y muchos otros detalles e indicaciones que te ayudan a entender tu propia carta y a leer las cartas de las personas de tu entorno o de tus clientes</p>
          <p>El libro es para todos: principiantes, profesionales y quienes ya saben algo y quieren mejorar su lectura</p>
          <p class="book-author">Escrito por la astróloga Emy 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'Todo'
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
  offerTab.textContent='Ofertas anteriores'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
