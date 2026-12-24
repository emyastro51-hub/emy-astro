// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['Małżeństwo i życiowy partner','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['Odczyt o małżeństwie i związkach','Aby poznać cechy partnera i charakter zobowiązania w twoim horoskopie'],
    ['Cztery szczegółowe pytania','Jeśli masz konkretne pytania o zobowiązanie'],
    ['Pakiet Miłość i relacje','Jeśli myślisz o konkretnej osobie i chcesz poznać wasze dopasowanie wraz z odczytem o małżeństwie']
  ]],
  ['Miłość i związki','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['Odczyt o małżeństwie i związkach','Aby odczytać w horoskopie znaki miłości i zaangażowania'],
    ['Odkrywanie siebie','Aby przyjrzeć się powtarzającym się doświadczeniom i potrzebom emocjonalnym'],
    ['Astrologia i intuicja razem','Aby spojrzeć na tę samą sferę uczuć z dwóch stron']
  ]],
  ['Uczucia tej osoby do mnie','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['Pakiet odczytów o miłości','Aby przyjrzeć się niejasnym sygnałom i trudnościom w porozumieniu między wami'],
    ['Szybka intuicyjna wiadomość','Jeśli masz jedną sytuację lub krótkie pytanie o związek'],
    ['Pakiet Miłość i relacje','Aby odczytać przyciąganie i dopasowanie dwóch horoskopów']
  ]],
  ['Powrót do siebie','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['Głęboki odczyt jednego tematu lub związku','Aby przyjrzeć się temu, co stało się w danym związku po rozstaniu'],
    ['Odczyt o małżeństwie i związkach','Aby przyjrzeć się swojemu schematowi w związkach i temu, czego potrzebujesz od zobowiązania'],
    ['Odkryj ten związek','Aby zrozumieć, w czym się zgadzacie, a czym różnicie, gdy znane są dane obu horoskopów']
  ]],
  ['Praca i bogactwo','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['Odczyt o pracy i bogactwie','Jeśli szczególnie interesują cię praca i pieniądze w horoskopie'],
    ['Na rozdrożu','Jeśli wahasz się między dwiema pracami lub między projektem a etatem'],
    ['Odkryj swoją przyszłość zawodową','Na roczny odczyt łączący pracę i pieniądze z Jowiszem i Saturnem']
  ]],
  ['Podróże i emigracja','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['Podróże i życie za granicą','Jeśli interesują cię domy podróży i znaki emigracji oraz osiedlenia się za granicą'],
    ['Cztery szczegółowe pytania','Jeśli masz konkretne pytania o życie za granicą lub zmianę'],
    ['Astrokartografia','Aby porównać, co oznaczają dla ciebie kraje i miasta, do których myślisz się przenieść']
  ]],
  ['Nauka i studia','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['Na rozdrożu','Jeśli wahasz się między dwoma kierunkami lub uczelniami i chcesz je porównać'],
    ['Złoty Pakiet 2027','Aby odczytać znaki dotyczące nauki w horoskopie urodzeniowym i solarnym razem'],
    ['Cztery szczegółowe pytania','Aby skupić się na pytaniach o naukę i życie studenckie']
  ]],
  ['Odkrywanie siebie','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['Odkrywanie siebie','Aby zrozumieć swoje mocne strony, lęki i potrzeby emocjonalne'],
    ['Trzy wybrane punkty horoskopu','Aby przyjrzeć się dokładnie trzem konkretnym punktom horoskopu'],
    ['Złoty Pakiet 2027','Aby odczytać osobowość z horoskopu urodzeniowego i porównać ją z tematami roku']
  ]],
  ['Nadchodzący rok','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['Pakiet Początek 2027','Na horoskop solarny z odczytem Punktu Fortuny i aktywowaniem Jowisza'],
    ['Odczyt na trzy miesiące','Na odczyt miesiąc po miesiącu: styczeń, luty i marzec'],
    ['Pakiet Noworoczne początki','Na pełny odczyt intuicyjny z czterema pytaniami i wiadomością']
  ]],
  ['Dopasowanie dwóch osób','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['Odkryj ten związek','Aby porównać dwa horoskopy i odczytać cały związek z horoskopu kompozytowego'],
    ['Dopasowanie i energia między dwiema osobami','Na odczyt intuicyjny skupiony na dopasowaniu oraz czasie bliskości i oddalenia'],
    ['Pakiet Miłość i relacje','Jeśli chcesz dopasowanie wraz ze znakami małżeństwa, Lilith i Junoną']
  ]],
  ['Szczęście i szanse','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['Pakiet Początek 2027','Aby odczytać Jowisza i Punkt Fortuny razem z solariuszem'],
    ['Na rozdrożu','Aby rozważyć plusy i wyzwania dwóch szans'],
    ['Trzy wybrane punkty horoskopu','Jeśli interesują cię trzy konkretne punkty, np. Jowisz, Punkt Fortuny i Saturn']
  ]],
  ['Odczyt konkretnego wydarzenia','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['Głęboki odczyt jednego tematu lub związku','Na szczegółowy odczyt jednej sytuacji, która cię nurtuje'],
    ['Szybka intuicyjna wiadomość','Jeśli masz krótkie pytanie o to wydarzenie'],
    ['Odczyt horoskopu wydarzenia','Aby odczytać astrologię chwili, gdy znane są jej data, godzina i miejsce']
  ]],
  ['Pełny odczyt mojego życia','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['Horoskop urodzeniowy','Aby zrozumieć swoją osobowość, mocne strony oraz znaki dotyczące związków i pracy'],
    ['Pełny odczyt jasnowidzenia','Na intuicyjny odczyt kilku obszarów życia naraz'],
    ['Odczyt o małżeństwie i pracy razem','Jeśli najważniejsze są dla ciebie zobowiązanie i kariera']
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
  guideHeading.textContent='Jaki temat jest dla ciebie ważny?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'Zapytaj o ':'Zarezerwuj ')+name+'">'+(archived?'Zapytaj':'Zarezerwuj')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"Zdjęcie opinii klienta 148"},{"file":"../reviews/149.webp","alt":"Zdjęcie opinii klienta 149"},{"file":"../reviews/150.webp","alt":"Zdjęcie opinii klienta 150"},{"file":"../reviews/048.webp","alt":"Zdjęcie opinii klienta 48"},{"file":"../reviews/052.webp","alt":"Zdjęcie opinii klienta 52"},{"file":"../reviews/043.webp","alt":"Zdjęcie opinii klienta 43"},{"file":"../reviews/038.webp","alt":"Zdjęcie opinii klienta 38"},{"file":"../reviews/044.webp","alt":"Zdjęcie opinii klienta 44"},{"file":"../reviews/007.webp","alt":"Zdjęcie opinii klienta 7"},{"file":"../reviews/016.webp","alt":"Zdjęcie opinii klienta 16"},{"file":"../reviews/021.webp","alt":"Zdjęcie opinii klienta 21"},{"file":"../reviews/024.webp","alt":"Zdjęcie opinii klienta 24"},{"file":"../reviews/033.webp","alt":"Zdjęcie opinii klienta 33"},{"file":"../reviews/045.webp","alt":"Zdjęcie opinii klienta 45"},{"file":"../reviews/049.webp","alt":"Zdjęcie opinii klienta 49"},{"file":"../reviews/050.webp","alt":"Zdjęcie opinii klienta 50"},{"file":"../reviews/051.webp","alt":"Zdjęcie opinii klienta 51"},{"file":"../reviews/057.webp","alt":"Zdjęcie opinii klienta 57"},{"file":"../reviews/059.webp","alt":"Zdjęcie opinii klienta 59"},{"file":"../reviews/065.webp","alt":"Zdjęcie opinii klienta 65"},{"file":"../reviews/071.webp","alt":"Zdjęcie opinii klienta 71"},{"file":"../reviews/074.webp","alt":"Zdjęcie opinii klienta 74"},{"file":"../reviews/076.webp","alt":"Zdjęcie opinii klienta 76"},{"file":"../reviews/077.webp","alt":"Zdjęcie opinii klienta 77"},{"file":"../reviews/013.webp","alt":"Zdjęcie opinii klienta 13"},{"file":"../reviews/014.webp","alt":"Zdjęcie opinii klienta 14"},{"file":"../reviews/001.webp","alt":"Zdjęcie opinii klienta 1"},{"file":"../reviews/002.webp","alt":"Zdjęcie opinii klienta 2"},{"file":"../reviews/003.webp","alt":"Zdjęcie opinii klienta 3"},{"file":"../reviews/004.webp","alt":"Zdjęcie opinii klienta 4"},{"file":"../reviews/005.webp","alt":"Zdjęcie opinii klienta 5"},{"file":"../reviews/006.webp","alt":"Zdjęcie opinii klienta 6"},{"file":"../reviews/008.webp","alt":"Zdjęcie opinii klienta 8"},{"file":"../reviews/009.webp","alt":"Zdjęcie opinii klienta 9"},{"file":"../reviews/010.webp","alt":"Zdjęcie opinii klienta 10"},{"file":"../reviews/011.webp","alt":"Zdjęcie opinii klienta 11"},{"file":"../reviews/012.webp","alt":"Zdjęcie opinii klienta 12"},{"file":"../reviews/015.webp","alt":"Zdjęcie opinii klienta 15"},{"file":"../reviews/017.webp","alt":"Zdjęcie opinii klienta 17"},{"file":"../reviews/018.webp","alt":"Zdjęcie opinii klienta 18"},{"file":"../reviews/019.webp","alt":"Zdjęcie opinii klienta 19"},{"file":"../reviews/020.webp","alt":"Zdjęcie opinii klienta 20"},{"file":"../reviews/022.webp","alt":"Zdjęcie opinii klienta 22"},{"file":"../reviews/023.webp","alt":"Zdjęcie opinii klienta 23"},{"file":"../reviews/025.webp","alt":"Zdjęcie opinii klienta 25"},{"file":"../reviews/026.webp","alt":"Zdjęcie opinii klienta 26"},{"file":"../reviews/027.webp","alt":"Zdjęcie opinii klienta 27"},{"file":"../reviews/028.webp","alt":"Zdjęcie opinii klienta 28"},{"file":"../reviews/029.webp","alt":"Zdjęcie opinii klienta 29"},{"file":"../reviews/030.webp","alt":"Zdjęcie opinii klienta 30"},{"file":"../reviews/031.webp","alt":"Zdjęcie opinii klienta 31"},{"file":"../reviews/032.webp","alt":"Zdjęcie opinii klienta 32"},{"file":"../reviews/034.webp","alt":"Zdjęcie opinii klienta 34"},{"file":"../reviews/035.webp","alt":"Zdjęcie opinii klienta 35"},{"file":"../reviews/036.webp","alt":"Zdjęcie opinii klienta 36"},{"file":"../reviews/037.webp","alt":"Zdjęcie opinii klienta 37"},{"file":"../reviews/039.webp","alt":"Zdjęcie opinii klienta 39"},{"file":"../reviews/040.webp","alt":"Zdjęcie opinii klienta 40"},{"file":"../reviews/041.webp","alt":"Zdjęcie opinii klienta 41"},{"file":"../reviews/042.webp","alt":"Zdjęcie opinii klienta 42"},{"file":"../reviews/046.webp","alt":"Zdjęcie opinii klienta 46"},{"file":"../reviews/047.webp","alt":"Zdjęcie opinii klienta 47"},{"file":"../reviews/053.webp","alt":"Zdjęcie opinii klienta 53"},{"file":"../reviews/054.webp","alt":"Zdjęcie opinii klienta 54"},{"file":"../reviews/055.webp","alt":"Zdjęcie opinii klienta 55"},{"file":"../reviews/056.webp","alt":"Zdjęcie opinii klienta 56"},{"file":"../reviews/058.webp","alt":"Zdjęcie opinii klienta 58"},{"file":"../reviews/060.webp","alt":"Zdjęcie opinii klienta 60"},{"file":"../reviews/061.webp","alt":"Zdjęcie opinii klienta 61"},{"file":"../reviews/062.webp","alt":"Zdjęcie opinii klienta 62"},{"file":"../reviews/063.webp","alt":"Zdjęcie opinii klienta 63"},{"file":"../reviews/064.webp","alt":"Zdjęcie opinii klienta 64"},{"file":"../reviews/066.webp","alt":"Zdjęcie opinii klienta 66"},{"file":"../reviews/067.webp","alt":"Zdjęcie opinii klienta 67"},{"file":"../reviews/068.webp","alt":"Zdjęcie opinii klienta 68"},{"file":"../reviews/069.webp","alt":"Zdjęcie opinii klienta 69"},{"file":"../reviews/070.webp","alt":"Zdjęcie opinii klienta 70"},{"file":"../reviews/072.webp","alt":"Zdjęcie opinii klienta 72"},{"file":"../reviews/073.webp","alt":"Zdjęcie opinii klienta 73"},{"file":"../reviews/075.webp","alt":"Zdjęcie opinii klienta 75"},{"file":"../reviews/078.webp","alt":"Zdjęcie opinii klienta 78"},{"file":"../reviews/079.webp","alt":"Zdjęcie opinii klienta 79"},{"file":"../reviews/080.webp","alt":"Zdjęcie opinii klienta 80"},{"file":"../reviews/081.webp","alt":"Zdjęcie opinii klienta 81"},{"file":"../reviews/082.webp","alt":"Zdjęcie opinii klienta 82"},{"file":"../reviews/083.webp","alt":"Zdjęcie opinii klienta 83"},{"file":"../reviews/084.webp","alt":"Zdjęcie opinii klienta 84"},{"file":"../reviews/085.webp","alt":"Zdjęcie opinii klienta 85"},{"file":"../reviews/086.webp","alt":"Zdjęcie opinii klienta 86"},{"file":"../reviews/087.webp","alt":"Zdjęcie opinii klienta 87"},{"file":"../reviews/088.webp","alt":"Zdjęcie opinii klienta 88"},{"file":"../reviews/089.webp","alt":"Zdjęcie opinii klienta 89"},{"file":"../reviews/090.webp","alt":"Zdjęcie opinii klienta 90"},{"file":"../reviews/091.webp","alt":"Zdjęcie opinii klienta 91"},{"file":"../reviews/092.webp","alt":"Zdjęcie opinii klienta 92"},{"file":"../reviews/093.webp","alt":"Zdjęcie opinii klienta 93"},{"file":"../reviews/094.webp","alt":"Zdjęcie opinii klienta 94"},{"file":"../reviews/095.webp","alt":"Zdjęcie opinii klienta 95"},{"file":"../reviews/096.webp","alt":"Zdjęcie opinii klienta 96"},{"file":"../reviews/097.webp","alt":"Zdjęcie opinii klienta 97"},{"file":"../reviews/098.webp","alt":"Zdjęcie opinii klienta 98"},{"file":"../reviews/099.webp","alt":"Zdjęcie opinii klienta 99"},{"file":"../reviews/100.webp","alt":"Zdjęcie opinii klienta 100"},{"file":"../reviews/101.webp","alt":"Zdjęcie opinii klienta 101"},{"file":"../reviews/102.webp","alt":"Zdjęcie opinii klienta 102"},{"file":"../reviews/103.webp","alt":"Zdjęcie opinii klienta 103"},{"file":"../reviews/104.webp","alt":"Zdjęcie opinii klienta 104"},{"file":"../reviews/105.webp","alt":"Zdjęcie opinii klienta 105"},{"file":"../reviews/106.webp","alt":"Zdjęcie opinii klienta 106"},{"file":"../reviews/107.webp","alt":"Zdjęcie opinii klienta 107"},{"file":"../reviews/108.webp","alt":"Zdjęcie opinii klienta 108"},{"file":"../reviews/109.webp","alt":"Zdjęcie opinii klienta 109"},{"file":"../reviews/110.webp","alt":"Zdjęcie opinii klienta 110"},{"file":"../reviews/111.webp","alt":"Zdjęcie opinii klienta 111"},{"file":"../reviews/112.webp","alt":"Zdjęcie opinii klienta 112"},{"file":"../reviews/113.webp","alt":"Zdjęcie opinii klienta 113"},{"file":"../reviews/114.webp","alt":"Zdjęcie opinii klienta 114"},{"file":"../reviews/115.webp","alt":"Zdjęcie opinii klienta 115"},{"file":"../reviews/116.webp","alt":"Zdjęcie opinii klienta 116"},{"file":"../reviews/117.webp","alt":"Zdjęcie opinii klienta 117"},{"file":"../reviews/118.webp","alt":"Zdjęcie opinii klienta 118"},{"file":"../reviews/119.webp","alt":"Zdjęcie opinii klienta 119"},{"file":"../reviews/120.webp","alt":"Zdjęcie opinii klienta 120"},{"file":"../reviews/121.webp","alt":"Zdjęcie opinii klienta 121"},{"file":"../reviews/122.webp","alt":"Zdjęcie opinii klienta 122"},{"file":"../reviews/123.webp","alt":"Zdjęcie opinii klienta 123"},{"file":"../reviews/124.webp","alt":"Zdjęcie opinii klienta 124"},{"file":"../reviews/125.webp","alt":"Zdjęcie opinii klienta 125"},{"file":"../reviews/126.webp","alt":"Zdjęcie opinii klienta 126"},{"file":"../reviews/127.webp","alt":"Zdjęcie opinii klienta 127"},{"file":"../reviews/128.webp","alt":"Zdjęcie opinii klienta 128"},{"file":"../reviews/129.webp","alt":"Zdjęcie opinii klienta 129"},{"file":"../reviews/130.webp","alt":"Zdjęcie opinii klienta 130"},{"file":"../reviews/131.webp","alt":"Zdjęcie opinii klienta 131"},{"file":"../reviews/132.webp","alt":"Zdjęcie opinii klienta 132"},{"file":"../reviews/133.webp","alt":"Zdjęcie opinii klienta 133"},{"file":"../reviews/134.webp","alt":"Zdjęcie opinii klienta 134"},{"file":"../reviews/135.webp","alt":"Zdjęcie opinii klienta 135"},{"file":"../reviews/136.webp","alt":"Zdjęcie opinii klienta 136"},{"file":"../reviews/137.webp","alt":"Zdjęcie opinii klienta 137"},{"file":"../reviews/138.webp","alt":"Zdjęcie opinii klienta 138"},{"file":"../reviews/139.webp","alt":"Zdjęcie opinii klienta 139"},{"file":"../reviews/140.webp","alt":"Zdjęcie opinii klienta 140"},{"file":"../reviews/141.webp","alt":"Zdjęcie opinii klienta 141"},{"file":"../reviews/142.webp","alt":"Zdjęcie opinii klienta 142"},{"file":"../reviews/143.webp","alt":"Zdjęcie opinii klienta 143"},{"file":"../reviews/144.webp","alt":"Zdjęcie opinii klienta 144"},{"file":"../reviews/145.webp","alt":"Zdjęcie opinii klienta 145"},{"file":"../reviews/146.webp","alt":"Zdjęcie opinii klienta 146"},{"file":"../reviews/147.webp","alt":"Zdjęcie opinii klienta 147"}]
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
    button.setAttribute('aria-label','Powiększ zdjęcie opinii '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='Wczytywanie zdjęcia...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='Wczytywanie zdjęcia...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='Dotknij, aby wczytać zdjęcie ponownie'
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
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+'  z  '+tiles.length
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
