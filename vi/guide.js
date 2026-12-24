// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['Hôn nhân và bạn đời','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['Luận giải hôn nhân và quan hệ','Để hiểu phẩm chất bạn đời và bản chất sự gắn kết trên bản đồ của bạn'],
    ['Bốn câu hỏi chi tiết','Nếu bạn có câu hỏi cụ thể về chuyện cam kết'],
    ['Gói Tình yêu và quan hệ','Nếu bạn đang nghĩ đến một người và muốn xem độ hợp cùng luận giải hôn nhân']
  ]],
  ['Tình yêu và quan hệ','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['Luận giải hôn nhân và quan hệ','Để đọc dấu hiệu tình yêu và cam kết trên bản đồ'],
    ['Khám phá bản thân','Để nhìn lại những trải nghiệm lặp lại và nhu cầu cảm xúc'],
    ['Kết hợp chiêm tinh và trực giác','Để đọc cùng một mảng tình cảm từ hai góc nhìn']
  ]],
  ['Cảm xúc của ai đó dành cho tôi','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['Gói luận giải tình yêu','Để suy ngẫm về những tín hiệu khó hiểu và trở ngại giao tiếp giữa hai người'],
    ['Thông điệp trực giác nhanh','Nếu bạn có một tình huống hoặc câu hỏi ngắn về mối quan hệ'],
    ['Gói Tình yêu và quan hệ','Để đọc sức hút và độ hợp giữa hai lá số']
  ]],
  ['Quay lại với nhau','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['Luận giải sâu một chủ đề hoặc mối quan hệ','Để xem điều đã xảy ra trong một mối quan hệ sau khi chia tay'],
    ['Luận giải hôn nhân và quan hệ','Để xem khuôn mẫu yêu của bạn và điều bạn cần ở một sự cam kết'],
    ['Khám phá mối quan hệ','Để hiểu chỗ hợp và khác, khi có đủ thông tin lá số của cả hai']
  ]],
  ['Công việc và tài lộc','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['Luận giải công việc và tài lộc','Nếu bạn đặc biệt quan tâm công việc và tiền bạc trên bản đồ'],
    ['Trước ngã rẽ','Nếu bạn phân vân giữa hai công việc, hoặc giữa dự án và việc làm'],
    ['Khám phá tương lai sự nghiệp','Cho bài luận giải cả năm kết hợp công việc, tiền bạc với sao Mộc và sao Thổ']
  ]],
  ['Du lịch và di cư','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['Du lịch và sống ở nước ngoài','Nếu bạn quan tâm các nhà du lịch và dấu hiệu di cư, định cư nước ngoài'],
    ['Bốn câu hỏi chi tiết','Nếu bạn có câu hỏi cụ thể về sống ở nước ngoài hoặc một thay đổi'],
    ['Bản đồ sao địa lý (Astrocartography)','Để so sánh ý nghĩa của các nước, thành phố bạn định chuyển đến']
  ]],
  ['Học tập và đại học','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['Trước ngã rẽ','Nếu bạn phân vân giữa hai ngành hoặc hai trường và muốn so sánh'],
    ['Gói Vàng 2027','Để đọc dấu hiệu học tập trên bản đồ sao và Solar Return cùng lúc'],
    ['Bốn câu hỏi chi tiết','Để tập trung vào câu hỏi về học tập và đời sinh viên']
  ]],
  ['Khám phá bản thân','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['Khám phá bản thân','Để hiểu thế mạnh, nỗi sợ và nhu cầu cảm xúc của bạn'],
    ['Ba điểm trên bản đồ do bạn chọn','Để xem sâu ba điểm cụ thể trên bản đồ'],
    ['Gói Vàng 2027','Để đọc tính cách trên bản đồ sao và đối chiếu với chủ đề trong năm']
  ]],
  ['Năm tới','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['Gói Khởi đầu 2027','Cho bản đồ Solar Return kèm luận giải Điểm May Mắn và kích hoạt sao Mộc'],
    ['Luận giải ba tháng','Cho luận giải từng tháng: tháng Một, Hai và Ba'],
    ['Gói Khởi đầu Năm mới','Cho luận giải trực giác trọn vẹn với bốn câu hỏi và một thông điệp']
  ]],
  ['Độ hợp giữa hai người','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['Khám phá mối quan hệ','Để so hai lá số và đọc toàn bộ mối quan hệ qua bản đồ Composite'],
    ['Độ hợp và năng lượng giữa hai người','Cho luận giải trực giác tập trung vào độ hợp và lúc gần, lúc xa'],
    ['Gói Tình yêu và quan hệ','Nếu muốn xem độ hợp cùng dấu hiệu hôn nhân, Lilith và Juno']
  ]],
  ['May mắn và cơ hội','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['Gói Khởi đầu 2027','Để đọc sao Mộc và Điểm May Mắn cùng Solar Return'],
    ['Trước ngã rẽ','Để cân nhắc ưu điểm và thử thách của hai cơ hội'],
    ['Ba điểm trên bản đồ do bạn chọn','Nếu bạn quan tâm ba điểm cụ thể, như sao Mộc, Điểm May Mắn và sao Thổ']
  ]],
  ['Luận giải một sự kiện','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['Luận giải sâu một chủ đề hoặc mối quan hệ','Cho bài đọc chi tiết về một tình huống bạn đang nghĩ'],
    ['Thông điệp trực giác nhanh','Nếu bạn có câu hỏi ngắn về sự việc'],
    ['Luận giải bản đồ sự kiện','Để đọc chiêm tinh của thời khắc khi biết ngày, giờ và nơi diễn ra']
  ]],
  ['Đọc toàn bộ cuộc đời tôi','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['Bản đồ sao cá nhân','Để hiểu tính cách, thế mạnh và dấu hiệu tình cảm, công việc trong đời bạn'],
    ['Luận giải thấu thị trọn vẹn','Cho bài đọc trực giác nhiều mảng đời cùng lúc'],
    ['Luận giải hôn nhân và công việc gộp chung','Nếu điều quan trọng nhất với bạn là hôn nhân và sự nghiệp']
  ]]
]

