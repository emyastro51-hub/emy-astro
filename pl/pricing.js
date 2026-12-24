// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "Pakiet Początek 2027":["Horoskop solarny","Odczyt Punktu Fortuny","Aktywowanie Jowisza"],
  "Pakiet Miłość i relacje":["Synastria","Odczyt o małżeństwie i związkach","Odczyt Lilith i Junony"],
  "Odkryj swoją przyszłość zawodową":["Horoskop solarny","Odczyt o pracy i bogactwie","Aktywowanie Jowisza","Łagodzenie trudów Saturna"],
  "Złoty Pakiet 2027":["Horoskop urodzeniowy","Horoskop solarny"],
  "Odkryj ten związek":["Synastria","Horoskop kompozytowy"],
  "Odczyt na trzy miesiące":["Horoskop lunarny","Horoskop lunarny","Horoskop lunarny"],
  "Twój własny wybór":["Odczyt Punktu Fortuny","Aktywowanie Jowisza","Aktywowanie Wenus"],
  "Oferta horoskopów dla przyjaciół":["Horoskop urodzeniowy","Horoskop urodzeniowy"],
  "Pakiet miłosny z dopasowaniem":["Pakiet odczytów o miłości","Dopasowanie i energia między dwiema osobami"],
  "Pakiet Noworoczne początki":["Pełny odczyt jasnowidzenia","Cztery szczegółowe pytania","Szybka intuicyjna wiadomość"],
  "Pakiet odczytów dla przyjaciół":["Cztery szczegółowe pytania","Cztery szczegółowe pytania"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"Złoty Pakiet 2027":100}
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
  if(total>=50)return 'Darmowy pojedynczy odczyt o wartości  '+money(10)+''
  if(total>=30)return 'Darmowy odczyt dwóch punktów horoskopu'
  if(total>=15 || readingSubtotal>=10)return 'Jedno darmowe pytanie'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='Zarezerwuj')giftUSD+=item.entry[1]
    if(item.kind==='Intuicja')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
