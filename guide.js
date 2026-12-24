// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['الزواج وشريك الحياة','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['تحليل الزواج والعلاقات','لفهم صفات شريك الحياة وطبيعة الارتباط بخريطتك'],
    ['أربعة أسئلة بالتفصيل','إذا ببالك أسئلة محددة عن الارتباط من اختيارك'],
    ['باقة الحب والعلاقات','إذا ببالك شخص معين والجمع بين توافقكم وتحليل الزواج يهمك']
  ]],
  ['الحب والعلاقات','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['تحليل الزواج والعلاقات','لقراءة دلالات الحب والارتباط بخريطتك'],
    ['اكتشاف الذات','للتأمل بالتجارب المتكررة والاحتياجات العاطفية'],
    ['الدمج بين الفلك والحدس','لقراءة نفس الجانب العاطفي من زاويتين']
  ]],
  ['مشاعر شخص تجاهي','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['البكج العاطفي','للتأمل بالإشارات المحيّرة وتحديات التواصل بينكم'],
    ['رسالة حدسية سريعة','إذا ببالك موقف واحد أو سؤال قصير عن علاقتكم'],
    ['باقة الحب والعلاقات','لقراءة دلالات الانجذاب والتوافق بين خريطتين']
  ]],
  ['الرجوع بعد الانفصال','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['كشف عميق لموضوع أو علاقة واحدة','لمراجعة شنو صار بعلاقة محددة بعد الانفصال'],
    ['تحليل الزواج والعلاقات','لمراجعة نمط علاقاتك واحتياجاتك من أي ارتباط'],
    ['اكتشاف العلاقة','لفهم نقاط الاتفاق والاختلاف بينكم عند توفر بيانات الخريطتين']
  ]],
  ['العمل والثراء','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['تحليل العمل والثراء','إذا اهتمامك بجانب الشغل والمال بخريطتك بشكل خاص'],
    ['مفترق الطرق','إذا عندك حيرة بين وظيفتين أو بين مشروع ووظيفة'],
    ['اكتشاف مستقبلك المهني','لقراءة سنوية تجمع العمل والمال مع المشتري وزحل']
  ]],
  ['السفر والهجرة','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['السفر والاغتراب','إذا اهتمامك ببيوت السفر ودلالات الهجرة والاستقرار خارج البلد'],
    ['أربعة أسئلة بالتفصيل','إذا عندك أسئلة محددة عن تجربة الغربة أو التغيير'],
    ['الخريطة الجغرافية الفلكية','لمقارنة دلالات البلدان والمدن اللي ببالك السفر إلها']
  ]],
  ['الدراسة والجامعة','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['مفترق الطرق','إذا عندك حيرة بين تخصصين أو جامعتين لمقارنة الخيارين'],
    ['الباقة الذهبية 2027','لقراءة دلالات الدراسة بالميلادية والسنوية سوا'],
    ['أربعة أسئلة بالتفصيل','للتركيز على أسئلتك عن الدراسة والحياة الجامعية']
  ]],
  ['اكتشاف الذات','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['اكتشاف الذات','لفهم نقاط القوة والمخاوف والاحتياجات العاطفية'],
    ['ثلاث نقاط فلكية من اختيارك','للتعمق بثلاث نقاط محددة بخريطتك'],
    ['الباقة الذهبية 2027','لقراءة ملامح شخصيتك بالميلادية ومقارنتها بمواضيع سنتك']
  ]],
  ['أحداث السنة القادمة','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['باقة بداية 2027','لخريطة سنوية ويا تحليل سهم السعادة وتفعيل المشتري'],
    ['قراءة ثلاثة أشهر','لتفصيل شهري ليناير وفبراير ومارس'],
    ['باقة بداية السنة الجديدة','لقراءة حدسية شاملة ويا أربعة أسئلة ورسالة']
  ]],
  ['التوافق بين شخصين','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['اكتشاف العلاقة','لمقارنة الخريطتين وقراءة العلاقة ككل بالخريطة المركبة'],
    ['التوافق والتذبذبات بين شخصين','لقراءة حدسية تركز على التوافق وفترات القرب والبعد'],
    ['باقة الحب والعلاقات','إذا اهتمامك بالتوافق مع دلالات الزواج وليليث وجونو']
  ]],
  ['الحظ والفرص','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['باقة بداية 2027','لقراءة دلالات المشتري وسهم السعادة ويا السنوية'],
    ['مفترق الطرق','للتأمل بإيجابيات وتحديات كل فرصة من فرصتين'],
    ['ثلاث نقاط فلكية من اختيارك','إذا اهتمامك بثلاث نقاط محددة مثل المشتري وسهم السعادة وزحل']
  ]],
  ['تحليل حدث معين','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['كشف عميق لموضوع أو علاقة واحدة','لقراءة مفصلة لموقف واحد يشغل بالك'],
    ['رسالة حدسية سريعة','إذا عندك سؤال قصير عن الحدث'],
    ['خريطة حدث','لقراءة دلالات الموقف الفلكية عند توفر تاريخه ووقته ومكانه']
  ]],
  ['تحليل شامل لحياتي','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['الخريطة الميلادية','لفهم شخصيتك ونقاط قوتك ودلالات العلاقات والعمل بحياتك'],
    ['قراءة الاستبصار الشاملة','لقراءة حدسية عن أكثر من جانب بحياتك بنفس الوقت'],
    ['تحليل الزواج والعمل معاً','إذا أكثر شي يهمك بحياتك هو الارتباط والمسار المهني']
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
  guideHeading.textContent='شنو الموضوع اللي يهمك؟'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'استفسار عن ':'حجز ')+name+'">'+(archived?'استفسار':'حجز')+'</a></span>'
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
const reviewImages=[{"file":"reviews/148.webp","alt":"صورة من آراء الزبائن 148"},{"file":"reviews/149.webp","alt":"صورة من آراء الزبائن 149"},{"file":"reviews/150.webp","alt":"صورة من آراء الزبائن 150"},{"file":"reviews/048.webp","alt":"صورة من آراء الزبائن 48"},{"file":"reviews/052.webp","alt":"صورة من آراء الزبائن 52"},{"file":"reviews/043.webp","alt":"صورة من آراء الزبائن 43"},{"file":"reviews/038.webp","alt":"صورة من آراء الزبائن 38"},{"file":"reviews/044.webp","alt":"صورة من آراء الزبائن 44"},{"file":"reviews/007.webp","alt":"صورة من آراء الزبائن 7"},{"file":"reviews/016.webp","alt":"صورة من آراء الزبائن 16"},{"file":"reviews/021.webp","alt":"صورة من آراء الزبائن 21"},{"file":"reviews/024.webp","alt":"صورة من آراء الزبائن 24"},{"file":"reviews/033.webp","alt":"صورة من آراء الزبائن 33"},{"file":"reviews/045.webp","alt":"صورة من آراء الزبائن 45"},{"file":"reviews/049.webp","alt":"صورة من آراء الزبائن 49"},{"file":"reviews/050.webp","alt":"صورة من آراء الزبائن 50"},{"file":"reviews/051.webp","alt":"صورة من آراء الزبائن 51"},{"file":"reviews/057.webp","alt":"صورة من آراء الزبائن 57"},{"file":"reviews/059.webp","alt":"صورة من آراء الزبائن 59"},{"file":"reviews/065.webp","alt":"صورة من آراء الزبائن 65"},{"file":"reviews/071.webp","alt":"صورة من آراء الزبائن 71"},{"file":"reviews/074.webp","alt":"صورة من آراء الزبائن 74"},{"file":"reviews/076.webp","alt":"صورة من آراء الزبائن 76"},{"file":"reviews/077.webp","alt":"صورة من آراء الزبائن 77"},{"file":"reviews/013.webp","alt":"صورة من آراء الزبائن 13"},{"file":"reviews/014.webp","alt":"صورة من آراء الزبائن 14"},{"file":"reviews/001.webp","alt":"صورة من آراء الزبائن 1"},{"file":"reviews/002.webp","alt":"صورة من آراء الزبائن 2"},{"file":"reviews/003.webp","alt":"صورة من آراء الزبائن 3"},{"file":"reviews/004.webp","alt":"صورة من آراء الزبائن 4"},{"file":"reviews/005.webp","alt":"صورة من آراء الزبائن 5"},{"file":"reviews/006.webp","alt":"صورة من آراء الزبائن 6"},{"file":"reviews/008.webp","alt":"صورة من آراء الزبائن 8"},{"file":"reviews/009.webp","alt":"صورة من آراء الزبائن 9"},{"file":"reviews/010.webp","alt":"صورة من آراء الزبائن 10"},{"file":"reviews/011.webp","alt":"صورة من آراء الزبائن 11"},{"file":"reviews/012.webp","alt":"صورة من آراء الزبائن 12"},{"file":"reviews/015.webp","alt":"صورة من آراء الزبائن 15"},{"file":"reviews/017.webp","alt":"صورة من آراء الزبائن 17"},{"file":"reviews/018.webp","alt":"صورة من آراء الزبائن 18"},{"file":"reviews/019.webp","alt":"صورة من آراء الزبائن 19"},{"file":"reviews/020.webp","alt":"صورة من آراء الزبائن 20"},{"file":"reviews/022.webp","alt":"صورة من آراء الزبائن 22"},{"file":"reviews/023.webp","alt":"صورة من آراء الزبائن 23"},{"file":"reviews/025.webp","alt":"صورة من آراء الزبائن 25"},{"file":"reviews/026.webp","alt":"صورة من آراء الزبائن 26"},{"file":"reviews/027.webp","alt":"صورة من آراء الزبائن 27"},{"file":"reviews/028.webp","alt":"صورة من آراء الزبائن 28"},{"file":"reviews/029.webp","alt":"صورة من آراء الزبائن 29"},{"file":"reviews/030.webp","alt":"صورة من آراء الزبائن 30"},{"file":"reviews/031.webp","alt":"صورة من آراء الزبائن 31"},{"file":"reviews/032.webp","alt":"صورة من آراء الزبائن 32"},{"file":"reviews/034.webp","alt":"صورة من آراء الزبائن 34"},{"file":"reviews/035.webp","alt":"صورة من آراء الزبائن 35"},{"file":"reviews/036.webp","alt":"صورة من آراء الزبائن 36"},{"file":"reviews/037.webp","alt":"صورة من آراء الزبائن 37"},{"file":"reviews/039.webp","alt":"صورة من آراء الزبائن 39"},{"file":"reviews/040.webp","alt":"صورة من آراء الزبائن 40"},{"file":"reviews/041.webp","alt":"صورة من آراء الزبائن 41"},{"file":"reviews/042.webp","alt":"صورة من آراء الزبائن 42"},{"file":"reviews/046.webp","alt":"صورة من آراء الزبائن 46"},{"file":"reviews/047.webp","alt":"صورة من آراء الزبائن 47"},{"file":"reviews/053.webp","alt":"صورة من آراء الزبائن 53"},{"file":"reviews/054.webp","alt":"صورة من آراء الزبائن 54"},{"file":"reviews/055.webp","alt":"صورة من آراء الزبائن 55"},{"file":"reviews/056.webp","alt":"صورة من آراء الزبائن 56"},{"file":"reviews/058.webp","alt":"صورة من آراء الزبائن 58"},{"file":"reviews/060.webp","alt":"صورة من آراء الزبائن 60"},{"file":"reviews/061.webp","alt":"صورة من آراء الزبائن 61"},{"file":"reviews/062.webp","alt":"صورة من آراء الزبائن 62"},{"file":"reviews/063.webp","alt":"صورة من آراء الزبائن 63"},{"file":"reviews/064.webp","alt":"صورة من آراء الزبائن 64"},{"file":"reviews/066.webp","alt":"صورة من آراء الزبائن 66"},{"file":"reviews/067.webp","alt":"صورة من آراء الزبائن 67"},{"file":"reviews/068.webp","alt":"صورة من آراء الزبائن 68"},{"file":"reviews/069.webp","alt":"صورة من آراء الزبائن 69"},{"file":"reviews/070.webp","alt":"صورة من آراء الزبائن 70"},{"file":"reviews/072.webp","alt":"صورة من آراء الزبائن 72"},{"file":"reviews/073.webp","alt":"صورة من آراء الزبائن 73"},{"file":"reviews/075.webp","alt":"صورة من آراء الزبائن 75"},{"file":"reviews/078.webp","alt":"صورة من آراء الزبائن 78"},{"file":"reviews/079.webp","alt":"صورة من آراء الزبائن 79"},{"file":"reviews/080.webp","alt":"صورة من آراء الزبائن 80"},{"file":"reviews/081.webp","alt":"صورة من آراء الزبائن 81"},{"file":"reviews/082.webp","alt":"صورة من آراء الزبائن 82"},{"file":"reviews/083.webp","alt":"صورة من آراء الزبائن 83"},{"file":"reviews/084.webp","alt":"صورة من آراء الزبائن 84"},{"file":"reviews/085.webp","alt":"صورة من آراء الزبائن 85"},{"file":"reviews/086.webp","alt":"صورة من آراء الزبائن 86"},{"file":"reviews/087.webp","alt":"صورة من آراء الزبائن 87"},{"file":"reviews/088.webp","alt":"صورة من آراء الزبائن 88"},{"file":"reviews/089.webp","alt":"صورة من آراء الزبائن 89"},{"file":"reviews/090.webp","alt":"صورة من آراء الزبائن 90"},{"file":"reviews/091.webp","alt":"صورة من آراء الزبائن 91"},{"file":"reviews/092.webp","alt":"صورة من آراء الزبائن 92"},{"file":"reviews/093.webp","alt":"صورة من آراء الزبائن 93"},{"file":"reviews/094.webp","alt":"صورة من آراء الزبائن 94"},{"file":"reviews/095.webp","alt":"صورة من آراء الزبائن 95"},{"file":"reviews/096.webp","alt":"صورة من آراء الزبائن 96"},{"file":"reviews/097.webp","alt":"صورة من آراء الزبائن 97"},{"file":"reviews/098.webp","alt":"صورة من آراء الزبائن 98"},{"file":"reviews/099.webp","alt":"صورة من آراء الزبائن 99"},{"file":"reviews/100.webp","alt":"صورة من آراء الزبائن 100"},{"file":"reviews/101.webp","alt":"صورة من آراء الزبائن 101"},{"file":"reviews/102.webp","alt":"صورة من آراء الزبائن 102"},{"file":"reviews/103.webp","alt":"صورة من آراء الزبائن 103"},{"file":"reviews/104.webp","alt":"صورة من آراء الزبائن 104"},{"file":"reviews/105.webp","alt":"صورة من آراء الزبائن 105"},{"file":"reviews/106.webp","alt":"صورة من آراء الزبائن 106"},{"file":"reviews/107.webp","alt":"صورة من آراء الزبائن 107"},{"file":"reviews/108.webp","alt":"صورة من آراء الزبائن 108"},{"file":"reviews/109.webp","alt":"صورة من آراء الزبائن 109"},{"file":"reviews/110.webp","alt":"صورة من آراء الزبائن 110"},{"file":"reviews/111.webp","alt":"صورة من آراء الزبائن 111"},{"file":"reviews/112.webp","alt":"صورة من آراء الزبائن 112"},{"file":"reviews/113.webp","alt":"صورة من آراء الزبائن 113"},{"file":"reviews/114.webp","alt":"صورة من آراء الزبائن 114"},{"file":"reviews/115.webp","alt":"صورة من آراء الزبائن 115"},{"file":"reviews/116.webp","alt":"صورة من آراء الزبائن 116"},{"file":"reviews/117.webp","alt":"صورة من آراء الزبائن 117"},{"file":"reviews/118.webp","alt":"صورة من آراء الزبائن 118"},{"file":"reviews/119.webp","alt":"صورة من آراء الزبائن 119"},{"file":"reviews/120.webp","alt":"صورة من آراء الزبائن 120"},{"file":"reviews/121.webp","alt":"صورة من آراء الزبائن 121"},{"file":"reviews/122.webp","alt":"صورة من آراء الزبائن 122"},{"file":"reviews/123.webp","alt":"صورة من آراء الزبائن 123"},{"file":"reviews/124.webp","alt":"صورة من آراء الزبائن 124"},{"file":"reviews/125.webp","alt":"صورة من آراء الزبائن 125"},{"file":"reviews/126.webp","alt":"صورة من آراء الزبائن 126"},{"file":"reviews/127.webp","alt":"صورة من آراء الزبائن 127"},{"file":"reviews/128.webp","alt":"صورة من آراء الزبائن 128"},{"file":"reviews/129.webp","alt":"صورة من آراء الزبائن 129"},{"file":"reviews/130.webp","alt":"صورة من آراء الزبائن 130"},{"file":"reviews/131.webp","alt":"صورة من آراء الزبائن 131"},{"file":"reviews/132.webp","alt":"صورة من آراء الزبائن 132"},{"file":"reviews/133.webp","alt":"صورة من آراء الزبائن 133"},{"file":"reviews/134.webp","alt":"صورة من آراء الزبائن 134"},{"file":"reviews/135.webp","alt":"صورة من آراء الزبائن 135"},{"file":"reviews/136.webp","alt":"صورة من آراء الزبائن 136"},{"file":"reviews/137.webp","alt":"صورة من آراء الزبائن 137"},{"file":"reviews/138.webp","alt":"صورة من آراء الزبائن 138"},{"file":"reviews/139.webp","alt":"صورة من آراء الزبائن 139"},{"file":"reviews/140.webp","alt":"صورة من آراء الزبائن 140"},{"file":"reviews/141.webp","alt":"صورة من آراء الزبائن 141"},{"file":"reviews/142.webp","alt":"صورة من آراء الزبائن 142"},{"file":"reviews/143.webp","alt":"صورة من آراء الزبائن 143"},{"file":"reviews/144.webp","alt":"صورة من آراء الزبائن 144"},{"file":"reviews/145.webp","alt":"صورة من آراء الزبائن 145"},{"file":"reviews/146.webp","alt":"صورة من آراء الزبائن 146"},{"file":"reviews/147.webp","alt":"صورة من آراء الزبائن 147"}]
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
    button.setAttribute('aria-label','تكبير صورة الرأي '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='جاري تحميل الصورة...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='جاري تحميل الصورة...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='اضغط لإعادة تحميل الصورة'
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
    position.textContent=(visible.length>1?visible[0]+'–'+visible[visible.length-1]:(current+1))+' من '+tiles.length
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
