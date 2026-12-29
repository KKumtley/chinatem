// history.json을 화면에 넣을 짧은 형태로 바꿉니다. 최근 석 달은 매일, 그 전은 일주일에 하루, 1년까지
const fs=require('fs'),DAY=864e5,H=JSON.parse(fs.readFileSync('history.json','utf8')),{ITEMS}=new Function(fs.readFileSync('core.js','utf8')+';return{ITEMS}')();
const ds=Object.keys(H.rates),end=Date.parse(ds[ds.length-1]),keep=ds.filter(d=>{const a=(end-Date.parse(d))/DAY;return a<=92||(a<=365&&a%7===0)}),from=keep[0],off=d=>Math.round((Date.parse(d)-Date.parse(from))/DAY);
const p={};for(const x of ITEMS){const k=ITEMS.filter(y=>y.n===x.n).length>1?x.n+' '+x.s:x.n,a=H.prices[k],l=a&&a[a.length-1];if(!l||l[1]!==x.kr||l[2]!==x['cn'])throw Error('가격 기록이 없습니다. node record.js를 먼저 돌리세요: '+k);p[k]=a.map(([d,b,c])=>[off(d),b,c])}
module.exports=`const HIST=${JSON.stringify({from,r:keep.map(d=>[off(d),...H.rates[d]]),p})};\n`+fs.readFileSync('chart.js','utf8');
