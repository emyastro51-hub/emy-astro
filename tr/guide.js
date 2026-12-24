// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['Evlilik ve hayat arkadaşı','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['Evlilik ve ilişkiler yorumu','Partnerinin özelliklerini ve haritandaki bağlılığın doğasını anlamak için'],
    ['Dört ayrıntılı soru','Bağlılık hakkında belirli soruların varsa'],
    ['Aşk ve İlişkiler Paketi','Aklında belirli biri varsa ve evlilik yorumuyla birlikte uyumunuzu istiyorsan']
  ]],
  ['Aşk ve ilişkiler','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['Evlilik ve ilişkiler yorumu','Haritandaki aşk ve bağlılık işaretlerini okumak için'],
    ['Kendini keşif','Tekrar eden deneyimler ve duygusal ihtiyaçlar üzerine düşünmek için'],
    ['Astroloji ve sezgi bir arada','Aynı duygusal alanı iki açıdan okumak için']
  ]],
  ['Birinin bana karşı duyguları','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['Aşk yorumu paketi','Kafa karıştıran sinyaller ve aranızdaki iletişim zorlukları üzerine düşünmek için'],
    ['Kısa sezgisel mesaj','İlişkin hakkında tek bir durumun ya da kısa bir sorun varsa'],
    ['Aşk ve İlişkiler Paketi','İki harita arasındaki çekimi ve uyumu okumak için']
  ]],
  ['Barışmak','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['Tek bir konunun ya da ilişkinin derin yorumu','Ayrılıktan sonra belirli bir ilişkide ne olduğuna bakmak için'],
    ['Evlilik ve ilişkiler yorumu','İlişki kalıbına ve herhangi bir bağlılıktan neye ihtiyaç duyduğuna bakmak için'],
    ['İlişkiyi Keşfet','İki haritanın bilgileri mevcutken nerede anlaştığınızı ve ayrıştığınızı anlamak için']
  ]],
  ['İş ve servet','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['İş ve servet yorumu','Haritanda özellikle iş ve parayla ilgileniyorsan'],
    ['Yol ayrımında','İki iş arasında ya da bir proje ile bir iş arasında kararsızsan'],
    ['Kariyer Geleceğini Keşfet','İşi ve parayı Jüpiter ve Satürn ile birleştiren yıllık bir yorum için']
  ]],
  ['Seyahat ve göç','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['Seyahat ve yurt dışında yaşam','Seyahat evleri ve göç edip yurt dışına yerleşme işaretleriyle ilgileniyorsan'],
    ['Dört ayrıntılı soru','Yurt dışında yaşamak ya da bir değişiklik hakkında belirli soruların varsa'],
    ['Astrokartografi haritası','Taşınmayı düşündüğün ülke ve şehirlerin senin için ne anlama geldiğini karşılaştırmak için']
  ]],
  ['Eğitim ve üniversite','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['Yol ayrımında','İki bölüm ya da iki üniversite arasında kararsızsan ve onları karşılaştırmak istiyorsan'],
    ['Altın Paket 2027','Doğum haritası ve güneş dönüşündeki eğitim işaretlerini birlikte okumak için'],
    ['Dört ayrıntılı soru','Eğitim ve üniversite hayatı hakkındaki sorularına odaklanmak için']
  ]],
  ['Kendini keşif','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['Kendini keşif','Güçlü yönlerini, korkularını ve duygusal ihtiyaçlarını anlamak için'],
    ['Seçtiğin üç harita noktası','Haritandaki üç belirli noktaya derinlemesine bakmak için'],
    ['Altın Paket 2027','Doğum haritandaki kişiliğini okuyup yılının temalarıyla karşılaştırmak için']
  ]],
  ['Önümüzdeki yıl','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['2027 Başlangıç Paketi','Şans Noktası yorumu ve Jüpiter aktivasyonuyla bir güneş dönüşü haritası için'],
    ['Üç aylık yorum','Ocak, şubat ve mart için ay ay bir yorum için'],
    ['Yeni Yıl Başlangıçları Paketi','Dört soru ve bir mesajla eksiksiz bir sezgisel yorum için']
  ]],
  ['İki kişi arasındaki uyum','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['İlişkiyi Keşfet','İki haritayı karşılaştırıp tüm ilişkiyi kompozit harita üzerinden okumak için'],
    ['İki kişi arasındaki uyum ve enerji','Uyuma, yakınlık ve uzaklık zamanlarına odaklanan sezgisel bir yorum için'],
    ['Aşk ve İlişkiler Paketi','Uyumu evlilik işaretleri, Lilith ve Juno ile birlikte istiyorsan']
  ]],
  ['Şans ve fırsat','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['2027 Başlangıç Paketi','Jüpiter ve Şans Noktası’nı güneş dönüşüyle birlikte okumak için'],
    ['Yol ayrımında','İki fırsatın artılarını ve zorluklarını tartmak için'],
    ['Seçtiğin üç harita noktası','Jüpiter, Şans Noktası ve Satürn gibi üç belirli noktayla ilgileniyorsan']
  ]],
  ['Belirli bir olayın yorumu','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['Tek bir konunun ya da ilişkinin derin yorumu','Aklındaki bir durumun ayrıntılı yorumu için'],
    ['Kısa sezgisel mesaj','Olay hakkında kısa bir sorun varsa'],
    ['Olay haritası yorumu','Tarihi, saati ve yeri bilinen bir anın astrolojisini okumak için']
  ]],
  ['Hayatımın eksiksiz yorumu','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['Doğum haritası','Kişiliğini, güçlü yönlerini ve hayatındaki ilişki ve iş işaretlerini anlamak için'],
    ['Tam durugörü yorumu','Hayatının birçok alanının aynı anda sezgisel yorumu için'],
    ['Evlilik ve iş yorumları birlikte','Senin için en önemlisi bağlılık ve kariyerinse']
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
  guideHeading.textContent='Hangi konu senin için önemli?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'Sor: ':'Rezervasyon ')+name+'">'+(archived?'Sor':'Rezervasyon')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"Müşteri yorumu görseli 148"},{"file":"../reviews/149.webp","alt":"Müşteri yorumu görseli 149"},{"file":"../reviews/150.webp","alt":"Müşteri yorumu görseli 150"},{"file":"../reviews/048.webp","alt":"Müşteri yorumu görseli 48"},{"file":"../reviews/052.webp","alt":"Müşteri yorumu görseli 52"},{"file":"../reviews/043.webp","alt":"Müşteri yorumu görseli 43"},{"file":"../reviews/038.webp","alt":"Müşteri yorumu görseli 38"},{"file":"../reviews/044.webp","alt":"Müşteri yorumu görseli 44"},{"file":"../reviews/007.webp","alt":"Müşteri yorumu görseli 7"},{"file":"../reviews/016.webp","alt":"Müşteri yorumu görseli 16"},{"file":"../reviews/021.webp","alt":"Müşteri yorumu görseli 21"},{"file":"../reviews/024.webp","alt":"Müşteri yorumu görseli 24"},{"file":"../reviews/033.webp","alt":"Müşteri yorumu görseli 33"},{"file":"../reviews/045.webp","alt":"Müşteri yorumu görseli 45"},{"file":"../reviews/049.webp","alt":"Müşteri yorumu görseli 49"},{"file":"../reviews/050.webp","alt":"Müşteri yorumu görseli 50"},{"file":"../reviews/051.webp","alt":"Müşteri yorumu görseli 51"},{"file":"../reviews/057.webp","alt":"Müşteri yorumu görseli 57"},{"file":"../reviews/059.webp","alt":"Müşteri yorumu görseli 59"},{"file":"../reviews/065.webp","alt":"Müşteri yorumu görseli 65"},{"file":"../reviews/071.webp","alt":"Müşteri yorumu görseli 71"},{"file":"../reviews/074.webp","alt":"Müşteri yorumu görseli 74"},{"file":"../reviews/076.webp","alt":"Müşteri yorumu görseli 76"},{"file":"../reviews/077.webp","alt":"Müşteri yorumu görseli 77"},{"file":"../reviews/013.webp","alt":"Müşteri yorumu görseli 13"},{"file":"../reviews/014.webp","alt":"Müşteri yorumu görseli 14"},{"file":"../reviews/001.webp","alt":"Müşteri yorumu görseli 1"},{"file":"../reviews/002.webp","alt":"Müşteri yorumu görseli 2"},{"file":"../reviews/003.webp","alt":"Müşteri yorumu görseli 3"},{"file":"../reviews/004.webp","alt":"Müşteri yorumu görseli 4"},{"file":"../reviews/005.webp","alt":"Müşteri yorumu görseli 5"},{"file":"../reviews/006.webp","alt":"Müşteri yorumu görseli 6"},{"file":"../reviews/008.webp","alt":"Müşteri yorumu görseli 8"},{"file":"../reviews/009.webp","alt":"Müşteri yorumu görseli 9"},{"file":"../reviews/010.webp","alt":"Müşteri yorumu görseli 10"},{"file":"../reviews/011.webp","alt":"Müşteri yorumu görseli 11"},{"file":"../reviews/012.webp","alt":"Müşteri yorumu görseli 12"},{"file":"../reviews/015.webp","alt":"Müşteri yorumu görseli 15"},{"file":"../reviews/017.webp","alt":"Müşteri yorumu görseli 17"},{"file":"../reviews/018.webp","alt":"Müşteri yorumu görseli 18"},{"file":"../reviews/019.webp","alt":"Müşteri yorumu görseli 19"},{"file":"../reviews/020.webp","alt":"Müşteri yorumu görseli 20"},{"file":"../reviews/022.webp","alt":"Müşteri yorumu görseli 22"},{"file":"../reviews/023.webp","alt":"Müşteri yorumu görseli 23"},{"file":"../reviews/025.webp","alt":"Müşteri yorumu görseli 25"},{"file":"../reviews/026.webp","alt":"Müşteri yorumu görseli 26"},{"file":"../reviews/027.webp","alt":"Müşteri yorumu görseli 27"},{"file":"../reviews/028.webp","alt":"Müşteri yorumu görseli 28"},{"file":"../reviews/029.webp","alt":"Müşteri yorumu görseli 29"},{"file":"../reviews/030.webp","alt":"Müşteri yorumu görseli 30"},{"file":"../reviews/031.webp","alt":"Müşteri yorumu görseli 31"},{"file":"../reviews/032.webp","alt":"Müşteri yorumu görseli 32"},{"file":"../reviews/034.webp","alt":"Müşteri yorumu görseli 34"},{"file":"../reviews/035.webp","alt":"Müşteri yorumu görseli 35"},{"file":"../reviews/036.webp","alt":"Müşteri yorumu görseli 36"},{"file":"../reviews/037.webp","alt":"Müşteri yorumu görseli 37"},{"file":"../reviews/039.webp","alt":"Müşteri yorumu görseli 39"},{"file":"../reviews/040.webp","alt":"Müşteri yorumu görseli 40"},{"file":"../reviews/041.webp","alt":"Müşteri yorumu görseli 41"},{"file":"../reviews/042.webp","alt":"Müşteri yorumu görseli 42"},{"file":"../reviews/046.webp","alt":"Müşteri yorumu görseli 46"},{"file":"../reviews/047.webp","alt":"Müşteri yorumu görseli 47"},{"file":"../reviews/053.webp","alt":"Müşteri yorumu görseli 53"},{"file":"../reviews/054.webp","alt":"Müşteri yorumu görseli 54"},{"file":"../reviews/055.webp","alt":"Müşteri yorumu görseli 55"},{"file":"../reviews/056.webp","alt":"Müşteri yorumu görseli 56"},{"file":"../reviews/058.webp","alt":"Müşteri yorumu görseli 58"},{"file":"../reviews/060.webp","alt":"Müşteri yorumu görseli 60"},{"file":"../reviews/061.webp","alt":"Müşteri yorumu görseli 61"},{"file":"../reviews/062.webp","alt":"Müşteri yorumu görseli 62"},{"file":"../reviews/063.webp","alt":"Müşteri yorumu görseli 63"},{"file":"../reviews/064.webp","alt":"Müşteri yorumu görseli 64"},{"file":"../reviews/066.webp","alt":"Müşteri yorumu görseli 66"},{"file":"../reviews/067.webp","alt":"Müşteri yorumu görseli 67"},{"file":"../reviews/068.webp","alt":"Müşteri yorumu görseli 68"},{"file":"../reviews/069.webp","alt":"Müşteri yorumu görseli 69"},{"file":"../reviews/070.webp","alt":"Müşteri yorumu görseli 70"},{"file":"../reviews/072.webp","alt":"Müşteri yorumu görseli 72"},{"file":"../reviews/073.webp","alt":"Müşteri yorumu görseli 73"},{"file":"../reviews/075.webp","alt":"Müşteri yorumu görseli 75"},{"file":"../reviews/078.webp","alt":"Müşteri yorumu görseli 78"},{"file":"../reviews/079.webp","alt":"Müşteri yorumu görseli 79"},{"file":"../reviews/080.webp","alt":"Müşteri yorumu görseli 80"},{"file":"../reviews/081.webp","alt":"Müşteri yorumu görseli 81"},{"file":"../reviews/082.webp","alt":"Müşteri yorumu görseli 82"},{"file":"../reviews/083.webp","alt":"Müşteri yorumu görseli 83"},{"file":"../reviews/084.webp","alt":"Müşteri yorumu görseli 84"},{"file":"../reviews/085.webp","alt":"Müşteri yorumu görseli 85"},{"file":"../reviews/086.webp","alt":"Müşteri yorumu görseli 86"},{"file":"../reviews/087.webp","alt":"Müşteri yorumu görseli 87"},{"file":"../reviews/088.webp","alt":"Müşteri yorumu görseli 88"},{"file":"../reviews/089.webp","alt":"Müşteri yorumu görseli 89"},{"file":"../reviews/090.webp","alt":"Müşteri yorumu görseli 90"},{"file":"../reviews/091.webp","alt":"Müşteri yorumu görseli 91"},{"file":"../reviews/092.webp","alt":"Müşteri yorumu görseli 92"},{"file":"../reviews/093.webp","alt":"Müşteri yorumu görseli 93"},{"file":"../reviews/094.webp","alt":"Müşteri yorumu görseli 94"},{"file":"../reviews/095.webp","alt":"Müşteri yorumu görseli 95"},{"file":"../reviews/096.webp","alt":"Müşteri yorumu görseli 96"},{"file":"../reviews/097.webp","alt":"Müşteri yorumu görseli 97"},{"file":"../reviews/098.webp","alt":"Müşteri yorumu görseli 98"},{"file":"../reviews/099.webp","alt":"Müşteri yorumu görseli 99"},{"file":"../reviews/100.webp","alt":"Müşteri yorumu görseli 100"},{"file":"../reviews/101.webp","alt":"Müşteri yorumu görseli 101"},{"file":"../reviews/102.webp","alt":"Müşteri yorumu görseli 102"},{"file":"../reviews/103.webp","alt":"Müşteri yorumu görseli 103"},{"file":"../reviews/104.webp","alt":"Müşteri yorumu görseli 104"},{"file":"../reviews/105.webp","alt":"Müşteri yorumu görseli 105"},{"file":"../reviews/106.webp","alt":"Müşteri yorumu görseli 106"},{"file":"../reviews/107.webp","alt":"Müşteri yorumu görseli 107"},{"file":"../reviews/108.webp","alt":"Müşteri yorumu görseli 108"},{"file":"../reviews/109.webp","alt":"Müşteri yorumu görseli 109"},{"file":"../reviews/110.webp","alt":"Müşteri yorumu görseli 110"},{"file":"../reviews/111.webp","alt":"Müşteri yorumu görseli 111"},{"file":"../reviews/112.webp","alt":"Müşteri yorumu görseli 112"},{"file":"../reviews/113.webp","alt":"Müşteri yorumu görseli 113"},{"file":"../reviews/114.webp","alt":"Müşteri yorumu görseli 114"},{"file":"../reviews/115.webp","alt":"Müşteri yorumu görseli 115"},{"file":"../reviews/116.webp","alt":"Müşteri yorumu görseli 116"},{"file":"../reviews/117.webp","alt":"Müşteri yorumu görseli 117"},{"file":"../reviews/118.webp","alt":"Müşteri yorumu görseli 118"},{"file":"../reviews/119.webp","alt":"Müşteri yorumu görseli 119"},{"file":"../reviews/120.webp","alt":"Müşteri yorumu görseli 120"},{"file":"../reviews/121.webp","alt":"Müşteri yorumu görseli 121"},{"file":"../reviews/122.webp","alt":"Müşteri yorumu görseli 122"},{"file":"../reviews/123.webp","alt":"Müşteri yorumu görseli 123"},{"file":"../reviews/124.webp","alt":"Müşteri yorumu görseli 124"},{"file":"../reviews/125.webp","alt":"Müşteri yorumu görseli 125"},{"file":"../reviews/126.webp","alt":"Müşteri yorumu görseli 126"},{"file":"../reviews/127.webp","alt":"Müşteri yorumu görseli 127"},{"file":"../reviews/128.webp","alt":"Müşteri yorumu görseli 128"},{"file":"../reviews/129.webp","alt":"Müşteri yorumu görseli 129"},{"file":"../reviews/130.webp","alt":"Müşteri yorumu görseli 130"},{"file":"../reviews/131.webp","alt":"Müşteri yorumu görseli 131"},{"file":"../reviews/132.webp","alt":"Müşteri yorumu görseli 132"},{"file":"../reviews/133.webp","alt":"Müşteri yorumu görseli 133"},{"file":"../reviews/134.webp","alt":"Müşteri yorumu görseli 134"},{"file":"../reviews/135.webp","alt":"Müşteri yorumu görseli 135"},{"file":"../reviews/136.webp","alt":"Müşteri yorumu görseli 136"},{"file":"../reviews/137.webp","alt":"Müşteri yorumu görseli 137"},{"file":"../reviews/138.webp","alt":"Müşteri yorumu görseli 138"},{"file":"../reviews/139.webp","alt":"Müşteri yorumu görseli 139"},{"file":"../reviews/140.webp","alt":"Müşteri yorumu görseli 140"},{"file":"../reviews/141.webp","alt":"Müşteri yorumu görseli 141"},{"file":"../reviews/142.webp","alt":"Müşteri yorumu görseli 142"},{"file":"../reviews/143.webp","alt":"Müşteri yorumu görseli 143"},{"file":"../reviews/144.webp","alt":"Müşteri yorumu görseli 144"},{"file":"../reviews/145.webp","alt":"Müşteri yorumu görseli 145"},{"file":"../reviews/146.webp","alt":"Müşteri yorumu görseli 146"},{"file":"../reviews/147.webp","alt":"Müşteri yorumu görseli 147"}]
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
    button.setAttribute('aria-label','Yorum görselini büyüt '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='Görsel yükleniyor...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='Görsel yükleniyor...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='Görseli yeniden yüklemek için dokun'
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
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+'  / '+tiles.length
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
