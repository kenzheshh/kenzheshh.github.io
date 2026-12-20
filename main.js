const work = [
  {
    id:'vysota', title:'Vysota', field:'Game design', type:'Flight adventure',
    color:'#ff912e', base:'#0129a0', shadow:'#021446',
    intro:'Take to the skies as a phoenix, gather clouds and deliver them to mountain villages.',
    role:'Game design & development · WebGL',
    story:`<p>What if clouds were cargo? In Vysota (Высота, “altitude”), the player takes an order from a village and heads into the mountains to collect it.</p>
    <figure><img src="media/flight.webp" alt="A phoenix flying above the clouds toward a village"><figcaption>In-game capture · Phoenix test flight</figcaption></figure>
    <h3>Flying the route</h3><p>Forward flight is automatic. That frees up the controls for climbing, banking and rolling. Players can collect every cloud they pass through or limit their haul to the current order.</p>
    <p>I built a test mode where players can try golden wings, a phoenix or an emerald dragon without spending resources or changing their saved map.</p>`
  },
  {
    id:'apex',title:'Apex Predators',field:'Game design',type:'Survival simulation',
    color:'#ffdc72',base:'#af2208',shadow:'#420e1b',
    intro:'Lead a pride of saber-toothed cats and shape its future across generations.',
    role:'Game design & development · Godot',
    story:`<p>A hunt lasts minutes. The traits that help a pride survive can last generations. I built Apex Predators around those two timescales.</p>
    <figure><img src="media/valley.webp" alt="Saber-toothed cats watching prey across a river"><figcaption>In-game capture · At the river crossing</figcaption></figure>
    <h3>Designing for inheritance</h3><p>The player leads a Smilodon pride through a valley shared with prey and rival predators. Shelter, food and the makeup of the pride all matter when deciding where to move next.</p><p>I kept inheritance separate from random events in the world. That lets me repeat a simulation and check how a change to the rules plays out across generations.</p>`
  },
  {
    id:'wayspot',title:'WaySpot',field:'Product design',type:'Venue booking',
    color:'#ff9983',base:'#01484b',shadow:'#002327',
    intro:'Find a venue in Astana, explore the floor plan and book the table you actually want.',
    role:'Founder & product lead · React, Node.js, PostgreSQL',
    story:`<p>A reservation for two tells you very little about where you’ll sit. WaySpot lets guests see the difference between a table by the window and one next to the kitchen.</p>
    <h3>One layout, two views</h3><p>I built a floor-plan editor so venue staff can arrange tables in a familiar top-down view. The same layout becomes an isometric map for guests.</p>
    <figure><img class="portrait" src="media/booking.webp" alt="WaySpot table selection interface in a launch graphic"><figcaption>WaySpot · Booking preview</figcaption></figure>
    <p>I started by handling reservations manually to learn what guests and venues needed before automating the handoff.</p>`
  },
  {
    id:'flowsell',title:'Flowsell',field:'Product management',type:'B2B SaaS',
    color:'#eafa30',base:'#430377',shadow:'#210631',
    intro:'Self-service onboarding that cut setup time from days to two hours.',
    role:'Product manager · 2022–2026',
    story:`<p>Getting a new customer set up used to take two to three days. I rebuilt the dashboard around an interactive checklist so customers could configure their accounts in about two hours.</p>
    <h3>What happens when someone gets stuck?</h3><p>I built a support assistant and measured how often it resolved a conversation without an operator. Across more than 1,200 conversations, it handled 59% on its own.</p>
    <p>The next version could inspect the customer’s account, find a configuration issue and fix it. I also introduced self-service billing so renewals that took days could be completed in minutes.</p>`
  }
]
const $ = s => document.querySelector(s)
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>'
const dialog = $('dialog')
const article = $('article')
const main = $('main')
let active = -1
let returnHash = ''
const thumbnail=id=>({vysota:'firebird',apex:'smilodon'}[id] || id+'-lines')+'.webp'
function illustration(id){
  if(id==='vysota') return $('#phoenix').innerHTML
  if(id==='apex') return '<img src="media/smilodon.svg" alt="">'
  return `<picture><source media="(prefers-reduced-motion: reduce)" srcset="media/${id}-quiet.svg"><img src="media/${id}-lines.svg" alt=""></picture>`
}
work.forEach(({id,title,base,shadow},i)=>{
  $('#art').insertAdjacentHTML('beforeend', `<div class="scene ${id}" style="--base:${base};--shadow:${shadow}">${illustration(id)}</div>`)
  $('#thumbs').insertAdjacentHTML('beforeend', `<button aria-label="Show ${title}"><img src="media/${thumbnail(id)}" alt=""><span>${title}</span></button>`)
  $('#thumbs').lastChild.onclick=()=>go(i)
})
function show(i){
  if(i===active) return
  const previous=active
  active=i
  const p=work[i]
  for(const key of ['color','base','shadow']) document.body.style.setProperty('--'+key,p[key])
  main.dataset.project=p.id
  work.forEach((_,j)=>{
    const layer=$('#art').children[j]
    layer.getAnimations().forEach(animation=>animation.cancel())
    layer.classList.toggle('on',j===i)
    layer.classList.toggle('out',j===previous)
    $('#thumbs').children[j].setAttribute('aria-pressed',String(j===i))
  })
  const wave=$('#wave')
  wave.getAnimations().forEach(animation=>animation.cancel())
  if(previous!==-1 && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    // A centered circle reaches all four corners at 70.71% of the normalized diagonal.
    const reveal=[{clipPath:'circle(0% at center)'},{clipPath:'circle(72% at center)'}]
    const timing={duration:410,easing:'cubic-bezier(.34,0,.16,1)'}
    wave.animate(reveal,timing)
    $('#art').children[i].animate(reveal,{...timing,delay:54,fill:'backwards'})
  }
  $('#current').textContent='0'+(i+1)
  $('.count span').style.setProperty('--progress',(i+1)*25+'%')
  $('#copy').innerHTML=`<div class="enter"><div class="label">${p.field}<i></i>${p.type}</div>
    <h1>${p.title}</h1><p>${p.intro}</p>
    <a class="action" href="#work/${p.id}">View project ${arrow}</a></div>`
}
function go(i){
  i=(i+work.length)%work.length
  history.replaceState(null,'','#'+work[i].id)
  show(i)
}
function row(title,detail,url,cover){
  return `<a class="row" href="${url}">${cover ? `<img class="mini" src="media/${thumbnail(cover)}" alt="">` : ""}<span>${title}<small>${detail}</small></span>${arrow}</a>`
}
const indexPage=`<h2 id="heading">Project index</h2>
  ${work.map(p=>row(p.title,p.type,'#work/'+p.id,p.id)).join('')}
  <h3>Other work</h3>
  ${row('The Walking Vale','Strategy game prototype','walking-vale.html')}
  ${row('Zeert','Financial literacy & education','#zeert')}
  ${row('Quiz app','JavaScript · Source on GitHub','https://github.com/kenzheshh/quizapp')}`
