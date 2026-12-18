window.svPlusPages=function({p,mount,el,btn,box,link,go,back,get,put,T,api,notice,info}){
 const style=get('sdk-design',{}),badges=get('sdk-tallies',{}),records=get('sdk-plus-1',{}).results||[]
 const stats=get('sdk-st',{}),life=Object.values(get('sdk-life',{}))
 const modes=['mini','six','killer','hex','samurai','diagonal','jigsaw','thermo','knight','fog','giant']
 const list=[
 [T('Klasik zafer','Classic wins'),stats.w||0],
 [T('Hatasız oyun','Perfect games'),badges.clean||0],
 [T('İpucusuz klasik','Unaided Classic'),badges.solo||0],
 [T('Hayatta Kalma','Survival'),badges.survival||0],
 [T('Aktif gün','Active days'),life.length],
 ['Journey',get('sdk-path',{}).done||0,[1,25,100,250,500]],
 [T('Doğru giriş','Correct entries'),life.reduce((a,r)=>a+r.hits,0),[10,100,500,2000,5000]],
 [T('Günlük tur','Daily round'),records.filter(x=>x.period==='day').length],
 [T('Haftalık tur','Weekly round'),records.filter(x=>x.period==='week').length],
 ...modes.map((m,i)=>[['Mini 4×4','Mini 6×6','Killer','16×16','Samurai','Diagonal','Jigsaw','Thermo','Anti-Knight','Fog','25×25'][i],new Set(records.filter(x=>x.mode===m).map(x=>x.key)).size])
 ]
 const entries=list.flatMap(([label,n,steps=[1,3,5,10,25]],i)=>steps.map((goal,j)=>({id:i*5+j,name:label+' · '+goal,n,goal,ok:n>=goal})))
 const count=entries.filter(x=>x.ok).length,level=Math.floor(count/5)+1
 const frames=['var(--acc)','#c09357','#189481','#9972df','#de537c','#e1ad1a'],titles=T(['Yeni oyuncu','Kaşif','Stratejist','Usta','Bilge','Efsane'],['Rookie','Explorer','Strategist','Master','Sage','Legend'])
 const selected=style.pins||[]
 function portrait(){
  const ring=box('ring',get('sdk-avatar','🦊'))
  ring.style.borderColor=frames[style.frame||0]
  ring.style.boxShadow='0 0 0 '+Math.min(7,level)+'px color-mix(in srgb,var(--acc) 15%,transparent)'
  return box('portrait',ring,el('strong',get('sdk-prof',{}).n||T('Oyuncu','Player')),el('small',titles[style.title||0]+' · '+T('Seviye ','Level ')+level),box('line',...entries.filter(x=>x.ok&&selected.includes(x.id)).map(x=>el('small','🏅 '+x.name))))
 }
 const save=()=>{put('sdk-design',style);go(p)}
 function select(label,options,key,lock=false){
  const s=el('select')
  options.forEach((n,i)=>{const locked=lock&&count<[0,1,5,15,35,70][i];const o=el('option',n+(locked?' 🔒 '+[0,1,5,15,35,70][i]:''));o.disabled=locked;s.append(o)})
  s.selectedIndex=style[key]||0;s.onchange=()=>{style[key]=s.selectedIndex;save()}
  return box('line',el('b',label),s)
 }
 if(p==='awards'){
  mount.append(back(T('Başarı vitrini','Showcase')),portrait(),select(T('Unvan','Title'),titles,'title',true),select(T('Çerçeve','Frame'),T(['Klasik','Bakır','Yeşim','Mor','Gül','Altın'],['Classic','Copper','Jade','Violet','Rose','Gold']),'frame',true),el('h2',count+' / 100'),el('small',T('En fazla 3 madalyayı vitrinde göster. Sudoku türlerinde farklı bulmacalar sayılır.','Pin up to 3 medals. Variant milestones count distinct puzzles.')))
  const grid=box('tiles')
  for(const x of entries){
   const pin=selected.includes(x.id),bar=el('progress');bar.max=x.goal;bar.value=Math.min(x.n,x.goal)
   const b=btn('',()=>{style.pins=pin?selected.filter(i=>i!==x.id):selected.concat(x.id).slice(-3);save()},'medal'+(x.ok?' ready':''))
   b.disabled=!x.ok;b.append(el('b',(pin?'★ ':x.ok?'✓ ':'')+x.name),bar,el('small',Math.min(x.n,x.goal)+' / '+x.goal));grid.append(b)
  }
  mount.append(grid)
 }else if(p==='design'){
  mount.append(back(T('Görünüm','Appearance')),select(T('Hücreler','Cells'),T(['Klasik','Yuvarlak','Noktalı'],['Classic','Round','Dotted']),'cell'),select(T('Cam efekti','Glass'),T(['Kapalı','Açık'],['Off','On']),'glass'),
  select(T('Mevsim','Season'),T(['Normal','Otomatik','İlkbahar','Yaz','Sonbahar','Kış'],['Normal','Automatic','Spring','Summer','Autumn','Winter']),'season'),
  select(T('Simge','Icon'),T(['Mavi','Gece','Yeşil'],['Blue','Night','Green']),'icon'),
  el('small',T('Ana ekran simgesi tarayıcıya bağlıdır. Değişikliği görmek için yeniden kurulum gerekebilir.','Home screen icon support depends on the browser. Reinstallation may be required.')),link(T('Klasik oyuna dön','Return to Classic'),'index.html'))
  window.applyDesign()
 }else{
  mount.append(back(T('Destek merkezi','Help centre')))
  for(const [q,a] of [
   [T('Nasıl oynarım?','How do I play?'),T('Her satır, sütun ve bölgeyi tekrarsız doldur. Yeni türlerin özel kuralları tahtanın üstünde.','Fill rows, columns and regions without repeats. Read the variant rule above each board.')],
   [T('Kayıtlarım nerede?','Where are my saves?'),T('Kayıtlar bu tarayıcıda. Silmeden önce yedek al. Bulut kodunu kimseyle paylaşma.','Saves live in this browser. Back up before clearing. Keep your recovery code private.')],
   [T('Oda açılmıyor','Cannot open a room'),T('İnternet bağlantını ve oyun sunucusunu kontrol et. Odalar iki saat sonra kapanır.','Check your connection and server. Rooms expire after two hours.')],
   [T('Büyük tabloyu nasıl oynarım?','How do I play a large board?'),T('Tabloyu kaydır. ± tuşuyla yakınlaştır. 25×25 için 1–9 ve A–P kullan.','Scroll the board, zoom with ±. Use 1–9 and A–P on 25×25.')]
  ])mount.append(el('details',el('summary',q),el('p',a)))
  mount.append(box('sheet clubGrid',link(T('Gizlilik ve silme','Privacy and erasure'),'gizlilik.html#data'),link(T('Hata bildir · Herkese açık','Report a bug · Public'),'https://github.com/eraysercan/sudoku/issues/new'),el('small',T('Kişisel bilgi, oda kodu veya şifre yazma.','Do not post personal data, room codes or secrets.'))))
 }
}
