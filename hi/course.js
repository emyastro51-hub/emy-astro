const offersEnded=()=>Date.now()>=Date.parse('2026-12-31T00:00:00+03:00')
function updateCourse(){
  const ended=offersEnded()
  document.querySelectorAll('.seasonal').forEach(el=>el.hidden=ended)
  document.getElementById('course-now').textContent=money(55)
  document.getElementById('course-was').textContent=money(80)
  document.getElementById('saving').textContent=formatted(amount(80)-amount(55))
  const contact=document.getElementById('course-contact')
  if(ended)contact.querySelector('span').textContent='कोर्स के बारे में पूछें'
  const draft='नमस्ते Emy, मुझे ज्योतिष कोर्स से जुड़ने के बारे में पूछना है'+(ended?'':' , दाम '+money(55)+' मेरे उपहारों के साथ: किताब और मेरी पसंद के दो विषयों की रीडिंग')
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
