const offersEnded=()=>Date.now()>=Date.parse('2026-12-31T00:00:00+03:00')
function updateCourse(){
  const ended=offersEnded()
  document.querySelectorAll('.seasonal').forEach(el=>el.hidden=ended)
  document.getElementById('course-now').textContent=money(55)
  document.getElementById('course-was').textContent=money(80)
  document.getElementById('saving').textContent=formatted(amount(80)-amount(55))
  const contact=document.getElementById('course-contact')
  if(ended)contact.querySelector('span').textContent='Perguntar sobre o curso'
  const draft='Olá Emy, gostaria de saber mais sobre o curso de mapas astrais'+(ended?'':'  pelo preço de '+money(55)+' com os meus presentes: o livro e uma leitura de dois temas à minha escolha')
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
