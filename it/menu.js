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
      '<span class="reserve">'+(canOrder(menu.get(name))?'Prenota':'Chiedi')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 pagine, disponibile in arabo e in inglese</span>
        <span>📩 Una copia elettronica in PDF che resta tua per sempre</span>
        <span>🎁 Gratis per chi frequenta il corso di astrologia</span>
      </div>
      <details class="book-details">
        <summary>Dettagli e contenuti del libro</summary>
        <div class="book-description">
          <p>Un libro che interpreta ogni posizione del tema (pianeti, case, angoli, ascendenti, signori delle case, asteroidi, aspetti e le indicazioni di matrimonio, emigrazione, divorzio e altro)</p>
          <h3>Che cosa imparerai dal libro?</h3>
          <ul class="book-topics">
            <li>Le basi per leggere un tema e capirne i simboli</li>
            <li>I 12 segni in ogni casa, in dettaglio</li>
            <li>I signori delle case e l’effetto delle loro posizioni, in dettaglio</li>
            <li>Ogni pianeta nei segni e nelle case</li>
            <li>Capire i pianeti retrogradi, i loro effetti e come lavorarci, in dettaglio</li>
            <li>Tutti gli asteroidi, i nodi lunari, la Parte di Fortuna e Lilith, in dettaglio</li>
            <li>Gli aspetti armoniosi e quelli difficili spiegati in dettaglio</li>
            <li>Segni di un matrimonio d’amore, di divorzio e di come incontri il partner</li>
            <li>Segni di intelligenza e genialità</li>
            <li>Segni di ricchezza e di guadagno</li>
            <li>Segni di ogni tipo di fama</li>
          </ul>
          <p>E molti altri dettagli e indicazioni che ti aiutano a capire il tuo tema e a leggere quelli delle persone intorno a te o dei tuoi clienti</p>
          <p>Il libro è adatto a tutti: principianti, professionisti e chi ha già qualche conoscenza e vuole migliorare la propria lettura</p>
          <p class="book-author">Scritto dall’astrologa Emy 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'Tutto'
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
  offerTab.textContent='Offerte passate'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
