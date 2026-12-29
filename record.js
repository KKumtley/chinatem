// 날짜별 환율과 제품 가격을 history.json에 쌓습니다. 빠진 날의 환율은 스스로 채우고, 같은 날 여러 번 돌려도 됩니다
// 가격은 바뀐 날만 적습니다. core.js의 BASE 환율도 가장 최근 값으로 바꿉니다. 사용법: node record.js && node site.js
const fs=require('fs'),{execFileSync}=require('child_process'),CUR='cny',FK='cn',FROM='2026-09-28',DAY=864e5;
let src=fs.readFileSync('core.js','utf8');const{ITEMS,BASE}=new Function(src+';return{ITEMS,BASE}')();
const H=fs.existsSync('history.json')?JSON.parse(fs.readFileSync('history.json','utf8')):{rates:{},prices:{}};
const iso=t=>new Date(t).toISOString().slice(0,10),kst=iso(Date.now()+9*36e5);
for(let t=Date.parse(FROM);iso(t)<=kst;t+=DAY){const d=iso(t);if(H.rates[d])continue;const u=new Date(t),v=`${u.getUTCFullYear()}.${u.getUTCMonth()+1}.${u.getUTCDate()}`;
  try{const j=JSON.parse(execFileSync('curl',['-sf','-m','20',`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${v}/v1/currencies/${CUR}.min.json`],{encoding:'utf8',maxBuffer:1e7}));
    const r=j[CUR].krw,usd=r/j[CUR].usd;if(j.date===d&&usd>500&&usd<5000&&r>1&&r<1000)H.rates[d]=[+r.toFixed(4),+usd.toFixed(3)];else console.log('건너뜀',d,j.date)}catch(e){console.log('환율 없음',d)}}
H.rates=Object.fromEntries(Object.entries(H.rates).sort());
const last=Object.keys(H.rates).pop(),started=Object.keys(H.prices).length>0;
for(const p of ITEMS){const k=ITEMS.filter(x=>x.n===p.n).length>1?p.n+' '+p.s:p.n,day=started?kst:BASE.date,a=H.prices[k]=H.prices[k]||[],l=a[a.length-1];
  if(l&&l[1]===p.kr&&l[2]===p[FK])continue;if(l&&l[0]===day)a.pop();a.push([day,p.kr,p[FK]]);if(l)console.log('가격 변경',k,l.slice(1),'→',p.kr,p[FK])}
if(last>BASE.date){const[r,u]=H.rates[last];src=src.replace(/const BASE=\{[^}]*\}/,`const BASE={date:'${last}',${CUR}:${r},usd:${u}}`);fs.writeFileSync('core.js',src);console.log('저장 환율',last,r,u)}
fs.writeFileSync('history.json',JSON.stringify(H).replace(/"(\d{4}-\d\d-\d\d)":/g,'\n"$1":').replace(/\],"/g,'],\n"')+'\n');
console.log('환율',Object.keys(H.rates).length,'일, 제품',Object.keys(H.prices).length,'개');
