// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['Marriage and life partner','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['Marriage and relationships reading','To understand your partner\'s qualities and the nature of commitment in your chart'],
    ['Four detailed questions','If you have specific questions about commitment'],
    ['Love and Relationships Package','If you have a particular person in mind and want your compatibility together with a marriage reading']
  ]],
  ['Love and relationships','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['Marriage and relationships reading','To read the signs of love and commitment in your chart'],
    ['Self-discovery','To reflect on repeating experiences and emotional needs'],
    ['Astrology and intuition combined','To read the same emotional area from two angles']
  ]],
  ['Someone\'s feelings for me','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['Love reading package','To reflect on confusing signals and the communication challenges between you'],
    ['Quick intuitive message','If you have one situation or a short question about your relationship'],
    ['Love and Relationships Package','To read attraction and compatibility between two charts']
  ]],
  ['Getting back together','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['A deep reading of one topic or relationship','To look at what happened in a particular relationship after the break-up'],
    ['Marriage and relationships reading','To look at your relationship pattern and what you need from any commitment'],
    ['Discover the Relationship','To understand where you agree and differ, when both charts\' details are available']
  ]],
  ['Work and wealth','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['Work and wealth reading','If you are especially interested in work and money in your chart'],
    ['At a crossroads','If you are torn between two jobs, or between a project and a job'],
    ['Discover Your Career Future','For a yearly reading that combines work and money with Jupiter and Saturn']
  ]],
  ['Travel and emigration','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['Travel and living abroad','If you are interested in the houses of travel and the signs of emigrating and settling abroad'],
    ['Four detailed questions','If you have specific questions about living abroad or a change'],
    ['Astrocartography chart','To compare what the countries and cities you are thinking of moving to mean for you']
  ]],
  ['Study and university','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['At a crossroads','If you are torn between two subjects or two universities and want to compare them'],
    ['Golden Package 2027','To read the signs of study in the birth chart and solar return together'],
    ['Four detailed questions','To focus on your questions about study and university life']
  ]],
  ['Self-discovery','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['Self-discovery','To understand your strengths, fears and emotional needs'],
    ['Three chart points of your choice','To look deeply at three specific points in your chart'],
    ['Golden Package 2027','To read your personality in your birth chart and compare it with the themes of your year']
  ]],
  ['The year ahead','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['Start of 2027 Package','For a solar return chart with a Part of Fortune reading and activating Jupiter'],
    ['Three-month reading','For a month-by-month reading of January, February and March'],
    ['New Year Beginnings Package','For a complete intuitive reading with four questions and a message']
  ]],
  ['Compatibility between two people','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['Discover the Relationship','To compare the two charts and read the whole relationship through the composite chart'],
    ['Compatibility and energy between two people','For an intuitive reading focused on compatibility and times of closeness and distance'],
    ['Love and Relationships Package','If you want compatibility together with the signs of marriage, Lilith and Juno']
  ]],
  ['Luck and opportunity','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['Start of 2027 Package','To read Jupiter and the Part of Fortune together with the solar return'],
    ['At a crossroads','To weigh the pros and challenges of two opportunities'],
    ['Three chart points of your choice','If you are interested in three specific points, such as Jupiter, the Part of Fortune and Saturn']
  ]],
  ['Reading a particular event','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['A deep reading of one topic or relationship','For a detailed reading of one situation on your mind'],
    ['Quick intuitive message','If you have a short question about the event'],
    ['Event chart reading','To read the astrology of the moment when its date, time and place are known']
  ]],
  ['A complete reading of my life','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['Birth chart','To understand your personality, your strengths, and the signs of relationships and work in your life'],
    ['Complete clairvoyance reading','For an intuitive reading of several areas of your life at once'],
    ['Marriage and work readings together','If what matters most to you is commitment and your career']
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
  guideHeading.textContent='Which topic matters to you?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'Ask about ':'Book ')+name+'">'+(archived?'Ask':'Book')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"Customer review image 148"},{"file":"../reviews/149.webp","alt":"Customer review image 149"},{"file":"../reviews/150.webp","alt":"Customer review image 150"},{"file":"../reviews/048.webp","alt":"Customer review image 48"},{"file":"../reviews/052.webp","alt":"Customer review image 52"},{"file":"../reviews/043.webp","alt":"Customer review image 43"},{"file":"../reviews/038.webp","alt":"Customer review image 38"},{"file":"../reviews/044.webp","alt":"Customer review image 44"},{"file":"../reviews/007.webp","alt":"Customer review image 7"},{"file":"../reviews/016.webp","alt":"Customer review image 16"},{"file":"../reviews/021.webp","alt":"Customer review image 21"},{"file":"../reviews/024.webp","alt":"Customer review image 24"},{"file":"../reviews/033.webp","alt":"Customer review image 33"},{"file":"../reviews/045.webp","alt":"Customer review image 45"},{"file":"../reviews/049.webp","alt":"Customer review image 49"},{"file":"../reviews/050.webp","alt":"Customer review image 50"},{"file":"../reviews/051.webp","alt":"Customer review image 51"},{"file":"../reviews/057.webp","alt":"Customer review image 57"},{"file":"../reviews/059.webp","alt":"Customer review image 59"},{"file":"../reviews/065.webp","alt":"Customer review image 65"},{"file":"../reviews/071.webp","alt":"Customer review image 71"},{"file":"../reviews/074.webp","alt":"Customer review image 74"},{"file":"../reviews/076.webp","alt":"Customer review image 76"},{"file":"../reviews/077.webp","alt":"Customer review image 77"},{"file":"../reviews/013.webp","alt":"Customer review image 13"},{"file":"../reviews/014.webp","alt":"Customer review image 14"},{"file":"../reviews/001.webp","alt":"Customer review image 1"},{"file":"../reviews/002.webp","alt":"Customer review image 2"},{"file":"../reviews/003.webp","alt":"Customer review image 3"},{"file":"../reviews/004.webp","alt":"Customer review image 4"},{"file":"../reviews/005.webp","alt":"Customer review image 5"},{"file":"../reviews/006.webp","alt":"Customer review image 6"},{"file":"../reviews/008.webp","alt":"Customer review image 8"},{"file":"../reviews/009.webp","alt":"Customer review image 9"},{"file":"../reviews/010.webp","alt":"Customer review image 10"},{"file":"../reviews/011.webp","alt":"Customer review image 11"},{"file":"../reviews/012.webp","alt":"Customer review image 12"},{"file":"../reviews/015.webp","alt":"Customer review image 15"},{"file":"../reviews/017.webp","alt":"Customer review image 17"},{"file":"../reviews/018.webp","alt":"Customer review image 18"},{"file":"../reviews/019.webp","alt":"Customer review image 19"},{"file":"../reviews/020.webp","alt":"Customer review image 20"},{"file":"../reviews/022.webp","alt":"Customer review image 22"},{"file":"../reviews/023.webp","alt":"Customer review image 23"},{"file":"../reviews/025.webp","alt":"Customer review image 25"},{"file":"../reviews/026.webp","alt":"Customer review image 26"},{"file":"../reviews/027.webp","alt":"Customer review image 27"},{"file":"../reviews/028.webp","alt":"Customer review image 28"},{"file":"../reviews/029.webp","alt":"Customer review image 29"},{"file":"../reviews/030.webp","alt":"Customer review image 30"},{"file":"../reviews/031.webp","alt":"Customer review image 31"},{"file":"../reviews/032.webp","alt":"Customer review image 32"},{"file":"../reviews/034.webp","alt":"Customer review image 34"},{"file":"../reviews/035.webp","alt":"Customer review image 35"},{"file":"../reviews/036.webp","alt":"Customer review image 36"},{"file":"../reviews/037.webp","alt":"Customer review image 37"},{"file":"../reviews/039.webp","alt":"Customer review image 39"},{"file":"../reviews/040.webp","alt":"Customer review image 40"},{"file":"../reviews/041.webp","alt":"Customer review image 41"},{"file":"../reviews/042.webp","alt":"Customer review image 42"},{"file":"../reviews/046.webp","alt":"Customer review image 46"},{"file":"../reviews/047.webp","alt":"Customer review image 47"},{"file":"../reviews/053.webp","alt":"Customer review image 53"},{"file":"../reviews/054.webp","alt":"Customer review image 54"},{"file":"../reviews/055.webp","alt":"Customer review image 55"},{"file":"../reviews/056.webp","alt":"Customer review image 56"},{"file":"../reviews/058.webp","alt":"Customer review image 58"},{"file":"../reviews/060.webp","alt":"Customer review image 60"},{"file":"../reviews/061.webp","alt":"Customer review image 61"},{"file":"../reviews/062.webp","alt":"Customer review image 62"},{"file":"../reviews/063.webp","alt":"Customer review image 63"},{"file":"../reviews/064.webp","alt":"Customer review image 64"},{"file":"../reviews/066.webp","alt":"Customer review image 66"},{"file":"../reviews/067.webp","alt":"Customer review image 67"},{"file":"../reviews/068.webp","alt":"Customer review image 68"},{"file":"../reviews/069.webp","alt":"Customer review image 69"},{"file":"../reviews/070.webp","alt":"Customer review image 70"},{"file":"../reviews/072.webp","alt":"Customer review image 72"},{"file":"../reviews/073.webp","alt":"Customer review image 73"},{"file":"../reviews/075.webp","alt":"Customer review image 75"},{"file":"../reviews/078.webp","alt":"Customer review image 78"},{"file":"../reviews/079.webp","alt":"Customer review image 79"},{"file":"../reviews/080.webp","alt":"Customer review image 80"},{"file":"../reviews/081.webp","alt":"Customer review image 81"},{"file":"../reviews/082.webp","alt":"Customer review image 82"},{"file":"../reviews/083.webp","alt":"Customer review image 83"},{"file":"../reviews/084.webp","alt":"Customer review image 84"},{"file":"../reviews/085.webp","alt":"Customer review image 85"},{"file":"../reviews/086.webp","alt":"Customer review image 86"},{"file":"../reviews/087.webp","alt":"Customer review image 87"},{"file":"../reviews/088.webp","alt":"Customer review image 88"},{"file":"../reviews/089.webp","alt":"Customer review image 89"},{"file":"../reviews/090.webp","alt":"Customer review image 90"},{"file":"../reviews/091.webp","alt":"Customer review image 91"},{"file":"../reviews/092.webp","alt":"Customer review image 92"},{"file":"../reviews/093.webp","alt":"Customer review image 93"},{"file":"../reviews/094.webp","alt":"Customer review image 94"},{"file":"../reviews/095.webp","alt":"Customer review image 95"},{"file":"../reviews/096.webp","alt":"Customer review image 96"},{"file":"../reviews/097.webp","alt":"Customer review image 97"},{"file":"../reviews/098.webp","alt":"Customer review image 98"},{"file":"../reviews/099.webp","alt":"Customer review image 99"},{"file":"../reviews/100.webp","alt":"Customer review image 100"},{"file":"../reviews/101.webp","alt":"Customer review image 101"},{"file":"../reviews/102.webp","alt":"Customer review image 102"},{"file":"../reviews/103.webp","alt":"Customer review image 103"},{"file":"../reviews/104.webp","alt":"Customer review image 104"},{"file":"../reviews/105.webp","alt":"Customer review image 105"},{"file":"../reviews/106.webp","alt":"Customer review image 106"},{"file":"../reviews/107.webp","alt":"Customer review image 107"},{"file":"../reviews/108.webp","alt":"Customer review image 108"},{"file":"../reviews/109.webp","alt":"Customer review image 109"},{"file":"../reviews/110.webp","alt":"Customer review image 110"},{"file":"../reviews/111.webp","alt":"Customer review image 111"},{"file":"../reviews/112.webp","alt":"Customer review image 112"},{"file":"../reviews/113.webp","alt":"Customer review image 113"},{"file":"../reviews/114.webp","alt":"Customer review image 114"},{"file":"../reviews/115.webp","alt":"Customer review image 115"},{"file":"../reviews/116.webp","alt":"Customer review image 116"},{"file":"../reviews/117.webp","alt":"Customer review image 117"},{"file":"../reviews/118.webp","alt":"Customer review image 118"},{"file":"../reviews/119.webp","alt":"Customer review image 119"},{"file":"../reviews/120.webp","alt":"Customer review image 120"},{"file":"../reviews/121.webp","alt":"Customer review image 121"},{"file":"../reviews/122.webp","alt":"Customer review image 122"},{"file":"../reviews/123.webp","alt":"Customer review image 123"},{"file":"../reviews/124.webp","alt":"Customer review image 124"},{"file":"../reviews/125.webp","alt":"Customer review image 125"},{"file":"../reviews/126.webp","alt":"Customer review image 126"},{"file":"../reviews/127.webp","alt":"Customer review image 127"},{"file":"../reviews/128.webp","alt":"Customer review image 128"},{"file":"../reviews/129.webp","alt":"Customer review image 129"},{"file":"../reviews/130.webp","alt":"Customer review image 130"},{"file":"../reviews/131.webp","alt":"Customer review image 131"},{"file":"../reviews/132.webp","alt":"Customer review image 132"},{"file":"../reviews/133.webp","alt":"Customer review image 133"},{"file":"../reviews/134.webp","alt":"Customer review image 134"},{"file":"../reviews/135.webp","alt":"Customer review image 135"},{"file":"../reviews/136.webp","alt":"Customer review image 136"},{"file":"../reviews/137.webp","alt":"Customer review image 137"},{"file":"../reviews/138.webp","alt":"Customer review image 138"},{"file":"../reviews/139.webp","alt":"Customer review image 139"},{"file":"../reviews/140.webp","alt":"Customer review image 140"},{"file":"../reviews/141.webp","alt":"Customer review image 141"},{"file":"../reviews/142.webp","alt":"Customer review image 142"},{"file":"../reviews/143.webp","alt":"Customer review image 143"},{"file":"../reviews/144.webp","alt":"Customer review image 144"},{"file":"../reviews/145.webp","alt":"Customer review image 145"},{"file":"../reviews/146.webp","alt":"Customer review image 146"},{"file":"../reviews/147.webp","alt":"Customer review image 147"}]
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
    button.setAttribute('aria-label','Enlarge review image '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='Loading image...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='Loading image...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='Tap to reload the image'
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
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+'  of '+tiles.length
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
