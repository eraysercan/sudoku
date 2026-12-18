// Deterministic variants. Build a solved Latin pattern, then remove only forced clues.
(function(root){
 const sizes={mini:[4,2,2,6],six:[6,2,3,14],killer:[9,3,3,14],hex:[16,4,4,114]}
 function puzzle(mode,seed){
  const [n,h,w,keep]=mode==='duel'?[9,3,3,36]:sizes[mode],range=k=>Array.from({length:k},(_,i)=>i)
  let z=seed>>>0
  const rand=()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/4294967296}
  function mix(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  const axis=k=>mix(range(n/k)).flatMap(g=>mix(range(k)).map(i=>g*k+i))
  const rows=axis(h),cols=axis(w),digits=mix(range(n)).map(i=>i+1)
  const ids=range(n*n)
  const solution=ids.map(i=>{const r=rows[Math.floor(i/n)];return digits[(r*w+Math.floor(r/h)+cols[i%n])%n]})
  const peers=ids.map(i=>ids.filter(j=>i!==j&&(i%n===j%n||Math.floor(i/n)===Math.floor(j/n)||Math.floor(i/(n*h))===Math.floor(j/(n*h))&&Math.floor(i%n/w)===Math.floor(j%n/w))))
  const cages=[],owner=[]
  if(mode==='killer'){
   for(const i of mix(ids.slice())){
    if(owner[i])continue
    const group={ids:[i],sum:solution[i]};cages.push(group);owner[i]=group
    const length=2+Math.floor(rand()*3)
    while(group.ids.length<length){
     const opts=group.ids.flatMap(j=>[j-n,j+n,...(j%n?[j-1]:[]),...(j%n<n-1?[j+1]:[])]).filter(j=>j>=0&&j<n*n&&!owner[j]&&!group.ids.some(k=>solution[k]===solution[j]))
     if(!opts.length)break
     const j=mix(opts)[0];owner[j]=group;group.ids.push(j);group.sum+=solution[j]
    }
    group.ids.sort((a,b)=>a-b)
   }
  }
  const clues=solution.slice()
  function forced(i){
   const cage=owner[i]
   if(cage&&cage.ids.every(j=>i===j||clues[j]))return true
   let bits=0
   for(const j of peers[i])if(clues[j])bits|=1<<(clues[j]-1)
   return (bits|1<<(solution[i]-1))===(1<<n)-1
  }
  let remaining=n*n
  if(mode==='killer'){
   for(const c of cages){clues[c.ids.at(-1)]=0;remaining--}
  }
  for(const i of mix(ids.slice()))if(remaining>keep&&clues[i]){
   if(forced(i)){clues[i]=0;remaining--;continue}
   const temp=clues.slice();clues[i]=0
   let progress=true
   while(progress){
    progress=false
    for(const j of ids)if(!clues[j]&&forced(j)){clues[j]=solution[j];progress=true}
   }
   const ok=clues.every(Boolean)
   clues.splice(0,clues.length,...temp)
   if(ok){clues[i]=0;remaining--}
  }
  return {n,h,w,clues,solution,cages,owner,peers}
 }
 function round(period,now=Date.now()){
  const d=Math.floor(now/86400000)
  return period==='week'?Math.floor((d+3)/7):d
 }
 function event(period,now=Date.now()){
  const k=round(period,now)
  return {mode:period==='week'?'killer':'six',seed:k*7919+(period==='week'?137:23)}
 }
 const api={sizes,puzzle,event,round}
 if(typeof module==='object')module.exports=api;else root.Variants=api
})(globalThis)

