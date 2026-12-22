const switches=document.querySelectorAll('.currency-switch')
for(const control of switches){
  control.setAttribute('role','group')
  control.setAttribute('aria-label','Валюта цены')
  for(const [code,label] of [['USD','Доллар США $'],['IQD','Иракский динар']]){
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
    cost.innerHTML=formatted(price)+(previous?'<del'+(componentComparison?' class="component-price" title="Сумма цен услуг по отдельности"':'')+'>'+formatted(previous)+'</del>'+(componentComparison?'<small class="component-label" dir="ltr">по отдельности</small>':''):'')
    if(name==='На ваш выбор')link.querySelector('.desc').textContent=currency==='IQD'?'Выберите три разбора карты из категории за 5000 IQD':item.entry[3]
    const usd=item.entry[1]
    const isBook=item.kind==='Записаться'
    const benefit=isBook?'':giftFor(usd,item.kind==='Интуиция'?usd:0)
    link.href=canOrder(item)?telegram+'?text='+encodeURIComponent('Здравствуйте, Emy! Я хочу '+(isBook?'купить: ':'заказать: ')+name+'  по цене '+formatted(price)+(benefit?'\nПодарок к заказу · '+benefit:'')):telegram
    const direct=link.closest('.service')?.querySelector('.reserve')
    if(direct)direct.href=link.href
  }
  const message=currency==='IQD'&&!offersEnded()?'Подарки рассчитываются по ценам услуг в долларах США':''
  document.querySelectorAll('.currency-hint').forEach(el=>{el.hidden=!message;el.textContent=message})
  if(guide.open&&!results.hidden)showMatches(topics.find(t=>t[0]===guideHeading.textContent))
  renderOrder()
}
let initialCurrency='USD'
try{if(sessionStorage.getItem('emy-currency')==='IQD')initialCurrency='IQD'}catch{}
switchCurrency(initialCurrency)
