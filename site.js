const DM=require('./config').domain;const fs=require('fs'),C=require('./cats'),G=[...require('./guides'),...C.pages],I=require('./icons');
require('child_process').execSync('node build.js');
let home=fs.readFileSync('home.html','utf8');
const base=home.match(/<style>([\s\S]*?)<\/style>/)[1];
const svg=i=>`<svg viewBox="0 0 64 64" aria-hidden="true">${I[i]}</svg>`;
const css=`
.mv{transform-box:fill-box;transform-origin:center;transition:transform .28s cubic-bezier(.3,1.6,.6,1)}
a:hover .spin,a:active .spin{transform:rotate(70deg)}a:hover .tilt,a:active .tilt{transform:rotate(-9deg)}a:hover .press,a:active .press{transform:translateY(5px)}a:hover .flap,a:active .flap{transform:scaleY(1.22)}a:hover .turn,a:active .turn{transform:rotate(-28deg)}a:hover .slide,a:active .slide{transform:translateY(-7px)}
.more2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.more2 a{display:grid;grid-template-columns:52px minmax(0,1fr);gap:10px;align-items:center;padding:12px 10px;border:1.5px solid var(--k);color:var(--k);text-decoration:none;font-weight:700;line-height:1.3}.more2 svg{width:52px;overflow:visible}.more2 a:hover{background:#fff3f0}
@media(min-width:680px){.more2{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(prefers-reduced-motion:reduce){.mv{transition:none}}`;
const gcss=`
.top{display:block;position:sticky;top:0;z-index:5;background:var(--k);color:#fff;text-decoration:none;font-weight:700;font-size:16px}.top .w{display:flex;align-items:center;gap:10px;min-height:48px;padding-top:0;padding-bottom:0}.top i{font-style:normal;font-weight:800;color:var(--y);letter-spacing:-.08em;transition:transform .2s}.top:hover i,.top:active i{transform:translateX(-5px)}.top:focus-visible{outline:3px solid var(--y);outline-offset:-3px}
.when{font-size:14px;color:var(--s);margin:8px 0 0}.hd{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center}.hd h1{white-space:normal;font-size:clamp(28px,7.6vw,46px);margin:0}.hd svg{width:clamp(74px,21vw,120px);overflow:visible}
header .hd svg{background:#fff;padding:8px}
header .lead{font-size:17px;font-weight:600;margin-top:12px;max-width:36em}
main #list li{max-width:none;margin:0}main .shop{margin:20px 0 0}main p.key{margin-top:20px;max-width:none}main #list p{max-width:none}main h2{margin-top:36px}h3{font-size:18px;margin:20px 0 4px}main p,main li{max-width:40em}main p{margin:0 0 12px}main p.h{margin:6px 0 14px}main ul{padding-left:20px;margin:0 0 14px}main li{margin-bottom:6px}main a{color:#0b4db3}.more2 a{color:var(--k)}
.st{list-style:none;counter-reset:s;padding:0;margin:0 0 14px}.st li{counter-increment:s;position:relative;padding:12px 0 12px 48px;border-top:1px solid var(--l);margin:0}.st li::before{content:counter(s);position:absolute;left:4px;top:12px;font:800 40px/1 Num,system-ui;color:var(--r)}.st p{margin:3px 0 0}
.g{margin:0 0 14px}.g th,.g td{border-top:1px solid var(--l);text-align:left;white-space:normal;padding:10px 10px 10px 0;vertical-align:top}.g thead th{border-top:0;border-bottom:2px solid var(--k);font-weight:700}.g tbody th{font-weight:700;min-width:5.2em}
.kb{border:1.5px solid var(--k);padding:12px;margin:0 0 14px}.kb div{display:flex;gap:4px;margin:6px 0 14px}.kb div:last-child{margin-bottom:2px}.kb i{display:grid;place-items:center;height:44px;border:1.5px solid var(--k);font-style:normal;font-size:14px;min-width:0;white-space:nowrap}.kb .sp{background:var(--y);font-weight:700}.kb .jp{background:var(--r);color:#fff;font-weight:700}
.cards{display:grid;gap:12px;margin-bottom:10px}.cards div{border-top:5px solid var(--k);background:#fff3f0;padding:12px 14px 4px}.cards h3{margin:0 0 6px;font-size:20px}
.src{font-size:14px;color:var(--s)}@media(min-width:680px){.cards{grid-template-columns:repeat(3,minmax(0,1fr))}}`;
const tiles=a=>`<div class="more2">${a.map(g=>`<a href="${g.f}.html">${svg(g.i)}<span>${g.t}</span></a>`).join('')}</div>`,own=g=>g.k,ORD=['osmo','romo','drone','xiaomi','xiaomi-watch','xiaomi-home'];
const more=c=>`${c?`<h2>다른 제품 가격 보기</h2>${tiles(G.filter(g=>g.f!==c&&own(g)).sort((a,b)=>ORD.indexOf(a.f)-ORD.indexOf(b.f)))}`:''}<h2>사기 전에 읽어두세요</h2>${tiles(G.filter(g=>g.f!==c&&!own(g)))}`;
// 제품별 페이지: 오늘 환율 상자, 가격표, 환율을 받아 다시 계산하는 코드
const src=f=>fs.readFileSync(f,'utf8'),U=src('ui.js'),bd=C.BASE.date.split('-');
const sprite=home.match(/<svg width="0"[\s\S]*?<\/symbol><\/svg>/)[0];
const RATE=`<div class="rate"><span id="rateL">오늘 환율</span><span id="rateD">${+bd[1]}월 ${+bd[2]}일 기준</span><p>1위안 <b id="rateT">${C.BASE.cny.toFixed(2)}</b>원</p></div>`;
const TAXH='환급률 11%에서 대행 수수료를 뺀 약 9%를 돌려받는 것으로 계산합니다.',shop='<fieldset class="shop"><legend>출국 환급을 받나요?</legend><div class="seg"><label><input type="radio" name="shop" value="tax" checked><span>환급 매장에서 삼<br>약 9% 돌려받음</span></label><label><input type="radio" name="shop" value="no"><span>일반 매장에서 삼<br>환급 없음</span></label></div><p class="h" id="shopH">'+TAXH+'</p></fieldset>';
const table=g=>`${shop}<p class="key"><span><i></i>중국에서 실제로 드는 돈</span><span><i></i>이득</span><strong>한국 입국 세금까지 넣은 금액입니다</strong></p>
<ol id="list">${C.list(g.k)}</ol><p class="h">${g.note} 제품을 누르면 계산 내역과 매장 링크가 나옵니다.</p><p><b>한국 할인가가 더 쌀 수 있습니다.</b> 온라인몰은 이 표의 가격보다 싸게 팔 때가 있으니, 사기 전에 한국 판매가를 꼭 확인하세요.</p>`;
const loader=U.slice(U.indexOf('const ok='),U.indexOf("$('rate').addEventListener"));
const code=g=>`<script>\n${src('core.js')}
const $=id=>document.getElementById(id);let today={...BASE},live=false,edited=false;
function draw(){const all=()=>[...$('list').querySelectorAll('details')],nm=d=>d.querySelector('.nm').textContent,op=all().filter(d=>d.open).map(nm);
const tax=document.querySelector('input[name=shop]:checked').value==='tax';$('shopH').textContent=tax?'${TAXH}':'환급 매장이 아니거나 환급을 받지 않을 때의 금액입니다.';
$('list').innerHTML=list({cny:today.cny,usd:today.usd,refund:tax,fee:0},'${g.k}','save');all().forEach(d=>{if(op.includes(nm(d)))d.open=true});
const d=today.date.split('-');$('rateT').textContent=(today.cny).toFixed(2);$('rateL').textContent=live?'오늘 환율':'저장된 환율';$('rateD').textContent=+d[1]+'월 '+ +d[2]+'일 기준'}
const setRate=draw;\n${loader}document.querySelectorAll('input[name=shop]').forEach(e=>e.addEventListener('change',draw));loadRate();
${require('./hist')}</script>`;
// 수정일: 글이 바뀐 날만 dates.json에 적습니다. 가격 페이지는 환율과 가격을 확인한 날이 더 늦으면 그날입니다
const DT=JSON.parse(src('dates.json')),kst=new Date(Date.now()+9*36e5).toISOString().slice(0,10),hs=t=>{let h=5381;for(const c of t)h=Math.imul(h,33)^c.codePointAt(0);return(h>>>0).toString(36)};
const when=g=>{const h=hs(JSON.stringify([g.t,g.title,g.d,g.lead,g.b])),o=DT[g.f]||(DT[g.f]={pub:kst,mod:kst,h});if(!o.h)o.h=h;else if(o.h!==h){o.h=h;o.mod=kst}return{pub:o.pub,mod:g.k&&C.BASE.date>o.mod?C.BASE.date:o.mod}};
const kd=d=>d.split('-').map(Number),WH=g=>{const m=when(g).mod,[y,a,b]=kd(m);return`<p class="when">마지막 수정 <time datetime="${m}">${y}년 ${a}월 ${b}일</time></p>`};
const LD=g=>{const u=`https://${DM}/${g.f}`,w=when(g),org={'@type':'Organization',name:'차이나템',url:`https://${DM}/`},own=g.f!=='lens'&&g.k;return`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':own?'WebPage':'Article',[own?'name':'headline']:g.t,description:g.d,url:u,image:`https://${DM}/og.png`,datePublished:w.pub,dateModified:w.mod,inLanguage:'ko',[own?'publisher':'author']:org,...(own?{}:{publisher:org,mainEntityOfPage:u})},{'@type':'BreadcrumbList',itemListElement:[['차이나템',`https://${DM}/`],[g.t,u]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}]}).replace(/</g,'\\u003c')}</script>`};
const one=(a,b)=>{if(home.split(a).length!==2)throw Error('매칭 실패 '+a.slice(0,50));home=home.replace(a,()=>b)};
one('</style>',css+'</style>');one('</section></main>','</section>'+more()+'</main>');
one('세금이 더 나옵니다.</p>','세금이 더 나옵니다. <a href="customs.html">제품별 예상 세금 보기</a></p>');
fs.rmSync('site',{recursive:true,force:true});fs.mkdirSync('site');fs.writeFileSync('site/index.html',home);
for(const g of G)fs.writeFileSync(`site/${g.f}.html`,`<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${g.title} - 차이나템</title>
<meta name="description" content="${g.d}">
<link rel="canonical" href="https://${DM}/${g.f}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:site_name" content="차이나템"><meta property="og:type" content="${g.k&&g.f!=='lens'?'website':'article'}"><meta property="og:locale" content="ko_KR">
<meta property="og:title" content="${g.t}"><meta property="og:description" content="${g.d}">
<meta property="og:url" content="https://${DM}/${g.f}"><meta property="og:image" content="https://${DM}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<!-- [애드센스] 승인용 스크립트 자리 -->
${LD(g)}
<style>${base}${css}${gcss}</style></head><body>${g.k?sprite:''}
<a class="top" href="index.html"><span class="w"><i aria-hidden="true">&lt;&lt;</i>중국 여행하고 비행기값 벌기!</span></a>
<header><div class="w"><div class="hd"><h1>${g.t}</h1>${svg(g.i)}</div><p class="lead">${g.k?C.answer(g.k)+' ':''}${g.lead}</p>${WH(g)}${g.k?RATE:''}</div></header>
<main class="w">${g.k?table(g):''}${g.b}
<!-- [광고] 본문 끝 -->
${more(g.f)}
<h2>참고한 자료</h2><ul class="src">${g.src.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul><p class="src">${g.on||'2026년 12월 27일'}에 확인했습니다. 제도와 가격은 바뀔 수 있으니 출발 전에 공식 안내를 확인하세요.</p></main>
<footer><div class="w"><nav class="fl" aria-label="사이트 안내"><a href="about.html">소개</a><a href="contact.html">문의하기</a><a href="privacy.html">개인정보처리방침</a><a href="https://japantem.com/">일본 가격 비교 재팬템</a></nav><a href="index.html">가격 비교로 돌아가기</a><br><b>차이나템</b> ${DM}<br>DJI, 샤오미와 관계없는 독립 안내 페이지입니다.</div></footer>${g.k?code(g):''}</body></html>`);

const LG=require('./legal');
for(const g of LG){let h=fs.readFileSync(`site/${G[0].f}.html`,'utf8');const o=G[0];
  h=h.split(`${o.title} - 차이나템`).join(`${g.t} - 차이나템`).split(o.d).join(g.d).split(`https://${DM}/${o.f}`).join(`https://${DM}/${g.f}`).split(`content="${o.t}"`).join(`content="${g.t}"`);
  h=h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n/,'').replace('content="article"','content="website"');const a=h.indexOf('<header>'),z=h.indexOf('<footer>');
  fs.writeFileSync(`site/${g.f}.html`,(h.slice(0,a)+`<header><div class="w"><h1>${g.t}</h1><p class="lead">${g.lead}</p></div></header>\n<main class="w">${g.b}</main>\n`+h.slice(z)).replace('</style>','header h1{white-space:normal;font-size:clamp(28px,7.6vw,46px);margin:0}.ml a{font-size:22px;font-weight:700}</style>'))}
