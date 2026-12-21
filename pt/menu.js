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
      '<span class="reserve">'+(canOrder(menu.get(name))?'Reservar':'Perguntar')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 páginas, disponível em árabe e inglês</span>
        <span>📩 Uma cópia digital em PDF que é sua para sempre</span>
        <span>🎁 Grátis para os alunos do curso de mapas astrais</span>
      </div>
      <details class="book-details">
        <summary>Detalhes e conteúdo do livro</summary>
        <div class="book-description">
          <p>Um livro que interpreta cada posição do mapa (planetas, casas, ângulos, ascendentes, regentes das casas, asteroides, aspectos e os sinais de casamento, emigração, divórcio e muito mais)</p>
          <h3>O que você vai aprender com o livro?</h3>
          <ul class="book-topics">
            <li>O básico da leitura de um mapa e do significado dos seus símbolos</li>
            <li>Os 12 signos em cada casa, em detalhe</li>
            <li>Os regentes das casas e o efeito das suas posições, em detalhe</li>
            <li>Cada planeta nos signos e nas casas</li>
            <li>Entender os planetas retrógrados, os seus efeitos e como lidar com eles, em detalhe</li>
            <li>Todos os asteroides, os nodos lunares, a Parte da Fortuna e Lilith, em detalhe</li>
            <li>Os aspectos harmoniosos e desafiadores explicados em detalhe</li>
            <li>Sinais de casamento por amor, de divórcio e de como você conhece o seu parceiro</li>
            <li>Sinais de inteligência e genialidade</li>
            <li>Sinais de riqueza e de ganhar dinheiro</li>
            <li>Sinais de todo tipo de fama</li>
          </ul>
          <p>E muitos outros detalhes e indicações que ajudam você a entender o seu próprio mapa e a ler os mapas das pessoas à sua volta ou dos seus clientes</p>
          <p>O livro serve para todos: iniciantes, profissionais e quem já tem algum conhecimento e quer desenvolver a sua leitura</p>
          <p class="book-author">Escrito pela astróloga Emy 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'Todos'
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