const about=`<div class="label">Astana, Kazakhstan</div><h2 id="heading">Kenzhe Balguzhin</h2>
  <p>I’m a product manager and game designer. I write code to try ideas out, from a flight system for a phoenix to a floor plan you can book a table on.</p>
  <p>I’ve spent four years building software for customer communication and education. At Flowsell I worked on onboarding, payments and automated support. I’m also building WaySpot, a venue booking platform.</p>
  <a class="action" href="media/Kenzhe-Balguzhin-CV.pdf" download>Download CV <svg><use href="#download"/></svg></a>
  <h3>Get in touch</h3>
  ${row('kbalguzhin@gmail.com','Email','mailto:kbalguzhin@gmail.com')}
  ${row('LinkedIn','Kenzhe Balguzhin','https://www.linkedin.com/in/kenzhe-balguzhin-7aa782267/')}
  ${row('GitHub','@kenzheshh','https://github.com/kenzheshh')}`
function route(){
  const hash=location.hash.slice(1)
  const detail=work.findIndex(p=>hash==='work/'+p.id)
  const slide=work.findIndex(p=>hash===p.id)
  if(detail>=0) show(detail)
  else if(slide>=0 || active===-1 || !hash) show(Math.max(0,slide))
  let html=''
  if(hash==='index') html=indexPage
  if(hash==='about') html=about
  if(hash==='zeert') html=`<h2 id="heading">Zeert</h2><strong>Product manager · 2022</strong><p>For a national financial literacy program in Kazakhstan, I built an educational platform and chatbots. I also coordinated more than 40 videographers, editors and designers to produce over 150 short educational videos.</p>${row('Project index','','#index')}`
  if(detail>=0){
    const p=work[detail],next=work[(detail+1)%work.length]
    html=`<a class="back" href="#index">← Project index</a><h2 id="heading">${p.title}</h2><strong>${p.role}</strong>${p.story}${row(next.title,'Next project','#work/'+next.id)}`
  }
  if(!html){
    returnHash=''
    if(dialog.open) dialog.close()
    return
  }
  article.innerHTML=html
  article.querySelectorAll('figure img').forEach(image=>{
    const toggle=document.createElement('button')
    toggle.className='photo'
    toggle.setAttribute('aria-label','Toggle enlarged view of '+image.alt)
    toggle.setAttribute('aria-pressed','false')
    image.replaceWith(toggle)
    toggle.append(image)
    toggle.onclick=()=>toggle.setAttribute('aria-pressed',String(toggle.getAttribute('aria-pressed')!=='true'))
  })
  returnHash=hash
  if(!dialog.open) dialog.showModal()
  dialog.scrollTop=0
  $('form button').focus({preventScroll:true})
}
dialog.onclose=()=>{if(returnHash && !dialog.open) go(active)}
dialog.onclick=e=>{if(e.target===dialog && e.clientX<dialog.getBoundingClientRect().left) dialog.close()}
window.onhashchange=route
route()
$('#prev').onclick=()=>go(active-1)
$('#next').onclick=()=>go(active+1)
window.addEventListener('keydown',e=>{
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return
  const step={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key]
  if(step){e.preventDefault();go(active+step)}
})
let last=0,delta=0,locked=false
main.addEventListener('wheel',e=>{
  if(e.ctrlKey||dialog.open)return
  const now=performance.now()
  if(now-last>155){delta=0;locked=false}
  last=now
  delta+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode?32:1)
  if(!locked&&Math.abs(delta)>42){locked=true;go(active+Math.sign(delta))}
},{passive:true})
let start
main.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
main.addEventListener('touchend',e=>{
  if(!start)return
  const dx=start.clientX-e.changedTouches[0].clientX,dy=start.clientY-e.changedTouches[0].clientY
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))go(active+Math.sign(dx))
  start=null
})
