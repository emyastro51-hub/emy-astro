// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['결혼과 인생의 동반자','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['결혼과 관계 리딩','차트 속 배우자의 특성과 약속의 성격을 이해하고 싶다면'],
    ['상세 질문 네 개','약속에 대한 구체적인 질문이 있다면'],
    ['사랑과 인간관계 패키지','마음에 둔 사람이 있고 결혼 리딩과 궁합을 함께 원한다면']
  ]],
  ['사랑과 인간관계','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['결혼과 관계 리딩','차트 속 사랑과 약속의 징후를 읽으려면'],
    ['자기 발견','반복되는 경험과 감정적 필요를 돌아보려면'],
    ['점성학과 직관 결합','같은 감정 영역을 두 각도에서 읽으려면']
  ]],
  ['누군가의 나에 대한 감정','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['연애 리딩 패키지','헷갈리는 신호와 두 사람의 소통 문제를 돌아보려면'],
    ['짧은 직관 메시지','관계에 대한 한 가지 상황이나 짧은 질문이 있다면'],
    ['사랑과 인간관계 패키지','두 차트의 끌림과 궁합을 읽으려면']
  ]],
  ['재결합','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['한 가지 주제나 관계의 심층 리딩','이별 후 특정 관계에서 무슨 일이 있었는지 살펴보려면'],
    ['결혼과 관계 리딩','자신의 관계 패턴과 약속에서 필요한 것을 살펴보려면'],
    ['관계를 알아보기','두 차트 정보가 모두 있을 때 어디서 맞고 다른지 이해하려면']
  ]],
  ['일과 부','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['일과 부 리딩','차트 속 일과 돈에 특히 관심이 있다면'],
    ['갈림길에서','두 직장 사이 또는 프로젝트와 직장 사이에서 고민한다면'],
    ['커리어의 미래 발견','일과 돈에 목성·토성을 더한 1년 리딩을 원한다면']
  ]],
  ['여행과 이주','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['여행과 해외 생활','여행 하우스와 이주·해외 정착의 징후가 궁금하다면'],
    ['상세 질문 네 개','해외 생활이나 변화에 대한 구체적 질문이 있다면'],
    ['아스트로카토그래피 차트','이주를 생각 중인 나라와 도시가 당신에게 무엇을 뜻하는지 비교하려면']
  ]],
  ['학업과 대학','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['갈림길에서','두 전공이나 두 대학 사이에서 비교하고 싶다면'],
    ['2027 골든 패키지','출생 차트와 솔라 리턴에서 학업의 징후를 함께 읽으려면'],
    ['상세 질문 네 개','학업과 대학 생활에 대한 질문에 집중하려면']
  ]],
  ['자기 발견','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['자기 발견','강점, 두려움, 감정적 필요를 이해하려면'],
    ['원하는 차트 포인트 세 개','차트의 세 가지 특정 포인트를 깊이 보려면'],
    ['2027 골든 패키지','출생 차트의 성격을 읽고 올해의 주제와 비교하려면']
  ]],
  ['다가오는 한 해','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['2027 시작 패키지','행운의 점 리딩과 목성 활성화를 더한 솔라 리턴 차트'],
    ['3개월 리딩','1월, 2월, 3월의 월별 리딩'],
    ['새해 시작 패키지','질문 네 개와 메시지가 포함된 종합 직관 리딩']
  ]],
  ['두 사람의 궁합','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['관계를 알아보기','두 차트를 비교하고 컴포지트 차트로 관계 전체를 읽으려면'],
    ['두 사람의 궁합과 에너지','궁합과 가까워지고 멀어지는 시기에 초점을 둔 직관 리딩'],
    ['사랑과 인간관계 패키지','결혼 징후, 릴리트, 주노와 함께 궁합을 원한다면']
  ]],
  ['행운과 기회','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['2027 시작 패키지','목성과 행운의 점을 솔라 리턴과 함께 읽으려면'],
    ['갈림길에서','두 기회의 장단점을 따져 보려면'],
    ['원하는 차트 포인트 세 개','목성, 행운의 점, 토성처럼 특정 포인트 세 개에 관심이 있다면']
  ]],
  ['특정 사건 리딩','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['한 가지 주제나 관계의 심층 리딩','마음에 있는 한 가지 상황의 상세 리딩'],
    ['짧은 직관 메시지','사건에 대해 짧은 질문이 있다면'],
    ['이벤트 차트 리딩','날짜, 시간, 장소를 알 때 그 순간의 점성을 읽으려면']
  ]],
  ['내 삶 전체 리딩','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['출생 차트','성격, 강점, 삶의 관계와 일의 징후를 이해하려면'],
    ['종합 투시 리딩','삶의 여러 영역을 한 번에 직관 리딩'],
    ['결혼과 일 리딩 함께','가장 중요한 것이 약속과 커리어라면']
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
  guideHeading.textContent='어떤 주제가 중요하세요?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'문의하기 ':'예약 ')+name+'">'+(archived?'문의':'예약')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"고객 후기 이미지 148"},{"file":"../reviews/149.webp","alt":"고객 후기 이미지 149"},{"file":"../reviews/150.webp","alt":"고객 후기 이미지 150"},{"file":"../reviews/048.webp","alt":"고객 후기 이미지 48"},{"file":"../reviews/052.webp","alt":"고객 후기 이미지 52"},{"file":"../reviews/043.webp","alt":"고객 후기 이미지 43"},{"file":"../reviews/038.webp","alt":"고객 후기 이미지 38"},{"file":"../reviews/044.webp","alt":"고객 후기 이미지 44"},{"file":"../reviews/007.webp","alt":"고객 후기 이미지 7"},{"file":"../reviews/016.webp","alt":"고객 후기 이미지 16"},{"file":"../reviews/021.webp","alt":"고객 후기 이미지 21"},{"file":"../reviews/024.webp","alt":"고객 후기 이미지 24"},{"file":"../reviews/033.webp","alt":"고객 후기 이미지 33"},{"file":"../reviews/045.webp","alt":"고객 후기 이미지 45"},{"file":"../reviews/049.webp","alt":"고객 후기 이미지 49"},{"file":"../reviews/050.webp","alt":"고객 후기 이미지 50"},{"file":"../reviews/051.webp","alt":"고객 후기 이미지 51"},{"file":"../reviews/057.webp","alt":"고객 후기 이미지 57"},{"file":"../reviews/059.webp","alt":"고객 후기 이미지 59"},{"file":"../reviews/065.webp","alt":"고객 후기 이미지 65"},{"file":"../reviews/071.webp","alt":"고객 후기 이미지 71"},{"file":"../reviews/074.webp","alt":"고객 후기 이미지 74"},{"file":"../reviews/076.webp","alt":"고객 후기 이미지 76"},{"file":"../reviews/077.webp","alt":"고객 후기 이미지 77"},{"file":"../reviews/013.webp","alt":"고객 후기 이미지 13"},{"file":"../reviews/014.webp","alt":"고객 후기 이미지 14"},{"file":"../reviews/001.webp","alt":"고객 후기 이미지 1"},{"file":"../reviews/002.webp","alt":"고객 후기 이미지 2"},{"file":"../reviews/003.webp","alt":"고객 후기 이미지 3"},{"file":"../reviews/004.webp","alt":"고객 후기 이미지 4"},{"file":"../reviews/005.webp","alt":"고객 후기 이미지 5"},{"file":"../reviews/006.webp","alt":"고객 후기 이미지 6"},{"file":"../reviews/008.webp","alt":"고객 후기 이미지 8"},{"file":"../reviews/009.webp","alt":"고객 후기 이미지 9"},{"file":"../reviews/010.webp","alt":"고객 후기 이미지 10"},{"file":"../reviews/011.webp","alt":"고객 후기 이미지 11"},{"file":"../reviews/012.webp","alt":"고객 후기 이미지 12"},{"file":"../reviews/015.webp","alt":"고객 후기 이미지 15"},{"file":"../reviews/017.webp","alt":"고객 후기 이미지 17"},{"file":"../reviews/018.webp","alt":"고객 후기 이미지 18"},{"file":"../reviews/019.webp","alt":"고객 후기 이미지 19"},{"file":"../reviews/020.webp","alt":"고객 후기 이미지 20"},{"file":"../reviews/022.webp","alt":"고객 후기 이미지 22"},{"file":"../reviews/023.webp","alt":"고객 후기 이미지 23"},{"file":"../reviews/025.webp","alt":"고객 후기 이미지 25"},{"file":"../reviews/026.webp","alt":"고객 후기 이미지 26"},{"file":"../reviews/027.webp","alt":"고객 후기 이미지 27"},{"file":"../reviews/028.webp","alt":"고객 후기 이미지 28"},{"file":"../reviews/029.webp","alt":"고객 후기 이미지 29"},{"file":"../reviews/030.webp","alt":"고객 후기 이미지 30"},{"file":"../reviews/031.webp","alt":"고객 후기 이미지 31"},{"file":"../reviews/032.webp","alt":"고객 후기 이미지 32"},{"file":"../reviews/034.webp","alt":"고객 후기 이미지 34"},{"file":"../reviews/035.webp","alt":"고객 후기 이미지 35"},{"file":"../reviews/036.webp","alt":"고객 후기 이미지 36"},{"file":"../reviews/037.webp","alt":"고객 후기 이미지 37"},{"file":"../reviews/039.webp","alt":"고객 후기 이미지 39"},{"file":"../reviews/040.webp","alt":"고객 후기 이미지 40"},{"file":"../reviews/041.webp","alt":"고객 후기 이미지 41"},{"file":"../reviews/042.webp","alt":"고객 후기 이미지 42"},{"file":"../reviews/046.webp","alt":"고객 후기 이미지 46"},{"file":"../reviews/047.webp","alt":"고객 후기 이미지 47"},{"file":"../reviews/053.webp","alt":"고객 후기 이미지 53"},{"file":"../reviews/054.webp","alt":"고객 후기 이미지 54"},{"file":"../reviews/055.webp","alt":"고객 후기 이미지 55"},{"file":"../reviews/056.webp","alt":"고객 후기 이미지 56"},{"file":"../reviews/058.webp","alt":"고객 후기 이미지 58"},{"file":"../reviews/060.webp","alt":"고객 후기 이미지 60"},{"file":"../reviews/061.webp","alt":"고객 후기 이미지 61"},{"file":"../reviews/062.webp","alt":"고객 후기 이미지 62"},{"file":"../reviews/063.webp","alt":"고객 후기 이미지 63"},{"file":"../reviews/064.webp","alt":"고객 후기 이미지 64"},{"file":"../reviews/066.webp","alt":"고객 후기 이미지 66"},{"file":"../reviews/067.webp","alt":"고객 후기 이미지 67"},{"file":"../reviews/068.webp","alt":"고객 후기 이미지 68"},{"file":"../reviews/069.webp","alt":"고객 후기 이미지 69"},{"file":"../reviews/070.webp","alt":"고객 후기 이미지 70"},{"file":"../reviews/072.webp","alt":"고객 후기 이미지 72"},{"file":"../reviews/073.webp","alt":"고객 후기 이미지 73"},{"file":"../reviews/075.webp","alt":"고객 후기 이미지 75"},{"file":"../reviews/078.webp","alt":"고객 후기 이미지 78"},{"file":"../reviews/079.webp","alt":"고객 후기 이미지 79"},{"file":"../reviews/080.webp","alt":"고객 후기 이미지 80"},{"file":"../reviews/081.webp","alt":"고객 후기 이미지 81"},{"file":"../reviews/082.webp","alt":"고객 후기 이미지 82"},{"file":"../reviews/083.webp","alt":"고객 후기 이미지 83"},{"file":"../reviews/084.webp","alt":"고객 후기 이미지 84"},{"file":"../reviews/085.webp","alt":"고객 후기 이미지 85"},{"file":"../reviews/086.webp","alt":"고객 후기 이미지 86"},{"file":"../reviews/087.webp","alt":"고객 후기 이미지 87"},{"file":"../reviews/088.webp","alt":"고객 후기 이미지 88"},{"file":"../reviews/089.webp","alt":"고객 후기 이미지 89"},{"file":"../reviews/090.webp","alt":"고객 후기 이미지 90"},{"file":"../reviews/091.webp","alt":"고객 후기 이미지 91"},{"file":"../reviews/092.webp","alt":"고객 후기 이미지 92"},{"file":"../reviews/093.webp","alt":"고객 후기 이미지 93"},{"file":"../reviews/094.webp","alt":"고객 후기 이미지 94"},{"file":"../reviews/095.webp","alt":"고객 후기 이미지 95"},{"file":"../reviews/096.webp","alt":"고객 후기 이미지 96"},{"file":"../reviews/097.webp","alt":"고객 후기 이미지 97"},{"file":"../reviews/098.webp","alt":"고객 후기 이미지 98"},{"file":"../reviews/099.webp","alt":"고객 후기 이미지 99"},{"file":"../reviews/100.webp","alt":"고객 후기 이미지 100"},{"file":"../reviews/101.webp","alt":"고객 후기 이미지 101"},{"file":"../reviews/102.webp","alt":"고객 후기 이미지 102"},{"file":"../reviews/103.webp","alt":"고객 후기 이미지 103"},{"file":"../reviews/104.webp","alt":"고객 후기 이미지 104"},{"file":"../reviews/105.webp","alt":"고객 후기 이미지 105"},{"file":"../reviews/106.webp","alt":"고객 후기 이미지 106"},{"file":"../reviews/107.webp","alt":"고객 후기 이미지 107"},{"file":"../reviews/108.webp","alt":"고객 후기 이미지 108"},{"file":"../reviews/109.webp","alt":"고객 후기 이미지 109"},{"file":"../reviews/110.webp","alt":"고객 후기 이미지 110"},{"file":"../reviews/111.webp","alt":"고객 후기 이미지 111"},{"file":"../reviews/112.webp","alt":"고객 후기 이미지 112"},{"file":"../reviews/113.webp","alt":"고객 후기 이미지 113"},{"file":"../reviews/114.webp","alt":"고객 후기 이미지 114"},{"file":"../reviews/115.webp","alt":"고객 후기 이미지 115"},{"file":"../reviews/116.webp","alt":"고객 후기 이미지 116"},{"file":"../reviews/117.webp","alt":"고객 후기 이미지 117"},{"file":"../reviews/118.webp","alt":"고객 후기 이미지 118"},{"file":"../reviews/119.webp","alt":"고객 후기 이미지 119"},{"file":"../reviews/120.webp","alt":"고객 후기 이미지 120"},{"file":"../reviews/121.webp","alt":"고객 후기 이미지 121"},{"file":"../reviews/122.webp","alt":"고객 후기 이미지 122"},{"file":"../reviews/123.webp","alt":"고객 후기 이미지 123"},{"file":"../reviews/124.webp","alt":"고객 후기 이미지 124"},{"file":"../reviews/125.webp","alt":"고객 후기 이미지 125"},{"file":"../reviews/126.webp","alt":"고객 후기 이미지 126"},{"file":"../reviews/127.webp","alt":"고객 후기 이미지 127"},{"file":"../reviews/128.webp","alt":"고객 후기 이미지 128"},{"file":"../reviews/129.webp","alt":"고객 후기 이미지 129"},{"file":"../reviews/130.webp","alt":"고객 후기 이미지 130"},{"file":"../reviews/131.webp","alt":"고객 후기 이미지 131"},{"file":"../reviews/132.webp","alt":"고객 후기 이미지 132"},{"file":"../reviews/133.webp","alt":"고객 후기 이미지 133"},{"file":"../reviews/134.webp","alt":"고객 후기 이미지 134"},{"file":"../reviews/135.webp","alt":"고객 후기 이미지 135"},{"file":"../reviews/136.webp","alt":"고객 후기 이미지 136"},{"file":"../reviews/137.webp","alt":"고객 후기 이미지 137"},{"file":"../reviews/138.webp","alt":"고객 후기 이미지 138"},{"file":"../reviews/139.webp","alt":"고객 후기 이미지 139"},{"file":"../reviews/140.webp","alt":"고객 후기 이미지 140"},{"file":"../reviews/141.webp","alt":"고객 후기 이미지 141"},{"file":"../reviews/142.webp","alt":"고객 후기 이미지 142"},{"file":"../reviews/143.webp","alt":"고객 후기 이미지 143"},{"file":"../reviews/144.webp","alt":"고객 후기 이미지 144"},{"file":"../reviews/145.webp","alt":"고객 후기 이미지 145"},{"file":"../reviews/146.webp","alt":"고객 후기 이미지 146"},{"file":"../reviews/147.webp","alt":"고객 후기 이미지 147"}]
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
    button.setAttribute('aria-label','후기 이미지 크게 보기 '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='이미지 불러오는 중...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='이미지 불러오는 중...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='눌러서 이미지 다시 불러오기'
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
