const scope=self.registration.scope
const prefix='sdk:'+scope+':',cache=prefix+'19'
const files=['deluxe.css','design.js','awards.js','connect.js','mark-1-192.png','mark-1-512.png','mark-2-192.png','mark-2-512.png','manifest-1.json','manifest-2.json','intro.css','welcome.js','languages.js','explore.js','social.js','studio.js','studio.css','scan.js','kosullar.html','legal.js','legal.css','font.css','FONT-LICENSE.txt','bricolage-grotesque-latin-ext-wght-normal.woff2','bricolage-grotesque-latin-wght-normal.woff2','bricolage-grotesque-vietnamese-wght-normal.woff2','./','index.html','ogren.html','taktik.html','cozucu.html','yazdir.html','hakkinda.html','gizlilik.html','nav.js','nav.js?v=14','app.js?v=13','club.js','lib.js','site.css','brand.css','manifest.json','icon-192.png','icon-512.png','plus.html','plus.css','variants.js','plus.js','config.js','Sudoku-4-Gun.pdf']
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys()){
 if(name.startsWith(prefix)&&name!==cache)await caches.delete(name)
 if(name==='sudoku-v9'&&await (await caches.open(name)).match(new URL('index.html',scope)))await caches.delete(name)
 }
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 const url=new URL(req.url)
 const name=url.pathname.slice(new URL(scope).pathname.length)||'./'
 if(!files.includes(name)&&!files.includes(name+url.search))return
 e.respondWith((async()=>{
 const c=await caches.open(cache)
 try{
 const res=await fetch(req)
 if(res.ok&&res.status===200&&!res.redirected&&!url.search)await c.put(req,res.clone()).catch(()=>{})
 return res
 }catch{return await c.match(req,{ignoreSearch:true})||Response.error()}
 })())
})
