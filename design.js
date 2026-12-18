window.applyDesign=()=>{
 let d={}
 try{d=JSON.parse(localStorage.getItem('sdk-design'))||{}}catch{}
 const root=document.documentElement.dataset
 root.glass=d.glass?'yes':'no';root.cells=['normal','round','paper'][d.cell||0]
 root.season=d.season===1?[5,2,3,4][Math.floor(((new Date().getMonth()+1)%12)/3)]:d.season||0
 const n=d.icon||0,manifest=document.querySelector('link[rel=manifest]')
 if(manifest)manifest.href=n?'manifest-'+n+'.json':'manifest.json'
 for(const link of document.querySelectorAll('link[rel=icon],link[rel=apple-touch-icon]'))link.href=n?'mark-'+n+'-192.png':'icon-192.png'
}
applyDesign()
