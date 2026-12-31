'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const {days,months,symbols,total:t}=BACKTEST;
const paths={
  home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  calendar:'M6 5H18Q21 5 21 8V18Q21 21 18 21H6Q3 21 3 18V8Q3 5 6 5M8 3V7M16 3V7M3 10H21M8 14H8.1M12 14H12.1M16 14H16.1M8 17.5H8.1M12 17.5H12.1',
  pie:'M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z',
  bars:'M4 20V10H7V20ZM10.5 20V4H13.5V20ZM17 20V7H20V20Z',
  book:'M12 6C10 4 5 3.5 2 4.5V19C5 18 10 18.5 12 20C14 18.5 19 18 22 19V4.5C19 3.5 14 4 12 6ZM12 6V20',
  download:'M12 3V15M7 10L12 15L17 10M4 15V18Q4 21 7 21H17Q20 21 20 18V15',
  history:'M3 4v5h5 M3.7 8.5a9 9 0 1 1-.2 6.3 M12 7v5l3 2',
  right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7',sort:'m8 9 4-4 4 4 M8 15l4 4 4-4',
  pulse:'M2 12h5l3-9 4 18 3-9h5',rise:'M2 18 9 11 13 15 22 5M15 5H22V12',fall:'M2 6 9 13 13 9 22 19M15 19H22V12',
  wallet:'M19 8V5a1 1 0 0 0-1.3-1L5 6Q3 6.4 3 9V18Q3 21 6 21H19Q21 21 21 19V10Q21 8 19 8H4M21 12h-5a2.5 2.5 0 0 0 0 5h5',
  target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12 21 3M17 3v4h4',
  layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  info:'M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 0 1 19 0M12 11v5m0-9v.3',
  expand:'M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5',x:'M5 5l14 14M19 5 5 19'
};
const svg=n=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>';
const icon=n=>'<i>'+svg(n)+'</i>';
$$('[data-i]').forEach(x=>x.innerHTML=svg(x.dataset.i));
const fmt=(n,d=2)=>Number(n).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const sign=(n,d=2)=>(n>0?'+':n<0?'−':'')+fmt(Math.abs(n),d);
const paint=n=>n>0?'pos':n<0?'neg':'';
const colored=(n,suffix='')=>'<span class="'+paint(n)+'">'+sign(n)+suffix+'</span>';
const win=s=>s.win/s.closed*100;
const draw=days.at(-1)[5],end=days.at(-1)[1];
const pct=(n,total)=>(total?100*n/total:0)+'%';
function one(sel,key,v){$$(sel+' button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===String(v))))}
function buttons(sel,key,fn){
  $(sel).addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const value=b.dataset[key];one(sel,key,value);fn(value)
  })
}
for(let n=1;n<35;n++){
  let b=document.createElement('b');
  b.style.left=(n*31.15%96+2)+'%';b.style.top=(n*13.9%62+2)+'%';b.style.animationDelay=-n*.77+'s';
  $('#dust').append(b)
}
const tickers={
  SOXL:['#bb99ff','<path d="m3 8 9-5 9 5-9 5zm0 5 9 5 9-5v-3l-9 5-9-5zm0 5 9 5 9-5v-3l-9 5-9-5z"/>'],
  MU:['#71c6ff','<path d="M4 17V9h2l2 2c1-3 5-3 6 0 2-3 6-2 6 1v5h-3v-5c0-2-2-2-2 0v5h-3v-5c0-2-3-2-3 0v5Z"/><path d="M3 14C-1 6 22 0 18 7M21 14C27 7 13 24 4 19" fill="none" stroke="currentColor" stroke-width="1.3"/>'],
  MRVL:['#ff788d','<path d="M3 19V5h4l5 8 5-8h4v14h-4v-8l-5 8-5-8v8Z"/>'],
  TSLA:['#ff6377','<path d="M2 5Q12 .5 22 5L21 6.5Q12 3 3 6.5ZM3 8Q7 6 11 6L12 8 13 6Q17 6 21 8L19 11 18 9 14 8.5 12 22 10 8.5 6 9 5 11Z"/>'],
  AMZN:['#ffb354','<path fill-rule="evenodd" d="M7 7C7 1 17 1 17 7V13L18 15 16 16 14 14C12 17 6 17 6 12 6 9 8 8 14 8V7C14 5 10 5 10 7ZM14 10C10 10 8 13 11 14Q14 14 14 10Z"/><path d="M3 17q8 6 17 0m-3 0 4-1-1 4" stroke="currentColor" stroke-width="1.6" fill="none"/>'],
  CRCL:['#63a9ff','<path d="M19 6a9 9 0 1 0 0 12M16 9a5 5 0 1 0 0 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>'],
  NVDA:['#92da54','<path fill-rule="evenodd" d="M2 12Q10 1 22 10V4H10V7Q5 7 2 12ZM2 12Q7 21 15 16Q19 14 18 12Q14 6 9 9C6 10 5 13 10 15C7 10 13 9 15 13Q12 18 5 12Q11 4 20 12Q17 18 10 18V20H22V10Q10 2 2 12Z"/>']
};
function ticker(name){
  return '<span class="ticker"><span class="token" data-token="'+name+'"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+tickers[name][1]+'</svg></span>'+name+'</span>'
}
function tokens(){ $$('[data-token]').forEach(s=>s.style.setProperty('--token',tickers[s.dataset.token][0])) }
function rail(n,limit){
  return '<span class="track" aria-hidden="true"><b class="'+(n<0?'negative':'positive')+'" data-weight="'+pct(Math.abs(n),limit)+'"></b></span>'
}
function bars(){ $$('[data-weight]').forEach(b=>b.style.width=b.dataset.weight) }
function spark(values,k,color){
  let p=values;
  const a=Math.min(...p),b=Math.max(...p),zero=k===2?0:50;
  let d=p.map((v,i)=>(i?'L':'M')+(100*i/(p.length-1)).toFixed(2)+','+(4+41*(1-(v-a)/(b-a))).toFixed(2)).join('');
  return '<svg class="mini" aria-hidden="true" viewBox="0 0 100 50" preserveAspectRatio="none"><defs><linearGradient id="sp'+k+'" x2="0" y2="1"><stop stop-color="'+color+'" stop-opacity="'+(k===2?0:.32)+'"/><stop offset="1" stop-color="'+color+'" stop-opacity="'+(k===2?.32:0)+'"/></linearGradient></defs><path d="'+d+'L100,'+zero+'H0Z" fill="url(#sp'+k+')"/><path d="'+d+'" stroke="'+color+'" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round" fill="none"/></svg>'
}
function renderMetrics(){
  const ring='<svg class="ring" viewBox="0 0 70 70" aria-hidden="true"><defs><linearGradient id="ring" x2="1" y2="1"><stop stop-color="#83e9ff"/><stop offset=".5" stop-color="#9286ff"/><stop offset="1" stop-color="#d89bff"/></linearGradient></defs><circle cx="35" cy="35" r="28" fill="none" stroke="#343852" stroke-width="7"/><circle cx="35" cy="35" r="28" fill="none" stroke="url(#ring)" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+win(t)+' 100" transform="rotate(-90 35 35)" pathLength="100"/></svg>';
  const list=[
    ['rise','累计收益率',sign((end-1000)/10)+'<small>%</small>','净利润 <b>'+sign(end-1000)+' U</b>','#44efcd',days.map(d=>Math.log(d[1]))],
    ['wallet','期末权益',fmt(end)+'<small> U</small>','初始本金 <b>1,000 U</b>','#78b8ff',days.map(d=>d[1])],
    ['fall','最大回撤',sign(draw)+'<small>%</small>','期末回撤 <b>'+sign(days.at(-1)[4])+'%</b>','#ff758e',days.map(d=>d[4])],
    ['target','交易胜率',fmt(win(t))+'<small>%</small>','盈利 <b>'+t.win+'</b> / 已平仓 <b>'+t.closed+'</b>','#b29aff',null]
  ];
  list.forEach(([ic,title,v,aux,color,series],k)=>{
    let a=document.createElement('article');
    a.className='metric';a.style.setProperty('--color',color);
    a.innerHTML='<h3>'+icon(ic)+title+'</h3><strong>'+v+'</strong><p>'+aux+'</p>'+(series?spark(series,k,color):ring);
    $('#metrics').append(a);
  })
}
renderMetrics();
$('#ranking').innerHTML=symbols.map(s=>'<a class="rank" href="#assets" data-symbol="'+s.symbol+'">'+ticker(s.symbol)+rail(s.net,Math.max(...symbols.map(s=>Math.abs(s.net))))+'<strong class="'+paint(s.net)+'">'+sign(s.net)+'</strong></a>').join('');
bars();
const chart=$('#chartCard'),plot=$('.plot'),graph=$('#graph'),big=$('#big');
let mode='equity',count=days.length,log=false,coords=[],active=-1;
const colors={equity:['#3bf1d1','#4bcffb','#9485ff'],return:['#50f3ce','#42d9d3','#65b3ff'],drawdown:['#f9a479','#ff758e','#f064b1']};
function drawChart(){
  const w=plot.clientWidth,h=plot.clientHeight;
  if(!w||!h)return;
  const small=w<520,eq=mode==='equity',dd=mode==='drawdown',isLog=eq&&log;
  const data=days.slice(-count),values=data.map(d=>eq?d[1]:dd?d[4]:(d[1]-1000)/10);
  const min=Math.min(...values),max=Math.max(...values);
  let ticks,lo,hi;
  if(isLog){
    const pot=Math.floor(Math.log10(min));
    ticks=Array.from({length:15},(_,j)=>[1,2,5][j%3]*10**(pot+Math.floor(j/3))).filter(n=>n<max*1.6&&n>min/1.7);
    if(ticks.length<3)ticks=[1,1.2,1.5,2,3,4,5,6,8,10].map(n=>n*10**pot).filter(n=>n<max*1.35&&n>min/1.5);
    lo=Math.log(Math.min(min*.9,ticks[0]));hi=Math.log(Math.max(max*1.18,ticks.at(-1)));
  }else{
    const width=Math.max(0,max)-Math.min(0,min);
    const step=[.5,1,2,5,10,15,20,25,30,40,50,100,200,500,1000,1500,2000,2500,4000,5000,10000,15000,20000,25000].find(n=>n>=width/5.5)||25000;
    lo=Math.min(0,Math.floor(min/step)*step);hi=Math.max(0,Math.ceil(max/step)*step);
    if(!dd&&hi-max<width*.07)hi+=step;
    ticks=Array.from({length:1+Math.round((hi-lo)/step)},(_,i)=>lo+i*step)
  }
  const left=small?42:56,right=w-(small?9:16),top=13,bottom=h-32;
  const x=i=>left+(right-left)*i/(values.length-1);
  const y=v=>top+(bottom-top)*(hi-(isLog?Math.log(v):v))/(hi-lo);
  const [a,b,c]=colors[mode],baseline=dd?top:bottom;
  const pos=(n)=>n.toFixed(2);
  coords=values.map((v,i)=>[x(i),y(v),data[i]]);
  const line=coords.map(([u,v],j)=>(j?'L':'M')+pos(u)+' '+pos(v)).join('');
  let s='<defs><linearGradient id="stroke"><stop stop-color="'+a+'"/><stop offset=".53" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient><linearGradient id="fill" x2="0" y1="'+(dd?1:0)+'" y2="'+(dd?0:1)+'"><stop stop-color="'+c+'" stop-opacity=".42"/><stop offset=".6" stop-color="'+b+'" stop-opacity=".14"/><stop offset="1" stop-color="'+a+'" stop-opacity=".025"/></linearGradient><filter id="glow" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="3.2"/></filter></defs>';
  for(const n of ticks){
    const Y=y(n),label=eq?(small&&n>=1000?(n/1000)+'k':fmt(n,0)):fmt(n,0)+'%';
    s+='<path stroke="#a1bada" stroke-opacity=".14" stroke-dasharray="4 5" d="M'+left+' '+Y+'H'+right+'"/><text x="'+(left-10)+'" y="'+(Y+4)+'" fill="#93a4c0" text-anchor="end">'+label+'</text>';
  }
  const labels=w<380?4:w<550?5:7;
  for(let j=0;j<labels;j++){
    const i=Math.round((data.length-1)*j/(labels-1));
    s+='<text x="'+Math.min(w-17,x(i))+'" y="'+(h-4)+'" text-anchor="middle" fill="#93a4c0">'+data[i][0].slice(5).replace('-','/')+'</text>'
  }
  let last=coords.at(-1);
  s+='<path fill="url(#fill)" d="'+line+'V'+baseline+'H'+left+'Z"/><path d="'+line+'" stroke="url(#stroke)" fill="none" stroke-width="5" opacity=".46" filter="url(#glow)"/><path d="'+line+'" stroke="url(#stroke)" fill="none" stroke-width="2.45" stroke-linejoin="round" stroke-linecap="round"/>';
  let extreme=dd?min:max;
  const [mx,my]=coords[values.indexOf(extreme)],text=eq?fmt(extreme):sign(extreme)+'%',side=mx>left+100?-1:1;
  let ty=Math.max(12,Math.min(bottom-4,my+(dd?19:-15)));
  const labelX=mx+(side*23);
  s+='<path d="M'+mx+' '+my+' L'+(mx+side*12)+' '+(ty-4)+' H'+(labelX-side*4)+'" fill="none" stroke="#b3c4e7" opacity=".58"/><circle cx="'+mx+'" cy="'+my+'" r="3" fill="#fff"/><text x="'+labelX+'" y="'+ty+'" fill="#e1e9ff" font-weight="550" text-anchor="'+(side===-1?'end':'start')+'">'+text+'</text>';
  s+='<circle cx="'+last[0]+'" cy="'+last[1]+'" r="9" fill="'+c+'" opacity=".22"/><circle cx="'+last[0]+'" cy="'+last[1]+'" r="4" fill="'+c+'" stroke="white" stroke-width="1.5"/>';
  graph.setAttribute('viewBox','0 0 '+w+' '+h);graph.innerHTML=s;
  $('#chartTitle').textContent=eq?'权益曲线':dd?'日末回撤':'累计收益率';
  $('#legend').textContent=eq?'日末权益 (U)':dd?'日末回撤 (%)':'相对初始本金 (%)';
  $('.legend').style.background='linear-gradient(90deg,'+a+','+c+')';
  $('#scale').hidden=!eq;
  plot.setAttribute('aria-label',$('#legend').textContent+'，'+data[0][0]+' 至 '+data.at(-1)[0]+'，使用左右方向键查看');
  hideTip();
}
const tip=$('#tip'),guide=$('#guide');
function hideTip(){active=-1;tip.hidden=guide.hidden=true}
function inspect(j){
  if(!coords.length)return;
  active=Math.max(0,Math.min(coords.length-1,j));
  const [x,y,[date,balance,amount,ret,dd,maxdd]]=coords[active];
  tip.innerHTML='<b>'+date+'</b><p>日末权益 <b>'+fmt(balance)+' U</b></p><p>累计收益 '+colored((balance-1000)/10,'%')+'</p><p>当日收益 '+colored(ret,'%')+'</p><p>日末回撤 '+colored(dd,'%')+'</p><p>至今最大回撤 '+colored(maxdd,'%')+'</p>';
  guide.hidden=tip.hidden=false;
  guide.style.left=x+'px';$('#dot').style.top=y-12+'px';
  tip.style.left=Math.max(0,Math.min(plot.clientWidth-tip.offsetWidth,x+tip.offsetWidth+15>plot.clientWidth?x-tip.offsetWidth-12:x+12))+'px';
  tip.style.top=Math.max(0,Math.min(plot.clientHeight-tip.offsetHeight,y-tip.offsetHeight/2))+'px';
}
function pointer(e){
  const px=e.clientX-plot.getBoundingClientRect().left;
  inspect(Math.round((px-coords[0][0])/(coords.at(-1)[0]-coords[0][0])*(coords.length-1)))
}
plot.addEventListener('pointermove',pointer);plot.addEventListener('pointerdown',pointer);
plot.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hideTip()});
plot.addEventListener('focus',()=>{if(active<0)inspect(coords.length-1)});
plot.addEventListener('blur',hideTip);
plot.addEventListener('keydown',e=>{
  if(e.key==='Escape'){hideTip();return}
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  inspect(e.key==='Home'?0:e.key==='End'?coords.length-1:active+(e.key==='ArrowLeft'?-1:1))
});
buttons('#modes','mode',v=>{mode=v;drawChart()});
buttons('#ranges','count',v=>{count=+v;drawChart()});
$('#scale').onclick=()=>{log=!log;$('#scale').setAttribute('aria-pressed',String(log));drawChart()};
new ResizeObserver(drawChart).observe(plot);
function sizeIcon(n,label){
  $('#expand').innerHTML=icon(n);$('#expand').setAttribute('aria-label',label);$('#expand').title=label;
}
$('#expand').onclick=()=>{
  if(big.open){big.close();return}
  big.append(chart);sizeIcon('x','还原图表');big.showModal();$('#expand').focus();drawChart()
};
big.onclose=()=>{$('.overview-grid').prepend(chart);sizeIcon('expand','放大图表');$('#expand').focus({preventScroll:true});drawChart()};
drawChart();

