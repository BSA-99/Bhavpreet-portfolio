const $=s=>document.querySelector(s)
function toggle(open){
 $('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'Close':'Menu'
}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==$('#menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggle(false)})
const data=[
['CloudGuard','cloudguard-architecture','2026','Azure · Python · RAG · Kubernetes','An AI agent that checks Azure resources and drafts change requests for human review.','I designed CloudGuard to query Azure Resource Graph with read-only access and retrieve relevant Microsoft documentation. The agent can propose a change, but a person has to approve it.','Across 99 evaluation runs, it passed 86.9% of tests and invented zero resource IDs.','cloudguard'],
['Fraud detection engine','fraud-dashboard','2026','XGBoost · FastAPI · Streamlit · Docker','A transaction monitor that flags suspicious payments while keeping false alarms low.','I paired XGBoost with a rule for repeated card use within five minutes. A FastAPI service running on Azure Container Apps returns an approve, review or block decision. A Streamlit dashboard shows the results.','Replacing logistic regression with XGBoost cut false positives from 1,542 to 16. After threshold tuning, recall reached 85% at 84% precision.','fraud-detection-engine'],
['GlossBERT','glossbert-demo','2025','NLP · BERT · PyTorch','Does “bank” mean a financial institution or the edge of a river? This model uses the sentence to decide.','I paired the sentence with candidate dictionary definitions and scored how well each meaning matched the surrounding words.','On SemEval 2007, accuracy improved from 49% with plain BERT to 70% with GlossBERT.','word-sense-disambiguation'],
['Portfolio website','portfolio-home','2026','Next.js · TypeScript · Tailwind CSS','My earlier portfolio, built with reusable React components and animated with Framer Motion.','I built responsive layouts for project screenshots, detailed co-op stories and a résumé viewer.','I deployed the site on Vercel.','Bhavpreet-portfolio']]
const dialog=$('#case')
const tools=[
['AI engineering','LLMs, AI agents, prompt engineering, tool calling, retrieval-augmented generation (RAG), orchestration, LLM evaluation, prompt-injection testing and intelligent automation.'],
['Languages','Python, TypeScript, JavaScript, Java, Kotlin, SQL, KQL, PowerShell and Bash.'],
['Cloud & identity','Microsoft Azure, Azure Policy, Entra ID, Key Vault, Monitor, Container Apps, Data Factory, RBAC, Databricks, Google Cloud, BigQuery, workload identity federation and SCIM REST APIs.'],
['Software & DevOps','React, Next.js, FastAPI, REST APIs, Streamlit, Tailwind CSS, Azure DevOps, GitHub Actions, CI/CD, Docker, Kubernetes, Git, ARM Template Specs, pytest, ServiceNow and Agile.'],
['Machine learning & data','XGBoost, PyTorch, TensorFlow, Keras, scikit-learn, Pandas, NumPy, PySpark, Databricks, Delta Lake and ETL.']]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const stage=$('.stage'),loader=$('.loader')
let frame,started,exitTimer,finishTimer,slideTimer,unrollTimer
function finish(){
 cancelAnimationFrame(frame)
 clearTimeout(exitTimer);clearTimeout(finishTimer)
 loader.hidden=true
 document.querySelectorAll('header,main,footer').forEach(el=>el.inert=false)
 slideTimer=setTimeout(()=>{stage.classList.remove('waiting');stage.classList.add('arrive')},60)
 unrollTimer=setTimeout(()=>stage.classList.remove('folded'),1350)
}
function playIntro(){
 if(reduced.matches)return
 clearTimeout(slideTimer);clearTimeout(unrollTimer)
 window.scrollTo({top:0,behavior:'instant'})
 stage.classList.remove('arrive')
 stage.classList.add('waiting','folded')
 loader.classList.remove('leaving')
 loader.hidden=false
 document.querySelectorAll('header,main,footer').forEach(el=>el.inert=true)
 loader.focus({preventScroll:true})
 started=performance.now()
 function update(t){
  const value=Math.min(100,Math.max(0,Math.floor((t-started)/17)))
  $('.meter output').textContent=value+'%'
  if(value<100)frame=requestAnimationFrame(update)
 }
 frame=requestAnimationFrame(update)
 document.fonts.ready.then(()=>{
 const rect=$('.yours').getBoundingClientRect()
 $('.selection small').textContent=Math.round(rect.width)+' × '+Math.round(rect.height)
 })
 exitTimer=setTimeout(()=>loader.classList.add('leaving'),1870)
 finishTimer=setTimeout(finish,2350)
 try{sessionStorage.setItem('bsa-entry','viewed')}catch{}
}
$('#skip').onclick=finish
$('#replay').onclick=playIntro
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!loader.hidden)finish()})
let seen=false
try{seen=!!sessionStorage.getItem('bsa-entry')}catch{}
if(!location.hash&&!reduced.matches){
 if(!seen)playIntro()
 else{stage.classList.add('waiting','folded');finish()}
}
const section=$('#lessons'),cards=[...section.querySelectorAll('figure')]
const staticNotes=matchMedia('(max-width:760px),(max-height:570px),(prefers-reduced-motion:reduce)')
let seed=43
function random(){seed=seed*16807%2147483647;return seed/2147483647}
const fragments=[]
const words=cards.map((card,i)=>{
 const p=card.querySelector('p'),parts=p.textContent.split(' ')
 for(let n=0;n<3;n++){
  const span=document.createElement('span'),a=Math.floor(random()*(parts.length-6))
  span.textContent=parts.slice(a,a+5).join(' ')
  span.style.cssText='left:'+random()*78+'%;top:'+(8+random()*84)+'%;font-size:'+(13+random()*12)+'px'
  $('.fragments').append(span);fragments.push(span)
 }
 p.replaceChildren()
 return parts.map(word=>{
  const el=document.createElement('span');el.textContent=word+' ';p.append(el)
  return {el,x:1240*random()-620,y:680*random()-340,r:48*random()-24,lag:random()*.35}
 })
})
const clamp=x=>Math.max(0,Math.min(1,x))
let prev=-1
function renderNotes(){
 const bounds=section.getBoundingClientRect()
 const progress=staticNotes.matches?3:clamp(-bounds.top/(bounds.height-innerHeight))*3
 if(progress===prev)return
 prev=progress
 $('#count').textContent='0'+Math.min(3,1+Math.floor(progress))+' / 03'
 $('#hint').style.opacity=clamp(1-progress*8)
 fragments.forEach((span,i)=>{
  span.style.opacity=.22-.16*clamp((progress-Math.floor(i/3))*3)
  span.style.transform='translateY('+(-progress*(16+10*(i%5)))+'px)'
 })
 cards.forEach((card,i)=>{
  const t=clamp((progress-i)/.6),ease=t*t*(3-2*t)
  if(card.dataset.t===String(t))return
  card.dataset.t=t
  const opacity=clamp((ease-.7)/.3)
  card.style.setProperty('--caption',opacity)
  card.style.setProperty('--shadow',opacity*.1)
  card.style.setProperty('--paper',clamp((ease-.35)/.4)*.96)
  card.style.pointerEvents=t===1?'auto':'none'
  words[i].forEach(({el,x,y,r,lag})=>{
   const d=1-clamp(ease*1.35-lag)
   el.style.opacity=1-d
   el.style.transform=d?'translate3d('+x*d+'px,'+y*d+'px,0) rotate('+r*d+'deg)':'none'
   el.style.color='rgb('+Math.round(198*d)+','+Math.round(22*d)+','+Math.round(22*d)+')'
  })
 })
}
let lastY=scrollY,scheduled=false
function scrollUpdate(){
 if(scheduled)return
 scheduled=true
 requestAnimationFrame(()=>{
  const y=scrollY
  if(Math.abs(y-lastY)>3){
   $('header').classList.toggle('away',y>80&&y>lastY&&!$('#nav').classList.contains('open'))
   lastY=y
  }
  renderNotes();scheduled=false
 })
}
window.addEventListener('scroll',scrollUpdate,{passive:true})
window.addEventListener('resize',scrollUpdate)
staticNotes.addEventListener('change',renderNotes)
renderNotes()
