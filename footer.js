;(()=>{
 const spark=document.querySelector('#spark')
 for(const link of document.querySelectorAll('.paths a')){
   const label=document.createElement('span')
   label.textContent=link.textContent
   link.replaceChildren(label)
 }
 let active=false,timer,frameId
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting}).observe(spark)
 function look(x,y){
   if(!active||reduced.matches)return
   cancelAnimationFrame(frameId)
   frameId=requestAnimationFrame(()=>{
     const r=spark.getBoundingClientRect()
     const dx=x-r.left-r.width*.5,dy=y-r.top-r.height*.59
     const distance=Math.hypot(dx,dy,r.width*.36)
     const a=dx/distance,b=dy/distance
     for(const [name,value] of Object.entries({yaw:a*13+'deg',pitch:-b*11+'deg',lean:a*6+'deg',x:a*18+'%',y:b*44+'%',px:a*23+'%',py:b*21+'%'}))
       spark.style.setProperty('--'+name,value)
   })
 }
 function reset(){
   cancelAnimationFrame(frameId)
   spark.removeAttribute('style')
 }
 document.addEventListener('pointermove',e=>look(e.clientX,e.clientY),{passive:true})
 document.addEventListener('pointerdown',e=>look(e.clientX,e.clientY),{passive:true})
 document.addEventListener('pointerleave',reset)
 document.addEventListener('pointercancel',reset)
 reduced.addEventListener('change',reset)
 document.addEventListener('focusin',e=>{
   if(!e.target.closest('#contact,footer')||e.target===spark)return
   const r=e.target.getBoundingClientRect()
   look(r.left+r.width/2,r.top+r.height/2)
 })
 spark.onclick=()=>{
   reset()
   spark.classList.add('hello')
   clearTimeout(timer)
   timer=setTimeout(()=>spark.classList.remove('hello'),520)
 }
})()