// One ID per consecutive UTC month, including intervals spanning multiple years.
const periods=Array.from(new Set(days.map(d=>d[0].slice(0,7))));
const baseMonth=months[0].month;
months.forEach((m,i)=>{
  m.ym=periods[i]; m.id=i+baseMonth; m.year=Number(m.ym.slice(0,4));
  m.caption=months.length<=7?m.month+' 月':m.ym.slice(2).replace('-','/');
});
function revealMonth(selector,vertical){
  const box=$(selector),item=box.querySelector('[aria-pressed=true]');
  const frame=box.getBoundingClientRect(),r=item.getBoundingClientRect();
  if(vertical)box.scrollTop+=Math.min(0,r.top-frame.top)+Math.max(0,r.bottom-frame.bottom);
  else box.scrollLeft+=Math.min(0,r.left-frame.left)+Math.max(0,r.right-frame.right);
}
const latestDay=Number(days.at(-1)[0].slice(-2)),latestMonth=months.at(-1).id;
let month=latestMonth,day=latestDay,unit='percent';
const daysOf=m=>days.filter(d=>d[0].slice(0,7)===months[m-baseMonth].ym);
const dayNumber=d=>Number(d[0].slice(-2));
function selectDay(d){
  day=dayNumber(d);
  one('#days','day',day);
  $('#dayDetail').innerHTML='<b>'+d[0]+'</b><span>日收益 '+colored(d[3],'%')+'</span><span>日盈亏 '+colored(d[2],' U')+'</span><span>日末 <b>'+fmt(d[1])+' U</b></span>'
}
function calendar(){
  const m=months[month-baseMonth],ds=daysOf(month),first=new Date(Date.UTC(m.year,m.month-1,1)),shift=(first.getUTCDay()+6)%7;
  const length=new Date(Date.UTC(m.year,m.month,0)).getUTCDate();
  $('#monthName').textContent=m.year+' 年 '+m.month+' 月';
  $('#prev').disabled=month===baseMonth;$('#next').disabled=month===latestMonth;
  const col=unit==='percent'?3:2;
  const scale=col===3?15:Math.max(...ds.map(d=>Math.abs(d[2])));
  const grid=$('#days');grid.replaceChildren();
  for(let n=1-shift;n<=length;n++){
    const d=ds.find(x=>dayNumber(x)===n);
    if(!d){
      let e=document.createElement('span');e.className='empty';e.textContent=n>0?String(n):'';grid.append(e);continue
    }
    const value=d[col],percent=col===3;
    const b=document.createElement('button');b.dataset.day=String(n);
    const text=sign(value)+(percent?'%':' U');
    const short=percent?sign(value,Math.abs(value)<.05?2:1)+'%':Math.abs(value)>=1000?sign(value/1000,1)+'k':sign(value,Math.abs(value)<1?2:0);
    b.setAttribute('aria-label',d[0]+' '+text);
    b.style.setProperty('--tint',value>0?'#64f0d2':value<0?'#ff8fa5':'#abb9e2');
    b.style.setProperty('--intensity',6+Math.min(1,Math.sqrt(Math.abs(value)/(scale||1)))*19+'%');
    b.innerHTML=n+'<b><span class="long">'+(percent?sign(value)+'%':sign(value))+'</span><span class="short">'+short+'</span></b>';
    b.onclick=()=>selectDay(d);grid.append(b)
  }
  selectDay(ds.find(x=>dayNumber(x)===day)||ds[0]);
  one('#monthList','month',month);revealMonth('#monthList',true);
  $('#monthDetail').innerHTML='<div><span>'+m.month+' 月净盈亏</span><strong>'+colored(m.net,' U')+'</strong></div><p>'+dayNumber(ds[0])+' 日至 '+dayNumber(ds.at(-1))+' 日 · '+ds.length+' 天'+(ds.length<length?' · 非完整月':'')+' · '+ds.filter(d=>d[2]>0).length+' 天盈利</p>';
}
function setMonth(n){month=Math.min(latestMonth,Math.max(baseMonth,n));day=month===latestMonth?latestDay:1;calendar()}
$('#monthList').innerHTML=months.map(m=>'<button data-month="'+m.id+'"><span>'+m.caption+'</span>'+rail(m.ret,Math.max(...months.map(m=>Math.abs(m.ret))))+'<strong class="'+paint(m.ret)+'">'+sign(m.ret)+'%</strong></button>').join('');
bars();
$('#prev').onclick=()=>setMonth(month-1);$('#next').onclick=()=>setMonth(month+1);
buttons('#dayMode','unit',v=>{unit=v;calendar()});buttons('#monthList','month',v=>setMonth(+v));
calendar();

