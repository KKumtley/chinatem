const fs=require('fs'),IC=require('./icons');const core=fs.readFileSync('core.js','utf8'),ui=fs.readFileSync('ui.js','utf8'),font=fs.readFileSync('num.woff2').toString('base64');
const api=new Function(core+';return{list,best,quote,ITEMS,BASE,won}')();
const DM=require('./config').domain;const o={cny:api.BASE.cny,usd:api.BASE.usd,refund:true,fee:0};
const seg=(n,a,c)=>`<div class="seg ${c||''}">`+a.map(([v,t],i)=>`<label><input type="radio" name="${n}" value="${v}"${i?'':' checked'}><span>${t}</span></label>`).join('')+'</div>';
const html=`<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>중국에서 사면 싼 것 | DJI·샤오미 한국 중국 가격 비교 - 차이나템</title>
<meta name="description" content="DJI 오즈모와 로봇청소기, 샤오미 폰과 워치를 중국에서 사면 한국보다 얼마나 싼지 오늘 환율로 비교합니다. 중국 출국 환급을 반영하고 한국 입국 세금까지 넣은 금액입니다.">
<link rel="canonical" href="https://${DM}/">
<meta name="google-site-verification" content="m8st0qG8Sd7BXdpiq1PB0fzWzUtIJFHrI6KwKYatYJA">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:site_name" content="차이나템"><meta property="og:type" content="website"><meta property="og:locale" content="ko_KR">
<meta property="og:title" content="중국 여행하고 비행기값 벌기!"><meta property="og:description" content="DJI, 샤오미. 중국에서 사면 얼마나 이득인지 오늘 환율로 비교해 드려요.">
<meta property="og:url" content="https://${DM}/"><meta property="og:image" content="https://${DM}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite","name":"차이나템","alternateName":["CHINATEM"],"url":"https://${DM}/","inLanguage":"ko"}</script>
<!-- [애드센스] 승인용 스크립트 자리 -->
<style>
@font-face{font-family:Num;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:800;font-display:swap}
:root{--y:#ffc933;--r:#d7000f;--k:#161616;--s:#5b5b5b;--l:#d4d4d4;color-scheme:light}
*{box-sizing:border-box}
body{margin:0;background:#fff;color:var(--k);font:400 16px/1.6 "Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",system-ui,sans-serif;word-break:keep-all;overflow-wrap:anywhere}
.w{max-width:760px;margin:0 auto;padding:0 16px}
header{background:var(--r);color:#fff;padding:24px 0 18px}
h1{white-space:nowrap;font-size:min(7.7vw,60px);line-height:1.18;letter-spacing:-.045em;font-weight:900;margin:0 0 10px}
header p{margin:0}
header .br{display:inline-block;background:var(--k);color:var(--y);font-size:16px;font-weight:800;line-height:1;padding:7px 10px;margin-bottom:12px}
.sw{display:flex;gap:6px;margin:0 0 6px}.sw>*{display:inline-flex;align-items:center;min-height:44px;font-size:16px;font-weight:800;line-height:1;text-decoration:none}header .sw .br{display:inline-flex;margin:0;padding:0 12px}.sw a{padding:0 12px;border:1.5px solid currentColor;color:inherit}.sw a:hover,.sw a:active{background:var(--k);color:#fff;border-color:var(--k)}
.sub{font-size:17px;font-weight:700;line-height:1.5}
.rate{display:grid;grid-template-columns:auto 1fr;align-items:baseline;gap:0 10px;margin-top:16px;padding:12px 16px 10px;background:var(--k);color:#fff}
#rateL{font-weight:800;color:var(--y);font-size:17px}#rateD{text-align:right;font-size:14px}
.rate p{grid-column:1/3;font-size:20px;font-weight:700;line-height:1.1;margin-top:4px}.rate b{font:800 60px/1 Num,system-ui;margin:0 2px 0 6px}
form{padding-top:18px}
fieldset{border:0;margin:0 0 14px;padding:0;min-width:0}
legend,.f label{font-weight:700;padding:0;margin-bottom:6px;display:block}
.seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr}
.seg label{position:relative}.seg input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.wn{display:inline-block;font-style:normal;font-size:12.5px;font-weight:700;line-height:1;color:#8a0009;border:1px solid currentColor;padding:3px 5px;margin-top:4px}.nm small{display:block}
.seg span{display:grid;place-items:center;text-align:center;min-height:48px;padding:4px;border:1.5px solid var(--k);margin-left:-1.5px;line-height:1.3;font-size:15px}
.seg label:first-child span{margin-left:0}
@media(max-width:679px){.six{grid-auto-flow:row;grid-template-columns:repeat(4,1fr);row-gap:0}.six label:nth-child(5) span{margin-left:0}.six label:nth-child(n+5) span{margin-top:-1.5px}}
.seg input:checked+span{background:var(--k);color:#fff;font-weight:700}
:focus-visible,.seg input:focus-visible+span{outline:3px solid #2b72ff;outline-offset:2px;position:relative;z-index:1}
.h{margin:6px 0 0;font-size:14px;color:var(--s)}.e{margin:4px 0 0;font-size:14px;color:var(--r);font-weight:700}.e:empty{display:none}
.more{border-top:1px solid var(--l);border-bottom:1px solid var(--l);margin-bottom:14px}.more>summary{padding:11px 0;font-weight:700;cursor:pointer}
.f{margin-bottom:14px}
.f input{width:100%;height:48px;border:1.5px solid var(--k);border-radius:0;font:inherit;font-size:18px;padding:0 12px;background:#fff;color:var(--k)}
button{font:inherit;font-weight:700;background:var(--y);border:1.5px solid var(--k);min-height:44px;padding:0 14px;margin:0 0 14px;color:var(--k);cursor:pointer}
h2{font-size:24px;letter-spacing:-.03em;line-height:1.35;margin:28px 0 8px}
#list{list-style:none;margin:0;padding:0;border-top:3px solid var(--k)}
#list li{border-bottom:1px solid var(--l)}
#list summary{display:grid;grid-template-columns:26px 1fr auto;gap:0 8px;align-items:center;padding:14px 0 13px;cursor:pointer;list-style:none}
#list summary::-webkit-details-marker{display:none}
.rk{font:800 24px/1 Num,system-ui}
.nm b{display:block;font-size:18px;line-height:1.3;letter-spacing:-.02em}.nm small{font-size:13.5px;color:var(--s)}
.sv{color:var(--r);white-space:nowrap}.sv strong{font:800 46px/1 Num,system-ui;letter-spacing:-.02em}.sv em{font-style:normal;font-weight:800;font-size:16px;margin-left:2px}
.sv.bad{color:var(--s)}
.bar{grid-column:2/4;height:14px;background:var(--r);margin-top:9px}.bar i{display:block;height:100%;background:var(--k);border-right:2px solid #fff}
.pr{grid-column:2/4;display:flex;justify-content:space-between;gap:8px;font-size:14px;margin-top:4px;font-variant-numeric:tabular-nums}.pr span:first-child{font-weight:700}
.ex{background:var(--r);color:#fff;margin:2px 0 4px;padding:8px 12px;font-weight:700;clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),calc(50% + 14px) calc(100% - 10px),50% 100%,calc(50% - 14px) calc(100% - 10px),0 calc(100% - 10px));padding-bottom:18px}.ex span{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.ex small{font-size:14px;font-weight:600}
#list th small{display:block;font-size:13px;line-height:1.35;color:var(--s)}@media(min-width:380px){#list th small{white-space:nowrap}}#list .jpw th,#list .jpw td{font-weight:700;border-top:0}#list .win td{font-size:20px}
.mo{grid-column:2/4;display:flex;justify-content:center;align-items:center;gap:8px;min-height:42px;margin-top:10px;border:1.5px solid var(--k);background:#fff;font-weight:700;font-size:15px}.mo svg{width:12px;transition:transform .2s}.mo .x{display:none}
#list summary:hover .mo,#list summary:active .mo{background:var(--y)}#list details[open] .mo{border-color:transparent;background:none}#list details[open] .mo svg{transform:rotate(180deg)}#list details[open] .o{display:none}#list details[open] .x{display:inline}
@media(prefers-reduced-motion:reduce){.mo svg{transition:none}}
#list details[open]{background:#fff3f0;margin:0 -16px;padding:0 16px 12px}
#list table{margin:0 0 10px}
table{width:100%;border-collapse:collapse;font-size:15px;font-variant-numeric:tabular-nums}
th,td{padding:7px 0;border-top:1px dashed #d9b3ad;text-align:left;font-weight:400}td{text-align:right;white-space:nowrap;padding-left:10px}
.sum th,.sum td{border-top:2px solid var(--k);font-weight:700}.win th,.win td{color:var(--r);font-weight:800}
#list p{margin:0 0 6px;font-size:14.5px}.ch{margin:4px 0 14px;border-top:1px dashed var(--k);padding-top:10px}.ch h4{margin:0;font-size:15px}#list .ch .rd{margin:2px 0 4px;font-size:15px;font-weight:700;font-variant-numeric:tabular-nums}#list .ch .cp{color:var(--s);font-size:13.5px;margin:4px 0 0}.ch svg{display:block;max-width:100%;touch-action:pan-y;cursor:crosshair}.ch text{font-size:12px;fill:var(--s)}.ch .gr{stroke:var(--k);stroke-opacity:.14}.ch .z{stroke:var(--k);stroke-opacity:.6}.ch polyline{fill:none;stroke:var(--r);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.ch .ol{stroke-dasharray:3 4}.ch .cr{stroke:var(--k)}.ch .ed{fill:var(--r);stroke:#fff;stroke-width:2}.ch .cg{fill:#fff;stroke:var(--r);stroke-width:2}
#list .on{color:var(--s);font-size:13.5px}
.go{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0 12px}.go a{display:grid;place-items:center;min-height:48px;background:var(--k);color:#fff;font-weight:700;font-size:15px;text-decoration:none}
.tip{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin:0 0 12px}.tip a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;border:1.5px solid var(--k);background:#fff;color:var(--k);font-weight:700;font-size:14.5px;line-height:1.2;text-decoration:none;white-space:nowrap}.tip a:hover,.tip a:active{background:var(--y)}.tip svg{width:26px;height:26px;flex:none}@media(max-width:350px){.tip a{font-size:13px;gap:3px}.tip svg{width:21px}}
.key{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:14px;margin:0 0 10px}.key i{display:inline-block;width:14px;height:14px;margin-right:5px;vertical-align:-2px;background:var(--k)}.key span+span i{background:var(--r)}
.key strong{color:var(--r);font-weight:800;margin-left:auto}
.t p,.t li{max-width:66ch}.t ol{padding-left:22px}.t li{margin-bottom:6px}
.q details{border-bottom:1px solid var(--l);padding:11px 0}.q summary{font-weight:700;cursor:pointer}.q p{margin:6px 0 0}
footer{border-top:3px solid var(--k);margin-top:32px;padding:16px 0 40px;font-size:14px;color:var(--s)}footer a{color:inherit}.fl{display:flex;flex-wrap:wrap;gap:0 20px;margin-bottom:6px}.fl a{display:inline-flex;align-items:center;min-height:44px;font-size:15px;font-weight:700;color:var(--k)}
[hidden]{display:none!important}
.ph{margin:20px 0 8px}.cat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.cat a{display:grid;justify-items:center;align-content:start;padding:10px 4px 9px;border:1.5px solid var(--k);color:var(--k);text-decoration:none;text-align:center}.cat a:hover,.cat a:active{background:#fff3f0}.cat svg{width:48px;height:48px;overflow:visible;margin-bottom:5px}.cat b{font-size:15.5px;line-height:1.3;letter-spacing:-.03em}.cat small{font-size:14px;font-weight:700;color:var(--r);line-height:1.35}
@media(min-width:680px){.cat{grid-template-columns:repeat(6,minmax(0,1fr))}}
#list.top li:nth-child(n+11){display:none}#all{display:block;width:100%;min-height:52px;margin:14px 0 4px;font-size:17px}#rank{scroll-margin-top:12px}
@media(min-width:680px){.w{padding:0 24px}.sv strong{font-size:58px}.nm b{font-size:20px}.two{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}}
</style></head><body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${['refund','case','batt','sim','fix'].map(n=>`<symbol id="i-${n}" viewBox="0 0 64 64">${IC[n]}</symbol>`).join('')}</svg>
<header><div class="w"><nav class="sw" aria-label="나라 바꾸기"><a href="https://japantem.com/">재팬템</a><b class="br" aria-current="page">차이나템</b></nav><h1>중국 여행하고 비행기값 벌기!</h1><p class="sub">중국여행, 뭘 사오면 비행기값을 남길까?<br>환율과 출국 환급 비교해 드려요</p>
<div class="rate"><span id="rateL">오늘 환율</span><span id="rateD">${+api.BASE.date.slice(5,7)}월 ${+api.BASE.date.slice(8)}일 기준</span><p>1위안 <b id="rateT">${o.cny.toFixed(2)}</b>원</p></div></div></header>
<main class="w"><h2 class="ph">어떤 제품을 찾으세요?</h2><nav class="cat" aria-label="제품별 가격 페이지">${[['osmo','cam2','카메라·마이크','osmo'],['romo','robot','로봇청소기','robot'],['drone','drone','드론','drone'],['xiaomi','mi','샤오미 폰','phone'],['xiaomi-watch','watch','워치·이어폰','wear'],['xiaomi-home','print','생활용품','home']].map(([f,i,t,c])=>`<a href="${f}.html"><svg viewBox="0 0 64 64" aria-hidden="true">${IC[i]}</svg><b>${t}</b><small data-c="${c}">${api.best(o,c)}</small></a>`).join('')}</nav>
<form id="f" autocomplete="off" novalidate>
<details class="more"><summary>환율·결제 수수료 바꾸기</summary><div class="two">
<div class="f"><label for="rate">1위안 환율 (원)</label><input id="rate" type="text" inputmode="decimal"><p class="e" id="rateE" role="alert"></p></div>
<div class="f"><label for="fee">결제 수수료 (%, 알리페이는 3)</label><input id="fee" type="text" inputmode="decimal" placeholder="0"></div></div>
<button type="button" id="reset" hidden>오늘 환율로 되돌리기</button></details>
<h2 id="rank">개꿀 이득 순위 <span id="t10">TOP 10</span></h2>
<fieldset aria-label="정렬">${seg('sort',[['save','이득 금액순'],['pct','할인율순']])}</fieldset></form>
<p class="key"><span><i></i>중국에서 실제로 드는 돈</span><span><i></i>이득</span><strong>한국 입국 세금까지 넣은 금액입니다</strong></p>
<ol id="list" class="top">${api.list(o,'all','save')}</ol>
<button type="button" id="all" aria-controls="list" aria-expanded="false">전체 ${api.ITEMS.length}개 보기</button>
<p class="h">환급 매장에서 살 때 기준입니다. 제품을 누르면 계산 내역과 매장 링크가 나옵니다. 이득은 만원 아래를 버린 값입니다.</p>
<!-- [광고 1] 순위표 바로 아래 -->
<section class="t"><h2>이렇게 계산합니다</h2><ol><li>중국 공식 가격에 그날 환율을 곱합니다.</li><li>환급 매장에서 사면 약 9%를 뺍니다. 환급률 11%에서 대행 수수료 약 2%를 뺀 값입니다.</li><li>800달러를 넘으면 한국 입국 세금을 더합니다. 넘은 금액에 휴대폰은 10%, 나머지는 15%를 매긴 예상 금액입니다.</li><li>이 금액을 DJI와 샤오미의 한국 공식 가격과 비교합니다.</li></ol>
<p>세금은 제품 하나만 살 때 기준입니다. 여러 개를 사서 합계가 1인당 800달러를 넘으면 세금이 더 나옵니다.</p></section>
<!-- [광고 2] 설명과 질문 사이 -->
<section class="q"><h2>사기 전에 확인하세요</h2>
<details open><summary>드론은 왜 이득이 거의 없나요?</summary><p>DJI 드론은 한국 공식 가격이 중국과 비슷하거나 더 쌉니다. 미니 5 프로, 에어 3S, 네오 2는 환급을 받아도 한국에서 사는 편이 이득입니다. 중국에서 확실히 싼 것은 포켓 카메라, 360 카메라, 로봇청소기입니다.</p></details>
<details><summary>중국판 샤오미를 한국에서 써도 되나요?</summary><p>폰은 통신 주파수와 구글 서비스, 워치와 밴드는 한국어를 확인해야 합니다. 같은 이름이어도 한국판과 다를 수 있습니다. <a href="xiaomi-china.html">중국판 차이 보기</a></p></details>
<details><summary>모든 매장에서 세금을 돌려받나요?</summary><p>아닙니다. 환급 매장으로 등록된 곳에서 하루 200위안 이상 사야 합니다. 같은 브랜드도 지점마다 다르니 계산하기 전에 물어보세요.</p></details>
<details><summary>한국에 들어올 때 꼭 신고해야 하나요?</summary><p>산 물건의 합계가 800달러를 넘으면 신고해야 합니다. 신고하지 않고 적발되면 내야 할 세금의 40%가 가산세로 붙습니다.</p></details>
<details><summary>같은 제품을 여러 개 사도 되나요?</summary><p>한국 전파인증이 없는 전자제품은 직접 쓸 목적으로 모델마다 한 사람이 한 대만 들여올 수 있습니다.</p></details>
<details><summary>한국에서는 더 싸게 못 사나요?</summary><p>이 표는 두 나라의 공식 가격을 비교합니다. 온라인몰 할인이나 카드 할인을 받으면 차이가 줄어듭니다. 중국도 쇼핑 행사 때는 더 싸집니다.</p></details></section></main>
<footer><div class="w"><nav class="fl" aria-label="사이트 안내"><a href="about.html">소개</a><a href="contact.html">문의하기</a><a href="privacy.html">개인정보처리방침</a><a href="https://japantem.com/">일본 가격 비교 재팬템</a></nav><b>차이나템</b> ${DM}<br>DJI, 샤오미와 관계없는 독립 가격 비교 페이지입니다. 매장 가격은 중국 공식몰 가격과 같다고 보고 계산했습니다. 매장 할인이나 재고는 제품별 매장 링크에서 확인하세요. 환율은 하루 한 번 갱신되는 <a href="https://github.com/fawazahmed0/exchange-api" rel="noopener">공개 환율 자료</a>를 씁니다.<!-- 애드센스 신청 전 추가: 개인정보처리방침, 문의 링크 --></div></footer>
<script>
${core}
${ui}
${require('./hist')}</script></body></html>`;
fs.writeFileSync('home.html',html);
api.ITEMS.map(p=>[p.n,api.quote(p,o)]).sort((a,b)=>b[1].save-a[1].save).forEach(([n,q])=>console.log(n,Math.round(q.total),Math.round(q.save),q.pct.toFixed(0)+'%'));
