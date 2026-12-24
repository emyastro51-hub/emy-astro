// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['Matrimonio e compagno di vita','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['Lettura del matrimonio e delle relazioni','Per capire le qualità del partner e la natura dell’impegno nel tuo tema'],
    ['Quattro domande dettagliate','Se hai domande precise sull’impegno'],
    ['Pacchetto Amore e Relazioni','Se hai in mente una persona in particolare e vuoi la vostra compatibilità insieme a una lettura del matrimonio']
  ]],
  ['Amore e relazioni','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['Lettura del matrimonio e delle relazioni','Per leggere nel tuo tema i segni di amore e di impegno'],
    ['Scoperta di sé','Per riflettere sulle esperienze che si ripetono e sui bisogni emotivi'],
    ['Astrologia e intuito insieme','Per leggere la stessa area emotiva da due angolazioni']
  ]],
  ['I sentimenti di qualcuno per me','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['Pacchetto lettura dell’amore','Per riflettere sui segnali confusi e sulle difficoltà di comunicazione tra voi'],
    ['Messaggio intuitivo rapido','Se hai una situazione o una breve domanda sulla tua relazione'],
    ['Pacchetto Amore e Relazioni','Per leggere attrazione e compatibilità tra due temi']
  ]],
  ['Tornare insieme','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['Una lettura approfondita di un argomento o di una relazione','Per guardare che cosa è successo in una relazione dopo la rottura'],
    ['Lettura del matrimonio e delle relazioni','Per guardare il tuo schema nelle relazioni e ciò di cui hai bisogno in ogni impegno'],
    ['Scopri la relazione','Per capire dove andate d’accordo e dove no, quando ci sono i dati di entrambi i temi']
  ]],
  ['Lavoro e ricchezza','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['Lettura del lavoro e della ricchezza','Se ti interessano soprattutto il lavoro e i soldi nel tuo tema'],
    ['A un bivio','Se sei indeciso tra due lavori, o tra un progetto e un lavoro'],
    ['Scopri il tuo futuro professionale','Per una lettura annuale che unisce lavoro e soldi con Giove e Saturno']
  ]],
  ['Viaggi ed emigrazione','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['Viaggi e vita all’estero','Se ti interessano le case dei viaggi e i segni di emigrare e stabilirti all’estero'],
    ['Quattro domande dettagliate','Se hai domande precise sulla vita all’estero o su un cambiamento'],
    ['Astrocartografia','Per confrontare che cosa significano per te i paesi e le città in cui pensi di trasferirti']
  ]],
  ['Studio e università','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['A un bivio','Se sei indeciso tra due materie o due università e vuoi confrontarle'],
    ['Pacchetto Oro 2027','Per leggere insieme i segni di studio nel tema natale e nella rivoluzione solare'],
    ['Quattro domande dettagliate','Per concentrarti sulle tue domande su studio e vita universitaria']
  ]],
  ['Scoperta di sé','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['Scoperta di sé','Per capire i tuoi punti di forza, le paure e i bisogni emotivi'],
    ['Tre punti del tema a tua scelta','Per guardare a fondo tre punti precisi del tuo tema'],
    ['Pacchetto Oro 2027','Per leggere la tua personalità nel tema natale e confrontarla con i temi del tuo anno']
  ]],
  ['L’anno che arriva','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['Pacchetto Inizio 2027','Per una rivoluzione solare con lettura della Parte di Fortuna e attivazione di Giove'],
    ['Lettura di tre mesi','Per una lettura mese per mese di gennaio, febbraio e marzo'],
    ['Pacchetto Nuovi Inizi dell’anno','Per una lettura intuitiva completa con quattro domande e un messaggio']
  ]],
  ['Compatibilità tra due persone','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['Scopri la relazione','Per confrontare i due temi e leggere tutta la relazione attraverso il tema composito'],
    ['Compatibilità ed energia tra due persone','Per una lettura intuitiva incentrata sulla compatibilità e sui momenti di vicinanza e di distanza'],
    ['Pacchetto Amore e Relazioni','Se vuoi la compatibilità insieme ai segni di matrimonio, Lilith e Giunone']
  ]],
  ['Fortuna e opportunità','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['Pacchetto Inizio 2027','Per leggere Giove e la Parte di Fortuna insieme alla rivoluzione solare'],
    ['A un bivio','Per valutare vantaggi e sfide di due opportunità'],
    ['Tre punti del tema a tua scelta','Se ti interessano tre punti precisi, come Giove, la Parte di Fortuna e Saturno']
  ]],
  ['Leggere un evento particolare','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['Una lettura approfondita di un argomento o di una relazione','Per una lettura dettagliata di una situazione che hai in mente'],
    ['Messaggio intuitivo rapido','Se hai una breve domanda sull’evento'],
    ['Lettura del tema di un evento','Per leggere l’astrologia del momento quando ne conosci data, ora e luogo']
  ]],
  ['Una lettura completa della mia vita','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['Tema natale','Per capire la tua personalità, i tuoi punti di forza e i segni delle relazioni e del lavoro nella tua vita'],
    ['Lettura di chiaroveggenza completa','Per una lettura intuitiva di più aree della tua vita insieme'],
    ['Letture del matrimonio e del lavoro insieme','Se ciò che conta di più per te è l’impegno e la tua carriera']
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
  guideHeading.textContent='Quale argomento ti interessa?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'Chiedi di ':'Prenota ')+name+'">'+(archived?'Chiedi':'Prenota')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"Immagine della recensione di un cliente 148"},{"file":"../reviews/149.webp","alt":"Immagine della recensione di un cliente 149"},{"file":"../reviews/150.webp","alt":"Immagine della recensione di un cliente 150"},{"file":"../reviews/048.webp","alt":"Immagine della recensione di un cliente 48"},{"file":"../reviews/052.webp","alt":"Immagine della recensione di un cliente 52"},{"file":"../reviews/043.webp","alt":"Immagine della recensione di un cliente 43"},{"file":"../reviews/038.webp","alt":"Immagine della recensione di un cliente 38"},{"file":"../reviews/044.webp","alt":"Immagine della recensione di un cliente 44"},{"file":"../reviews/007.webp","alt":"Immagine della recensione di un cliente 7"},{"file":"../reviews/016.webp","alt":"Immagine della recensione di un cliente 16"},{"file":"../reviews/021.webp","alt":"Immagine della recensione di un cliente 21"},{"file":"../reviews/024.webp","alt":"Immagine della recensione di un cliente 24"},{"file":"../reviews/033.webp","alt":"Immagine della recensione di un cliente 33"},{"file":"../reviews/045.webp","alt":"Immagine della recensione di un cliente 45"},{"file":"../reviews/049.webp","alt":"Immagine della recensione di un cliente 49"},{"file":"../reviews/050.webp","alt":"Immagine della recensione di un cliente 50"},{"file":"../reviews/051.webp","alt":"Immagine della recensione di un cliente 51"},{"file":"../reviews/057.webp","alt":"Immagine della recensione di un cliente 57"},{"file":"../reviews/059.webp","alt":"Immagine della recensione di un cliente 59"},{"file":"../reviews/065.webp","alt":"Immagine della recensione di un cliente 65"},{"file":"../reviews/071.webp","alt":"Immagine della recensione di un cliente 71"},{"file":"../reviews/074.webp","alt":"Immagine della recensione di un cliente 74"},{"file":"../reviews/076.webp","alt":"Immagine della recensione di un cliente 76"},{"file":"../reviews/077.webp","alt":"Immagine della recensione di un cliente 77"},{"file":"../reviews/013.webp","alt":"Immagine della recensione di un cliente 13"},{"file":"../reviews/014.webp","alt":"Immagine della recensione di un cliente 14"},{"file":"../reviews/001.webp","alt":"Immagine della recensione di un cliente 1"},{"file":"../reviews/002.webp","alt":"Immagine della recensione di un cliente 2"},{"file":"../reviews/003.webp","alt":"Immagine della recensione di un cliente 3"},{"file":"../reviews/004.webp","alt":"Immagine della recensione di un cliente 4"},{"file":"../reviews/005.webp","alt":"Immagine della recensione di un cliente 5"},{"file":"../reviews/006.webp","alt":"Immagine della recensione di un cliente 6"},{"file":"../reviews/008.webp","alt":"Immagine della recensione di un cliente 8"},{"file":"../reviews/009.webp","alt":"Immagine della recensione di un cliente 9"},{"file":"../reviews/010.webp","alt":"Immagine della recensione di un cliente 10"},{"file":"../reviews/011.webp","alt":"Immagine della recensione di un cliente 11"},{"file":"../reviews/012.webp","alt":"Immagine della recensione di un cliente 12"},{"file":"../reviews/015.webp","alt":"Immagine della recensione di un cliente 15"},{"file":"../reviews/017.webp","alt":"Immagine della recensione di un cliente 17"},{"file":"../reviews/018.webp","alt":"Immagine della recensione di un cliente 18"},{"file":"../reviews/019.webp","alt":"Immagine della recensione di un cliente 19"},{"file":"../reviews/020.webp","alt":"Immagine della recensione di un cliente 20"},{"file":"../reviews/022.webp","alt":"Immagine della recensione di un cliente 22"},{"file":"../reviews/023.webp","alt":"Immagine della recensione di un cliente 23"},{"file":"../reviews/025.webp","alt":"Immagine della recensione di un cliente 25"},{"file":"../reviews/026.webp","alt":"Immagine della recensione di un cliente 26"},{"file":"../reviews/027.webp","alt":"Immagine della recensione di un cliente 27"},{"file":"../reviews/028.webp","alt":"Immagine della recensione di un cliente 28"},{"file":"../reviews/029.webp","alt":"Immagine della recensione di un cliente 29"},{"file":"../reviews/030.webp","alt":"Immagine della recensione di un cliente 30"},{"file":"../reviews/031.webp","alt":"Immagine della recensione di un cliente 31"},{"file":"../reviews/032.webp","alt":"Immagine della recensione di un cliente 32"},{"file":"../reviews/034.webp","alt":"Immagine della recensione di un cliente 34"},{"file":"../reviews/035.webp","alt":"Immagine della recensione di un cliente 35"},{"file":"../reviews/036.webp","alt":"Immagine della recensione di un cliente 36"},{"file":"../reviews/037.webp","alt":"Immagine della recensione di un cliente 37"},{"file":"../reviews/039.webp","alt":"Immagine della recensione di un cliente 39"},{"file":"../reviews/040.webp","alt":"Immagine della recensione di un cliente 40"},{"file":"../reviews/041.webp","alt":"Immagine della recensione di un cliente 41"},{"file":"../reviews/042.webp","alt":"Immagine della recensione di un cliente 42"},{"file":"../reviews/046.webp","alt":"Immagine della recensione di un cliente 46"},{"file":"../reviews/047.webp","alt":"Immagine della recensione di un cliente 47"},{"file":"../reviews/053.webp","alt":"Immagine della recensione di un cliente 53"},{"file":"../reviews/054.webp","alt":"Immagine della recensione di un cliente 54"},{"file":"../reviews/055.webp","alt":"Immagine della recensione di un cliente 55"},{"file":"../reviews/056.webp","alt":"Immagine della recensione di un cliente 56"},{"file":"../reviews/058.webp","alt":"Immagine della recensione di un cliente 58"},{"file":"../reviews/060.webp","alt":"Immagine della recensione di un cliente 60"},{"file":"../reviews/061.webp","alt":"Immagine della recensione di un cliente 61"},{"file":"../reviews/062.webp","alt":"Immagine della recensione di un cliente 62"},{"file":"../reviews/063.webp","alt":"Immagine della recensione di un cliente 63"},{"file":"../reviews/064.webp","alt":"Immagine della recensione di un cliente 64"},{"file":"../reviews/066.webp","alt":"Immagine della recensione di un cliente 66"},{"file":"../reviews/067.webp","alt":"Immagine della recensione di un cliente 67"},{"file":"../reviews/068.webp","alt":"Immagine della recensione di un cliente 68"},{"file":"../reviews/069.webp","alt":"Immagine della recensione di un cliente 69"},{"file":"../reviews/070.webp","alt":"Immagine della recensione di un cliente 70"},{"file":"../reviews/072.webp","alt":"Immagine della recensione di un cliente 72"},{"file":"../reviews/073.webp","alt":"Immagine della recensione di un cliente 73"},{"file":"../reviews/075.webp","alt":"Immagine della recensione di un cliente 75"},{"file":"../reviews/078.webp","alt":"Immagine della recensione di un cliente 78"},{"file":"../reviews/079.webp","alt":"Immagine della recensione di un cliente 79"},{"file":"../reviews/080.webp","alt":"Immagine della recensione di un cliente 80"},{"file":"../reviews/081.webp","alt":"Immagine della recensione di un cliente 81"},{"file":"../reviews/082.webp","alt":"Immagine della recensione di un cliente 82"},{"file":"../reviews/083.webp","alt":"Immagine della recensione di un cliente 83"},{"file":"../reviews/084.webp","alt":"Immagine della recensione di un cliente 84"},{"file":"../reviews/085.webp","alt":"Immagine della recensione di un cliente 85"},{"file":"../reviews/086.webp","alt":"Immagine della recensione di un cliente 86"},{"file":"../reviews/087.webp","alt":"Immagine della recensione di un cliente 87"},{"file":"../reviews/088.webp","alt":"Immagine della recensione di un cliente 88"},{"file":"../reviews/089.webp","alt":"Immagine della recensione di un cliente 89"},{"file":"../reviews/090.webp","alt":"Immagine della recensione di un cliente 90"},{"file":"../reviews/091.webp","alt":"Immagine della recensione di un cliente 91"},{"file":"../reviews/092.webp","alt":"Immagine della recensione di un cliente 92"},{"file":"../reviews/093.webp","alt":"Immagine della recensione di un cliente 93"},{"file":"../reviews/094.webp","alt":"Immagine della recensione di un cliente 94"},{"file":"../reviews/095.webp","alt":"Immagine della recensione di un cliente 95"},{"file":"../reviews/096.webp","alt":"Immagine della recensione di un cliente 96"},{"file":"../reviews/097.webp","alt":"Immagine della recensione di un cliente 97"},{"file":"../reviews/098.webp","alt":"Immagine della recensione di un cliente 98"},{"file":"../reviews/099.webp","alt":"Immagine della recensione di un cliente 99"},{"file":"../reviews/100.webp","alt":"Immagine della recensione di un cliente 100"},{"file":"../reviews/101.webp","alt":"Immagine della recensione di un cliente 101"},{"file":"../reviews/102.webp","alt":"Immagine della recensione di un cliente 102"},{"file":"../reviews/103.webp","alt":"Immagine della recensione di un cliente 103"},{"file":"../reviews/104.webp","alt":"Immagine della recensione di un cliente 104"},{"file":"../reviews/105.webp","alt":"Immagine della recensione di un cliente 105"},{"file":"../reviews/106.webp","alt":"Immagine della recensione di un cliente 106"},{"file":"../reviews/107.webp","alt":"Immagine della recensione di un cliente 107"},{"file":"../reviews/108.webp","alt":"Immagine della recensione di un cliente 108"},{"file":"../reviews/109.webp","alt":"Immagine della recensione di un cliente 109"},{"file":"../reviews/110.webp","alt":"Immagine della recensione di un cliente 110"},{"file":"../reviews/111.webp","alt":"Immagine della recensione di un cliente 111"},{"file":"../reviews/112.webp","alt":"Immagine della recensione di un cliente 112"},{"file":"../reviews/113.webp","alt":"Immagine della recensione di un cliente 113"},{"file":"../reviews/114.webp","alt":"Immagine della recensione di un cliente 114"},{"file":"../reviews/115.webp","alt":"Immagine della recensione di un cliente 115"},{"file":"../reviews/116.webp","alt":"Immagine della recensione di un cliente 116"},{"file":"../reviews/117.webp","alt":"Immagine della recensione di un cliente 117"},{"file":"../reviews/118.webp","alt":"Immagine della recensione di un cliente 118"},{"file":"../reviews/119.webp","alt":"Immagine della recensione di un cliente 119"},{"file":"../reviews/120.webp","alt":"Immagine della recensione di un cliente 120"},{"file":"../reviews/121.webp","alt":"Immagine della recensione di un cliente 121"},{"file":"../reviews/122.webp","alt":"Immagine della recensione di un cliente 122"},{"file":"../reviews/123.webp","alt":"Immagine della recensione di un cliente 123"},{"file":"../reviews/124.webp","alt":"Immagine della recensione di un cliente 124"},{"file":"../reviews/125.webp","alt":"Immagine della recensione di un cliente 125"},{"file":"../reviews/126.webp","alt":"Immagine della recensione di un cliente 126"},{"file":"../reviews/127.webp","alt":"Immagine della recensione di un cliente 127"},{"file":"../reviews/128.webp","alt":"Immagine della recensione di un cliente 128"},{"file":"../reviews/129.webp","alt":"Immagine della recensione di un cliente 129"},{"file":"../reviews/130.webp","alt":"Immagine della recensione di un cliente 130"},{"file":"../reviews/131.webp","alt":"Immagine della recensione di un cliente 131"},{"file":"../reviews/132.webp","alt":"Immagine della recensione di un cliente 132"},{"file":"../reviews/133.webp","alt":"Immagine della recensione di un cliente 133"},{"file":"../reviews/134.webp","alt":"Immagine della recensione di un cliente 134"},{"file":"../reviews/135.webp","alt":"Immagine della recensione di un cliente 135"},{"file":"../reviews/136.webp","alt":"Immagine della recensione di un cliente 136"},{"file":"../reviews/137.webp","alt":"Immagine della recensione di un cliente 137"},{"file":"../reviews/138.webp","alt":"Immagine della recensione di un cliente 138"},{"file":"../reviews/139.webp","alt":"Immagine della recensione di un cliente 139"},{"file":"../reviews/140.webp","alt":"Immagine della recensione di un cliente 140"},{"file":"../reviews/141.webp","alt":"Immagine della recensione di un cliente 141"},{"file":"../reviews/142.webp","alt":"Immagine della recensione di un cliente 142"},{"file":"../reviews/143.webp","alt":"Immagine della recensione di un cliente 143"},{"file":"../reviews/144.webp","alt":"Immagine della recensione di un cliente 144"},{"file":"../reviews/145.webp","alt":"Immagine della recensione di un cliente 145"},{"file":"../reviews/146.webp","alt":"Immagine della recensione di un cliente 146"},{"file":"../reviews/147.webp","alt":"Immagine della recensione di un cliente 147"}]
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
    button.setAttribute('aria-label','Ingrandisci l’immagine della recensione '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='Caricamento dell’immagine...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='Caricamento dell’immagine...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='Tocca per ricaricare l’immagine'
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
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+'  di '+tiles.length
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