const guide = document.getElementById('guide')
const trigger = document.getElementById('guide-trigger')
const choices = document.getElementById('topics')
const results = document.getElementById('matches')
const guideHeading = document.getElementById('guide-heading')
const changeTopic = document.getElementById('change-topic')
const help = document.getElementById('guide-help')
function pickTopic() {
  guideHeading.textContent='Bạn quan tâm chủ đề nào?'
  choices.hidden=false
  results.hidden=changeTopic.hidden=true
  help.hidden=false
  guide.scrollTop=0
}
function showMatches([topic, , options]) {
  choices.hidden=help.hidden=true
  results.hidden=changeTopic.hidden=false
  guideHeading.textContent=topic
  results.replaceChildren()
  for (const [name,reason] of options) {
    const item=menu.get(name)
    const {kind}=item
    const {price}=servicePrice(item)
    const match=document.createElement('div')
    match.className='match'
    const archived=!canOrder(item)
    match.innerHTML='<span class="match-kind">'+kind+'</span><strong>'+name+'</strong>'+
      '<span class="match-reason">'+reason+'</span><span class="match-cta">'+
      (archived?'':'<bdi dir="ltr">'+formatted(price)+'</bdi>')+
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'Hỏi về ':'Đặt ')+name+'">'+(archived?'Hỏi':'Đặt')+'</a></span>'
    if(!archived)match.querySelector('.match-cta').append(addControl(name))
    results.append(match)
  }
  guideHeading.focus({preventScroll:true})
  guide.scrollTop=0
}
topics.forEach(item=>{
  const btn=document.createElement('button')
  btn.type='button'
  btn.innerHTML=icon(item[1])+item[0]
  btn.onclick=()=>showMatches(item)
  choices.append(btn)
})
trigger.onclick=()=>{pickTopic();guide.showModal();guide.scrollTop=0}
guide.querySelector('.close').onclick=()=>guide.close()
changeTopic.onclick=()=>{pickTopic();guideHeading.focus({preventScroll:true})}
guide.addEventListener('click', event=>{
  if (event.target!==guide) return
  const r=guide.getBoundingClientRect()
  if(event.clientY<r.top||event.clientY>r.bottom||event.clientX<r.left||event.clientX>r.right)guide.close()
})
trigger.hidden=false