const P={};for(const f of fs.readdirSync('site'))P[f]=fs.readFileSync('site/'+f,'utf8');
fs.writeFileSync('site-preview.html',`<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>중국 여행하고 비행기값 벌기! (미리보기)</title><style>html,body{margin:0;height:100%}iframe{border:0;width:100%;height:100%;display:block}#n{position:fixed;left:0;right:0;bottom:0;background:#161616;color:#fff;padding:14px 16px;font:15px/1.5 system-ui,sans-serif;word-break:keep-all}#n b{display:block;overflow-wrap:anywhere;color:#ffc933;margin:4px 0 8px;user-select:all}#n button{font:inherit;min-height:44px;padding:0 16px;border:0}#n[hidden]{display:none}</style></head><body><iframe title="사이트 미리보기"></iframe><div id="n" role="status" hidden>미리보기에서는 다른 사이트가 열리지 않습니다. 실제 사이트에서는 새 탭으로 이 주소가 열립니다.<b></b><button onclick="this.parentNode.hidden=true">닫기</button></div><script>
const P=${JSON.stringify(P).replace(/</g,'\\u003c')},f=document.querySelector('iframe');
f.onload=()=>f.contentDocument.addEventListener('click',e=>{const a=e.target.closest('a[href]');const h=a&&a.getAttribute('href');if(P[h]){e.preventDefault();f.srcdoc=P[h]}else if(/^http/.test(h||'')){e.preventDefault();const n=document.querySelector('#n');n.querySelector('b').textContent=h;n.hidden=false}});
f.srcdoc=P['index.html'];
</script></body></html>`);
// 업로드용: 주소를 /tax-refund 처럼 짧게 바꿔 dist 폴더에 저장
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');
const AD='<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5385633152687838" crossorigin="anonymous"></script>';
for(const f in P)fs.writeFileSync('dist/'+f,P[f].replace('<!-- [애드센스] 승인용 스크립트 자리 -->',AD).replace(/href="index\.html"/g,'href="/"').replace(/href=(\\?)"([a-z-]+)\.html(\\?)"/g,'href=$1"/$2$3"'));
fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[['',[C.BASE.date,...G.filter(g=>g.k).map(g=>when(g).mod)].sort().pop()],...[...G,...LG].map(g=>[g.f,when(g).mod])].map(([u,day])=>`<url><loc>https://${DM}/${u}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: https://${DM}/sitemap.xml\n`);
for(const f of ['favicon.svg','apple-touch-icon.png','og.png'])fs.copyFileSync('assets/'+f,'dist/'+f);
fs.writeFileSync('dist/ads.txt','google.com, pub-5385633152687838, DIRECT, f08c47fec0942fa0\n');

fs.writeFileSync('dates.json',JSON.stringify(DT,null,1)+'\n');
