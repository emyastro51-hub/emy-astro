// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "Pacote Início de 2027":["Mapa de revolução solar","Leitura da Parte da Fortuna","Ativação de Júpiter"],
  "Pacote Amor e Relacionamentos":["Mapa de sinastria","Leitura de casamento e relacionamentos","Leitura de Lilith e Juno"],
  "Descubra o seu futuro profissional":["Mapa de revolução solar","Leitura de trabalho e riqueza","Ativação de Júpiter","Aliviando as dificuldades de Saturno"],
  "Pacote Dourado 2027":["Mapa natal","Mapa de revolução solar"],
  "Descubra o relacionamento":["Mapa de sinastria","Mapa composto"],
  "Leitura de três meses":["Mapa de revolução lunar","Mapa de revolução lunar","Mapa de revolução lunar"],
  "Suas próprias escolhas":["Leitura da Parte da Fortuna","Ativação de Júpiter","Ativação de Vênus"],
  "Oferta de mapa natal para amigos":["Mapa natal","Mapa natal"],
  "Pacote amor com compatibilidade":["Pacote de leitura amorosa","Compatibilidade e energia entre duas pessoas"],
  "Pacote Começos de Ano Novo":["Leitura de clarividência completa","Quatro perguntas detalhadas","Mensagem intuitiva rápida"],
  "Pacote de leituras para amigos":["Quatro perguntas detalhadas","Quatro perguntas detalhadas"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"Pacote Dourado 2027":100}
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
  if(total>=50)return 'Uma leitura individual grátis no valor de '+money(10)+''
  if(total>=30)return 'Uma leitura grátis de dois pontos do mapa'
  if(total>=15 || readingSubtotal>=10)return 'Uma pergunta grátis'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='Livro')giftUSD+=item.entry[1]
    if(item.kind==='Intuição')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
