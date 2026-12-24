// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['Matrimonio y pareja','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['Lectura de matrimonio y relaciones','Para entender las cualidades de tu pareja y la naturaleza del compromiso en tu carta'],
    ['Cuatro preguntas detalladas','Si tienes preguntas concretas sobre el compromiso'],
    ['Paquete Amor y Relaciones','Si tienes en mente a una persona concreta y quieres vuestra compatibilidad junto con una lectura de matrimonio']
  ]],
  ['Amor y relaciones','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['Lectura de matrimonio y relaciones','Para leer las señales de amor y compromiso en tu carta'],
    ['Autoconocimiento','Para reflexionar sobre experiencias que se repiten y necesidades emocionales'],
    ['Astrología e intuición juntas','Para leer la misma área emocional desde dos ángulos']
  ]],
  ['Los sentimientos de alguien hacia mí','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['Paquete de lectura de amor','Para reflexionar sobre señales confusas y las dificultades de comunicación entre vosotros'],
    ['Mensaje intuitivo rápido','Si tienes una situación o una pregunta corta sobre tu relación'],
    ['Paquete Amor y Relaciones','Para leer la atracción y la compatibilidad entre dos cartas']
  ]],
  ['Volver con tu ex','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['Una lectura profunda de un tema o una relación','Para ver lo que pasó en una relación concreta después de la ruptura'],
    ['Lectura de matrimonio y relaciones','Para ver tu patrón en las relaciones y lo que necesitas de cualquier compromiso'],
    ['Descubre la relación','Para entender en qué coincidís y en qué os diferenciáis, cuando se tienen los datos de las dos cartas']
  ]],
  ['Trabajo y riqueza','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['Lectura de trabajo y riqueza','Si te interesan sobre todo el trabajo y el dinero en tu carta'],
    ['En una encrucijada','Si dudas entre dos trabajos, o entre un proyecto y un empleo'],
    ['Descubre tu futuro profesional','Para una lectura anual que une el trabajo y el dinero con Júpiter y Saturno']
  ]],
  ['Viajes y emigración','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['Viajes y vida en el extranjero','Si te interesan las casas de los viajes y las señales de emigrar y establecerte en el extranjero'],
    ['Cuatro preguntas detalladas','Si tienes preguntas concretas sobre vivir en el extranjero o sobre un cambio'],
    ['Astrocartografía','Para comparar lo que significan para ti los países y ciudades a los que piensas mudarte']
  ]],
  ['Estudios y universidad','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['En una encrucijada','Si dudas entre dos carreras o dos universidades y quieres compararlas'],
    ['Paquete Dorado 2027','Para leer las señales de estudios en la carta natal y en la revolución solar juntas'],
    ['Cuatro preguntas detalladas','Para centrarte en tus preguntas sobre los estudios y la vida universitaria']
  ]],
  ['Autoconocimiento','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['Autoconocimiento','Para entender tus fortalezas, tus miedos y tus necesidades emocionales'],
    ['Tres puntos de la carta a tu elección','Para mirar a fondo tres puntos concretos de tu carta'],
    ['Paquete Dorado 2027','Para leer tu personalidad en tu carta natal y compararla con los temas de tu año']
  ]],
  ['El año que viene','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['Paquete Comienzo de 2027','Para una revolución solar con lectura de la Parte de la Fortuna y activación de Júpiter'],
    ['Lectura de tres meses','Para una lectura mes a mes de enero, febrero y marzo'],
    ['Paquete Nuevos Comienzos','Para una lectura intuitiva completa con cuatro preguntas y un mensaje']
  ]],
  ['Compatibilidad entre dos personas','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['Descubre la relación','Para comparar las dos cartas y leer toda la relación a través de la carta compuesta'],
    ['Compatibilidad y energía entre dos personas','Para una lectura intuitiva centrada en la compatibilidad y en los momentos de cercanía y distancia'],
    ['Paquete Amor y Relaciones','Si quieres la compatibilidad junto con las señales de matrimonio, Lilith y Juno']
  ]],
  ['Suerte y oportunidades','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['Paquete Comienzo de 2027','Para leer Júpiter y la Parte de la Fortuna junto con la revolución solar'],
    ['En una encrucijada','Para sopesar los pros y los retos de dos oportunidades'],
    ['Tres puntos de la carta a tu elección','Si te interesan tres puntos concretos, como Júpiter, la Parte de la Fortuna y Saturno']
  ]],
  ['Lectura de un evento concreto','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['Una lectura profunda de un tema o una relación','Para una lectura detallada de una situación que tengas en mente'],
    ['Mensaje intuitivo rápido','Si tienes una pregunta corta sobre el evento'],
    ['Lectura de la carta de un evento','Para leer la astrología del momento cuando se conocen su fecha, hora y lugar']
  ]],
  ['Una lectura completa de mi vida','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['Carta natal','Para entender tu personalidad, tus fortalezas y las señales de relaciones y trabajo en tu vida'],
    ['Lectura completa de clarividencia','Para una lectura intuitiva de varias áreas de tu vida a la vez'],
    ['Lecturas de matrimonio y trabajo juntas','Si lo que más te importa es el compromiso y tu carrera']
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
  guideHeading.textContent='¿Qué tema te importa?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'Preguntar por ':'Reservar ')+name+'">'+(archived?'Preguntar':'Reservar')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"Imagen de opinión de cliente 148"},{"file":"../reviews/149.webp","alt":"Imagen de opinión de cliente 149"},{"file":"../reviews/150.webp","alt":"Imagen de opinión de cliente 150"},{"file":"../reviews/048.webp","alt":"Imagen de opinión de cliente 48"},{"file":"../reviews/052.webp","alt":"Imagen de opinión de cliente 52"},{"file":"../reviews/043.webp","alt":"Imagen de opinión de cliente 43"},{"file":"../reviews/038.webp","alt":"Imagen de opinión de cliente 38"},{"file":"../reviews/044.webp","alt":"Imagen de opinión de cliente 44"},{"file":"../reviews/007.webp","alt":"Imagen de opinión de cliente 7"},{"file":"../reviews/016.webp","alt":"Imagen de opinión de cliente 16"},{"file":"../reviews/021.webp","alt":"Imagen de opinión de cliente 21"},{"file":"../reviews/024.webp","alt":"Imagen de opinión de cliente 24"},{"file":"../reviews/033.webp","alt":"Imagen de opinión de cliente 33"},{"file":"../reviews/045.webp","alt":"Imagen de opinión de cliente 45"},{"file":"../reviews/049.webp","alt":"Imagen de opinión de cliente 49"},{"file":"../reviews/050.webp","alt":"Imagen de opinión de cliente 50"},{"file":"../reviews/051.webp","alt":"Imagen de opinión de cliente 51"},{"file":"../reviews/057.webp","alt":"Imagen de opinión de cliente 57"},{"file":"../reviews/059.webp","alt":"Imagen de opinión de cliente 59"},{"file":"../reviews/065.webp","alt":"Imagen de opinión de cliente 65"},{"file":"../reviews/071.webp","alt":"Imagen de opinión de cliente 71"},{"file":"../reviews/074.webp","alt":"Imagen de opinión de cliente 74"},{"file":"../reviews/076.webp","alt":"Imagen de opinión de cliente 76"},{"file":"../reviews/077.webp","alt":"Imagen de opinión de cliente 77"},{"file":"../reviews/013.webp","alt":"Imagen de opinión de cliente 13"},{"file":"../reviews/014.webp","alt":"Imagen de opinión de cliente 14"},{"file":"../reviews/001.webp","alt":"Imagen de opinión de cliente 1"},{"file":"../reviews/002.webp","alt":"Imagen de opinión de cliente 2"},{"file":"../reviews/003.webp","alt":"Imagen de opinión de cliente 3"},{"file":"../reviews/004.webp","alt":"Imagen de opinión de cliente 4"},{"file":"../reviews/005.webp","alt":"Imagen de opinión de cliente 5"},{"file":"../reviews/006.webp","alt":"Imagen de opinión de cliente 6"},{"file":"../reviews/008.webp","alt":"Imagen de opinión de cliente 8"},{"file":"../reviews/009.webp","alt":"Imagen de opinión de cliente 9"},{"file":"../reviews/010.webp","alt":"Imagen de opinión de cliente 10"},{"file":"../reviews/011.webp","alt":"Imagen de opinión de cliente 11"},{"file":"../reviews/012.webp","alt":"Imagen de opinión de cliente 12"},{"file":"../reviews/015.webp","alt":"Imagen de opinión de cliente 15"},{"file":"../reviews/017.webp","alt":"Imagen de opinión de cliente 17"},{"file":"../reviews/018.webp","alt":"Imagen de opinión de cliente 18"},{"file":"../reviews/019.webp","alt":"Imagen de opinión de cliente 19"},{"file":"../reviews/020.webp","alt":"Imagen de opinión de cliente 20"},{"file":"../reviews/022.webp","alt":"Imagen de opinión de cliente 22"},{"file":"../reviews/023.webp","alt":"Imagen de opinión de cliente 23"},{"file":"../reviews/025.webp","alt":"Imagen de opinión de cliente 25"},{"file":"../reviews/026.webp","alt":"Imagen de opinión de cliente 26"},{"file":"../reviews/027.webp","alt":"Imagen de opinión de cliente 27"},{"file":"../reviews/028.webp","alt":"Imagen de opinión de cliente 28"},{"file":"../reviews/029.webp","alt":"Imagen de opinión de cliente 29"},{"file":"../reviews/030.webp","alt":"Imagen de opinión de cliente 30"},{"file":"../reviews/031.webp","alt":"Imagen de opinión de cliente 31"},{"file":"../reviews/032.webp","alt":"Imagen de opinión de cliente 32"},{"file":"../reviews/034.webp","alt":"Imagen de opinión de cliente 34"},{"file":"../reviews/035.webp","alt":"Imagen de opinión de cliente 35"},{"file":"../reviews/036.webp","alt":"Imagen de opinión de cliente 36"},{"file":"../reviews/037.webp","alt":"Imagen de opinión de cliente 37"},{"file":"../reviews/039.webp","alt":"Imagen de opinión de cliente 39"},{"file":"../reviews/040.webp","alt":"Imagen de opinión de cliente 40"},{"file":"../reviews/041.webp","alt":"Imagen de opinión de cliente 41"},{"file":"../reviews/042.webp","alt":"Imagen de opinión de cliente 42"},{"file":"../reviews/046.webp","alt":"Imagen de opinión de cliente 46"},{"file":"../reviews/047.webp","alt":"Imagen de opinión de cliente 47"},{"file":"../reviews/053.webp","alt":"Imagen de opinión de cliente 53"},{"file":"../reviews/054.webp","alt":"Imagen de opinión de cliente 54"},{"file":"../reviews/055.webp","alt":"Imagen de opinión de cliente 55"},{"file":"../reviews/056.webp","alt":"Imagen de opinión de cliente 56"},{"file":"../reviews/058.webp","alt":"Imagen de opinión de cliente 58"},{"file":"../reviews/060.webp","alt":"Imagen de opinión de cliente 60"},{"file":"../reviews/061.webp","alt":"Imagen de opinión de cliente 61"},{"file":"../reviews/062.webp","alt":"Imagen de opinión de cliente 62"},{"file":"../reviews/063.webp","alt":"Imagen de opinión de cliente 63"},{"file":"../reviews/064.webp","alt":"Imagen de opinión de cliente 64"},{"file":"../reviews/066.webp","alt":"Imagen de opinión de cliente 66"},{"file":"../reviews/067.webp","alt":"Imagen de opinión de cliente 67"},{"file":"../reviews/068.webp","alt":"Imagen de opinión de cliente 68"},{"file":"../reviews/069.webp","alt":"Imagen de opinión de cliente 69"},{"file":"../reviews/070.webp","alt":"Imagen de opinión de cliente 70"},{"file":"../reviews/072.webp","alt":"Imagen de opinión de cliente 72"},{"file":"../reviews/073.webp","alt":"Imagen de opinión de cliente 73"},{"file":"../reviews/075.webp","alt":"Imagen de opinión de cliente 75"},{"file":"../reviews/078.webp","alt":"Imagen de opinión de cliente 78"},{"file":"../reviews/079.webp","alt":"Imagen de opinión de cliente 79"},{"file":"../reviews/080.webp","alt":"Imagen de opinión de cliente 80"},{"file":"../reviews/081.webp","alt":"Imagen de opinión de cliente 81"},{"file":"../reviews/082.webp","alt":"Imagen de opinión de cliente 82"},{"file":"../reviews/083.webp","alt":"Imagen de opinión de cliente 83"},{"file":"../reviews/084.webp","alt":"Imagen de opinión de cliente 84"},{"file":"../reviews/085.webp","alt":"Imagen de opinión de cliente 85"},{"file":"../reviews/086.webp","alt":"Imagen de opinión de cliente 86"},{"file":"../reviews/087.webp","alt":"Imagen de opinión de cliente 87"},{"file":"../reviews/088.webp","alt":"Imagen de opinión de cliente 88"},{"file":"../reviews/089.webp","alt":"Imagen de opinión de cliente 89"},{"file":"../reviews/090.webp","alt":"Imagen de opinión de cliente 90"},{"file":"../reviews/091.webp","alt":"Imagen de opinión de cliente 91"},{"file":"../reviews/092.webp","alt":"Imagen de opinión de cliente 92"},{"file":"../reviews/093.webp","alt":"Imagen de opinión de cliente 93"},{"file":"../reviews/094.webp","alt":"Imagen de opinión de cliente 94"},{"file":"../reviews/095.webp","alt":"Imagen de opinión de cliente 95"},{"file":"../reviews/096.webp","alt":"Imagen de opinión de cliente 96"},{"file":"../reviews/097.webp","alt":"Imagen de opinión de cliente 97"},{"file":"../reviews/098.webp","alt":"Imagen de opinión de cliente 98"},{"file":"../reviews/099.webp","alt":"Imagen de opinión de cliente 99"},{"file":"../reviews/100.webp","alt":"Imagen de opinión de cliente 100"},{"file":"../reviews/101.webp","alt":"Imagen de opinión de cliente 101"},{"file":"../reviews/102.webp","alt":"Imagen de opinión de cliente 102"},{"file":"../reviews/103.webp","alt":"Imagen de opinión de cliente 103"},{"file":"../reviews/104.webp","alt":"Imagen de opinión de cliente 104"},{"file":"../reviews/105.webp","alt":"Imagen de opinión de cliente 105"},{"file":"../reviews/106.webp","alt":"Imagen de opinión de cliente 106"},{"file":"../reviews/107.webp","alt":"Imagen de opinión de cliente 107"},{"file":"../reviews/108.webp","alt":"Imagen de opinión de cliente 108"},{"file":"../reviews/109.webp","alt":"Imagen de opinión de cliente 109"},{"file":"../reviews/110.webp","alt":"Imagen de opinión de cliente 110"},{"file":"../reviews/111.webp","alt":"Imagen de opinión de cliente 111"},{"file":"../reviews/112.webp","alt":"Imagen de opinión de cliente 112"},{"file":"../reviews/113.webp","alt":"Imagen de opinión de cliente 113"},{"file":"../reviews/114.webp","alt":"Imagen de opinión de cliente 114"},{"file":"../reviews/115.webp","alt":"Imagen de opinión de cliente 115"},{"file":"../reviews/116.webp","alt":"Imagen de opinión de cliente 116"},{"file":"../reviews/117.webp","alt":"Imagen de opinión de cliente 117"},{"file":"../reviews/118.webp","alt":"Imagen de opinión de cliente 118"},{"file":"../reviews/119.webp","alt":"Imagen de opinión de cliente 119"},{"file":"../reviews/120.webp","alt":"Imagen de opinión de cliente 120"},{"file":"../reviews/121.webp","alt":"Imagen de opinión de cliente 121"},{"file":"../reviews/122.webp","alt":"Imagen de opinión de cliente 122"},{"file":"../reviews/123.webp","alt":"Imagen de opinión de cliente 123"},{"file":"../reviews/124.webp","alt":"Imagen de opinión de cliente 124"},{"file":"../reviews/125.webp","alt":"Imagen de opinión de cliente 125"},{"file":"../reviews/126.webp","alt":"Imagen de opinión de cliente 126"},{"file":"../reviews/127.webp","alt":"Imagen de opinión de cliente 127"},{"file":"../reviews/128.webp","alt":"Imagen de opinión de cliente 128"},{"file":"../reviews/129.webp","alt":"Imagen de opinión de cliente 129"},{"file":"../reviews/130.webp","alt":"Imagen de opinión de cliente 130"},{"file":"../reviews/131.webp","alt":"Imagen de opinión de cliente 131"},{"file":"../reviews/132.webp","alt":"Imagen de opinión de cliente 132"},{"file":"../reviews/133.webp","alt":"Imagen de opinión de cliente 133"},{"file":"../reviews/134.webp","alt":"Imagen de opinión de cliente 134"},{"file":"../reviews/135.webp","alt":"Imagen de opinión de cliente 135"},{"file":"../reviews/136.webp","alt":"Imagen de opinión de cliente 136"},{"file":"../reviews/137.webp","alt":"Imagen de opinión de cliente 137"},{"file":"../reviews/138.webp","alt":"Imagen de opinión de cliente 138"},{"file":"../reviews/139.webp","alt":"Imagen de opinión de cliente 139"},{"file":"../reviews/140.webp","alt":"Imagen de opinión de cliente 140"},{"file":"../reviews/141.webp","alt":"Imagen de opinión de cliente 141"},{"file":"../reviews/142.webp","alt":"Imagen de opinión de cliente 142"},{"file":"../reviews/143.webp","alt":"Imagen de opinión de cliente 143"},{"file":"../reviews/144.webp","alt":"Imagen de opinión de cliente 144"},{"file":"../reviews/145.webp","alt":"Imagen de opinión de cliente 145"},{"file":"../reviews/146.webp","alt":"Imagen de opinión de cliente 146"},{"file":"../reviews/147.webp","alt":"Imagen de opinión de cliente 147"}]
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
    button.setAttribute('aria-label','Ampliar la imagen de opinión '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='Cargando la imagen...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='Cargando la imagen...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='Toca para volver a cargar la imagen'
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
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+'  de '+tiles.length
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
