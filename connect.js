window.svConnect=(()=>{
 const base=window.PLUS_CONFIG?.ranking,T=window.TT
 const keys=['sdk-design','sdk-tallies','sdk-style','sdk-life','sdk-library','sdk-path','sdk-ghost','sdk-drills','sdk-progress','sdk-shields','sdk-prefs','sdk-replay','sdk-classic','sdk','sdk-prof','sdk-avatar','sdk-bd','sdk-best','sdk-bests','sdk-days','sdk-st','sdk-rewards','sdk-th','sdk-lang','sdk-mu','sdk-surv','sdk-zen','sdk-plus-1','sdk-plus-save']
 const get=()=>{try{return JSON.parse(localStorage.getItem('sdk-sync'))}catch{return null}}
 const save=x=>localStorage.setItem('sdk-sync',JSON.stringify(x))
 const snapshot=()=>JSON.stringify(Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])))
 const encode=s=>new TextEncoder().encode(s)
 const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('')
 const hash=async s=>hex(await crypto.subtle.digest('SHA-256',encode(s)))
 const address=secret=>hash('sync:'+secret)
 const aes=async secret=>crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',encode('box:'+secret)),'AES-GCM',false,['encrypt','decrypt'])
 async function api(route,data={}){
  if(!base)throw Error('Offline')
  const r=await fetch(base+'/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(12000)})
  if(!r.ok)throw Error(String(r.status))
  return r.json()
 }
 function metric(metric){
  try{if(base&&localStorage.getItem('sdk-consent')==='true')api('metric',{metric}).catch(()=>{})}catch{}
 }
 let busy=false
 const label=t=>{const node=document.getElementById('syncState');if(node)node.textContent=t}
 async function sync(action='auto'){
  const state=get()
  if(!state||busy||window.svCleared||!base)return
  busy=true
  try{
   const secret=state.secret,key=await address(secret),text=snapshot(),sig=await hash(text)
   const force=action!=='auto'
   const r=await api('sync-get',{key,version:force?-1:state.version})
   if(get()?.secret!==secret)return
   const conflict=()=>{label(T('İki cihazda değişiklik var. Hangi kaydı kullanacağını seç.','Both copies changed. Choose which one to keep.'));return false}
   if(!force&&r.version!==state.version&&(sig!==state.sig||!r.version))return conflict()
   if(action==='pull'||(!force&&r.version!==state.version)){
    if(!r.blob){label(T('Yedek bulunamadı.','No cloud copy.'));return}
    const buf=Uint8Array.from(atob(r.blob),x=>x.charCodeAt(0))
    const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},await aes(secret),buf.slice(12))
    const obj=JSON.parse(new TextDecoder().decode(raw))
    for(const k of keys)if(obj[k]!==null)JSON.parse(obj[k])
    if(text!==snapshot()||get()?.secret!==secret)return conflict()
    if(force&&!confirm(T('Cihazdaki kayıtlar buluttakiyle değişsin mi?','Replace local progress with cloud progress?')))return
    const apply=o=>keys.forEach(k=>o[k]===null?localStorage.removeItem(k):localStorage.setItem(k,o[k]))
    try{apply(obj)}catch(err){apply(JSON.parse(text));throw err}
    save({...state,version:r.version,sig:await hash(snapshot())})
    window.svCleared=true;location.reload();return
   }
   if(action==='push'||state.sig!==sig){
    if(force&&r.version&&!confirm(T('Buluttaki kayıt değiştirilsin mi?','Replace the cloud copy?')))return
    const iv=crypto.getRandomValues(new Uint8Array(12))
    const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},await aes(secret),encode(text))
    const blob=btoa(Array.from([...iv,...new Uint8Array(cipher)],n=>String.fromCharCode(n)).join(''))
    if(blob.length>1499900){label(T('Kayıt boyutu sınırı aşıldı.','Save exceeds size limit.'));return}
    if(get()?.secret!==secret)return
    const ans=await api('sync-put',{key,version:r.version,blob})
    if(get()?.secret===secret)save({...state,sig,version:ans.version})
   }
   label('✓ '+T('Eşitlendi','Synced')+' · '+new Date().toLocaleTimeString())
  }catch(e){label(e.message==='409'?T('Kayıt çakışması','Save conflict'):T('Eşitleme başarısız. Yerel kayıt korundu.','Sync failed. Local progress kept.'))}
  finally{busy=false}
 }
 async function page({p,mount,el,btn,box,link,go,back,info,notice}){
  if(!base){mount.append(back(T('Hesap','Account')),T('Sunucu bağlı değil.','Server not connected.'));return}
  if(p==='admin'){
   const password=el('input'),output=box('sheet')
   password.type='password';password.autocomplete='off';password.className='clubInput';password.placeholder=T('Yönetici anahtarı','Admin key')
   async function load(maintenance){
    try{
     const r=await api('admin',{password:password.value,maintenance})
     output.replaceChildren(el('b',r.rooms+T(' açık oda · ',' open rooms · ')+r.scores+T(' skor',' scores')),
      box('line',btn(r.maintenance?T('Bakımı bitir','End maintenance'):T('Bakıma al','Start maintenance'),()=>{if(confirm(T('Durum değişsin mi?','Change status?')))load(!r.maintenance)})),
      el('h2',T('İzinli olaylar · UTC','Opt-in events · UTC')),...r.counts.map(x=>box('rows',x.day+' · '+x.metric+' × '+x.hits)))
     notice('')
    }catch{output.replaceChildren();notice(T('Erişim yok.','Access denied.'))}
   }
   mount.append(back(T('Yönetim','Administration')),password,btn(T('Paneli aç','Open dashboard'),()=>load()),info,output);return
  }
  const state=get(),out=el('small');out.id='syncState'
  const consent=el('input');consent.type='checkbox';consent.checked=localStorage.getItem('sdk-consent')==='true'
  consent.onchange=()=>localStorage.setItem('sdk-consent',JSON.stringify(consent.checked))
  mount.append(back(T('Hesap ve kayıt','Account & saves')),el('small',T('Otomatik kayıt açıkken ilerleme 15 saniyede bir kontrol edilir. Tek cihazda oyna. İki kopya da değişirse elle seçim gerekir.','When enabled, sync checks every 15 seconds. Play on one device at a time. Conflicts need a manual choice.')),out,info)
  if(state){
   const input=el('input');input.className='clubInput';input.type='password';input.readOnly=true;input.value=state.secret
   mount.append(box('sheet clubGrid',el('b',state.google?'Google':T('Eşitleme kodu','Sync code')),
    ...(state.google?[]:[input,btn(T('Kodu göster / gizle','Show / hide code'),()=>input.type=input.type==='text'?'password':'text'),el('small',T('Kodu sakla. Kodu bilen yedeğe erişebilir.','Keep this code private. Anyone with it can access the save.'))]),
    btn(T('Cihazı buluta yaz','Upload local copy'),()=>sync('push')),
    btn(T('Bulutu cihaza al','Download cloud copy'),()=>sync('pull')),
    btn(T('Çıkış yap','Sign out'),()=>{localStorage.removeItem('sdk-sync');go(p)}),
    btn(T('Eşitleme yedeğini sil','Delete synced copy'),async()=>{
     if(!confirm(T('Sunucudaki eşitleme yedeği silinsin mi?','Delete synced copy from server?')))return
     try{await api('sync-delete',{key:await address(state.secret)});localStorage.removeItem('sdk-sync');go(p)}catch{notice('Offline')}
    })))
   sync()
  }else{
   const input=el('input');input.placeholder=T('Diğer cihazdaki eşitleme kodu','Sync code from your other device');input.type='password';input.className='clubInput'
   const connect=async(secret,google=false,create=false)=>{
    try{
     if(!/^[a-f0-9]{64}$/.test(secret))throw Error()
     const r=await api('sync-get',{key:await address(secret)})
     if(!r.version&&!create&&!google)throw Error()
     if(!confirm(r.version?T('Bu yedeği bağla ve eşitlemeyi aç?','Link this backup and enable sync?'):T('İlerleme şifrelenip sunucuya yedeklensin mi?','Encrypt and back up progress to the server?')))return
     save({secret,google,version:0,sig:null});go(p)
    }catch{notice(T('Bağlantı veya kod hatası.','Connection or code error.'))}
   }
   mount.append(box('sheet clubGrid',btn(T('Otomatik yedeklemeyi aç','Enable auto backup'),()=>connect(hex(crypto.getRandomValues(new Uint8Array(32))),false,true),'p'),input,btn(T('Kodu bağla','Connect code'),()=>connect(input.value.trim()))))
   const host=box('sheet');mount.append(host)
   try{
    const {client}=await api('status')
    if(client)host.append(btn(T('Google girişini yükle','Load Google sign-in'),()=>{
     const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client'
     script.onload=()=>{
      host.replaceChildren()
      google.accounts.id.initialize({client_id:client,callback:async({credential})=>{
       try{const r=await api('google',{credential});connect(r.secret,true)}catch{notice(T('Giriş başarısız','Login failed'))}
      }})
      google.accounts.id.renderButton(host,{theme:'outline',size:'large'})
     }
     script.onerror=()=>notice('Google · Offline')
     document.head.append(script)
    }))
    else host.remove()
   }catch{host.remove()}
  }
  mount.append(el('label',consent,T(' Kimliksiz açılış ve zafer sayaçlarına katıl',' Allow anonymous page and win counts')),link(T('Gizlilik','Privacy'),'gizlilik.html'))
 }
 if(base){
  metric(document.querySelector('#plus')?'plus':'classic')
  setInterval(()=>{if(!document.hidden)sync()},15000)
  addEventListener('online',()=>sync())
  addEventListener('visibilitychange',()=>{if(document.hidden)sync()})
  const status=async()=>{
   try{
    const r=await api('status')
    if(!r.maintenance){document.querySelector('#maint')?.remove();return}
    if(location.hash==='#admin'||document.querySelector('#maint'))return
    const banner=document.createElement('aside');banner.id='maint';banner.className='panel';banner.setAttribute('role','status')
    banner.textContent=T('Sunucu bakımda. Yerel Sudoku açık. Çevrimiçi odalar ve eşitleme geçici olarak durdu.','Server maintenance. Local Sudoku is available. Online rooms and sync are paused.')
    document.body.prepend(banner)
   }catch{}
  }
  status();setInterval(()=>{if(!document.hidden)status()},60000)
 }
 return {page,metric,sync}
})()
