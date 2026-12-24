// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['結婚と人生のパートナー','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['結婚と人間関係のリーディング','パートナーの資質と、ホロスコープに表れる結婚・パートナーシップを知るために'],
    ['4つの詳しい質問','結婚やパートナーシップについて具体的な質問がある方に'],
    ['恋愛と人間関係パック','気になる人がいて、ふたりの相性と結婚のリーディングをあわせて知りたい方に']
  ]],
  ['恋愛と人間関係','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['結婚と人間関係のリーディング','ホロスコープに表れる恋愛とパートナーシップのサインを読むために'],
    ['自分を知る','くり返される経験と、心が求めるものを見つめるために'],
    ['占星術と直感をあわせて','同じ恋愛の分野を2つの角度から読むために']
  ]],
  ['あの人の私への気持ち','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['恋愛リーディングパック','わかりにくいサインや、ふたりのコミュニケーションの難しさを見つめるために'],
    ['直感のショートメッセージ','恋愛について、ひとつの状況や短い質問がある方に'],
    ['恋愛と人間関係パック','ふたつのホロスコープの惹かれ合いと相性を読むために']
  ]],
  ['復縁','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['ひとつのテーマや関係を深く読むリーディング','別れたあとに、ある関係で何が起きたかを見るために'],
    ['結婚と人間関係のリーディング','あなたの恋愛パターンと、どんな関係でも必要なものを見るために'],
    ['関係を知る','ふたりのホロスコープの情報がそろっているとき、合うところとちがうところを知るために']
  ]],
  ['仕事と豊かさ','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['仕事と豊かさのリーディング','ホロスコープの仕事とお金に特に関心がある方に'],
    ['分かれ道に立ったとき','2つの仕事、またはプロジェクトと仕事のあいだで迷っている方に'],
    ['仕事の未来を知る','仕事とお金を木星と土星とあわせて読む1年分のリーディングに']
  ]],
  ['旅行と移住','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['旅行と海外生活','旅行のハウスや、移住・海外定住のサインに関心がある方に'],
    ['4つの詳しい質問','海外生活や変化について具体的な質問がある方に'],
    ['アストロカートグラフィー','移住を考えている国や都市が、あなたにとって何を意味するかを比べるために']
  ]],
  ['勉強と大学','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['分かれ道に立ったとき','2つの専攻や2つの大学で迷っていて、比べたい方に'],
    ['2027年ゴールドパック','出生図とソーラーリターンの勉強のサインをあわせて読むために'],
    ['4つの詳しい質問','勉強や大学生活についての質問に集中するために']
  ]],
  ['自分を知る','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['自分を知る','あなたの強み、不安、心が求めるものを知るために'],
    ['好きなホロスコープのポイント3つ','ホロスコープの3つのポイントを深く見るために'],
    ['2027年ゴールドパック','出生図で性格を読み、その年のテーマと比べるために']
  ]],
  ['これからの1年','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['2027年スタートパック','ソーラーリターンに、パート・オブ・フォーチュンのリーディングと木星の活性化をあわせて'],
    ['3か月のリーディング','1月・2月・3月を月ごとに読むリーディングに'],
    ['新年のはじまりパック','4つの質問とメッセージつきの総合直感リーディングに']
  ]],
  ['ふたりの相性','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['関係を知る','ふたつのホロスコープを比べ、コンポジットで関係全体を読むために'],
    ['ふたりの相性とエネルギー','相性と、近づく時期・離れる時期に焦点を当てた直感リーディングに'],
    ['恋愛と人間関係パック','相性に、結婚、リリス、ジュノーのサインもあわせて知りたい方に']
  ]],
  ['幸運とチャンス','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['2027年スタートパック','木星とパート・オブ・フォーチュンをソーラーリターンとあわせて読むために'],
    ['分かれ道に立ったとき','2つのチャンスのメリットと課題を比べるために'],
    ['好きなホロスコープのポイント3つ','木星、パート・オブ・フォーチュン、土星など、3つのポイントに関心がある方に']
  ]],
  ['特定の出来事を読む','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['ひとつのテーマや関係を深く読むリーディング','気になっているひとつの状況を詳しく読むために'],
    ['直感のショートメッセージ','その出来事について短い質問がある方に'],
    ['イベントチャートのリーディング','日付、時刻、場所がわかっているとき、その瞬間の星を読むために']
  ]],
  ['私の人生の総合リーディング','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['出生図','あなたの性格、強み、そして人生の恋愛と仕事のサインを知るために'],
    ['総合透視リーディング','人生のいくつかの分野を一度に読む直感リーディングに'],
    ['結婚と仕事のリーディングをセットで','いちばん大切なのがパートナーシップとキャリアの方に']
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
  guideHeading.textContent='どのテーマが気になりますか？'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'質問する： ':'予約 ')+name+'">'+(archived?'質問する':'予約')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"お客様のレビュー画像 148"},{"file":"../reviews/149.webp","alt":"お客様のレビュー画像 149"},{"file":"../reviews/150.webp","alt":"お客様のレビュー画像 150"},{"file":"../reviews/048.webp","alt":"お客様のレビュー画像 48"},{"file":"../reviews/052.webp","alt":"お客様のレビュー画像 52"},{"file":"../reviews/043.webp","alt":"お客様のレビュー画像 43"},{"file":"../reviews/038.webp","alt":"お客様のレビュー画像 38"},{"file":"../reviews/044.webp","alt":"お客様のレビュー画像 44"},{"file":"../reviews/007.webp","alt":"お客様のレビュー画像 7"},{"file":"../reviews/016.webp","alt":"お客様のレビュー画像 16"},{"file":"../reviews/021.webp","alt":"お客様のレビュー画像 21"},{"file":"../reviews/024.webp","alt":"お客様のレビュー画像 24"},{"file":"../reviews/033.webp","alt":"お客様のレビュー画像 33"},{"file":"../reviews/045.webp","alt":"お客様のレビュー画像 45"},{"file":"../reviews/049.webp","alt":"お客様のレビュー画像 49"},{"file":"../reviews/050.webp","alt":"お客様のレビュー画像 50"},{"file":"../reviews/051.webp","alt":"お客様のレビュー画像 51"},{"file":"../reviews/057.webp","alt":"お客様のレビュー画像 57"},{"file":"../reviews/059.webp","alt":"お客様のレビュー画像 59"},{"file":"../reviews/065.webp","alt":"お客様のレビュー画像 65"},{"file":"../reviews/071.webp","alt":"お客様のレビュー画像 71"},{"file":"../reviews/074.webp","alt":"お客様のレビュー画像 74"},{"file":"../reviews/076.webp","alt":"お客様のレビュー画像 76"},{"file":"../reviews/077.webp","alt":"お客様のレビュー画像 77"},{"file":"../reviews/013.webp","alt":"お客様のレビュー画像 13"},{"file":"../reviews/014.webp","alt":"お客様のレビュー画像 14"},{"file":"../reviews/001.webp","alt":"お客様のレビュー画像 1"},{"file":"../reviews/002.webp","alt":"お客様のレビュー画像 2"},{"file":"../reviews/003.webp","alt":"お客様のレビュー画像 3"},{"file":"../reviews/004.webp","alt":"お客様のレビュー画像 4"},{"file":"../reviews/005.webp","alt":"お客様のレビュー画像 5"},{"file":"../reviews/006.webp","alt":"お客様のレビュー画像 6"},{"file":"../reviews/008.webp","alt":"お客様のレビュー画像 8"},{"file":"../reviews/009.webp","alt":"お客様のレビュー画像 9"},{"file":"../reviews/010.webp","alt":"お客様のレビュー画像 10"},{"file":"../reviews/011.webp","alt":"お客様のレビュー画像 11"},{"file":"../reviews/012.webp","alt":"お客様のレビュー画像 12"},{"file":"../reviews/015.webp","alt":"お客様のレビュー画像 15"},{"file":"../reviews/017.webp","alt":"お客様のレビュー画像 17"},{"file":"../reviews/018.webp","alt":"お客様のレビュー画像 18"},{"file":"../reviews/019.webp","alt":"お客様のレビュー画像 19"},{"file":"../reviews/020.webp","alt":"お客様のレビュー画像 20"},{"file":"../reviews/022.webp","alt":"お客様のレビュー画像 22"},{"file":"../reviews/023.webp","alt":"お客様のレビュー画像 23"},{"file":"../reviews/025.webp","alt":"お客様のレビュー画像 25"},{"file":"../reviews/026.webp","alt":"お客様のレビュー画像 26"},{"file":"../reviews/027.webp","alt":"お客様のレビュー画像 27"},{"file":"../reviews/028.webp","alt":"お客様のレビュー画像 28"},{"file":"../reviews/029.webp","alt":"お客様のレビュー画像 29"},{"file":"../reviews/030.webp","alt":"お客様のレビュー画像 30"},{"file":"../reviews/031.webp","alt":"お客様のレビュー画像 31"},{"file":"../reviews/032.webp","alt":"お客様のレビュー画像 32"},{"file":"../reviews/034.webp","alt":"お客様のレビュー画像 34"},{"file":"../reviews/035.webp","alt":"お客様のレビュー画像 35"},{"file":"../reviews/036.webp","alt":"お客様のレビュー画像 36"},{"file":"../reviews/037.webp","alt":"お客様のレビュー画像 37"},{"file":"../reviews/039.webp","alt":"お客様のレビュー画像 39"},{"file":"../reviews/040.webp","alt":"お客様のレビュー画像 40"},{"file":"../reviews/041.webp","alt":"お客様のレビュー画像 41"},{"file":"../reviews/042.webp","alt":"お客様のレビュー画像 42"},{"file":"../reviews/046.webp","alt":"お客様のレビュー画像 46"},{"file":"../reviews/047.webp","alt":"お客様のレビュー画像 47"},{"file":"../reviews/053.webp","alt":"お客様のレビュー画像 53"},{"file":"../reviews/054.webp","alt":"お客様のレビュー画像 54"},{"file":"../reviews/055.webp","alt":"お客様のレビュー画像 55"},{"file":"../reviews/056.webp","alt":"お客様のレビュー画像 56"},{"file":"../reviews/058.webp","alt":"お客様のレビュー画像 58"},{"file":"../reviews/060.webp","alt":"お客様のレビュー画像 60"},{"file":"../reviews/061.webp","alt":"お客様のレビュー画像 61"},{"file":"../reviews/062.webp","alt":"お客様のレビュー画像 62"},{"file":"../reviews/063.webp","alt":"お客様のレビュー画像 63"},{"file":"../reviews/064.webp","alt":"お客様のレビュー画像 64"},{"file":"../reviews/066.webp","alt":"お客様のレビュー画像 66"},{"file":"../reviews/067.webp","alt":"お客様のレビュー画像 67"},{"file":"../reviews/068.webp","alt":"お客様のレビュー画像 68"},{"file":"../reviews/069.webp","alt":"お客様のレビュー画像 69"},{"file":"../reviews/070.webp","alt":"お客様のレビュー画像 70"},{"file":"../reviews/072.webp","alt":"お客様のレビュー画像 72"},{"file":"../reviews/073.webp","alt":"お客様のレビュー画像 73"},{"file":"../reviews/075.webp","alt":"お客様のレビュー画像 75"},{"file":"../reviews/078.webp","alt":"お客様のレビュー画像 78"},{"file":"../reviews/079.webp","alt":"お客様のレビュー画像 79"},{"file":"../reviews/080.webp","alt":"お客様のレビュー画像 80"},{"file":"../reviews/081.webp","alt":"お客様のレビュー画像 81"},{"file":"../reviews/082.webp","alt":"お客様のレビュー画像 82"},{"file":"../reviews/083.webp","alt":"お客様のレビュー画像 83"},{"file":"../reviews/084.webp","alt":"お客様のレビュー画像 84"},{"file":"../reviews/085.webp","alt":"お客様のレビュー画像 85"},{"file":"../reviews/086.webp","alt":"お客様のレビュー画像 86"},{"file":"../reviews/087.webp","alt":"お客様のレビュー画像 87"},{"file":"../reviews/088.webp","alt":"お客様のレビュー画像 88"},{"file":"../reviews/089.webp","alt":"お客様のレビュー画像 89"},{"file":"../reviews/090.webp","alt":"お客様のレビュー画像 90"},{"file":"../reviews/091.webp","alt":"お客様のレビュー画像 91"},{"file":"../reviews/092.webp","alt":"お客様のレビュー画像 92"},{"file":"../reviews/093.webp","alt":"お客様のレビュー画像 93"},{"file":"../reviews/094.webp","alt":"お客様のレビュー画像 94"},{"file":"../reviews/095.webp","alt":"お客様のレビュー画像 95"},{"file":"../reviews/096.webp","alt":"お客様のレビュー画像 96"},{"file":"../reviews/097.webp","alt":"お客様のレビュー画像 97"},{"file":"../reviews/098.webp","alt":"お客様のレビュー画像 98"},{"file":"../reviews/099.webp","alt":"お客様のレビュー画像 99"},{"file":"../reviews/100.webp","alt":"お客様のレビュー画像 100"},{"file":"../reviews/101.webp","alt":"お客様のレビュー画像 101"},{"file":"../reviews/102.webp","alt":"お客様のレビュー画像 102"},{"file":"../reviews/103.webp","alt":"お客様のレビュー画像 103"},{"file":"../reviews/104.webp","alt":"お客様のレビュー画像 104"},{"file":"../reviews/105.webp","alt":"お客様のレビュー画像 105"},{"file":"../reviews/106.webp","alt":"お客様のレビュー画像 106"},{"file":"../reviews/107.webp","alt":"お客様のレビュー画像 107"},{"file":"../reviews/108.webp","alt":"お客様のレビュー画像 108"},{"file":"../reviews/109.webp","alt":"お客様のレビュー画像 109"},{"file":"../reviews/110.webp","alt":"お客様のレビュー画像 110"},{"file":"../reviews/111.webp","alt":"お客様のレビュー画像 111"},{"file":"../reviews/112.webp","alt":"お客様のレビュー画像 112"},{"file":"../reviews/113.webp","alt":"お客様のレビュー画像 113"},{"file":"../reviews/114.webp","alt":"お客様のレビュー画像 114"},{"file":"../reviews/115.webp","alt":"お客様のレビュー画像 115"},{"file":"../reviews/116.webp","alt":"お客様のレビュー画像 116"},{"file":"../reviews/117.webp","alt":"お客様のレビュー画像 117"},{"file":"../reviews/118.webp","alt":"お客様のレビュー画像 118"},{"file":"../reviews/119.webp","alt":"お客様のレビュー画像 119"},{"file":"../reviews/120.webp","alt":"お客様のレビュー画像 120"},{"file":"../reviews/121.webp","alt":"お客様のレビュー画像 121"},{"file":"../reviews/122.webp","alt":"お客様のレビュー画像 122"},{"file":"../reviews/123.webp","alt":"お客様のレビュー画像 123"},{"file":"../reviews/124.webp","alt":"お客様のレビュー画像 124"},{"file":"../reviews/125.webp","alt":"お客様のレビュー画像 125"},{"file":"../reviews/126.webp","alt":"お客様のレビュー画像 126"},{"file":"../reviews/127.webp","alt":"お客様のレビュー画像 127"},{"file":"../reviews/128.webp","alt":"お客様のレビュー画像 128"},{"file":"../reviews/129.webp","alt":"お客様のレビュー画像 129"},{"file":"../reviews/130.webp","alt":"お客様のレビュー画像 130"},{"file":"../reviews/131.webp","alt":"お客様のレビュー画像 131"},{"file":"../reviews/132.webp","alt":"お客様のレビュー画像 132"},{"file":"../reviews/133.webp","alt":"お客様のレビュー画像 133"},{"file":"../reviews/134.webp","alt":"お客様のレビュー画像 134"},{"file":"../reviews/135.webp","alt":"お客様のレビュー画像 135"},{"file":"../reviews/136.webp","alt":"お客様のレビュー画像 136"},{"file":"../reviews/137.webp","alt":"お客様のレビュー画像 137"},{"file":"../reviews/138.webp","alt":"お客様のレビュー画像 138"},{"file":"../reviews/139.webp","alt":"お客様のレビュー画像 139"},{"file":"../reviews/140.webp","alt":"お客様のレビュー画像 140"},{"file":"../reviews/141.webp","alt":"お客様のレビュー画像 141"},{"file":"../reviews/142.webp","alt":"お客様のレビュー画像 142"},{"file":"../reviews/143.webp","alt":"お客様のレビュー画像 143"},{"file":"../reviews/144.webp","alt":"お客様のレビュー画像 144"},{"file":"../reviews/145.webp","alt":"お客様のレビュー画像 145"},{"file":"../reviews/146.webp","alt":"お客様のレビュー画像 146"},{"file":"../reviews/147.webp","alt":"お客様のレビュー画像 147"}]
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
    button.setAttribute('aria-label','レビュー画像を拡大 '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='画像を読み込んでいます...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='画像を読み込んでいます...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='タップして画像を再読み込み'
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
