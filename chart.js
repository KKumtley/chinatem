// 제품마다 이득이 어떻게 바뀌었는지 그리는 그래프. 자료는 history.json이고 node record.js가 쌓습니다
const FK='cn',RK='cny',RL=r=>`1위안 ${r.toFixed(2)}원`;
const DAY=864e5,hd=n=>new Date(Date.parse(HIST.from)+n*DAY),md=n=>{const d=hd(n);return`${d.getUTCMonth()+1}월 ${d.getUTCDate()}일`};
const mw=v=>{const a=Math.abs(v)/1e4;return(v<0&&a>=.05?'-':'')+(a>=10?Math.floor(a):Math.floor(a*10)/10)+'만원'};
const keyOf=p=>ITEMS.filter(x=>x.n===p.n).length>1?p.n+' '+p.s:p.n;
function points(p,o){
  const ps=HIST.p[keyOf(p)]||[[0,p.kr,p[FK]]],rs=HIST.r.slice(),t=Math.round((Date.parse(today.date)-Date.parse(HIST.from))/DAY),l=rs[rs.length-1];
  if(t>l[0])rs.push([t,today[RK],today.usd]);
  return rs.map(([d,r,usd])=>{let c=ps[0],i=0;ps.forEach((x,j)=>{if(x[0]<=d){c=x;i=j}});return{d,r,i,old:d<ps[0][0],v:quote({...p,kr:c[1],[FK]:c[2]},{...o,[RK]:r,usd}).save}});
}
function chart(el,p,o){
  const a=points(p,o),W=Math.max(260,el.clientWidth),H=168,L=46,R=10,T=12,B=26,d0=a[0].d,d1=a[a.length-1].d,vs=a.map(x=>x.v);
  let lo=Math.min(...vs),hi=Math.max(...vs);const lo0=lo,hi0=hi,need=p.kr*.04;if(hi-lo<need){const m=(hi+lo)/2;lo=m-need/2;hi=m+need/2}
  const raw=(hi-lo)/3,e=10**Math.floor(Math.log10(raw)),st=[1,2,5,10].map(k=>k*e).find(s=>s>=raw);lo=Math.floor(lo/st)*st;hi=Math.ceil(hi/st)*st;
  const x=d=>L+(d-d0)/(d1-d0)*(W-L-R),y=v=>T+(hi-v)/(hi-lo)*(H-T-B),pt=q=>x(q.d).toFixed(1)+' '+y(q.v).toFixed(1);
  let g='',v;for(v=lo;v<=hi+1;v+=st){const n=Math.round(v/1e3)/10;g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" class="${Math.abs(v)<1?'z':'gr'}"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${n?n+'만':'0'}</text>`}
  const mo=[];for(let d=d0;d<=d1;d++)if(hd(d).getUTCDate()===1)mo.push(d);const ev=Math.ceil(mo.length/5);
  mo.forEach((d,i)=>{if(i%ev===0)g+=`<text x="${x(d)}" y="${H-6}" text-anchor="middle">${hd(d).getUTCMonth()+1}월</text>`});
  const oi=a.findIndex(q=>!q.old),old=oi<0?a:a.slice(0,oi+1),now=oi<0?[]:a.slice(oi),end=a[a.length-1],line=(q,c)=>q.length>1?`<polyline class="${c}" points="${q.map(pt).join(' ')}"/>`:'';
  const chg=a.filter((q,i)=>i&&q.i!==a[i-1].i),mark=chg.map(q=>`<circle class="cg" cx="${x(q.d)}" cy="${y(q.v)}" r="4.5"/>`).join('');
  const mon=Math.round((d1-d0)/30),say=q=>`${md(q.d)}: ${mw(Math.abs(q.v))} ${q.v>=0?'이득':'손해'}, ${RL(q.r)}`;
  const first=(HIST.p[keyOf(p)]||[[0]])[0][0],w=v=>`${mw(Math.abs(v))}${v<0?' 손해':lo0<0?' 이득':''}`,A=w(lo0),Z=w(hi0),sum=A===Z?`최근 ${mon}개월 동안 ${A}으로 거의 같았습니다.`:hi0<0?`최근 ${mon}개월 동안 ${mw(-hi0)}에서 ${mw(-lo0)} 손해였습니다.`:`최근 ${mon}개월 동안 ${A}에서 ${Z} 사이였습니다.`;
  el.innerHTML=`<h4>이득이 어떻게 바뀌었나</h4><p class="rd" aria-live="polite">${say(end)}</p><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" tabindex="0" aria-label="${sum}">${g}${line(old,'ol')}${line(now,'nw')}${mark}<line class="cr" y1="${T}" y2="${H-B}" hidden/><circle class="ed" cx="${x(end.d)}" cy="${y(end.v)}" r="5"/></svg><p class="cp">${sum} 그래프를 누르면 그날 금액이 나옵니다.${old.length>1?` 점선은 ${md(first)} 가격에 그날 환율을 넣은 금액입니다.`:''}${old.length>1&&end.d-first>6?' 실선은 그때 확인한 가격입니다.':''}${chg.length?' 동그라미는 가격이 바뀐 날입니다.':''}</p>`;
  const s=el.querySelector('svg'),rd=el.querySelector('.rd'),cr=s.querySelector('.cr'),ed=s.querySelector('.ed');let k=a.length-1;
  const go=i=>{k=Math.max(0,Math.min(a.length-1,i));const q=a[k];rd.textContent=say(q);cr.removeAttribute('hidden');cr.setAttribute('x1',x(q.d));cr.setAttribute('x2',x(q.d));ed.setAttribute('cx',x(q.d));ed.setAttribute('cy',y(q.v))};
  const mv=ev=>{const b=s.getBoundingClientRect(),d=d0+((ev.clientX-b.left)*W/b.width-L)/(W-L-R)*(d1-d0);let m=0;a.forEach((q,i)=>{if(Math.abs(q.d-d)<Math.abs(a[m].d-d))m=i});go(m)};
  const out=()=>{go(a.length-1);cr.setAttribute('hidden','')};
  s.addEventListener('pointerdown',mv);s.addEventListener('pointermove',mv);s.addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse')out()});s.addEventListener('blur',out);
  s.addEventListener('keydown',ev=>{const n={ArrowLeft:-1,ArrowRight:1}[ev.key];if(n){ev.preventDefault();go(k+n)}});
}
// 펼친 제품만 그립니다
const paint=d=>{const el=d.querySelector('.ch');if(d.open&&el&&!el.firstChild)chart(el,ITEMS[el.dataset.i],lastO)};
document.getElementById('list').addEventListener('toggle',ev=>paint(ev.target),true);
let cw=innerWidth;addEventListener('resize',()=>{if(innerWidth===cw)return;cw=innerWidth;document.querySelectorAll('#list details[open] .ch').forEach(el=>{el.innerHTML='';paint(el.closest('details'))})});
