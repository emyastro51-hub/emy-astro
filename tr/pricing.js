// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "2027 Başlangıç Paketi":["Güneş dönüşü haritası","Şans Noktası yorumu","Jüpiter aktivasyonu"],
  "Aşk ve İlişkiler Paketi":["Sinastri haritası","Evlilik ve ilişkiler yorumu","Lilith ve Juno yorumu"],
  "Kariyer Geleceğini Keşfet":["Güneş dönüşü haritası","İş ve servet yorumu","Jüpiter aktivasyonu","Satürn’ün zorluklarını hafifletmek"],
  "Altın Paket 2027":["Doğum haritası","Güneş dönüşü haritası"],
  "İlişkiyi Keşfet":["Sinastri haritası","Kompozit harita"],
  "Üç aylık yorum":["Ay dönüşü haritası","Ay dönüşü haritası","Ay dönüşü haritası"],
  "Kendi seçimlerin":["Şans Noktası yorumu","Jüpiter aktivasyonu","Venüs aktivasyonu"],
  "Arkadaşlara doğum haritası teklifi":["Doğum haritası","Doğum haritası"],
  "Uyumlu aşk paketi":["Aşk yorumu paketi","İki kişi arasındaki uyum ve enerji"],
  "Yeni Yıl Başlangıçları Paketi":["Tam durugörü yorumu","Dört ayrıntılı soru","Kısa sezgisel mesaj"],
  "Arkadaşlara yorum paketi":["Dört ayrıntılı soru","Dört ayrıntılı soru"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"Altın Paket 2027":100}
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
  if(total>=50)return 'Ücretsiz tekli yorum, değeri: '+money(10)+''
  if(total>=30)return 'İki harita noktasının ücretsiz yorumu'
  if(total>=15 || readingSubtotal>=10)return 'Ücretsiz bir soru'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='Kitap')giftUSD+=item.entry[1]
    if(item.kind==='Sezgi')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
