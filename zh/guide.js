// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['婚姻与人生伴侣','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['婚姻与关系解读','了解伴侣的特质以及你星盘中的婚恋承诺'],
    ['四个详细问题','如果你对承诺有具体的问题'],
    ['爱情与关系套餐','如果你心里有一个特定的人，想知道你们的配对并看婚姻解读']
  ]],
  ['爱情与关系','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['婚姻与关系解读','解读你星盘中爱情和承诺的迹象'],
    ['认识自己','思考反复出现的经历和情感需求'],
    ['占星与直觉结合','从两个角度解读同一个情感领域']
  ]],
  ['某个人对我的感觉','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['爱情解读套餐','思考你们之间令人困惑的信号和沟通上的挑战'],
    ['快速直觉讯息','如果你有一个情况或一个关于感情的简短问题'],
    ['爱情与关系套餐','解读两张星盘之间的吸引和契合']
  ]],
  ['复合','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['深入解读一个话题或一段关系','看看一段关系分手后发生了什么'],
    ['婚姻与关系解读','看看你的感情模式以及你在任何承诺中需要什么'],
    ['看清这段关系','在双方星盘资料都齐全时，了解你们在哪里一致、在哪里不同']
  ]],
  ['工作与财富','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['工作与财富解读','如果你特别关心星盘中的工作和金钱'],
    ['站在十字路口','如果你在两份工作之间，或在创业和上班之间犹豫'],
    ['探索你的事业未来','把工作和金钱与木星和土星结合起来的年度解读']
  ]],
  ['旅行与移民','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['旅行与海外生活','如果你关心旅行相关的宫位以及移民和定居海外的迹象'],
    ['四个详细问题','如果你对海外生活或某个改变有具体的问题'],
    ['占星地图','比较你想搬去的国家和城市对你意味着什么']
  ]],
  ['学业与大学','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['站在十字路口','如果你在两个专业或两所大学之间犹豫，想比较一下'],
    ['2027 黄金套餐','同时解读出生星盘和太阳返照盘中的学业迹象'],
    ['四个详细问题','专注于你关于学业和大学生活的问题']
  ]],
  ['认识自己','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['认识自己','了解你的优势、恐惧和情感需求'],
    ['你自选的三个星盘点','深入看你星盘中的三个特定点'],
    ['2027 黄金套餐','解读出生星盘中的性格，并与这一年的主题比较']
  ]],
  ['接下来的一年','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['2027 开年套餐','太阳返照盘，加上福点解读和激活木星'],
    ['三个月解读','按月解读一月、二月和三月'],
    ['新年新开始套餐','包含四个问题和一条讯息的完整直觉解读']
  ]],
  ['两人配对','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['看清这段关系','比较两张星盘，并通过组合盘解读整段关系'],
    ['两人之间的契合与能量','专注于契合度以及亲近和疏远时期的直觉解读'],
    ['爱情与关系套餐','如果你想把配对和婚姻、莉莉丝与婚神星的迹象一起看']
  ]],
  ['好运与机会','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['2027 开年套餐','把木星和福点与太阳返照盘一起解读'],
    ['站在十字路口','权衡两个机会的优点和挑战'],
    ['你自选的三个星盘点','如果你关心三个特定点，比如木星、福点和土星']
  ]],
  ['解读某一件事','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['深入解读一个话题或一段关系','详细解读你心里的一个情况'],
    ['快速直觉讯息','如果你对这件事有一个简短的问题'],
    ['事件盘解读','在知道日期、时间和地点时，解读那一刻的星象']
  ]],
  ['完整解读我的人生','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['出生星盘','了解你的性格、优势，以及你生活中感情和工作的迹象'],
    ['完整通灵解读','一次直觉解读你生活中的多个领域'],
    ['婚姻和工作解读一起','如果你最在意的是婚恋承诺和事业']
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
  guideHeading.textContent='你关心哪个主题？'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'咨询 ':'预约 ')+name+'">'+(archived?'咨询':'预约')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"客户评价图片 148"},{"file":"../reviews/149.webp","alt":"客户评价图片 149"},{"file":"../reviews/150.webp","alt":"客户评价图片 150"},{"file":"../reviews/048.webp","alt":"客户评价图片 48"},{"file":"../reviews/052.webp","alt":"客户评价图片 52"},{"file":"../reviews/043.webp","alt":"客户评价图片 43"},{"file":"../reviews/038.webp","alt":"客户评价图片 38"},{"file":"../reviews/044.webp","alt":"客户评价图片 44"},{"file":"../reviews/007.webp","alt":"客户评价图片 7"},{"file":"../reviews/016.webp","alt":"客户评价图片 16"},{"file":"../reviews/021.webp","alt":"客户评价图片 21"},{"file":"../reviews/024.webp","alt":"客户评价图片 24"},{"file":"../reviews/033.webp","alt":"客户评价图片 33"},{"file":"../reviews/045.webp","alt":"客户评价图片 45"},{"file":"../reviews/049.webp","alt":"客户评价图片 49"},{"file":"../reviews/050.webp","alt":"客户评价图片 50"},{"file":"../reviews/051.webp","alt":"客户评价图片 51"},{"file":"../reviews/057.webp","alt":"客户评价图片 57"},{"file":"../reviews/059.webp","alt":"客户评价图片 59"},{"file":"../reviews/065.webp","alt":"客户评价图片 65"},{"file":"../reviews/071.webp","alt":"客户评价图片 71"},{"file":"../reviews/074.webp","alt":"客户评价图片 74"},{"file":"../reviews/076.webp","alt":"客户评价图片 76"},{"file":"../reviews/077.webp","alt":"客户评价图片 77"},{"file":"../reviews/013.webp","alt":"客户评价图片 13"},{"file":"../reviews/014.webp","alt":"客户评价图片 14"},{"file":"../reviews/001.webp","alt":"客户评价图片 1"},{"file":"../reviews/002.webp","alt":"客户评价图片 2"},{"file":"../reviews/003.webp","alt":"客户评价图片 3"},{"file":"../reviews/004.webp","alt":"客户评价图片 4"},{"file":"../reviews/005.webp","alt":"客户评价图片 5"},{"file":"../reviews/006.webp","alt":"客户评价图片 6"},{"file":"../reviews/008.webp","alt":"客户评价图片 8"},{"file":"../reviews/009.webp","alt":"客户评价图片 9"},{"file":"../reviews/010.webp","alt":"客户评价图片 10"},{"file":"../reviews/011.webp","alt":"客户评价图片 11"},{"file":"../reviews/012.webp","alt":"客户评价图片 12"},{"file":"../reviews/015.webp","alt":"客户评价图片 15"},{"file":"../reviews/017.webp","alt":"客户评价图片 17"},{"file":"../reviews/018.webp","alt":"客户评价图片 18"},{"file":"../reviews/019.webp","alt":"客户评价图片 19"},{"file":"../reviews/020.webp","alt":"客户评价图片 20"},{"file":"../reviews/022.webp","alt":"客户评价图片 22"},{"file":"../reviews/023.webp","alt":"客户评价图片 23"},{"file":"../reviews/025.webp","alt":"客户评价图片 25"},{"file":"../reviews/026.webp","alt":"客户评价图片 26"},{"file":"../reviews/027.webp","alt":"客户评价图片 27"},{"file":"../reviews/028.webp","alt":"客户评价图片 28"},{"file":"../reviews/029.webp","alt":"客户评价图片 29"},{"file":"../reviews/030.webp","alt":"客户评价图片 30"},{"file":"../reviews/031.webp","alt":"客户评价图片 31"},{"file":"../reviews/032.webp","alt":"客户评价图片 32"},{"file":"../reviews/034.webp","alt":"客户评价图片 34"},{"file":"../reviews/035.webp","alt":"客户评价图片 35"},{"file":"../reviews/036.webp","alt":"客户评价图片 36"},{"file":"../reviews/037.webp","alt":"客户评价图片 37"},{"file":"../reviews/039.webp","alt":"客户评价图片 39"},{"file":"../reviews/040.webp","alt":"客户评价图片 40"},{"file":"../reviews/041.webp","alt":"客户评价图片 41"},{"file":"../reviews/042.webp","alt":"客户评价图片 42"},{"file":"../reviews/046.webp","alt":"客户评价图片 46"},{"file":"../reviews/047.webp","alt":"客户评价图片 47"},{"file":"../reviews/053.webp","alt":"客户评价图片 53"},{"file":"../reviews/054.webp","alt":"客户评价图片 54"},{"file":"../reviews/055.webp","alt":"客户评价图片 55"},{"file":"../reviews/056.webp","alt":"客户评价图片 56"},{"file":"../reviews/058.webp","alt":"客户评价图片 58"},{"file":"../reviews/060.webp","alt":"客户评价图片 60"},{"file":"../reviews/061.webp","alt":"客户评价图片 61"},{"file":"../reviews/062.webp","alt":"客户评价图片 62"},{"file":"../reviews/063.webp","alt":"客户评价图片 63"},{"file":"../reviews/064.webp","alt":"客户评价图片 64"},{"file":"../reviews/066.webp","alt":"客户评价图片 66"},{"file":"../reviews/067.webp","alt":"客户评价图片 67"},{"file":"../reviews/068.webp","alt":"客户评价图片 68"},{"file":"../reviews/069.webp","alt":"客户评价图片 69"},{"file":"../reviews/070.webp","alt":"客户评价图片 70"},{"file":"../reviews/072.webp","alt":"客户评价图片 72"},{"file":"../reviews/073.webp","alt":"客户评价图片 73"},{"file":"../reviews/075.webp","alt":"客户评价图片 75"},{"file":"../reviews/078.webp","alt":"客户评价图片 78"},{"file":"../reviews/079.webp","alt":"客户评价图片 79"},{"file":"../reviews/080.webp","alt":"客户评价图片 80"},{"file":"../reviews/081.webp","alt":"客户评价图片 81"},{"file":"../reviews/082.webp","alt":"客户评价图片 82"},{"file":"../reviews/083.webp","alt":"客户评价图片 83"},{"file":"../reviews/084.webp","alt":"客户评价图片 84"},{"file":"../reviews/085.webp","alt":"客户评价图片 85"},{"file":"../reviews/086.webp","alt":"客户评价图片 86"},{"file":"../reviews/087.webp","alt":"客户评价图片 87"},{"file":"../reviews/088.webp","alt":"客户评价图片 88"},{"file":"../reviews/089.webp","alt":"客户评价图片 89"},{"file":"../reviews/090.webp","alt":"客户评价图片 90"},{"file":"../reviews/091.webp","alt":"客户评价图片 91"},{"file":"../reviews/092.webp","alt":"客户评价图片 92"},{"file":"../reviews/093.webp","alt":"客户评价图片 93"},{"file":"../reviews/094.webp","alt":"客户评价图片 94"},{"file":"../reviews/095.webp","alt":"客户评价图片 95"},{"file":"../reviews/096.webp","alt":"客户评价图片 96"},{"file":"../reviews/097.webp","alt":"客户评价图片 97"},{"file":"../reviews/098.webp","alt":"客户评价图片 98"},{"file":"../reviews/099.webp","alt":"客户评价图片 99"},{"file":"../reviews/100.webp","alt":"客户评价图片 100"},{"file":"../reviews/101.webp","alt":"客户评价图片 101"},{"file":"../reviews/102.webp","alt":"客户评价图片 102"},{"file":"../reviews/103.webp","alt":"客户评价图片 103"},{"file":"../reviews/104.webp","alt":"客户评价图片 104"},{"file":"../reviews/105.webp","alt":"客户评价图片 105"},{"file":"../reviews/106.webp","alt":"客户评价图片 106"},{"file":"../reviews/107.webp","alt":"客户评价图片 107"},{"file":"../reviews/108.webp","alt":"客户评价图片 108"},{"file":"../reviews/109.webp","alt":"客户评价图片 109"},{"file":"../reviews/110.webp","alt":"客户评价图片 110"},{"file":"../reviews/111.webp","alt":"客户评价图片 111"},{"file":"../reviews/112.webp","alt":"客户评价图片 112"},{"file":"../reviews/113.webp","alt":"客户评价图片 113"},{"file":"../reviews/114.webp","alt":"客户评价图片 114"},{"file":"../reviews/115.webp","alt":"客户评价图片 115"},{"file":"../reviews/116.webp","alt":"客户评价图片 116"},{"file":"../reviews/117.webp","alt":"客户评价图片 117"},{"file":"../reviews/118.webp","alt":"客户评价图片 118"},{"file":"../reviews/119.webp","alt":"客户评价图片 119"},{"file":"../reviews/120.webp","alt":"客户评价图片 120"},{"file":"../reviews/121.webp","alt":"客户评价图片 121"},{"file":"../reviews/122.webp","alt":"客户评价图片 122"},{"file":"../reviews/123.webp","alt":"客户评价图片 123"},{"file":"../reviews/124.webp","alt":"客户评价图片 124"},{"file":"../reviews/125.webp","alt":"客户评价图片 125"},{"file":"../reviews/126.webp","alt":"客户评价图片 126"},{"file":"../reviews/127.webp","alt":"客户评价图片 127"},{"file":"../reviews/128.webp","alt":"客户评价图片 128"},{"file":"../reviews/129.webp","alt":"客户评价图片 129"},{"file":"../reviews/130.webp","alt":"客户评价图片 130"},{"file":"../reviews/131.webp","alt":"客户评价图片 131"},{"file":"../reviews/132.webp","alt":"客户评价图片 132"},{"file":"../reviews/133.webp","alt":"客户评价图片 133"},{"file":"../reviews/134.webp","alt":"客户评价图片 134"},{"file":"../reviews/135.webp","alt":"客户评价图片 135"},{"file":"../reviews/136.webp","alt":"客户评价图片 136"},{"file":"../reviews/137.webp","alt":"客户评价图片 137"},{"file":"../reviews/138.webp","alt":"客户评价图片 138"},{"file":"../reviews/139.webp","alt":"客户评价图片 139"},{"file":"../reviews/140.webp","alt":"客户评价图片 140"},{"file":"../reviews/141.webp","alt":"客户评价图片 141"},{"file":"../reviews/142.webp","alt":"客户评价图片 142"},{"file":"../reviews/143.webp","alt":"客户评价图片 143"},{"file":"../reviews/144.webp","alt":"客户评价图片 144"},{"file":"../reviews/145.webp","alt":"客户评价图片 145"},{"file":"../reviews/146.webp","alt":"客户评价图片 146"},{"file":"../reviews/147.webp","alt":"客户评价图片 147"}]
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
    button.setAttribute('aria-label','放大评价图片 '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='图片加载中...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='图片加载中...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='点击重新加载图片'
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
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+'  /  '+tiles.length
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
