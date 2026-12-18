(()=>{
const mount=document.getElementById('plus'),V=Variants,T=window.TT,C=PLUS_CONFIG
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const put=(k,v)=>{if(window.svCleared)return;try{localStorage.setItem(k,JSON.stringify(v))}catch{notice(T('Kaydetme başarısız','Storage unavailable'))}}
function el(tag,...kids){const n=document.createElement(tag);n.append(...kids);return n}
function box(cls,...kids){const n=el('div',...kids);n.className=cls;return n}
function link(label,url){const a=el('a',label);a.href=url;return a}
function btn(label,fn,cls=''){const b=el('button',label);b.onclick=fn;b.className=cls;return b}
const modes={mini:'Mini 4×4',six:'Mini 6×6',killer:'Killer 9×9',hex:'Sudoku 16×16'}
Object.assign(modes,{samurai:'Samurai',diagonal:T('Çapraz','Diagonal'),jigsaw:'Jigsaw',thermo:'Thermo',knight:'Anti-Knight',fog:T('Sis','Fog of War'),giant:'25×25'})
const rules={
 samurai:T('Beş tablo, dört ortak kutu. Her 9×9 kendi içinde çözülür.','Five boards share four boxes. Solve every 9×9.'),
 diagonal:T('İki çaprazda da rakamları tekrarlama.','Both diagonals must contain 1–9.'),
 jigsaw:T('Kalın çizgili her bölgede 1–9 birer kez yer alır.','Use 1–9 once per outlined region.'),
 thermo:T('Rakamlar yuvarlak uçtan itibaren artar.','Digits increase from each round bulb.'),
 knight:T('At hamlesiyle ulaşılan karelerde aynı rakam olamaz.','Identical digits cannot be a knight move apart.'),
 fog:T('Doğru rakam yazınca komşu karelerdeki sis açılır.','Correct entries clear adjacent fog.'),
 giant:T('Her satır, sütun ve 5×5 kutuda 1–9 ve A–P kullan.','Use 1–9 and A–P in every row, column and 5×5 box.')
}
const symbols=' 123456789ABCDEFGHIJKLMNOP'
const time=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':')
const day=()=>new Date().toISOString().slice(0,10)
const info=box('tag');info.setAttribute('role','status')
function notice(s){info.textContent=s}
const data=get('sdk-plus-1',{results:[],days:[],xp:0,skin:0})
const save=()=>put('sdk-plus-1',data)
const profile=()=>get('sdk-prof',{}).n||T('Oyuncu','Player')
const titles=()=>[T('Oyunlar','Games'),T('İstatistikler','Statistics'),T('Kitaplık','Library')]
function go(hash){if(location.hash==='#'+hash)render();else location.hash=hash}
function back(title){return box('top',btn('← '+titles()[0],()=>go('home')),el('h1',title))}
const seed=()=>crypto.getRandomValues(new Uint32Array(1))[0]
const route=(mode,s)=>'game/'+mode+'/'+s
let stop=()=>{}
function brand(){
 const word=el('span','Sudo',el('span','Vivo'))
 word.className='sv-word';word.children[0].className='sv-accent'
 const tag=el('span','Sudoku');tag.className='sv-label'
 const title=el('h1',word,tag);title.className='sv-brand'
 title.setAttribute('aria-label','SudoVivo Sudoku')
 return title
}
function home(){
 const tile=(a,b,h)=>{const x=btn('',()=>go(h));x.replaceChildren(el('b',a),el('small',b));return x}
 const daily=V.event('day'),week=V.event('week'),last=get('sdk-plus-save',null)
 mount.append(box('top',brand(),link(T('Klasik 9×9','Classic 9×9'),'index.html')))
 if(last&&!last.done)mount.append(btn('▶ '+T('Devam et','Resume')+' · '+modes[last.mode]+' · '+time(last.sec),()=>go(last.hash),'p'))
 const surprise=V.extra[Math.floor(Date.now()/86400000)%7]
 const banner=btn('',()=>go(route(surprise,daily.seed+101)),'dailyHero')
 banner.append(el('small',T('Günün sürprizi','Daily surprise')),el('strong',modes[surprise]+'  →'))
 mount.append(banner,box('tiles',tile(T('Günlük','Daily'),modes[daily.mode],'day'),tile(T('Haftalık','Weekly'),modes[week.mode],'week')))
 const list=box('picker')
 const desc=[T('Hızlı tur','Quick round'),T('2×3 kutular','2×3 boxes'),T('Kafes toplamları','Cage sums'),'1–9 + A–G']
 Object.keys(modes).forEach((m,i)=>list.append(tile(modes[m],rules[m]||desc[i],route(m,seed()))))
 mount.append(el('h2',T('Sudoku türleri','Sudoku variants')),list)
 const more=box('tiles',...['stats','books','club','awards','help'].map((k,i)=>btn([titles()[1],titles()[2],T('Oyuncu merkezi','Player hub'),T('Vitrin','Showcase'),T('Destek','Help')][i],()=>go(k))))
 if(C.ranking)more.append(btn(T('Sıralama','Rankings'),()=>go('rank')))
 mount.append(el('h2',profile()+' · '+data.xp+' XP'),more)
}
function books(){
 mount.append(back(titles()[2]),el('h2',T('Kâğıtta çöz, ekranda devam et','From paper to screen')),el('p',T('Her sayfadaki bağlantı aynı bulmacayı klasik oyunda açar. Yeni tur mevcut klasik kaydının yerini alabilir.','Each link opens that puzzle in Classic and may replace the current Classic save.')))
 const a=link(T('Ücretsiz örneği indir · 4 gün','Free sample · 4 days'),'Sudoku-4-Gun.pdf');a.download='Sudoku-4-Gun.pdf'
 mount.append(box('sheet',a,el('small',T('4 seviye · cevap anahtarı · Türkçe','4 levels · answer key · Turkish'))))
 mount.append(el('p',link(T('Ücretsiz bulmaca yazdır','Print puzzles for free'),'yazdir.html')))
}
function stats(){
 const stats=get('sdk-st',{}),best=get('sdk-best',{})
 mount.append(back(titles()[1]),box('sheet',el('strong',profile()+' · '+data.xp+' XP'),el('p',T('Klasik galibiyet','Classic wins')+' · '+(stats.w||0)+' / '+(stats.p||0)),el('small',Object.entries(best).map(([d,n])=>d+' '+time(n)).join(' · '))),el('h2',T('Türlere göre rekorlar','Variant records')))
 for(const [m,name] of Object.entries(modes)){
 const rs=data.results.filter(r=>r.mode===m),total=rs.reduce((s,r)=>s+r.sec,0)
 mount.append(box('rows',el('strong',name+' · '+rs.length+' ✓'),el('small',rs.length?T('En iyi','Best')+' '+time(Math.min(...rs.map(r=>r.sec)))+' · '+T('Ortalama','Average')+' '+time(Math.round(total/rs.length))+' · '+T('Hatasız','Perfect')+' '+rs.filter(r=>!r.errors).length:'—')))
 }
 mount.append(el('h2',T('Renkler','Colors')))
 const badges=[
 [T('İlk adım','First step'),data.results.length>0],
 [T('Hatasız tur','Perfect round'),data.results.some(r=>r.errors===0)],
 [T('Dört tahta','Four boards'),Object.keys(V.sizes).every(m=>data.results.some(r=>r.mode===m))],
 [T('7 ayrı gün','Seven active days'),data.days.length>=7],
 [T('Haftanın ustası','Weekly master'),data.results.some(r=>r.period==='week')]
 ]
 const skins=box('line')
 ;[T('Orijinal','Original'),T('Safir','Sapphire'),T('Erik','Plum'),T('Nane','Mint')].forEach((name,i)=>{const b=btn(name+' · '+i*30,()=>{data.skin=i;save();render()},data.skin===i?'p':'');b.disabled=data.xp<i*30;skins.append(b)})
 const goal=Math.min(90,(Math.floor(data.xp/30)+1)*30),bar=el('progress')
 bar.max=90;bar.value=Math.min(90,data.xp)
 const nickname=el('input');nickname.value=get('sdk-prof',{}).n||'';nickname.maxLength=20;nickname.setAttribute('aria-label',T('Takma ad','Nickname'))
 nickname.style.cssText='min-width:0;max-width:100%;padding:10px;border:1px solid var(--line);border-radius:10px;font:inherit;color:var(--ink);background:var(--card)'
 mount.append(skins,bar,el('small',data.xp>=90?T('Tüm temalar açık','All themes unlocked'):(goal-data.xp)+' XP → '+goal),el('h2',T('Rozetler','Badges')),box('sheet',...badges.map(([t,ok])=>box('rows',(ok?'✓ ':'○ ')+t))),box('line',nickname,btn(T('Adı kaydet','Save name'),()=>{if(nickname.value.trim()){put('sdk-prof',{...get('sdk-prof',{l:1}),n:nickname.value.trim()});render()}})),el('h2',T('Son sonuçlar','Recent results')))
 for(const r of data.results.slice(0,10))mount.append(box('rows',r.date+' · '+modes[r.mode]+' · '+time(r.sec)+' · '+r.errors+' ✕'))
}
async function share(url,text){
 try{text='SudoVivo · '+text;if(navigator.share)await navigator.share({text,url});else{await navigator.clipboard.writeText(text+' '+url);notice(T('Kopyalandı','Copied'))}}catch(e){if(e.name!=='AbortError')prompt('Sudoku',url)}
}
function imageCard(mode,sec,errors){
 const c=el('canvas');c.width=1080;c.height=1080;const ctx=c.getContext('2d')
 const colors=getComputedStyle(mount)
 const tone=k=>colors.getPropertyValue(k).trim()
 ctx.fillStyle=tone('--card');ctx.fillRect(0,0,1080,1080)
 ctx.fillStyle=tone('--acc');ctx.fillRect(84,180,170,12);ctx.fillStyle=tone('--ink')
 ;['SudoVivo Sudoku    /    eraysercan',modes[mode],time(sec),errors+' '+T('hata','mistakes'),location.host+location.pathname.replace(/plus.html$/,'')].forEach((s,i)=>{ctx.font='bold '+[44,84,190,60,36][i]+'px system-ui';ctx.fillText(s,84,[130,340,610,755,990][i],910)})
 const a=link('',c.toDataURL());a.download='SudoVivo.png';a.click()
}
function play(mode,s,hash,period){
 const {n,w,h,solution,clues,owner,peers,limit=n,regions,paths=[],fog=[]}=V.puzzle(mode,s)
 const veiled=i=>fog.includes(i)&&![i-n,i+n,i%n?i-1:-1,i%n<n-1?i+1:-1].some(j=>j>=0&&j<n*n&&!clues[j]&&r.values[j]===solution[j])
 const key=mode+'-'+s,last=get('sdk-plus-save',null)
 if(last&&!last.done&&last.key!==key&&!confirm(T('Başka bir tur devam ediyor. Yeni tur önceki kaydın yerini alsın mı?','Replace your current puzzle?'))){go('home');return}
 const resume=last?.key===key&&!last.done
 const r=resume?last:{key,mode,s,values:clues.slice(),errors:0,sec:0,undo:[],done:false}
 r.hash=hash
 let checkpoint=null
 let selected=r.values.findIndex((v,i)=>!v&&solution[i]),paused=false,zoom=false,ticket='',locked=false
 const persist=()=>!choosing&&put('sdk-plus-save',r)
 const board=box('board'+(period==='week'||mode==='killer'?' killer':'')),pad=box('pad'),clock=box('time'),status=el('small'),result=box(''),cells=[]
 board.style.setProperty('--n',n);pad.style.gridTemplateColumns='repeat('+(limit===25?9:limit===16?8:limit)+',1fr)'
 function paint(){
 cells.forEach((b,i)=>{
 if(!solution[i])return
 const mist=veiled(i),v=mist?0:r.values[i]
 b.className=[mist?'mist':'',mode==='diagonal'&&(i%10===0||i%9+Math.floor(i/9)===8)?'diagonal':'',clues[i]?'fixed':'',i===selected?'chosen':peers[selected]?.includes(i)?'peer':'',v&&v===r.values[selected]?'same':'',v&&solution[i]!==v?'bad':''].join(' ')
 b.firstChild.nodeValue=symbols[v];b.setAttribute('aria-label',(1+Math.floor(i/n))+', '+(1+i%n)+' · '+(v?symbols[v]:'–'))
 })
 status.textContent=r.errors+' ✕ · '+r.values.filter((v,i)=>v&&v===solution[i]).length+'/'+solution.filter(Boolean).length
 clock.textContent=time(r.sec)
 }
 for(let i=0;i<solution.length;i++){
 const b=btn(' ',()=>{if(!paused&&!r.done){selected=i;paint()}})
 if(!solution[i]){b.disabled=true;b.className='void';board.append(b);cells.push(b);continue}
 if(mode==='jigsaw'||mode==='samurai'){
  for(const [j,k] of [[i-n,'Top'],[i+n,'Bottom'],[i%n?i-1:-1,'Left'],[i%n<n-1?i+1:-1,'Right']])if(regions[j]!==regions[i])b.style['border'+k]='1.4px solid var(--ink)'
 }else{
 if((i%n+1)%w===0&&i%n!==n-1)b.style.borderRight='2px solid var(--ink)'
 if((Math.floor(i/n)+1)%h===0&&i<n*(n-1))b.style.borderBottom='2px solid var(--ink)'
 }
 for(const path of paths){
  const at=path.indexOf(i);if(at<0)continue
  const marker=el('span');marker.className=at?'stem':'stem bulb';b.append(marker)
  for(const j of [path[at-1],path[at+1]])if(j!==undefined){const line=el('span');line.className='pipe '+(j-i===1?'east':j-i===-1?'west':j>i?'south':'north');b.append(line)}
 }
 const c=owner[i]
 if(c){
 const edges=el('i')
 for(const [j,side] of [[i-n,'Top'],[i+n,'Bottom'],[i%n?i-1:-1,'Left'],[i%n===n-1?-1:i+1,'Right']])if(owner[j]!==c)edges.style['border'+side+'Width']='1px'
 b.append(edges);if(c.ids[0]===i)b.append(box('sum',String(c.sum)))
 }
 board.append(b);cells.push(b)
 }
 function input(v){
 if(choosing||paused||r.done||selected<0||!solution[selected]||clues[selected]||r.values[selected]===v)return
 r.undo.push([selected,r.values[selected]]);if(r.undo.length>150)r.undo.shift()
 r.values[selected]=v
 if(ticket&&v&&!checkpoint&&r.values.includes(0)){
  checkpoint=api('checkpoint',{ticket,values:r.values.slice()}).catch(()=>{checkpoint=null;return false})
 }
 if(v&&v!==solution[selected])r.errors++
 paint()
 if(v&&cells[selected].classList?.add)cells[selected].classList.add('entered')
 if(r.values.every((a,i)=>a===solution[i]))win()
 persist()
 }
 function win(){
 r.done=true;window.svConnect?.metric('win')
 const first=!data.results.some(x=>x.key===key),today=day(),bonus=!data.days.includes(today)&&first
 if(first){data.xp+=10+(bonus?5:0);if(bonus)data.days.push(today)}
 data.results.unshift({mode,key,sec:r.sec,errors:r.errors,date:today,period});save()
 result.className='sheet won'
 result.append(el('strong',(r.errors===0?'★★★ ':r.errors<3?'★★☆ ':'★☆☆ ')+T('Tebrikler!','Well done!')+' '+time(r.sec)+' · +'+(first?bonus?15:10:0)+' XP'),box('line',btn('PNG ↓',()=>imageCard(mode,r.sec,r.errors)),btn(T('Yeni oyun','New game'),()=>go(route(mode,seed())),'p')))
 if(period&&ticket){
 const submit=btn(T('Sıralamaya gönder','Submit score'),async e=>{
 e.target.disabled=true
 try{if(checkpoint)await checkpoint;const ans=await api('finish',{ticket,values:r.values});notice(T('Süre kaydedildi','Recorded')+' · '+ans.alias+' · '+time(ans.sec));result.append(link(T('Sıralama','Rankings'),'#rank'))}catch{submit.disabled=false;notice(T('Sonuç yerel kaldı','Local result only'))}
 })
 result.append(submit);submit.click()
 }
 result.scrollIntoView({block:'nearest'})
 }
 function pause(){if(choosing||r.done)return;paused=!paused;board.classList.toggle('paused',paused);pb.textContent=paused?'▶':'Ⅱ';persist()}
 const pb=btn('Ⅱ',pause)
 const undo=()=>{if(paused||r.done||!r.undo.length)return;const [i,v]=r.undo.pop();r.values[i]=v;selected=i;paint();persist()}
 for(let v=1;v<=limit;v++)pad.append(btn(symbols[v],()=>input(v)))
 const controls=box('line',btn('↶ '+T('Geri al','Undo'),undo),btn(T('Sil','Erase'),()=>input(0)),btn(T('Paylaş','Share'),()=>share(location.href.split('#')[0]+'#'+route(mode,s),modes[mode]+(r.done?' · '+time(r.sec):''))))
 if(n>=16)controls.append(btn('±',()=>{zoom=!zoom;board.classList.toggle('zoom',zoom)}))
 mount.append(back(modes[mode]),box('line',clock,status,pb))
 if(rules[mode])mount.append(el('small',rules[mode]))
 if(n>=21){board.classList.add('large');board.classList.add('zoom');zoom=true}
 if(mode==='killer')mount.append(el('small',T('Kesik çizgilerle çevrili her kafesin toplamı köşedeki sayıdır. Kafeste rakam tekrarlanmaz.','Each dashed cage sums to its corner number. No repeats in a cage.')))
 mount.append(box('scroll',board),pad,controls,result,info)
 let choosing=!!(period&&C.ranking&&!resume)
 if(choosing){
 board.style.display='none';pad.style.display='none';controls.style.display='none';pb.disabled=true
 const prompt=box('sheet clubGrid')
 const begin=()=>{choosing=false;prompt.remove();board.style.display='';pad.style.display='';controls.style.display='';pb.disabled=false;persist()}
 const practice=btn(T('Antrenman','Practice'),()=>{if(!locked)begin()})
 const online=btn(T('Sıralı turu başlat','Start ranked round'),async()=>{
 if(locked)return
 locked=true;online.disabled=true
 try{
 const token=get('sdk-player','')||Array.from(crypto.getRandomValues(new Uint8Array(24)),n=>n.toString(16).padStart(2,'0')).join('')
 put('sdk-player',token)
 const a=await api('start',{period,token,seed:s,country:get("sdk-country","")})
 if(!prompt.isConnected)return
 ticket=a.ticket;begin();notice('● '+a.alias+' · '+T('Sunucu süresi işliyor','Server timer running'))
 }catch{locked=false;online.disabled=false;notice(T('Bağlantı kurulamadı. Sayfayı yenile veya antrenman yap.','Connection failed. Refresh or practice.'))}
 },'p')
 prompt.append(el('b',period==='week'?T('Haftalık turnuva','Weekly tournament'):T('Günlük yarış','Daily race')),el('small',T('Sıralı turda sunucu süresi molada devam eder. Çözüm otomatik gönderilir. Sayfadan çıkarsan tur antrenmana dönüşür.','Ranked time runs through pauses. Solution submitted automatically. Leaving converts the round to practice.')),online,practice)
 mount.append(prompt)
 }else if(period&&resume&&C.ranking){
 mount.append(btn(T('Antrenmanı sıfırla ve yarış','Reset practice and compete'),()=>{if(confirm(T('Bu turu sıfırla?','Reset this round?'))){stop();stop=()=>{};localStorage.removeItem('sdk-plus-save');render()}}))
 }
 const keys=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 const v=symbols.indexOf(e.key.toUpperCase())
 if(v>0&&v<=limit)input(v)
 if(['Delete','Backspace','0'].includes(e.key))input(0)
 const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-n,ArrowDown:n}[e.key]
 if(delta&&!paused&&!r.done){e.preventDefault();selected=(selected+delta+n*n)%(n*n);paint();cells[selected].focus()}
 }
 function visibility(){if(document.hidden&&!paused&&!r.done)pause()}
 const interval=setInterval(()=>{if(!choosing&&!paused&&!r.done&&!document.hidden){clock.textContent=time(++r.sec);if(r.sec%5===0)persist()}},1000)
 document.addEventListener('keydown',keys);document.addEventListener('visibilitychange',visibility)
 stop=()=>{persist();clearInterval(interval);document.removeEventListener('keydown',keys);document.removeEventListener('visibilitychange',visibility)}
 paint();persist()
}
async function api(path,body){
 const res=await fetch(C.ranking+'/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Object.assign(Error(),{status:res.status})
 return res.json()
}
function rank(){
 const list=box('sheet');let sequence=0
 async function load(period){
 const request=++sequence;list.textContent='…'
 try{const scores=await api('scores',{period});if(request!==sequence)return;list.replaceChildren(...scores.map((x,i)=>box('rows',(i+1)+' · '+x.alias+' · '+time(x.sec))));if(!scores.length)list.append('—')}catch{if(sequence===request)list.textContent='Offline'}
 }
 mount.append(back(T('Dünya sıralaması','World rankings')),el('small',T('En iyi 30 süre · Her oyuncu kodunun en hızlı turu. Haftalık turnuva pazartesi 00.00 UTC’de yenilenir.','Top 30 · Best per player code. Weekly tournament resets Monday at 00:00 UTC.')),box('line',btn(T('Günlük','Daily'),()=>load('day')),btn(T('Haftalık','Weekly'),()=>load('week'))),list)
 load('day')
}
function render(){
 stop();stop=()=>{};mount.replaceChildren();notice('')
 const [p,m,raw]=location.hash.slice(1).split('/')
 const skin=['','#2862be','#8d56bf','#178374'][data.skin]
 if(skin&&!window.specialThemes.some(([k])=>document.documentElement.dataset.theme===k))mount.style.setProperty('--acc',skin);else mount.style.removeProperty('--acc')
 if(['awards','design','help'].includes(p))svPlusPages({p,mount,el,btn,box,link,go,back,get,put,T,api,notice,info})
 else if(['admin','account'].includes(p))svConnect.page({p,mount,el,btn,box,link,go,back,get,put,T,api,notice,info})
 else if(p==='variants')mount.append(back(T('Sudoku türleri','Sudoku variants')),box('clubGrid',...V.extra.map(k=>btn('',()=>go(route(k,seed())))).map((b,i)=>{const m=V.extra[i];b.append(el('b',modes[m]),el('small',rules[m]));return b})))
 else if(['club','cloud','duel','friends','cup','coop','watch','social','profile'].includes(p))stop=openClub({p,m,mount,V,T,C,el,box,link,btn,get,put,go,api,time,info,notice,back,profile})
 else if(p==='books')books()
 else if(p==='stats')stats()
 else if(p==='rank'&&C.ranking)rank()
 else if(p==='day'||p==='week'){const e=V.event(p);play(e.mode,e.seed,p,p)}
 else if(p==='game'&&(Object.hasOwn(V.sizes,m)||V.extra.includes(m))&&/^\d{1,10}$/.test(raw)&&+raw<=4294967295)play(m,+raw,p+'/'+m+'/'+raw)
 else home()
}
addEventListener('hashchange',()=>{render();scrollTo(0,0)})
addEventListener('sdk-lang',render)
addEventListener('pagehide',()=>stop())
addEventListener('pageshow',e=>{if(e.persisted)render()})
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{})
render()
})()