const fields=[['symbol','交易品种'],['net','净贡献 (U)'],['opened','开仓'],['longs','多单'],['shorts','空单'],['closed','已平仓'],['winPct','胜率'],['fee','手续费 (U)']];
let sortBy='net',desc=true,selected=symbols[0].symbol;
const field=(s,k)=>k==='winPct'?win(s):s[k];
function chooseSymbol(name){
  selected=name;
  const s=symbols.find(r=>r.symbol===name);
  $('#assetDetail').innerHTML=ticker(name)+[['净贡献',colored(s.net,' U')],['开仓次数',s.opened+' 次'],['已平仓胜率',fmt(win(s))+'%'],['盈利 / 亏损',s.win+' / '+s.loss+' 笔']].map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('');
  $$('#assetRows tr').forEach(row=>{
    row.classList.toggle('selected',row.dataset.symbol===selected);row.querySelector('button').setAttribute('aria-pressed',String(row.dataset.symbol===selected))
  });
  tokens()
}
function assets(){
  $('#sortHead').innerHTML='<tr>'+fields.map(([k,label])=>'<th scope="col" aria-sort="'+(k===sortBy?desc?'descending':'ascending':'none')+'"><button data-sort="'+k+'">'+label+icon(k===sortBy?desc?'down':'up':'sort')+'</button></th>').join('')+'</tr>';
  const list=[...symbols].sort((a,b)=>(desc?-1:1)*(sortBy==='symbol'?a.symbol.localeCompare(b.symbol):field(a,sortBy)-field(b,sortBy)));
  $('#assetRows').innerHTML=list.map(s=>'<tr data-symbol="'+s.symbol+'"><td><button aria-label="查看 '+s.symbol+'">'+ticker(s.symbol)+'</button></td><td>'+colored(s.net)+'</td><td>'+s.opened+'</td><td>'+s.longs+'</td><td>'+s.shorts+'</td><td>'+s.closed+'</td><td>'+fmt(win(s))+'%</td><td>'+fmt(s.fee)+'</td></tr>').join('');
  chooseSymbol(selected)
}
$('#sortHead').onclick=e=>{
  const k=e.target.closest('button')?.dataset.sort;if(!k)return;
  desc=k===sortBy?!desc:k!=='symbol';sortBy=k;assets();
  $('#sortHead button[data-sort="'+k+'"]').focus({preventScroll:true})
};
function selectTicker(e){const name=e.target.closest('[data-symbol]')?.dataset.symbol;if(name)chooseSymbol(name)}
$('#ranking').onclick=$('#assetRows').onclick=selectTicker;
assets();

