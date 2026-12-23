// Each entry: name, USD, previous USD, description, optional IQD, optional previous IQD.
const seasonalGroups=[
  ["Astroloji paketleri","M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",[
    ["2027 Başlangıç Paketi",21,29,"Güneş dönüşü haritası, Şans Noktası yorumu ve Jüpiter aktivasyonu"],
    ["Aşk ve İlişkiler Paketi",40,50,"Sinastri haritası, evlilik ve ilişkiler yorumu, Lilith ve Juno",75000],
    ["Kariyer Geleceğini Keşfet",30,38,"Güneş dönüşü haritası, iş ve servet yorumu, Jüpiter aktivasyonu ve Satürn yorumu"],
    ["Altın Paket 2027",70,0,"Doğum haritası ve güneş dönüşü haritası",120000],
    ["İlişkiyi Keşfet",35,55,"Sinastri haritası ve kompozit harita",100000],
    ["Üç aylık yorum",35,0,"Ocak, şubat ve mart için ay dönüşü yorumları. Büyük indirimle daha fazla ay eklenebilir",50000],
    ["Kendi seçimlerin",15,0,"5 $ seviyesinden üç harita yorumu seç",15000],
    ["Seyahat ve yurt dışında yaşam",15,0,"Seyahat ve göç evlerinin yorumu: seyahat ve yurt dışında yaşam"],
    ["Arkadaşlara doğum haritası teklifi",75,0,"İki kişi için iki doğum haritası yorumu, toplam fiyat"]
  ]],
  ["Tekli yorumlar","M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16ZM17 2V10M13 6H21",[
    ["Evlilik ve ilişkiler yorumu",15,0,""],
    ["İş ve servet yorumu",15,0,""],
    ["Lilith ve Juno yorumu",5,0,""],
    ["Seçtiğin üç harita noktası",10,0,""],
    ["Evlilik ve iş yorumları birlikte",19,0,""]
  ]],
  ["Sezgi ve durugörü","M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",[
    ["Aşk yorumu paketi",15,20,"Partnerinin duygu ve niyetlerinin, mahrem tarafın, ilişkinin zorluk ve derslerinin ve olası gidişatının sezgisel yorumu"],
    ["Tam durugörü yorumu",15,25,"Aşk, iş, duygusal ve sağlık konuları; şu anki enerjinin yorumu ve önümüzdeki dönem için rehberlik"],
    ["Kısa sezgisel mesaj",5,0,"Aklındaki her şey hakkında"],
    ["3 soruluk okuma",10,15,"",15000,20000],
    ["Dört ayrıntılı soru",10,0,"Senin için önemli olan konular, senin seçimin"],
    ["İki ayrıntılı soru ve bir evet-hayır sorusu",5,0,""],
    ["Bir enerji blokajını ortaya çıkarmak",10,0,"Engeller ve gecikmeler üzerine bir yorum"],
    ["İki kişi arasındaki uyum ve enerji",10,0,"Uyumun ve ilişkinin olası gidişatının yorumu"],
    ["Tek bir konunun ya da ilişkinin derin yorumu",10,15,"Aklındaki bir olayın, ilişkinin ya da konunun ayrıntılı yorumu"]
  ]],
  ["Yorum paketleri","M12 21C-10 8 6 -4 12 6C18 -4 34 8 12 21Z",[
    ["Uyumlu aşk paketi",15,30,"Partnerinin duygularının ve iki kişi arasındaki uyumun yorumu",25000],
    ["Yeni Yıl Başlangıçları Paketi",15,40,"Tam durugörü, seçtiğin dört soru ve sezgisel bir mesaj",25000],
    ["Arkadaşlara yorum paketi",15,20,"Her kişi için dört soru",25000],
    ["2026 sayfasını kapatmak",10,0,"Geçen yılın dersleri, hayatında ve ilişkilerinde tekrar eden kalıplar, aşman gerekenler ve yeni yıl için önceliklerin"],
    ["Yol ayrımında",5,0,"İş, okul ya da ilişkilerde iki seçeneğin karşılaştırması: artılar, eksiler, fırsatlar ve zorluklar",10000],
    ["Kendini keşif",10,0,"Güçlü yönler, duygusal ihtiyaçlar, içsel korkular, ilişki kalıpları ve kişisel gelişim için rehberlik"],
    ["Aylık yorum aboneliği",15,0,"Bir ayda dört yorum, her hafta bir tane, seçtiğin bir konuda"],
    ["Astroloji ve sezgi bir arada",20,0,"Haritanın bir alanının yorumu ve aynı konuda sezgisel bir yorum; ilişkiler, iş ya da kişisel gelişim gibi"]
  ]],
  ["Hediyeler","M3 10V22H21V10M2 6H22V11H2ZM12 6V22M12 6C1 6 6 -4 12 6C23 6 18 -4 12 6",[
    ["Yılbaşı hediye kartı",0,0,"Seçtiğin isim ve mesajın yer aldığı bir e-kartla bir yorumu hediye et. Fiyatı Telegram’dan sor"],
    ["Sürpriz hediye",-10,0,"10 $ ve üzeri sezgisel yorum rezervasyonunda seçtiğin ekstra bir ücretsiz soru"],
    ["Rezervasyon hediyeleri",-15,0,"<bdi dir=\"ltr\">$15</bdi> ve üzeri: ücretsiz bir soru<br><bdi dir=\"ltr\">$30</bdi> ve üzeri: iki harita noktasının ücretsiz yorumu<br><bdi dir=\"ltr\">$50</bdi> ve üzeri: 10 $ değerinde ücretsiz tekli yorum<br>Değerine göre rezervasyon başına bir hediye"]
  ]]
]
const regularGroups=[
  ["Harita yorumları","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2v5m0 10v5M2 12h5m10 0h5",[
    ["Doğum haritası",50,0,"",80000],
    ["Sinastri haritası",50,0,"",80000],
    ["Güneş dönüşü haritası",25,0,""],
    ["Astrokartografi haritası",25,0,""],
    ["Ay dönüşü haritası",15,0,""],
    ["Olay haritası yorumu",15,0,""],
    ["Kompozit harita",20,0,""]
  ]],
  ["Özel paketler","M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",[
    ["Astrolojik Kendini Keşif Paketi",15,0,"Şans Noktası yorumu, Venüs aktivasyonu ve Kuzey ve Güney Ay Düğümleri"],
    ["Hırs ve Kariyer Paketi",15,0,"İş ve servet yorumu, Jüpiter aktivasyonu ve Satürn’ün zorluklarını hafifletmek"],
    ["Eğitim ve bölüm paketi",15,0,"Başarı göstergeleri ve sana uygun bölüm + bir soru",25000],
    ["Aşk ve Çekim Paketi",15,0,"Evlilik ve ilişkiler yorumu, Lilith ve Juno"],
    ["Tam Paket",15,0,"Jüpiter, Satürn, Venüs, Şans Noktası, Kiron ve Kuzey ve Güney Ay Düğümlerinin yorumu"]
  ]],
  ["Önemli noktaların aktivasyonu ve yorumu","M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6",[
    ["Şans Noktası yorumu",5,0,"Gerçek mutluluğa giden yollar"],
    ["Jüpiter aktivasyonu",5,0,"Şans ve fırsat işaretleri"],
    ["Venüs aktivasyonu",5,0,"Çekim işaretleri"],
    ["Satürn’ün zorluklarını hafifletmek",5,0,"Satürn’ün dersleri ve zorlukları"],
    ["Kuzey ve Güney Ay Düğümleri yorumu",5,0,"Engeller ve iç huzur"]
  ]],
  ["Sorular ve görüşmeler","M21 16v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3l2 5-2 2q2 4 6 6l2-2 5 2Z",[
    ["Bir soru",5,0,""],
    ["Bir saatlik soru görüşmesi",25,0,"Yalnızca kadınlar · istediğin her soru"],
    ["İki saatlik soru görüşmesi",40,0,"Yalnızca kadınlar · istediğin her soru"]
  ]]
]
const bookGroup=["Astroloji kitapları","M12 5C8 2 4 3 2 4V20C6 19 9 19 12 22C15 19 18 19 22 20V4C20 3 16 2 12 5ZM12 5V22",[
  ["Astroloji Haritalarını Okuma Rehberin",15,40,"Astroloji haritalarını sıfırdan kendin okuman için eksiksiz rehberin; en önemli astroloji bilgilerini 145 sayfalık tek bir kitapta toplayan sade ve ayrıntılı bir anlatım, Arapça ve İngilizce olarak mevcut",25000,60000]
]]
const groups=[...seasonalGroups,...regularGroups,bookGroup]
const menu = new Map(groups.flatMap(([group, , entries], i) => entries.map(entry =>
  [entry[0], {entry, seasonal:i<seasonalGroups.length, reading:i===2||i===3, kind:group===bookGroup[0]?'Kitap':(i===2||i===3)?(entry[0]==='Astroloji ve sezgi bir arada'?'Astroloji ve sezgi':'Sezgi'):'Astroloji'}])))
function canOrder(item){return !!item && item.entry[1]>0 && (!item.seasonal || !offersEnded())}
