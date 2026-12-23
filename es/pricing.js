// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "Paquete Comienzo de 2027":["Revolución solar","Lectura de la Parte de la Fortuna","Activación de Júpiter"],
  "Paquete Amor y Relaciones":["Sinastría","Lectura de matrimonio y relaciones","Lectura de Lilith y Juno"],
  "Descubre tu futuro profesional":["Revolución solar","Lectura de trabajo y riqueza","Activación de Júpiter","Aliviar las dificultades de Saturno"],
  "Paquete Dorado 2027":["Carta natal","Revolución solar"],
  "Descubre la relación":["Sinastría","Carta compuesta"],
  "Lectura de tres meses":["Revolución lunar","Revolución lunar","Revolución lunar"],
  "Tu propia selección":["Lectura de la Parte de la Fortuna","Activación de Júpiter","Activación de Venus"],
  "Oferta de carta natal para amigos":["Carta natal","Carta natal"],
  "Paquete de amor con compatibilidad":["Paquete de lectura de amor","Compatibilidad y energía entre dos personas"],
  "Paquete Nuevos Comienzos":["Lectura completa de clarividencia","Cuatro preguntas detalladas","Mensaje intuitivo rápido"],
  "Paquete de lecturas para amigos":["Cuatro preguntas detalladas","Cuatro preguntas detalladas"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"Paquete Dorado 2027":100}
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
  if(total>=50)return 'Una lectura individual gratis por valor de '+money(10)+''
  if(total>=30)return 'Una lectura gratis de dos puntos de la carta'
  if(total>=15 || readingSubtotal>=10)return 'Una pregunta gratis'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='Libro')giftUSD+=item.entry[1]
    if(item.kind==='Intuición')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
