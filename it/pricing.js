// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "Pacchetto Inizio 2027":["Rivoluzione solare","Lettura della Parte di Fortuna","Attivazione di Giove"],
  "Pacchetto Amore e Relazioni":["Sinastria","Lettura del matrimonio e delle relazioni","Lettura di Lilith e Giunone"],
  "Scopri il tuo futuro professionale":["Rivoluzione solare","Lettura del lavoro e della ricchezza","Attivazione di Giove","Alleggerire le difficoltà di Saturno"],
  "Pacchetto Oro 2027":["Tema natale","Rivoluzione solare"],
  "Scopri la relazione":["Sinastria","Tema composito"],
  "Lettura di tre mesi":["Rivoluzione lunare","Rivoluzione lunare","Rivoluzione lunare"],
  "A tua scelta":["Lettura della Parte di Fortuna","Attivazione di Giove","Attivazione di Venere"],
  "Offerta tema natale per amiche":["Tema natale","Tema natale"],
  "Pacchetto amore con compatibilità":["Pacchetto lettura dell’amore","Compatibilità ed energia tra due persone"],
  "Pacchetto Nuovi Inizi dell’anno":["Lettura di chiaroveggenza completa","Quattro domande dettagliate","Messaggio intuitivo rapido"],
  "Pacchetto letture per amiche":["Quattro domande dettagliate","Quattro domande dettagliate"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"Pacchetto Oro 2027":100}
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
  if(total>=50)return 'Una lettura singola gratuita del valore di '+money(10)+''
  if(total>=30)return 'Una lettura gratuita di due punti del tema'
  if(total>=15 || readingSubtotal>=10)return 'Una domanda gratuita'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='Prenota')giftUSD+=item.entry[1]
    if(item.kind==='Intuito')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
