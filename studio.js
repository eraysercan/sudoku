// Extra modes share the original grid. Classic progress is parked during a side game.
window.studio=(()=>{
 const tr=(a,b)=>L==='tr'?a:b,read=k=>ls.get('sdk-'+k)||{},write=(k,x)=>ls.set('sdk-'+k,x)
 const el=(t,...kids)=>{const e=document.createElement(t);e.append(...kids);return e}
 const btn=(s,f,id)=>{const b=el('button',s);b.onclick=f;if(id)b.id=id;return b}
 const row=(...x)=>{const r=el('div',...x);r.className='stRow';return r}
 const card=(title,sub,fn,id)=>{const b=btn('',fn,id);b.className='choice';b.append(el('b',title),el('small',sub));return b}
 const dlg=el('dialog'),heading=el('h2'),content=el('main')
 dlg.id='studio';dlg.append(el('header',heading,btn('×',()=>dlg.close(),'stClose')),content);document.body.append(dlg)
 let cleanup=()=>{},resume=false
 const close=()=>{resume=false;dlg.close();$('#sh2').classList.remove('sh')}
 dlg.onclose=()=>{cleanup();if(resume)unpauseClock();resume=false}
 function screen(title,...kids){
  cleanup();cleanup=()=>{};heading.textContent=title;content.replaceChildren(...kids)
  if(!dlg.open)dlg.showModal()
  if(title!==tr('Modlar ve gelişim','Modes & progress')&&title!==tr('İpucu','Hint')){
   const back=btn('←',menu);back.setAttribute('aria-label',tr('Geri','Back'));heading.prepend(back,' ')
  }
  dlg.scrollTop=0
 }
 const names=()=>({journey:'Journey',world:tr('Dünya','World'),weekend:tr('Hafta sonu','Weekend'),custom:tr('Özel','Custom'),ghost:tr('Hayalet','Ghost'),practice:tr('Antrenman','Practice'),endless:tr('Sonsuz','Endless'),blind:tr('Kör Sudoku','Blind Sudoku'),rush:tr('Zaman saldırısı','Time attack'),one:tr('Tek hata','Sudden death'),scan:tr('Fotoğraftan','From photo')})
 const today=()=>dk(new Date()),month=()=>today().slice(0,7),prefs=()=>read('prefs')
 const stage=()=>S.mode==='endless'?' · '+S.stage:S.mode==='rush'?' · '+points():''
 const points=()=> (S.base||0)+S.v.filter((v,i)=>!S.puz[i]&&v===S.sol[i]).length
 const redraw=draw,refresh=info,newGame=start
 const disabled=()=>['sv','zn','sh','dy','fn'].forEach(k=>$('#'+k).disabled=!!S.mode)
 info=function(){
  refresh()
  if(S.mode)$('#info').textContent=fmt(S.t)+' · '+names()[S.mode]+stage()+(S.mode==='journey'?' '+S.stage+'/500':S.mode==='ghost'?' · '+points()+' / '+window.svLog.ghost(S.t):'')
 }
 draw=function(){
  redraw();disabled()
  if(S.mode){
   $('#bt').textContent=T(S.d)+' · '+names()[S.mode]+stage()
   $('#hi').disabled=true
   if(S.mode==='rush')$('#un').disabled=true
  }
  if(S.mode!=='rush')$('#un').disabled=false
  $('#nw').textContent=S.mode?tr('Klasiğe dön','Back to Classic'):T('Yeni oyun');if(S.mode==='blind'&&!S.done)cells.forEach((c,i)=>{if(!S.puz[i]&&S.v[i]&&S.v[i]===S.sol[i]&&Date.now()>=(S.visible?.[i]||0))c.classList.add('mask')})
 }
 const restore=()=>{
  const saved=ls.get('sdk-classic')
  localStorage.removeItem('sdk-classic')
  clockAnchor=null
  if(saved){S=saved;S.pz=!S.done;$('#df').value=S.d;draw();save()}
  if(!saved||saved.done)newGame($('#df').value,Date.now())
  $('#ov').classList.remove('sh')
 }
 start=function(...args){if(S?.mode)localStorage.removeItem('sdk-classic');newGame(...args)}
 function launch(mode,stage=1,photo=null,carry=null){
  if(!S.mode){pauseClock();if(S.done)localStorage.removeItem('sdk-classic');else write('classic',S)}
  close();$('#ov').classList.remove('sh')
  const level=photo?.level||(mode==='endless'?Object.keys(D)[Math.min(3,stage-1)]:mode==='rush'?'Kolay':$('#df').value)
  const seed=crypto.getRandomValues(new Uint32Array(1))[0],g=photo||gen(seed,level)
  clockAnchor=null
  S={mode,stage,seed,d:level,puz:g.puz,sol:g.sol,v:g.puz.slice(),n:Array(81).fill(0),h:[],mis:0,nt:false,sel:-1,hi:0,done:false,pz:false,surv:false,base:carry?.score||0,t:carry?.time??(mode==='rush'?300:0),fraction:carry?.fraction||0,clockStarted:false}
  if(carry)beginClock()
  draw();save()
 }
 function finish(win){
  if(S.done)return
  const m=S.mode
  if(win&&m==='rush'){launch(m,S.stage+1,null,{score:points(),time:S.t,fraction:S.fraction});return}
  clockAnchor=null;S.done=true;save();draw()
  window.svLog.finish(win);if(window.svLog.special(m,win))return;const a=read('progress')
  if(m==='rush')a.rush=Math.max(a.rush||0,points())
  if(m==='endless'&&win)a.endless=Math.max(a.endless||0,S.stage)
  write('progress',a);if(win)sfx.win();else sfx.lose()
  const msg=m==='rush'?points()+' '+tr('doğru','correct')+' · '+tr('Rekor','Best')+' '+a.rush:win?fmt(S.t):tr('Bir hata yaptın.','One mistake.')
  show(names()[m],msg,m==='endless'?tr('Sonraki tur','Next round'):tr('Yeniden dene','Retry'),()=>launch(m,m==='endless'?S.stage+1:1,m==='scan'?{sol:S.sol,puz:S.puz}:null))
  $('#o2').textContent=tr('Klasiğe dön','Back to Classic')
 }
 const oldSecond=$('#o2').onclick
 $('#o2').onclick=()=>{if(S.mode){restore();$('#o2').textContent=T('Yeni oyun')}else oldSecond()}
 const oldNew=$('#nw').onclick
 $('#nw').onclick=()=>{if(S.mode)restore();else oldNew()}
 const oldRS=rs
 rs=function(){oldRS();if(S.mode)$('#o2').textContent=tr('Klasiğe dön','Back to Classic');if(S.mode)$('#nw').textContent=tr('Klasiğe dön','Back to Classic');else $('#nw').textContent=T('Yeni oyun');entry.textContent=tr('Modlar','Modes')}
 function track(){
  if(!S)return
  const last=S.trace?.at(-1)?.[1]||S.puz.join(''),now=S.v.join('')
  if(last===now)return
  S.trace??=[];S.trace.push([S.t,now]);if(S.trace.length>450)S.trace.shift()
  for(let i=0;i<81;i++)if(+last[i]!==S.v[i]&&S.v[i]===S.sol[i]){
   cells[i].classList.add('entered')
   if(S.mode==='blind'){
    S.visible??={};S.visible[i]=Date.now()+3000;cells[i].classList.remove('mask')
    const current=S;setTimeout(()=>{if(S===current)draw()},3020)
   }
   const box=cells.map((_,j)=>j).filter(j=>Math.floor(i/27)===Math.floor(j/27)&&Math.floor(i%9/3)===Math.floor(j%9/3))
   if(box.every(j=>S.v[j]===S.sol[j]))for(const j of box){cells[j].classList.add('lit');setTimeout(()=>cells[j].classList.remove('lit'),750)}
  }
  write('replay',{puz:S.puz,sol:S.sol,trace:S.trace})
 }
 function protect(){
  const days=read('days'),shield=read('shields'),d=new Date()
  d.setDate(d.getDate()-1);const y=dk(d);d.setDate(d.getDate()-1)
  if(days[dk(d)]&&!days[y]&&!shield[y]&&!Object.keys(shield).some(k=>k.startsWith(y.slice(0,7)))){
   shield[y]=1;write('shields',shield)
  }
 }
 function stats(){
  const p=read('progress')
  if(p.day!==today()){p.day=today();p.daily=[0,0,0]}
  if(p.month!==month()){p.month=month();p.score=0;p.wins=0}
  p.log??=[];p.badges??={};return p
 }
 function won(){
  protect()
  const p=stats(),b=read('bd'),sec=S.surv?600-S.t:S.t
  p.wins++;p.score+=20
  const goals=[3,1,1]
  ;[1,S.hi===3,!S.mis].forEach((met,i)=>{
   if(met&&p.daily[i]<goals[i]&&++p.daily[i]===goals[i])p.score+=10
  })
  if(p.wins>=3)b.aurora=p.badges[p.month]=1
  if(p.wins>=10)b.dusk=p.badges[p.month]=2
  if(!S.mixedMode){p.log.push([today(),sec,S.d]);p.log=p.log.slice(-400)}
  write('bd',b);write('progress',p)
 }
 function progress(){
  const p=stats(),bar=el('progress'),levels=[0,60,180,360,700],idx=levels.filter(v=>p.score>=v).length-1
  const tiers=tr(['Bronz','Gümüş','Altın','Elmas','Usta'],['Bronze','Silver','Gold','Diamond','Master'])
  bar.max=levels[idx+1]||Math.max(700,p.score);bar.value=p.score
  const a=read('shields'),shield=Object.keys(a).find(x=>x.startsWith(month()))
  screen(tr('Gelişim','Progress'),row(el('b',p.month+' · '+tiers[idx]),el('b',p.score+' / '+bar.max+' XP')),bar,
   el('small',tr('Kişisel lig her ay yenilenir. Klasik zafer +20, günlük görev +10 lig XP.','Personal league resets monthly. Classic win +20, daily task +10 league XP.')),
   el('h3',tr('Günün görevleri','Daily missions')),
   ...tr(['3 klasik zafer','İpucusuz çöz','Hatasız çöz'],['3 Classic wins','No hints','No errors']).map((n,i)=>row(n,el('b',p.daily[i]+'/'+[3,1,1][i]))),
   el('small','🛡 '+(shield?tr('Seri korundu · ','Streak protected · ')+shield:tr('Ayda bir kaçırılan tek gün otomatik korunur.','One missed day protected automatically per month.'))),
   el('h3',tr('Sezon rozetleri','Season badges')),el('small',tr('3 zafer · Kutup ışığı   /   10 zafer · Alacakaranlık','3 wins · Aurora   /   10 wins · Dusk')),
   el('b',Object.entries(p.badges).map(([m,g])=>m+(g===2?' 🌙':' ✨')).join(' · ')||tr('Henüz rozet yok','No badges yet')),
   el('h3',tr('Son 7 gün · Ortalama süre','Last 7 days · Average time')))
  const chart=el('div');chart.className='chart'
  const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i-6);const rows=p.log.filter(x=>x[0]===dk(d));return [d.getDate(),rows.length?Math.round(rows.reduce((s,x)=>s+x[1],0)/rows.length):null]})
  const max=Math.max(1,...days.map(x=>x[1]))
  if(days.every(x=>x[1]===null)){
   chart.classList.add('empty')
   chart.append(el('small',tr('İlk klasik zaferinden sonra sürelerin burada görünecek.','Finish a Classic game to see your times here.')))
  }
  if(!chart.classList.contains('empty'))for(const [d,v] of days){const stick=el('i');stick.style.height=(v===null?1:4+v/max*83)+'px';chart.append(el('div',v===null?'–':fmt(v),stick,String(d)))}
  content.append(chart,row(tr('Sonsuz · Tur ','Endless · Round ')+(p.endless||0),tr('5 dk · Rekor ','5 min · Best ')+(p.rush||0)),el('small',tr('Klasik ve Hayatta Kalma · Bu güncellemeden sonraki sonuçlar','Classic and Survival · Results since this update')),btn(tr('Son oyunu izle','Replay last game'),replay,'replay'))
 }
 function replay(){
  const r=ls.get('sdk-replay')
  if(!r?.trace.length){screen(tr('Tekrar','Replay'),tr('Önce bir rakam gir.','Enter a digit first.'));return}
  const frames=[[0,r.puz.join('')],...r.trace],grid=el('div'),range=el('input'),out=el('b')
  grid.className='mini';range.type='range';range.min=0;range.max=frames.length-1;range.value=0
  const paint=()=>{const n=+range.value,[t,s]=frames[n]
   out.textContent=n+' / '+range.max+' · '+fmt(t)
   grid.replaceChildren(...[...s].map((v,i)=>{const c=el('span',+v?v:'');c.className=r.puz[i]?'given':+v&&+v!==r.sol[i]?'wrong':n&&frames[n-1][1][i]!==v?'now':'';return c}))
  }
  range.oninput=paint;let timer
  const play=btn('▶',()=>{if(timer){stop();return}if(range.value===range.max)range.value=0;play.textContent='Ⅱ';timer=setInterval(()=>{range.stepUp();paint();if(range.value===range.max)stop()},550)})
  function stop(){clearInterval(timer);timer=null;play.textContent='▶'}
  screen(tr('Son hamleler','Last moves'),grid,range,row(btn('−',()=>{range.stepDown();paint()}),out,play,btn('+',()=>{range.stepUp();paint()})))
  cleanup=stop;paint()
 }
 function hint(){
  if(S.pz||S.done||!S.hi||S.mode||!beginClock())return
  const g=S.v.map((v,i)=>v===S.sol[i]?v:0),opts=g.map((v,i)=>v?[]:[1,2,3,4,5,6,7,8,9].filter(k=>ok(g,i,k)))
  let i=opts.findIndex(x=>x.length===1),why=tr('Satır, sütun ve kutudaki diğer rakamları eleyince tek aday kalıyor.','Eliminating the row, column and box digits leaves one candidate.')
  if(i<0)outer:for(let j=0;j<81;j++)for(const v of opts[j]){
   const groups=[x=>x/9|0,x=>x%9,x=>3*Math.floor(x/27)+Math.floor(x%9/3)]
   for(let k=0;k<3;k++)if(!opts.some((o,x)=>x!==j&&groups[k](x)===groups[k](j)&&o.includes(v))){
    i=j;why=tr(['Bu satırda','Bu sütunda','Bu kutuda'],['In this row','In this column','In this box'])[k]+tr(' bu rakamın yerleşebileceği tek kare burası.',' this digit has only one possible position.');break outer
   }
  }
  if(i<0){i=g.indexOf(0);why=tr('Diğer adayların hiçbiri tam bir çözüme ulaşmıyor.','None of the other candidates leads to a complete solution.')}
  if(i<0)return
  const n=S.sol[i],r=1+Math.floor(i/9),c=1+i%9
  S.sel=i;draw()
  const refs=g.map((x,j)=>peer(i,j)&&x?x:0).filter(Boolean)
  const result=el('b',tr('Satır ','Row ')+r+tr(' · Sütun ',' · Column ')+c+' → '+n)
  S.hi--;save();draw()
  screen(tr('İpucu','Hint'),result,el('p',why),el('small',tr('Elendi · ','Excluded · ')+[...new Set(refs)].sort().join(', ')),el('small',tr('Adaylar · ','Candidates · ')+opts[i].join(', ')),
   btn(tr('Rakamı yerleştir','Place digit'),()=>{close();if(S.pz||S.done)return;const prev=S.nt;S.nt=false;put(n);S.nt=prev;save();draw()},'applyHint'))
 }
 $('#hi').onclick=hint
 const originalUndo=$('#un').onclick
 $('#un').onclick=()=>{if(S.mode!=='rush')originalUndo()}
 function apply(){
  const p=prefs()
  for(const k of ['left','access','focus'])document.body.classList.toggle(k,!!p[k])
  draw()
 }
 function settings(){
  const p=prefs(),toggle=(key,name)=>{const check=el('input');check.type='checkbox';check.checked=!!(p[key]??(key==='hide'));check.onchange=()=>{p[key]=check.checked;write('prefs',p);apply()};return row(el('label',check,' '+name))}
  const range=(key,name)=>{const r=el('input');r.type='range';r.value=p[key]??100;r.oninput=()=>{p[key]=+r.value;write('prefs',p)};r.onchange=()=>key==='volume'?sfx.ok():vib(50);return row(name,r)}
  const time=el('input');time.type='time';time.value=p.at||'19:00'
  const note=el('small',tr('Site açıkken çalışır. Kapalıyken hatırlatma için takvime ekle.','Works while open. For closed tabs add a calendar reminder.'))
  screen(tr('Oyun ayarları','Game settings'),
   toggle('hide',tr('Tamamlanan rakamları gizle','Hide completed digits')),toggle('left',tr('Sol el düzeni','Left-handed layout')),toggle('access',tr('Renk körlüğü için şekil ve çizgiler','Colour-blind shapes and outlines')),toggle('focus',tr('Odak modu','Focus mode')),
   btn(tr('Tam ekranı değiştir','Toggle fullscreen'),async()=>{close();try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{alert(tr('Tam ekran desteklenmiyor.','Fullscreen unavailable.'))}}),
   range('volume',tr('Ses','Volume')),range('vibration',tr('Titreşim','Vibration')),
   el('h3',tr('Günlük hatırlatma','Daily reminder')),time,note,
   btn(tr('Saati kaydet','Set reminder'),async()=>{if(!time.value)return;p.at=time.value;write('prefs',p);if('Notification' in window&&Notification.permission==='default')await Notification.requestPermission().catch(()=>{});note.textContent='✓ '+p.at+tr(' · Site açıkken',' · While open')}),
   btn(tr('Takvime ekle · .ics','Add to calendar · .ics'),()=>{
    if(!time.value)return
    const d=new Date();if(time.value<=d.toTimeString().slice(0,5))d.setDate(d.getDate()+1)
    const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SudoVivo//Daily//EN','BEGIN:VEVENT','UID:daily@sudovivo.local','DTSTAMP:'+stamp,'DTSTART:'+dk(d).replaceAll('-','')+'T'+time.value.replace(':','')+'00','DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:SudoVivo Sudoku','BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S','DESCRIPTION:Sudoku','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')
    const a=el('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='SudoVivo.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
   }),btn(tr('Site hatırlatmasını kapat','Disable site reminder'),()=>{delete p.at;write('prefs',p);note.textContent=tr('Kapalı','Off')}))
 }
 setInterval(()=>{
  const p=prefs()
  if(p.at!==new Date().toTimeString().slice(0,5)||p.sent===today())return
  p.sent=today();write('prefs',p)
  const text=tr('Günün Sudoku’su hazır!','Your daily Sudoku is ready!')
  $('#gt').textContent=text
  if('Notification'in window&&Notification.permission==='granted')try{new Notification('SudoVivo',{body:text})}catch{}
 },15000)
 function menu(){
  const desc={endless:tr('Kolaydan Uzmana, art arda turlar','Easy through Expert, then keep going'),blind:tr('Doğru girişler 3 saniye sonra gizlenir','Correct entries hide after 3 seconds'),rush:tr('5 dakika · En fazla doğru kare','5 minutes · Fill as many cells as possible'),one:tr('İlk yanlışta oyun biter','First error ends the game')}
  screen(tr('Modlar ve gelişim','Modes & progress'),
   ...(S.mode?[btn(tr('Klasik kaydıma dön','Restore Classic'),()=>{close();restore()})]:[]),
   card(tr('Keşfet','Explore'),'Journey · '+tr('Koç · Arşiv · Akademi','Coach · Archive · Academy'),svLog.home,'explore'),...Object.keys(desc).map(k=>card(names()[k],desc[k],()=>launch(k),'mode-'+k)),
   card(tr('Fotoğraftan Sudoku','Scan Sudoku'),tr('Kamera veya galeri · Cihazda işlenir','Camera or gallery · On device'),()=>scanBoard({tr,el,row,btn,screen,content,play:g=>launch('scan',1,g)}),'scan'),
   card(tr('Gelişim ve tekrar','Progress & replay'),tr('Görevler · Lig · Sezon · Grafik','Missions · League · Season · Chart'),progress,'progress'),
   card(tr('Oyun ayarları','Game settings'),tr('Odak · Ses · Erişim · Hatırlatıcı','Focus · Sound · Access · Reminder'),settings,'options'),
   btn(tr('Oyuncu merkezi','Player hub'),()=>$('#club').click()))
 }
 window.svLog=makeExplore({tr,el,row,btn,card,screen,content,launch,read,write,close,menu})
 const entry=btn('',menu,'studioEntry');$('#g1').append(entry);svLog.init()
 protect();apply();rs()
 return {finish,track,won,menu,launch}
})()

