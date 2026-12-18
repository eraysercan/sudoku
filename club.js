// Optional online features share the Plus shell and use separate game storage.
window.openClub=function({p,m,mount,V,T,C,el,box,link,btn,get,put,go,api,time,info,notice,back,profile}){
 const hub=T('Oyuncu merkezi','Player hub'),online=!!C.ranking
 const home=()=>go('club')
 const header=title=>box('top',btn('← '+hub,home),el('h1',title))
 const pick=(label,route)=>btn(label,()=>go(route))
 const message=T('Çevrimiçi özellikler için oyun sunucusu bağlanmalı.','Connect the game server for online play.')
 const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join('')
 let alive=true,handle
 function club(){
  const rewards=get('sdk-rewards',{}),dates={...get('sdk-days',{}),...get('sdk-shields',{})},d=new Date()
  const localDay=()=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
  const today=localDay(),prev=()=>d.setDate(d.getDate()-1)
  if(!dates[today])prev()
  let streak=0
  while(dates[localDay()]){streak++;prev()}
  const xp=Object.values(rewards).reduce((a,b)=>a+b,0)
  const nick=el('input');nick.className='clubInput';nick.maxLength=20;nick.value=get('sdk-prof',{}).n||''
  nick.placeholder=T('Takma ad','Nickname');nick.setAttribute('aria-label',nick.placeholder)
  const icons=box('avatars')
  let icon=get('sdk-avatar','🦊')
  for(const emoji of ['🦊','🐼','🐯','🐧','🦉','🐱','🐸','🐳']){
   const b=btn(emoji,()=>{icon=emoji;for(const item of icons.children)item.setAttribute('aria-pressed',String(item===b))})
   b.setAttribute('aria-pressed',String(icon===emoji));icons.append(b)
  }
  const save=btn(T('Profili kaydet','Save profile'),()=>{
   put('sdk-avatar',icon);put('sdk-prof',{...get('sdk-prof',{l:1}),n:nick.value.trim()})
   go('club')
  },'p')
  const edit=el('details',el('summary',get('sdk-avatar','🦊')+' '+profile()+' · '+T('Düzenle','Edit')),nick,icons,save)
  const prize=rewards[today]?T('Alındı','Claimed')+' · +'+rewards[today]:T('Bugünkü ilk klasik zafer','First classic win today')+' · +'+(10+Math.min(6,streak)*5)
  mount.append(back(hub),link('← '+T('Klasik oyun','Classic game'),'index.html'),box('sheet clubGrid',edit,
   box('line',el('b','🔥 '+streak+' '+T('gün','days')),el('b',xp+' XP · '+T('Klasik','Classic'))),
   el('small','🎁 '+prize+' XP'),el('small',T('Serinin her gününde +5 XP daha kazan. Günlük üst sınır 40 XP.','Earn 5 more XP each consecutive day, up to 40 XP per day.'))))
  mount.append(box('line',pick(T('Başarı vitrini','Showcase'),'awards'),pick(T('Görünüm','Appearance'),'design'),pick(T('Destek','Help'),'help')))
  const events=box('clubGrid')
  mount.append(el('h2',T('Rekabet','Competition')),events)
  if(online){events.append(pick(T('Hesap ve otomatik kayıt','Account & sync'),'account'));
   events.append(pick(T('Birlikte çöz · Co-op','Solve together · Co-op'),'coop'),pick(T('Profil ve ligler','Profile & leagues'),'social'),pick(T('Arkadaşlar','Friends'),'friends'),pick(T('Özel turnuva · 4 / 8 / 16','Private tournament · 4 / 8 / 16'),'cup'),pick('⚔ 1v1 · '+T('Arkadaşınla yarış','Race a friend'),'duel'),pick('🌍 '+T('Dünya sıralaması','World rankings'),'rank'),
    pick('🏆 '+T('Haftalık turnuva','Weekly tournament'),'week'))
   const remaining=Math.ceil(((V.round('week')+1)*7-3-Date.now()/86400000)*24)
   events.append(el('small',T('Turnuvanın bitmesine','Tournament ends in')+' '+Math.floor(remaining/24)+T(' gün ','d ')+remaining%24+T(' saat','h')))
   mount.append(el('h2',T('Kayıtlar','Saves')),box('clubGrid',pick('☁ '+T('Bulut kaydı','Cloud save'),'cloud')))
  }else events.append(box('sheet',el('small',message)),pick(T('Haftalık antrenman','Weekly practice'),'week'))
  const unlocked=get('sdk-bd',{}),themes=box('clubGrid')
  for(const [key,tr,en,rule] of specialThemes){
   const how={aurora:T('Ayda 3 zafer','3 monthly wins'),dusk:T('Ayda 10 zafer','10 monthly wins'),ilk:T('İlk zafer','First win'),hatasiz:T('Hatasız çöz','No mistakes'),s3:T('3 gün seri','3-day streak')}[rule]||("Journey · "+(1+["jade","sand","berry","ice","orbit"].indexOf(rule))*100)
   const b=btn((unlocked[rule]?'✓ ':'🔒 ')+T(tr,en)+' · '+how,()=>{setTheme(key);home()})
   b.disabled=!unlocked[rule];b.setAttribute('aria-pressed',String(get('sdk-th','')===key));themes.append(b)
  }
  mount.append(el('h2',T('Özel temalar','Special themes')),themes,info)
 }
 function duel(){
  const cup=p==='cup',coop=p==='coop'
  mount.append(header(coop?'Co-op':cup?T('Özel turnuva','Private cup'):'1v1'),el('p',coop?T('İki oyuncu, tek tahta. Doğru hamleler ikinize de işlenir.','Two players, one board. Correct moves sync both ways.'):cup?T('Oda dolunca aynı 9×9 tablo açılır. İlk doğru çözüm kazanır. Oda iki saat açık kalır.','When full, everyone races on one grid. First solution wins. Rooms last two hours.'):T('Aynı 9×9 tabloyu ilk doğru tamamlayan kazanır. İkinci oyuncu katılınca geri sayım başlar. Oda 2 saat açık kalır.','First correct 9×9 solution wins. Countdown starts when a friend joins. Rooms last two hours.')),info)
  const recent=get('sdk-room',null)
  if(!m){
   for(const size of cup?[4,8,16]:[2])mount.append(btn(cup?size+T(' kişilik oda',' players'):T('Oda kur','Create room'),async e=>{
    const create=e.currentTarget;create.disabled=true
    try{const r=await api('create',{size,coop});if(!alive)return;r.type=p;put('sdk-room',r);go(p+'/'+r.code)}
    catch{notice(T('Oda açılamadı. Tekrar dene.','Could not open room. Retry.'));create.disabled=false}
   },'p'))
   if(recent)mount.append(pick(T('Son odaya dön','Return to last room'),(recent.type||'duel')+'/'+recent.code))
   return
  }
  if(!/^[a-f0-9]{48}$/.test(m)){notice(T('Geçersiz davet','Invalid invitation'));return}
  const own=recent?.code===m
  const room=own?recent:{code:m,token:random(),type:p}
  const panel=box('sheet clubGrid'),status=box('live'),area=box('')
  status.setAttribute('role','status')
  mount.append(panel,status,area)
  let playing=false,over=false,board,pad,selected,values,game,version=0,sent=0,busy=false
  const invitation=location.href.split('#')[0]+'#'+p+'/'+m
  const copy=btn(T('Davet bağlantısını kopyala','Copy invitation'),async()=>{
   try{await navigator.clipboard.writeText(invitation);notice(T('Bağlantı kopyalandı','Link copied'))}catch{prompt('1v1',invitation)}
  })
  if(room.watch)mount.append(btn(T('Seyirci bağlantısı','Spectator link'),()=>prompt(T('Seyirci','Spectator'),location.href.split('#')[0]+'#watch/'+room.watch)))
  const quit=btn(T('Çekil','Forfeit'),async()=>{
   if(!confirm(T('Odadan çekilmek istiyor musun?','Leave this match?')))return
   try{display(await api('leave',room))}catch{notice(T('Tekrar dene','Try again'))}
  })
  function paint(){
   for(let i=0;i<81;i++){
    const b=board.children[i]
    b.textContent=values[i]||''
    b.className=[game.clues[i]?'fixed':'',selected===i?'chosen':game.peers[selected]?.includes(i)?'peer':'',values[i]&&values[i]!==game.solution[i]?'bad':''].join(' ')
   }
  }
  function input(v){
   if(over||!playing||(coop&&values[selected]===game.solution[selected])||game.clues[selected]||values[selected]===v)return
   values[selected]=v;version++;room.values=values;put('sdk-room',room);paint()
   clearTimeout(handle);sync()
  }
  function build(seed){
   playing=true;game=V.puzzle('duel',seed);values=room.values||game.clues.slice()
   selected=game.clues.indexOf(0)
   board=box('board duel');board.style.setProperty('--n',9)
   pad=box('pad');pad.style.gridTemplateColumns='repeat(9,1fr)'
   for(let i=0;i<81;i++){
    const b=btn('',()=>{if(!over){selected=i;paint()}})
    b.setAttribute('aria-label',(1+Math.floor(i/9))+', '+(1+i%9))
    if([2,5].includes(i%9))b.style.borderRight='2px solid var(--ink)'
    if([2,5].includes(Math.floor(i/9)))b.style.borderBottom='2px solid var(--ink)'
    board.append(b)
   }
   for(let v=1;v<=9;v++)pad.append(btn(String(v),()=>input(v)))
   area.append(board,pad,box('line',btn(T('Sil','Erase'),()=>input(0)),quit))
   paint()
   if(room.values)version++
  }
  function headingCup(r){
   const h=mount.querySelector('h1')
   if(h)h.textContent=T('Turnuva','Cup')+' · '+r.seats+'/'+r.size
  }
  function display(r){
   if(!alive||over)return
   
   if(r.left?.includes(r.me)){over=true;panel.remove();area.replaceChildren();status.textContent=T('Çekildin','You withdrew');return}
   if(r.size>2)headingCup(r)
   if(r.coop&&r.shared&&playing){r.shared.forEach((v,i)=>{if(v)values[i]=v});paint()}
   if(r.winner!==null){
    over=true;clearTimeout(handle);panel.remove()
    status.textContent=(r.coop&&r.winner===2?T('Birlikte çözdünüz!','Solved together!'):r.winner<0?T('Oda kapandı','Room closed'):r.winner===r.me?T('🏆 Kazandın!','🏆 You won!'):(r.size>2?T('Kazanan #','Winner #')+(r.winner+1):T('Rakibin kazandı','Opponent won')))+(r.start?' · '+time(Math.max(0,Math.ceil((r.finish-r.start)/1000))):'')
    if(pad)pad.remove();quit.remove()
    if(!cup&&!coop&&r.winner>=0){
     const again=btn(T('Rövanş','Rematch'),async()=>{
      again.disabled=true;again.textContent=T('Rakip bekleniyor…','Waiting for opponent…')
      async function vote(){
       if(!alive)return
       try{
        const ans=await api('again',{code:m,token:room.token})
        if(!alive)return
        if(ans.rematch){
         put('sdk-room',{code:ans.rematch,token:room.token,type:'duel'});go('duel/'+ans.rematch)
        }else handle=setTimeout(vote,1500)
       }catch{again.disabled=false;again.textContent=T('Tekrar dene','Retry')}
      }
      vote()
     },'p')
     area.append(again)
    }
    area.append(pick(T('Yeni oda','New room'),p));return
   }
   if(!r.start){
    status.textContent=T('Rakip bekleniyor…','Waiting for opponent…')
    if(!panel.contains(copy))panel.replaceChildren(copy,quit)
    return
   }
   panel.remove()
   if(!r.seed){status.textContent=T('Başlıyor · ','Starting · ')+Math.ceil((r.start-r.now)/1000);return}
   if(!playing)build(r.seed)
   if(r.coop){status.textContent='Co-op · '+time(Math.floor((r.now-r.start)/1000))+' · '+r.progress[0]+'%';return}
   if(r.size>2){
    status.textContent=time(Math.floor((r.now-r.start)/1000))+' · '+T('Sen #','You #')+(r.me+1)+' · '+r.progress.map((v,i)=>'#'+(i+1)+' '+(r.left.includes(i)?'×':v+'%')).join(' · ')
    return
   }
   status.textContent=time(Math.floor((r.now-r.start)/1000))+' · '+T('Sen','You')+' '+r.progress[r.me]+'% · '+T('Rakip','Rival')+' '+r.progress[1-r.me]+'%'
  }
  async function sync(join=false){
   if(!alive||over||busy)return
   busy=true
   const n=version,action=join?'join':n>sent?'move':'poll'
   let delay=950
   try{
    const r=await api(action,{code:m,token:room.token,values:action==='move'?values:undefined})
    if(!alive||over)return
    if(join)put('sdk-room',room)
    if(action==='move')sent=n
    if(r.start&&!r.seed)delay=250
    if(r.start||status.textContent==="")notice('')
    display(r)
    if(version>sent)delay=0
   }catch(err){
    if([400,403,404,409].includes(err.status)){
     over=true;status.textContent=T('Oda dolu, geçersiz veya süresi doldu.','Room full, invalid or expired.')
     panel.replaceChildren(pick(T('Yeni oda','New room'),'duel'));return
    }
    notice(T('Bağlantı kesildi. Yeniden deneniyor…','Reconnecting…'));delay=2500
    if(join){handle=setTimeout(()=>sync(true),delay);return}
   }finally{busy=false}
   if(alive&&!over)handle=setTimeout(()=>sync(),delay)
  }
  if(own)sync()
  else panel.append(btn(cup?T('Turnuvaya katıl','Join cup'):T('Düelloya katıl','Join duel'),e=>{e.currentTarget.disabled=true;sync(true)},'p'))
 }
 async function friends(){
  const token=get('sdk-player','')||random();put('sdk-player',token)
  const list=get('sdk-friends',[]),input=el('input'),name=el('input'),mine=el('input')
  for(const x of [mine,name,input])x.className='clubInput'
  mine.readOnly=true;mine.onclick=()=>mine.select()
  input.placeholder=T('Arkadaş kodu','Friend code');name.placeholder=T('Yerel takma ad','Local nickname');name.maxLength=20
  mount.append(header(T('Arkadaşlar','Friends')),el('small',T('Kodunu bilenler son 29 gündeki sıralı tur başarılarını görür. Takma adlar cihazında kalır.','Anyone with your code can see ranked achievements from the last 29 days. Nicknames stay local.')),mine,info,
   box('sheet',name,input,btn(T('Arkadaş ekle','Add friend'),()=>{
    const code=input.value.trim().toLowerCase()
    if(!/^[a-f0-9]{24}$/.test(code)||code===mine.value||list.some(x=>x.code===code)||list.length>=30){notice(T('Kodu kontrol et · en fazla 30 arkadaş','Check code · 30 friends maximum'));return}
    list.push({code,n:name.value.trim()||code.slice(-6)});put('sdk-friends',list);go('friends')
   })),pick(T('Davet odası aç','Open invitation room'),'duel'))
  try{mine.value=(await api('mycode',{token})).code}catch{notice(T('Bağlantı yok','Offline'))}
  if(!alive)return
  list.forEach(async(x,i)=>{
   const summary=el('small','…')
   mount.append(box('sheet',box('line',el('b',x.n),btn('×',()=>{list.splice(i,1);put('sdk-friends',list);go('friends')})),summary))
   try{
    const rows=await api('friend',{code:x.code})
    summary.textContent=rows.map(r=>(r.period==='day'?T('Günlük','Daily'):T('Haftalık','Weekly'))+' · 🏅 '+r.wins+' · '+time(r.best)).join(' / ')||T('Kayıtlı sonuç yok. Kodu kontrol et.','No recorded results. Check code.')
   }catch{summary.textContent='Offline'}
  })
 }
 function cloud(){
  const keys=['sdk-design','sdk-tallies','sdk-style','sdk-life','sdk-library','sdk-path','sdk-ghost','sdk-drills','sdk-progress','sdk-shields','sdk-prefs','sdk-replay','sdk-classic','sdk','sdk-prof','sdk-avatar','sdk-bd','sdk-best','sdk-bests','sdk-days','sdk-st','sdk-rewards','sdk-th','sdk-lang','sdk-mu','sdk-surv','sdk-zen','sdk-plus-1','sdk-plus-save']
  const code=el('input');code.className='clubInput code';code.type='password';code.autocomplete='off'
  code.placeholder=T('48 karakterli gizli kod','48-character secret code');code.setAttribute('aria-label',code.placeholder)
  code.value=get('sdk-secret','')
  const reveal=btn(T('Göster / gizle','Show / hide'),()=>code.type=code.type==='password'?'text':'password')
  const copy=btn(T('Kodu kopyala','Copy code'),async()=>{
   try{await navigator.clipboard.writeText(code.value);notice(T('Kopyalandı','Copied'))}catch{code.type='text';code.select()}
  })
  const enc=new TextEncoder(),hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('')
  const controls=box('clubGrid')
  let pending=false
  function action(label,path){
   return btn(label,async()=>{
    if(pending)return
    let secret=code.value.trim().toLowerCase()
    if(!secret&&path==='upload')secret=code.value=random()
    if(!/^[0-9a-f]{48}$/.test(secret)){notice(code.placeholder);return}
    if(path!=='download'&&!confirm(path==='delete'?T('Bulut yedeğini sil?','Delete cloud backup?'):T('Bu koddaki bulut kaydının üzerine yazılsın mı?','Replace the cloud save for this code?')))return
    pending=true;notice('…')
    try{
     const key=hex(await crypto.subtle.digest('SHA-256',enc.encode('address:'+secret)))
     const aes=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',enc.encode('content:'+secret)),'AES-GCM',false,['encrypt','decrypt'])
     if(path==='upload'){
      const snapshot=Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)]))
      const iv=crypto.getRandomValues(new Uint8Array(12))
      const blob=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},aes,enc.encode(JSON.stringify(snapshot))))
      const data=btoa(Array.from([...iv,...blob],n=>String.fromCharCode(n)).join(''))
      if(data.length>1499900){notice(T('Yedek çok büyük.','Backup is too large.'));return}
      await api(path,{key,data});put('sdk-secret',secret);notice(T('Kaydedildi. Gizli kodu güvenli bir yerde sakla.','Saved. Keep your code safe.'))
     }else if(path==='download'){
      const {data,updated}=await api(path,{key})
      const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
      const file=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},aes,bytes.slice(12))))
      if(!alive||!confirm(new Date(updated).toLocaleString()+' · '+T('Bu cihazdaki kayıtların üzerine yazılsın mı?','Overwrite the saves on this device?')))return
      const previous=keys.map(k=>localStorage.getItem(k))
      const apply=(k,v)=>v===null?localStorage.removeItem(k):localStorage.setItem(k,v)
      try{for(const k of keys){if(file[k]!==null)JSON.parse(file[k]);apply(k,file[k])}}
      catch(e){keys.forEach((k,i)=>apply(k,previous[i]));throw e}
      put('sdk-secret',secret);location.replace('index.html')
     }else{
      await api(path,{key});localStorage.removeItem('sdk-secret');code.value='';notice(T('Bulut kaydı silindi','Cloud save deleted'))
     }
    }catch(e){notice(e.status===404?T('Kayıt bulunamadı. Kodu kontrol et.','Save not found. Check the code.'):T('İşlem tamamlanamadı. Bağlantıyı ve kodu kontrol et.','Could not complete. Check the connection and code.'))}
    finally{pending=false}
   },path==='upload'?'p':'')
  }
  controls.append(action(T('Buluta kaydet','Save to cloud'),'upload'),action(T('Yedekten geri yükle','Restore backup'),'download'),action(T('Bulut kaydını sil','Delete cloud save'),'delete'))
  mount.append(header(T('Bulut kaydı','Cloud save')),el('p',T('İlk kayıtta kod alanını boş bırak. Diğer cihazda aynı kodu girip geri yükle. Kodu bilen kişi yedeği okuyabilir ve silebilir. Kayıp kod kurtarılamaz.','Leave blank on first save. Enter the code on your other device to restore. Anyone with this code can read and delete your save. Lost codes cannot be recovered.')),
   box('sheet',code,box('line',copy,reveal)),info,controls,el('small',T('Elle yedekleme · Son yüklemeden itibaren 89 gün. Kod bu tarayıcıda saklanır.','Manual backup · 89 days from upload. The code is stored in this browser.')))
 }
 if(p==='club'||!online)club()
 else if(p==='duel'||p==='cup'||p==='coop')duel()
 else if(['social','profile','watch'].includes(p))return socialPages({p,m,T,box,el,btn,get,put,go,api,header,mount,info,notice,random,time})
 else if(p==='friends')friends()
 else cloud()
 return ()=>{alive=false;clearTimeout(handle)}
}
