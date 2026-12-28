const $=id=>document.getElementById(id),pick=n=>document.querySelector(`input[name=${n}]:checked`).value;
let today={...BASE},live=false,edited=false;
const n0=(id,d)=>{const v=parseFloat($(id).value.replace(/,/g,''));return isFinite(v)&&v>=0?v:d};
function draw(){
  const r=n0('rate',0),cny=edited&&r>=50&&r<=1000?r:today.cny;
  $('rateE').textContent=r>=50&&r<=1000?'':'1위안 환율을 50~1,000 사이로 넣으세요.';
  const names=()=>[...$('list').querySelectorAll('details')],nm=d=>d.querySelector('.nm').textContent,op=names().filter(d=>d.open).map(nm);const o={cny,usd:today.usd,refund:true,fee:Math.min(20,n0('fee',0))};$('list').innerHTML=list(o,'all',pick('sort'));document.querySelectorAll('[data-c]').forEach(e=>{e.textContent=best(o,e.dataset.c)});names().forEach(d=>{if(op.includes(nm(d)))d.open=true});
  const d=today.date.split('-');$('rateT').textContent=cny.toFixed(2);
  $('rateL').textContent=edited?'직접 넣은 환율':live?'오늘 환율':'저장된 환율';
  $('rateD').textContent=edited?'':`${+d[1]}월 ${+d[2]}일 기준`;
  $('reset').hidden=!edited;
}
function setRate(){$('rate').value=(today.cny).toFixed(2);edited=false;draw()}
const ok=x=>x&&x.usd>500&&x.usd<5000&&x.cny>50&&x.cny<1000&&/^\d{4}-\d\d-\d\d$/.test(x.date);
async function loadRate(){
  const cdn=v=>`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${v}/v1/currencies/cny.min.json`,u=new Date();
  // 오늘 날짜 자료를 먼저 찾고, 아직 안 올라왔으면 가장 최근 자료를 씁니다
  const urls=[cdn(`${u.getUTCFullYear()}.${u.getUTCMonth()+1}.${u.getUTCDate()}`),cdn('latest'),'https://latest.currency-api.pages.dev/v1/currencies/cny.min.json'];
  for(const u of urls){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);
    const j=await(await fetch(u,{signal:c.signal})).json();clearTimeout(t);
    const x={date:j.date,cny:j.cny.krw,usd:j.cny.krw/j.cny.usd};
    if(ok(x)&&x.date>=BASE.date){today=x;live=true;edited?draw():setRate();return}}catch(e){}}
  draw();
}
$('rate').addEventListener('input',()=>{edited=true});
$('f').addEventListener('input',draw);$('f').addEventListener('submit',e=>e.preventDefault());
$('reset').addEventListener('click',setRate);
$('all').addEventListener('click',()=>{const top=$('list').classList.toggle('top');$('all').textContent=top?`전체 ${ITEMS.length}개 보기`:'TOP 10만 보기';$('all').setAttribute('aria-expanded',!top);$('t10').hidden=!top;if(top)$('rank').scrollIntoView()});
$('rate').value=(today.cny).toFixed(2);live=true;draw();live=false;loadRate();
