window.setupWeekly=function({progress,mainGoal,App,diary,supplements,nutrients,labels,dailySum,shift,today,parseDay,sheet,openDiary}){
 const page=document.getElementById('s-health-weekly'),box=document.getElementById('weeklyContent');
 const monday=shift(today,-((parseDay(today).getDay()+6)%7)),last=shift(monday,-7);
 const weights=[69.1,68.8,68.9,68.7,68.5,68.6,68.5],steps=[6200,7420,5810,8300,6500,7130,6380],sleep=[7.1,7.5,6.9,7.2,7.4,7,7.3];
 // 只补充没有记录的示例日期，日记与周报共用同一份数据。
 const seed=[[340,606,554],[410,655,565],[596,808],null,[380,660,530],null,[356,620,550]];
 seed.forEach((values,i)=>{
   const day=shift(last,i);if(!values||diary.has(day))return;
   diary.set(day,values.map((kc,j)=>{
     const k=j+3-values.length;
     return {parts:[[0,1,1],[2,2,1.6],[1.6,1.6,1.8]][k],n:['早餐','午餐','晚餐'][k],f:['小米粥、水煮蛋、牛奶','杂粮饭、白灼虾、西兰花','香菇豆腐青菜面'][k],time:['08:00','12:30','18:30'][k],src:'mp',kc,carb:values.length===2?[0,86,101][k]:[45,75,67][k],protein:values.length===2?[0,31,33][k]:[16,30,20][k],fat:values.length===2?[0,19,18][k]:[9,17,13][k]}
   }))
 });
 const fmt=v=>v.toLocaleString('en-US'),md=k=>Number(k.slice(5,7))+'月'+Number(k.slice(8))+'日',days=[...'一二三四五六日'];
 let offset=-1,dates,wt,walk,rest,kc,activeDay;
 const axis='<div class="axis">'+days.map(n=>'<span>周'+n+'</span>').join('')+'</div>';
 const avg=a=>{const v=a.filter(Number.isFinite);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
 const row=(l,r)=>'<div class="wr">'+l+r+'</div>';
 const action=(key,label)=>'<button data-week="'+key+'">'+label+' ›</button>';
 const nav=(label,key,link)=>row('<h3>'+label+'</h3>',action(key,link));
 const metrics={weight:['体重','kg'],fat:['体脂率','%'],muscle:['肌肉量','kg'],visceral:['内脏脂肪','级'],bmr:['基础代谢','千卡/天'],skeletal:['骨骼肌量','kg'],bmi:['BMI','']};
 const stamp=t=>new Date(t).toLocaleDateString('sv-SE');
 const personal=()=>window.scaleFlow?.logs('me')||[];
 // 示例只在视图层使用，不写入本人档案、奖励或称重记录。
 const examples=Array.from({length:63},(_,i)=>{
   const day=shift(today,-i),j=days.findIndex((_,n)=>shift(last,n)===day);
   const weight=j<0?+(68.5+i*.035+[0,.15,-.1,.2,-.2][i%5]).toFixed(1):weights[j];
   const fat=j<0?+(23.6+i*.022+[0,-.1,.2][i%3]).toFixed(1):[24.2,24,24.1,23.8,23.7,23.8,23.6][j];
   const muscle=j<0?+(48.2-i*.008+[0,.1,-.1,.2][i%4]).toFixed(1):[48,48.1,47.9,48,48.2,48.0,48.2][j];
   const w=[68.5,68.9,68.8,68.7,69,68.9,69.1][i]??weight
   return window.scaleFlow.sampleBody({at:new Date(day+(i?'T08:30:00':'T15:56:00')).getTime(),weight:w,fat:[23.6,23.9,23.7,23.9,24.1,23.9,24][i]??fat,muscle:[48.2,48.0,48.2,48,48.1,48,48.1][i]??muscle,bmi:+(w/1.75**2).toFixed(1),demo:true})
 });
 window.bodySamples=mode=>mode===4?examples.slice(0,1):mode===5?examples.slice(0,7):null
 const sourceRecords=()=>{
   const w=window.healthWeight?.(),logs=personal()
   if(w?.manualAt&&w.latest&&(!logs.length||w.manualAt>logs[0].at)){
     return [{manual:true,at:w.manualAt,weight:w.latest,bmi:w.height?+(w.latest/(w.height/100)**2).toFixed(1):null},...logs]
   }
   if(logs.length)return logs
   if(w?.lastReading?.at&&w.lastReading.weight===w.latest)return [w.lastReading]
   const mode=window.activeBodyPreview?.()
   if(mode===4)return examples.slice(0,1)
   if(mode===5)return examples
   if(w?.latest==null)return []
   // Keep the prototype's default series separate from a restored measurement.
   if(w.latest!==examples[0].weight||w.fat!==examples[0].fat)return []
   return examples
 };

 // 只在连续测量预览里补昨日，已有记录不覆盖。
 const records=()=>{
   const rows=sourceRecords()
   if(window.activeBodyPreview?.()!==5||!rows.some(r=>stamp(r.at)===today)||rows.some(r=>stamp(r.at)===shift(today,-1)))return rows
   return [...rows,examples[1]].sort((a,b)=>b.at-a.at)
 }
 const daily=span=>{const rows=new Map();for(const r of records())if(!rows.has(stamp(r.at))||rows.get(stamp(r.at)).at<r.at)rows.set(stamp(r.at),r);return span.map(d=>rows.get(d))};
 window.bodyGoal=mainGoal;window.bodyRecords=records;window.bodyDaily=daily;
 window.recentBody=()=>daily(Array.from({length:7},(_,i)=>shift(today,i-6)))
 let requestedMetric=null,requestedLog=false,returning=false
 window.openBodyWeek=k=>{requestedMetric=k;App.go('s-health-weekly')}
 window.openBodyLog=k=>{month=today.slice(0,7);monthMetric=k;requestedLog=true;App.go('s-health-weekly')}
 let focusDate=null,selected='weight',weekRows=[],month=today.slice(0,7),monthMetric='weight';
 const series=(rows,k)=>rows.map(r=>Number.isFinite(r?.[k])?r[k]:null);
 function bodyView(rows,metric,monthly=false){
   const keys=Object.keys(metrics);
   if(!keys.length)return monthly?'':'<p>本周暂无测量记录</p>';
   const k=keys.includes(metric)?metric:keys[0], [label,unit]=metrics[k],a=series(rows,k);
   const vals=a.filter(Number.isFinite),lo=Math.min(...vals),hi=Math.max(...vals);

   const pts=a.flatMap((v,i)=>v==null?[]:[[monthly?8+334*i/(a.length-1):25+i*50,hi===lo?37:9+55*(hi-v)/(hi-lo)]]);
   const tabs=keys.length===1?'<span>'+label+'</span>':keys.map(key=>'<button data-metric="'+key+'" aria-pressed="'+(k===key)+'">'+metrics[key][0]+'</button>').join('');
   if(!vals.length)return '<div class="bodyMetrics">'+tabs+'</div><p>'+(monthly?'本月':'本周')+'暂无'+label+'记录</p>'
   const svg='<svg viewBox="0 0 350 74">'+(pts.length>1?'<polyline fill="none" stroke="#94c443" stroke-width="2" points="'+pts.join(' ')+'"/>':'')+pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" stroke="#86b737" stroke-width="2" fill="white"/>').join('')+'</svg>';
   const fmt=v=>v.toFixed(['visceral','bmr'].includes(k)?0:1)
   const latest=rows.findLast(r=>Number.isFinite(r?.[k]))
   const caption=r=>md(stamp(r.at))+' '+new Date(r.at).toTimeString().slice(0,5)
   const diff=+(vals.at(-1)-vals[0]).toFixed(1)
   const change=diff===0?'持平':(diff>0?'↑ ':'↓ ')+fmt(Math.abs(diff))+(k==='fat'?' 个百分点':' '+unit)
   const summary='<div class="bodyMetrics">'+tabs+'</div>'+row('<span><b class="big">'+fmt(vals.at(-1))+'</b> '+unit+'</span>','<small>'+(pts.length===1?caption(latest):(monthly?'本月':'本周')+' '+change)+'</small>')
   if(!monthly){
     const j=dates.indexOf(focusDate),idx=j>=0&&a[j]!=null?j:rows.indexOf(latest)
     const y=v=>hi===lo?37:12+50*(hi-v)/(hi-lo)
     const lines=a.map((v,i)=>v==null||!i||a[i-1]==null?'':'<path d="M'+(i*50-25)+' '+y(a[i-1])+' L'+(i*50+25)+' '+y(v)+'" stroke="#80b442" stroke-width="2.5"/>').join('')
     const dots=a.map((v,i)=>v==null?'':'<circle cx="'+(25+i*50)+'" cy="'+y(v)+'" r="'+(idx===i?5:3.5)+'" fill="'+(idx===i?'#80b442':'white')+'" stroke="#80b442" stroke-width="2"/>').join('')
     const keys=days.map((d,i)=>'<button data-wday="'+i+'" aria-pressed="'+(i===idx)+'" '+(a[i]==null?'disabled':'')+' aria-label="'+md(dates[i])+' '+(a[i]==null?'无数据':fmt(a[i])+unit)+'">周'+d+'</button>').join('')
     return '<div class="bodyMetrics">'+tabs+'</div>'+row('<span><b class="big">'+fmt(a[idx])+'</b> '+unit+'</span>','<div class="wkCaption"><small>'+caption(rows[idx])+'</small>'+(vals.length===1?'本周仅测量一次':'本周 '+change)+'</div>')+'<div class="wkPlot"><svg viewBox="0 0 350 74" preserveAspectRatio="none" aria-hidden="true">'+lines+dots+'</svg>'+keys+'</div>'
   }
   if(pts.length===1)return summary+'<div class="rbDays">'+(monthly?days.map(d=>'<small>'+d+'</small>').join('')+'<i></i>'.repeat((parseDay(month+'-01').getDay()+6)%7):'')+rows.map((r,i)=>'<span class="'+(r===latest?'hit':'')+'">'+(monthly?i+1:days[i])+'</span>').join('')+'</div>'
   const dots=rows.flatMap((r,i)=>Number.isFinite(r?.[k])?[{i,at:r.at,text:caption(r)+'　'+fmt(r[k])+' '+unit}]:[])
   const pins=dots.map(({i,at,text},j)=>'<button class="rbPin" style="left:'+pts[j][0]/3.5+'%;top:'+pts[j][1]/.74+'%" aria-label="'+text+'" data-dot="'+at+'" aria-pressed="'+(j===dots.length-1)+'"></button>').join('')
   return summary+'<div class="monthGraph"><div class="rbPlot">'+svg+pins+'</div><div class="wr"><small>1日</small><small>15日</small><small>'+a.length+'日</small></div></div><button class="rbPoint" data-report-index="'+records().findIndex(r=>r.at===latest.at)+'">'+dots.at(-1).text+' ›</button>'

 }
 const historyBox=document.getElementById('scaleHistory');
 function drawMonth(){
   const first=month+'-01',n=new Date(+month.slice(0,4),+month.slice(5),0).getDate();
   const rows=daily(Array.from({length:n},(_,i)=>shift(first,i)));
   const list=records().map((r,i)=>stamp(r.at).startsWith(month)?'<button class="rbHistory" data-report-index="'+i+'"><span>'+md(stamp(r.at))+'<small>'+new Date(r.at).toTimeString().slice(0,5)+'</small></span><b>'+r.weight.toFixed(1)+'</b><b>'+(r.fat?.toFixed(1)??'—')+'</b><b>'+(r.muscle?.toFixed(1)??'—')+'</b>›</button>':'').join('');
   historyBox.innerHTML='<div class="monthNav wr"><button data-month="-1" aria-label="上个月">‹</button>'+month.slice(0,4)+'年'+Number(month.slice(5))+'月<button data-month="1" aria-label="下个月" '+(month>=today.slice(0,7)?'disabled':'')+'>›</button></div>'+(list?'<h3>'+(rows.filter(Boolean).length>1?'月度趋势':'本月测量')+'</h3>'+(rows.some(r=>r?.demo)?'<small>示例数据</small>':'')+bodyView(rows,monthMetric,true):'')+'<div class="historyList"><h3>历史记录</h3>'+(list?'<div class="rbHistory"><span>日期</span><span>体重/kg</span><span>体脂率/%</span><span>肌肉量/kg</span></div>'+list:'<p>本月暂无测量记录</p>')+'</div>';
 }
 historyBox.onclick=e=>{
   const b=e.target.closest('button')
   if(!b&&e.target.closest('.rbPlot')){
     const dist=x=>Math.abs(x.getBoundingClientRect().left+x.offsetWidth/2-e.clientX)
     return [...historyBox.querySelectorAll('.rbPin')].sort((a,b)=>dist(a)-dist(b))[0]?.click()
   }
   if(!b)return
   if(b.dataset.dot){
     historyBox.querySelectorAll('[data-dot]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
     const point=historyBox.querySelector('.rbPoint')
     point.dataset.reportIndex=records().findIndex(r=>r.at===+b.dataset.dot)
     point.textContent=b.getAttribute('aria-label')+' ›'
     return
   }
   if(b.dataset.reportIndex!=null){
     const i=+b.dataset.reportIndex,r=records()[i];
     if(!r)return drawMonth();
     if(r.manual)return sheet(page,'手动记录',row('体重',r.weight+' kg')+row('日期',stamp(r.at)));
     returning=true;return window.scaleFlow.report('me',i,false,records())
   }
   if(b.dataset.month)month=shift(month+'-01',+b.dataset.month>0?31:-1).slice(0,7);
   if(b.dataset.metric)monthMetric=b.dataset.metric;
   drawMonth();
 };
 const modes=document.getElementById('reportModes')
 function switchMode(log){
   box.hidden=log;historyBox.hidden=!log
   Array.from(modes.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(log))))
   if(log)drawMonth();else draw()
   page.querySelector('.scroll').scrollTop=0
   parent.postMessage({bodyNote:log?'测量记录':'健康周报'},'*')
 }
 modes.children[0].onclick=()=>switchMode(false)
 modes.children[1].onclick=()=>{monthMetric=selected;month=dates.findLast(d=>d<=today).slice(0,7);switchMode(true)}
 App.on('s-scale-history',()=>{App.stack.pop();window.openBodyLog(window.bodyGoals[mainGoal()])})
 function draw(){
   dates=days.map((_,i)=>shift(monday,offset*7+i));
   const sample=offset===-1;
   weekRows=daily(dates);

   wt=series(weekRows,'weight');
   walk=dates.map((d,i)=>sample?steps[i]:null);rest=dates.map((d,i)=>sample?sleep[i]:d===today&&window.sleepReady?7.5:null);
   const logs=dates.map(d=>diary.get(d)||[]),total=logs.flat().length;
   const sum=k=>logs.map(a=>a.length?dailySum(a,k):null);
   kc=sum('kc');const count=logs.filter(a=>a.length).length;
   activeDay=dates.filter((d,i)=>logs[i].length).pop()||dates.filter(d=>d<=today).pop();
   const measured=wt.filter(Number.isFinite),diff=measured.length<2?null:measured.at(-1)-measured[0];
   const nums=[[(count+' 天'),'记录天数'],[total+' 餐','记录餐数'],[diff==null?'—':(diff<0?'↓':diff>0?'↑':'')+Math.abs(diff).toFixed(1)+' kg','体重变化']];
   const bars='<button class="chart" data-week="food" aria-label="查看每日热量"><div class="bars">'+kc.map(v=>v==null?'<i class="none"></i>':'<i style="height:'+Math.max(2,v/Math.max(...kc,1)*100)+'%"></i>').join('')+'</div>'+axis+'</button>';
   const nut=count?progress(logs,dates[0],true):'';
   const tile=(key,name,val,path)=>'<button data-week="'+key+'"><svg viewBox="0 0 24 24"><path d="'+path+'"/></svg><span><small>'+name+'</small><b>'+val+'</b></span></button>';
   box.innerHTML='<div class="wr period"><button data-week="prev" aria-label="上一周">‹</button>'+md(dates[0])+' — '+md(dates[6])+'<button data-week="next" aria-label="下一周" '+(offset===0?'disabled':'')+'>›</button></div>'+
   '<div class="overview"><div class="numbers">'+nums.map(([v,l])=>'<div><b>'+v+'</b><span>'+l+'</span></div>').join('')+'</div></div>'+
   '<section><h3>身体变化</h3>'+bodyView(weekRows,selected)+'</section>'+
   '<section>'+nav('饮食分析','diary','饮食记录')+(count?'<small>日均记录热量 · 按有记录的 '+count+' 天计算</small><b class="big">'+fmt(Math.round(avg(kc)))+'</b> 千卡'+bars+'<small style="margin-top:16px">日均完成进度 · 按有记录的日期计算</small>'+nut:'<p>这周还没有饮食记录，可在饮食记录中补录。</p>')+'</section>'+
   (dates.some(d=>supplements.get(d)?.length)?'<section>'+row('补剂记录',dates.filter(d=>supplements.get(d)?.length).length+' 天')+'</section>':'')+
   '<section class="pair">'+tile('steps','日均步数',sample?fmt(avg(walk))+' 步':'—','M5 3Q1 5 4 12L8 11Q10 2 5 3ZM4 15L8 14L9 17Q5 21 4 15ZM17 6Q13 5 14 14L19 15Q23 7 17 6ZM14 17L19 18Q17 24 14 20Z')+tile('sleep','日均睡眠',avg(rest)!=null?avg(rest).toFixed(1)+' 小时':'—','M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z')+'</section>';
 }
 box.onclick=e=>{
   const day=e.target.closest('[data-wday]')
   if(day){focusDate=dates[+day.dataset.wday];draw();return}
   const metric=e.target.closest('[data-metric]')?.dataset.metric;if(metric){focusDate=null;selected=metric;draw();return}
   const key=e.target.closest('[data-week]')?.dataset.week;if(!key)return;
   if(key==='prev'||key==='next'){focusDate=null;offset=Math.min(0,offset+(key==='prev'?-1:1));draw();return}
   if(key==='diary')return openDiary(activeDay);
   const [label,arr,unit]=metrics[key]?[metrics[key][0]+'趋势',series(weekRows,key),metrics[key][1]]:({weight:['体重趋势',wt,'kg'],fat:['体脂率趋势',series(weekRows,'fat'),'%'],bmi:['BMI 趋势',series(weekRows,'bmi'),''],muscle:['肌肉量趋势',series(weekRows,'muscle'),'kg'],food:['每日记录热量',kc,'千卡'],steps:['每日步数',walk,'步'],sleep:['每日睡眠',rest,'小时']})[key];
   sheet(page,label,dates.map((d,i)=>row('<span>'+md(d)+' · 周'+days[i]+'</span>','<b>'+(arr[i]==null?(d>today?'—':'未记录'):fmt(arr[i])+' '+unit)+'</b>')).join('')+'<small style="margin-top:14px">'+(offset===-1||(metrics[key]&&weekRows.some(r=>r?.demo))?'本周含示例数据。':'')+'缺少记录的日期不按零计算。</small>')
 };
 App.on('s-home',()=>{returning=false});App.on(page.id,()=>{
   page.querySelector('.veil')?.remove()
   if(returning&&!requestedMetric&&!requestedLog){returning=false;parent.postMessage({bodyNote:'测量记录'},'*');return} returning=false;
   focusDate=null;offset=0;selected=requestedMetric||window.bodyGoals[mainGoal()]||'weight';requestedMetric=null
   draw();switchMode(requestedLog);requestedLog=false
 });draw()
}
