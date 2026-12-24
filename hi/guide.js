// Each choice references the published menu. Prices and booking links come from that menu.
const topics = [
  ['शादी और जीवनसाथी','M14 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm8 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 3h6l-3 4Z',[
    ['शादी और रिश्तों की रीडिंग','अपने साथी के गुण और अपनी कुंडली में प्रतिबद्धता का स्वभाव समझने के लिए'],
    ['चार विस्तृत सवाल','अगर आपके पास प्रतिबद्धता के बारे में ख़ास सवाल हैं'],
    ['प्यार और रिश्ते पैकेज','अगर आपके मन में कोई ख़ास व्यक्ति है और आप शादी की रीडिंग के साथ अपनी अनुकूलता जानना चाहते हैं']
  ]],
  ['प्यार और रिश्ते','M12 21S2 15 2 8a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 7-10 13-10 13Z',[
    ['शादी और रिश्तों की रीडिंग','अपनी कुंडली में प्यार और प्रतिबद्धता के संकेत पढ़ने के लिए'],
    ['ख़ुद को जानना','दोहराए जाने वाले अनुभवों और भावनात्मक ज़रूरतों पर सोचने के लिए'],
    ['ज्योतिष और अंतर्ज्ञान एक साथ','एक ही भावनात्मक क्षेत्र को दो नज़रियों से पढ़ने के लिए']
  ]],
  ['किसी की मेरे लिए भावनाएँ','M20 15a9 8 0 1 0-15 2l-1 5 6-3a9 8 0 0 0 10-4ZM12 14s-5-3-4-5q1-2 4 0 3-2 4 0c1 2-4 5-4 5Z',[
    ['प्यार की रीडिंग का पैकेज','उलझे हुए संकेतों और आपके बीच बातचीत की चुनौतियों पर सोचने के लिए'],
    ['छोटा अंतर्ज्ञान संदेश','अगर आपके रिश्ते के बारे में एक स्थिति या छोटा सवाल है'],
    ['प्यार और रिश्ते पैकेज','दो कुंडलियों के बीच आकर्षण और अनुकूलता पढ़ने के लिए']
  ]],
  ['फिर से साथ आना','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2',[
    ['एक विषय या एक रिश्ते की गहरी रीडिंग','ब्रेकअप के बाद किसी रिश्ते में क्या हुआ, यह देखने के लिए'],
    ['शादी और रिश्तों की रीडिंग','अपने रिश्तों का ढर्रा और किसी भी प्रतिबद्धता से आपको क्या चाहिए, यह देखने के लिए'],
    ['अपने रिश्ते को जानें','दोनों कुंडलियों की जानकारी हो तो यह समझने के लिए कि आप कहाँ मिलते हैं और कहाँ अलग हैं']
  ]],
  ['काम और धन','M2 7h20v13H2ZM8 7V4h8v3M2 11q10 5 20 0M12 12v3',[
    ['काम और धन की रीडिंग','अगर आपकी ख़ास दिलचस्पी अपनी कुंडली में काम और पैसे में है'],
    ['दोराहे पर','अगर आप दो नौकरियों के बीच, या किसी प्रोजेक्ट और नौकरी के बीच उलझे हैं'],
    ['अपने करियर का भविष्य जानें','काम और पैसे को बृहस्पति और शनि के साथ जोड़ने वाली सालाना रीडिंग के लिए']
  ]],
  ['यात्रा और विदेश बसना','M21 3q-1-1-4 1l-5 5-8-1-2 2 7 3-4 5-3-1-1 1 5 5 1-1-1-3 5-4 3 7 2-2-1-8 5-5q2-3 1-4Z',[
    ['यात्रा और परदेस में रहना','अगर आपकी दिलचस्पी यात्रा के भावों और विदेश बसने और वहाँ टिकने के संकेतों में है'],
    ['चार विस्तृत सवाल','अगर आपके पास परदेस में रहने या किसी बदलाव के बारे में ख़ास सवाल हैं'],
    ['एस्ट्रोकार्टोग्राफ़ी कुंडली','जिन देशों और शहरों में आप जाने की सोच रहे हैं, उनका आपके लिए क्या मतलब है, यह तुलना करने के लिए']
  ]],
  ['पढ़ाई और कॉलेज','M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7',[
    ['दोराहे पर','अगर आप दो विषयों या दो विश्वविद्यालयों के बीच उलझे हैं और उनकी तुलना करना चाहते हैं'],
    ['गोल्डन पैकेज 2027','जन्म कुंडली और सोलर रिटर्न में पढ़ाई के संकेत एक साथ पढ़ने के लिए'],
    ['चार विस्तृत सवाल','पढ़ाई और कॉलेज की ज़िंदगी के बारे में अपने सवालों पर ध्यान देने के लिए']
  ]],
  ['ख़ुद को जानना','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0M19 3v5m-2.5-2.5h5',[
    ['ख़ुद को जानना','अपनी ताक़तें, डर और भावनात्मक ज़रूरतें समझने के लिए'],
    ['आपकी पसंद के कुंडली के तीन बिंदु','अपनी कुंडली के तीन ख़ास बिंदुओं को गहराई से देखने के लिए'],
    ['गोल्डन पैकेज 2027','जन्म कुंडली में अपना व्यक्तित्व पढ़ने और उसे अपने साल के विषयों से मिलाने के लिए']
  ]],
  ['आने वाला साल','M3 5h18v16H3ZM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',[
    ['2027 की शुरुआत पैकेज','भाग्य बिंदु की रीडिंग और बृहस्पति को सक्रिय करने के साथ सोलर रिटर्न कुंडली के लिए'],
    ['तीन महीने की रीडिंग','जनवरी, फ़रवरी और मार्च की महीने-दर-महीने रीडिंग के लिए'],
    ['नए साल की नई शुरुआत पैकेज','चार सवालों और एक संदेश वाली पूरी अंतर्ज्ञान रीडिंग के लिए']
  ]],
  ['दो लोगों की अनुकूलता','M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM1 20a6 6 0 0 1 12 0M13 15a6 6 0 0 1 10 5',[
    ['अपने रिश्ते को जानें','दोनों कुंडलियों की तुलना करने और कंपोज़िट कुंडली से पूरा रिश्ता पढ़ने के लिए'],
    ['दो लोगों के बीच अनुकूलता और ऊर्जा','अनुकूलता और नज़दीकी और दूरी के समय पर केंद्रित अंतर्ज्ञान रीडिंग के लिए'],
    ['प्यार और रिश्ते पैकेज','अगर आप अनुकूलता के साथ शादी, लिलिथ और जूनो के संकेत भी चाहते हैं']
  ]],
  ['किस्मत और मौक़े','M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6M20 17v4M18 19h4',[
    ['2027 की शुरुआत पैकेज','बृहस्पति और भाग्य बिंदु को सोलर रिटर्न के साथ पढ़ने के लिए'],
    ['दोराहे पर','दो मौक़ों के फ़ायदे और चुनौतियाँ तौलने के लिए'],
    ['आपकी पसंद के कुंडली के तीन बिंदु','अगर आपकी दिलचस्पी तीन ख़ास बिंदुओं में है, जैसे बृहस्पति, भाग्य बिंदु और शनि']
  ]],
  ['किसी ख़ास घटना को पढ़ना','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l4 2',[
    ['एक विषय या एक रिश्ते की गहरी रीडिंग','मन में चल रही किसी एक स्थिति की विस्तृत रीडिंग के लिए'],
    ['छोटा अंतर्ज्ञान संदेश','अगर घटना के बारे में आपका एक छोटा सवाल है'],
    ['घटना कुंडली की रीडिंग','तारीख़, समय और जगह पता हो तो उस पल का ज्योतिष पढ़ने के लिए']
  ]],
  ['मेरी ज़िंदगी की पूरी रीडिंग','M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',[
    ['जन्म कुंडली','अपना व्यक्तित्व, अपनी ताक़तें, और अपनी ज़िंदगी में रिश्तों और काम के संकेत समझने के लिए'],
    ['पूरी दिव्य दृष्टि रीडिंग','अपनी ज़िंदगी के कई क्षेत्रों की एक साथ अंतर्ज्ञान रीडिंग के लिए'],
    ['शादी और काम की रीडिंग एक साथ','अगर आपके लिए सबसे अहम प्रतिबद्धता और आपका करियर है']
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
  guideHeading.textContent='आपके लिए कौन-सा विषय अहम है?'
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
      '<a class="reserve" target="_blank" rel="noopener noreferrer" href="'+(archived?telegram:menuLinks.get(name).href)+'" aria-label="'+(archived?'इसके बारे में पूछें: ':'बुक करें ')+name+'">'+(archived?'पूछें':'बुक करें')+'</a></span>'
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
const reviewImages=[{"file":"../reviews/148.webp","alt":"ग्राहक की राय की तस्वीर 148"},{"file":"../reviews/149.webp","alt":"ग्राहक की राय की तस्वीर 149"},{"file":"../reviews/150.webp","alt":"ग्राहक की राय की तस्वीर 150"},{"file":"../reviews/048.webp","alt":"ग्राहक की राय की तस्वीर 48"},{"file":"../reviews/052.webp","alt":"ग्राहक की राय की तस्वीर 52"},{"file":"../reviews/043.webp","alt":"ग्राहक की राय की तस्वीर 43"},{"file":"../reviews/038.webp","alt":"ग्राहक की राय की तस्वीर 38"},{"file":"../reviews/044.webp","alt":"ग्राहक की राय की तस्वीर 44"},{"file":"../reviews/007.webp","alt":"ग्राहक की राय की तस्वीर 7"},{"file":"../reviews/016.webp","alt":"ग्राहक की राय की तस्वीर 16"},{"file":"../reviews/021.webp","alt":"ग्राहक की राय की तस्वीर 21"},{"file":"../reviews/024.webp","alt":"ग्राहक की राय की तस्वीर 24"},{"file":"../reviews/033.webp","alt":"ग्राहक की राय की तस्वीर 33"},{"file":"../reviews/045.webp","alt":"ग्राहक की राय की तस्वीर 45"},{"file":"../reviews/049.webp","alt":"ग्राहक की राय की तस्वीर 49"},{"file":"../reviews/050.webp","alt":"ग्राहक की राय की तस्वीर 50"},{"file":"../reviews/051.webp","alt":"ग्राहक की राय की तस्वीर 51"},{"file":"../reviews/057.webp","alt":"ग्राहक की राय की तस्वीर 57"},{"file":"../reviews/059.webp","alt":"ग्राहक की राय की तस्वीर 59"},{"file":"../reviews/065.webp","alt":"ग्राहक की राय की तस्वीर 65"},{"file":"../reviews/071.webp","alt":"ग्राहक की राय की तस्वीर 71"},{"file":"../reviews/074.webp","alt":"ग्राहक की राय की तस्वीर 74"},{"file":"../reviews/076.webp","alt":"ग्राहक की राय की तस्वीर 76"},{"file":"../reviews/077.webp","alt":"ग्राहक की राय की तस्वीर 77"},{"file":"../reviews/013.webp","alt":"ग्राहक की राय की तस्वीर 13"},{"file":"../reviews/014.webp","alt":"ग्राहक की राय की तस्वीर 14"},{"file":"../reviews/001.webp","alt":"ग्राहक की राय की तस्वीर 1"},{"file":"../reviews/002.webp","alt":"ग्राहक की राय की तस्वीर 2"},{"file":"../reviews/003.webp","alt":"ग्राहक की राय की तस्वीर 3"},{"file":"../reviews/004.webp","alt":"ग्राहक की राय की तस्वीर 4"},{"file":"../reviews/005.webp","alt":"ग्राहक की राय की तस्वीर 5"},{"file":"../reviews/006.webp","alt":"ग्राहक की राय की तस्वीर 6"},{"file":"../reviews/008.webp","alt":"ग्राहक की राय की तस्वीर 8"},{"file":"../reviews/009.webp","alt":"ग्राहक की राय की तस्वीर 9"},{"file":"../reviews/010.webp","alt":"ग्राहक की राय की तस्वीर 10"},{"file":"../reviews/011.webp","alt":"ग्राहक की राय की तस्वीर 11"},{"file":"../reviews/012.webp","alt":"ग्राहक की राय की तस्वीर 12"},{"file":"../reviews/015.webp","alt":"ग्राहक की राय की तस्वीर 15"},{"file":"../reviews/017.webp","alt":"ग्राहक की राय की तस्वीर 17"},{"file":"../reviews/018.webp","alt":"ग्राहक की राय की तस्वीर 18"},{"file":"../reviews/019.webp","alt":"ग्राहक की राय की तस्वीर 19"},{"file":"../reviews/020.webp","alt":"ग्राहक की राय की तस्वीर 20"},{"file":"../reviews/022.webp","alt":"ग्राहक की राय की तस्वीर 22"},{"file":"../reviews/023.webp","alt":"ग्राहक की राय की तस्वीर 23"},{"file":"../reviews/025.webp","alt":"ग्राहक की राय की तस्वीर 25"},{"file":"../reviews/026.webp","alt":"ग्राहक की राय की तस्वीर 26"},{"file":"../reviews/027.webp","alt":"ग्राहक की राय की तस्वीर 27"},{"file":"../reviews/028.webp","alt":"ग्राहक की राय की तस्वीर 28"},{"file":"../reviews/029.webp","alt":"ग्राहक की राय की तस्वीर 29"},{"file":"../reviews/030.webp","alt":"ग्राहक की राय की तस्वीर 30"},{"file":"../reviews/031.webp","alt":"ग्राहक की राय की तस्वीर 31"},{"file":"../reviews/032.webp","alt":"ग्राहक की राय की तस्वीर 32"},{"file":"../reviews/034.webp","alt":"ग्राहक की राय की तस्वीर 34"},{"file":"../reviews/035.webp","alt":"ग्राहक की राय की तस्वीर 35"},{"file":"../reviews/036.webp","alt":"ग्राहक की राय की तस्वीर 36"},{"file":"../reviews/037.webp","alt":"ग्राहक की राय की तस्वीर 37"},{"file":"../reviews/039.webp","alt":"ग्राहक की राय की तस्वीर 39"},{"file":"../reviews/040.webp","alt":"ग्राहक की राय की तस्वीर 40"},{"file":"../reviews/041.webp","alt":"ग्राहक की राय की तस्वीर 41"},{"file":"../reviews/042.webp","alt":"ग्राहक की राय की तस्वीर 42"},{"file":"../reviews/046.webp","alt":"ग्राहक की राय की तस्वीर 46"},{"file":"../reviews/047.webp","alt":"ग्राहक की राय की तस्वीर 47"},{"file":"../reviews/053.webp","alt":"ग्राहक की राय की तस्वीर 53"},{"file":"../reviews/054.webp","alt":"ग्राहक की राय की तस्वीर 54"},{"file":"../reviews/055.webp","alt":"ग्राहक की राय की तस्वीर 55"},{"file":"../reviews/056.webp","alt":"ग्राहक की राय की तस्वीर 56"},{"file":"../reviews/058.webp","alt":"ग्राहक की राय की तस्वीर 58"},{"file":"../reviews/060.webp","alt":"ग्राहक की राय की तस्वीर 60"},{"file":"../reviews/061.webp","alt":"ग्राहक की राय की तस्वीर 61"},{"file":"../reviews/062.webp","alt":"ग्राहक की राय की तस्वीर 62"},{"file":"../reviews/063.webp","alt":"ग्राहक की राय की तस्वीर 63"},{"file":"../reviews/064.webp","alt":"ग्राहक की राय की तस्वीर 64"},{"file":"../reviews/066.webp","alt":"ग्राहक की राय की तस्वीर 66"},{"file":"../reviews/067.webp","alt":"ग्राहक की राय की तस्वीर 67"},{"file":"../reviews/068.webp","alt":"ग्राहक की राय की तस्वीर 68"},{"file":"../reviews/069.webp","alt":"ग्राहक की राय की तस्वीर 69"},{"file":"../reviews/070.webp","alt":"ग्राहक की राय की तस्वीर 70"},{"file":"../reviews/072.webp","alt":"ग्राहक की राय की तस्वीर 72"},{"file":"../reviews/073.webp","alt":"ग्राहक की राय की तस्वीर 73"},{"file":"../reviews/075.webp","alt":"ग्राहक की राय की तस्वीर 75"},{"file":"../reviews/078.webp","alt":"ग्राहक की राय की तस्वीर 78"},{"file":"../reviews/079.webp","alt":"ग्राहक की राय की तस्वीर 79"},{"file":"../reviews/080.webp","alt":"ग्राहक की राय की तस्वीर 80"},{"file":"../reviews/081.webp","alt":"ग्राहक की राय की तस्वीर 81"},{"file":"../reviews/082.webp","alt":"ग्राहक की राय की तस्वीर 82"},{"file":"../reviews/083.webp","alt":"ग्राहक की राय की तस्वीर 83"},{"file":"../reviews/084.webp","alt":"ग्राहक की राय की तस्वीर 84"},{"file":"../reviews/085.webp","alt":"ग्राहक की राय की तस्वीर 85"},{"file":"../reviews/086.webp","alt":"ग्राहक की राय की तस्वीर 86"},{"file":"../reviews/087.webp","alt":"ग्राहक की राय की तस्वीर 87"},{"file":"../reviews/088.webp","alt":"ग्राहक की राय की तस्वीर 88"},{"file":"../reviews/089.webp","alt":"ग्राहक की राय की तस्वीर 89"},{"file":"../reviews/090.webp","alt":"ग्राहक की राय की तस्वीर 90"},{"file":"../reviews/091.webp","alt":"ग्राहक की राय की तस्वीर 91"},{"file":"../reviews/092.webp","alt":"ग्राहक की राय की तस्वीर 92"},{"file":"../reviews/093.webp","alt":"ग्राहक की राय की तस्वीर 93"},{"file":"../reviews/094.webp","alt":"ग्राहक की राय की तस्वीर 94"},{"file":"../reviews/095.webp","alt":"ग्राहक की राय की तस्वीर 95"},{"file":"../reviews/096.webp","alt":"ग्राहक की राय की तस्वीर 96"},{"file":"../reviews/097.webp","alt":"ग्राहक की राय की तस्वीर 97"},{"file":"../reviews/098.webp","alt":"ग्राहक की राय की तस्वीर 98"},{"file":"../reviews/099.webp","alt":"ग्राहक की राय की तस्वीर 99"},{"file":"../reviews/100.webp","alt":"ग्राहक की राय की तस्वीर 100"},{"file":"../reviews/101.webp","alt":"ग्राहक की राय की तस्वीर 101"},{"file":"../reviews/102.webp","alt":"ग्राहक की राय की तस्वीर 102"},{"file":"../reviews/103.webp","alt":"ग्राहक की राय की तस्वीर 103"},{"file":"../reviews/104.webp","alt":"ग्राहक की राय की तस्वीर 104"},{"file":"../reviews/105.webp","alt":"ग्राहक की राय की तस्वीर 105"},{"file":"../reviews/106.webp","alt":"ग्राहक की राय की तस्वीर 106"},{"file":"../reviews/107.webp","alt":"ग्राहक की राय की तस्वीर 107"},{"file":"../reviews/108.webp","alt":"ग्राहक की राय की तस्वीर 108"},{"file":"../reviews/109.webp","alt":"ग्राहक की राय की तस्वीर 109"},{"file":"../reviews/110.webp","alt":"ग्राहक की राय की तस्वीर 110"},{"file":"../reviews/111.webp","alt":"ग्राहक की राय की तस्वीर 111"},{"file":"../reviews/112.webp","alt":"ग्राहक की राय की तस्वीर 112"},{"file":"../reviews/113.webp","alt":"ग्राहक की राय की तस्वीर 113"},{"file":"../reviews/114.webp","alt":"ग्राहक की राय की तस्वीर 114"},{"file":"../reviews/115.webp","alt":"ग्राहक की राय की तस्वीर 115"},{"file":"../reviews/116.webp","alt":"ग्राहक की राय की तस्वीर 116"},{"file":"../reviews/117.webp","alt":"ग्राहक की राय की तस्वीर 117"},{"file":"../reviews/118.webp","alt":"ग्राहक की राय की तस्वीर 118"},{"file":"../reviews/119.webp","alt":"ग्राहक की राय की तस्वीर 119"},{"file":"../reviews/120.webp","alt":"ग्राहक की राय की तस्वीर 120"},{"file":"../reviews/121.webp","alt":"ग्राहक की राय की तस्वीर 121"},{"file":"../reviews/122.webp","alt":"ग्राहक की राय की तस्वीर 122"},{"file":"../reviews/123.webp","alt":"ग्राहक की राय की तस्वीर 123"},{"file":"../reviews/124.webp","alt":"ग्राहक की राय की तस्वीर 124"},{"file":"../reviews/125.webp","alt":"ग्राहक की राय की तस्वीर 125"},{"file":"../reviews/126.webp","alt":"ग्राहक की राय की तस्वीर 126"},{"file":"../reviews/127.webp","alt":"ग्राहक की राय की तस्वीर 127"},{"file":"../reviews/128.webp","alt":"ग्राहक की राय की तस्वीर 128"},{"file":"../reviews/129.webp","alt":"ग्राहक की राय की तस्वीर 129"},{"file":"../reviews/130.webp","alt":"ग्राहक की राय की तस्वीर 130"},{"file":"../reviews/131.webp","alt":"ग्राहक की राय की तस्वीर 131"},{"file":"../reviews/132.webp","alt":"ग्राहक की राय की तस्वीर 132"},{"file":"../reviews/133.webp","alt":"ग्राहक की राय की तस्वीर 133"},{"file":"../reviews/134.webp","alt":"ग्राहक की राय की तस्वीर 134"},{"file":"../reviews/135.webp","alt":"ग्राहक की राय की तस्वीर 135"},{"file":"../reviews/136.webp","alt":"ग्राहक की राय की तस्वीर 136"},{"file":"../reviews/137.webp","alt":"ग्राहक की राय की तस्वीर 137"},{"file":"../reviews/138.webp","alt":"ग्राहक की राय की तस्वीर 138"},{"file":"../reviews/139.webp","alt":"ग्राहक की राय की तस्वीर 139"},{"file":"../reviews/140.webp","alt":"ग्राहक की राय की तस्वीर 140"},{"file":"../reviews/141.webp","alt":"ग्राहक की राय की तस्वीर 141"},{"file":"../reviews/142.webp","alt":"ग्राहक की राय की तस्वीर 142"},{"file":"../reviews/143.webp","alt":"ग्राहक की राय की तस्वीर 143"},{"file":"../reviews/144.webp","alt":"ग्राहक की राय की तस्वीर 144"},{"file":"../reviews/145.webp","alt":"ग्राहक की राय की तस्वीर 145"},{"file":"../reviews/146.webp","alt":"ग्राहक की राय की तस्वीर 146"},{"file":"../reviews/147.webp","alt":"ग्राहक की राय की तस्वीर 147"}]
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
    button.setAttribute('aria-label','राय की तस्वीर बड़ी करें '+(index+1))
    const img=new Image()
    img.alt=alt
    img.loading=index<4?'eager':'lazy'
    img.decoding='async'
    img.style.visibility='hidden'
    const status=document.createElement('span')
    status.className='review-loading'
    status.textContent='तस्वीर लोड हो रही है...'
    let attempts=0
    img.addEventListener('load',()=>{
      img.style.visibility='visible'
      status.hidden=true
    })
    function retry(){
      attempts++
      status.hidden=false
      status.textContent='तस्वीर लोड हो रही है...'
      img.style.visibility='hidden'
      img.src=file+'?v=16&retry='+Date.now()
    }
    img.addEventListener('error',()=>{
      if(attempts<2){retry();return}
      status.hidden=false
      status.textContent='तस्वीर दोबारा लोड करने के लिए टैप करें'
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
