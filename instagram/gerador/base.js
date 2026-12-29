// Peças visuais da Cuesta Rank (cores, fontes, relevo, ilustrações)
const fs=require('fs');
const V='#12372A',C='#F6F1E7',T='#B4481F',L='#DDE6D8',M='#2C5444',T2='#C4532D';
const themes={
 verde:{bg:V,fg:C,ac:C,tag:1,layers:[M,T2,L,C],logo:[C,T2],on:V},
 creme:{bg:C,fg:V,ac:T,layers:[L,T,M,V],logo:[V,T],on:C},
 claro:{bg:L,fg:V,ac:T,layers:['#C3D1BD',T,M,V],logo:[V,T],on:C},
 terra:{bg:T,fg:C,ac:C,layers:['#C9683F',L,M,V],logo:[C,V],on:C}};
const logo=(t,s=60)=>`<div class="logo"><svg width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M4 86L30 68L44 72L62 28H96V86Z" fill="${t.logo[0]}"/><path d="M4 72L30 54L44 58L62 14H96" fill="none" stroke="${t.logo[1]}" stroke-width="7"/></svg><b>Cuesta Rank</b></div>`;
// pontos [x, altura a partir da base]; janela x0..x0+1080
function ridge(t,pts,H,x0=0){const d=[[0,0],[22,34],[34,52],[66,88]];
 return `<svg class="rel" width="1080" height="${H}" viewBox="${x0} 0 1080 ${H}">`+t.layers.map((c,i)=>{const p=pts.map(([x,h])=>[x+d[i][0],H-h+d[i][1]]);
 return `<path fill="${c}" d="M${pts[0][0]-300} ${H+5}L${pts[0][0]-300} ${p[0][1]}L${p.map(q=>q.join(' ')).join('L')}L${p.at(-1)[0]+400} ${p.at(-1)[1]}V${H+5}Z"/>`}).join('')+'</svg>'}
