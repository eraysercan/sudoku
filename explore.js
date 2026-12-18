window.makeExplore=({tr,el,row,btn,card,screen,content,launch,read,write,close,menu})=>{
 const day=()=>dk(new Date()),utc=()=>Math.floor(Date.now()/86400000)
 const levels=['Kolay','Orta','Zor','Uzman'],themes=['jade','sand','berry','ice','orbit']
 const title=()=>tr('Keşfet','Explore')
 const tip=(a,b)=>{const e=el('div',el('strong',a),el('small',b));e.className='tip';return e}
 const choice=(a,b,f,id)=>card(a,b,f,id)
 const list=k=>ls.get('sdk-'+k)||[]
 function life(){
  const db=read('life'),date=day()
  db[date]??={sec:0,hits:0,miss:0,wins:0,rounds:0,hours:{},errors:Array(10).fill(0)}
  return [db,db[date]]
 }
 function seconds(n){const [db,d]=life();d.sec+=n;write('life',db)}
 function move(i,n,good){
  const [db,d]=life(),hr=new Date().getHours()
  const a=d.hours[hr]??=[0,0];a[1]++
  if(good){a[0]++;d.hits++}
  else{
   d.miss++;d.errors[n]++
   const drills=list('drills')
   drills.unshift({i,n,p:S.v.map((v,j)=>j!==i&&v===S.sol[j]?v:0),s:S.sol})
   write('drills',drills.slice(0,20))
  }
  write('life',db)
 }
 function finish(win){if(win)window.svConnect?.metric('win')
  if(win){const t=read('tallies');for(const [k,ok] of [['clean',!S.mis],['solo',!S.mode&&S.hi===3],['survival',S.surv]])if(ok)t[k]=(t[k]||0)+1;write('tallies',t)}
  const [db,d]=life();d.rounds++;if(win)d.wins++;write('life',db)
  const a=list('library'),grid=S.puz.join(''),item={grid,level:S.d,at:Date.now(),win,t:S.surv?600-S.t:S.mode==='rush'?300-S.t:S.t,err:S.mis,mode:S.mode||'Classic'}
  a.unshift(item);write('library',a.filter((x,i)=>i<150||x.fav))
  if(win&&!S.mode&&!S.surv&&!S.mixedMode&&S.hi===3&&S.trace?.length){
   const best=ls.get('sdk-ghost')
   if(!best||S.t<best.t)write('ghost',{...item,times:S.trace.map(([t,s])=>[t,[...s].filter((v,i)=>!S.puz[i]&&+v===S.sol[i]).length])})
  }
 }
 function ghost(t){return (read('ghost').times||[]).filter(x=>x[0]<=t).at(-1)?.[1]||0}
 function boardFor(level){const d=levels[Math.min(3,Math.floor((level-1)/125))];return {...gen(561100+level,d),level:d}}
 function startJourney(n){launch('journey',n,boardFor(n))}
 function journey(page){
  const done=read('path').done||0
  if(page==null)page=Math.min(19,Math.floor(done/25))
  const map=el('div');map.className='map'
  for(let i=1;i<=25;i++){
   const n=page*25+i,b=btn(String(n),()=>startJourney(n),'level'+n)
   b.disabled=n>done+1;b.className=n<=done?'complete':n===done+1?'current':''
   map.append(b)
  }
  const bar=el('progress');bar.max=500;bar.value=done
  screen('Sudoku Journey',tip(done+' / 500','🏅 '+Math.floor(done/25)+' / 20 · '+tr('Temalar','Themes')+' '+Math.floor(done/100)+' / 5'),bar,
   row(btn('‹',()=>journey((page+19)%20)),el('b',tr('Bölüm ','Chapter ')+(page+1)+' · '+T(levels[Math.floor(page/5)])),btn('›',()=>journey((page+1)%20))),map,
   el('small',tr('Her 25 seviyede bir bölüm madalyası, her 100 seviyede özel tema.','Earn a chapter medal every 25 levels and a theme every 100.')),
   el('div',Array.from({length:Math.floor(done/25)},(_,i)=>'🏅 '+(i+1)*25).join('  ')))
 }
 function special(m,win){
  if(!['journey','world','weekend','ghost','practice','custom'].includes(m))return false
  let note=fmt(S.t)
  if(m==='journey'&&win){
   const p=read('path')
   if(S.stage===(p.done||0)+1){
    p.done=S.stage;write('path',p)
    if(p.done%25===0)note+=' · 🏅 '+p.done
    if(p.done%100===0){
     const b=read('bd'),key=themes[p.done/100-1];b[key]=day();write('bd',b);note+=' · '+tr('Tema açıldı','Theme unlocked')
    }
   }
  }
  if(m==='ghost')note+=' · '+tr('Rekor','Best')+' '+fmt(read('ghost').t)
  sfx.win()
  const next=m==='journey'&&S.stage<500
  show(tr('Tamamlandı','Complete'),note,next?tr('Sonraki seviye','Next level'):tr('Tekrar oyna','Play again'),()=>next?startJourney(S.stage+1):launch(m,S.stage,{puz:S.puz,sol:S.sol,level:S.d}))
  $('#o2').textContent=tr('Klasiğe dön','Return to Classic')
  return true
 }
 function summary(prefix){
  const rows=Object.entries(read('life')).filter(([k])=>k.startsWith(prefix)).map(x=>x[1])
  const sum=k=>rows.reduce((s,r)=>s+r[k],0),hits=sum('hits'),count=hits+sum('miss')
  const hours=Array.from({length:24},(_,i)=>{const a=rows.map(x=>x.hours[i]||[0,0]);return [i,a.reduce((s,r)=>s+r[0],0),a.reduce((s,r)=>s+r[1],0)]})
  const peak=hours.filter(h=>h[2]>=5).sort((a,b)=>b[1]/b[2]-a[1]/a[2]||b[2]-a[2])[0]
  const wrong=Array.from({length:9},(_,i)=>[i+1,rows.reduce((s,r)=>s+r.errors[i+1],0)]).sort((a,b)=>b[1]-a[1])[0]
  return {wins:sum('wins'),rounds:sum('rounds'),seconds:sum('sec'),accuracy:count?Math.round(hits/count*100):null,peak:peak?String(peak[0]).padStart(2,'0')+':00':'–',wrong}
 }
 const duration=t=>Math.floor(t/3600)+'h '+Math.floor(t%3600/60)+'m '+t%60+'s'
 function report(prefix=day().slice(0,7)){
  const r=summary(prefix),year=day().slice(0,4),label=prefix.length===4?'SudoVivo Wrapped · '+prefix:prefix||tr('Tüm zamanlar','All time')
  const data=[[String(r.wins),tr('Zafer','Wins')],[duration(r.seconds),tr('Oyun süresi','Playing time')],[r.accuracy===null?'–':r.accuracy+'%',tr('Doğruluk','Accuracy')],[r.peak,tr('En isabetli saat','Most accurate hour')]]
  screen(tr('Raporlar','Reports'),row(btn(tr('Tümü','All'),()=>report('')),btn(tr('Ay','Month'),()=>report()),btn('Wrapped',()=>report(year),'wrapped')),el('h3',label),...data.map(x=>row(x[1],el('b',x[0]))),
   el('small',tr('Bu güncellemeden itibaren ana tahtadaki oyunlar. Saat karşılaştırması için en az 5 giriş gerekir.','Main board since this update. At least five entries per hour to compare.')),
   btn(tr('Başarı kartı indir · PNG','Download card · PNG'),()=>{
    const c=el('canvas');c.width=1080;c.height=1200;const g=c.getContext('2d'),css=getComputedStyle(document.documentElement)
    g.fillStyle=css.getPropertyValue('--bg');g.fillRect(0,0,1080,1200)
    g.fillStyle=css.getPropertyValue('--acc');g.font='bold 76px sans-serif';g.fillText('SudoVivo  /  Sudoku',72,145)
    g.fillStyle=css.getPropertyValue('--ink');g.font='42px sans-serif';g.fillText(label,72,230)
    data.forEach(([v,l],i)=>{g.font='40px sans-serif';g.fillText(l,72,380+i*200);g.font='bold 70px sans-serif';g.fillText(v,72,460+i*200)})
    const a=el('a');a.download='SudoVivo.png';a.href=c.toDataURL();a.click()
   },'cardPNG'))
  for(const k of [...new Set(Object.keys(read('life')).map(x=>x.slice(0,7)))].sort().reverse().slice(0,24))content.append(btn(k,()=>report(k)))
 }
 function coach(){
  const r=summary(''),recent=list('library').filter(x=>x.mode==='Classic').slice(0,5)
  let k=Math.max(0,levels.indexOf(recent[0]?.level||S.d))
  if(recent.length>=3){
   const clean=recent.filter(x=>x.win&&x.err===0).length
   if(clean>=3)k=Math.min(3,k+1)
   else if(recent.filter(x=>!x.win||x.err>=2).length>=2)k=Math.max(0,k-1)
  }
  const drills=list('drills')
  screen(tr('Sudoku koçu','Sudoku coach'),tip(T(levels[k]),tr('Öneri · Son beş klasik turdaki hata ve zaferlerine göre','Suggested from wins and errors in your last five Classic games')),
   btn(tr('Önerilen oyunu başlat','Play this difficulty'),()=>{close();$('#df').value=levels[k];start(levels[k],Date.now())},'adaptive'),
   el('p',r.wrong[1]?tr('En sık yanlış girdiğin rakam ','Your most frequent incorrect entry is ')+r.wrong.join(' × '):tr('Henüz hata kaydı yok.','No mistakes yet.')),
   el('small',tr('Hatalı karelerden tekrar çalış.','Practise the cells you missed.')))
  for(const [j,d] of drills.entries())content.append(btn('#'+(j+1)+' · '+tr('Satır ','Row ')+(1+(d.i/9|0))+' / '+tr('Sütun ','Column ')+(1+d.i%9),()=>{
   const g=el('div'),keys=el('div'),msg=el('b',tr('İşaretli kareye hangi rakam gelir?','Which digit fits the marked cell?'))
   g.className='mini';keys.className='keys'
   d.p.forEach((v,i)=>{const cell=el('span',v||'');if(i===d.i)cell.className='now';g.append(cell)})
   for(let n=1;n<=9;n++)keys.append(btn(String(n),()=>{
    if(d.s[d.i]===n){msg.textContent='✓ '+n;g.children[d.i].textContent=n;keys.replaceChildren();drills.splice(j,1);write('drills',drills)}
    else msg.textContent=tr('Satırı, sütunu ve kutuyu tekrar kontrol et.','Check row, column and box again.')
   }))
   screen(tr('Hata antrenmanı','Mistake practice'),msg,g,keys,btn(tr('Koça dön','Back to coach'),coach))
  }))
 }
 function academy(type=0){
  const labels=['Naked Pair','X-Wing','Swordfish'],grid=el('div'),msg=el('small')
  grid.className='mini'
  const sources=[[0,1],[1,7,37,43],[1,4,31,34,55,61]][type]
  const targets=[[2,5],[19,70],[10,40,79]][type],remaining=new Set(targets)
  const explain=tr(['İlk satırdaki iki işaretli kare yalnızca 2 ve 7 olabilir. Aynı satırdaki diğer 7 adaylarını ele.','1 ve 5. satırda 7 yalnızca 2 ve 8. sütunlara sığar. Bu iki sütundaki diğer 7 adaylarını ele.','1, 4 ve 7. satırlardaki 7 adayları yalnızca 2, 5 ve 8. sütunlarda. Bu sütunların diğer satırlarındaki 7 adaylarını ele.'],['Two marked cells in row 1 can only be 2 or 7. Eliminate other 7s in that row.','In rows 1 and 5 the 7s are confined to columns 2 and 8. Remove other 7s in those columns.','Rows 1, 4 and 7 confine their 7s to columns 2, 5 and 8. Remove 7s in those columns outside those rows.'])[type]
  for(let i=0;i<81;i++){
   const source=sources.includes(i),target=remaining.has(i),v=source&&!type?'27':source||target||[21,50,72].includes(i)?'7':''
   const b=btn(v,()=>{if(!remaining.delete(i)){msg.textContent=tr('Bu aday korunmalı.','Keep this candidate.');return}
    b.className='removed';b.disabled=true;msg.textContent=remaining.size?'✓ '+remaining.size:tr('✓ Teknik tamamlandı','✓ Technique complete')})
   if(source)b.className='source';if(!v)b.disabled=true;grid.append(b)
  }
  screen(tr('Teknik akademisi','Academy'),row(...labels.map((l,i)=>btn(l,()=>academy(i)))),el('b',labels[type]),el('small',explain),grid,msg)
 }
 function solve(text){
  if(!/^[0-9]{81}$/.test(text))return null
  const puz=Array.from(text,Number),g=puz.slice()
  if(!g.includes(0)||g.filter(Boolean).length<17)return null
  for(const [i,v] of g.entries())if(v){g[i]=0;if(!ok(g,i,v))return null;g[i]=v}
  let sol,found=0,budget=50000
  function visit(){
   if(--budget<0)return
   let best,options
   for(let i=0;i<81;i++)if(!g[i]){
    const ns=[1,2,3,4,5,6,7,8,9].filter(n=>ok(g,i,n))
    if(!ns.length)return
    if(!options||ns.length<options.length){best=i;options=ns}
   }
   if(!options){found++;sol=g.slice();return}
   for(const n of options){g[best]=n;visit();g[best]=0;if(found>1||budget<0)return}
  }
  visit();return found===1&&budget>=0?{puz,sol,level:'Orta'}:null
 }
 function share(text){
  const url=location.href.split('#')[0]+'#grid-'+text
  if(navigator.share)navigator.share({title:'SudoVivo Sudoku',url}).catch(()=>prompt('Sudoku',url))
  else prompt(tr('Arkadaşına gönder','Send to a friend'),url)
 }
 function favorite(grid,level){
  const a=list('library'),x=a.find(y=>y.grid===grid)
  if(x)x.fav=true;else a.unshift({grid,level,at:Date.now(),fav:true,mode:'★'})
  write('library',a)
 }
 function editor(initial=''){
  const grid=el('div'),msg=el('small',tr('Başlangıç rakamlarını gir. Her bulmacada tek çözüm aranır.','Enter clues. Each puzzle must have exactly one solution.'))
  grid.className='mini'
  for(let i=0;i<81;i++){
   const x=el('input');x.inputMode='numeric';x.value=+initial[i]?initial[i]:'';x.setAttribute('aria-label',String(i+1))
   x.oninput=()=>{x.value=x.value.replace(/[^1-9]/g,'').slice(-1)}
   grid.append(x)
  }
  function check(fn){
   const text=Array.from(grid.children,x=>x.value||'0').join(''),g=solve(text)
   if(!g){msg.textContent=tr('Tek çözüm doğrulanamadı. En az 17 rakam gir ve çakışmaları kontrol et.','No unique solution verified. Check conflicts and use 17+ clues.');return}
   msg.textContent=tr('✓ Tek çözüm','✓ Unique solution');fn(g,text)
  }
  screen(tr('Bulmaca oluştur','Puzzle maker'),msg,grid,row(btn(tr('Örnek','Example'),()=>editor(gen(Date.now(),'Orta').puz.join(''))),btn(tr('Temizle','Clear'),()=>editor())),
   row(btn(tr('Oyna','Play'),()=>check(g=>launch('custom',1,g)),'playGrid'),btn('★',()=>check((g,s)=>{favorite(s,g.level);msg.textContent='★'})),btn(tr('Gönder','Send'),()=>check((g,s)=>share(s)))))
 }
 function archive(stars=false){
  const a=list('library')
  screen(tr('Arşiv','Archive'),row(btn(tr('Geçmiş','History'),()=>archive()),btn('★ '+tr('Favoriler','Favorites'),()=>archive(true))),
   btn(tr('Mevcut tahtayı favorilere ekle','Favourite current board'),()=>{favorite(S.puz.join(''),S.d);archive(true)}))
  for(const x of a.filter(x=>!stars||x.fav)){
   const item=el('div',el('small',new Date(x.at).toLocaleDateString()+' · '+x.mode+' · '+(x.t!=null?fmt(x.t):'')+(x.win?' ✓':'')),
    row(btn(x.fav?'★':'☆',()=>{x.fav=!x.fav;write('library',a);archive(stars)}),btn(tr('Aç','Open'),()=>editor(x.grid)),btn(tr('Paylaş','Share'),()=>share(x.grid))))
   item.className='listItem';content.append(item)
  }
 }
 function look(){
  const p=read('style')
  const change=()=>{write('style',p);paintType()}
  const font=el('select')
  for(const n of ['SudoVivo','Georgia','Mono','System'])font.append(el('option',n))
  font.selectedIndex=p.font||0;font.onchange=()=>{p.font=font.selectedIndex;change()}
  function slider(k,lo,hi,v){const s=el('input');s.type='range';s.min=lo;s.max=hi;s.value=p[k]||v;s.oninput=()=>{p[k]=+s.value;change()};return s}
  const skip=el('input');skip.type='checkbox';skip.checked=!!p.skip;skip.onchange=()=>{p.skip=skip.checked;change()}
  const demo=el('b','1 2 3 4 5 6 7 8 9');demo.style.cssText='font-family:var(--digits);font-size:calc(38px * var(--digitScale));text-align:center'
  screen(tr('Görünüm','Appearance'),demo,row(tr('Rakam tipi','Digits'),font),row(tr('Rakam boyutu','Digit size'),slider('size',42,72,58)),row(tr('Metin boyutu','Text size'),slider('text',90,120,100)),el('label',skip,tr(' Açılış ekranını kapat',' Skip intro')),row(btn('OLED',()=>{setTheme('oled');rs()}),btn(tr('Saatle değiştir','Day/night'),()=>{setTheme('clock');rs()})))
 }
 function home(){
  const best=ls.get('sdk-ghost'),date=utc(),weekend=[0,6].includes(new Date().getUTCDay())
  screen(title(),choice('Sudoku Journey',((read('path').done||0))+' / 500',()=>journey(),'journey'),
   choice(tr('Dünya bulmacası','World puzzle'),'UTC · '+new Date().toISOString().slice(0,10),()=>launch('world',1,{...gen(date+760000,'Orta'),level:'Orta'}),'world'),
   choice(tr('Hafta sonu','Weekend'),weekend?tr('Zor · UTC','Hard · UTC'):tr('Cumartesi ve pazar UTC','Saturday and Sunday UTC'),()=>launch('weekend',1,{...gen(Math.floor((date+3)/7)+920000,'Zor'),level:'Zor'}),'weekend'),
   choice(tr('Hayalet rakip','Ghost race'),best?fmt(best.t)+' · '+tr('Sen / Rekorun','You / Best pace'):tr('İpucusuz klasik zafer gerekli','Win Classic without hints'),()=>{const g=solve(best.grid);if(g)launch('ghost',1,{...g,level:best.level})},'ghost'),
   choice(tr('Sudoku koçu','Sudoku coach'),tr('Zorluk önerisi ve hata antrenmanı','Adaptive difficulty and practice'),coach,'coach'),
   choice(tr('Teknik akademisi','Academy'),'Naked Pair · X-Wing · Swordfish',()=>academy(),'academy'),
   btn(tr('Bulmaca oluştur','Puzzle maker'),()=>editor(),'maker'),btn(tr('Arşiv ve favoriler','Archive & favourites'),()=>archive(),'archive'),btn(tr('İstatistikler ve Wrapped','Statistics & Wrapped'),()=>report(),'reports'),btn(tr('Görünüm ve açılış','Appearance & intro'),look,'look'),
   btn(tr('Hata bildir ↗','Report a bug ↗'),()=>{if(confirm(tr('GitHub herkese açık. Kişisel bilgi ve kod paylaşma.','GitHub is public. Never post private details or codes.')))window.open('https://github.com/eraysercan/sudoku/issues/new?title=Sudoku&body='+encodeURIComponent(tr('Adımlar / Beklenen / Gerçekleşen','Steps / Expected / Actual')),'_blank','noopener,noreferrer')}))
  $('#weekend').disabled=!weekend;$('#ghost').disabled=!best
 }
 function init(){
  const item=btn('',home,'discover');$('#g1').append(item)
  const flag=el('small');flag.id='netFlag';$('#gr').after(flag)
  function status(){flag.textContent=navigator.onLine?tr('Çevrimiçi','Online'):tr('Çevrimdışı','Offline');item.textContent=title()}
  for(const k of ['online','offline','sdk-lang'])addEventListener(k,status);status()
  function invitation(){
   const grid=location.hash.slice(6)
   if(!location.hash.startsWith('#grid-'))return
   history.replaceState(null,'',location.pathname+location.search)
   if(/^[0-9]{81}$/.test(grid))setTimeout(()=>{pauseClock();editor(grid)},0)
   else setTimeout(()=>screen(title(),tr('Bağlantı geçersiz.','Invalid puzzle link.')),0)
  }
  addEventListener('hashchange',invitation);invitation()
  if(navigator.serviceWorker?.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>{
   const b=btn(tr('Güncelleme hazır · Yenile','Update ready · Reload'),()=>{pauseClock();location.reload()});$('#hd').after(b)
  },{once:true})
 }
 return {init,home,move,seconds,finish,special,ghost,boardFor,solve}
}
