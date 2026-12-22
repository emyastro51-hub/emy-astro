// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "Paket Awal 2027":["Peta solar return","Pembacaan Part of Fortune","Mengaktifkan Jupiter"],
  "Paket Cinta dan Hubungan":["Peta sinastri","Pembacaan pernikahan dan hubungan","Pembacaan Lilith dan Juno"],
  "Temukan Masa Depan Kariermu":["Peta solar return","Pembacaan pekerjaan dan kekayaan","Mengaktifkan Jupiter","Meringankan kesulitan Saturnus"],
  "Paket Emas 2027":["Peta kelahiran","Peta solar return"],
  "Kenali Hubunganmu":["Peta sinastri","Peta komposit"],
  "Pembacaan tiga bulan":["Peta lunar return","Peta lunar return","Peta lunar return"],
  "Pilihanmu sendiri":["Pembacaan Part of Fortune","Mengaktifkan Jupiter","Mengaktifkan Venus"],
  "Promo peta kelahiran untuk sahabat":["Peta kelahiran","Peta kelahiran"],
  "Paket cinta dengan kecocokan":["Paket pembacaan cinta","Kecocokan dan energi antara dua orang"],
  "Paket Awal Tahun Baru":["Pembacaan kewaskitaan lengkap","Empat pertanyaan mendetail","Pesan intuitif singkat"],
  "Paket pembacaan untuk sahabat":["Empat pertanyaan mendetail","Empat pertanyaan mendetail"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"Paket Emas 2027":100}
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
  if(total>=50)return 'Satu pembacaan gratis senilai '+money(10)+''
  if(total>=30)return 'Pembacaan gratis dua titik peta'
  if(total>=15 || readingSubtotal>=10)return 'Satu pertanyaan gratis'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='Pesan')giftUSD+=item.entry[1]
    if(item.kind==='Intuisi')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
