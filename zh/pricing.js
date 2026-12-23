// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "2027 开年套餐":["太阳返照盘","福点解读","激活木星"],
  "爱情与关系套餐":["合盘","婚姻与关系解读","莉莉丝与婚神星解读"],
  "探索你的事业未来":["太阳返照盘","工作与财富解读","激活木星","化解土星的考验"],
  "2027 黄金套餐":["出生星盘","太阳返照盘"],
  "看清这段关系":["合盘","组合盘"],
  "三个月解读":["月亮返照盘","月亮返照盘","月亮返照盘"],
  "你自己选":["福点解读","激活木星","激活金星"],
  "闺蜜出生星盘优惠":["出生星盘","出生星盘"],
  "含配对的爱情套餐":["爱情解读套餐","两人之间的契合与能量"],
  "新年新开始套餐":["完整通灵解读","四个详细问题","快速直觉讯息"],
  "闺蜜解读套餐":["四个详细问题","四个详细问题"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"2027 黄金套餐":100}
function servicePrice(item){
  const [,usd,wasUSD,,iqd,wasIQD]=item.entry
  const price=currency==='IQD'?(iqd??dinars(usd)):usd
  const fixed=listPrice[item.entry[0]]
  if(fixed){const prior=currency==='IQD'?dinars(fixed):fixed;return {price,previous:prior>price?prior:0,componentComparison:false}}
  const parts=bundleParts[item.entry[0]]
  const prior=parts?parts.reduce((total,name)=>{
    const [,partUSD,,,partIQD]=menu.get(name).entry
    return total+(currency==='IQD'?(partIQD??dinars(partUSD)):partUSD)
  },0):(currency==='IQD'?(wasIQD??dinars(wasUSD||0)):wasUSD)
  return {price,previous:prior>price?prior:0,componentComparison:!!parts}
}
function giftFor(total,readingSubtotal){
  if(offersEnded())return ''
  if(total>=50)return '一次免费单项解读，价值 '+money(10)+''
  if(total>=30)return '免费解读星盘中的两个点'
  if(total>=15 || readingSubtotal>=10)return '一个免费问题'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='预约')giftUSD+=item.entry[1]
    if(item.kind==='直觉')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