const hAt=(pts,x)=>{for(let i=1;i<pts.length;i++)if(x<=pts[i][0]){const[a,b]=[pts[i-1],pts[i]];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return pts.at(-1)[1]};
const slides=[];
const add=(name,t,H,body,rel='')=>slides.push({name,html:`<section id="s${slides.length}" style="height:${H}px;background:${t.bg};color:${t.fg};--ac:${t.ac};--on:${t.on}" class="${t.tag?'tag':''}">${rel}${body}</section>`});
const pin=(pts,x,H,x0,label,t)=>{const y=H-hAt(pts,x);return `<div class="pin" style="left:${x-x0}px;top:${y}px;--c:${t.fg}"><i></i><span>${label}</span></div>`};

// ---------- ilustrações ----------
function shop(mode='on',o={}){const g=mode==='ghost',lit=mode==='on',w=o.w||260;const wall=mode==='dim'?'#8FA79A':C,a1=mode==='dim'?'#5E7D6E':(o.a1||T),a2=mode==='dim'?'#8FA79A':C,win=lit?T:(mode==='half'?L:'#5E7D6E');
 if(g)return `<svg width="${w}" viewBox="-6 -6 272 232"><g fill="none" stroke="${L}" stroke-width="5" stroke-dasharray="14 12" opacity=".75"><path d="M20 82V220H240V82"/><path d="M12 82L32 20H228L248 82Z"/><path d="M150 220V120H210V220"/><rect x="44" y="118" width="80" height="58"/></g></svg>`;
 let st='';for(let i=0;i<6;i++){const x0=32+i*196/6,x1=32+(i+1)*196/6,b0=12+i*236/6,b1=12+(i+1)*236/6;st+=`<path d="M${x0} 20H${x1}L${b1} 82a${236/12} 18 0 0 1 -${236/6} 0Z" fill="${i%2?a2:a1}"/>`}
 return `<svg width="${w}" viewBox="-6 -6 272 232"><rect x="20" y="60" width="220" height="170" fill="${wall}"/><rect x="150" y="120" width="60" height="110" fill="${V}"/><circle cx="162" cy="176" r="5" fill="${a2}"/><rect x="44" y="118" width="80" height="58" fill="${win}" stroke="${V}" stroke-width="6"/><path d="M84 118V176" stroke="${V}" stroke-width="5"/>${st}<path d="M12 82a19.6 18 0 0 0 39 0" fill="none"/></svg>`}
const mapPin=(w,c=T,i=C)=>`<svg width="${w}" viewBox="0 0 100 130"><path d="M50 128C22 88 6 70 6 46a44 44 0 0 1 88 0c0 24-16 42-44 82Z" fill="${c}"/><circle cx="50" cy="46" r="17" fill="${i}"/></svg>`;
const tree=(w,c)=>`<svg width="${w}" viewBox="0 0 80 120"><path d="M36 60h8v60h-8z" fill="${c}"/><circle cx="40" cy="40" r="36" fill="${c}"/></svg>`;
const star=(w,c,f=1)=>`<svg width="${w}" viewBox="0 0 100 100"><path d="M50 8L62 38L95 40L69 61L78 93L50 75L22 93L31 61L5 40L38 38Z" fill="${f?c:'none'}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/></svg>`;
const lupa=(w,c)=>`<svg width="${w}" viewBox="0 0 60 60"><circle cx="25" cy="25" r="17" fill="none" stroke="${c}" stroke-width="7"/><path d="M38 38L54 54" stroke="${c}" stroke-width="8" stroke-linecap="round"/></svg>`;
const check=(w,on=1)=>`<svg width="${w}" viewBox="0 0 60 60"><rect x="4" y="4" width="52" height="52" rx="8" fill="${on==1?T:'none'}" stroke="${on==2?C:on?T:V}" stroke-width="5"/>${on==1?`<path d="M16 31L26 41L45 20" fill="none" stroke="${C}" stroke-width="7"/>`:''}</svg>`;
const at=(x,y,h,st='')=>`<div style="position:absolute;left:${x}px;top:${y}px;${st}">${h}</div>`;
// objeto apoiado no relevo: x = centro na janela
const stand=(pts,x0,H,x,w,ratio,h,sink=14)=>at(x-w/2,H-hAt(pts,x0+x)-w*ratio+sink,h);
const card=(x,y,w,h,b,st='')=>`<div class="card" style="left:${x}px;top:${y}px;width:${w}px;height:${h?h+'px':'auto'};${st}">${b}</div>`;
const ex=(c=V)=>`<p class="ex" style="color:${c}">Exemplo ilustrativo</p>`;
const busca=(x,y,w,t)=>card(x,y,w,0,`<div class="busca">${lupa(56,T)}<span>${t}</span></div>`,'padding:34px 40px;border-radius:70px');

const f=n=>fs.readFileSync(__dirname+'/assets/'+n,'base64');
const css=`@font-face{font-family:SG;src:url(data:font/woff2;base64,${f('space-grotesk.woff2')});font-weight:300 700}@font-face{font-family:HG;src:url(data:font/woff2;base64,${f('hanken-grotesk.woff2')});font-weight:100 900}
*{margin:0;box-sizing:border-box}section{position:relative;width:1080px;overflow:hidden;font-family:HG}
.rel{position:absolute;left:0;bottom:0}.pad{position:absolute;inset:84px 90px auto;}.pad.v{top:300px}
.logo{display:flex;align-items:center;gap:16px;font:600 36px SG}h1,h2,.num{font-family:SG;letter-spacing:-.035em;text-wrap:balance}
h1{font-weight:700;margin-top:64px;line-height:1.02}.xl{font-size:122px}.xxl{font-size:148px}.lg{font-size:112px}h2{font-size:92px;font-weight:700;line-height:1.05}
.num{font-size:190px;font-weight:700;line-height:1;margin-top:60px;color:var(--ac);white-space:nowrap}.num.sm{font-size:170px;margin-top:36px}.num.one{font-size:220px;margin-top:40px}
.tag .num{display:table;background:${T};padding:14px 34px 22px;margin-left:-6px}.tag .num.sm{font-size:160px}.tag .num+h2{margin-top:30px}.tag .hint{display:inline-flex;background:${T};padding:22px 36px}.lead{font-size:54px;line-height:1.3;margin-top:28px;font-weight:500;max-width:860px;text-wrap:pretty}.hint{font-size:42px;font-weight:700;margin-top:48px;color:var(--ac);display:flex;gap:20px;align-items:center}
.nota{position:absolute;left:90px;right:90px;bottom:80px;font-size:34px;line-height:1.35;font-weight:500}
.escala{position:absolute;left:0;right:0;bottom:216px;display:grid;grid-template-columns:repeat(4,1fr);padding:0 60px 0 90px;color:${C}}.escala b{font:700 84px SG;display:block;letter-spacing:-.03em}.escala span{font-size:38px;font-weight:600}
.ret{position:absolute;left:0;top:724px;width:1080px}.av{position:absolute;width:1080px;left:0;top:0}
.card{position:absolute;background:${C};color:${V};border-radius:28px;padding:44px 48px;overflow:hidden}.ex{font-size:32px;font-weight:500;margin-top:30px;opacity:.8}.rot{font-size:42px;font-weight:600}
.lin{display:flex;align-items:center;gap:24px;font-size:50px;font-weight:600}.lin.gap{padding:20px 0;border-bottom:4px solid ${L}}
.busca{display:flex;align-items:center;gap:28px;font-size:52px;font-weight:500}.chips{display:flex;gap:28px;margin-top:28px}.chips span{font:700 64px SG;padding:22px 40px;border-radius:60px}.chips .off{border:5px solid ${M};color:${M};text-decoration:line-through}.chips .on{background:${T};color:${C}}
.btn{display:inline-flex;gap:20px;align-items:center;background:${T};color:${C};font:700 54px SG;padding:26px 44px;border-radius:60px}.erro{margin-top:30px;border:5px dashed ${T};border-radius:18px;padding:34px;font-size:52px;font-weight:600;color:${V}}
.stars{display:flex;gap:14px}.fala{font-size:52px;font-weight:600;margin-top:22px}.resp{margin-top:28px;border:5px dashed ${T};border-radius:18px;padding:26px 34px;font-size:46px;color:${T};font-weight:600}
.cupom{font:700 64px/1.12 SG;text-align:center;margin-top:34px;letter-spacing:-.02em;text-wrap:balance}
.bal{position:absolute;border-radius:36px;padding:34px 44px;font-size:52px;font-weight:600}.bal.eu{background:${T};color:${C};border-bottom-right-radius:6px}.bal.ia{background:${L};color:${V};border-bottom-left-radius:6px;width:760px}.op{display:flex;align-items:center;gap:26px;height:80px}.op b{font:700 48px SG;width:60px;height:60px;display:grid;place-items:center}.op i{height:26px;border-radius:13px;background:${M};opacity:.55}.op b.q{background:${T};color:${C};border-radius:50%}.op em{font-style:normal}
.perg{display:flex;align-items:center;gap:28px;font-size:52px;font-weight:600}.perg b{font:700 72px SG}
.vaga{display:flex;gap:28px;align-items:center;height:92px}.vaga b{font:700 52px SG}.vaga i{flex:1;border-bottom:5px dashed ${M};margin-top:40px}
.zero{display:block;font-size:300px;line-height:.85;color:var(--ac);margin-bottom:24px}`;

module.exports={V,C,T,L,M,themes,logo,ridge,hAt,shop,mapPin,tree,star,lupa,check,at,stand,css};
