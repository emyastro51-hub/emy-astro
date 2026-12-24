const offersEnded=()=>Date.now()>=Date.parse('2027-01-01T00:00:00+03:00')
function updateCourse(){
  const ended=offersEnded()
  document.querySelectorAll('.seasonal').forEach(el=>el.hidden=ended)
  document.getElementById('course-now').textContent=money(55)
  document.getElementById('course-was').textContent=money(80)
  document.getElementById('saving').textContent=formatted(amount(80)-amount(55))
  const contact=document.getElementById('course-contact')
  if(ended)contact.querySelector('span').textContent='Se renseigner sur le cours'
  const draft='Bonjour Emy, je voudrais me renseigner pour m\'inscrire au cours de thèmes astraux'+(ended?'':'  au prix de '+money(55)+' avec mes cadeaux : le livre et une lecture de deux sujets de mon choix')
  contact.href='https://t.me/iplan4?text='+encodeURIComponent(draft)
  const end=document.getElementById('course-end')
  if(end)end.href=contact.href
}
document.addEventListener('visibilitychange',updateCourse)
document.addEventListener('click',e=>{
  if(e.target.closest('#course-contact,#course-end'))updateCourse()
},true)
setInterval(updateCourse,30000)
const coverDialog=document.getElementById('cover-zoom')
document.querySelector('.cover-preview').onclick=()=>coverDialog.showModal()
coverDialog.addEventListener('click',e=>{if(e.target===coverDialog)coverDialog.close()})

// small countdown to the end of the offers (Baghdad time)
const countBox=document.getElementById('offer-count')
if(countBox){
  const tick=()=>{
    let left=Math.max(0,Math.floor((Date.parse('2027-01-01T00:00:00+03:00')-Date.now())/1000))
    countBox.hidden=!left
    const parts={d:Math.floor(left/86400),h:Math.floor(left/3600)%24}
    countBox.querySelectorAll('[data-cd]').forEach(b=>b.textContent=b.dataset.cd==='d'?parts.d:String(parts[b.dataset.cd]).padStart(2,'0'))
  }
  tick(); setInterval(tick,60000)
}
