// Original monograms in a shared 120 x 76 box. The caption doubles as a skip button.
;(() => {
  const mark = document.querySelector('#monogram')
  const phrase = document.querySelector('#phrase')
  const toggle = document.querySelector('#rotate-brand')
  const name = 'Kenzhe Balguzhin'
  const path = (d,fill,stroke='none',width=0) =>
    `<path d="${d}" fill="${fill}" fill-rule="evenodd" stroke="${stroke}" stroke-width="${width}"/>`
  const line = (d,c,w=3) => path(d,'none',c,w)
  const group = (body,t) => `<g transform="${t}">${body}</g>`
  const type = (font,color,outline='none',width=0,weight=800) =>
    `<text x="60" y="62" text-anchor="middle" textLength="95" lengthAdjust="spacingAndGlyphs"
      style="font-family:${font};font-size:70px;font-weight:${weight};letter-spacing:-3px"
      paint-order="stroke" stroke="${outline}" stroke-width="${width}" fill="${color}">KB</text>`
  const ivory='#fff6db',black='#100e18',gold='#ffdb78',red='#ff4234'
  const pixel='M10 8H25V26H32V19H39V8H55V24H48V31H41V39H48V46H55V60H39V52H32V44H25V60H10ZM61 8H101V15H109V30H103V37H110V53H103V60H61ZM76 19V28H94V19ZM76 39V49H94V39Z'
  const racing='M18 12H36L32 31 52 12H74L44 38 62 64H40L29 46 25 64H7ZM77 12H110L117 21 114 34 106 38 111 44 108 56 97 64H65ZM90 24L88 32H99L101 24ZM85 43L83 52H95L97 43Z'
  const rune='M15 65V11M51 9L15 39 52 67M66 68V9L101 24 66 39 106 50 66 68'
  const slab='M12 12H30V31L45 12H64L43 37 64 64H44L30 45V64H12ZM65 12H99L110 21V32L104 38 111 44V55L100 64H65ZM81 23V32H94V23ZM81 43V53H95V43Z'
  const stone=group(path(pixel,'#574c48',black,6),'translate(0 9)')+
    group(path(pixel,'#887e75',black,4),'translate(0 5)')+path(pixel,'#ded8ca',black,4)+
    line('M13 11H23M64 11H99M42 11H52M78 36H99','#fffbea',3)+
    line('M16 8L20 15 16 19M68 58L72 50 68 44M88 8L85 14 91 17M45 46L49 49M14 34H20M98 43V50','#807571',2)
  const serif='Georgia,Times New Roman,serif'
  const orbit='<g fill="none" stroke="#fdcf67" stroke-width="1.8"><circle cx="60" cy="30" r="25"/><circle cx="49" cy="45" r="24"/><circle cx="71" cy="45" r="24"/></g>'
  const styles = [
    ['Blocks','Keep Building!','splash','#ffed45',stone],
    ['Space opera','Kyber Beam','stars',gold,
      path(slab,black,'#ffe064',3)+line('M1 12H26M96 64H119','#ffe064',3)],
    ['Elven','Knightly Blade','scroll',gold,
      type(serif,'#ffe3a0','#553317',2,400)+line('M5 68Q38 59 60 69Q82 59 115 68M60 4V14',gold,2)],
    ['Desert planet','Kinetic Breeze','air','#ffcf8a',
      line('M12 65V12M53 12L21 38 53 65M67 65V12H88C110 12 110 38 88 38H67M88 38C113 38 113 65 88 65H67',ivory,4)+path('M56 34H63V41H56Z','#ff9036')],
    ['Street',name,'bubble','#aaffbb',
      group(type('Barlow','white',black,13)+type('Barlow','white','#ddd',2),'translate(6 -1) skewX(-9)')],
    ['Frontier','Kickin’ Boots','poster','#ffb485',
      path('M5 8H114V68H5Z','#90141c')+type(serif,ivory,black,3)+
      line('M8 29L53 27M65 48L103 46M20 53H46M85 19L112 17','#90141c',1.7)],
    ['Ancients','Killing Blow','rune','#ffae78',
      path('M6 6L112 11 107 72 10 66Z','#ae2e18')+group(line(rune,ivory,8),'translate(11 8) scale(.82)')+path('M49 33L55 27 60 36 55 42Z',gold)],
    ['Tactical','Kevlar Bought','code','#9ae5ff',
      path(racing,'#f6fbff')+line('M0 38H16M9 30V46M99 7H117V13M114 57V69H101','#ffa642',3)],
    ['Battleground','Knockout Bonus','tag','#ffca52',
      line('M9 6H113V69H9Z','#ffb52d',6)+group(type('Barlow','#ffc755'),'translate(12 4) scale(.8 .86)')+line('M46 10V65M85 10V65','#36251a',2)],
    ['Golden order',name,'scroll','#ffe9ab',orbit+type(serif,ivory,'#2d180d',3,400)],
    ['Arcade','Keyboard Brawler','splash','#9cf9ff',
      group(path(pixel,'#fa388f'),'translate(5 6)')+path(pixel,'#61fff5',black,3)],
    ['Speedway','Kick Boost','speed','#dfff51',
      path(racing,'#e6ff4a',black,1.5)+line('M1 16H14M3 24H12M3 32H10','#fff',3)],
    ['Noir','Kitchen Bandit','bubble','#fff6db',
      path('M3 10L116 4 112 65 9 72Z',ivory)+group(type(serif,black),'rotate(-4 60 38) translate(6 2) scale(.87 .89)')],
    ['Neon','Karaoke Battle','neon','#ffacff',
      line(rune,'#f047d7',10)+line(rune,'#ffe4fa',3)],
    ['Signature',name,'plain',ivory,
      type(serif,ivory,'none',0,400).replace('font-family','font-style:italic;font-family')+line('M8 70Q35 61 109 66',gold,2)],
    ['Blueprint','Kit Bash','code','#a4f6ff',
      line('M4 9H116M4 65H116M16 2V74M104 2V74','#68bfdc',1)+line(rune,'#ceffff',4)],
    ['Comic','Ka Boom!','bubble','#ffda36',
      path('M0 26L23 25 15 3 45 14 60 0 72 15 105 3 98 20 120 20 108 42 119 63 94 60 92 76 60 65 25 75 24 61 2 69 12 45Z',red,black,3)+group(type('Barlow','#ffea4d',black,7),'rotate(-6 60 38) translate(12 4) scale(.8 .84)')],
    ['Glitch','Kernel Breach','code','#67ffd6',
      group(path(slab,'#ff2262'),'translate(-5 2)')+group(path(slab,'#00eaff'),'translate(5 -2)')+path(slab,ivory)+line('M3 23H66M50 47H118',black,3)],
    ['Runestone','Knight Bound','rune','#ffcd82',
      line(rune,ivory,6)+path('M54 33L60 18 66 33 60 47Z',gold)+line('M8 6L22 14M8 70L22 61',gold,3)],
    ['Original',name,'plain',ivory,'<image href="media/kb-lines.svg" width="120" height="76"/>']
  ]
  let index=0, timer
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let paused=motion.matches
  function schedule(){
    clearTimeout(timer)
    if(!paused && !document.hidden) timer=setTimeout(next,7000)
    toggle.setAttribute('aria-label',paused?'Play logo rotation':'Pause logo rotation')
    toggle.title=toggle.getAttribute('aria-label')
    toggle.classList.toggle('paused',paused)
  }
  function render(){
    const [theme,caption,style,color,art]=styles[index]
    mark.innerHTML=art
    phrase.textContent=caption
    phrase.dataset.style=style
    phrase.style.setProperty('--ink',color)
    phrase.title=theme+' · Next logo'
    phrase.setAttribute('aria-label',caption+'. Show next logo')
    if(!motion.matches){
      mark.animate([{opacity:.1,transform:'translateY(4px) scale(.93)'},{opacity:1,transform:'none'}],{duration:240})
      phrase.animate([{opacity:0},{opacity:1}],{duration:320})
    }
    schedule()
  }
  function next(){index=(index+1)%styles.length;render()}
  phrase.onclick=next
  toggle.onclick=()=>{paused=!paused;schedule()}
  document.addEventListener('visibilitychange',schedule)
  motion.addEventListener('change',()=>{paused=motion.matches;schedule()})
  render()
})()