let direction=true,tradeMonth=latestMonth;
function tradeDetail(){
  const m=months[tradeMonth-baseMonth];
  one('#histogram','month',tradeMonth);revealMonth('#histogram',false);
  $('#countDetail').innerHTML=(direction?[m.caption+'开仓 '+m.opened+' 笔','多单 '+m.longs+' 笔','空单 '+m.shorts+' 笔','多单占比 '+(m.opened?fmt(m.longs/m.opened*100)+'%':'—')]:[m.caption+'开仓且已平 '+m.closed+' 笔','盈利 '+m.win+' 笔','亏损 '+m.loss+' 笔','胜率 '+(m.closed?fmt(win(m))+'%':'—')]).map(x=>'<span>'+x+'</span>').join('')
}
function tradeBars(){
  const [a,b]=direction?['longs','shorts']:['win','loss'],names=direction?['多单','空单']:['盈利','亏损'];
  const colors=direction?['#61d6f7','#a18aff']:['#44efcd','#ff7891'];
  const max=Math.max(...months.flatMap(m=>[m[a],m[b]]));
  $('#distTitle').innerHTML=names.map((n,j)=>'<span><b></b>'+n+' '+t[[a,b][j]]+' 笔</span>').join('');
  $$('#distTitle b').forEach((el,j)=>el.style.background=colors[j]);
  const hist=$('#histogram');hist.replaceChildren();
  months.forEach(m=>{
    const button=document.createElement('button');button.dataset.month=m.id;
    button.setAttribute('aria-label',m.ym+' '+names[0]+m[a]+' 笔 '+names[1]+m[b]+' 笔');
    button.innerHTML='<b>'+(m[a]+m[b])+'</b><span class="pair"><span></span><span></span></span>'+m.caption;
    const group=button.querySelector('.pair'),high=Math.max(m[a],m[b]);
    group.style.height=pct(.7*high,max);
    [a,b].forEach((k,j)=>{
      const elem=group.children[j];elem.style.height=pct(m[k],high);
      elem.style.background='linear-gradient('+colors[j]+','+colors[j]+'66)'
    });
    hist.append(button)
  });
  tradeDetail()
}
buttons('#histogram','month',m=>{tradeMonth=+m;tradeDetail()});
buttons('#distMode','dist',v=>{direction=v==='direction';tradeBars()});
tradeBars();
$('#tradeStats').innerHTML=[
  ['总开仓 / 已平仓',t.opened+' / '+t.closed+' 笔'],['期末未平仓',t.opened-t.closed+' 笔'],
  ['已平仓盈利因子',fmt(t.profit_factor)],['平均盈亏比',fmt(t.payoff)],
  ['持仓时长中位数',Math.floor(t.median_min/60)+' 小时 '+Math.floor(t.median_min%60)+' 分'+(t.median_min%1?' 30 秒':'')],
  ['手续费 / 滑点',fmt(t.fees)+' / '+fmt(t.slippage)+' U'],['资金费净收入',colored(t.funding_received,' U')]
].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('');

