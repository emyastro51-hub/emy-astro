// Convert each service separately. Gift thresholds always use the USD menu values.
const specialIQD = new Map([[5,5000],[10,15000],[15,20000],[25,40000]])
function dinars(usd) { return specialIQD.get(usd) ?? Math.round(usd * 1700 / 5000) * 5000 }
let currency='USD'
function amount(usd) { return currency==='IQD'? dinars(usd) : usd }
function formatted(value){return currency==='IQD'?value.toLocaleString('en-US')+' IQD':'$'+value}
function money(usd) {return formatted(amount(usd))}
// Current IQD prices can differ from the general currency conversion.
const bundleParts = {
  "Gói Khởi đầu 2027":["Bản đồ sao Solar Return","Luận giải Điểm May Mắn","Kích hoạt sao Mộc"],
  "Gói Tình yêu và quan hệ":["Bản đồ sao hợp đôi (Synastry)","Luận giải hôn nhân và quan hệ","Luận giải Lilith và Juno"],
  "Khám phá tương lai sự nghiệp":["Bản đồ sao Solar Return","Luận giải công việc và tài lộc","Kích hoạt sao Mộc","Hóa giải khó khăn từ sao Thổ"],
  "Gói Vàng 2027":["Bản đồ sao cá nhân","Bản đồ sao Solar Return"],
  "Khám phá mối quan hệ":["Bản đồ sao hợp đôi (Synastry)","Bản đồ sao Composite"],
  "Luận giải ba tháng":["Bản đồ sao Lunar Return","Bản đồ sao Lunar Return","Bản đồ sao Lunar Return"],
  "Tự chọn":["Luận giải Điểm May Mắn","Kích hoạt sao Mộc","Kích hoạt sao Kim"],
  "Ưu đãi bản đồ sao cho bạn bè":["Bản đồ sao cá nhân","Bản đồ sao cá nhân"],
  "Gói Tình yêu kèm hợp đôi":["Gói luận giải tình yêu","Độ hợp và năng lượng giữa hai người"],
  "Gói Khởi đầu Năm mới":["Luận giải thấu thị trọn vẹn","Bốn câu hỏi chi tiết","Thông điệp trực giác nhanh"],
  "Gói luận giải cho bạn bè":["Bốn câu hỏi chi tiết","Bốn câu hỏi chi tiết"]
}
// A crossed-out price the owner set herself; it is shown instead of the separate prices of the parts.
const listPrice = {"Gói Vàng 2027":100}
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
  if(total>=50)return 'Một bài luận giải lẻ miễn phí trị giá '+money(10)+''
  if(total>=30)return 'Luận giải miễn phí hai điểm trên bản đồ'
  if(total>=15 || readingSubtotal>=10)return 'Một câu hỏi miễn phí'
  return ''
}
function orderSummary(names) {
  let total=0,saving=0,usd=0,readings=0,giftUSD=0
  const items=names.map(name=>{
    const item=menu.get(name)
    const {price,previous}=servicePrice(item)
    total+=price
    usd+=item.entry[1]
    if(item.kind!=='Đặt lịch')giftUSD+=item.entry[1]
    if(item.kind==='Trực giác')readings+=item.entry[1]
    if(previous)saving+=previous-price
    return {name,price}
  })
  return {items,total,saving,gift:giftFor(giftUSD,readings),usd,readings}
}
