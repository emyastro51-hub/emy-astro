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
      '<span class="reserve">'+(canOrder(menu.get(name))?'Pesan':'Tanya')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 halaman, tersedia dalam bahasa Arab dan Inggris</span>
        <span>📩 Salinan elektronik PDF yang menjadi milikmu selamanya</span>
        <span>🎁 Gratis untuk peserta kursus astrologi</span>
      </div>
      <details class="book-details">
        <summary>Detail dan isi buku</summary>
        <div class="book-description">
          <p>Buku yang menafsirkan setiap posisi di peta (planet, rumah, sudut, ascendant, penguasa rumah, asteroid, aspek, serta tanda pernikahan, merantau, perceraian, dan lainnya)</p>
          <h3>Apa yang akan kamu pelajari dari buku ini?</h3>
          <ul class="book-topics">
            <li>Dasar-dasar membaca peta dan memahami simbolnya</li>
            <li>12 zodiak di setiap rumah, secara rinci</li>
            <li>Penguasa rumah dan pengaruh posisinya, secara rinci</li>
            <li>Setiap planet di zodiak dan rumah</li>
            <li>Memahami planet retrograde, pengaruhnya, dan cara menghadapinya, secara rinci</li>
            <li>Semua asteroid, simpul bulan, Part of Fortune, dan Lilith, secara rinci</li>
            <li>Aspek harmonis dan aspek menantang dijelaskan secara rinci</li>
            <li>Tanda pernikahan karena cinta, perceraian, dan caramu bertemu pasangan</li>
            <li>Tanda kecerdasan dan kejeniusan</li>
            <li>Tanda kekayaan dan memperoleh uang</li>
            <li>Tanda segala jenis ketenaran</li>
          </ul>
          <p>Dan banyak detail serta tanda lain yang membantumu memahami petamu sendiri dan membaca peta orang-orang di sekitarmu atau klienmu</p>
          <p>Buku ini cocok untuk semua orang: pemula, profesional, dan yang sudah punya sedikit pengetahuan dan ingin mengasah kemampuan membaca</p>
          <p class="book-author">Ditulis oleh astrolog Emy 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'Semua'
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
  offerTab.textContent='Promo sebelumnya'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