const nav=$$('nav a');
function mark(){
  const end=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
  const current=end?nav.at(-1):[...nav].reverse().find(a=>$(a.hash).getBoundingClientRect().top<$('#bar').offsetHeight+80)||nav[0];
  for(const a of nav){if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
$$('[data-dialog]').forEach(b=>b.onclick=()=>$('#'+b.dataset.dialog).showModal());
$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('click',e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
}));
function exportTable(file){
  const summaryCols=['开仓','多单','空单','已平仓','盈利笔数','亏损笔数','成交条数'];
  const counts=v=>[v.opened,v.longs,v.shorts,v.closed,v.win,v.loss,v.fills];
  const [name,header,rows]={
    days:['每日权益',['模拟日期','日末权益 U','单日盈亏 U','单日收益率 %','日末回撤 %','截至当日分钟最大回撤 %'],days],
    months:['月度收益',['模拟月份','净盈亏 U','收益率 %',...summaryCols.map(s=>'按开仓月统计 '+s)],months.map(v=>[v.ym,v.net,v.ret,...counts(v)])],
    symbols:['品种贡献',['品种','净贡献 U','手续费 U',...summaryCols],symbols.map(v=>[v.symbol,v.net,v.fee,...counts(v)])]
  }[file];
  const url=URL.createObjectURL(new Blob(['\uFEFF'+[header,...rows].map(row=>row.join(',')).join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');link.download='北辰'+document.body.dataset.edition+'_'+document.body.dataset.basis+'_'+name+'_'+days[0][0].replaceAll('-','')+'-'+days.at(-1)[0].replaceAll('-','')+'.csv';link.href=url;
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),20000)
}
$$('[data-file]').forEach(b=>b.onclick=()=>exportTable(b.dataset.file));
