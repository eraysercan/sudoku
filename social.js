window.socialPages=({p,m,T,box,el,btn,get,put,go,api,header,mount,info,notice,random,time})=>{
 let active=true,timer
 const body=box('clubGrid')
 mount.append(header(p==='watch'?T('Seyirci','Spectator'):T('Profil ve ligler','Profile & leagues')),body,info)
 const failed=()=>{if(active)notice(T('Kayıt bulunamadı veya sunucuya ulaşılamıyor.','No record or server unavailable.'))}
 async function watch(){
  const r=await api('watch',{code:m})
  if(!active)return
  body.replaceChildren(el('b',r.seats+' / '+r.size+' · '+(r.winner===null?T('Canlı','Live'):r.winner<0?T('Kapandı','Closed'):T('Kazanan #','Winner #')+(r.winner+1))))
  r.progress.slice(0,r.seats).forEach((v,i)=>{
   const bar=el('progress');bar.max=100;bar.value=v
   body.append(el('small','#'+(i+1)+' · '+(r.left.includes(i)?'×':v+'%')),bar)
  })
  if(r.winner===null)timer=setTimeout(()=>watch().catch(failed),1800)
 }
 async function profile(code){
  const rows=await api('friend',{code})
  if(!active)return
  body.append(box('sheet',el('b','SudoVivo · #'+code.slice(-6)),el('small',T('Son 29 gün','Last 29 days')),...rows.map(r=>box('rows',(r.period==='week'?T('Haftalık','Weekly'):T('Günlük','Daily'))+' · 🏅 '+r.wins+' · '+time(r.best))),rows.length?'':T('Henüz sonuç yok','No scores yet')))
 }
 async function leagues(){
  const token=get('sdk-player','')||random();put('sdk-player',token)
  const {code}=await api('mycode',{token})
  if(!active)return
  await profile(code)
  if(!active)return
  const friends=[{n:T('Sen','You'),code},...get('sdk-friends',[])]
  body.append(btn(T('Profil bağlantımı göster','Show profile link'),()=>prompt('SudoVivo',location.href.split('#')[0]+'#profile/'+code)),
   el('small',T('Bağlantı arkadaş kodunu ve sonuçlarını gösterir.','This link shares your friend code and results.')),
   el('h2',T('Haftalık arkadaş ligi','Weekly friends league')),el('small',T('Pazartesiden beri çözülen farklı sıralı turlar · UTC','Distinct ranked rounds since Monday · UTC')))
  const ranks=await api('league',{friends:friends.map(x=>x.code)})
  for(const f of friends)f.wins=ranks.find(x=>x.friend===f.code)?.wins||0
  friends.sort((a,b)=>b.wins-a.wins).forEach(f=>body.append(box('rows',f.n+' · '+f.wins)))
  const select=el('select');select.className='clubInput'
  const region=new Intl.DisplayNames([document.documentElement.lang],{type:'region'})
  for(const id of ['',...'AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BM BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NU NZ OM PA PE PG PH PK PL PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS YE ZA ZM ZW'.split(' ')]){
   const o=el('option',id?region.of(id):T('Ülke paylaşma','Do not share country'));o.value=id;select.append(o)
  }
  select.value=get('sdk-country','');select.onchange=()=>put('sdk-country',select.value)
  body.append(el('h2',T('Ülke sıralaması','Countries')),el('small',T('İsteğe bağlı seçim sonraki sıralı turlarda gönderilir. Haftanın en hızlı süresi ve oyuncu sayısı gösterilir.','Optional choice applies to future ranked rounds. Best weekly time and player count shown.')),select)
  const rows=await api('countries',{})
  if(!rows.length)body.append('—')
  rows.forEach((r,i)=>body.append(box('rows',(i+1)+' · '+region.of(r.country)+' · '+time(r.best)+' · '+r.players)))
 }
 ;(p==='watch'?watch():p==='profile'?profile(m):leagues()).catch(failed)
 return ()=>{active=false;clearTimeout(timer)}
}
