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
      '<span class="reserve">'+(canOrder(menu.get(name))?'حجز':'استفسار')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 صفحة</span>
        <span>📩 نسخة إلكترونية PDF تبقى عندكم مدى الحياة</span>
        <span>🎁 مجاناً لمشتركي دورة تعليم الخرائط الفلكية</span>
      </div>
      <details class="book-details">
        <summary>تفاصيل الكتاب ومحتوياته</summary>
        <div class="book-description">
          <p>كتاب يحتوي على تحليل جميع المواقع الفلكية (الكواكب والبيوت والأوتاد والطوالع وحكام البيوت والكويكبات والاتصالات ودلالات الزواج والهجرة والطلاق وغيرها)</p>
          <h3>شنو راح تتعلمون من خلال الكتاب؟</h3>
          <ul class="book-topics">
            <li>أساسيات قراءة الخريطة الفلكية وفهم رموزها</li>
            <li>تحليل الأبراج الـ12 في جميع البيوت الفلكية بالتفصيل</li>
            <li>تحليل حكام البيوت وتأثير مواقعهم بالتفصيل</li>
            <li>تحليل جميع الكواكب في الأبراج والبيوت</li>
            <li>فهم تراجعات الكواكب وتأثيراتها ومعالجتها بالتفصيل</li>
            <li>تحليل جميع الكويكبات والعقد القمرية وسهم السعادة وليليث بالتفصيل</li>
            <li>شرح الاتصالات الفلكية الإيجابية والسلبية بالتفصيل</li>
            <li>دلالات الزواج عن حب والطلاق وطريقة اللقاء بالشريك</li>
            <li>دلالات الذكاء والعبقرية</li>
            <li>دلالات الثراء والحصول على المال</li>
            <li>دلالات الشهرة بأنواعها</li>
          </ul>
          <p>والكثير من التفاصيل والدلالات الفلكية الأخرى اللي تساعدكم على فهم خرائطكم وتحليل خرائط الأشخاص المحيطين بيكم أو عملائكم</p>
          <p>الكتاب مناسب لجميع الفئات سواء للمبتدئين أو المحترفين وللي عندهم معرفة سابقة ويرغبون بتطوير مهاراتهم بالتحليل</p>
          <p class="book-author">تأليف المحللة الفلكية ايـمـي 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'الكل'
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
  offerTab.textContent='العروض السابقة'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
