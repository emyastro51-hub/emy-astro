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
      '<span class="reserve">'+(canOrder(menu.get(name))?'बुक करें':'पूछें')+'</span>'
    grid.append(link)
    menuLinks.set(name,link)
  })
  if(groups[groupIndex]===bookGroup){
    section.id='book'
    const details=document.createElement('div')
    details.className='book-information'
    details.innerHTML=`
      <div class="book-facts">
        <span>📚 145 पन्ने, अरबी और अंग्रेज़ी में उपलब्ध</span>
        <span>📩 PDF ई-कॉपी जो हमेशा आपकी रहेगी</span>
        <span>🎁 ज्योतिष कोर्स के छात्रों के लिए मुफ़्त</span>
      </div>
      <details class="book-details">
        <summary>किताब की जानकारी और विषय-सूची</summary>
        <div class="book-description">
          <p>एक किताब जो कुंडली की हर स्थिति की व्याख्या करती है (ग्रह, भाव, कोण, लग्न, भावों के स्वामी, क्षुद्रग्रह, दृष्टियाँ, और शादी, विदेश बसने, तलाक़ और बहुत-से संकेत)</p>
          <h3>किताब से आप क्या सीखेंगे?</h3>
          <ul class="book-topics">
            <li>कुंडली पढ़ने और उसके चिह्न समझने की बुनियादी बातें</li>
            <li>हर भाव में 12 राशियाँ, विस्तार से</li>
            <li>भावों के स्वामी और उनकी स्थिति का असर, विस्तार से</li>
            <li>हर ग्रह राशियों और भावों में</li>
            <li>वक्री ग्रहों, उनके असर और उनके साथ काम करने के तरीक़े को समझना, विस्तार से</li>
            <li>सभी क्षुद्रग्रह, राहु-केतु, भाग्य बिंदु और लिलिथ, विस्तार से</li>
            <li>सामंजस्यपूर्ण और चुनौतीपूर्ण दृष्टियों की विस्तृत व्याख्या</li>
            <li>प्रेम विवाह, तलाक़ और साथी से मिलने के तरीक़े के संकेत</li>
            <li>बुद्धि और प्रतिभा के संकेत</li>
            <li>धन और कमाई के संकेत</li>
            <li>हर तरह की शोहरत के संकेत</li>
          </ul>
          <p>और बहुत-सी दूसरी बारीकियाँ और संकेत जो आपको अपनी कुंडली समझने और अपने आसपास के लोगों या ग्राहकों की कुंडलियाँ पढ़ने में मदद करते हैं</p>
          <p>यह किताब सबके लिए है: शुरुआत करने वाले, पेशेवर, और वे जिन्हें थोड़ी जानकारी है और जो पढ़ने का हुनर बढ़ाना चाहते हैं</p>
          <p class="book-author">ज्योतिषी Emy द्वारा लिखित 🪐</p>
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
    button.innerHTML=group?icon(group[1])+group[0]:'सभी'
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
  offerTab.textContent='पिछले ऑफ़र'
  retireOrdering()
  displayList(regularGroups)
  switchCurrency(currency)
}
