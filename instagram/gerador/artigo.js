// Uso: node artigo.js posts/<slug>.json <pasta-de-saida>
// JSON: {slug, tema: verde|creme|claro|terra, slides:[{titulo, texto?, itens?:[], numerado?, chamada?, nota?}]}
// Primeiro slide = capa; último = convite. Até 5 itens por slide.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const K=require('./base.js');const {V,C,T,L,M}=K;
const post=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),out=process.argv[3];fs.mkdirSync(out,{recursive:true});
const t=K.themes[post.tema],H=1350,n=post.slides.length,W=n*1080;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
// relevo sobe do primeiro ao último slide
const P=[[0,170],[W*.3,190],[W*.62,215],[W-1080,240],[W-820,270],[W-640,400],[W,415]];
const arv=t.layers[0]===L?'#C3D1BD':t.layers[0];
const html=post.slides.map((s,i)=>{const x0=i*1080,ult=i===n-1,capa=i===0;
 const st=(x,w,r,h,k)=>K.stand(P,x0,H,x,w,r,h,k);
 const loja=(x,w,m)=>st(x,w,232/272,K.shop(m,{w,...(post.tema==='terra'?{a1:V}:{})}).replaceAll(post.tema==='creme'||post.tema==='claro'?`"${C}"`:'\u0000','"#A9BDA3"'),16);
 const arte=(ult?loja(790,270,'on')+st(985,96,1.3,K.mapPin(96,post.tema==='terra'?V:T),-14):(capa?loja(810,250,post.tema==='verde'?'dim':'on'):'')+(s.itens||capa?'':loja(700,270,'on')+st(910,110,1.3,K.mapPin(110,post.tema==='terra'?V:T),-14)))+st(130,80,1.5,K.tree(80,arv),20);
 const itens=s.itens?`<div class="itens">${s.itens.map((q,k)=>`<div>${s.numerado?`<b>${k+1}</b>`:K.check(54,1)}<span>${esc(q)}</span></div>`).join('')}</div>`:'';
 return `<section id="s${i}" style="height:${H}px;background:${t.bg};color:${t.fg};--ac:${t.ac}" class="${t.tag?'tag':''}">${arte}${K.ridge(t,P,H,x0)}<div class="pad">${K.logo(t)}<h1 class="${capa?'xl':'lg'}">${esc(s.titulo)}</h1>${s.texto?`<p class="lead">${esc(s.texto)}</p>`:''}${s.chamada?`<p class="hint">${esc(s.chamada)}</p>`:''}${itens}</div>${s.nota?`<p class="nota" style="bottom:44px;font-size:32px;color:${t.on===C?C:V}">${esc(s.nota)}</p>`:''}</section>`}).join('');
const css=K.css+`.lg{font-size:104px}.itens{background:${C};color:${V};border-radius:28px;padding:18px 44px;margin-top:48px}.itens div{display:flex;gap:28px;align-items:center;font-size:48px;line-height:1.2;font-weight:600;padding:26px 0;border-bottom:4px solid ${L}}.itens div:last-child{border:0}.itens svg{flex:none}.itens b{font:700 64px SG;color:${T};width:54px;flex:none}`+(post.tema==='creme'?`.itens{background:${L}}.itens div{border-color:${C}}`:'');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:H}});await p.setContent(`<style>${css}</style>${html}`);await p.evaluate(()=>document.fonts.ready);
// avisa se o texto encostar no relevo
for(let i=0;i<n;i++){const fim=await p.evaluate(i=>{const s=document.querySelector('#s'+i),r=s.querySelector('.pad').getBoundingClientRect();return r.bottom-s.getBoundingClientRect().top},i);const topo=H-Math.max(K.hAt(P,i*1080),K.hAt(P,i*1080+1080));const lim=i===n-1||i===0?topo-215:topo;if(fim>lim-20)console.log(`ATENÇÃO slide ${i+1}: texto termina em ${Math.round(fim)}, limite ${Math.round(lim-20)}`);
await p.locator('#s'+i).screenshot({path:path.join(out,`${post.slug}_${i+1}.jpg`),type:'jpeg',quality:95})}
const im=i=>'data:image/jpeg;base64,'+fs.readFileSync(path.join(out,`${post.slug}_${i+1}.jpg`),'base64');
await p.setViewportSize({width:1536,height:400});await p.setContent(`<body style="margin:0;padding:12px;background:#fff;display:grid;grid-template-columns:repeat(3,496px);gap:12px">${post.slides.map((_,i)=>`<img src="${im(i)}" style="width:496px;display:block">`).join('')}`);await p.waitForTimeout(200);await p.screenshot({path:path.join(out,`previa_${post.slug}.png`),fullPage:true});await b.close()})();
