const switches=document.querySelectorAll('.currency-switch')
for(const control of switches){
  control.setAttribute('role','group')
  control.setAttribute('aria-label','दाम की मुद्रा')
  for(const [code,label] of [['USD','अमेरिकी डॉलर $'],['IQD','इराकी दीनार']]){
    const btn=document.createElement('button')
    btn.type='button'
    btn.textContent=label
    btn.dataset.code=code
    btn.onclick=()=>switchCurrency(code)
    control.append(btn)
  }
}
function switchCurrency(code){
  currency=code
  updateCourse()
  document.documentElement.dataset.currency=code
  document.querySelectorAll('.currency-switch button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.code===code)))
  try {sessionStorage.setItem('emy-currency',code)} catch {}
  if(!document.getElementById('catalog'))return
  for(const [name,link] of menuLinks){
    const item=menu.get(name)
    if(item.entry[1]<=0)continue
    const {price,previous,componentComparison}=servicePrice(item)
    const cost=link.querySelector('.cost')
    cost.innerHTML=formatted(price)+(previous?'<del'+(componentComparison?' class="component-price" title="सेवाओं के अलग-अलग दामों का जोड़"':'')+'>'+formatted(previous)+'</del>'+(componentComparison?'<small class="component-label" dir="ltr">अलग-अलग</small>':''):'')
    if(name==='आपकी अपनी पसंद')link.querySelector('.desc').textContent=currency==='IQD'?'5,000 IQD वाली श्रेणी से कुंडली की तीन रीडिंग चुनें':item.entry[3]
    const usd=item.entry[1]
    const isBook=item.kind==='बुक करें'
    const benefit=isBook?'':giftFor(usd,item.kind==='अंतर्ज्ञान'?usd:0)
    link.href=canOrder(item)?telegram+'?text='+encodeURIComponent('नमस्ते Emy, '+(isBook?'मुझे यह ख़रीदना है: ':'मुझे यह बुक करना है: ')+name+' , दाम '+formatted(price)+(benefit?'\nऑर्डर का उपहार · '+benefit:'')):telegram
    const direct=link.closest('.service')?.querySelector('.reserve')
    if(direct)direct.href=link.href
  }
  const message=currency==='IQD'&&!offersEnded()?'उपहार अमेरिकी डॉलर में सेवाओं के दामों के हिसाब से तय होते हैं':''
  document.querySelectorAll('.currency-hint').forEach(el=>{el.hidden=!message;el.textContent=message})
  if(guide.open&&!results.hidden)showMatches(topics.find(t=>t[0]===guideHeading.textContent))
  renderOrder()
}
let initialCurrency='USD'
try{if(sessionStorage.getItem('emy-currency')==='IQD')initialCurrency='IQD'}catch{}
switchCurrency(initialCurrency)
