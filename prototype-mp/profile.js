window.addEventListener('load',()=>{
 const root=document.getElementById('s-profile'),body=root.querySelector('.scroll'),title=root.querySelector('.title')
 const id=sessionStorage.healthOwner==='小林'?'小林':'张波'
 const read=(key,fallback={})=>JSON.parse(sessionStorage.getItem(key)||'null')||fallback
 const user=read('profile:'+id),basic=read('basic:'+id),key='healthFile:'+id,data=read(key)
 const savedKey='rainbow.basic69:'+id
 let saved
 try{saved=JSON.parse(localStorage.getItem(savedKey))}catch{}
 if(saved&&!sessionStorage.getItem(key)){
   Object.assign(data,saved.plan);Object.assign(basic,saved.basic)
   sessionStorage.setItem(key,JSON.stringify(data));sessionStorage.setItem('basic:'+id,JSON.stringify(basic))
 }
 const old=id==='张波'&&read('rainbow.demo.profile.v1',null)
 if(!restoreScale()&&saved)restoreHealthValues(saved.w)
 else if(!saved&&old&&!restoreScale())applyHealth(+old[0],+old[1],Number(sessionStorage.getItem('rainbow.demo.profile.v1.stage')||1))
 if(old){basic.出生日期??=old[2];basic.性别??=old[3]}
 const groups=['完善健康档案','','身体状况','饮食习惯','生活习惯']
 function bindTargets(form,group,target){
   const inputs={}
   for(const [metric,[key,unit,step,max]] of Object.entries(window.metricGoals)){
     const label=document.createElement('label')
     label.className=target.parentElement.className
     label.innerHTML=key+'<input name="'+key+'" type="number" min="'+step+'" max="'+max+'" step="'+step+'" inputmode="'+(step===1?'numeric':'decimal')+'" placeholder="选填"><small>'+unit+'</small>'
     target.parentElement.before(label)
     inputs[metric]=label.querySelector('input')
     inputs[metric].value=data[key]??''
   }
   const memo={}
   let last=group.value
   function toggle(){
     const goal=group.value
     if(goal!==last){
       memo[last]=target.value
       target.value=memo[goal]??(goal===chosen()?healthWeight().goal??'':data[goal+'目标体重']??'')
       last=goal
     }
     target.parentElement.hidden=target.disabled=!window.hasWeightGoal(goal)
     for(const [m,input] of Object.entries(inputs))input.parentElement.hidden=input.disabled=window.bodyGoals[goal]!==m
   }
   form.onchange=toggle;toggle()
   form.saveTargets=()=>{
     for(const input of Object.values(inputs))if(!input.disabled)data[input.name]=+input.value||null
     if(window.hasWeightGoal(chosen()))data[chosen()+'目标体重']=healthWeight().goal
     if(!target.disabled)data[group.value+'目标体重']=+target.value||null
   }
 }
 const goals=Object.keys(window.bodyGoals)
 const activity=['较少','适中','较多']
 const chosen=()=>data.goals?.find(g=>goals.includes(g))
 const activityValue=()=>data.日常活动量||({'很少运动':'较少','每周 1–2 次':'适中','每周 3–5 次':'较多','几乎每天':'较多'})[data.日常运动量]
 const schema=[
 {'性别':['男','女'],'出生日期':'date','身高':'厘米','当前体重':'公斤','日常活动量':activity,'目标体重':'公斤'}, {},
 {'既往疾病':null,'过敏情况':null,'长期用药':null,'特殊阶段':null,'其他情况':null},
 {'饮食偏好':null,'饮食禁忌':null,'口味偏好':null,'三餐规律':['规律','偶尔不规律','经常不规律'],'外卖频率':['很少','每周 1–3 次','每周 4 次及以上'],'饮酒习惯':['不饮酒','偶尔','经常']},
 {'运动偏好':null,'睡眠时长':'小时','作息规律':['规律','偶尔不规律','经常不规律'],'久坐情况':['很少','偶尔','经常'],'吸烟情况':['不吸烟','已戒烟','偶尔','经常']}]
 const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 const today=new Date().toLocaleDateString('sv-SE')
 const row=(i,t,v='')=>'<button class="hfRow" data-group-id="'+i+'">'+t+'<span>'+esc(v)+'</span></button>'
 const logKey='healthHistory:'+id,flag='healthAuto:'+id,historyItems=read(logKey,[])
 const enabled=()=>sessionStorage.getItem(flag)==='yes'
 const fmt=v=>Array.isArray(v)?v.join('、'):String(v??'')
 const label=k=>k==='goals'?'健康目标':k
 const fieldGroup=k=>k==='goals'?0:schema.findIndex(group=>Object.hasOwn(group,k))
 function historyField({k,was,now}){
  const i=fieldGroup(k),text='<b>'+label(k)+'</b><span>'+esc(fmt(was)||'未填写')+' → '+esc(fmt(now)||'已清空')+'</span>'
  return i<0?'<div>'+text+'</div>':'<button class="hmField" data-group-id="'+i+'">'+text+'<i>›</i></button>'
 }
 const equal=(a,b)=>fmt(a)===fmt(b)
 function snapshot(){
  const w=healthWeight()
  return {...data,...basic,身高:w.height,目标体重:w.goal,当前体重:w.latest,体脂率:w.fat,初始体重:w.initial}
 }
 function record(before,source){
  const after=snapshot(),changes=[]
  for(const k of new Set([...Object.keys(before),...Object.keys(after)])){
   if(!equal(before[k],after[k]))changes.push({k,was:before[k],now:after[k]})
  }
  if(!changes.length)return
  const item={source,changes,at:Date.now()}
  historyItems.unshift(item);historyItems.splice(80)
  sessionStorage.setItem(logKey,JSON.stringify(historyItems))
  return item
 }
 window.trackScaleChange=fn=>{const before=snapshot();fn();saveBasic();record(before,'智能体脂秤')}
 const goalsList=goals
 function saveBasic(){
   const {goals,日常活动量}=data,{性别,出生日期}=basic
   try{localStorage.setItem(savedKey,JSON.stringify({plan:{goals,日常活动量,...Object.fromEntries(goalsList.map(g=>[g+"目标体重",data[g+"目标体重"]])),...Object.fromEntries(Object.values(window.metricGoals).map(([key])=>[key,data[key]]))},basic:{性别,出生日期},w:healthWeight()}))}catch{App.toast('资料仅在本次打开期间保留')}
 }
 function persist(){
  saveBasic()
  sessionStorage.setItem(key,JSON.stringify(data))
  sessionStorage.setItem('basic:'+id,JSON.stringify(basic))
  window.dispatchEvent(new Event('healthChanged'))
 }
 function undo(item){
  const state=snapshot()
  if(item.undone||!historyItems.includes(item)||item.changes.some(({k,now})=>!equal(state[k],now)))return App.toast('资料已变更，请查看最新记录')
  const w=healthWeight()
  for(const {k,was} of item.changes){
   const field=({身高:'height',目标体重:'goal',当前体重:'latest',体脂率:'fat',初始体重:'initial'})[k]
   if(field)w[field]=was
   else if(['性别','出生日期'].includes(k))basic[k]=was||''
   else data[k]=was
  }
  if(item.changes.some(c=>['身高','目标体重','当前体重','体脂率','初始体重'].includes(c.k)))window.restoreHealthValues(w)
  item.undone=true;persist();sessionStorage.setItem(logKey,JSON.stringify(historyItems))
  document.querySelectorAll('[data-memory-time="'+item.at+'"]').forEach(b=>{b.textContent='已撤销';b.disabled=true})
  if(active===6)showLog()
  App.toast('已撤销本次更新')
 }
 function showLog(){
  active=6;title.textContent='档案更新记录'
  body.innerHTML=historyItems.map((item,i)=>{
   const time=new Date(item.at).toLocaleString('zh-CN',{hour12:false})
   return '<div class="hf hmEntry"><small>'+time+' · '+item.source+'</small>'+item.changes.filter(c=>c.k!=='初始体重').map(historyField).join('')+(item.undone?'<small>已撤销</small>':'<button data-undo="'+i+'">撤销本次更新</button>')+'</div>'
  }).join('')||'<div class="hf hmEntry">暂无更新记录<p class="hfHint">保存资料、同步体重或通过对话更新后，可在这里查看和撤销。</p></div>'
  body.scrollTop=0
 }
 function consent(done){
  const host=App.$(App.stack.at(-1))||root
  if(host.querySelector('.hmMask'))return
  const mask=document.createElement('div');mask.className='hmMask'
  mask.innerHTML='<section role="dialog" aria-label="开启自动更新"><b>允许小彩虹更新健康档案？</b><p>仅记录你明确提到的个人偏好、运动习惯和健康目标。身体状况、基础资料变更和近期不适会先请你确认。</p><p>可随时关闭或撤销。关闭后保留已有记录。本机演示仅在当前浏览器会话保存，请使用示例信息。</p><button>同意并开启</button><button>暂不开启</button></section>'
  host.append(mask)
  const [yes,no]=mask.querySelectorAll('button')
  yes.onclick=()=>{sessionStorage.setItem(flag,'yes');mask.remove();done()}
  no.onclick=()=>mask.remove();mask.onclick=e=>{if(e.target===mask)mask.remove()}
 }
 function additions(q){
  const found={}
  if(/妈妈?|爸爸?|父亲|母亲|家人|孩子|儿子|女儿|老公|老婆|妻子|丈夫|朋友|家里|爷爷|奶奶|弟弟|妹妹|哥哥|姐姐|他|她/.test(q))return {family:true}
  if(/假如|如果|可能|怀疑|比如|假设|不要记|别记|不记录|不保存|别保存|不要保存|不希望|不需要|不帮我|[“”"]/.test(q))return {}
  for(let s of q.split(/[，。；,;！]/)){
   s=s.trim().replace(/^我/,'')
   if(!s||/[?？吗]|不想|没有|并非|不是|不再/.test(s))continue
   const put=(k,v)=>found[k]=[...new Set([...(found[k]||[]),v])]
   const food=s.match(/^(?:平时|一直)?不(?:喜欢)?吃([\u4e00-\u9fa5]{1,6})$/)
   if(food&&!/过敏|药|了|是否|以后|因为|但是|可以|会/.test(food[1]))put('饮食偏好','不吃'+food[1])
   if(/^(平时)?(喜欢|口味偏|偏爱|爱吃|喜欢吃)清淡(一点)?(的)?$/.test(s))put('口味偏好','清淡')
   const sport=s.match(/^(?:平时|每天)?(?:喜欢|坚持|爱)(跑步|瑜伽|游泳|骑行|散步|爬山)$/)
   if(sport)put('运动偏好',sport[1])
   const goal=s.match(/^(?:最近|现在)?(?:想要?|打算|希望|计划)(减肥|减脂|减重|增肌|保持体重|均衡饮食|健康增重|降低内脏脂肪)$/)
   if(goal)put('goals',/减/.test(goal[1])?'减脂减重':goal[1]==='增肌'?'增肌塑形':goal[1])
   const height=s.match(/^身高(?:是)?(\d{2,3}(?:\.\d)?)(厘米|cm)?$/)
   if(height&&+height[1]>=40&&+height[1]<=250)put('身高',height[1])
   const birth=s.match(/^(?:出生日期是?|生日是?)?(\d{4})年(\d{1,2})月(\d{1,2})日(?:出生)?$/)
   if(birth){const date=birth[1]+'-'+birth[2].padStart(2,'0')+'-'+birth[3].padStart(2,'0')
    if(date<=today&&new Date(date).toLocaleDateString('sv-SE')===date)put('出生日期',date)}
   if(/^对.{1,20}过敏$/.test(s))put('过敏情况',s)
   if(/^(?:有|患有|确诊了?)(高血压|糖尿病|高血脂|哮喘|脂肪肝)$/.test(s))put('既往疾病',s.replace(/^(有|患有|确诊了?)/,''))
   if(/^长期(?:在)?(?:服用|吃).{1,24}$/.test(s))put('长期用药',s)
   if(/^(最近|这几天|今天)(有点|总是|经常)?(头晕|头痛|失眠|睡不好|胃痛|乏力)$/.test(s))put('近期状态',s)
  }
  return found
 }
 window.healthConversation=(q,ai)=>{
  const found=additions(q)
  if(found.family)return /过敏|糖尿病|血压|用药|失眠/.test(q)?'这条信息涉及家人，不会写进你的个人档案。请先在家庭档案中选择对应成员。':null
  if(!Object.keys(found).length)return null
  const box=document.createElement('div');box.className='hmNote'
  const button=(text,fn,parent=box)=>{
   const b=document.createElement('button');b.textContent=text;b.onclick=fn;parent.append(b);return b
  }
  const report=item=>{
   if(!item)return
   const line=document.createElement('div');line.textContent='已更新健康档案'
   button('查看',()=>{App.go('s-profile');showLog()},line)
   button('撤销',()=>undo(item),line).dataset.memoryTime=item.at
   box.append(line)
  }
  function apply(values){
   const before=snapshot()
   for(const [k,list] of Object.entries(values)){
    if(k==='身高')applyHealth(+list[0],before.目标体重)
    else if(k==='出生日期')basic[k]=list[0]
    else if(k==='近期状态'){data[k]=list.join('、');data.记录日期=today}
    else if(k==='goals')data.goals=list.slice(-1)
    else data[k]=[...new Set([...(data[k]||'').split('、').filter(Boolean),...list])].join('、')
   }
   persist();return record(before,'小彩虹 AI')
  }
  let skipped=new Set()
  function process(){
   if(!ai.isConnected)return
   box.replaceChildren()
   if(!allowed){
    const line=document.createElement('div')
    line.textContent='未写入档案'
    button('了解自动更新 ›',()=>consent(()=>{allowed=true;process()}),line)
    button('逐项确认',()=>{manual=true;allowed=true;process()},line)
    box.append(line);ai.append(box);return
   }
   const auto={},review={},state=snapshot()
   for(const [k,list] of Object.entries(found)){
    if(skipped.has(k))continue
    if(k!=='近期状态'&&list.every(x=>fmt(state[k]).split('、').includes(x)))continue
    const simple=['goals','口味偏好','运动偏好','饮食偏好'].includes(k)
    if(!manual&&allowed&&enabled()&&simple&&(!fmt(state[k])||k==='goals'&&!list.some(x=>goals.includes(x))))auto[k]=list
    else review[k]=list
   }
   if(Object.keys(auto).length)report(apply(auto))
   for(const [k,list] of Object.entries(review)){
    const line=document.createElement('div')
    line.textContent=label(k)+' · '+(fmt(state[k])?fmt(state[k])+(['出生日期','身高','近期状态'].includes(k)?' → ':' ＋ '):'')+list.join('、')
    box.append(line)
    button('确认记录',()=>{
     if(!equal(snapshot()[k],state[k])){line.textContent='资料已变化，请重新核对';return}
     skipped.add(k);line.remove();report(apply({[k]:list}))
    },line)
    button('忽略',()=>{skipped.add(k);line.remove()},line)
   }
   if(!box.children.length)box.textContent='档案中已有这些信息'

   ai.append(box)
   const sc=ai.closest('.scroll');if(sc)sc.scrollTop=sc.scrollHeight
  }
  let allowed=enabled(),manual=false
  return {message:found.近期状态?'可以把这次不适单独记为近期状态，方便之后回顾。':'我整理了你提到的信息，可以在健康档案里查看和修改。',finish:()=>{process()}}
 }
 let active=-1
 function overview(){
  window.dispatchEvent(new Event('healthChanged'))
  active=-1;title.textContent='健康档案'
  const {height,latest,goal}=healthWeight(),birth=basic.出生日期
  const age=birth?Number(today.slice(0,4))-Number(birth.slice(0,4))-(today.slice(5)<birth.slice(5)):null
  const desc=[basic.性别,birth&&age+' 岁',height&&height+' 厘米'].filter(Boolean).join(' · ')
  const stats=[['当前体重 (kg)',latest],...(goal&&window.hasWeightGoal(chosen())?[['目标体重 (kg)',goal]]:[]),['BMI',height&&latest?latest/(height/100)**2:null]]
  const pic=user.photo?.startsWith('data:image/jpeg;')?user.photo:'assets/look-1.svg'
  const complete=height&&latest&&birth&&basic.性别&&activityValue()&&chosen()
  const items=groups.map((g,i)=>i===1?'':row(i,i===0?'基础信息':g,i===0?(complete?chosen()+' · '+activityValue():'去完善'):Object.keys(schema[i]).some(k=>data[k])?'已填写':'未填写'))
  body.innerHTML='<div class="hf"><div class="hfOwner"><img src="'+esc(pic)+'"><div><b>'+esc(user.name||id)+'</b><small>'+esc(desc||'完善基础信息')+'</small></div><button class="familyLink" onclick="App.go(\'s-member-list\')">家庭成员 ›</button></div><div class="hfStats" style="grid-template-columns:repeat('+stats.length+',1fr)">'+stats.map(([t,n])=>'<div><strong>'+(n==null?'—':n.toFixed(1))+'</strong>'+t+'</div>').join('')+'</div></div><div class="hf">'+items.slice(0,3).join('')+'</div><div class="hf">'+items.slice(3).join('')+'</div><div class="hf">'+row(5,'健康数据')+row(7,'测量记录')+'</div>'
  const recent=data.近期状态&&Date.now()-new Date(data.记录日期).getTime()<7*86400000
  if(recent)body.insertAdjacentHTML('beforeend','<div class="hf"><div class="hfField">近期状态　'+esc(data.近期状态)+'<small>'+esc(data.记录日期)+'</small></div></div>')
  body.insertAdjacentHTML('beforeend','<div class="hf"><button class="hfRow hmSwitch" role="switch" aria-checked="'+enabled()+'">AI 自动更新健康档案<i></i></button>'+row(6,'档案更新记录',historyItems.length?historyItems.length+' 条':'')+'</div>')
  body.querySelector('.hmSwitch').onclick=()=>{if(enabled()){sessionStorage.removeItem(flag);overview();App.toast('已关闭自动更新')}else consent(overview)}
  body.scrollTop=0
 }
 function edit(i){
  if(i===1)i=0
  if(i===7)return window.openBodyLog(window.bodyGoals[window.bodyGoal()])
  if(i===6)return showLog()
  if(i===5)return App.go('s-health')
  active=i;title.textContent=groups[i]
  const w=healthWeight(),values={...data,...basic,日常活动量:activityValue(),身高:w.height,当前体重:w.latest,目标体重:w.goal}
  const fields=Object.entries(schema[i]).map(([k,t])=>{
   let input
   if(Array.isArray(t))input='<select><option value="">未填写</option>'+t.map(x=>'<option>'+x+'</option>').join('')+'</select>'
   else if(!t)input='<input maxlength="120" placeholder="选填">'
   else if(t==='date')input='<input type="date" max="'+today+'">'
   else input='<input type="number" inputmode="decimal" step="0.1" min="'+(k==='身高'?40:k==='睡眠时长'?0:1)+'" max="'+(k==='身高'?250:k==='睡眠时长'?24:500)+'" placeholder="选填"><small>'+t+'</small>'
   return '<label class="hfField">'+k+input.replace(/^<(input|select)/,'<$1 name="'+k+'"' )+'</label>'
  })
  if(i===0){
    fields.splice(-1,0,'<fieldset class="hpGoals"><legend>健康目标</legend>'+goals.map(g=>'<label><input type="radio" name="goal" value="'+g+'" required '+(chosen()===g?'checked':'')+'><span>'+g+'</span></label>').join('')+'</fieldset>')
  }
  body.innerHTML='<form autocomplete="off"><div class="hf">'+fields.join('')+'</div>'+(i===0?'':'<p class="hfHint">'+['','','过敏食材请写明名称，食谱仍需自行核对。','根据平时的饮食习惯选填。','根据近期的生活习惯选填。'][i]+'</p>')+'<button class="hfSave">保存</button></form>'
  body.scrollTop=0
  const form=body.querySelector('form')
  for(const k in schema[i])form.elements[k].value=values[k]??''
  if(i===0){
    for(const k of ['性别','出生日期','身高','当前体重','日常活动量']){
      const el=form.elements[k];el.required=true
      if(el.tagName==='INPUT')el.placeholder='请输入'
      else el.options[0].textContent='请选择'
    }
    bindTargets(form,form.elements.goal,form.elements.目标体重)
  }
  form.onsubmit=e=>{
   e.preventDefault()
   const before=snapshot()
   const v=Object.fromEntries([...new FormData(form)].map(([k,x])=>[k,x.trim()]))
   if(i===0){
    Object.assign(basic,{出生日期:v.出生日期,性别:v.性别})
    data.日常活动量=v.日常活动量
    form.saveTargets()
    data.goals=[v.goal]
    delete data.每日热量目标
    applyHealth(+v.身高,+v.目标体重||null)
    if(+v.当前体重!==w.latest)recordV3Weight(+v.当前体重)
   }else Object.assign(data,v)
   persist()
   record(before,'本人填写');overview();App.toast('已保存')
  }
 }
 body.onclick=e=>{
  const b=e.target.closest('button')
  if(b?.dataset.undo)return undo(historyItems[+b.dataset.undo])
  if(b?.dataset.groupId)edit(+b.dataset.groupId)
 }
 root.querySelector('.back').onclick=()=>{
  if(active>=0)return overview()
  if(location.search.includes('fromPersonal=1'))return history.back()
  App.back()
 }
 document.getElementById('hpGoal').onclick=()=>{
   const home=document.getElementById('s-home'),mask=document.createElement('div')
   mask.id='quickGoal'
   mask.innerHTML='<form role="dialog" aria-label="健康目标"><header>健康目标<button type="button" aria-label="关闭">×</button></header><div>'+goals.map(g=>'<label><input type="radio" name="choice" value="'+g+'" '+(g===(chosen()||'均衡饮食')?'checked':'')+'><span>'+g+'</span></label>').join('')+'</div><label>目标体重<input type="number" name="target" placeholder="选填" min="1" max="500" step="0.1">公斤</label><button type="submit">确认修改</button></form>'
   home.append(mask)
   const form=mask.firstChild,t=form.elements.target
   t.value=healthWeight().goal??''
   bindTargets(form,form.elements.choice,t)
   mask.onclick=e=>{if(e.target===mask||e.target.closest('header button'))mask.remove()}
   form.onsubmit=e=>{
     e.preventDefault()
     const before=snapshot()
     form.saveTargets()
     data.goals=[form.elements.choice.value]
     restoreHealthValues({...healthWeight(),goal:t.disabled?null:+t.value||null})
     persist();record(before,'本人填写');mask.remove();App.toast('健康目标已更新')
   }
 }
 window.openHealthForm=home=>{App.go('s-profile');if(home)edit(0)}
 App.on('s-profile',overview);overview()
})
