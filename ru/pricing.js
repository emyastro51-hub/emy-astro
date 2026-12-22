// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "Пакет «Начало 2027»":["Соляр","Разбор Парса Фортуны","Активация Юпитера"],
  "Пакет «Любовь и отношения»":["Синастрия","Разбор брака и отношений","Разбор Лилит и Юноны"],
  "Узнайте своё профессиональное будущее":["Соляр","Разбор работы и богатства","Активация Юпитера","Смягчение трудностей Сатурна"],
  "Золотой пакет 2027":["Натальная карта","Соляр"],
  "Узнайте свои отношения":["Синастрия","Композит"],
  "Разбор на три месяца":["Лунар","Лунар","Лунар"],
  "На ваш выбор":["Разбор Парса Фортуны","Активация Юпитера","Активация Венеры"],
  "Акция на натальные карты для подруг":["Натальная карта","Натальная карта"],
  "Любовный пакет с совместимостью":["Пакет любовных разборов","Совместимость и энергия двух людей"],
  "Пакет «Новогодние начинания»":["Полный сеанс ясновидения","Четыре подробных вопроса","Короткое интуитивное послание"],
  "Пакет разборов для подруг":["Четыре подробных вопроса","Четыре подробных вопроса"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"Золотой пакет 2027":100}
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
  if(total>=50)return 'Бесплатный отдельный разбор стоимостью '+money(10)+''
  if(total>=30)return 'Бесплатный разбор двух точек карты'
  if(total>=15 || readingSubtotal>=10)return 'Один бесплатный вопрос'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='Записаться')giftUSD+=item.entry[1]
    if(item.kind==='Интуиция')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
