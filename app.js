// Oyun sayfasına özel: menü, rozetler, tema, profil ve küçük sürprizler
Object.assign(EN,{"Oyun":"Game","Ayarlar":"Settings","Rozetler":"Badges","Menü":"Menu","Yeni rozet":"New badge","Adını ve seviyeni değiştir":"Change name and level","Android ve iOS uygulamaları planlanıyor":"Android and iOS apps are planned","Tema":"Theme","Nasıl oynanır?":"How to play","Rahat mod":"Relaxed mode","Sıradaki seviye":"Next level","Oyun bitti":"Game over"});
const BD=[["ilk","🏆","İlk zafer","First win","İlk bulmacanı çöz","Solve your first puzzle"],["hatasiz","🎯","Hatasız","Flawless","Hiç hata yapmadan bitir","Finish without a mistake"],["hizli","⚡","Şimşek","Lightning","Orta veya üstünü 5 dakikadan kısa sürede bitir","Finish Medium or harder in under 5 minutes"],["ipucusuz","🧠","Kendi aklıyla","Unaided","Orta veya üstünü ipucusuz bitir","Finish Medium or harder with no hints"],["zor","🔥","Zor’u yendin","Hard beaten","Zor veya Uzman çöz","Solve a Hard or Expert puzzle"],["usta","👑","Uzman","Expert","Uzman seviyesini çöz","Solve an Expert puzzle"],["gunluk","📅","Günün bulmacası","Daily puzzle","Günün bulmacasını çöz","Solve the daily puzzle"],["s3","🔗","3 gün seri","3-day streak","3 gün üst üste kazan","Win 3 days in a row"],["s7","🌟","7 gün seri","7-day streak","7 gün üst üste kazan","Win 7 days in a row"],["on","🎖️","10 zafer","10 wins","10 bulmaca çöz","Solve 10 puzzles"]];
const bn=id=>{const b=BD.find(x=>x[0]===id);return b?b[L!=="tr"?3:2]:id};
const NAME=()=>(ls.get("sdk-prof")||{}).n||"";
function ZEN(){return ls.get("sdk-zen")===1}
function dailyReward(){
 const day=dk(new Date()),rewards=ls.get("sdk-rewards")||{}
 if(rewards[day])return 0
 const xp=10+Math.min(6,Math.max(0,dstreak()-1))*5
 rewards[day]=xp;ls.set("sdk-rewards",rewards);return xp
}
function earn(){try{const b=ls.get("sdk-bd")||{},ne=[],add=id=>{if(!b[id]){b[id]=dk(new Date());ne.push(id)}},hard=S.d!=="Kolay";
add("ilk");if(!S.mis)add("hatasiz");if(hard&&!S.mixedMode&&(S.surv?600-S.t:S.t)<300)add("hizli");if(hard&&S.hi===3)add("ipucusuz");if(S.d==="Zor"||S.d==="Uzman")add("zor");if(S.d==="Uzman")add("usta");if(S.daily)add("gunluk");
const ds=dstreak();if(ds>=3)add("s3");if(ds>=7)add("s7");if(stat().w>=10)add("on");ls.set("sdk-bd",b);return ne}catch(e){return[]}}
function badges(){const b=ls.get("sdk-bd")||{},i=L!=="tr"?1:0;show("Rozetler","","Kapat",()=>$("#ov").classList.remove("sh"));
$("#om").innerHTML='<span class="bgs">'+BD.map(x=>'<span class="bg'+(b[x[0]]?" on":"")+'"><span class="e">'+x[1]+"</span><b>"+x[2+i]+"</b><small>"+x[4+i]+"</small></span>").join("")+"</span>"}
const greet=()=>{const h=new Date().getHours(),k=h>=5&&h<11?0:h<17?1:h<22?2:3;return(L!=="tr"?["Good morning","Good afternoon","Good evening","Good night"]:["Günaydın","İyi günler","İyi akşamlar","İyi geceler"])[k]};
const vib=n=>{if(!mute&&navigator.vibrate)navigator.vibrate(n*(ls.get("sdk-prefs")?.vibration??100)/100)};
function penalty(){if(!S||!S.surv||S.done)return;const inf=$("#info");if(!inf)return;
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){inf.classList.remove("hit");void inf.offsetWidth;inf.classList.add("hit");setTimeout(()=>inf.classList.remove("hit"),600);
const r=inf.getBoundingClientRect(),f=document.createElement("span");f.className="pen";f.textContent="−30 "+(L==="tr"?"sn":"s");f.style.left=(r.left+r.width/2)+"px";f.style.top=r.top+"px";document.body.append(f);setTimeout(()=>f.remove(),1100)}
setTimeout(()=>{if(typeof info==="function")info()},0)}
function syncSurv(){if(!S||S.done||S.mode)return;const on=ls.get("sdk-surv")===1;if(!!S.surv===on)return;if(S.clockStarted)S.mixedMode=true;resetClock(on);draw();save()}
{const o=sfx.ok,b=sfx.bad;sfx.ok=()=>{o();vib(12)};sfx.bad=()=>{b();vib(70);penalty()}}
function party(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;for(let i=0;i<28;i++){const e=document.createElement("span");e.textContent=["🎉","✨","⭐","🎊"][i%4];e.style.cssText="position:fixed;top:-30px;left:"+Math.random()*100+"vw;font-size:"+(16+Math.random()*16)+"px;z-index:8;pointer-events:none;animation:cf "+(2+Math.random()*2)+"s linear forwards";document.body.append(e);setTimeout(()=>e.remove(),4500)}}
const _show=show;
show=function(t,m,b,f){_show(t,m,b,f);const n=NAME(),o=$("#ot"),win=t==="Tebrikler!";
if(n&&(win||t==="Oyun bitti"))o.textContent=win?T(t).slice(0,-1)+", "+n+"!":T(t)+", "+n;
if(win){party();const D4=["Kolay","Orta","Zor","Uzman"],nx=D4[D4.indexOf(S.d)+1];if(!S.mis&&nx){$("#o1").textContent=T("Sıradaki seviye")+": "+T(nx);$("#o1").onclick=()=>{$("#df").value=nx;start(nx,Date.now()%1e9+1e6)}}}
if(typeof rs==="function")rs()};
let rs;
(()=>{
const st=document.createElement("style");
st.textContent='body{-webkit-tap-highlight-color:transparent;overscroll-behavior-y:none}button,select,.c{touch-action:manipulation}@keyframes cf{to{transform:translateY(105vh) rotate(540deg);opacity:.8}}#hd{justify-content:flex-start;gap:10px}#hd h1{flex:1;margin:0}#mn{font-size:1.3rem;padding:6px 12px}#gt{width:var(--s);font-weight:700;font-size:1.05rem}'
+'#sh2{position:fixed;inset:0;background:rgba(10,16,30,.55);display:none;align-items:flex-end;justify-content:center;z-index:6}#sh2.sh{display:flex}#sh2 .cd{background:var(--card);color:var(--ink);width:min(100%,520px);max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:10px}#sh2 .hd{display:flex;justify-content:space-between;align-items:center;font-size:1.15rem}#sh2 h3{margin:6px 0 0;font-size:.95rem;opacity:.7}#sh2 .gp{display:grid;grid-template-columns:1fr 1fr;gap:8px}#sh2 #df,#sh2 #pf{grid-column:1/-1}#sh2 .tw{display:flex;flex-wrap:wrap;gap:6px}#sh2 .tw button.on,#sh2 #zn.on,#sh2 #sv.on{background:var(--acc);color:#fff;border-color:var(--acc)}#sh2 small{opacity:.75}#sh2 details{border:1.5px solid var(--line);border-radius:12px;padding:8px 12px}#sh2 summary{font-weight:700;cursor:pointer}#sh2 .how{width:auto;font-size:.9rem}#sh2 .how h2{font-size:1rem}'
+'#info.hit{animation:shk .5s;color:var(--err)}.pen{position:fixed;transform:translateX(-50%);z-index:8;pointer-events:none;font-weight:800;font-size:1.3rem;color:var(--err);background:var(--card);border:2px solid var(--err);border-radius:999px;padding:2px 12px;animation:pen 1.1s ease-out forwards}@keyframes shk{0%,100%{transform:none}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}@keyframes pen{0%{opacity:0;transform:translate(-50%,6px) scale(.7)}15%{opacity:1;transform:translate(-50%,0) scale(1.15)}100%{opacity:0;transform:translate(-50%,-48px) scale(1)}}'
+'.bgs{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;text-align:left}.bg{display:flex;flex-direction:column;gap:2px;padding:8px;border:1.5px solid var(--line);border-radius:12px;opacity:.4}.bg.on{opacity:1;border-color:var(--acc)}.bg .e{font-size:1.6rem}.bg small{font-size:.75rem}';
document.head.appendChild(st);
const sh=document.createElement("div");sh.id="sh2";
sh.innerHTML='<div class="cd"><div class="hd"><b id="gr"></b><button id="x2" aria-label="Close">✕</button></div><h3 id="h1"></h3><div class="gp" id="g1"></div><h3 id="h2"></h3><div class="gp" id="g2"></div><h3 id="h3"></h3><div class="tw" id="tw"></div><small id="sn"></small></div>';
document.body.append(sh);
const span=$("#lg").parentElement,row=span.parentElement,p1=$("#nw").parentElement,p2=$("#fn").parentElement,p3=$("#gd").parentElement,g1=$("#g1"),g2=$("#g2");
const bgb=document.createElement("button");bgb.id="bgb";bgb.onclick=badges;
const pf=document.createElement("button");pf.id="pf";pf.onclick=()=>{close();onboard(true)};
const zn=document.createElement("button");zn.id="zn";zn.onclick=()=>{ls.set("sdk-zen",ZEN()?0:1);rs();info()};
const sv=document.createElement("button");sv.id="sv";sv.onclick=()=>{ls.set("sdk-surv",ls.get("sdk-surv")===1?0:1);syncSurv();rs()};
g1.append($("#df"),$("#nw"),$("#dy"),$("#fn"),$("#sa"),bgb,$("#sh"));
const gdet=document.createElement("details"),gsm=document.createElement("summary");gdet.append(gsm);document.querySelectorAll(".how").forEach(h=>gdet.append(h));g1.after(gdet);
g2.append($("#mu"),zn,sv,$("#lg"),$("#ins"),$("#og"),$("#gd"),pf);$("#gd").hidden=true;
[p1,p2,p3].forEach(p=>{if(p&&p!==span)p.remove()});
const mn=document.createElement("button");mn.id="mn";mn.textContent="☰";mn.setAttribute("aria-label","Menu");
row.id="hd";row.prepend(mn);span.remove();
const gt=document.createElement("div");gt.id="gt";$("#info").parentElement.before(gt,$("#bt"));
const tw=$("#tw");function refreshThemes(){for(const [key,tr,en,rule] of specialThemes)if((ls.get("sdk-bd")||{})[rule])THEMES[key]=[tr,en];Object.keys(THEMES).forEach(k=>{if(tw.querySelector("[data-t="+k+"]"))return;const b=document.createElement("button");b.dataset.t=k;b.onclick=()=>{setTheme(k);rs()};tw.append(b)})}
rs=function(){refreshThemes();const p=ls.get("sdk-prof")||{},cur=ls.get("sdk-th")||"auto",i=L!=="tr"?1:0,n=p.n,ds=dstreak();
gt.textContent=(ls.get("sdk-avatar")?ls.get("sdk-avatar")+" ":"")+greet()+(n?", "+n:"")+" 👋"+(ds?"   🔥 "+ds:"");$("#gr").textContent=n?T("Menü")+" · "+n:T("Menü");$("#h3").textContent=T("Tema");
bgb.textContent=""+T("Rozetler");gsm.textContent=""+T("Nasıl oynanır?");pf.textContent=T("Adını ve seviyeni değiştir");zn.textContent=""+T("Rahat mod")+": "+T(ZEN()?"açık":"kapalı");zn.classList.toggle("on",ZEN());sv.textContent=""+T("Hayatta Kalma")+": "+T(ls.get("sdk-surv")===1?"açık":"kapalı");sv.classList.toggle("on",ls.get("sdk-surv")===1);sv.title=L==="tr"?"10 dk geri sayım, her hata -30 sn. İlk boş hücre seçiminde başlar.":"10-min countdown, each mistake -30s. Starts on the first empty cell selection.";$("#lg").title=L==="tr"?"Dil seç":"Select language";
$("#sn").textContent="📱 "+T("Android ve iOS uygulamaları planlanıyor");$("#club").textContent=""+(L==="tr"?"Oyuncu merkezi":"Player hub");tw.querySelectorAll("button").forEach(b=>{b.textContent=THEMES[b.dataset.t][i];b.classList.toggle("on",b.dataset.t===cur)});$("#mu").setAttribute("aria-label","Sound")};
const club=document.createElement("button");club.id="club";club.onclick=()=>{save();location.href="plus.html#club"};g1.append(club)
const open=()=>{pauseClock();rs();sh.classList.add("sh")},close=()=>sh.classList.remove("sh");
$("#fn").addEventListener("click",()=>{if(S.pz)unpauseClock()},true)
mn.onclick=open;$("#x2").onclick=close;sh.onclick=e=>{if(e.target===sh)close()};
["nw","dy","sa","bgb","fn","og"].forEach(id=>$("#"+id).addEventListener("click",close));
$("#lg").addEventListener("click",()=>setTimeout(rs,50));rs();
})();
syncSurv();

;(()=>{
 const extra=document.createElement('button')
 extra.id='puzzles'
 extra.onclick=()=>{save();location.href='plus.html'}
 document.getElementById('g1').append(extra)
})()
