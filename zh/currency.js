const switches=document.querySelectorAll('.currency-switch')
for(const control of switches){
  control.setAttribute('role','group')
  control.setAttribute('aria-label','价格货币')
  for(const [code,label] of [['USD','美元 $'],['IQD','伊拉克第纳尔']]){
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
    cost.innerHTML=formatted(price)+(previous?'<del'+(componentComparison?' class="component-price" title="各项服务单独购买的价格总和"':'')+'>'+formatted(previous)+'</del>'+(componentComparison?'<small class="component-label" dir="ltr">单独购买</small>':''):'')
    if(name==='你自己选')link.querySelector('.desc').textContent=currency==='IQD'?'从 5,000 IQD 档中任选三项星盘解读':item.entry[3]
    const usd=item.entry[1]
    const isBook=item.kind==='预约'
    const benefit=isBook?'':giftFor(usd,item.kind==='直觉'?usd:0)
    link.href=canOrder(item)?telegram+'?text='+encodeURIComponent('你好 Emy， '+(isBook?'我想购买： ':'我想预约： ')+name+'  价格 '+formatted(price)+(benefit?'\n订单礼物 · '+benefit:'')):telegram
    const direct=link.closest('.service')?.querySelector('.reserve')
    if(direct)direct.href=link.href
  }
  const message=currency==='IQD'&&!offersEnded()?'礼物按服务的美元价格计算':''
  document.querySelectorAll('.currency-hint').forEach(el=>{el.hidden=!message;el.textContent=message})
  if(guide.open&&!results.hidden)showMatches(topics.find(t=>t[0]===guideHeading.textContent))
  renderOrder()
}
let initialCurrency='USD'
try{if(sessionStorage.getItem('emy-currency')==='IQD')initialCurrency='IQD'}catch{}
switchCurrency(initialCurrency)
