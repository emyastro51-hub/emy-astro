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
      '<span class="reserve">'+(canOrder(menu.get(name))?'予約':'質問する')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145ページ、アラビア語版と英語版あり</span>
        <span>📩 ずっとあなたのものになる電子版PDF</span>
        <span>🎁 占星術講座の受講生は無料</span>
      </div>
      <details class="book-details">
        <summary>本の詳細と目次</summary>
        <div class="book-description">
          <p>ホロスコープのあらゆる配置を読み解く本（天体、ハウス、アングル、アセンダント、ハウスの支配星、小惑星、アスペクト、そして結婚、移住、離婚などのサイン）</p>
          <h3>この本で何が学べますか？</h3>
          <ul class="book-topics">
            <li>ホロスコープの読み方の基本とシンボルの意味</li>
            <li>12星座がそれぞれのハウスにある場合を詳しく</li>
            <li>ハウスの支配星と、その配置の影響を詳しく</li>
            <li>すべての天体の星座とハウス</li>
            <li>逆行する天体、その影響と付き合い方を詳しく</li>
            <li>すべての小惑星、ドラゴンヘッドとドラゴンテイル、パート・オブ・フォーチュン、リリスを詳しく</li>
            <li>調和のアスペクトと緊張のアスペクトを詳しく解説</li>
            <li>恋愛結婚、離婚、パートナーとの出会い方のサイン</li>
            <li>知性と才能のサイン</li>
            <li>豊かさとお金を得るサイン</li>
            <li>あらゆる種類の名声のサイン</li>
          </ul>
          <p>ほかにも、自分のホロスコープを理解し、まわりの人やクライアントのホロスコープを読むのに役立つ詳細やサインがたくさん</p>
          <p>初心者にも、プロにも、ある程度知識があって読み解く力を伸ばしたい方にも向いた本です</p>
          <p class="book-author">著者：占星術師 Emy 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'すべて'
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
  offerTab.textContent='過去のキャンペーン'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
