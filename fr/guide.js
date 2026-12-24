// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['Mariage et partenaire de vie','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['Lecture mariage et relations','Pour comprendre les qualités de votre partenaire et la nature de l\'engagement dans votre thème'],
    ['Quatre questions détaillées','Si vous avez des questions précises sur l\'engagement'],
    ['Formule Amour et Relations','Si vous pensez à une personne en particulier et voulez votre compatibilité avec une lecture du mariage']
  ]],
  ['Amour et relations','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['Lecture mariage et relations','Pour lire les signes d\'amour et d\'engagement dans votre thème'],
    ['Connaissance de soi','Pour réfléchir aux expériences qui se répètent et à vos besoins affectifs'],
    ['Astrologie et intuition réunies','Pour lire le même domaine affectif sous deux angles']
  ]],
  ['Les sentiments de quelqu\'un pour moi','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['Formule lecture amoureuse','Pour réfléchir aux signaux confus et aux difficultés de communication entre vous'],
    ['Message intuitif rapide','Si vous avez une situation ou une courte question sur votre relation'],
    ['Formule Amour et Relations','Pour lire l\'attirance et la compatibilité entre deux thèmes']
  ]],
  ['Se remettre ensemble','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['Une lecture approfondie d\'un sujet ou d\'une relation','Pour comprendre ce qui s\'est passé dans une relation après la rupture'],
    ['Lecture mariage et relations','Pour voir votre schéma relationnel et ce dont vous avez besoin dans un engagement'],
    ['Découvrir la relation','Pour comprendre vos points d\'accord et de désaccord, quand les données des deux thèmes sont disponibles']
  ]],
  ['Travail et richesse','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['Lecture travail et richesse','Si le travail et l\'argent dans votre thème vous intéressent particulièrement'],
    ['À la croisée des chemins','Si vous hésitez entre deux emplois, ou entre un projet et un emploi'],
    ['Découvrez votre avenir professionnel','Pour une lecture annuelle qui réunit travail et argent avec Jupiter et Saturne']
  ]],
  ['Voyages et émigration','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['Voyages et vie à l\'étranger','Si les maisons du voyage et les signes d\'émigration et d\'installation à l\'étranger vous intéressent'],
    ['Quatre questions détaillées','Si vous avez des questions précises sur la vie à l\'étranger ou un changement'],
    ['Astrocartographie','Pour comparer ce que signifient pour vous les pays et les villes où vous pensez vous installer']
  ]],
  ['Études et université','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['À la croisée des chemins','Si vous hésitez entre deux filières ou deux universités et voulez les comparer'],
    ['Formule Or 2027','Pour lire les signes d\'études dans le thème natal et la révolution solaire ensemble'],
    ['Quatre questions détaillées','Pour vous concentrer sur vos questions sur les études et la vie universitaire']
  ]],
  ['Connaissance de soi','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['Connaissance de soi','Pour comprendre vos forces, vos peurs et vos besoins affectifs'],
    ['Trois points du thème de votre choix','Pour examiner en profondeur trois points précis de votre thème'],
    ['Formule Or 2027','Pour lire votre personnalité dans votre thème natal et la comparer aux thèmes de votre année']
  ]],
  ['L\'année à venir','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['Formule Début 2027','Pour une révolution solaire avec lecture de la Part de Fortune et activation de Jupiter'],
    ['Lecture sur trois mois','Pour une lecture mois par mois de janvier, février et mars'],
    ['Formule Nouveaux Départs','Pour une lecture intuitive complète avec quatre questions et un message']
  ]],
  ['Compatibilité entre deux personnes','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['Découvrir la relation','Pour comparer les deux thèmes et lire toute la relation à travers le thème composite'],
    ['Compatibilité et énergie entre deux personnes','Pour une lecture intuitive centrée sur la compatibilité et les moments de rapprochement et d\'éloignement'],
    ['Formule Amour et Relations','Si vous voulez la compatibilité avec les signes de mariage, Lilith et Junon']
  ]],
  ['Chance et opportunités','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['Formule Début 2027','Pour lire Jupiter et la Part de Fortune avec la révolution solaire'],
    ['À la croisée des chemins','Pour peser les avantages et les défis de deux opportunités'],
    ['Trois points du thème de votre choix','Si trois points précis vous intéressent, comme Jupiter, la Part de Fortune et Saturne']
  ]],
  ['Lecture d\'un événement précis','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['Une lecture approfondie d\'un sujet ou d\'une relation','Pour une lecture détaillée d\'une situation qui vous préoccupe'],
    ['Message intuitif rapide','Si vous avez une courte question sur l\'événement'],
    ['Lecture du thème d\'un événement','Pour lire l\'astrologie du moment quand sa date, son heure et son lieu sont connus']
  ]],
  ['Une lecture complète de ma vie','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['Thème natal','Pour comprendre votre personnalité, vos forces et les signes de relations et de travail dans votre vie'],
    ['Lecture de voyance complète','Pour une lecture intuitive de plusieurs domaines de votre vie à la fois'],
    ['Lectures mariage et travail ensemble','Si l\'engagement et votre carrière comptent le plus pour vous']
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
  guideHeading.textContent='Quel sujet vous intéresse ?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'Se renseigner sur ':'Réserver ')+name+'">'+(archived?'Demander':'Réserver')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"Image d'avis client 148"},{"file":"../reviews/149.webp","alt":"Image d'avis client 149"},{"file":"../reviews/150.webp","alt":"Image d'avis client 150"},{"file":"../reviews/048.webp","alt":"Image d'avis client 48"},{"file":"../reviews/052.webp","alt":"Image d'avis client 52"},{"file":"../reviews/043.webp","alt":"Image d'avis client 43"},{"file":"../reviews/038.webp","alt":"Image d'avis client 38"},{"file":"../reviews/044.webp","alt":"Image d'avis client 44"},{"file":"../reviews/007.webp","alt":"Image d'avis client 7"},{"file":"../reviews/016.webp","alt":"Image d'avis client 16"},{"file":"../reviews/021.webp","alt":"Image d'avis client 21"},{"file":"../reviews/024.webp","alt":"Image d'avis client 24"},{"file":"../reviews/033.webp","alt":"Image d'avis client 33"},{"file":"../reviews/045.webp","alt":"Image d'avis client 45"},{"file":"../reviews/049.webp","alt":"Image d'avis client 49"},{"file":"../reviews/050.webp","alt":"Image d'avis client 50"},{"file":"../reviews/051.webp","alt":"Image d'avis client 51"},{"file":"../reviews/057.webp","alt":"Image d'avis client 57"},{"file":"../reviews/059.webp","alt":"Image d'avis client 59"},{"file":"../reviews/065.webp","alt":"Image d'avis client 65"},{"file":"../reviews/071.webp","alt":"Image d'avis client 71"},{"file":"../reviews/074.webp","alt":"Image d'avis client 74"},{"file":"../reviews/076.webp","alt":"Image d'avis client 76"},{"file":"../reviews/077.webp","alt":"Image d'avis client 77"},{"file":"../reviews/013.webp","alt":"Image d'avis client 13"},{"file":"../reviews/014.webp","alt":"Image d'avis client 14"},{"file":"../reviews/001.webp","alt":"Image d'avis client 1"},{"file":"../reviews/002.webp","alt":"Image d'avis client 2"},{"file":"../reviews/003.webp","alt":"Image d'avis client 3"},{"file":"../reviews/004.webp","alt":"Image d'avis client 4"},{"file":"../reviews/005.webp","alt":"Image d'avis client 5"},{"file":"../reviews/006.webp","alt":"Image d'avis client 6"},{"file":"../reviews/008.webp","alt":"Image d'avis client 8"},{"file":"../reviews/009.webp","alt":"Image d'avis client 9"},{"file":"../reviews/010.webp","alt":"Image d'avis client 10"},{"file":"../reviews/011.webp","alt":"Image d'avis client 11"},{"file":"../reviews/012.webp","alt":"Image d'avis client 12"},{"file":"../reviews/015.webp","alt":"Image d'avis client 15"},{"file":"../reviews/017.webp","alt":"Image d'avis client 17"},{"file":"../reviews/018.webp","alt":"Image d'avis client 18"},{"file":"../reviews/019.webp","alt":"Image d'avis client 19"},{"file":"../reviews/020.webp","alt":"Image d'avis client 20"},{"file":"../reviews/022.webp","alt":"Image d'avis client 22"},{"file":"../reviews/023.webp","alt":"Image d'avis client 23"},{"file":"../reviews/025.webp","alt":"Image d'avis client 25"},{"file":"../reviews/026.webp","alt":"Image d'avis client 26"},{"file":"../reviews/027.webp","alt":"Image d'avis client 27"},{"file":"../reviews/028.webp","alt":"Image d'avis client 28"},{"file":"../reviews/029.webp","alt":"Image d'avis client 29"},{"file":"../reviews/030.webp","alt":"Image d'avis client 30"},{"file":"../reviews/031.webp","alt":"Image d'avis client 31"},{"file":"../reviews/032.webp","alt":"Image d'avis client 32"},{"file":"../reviews/034.webp","alt":"Image d'avis client 34"},{"file":"../reviews/035.webp","alt":"Image d'avis client 35"},{"file":"../reviews/036.webp","alt":"Image d'avis client 36"},{"file":"../reviews/037.webp","alt":"Image d'avis client 37"},{"file":"../reviews/039.webp","alt":"Image d'avis client 39"},{"file":"../reviews/040.webp","alt":"Image d'avis client 40"},{"file":"../reviews/041.webp","alt":"Image d'avis client 41"},{"file":"../reviews/042.webp","alt":"Image d'avis client 42"},{"file":"../reviews/046.webp","alt":"Image d'avis client 46"},{"file":"../reviews/047.webp","alt":"Image d'avis client 47"},{"file":"../reviews/053.webp","alt":"Image d'avis client 53"},{"file":"../reviews/054.webp","alt":"Image d'avis client 54"},{"file":"../reviews/055.webp","alt":"Image d'avis client 55"},{"file":"../reviews/056.webp","alt":"Image d'avis client 56"},{"file":"../reviews/058.webp","alt":"Image d'avis client 58"},{"file":"../reviews/060.webp","alt":"Image d'avis client 60"},{"file":"../reviews/061.webp","alt":"Image d'avis client 61"},{"file":"../reviews/062.webp","alt":"Image d'avis client 62"},{"file":"../reviews/063.webp","alt":"Image d'avis client 63"},{"file":"../reviews/064.webp","alt":"Image d'avis client 64"},{"file":"../reviews/066.webp","alt":"Image d'avis client 66"},{"file":"../reviews/067.webp","alt":"Image d'avis client 67"},{"file":"../reviews/068.webp","alt":"Image d'avis client 68"},{"file":"../reviews/069.webp","alt":"Image d'avis client 69"},{"file":"../reviews/070.webp","alt":"Image d'avis client 70"},{"file":"../reviews/072.webp","alt":"Image d'avis client 72"},{"file":"../reviews/073.webp","alt":"Image d'avis client 73"},{"file":"../reviews/075.webp","alt":"Image d'avis client 75"},{"file":"../reviews/078.webp","alt":"Image d'avis client 78"},{"file":"../reviews/079.webp","alt":"Image d'avis client 79"},{"file":"../reviews/080.webp","alt":"Image d'avis client 80"},{"file":"../reviews/081.webp","alt":"Image d'avis client 81"},{"file":"../reviews/082.webp","alt":"Image d'avis client 82"},{"file":"../reviews/083.webp","alt":"Image d'avis client 83"},{"file":"../reviews/084.webp","alt":"Image d'avis client 84"},{"file":"../reviews/085.webp","alt":"Image d'avis client 85"},{"file":"../reviews/086.webp","alt":"Image d'avis client 86"},{"file":"../reviews/087.webp","alt":"Image d'avis client 87"},{"file":"../reviews/088.webp","alt":"Image d'avis client 88"},{"file":"../reviews/089.webp","alt":"Image d'avis client 89"},{"file":"../reviews/090.webp","alt":"Image d'avis client 90"},{"file":"../reviews/091.webp","alt":"Image d'avis client 91"},{"file":"../reviews/092.webp","alt":"Image d'avis client 92"},{"file":"../reviews/093.webp","alt":"Image d'avis client 93"},{"file":"../reviews/094.webp","alt":"Image d'avis client 94"},{"file":"../reviews/095.webp","alt":"Image d'avis client 95"},{"file":"../reviews/096.webp","alt":"Image d'avis client 96"},{"file":"../reviews/097.webp","alt":"Image d'avis client 97"},{"file":"../reviews/098.webp","alt":"Image d'avis client 98"},{"file":"../reviews/099.webp","alt":"Image d'avis client 99"},{"file":"../reviews/100.webp","alt":"Image d'avis client 100"},{"file":"../reviews/101.webp","alt":"Image d'avis client 101"},{"file":"../reviews/102.webp","alt":"Image d'avis client 102"},{"file":"../reviews/103.webp","alt":"Image d'avis client 103"},{"file":"../reviews/104.webp","alt":"Image d'avis client 104"},{"file":"../reviews/105.webp","alt":"Image d'avis client 105"},{"file":"../reviews/106.webp","alt":"Image d'avis client 106"},{"file":"../reviews/107.webp","alt":"Image d'avis client 107"},{"file":"../reviews/108.webp","alt":"Image d'avis client 108"},{"file":"../reviews/109.webp","alt":"Image d'avis client 109"},{"file":"../reviews/110.webp","alt":"Image d'avis client 110"},{"file":"../reviews/111.webp","alt":"Image d'avis client 111"},{"file":"../reviews/112.webp","alt":"Image d'avis client 112"},{"file":"../reviews/113.webp","alt":"Image d'avis client 113"},{"file":"../reviews/114.webp","alt":"Image d'avis client 114"},{"file":"../reviews/115.webp","alt":"Image d'avis client 115"},{"file":"../reviews/116.webp","alt":"Image d'avis client 116"},{"file":"../reviews/117.webp","alt":"Image d'avis client 117"},{"file":"../reviews/118.webp","alt":"Image d'avis client 118"},{"file":"../reviews/119.webp","alt":"Image d'avis client 119"},{"file":"../reviews/120.webp","alt":"Image d'avis client 120"},{"file":"../reviews/121.webp","alt":"Image d'avis client 121"},{"file":"../reviews/122.webp","alt":"Image d'avis client 122"},{"file":"../reviews/123.webp","alt":"Image d'avis client 123"},{"file":"../reviews/124.webp","alt":"Image d'avis client 124"},{"file":"../reviews/125.webp","alt":"Image d'avis client 125"},{"file":"../reviews/126.webp","alt":"Image d'avis client 126"},{"file":"../reviews/127.webp","alt":"Image d'avis client 127"},{"file":"../reviews/128.webp","alt":"Image d'avis client 128"},{"file":"../reviews/129.webp","alt":"Image d'avis client 129"},{"file":"../reviews/130.webp","alt":"Image d'avis client 130"},{"file":"../reviews/131.webp","alt":"Image d'avis client 131"},{"file":"../reviews/132.webp","alt":"Image d'avis client 132"},{"file":"../reviews/133.webp","alt":"Image d'avis client 133"},{"file":"../reviews/134.webp","alt":"Image d'avis client 134"},{"file":"../reviews/135.webp","alt":"Image d'avis client 135"},{"file":"../reviews/136.webp","alt":"Image d'avis client 136"},{"file":"../reviews/137.webp","alt":"Image d'avis client 137"},{"file":"../reviews/138.webp","alt":"Image d'avis client 138"},{"file":"../reviews/139.webp","alt":"Image d'avis client 139"},{"file":"../reviews/140.webp","alt":"Image d'avis client 140"},{"file":"../reviews/141.webp","alt":"Image d'avis client 141"},{"file":"../reviews/142.webp","alt":"Image d'avis client 142"},{"file":"../reviews/143.webp","alt":"Image d'avis client 143"},{"file":"../reviews/144.webp","alt":"Image d'avis client 144"},{"file":"../reviews/145.webp","alt":"Image d'avis client 145"},{"file":"../reviews/146.webp","alt":"Image d'avis client 146"},{"file":"../reviews/147.webp","alt":"Image d'avis client 147"}]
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
    button.setAttribute('aria-label','Agrandir l\'image d\'avis '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='Chargement de l\'image...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='Chargement de l\'image...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='Touchez pour recharger l\'image'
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
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+'  sur '+tiles.length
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
