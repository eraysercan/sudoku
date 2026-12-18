const D={Kolay:40,Orta:34,Zor:29,Uzman:25};
const mk=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const shuf=(a,r)=>{for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ok=(g,i,v)=>{const r=i/9|0,c=i%9;for(let k=0;k<9;k++)if(g[r*9+k]===v||g[k*9+c]===v)return false;const br=r-r%3,bc=c-c%3;for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(g[(br+a)*9+bc+b]===v)return false;return true};
function count(g,lim){let best=-1,bn=10;for(let i=0;i<81;i++)if(!g[i]){let n=0;for(let v=1;v<10;v++)if(ok(g,i,v))n++;if(n<bn){bn=n;best=i;if(!n)return 0}}
if(best<0)return 1;let t=0;for(let v=1;v<10;v++)if(ok(g,best,v)){g[best]=v;t+=count(g,lim-t);g[best]=0;if(t>=lim)break}return t}
function sol(g){let b=-1,bn=10;for(let i=0;i<81;i++)if(!g[i]){let n=0;for(let v=1;v<10;v++)if(ok(g,i,v))n++;if(n<bn){bn=n;b=i;if(!n)return null}}
if(b<0)return g.slice();for(let v=1;v<10;v++)if(ok(g,b,v)){g[b]=v;const r=sol(g);g[b]=0;if(r)return r}return null}
function fill(g,r){const i=g.indexOf(0);if(i<0)return true;for(const v of shuf([1,2,3,4,5,6,7,8,9],r))if(ok(g,i,v)){g[i]=v;if(fill(g,r))return true;g[i]=0}return false}
function gen(seed,d){const r=mk(seed),g=Array(81).fill(0);fill(g,r);const s=g.slice(),p=g.slice();let n=81;
for(const i of shuf([...Array(81).keys()],r)){if(n<=D[d])break;const v=p[i];p[i]=0;if(count(p.slice(),2)!==1)p[i]=v;else n--}return{sol:s,puz:p}}
