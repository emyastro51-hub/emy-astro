// Each entry: name, USD, previous USD, description, optional IQD, optional previous IQD.
const seasonalGroups=[
  ["Paket astrologi","M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",[
    ["Paket Awal 2027",21,29,"Peta solar return, pembacaan Part of Fortune, dan mengaktifkan Jupiter"],
    ["Paket Cinta dan Hubungan",40,50,"Peta sinastri, pembacaan pernikahan dan hubungan, serta Lilith dan Juno",75000],
    ["Temukan Masa Depan Kariermu",30,38,"Peta solar return, pembacaan pekerjaan dan kekayaan, mengaktifkan Jupiter, dan pembacaan Saturnus"],
    ["Paket Emas 2027",70,0,"Peta kelahiran dan peta solar return",120000],
    ["Kenali Hubunganmu",35,55,"Peta sinastri dan peta komposit",100000],
    ["Pembacaan tiga bulan",35,0,"Pembacaan lunar return untuk Januari, Februari, dan Maret. Bulan lain bisa ditambahkan dengan diskon besar",50000],
    ["Pilihanmu sendiri",15,0,"Pilih tiga pembacaan peta dari kelompok $5",15000],
    ["Perjalanan dan tinggal di luar negeri",15,0,"Pembacaan rumah-rumah perjalanan dan merantau, perjalanan, dan hidup di luar negeri"],
    ["Promo peta kelahiran untuk sahabat",75,0,"Dua pembacaan peta kelahiran untuk dua orang, harga total"]
  ]],
  ["Pembacaan satuan","M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16ZM17 2V10M13 6H21",[
    ["Pembacaan pernikahan dan hubungan",15,0,""],
    ["Pembacaan pekerjaan dan kekayaan",15,0,""],
    ["Pembacaan Lilith dan Juno",5,0,""],
    ["Tiga titik peta pilihanmu",10,0,""],
    ["Pembacaan pernikahan dan pekerjaan sekaligus",19,0,""]
  ]],
  ["Intuisi dan kewaskitaan","M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",[
    ["Paket pembacaan cinta",15,20,"Pembacaan intuitif tentang perasaan dan niat pasanganmu, sisi intim, tantangan dan pelajaran hubungan, serta kemungkinan arahnya"],
    ["Pembacaan kewaskitaan lengkap",15,25,"Cinta, pekerjaan, urusan perasaan dan kesehatan, dengan pembacaan energimu saat ini dan arahan untuk periode ke depan"],
    ["Pesan intuitif singkat",5,0,"Tentang apa pun yang ada di pikiranmu"],
    ["Bacaan 3 pertanyaan",10,15,"",15000,20000],
    ["Empat pertanyaan mendetail",10,0,"Topik yang penting bagimu, sesuai pilihanmu"],
    ["Dua pertanyaan mendetail dan satu pertanyaan ya atau tidak",5,0,""],
    ["Mengungkap sumbatan energi",10,0,"Pembacaan tentang hambatan dan penundaan"],
    ["Kecocokan dan energi antara dua orang",10,0,"Pembacaan kecocokan dan kemungkinan arah hubungan"],
    ["Pembacaan mendalam satu topik atau satu hubungan",10,15,"Pembacaan mendetail tentang suatu peristiwa, hubungan, atau topik yang ada di pikiranmu"]
  ]],
  ["Paket pembacaan","M12 21C-10 8 6 -4 12 6C18 -4 34 8 12 21Z",[
    ["Paket cinta dengan kecocokan",15,30,"Membaca perasaan pasanganmu dan kecocokan dua orang",25000],
    ["Paket Awal Tahun Baru",15,40,"Kewaskitaan lengkap, empat pertanyaan pilihanmu, dan pesan intuitif",25000],
    ["Paket pembacaan untuk sahabat",15,20,"Empat pertanyaan untuk setiap orang",25000],
    ["Menutup bab 2026",10,0,"Pelajaran tahun lalu, pola yang berulang dalam hidup dan hubunganmu, hal yang perlu kamu lewati, dan prioritasmu untuk tahun baru"],
    ["Di persimpangan jalan",5,0,"Membandingkan dua pilihan dalam pekerjaan, studi, atau hubungan: kelebihan, kekurangan, peluang, dan tantangan",10000],
    ["Mengenal diri",10,0,"Kekuatan, kebutuhan emosional, ketakutan batin, pola hubungan, dan arahan untuk pertumbuhan pribadi"],
    ["Langganan pembacaan bulanan",15,0,"Empat pembacaan dalam sebulan, satu tiap minggu, tentang topik pilihanmu"],
    ["Astrologi dan intuisi sekaligus",20,0,"Pembacaan satu bidang di petamu dengan pembacaan intuitif tentang topik yang sama, seperti hubungan, pekerjaan, atau pertumbuhan pribadi"]
  ]],
  ["Hadiah","M3 10V22H21V10M2 6H22V11H2ZM12 6V22M12 6C1 6 6 -4 12 6C23 6 18 -4 12 6",[
    ["Kartu hadiah Tahun Baru",0,0,"Hadiahkan pembacaan dengan kartu elektronik berisi nama dan pesan pilihanmu. Tanyakan harganya lewat Telegram"],
    ["Hadiah misteri",-10,0,"Satu pertanyaan tambahan gratis pilihanmu saat kamu memesan pembacaan intuitif senilai $10 atau lebih"],
    ["Hadiah pemesanan",-15,0,"Mulai <bdi dir=\"ltr\">$15</bdi>: satu pertanyaan gratis<br>Mulai <bdi dir=\"ltr\">$30</bdi>: pembacaan gratis dua titik peta<br>Mulai <bdi dir=\"ltr\">$50</bdi>: satu pembacaan gratis senilai $10<br>Satu hadiah per pemesanan, sesuai nilainya"]
  ]]
]
const regularGroups=[
  ["Pembacaan peta","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2v5m0 10v5M2 12h5m10 0h5",[
    ["Peta kelahiran",50,0,"",80000],
    ["Peta sinastri",50,0,"",80000],
    ["Peta solar return",25,0,""],
    ["Peta astrokartografi",25,0,""],
    ["Peta lunar return",15,0,""],
    ["Pembacaan peta peristiwa",15,0,""],
    ["Peta komposit",20,0,""]
  ]],
  ["Paket spesial","M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",[
    ["Paket Mengenal Diri Lewat Astrologi",15,0,"Pembacaan Part of Fortune, mengaktifkan Venus, dan North Node serta South Node"],
    ["Paket Ambisi dan Karier",15,0,"Pembacaan pekerjaan dan kekayaan, mengaktifkan Jupiter, dan meringankan kesulitan Saturnus"],
    ["Paket studi dan jurusan",15,0,"Tanda-tanda prestasi akademik dan jurusan yang cocok + satu pertanyaan",25000],
    ["Paket Cinta dan Daya Tarik",15,0,"Pembacaan pernikahan dan hubungan, serta Lilith dan Juno"],
    ["Paket Lengkap",15,0,"Pembacaan Jupiter, Saturnus, Venus, Part of Fortune, Chiron, dan North Node serta South Node"]
  ]],
  ["Mengaktifkan dan membaca titik-titik kunci","M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6",[
    ["Pembacaan Part of Fortune",5,0,"Jalan menuju kebahagiaan sejati"],
    ["Mengaktifkan Jupiter",5,0,"Tanda keberuntungan dan peluang"],
    ["Mengaktifkan Venus",5,0,"Tanda daya tarik"],
    ["Meringankan kesulitan Saturnus",5,0,"Pelajaran dan tantangan Saturnus"],
    ["Pembacaan North Node dan South Node",5,0,"Hambatan dan kedamaian batin"]
  ]],
  ["Pertanyaan dan panggilan","M21 16v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3l2 5-2 2q2 4 6 6l2-2 5 2Z",[
    ["Satu pertanyaan",5,0,""],
    ["Panggilan tanya jawab satu jam",25,0,"Khusus perempuan · pertanyaan apa saja"],
    ["Panggilan tanya jawab dua jam",40,0,"Khusus perempuan · pertanyaan apa saja"]
  ]]
]
const bookGroup=["Buku astrologi","M12 5C8 2 4 3 2 4V20C6 19 9 19 12 22C15 19 18 19 22 20V4C20 3 16 2 12 5ZM12 5V22",[
  ["Panduanmu Membaca Peta Astrologi",15,40,"Panduan lengkapmu untuk membaca peta astrologi sendiri dari nol, dengan gaya sederhana dan mendetail yang merangkum pengetahuan astrologi terpenting dalam satu buku setebal 145 halaman, tersedia dalam bahasa Arab dan Inggris",25000,60000]
]]
const groups=[...seasonalGroups,...regularGroups,bookGroup]
const menu = new Map(groups.flatMap(([group, , entries], i) => entries.map(entry =>
  [entry[0], {entry, seasonal:i<seasonalGroups.length, reading:i===2||i===3, kind:group===bookGroup[0]?'Pesan':(i===2||i===3)?(entry[0]==='Astrologi dan intuisi sekaligus'?'Astrologi dan intuisi':'Intuisi'):'Astrologi'}])))
function canOrder(item){return !!item && item.entry[1]>0 && (!item.seasonal || !offersEnded())}
