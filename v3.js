const all=s=>[...document.querySelectorAll(s)]
const art=[
'<div class="network"><div>Azure</div><div>Docs</div><div>Agent</div><div>Review</div></div><b>CloudGuard</b>',
'<div class="receipt">PAYMENT REVIEW<br>··················<br>$1,250.00<br>3 payments / 5 min<br><strong>FLAGGED</strong></div><div class="card"><i></i>•••• 0482<br><b>Fraud detection</b></div>',
'<div class="definition"><b>bank</b> /bæŋk/<hr><mark>noun</mark> A financial institution.<br><mark>noun</mark> The edge of a river.</div><strong class="stamp">GlossBERT</strong>',
'<div class="browser"><small>● ● ●　 bhavpreet-portfolio.vercel.app</small><b>Portfolio.</b><div><img src="left.png" alt=""><img src="right.webp" alt=""></div></div>'
]
const studies=[
['How can a cloud team check for missing controls without giving an agent permission to modify infrastructure?','Azure Resource Graph → retrieval → tool calls → human review','Read-only queries limit what can go wrong. A person still has to decide whether the proposed change makes sense.','Add cases for partial permissions and stale documentation.'],
['How do you catch suspicious transactions without sending legitimate purchases for manual review?','Transaction → velocity rules + XGBoost → FastAPI → Streamlit','A stricter threshold catches more fraud but can also flag more customers. I compared precision and recall before picking an operating point.','Monitor how the false alarm rate changes as spending patterns shift.'],
['How can a model tell which dictionary definition a writer intended?','Sentence + candidate definitions → GlossBERT → ranked meanings','Scoring each candidate takes more work than a single prediction, but it gives the model an explicit definition to compare with the context.','Compare performance on rare meanings and sentences with very little context.'],
['How can readers explore a technical project quickly and still find the details?','Next.js + TypeScript → reusable components → Vercel','I kept project summaries short and put the implementation details behind an interaction.','Let visitors try the projects directly. That idea became this portfolio’s engineering playground.']
]
const cover=i=>'<div aria-hidden="true" class="cover art'+i+'">'+art[i]+'</div>'
const filters=all('.filters button')
function transition(fn){
 if(!reduced.matches&&document.startViewTransition)return document.startViewTransition(fn)
 fn()
}
let activePic
function openProject(i){
 const [name,img,date,tech,,process,result,url]=data[i], [problem,arch,choice,next]=studies[i]
 $('.projects').classList.remove('filtering')
 activePic=all('.pic')[i]
 const rect=activePic.getBoundingClientRect()
 const visible=rect.bottom>0&&rect.top<innerHeight&&rect.width>0
 if(visible)activePic.style.viewTransitionName='featured'
 $('#content').innerHTML='<div class="casegrid"><div class="caseart">'+cover(i)+'<a target="_blank" href="'+img+'.webp"><img alt="Open full-size '+name+' screenshot" src="'+img+'.webp"></a></div><div class="story"><small>'+date+' · '+tech+'</small><h2 id="title">'+name+'</h2>'+[['Problem',problem],['My approach',process],['Architecture',arch],['Trade-off',choice],['Results',result],['Next step',next]].map(([k,v])=>'<h3>'+k+'</h3><p>'+v+'</p>').join('')+'<a class="mobile-shot" target="_blank" href="'+img+'.webp"><img alt="Project screenshot" src="'+img+'.webp"></a>'+'<a class="button" target="_blank" rel="noopener" href="https://github.com/BSA-99/'+url+'">View on GitHub</a></div></div>'
 dialog.setAttribute('aria-labelledby','title')
 transition(()=>{
  activePic.style.viewTransitionName=''
  if(visible)$('#case .cover').style.viewTransitionName='featured'
  dialog.showModal();dialog.scrollTop=0
 })
}
function closeProject(e){
 e.preventDefault()
 if(!dialog.open)return
 const pic=activePic
 const tr=transition(()=>{dialog.close();if(pic.offsetWidth&&pic.getBoundingClientRect().bottom>0&&pic.getBoundingClientRect().top<innerHeight)pic.style.viewTransitionName='featured'})
 Promise.resolve(tr?.finished).finally(()=>pic.style.viewTransitionName='')
}
dialog.oncancel=closeProject;dialog.querySelector('form').onsubmit=closeProject
data.forEach(([name,img,date,tech,desc],i)=>{
 const el=document.createElement('article')
 el.innerHTML='<button class="pic" data-cursor="View project" aria-label="View '+name+' details">'+cover(i)+'</button><small>'+tech+' · '+date+'</small><h3>'+name+'</h3><p>'+desc+'</p><button class="more">View project</button>'
 el.querySelectorAll('button').forEach(b=>b.onclick=()=>openProject(i))
 $('.projects').append(el)
})
let filterToken=0
filters.forEach((b,i)=>b.onclick=()=>{
 const id=++filterToken
 $('.projects').classList.add('filtering')
 const tr=transition(()=>{
 filters.forEach(v=>v.setAttribute('aria-pressed',v===b))
 all('.projects article').forEach((a,j)=>a.hidden=i===1?j===3:i===2&&j!==3)
 })
 Promise.resolve(tr?.finished).finally(()=>{if(id===filterToken)$('.projects').classList.remove('filtering')})
})
const tabs=all('.tabs button')
function lab(i){
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 all('.demo').forEach((d,j)=>d.hidden=i!==j)
}
tabs.forEach((b,i)=>b.onclick=()=>lab(i))
function output(id,tag,title,body){
 const el=$(id)
 el.innerHTML='<small>'+tag+'</small><h3>'+title+'</h3>'+body
 if(!reduced.matches)el.animate([{opacity:.45},{opacity:1}],{duration:300})
}
function evaluatePayment(e){
 e?.preventDefault()
 const v=Object.fromEntries(new FormData($('#fraud')))
 const flags=[[+v.amount>=1000,25,'Amount ≥ $1,000'],[+v.qty>=3,40,'Three or more payments'],[v.place==='Unusual',20,'Unusual location'],[parseInt(v.hour,10)<5,15,'Between midnight and 5 am']].filter(row=>row[0])
 const points=flags.reduce((s,f)=>s+f[1],0)
 output('#risk','Rule score · '+points+' / 100',points>=70?'Block':points>=30?'Review':'Approve','<div class="gauge"><b style="width:'+points+'%"></b></div><p>'+(flags.map(f=>f[2]+' +'+f[1]).join('<br>')||'No rules triggered.')+'</p><small>Review from 30 · Block from 70</small>')
}
$('#fraud').onsubmit=evaluatePayment;evaluatePayment()
const examples=[
['Which groups lack deletion locks?','Resource groups → Missing locks','2 groups need review','rg-demo-east and rg-demo-west have no CanNotDelete lock.','Confirm ownership, then request deletion locks for both groups.'],
['Where are diagnostic logs missing?','Key vaults → Diagnostic settings','1 vault has a logging gap','kv-demo has no active log destination.','Confirm the intended workspace and request a new diagnostic setting.'],
['Which disks need attention?','Managed disks → Unattached','3 disks need review','disk-01, disk-02 and disk-03 have no attached VM.','Ask owners to confirm retention requirements before proposing cleanup.']]
examples.forEach(([q,query,title,evidence,draft],i)=>{
 const b=document.createElement('button');b.textContent=q
 b.onclick=()=>{
 all('#queries button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 output('#report',query,title,'<p>'+evidence+'</p><small>Draft · Awaiting human approval</small><p>'+draft+'</p>')}
 $('#queries').append(b);if(i===0)b.click()
})
const senses=[
 ['I deposited cash at the bank.','bank','Financial institution','money cash deposit deposited loan account savings credit withdrew check'],
 ['They picnicked by the river bank.','bank','Land along a body of water','river stream water lake shore fishing creek picnic picnicked'],
 ['The bat flew out of a cave.','bat','Flying mammal','flew cave wings night flying animal bats'],
 ['She swung the baseball bat.','bat','Sports equipment','swung baseball cricket sport hit ball game wooden swing']]
function interpret(){
 const words=$('#sentence').value.toLowerCase().match(/[a-z]+/g)||[]
 const matches=senses.filter(s=>words.includes(s[1])).map(s=>[s[2],s[3].split(' ').filter(w=>words.includes(w))]).sort((a,b)=>b[1].length-a[1].length)
 const chosen=matches[0]
 if(!chosen||chosen[1].length===matches[1][1].length)return output('#sense','Context clues','More context needed','<p>Try “bank” with river or cash, or “bat” with cave or baseball.</p>')
 output('#sense','Likely meaning',chosen[0],'<p>Clues in your sentence</p><strong>'+chosen[1].join(' · ')+'</strong>')
}
senses.forEach(([sentence,,,clues])=>{
 const b=document.createElement('button');b.textContent=clues.split(' ')[1];b.onclick=()=>{$('#sentence').value=sentence;interpret()};$('#samples').append(b)
})
$('#sentence').oninput=interpret;interpret()
const metrics=[[1105,'Unlocked resource groups identified'],[479,'Legacy disks retired'],[137,'Resources with logging restored'],[1837,'Virtual machines assessed'],[14,'Azure subscriptions audited for locks'],[771,'TiB of BigQuery usage analysed']]
$('#metrics').innerHTML=metrics.map(([n,label])=>'<div><strong>'+n.toLocaleString('en-CA')+'</strong><span>'+label+'</span></div>').join('')
const countUp=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)return
 countUp.disconnect()
 if(reduced.matches)return
 const nodes=all('#metrics strong'),t0=performance.now()
 function draw(t){
 const f=Math.min(1,(t-t0)/1150)
 nodes.forEach((el,i)=>el.textContent=Math.round(metrics[i][0]*(1-(1-f)**3)).toLocaleString('en-CA'))
 if(f<1)requestAnimationFrame(draw)}
 requestAnimationFrame(draw)
})
countUp.observe($('#metrics'))
const portrait=$('.portrait')
portrait.onclick=()=>portrait.setAttribute('aria-pressed',portrait.getAttribute('aria-pressed')!=='true')
portrait.onpointerleave=e=>{if(e.pointerType==='mouse')portrait.setAttribute('aria-pressed','false')}
const badges=['AI','{}','☁','</>','Σ']
const highlights=['LLMs · RAG · Tool calling','Python · TypeScript · SQL','Azure · Databricks · Entra ID','React · CI/CD · Docker','PyTorch · XGBoost · PySpark']
$('#tools').innerHTML=tools.map(([k,v],i)=>'<details><summary><b>'+badges[i]+'</b><span>'+k+'<small>'+highlights[i]+'</small></span></summary><p>'+v+'</p></details>').join('')
const memories=all('#memories > div')
const album=$('.album'),photos=all('.album>div')
let index=0,origin=null
function flip(n){
 index=(index+n+photos.length)%photos.length
 photos.forEach((el,i)=>{
 const z=(i-index+photos.length)%photos.length
 el.style.setProperty('--order',z);el.setAttribute('aria-hidden',!!z);el.style.translate='';el.style.transition=''
 })
 memories.forEach((story,i)=>story.inert=i!==index)
 $('#which').textContent=(index+1)+' / '+photos.length
}
flip(0)
$('#prior').onclick=()=>flip(-1);$('#next').onclick=()=>flip(1)
album.onpointerdown=e=>{album.setPointerCapture(e.pointerId);origin=[e.clientX,e.clientY];photos[index].style.transition='none'}
album.onpointermove=e=>{if(origin)photos[index].style.translate=(e.clientX-origin[0])+'px '+(e.clientY-origin[1])+'px'}
album.onpointerup=e=>{if(origin)flip(e.clientX-origin[0]>42?-1:1);origin=null}
album.onpointercancel=()=>{origin=null;flip(0)}
const paletteDialog=$('#palette'),resume=$('#resume')
function preview(){
 if(matchMedia('(max-width:760px)').matches){window.open('resume.pdf','_blank','noopener');return}
 const frame=resume.querySelector('iframe')
 if(!frame.src)frame.src=frame.dataset.src
 resume.showModal()
}
all('a[href="resume.pdf"]:not([download])').filter(a=>!a.closest('#resume')).forEach(a=>a.onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();preview()}})
for(const d of [resume,paletteDialog])d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
async function copy(){
 const address=$('.email').textContent
 try{await navigator.clipboard.writeText(address);$('#copy').textContent='Copied!'}
 catch{location.hash='contact';const range=document.createRange();range.selectNodeContents($('.email'));getSelection().removeAllRanges();getSelection().addRange(range);$('#copy').textContent='Email selected · Copy it'}
 setTimeout(()=>$('#copy').textContent='Copy email',2500)
}
$('#copy').onclick=copy
const actions=[['View résumé',preview],...data.map(([name],i)=>[name,()=>openProject(i)]),...all('#nav a[href^="#"]').map(a=>[a.textContent,()=>a.click()]),['Meet Spark',()=>document.getElementById('spark').focus()],['Copy email',()=>{location.hash='contact';copy()}],['GitHub',()=>window.open($('.social a').href,'_blank','noopener')],['LinkedIn',()=>window.open($('.social a:nth-child(2)').href,'_blank','noopener')],['Replay intro',playIntro]]
function search(){
 const choices=$('#choices')
 choices.replaceChildren()
 for(const [title,fn] of actions){
 if(!title.toLowerCase().includes($('#query').value.trim().toLowerCase()))continue
 const b=document.createElement('button');b.textContent=title;b.onclick=()=>{paletteDialog.close();fn()};choices.append(b)
 }
 if(!choices.childElementCount)choices.textContent='No matching links.'
}
function command(){
 if(paletteDialog.open){paletteDialog.close();return}
 if(!loader.hidden)finish()
 if(document.querySelector('dialog[open]'))return
 $('#query').value='';search();paletteDialog.showModal();$('#query').focus()
}
all('.keys').forEach(b=>b.onclick=command)
$('#query').oninput=search
paletteDialog.onkeydown=e=>{
 const choices=all('#choices button'),j=choices.indexOf(document.activeElement)
 if(e.key==='Enter'&&j<0){e.preventDefault();choices[0]?.click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const next=j+(e.key==='ArrowDown'?1:-1);(choices[next]||$('#query')).focus()}
}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();command()}})
for(const [sel,text] of [['.paper','Open résumé'],['.album','Drag me'],['#copy','Copy email']])$(sel).dataset.cursor=text
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduced.matches){
 const marker=$('#pointer')
 document.addEventListener('pointermove',e=>{
 const el=e.target.closest('[data-cursor]')
 marker.style.display=el?'block':'none'
 if(el){marker.textContent=el.dataset.cursor;marker.style.left=Math.min(e.clientX+14,innerWidth-137)+'px';marker.style.top=Math.min(e.clientY+14,innerHeight-44)+'px'}
 })
 function hide(){marker.style.display='none'}
 document.addEventListener('scroll',hide);document.addEventListener('pointerdown',hide);document.documentElement.addEventListener('mouseleave',hide)
 all('.social a,footer a').forEach(a=>{
 a.onpointermove=e=>{const r=a.getBoundingClientRect();a.style.transform='translate('+((e.clientX-r.left-r.width/2)*.2)+'px,'+((e.clientY-r.top-r.height/2)*.24)+'px)'}
 a.onpointerleave=()=>a.style.transform=''
 })
}
