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
      '<span class="reserve">'+(canOrder(menu.get(name))?'Rezervasyon':'Sor')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 sayfa, Arapça ve İngilizce olarak mevcut</span>
        <span>📩 Ömür boyu senin olan elektronik PDF kopya</span>
        <span>🎁 Astroloji haritası kursu öğrencilerine ücretsiz</span>
      </div>
      <details class="book-details">
        <summary>Kitabın ayrıntıları ve içeriği</summary>
        <div class="book-description">
          <p>Haritadaki her yerleşimi yorumlayan bir kitap (gezegenler, evler, açılar ekseni, yükselenler, ev yöneticileri, asteroitler, açılar ile evlilik, göç, boşanma ve daha fazlasının işaretleri)</p>
          <h3>Kitaptan neler öğreneceksin?</h3>
          <ul class="book-topics">
            <li>Bir haritayı okumanın temelleri ve sembollerinin anlamı</li>
            <li>Her evdeki 12 burç, ayrıntılı</li>
            <li>Ev yöneticileri ve yerleşimlerinin etkisi, ayrıntılı</li>
            <li>Burçlarda ve evlerde her gezegen</li>
            <li>Retro gezegenleri, etkilerini ve onlarla nasıl çalışılacağını anlamak, ayrıntılı</li>
            <li>Tüm asteroitler, Ay düğümleri, Şans Noktası ve Lilith, ayrıntılı</li>
            <li>Uyumlu ve zorlayıcı açıların ayrıntılı açıklaması</li>
            <li>Aşk evliliğinin, boşanmanın ve partnerinle nasıl tanışacağının işaretleri</li>
            <li>Zekâ ve dehanın işaretleri</li>
            <li>Zenginliğin ve para kazanmanın işaretleri</li>
            <li>Her türlü şöhretin işaretleri</li>
          </ul>
          <p>Ve kendi haritanı anlamana, çevrendekilerin ya da danışanlarının haritalarını okumana yardımcı olan daha birçok ayrıntı ve işaret</p>
          <p>Kitap herkese uygun: yeni başlayanlar, profesyoneller ve biraz bilgisi olup yorumunu geliştirmek isteyenler</p>
          <p class="book-author">Astrolog Emy tarafından yazıldı 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'Tümü'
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
  offerTab.textContent='Geçmiş teklifler'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
