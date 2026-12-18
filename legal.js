(()=>{
 const keys=['sdk-sync','sdk-design','sdk-tallies','sdk-consent','sdk-country','sdk-style','sdk-life','sdk-library','sdk-path','sdk-ghost','sdk-drills','sdk-friends','sdk-progress','sdk-shields','sdk-prefs','sdk-replay','sdk-classic','sdk','sdk-avatar','sdk-bd','sdk-best','sdk-bests','sdk-days','sdk-lang','sdk-mu','sdk-player','sdk-plus-1','sdk-plus-save','sdk-probe','sdk-prof','sdk-rewards','sdk-room','sdk-secret','sdk-st','sdk-surv','sdk-th','sdk-zen']
 const excluded=new Set(['sdk-sync','sdk-friends','sdk-room','sdk-secret','sdk-player','sdk-probe'])
 const status=document.getElementById('result')
 const t=window.TT
 document.getElementById('export').onclick=()=>{
  try{
   const data={}
   for(const k of keys){
    if(excluded.has(k))continue
    const value=localStorage.getItem(k)
    if(value!==null)data[k]=JSON.parse(value)
   }
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
   a.download='SudoVivo-'+new Date().toISOString().slice(0,10)+'.json'
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   status.textContent=t('Dosya hazır. Kopyayı güvenli bir yerde tut.','File ready. Keep the copy private.')
  }catch{status.textContent=t('Veriler okunamadı. Tarayıcı izinlerini kontrol et.','Could not read saves. Check browser permissions.')}
 }
 document.getElementById('erase').onclick=()=>{
  const warning=t('Bu tarayıcıdaki SudoVivo kayıtları ve gizli yedek kodu silinsin mi? Bulut yedeği kalır. Kodunu saklamadıysan yedeğe erişimi kaybedebilirsin. Bu işlem geri alınamaz.','Erase local SudoVivo saves and the secret code? The cloud copy stays online. Without your code you may lose access to it. This cannot be undone.')
  if(!confirm(warning))return
  try{
   for(const k of keys)localStorage.removeItem(k)
   sessionStorage.removeItem('sv-welcome')
   localStorage.setItem('sdk-wipe',String(Date.now()))
   localStorage.removeItem('sdk-wipe')
   delete document.documentElement.dataset.theme
   status.textContent=t('Yerel kayıtlar silindi.','Local saves deleted.')
  }catch{status.textContent=t('Silme tamamlanamadı. Tarayıcı ayarlarını kontrol et.','Deletion incomplete. Check browser settings.')}
 }
})()