;(function(V){
 V.extra=['samurai','diagonal','jigsaw','thermo','knight','fog','giant']
 const basic=V.puzzle
 V.puzzle=function(mode,seed){
  if(!V.extra.includes(mode))return basic(mode,seed)
  let z=seed>>>0
  const rand=()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/4294967296}
  const range=n=>Array.from({length:n},(_,i)=>i)
  const mix=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  const n=mode==='giant'?25:mode==='samurai'?21:9,limit=n===21?9:n,w=limit===25?5:3
  const ids=range(n*n),solution=ids.map(()=>0),regions=[],units=[],peers=ids.map(()=>new Set()),paths=[]
  const digits=mix(range(limit).map(x=>x+1))
  const diagonal='123456789456789123789123456214365897368972514597814632941638275832547961675291348'
  const grids=n===21?[[6,6],[0,0],[0,12],[12,0],[12,12]]:[[0,0]]
  for(const [y,x] of grids){
   const cells=range(limit*limit).map(j=>(y+(j/limit|0))*n+x+j%limit)
   const raw=limit===9&&mode!=='knight'?basic('duel',Math.floor(rand()*4294967296)).solution:null
   const pat=cells.map((_,j)=>['diagonal','jigsaw'].includes(mode)?+diagonal[j]:raw?raw[j]:((j/limit|0)*w+Math.floor(j/(limit*w))+j%limit)%limit+1)
   const trans=digits.slice()
   cells.forEach((i,j)=>{if(solution[i])trans[pat[j]-1]=solution[i]})
   cells.forEach((i,j)=>{
    solution[i]=trans[pat[j]-1]
    regions[i]=Math.floor((i/n|0)/w)*n+Math.floor(i%n/w)
   })
   for(let k=0;k<limit;k++){
    units.push(cells.filter((_,j)=>j%limit===k),cells.slice(k*limit,k*limit+limit))
   }
  }
  const active=ids.filter(i=>solution[i])
  if(mode==='jigsaw'){
   const adj=i=>[i-9,i+9,i%9?i-1:-1,i%9<8?i+1:-1].filter(j=>j>=0&&j<81)
   const connected=r=>{
    const seen=new Set([regions.indexOf(r)])
    for(const i of seen)for(const j of adj(i))if(regions[j]===r)seen.add(j)
    return seen.size===9
   }
   const used=new Set()
   for(const i of mix(active.slice()))for(const j of active){
    const a=regions[i],b=regions[j]
    if(used.has(i)||used.has(j)||a===b||solution[i]!==solution[j]||!adj(i).some(k=>regions[k]===b)||!adj(j).some(k=>regions[k]===a))continue
    regions[i]=b;regions[j]=a
    if(connected(a)&&connected(b)){used.add(i);used.add(j)}else{regions[i]=a;regions[j]=b}
   }
  }
  for(const r of new Set(active.map(i=>regions[i])))units.push(active.filter(i=>regions[i]===r))
  if(mode==='diagonal')units.push(range(9).map(i=>10*i),range(9).map(i=>8+8*i))
  for(const u of units)for(const i of u)for(const j of u)if(i!==j)peers[i].add(j)
  if(mode==='knight')for(const i of active)for(const j of active)if(Math.abs((i/9|0)-(j/9|0))*Math.abs(i%9-j%9)===2)peers[i].add(j)
  if(mode==='thermo'){
   const used=new Set()
   for(const start of mix(active.slice())){
    if(used.has(start))continue
    const path=[start]
    while(path.length<5){
     const i=path.at(-1),j=mix([i-9,i+9,i%9?i-1:-1,i%9<8?i+1:-1]).filter(k=>!used.has(k)&&solution[k]>solution[i]).sort((a,b)=>solution[a]-solution[b])[0]
     if(j===undefined)break
     path.push(j)
    }
    if(path.length>=2){paths.push(path);path.forEach(j=>used.add(j))}
    if(paths.length===7)break
   }
  }
  const clues=solution.slice(),hidden=[]
  // Reverse removal order is a proof by singles, including the shared Samurai cells.
  for(const i of mix(active.slice())){
   const taken=new Set()
   for(const j of peers[i])if(clues[j])taken.add(clues[j])
   if(taken.size===limit-1){clues[i]=0;hidden.push(i)}
  }
  const fog=[]
  if(mode==='fog'){
   // A fogged clue appears after an adjacent earlier forced move.
   const filled=clues.slice()
   for(const i of hidden.slice().reverse()){
    const candidates=[i-9,i+9,i%9?i-1:-1,i%9<8?i+1:-1]
    for(const j of candidates)if(clues[j]&&!fog.includes(j)&&[...peers[i]].some(k=>k!==j&&filled[k]===solution[j])){
     if(hidden.every(k=>filled[k]||!peers[k].has(j)||[...peers[k]].some(l=>l!==j&&clues[l]&&!fog.includes(l)&&solution[l]===solution[j]))){fog.push(j);break}
    }
    filled[i]=solution[i]
   }
  }
  return {n,w,h:w,limit,clues,solution,owner:[],cages:[],peers:peers.map(p=>[...p]),regions,paths,units,fog}
 }
})(typeof module==='object'?module.exports:globalThis.Variants)
