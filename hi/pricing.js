// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "2027 की शुरुआत पैकेज":["सोलर रिटर्न कुंडली","भाग्य बिंदु की रीडिंग","बृहस्पति को सक्रिय करना"],
  "प्यार और रिश्ते पैकेज":["सिनेस्ट्री कुंडली","शादी और रिश्तों की रीडिंग","लिलिथ और जूनो की रीडिंग"],
  "अपने करियर का भविष्य जानें":["सोलर रिटर्न कुंडली","काम और धन की रीडिंग","बृहस्पति को सक्रिय करना","शनि की कठिनाइयाँ कम करना"],
  "गोल्डन पैकेज 2027":["जन्म कुंडली","सोलर रिटर्न कुंडली"],
  "अपने रिश्ते को जानें":["सिनेस्ट्री कुंडली","कंपोज़िट कुंडली"],
  "तीन महीने की रीडिंग":["लूनर रिटर्न कुंडली","लूनर रिटर्न कुंडली","लूनर रिटर्न कुंडली"],
  "आपकी अपनी पसंद":["भाग्य बिंदु की रीडिंग","बृहस्पति को सक्रिय करना","शुक्र को सक्रिय करना"],
  "सहेलियों के लिए जन्म कुंडली ऑफ़र":["जन्म कुंडली","जन्म कुंडली"],
  "अनुकूलता के साथ प्यार पैकेज":["प्यार की रीडिंग का पैकेज","दो लोगों के बीच अनुकूलता और ऊर्जा"],
  "नए साल की नई शुरुआत पैकेज":["पूरी दिव्य दृष्टि रीडिंग","चार विस्तृत सवाल","छोटा अंतर्ज्ञान संदेश"],
  "सहेलियों के लिए रीडिंग पैकेज":["चार विस्तृत सवाल","चार विस्तृत सवाल"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"गोल्डन पैकेज 2027":100}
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
  if(total>=50)return 'एक मुफ़्त अकेली रीडिंग, क़ीमत '+money(10)+''
  if(total>=30)return 'कुंडली के दो बिंदुओं की मुफ़्त रीडिंग'
  if(total>=15 || readingSubtotal>=10)return 'एक मुफ़्त सवाल'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='बुक करें')giftUSD+=item.entry[1]
    if(item.kind==='अंतर्ज्ञान')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
