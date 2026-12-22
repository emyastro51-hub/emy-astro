const switches=document.querySelectorAll('.currency-switch')
for(const control of switches){
  control.setAttribute('role','group')
  control.setAttribute('aria-label','価格の通貨')
  for(const [code,label] of [['USD','米ドル $'],['IQD','イラク・ディナール']]){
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
    cost.innerHTML=formatted(price)+(previous?'<del'+(componentComparison?' class="component-price" title="各サービスを別々に買った場合の合計"':'')+'>'+formatted(previous)+'</del>'+(componentComparison?'<small class="component-label" dir="ltr">別々に買うと</small>':''):'')
    if(name==='自分で選ぶ')link.querySelector('.desc').textContent=currency==='IQD'?'5,000 IQD の価格帯からホロスコープのリーディングを3つ選べます':item.entry[3]
    const usd=item.entry[1]
    const isBook=item.kind==='予約'
    const benefit=isBook?'':giftFor(usd,item.kind==='直感'?usd:0)
    link.href=canOrder(item)?telegram+'?text='+encodeURIComponent('Emy さん、こんにちは。 '+(isBook?'購入希望： ':'予約希望： ')+name+'  / 料金 '+formatted(price)+(benefit?'\nご注文の特典 · '+benefit:'')):telegram
    const direct=link.closest('.service')?.querySelector('.reserve')
    if(direct)direct.href=link.href
  }
  const message=currency==='IQD'&&!offersEnded()?'特典はサービスの米ドル価格をもとに決まります':''
  document.querySelectorAll('.currency-hint').forEach(el=>{el.hidden=!message;el.textContent=message})
  if(guide.open&&!results.hidden)showMatches(topics.find(t=>t[0]===guideHeading.textContent))
  renderOrder()
}
let initialCurrency='USD'
try{if(sessionStorage.getItem('emy-currency')==='IQD')initialCurrency='IQD'}catch{}
switchCurrency(initialCurrency)
