window.mountOrderTools=function({$,btn,row,cash,copy,shopTitle,product,openOrder,showOrder,renderOrders,detailPage,orders,purchases}){
 const body=$('ocBody'),bar=$('ocBar'),title=()=>detailPage.querySelector('.title')
 const demo={no:'202612180916001236',created:'2026-12-18 09:16',s:'ship',st:'部分签收',storeName:'彩虹星球合作社',note:'冷链包裹请提前联系',items:[
  {p:'raw-shrimp',name:'彩虹有机盐田生虾',sku:'300g / 盒',qty:5,cents:4900},
  {p:'rainbow-peanuts',name:'有机七彩花生',sku:'400g / 袋',qty:1,cents:3700},
  {p:'millet',name:'有机小米',sku:'500g × 5 袋',qty:1,cents:4200}
 ],packs:[
  {carrier:'顺丰冷链',tracking:'SF1218013601',items:[0],events:[['已签收 · 本人签收','12-19 10:06'],['冷链配送中','12-19 08:12'],['仓库已发货','12-18 11:23']]},
  {carrier:'中通快递',tracking:'ZT1218013602',items:[1,2],events:[['运输中 · 已到达厦门转运中心','12-19 09:20'],['快递已揽收','12-18 17:40']]}
 ]}
 demo.pr=demo.items.reduce((n,x)=>n+x.cents*x.qty,0)/100;demo.n=demo.items.map(x=>x.name).join(' ')
 orders.unshift(demo)
 const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 function lines(o){
  if(o.items)return o.items
  const pack=o.sku.match(/^(.*) × (\d+)(.*)$/)
  const qty=pack?Number(pack[2]):1
  return [{p:o.p,name:o.n,sku:pack?pack[1]+pack[3]:o.sku,qty,cents:Math.round(+o.pr*100/qty)}]
 }
 const count=o=>lines(o).reduce((n,x)=>n+x.qty,0)
 const photo=p=>window.posterImages?.['assets/product-main/'+p+'.webp']||window.posterImages?.['assets/prod-'+p+'.jpg']
 const icon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3h7v7M21 3 10 14M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/></svg>'
 const shareable=o=>!o.buyer&&!o.points&&['ship','pay','done','rated'].includes(o.s)
 const shareButton=()=>btn('poster',icon+'晒单')
 function card(o){
  if(o.points)return product(o,true)
  let items=product(o,true)
  if(o.items){
   const shown=o.expanded?o.items:o.items.slice(0,2)
   items=product({...o,items:shown})+(o.items.length>2?btn('expand',o.expanded?'收起商品 ︿':'共 '+count(o)+' 件商品，展开查看 ﹀'):'')
   items+='<div class="otSum">'+(o.packs?.length>1?'<span>已拆分为 '+o.packs.length+' 个包裹</span>':'')+'<b>实付 '+cash(o.pr)+'</b></div>'
  }
  if(o.s==='refund')items+='<button class="otRefund" data-act-order="refundInfo">退款成功　'+cash(o.pr)+'<span>退款详情 ›</span></button>'
  for(const [j,c] of Object.entries(o.services||{}))items+='<button class="otRefund" data-act-order="service-'+j+'">'+esc(lines(o)[j].name)+' · '+stages[c.stage]+' ›</button>'
  return items
 }
 const stages={pending:'平台审核中',send:'等待寄回',transit:'退货运输中',success:'退款成功',reject:'申请未通过'}
 const serviceLabel=c=>!c?'申请售后':c.stage==='send'?'填写物流':c.stage==='success'?'退款详情':c.stage==='reject'?'查看详情':'售后进度'
 const contact=()=>btn('support','联系客服')
 function claimSteps(c){
  const steps=[['start','已申请'],['pending','平台审核'],...(c.type==='退货退款'?[['send','寄回商品'],['transit','平台验收']]:[]),['success','退款成功']]
  if(c.stage==='reject')steps.splice(1,steps.length,['reject','未通过'])
  const i=steps.findIndex(([key])=>key===c.stage)
  return '<div class="afSteps">'+steps.map(([key,t],n)=>'<span class="'+(n<=i?'reached':'')+'" '+(i===n?'aria-current="step"':'')+'>'+t+'</span>').join('')+'</div>'
 }
 function proofList(){
  $('afMedia').innerHTML=sub.evidence.map((f,j)=>'<div>'+media([f])+'<button data-act-order="removeProof-'+j+'" aria-label="移除凭证 '+(j+1)+'">×</button></div>').join('')
  $('afCount').textContent=sub.evidence.length+'/6'
 }
 function sale(o,j,mode='pick',claim=o.services?.[j]){
  const x=lines(o)[j],pack=o.packs?.find(v=>v.items.includes(j))
  const unsent=pack?pack.pending:o.s==='pay'
  const item='<section class="oc afItem"><h4>售后商品</h4>'+product(o.items?{...o,items:[x]}:o)+'</section>'
  if(claim){
   const c=claim,stage=c.stage
   const hint={pending:'请留意平台审核结果，无需重复申请。',send:'请先向客服核对退货地址，寄出后填写物流。',transit:'等待平台收货并核实商品。',success:'已原路退回微信支付。',reject:'凭证未能说明商品问题，可联系客服核实。'}[stage]
   const shipping=stage==='send'?'<section class="oc afFields"><h4>填写退货物流</h4><label>快递公司<input id="afCompany" maxlength="30" placeholder="请输入快递公司"></label><label>运单号<input id="afTrack" maxlength="40" placeholder="请输入快递单号"></label></section>':''
   screen(o,'售后详情','<div class="ocTitle af'+stage+'">'+stages[stage]+'<small>'+hint+'</small>'+claimSteps(c)+'</div>'+item+shipping+'<section class="oc"><h4>申请信息</h4>'+row('售后类型',c.type)+row('申请数量',c.qty+' / '+x.qty+' 件')+(c.time?row('申请时间',c.time):'')+row('申请原因',esc(c.reason))+(c.text?row('问题描述',esc(c.text)):'')+(c.files?.length?media(c.files):'')+(c.track?row(esc(c.company),esc(c.track)):'')+row('订单编号',copy(o.no))+row(stage==='success'?'已退金额':'申请金额',cash(c.amount/100),'ocTotal')+'</section>',contact()+(stage==='pending'?btn('afCancel','撤销申请'):stage==='send'?btn('afShip','提交物流',true):btn('closeSub','返回订单',true)))
   sub.claim=c;sub.j=j;return
  }
  if(mode==='pick'){
   screen(o,'售后服务',item+'<section class="oc afPick"><h4>请选择售后类型</h4>'+btn('afOnly','仅退款<small>'+(unsent?'商品尚未发货':'未收到货，或已与平台协商无需退货')+'</small>')+(unsent?'':btn('afReturn','退货退款<small>已收到商品，需要寄回后退款</small>'))+'</section><section class="oc afRules"><details><summary>查看售后规则</summary><p>可按商品和数量申请，退款按实际支付金额计算。退货请先等待审核通过。具体期限和退货条件以商品售后政策为准。</p><p>申请期间，对应数量的奖励暂缓结算。退款成功后，退款部分不计奖励。</p></details></section>',contact())
   sub.j=j;return
  }
  const type=mode==='only'?'仅退款':'退货退款'
  const reasons=unsent?['不想要了','地址填写有误','其他']:['商品破损','少件或错发','质量问题',...(mode==='only'?['未收到货']:[]),'其他']
  screen(o,type,item+'<section class="oc afFields afForm"><div class="afQuantity">申请数量<span class="afStepper">'+btn('afMinus','−')+'<select aria-label="申请数量" id="afQty">'+Array.from({length:x.qty},(_,i)=>'<option>'+(i+1)+'</option>').join('')+'</select>'+btn('afPlus','＋')+'</span></div><label>申请原因<select id="afReason"><option value="">请选择</option>'+reasons.map(v=>'<option>'+v+'</option>').join('')+'</select></label>'+row('预计退款','<b id="afAmount">'+cash(x.cents/100)+'</b>','ocTotal')+'<small>按所选数量的实付金额计算</small></section><section class="oc afFields"><h4>问题描述 <span id="afLength">0/300</span></h4><textarea id="afText" maxlength="300" placeholder="请描述商品情况（选填）"></textarea><div class="otMedia" id="afMedia"></div><label class="afUpload">＋ 添加图片或视频 <span id="afCount">0/6</span><input hidden id="afUpload" type="file" accept="image/*,video/*" multiple></label><label>联系电话<input id="afPhone" type="tel" placeholder="默认使用收件手机号" maxlength="11"></label></section>',btn('afBack','重新选择')+btn('afSubmit','提交申请',true))
  sub.j=j;sub.type=type;sub.evidence=[]
  const qty=$('afQty')
  qty.onchange=()=>{
   $('afAmount').textContent=cash((!o.items&&+qty.value===x.qty)?o.pr:x.cents*Number(qty.value)/100)
   body.querySelector('[data-act-order=afMinus]').disabled=+qty.value===1
   body.querySelector('[data-act-order=afPlus]').disabled=+qty.value===x.qty
  }
  qty.onchange()
  $('afText').oninput=e=>$('afLength').textContent=e.target.value.length+'/300'
  $('afUpload').onchange=e=>{
   for(const f of e.target.files)if(/^(image|video)\//.test(f.type)&&sub.evidence.length<6)sub.evidence.push({video:f.type.startsWith('video'),url:URL.createObjectURL(f)})
   proofList();e.target.value=''
  }
 }
 function clearProof(){sub?.evidence?.forEach(f=>URL.revokeObjectURL(f.url));if(sub)sub.evidence=[]}
 function previewSale(sel){
  const o={...demo,services:{},activePack:0}
  openOrder(o)
  const mode=sel.split('.af').pop()
  if(stages[mode])sale(o,0,'pick',o.services[0]={qty:2,stage:mode,amount:9800,reason:'商品破损',type:['send','transit'].includes(mode)?'退货退款':'仅退款',...(mode==='transit'?{company:'顺丰速运',track:'SF000000000001'}:{})})
  else sale(o,0,mode==='Form'?'only':'pick')
 }
 function controls(o,full){
  return (full?contact():'')+orderActions(o,full)
 }
 function orderActions(o,full){
  if(o.points)return btn('detail','查看兑换详情')
  const again=btn('again','再次购买'),post=shareButton(),help=''
  switch(o.s){
   case 'waiting':return btn('cancel','取消订单')+btn('pay','继续付款',true)
   case 'pay':if(o.packs)return full?post:btn('packages','查看包裹',true);return (full?(o.items?'':help):btn('support','联系客服'))+btn('remind',o.reminded?'已提醒':'提醒发货',true)+(full?post:'')
   case 'ship':
    if(full)return post
    return (full?help+post:btn('log','查看物流'))+btn(o.packs?'packages':'receive',o.packs?'分包收货':'确认收货',true)
   case 'done':return (full&&!o.items?help:'')+again+btn('review','去评价',true)
   case 'rated':return (full&&!o.items?help:'')+again+post
   case 'refund':return btn('refundInfo','售后详情')+again
   default:return again
  }
 }
 const week=7*86400000
 function status(o){
  const a=o.packs
  if(a.some(p=>p.pending)){o.s='pay';o.st='部分发货'}
  else if(a.every(p=>p.received)){o.s='done';o.st='待评价';o.finished=new Date().toLocaleString('zh-CN')}
  else {o.s='ship';o.st=a.every(p=>p.received||p.events[0][0].includes('已签收'))?'已签收':a.some(p=>p.received||p.events[0][0].includes('已签收'))?'部分签收':'待收货'}
 }
 function settlement(o,p){
  if(!App.isMember())return ''
  const claims=p.items.map(i=>o.services?.[i]).filter(Boolean)
  const held=claims.reduce((n,c)=>n+(['pending','send','transit'].includes(c.stage)?c.qty:0),0)
  const refunded=claims.reduce((n,c)=>n+(c.stage==='success'?c.qty:0),0)
  const eligible=p.items.reduce((n,i)=>n+o.items[i].qty,0)-held-refunded
  const due=p.receivedAt+week
  return '<small class="otDue">'+(eligible?'自购彩虹值 · '+(!p.received?'确认收货满 7 天结算':Date.now()>=due?'已到结算日':'预计 '+new Date(due).toLocaleString('zh-CN')+' 结算'):'')+(held?'　售后中 '+held+' 件暂缓结算':'')+(refunded?'　已退款 '+refunded+' 件不计奖励':'')+'</small>'
 }
 function packages(o,expand){
  const i=o.activePack||0,p=o.packs[i],multi=o.packs.length>1
  const tabs=multi?'<nav class="otSwitch">'+o.packs.map((v,j)=>'<button class="otPack'+(j+1)+'" aria-pressed="'+(i===j)+'" data-act-order="choosePack-'+j+'"><span>'+PIMG[o.items[v.items[0]].p]+'</span>包裹 '+(j+1)+' · '+v.items.reduce((a,k)=>a+o.items[k].qty,0)+' 件</button>').join('')+'</nav>':''
  const progress=o.packs.filter(v=>v.received).length+' / '+o.packs.length+' 已确认收货'
  const history=p.events?.slice(1)||[]
  const track=p.pending?'<b>待发货</b>':'<details class="otTrail" '+(expand&&history.length?'open':'')+'><summary><strong>'+esc(p.events[0][0])+'</strong><small>'+esc(p.events[0][1])+'</small></summary>'+history.map(([s,t])=>'<p>'+esc(s)+'<small>'+esc(t)+'</small></p>').join('')+'</details>'+row(p.carrier,copy(p.tracking))
  return '<section class="oc otPackages"><div class="ocHead"><b>'+(multi?'分包配送':'物流信息')+'</b><span>'+progress+'</span></div>'+tabs+'<div class="otPack">'+track+'</div></section>'
 }
 function enrich(o,expanded){
  const bill=body.querySelector('.ocBill'),address=body.querySelector('.ocAddress'),log=body.querySelector('.ocLog')
  if(o.packs){
   log?.remove();address.insertAdjacentHTML('beforebegin',packages(o,expanded))
   body.querySelector('.ocTitle small')?.remove()
  }else if(log){log.append(address);address.classList.add('otInline')}
  else if(['done','rated'].includes(o.s))address.insertAdjacentHTML('afterbegin','<div class="otStatus">已签收 · 买家已确认收货</div>')
  const products=Array.from(bill.querySelectorAll('.ocProduct'))
  if(!['waiting','closed','refund'].includes(o.s))products.forEach((el,i)=>{
   el.querySelector('strong').insertAdjacentHTML('beforeend','<span class="otItemAction">'+btn('service-'+i,serviceLabel(o.services?.[i]))+'</span>')
  })
  if(o.packs){
   const multi=o.packs.length>1
   const anchor=document.createComment('包裹分组')
   products[0].before(anchor)
   o.packs.forEach((p,i)=>{
    const group=document.createElement('section')
    group.className='otParcel'
    p.items.forEach(j=>group.append(products[j]))
    if(!p.pending){
     const trace=multi?btn('trace-'+i,'查看物流'):''
     const confirm=p.received?'<span>已收货</span>':btn('pack-'+i,'确认收货')
     group.insertAdjacentHTML('beforeend','<div class="otParcelLinks">'+trace+confirm+'</div>')
    }
    anchor.before(group)
   })
   anchor.remove()
  }else if(o.s==='ship')products.at(-1).insertAdjacentHTML('afterend','<div class="otParcelLinks">'+btn('receive','确认收货')+'</div>')
  const info=body.querySelector('.ocInfo')
  if(o.packs&&App.isMember())info.insertAdjacentHTML('beforeend','<details class="otRewardInfo"><summary>彩虹值结算说明</summary>'+o.packs.map((p,i)=>'<div>'+(o.packs.length>1?'包裹 '+(i+1)+' · ':'')+settlement(o,p)+'</div>').join('')+'</details>')
  info.insertAdjacentHTML('beforeend',row('订单备注',esc(o.note||'—'))+(o.packs?row('发货时间',o.shipped||'2026-12-18 11:23'):'')+(o.finished?row('完成时间',o.finished):'')+row('交易快照',btn('snapshot','查看下单时的商品 ›')))
  if(o.batch&&o.s==='pay'){
   bill.insertAdjacentHTML('beforeend','<div class="ocActions">'+btn('simulateSplit',o.packs?'演示剩余发货':o.items.length>1?'演示部分发货':'演示发货')+'</div>')
  }
  if(o.batch){
   const siblings=purchases.filter(x=>x.batch===o.batch&&x!==o)
   if(siblings.length)info.insertAdjacentHTML('beforeend',row('合并支付','共 '+(siblings.length+1)+' 笔订单')+siblings.map(x=>row('同批订单',btn('sibling-'+x.no,x.storeName+' ›'))).join(''))
  }
  if(shareable(o)){
   const h=bill.querySelector('h4')
   if(o.s==='done')h.insertAdjacentHTML('beforeend',shareButton())
   if(o.review)bill.insertAdjacentHTML('afterend','<section class="oc"><h4>我的评价 · '+o.review.score+' 分</h4>'+esc([...o.review.tags,o.review.text].filter(Boolean).join(' · '))+media(o.review.files)+'<small>'+services.map((t,i)=>o.review.ratings[i]?t+' '+o.review.ratings[i]+' 星':'').filter(Boolean).join(' · ')+'</small>'+'</section>')
  }
 }
 let sub=null
 function screen(o,name,html,buttons){
  if(!detailPage.classList.contains('active'))openOrder(o)
  if(!sub)sub={o,scroll:body.scrollTop}
  title().textContent=name;body.innerHTML=html;body.scrollTop=0;bar.innerHTML=buttons;bar.hidden=!buttons
 }
 function close(){
  if(!sub)return
  clearProof();const {o,scroll}=sub;if(sub.files&&!o.review)sub.files.forEach(f=>URL.revokeObjectURL(f.url));sub=null;showOrder(o);body.scrollTop=scroll
 }
 detailPage.addEventListener('click',e=>{
  if(sub&&e.target.closest('.nav-bar .back')){e.stopImmediatePropagation();close()}
 },true)
 const media=files=>'<div class="otMedia">'+files.map(f=>f.video?'<video controls playsinline src="'+f.url+'"></video>':'<img alt="晒单图片" src="'+f.url+'">').join('')+'</div>'
 const services=['快递包装','发货速度','服务体验'],scores=[1,2,3,4,5]
 function face(n){
  const eyes=['M8 12l5 2-5 2m20-4-5 2 5 2','M12 14h.1M24 14h.1','M12 14h.1M24 14h.1','M7 15q4-8 8 0m6 0q4-8 8 0','M10 11l4 3-4 3m16-6-4 3 4 3']
  const mouths=['M13 24q5-5 10 0','M14 24q4-3 8 0','M14 23h8','M13 21q5 6 10 0','M9 21h18q-9 16-18 0Z']
  return '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="'+([2,3].includes(n)?5:2.1)+'" d="'+eyes[n-1]+'"/><path d="'+mouths[n-1]+'"/>'+(n===5?'<path fill="currentColor" stroke="none" d="M9 21h18q-9 16-18 0Z"/>':'')+'</svg>'+n+'分'
 }
 function review(o){
  screen(o,'商品评价','<section class="oc otQuality"><h4>'+esc(o.n)+'</h4><div class="otStars">'+scores.map(n=>btn('star-'+n,face(n))).join('')+'</div><div id="otMood"></div><div id="otTags"></div></section><section class="oc otChecks"><header>物流服务评价'+btn('excellent','一键好评')+'</header>'+services.map((t,j)=>'<div>'+t+scores.map(n=>btn('rate-'+(10*j+n),'★')).join('')+'</div>').join('')+'</section><section class="oc otReview"><textarea maxlength="500" placeholder="说说你对商品的感受吧…"></textarea><small id="otLength">0/500</small><div id="otFiles"></div><label class="otUpload">＋ 图片或视频<input type="file" accept="image/*,video/*" multiple hidden></label></section>',btn('submitReview','提交评价',true))
  sub.ratings=[0,0,0]
  const field=body.querySelector('textarea')
  field.oninput=()=>$('otLength').textContent=field.value.length+'/500'
  const files=[];sub.files=files
  const input=body.querySelector('input[type=file]')
  input.onchange=()=>{
    for(const f of input.files){if(files.length>=6)break;if(/^(image|video)\//.test(f.type))files.push({video:f.type.startsWith('video'),url:URL.createObjectURL(f)})}
    input.value='';$('otFiles').innerHTML=media(files)+(files.length?btn('clearFiles','清空附件'):'')
  }
  setScore(5);rate()
 }
 function setScore(n){
  if(n===sub.score)return
  sub.score=n
  body.querySelectorAll('.otStars button').forEach((b,i)=>b.setAttribute('aria-pressed',i+1===n))
  $('otMood').textContent=n+' 分 · '+['很不满意','不太满意','一般','满意','非常满意'][n-1]
  const words=n>=4?['品质好','包装用心','符合描述','发货快','价格实惠','性价比高']:n===3?['品质一般','包装一般','符合预期','价格适中']:['品质欠佳','包装破损','与描述不符','发货慢','价格偏高']
  $('otTags').innerHTML=words.map((t,i)=>btn('tag-'+i,t)).join('')
 }
 function rate(){
  body.querySelectorAll('.otChecks div').forEach((row,j)=>row.querySelectorAll('button').forEach((b,i)=>{
   b.setAttribute('aria-label',services[j]+(i+1)+'星');b.setAttribute('aria-pressed',i<sub.ratings[j])
  }))
 }
 function poster(o){
  if(!shareable(o))return
  const link='<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"><path d="M9 14l6-6M7 11l-2 2a4 4 0 0 0 6 6l2-2M11 7l2-2a4 4 0 0 1 6 6l-2 2"/></svg>'
  const friend='<svg viewBox="0 0 28 28" fill="white"><path d="M4 18l1-4a9 7 0 1 1 14-5Q9 9 9 17L7 16Z"/><path d="M24 21l1 4-5-2a8 6.5 0 1 1 4-2"/><path stroke="#28954e" stroke-width="2" d="M7 9h2m4 0h2m0 7h2m4 0h2"/></svg>'
  screen(o,'分享海报','<div class="otPoster"><canvas id="otPaper" aria-label="购物清单海报"></canvas><small id="otCaption">正在生成海报…</small>'+btn('savePaper','下载海报')+'<div class="otOr">或</div><div class="otChannels">'+[['moments','分享到朋友圈',''],['link','复制链接',link],['friend','分享好友',friend]].map(([k,t,v])=>btn(k,'<span>'+v+'</span>'+t)).join('')+'</div><div id="otHint"></div></div>','')
  const paper=$('otPaper'),save=body.querySelector('[data-act-order=savePaper]')
  save.disabled=true
  const items=lines(o),url=new URL('shopping-list.html',location.href)
  url.hash=encodeURIComponent(JSON.stringify(items.map(x=>[x.p,x.name,x.sku,x.qty,x.cents])))
  sub.url=url.href
  drawReceipt(o,items,paper).then(()=>{
   if(!paper.isConnected)return
   save.disabled=false;$('otCaption').textContent=''
   paper.onclick=()=>paper.classList.toggle('large')
  }).catch(()=>{if(paper.isConnected)$('otCaption').textContent='海报生成失败，请返回重试'})
 }
 async function drawReceipt(o,items,c){
  await window.loadPosterAssets()
  const load=async src=>{if(!src)return null;const im=new Image();im.src=src;await im.decode();return im}
  const [avatar,logo,...pics]=await Promise.all([load('data:image/png;base64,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'),load(window.posterImages['assets/logo-bird.png']),...items.map(x=>load(photo(x.p)))])
  const w=900,h=560+items.length*245
  c.width=w;c.height=h
  const ctx=c.getContext('2d'),ink='#302219',muted='#796c5d'
  function text(s,x,y,size,weight=500,color=ink,max=790,align='left'){
    ctx.font=weight+' '+size+'px "PingFang SC",sans-serif';ctx.fillStyle=color;ctx.textAlign=align
    s=String(s);let v=s;while(v.length&&ctx.measureText(v+(v===s?'':'…')).width>max)v=v.slice(0,-1)
    ctx.fillText(v+(v===s?'':'…'),x,y)
  }
  function rule(y){ctx.beginPath();ctx.strokeStyle='#d9d0c1';ctx.lineWidth=2;ctx.setLineDash([8,8]);ctx.moveTo(52,y);ctx.lineTo(848,y);ctx.stroke()}
  const grad=ctx.createLinearGradient(0,0,0,330);grad.addColorStop(0,'#f0fae6');grad.addColorStop(1,'white');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
  ctx.save();ctx.beginPath();ctx.arc(83,81,35,0,Math.PI*2);ctx.clip();ctx.drawImage(avatar,48,46,70,70);ctx.restore()
  text('张波的购物清单（'+count(o)+'件）',139,98,47,650)
  const red='#d64724'
  items.forEach((x,i)=>{
    const y=168+i*245
    ctx.save();ctx.beginPath();ctx.roundRect(48,y,211,211,14);ctx.clip();ctx.drawImage(pics[i]||logo,48,y,211,211);ctx.restore()
    const single=count(o)===1
    text(x.name,288,y+48,39,600,ink,560)
    text(x.sku,288,y+111,32,400,muted,435)
    text('× '+x.qty,848,y+111,31,500,muted,120,'right')
    if(!single)text(cash(x.cents/100),288,y+188,37,600,ink,330)
  })
  const y=h-392
  ctx.save();ctx.translate(740,y-59);ctx.rotate(-.18);ctx.strokeStyle='#e79785';ctx.lineWidth=3;ctx.strokeRect(-101,-32,202,64);ctx.strokeRect(-95,-26,190,52);text('下单成功',0,12,36,600,'#d97963',178,'center');ctx.restore()
  rule(y)
  ;[['订单编号',String(o.no).slice(0,4)+'****'+String(o.no).slice(-4)],['下单时间',o.created||'—'],['订单实付',cash(o.pr)]].forEach(([t,v],i)=>{
   text(t,52,y+70+i*66,32,400,muted);text(v,848,y+70+i*66,i===2?50:32,i===2?650:400,i===2?red:muted,595,'right')
  })
  ctx.fillStyle='#eae7df';ctx.fillRect(52,h-137,796,2)
  ctx.drawImage(logo,300,h-106,64,64);text('彩虹星球合作社',378,h-62,32,600,'#476529')
  ctx.save();ctx.globalCompositeOperation='destination-out';for(let x=0;x<=900;x+=45){ctx.beginPath();ctx.arc(x,h,12,0,Math.PI*2);ctx.fill()}ctx.restore()
 }
 function handle(o,k){
  if(o.buyer||o.points)return false
  const [kind,arg]=k.split('-'),i=Number(arg)
  if(k==='simulateSplit'){
   const now=new Date(),stamp=now.toLocaleString('zh-CN')
   if(o.packs){o.packs.forEach(p=>{if(p.pending){p.pending=false;p.events=[['商家已发货',stamp]]}})}
   else {
   o.shipped=stamp
   o.packs=[[0],o.items.slice(1).map((x,j)=>j+1)].filter(a=>a.length).map((items,j)=>({pending:j>0,items,carrier:j?'中通快递':'顺丰速运',tracking:(j?'ZT':'SF')+String(now.getTime())+j,events:[['商家已发货',stamp]]}))
   } status(o);renderOrders();showOrder(o,true);return true
  }
  if(k==='expand'){o.expanded=!o.expanded;renderOrders();return true}
  if(k==='poster'){poster(o);return true}
  if(k==='review'){review(o);return true}
  if(k==='packages'){openOrder(o,false,false);body.querySelector('.otParcel:has([data-act-order^="pack-"])')?.scrollIntoView({block:'center'});return true}
  if(kind==='trace'){o.activePack=i;showOrder(o,true);return true}
  if(kind==='choosePack'){o.activePack=i;showOrder(o);return true}
  if(kind==='pack'){
    const pack=o.packs[i],label=o.packs.length>1?'包裹 '+(i+1):'商品'
    App.confirm('<b>确认'+label+' 已收到？</b><p>'+pack.items.map(j=>esc(o.items[j].name)+' × '+o.items[j].qty).join('、')+'</p>只确认这个包裹。',()=>{
     if(pack.pending||pack.received)return;pack.receivedAt=Date.now();pack.received=true;pack.events.unshift(['已确认收货',new Date().toLocaleString('zh-CN')])
     status(o)
     renderOrders();showOrder(o);App.toast(label+' 已确认收货')
    },'确认收货');return true
  }
  if(kind==='sibling'){const target=purchases.find(x=>x.no===k.slice(8));if(target)openOrder(target);return true}
  if(k==='snapshot'){
   screen(o,'交易快照','<section class="oc otSnapshot">'+shopTitle(o)+product(o)+row('下单时金额',cash(o.pr))+row('下单时间',o.created)+row('订单编号',o.no)+'<small>按下单时的商品名称、规格与价格展示</small></section>',btn('closeSub','返回订单'));return true
  }
  if(k==='closeSub'){close();return true}
  if(k==='refundInfo'){
   screen(o,'售后详情','<div class="ocTitle">退款成功<small>已原路退回微信支付</small></div><section class="oc">'+shopTitle(o)+product(o)+row('退款金额',cash(o.pr),'ocTotal')+row('退款单号',copy('TK'+o.no))+row('原订单号',copy(o.no))+'</section>',btn('closeSub','查看原订单'));return true
  }
  if(k==='support'){screen(o,'彩虹平台客服','<section class="oc otSupport"><h4>咨询这笔订单</h4>'+product(o)+row('订单编号',copy(o.no))+'<small>客服会收到订单编号和商品信息。当前为预览，未发送消息。</small></section>',btn('closeSub','返回订单'));return true}
  if(k==='again'){
   for(const x of lines(o)){
    const current=window.orderCatalog?.get(x.p)
    App.addToCart({...current,id:current?.id||'p-'+x.p,name:current?.name||x.name,sku:o.items?x.sku:(current?.sku||x.sku),p:x.p,qty:o.items?x.qty:(current?1:x.qty),mp:current?.mp??x.cents/100,np:current?.np??x.cents/100,brandName:o.storeName||current?.brandName||'彩虹星球合作社'},true)
   }
   App.go('s-cart');return true
  }
  if(kind==='service'||k==='help'){sale(o,k==='help'?0:i);return true}
  if(k==='afOnly'||k==='afReturn'){sale(o,sub.j,k==='afOnly'?'only':'return');return true}
  if(kind==='removeProof'){URL.revokeObjectURL(sub.evidence.splice(i,1)[0].url);proofList();return true}
  if(k==='afMinus'||k==='afPlus'){
   const qty=$('afQty');qty.selectedIndex+=k==='afPlus'?1:-1;qty.onchange();return true
  }
  if(k==='afCancel'){
   const {claim,j}=sub
   if(claim.stage!=='pending')return true
   App.confirm('撤销这次售后申请？撤销后可重新申请。',()=>{
    if(o.services?.[j]===claim){
     claim.files?.forEach(f=>URL.revokeObjectURL(f.url))
     delete o.services[j]
     if(!Object.keys(o.services).length)delete o.services
    }
    renderOrders();close();App.toast('已撤销申请（演示）')
   },'确认撤销');return true
  }
  if(k==='afBack'){clearProof();sale(o,sub.j);return true}
  if(k==='afSubmit'){
   const j=sub.j,x=lines(o)[j],qty=Number($('afQty').value),reason=$('afReason').value,phone=$('afPhone').value.trim()
   if(!reason){App.toast('请选择申请原因');return true}
   if(phone&&!/^1[0-9]{10}$/.test(phone)){App.toast('请检查联系电话');return true}
   o.services??={}
   o.services[j]={stage:'pending',type:sub.type,qty,reason,phone,text:$('afText').value.trim(),files:sub.evidence,amount:!o.items&&qty===x.qty?Math.round(o.pr*100):x.cents*qty,time:new Date().toLocaleString('zh-CN')}
   sub.evidence=[];renderOrders();sale(o,j);return true
  }
  if(k==='afShip'){
   const company=$('afCompany').value.trim(),track=$('afTrack').value.trim()
   if(!company||!track){App.toast('请填写快递公司和运单号');return true}
   Object.assign(sub.claim,{company,track,stage:'transit'});renderOrders();sale(o,sub.j,'pick',sub.claim);return true
  }
  if(kind==='tag'){const b=$('otTags').children[i];b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');return true}
  if(kind==='rate'){sub.ratings[Math.floor(i/10)]=i%10;rate();return true}
  if(k==='excellent'){sub.ratings.fill(5);rate();return true}
  if(kind==='star'){setScore(i);return true}
  if(k==='clearFiles'){sub.files.forEach(f=>URL.revokeObjectURL(f.url));sub.files.length=0;$('otFiles').innerHTML='';return true}
  if(k==='submitReview'){
    o.review={text:body.querySelector('textarea').value.trim(),score:sub.score,files:sub.files,ratings:sub.ratings,tags:Array.from($('otTags').querySelectorAll('[aria-pressed=true]'),b=>b.textContent)}
    o.s='rated';o.st='交易完成';renderOrders();close();App.toast('评价已保存至本次预览');return true
  }
  if(k==='savePaper'){
    $('otPaper').toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='彩虹购物清单.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6000)})
    return true
  }
  if(['link','moments','friend'].includes(k)){
    const hint=$('otHint')
    if(k==='link'){
      hint.innerHTML='<input readonly aria-label="清单预览链接"><small>本地预览链接，仅在本机项目内可用</small>'
      const input=hint.firstChild;input.value=sub.url;input.select()
      navigator.clipboard?.writeText(sub.url).then(()=>App.toast('已复制预览链接'),()=>App.toast('请手动复制选中的链接'))
    }else if(k==='moments')hint.textContent='保存海报后，可在微信朋友圈中选择图片发布。'
    else{hint.innerHTML='<a target="_blank" rel="noopener">预览好友收到的购物清单 ›</a><small>仅演示分享效果，不会实际发送</small>';hint.firstChild.href=sub.url}
    return true
  }
  return false
 }
 return {inSub:()=>!!sub,card,controls,enrich,handle,demo,previewSale,reset(){clearProof();sub=null},preview(o,k){if(k==='poster')poster(o);if(k==='review')review(o);if(k==='snapshot')handle(o,k)}}
}
