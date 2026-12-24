// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['Брак и спутник жизни','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['Разбор брака и отношений','Чтобы понять качества партнёра и характер серьёзных отношений в вашей карте'],
    ['Четыре подробных вопроса','Если у вас есть конкретные вопросы о серьёзных отношениях'],
    ['Пакет «Любовь и отношения»','Если вы думаете о конкретном человеке и хотите узнать совместимость вместе с разбором брака']
  ]],
  ['Любовь и отношения','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['Разбор брака и отношений','Чтобы прочитать в карте признаки любви и серьёзных отношений'],
    ['Познание себя','Чтобы разобраться в повторяющемся опыте и эмоциональных потребностях'],
    ['Астрология и интуиция вместе','Чтобы прочитать одну и ту же эмоциональную сферу с двух сторон']
  ]],
  ['Чувства человека ко мне','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['Пакет любовных разборов','Чтобы разобраться в противоречивых сигналах и трудностях общения между вами'],
    ['Короткое интуитивное послание','Если у вас одна ситуация или короткий вопрос об отношениях'],
    ['Пакет «Любовь и отношения»','Чтобы прочитать притяжение и совместимость двух карт']
  ]],
  ['Возвращение отношений','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['Глубокий разбор одной темы или одних отношений','Чтобы посмотреть, что произошло в определённых отношениях после расставания'],
    ['Разбор брака и отношений','Чтобы увидеть свой сценарий в отношениях и то, что вам нужно в любых серьёзных отношениях'],
    ['Узнайте свои отношения','Чтобы понять, в чём вы сходитесь и различаетесь, когда известны данные обеих карт']
  ]],
  ['Работа и богатство','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['Разбор работы и богатства','Если вас особенно интересуют работа и деньги в вашей карте'],
    ['На распутье','Если вы выбираете между двумя работами или между проектом и работой'],
    ['Узнайте своё профессиональное будущее','Для годового разбора, объединяющего работу и деньги с Юпитером и Сатурном']
  ]],
  ['Путешествия и эмиграция','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['Путешествия и жизнь за границей','Если вас интересуют дома путешествий и признаки эмиграции и жизни за границей'],
    ['Четыре подробных вопроса','Если у вас есть конкретные вопросы о жизни за границей или о переменах'],
    ['Астрокартография','Чтобы сравнить, что значат для вас страны и города, куда вы думаете переехать']
  ]],
  ['Учёба и университет','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['На распутье','Если вы выбираете между двумя специальностями или двумя университетами и хотите их сравнить'],
    ['Золотой пакет 2027','Чтобы прочитать признаки учёбы в натальной карте и соляре вместе'],
    ['Четыре подробных вопроса','Чтобы сосредоточиться на ваших вопросах об учёбе и студенческой жизни']
  ]],
  ['Познание себя','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['Познание себя','Чтобы понять свои сильные стороны, страхи и эмоциональные потребности'],
    ['Три точки карты на ваш выбор','Чтобы глубоко рассмотреть три конкретные точки вашей карты'],
    ['Золотой пакет 2027','Чтобы прочитать вашу личность в натальной карте и сравнить её с темами вашего года']
  ]],
  ['Год впереди','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['Пакет «Начало 2027»','Для соляра с разбором Парса Фортуны и активацией Юпитера'],
    ['Разбор на три месяца','Для помесячного разбора января, февраля и марта'],
    ['Пакет «Новогодние начинания»','Для полного интуитивного разбора с четырьмя вопросами и посланием']
  ]],
  ['Совместимость двух людей','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['Узнайте свои отношения','Чтобы сравнить две карты и прочитать все отношения через композит'],
    ['Совместимость и энергия двух людей','Для интуитивного разбора совместимости и периодов сближения и отдаления'],
    ['Пакет «Любовь и отношения»','Если вы хотите совместимость вместе с признаками брака, Лилит и Юноной']
  ]],
  ['Удача и возможности','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['Пакет «Начало 2027»','Чтобы прочитать Юпитер и Парс Фортуны вместе с соляром'],
    ['На распутье','Чтобы взвесить плюсы и трудности двух возможностей'],
    ['Три точки карты на ваш выбор','Если вас интересуют три конкретные точки, например Юпитер, Парс Фортуны и Сатурн']
  ]],
  ['Разбор конкретного события','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['Глубокий разбор одной темы или одних отношений','Для подробного разбора одной ситуации, которая вас волнует'],
    ['Короткое интуитивное послание','Если у вас короткий вопрос о событии'],
    ['Разбор карты события','Чтобы прочитать астрологию момента, когда известны дата, время и место']
  ]],
  ['Полный разбор моей жизни','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['Натальная карта','Чтобы понять свою личность, сильные стороны и признаки отношений и работы в жизни'],
    ['Полный сеанс ясновидения','Для интуитивного разбора нескольких сфер жизни сразу'],
    ['Разборы брака и работы вместе','Если для вас важнее всего серьёзные отношения и карьера']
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
  guideHeading.textContent='Какая тема вам важна?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'Спросить о ':'Записаться ')+name+'">'+(archived?'Спросить':'Записаться')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"Фото отзыва клиента 148"},{"file":"../reviews/149.webp","alt":"Фото отзыва клиента 149"},{"file":"../reviews/150.webp","alt":"Фото отзыва клиента 150"},{"file":"../reviews/048.webp","alt":"Фото отзыва клиента 48"},{"file":"../reviews/052.webp","alt":"Фото отзыва клиента 52"},{"file":"../reviews/043.webp","alt":"Фото отзыва клиента 43"},{"file":"../reviews/038.webp","alt":"Фото отзыва клиента 38"},{"file":"../reviews/044.webp","alt":"Фото отзыва клиента 44"},{"file":"../reviews/007.webp","alt":"Фото отзыва клиента 7"},{"file":"../reviews/016.webp","alt":"Фото отзыва клиента 16"},{"file":"../reviews/021.webp","alt":"Фото отзыва клиента 21"},{"file":"../reviews/024.webp","alt":"Фото отзыва клиента 24"},{"file":"../reviews/033.webp","alt":"Фото отзыва клиента 33"},{"file":"../reviews/045.webp","alt":"Фото отзыва клиента 45"},{"file":"../reviews/049.webp","alt":"Фото отзыва клиента 49"},{"file":"../reviews/050.webp","alt":"Фото отзыва клиента 50"},{"file":"../reviews/051.webp","alt":"Фото отзыва клиента 51"},{"file":"../reviews/057.webp","alt":"Фото отзыва клиента 57"},{"file":"../reviews/059.webp","alt":"Фото отзыва клиента 59"},{"file":"../reviews/065.webp","alt":"Фото отзыва клиента 65"},{"file":"../reviews/071.webp","alt":"Фото отзыва клиента 71"},{"file":"../reviews/074.webp","alt":"Фото отзыва клиента 74"},{"file":"../reviews/076.webp","alt":"Фото отзыва клиента 76"},{"file":"../reviews/077.webp","alt":"Фото отзыва клиента 77"},{"file":"../reviews/013.webp","alt":"Фото отзыва клиента 13"},{"file":"../reviews/014.webp","alt":"Фото отзыва клиента 14"},{"file":"../reviews/001.webp","alt":"Фото отзыва клиента 1"},{"file":"../reviews/002.webp","alt":"Фото отзыва клиента 2"},{"file":"../reviews/003.webp","alt":"Фото отзыва клиента 3"},{"file":"../reviews/004.webp","alt":"Фото отзыва клиента 4"},{"file":"../reviews/005.webp","alt":"Фото отзыва клиента 5"},{"file":"../reviews/006.webp","alt":"Фото отзыва клиента 6"},{"file":"../reviews/008.webp","alt":"Фото отзыва клиента 8"},{"file":"../reviews/009.webp","alt":"Фото отзыва клиента 9"},{"file":"../reviews/010.webp","alt":"Фото отзыва клиента 10"},{"file":"../reviews/011.webp","alt":"Фото отзыва клиента 11"},{"file":"../reviews/012.webp","alt":"Фото отзыва клиента 12"},{"file":"../reviews/015.webp","alt":"Фото отзыва клиента 15"},{"file":"../reviews/017.webp","alt":"Фото отзыва клиента 17"},{"file":"../reviews/018.webp","alt":"Фото отзыва клиента 18"},{"file":"../reviews/019.webp","alt":"Фото отзыва клиента 19"},{"file":"../reviews/020.webp","alt":"Фото отзыва клиента 20"},{"file":"../reviews/022.webp","alt":"Фото отзыва клиента 22"},{"file":"../reviews/023.webp","alt":"Фото отзыва клиента 23"},{"file":"../reviews/025.webp","alt":"Фото отзыва клиента 25"},{"file":"../reviews/026.webp","alt":"Фото отзыва клиента 26"},{"file":"../reviews/027.webp","alt":"Фото отзыва клиента 27"},{"file":"../reviews/028.webp","alt":"Фото отзыва клиента 28"},{"file":"../reviews/029.webp","alt":"Фото отзыва клиента 29"},{"file":"../reviews/030.webp","alt":"Фото отзыва клиента 30"},{"file":"../reviews/031.webp","alt":"Фото отзыва клиента 31"},{"file":"../reviews/032.webp","alt":"Фото отзыва клиента 32"},{"file":"../reviews/034.webp","alt":"Фото отзыва клиента 34"},{"file":"../reviews/035.webp","alt":"Фото отзыва клиента 35"},{"file":"../reviews/036.webp","alt":"Фото отзыва клиента 36"},{"file":"../reviews/037.webp","alt":"Фото отзыва клиента 37"},{"file":"../reviews/039.webp","alt":"Фото отзыва клиента 39"},{"file":"../reviews/040.webp","alt":"Фото отзыва клиента 40"},{"file":"../reviews/041.webp","alt":"Фото отзыва клиента 41"},{"file":"../reviews/042.webp","alt":"Фото отзыва клиента 42"},{"file":"../reviews/046.webp","alt":"Фото отзыва клиента 46"},{"file":"../reviews/047.webp","alt":"Фото отзыва клиента 47"},{"file":"../reviews/053.webp","alt":"Фото отзыва клиента 53"},{"file":"../reviews/054.webp","alt":"Фото отзыва клиента 54"},{"file":"../reviews/055.webp","alt":"Фото отзыва клиента 55"},{"file":"../reviews/056.webp","alt":"Фото отзыва клиента 56"},{"file":"../reviews/058.webp","alt":"Фото отзыва клиента 58"},{"file":"../reviews/060.webp","alt":"Фото отзыва клиента 60"},{"file":"../reviews/061.webp","alt":"Фото отзыва клиента 61"},{"file":"../reviews/062.webp","alt":"Фото отзыва клиента 62"},{"file":"../reviews/063.webp","alt":"Фото отзыва клиента 63"},{"file":"../reviews/064.webp","alt":"Фото отзыва клиента 64"},{"file":"../reviews/066.webp","alt":"Фото отзыва клиента 66"},{"file":"../reviews/067.webp","alt":"Фото отзыва клиента 67"},{"file":"../reviews/068.webp","alt":"Фото отзыва клиента 68"},{"file":"../reviews/069.webp","alt":"Фото отзыва клиента 69"},{"file":"../reviews/070.webp","alt":"Фото отзыва клиента 70"},{"file":"../reviews/072.webp","alt":"Фото отзыва клиента 72"},{"file":"../reviews/073.webp","alt":"Фото отзыва клиента 73"},{"file":"../reviews/075.webp","alt":"Фото отзыва клиента 75"},{"file":"../reviews/078.webp","alt":"Фото отзыва клиента 78"},{"file":"../reviews/079.webp","alt":"Фото отзыва клиента 79"},{"file":"../reviews/080.webp","alt":"Фото отзыва клиента 80"},{"file":"../reviews/081.webp","alt":"Фото отзыва клиента 81"},{"file":"../reviews/082.webp","alt":"Фото отзыва клиента 82"},{"file":"../reviews/083.webp","alt":"Фото отзыва клиента 83"},{"file":"../reviews/084.webp","alt":"Фото отзыва клиента 84"},{"file":"../reviews/085.webp","alt":"Фото отзыва клиента 85"},{"file":"../reviews/086.webp","alt":"Фото отзыва клиента 86"},{"file":"../reviews/087.webp","alt":"Фото отзыва клиента 87"},{"file":"../reviews/088.webp","alt":"Фото отзыва клиента 88"},{"file":"../reviews/089.webp","alt":"Фото отзыва клиента 89"},{"file":"../reviews/090.webp","alt":"Фото отзыва клиента 90"},{"file":"../reviews/091.webp","alt":"Фото отзыва клиента 91"},{"file":"../reviews/092.webp","alt":"Фото отзыва клиента 92"},{"file":"../reviews/093.webp","alt":"Фото отзыва клиента 93"},{"file":"../reviews/094.webp","alt":"Фото отзыва клиента 94"},{"file":"../reviews/095.webp","alt":"Фото отзыва клиента 95"},{"file":"../reviews/096.webp","alt":"Фото отзыва клиента 96"},{"file":"../reviews/097.webp","alt":"Фото отзыва клиента 97"},{"file":"../reviews/098.webp","alt":"Фото отзыва клиента 98"},{"file":"../reviews/099.webp","alt":"Фото отзыва клиента 99"},{"file":"../reviews/100.webp","alt":"Фото отзыва клиента 100"},{"file":"../reviews/101.webp","alt":"Фото отзыва клиента 101"},{"file":"../reviews/102.webp","alt":"Фото отзыва клиента 102"},{"file":"../reviews/103.webp","alt":"Фото отзыва клиента 103"},{"file":"../reviews/104.webp","alt":"Фото отзыва клиента 104"},{"file":"../reviews/105.webp","alt":"Фото отзыва клиента 105"},{"file":"../reviews/106.webp","alt":"Фото отзыва клиента 106"},{"file":"../reviews/107.webp","alt":"Фото отзыва клиента 107"},{"file":"../reviews/108.webp","alt":"Фото отзыва клиента 108"},{"file":"../reviews/109.webp","alt":"Фото отзыва клиента 109"},{"file":"../reviews/110.webp","alt":"Фото отзыва клиента 110"},{"file":"../reviews/111.webp","alt":"Фото отзыва клиента 111"},{"file":"../reviews/112.webp","alt":"Фото отзыва клиента 112"},{"file":"../reviews/113.webp","alt":"Фото отзыва клиента 113"},{"file":"../reviews/114.webp","alt":"Фото отзыва клиента 114"},{"file":"../reviews/115.webp","alt":"Фото отзыва клиента 115"},{"file":"../reviews/116.webp","alt":"Фото отзыва клиента 116"},{"file":"../reviews/117.webp","alt":"Фото отзыва клиента 117"},{"file":"../reviews/118.webp","alt":"Фото отзыва клиента 118"},{"file":"../reviews/119.webp","alt":"Фото отзыва клиента 119"},{"file":"../reviews/120.webp","alt":"Фото отзыва клиента 120"},{"file":"../reviews/121.webp","alt":"Фото отзыва клиента 121"},{"file":"../reviews/122.webp","alt":"Фото отзыва клиента 122"},{"file":"../reviews/123.webp","alt":"Фото отзыва клиента 123"},{"file":"../reviews/124.webp","alt":"Фото отзыва клиента 124"},{"file":"../reviews/125.webp","alt":"Фото отзыва клиента 125"},{"file":"../reviews/126.webp","alt":"Фото отзыва клиента 126"},{"file":"../reviews/127.webp","alt":"Фото отзыва клиента 127"},{"file":"../reviews/128.webp","alt":"Фото отзыва клиента 128"},{"file":"../reviews/129.webp","alt":"Фото отзыва клиента 129"},{"file":"../reviews/130.webp","alt":"Фото отзыва клиента 130"},{"file":"../reviews/131.webp","alt":"Фото отзыва клиента 131"},{"file":"../reviews/132.webp","alt":"Фото отзыва клиента 132"},{"file":"../reviews/133.webp","alt":"Фото отзыва клиента 133"},{"file":"../reviews/134.webp","alt":"Фото отзыва клиента 134"},{"file":"../reviews/135.webp","alt":"Фото отзыва клиента 135"},{"file":"../reviews/136.webp","alt":"Фото отзыва клиента 136"},{"file":"../reviews/137.webp","alt":"Фото отзыва клиента 137"},{"file":"../reviews/138.webp","alt":"Фото отзыва клиента 138"},{"file":"../reviews/139.webp","alt":"Фото отзыва клиента 139"},{"file":"../reviews/140.webp","alt":"Фото отзыва клиента 140"},{"file":"../reviews/141.webp","alt":"Фото отзыва клиента 141"},{"file":"../reviews/142.webp","alt":"Фото отзыва клиента 142"},{"file":"../reviews/143.webp","alt":"Фото отзыва клиента 143"},{"file":"../reviews/144.webp","alt":"Фото отзыва клиента 144"},{"file":"../reviews/145.webp","alt":"Фото отзыва клиента 145"},{"file":"../reviews/146.webp","alt":"Фото отзыва клиента 146"},{"file":"../reviews/147.webp","alt":"Фото отзыва клиента 147"}]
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
    button.setAttribute('aria-label','Увеличить фото отзыва '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='Загрузка фото...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='Загрузка фото...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='Нажмите, чтобы загрузить фото снова'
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
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+'  из '+tiles.length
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
