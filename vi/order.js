const order = new Set()
try {
  const savedNames=JSON.parse(sessionStorage.getItem('emy-picks')||'[]')
  const renamedServices={
    'Cẩm nang đọc mọi bản đồ sao':'Cẩm nang đọc bản đồ sao',
    'Ba tháng đầu năm 2027':'Luận giải ba tháng',
    'Ưu đãi bản đồ sao cho bạn gái thân':'Ưu đãi bản đồ sao cho bạn bè',
    'Gói luận giải cho bạn gái thân':'Gói luận giải cho bạn bè',
    'Ba điểm trên bản đồ do bạn chọn':'Ba điểm trên bản đồ do bạn chọn'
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
  button.innerHTML=selected?checkIcon+'Đã thêm':plusIcon+'Thêm'
  button.setAttribute('aria-label',(selected?'Bỏ khỏi đơn: ':'Thêm vào đơn: ')+button.dataset.service)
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
    orderFeedback(selected?'Đã bỏ khỏi giỏ':'Đã thêm vào giỏ ✓')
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
    if(draft===manualCopy.value)copyStatus.textContent='Đã chép giỏ hàng. Bạn có thể dán vào cuộc trò chuyện với @iplan4'
  }catch{
    if(draft!==manualCopy.value)return
    manualCopy.hidden=false
    manualCopy.focus()
    manualCopy.select()
    copyStatus.textContent='Chọn đoạn chữ và chép vào cuộc trò chuyện với @iplan4'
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
    button.innerHTML=basketIcon+'<span>Giỏ hàng ('+items.length+')</span><span class="bar-total"><bdi dir="ltr">'+formatted(total)+'</bdi></span>'
  })
  list.replaceChildren()
  for(const {name,price} of items){
    const row=document.createElement('div')
    row.className='order-item'
    row.innerHTML='<span>'+name+'</span><bdi dir="ltr">'+formatted(price)+'</bdi><button type="button" class="remove" aria-label="Xóa '+name+'">'+icon('M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7')+'</button>'
    row.querySelector('.remove').onclick=()=>{
      order.delete(name)
      renderOrder()
      orderFeedback('Đã bỏ khỏi giỏ')
      if(basket.open)basket.querySelector('.basket-close').focus({preventScroll:true})
    }
    list.append(row)
  }
  document.getElementById('saved').hidden=!saving
  document.querySelector('#saved bdi').textContent=formatted(saving)
  document.querySelector('#due bdi').textContent=formatted(total)
  giftText.hidden=!gift
  giftText.textContent=gift?'Quà của đơn · '+gift:''
  const message=[
    items.every(({name})=>menu.get(name).kind==='Đặt lịch')?'Chào Emy, mình muốn đặt mua sách':'Chào Emy, mình muốn xác nhận lịch đặt', '',
    ...items.map(({name,price},i)=>(i+1)+'. '+name+' — '+formatted(price)),
    ''
  ]
  if(saving)message.push('Giảm giá '+formatted(saving))
  message.push('Tổng cộng '+formatted(total))
  if(gift)message.push(giftText.textContent)
  message.push('', 'Bạn xác nhận giúp còn lịch và cách thanh toán nhé? (Gửi từ trang tiếng Việt.)')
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
    const isBook=menu.get(name).kind==='Đặt lịch'
    direct.textContent=isBook?'Mua':'Đặt'
    direct.target='_blank'
    direct.rel='noopener noreferrer'
    direct.href=link.href
    direct.setAttribute('aria-label',(isBook?'Mua ':'Đặt ')+name+' trên Telegram')
    link.querySelector('.reserve').remove()
    actions.append(direct,addControl(name))
    if(isBook){
      const cover=document.createElement('button')
      cover.type='button'
      cover.className='book-cover-button'
      cover.setAttribute('aria-label','Phóng to ảnh sách')
      cover.setAttribute('aria-haspopup','dialog')
      cover.setAttribute('aria-controls','cover-zoom')
      cover.innerHTML='<img src="../cover.webp" alt="Bìa sách Cẩm nang đọc bản đồ sao" width="1290" height="1780" loading="lazy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg>'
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
      reserve.textContent='Hỏi'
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
