// Local OCR for printed digits. Correct the four grid corners, then review every clue.
window.scanBoard=({tr,el,row,btn,screen,content,play})=>{
 const camera=el('input'),file=el('input'),canvas=el('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true})
 const note=el('small'),controls=el('div')
 let image,corners=[],index=0
 function render(){
  ctx.drawImage(image,0,0,canvas.width,canvas.height)
  ctx.strokeStyle='#1685ff';ctx.lineWidth=4;ctx.beginPath()
  corners.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.stroke()
  corners.forEach(([x,y],i)=>{ctx.fillStyle=i===index?'#ff8a15':'#1685ff';ctx.beginPath();ctx.arc(x,y,11,0,7);ctx.fill()})
 }
 for(const f of [file,camera]){
  f.hidden=true;f.type='file';f.accept='image/*'
  f.onchange=async()=>{
   if(!f.files[0])return
   try{
    image=await createImageBitmap(f.files[0]);const scale=900/Math.max(image.width,image.height)
    canvas.width=Math.round(image.width*scale);canvas.height=Math.round(image.height*scale)
    corners=[[0,0],[canvas.width,0],[canvas.width,canvas.height],[0,canvas.height]];index=0;render()
    note.textContent=tr('Tablonun dış köşelerine sol üstten başlayarak saat yönünde dokun. Tam kırpılmışsa doğrudan oku.','Tap outer corners clockwise from top left. If already cropped, read directly.')
    controls.replaceChildren(btn(tr('Tabloyu oku','Read grid'),recognize,'readGrid'))
   }catch{note.textContent=tr('Resim açılamadı. JPG veya PNG dene.','Try a JPG or PNG photo.')}
  }
 }
 camera.setAttribute('capture','environment')
 canvas.onpointerdown=e=>{if(!image)return;const r=canvas.getBoundingClientRect();corners[index]=[(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height];index=(index+1)%4;render()}
 screen(tr('Sudoku tara','Scan Sudoku'),el('small',tr('Basılı, net ve karşıdan çekilmiş bir tablo kullan. Fotoğraf gönderilmez.','Use a sharp, front-facing printed grid. Photos stay local.')),row(btn(tr('Kamera','Camera'),()=>camera.click()),btn(tr('Galeri','Gallery'),()=>file.click())),camera,file,note,canvas,controls)
 function glyph(pixels,size){
  const level=i=>pixels[4*i]*.3+pixels[4*i+1]*.6+pixels[4*i+2]*.1
  let avg=0
  for(let i=0;i<size*size;i++)avg+=level(i)
  const cutoff=avg/(size*size)*.72,ink=[]
  let x0=size,y0=size,x1=0,y1=0
  for(let i=0;i<size*size;i++)if(level(i)<cutoff){
   const x=i%size,y=i/size|0;ink.push([x,y]);x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1)
  }
  if(ink.length<30||y1-y0<10)return null
  const result=new Float32Array(144)
  for(const [x,y] of ink)result[Math.floor((y-y0)*12/(1+y1-y0))*12+Math.floor((x-x0)*12/(1+x1-x0))]++
  return result.map(x=>Math.min(1,x*144/((1+x1-x0)*(1+y1-y0))))
 }
 function recognize(){
  ctx.drawImage(image,0,0,canvas.width,canvas.height)
  const raw=ctx.getImageData(0,0,canvas.width,canvas.height).data
  const tmp=el('canvas');tmp.width=tmp.height=48
  const c=tmp.getContext('2d',{willReadFrequently:true}),templates=[]
  for(const family of ['Arial','serif','monospace','system-ui','"Bricolage Grotesque"'])for(const bold of [400,700])for(let d=1;d<=9;d++){
   c.fillStyle='white';c.fillRect(0,0,48,48);c.fillStyle='black';c.font=bold+' 38px '+family;c.textAlign='center';c.fillText(d,24,37)
   templates.push([d,glyph(c.getImageData(0,0,48,48).data,48)])
  }
  const vals=Array.from({length:81},(_,i)=>{
   const pix=new Uint8ClampedArray(48*48*4)
   for(let k=0;k<48*48;k++){
    const u=(i%9+.12+.76*(k%48)/48)/9,v=((i/9|0)+.12+.76*(k/48|0)/48)/9
    const xy=[0,1].map(j=>Math.floor((1-v)*((1-u)*corners[0][j]+u*corners[1][j])+v*((1-u)*corners[3][j]+u*corners[2][j])))
    const off=4*(xy[0]+canvas.width*xy[1]);pix.set(raw.subarray(off,off+4),4*k)
   }
   const g=glyph(pix,48);if(!g)return 0
   let best=28,n=0
   for(const [d,t] of templates){if(!t)continue;const score=t.reduce((s,x,k)=>s+(x-g[k])**2,0);if(score<best){best=score;n=d}}
   return n
  })
  review(vals)
 }
 function review(vals){
  const grid=el('div'),keys=el('div'),msg=el('small');grid.className='mini';keys.className='keys';let sel=0
  const paint=()=>{const g=vals.slice();grid.replaceChildren(...vals.map((v,i)=>{
   const b=btn(v?String(v):'',()=>{sel=i;paint()});g[i]=0;const bad=v&&!ok(g,i,v);g[i]=v
   b.className=(i===sel?'now ':'')+(bad?'wrong':'');return b
  }));msg.textContent=vals.filter(Boolean).length+tr(' rakam · Düzeltmek için kareyi seç.',' clues · Tap to correct.')}
  for(let k=0;k<=9;k++)keys.append(btn(k?String(k):'×',()=>{vals[sel]=k;paint()}))
  const start=btn(tr('Kontrol et ve oyna','Check and play'),()=>{
   const g=vals.slice()
   if(g.filter(Boolean).length<17||grid.querySelector('.wrong')){msg.textContent=tr('En az 17 rakam gerekli. Çakışmaları düzelt.','Use at least 17 clues. Correct conflicts.');return}
   if(!g.includes(0)){msg.textContent=tr('Tablo zaten dolu.','Grid already full.');return}
   let budget=150000,solution,found=0
   function solve(){
    if(--budget<0||found>=2)return
    let best=-1,choices
    for(let j=0;j<81;j++)if(!g[j]){
     const opts=[1,2,3,4,5,6,7,8,9].filter(n=>ok(g,j,n))
     if(!opts.length)return
     if(!choices||opts.length<choices.length){choices=opts;best=j}
    }
    if(best<0){found++;solution=g.slice();return}
    for(const n of choices){g[best]=n;solve();g[best]=0;if(found>=2||budget<0)return}
   }
   solve()
   if(found!==1||budget<0){msg.textContent=tr('Tek çözüm doğrulanamadı. Rakamları kontrol et.','Could not verify a unique solution. Review the digits.');return}
   play({puz:vals.slice(),sol:solution})
  },'playPhoto')
  controls.replaceChildren(msg,grid,keys,start);paint();msg.scrollIntoView({block:'start'})
 }
}
