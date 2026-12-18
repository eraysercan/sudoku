(()=>{
 const settings=()=>{try{return JSON.parse(localStorage.getItem('sdk-style'))||{}}catch{return {}}}
 window.paintType=()=>{
  const p=settings(),r=document.documentElement.style
  r.setProperty('--digits',['inherit','Georgia,serif','monospace','system-ui'][p.font||0])
  r.setProperty('--digitScale',String((p.size||58)/100))
  r.setProperty('--reading',(p.text||100)+'%')
 }
 paintType()
 if(!document.getElementById('b')||location.hash||settings().skip||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 try{if(sessionStorage.getItem('sv-welcome'))return;sessionStorage.setItem('sv-welcome','1')}catch{}
 const box=document.createElement('section');box.id='svIntro'
 box.innerHTML='<main><div class="sigil" aria-hidden="true">'+['','8','','4','','9','','2',''].map((n,i)=>'<i style="--step:'+i+'">'+n+'</i>').join('')+'</div><strong>Sudo<span>Vivo</span></strong><small>SUDOKU</small></main><footer>by eraysercan</footer><button>'+TT('Atla','Skip')+' ›</button>'
 const dismiss=()=>{box.remove();document.removeEventListener('keydown',key,true)}
 function key(e){if(!box.isConnected)return;e.preventDefault();e.stopImmediatePropagation();dismiss()}
 box.onclick=dismiss;document.body.append(box)
 document.addEventListener('keydown',key,true);setTimeout(dismiss,2180)
})()
