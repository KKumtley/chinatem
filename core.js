// ===== 가격표: 가격이 바뀌면 여기만 고치면 됩니다 (kr=한국 공식가 원, cn=중국 공식가 위안(세금 포함), u=상품 주소, q=샤오미 중국몰 검색어(없으면 DJI), on=가격 확인일) =====
const ITEMS=[
{c:'cam',n:'오즈모 포켓 4P',s:'스탠더드 콤보',kr:895000,cn:4099,u:'osmo-pocket-4p',on:'2026.12.28'},
{c:'cam',n:'오즈모 포켓 4',s:'스탠더드 콤보',kr:662000,cn:3199,u:'osmo-pocket-4',on:'2026.12.28'},
{c:'cam',n:'오즈모 포켓 3',s:'스탠더드 콤보',kr:548000,cn:2399,u:'osmo-pocket-3',on:'2026.12.28'},
{c:'cam',n:'오즈모 360 II',s:'스탠더드 콤보',kr:860000,cn:3299,u:'osmo-360-2',on:'2026.12.28'},
{c:'cam',n:'오즈모 액션 6',s:'스탠더드 콤보',kr:578000,cn:2998,u:'osmo-action-6',on:'2026.12.28'},
{c:'cam',n:'오즈모 나노',s:'스탠더드 콤보, 64GB',kr:389000,cn:1998,u:'osmo-nano',on:'2026.12.28'},
{c:'gear',n:'DJI 마이크 3',s:'송신기 2, 수신기 1, 충전 케이스',kr:393000,cn:1899,u:'dji-mic-3',on:'2026.12.28'},
{c:'gear',n:'DJI 마이크 미니 2S',s:'송신기 2, 수신기 1, 충전 케이스',kr:229000,cn:1199,u:'dji-mic-mini-2s',on:'2026.12.28'},
{c:'gear',n:'DJI 마이크 미니 2',s:'송신기 2, 수신기 1, 충전 케이스',kr:114700,cn:599,u:'dji-mic-mini-2',on:'2026.12.28'},
{c:'gear',n:'DJI 마이크 미니',s:'송신기 2, 수신기 1, 충전 케이스',kr:95200,cn:399,u:'dji-mic-mini',on:'2026.12.28'},
{c:'gear',n:'DJI RS 5',s:'카메라 짐벌, 기본 구성',kr:654000,cn:3499,u:'dji-rs-5',on:'2026.12.28'},
{c:'gear',n:'DJI RS 4 미니',s:'카메라 짐벌, 기본 구성',kr:364300,cn:1699,u:'dji-rs-4-mini',on:'2026.12.28'},
{c:'gear',n:'오즈모 모바일 8P',s:'스탠더드 콤보, 폰 짐벌',kr:176000,cn:899,u:'osmo-mobile-8p',on:'2026.12.28'},
{c:'gear',n:'오즈모 모바일 8',s:'추적 모듈 콤보, 폰 짐벌',kr:149000,cn:699,u:'osmo-mobile-8',on:'2026.12.28'},
{c:'gear',n:'오즈모 모바일 7P',s:'폰 짐벌, 기본 구성',kr:120000,cn:539,u:'osmo-mobile-7p',on:'2026.12.28'},
{c:'robot',n:'DJI 로모 P',s:'물탱크 버전',kr:1299000,cn:3699,u:'dji-romo-p-water-tank-version',on:'2026.12.28',t:'중국 공식몰이 정가 6,799위안에서 할인해 파는 가격입니다. 할인이 끝나면 이득이 크게 줄어듭니다.'},
{c:'robot',n:'DJI 로모 A',s:'물탱크 버전',kr:1253000,cn:4599,u:'dji-romo-a-water-tank-version',on:'2026.12.28'},
{c:'robot',n:'DJI 로모 S',s:'물탱크 버전',kr:1099000,cn:4299,u:'dji-romo-s-water-tank-version',on:'2026.12.28'},
{c:'drone',n:'DJI 플립',s:'RC-N3 조종기 포함',kr:426000,cn:2228,u:'dji-flip',on:'2026.12.28'},
{c:'drone',n:'DJI 미니 5 프로',s:'기본 구성',kr:1030000,cn:5799,u:'dji-mini-5-pro',on:'2026.12.28'},
{c:'drone',n:'DJI 에어 3S',s:'기본 조종기 포함',kr:1367000,cn:7999,u:'dji-air-3s',on:'2026.12.28'},
{c:'drone',n:'DJI 네오 2',s:'기체만',kr:295000,cn:1999,u:'dji-neo-2',on:'2026.12.28'},
{c:'drone',n:'DJI 네오',s:'기체만',kr:207000,cn:1099,u:'dji-neo',on:'2026.12.28'},
{c:'drone',n:'DJI 리토 1',s:'기본 구성',kr:421000,cn:2299,u:'dji-lito-1',on:'2026.12.28'},
{c:'phone',n:'샤오미 18 프로 맥스',s:'12GB, 512GB',kr:2199000,cn:7999,u:'xiaomi-18-pro-max',on:'2026.12.28',q:'Xiaomi 18 Pro Max'},
{c:'phone',n:'샤오미 18 프로 맥스',s:'12GB, 256GB',kr:1899000,cn:6999,u:'xiaomi-18-pro-max',on:'2026.12.28',q:'Xiaomi 18 Pro Max'},
{c:'phone',n:'샤오미 17T',s:'12GB, 256GB',kr:919800,cn:3499,u:'xiaomi-17t',on:'2026.12.28',q:'Xiaomi 17T'},
{c:'wear',n:'샤오미 워치 5',s:'블루투스 모델',kr:449800,cn:1899,u:'xiaomi-watch-5',on:'2026.12.28',q:'Xiaomi Watch 5'},
{c:'wear',n:'샤오미 워치 S5 41mm',s:'기본 모델',kr:288000,cn:1199,u:'xiaomi-watch-s5-41mm',on:'2026.12.28',q:'Xiaomi Watch S5 41mm'},
{c:'wear',n:'샤오미 워치 S5 46mm',s:'기본 모델',kr:244800,cn:1099,u:'xiaomi-watch-s5-46mm',on:'2026.12.28',q:'Xiaomi Watch S5 46mm'},
{c:'wear',n:'레드미 워치 6',s:'기본 모델',kr:139800,cn:599,u:'redmi-watch-6',on:'2026.12.28',q:'REDMI Watch 6'},
{c:'wear',n:'샤오미 스마트밴드 11',s:'NFC 없는 기본 모델',kr:76800,cn:299,u:'xiaomi-smart-band-11',on:'2026.12.28',q:'小米手环11'},
{c:'wear',n:'샤오미 스마트밴드 10 프로',s:'기본 모델',kr:99800,cn:429,u:'xiaomi-smart-band-10-pro',on:'2026.12.28',q:'小米手环10 Pro'},
{c:'wear',n:'샤오미 클립 이어폰',s:'귀에 끼우는 집게형',kr:168000,cn:749,u:'xiaomi-clip',on:'2026.12.28',q:'耳夹式耳机'},
{c:'wear',n:'레드미 버즈 8 프로',s:'무선 이어폰',kr:95800,cn:369,u:'redmi-buds-8-pro',on:'2026.12.28',q:'REDMI Buds 8 Pro'},
{c:'home',n:'휴대용 포토 프린터 프로',s:'주머니에 들어가는 사진 프린터',kr:163000,cn:599,u:'xiaomi-portable-photo-printer-pro',on:'2026.12.28',q:'口袋照片打印机 Pro'},
{c:'home',n:'휴대용 포토 프린터 1S',s:'주머니에 들어가는 사진 프린터',kr:97800,cn:399,u:'xiaomi-portable-photo-printer-1s',on:'2026.12.28',q:'口袋照片打印机1S'},
{c:'home',n:'휴대용 에어펌프 2 프로',s:'자동차·자전거 타이어용',kr:79800,cn:299,u:'xiaomi-portable-electric-air-compressor-2-pro',on:'2026.12.28',q:'充气宝2 Pro'},
{c:'home',n:'휴대용 에어펌프 2',s:'자동차·자전거 타이어용',kr:59800,cn:199,u:'xiaomi-portable-electric-air-compressor-2',on:'2026.12.28',q:'米家充气宝2'},
{c:'home',n:'미지아 전동칫솔 프로',s:'서보 진동 방식',kr:77800,cn:349,u:'mijia-smart-servo-oscillation-electric-toothbrush-pro',on:'2026.12.28',q:'伺服扫振电动牙刷Pro'}];
// 샤오미는 보조금과 행사 할인을 뺀 정가를 적습니다. 한국 여행자는 중국 정부 보조금을 받을 수 없습니다
// 환율을 못 받아왔을 때 쓰는 기본값
const BASE={date:'2026-12-28',cny:200.0381,usd:1337.204};
const BACK=.09; // 환급률 11%에서 대행 수수료 약 2%를 뺀 값
function quote(p,o){ // o: cny(1위안=원), refund, fee(%)
  const back=o.refund&&p.cn>=200?Math.floor(p.cn*BACK):0,fee=Math.round(p.cn*o.fee/100); // 위안
  const yuan=p.cn-back+fee,goods=yuan*o.cny;
  // 한국 입국 세금: 이 제품 하나만 살 때, 환급 전 가격이 800달러를 넘은 금액에 매깁니다. 관세가 없는 제품은 부가세 10%, 나머지는 간이세율 15%
  const rate=p.c==='phone'?.1:.15,tax=Math.round(Math.max(0,p.cn*o.cny/o.usd-800)*o.usd*rate),total=goods+tax,save=p.kr-total;
  return{back,fee,yuan,goods,rate,tax,total,save,pct:save/p.kr*100};
}
const won=v=>Math.round(v).toLocaleString('ko-KR')+'원';
const en=v=>v.toLocaleString('ko-KR')+'위안';
const enc=t=>encodeURIComponent(t).replace(/%20/g,'+');
const man=v=>Math.floor(Math.abs(v)/1e4);
const ic=n=>`<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const row=(p,o,i)=>{const q=quote(p,o),m=man(q.save),same=m===0,bad=q.save<0&&!same,w=Math.max(4,Math.min(100,q.total/p.kr*100));
const L=(a,b,k='')=>`<tr${k&&` class="${k}"`}><th scope="row">${a}</th><td>${b}</td></tr>`;
const mi=!!p.q,tips=[p.c==='phone'&&'중국판은 한국판과 통신 주파수, 기본 앱, 보증이 다릅니다. 사기 전에 중국판 차이를 꼭 확인하세요.',p.c==='wear'&&!/이어폰|버즈/.test(p.n)&&'중국판 워치와 밴드는 한국어가 안 나오거나 앱 지역을 중국으로 바꿔야 할 수 있습니다. 매장에서 화면 언어를 직접 확인하세요.',p.c==='robot'&&'상자가 크고 무거워 위탁 수하물 규격과 요금을 먼저 확인하세요. 중국판이 한국 앱에 연결되는지도 판매처에 물어보세요.',p.c==='drone'&&'드론은 한국 공식가가 비슷하거나 더 쌉니다. 한국에서 사는 편이 수리와 보증에도 유리합니다.',p.c==='home'&&p.n.includes('에어펌프')&&'리튬 배터리가 들어 있습니다. 비행기에 싣는 방법을 항공사에 확인하세요.',p.t].filter(Boolean);
return`<li><details><summary><span class="rk">${i+1}</span><span class="nm"><b>${p.n}</b><small>${p.s}</small>${p.c==='phone'||(p.c==='wear'&&!/이어폰|버즈/.test(p.n))?'<i class="wn">한국어 확인 필요</i>':''}</span><span class="sv${bad||same?' bad':''}">${same?'<em>차이 없음</em>':`<strong>${m}</strong><em>만원${bad?' 손해':''}</em>`}</span><span class="bar" aria-hidden="true"><i style="width:${w.toFixed(1)}%"></i></span><span class="pr"><span>중국 ${won(Math.round(q.total/1e3)*1e3)}</span><span>한국 ${won(p.kr)}</span></span><span class="mo"><span class="o">계산 내역·매장 가격 자세히 보기</span><span class="x">접기</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.5 6 6l4.5-4.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></span></summary><table>${L('중국 구매가',en(p.cn))}${q.back?L('출국 환급 (약 9%)','-'+en(q.back)):''}${q.fee?L('결제 수수료','+'+en(q.fee)):''}${L('실제로 드는 돈',en(q.yuan),'sum')}</table><div class="ex"><span>원화로 바꾸면<small>1위안 = ${o.cny.toLocaleString('ko-KR',{minimumFractionDigits:2,maximumFractionDigits:2})}원</small></span></div><table>${L('물건값',won(q.goods))}${L(`한국 입국 세금<small>${q.tax?`800달러 넘은 ${q.tax/q.rate<1e4?won(q.tax/q.rate):Math.round(q.tax/q.rate/1e4)+"만원"}의 ${q.rate*100}%`:'800달러 이하'}</small>`,q.tax?'+'+won(q.tax):'없음')}${L('중국에서 사면',won(q.total),'jpw')}${L('한국에서 사면',won(p.kr))}${L(q.save>=0?'중국이 더 싸요':'중국이 더 비싸요',`${won(Math.abs(q.save))} (${Math.abs(q.pct).toFixed(0)}%)`,'win')}</table><div class="ch" data-i="${ITEMS.indexOf(p)}"></div><div class="go">${mi?`<a href="https://www.mi.com/shop/search?keyword=${enc(p.q)}" target="_blank" rel="noopener nofollow">중국 공식가 보기</a><a href="https://www.mi.com/kr/product/${p.u}/" target="_blank" rel="noopener nofollow">한국 공식가 보기</a>`:`<a href="https://store.dji.com/cn/product/${p.u}?set_region=CN" target="_blank" rel="noopener nofollow">중국 공식가 보기</a><a href="https://store.dji.com/kr/product/${p.u}?set_region=KR" target="_blank" rel="noopener nofollow">한국 공식가 보기</a>`}</div><div class="tip"><a href="tax-refund.html">${ic('refund')}출국 환급</a><a href="customs.html">${ic('case')}세관 신고</a>${p.c==='phone'||p.c==='wear'?`<a href="xiaomi-china.html">${ic('sim')}중국판 차이</a>`:p.c==='drone'||p.c==='home'?`<a href="battery.html">${ic('batt')}배터리</a>`:`<a href="warranty.html">${ic('fix')}수리·보증</a>`}</div>${tips.map(t=>`<p>${t}</p>`).join('')}<p class="on">가격 확인일 ${p.on}</p></details></li>`};
// 제품별 페이지에서 쓰는 묶음
const VIEW={osmo:p=>p.c==='cam'||p.c==='gear'};
const inCat=(p,cat)=>cat==='all'||p.c===cat||!!(VIEW[cat]&&VIEW[cat](p));
// 첫 화면 제품 버튼에 적는 '최대 이득'
const best=(o,cat)=>{const v=man(Math.max(0,...ITEMS.filter(p=>inCat(p,cat)).map(p=>quote(p,o).save)));return v?`최대 ${v}만원`:'이득 없음'};
let lastO;
const list=(o,cat,sort)=>(lastO=o,1)&&ITEMS.filter(p=>inCat(p,cat)).map(p=>[p,quote(p,o)]).sort((a,b)=>sort==='pct'?b[1].pct-a[1].pct:b[1].save-a[1].save).map(([p],i)=>row(p,o,i)).join('');
