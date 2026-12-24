// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['Ehe und Lebenspartner','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['Deutung zu Ehe und Beziehungen','Um die Eigenschaften deines Partners und die Art der Bindung in deinem Horoskop zu verstehen'],
    ['Vier ausführliche Fragen','Wenn du konkrete Fragen zur Bindung hast'],
    ['Paket Liebe und Beziehungen','Wenn du eine bestimmte Person im Kopf hast und eure Kompatibilität zusammen mit einer Ehe-Deutung möchtest']
  ]],
  ['Liebe und Beziehungen','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['Deutung zu Ehe und Beziehungen','Um die Anzeichen für Liebe und Bindung in deinem Horoskop zu deuten'],
    ['Selbstentdeckung','Um über wiederkehrende Erfahrungen und emotionale Bedürfnisse nachzudenken'],
    ['Astrologie und Intuition vereint','Um denselben Gefühlsbereich aus zwei Blickwinkeln zu deuten']
  ]],
  ['Die Gefühle einer Person für mich','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['Paket Liebesdeutung','Um über verwirrende Signale und die Kommunikationsprobleme zwischen euch nachzudenken'],
    ['Kurze intuitive Botschaft','Wenn du eine Situation oder eine kurze Frage zu deiner Beziehung hast'],
    ['Paket Liebe und Beziehungen','Um Anziehung und Kompatibilität zwischen zwei Horoskopen zu deuten']
  ]],
  ['Wieder zusammenkommen','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['Eine tiefe Deutung eines Themas oder einer Beziehung','Um zu betrachten, was nach der Trennung in einer bestimmten Beziehung geschehen ist'],
    ['Deutung zu Ehe und Beziehungen','Um dein Beziehungsmuster zu betrachten und was du von jeder Bindung brauchst'],
    ['Entdecke die Beziehung','Um zu verstehen, wo ihr übereinstimmt und euch unterscheidet, wenn die Daten beider Horoskope vorliegen']
  ]],
  ['Arbeit und Wohlstand','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['Deutung zu Arbeit und Wohlstand','Wenn dich Arbeit und Geld in deinem Horoskop besonders interessieren'],
    ['Am Scheideweg','Wenn du zwischen zwei Jobs oder zwischen einem Projekt und einem Job schwankst'],
    ['Entdecke deine berufliche Zukunft','Für eine Jahresdeutung, die Arbeit und Geld mit Jupiter und Saturn verbindet']
  ]],
  ['Reisen und Auswanderung','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['Reisen und Leben im Ausland','Wenn dich die Häuser des Reisens und die Anzeichen für Auswanderung und ein Leben im Ausland interessieren'],
    ['Vier ausführliche Fragen','Wenn du konkrete Fragen zum Leben im Ausland oder zu einem Umzug hast'],
    ['Astrokartografie','Um zu vergleichen, was die Länder und Städte, in die du ziehen möchtest, für dich bedeuten']
  ]],
  ['Studium und Universität','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['Am Scheideweg','Wenn du zwischen zwei Fächern oder zwei Universitäten schwankst und sie vergleichen möchtest'],
    ['Goldenes Paket 2027','Um die Anzeichen für das Studium im Geburtshoroskop und im Solarhoroskop zusammen zu deuten'],
    ['Vier ausführliche Fragen','Um dich auf deine Fragen zu Studium und Uni-Leben zu konzentrieren']
  ]],
  ['Selbstentdeckung','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['Selbstentdeckung','Um deine Stärken, Ängste und emotionalen Bedürfnisse zu verstehen'],
    ['Drei Horoskoppunkte deiner Wahl','Um drei bestimmte Punkte in deinem Horoskop genau zu betrachten'],
    ['Goldenes Paket 2027','Um deine Persönlichkeit im Geburtshoroskop zu deuten und mit den Themen deines Jahres zu vergleichen']
  ]],
  ['Das kommende Jahr','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['Paket Start ins Jahr 2027','Für ein Solarhoroskop mit Deutung des Glückspunkts und Aktivierung von Jupiter'],
    ['Deutung für drei Monate','Für eine Deutung Monat für Monat für Januar, Februar und März'],
    ['Paket Neubeginn im neuen Jahr','Für eine vollständige intuitive Deutung mit vier Fragen und einer Botschaft']
  ]],
  ['Kompatibilität zwischen zwei Menschen','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['Entdecke die Beziehung','Um die beiden Horoskope zu vergleichen und die ganze Beziehung über das Composit-Horoskop zu deuten'],
    ['Kompatibilität und Energie zwischen zwei Menschen','Für eine intuitive Deutung mit Schwerpunkt auf Kompatibilität und Zeiten von Nähe und Distanz'],
    ['Paket Liebe und Beziehungen','Wenn du die Kompatibilität zusammen mit den Anzeichen für Ehe, Lilith und Juno möchtest']
  ]],
  ['Glück und Chancen','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['Paket Start ins Jahr 2027','Um Jupiter und den Glückspunkt zusammen mit dem Solarhoroskop zu deuten'],
    ['Am Scheideweg','Um Vorteile und Herausforderungen zweier Chancen abzuwägen'],
    ['Drei Horoskoppunkte deiner Wahl','Wenn dich drei bestimmte Punkte interessieren, etwa Jupiter, der Glückspunkt und Saturn']
  ]],
  ['Deutung eines bestimmten Ereignisses','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['Eine tiefe Deutung eines Themas oder einer Beziehung','Für eine ausführliche Deutung einer Situation, die dich beschäftigt'],
    ['Kurze intuitive Botschaft','Wenn du eine kurze Frage zu dem Ereignis hast'],
    ['Deutung eines Ereignishoroskops','Um die Astrologie des Moments zu deuten, wenn Datum, Uhrzeit und Ort bekannt sind']
  ]],
  ['Eine vollständige Deutung meines Lebens','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['Geburtshoroskop','Um deine Persönlichkeit, deine Stärken und die Anzeichen für Beziehungen und Beruf in deinem Leben zu verstehen'],
    ['Vollständige Hellsehdeutung','Für eine intuitive Deutung mehrerer Lebensbereiche auf einmal'],
    ['Deutungen zu Ehe und Beruf zusammen','Wenn dir Bindung und Karriere am wichtigsten sind']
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
  guideHeading.textContent='Welches Thema ist dir wichtig?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'Fragen zu ':'Buchen ')+name+'">'+(archived?'Fragen':'Buchen')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"Bild einer Kundenbewertung 148"},{"file":"../reviews/149.webp","alt":"Bild einer Kundenbewertung 149"},{"file":"../reviews/150.webp","alt":"Bild einer Kundenbewertung 150"},{"file":"../reviews/048.webp","alt":"Bild einer Kundenbewertung 48"},{"file":"../reviews/052.webp","alt":"Bild einer Kundenbewertung 52"},{"file":"../reviews/043.webp","alt":"Bild einer Kundenbewertung 43"},{"file":"../reviews/038.webp","alt":"Bild einer Kundenbewertung 38"},{"file":"../reviews/044.webp","alt":"Bild einer Kundenbewertung 44"},{"file":"../reviews/007.webp","alt":"Bild einer Kundenbewertung 7"},{"file":"../reviews/016.webp","alt":"Bild einer Kundenbewertung 16"},{"file":"../reviews/021.webp","alt":"Bild einer Kundenbewertung 21"},{"file":"../reviews/024.webp","alt":"Bild einer Kundenbewertung 24"},{"file":"../reviews/033.webp","alt":"Bild einer Kundenbewertung 33"},{"file":"../reviews/045.webp","alt":"Bild einer Kundenbewertung 45"},{"file":"../reviews/049.webp","alt":"Bild einer Kundenbewertung 49"},{"file":"../reviews/050.webp","alt":"Bild einer Kundenbewertung 50"},{"file":"../reviews/051.webp","alt":"Bild einer Kundenbewertung 51"},{"file":"../reviews/057.webp","alt":"Bild einer Kundenbewertung 57"},{"file":"../reviews/059.webp","alt":"Bild einer Kundenbewertung 59"},{"file":"../reviews/065.webp","alt":"Bild einer Kundenbewertung 65"},{"file":"../reviews/071.webp","alt":"Bild einer Kundenbewertung 71"},{"file":"../reviews/074.webp","alt":"Bild einer Kundenbewertung 74"},{"file":"../reviews/076.webp","alt":"Bild einer Kundenbewertung 76"},{"file":"../reviews/077.webp","alt":"Bild einer Kundenbewertung 77"},{"file":"../reviews/013.webp","alt":"Bild einer Kundenbewertung 13"},{"file":"../reviews/014.webp","alt":"Bild einer Kundenbewertung 14"},{"file":"../reviews/001.webp","alt":"Bild einer Kundenbewertung 1"},{"file":"../reviews/002.webp","alt":"Bild einer Kundenbewertung 2"},{"file":"../reviews/003.webp","alt":"Bild einer Kundenbewertung 3"},{"file":"../reviews/004.webp","alt":"Bild einer Kundenbewertung 4"},{"file":"../reviews/005.webp","alt":"Bild einer Kundenbewertung 5"},{"file":"../reviews/006.webp","alt":"Bild einer Kundenbewertung 6"},{"file":"../reviews/008.webp","alt":"Bild einer Kundenbewertung 8"},{"file":"../reviews/009.webp","alt":"Bild einer Kundenbewertung 9"},{"file":"../reviews/010.webp","alt":"Bild einer Kundenbewertung 10"},{"file":"../reviews/011.webp","alt":"Bild einer Kundenbewertung 11"},{"file":"../reviews/012.webp","alt":"Bild einer Kundenbewertung 12"},{"file":"../reviews/015.webp","alt":"Bild einer Kundenbewertung 15"},{"file":"../reviews/017.webp","alt":"Bild einer Kundenbewertung 17"},{"file":"../reviews/018.webp","alt":"Bild einer Kundenbewertung 18"},{"file":"../reviews/019.webp","alt":"Bild einer Kundenbewertung 19"},{"file":"../reviews/020.webp","alt":"Bild einer Kundenbewertung 20"},{"file":"../reviews/022.webp","alt":"Bild einer Kundenbewertung 22"},{"file":"../reviews/023.webp","alt":"Bild einer Kundenbewertung 23"},{"file":"../reviews/025.webp","alt":"Bild einer Kundenbewertung 25"},{"file":"../reviews/026.webp","alt":"Bild einer Kundenbewertung 26"},{"file":"../reviews/027.webp","alt":"Bild einer Kundenbewertung 27"},{"file":"../reviews/028.webp","alt":"Bild einer Kundenbewertung 28"},{"file":"../reviews/029.webp","alt":"Bild einer Kundenbewertung 29"},{"file":"../reviews/030.webp","alt":"Bild einer Kundenbewertung 30"},{"file":"../reviews/031.webp","alt":"Bild einer Kundenbewertung 31"},{"file":"../reviews/032.webp","alt":"Bild einer Kundenbewertung 32"},{"file":"../reviews/034.webp","alt":"Bild einer Kundenbewertung 34"},{"file":"../reviews/035.webp","alt":"Bild einer Kundenbewertung 35"},{"file":"../reviews/036.webp","alt":"Bild einer Kundenbewertung 36"},{"file":"../reviews/037.webp","alt":"Bild einer Kundenbewertung 37"},{"file":"../reviews/039.webp","alt":"Bild einer Kundenbewertung 39"},{"file":"../reviews/040.webp","alt":"Bild einer Kundenbewertung 40"},{"file":"../reviews/041.webp","alt":"Bild einer Kundenbewertung 41"},{"file":"../reviews/042.webp","alt":"Bild einer Kundenbewertung 42"},{"file":"../reviews/046.webp","alt":"Bild einer Kundenbewertung 46"},{"file":"../reviews/047.webp","alt":"Bild einer Kundenbewertung 47"},{"file":"../reviews/053.webp","alt":"Bild einer Kundenbewertung 53"},{"file":"../reviews/054.webp","alt":"Bild einer Kundenbewertung 54"},{"file":"../reviews/055.webp","alt":"Bild einer Kundenbewertung 55"},{"file":"../reviews/056.webp","alt":"Bild einer Kundenbewertung 56"},{"file":"../reviews/058.webp","alt":"Bild einer Kundenbewertung 58"},{"file":"../reviews/060.webp","alt":"Bild einer Kundenbewertung 60"},{"file":"../reviews/061.webp","alt":"Bild einer Kundenbewertung 61"},{"file":"../reviews/062.webp","alt":"Bild einer Kundenbewertung 62"},{"file":"../reviews/063.webp","alt":"Bild einer Kundenbewertung 63"},{"file":"../reviews/064.webp","alt":"Bild einer Kundenbewertung 64"},{"file":"../reviews/066.webp","alt":"Bild einer Kundenbewertung 66"},{"file":"../reviews/067.webp","alt":"Bild einer Kundenbewertung 67"},{"file":"../reviews/068.webp","alt":"Bild einer Kundenbewertung 68"},{"file":"../reviews/069.webp","alt":"Bild einer Kundenbewertung 69"},{"file":"../reviews/070.webp","alt":"Bild einer Kundenbewertung 70"},{"file":"../reviews/072.webp","alt":"Bild einer Kundenbewertung 72"},{"file":"../reviews/073.webp","alt":"Bild einer Kundenbewertung 73"},{"file":"../reviews/075.webp","alt":"Bild einer Kundenbewertung 75"},{"file":"../reviews/078.webp","alt":"Bild einer Kundenbewertung 78"},{"file":"../reviews/079.webp","alt":"Bild einer Kundenbewertung 79"},{"file":"../reviews/080.webp","alt":"Bild einer Kundenbewertung 80"},{"file":"../reviews/081.webp","alt":"Bild einer Kundenbewertung 81"},{"file":"../reviews/082.webp","alt":"Bild einer Kundenbewertung 82"},{"file":"../reviews/083.webp","alt":"Bild einer Kundenbewertung 83"},{"file":"../reviews/084.webp","alt":"Bild einer Kundenbewertung 84"},{"file":"../reviews/085.webp","alt":"Bild einer Kundenbewertung 85"},{"file":"../reviews/086.webp","alt":"Bild einer Kundenbewertung 86"},{"file":"../reviews/087.webp","alt":"Bild einer Kundenbewertung 87"},{"file":"../reviews/088.webp","alt":"Bild einer Kundenbewertung 88"},{"file":"../reviews/089.webp","alt":"Bild einer Kundenbewertung 89"},{"file":"../reviews/090.webp","alt":"Bild einer Kundenbewertung 90"},{"file":"../reviews/091.webp","alt":"Bild einer Kundenbewertung 91"},{"file":"../reviews/092.webp","alt":"Bild einer Kundenbewertung 92"},{"file":"../reviews/093.webp","alt":"Bild einer Kundenbewertung 93"},{"file":"../reviews/094.webp","alt":"Bild einer Kundenbewertung 94"},{"file":"../reviews/095.webp","alt":"Bild einer Kundenbewertung 95"},{"file":"../reviews/096.webp","alt":"Bild einer Kundenbewertung 96"},{"file":"../reviews/097.webp","alt":"Bild einer Kundenbewertung 97"},{"file":"../reviews/098.webp","alt":"Bild einer Kundenbewertung 98"},{"file":"../reviews/099.webp","alt":"Bild einer Kundenbewertung 99"},{"file":"../reviews/100.webp","alt":"Bild einer Kundenbewertung 100"},{"file":"../reviews/101.webp","alt":"Bild einer Kundenbewertung 101"},{"file":"../reviews/102.webp","alt":"Bild einer Kundenbewertung 102"},{"file":"../reviews/103.webp","alt":"Bild einer Kundenbewertung 103"},{"file":"../reviews/104.webp","alt":"Bild einer Kundenbewertung 104"},{"file":"../reviews/105.webp","alt":"Bild einer Kundenbewertung 105"},{"file":"../reviews/106.webp","alt":"Bild einer Kundenbewertung 106"},{"file":"../reviews/107.webp","alt":"Bild einer Kundenbewertung 107"},{"file":"../reviews/108.webp","alt":"Bild einer Kundenbewertung 108"},{"file":"../reviews/109.webp","alt":"Bild einer Kundenbewertung 109"},{"file":"../reviews/110.webp","alt":"Bild einer Kundenbewertung 110"},{"file":"../reviews/111.webp","alt":"Bild einer Kundenbewertung 111"},{"file":"../reviews/112.webp","alt":"Bild einer Kundenbewertung 112"},{"file":"../reviews/113.webp","alt":"Bild einer Kundenbewertung 113"},{"file":"../reviews/114.webp","alt":"Bild einer Kundenbewertung 114"},{"file":"../reviews/115.webp","alt":"Bild einer Kundenbewertung 115"},{"file":"../reviews/116.webp","alt":"Bild einer Kundenbewertung 116"},{"file":"../reviews/117.webp","alt":"Bild einer Kundenbewertung 117"},{"file":"../reviews/118.webp","alt":"Bild einer Kundenbewertung 118"},{"file":"../reviews/119.webp","alt":"Bild einer Kundenbewertung 119"},{"file":"../reviews/120.webp","alt":"Bild einer Kundenbewertung 120"},{"file":"../reviews/121.webp","alt":"Bild einer Kundenbewertung 121"},{"file":"../reviews/122.webp","alt":"Bild einer Kundenbewertung 122"},{"file":"../reviews/123.webp","alt":"Bild einer Kundenbewertung 123"},{"file":"../reviews/124.webp","alt":"Bild einer Kundenbewertung 124"},{"file":"../reviews/125.webp","alt":"Bild einer Kundenbewertung 125"},{"file":"../reviews/126.webp","alt":"Bild einer Kundenbewertung 126"},{"file":"../reviews/127.webp","alt":"Bild einer Kundenbewertung 127"},{"file":"../reviews/128.webp","alt":"Bild einer Kundenbewertung 128"},{"file":"../reviews/129.webp","alt":"Bild einer Kundenbewertung 129"},{"file":"../reviews/130.webp","alt":"Bild einer Kundenbewertung 130"},{"file":"../reviews/131.webp","alt":"Bild einer Kundenbewertung 131"},{"file":"../reviews/132.webp","alt":"Bild einer Kundenbewertung 132"},{"file":"../reviews/133.webp","alt":"Bild einer Kundenbewertung 133"},{"file":"../reviews/134.webp","alt":"Bild einer Kundenbewertung 134"},{"file":"../reviews/135.webp","alt":"Bild einer Kundenbewertung 135"},{"file":"../reviews/136.webp","alt":"Bild einer Kundenbewertung 136"},{"file":"../reviews/137.webp","alt":"Bild einer Kundenbewertung 137"},{"file":"../reviews/138.webp","alt":"Bild einer Kundenbewertung 138"},{"file":"../reviews/139.webp","alt":"Bild einer Kundenbewertung 139"},{"file":"../reviews/140.webp","alt":"Bild einer Kundenbewertung 140"},{"file":"../reviews/141.webp","alt":"Bild einer Kundenbewertung 141"},{"file":"../reviews/142.webp","alt":"Bild einer Kundenbewertung 142"},{"file":"../reviews/143.webp","alt":"Bild einer Kundenbewertung 143"},{"file":"../reviews/144.webp","alt":"Bild einer Kundenbewertung 144"},{"file":"../reviews/145.webp","alt":"Bild einer Kundenbewertung 145"},{"file":"../reviews/146.webp","alt":"Bild einer Kundenbewertung 146"},{"file":"../reviews/147.webp","alt":"Bild einer Kundenbewertung 147"}]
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
    button.setAttribute('aria-label','Bewertungsbild vergrößern '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='Bild wird geladen...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='Bild wird geladen...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='Tippen, um das Bild neu zu laden'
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
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+'  von '+tiles.length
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
