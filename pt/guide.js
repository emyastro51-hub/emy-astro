// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['Casamento e parceiro de vida','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['Leitura de casamento e relacionamentos','Para entender as qualidades do seu parceiro e a natureza do compromisso no seu mapa'],
    ['Quatro perguntas detalhadas','Se você tem perguntas específicas sobre compromisso'],
    ['Pacote Amor e Relacionamentos','Se você tem uma pessoa em mente e quer a compatibilidade de vocês junto com uma leitura de casamento']
  ]],
  ['Amor e relacionamentos','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['Leitura de casamento e relacionamentos','Para ler os sinais de amor e compromisso no seu mapa'],
    ['Autoconhecimento','Para refletir sobre experiências repetidas e necessidades emocionais'],
    ['Astrologia e intuição juntas','Para ler a mesma área emocional por dois ângulos']
  ]],
  ['Os sentimentos de alguém por mim','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['Pacote de leitura amorosa','Para refletir sobre sinais confusos e os desafios de comunicação entre vocês'],
    ['Mensagem intuitiva rápida','Se você tem uma situação ou uma pergunta curta sobre o seu relacionamento'],
    ['Pacote Amor e Relacionamentos','Para ler a atração e a compatibilidade entre dois mapas']
  ]],
  ['Voltar a ficar juntos','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['Uma leitura profunda de um tema ou relacionamento','Para olhar o que aconteceu num relacionamento depois do término'],
    ['Leitura de casamento e relacionamentos','Para olhar o seu padrão nos relacionamentos e o que você precisa de qualquer compromisso'],
    ['Descubra o relacionamento','Para entender onde vocês concordam e diferem, quando os dados dos dois mapas estão disponíveis']
  ]],
  ['Trabalho e riqueza','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['Leitura de trabalho e riqueza','Se você se interessa especialmente por trabalho e dinheiro no seu mapa'],
    ['Numa encruzilhada','Se você está dividido entre dois empregos, ou entre um projeto e um emprego'],
    ['Descubra o seu futuro profissional','Para uma leitura anual que une trabalho e dinheiro a Júpiter e Saturno']
  ]],
  ['Viagem e emigração','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['Viagens e vida no exterior','Se você se interessa pelas casas de viagem e pelos sinais de emigrar e se estabelecer no exterior'],
    ['Quatro perguntas detalhadas','Se você tem perguntas específicas sobre morar no exterior ou uma mudança'],
    ['Mapa de astrocartografia','Para comparar o que os países e cidades para onde pensa se mudar significam para você']
  ]],
  ['Estudos e universidade','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['Numa encruzilhada','Se você está dividido entre duas áreas ou duas universidades e quer compará-las'],
    ['Pacote Dourado 2027','Para ler os sinais de estudo no mapa natal e na revolução solar juntos'],
    ['Quatro perguntas detalhadas','Para focar nas suas perguntas sobre os estudos e a vida universitária']
  ]],
  ['Autoconhecimento','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['Autoconhecimento','Para entender os seus pontos fortes, medos e necessidades emocionais'],
    ['Três pontos do mapa à sua escolha','Para olhar a fundo três pontos específicos do seu mapa'],
    ['Pacote Dourado 2027','Para ler a sua personalidade no mapa natal e compará-la com os temas do seu ano']
  ]],
  ['O ano que vem','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['Pacote Início de 2027','Para uma revolução solar com leitura da Parte da Fortuna e ativação de Júpiter'],
    ['Leitura de três meses','Para uma leitura mês a mês de janeiro, fevereiro e março'],
    ['Pacote Começos de Ano Novo','Para uma leitura intuitiva completa com quatro perguntas e uma mensagem']
  ]],
  ['Compatibilidade entre duas pessoas','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['Descubra o relacionamento','Para comparar os dois mapas e ler todo o relacionamento pelo mapa composto'],
    ['Compatibilidade e energia entre duas pessoas','Para uma leitura intuitiva focada na compatibilidade e nos momentos de aproximação e distância'],
    ['Pacote Amor e Relacionamentos','Se você quer a compatibilidade junto com os sinais de casamento, Lilith e Juno']
  ]],
  ['Sorte e oportunidade','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['Pacote Início de 2027','Para ler Júpiter e a Parte da Fortuna junto com a revolução solar'],
    ['Numa encruzilhada','Para pesar as vantagens e os desafios de duas oportunidades'],
    ['Três pontos do mapa à sua escolha','Se você se interessa por três pontos específicos, como Júpiter, a Parte da Fortuna e Saturno']
  ]],
  ['Leitura de um acontecimento','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['Uma leitura profunda de um tema ou relacionamento','Para uma leitura detalhada de uma situação que esteja na sua mente'],
    ['Mensagem intuitiva rápida','Se você tem uma pergunta curta sobre o acontecimento'],
    ['Leitura de mapa de evento','Para ler a astrologia do momento quando a data, a hora e o local são conhecidos']
  ]],
  ['Uma leitura completa da minha vida','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['Mapa natal','Para entender a sua personalidade, os seus pontos fortes e os sinais de relacionamentos e trabalho na sua vida'],
    ['Leitura de clarividência completa','Para uma leitura intuitiva de várias áreas da sua vida de uma vez'],
    ['Leituras de casamento e trabalho juntas','Se o que mais importa para você é o compromisso e a sua carreira']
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
  guideHeading.textContent='Qual tema importa para você?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'Perguntar sobre ':'Reservar ')+name+'">'+(archived?'Perguntar':'Reservar')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"Imagem de avaliação de cliente 148"},{"file":"../reviews/149.webp","alt":"Imagem de avaliação de cliente 149"},{"file":"../reviews/150.webp","alt":"Imagem de avaliação de cliente 150"},{"file":"../reviews/048.webp","alt":"Imagem de avaliação de cliente 48"},{"file":"../reviews/052.webp","alt":"Imagem de avaliação de cliente 52"},{"file":"../reviews/043.webp","alt":"Imagem de avaliação de cliente 43"},{"file":"../reviews/038.webp","alt":"Imagem de avaliação de cliente 38"},{"file":"../reviews/044.webp","alt":"Imagem de avaliação de cliente 44"},{"file":"../reviews/007.webp","alt":"Imagem de avaliação de cliente 7"},{"file":"../reviews/016.webp","alt":"Imagem de avaliação de cliente 16"},{"file":"../reviews/021.webp","alt":"Imagem de avaliação de cliente 21"},{"file":"../reviews/024.webp","alt":"Imagem de avaliação de cliente 24"},{"file":"../reviews/033.webp","alt":"Imagem de avaliação de cliente 33"},{"file":"../reviews/045.webp","alt":"Imagem de avaliação de cliente 45"},{"file":"../reviews/049.webp","alt":"Imagem de avaliação de cliente 49"},{"file":"../reviews/050.webp","alt":"Imagem de avaliação de cliente 50"},{"file":"../reviews/051.webp","alt":"Imagem de avaliação de cliente 51"},{"file":"../reviews/057.webp","alt":"Imagem de avaliação de cliente 57"},{"file":"../reviews/059.webp","alt":"Imagem de avaliação de cliente 59"},{"file":"../reviews/065.webp","alt":"Imagem de avaliação de cliente 65"},{"file":"../reviews/071.webp","alt":"Imagem de avaliação de cliente 71"},{"file":"../reviews/074.webp","alt":"Imagem de avaliação de cliente 74"},{"file":"../reviews/076.webp","alt":"Imagem de avaliação de cliente 76"},{"file":"../reviews/077.webp","alt":"Imagem de avaliação de cliente 77"},{"file":"../reviews/013.webp","alt":"Imagem de avaliação de cliente 13"},{"file":"../reviews/014.webp","alt":"Imagem de avaliação de cliente 14"},{"file":"../reviews/001.webp","alt":"Imagem de avaliação de cliente 1"},{"file":"../reviews/002.webp","alt":"Imagem de avaliação de cliente 2"},{"file":"../reviews/003.webp","alt":"Imagem de avaliação de cliente 3"},{"file":"../reviews/004.webp","alt":"Imagem de avaliação de cliente 4"},{"file":"../reviews/005.webp","alt":"Imagem de avaliação de cliente 5"},{"file":"../reviews/006.webp","alt":"Imagem de avaliação de cliente 6"},{"file":"../reviews/008.webp","alt":"Imagem de avaliação de cliente 8"},{"file":"../reviews/009.webp","alt":"Imagem de avaliação de cliente 9"},{"file":"../reviews/010.webp","alt":"Imagem de avaliação de cliente 10"},{"file":"../reviews/011.webp","alt":"Imagem de avaliação de cliente 11"},{"file":"../reviews/012.webp","alt":"Imagem de avaliação de cliente 12"},{"file":"../reviews/015.webp","alt":"Imagem de avaliação de cliente 15"},{"file":"../reviews/017.webp","alt":"Imagem de avaliação de cliente 17"},{"file":"../reviews/018.webp","alt":"Imagem de avaliação de cliente 18"},{"file":"../reviews/019.webp","alt":"Imagem de avaliação de cliente 19"},{"file":"../reviews/020.webp","alt":"Imagem de avaliação de cliente 20"},{"file":"../reviews/022.webp","alt":"Imagem de avaliação de cliente 22"},{"file":"../reviews/023.webp","alt":"Imagem de avaliação de cliente 23"},{"file":"../reviews/025.webp","alt":"Imagem de avaliação de cliente 25"},{"file":"../reviews/026.webp","alt":"Imagem de avaliação de cliente 26"},{"file":"../reviews/027.webp","alt":"Imagem de avaliação de cliente 27"},{"file":"../reviews/028.webp","alt":"Imagem de avaliação de cliente 28"},{"file":"../reviews/029.webp","alt":"Imagem de avaliação de cliente 29"},{"file":"../reviews/030.webp","alt":"Imagem de avaliação de cliente 30"},{"file":"../reviews/031.webp","alt":"Imagem de avaliação de cliente 31"},{"file":"../reviews/032.webp","alt":"Imagem de avaliação de cliente 32"},{"file":"../reviews/034.webp","alt":"Imagem de avaliação de cliente 34"},{"file":"../reviews/035.webp","alt":"Imagem de avaliação de cliente 35"},{"file":"../reviews/036.webp","alt":"Imagem de avaliação de cliente 36"},{"file":"../reviews/037.webp","alt":"Imagem de avaliação de cliente 37"},{"file":"../reviews/039.webp","alt":"Imagem de avaliação de cliente 39"},{"file":"../reviews/040.webp","alt":"Imagem de avaliação de cliente 40"},{"file":"../reviews/041.webp","alt":"Imagem de avaliação de cliente 41"},{"file":"../reviews/042.webp","alt":"Imagem de avaliação de cliente 42"},{"file":"../reviews/046.webp","alt":"Imagem de avaliação de cliente 46"},{"file":"../reviews/047.webp","alt":"Imagem de avaliação de cliente 47"},{"file":"../reviews/053.webp","alt":"Imagem de avaliação de cliente 53"},{"file":"../reviews/054.webp","alt":"Imagem de avaliação de cliente 54"},{"file":"../reviews/055.webp","alt":"Imagem de avaliação de cliente 55"},{"file":"../reviews/056.webp","alt":"Imagem de avaliação de cliente 56"},{"file":"../reviews/058.webp","alt":"Imagem de avaliação de cliente 58"},{"file":"../reviews/060.webp","alt":"Imagem de avaliação de cliente 60"},{"file":"../reviews/061.webp","alt":"Imagem de avaliação de cliente 61"},{"file":"../reviews/062.webp","alt":"Imagem de avaliação de cliente 62"},{"file":"../reviews/063.webp","alt":"Imagem de avaliação de cliente 63"},{"file":"../reviews/064.webp","alt":"Imagem de avaliação de cliente 64"},{"file":"../reviews/066.webp","alt":"Imagem de avaliação de cliente 66"},{"file":"../reviews/067.webp","alt":"Imagem de avaliação de cliente 67"},{"file":"../reviews/068.webp","alt":"Imagem de avaliação de cliente 68"},{"file":"../reviews/069.webp","alt":"Imagem de avaliação de cliente 69"},{"file":"../reviews/070.webp","alt":"Imagem de avaliação de cliente 70"},{"file":"../reviews/072.webp","alt":"Imagem de avaliação de cliente 72"},{"file":"../reviews/073.webp","alt":"Imagem de avaliação de cliente 73"},{"file":"../reviews/075.webp","alt":"Imagem de avaliação de cliente 75"},{"file":"../reviews/078.webp","alt":"Imagem de avaliação de cliente 78"},{"file":"../reviews/079.webp","alt":"Imagem de avaliação de cliente 79"},{"file":"../reviews/080.webp","alt":"Imagem de avaliação de cliente 80"},{"file":"../reviews/081.webp","alt":"Imagem de avaliação de cliente 81"},{"file":"../reviews/082.webp","alt":"Imagem de avaliação de cliente 82"},{"file":"../reviews/083.webp","alt":"Imagem de avaliação de cliente 83"},{"file":"../reviews/084.webp","alt":"Imagem de avaliação de cliente 84"},{"file":"../reviews/085.webp","alt":"Imagem de avaliação de cliente 85"},{"file":"../reviews/086.webp","alt":"Imagem de avaliação de cliente 86"},{"file":"../reviews/087.webp","alt":"Imagem de avaliação de cliente 87"},{"file":"../reviews/088.webp","alt":"Imagem de avaliação de cliente 88"},{"file":"../reviews/089.webp","alt":"Imagem de avaliação de cliente 89"},{"file":"../reviews/090.webp","alt":"Imagem de avaliação de cliente 90"},{"file":"../reviews/091.webp","alt":"Imagem de avaliação de cliente 91"},{"file":"../reviews/092.webp","alt":"Imagem de avaliação de cliente 92"},{"file":"../reviews/093.webp","alt":"Imagem de avaliação de cliente 93"},{"file":"../reviews/094.webp","alt":"Imagem de avaliação de cliente 94"},{"file":"../reviews/095.webp","alt":"Imagem de avaliação de cliente 95"},{"file":"../reviews/096.webp","alt":"Imagem de avaliação de cliente 96"},{"file":"../reviews/097.webp","alt":"Imagem de avaliação de cliente 97"},{"file":"../reviews/098.webp","alt":"Imagem de avaliação de cliente 98"},{"file":"../reviews/099.webp","alt":"Imagem de avaliação de cliente 99"},{"file":"../reviews/100.webp","alt":"Imagem de avaliação de cliente 100"},{"file":"../reviews/101.webp","alt":"Imagem de avaliação de cliente 101"},{"file":"../reviews/102.webp","alt":"Imagem de avaliação de cliente 102"},{"file":"../reviews/103.webp","alt":"Imagem de avaliação de cliente 103"},{"file":"../reviews/104.webp","alt":"Imagem de avaliação de cliente 104"},{"file":"../reviews/105.webp","alt":"Imagem de avaliação de cliente 105"},{"file":"../reviews/106.webp","alt":"Imagem de avaliação de cliente 106"},{"file":"../reviews/107.webp","alt":"Imagem de avaliação de cliente 107"},{"file":"../reviews/108.webp","alt":"Imagem de avaliação de cliente 108"},{"file":"../reviews/109.webp","alt":"Imagem de avaliação de cliente 109"},{"file":"../reviews/110.webp","alt":"Imagem de avaliação de cliente 110"},{"file":"../reviews/111.webp","alt":"Imagem de avaliação de cliente 111"},{"file":"../reviews/112.webp","alt":"Imagem de avaliação de cliente 112"},{"file":"../reviews/113.webp","alt":"Imagem de avaliação de cliente 113"},{"file":"../reviews/114.webp","alt":"Imagem de avaliação de cliente 114"},{"file":"../reviews/115.webp","alt":"Imagem de avaliação de cliente 115"},{"file":"../reviews/116.webp","alt":"Imagem de avaliação de cliente 116"},{"file":"../reviews/117.webp","alt":"Imagem de avaliação de cliente 117"},{"file":"../reviews/118.webp","alt":"Imagem de avaliação de cliente 118"},{"file":"../reviews/119.webp","alt":"Imagem de avaliação de cliente 119"},{"file":"../reviews/120.webp","alt":"Imagem de avaliação de cliente 120"},{"file":"../reviews/121.webp","alt":"Imagem de avaliação de cliente 121"},{"file":"../reviews/122.webp","alt":"Imagem de avaliação de cliente 122"},{"file":"../reviews/123.webp","alt":"Imagem de avaliação de cliente 123"},{"file":"../reviews/124.webp","alt":"Imagem de avaliação de cliente 124"},{"file":"../reviews/125.webp","alt":"Imagem de avaliação de cliente 125"},{"file":"../reviews/126.webp","alt":"Imagem de avaliação de cliente 126"},{"file":"../reviews/127.webp","alt":"Imagem de avaliação de cliente 127"},{"file":"../reviews/128.webp","alt":"Imagem de avaliação de cliente 128"},{"file":"../reviews/129.webp","alt":"Imagem de avaliação de cliente 129"},{"file":"../reviews/130.webp","alt":"Imagem de avaliação de cliente 130"},{"file":"../reviews/131.webp","alt":"Imagem de avaliação de cliente 131"},{"file":"../reviews/132.webp","alt":"Imagem de avaliação de cliente 132"},{"file":"../reviews/133.webp","alt":"Imagem de avaliação de cliente 133"},{"file":"../reviews/134.webp","alt":"Imagem de avaliação de cliente 134"},{"file":"../reviews/135.webp","alt":"Imagem de avaliação de cliente 135"},{"file":"../reviews/136.webp","alt":"Imagem de avaliação de cliente 136"},{"file":"../reviews/137.webp","alt":"Imagem de avaliação de cliente 137"},{"file":"../reviews/138.webp","alt":"Imagem de avaliação de cliente 138"},{"file":"../reviews/139.webp","alt":"Imagem de avaliação de cliente 139"},{"file":"../reviews/140.webp","alt":"Imagem de avaliação de cliente 140"},{"file":"../reviews/141.webp","alt":"Imagem de avaliação de cliente 141"},{"file":"../reviews/142.webp","alt":"Imagem de avaliação de cliente 142"},{"file":"../reviews/143.webp","alt":"Imagem de avaliação de cliente 143"},{"file":"../reviews/144.webp","alt":"Imagem de avaliação de cliente 144"},{"file":"../reviews/145.webp","alt":"Imagem de avaliação de cliente 145"},{"file":"../reviews/146.webp","alt":"Imagem de avaliação de cliente 146"},{"file":"../reviews/147.webp","alt":"Imagem de avaliação de cliente 147"}]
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
    button.setAttribute('aria-label','Ampliar imagem da avaliação '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='Carregando imagem...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='Carregando imagem...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='Toque para recarregar a imagem'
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
