const order = new Set()
try {
  const savedNames=JSON.parse(sessionStorage.getItem('emy-picks')||'[]')
  const renamedServices={
    'Votre guide pour lire tous les thèmes astraux':'Votre guide pour lire les thèmes astraux',
    'Les trois premiers mois de 2027':'Lecture sur trois mois',
    'Offre thème natal entre amies':'Offre thème natal entre amis',
    'Formule lectures entre amies':'Formule lectures entre amis',
    'Trois points du thème que vous choisissez':'Trois points du thème de votre choix'
  }
  for(const saved of savedNames){
    const name=renamedServices[saved]||saved
    if(canOrder(menu.get(name)))order.add(name)
  }
} catch {}
const basket = document.getElementById('basket')
const bar = document.querySelector('.basket-bar')
const guideBasket = document.getElementById('guide-basket')
const checkout = document.getElementById('checkout')
const shareButton = document.getElementById('share-basket')
const openApp = document.getElementById('open-app')
const copyStatus = document.getElementById('copied')
const manualCopy = document.getElementById('manual-copy')
const copyButton = document.getElementById('copy-order')
const list = document.getElementById('order-items')
const giftText = document.getElementById('gift')
const telegram = 'https://t.me/iplan4'
const plusIcon=icon('M12 4v16M4 12h16')
const checkIcon=icon('M4 12l5 5L20 6')
const basketIcon=icon('M4 7h16l1 14H3ZM8 9V6a4 4 0 1 1 8 0v3')
const feedbackRegions=new Map()
let feedbackTimer
function orderFeedback(message){
  const container=basket.open?basket:guide.open?guide:document.body
  let feedback=feedbackRegions.get(container)
  if(!feedback){
    feedback=document.createElement('div')
    feedback.className='cart-feedback'
    feedback.setAttribute('role','status')
    feedback.setAttribute('aria-live','polite')
    if(container===guide)container.insertBefore(feedback,guideBasket)
    else container.append(feedback)
    feedbackRegions.set(container,feedback)
  }
  clearTimeout(feedbackTimer)
  for(const node of feedbackRegions.values())node.textContent=''
  feedback.textContent=message
  feedbackTimer=setTimeout(()=>{feedback.textContent=''},1800)
}
function syncAdd(button) {
  const selected=order.has(button.dataset.service)
  button.setAttribute('aria-pressed',String(selected))
  button.innerHTML=selected?checkIcon+'Ajouté':plusIcon+'Ajouter'
  button.setAttribute('aria-label',(selected?'Retirer de la commande : ':'Ajouter à la commande : ')+button.dataset.service)
}
function addControl(name) {
  const button=document.createElement('button')
  button.className='add'
  button.type='button'
  button.dataset.service=name
  syncAdd(button)
  button.onclick=()=>{
    if(!canOrder(menu.get(name))){expiry();return}
    const selected=order.has(name)
    if(selected)order.delete(name)
    else order.add(name)
    renderOrder()
    orderFeedback(selected?'Retiré du panier':'Ajouté au panier ✓')
  }
  return button
}
function setBasketMessage(message){
  copyStatus.textContent=''
  manualCopy.hidden=true
  manualCopy.value=message
  if(!message){
    for(const el of [shareButton,checkout,openApp])el.removeAttribute('href')
    return
  }
  const encoded=encodeURIComponent(message)
  shareButton.href=checkout.href=telegram+'?text='+encoded
  openApp.href='tg://resolve?domain=iplan4&text='+encoded
}
copyButton.onclick=async()=>{
  if(!archived&&offersEnded()){expiry();return}
  const draft=manualCopy.value
  if(!draft)return
  try{
    await navigator.clipboard.writeText(draft)
    if(draft===manualCopy.value)copyStatus.textContent='Panier copié. Vous pouvez coller le texte dans une conversation avec @iplan4'
  }catch{
    if(draft!==manualCopy.value)return
    manualCopy.hidden=false
    manualCopy.focus()
    manualCopy.select()
    copyStatus.textContent='Sélectionnez le texte et copiez-le dans une conversation avec @iplan4'
  }
}
function renderOrder(){
  try {sessionStorage.setItem('emy-picks',JSON.stringify([...order]))}catch{}
  document.querySelectorAll('.add').forEach(syncAdd)
  const {items,total,saving,gift}=orderSummary([...order])
  guideBasket.hidden=bar.hidden=!items.length
  if(!items.length){
    if(basket.open)basket.close()
    setBasketMessage('')
    list.replaceChildren()
    return
  }
  document.querySelectorAll('.basket-open').forEach(button=>{
    button.innerHTML=basketIcon+'<span>Panier ('+items.length+')</span><span class="bar-total"><bdi dir="ltr">'+formatted(total)+'</bdi></span>'
  })
  list.replaceChildren()
  for(const {name,price} of items){
    const row=document.createElement('div')
    row.className='order-item'
    row.innerHTML='<span>'+name+'</span><bdi dir="ltr">'+formatted(price)+'</bdi><button type="button" class="remove" aria-label="Retirer '+name+'">'+icon('M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7')+'</button>'
    row.querySelector('.remove').onclick=()=>{
      order.delete(name)
      renderOrder()
      orderFeedback('Retiré du panier')
      if(basket.open)basket.querySelector('.basket-close').focus({preventScroll:true})
    }
    list.append(row)
  }
  document.getElementById('saved').hidden=!saving
  document.querySelector('#saved bdi').textContent=formatted(saving)
  document.querySelector('#due bdi').textContent=formatted(total)
  giftText.hidden=!gift
  giftText.textContent=gift?'Cadeau de la commande · '+gift:''
  const message=[
    items.every(({name})=>menu.get(name).kind==='Livre')?'Bonjour Emy, je voudrais commander le livre':'Bonjour Emy, je voudrais confirmer ma réservation', '',
    ...items.map(({name,price},i)=>(i+1)+'. '+name+' — '+formatted(price)),
    ''
  ]
  if(saving)message.push('Réduction '+formatted(saving))
  message.push('Total '+formatted(total))
  if(gift)message.push(giftText.textContent)
  message.push('', 'Pouvez-vous me confirmer la disponibilité et le moyen de paiement ? (Envoyé depuis le site en français.)')
  setBasketMessage(message.join('\n'))
}
function initOrdering(){
  for(const [name,link] of menuLinks){
    if(!canOrder(menu.get(name)))continue
    const service=document.createElement('div')
    service.className='service'
    link.replaceWith(service)
    const actions=document.createElement('div')
    actions.className='service-actions'
    const direct=document.createElement('a')
    direct.className='reserve'
    const isBook=menu.get(name).kind==='Livre'
    direct.textContent=isBook?'Acheter':'Réserver'
    direct.target='_blank'
    direct.rel='noopener noreferrer'
    direct.href=link.href
    direct.setAttribute('aria-label',(isBook?'Acheter ':'Réserver ')+name+' sur Telegram')
    link.querySelector('.reserve').remove()
    actions.append(direct,addControl(name))
    if(isBook){
      const cover=document.createElement('button')
      cover.type='button'
      cover.className='book-cover-button'
      cover.setAttribute('aria-label','Agrandir l\'image du livre')
      cover.setAttribute('aria-haspopup','dialog')
      cover.setAttribute('aria-controls','cover-zoom')
      cover.innerHTML='<img src="../cover.webp" alt="Couverture de Votre guide pour lire les thèmes astraux" width="1290" height="1780" loading="lazy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg>'
      cover.onclick=()=>document.getElementById('cover-zoom').showModal()
      service.append(cover)
    }
    service.append(link,actions)
  }
  document.querySelectorAll('.basket-open').forEach(button=>button.onclick=()=>{
    if(!archived&&offersEnded()){expiry();return}
    if(guide.open)guide.close()
    basket.showModal()
    basket.scrollTop=0
  })
  basket.querySelector('.basket-close').onclick=()=>basket.close()
  document.getElementById('continue').onclick=()=>basket.close()
}
function retireOrdering(){
  if(basket.open)basket.close()
  if(guide.open)guide.close()
  for(const [name,item] of menu){
    if(!item.seasonal)continue
    order.delete(name)
    const link=menuLinks.get(name)
    link.href=telegram
    const service=link.closest('.service')
    service?.querySelector('.add')?.remove()
    const reserve=(service||link).querySelector('.reserve')
    if(reserve){
      reserve.textContent='Demander'
      reserve.removeAttribute('aria-label')
      if(reserve.tagName==='A')reserve.href=telegram
    }
  }
}
initOrdering()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)expiry()})
document.addEventListener('click',e=>{
  const link=e.target.closest('a')
  if(!archived&&offersEnded()&&link&&link.id!=='course-contact'&&(link===openApp||link.href.startsWith(telegram+'?'))){
    e.preventDefault()
    expiry()
  }
},true)
