// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "2027 시작 패키지":["솔라 리턴 차트","행운의 점 리딩","목성 활성화"],
  "사랑과 인간관계 패키지":["시너스트리 차트","결혼과 관계 리딩","릴리트와 주노 리딩"],
  "커리어의 미래 발견":["솔라 리턴 차트","일과 부 리딩","목성 활성화","토성의 어려움 덜기"],
  "2027 골든 패키지":["출생 차트","솔라 리턴 차트"],
  "관계를 알아보기":["시너스트리 차트","컴포지트 차트"],
  "3개월 리딩":["루나 리턴 차트","루나 리턴 차트","루나 리턴 차트"],
  "직접 고르기":["행운의 점 리딩","목성 활성화","금성 활성화"],
  "친구 출생 차트 특가":["출생 차트","출생 차트"],
  "궁합 포함 사랑 패키지":["연애 리딩 패키지","두 사람의 궁합과 에너지"],
  "새해 시작 패키지":["종합 투시 리딩","상세 질문 네 개","짧은 직관 메시지"],
  "친구 리딩 패키지":["상세 질문 네 개","상세 질문 네 개"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"2027 골든 패키지":100}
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
  if(total>=50)return '무료 단일 리딩 (상당 금액:  '+money(10)+''
  if(total>=30)return '차트 포인트 두 개 무료 리딩'
  if(total>=15 || readingSubtotal>=10)return '무료 질문 하나'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='예약')giftUSD+=item.entry[1]
    if(item.kind==='직관')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
