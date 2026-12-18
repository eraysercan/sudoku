(()=>{
const THEMES={oled:["OLED","OLED"],clock:["Gece / gündüz","Day / night"],auto:["Otomatik","Auto"],light:["Açık","Light"],dark:["Koyu","Dark"],ocean:["Okyanus","Ocean"],forest:["Orman","Forest"],sunset:["Gün batımı","Sunset"]};
window.THEMES=THEMES;
window.specialThemes=[...["jade","sand","berry","ice","orbit"].map((k,i)=>[k,["Yeşim","Kum","Böğürtlen","Buz","Yörünge"][i],["Jade","Sand","Berry","Ice","Orbit"][i],k]),["aurora","Kutup ışığı","Aurora","aurora"],["dusk","Alacakaranlık","Dusk","dusk"],["iris","İris","Iris","ilk"],["lagoon","Lagün","Lagoon","hatasiz"],["amber","Kehribar","Amber","s3"]]
try{const badges=JSON.parse(localStorage.getItem("sdk-bd"))||{}
 for(const [key,tr,en,rule] of specialThemes)if(badges[rule])THEMES[key]=[tr,en]
}catch{}
window.setTheme=t=>{const r=document.documentElement;if(t==="clock")r.dataset.theme=(new Date().getHours()>=19||new Date().getHours()<7)?"dark":"light";else if(t==="auto")delete r.dataset.theme;else r.dataset.theme=t;try{localStorage.setItem("sdk-th",JSON.stringify(t))}catch(e){}};
try{const t=JSON.parse(localStorage.getItem("sdk-th"));if(t==="clock")setTheme(t);else if(t&&t!=="auto")document.documentElement.dataset.theme=t}catch(e){}
setInterval(()=>{try{if(JSON.parse(localStorage.getItem("sdk-th"))==="clock")setTheme("clock")}catch{}},60000);const gl=()=>{let l=null;try{l=JSON.parse(localStorage.getItem("sdk-lang"))}catch(e){}return l||((navigator.language||"tr").startsWith("tr")?"tr":"en")};
window.TT=(a,b)=>{const l=gl();return l==="tr"?a:b};
const st=document.createElement("style");
st.textContent='html[lang=tr] .en{display:none}html:not([lang=tr]) .tr{display:none}'
+':root[data-theme=ocean]{--bg:#0c2233;--ink:#e3f2f9;--line:#3b6a85;--acc:#2297c4;--peer:#14384f;--same:#1f5673;--card:#102c40;--err:#ff7a70}'
+':root[data-theme=forest]{--bg:#e8f0e4;--ink:#1f3326;--line:#a3b8a0;--acc:#2e7d4f;--peer:#d3e5d0;--same:#b4d4b3;--card:#f8fcf6;--err:#c9453a}'
+':root[data-theme=sunset]{--bg:#fbe6e0;--ink:#3a2133;--line:#d3a9b8;--acc:#c2335e;--peer:#f6cfd7;--same:#eeaabd;--card:#fff6f6;--err:#b3261e}'
+'.sn{max-width:520px;width:100%;margin:0 auto;padding:10px 12px 0;display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center}.sn a{color:var(--ink);text-decoration:none;padding:6px 10px;border-radius:999px;font-weight:700;font-size:.9rem;display:flex;align-items:center;gap:5px}.sn a i{font-style:normal}.sn a.on{background:var(--acc);color:#fff}'
+'.sf{text-align:center;font-size:.85rem;opacity:.75;padding:16px 12px 28px}.sf a{color:inherit}.sf button.lk{background:none;border:0;padding:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer}'
+'@media(max-width:640px){.sn{position:fixed;left:0;right:0;bottom:0;max-width:none;z-index:4;background:var(--card);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px));flex-wrap:nowrap;justify-content:space-around;gap:0}.sn a{flex:1;flex-direction:column;gap:0;font-size:.68rem;padding:4px 2px;border-radius:12px}.sn a i{font-size:1.2rem}body{padding-bottom:82px!important}}'
+'#ob{position:fixed;inset:0;z-index:9;background:rgba(10,16,30,.72);display:flex;align-items:center;justify-content:center;padding:16px}#ob .oc{background:var(--card);color:var(--ink);border-radius:16px;padding:22px;max-width:360px;width:100%;display:flex;flex-direction:column;gap:10px;max-height:94vh;overflow:auto}#ob h2{margin:0}#ob p{margin:0;font-weight:700}#ob input{font:inherit;padding:10px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink)}#ob .ol{display:flex;flex-direction:column;gap:6px}#ob button{font:inherit;color:var(--ink);background:var(--card);border:1.5px solid var(--line);border-radius:10px;padding:10px;cursor:pointer}#ob button.on,#ob button.p{background:var(--acc);color:#fff;border-color:var(--acc)}#ob button:disabled{opacity:.4}#ob small{opacity:.75}#ob button.lk{background:none;border:0;text-decoration:underline;padding:4px}'
+'#lgn{position:fixed;inset:0;z-index:10;background:rgba(10,16,30,.6);display:flex;align-items:center;justify-content:center;padding:20px}#lgn .lb{background:var(--card);color:var(--ink);border-radius:16px;padding:20px;max-width:340px;width:100%}#lgn h3{margin:0 0 12px;text-align:center}#lgn .ll{display:grid;grid-template-columns:1fr 1fr;gap:8px}#lgn button{font:inherit;color:var(--ink);background:var(--card);border:1.5px solid var(--line);border-radius:10px;padding:10px;cursor:pointer}#lgn button.on{background:var(--acc);color:#fff;border-color:var(--acc)}'
+'@media print{.sn,.sf{display:none}}';
document.head.appendChild(st);
const glyphs=[
'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18',
'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10l2 2 4-4',
'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11h1',
'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
'M9 18h6M10 21h4M9 15c0-2-4-3-4-7a7 6 0 0 1 14 0c0 4-4 5-4 7',
'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.6'
]
const symbol=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[i]+'"/></svg>'
st.textContent+='.sn a{font-size:.82rem;padding:7px 6px}.sn a.on{background:color-mix(in srgb,var(--acc) 12%,var(--card));color:var(--ink)}.sn a.on svg{color:var(--acc)}@media(max-width:640px){.sn a{gap:4px;font-size:clamp(.55rem,2.7vw,.7rem);padding:5px 1px}.sn a svg{width:19px;height:19px}}'
const P=[["index.html","🎮","Oyna","Play"],["cozucu.html","🧩","Çözücü","Solver"],["yazdir.html","🖨️","Yazdır","Print"],["ogren.html","📖","Öğren","Learn"],["taktik.html","🧠","Taktikler","Tactics"],["hakkinda.html","ℹ️","Hakkında","About"]],cur=location.pathname.split("/").pop()||"index.html";
const n=document.createElement("nav"),f=document.createElement("footer"),own=!!document.getElementById("lg");n.className="sn";f.className="sf";
const LN={tr:"Türkçe",en:"English",zh:"中文",es:"Español",ar:"العربية",fr:"Français",pt:"Português",ru:"Русский",ka:"ქართული",ja:"日本語"};
for(const x of window.moreLanguages||[])LN[x.code]=x.name;function render(){const l=gl(),en=l!=="tr";if(!own){document.documentElement.lang=en?"en":"tr";document.documentElement.dir=l==="ar"?"rtl":"ltr"}n.innerHTML=P.map((p,i)=>'<a href="'+p[0]+'"'+((p[0]===cur||(i===0&&cur==='plus.html'))?' class="on"':"")+">"+symbol(i)+"<span>"+p[en?3:2]+"</span></a>").join("");f.innerHTML='© eraysercan · <a href="gizlilik.html">'+(en?"Privacy":"Gizlilik")+"</a> · <a href='kosullar.html'>"+(en?"Terms":"Koşullar")+"</a>"+(own?"":' · <button class="lk" id="lgf">🌐 '+(LN[l]||LN.en)+"</button>")}
function pick(){if(document.getElementById("lgn"))return;const o=document.createElement("div"),cl=gl();o.id="lgn";o.innerHTML='<div class="lb"><h3>Dil seç / Select language</h3><div class="ll">'+Object.keys(LN).map(k=>'<button data-c="'+k+'"'+(k===cl?' class="on"':"")+">"+(k===cl?"✓ ":"")+LN[k]+"</button>").join("")+"</div></div>";o.onclick=e=>{if(e.target===o){o.remove();return}const b=e.target.closest("button");if(!b)return;try{localStorage.setItem("sdk-lang",JSON.stringify(b.dataset.c))}catch(x){}o.remove();render();window.dispatchEvent(new Event("sdk-lang"))};document.body.append(o)}
document.addEventListener("click",e=>{if(e.target.id==="lgf")pick()});
window.addEventListener("sdk-lang",render);
window.onboard=force=>{try{if(document.getElementById("ob"))return;const en=gl()!=="tr",tx=(a,b)=>en?b:a,o=document.createElement("div");o.id="ob";let prev={};try{prev=JSON.parse(localStorage.getItem("sdk-prof"))||{}}catch(e){}let nm=prev.n||"";
const fin=lv=>{try{localStorage.setItem("sdk-prof",JSON.stringify({n:nm,l:lv}))}catch(e){}o.remove();if(force){location.reload();return}try{localStorage.removeItem("sdk")}catch(e){}const ch=/^#meydan/.test(location.hash);location.href=lv===0&&!ch?"ogren.html":"index.html"+(ch?location.hash:"")};
const s2=()=>{o.innerHTML='<div class="oc"><h2 id="obh"></h2><p>'+tx("Sudoku’yu ne kadar biliyorsun?","How well do you know Sudoku?")+'</p><div class="ol"><button data-l="0">'+tx("Hiç bilmiyorum","Not at all")+'</button><button data-l="1">'+tx("Biraz biliyorum","A little")+'</button><button data-l="2">'+tx("İyiyim","I’m good")+"</button></div></div>";o.querySelector("#obh").textContent=nm?tx("Merhaba, ","Hello, ")+nm+" 👋":tx("Merhaba! 👋","Hello! 👋");o.querySelectorAll(".ol button").forEach(b=>b.onclick=()=>fin(+b.dataset.l))};
o.innerHTML='<div class="oc"><h2>'+tx("Hoş geldin! 👋","Welcome! 👋")+"</h2><p>"+tx("Sana ne diyelim?","What should we call you?")+'</p><input id="obn" maxlength="20" autocomplete="off" placeholder="'+tx("Adın veya takma adın","Your name or nickname")+'"><button class="p" id="obg" disabled>'+tx("Devam","Continue")+'</button><button class="lk" id="obs">'+tx("Şimdilik atla","Skip for now")+"</button><small>"+tx("Gerçek adın gerekmez. Takma adın cihazında ve seçersen şifreli yedeğinde tutulur.","No real name needed. Your nickname stays on this device and in any encrypted backup you choose to make.")+"</small><small>"+tx("Android ve iOS uygulamaları planlanıyor.","Android and iOS apps are planned.")+"</small></div>";
const links=document.createElement("small")
links.innerHTML='<a href="gizlilik.html">'+tx("Gizlilik","Privacy")+'</a> · <a href="kosullar.html">'+tx("Kullanım koşulları","Terms of use")+'</a>'
o.querySelector(".oc").append(links)
document.body.append(o);const i=o.querySelector("#obn"),g=o.querySelector("#obg");i.value=nm;g.disabled=!nm;i.oninput=()=>{g.disabled=!i.value.trim()};i.onkeydown=e=>{if(e.key==="Enter"&&!g.disabled)g.click()};g.onclick=()=>{nm=i.value.trim().slice(0,20);s2()};o.querySelector("#obs").onclick=()=>{nm="";s2()};i.focus()}catch(e){}};
addEventListener('storage',e=>{
 if(e.key==='sdk-wipe'&&e.newValue&&['index.html','plus.html'].includes(cur)){
  window.svCleared=true
  location.replace('gizlilik.html#data')
 }
})
document.body.prepend(n);document.body.append(f);render();
try{if(!location.hash.startsWith("#grid-")&&!localStorage.getItem("sdk-prof")&&!/gizlilik|kosullar|hakkinda|plus/.test(cur))onboard()}catch(e){}
})();
