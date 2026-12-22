// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "2027年スタートパック":["ソーラーリターン","パート・オブ・フォーチュンのリーディング","木星の活性化"],
  "恋愛と人間関係パック":["シナストリー","結婚と人間関係のリーディング","リリスとジュノーのリーディング"],
  "仕事の未来を知る":["ソーラーリターン","仕事と豊かさのリーディング","木星の活性化","土星の試練をやわらげる"],
  "2027年ゴールドパック":["出生図","ソーラーリターン"],
  "関係を知る":["シナストリー","コンポジット"],
  "3か月のリーディング":["ルナーリターン","ルナーリターン","ルナーリターン"],
  "自分で選ぶ":["パート・オブ・フォーチュンのリーディング","木星の活性化","金星の活性化"],
  "友だち同士のホロスコープ特典":["出生図","出生図"],
  "相性つき恋愛パック":["恋愛リーディングパック","ふたりの相性とエネルギー"],
  "新年のはじまりパック":["総合透視リーディング","4つの詳しい質問","直感のショートメッセージ"],
  "友だち同士のリーディングパック":["4つの詳しい質問","4つの詳しい質問"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"2027年ゴールドパック":100}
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
  if(total>=50)return '無料の単品リーディング、相当額 '+money(10)+''
  if(total>=30)return 'ホロスコープの2つのポイントの無料リーディング'
  if(total>=15 || readingSubtotal>=10)return '無料の質問1つ'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='予約')giftUSD+=item.entry[1]
    if(item.kind==='直感')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