// Keep the original controls and their listeners when changing sections.
;(()=>{
 const id=k=>document.getElementById(k),root=id('sh2'),panel=root.querySelector('.cd')
 const make=(tag,cls,...nodes)=>{const e=document.createElement(tag);e.className=cls;e.append(...nodes);return e}
 const tr=(a,b)=>L==='tr'?a:b
 const tabs=make('div','svTabs'),panes=[],buttons=[]
 panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby','gr')
 id('mn').setAttribute('aria-controls','sh2')
 const row=(...keys)=>make('div','svRow',...keys.map(id))
 const jump=(name,target)=>{
  const b=make('button','jump');b.id=name;b.onclick=()=>{save();location.href='plus.html#'+target};return b
 }
 const design=jump('svLook','design'),showcase=jump('svTrophies','awards'),help=jump('svSupport','help')
 const level=make('label','level');level.htmlFor='df'
 const guide=panel.querySelector('details')
 const play=make('section','svPane',make('div','launch',make('div','levelRow',level,id('df')),id('nw')),row('dy','puzzles'),row('studioEntry','discover'),row('zn','sv'),row('fn','sh'))
 const summary=make('div','svTotals')
 const user=make('section','svPane',summary,id('club'),row('sa','bgb'),showcase,id('pf'))
 const settings=make('section','svPane',row('mu','lg'),design,make('details','pieces',make('summary','',id('h3')),id('tw')),id('ins'),guide,id('og'),id('gd'),help,id('sn'))
 const contentArea=make('div','svBody',play,user,settings)
 panel.replaceChildren(panel.querySelector('.hd'),tabs,contentArea)
 const change=i=>{
  if(i===1){
   const xp=Object.values(ls.get('sdk-rewards')||{}).reduce((a,b)=>a+Number(b),0)
   const statTile=(value,label)=>make('div','',make('strong','',String(value)),make('small','',label))
   summary.replaceChildren(statTile(xp,tr('Klasik XP','Classic XP')),statTile(dstreak(),tr('Günlük seri','Day streak')),statTile(stat().w||0,tr('Zafer','Wins')))
  }
  buttons.forEach((b,n)=>{b.setAttribute('aria-pressed',n===i);panes[n].hidden=i!==n})
  contentArea.scrollTop=0
 }
 ;[play,user,settings].forEach((pane,i)=>{
  const b=make('button','');b.id=['tabPlay','tabProfile','tabSettings'][i];pane.id=b.id+'Pane'
  b.setAttribute('aria-controls',pane.id);b.onclick=()=>change(i)
  tabs.append(b);buttons.push(b);panes.push(pane)
 })
 const labels=()=>{
  buttons[0].textContent=L==='tr'?'Oyna':T('Oyun');buttons[1].textContent=tr('Profil','Profile');buttons[2].textContent=T('Ayarlar')
  level.textContent=tr('Zorluk','Difficulty');id('puzzles').textContent=tr('Sudoku türleri','Sudoku variants')
  design.textContent=tr('Görünümü özelleştir','Appearance')
  showcase.textContent=tr('Başarı vitrini','Showcase');help.textContent=tr('Yardım merkezi','Help center')
  id('lg').setAttribute('aria-label',tr('Dil seç','Select language'))
  id('x2').setAttribute('aria-label',T('Kapat'))
 }
 labels();change(0);addEventListener('sdk-lang',labels)
 const paths={
 dy:'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16M9 15l2 2 4-4',
 puzzles:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 studioEntry:'M3 7h18M3 17h18M8 4v6m8 4v6',
 discover:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-3 5-5 3 3-5z',
 zn:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 sv:'M14 2 4 14h7l-1 8 10-12h-7z',
 fn:'M4 20l1-5L17 3l4 4L9 19zM14 6l4 4',
 sh:'M12 16V3m-5 5 5-5 5 5M4 13v8h16v-8',
 club:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 1 1 16 0',
 sa:'M5 20v-7m7 7V4m7 16V9',bgb:'M18 9a6 6 0 1 1-12 0 6 6 0 1 1 12 0M8 14l-1 8 5-3 5 3-1-8'
 }
 for(const [k,d] of Object.entries(paths)){
  id(k).style.setProperty('--glyph',`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='${d}'/%3E%3C/svg%3E")`)
  id(k).classList.add('withGlyph')
 }
 new MutationObserver(()=>{
  const visible=root.classList.contains('sh');id('mn').setAttribute('aria-expanded',visible)
  if(visible){change(0);buttons[0].focus({preventScroll:true})}
  else if(root.contains(document.activeElement))id('mn').focus({preventScroll:true})
 }).observe(root,{attributes:true,attributeFilter:['class']})
 document.addEventListener('keydown',e=>{
  if(!root.classList.contains('sh')||document.querySelector('dialog[open],#lgov.sh,#ov.sh,#shov.sh,#ob'))return
  if(e.key==='Escape'){e.preventDefault();id('x2').click()}
  if(e.key==='Tab'){
   const focus=[...panel.querySelectorAll('button,select,summary,a')].filter(x=>x.offsetWidth&&!x.disabled)
   if(e.shiftKey&&document.activeElement===focus[0]){e.preventDefault();focus.at(-1).focus()}
   else if(!e.shiftKey&&document.activeElement===focus.at(-1)){e.preventDefault();focus[0].focus()}
  }
 })
})()
