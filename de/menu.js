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
      '<span class="reserve">'+(canOrder(menu.get(name))?'Buchen':'Fragen')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 Seiten, erhältlich auf Arabisch und Englisch</span>
        <span>📩 Eine elektronische PDF-Ausgabe, die dir für immer gehört</span>
        <span>🎁 Kostenlos für Teilnehmende des Horoskop-Kurses</span>
      </div>
      <details class="book-details">
        <summary>Details und Inhalt des Buches</summary>
        <div class="book-description">
          <p>Ein Buch, das jede Horoskopstellung deutet (Planeten, Häuser, Achsen, Aszendenten, Häuserherrscher, Asteroiden, Aspekte sowie die Anzeichen für Ehe, Auswanderung, Scheidung und mehr)</p>
          <h3>Was lernst du aus dem Buch?</h3>
          <ul class="book-topics">
            <li>Die Grundlagen der Horoskopdeutung und die Bedeutung seiner Symbole</li>
            <li>Die 12 Zeichen in jedem Haus, ausführlich</li>
            <li>Die Häuserherrscher und die Wirkung ihrer Stellungen, ausführlich</li>
            <li>Jeder Planet in den Zeichen und Häusern</li>
            <li>Rückläufige Planeten verstehen, ihre Wirkung und wie man mit ihnen umgeht, ausführlich</li>
            <li>Alle Asteroiden, die Mondknoten, der Glückspunkt und Lilith, ausführlich</li>
            <li>Harmonische und herausfordernde Aspekte ausführlich erklärt</li>
            <li>Anzeichen für eine Liebesheirat, für Scheidung und dafür, wie du deinen Partner kennenlernst</li>
            <li>Anzeichen für Intelligenz und Genialität</li>
            <li>Anzeichen für Reichtum und Geldgewinn</li>
            <li>Anzeichen für jede Art von Ruhm</li>
          </ul>
          <p>Und viele weitere Details und Hinweise, die dir helfen, dein eigenes Horoskop zu verstehen und die Horoskope deines Umfelds oder deiner Kunden zu deuten</p>
          <p>Das Buch eignet sich für alle: Einsteiger, Profis und alle mit Vorkenntnissen, die ihre Deutung verbessern möchten</p>
          <p class="book-author">Geschrieben von der Astrologin Emy 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'Alle'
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
  offerTab.textContent='Frühere Angebote'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
