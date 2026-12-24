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
      '<span class="reserve">'+(canOrder(menu.get(name))?'Đặt':'Hỏi')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 trang, có bản tiếng Ả Rập và tiếng Anh</span>
        <span>📩 Bản PDF điện tử, của bạn trọn đời</span>
        <span>🎁 Miễn phí cho học viên khóa bản đồ sao</span>
      </div>
      <details class="book-details">
        <summary>Chi tiết và mục lục sách</summary>
        <div class="book-description">
          <p>Cuốn sách luận giải mọi vị trí trên bản đồ (hành tinh, nhà, góc, cung Mọc, chủ nhà, tiểu hành tinh, góc chiếu, dấu hiệu hôn nhân, di cư, ly hôn và hơn thế)</p>
          <h3>Bạn học được gì từ sách?</h3>
          <ul class="book-topics">
            <li>Nền tảng đọc bản đồ sao và hiểu các ký hiệu</li>
            <li>12 cung trong từng nhà, chi tiết</li>
            <li>Chủ nhà và ảnh hưởng theo vị trí, chi tiết</li>
            <li>Từng hành tinh trong các cung và nhà</li>
            <li>Hiểu hành tinh nghịch hành, ảnh hưởng và cách ứng phó, chi tiết</li>
            <li>Tất cả tiểu hành tinh, La Hầu, Kế Đô, Điểm May Mắn và Lilith, chi tiết</li>
            <li>Giải thích chi tiết góc chiếu thuận và góc chiếu thử thách</li>
            <li>Dấu hiệu hôn nhân vì tình, ly hôn, và cách bạn gặp bạn đời</li>
            <li>Dấu hiệu thông minh và thiên tài</li>
            <li>Dấu hiệu giàu có và kiếm được tiền</li>
            <li>Dấu hiệu của mọi kiểu danh tiếng</li>
          </ul>
          <p>Và nhiều chi tiết, dấu hiệu khác giúp bạn hiểu lá số của mình và đọc cho người thân hoặc khách hàng</p>
          <p>Sách hợp với mọi người: người mới, người chuyên, và người đã biết đôi chút muốn nâng tay nghề đọc</p>
          <p class="book-author">Tác giả: nhà chiêm tinh Emy 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'Tất cả'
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
  offerTab.textContent='Ưu đãi cũ'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
