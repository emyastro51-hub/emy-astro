// Each entry: name, USD, previous USD, description, optional IQD, optional previous IQD.
const seasonalGroups=[
  ["Các gói chiêm tinh","M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",[
    ["Gói Khởi đầu 2027",21,29,"Bản đồ Solar Return, luận giải Điểm May Mắn và kích hoạt sao Mộc"],
    ["Gói Tình yêu và quan hệ",40,50,"Bản đồ Synastry, luận giải hôn nhân và quan hệ, Lilith và Juno",75000],
    ["Khám phá tương lai sự nghiệp",30,38,"Bản đồ Solar Return, luận giải công việc và tài lộc, kích hoạt sao Mộc và luận giải sao Thổ"],
    ["Gói Vàng 2027",70,0,"Bản đồ sao cá nhân và Solar Return",120000],
    ["Khám phá mối quan hệ",35,55,"Bản đồ Synastry và Composite",100000],
    ["Luận giải ba tháng",35,0,"Luận giải Lunar Return cho tháng Một, Hai và Ba. Có thể thêm tháng với giá giảm nhiều",50000],
    ["Tự chọn",15,0,"Chọn ba bài luận giải bản đồ từ mức $5",15000],
    ["Du lịch và sống ở nước ngoài",15,0,"Luận giải các nhà du lịch và di cư, đi xa và sống ở nước ngoài"],
    ["Ưu đãi bản đồ sao cho bạn bè",75,0,"Hai bài luận giải bản đồ sao cho hai người, tổng giá"]
  ]],
  ["Luận giải lẻ","M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16ZM17 2V10M13 6H21",[
    ["Luận giải hôn nhân và quan hệ",15,0,""],
    ["Luận giải công việc và tài lộc",15,0,""],
    ["Luận giải Lilith và Juno",5,0,""],
    ["Ba điểm trên bản đồ do bạn chọn",10,0,""],
    ["Luận giải hôn nhân và công việc gộp chung",19,0,""]
  ]],
  ["Trực giác và thấu thị","M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",[
    ["Gói luận giải tình yêu",15,20,"Luận giải trực giác về cảm xúc và ý định của người ấy, mặt thân mật, thử thách và bài học của mối quan hệ, và hướng đi có thể có"],
    ["Luận giải thấu thị trọn vẹn",15,25,"Chuyện tình cảm, công việc, cảm xúc và sức khỏe, kèm đọc năng lượng hiện tại và định hướng cho giai đoạn tới"],
    ["Thông điệp trực giác nhanh",5,0,"Về bất cứ điều gì bạn đang bận tâm"],
    ["Luận giải 3 câu hỏi",10,15,"",15000,20000],
    ["Bốn câu hỏi chi tiết",10,0,"Các chủ đề quan trọng với bạn, tùy bạn chọn"],
    ["Hai câu hỏi chi tiết và một câu hỏi có hoặc không",5,0,""],
    ["Tìm ra điểm tắc nghẽn năng lượng",10,0,"Luận giải về trở ngại và trì hoãn"],
    ["Độ hợp và năng lượng giữa hai người",10,0,"Luận giải độ hợp và hướng đi có thể của mối quan hệ"],
    ["Luận giải sâu một chủ đề hoặc mối quan hệ",10,15,"Luận giải chi tiết một sự kiện, mối quan hệ hoặc điều bạn đang nghĩ"]
  ]],
  ["Các gói luận giải","M12 21C-10 8 6 -4 12 6C18 -4 34 8 12 21Z",[
    ["Gói Tình yêu kèm hợp đôi",15,30,"Đọc cảm xúc của người ấy và độ hợp giữa hai người",25000],
    ["Gói Khởi đầu Năm mới",15,40,"Thấu thị trọn vẹn, bốn câu hỏi tự chọn và một thông điệp trực giác",25000],
    ["Gói luận giải cho bạn bè",15,20,"Bốn câu hỏi cho mỗi người",25000],
    ["Khép lại chương 2026",10,0,"Bài học năm qua, những khuôn mẫu lặp lại trong đời và quan hệ, điều cần vượt qua, và ưu tiên cho năm mới"],
    ["Trước ngã rẽ",5,0,"So sánh hai lựa chọn trong công việc, học tập hoặc quan hệ: ưu, nhược, cơ hội và thử thách",10000],
    ["Khám phá bản thân",10,0,"Thế mạnh, nhu cầu cảm xúc, nỗi sợ sâu kín, khuôn mẫu quan hệ và định hướng phát triển bản thân"],
    ["Gói luận giải hằng tháng",15,0,"Bốn bài trong một tháng, mỗi tuần một bài, về chủ đề bạn chọn"],
    ["Kết hợp chiêm tinh và trực giác",20,0,"Luận giải một mảng trên bản đồ sao kèm đọc trực giác cùng chủ đề, như quan hệ, công việc hoặc phát triển bản thân"]
  ]],
  ["Quà tặng","M3 10V22H21V10M2 6H22V11H2ZM12 6V22M12 6C1 6 6 -4 12 6C23 6 18 -4 12 6",[
    ["Thẻ quà Năm mới",0,0,"Tặng một bài luận giải kèm thiệp điện tử ghi tên và lời nhắn bạn chọn. Hỏi giá trên Telegram"],
    ["Món quà bí mật",-10,0,"Thêm một câu hỏi miễn phí tự chọn khi đặt luận giải trực giác từ $10 trở lên"],
    ["Quà khi đặt lịch",-15,0,"Từ <bdi dir=\"ltr\">$15</bdi>: một câu hỏi miễn phí<br>Từ <bdi dir=\"ltr\">$30</bdi>: luận giải miễn phí hai điểm trên bản đồ<br>Từ <bdi dir=\"ltr\">$50</bdi>: một bài luận giải lẻ miễn phí trị giá $10<br>Mỗi lần đặt một quà, tùy theo giá trị"]
  ]]
]
const regularGroups=[
  ["Luận giải bản đồ sao","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2v5m0 10v5M2 12h5m10 0h5",[
    ["Bản đồ sao cá nhân",50,0,"",80000],
    ["Bản đồ sao hợp đôi (Synastry)",50,0,"",80000],
    ["Bản đồ sao Solar Return",25,0,""],
    ["Bản đồ sao địa lý (Astrocartography)",25,0,""],
    ["Bản đồ sao Lunar Return",15,0,""],
    ["Luận giải bản đồ sự kiện",15,0,""],
    ["Bản đồ sao Composite",20,0,""]
  ]],
  ["Gói đặc biệt","M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",[
    ["Gói Khám phá bản thân bằng chiêm tinh",15,0,"Luận giải Điểm May Mắn, kích hoạt sao Kim, La Hầu và Kế Đô"],
    ["Gói Tham vọng và sự nghiệp",15,0,"Luận giải công việc và tài lộc, kích hoạt sao Mộc và hóa giải khó khăn sao Thổ"],
    ["Gói Học tập và chuyên ngành",15,0,"Dấu hiệu học giỏi và chuyên ngành phù hợp + một câu hỏi",25000],
    ["Gói Tình yêu và sức hút",15,0,"Luận giải hôn nhân và quan hệ, Lilith và Juno"],
    ["Gói Trọn bộ",15,0,"Luận giải sao Mộc, sao Thổ, sao Kim, Điểm May Mắn, Chiron, La Hầu và Kế Đô"]
  ]],
  ["Kích hoạt và đọc các điểm quan trọng","M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6",[
    ["Luận giải Điểm May Mắn",5,0,"Con đường đến hạnh phúc thật sự"],
    ["Kích hoạt sao Mộc",5,0,"Dấu hiệu may mắn và cơ hội"],
    ["Kích hoạt sao Kim",5,0,"Dấu hiệu sức hút"],
    ["Hóa giải khó khăn từ sao Thổ",5,0,"Bài học và thử thách của sao Thổ"],
    ["Luận giải La Hầu và Kế Đô",5,0,"Trở ngại và bình yên nội tâm"]
  ]],
  ["Hỏi đáp và gọi điện","M21 16v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3l2 5-2 2q2 4 6 6l2-2 5 2Z",[
    ["Một câu hỏi",5,0,""],
    ["Gọi hỏi đáp một giờ",25,0,"Chỉ dành cho nữ · hỏi bất cứ điều gì"],
    ["Gọi hỏi đáp hai giờ",40,0,"Chỉ dành cho nữ · hỏi bất cứ điều gì"]
  ]]
]
const bookGroup=["Sách chiêm tinh","M12 5C8 2 4 3 2 4V20C6 19 9 19 12 22C15 19 18 19 22 20V4C20 3 16 2 12 5ZM12 5V22",[
  ["Cẩm nang đọc bản đồ sao",15,40,"Hướng dẫn đầy đủ để tự đọc bản đồ sao từ con số không, trình bày đơn giản mà chi tiết, gom những kiến thức chiêm tinh quan trọng nhất trong một cuốn 145 trang, có bản tiếng Ả Rập và tiếng Anh",25000,60000]
]]
const groups=[...seasonalGroups,...regularGroups,bookGroup]
const menu = new Map(groups.flatMap(([group, , entries], i) => entries.map(entry =>
  [entry[0], {entry, seasonal:i<seasonalGroups.length, reading:i===2||i===3, kind:group===bookGroup[0]?'Đặt lịch':(i===2||i===3)?(entry[0]==='Kết hợp chiêm tinh và trực giác'?'Chiêm tinh và trực giác':'Trực giác'):'Chiêm tinh'}])))
function canOrder(item){return !!item && item.entry[1]>0 && (!item.seasonal || !offersEnded())}