// Public gallery: original screenshots supplied and approved by the owner.
const reviewImages=[{"file":"../reviews/148.webp","alt":"Ảnh đánh giá của khách 148"},{"file":"../reviews/149.webp","alt":"Ảnh đánh giá của khách 149"},{"file":"../reviews/150.webp","alt":"Ảnh đánh giá của khách 150"},{"file":"../reviews/048.webp","alt":"Ảnh đánh giá của khách 48"},{"file":"../reviews/052.webp","alt":"Ảnh đánh giá của khách 52"},{"file":"../reviews/043.webp","alt":"Ảnh đánh giá của khách 43"},{"file":"../reviews/038.webp","alt":"Ảnh đánh giá của khách 38"},{"file":"../reviews/044.webp","alt":"Ảnh đánh giá của khách 44"},{"file":"../reviews/007.webp","alt":"Ảnh đánh giá của khách 7"},{"file":"../reviews/016.webp","alt":"Ảnh đánh giá của khách 16"},{"file":"../reviews/021.webp","alt":"Ảnh đánh giá của khách 21"},{"file":"../reviews/024.webp","alt":"Ảnh đánh giá của khách 24"},{"file":"../reviews/033.webp","alt":"Ảnh đánh giá của khách 33"},{"file":"../reviews/045.webp","alt":"Ảnh đánh giá của khách 45"},{"file":"../reviews/049.webp","alt":"Ảnh đánh giá của khách 49"},{"file":"../reviews/050.webp","alt":"Ảnh đánh giá của khách 50"},{"file":"../reviews/051.webp","alt":"Ảnh đánh giá của khách 51"},{"file":"../reviews/057.webp","alt":"Ảnh đánh giá của khách 57"},{"file":"../reviews/059.webp","alt":"Ảnh đánh giá của khách 59"},{"file":"../reviews/065.webp","alt":"Ảnh đánh giá của khách 65"},{"file":"../reviews/071.webp","alt":"Ảnh đánh giá của khách 71"},{"file":"../reviews/074.webp","alt":"Ảnh đánh giá của khách 74"},{"file":"../reviews/076.webp","alt":"Ảnh đánh giá của khách 76"},{"file":"../reviews/077.webp","alt":"Ảnh đánh giá của khách 77"},{"file":"../reviews/013.webp","alt":"Ảnh đánh giá của khách 13"},{"file":"../reviews/014.webp","alt":"Ảnh đánh giá của khách 14"},{"file":"../reviews/001.webp","alt":"Ảnh đánh giá của khách 1"},{"file":"../reviews/002.webp","alt":"Ảnh đánh giá của khách 2"},{"file":"../reviews/003.webp","alt":"Ảnh đánh giá của khách 3"},{"file":"../reviews/004.webp","alt":"Ảnh đánh giá của khách 4"},{"file":"../reviews/005.webp","alt":"Ảnh đánh giá của khách 5"},{"file":"../reviews/006.webp","alt":"Ảnh đánh giá của khách 6"},{"file":"../reviews/008.webp","alt":"Ảnh đánh giá của khách 8"},{"file":"../reviews/009.webp","alt":"Ảnh đánh giá của khách 9"},{"file":"../reviews/010.webp","alt":"Ảnh đánh giá của khách 10"},{"file":"../reviews/011.webp","alt":"Ảnh đánh giá của khách 11"},{"file":"../reviews/012.webp","alt":"Ảnh đánh giá của khách 12"},{"file":"../reviews/015.webp","alt":"Ảnh đánh giá của khách 15"},{"file":"../reviews/017.webp","alt":"Ảnh đánh giá của khách 17"},{"file":"../reviews/018.webp","alt":"Ảnh đánh giá của khách 18"},{"file":"../reviews/019.webp","alt":"Ảnh đánh giá của khách 19"},{"file":"../reviews/020.webp","alt":"Ảnh đánh giá của khách 20"},{"file":"../reviews/022.webp","alt":"Ảnh đánh giá của khách 22"},{"file":"../reviews/023.webp","alt":"Ảnh đánh giá của khách 23"},{"file":"../reviews/025.webp","alt":"Ảnh đánh giá của khách 25"},{"file":"../reviews/026.webp","alt":"Ảnh đánh giá của khách 26"},{"file":"../reviews/027.webp","alt":"Ảnh đánh giá của khách 27"},{"file":"../reviews/028.webp","alt":"Ảnh đánh giá của khách 28"},{"file":"../reviews/029.webp","alt":"Ảnh đánh giá của khách 29"},{"file":"../reviews/030.webp","alt":"Ảnh đánh giá của khách 30"},{"file":"../reviews/031.webp","alt":"Ảnh đánh giá của khách 31"},{"file":"../reviews/032.webp","alt":"Ảnh đánh giá của khách 32"},{"file":"../reviews/034.webp","alt":"Ảnh đánh giá của khách 34"},{"file":"../reviews/035.webp","alt":"Ảnh đánh giá của khách 35"},{"file":"../reviews/036.webp","alt":"Ảnh đánh giá của khách 36"},{"file":"../reviews/037.webp","alt":"Ảnh đánh giá của khách 37"},{"file":"../reviews/039.webp","alt":"Ảnh đánh giá của khách 39"},{"file":"../reviews/040.webp","alt":"Ảnh đánh giá của khách 40"},{"file":"../reviews/041.webp","alt":"Ảnh đánh giá của khách 41"},{"file":"../reviews/042.webp","alt":"Ảnh đánh giá của khách 42"},{"file":"../reviews/046.webp","alt":"Ảnh đánh giá của khách 46"},{"file":"../reviews/047.webp","alt":"Ảnh đánh giá của khách 47"},{"file":"../reviews/053.webp","alt":"Ảnh đánh giá của khách 53"},{"file":"../reviews/054.webp","alt":"Ảnh đánh giá của khách 54"},{"file":"../reviews/055.webp","alt":"Ảnh đánh giá của khách 55"},{"file":"../reviews/056.webp","alt":"Ảnh đánh giá của khách 56"},{"file":"../reviews/058.webp","alt":"Ảnh đánh giá của khách 58"},{"file":"../reviews/060.webp","alt":"Ảnh đánh giá của khách 60"},{"file":"../reviews/061.webp","alt":"Ảnh đánh giá của khách 61"},{"file":"../reviews/062.webp","alt":"Ảnh đánh giá của khách 62"},{"file":"../reviews/063.webp","alt":"Ảnh đánh giá của khách 63"},{"file":"../reviews/064.webp","alt":"Ảnh đánh giá của khách 64"},{"file":"../reviews/066.webp","alt":"Ảnh đánh giá của khách 66"},{"file":"../reviews/067.webp","alt":"Ảnh đánh giá của khách 67"},{"file":"../reviews/068.webp","alt":"Ảnh đánh giá của khách 68"},{"file":"../reviews/069.webp","alt":"Ảnh đánh giá của khách 69"},{"file":"../reviews/070.webp","alt":"Ảnh đánh giá của khách 70"},{"file":"../reviews/072.webp","alt":"Ảnh đánh giá của khách 72"},{"file":"../reviews/073.webp","alt":"Ảnh đánh giá của khách 73"},{"file":"../reviews/075.webp","alt":"Ảnh đánh giá của khách 75"},{"file":"../reviews/078.webp","alt":"Ảnh đánh giá của khách 78"},{"file":"../reviews/079.webp","alt":"Ảnh đánh giá của khách 79"},{"file":"../reviews/080.webp","alt":"Ảnh đánh giá của khách 80"},{"file":"../reviews/081.webp","alt":"Ảnh đánh giá của khách 81"},{"file":"../reviews/082.webp","alt":"Ảnh đánh giá của khách 82"},{"file":"../reviews/083.webp","alt":"Ảnh đánh giá của khách 83"},{"file":"../reviews/084.webp","alt":"Ảnh đánh giá của khách 84"},{"file":"../reviews/085.webp","alt":"Ảnh đánh giá của khách 85"},{"file":"../reviews/086.webp","alt":"Ảnh đánh giá của khách 86"},{"file":"../reviews/087.webp","alt":"Ảnh đánh giá của khách 87"},{"file":"../reviews/088.webp","alt":"Ảnh đánh giá của khách 88"},{"file":"../reviews/089.webp","alt":"Ảnh đánh giá của khách 89"},{"file":"../reviews/090.webp","alt":"Ảnh đánh giá của khách 90"},{"file":"../reviews/091.webp","alt":"Ảnh đánh giá của khách 91"},{"file":"../reviews/092.webp","alt":"Ảnh đánh giá của khách 92"},{"file":"../reviews/093.webp","alt":"Ảnh đánh giá của khách 93"},{"file":"../reviews/094.webp","alt":"Ảnh đánh giá của khách 94"},{"file":"../reviews/095.webp","alt":"Ảnh đánh giá của khách 95"},{"file":"../reviews/096.webp","alt":"Ảnh đánh giá của khách 96"},{"file":"../reviews/097.webp","alt":"Ảnh đánh giá của khách 97"},{"file":"../reviews/098.webp","alt":"Ảnh đánh giá của khách 98"},{"file":"../reviews/099.webp","alt":"Ảnh đánh giá của khách 99"},{"file":"../reviews/100.webp","alt":"Ảnh đánh giá của khách 100"},{"file":"../reviews/101.webp","alt":"Ảnh đánh giá của khách 101"},{"file":"../reviews/102.webp","alt":"Ảnh đánh giá của khách 102"},{"file":"../reviews/103.webp","alt":"Ảnh đánh giá của khách 103"},{"file":"../reviews/104.webp","alt":"Ảnh đánh giá của khách 104"},{"file":"../reviews/105.webp","alt":"Ảnh đánh giá của khách 105"},{"file":"../reviews/106.webp","alt":"Ảnh đánh giá của khách 106"},{"file":"../reviews/107.webp","alt":"Ảnh đánh giá của khách 107"},{"file":"../reviews/108.webp","alt":"Ảnh đánh giá của khách 108"},{"file":"../reviews/109.webp","alt":"Ảnh đánh giá của khách 109"},{"file":"../reviews/110.webp","alt":"Ảnh đánh giá của khách 110"},{"file":"../reviews/111.webp","alt":"Ảnh đánh giá của khách 111"},{"file":"../reviews/112.webp","alt":"Ảnh đánh giá của khách 112"},{"file":"../reviews/113.webp","alt":"Ảnh đánh giá của khách 113"},{"file":"../reviews/114.webp","alt":"Ảnh đánh giá của khách 114"},{"file":"../reviews/115.webp","alt":"Ảnh đánh giá của khách 115"},{"file":"../reviews/116.webp","alt":"Ảnh đánh giá của khách 116"},{"file":"../reviews/117.webp","alt":"Ảnh đánh giá của khách 117"},{"file":"../reviews/118.webp","alt":"Ảnh đánh giá của khách 118"},{"file":"../reviews/119.webp","alt":"Ảnh đánh giá của khách 119"},{"file":"../reviews/120.webp","alt":"Ảnh đánh giá của khách 120"},{"file":"../reviews/121.webp","alt":"Ảnh đánh giá của khách 121"},{"file":"../reviews/122.webp","alt":"Ảnh đánh giá của khách 122"},{"file":"../reviews/123.webp","alt":"Ảnh đánh giá của khách 123"},{"file":"../reviews/124.webp","alt":"Ảnh đánh giá của khách 124"},{"file":"../reviews/125.webp","alt":"Ảnh đánh giá của khách 125"},{"file":"../reviews/126.webp","alt":"Ảnh đánh giá của khách 126"},{"file":"../reviews/127.webp","alt":"Ảnh đánh giá của khách 127"},{"file":"../reviews/128.webp","alt":"Ảnh đánh giá của khách 128"},{"file":"../reviews/129.webp","alt":"Ảnh đánh giá của khách 129"},{"file":"../reviews/130.webp","alt":"Ảnh đánh giá của khách 130"},{"file":"../reviews/131.webp","alt":"Ảnh đánh giá của khách 131"},{"file":"../reviews/132.webp","alt":"Ảnh đánh giá của khách 132"},{"file":"../reviews/133.webp","alt":"Ảnh đánh giá của khách 133"},{"file":"../reviews/134.webp","alt":"Ảnh đánh giá của khách 134"},{"file":"../reviews/135.webp","alt":"Ảnh đánh giá của khách 135"},{"file":"../reviews/136.webp","alt":"Ảnh đánh giá của khách 136"},{"file":"../reviews/137.webp","alt":"Ảnh đánh giá của khách 137"},{"file":"../reviews/138.webp","alt":"Ảnh đánh giá của khách 138"},{"file":"../reviews/139.webp","alt":"Ảnh đánh giá của khách 139"},{"file":"../reviews/140.webp","alt":"Ảnh đánh giá của khách 140"},{"file":"../reviews/141.webp","alt":"Ảnh đánh giá của khách 141"},{"file":"../reviews/142.webp","alt":"Ảnh đánh giá của khách 142"},{"file":"../reviews/143.webp","alt":"Ảnh đánh giá của khách 143"},{"file":"../reviews/144.webp","alt":"Ảnh đánh giá của khách 144"},{"file":"../reviews/145.webp","alt":"Ảnh đánh giá của khách 145"},{"file":"../reviews/146.webp","alt":"Ảnh đánh giá của khách 146"},{"file":"../reviews/147.webp","alt":"Ảnh đánh giá của khách 147"}]
const gallery=document.getElementById('reviews')
if(gallery && reviewImages.length){
  const rail=gallery.querySelector('.review-list')
  const previous=gallery.querySelector('#reviews-prev')
  const next=gallery.querySelector('#reviews-next')
  const position=gallery.querySelector('#review-position')
  const zoom=document.getElementById('review-zoom')
  const zoomImage=document.getElementById('review-zoom-image')
  gallery.querySelector('#reviews-count').textContent=reviewImages.length
  const tiles=reviewImages.map(({file,alt},index)=>{
    const button=document.createElement('button')
    button.type='button'
    button.className='review-tile'
    button.setAttribute('aria-label','Phóng to ảnh đánh giá '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='Đang tải ảnh...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='Đang tải ảnh...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='Chạm để tải lại ảnh'
    })
    button.append(img,status)
    img.src=file+'?v=16'
    button.addEventListener('click',()=>{
      if(!img.complete||!img.naturalWidth){
        if(img.complete){attempts=0;retry()}
        return
      }
      zoomImage.src=img.currentSrc||img.src
      zoomImage.alt=alt
      zoom.showModal()
    })
    rail.append(button)
    return button
  })
  let current=0
  function update(){
    const edge=rail.getBoundingClientRect().right
    let nearest=0, distance=Infinity
    tiles.forEach((tile,i)=>{
      const d=Math.abs(tile.getBoundingClientRect().right-edge)
      if(d<distance){nearest=i;distance=d}
    })
    current=nearest
    const left=rail.getBoundingClientRect().left
    const visible=tiles.map((t,i)=>({i,r:t.getBoundingClientRect()})).filter(({r})=>r.left>=left-2 && r.right<=edge+2).map(({i})=>i+1)
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+'  trên '+tiles.length
    previous.disabled=Math.abs(rail.scrollLeft)<2
    next.disabled=Math.abs(rail.scrollLeft)>=rail.scrollWidth-rail.clientWidth-2
  }
  function move(step){
    const index=Math.min(tiles.length-1,Math.max(0,current+step))
    const target=tiles[index]
    rail.scrollBy({left:target.getBoundingClientRect().right-rail.getBoundingClientRect().right,behavior:'smooth'})
  }
  previous.addEventListener('click',()=>move(-1))
  next.addEventListener('click',()=>move(1))
  rail.addEventListener('scroll',update,{passive:true})
  rail.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();move(e.key==='ArrowLeft'?1:-1)
    }
  })
  zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close()})
  zoom.addEventListener('close',()=>{zoomImage.removeAttribute('src')})
  gallery.hidden=false
  requestAnimationFrame(update)
}
