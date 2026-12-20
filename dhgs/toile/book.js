(() => {
 const book=document.querySelector('#book'), modal=document.querySelector('.dhgs dialog')
 const pages=[...book.querySelectorAll('.thumbs a')]
 const sheet=modal.querySelector('.sheet')
 const scale=modal.querySelector('.scale')
 function resetZoom(){
   sheet.classList.remove('magnified')
   sheet.scrollTo(0,0)
   scale.textContent='さらに拡大 ＋'
 }
 let current=0
 function show(index) {
   current=Math.min(pages.length-1,Math.max(index,0))
   const link=pages[current]
   pages.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
   for(const box of [book.querySelector('.reader'),modal]){
     const img=box.querySelector('img')
     img.src=link.href
     img.alt=link.dataset.alt
     box.querySelector('.page').textContent=link.textContent.trim()+' / '+pages.length+'　'+link.dataset.name
     box.querySelector('[data-back]').disabled=current===0
     box.querySelector('[data-next]').disabled=current===pages.length-1
   }
   resetZoom()
 }
 pages.forEach((a,i)=>a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
   e.preventDefault(); show(i); book.scrollIntoView({block:'start'})
 }))
 for(const btn of document.querySelectorAll('[data-back],[data-next]'))btn.addEventListener('click',()=>show(current+(btn.hasAttribute('data-next')?1:-1)))
 book.querySelector('.open-book').addEventListener('click',()=>modal.showModal())
 modal.querySelector('.close').addEventListener('click',()=>modal.close())
 modal.addEventListener('close',resetZoom)
 scale.addEventListener('click',()=>{
   if(sheet.classList.contains('magnified')) return resetZoom()
   sheet.classList.add('magnified')
   scale.textContent='全体を表示 －'
 })
 sheet.querySelector('img').addEventListener('click',e=>{
   const rect=e.target.getBoundingClientRect()
   if(sheet.classList.toggle('magnified')){
     scale.textContent='全体を表示 －'
     sheet.scrollLeft=(e.clientX-rect.left)/rect.width*sheet.scrollWidth-sheet.clientWidth/2
     sheet.scrollTop=(e.clientY-rect.top)/rect.height*sheet.scrollHeight-sheet.clientHeight/2
   }else resetZoom()
 })
 document.addEventListener('keydown',e=>{
   if(!modal.open&&!book.contains(e.target))return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault(); show(current+(e.key==='ArrowRight'?1:-1))
   }
 })
 show(0)
})()
