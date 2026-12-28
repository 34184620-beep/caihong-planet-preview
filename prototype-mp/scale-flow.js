(()=>{
 window.bodyGoals={'减脂减重':'fat','增肌塑形':'muscle','保持体重':'weight','健康增重':'weight','降低内脏脂肪':'visceral','均衡饮食':'weight'}
 window.metricGoals={fat:['目标体脂率','%',0.1,100],muscle:['目标肌肉量','kg',0.1,500],visceral:['目标内脏脂肪','级',1,100]}
 window.hasWeightGoal=g=>['减脂减重','增肌塑形','健康增重','保持体重'].includes(g)

 const el=document.getElementById('s-weigh'),body=el.querySelector('.scroll'),sheet=el.querySelector('.sheet')
 const owner=sessionStorage.healthOwner==='小林'?'小林':'张波'
 const key='rainbow.weigh.1:'+owner
 const read=k=>JSON.parse(sessionStorage.getItem(k)||'null')
 const local=read(key)||{people:{},logs:{}}
 const save=()=>sessionStorage.setItem(key,JSON.stringify(local))
 const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 const pic=m=>m.photo?.startsWith('data:image/jpeg;')?m.photo:'assets/'+m.av
 const face=m=>'<img class="wfFace" src="'+esc(pic(m))+'" alt="">'
 const date=t=>new Date(t).toLocaleDateString('sv-SE')
 const time=t=>date(t)+'　'+new Date(t).toTimeString().slice(0,5)
 let demoUsed=false,people,person,mode,timer,returnView,showing
 const logs=k=>{
  if(local.logs[k]?.length)return local.logs[k]
  const saved=k==='me'&&window.healthWeight?.()?.lastReading
  return saved?[saved]:[]
 }
 const active=()=>App.stack.at(-1)==='s-weigh'
 new MutationObserver(()=>{if(!active())parent.postMessage({bodyNote:(App.stack.at(-1)==='s-scale-history'||(App.stack.at(-1)==='s-health-weekly'&&!document.getElementById('scaleHistory').hidden))?'测量记录':''},'*')}).observe(el,{attributes:true,attributeFilter:['class']})
 function header(t,html){
  if(t==='体重测量')parent.postMessage({bodyNote:t},'*')
  clearTimeout(timer);el.querySelector('.title').textContent=t;body.innerHTML=html;body.scrollTop=0
 }
 function enter(){if(!active())App.go('s-weigh')}
 function exit(){clearTimeout(timer);App.closeSheet(sheet);App.back()}
 function back(){
  const overlay=body.querySelector('.rbOverlay');if(overlay){overlay.remove();return}
  if(sheet.classList.contains('show')){dismiss();return}
  if(returnView){const fn=returnView;returnView=null;fn();return}
  exit()
 }
 el.querySelector('.back').onclick=back
 function dismiss(){App.closeSheet(sheet);if(mode==='pick'&&active())exit()}
 function choose(){
  clearTimeout(timer);returnView=null;mode='pick'
  const list=Object.entries(people)
  sheet.innerHTML='<div class="wfHead">谁要测量？<button aria-label="取消" data-act="close">×</button></div>'+list.map(([k,m])=>'<button class="wfPerson" data-person="'+k+'">'+face(m)+esc(m.nick)+(k==='me'?'（本人）':'')+'<i>›</i></button>').join('')+'<button class="wfAdd" data-act="add">＋ 添加家庭成员</button>'
  App.openSheet(sheet);App.$('global-mask').onclick=dismiss
 }
 function open(){
  if(active())return
  if(Object.keys(people).length===1){person='me';enter();run();return}
  const host=App.$(App.stack.at(-1));host.append(sheet);choose()
 }
 function add(measuring){
  mode='add';enter();returnView=measuring?()=>{exit();open()}:null
  header('添加家庭成员',`<form class="wfForm"><label class="wfPhoto"><img src="assets/b-av-fam.png" class="wfFace" alt="">更换头像<input hidden type="file" accept="image/*"></label>
  <label>昵称<input name="nick" required maxlength="12" placeholder="怎么称呼"></label>
  <label>与本人关系<select name="rel" required><option value="">请选择</option>${['父亲','母亲','配偶','儿子','女儿','其他'].map(t=>'<option>'+t+'</option>').join('')}</select></label>
  <label>性别<select name="sex" required><option value="">请选择</option><option>男</option><option>女</option></select></label>
  <label>出生日期<input name="birth" type="date" max="${date(Date.now())}" required></label>
  <label>身高<input name="height" type="number" inputmode="decimal" step="0.1" min="40" max="250" placeholder="厘米" required></label>
  <button class="wfPrimary">${measuring?'保存并测量':'保存'}</button></form>`)
  const f=body.querySelector('form');let photo
  f.querySelector('[type=file]').onchange=async e=>{
   const file=e.target.files[0];if(!file)return
   try{const im=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(im.width,im.height)
    c.width=c.height=144;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,144,144);im.close()
    photo=c.toDataURL('image/jpeg',.84);f.querySelector('img').src=photo
   }catch{App.toast('图片无法读取')}
  }
  f.onsubmit=e=>{
   e.preventDefault();const m=Object.fromEntries(new FormData(f));m.nick=m.nick.trim()
   if(!m.nick||/[<>&"]/.test(m.nick)||Object.values(people).some(x=>x.nick===m.nick))return App.toast('请填写不同的有效昵称')
   person='m'+Date.now();local.people[person]={...m,name:m.nick,photo,av:'b-av-fam.png'}
   try{save()}catch{delete local.people[person];return App.toast('本机存储空间不足，请重试')}people[person]=local.people[person];returnView=null;measuring?run():exit()
  }
 }
 function who(k){return face(people[k])+'<b>'+esc(people[k].nick)+'</b>'}
 function run(){
  mode='run';returnView=null
  const k=person,prev=logs(k)[0],m=people[k]
  const config=!demoUsed&&new URLSearchParams(location.search).get('scaleDemo')
  const child=m.birth&&date(Date.now()).replaceAll('-','')-m.birth.replaceAll('-','')<180000
  const sample={me:[68.5,23.6,48.2],mom:[56.3,28.1,37.8],dad:[73.6,21.2,53.7],dabao:[28.6]}[k]||[child?32.2:61.2]
  const height=+(k==='me'?healthWeight().height:m.height)
  const weight=+(prev?prev.weight+(logs(k).length%2?-.2:.1):sample[0]).toFixed(1)
  const full=!child&&config!=='weight'&&!!sample[1]
  const rec={weight,fat:full?sample[1]:null,muscle:full?sample[2]:null,bmi:full&&height?+(weight/(height/100)**2).toFixed(1):null}
  header('体重测量',`<div class="wfRun"><button class="wfWho" data-act="change">${who(k)}<small>切换 ›</small></button>
   <img class="wfScale" src="assets/d1-scale.png" alt="体脂秤"><div class="wfValue">—<small>kg</small></div>
   <b class="wfState">等待上秤</b><div class="wfBar"><div></div></div><p>请赤脚上秤，双手握住手柄，保持静止</p>
   <button class="wfExit" data-act="back">取消测量</button></div>`)
  let step=0
  function tick(){
   if(!active()||person!==k||mode!=='run')return
   step++
   const msg={offline:'设备连接已断开',timeout:'等待上秤超时',fail:'未能获取稳定读数'}[config]
   if(msg&&step===(config==='fail'?2:1)){
    demoUsed=true;mode='error';body.querySelector('.wfState').textContent=msg
    body.querySelector('p').textContent='本次未保存，请检查设备后重试'
    body.querySelector('.wfExit').insertAdjacentHTML('beforebegin','<button class="wfPrimary" data-act="retry">重新测量</button>');return
   }
   if(step===4){complete(k,sampleBody(rec));return}
   body.querySelector('.wfValue').innerHTML=(step===1?'···':weight.toFixed(1))+'<small>kg</small>'
   body.querySelector('.wfState').textContent=['','正在称重',full?'正在分析身体成分':'正在确认体重','测量完成'][step]
   body.querySelector('.wfBar div').style.width=[0,35,76,100][step]+'%'
   body.querySelector('p').textContent=step===3?'可以下秤了':'请握住手柄，保持静止'
   timer=setTimeout(tick,step===3?550:1300)
  }
  timer=setTimeout(tick,1800)
 }
 function complete(k,r){
  mode='done';r.at=Date.now()
  const previous=logs(k)
  local.logs[k]=[r,...previous]
  try{save()}catch{local.logs[k]=previous;App.toast('本机存储空间不足，记录未保存');exit();return}
  if(k==='me')trackScaleChange(()=>recordV3Weight(r.weight,r.fat))
  const R=App.rainbow,day=date(r.at)
  let reward=false
  if(local.rewardDay!==day&&App.isMember()){
   if(local.rewardDay)delete R.done.measure
   reward=R.earn('measure',true);local.rewardDay=day;save()
  }
  report(k,0,reward)
 }
 // Only the prototype sample generator supplies these fields. Never enrich partial device records.
 function sampleBody(r){
  if(!Number.isFinite(r.fat)||!Number.isFinite(r.muscle))return r
  const mass=+(r.weight*r.fat/100).toFixed(1),size=r.muscle/48.2
  const segments=(total,parts)=>{
   const values=parts.map(p=>+(total*p).toFixed(1))
   values.splice(2,0,+(total-values.reduce((a,b)=>a+b,0)).toFixed(1))
   return values
  }
  return {...r,mass,lean:+(r.weight-mass).toFixed(1),visceral:Math.round(r.fat/3),
   skeletal:+(28.6*size).toFixed(1),bmr:Math.round(1486*size),water:+(76.4-r.fat).toFixed(1),
   bone:+(2.8*size).toFixed(1),muscleParts:segments(r.muscle,[.06,.058,.199,.195]),massParts:segments(mass,[.065,.062,.18,.175])}
 }
 const spec={weight:['体重','kg'],fat:['体脂率','%'],muscle:['肌肉量','kg'],mass:['脂肪量','kg'],lean:['去脂体重','kg'],visceral:['内脏脂肪等级',''],skeletal:['骨骼肌量','kg'],bmr:['基础代谢','千卡/天'],water:['体水分率','%'],bone:['骨量','kg'],bmi:['BMI','']}
 const decimals=k=>['visceral','bmr'].includes(k)?0:1
 const fmt=(k,v)=>v.toLocaleString('zh-CN',{minimumFractionDigits:decimals(k),maximumFractionDigits:decimals(k)})
 const parts=['右臂','左臂','躯干','右腿','左腿']
 const describe={weight:'本次上秤记录的体重。',fat:'脂肪量占体重的比例。',muscle:'全身肌肉的估算重量。',mass:'全身脂肪的估算重量。',lean:'体重扣除脂肪量后的重量。',visceral:'设备估算的内脏脂肪等级。',skeletal:'骨骼肌的估算重量。',bmr:'基础状态下一天的估算能量消耗。',water:'身体水分占体重的比例。',bone:'估算骨量，不能用于判断骨密度。',bmi:'体重（公斤）除以身高（米）的平方。'}
 let current
 function report(k,i=0,reward=false,source=logs(k),showFull=false){
  const r=source[i];if(!r)return
  enter();mode='report';person=k;showing=i;returnView=null
  const goal=k==='me'?window.bodyGoal?.():''
  const focus=window.bodyGoals[goal]||'weight'
  current={k,r,last:source[i+1],rows:source.slice(i),focus:Number.isFinite(r[focus])?focus:'weight',part:'muscle',reward}
  if(showFull&&Number.isFinite(r.fat))full();else result()
 }
 function value(r,k){return fmt(k,r[k])+'<small> '+spec[k][1]+'</small>'}
 function change(k,verbose=false){
  const {r,last}=current
  if(!Number.isFinite(last?.[k]))return ''
  const d=+(r[k]-last[k]).toFixed(decimals(k))
  return d?(verbose?'较上次'+(d>0?'增加 ':'下降 '):(d>0?'↑ ':'↓ '))+fmt(k,Math.abs(d))+' '+(k==='fat'||k==='water'?'个百分点':spec[k][1]):'与上次持平'
 }
 function top(){
  const {r,k}=current
  return '<div class="rbTop"><b>'+esc(people[k].nick)+(k==='me'?' · 本人':'')+'</b><span>'+time(r.at)+'</span></div>'
 }
 function stats(keys,compare){
  const {r}=current
  return '<div class="rbStats">'+keys.filter(k=>Number.isFinite(r[k])).map(k=>'<button data-info="'+k+'">'+spec[k][0]+'<strong>'+value(r,k)+'</strong>'+(compare?'<small>'+change(k)+'</small>':'')+'</button>').join('')+'</div>'
 }
 function lines(keys){
  const {r}=current
  return keys.filter(k=>Number.isFinite(r[k])).map(k=>'<button class="rbLine" data-info="'+k+'">'+spec[k][0]+'<b>'+value(r,k)+'</b> ›</button>').join('')
 }
 function renderReport(title,html){
  header(title,'<div class="rbPage">'+top()+html+'</div>')
  parent.postMessage({bodyNote:title},'*')
 }
 function result(){
  returnView=null
  const {r,focus:f,last,reward}=current
  const keys=['weight','fat','muscle','mass'].filter(x=>x!==f).slice(0,3)
  let note=last?'本次测量已记录。':'第一次测量已记录，下次可以对比变化。'
  if([r.fat,r.muscle,last?.fat,last?.muscle].every(Number.isFinite))
   note=['fat','muscle'].map(k=>spec[k][0]+change(k,true)).join('，')+'。'
  const full=Number.isFinite(r.fat)||Number.isFinite(r.muscle)
  renderReport('测量结果','<button class="rbHero" data-info="'+f+'">'+spec[f][0]+'<strong>'+value(r,f)+'</strong>'+change(f,true)+'</button>'+
   (full?(last?'<h4>与上次相比</h4>':'')+stats(keys,true)+'<div class="rbNote"><img src="assets/xiaocaihong-mascot.webp" alt="小彩虹">'+note+'</div>'+
    lines(['visceral','skeletal','bmr','bmi'].filter(x=>x!==f))+'<button class="rbMain" data-act="full">查看完整身体报告</button>':
   '<p>本次仅记录体重</p><button class="rbMain" data-act="retry">重新测量</button>')+
   '<button class="rbHome" data-act="home">返回首页</button>'+(reward?'<small>彩虹值 +1</small>':''))
 }
 function figure(){
  const {r,part}=current,values=r[part+'Parts']
  if(!values)return ''
  return `<div class="rbSwitch"><h4>身体成分分布</h4>${['muscle','mass'].filter(x=>r[x+'Parts']).map(x=>'<button data-part="'+x+'" aria-pressed="'+(x===part)+'">'+spec[x][0]+'</button>').join('')}</div>
  <div class="rbMap"><svg viewBox="0 0 320 320" aria-hidden="true">
  <defs><path id="rbHalf" d="M161 6Q139 6 144 33L151 46L150 54 124 65Q113 69 111 94L103 126 92 156 87 172 82 181 82 198Q86 205 91 193L95 181 97 186Q102 190 100 172L118 143 128 115 133 96 139 122 133 155Q125 185 136 224L134 244 143 290 134 302Q127 311 155 309L154 286 157 248 155 224 160 179"/></defs>
  <g fill="#f6f7f6" stroke="#282828" stroke-width="1.3" stroke-linejoin="round"><use href="#rbHalf"/><use href="#rbHalf" transform="translate(320) scale(-1 1)"/>
  <path fill="#fff" stroke="none" d="M158 7h4v140h-4z"/><path fill="#e1e3e1" d="M135 147Q160 153 185 147L190 191 164 193 160 180 156 193 130 191Z"/>
  <path fill="none" stroke="#aaa" d="M139 74L155 78M181 74L165 78M139 96Q151 100 157 97M181 96Q169 100 163 97M160 110V137"/></g>
  ${[[120,93,75,72],[200,93,245,72],[163,125,245,147],[145,215,75,242],[175,215,245,242]].map(([x,y,u,v],i)=>'<path fill="none" stroke="#999" d="M'+x+' '+y+' L'+u+' '+v+' H'+(i===0||i===3?55:265)+'"/><circle fill="#a9d45f" cx="'+x+'" cy="'+y+'" r="4"/>').join('')}
  </svg>${parts.map((label,i)=>'<button style="'+(i===0||i===3?'left':'right')+':0;top:'+[13,13,37,66,66][i]+'%" data-segment="'+i+'">'+label+'<b>'+values[i].toFixed(1)+' kg</b></button>').join('')}</div>`
 }
 function full(){
  const groups=[['脂肪','fat','mass','visceral'],['肌肉','muscle','skeletal','lean'],['水分','water'],['骨骼与其他成分','bone','bmi'],['代谢','bmr']]
  renderReport('完整身体报告',stats(['weight','fat','muscle'],false)+'<div id="rbFigure">'+figure()+'</div><h4>详细指标</h4>'+groups.map(([name,...keys])=>{
   const content=lines(keys)
   return content?'<details><summary>'+name+'</summary>'+content+'</details>':''
  }).join(''))
  returnView=result
 }
 function info(key,idx){
  const {r,rows}=current
  const get=x=>idx==null?x[key]:x[key+'Parts']?.[idx]
  const data=rows.filter(x=>Number.isFinite(get(x))&&r.at-x.at<30*86400000)
  const dialog=document.createElement('section')
  dialog.className='rbOverlay'
  const a=data.map(get),lo=Math.min(...a),hi=Math.max(...a)
  const pts=a.map((v,i)=>[326-320*i/Math.max(1,a.length-1),hi===lo?36:62-54*(v-lo)/(hi-lo)])
  const chart=a.length<2?'':'<svg viewBox="0 0 332 70"><polyline points="'+pts.join(' ')+'" fill="none" stroke="#8eba48" stroke-width="2"/>'+pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#8eba48"/>').join('')+'</svg>'
  dialog.innerHTML='<div role="dialog" aria-modal="true"><button aria-label="关闭" data-act="dismiss">×</button><h4>'+(idx==null?'':parts[idx])+spec[key][0]+'</h4><p>'+(idx==null?describe[key]:'该部位的'+spec[key][0]+'估算值。')+'</p><h4>近30天记录</h4>'+chart+data.map(x=>'<div class="rbTop">'+time(x.at)+'<b>'+fmt(key,get(x))+' '+spec[key][1]+'</b></div>').join('')+'</div>'
  body.append(dialog)
  dialog.onclick=e=>{if(e.target===dialog||e.target.closest('[data-act=dismiss]'))dialog.remove()}
 }
 function members(){
  App.$('grpD2-mlist').innerHTML=Object.entries(people).map(([k,m])=>`<div class="wfMember"><button data-mk="${k}">${who(k)}<i>›</i></button>${logs(k).length?`<button data-report="${k}">最近测量　${logs(k)[0].weight.toFixed(1)} kg<i>查看结果 ›</i></button>`:''}</div>`).join('')
 }
 window.scaleFlow={sampleBody,open,add,report,logs,members,
  init(source){
   people=source;for(const [k,m] of Object.entries(local.people)){if(m)people[k]=m;else delete people[k]}
   const u=read('profile:'+owner)||{}
   Object.assign(people.me,{nick:u.name||owner,photo:u.photo,av:'look-1.svg'})
   window.addEventListener('load',()=>{if(local.rewardDay===date(Date.now())&&App.isMember()&&!App.rainbow.done.measure)App.rainbow.earn("measure",true)})
   App.on('s-member-list',members)
   App.$('grpD2-mlist').onclick=e=>{const b=e.target.closest('[data-report]');if(b)report(b.dataset.report)}
  },
  update(k,m){people[k]=local.people[k]={...people[k],...m};save()},
  remove(k){if(k&&k!=='me'){delete people[k];local.people[k]=null;delete local.logs[k];save()}},
  latest(){if(logs('me').length)report('me');else App.go('s-scale-history')}
 }
 sheet.onclick=e=>{
  const b=e.target.closest('button');if(!b||!sheet.classList.contains('show'))return
  if(b.dataset.act==='close')return dismiss()
  App.closeSheet(sheet)
  if(b.dataset.act==='add')return add(true)
  person=b.dataset.person;enter();run()
 }
 body.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.dataset.act==='full')return full()
  if(b.dataset.act==='home'){returnView=null;return App.tab('s-home')}
  if(b.dataset.part){current.part=b.dataset.part;body.querySelector('#rbFigure').innerHTML=figure();return}
  if(b.dataset.info)return info(b.dataset.info)
  if(b.dataset.segment!=null)return info(current.part,+b.dataset.segment)
  if(b.dataset.act==='back')back()
  if(b.dataset.act==='retry')run()
  if(b.dataset.act==='change'){sheet.parentElement!==el&&el.append(sheet);choose()}
  if(b.dataset.log!=null)report(person,+b.dataset.log)
 }
})()
