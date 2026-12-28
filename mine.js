(()=>{
const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)]
const settings='账号安全 隐私与授权 微信助手绑定 消息通知 联系客服 关于我们 切换账号'.split(' ')
const addresses='新增地址 编辑地址 默认地址 删除地址'.split(' ')
let items=[['小林','13800000000','上海市浦东新区 · 彩虹路 8 号 2 栋 301 室']],idx=0,active='',last='',picked='',flags={}
const send=d=>parent.postMessage(d,'*')
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const line=(s,v='',i=0)=>'<button class="line" data-line="'+s+'" data-i="'+i+'">'+s+'<span>'+v+' ›</span></button>'
const action=s=>'<button class="mineAction" data-line="'+s+'">'+s+'</button>'
let selectedRecipient
window.checkoutRecipient=()=>items.includes(selectedRecipient)?selectedRecipient:items[0]
function close(){
 q('#mineDetail')?.remove();active=''
}
const accounts=new Map()
function account(){
 const id=page===1||paid?'小林':'张波'
 if(!accounts.has(id)){
  const a={id,name:id,photo:'prototype-mp/assets/look-1.svg'}
  try{const saved=JSON.parse(sessionStorage.getItem('profile:'+id));if(saved?.name)a.name=saved.name;if(saved?.photo?.startsWith('data:image/jpeg;'))a.photo=saved.photo}catch{}
  Object.assign(a,JSON.parse(sessionStorage.getItem('basic:'+id)||'{}'));accounts.set(id,a)
 }
 return accounts.get(id)
}
window.memberAccount=account;window.syncProfile=main
function homepage(a,member){
 const joined=member&&!paid?'2021-08-29':paid?joinedDay():'2026-08-16'
 const now=new Date()
 const days=1+Math.max(0,(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.parse(joined))/86400000)
 const date=joined.replace('-','年').replace('-','月')+'日'
 const stats=member?[['累计购买',paid?0:128,'次'],['健康打卡',paid?0:86,'天'],['邀请社员',paid?0:9,'人']]:[['累计购买',6,'次'],['健康打卡',12,'天']]
 const pen='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 16 16 4l4 4L8 20l-5 1zM13 7l4 4M13 21h8"/></svg>'
 return `<div class="memory ${member?'coop':'visitor'}">
 <div class="portrait"><button data-line="更换头像" aria-label="更换头像"><img alt="头像" style="object-position:${a.photo.startsWith('blob:')?'center':'center top'}" src="${a.photo}"></button>
 ${member?'<span class="officialSeal" role="img" aria-label="彩虹社员"></span>':''}</div>
 <button class="displayName" data-line="昵称"><b>${safe(a.name)}</b>${pen}</button>
 <div class="memberNo">${member?'彩虹社员　·　编号 '+(paid?'000087':'000086'):'彩虹粉丝'}</div>
 <div class="since">${date}${member?'加入彩虹星球合作社':'遇见彩虹星球'}</div>
 <div class="anniversary">与彩虹相伴 <b>${days}</b> 天</div></div>
 <section class="footsteps"><h3>我的彩虹足迹</h3><div>${stats.map(([label,n,u])=>'<div><b>'+n+'</b> '+u+'<small>'+label+'</small></div>').join('')}</div></section>
 <section class="basics"><h3>个人资料</h3>${line('昵称',safe(a.name))}${['性别','出生日期','所在地区'].map(t=>line(t,safe(a[t]||'未填写'))).join('')}</section>
 <section>${line('健康档案','查看管理')}</section>
 <div class="signature"><img src="08_把自己重新养一遍.png" alt="把自己重新养一遍"></div>`
}
function editBasic(el,key){
 const a=account(),sheet=document.createElement('div')
 sheet.className='editAccount'
 const type=key==='性别'?'<select><option value="">未填写</option><option>男</option><option>女</option></select>':key==='出生日期'?'<input type="date" max="'+new Date().toLocaleDateString('sv-SE')+'">':'<input maxlength="28" placeholder="请输入省市或所在地区">'
 sheet.innerHTML='<div><h3>'+key+'</h3><form>'+type+'<button>保存</button></form><button class="dismiss">取消</button></div>'
 el.append(sheet);sheet.style.top=el.scrollTop+'px';sheet.style.height=el.clientHeight+'px'
 const input=sheet.querySelector('input,select')
 input.value=a[key]||'';input.setAttribute('aria-label',key);input.focus()
 sheet.querySelector('form').onsubmit=e=>{e.preventDefault();a[key]=input.value.trim();sessionStorage.setItem('basic:'+a.id,JSON.stringify({'性别':a.性别,'出生日期':a.出生日期,'所在地区':a.所在地区}));detail('个人资料')}
 sheet.onclick=e=>{if(e.target===sheet||e.target.closest('.dismiss'))sheet.remove()}
 sheet.onkeydown=e=>{if(e.key==='Escape')sheet.remove()}
}
function editProfile(el,photo){
 const a=account(),sheet=document.createElement('div')
 sheet.className='editAccount'
 sheet.innerHTML='<div><h3>'+(photo?'更换头像':'修改昵称')+'</h3>'+(photo?'<label>从相册选择<input hidden type="file" accept="image/*"></label><label>拍照<input hidden type="file" accept="image/*" capture="user"></label><button class="resetFace">恢复默认头像</button>':'<form><input aria-label="昵称" placeholder="请输入昵称" maxlength="16"><button>保存</button></form>')+'<small role="alert"></small><button class="dismiss">取消</button></div>'
 el.append(sheet);sheet.style.top=el.scrollTop+'px';sheet.style.height=el.clientHeight+'px'
 const closeSheet=()=>sheet.remove()
 sheet.querySelector('.dismiss').onclick=closeSheet
 sheet.onclick=e=>{if(e.target===sheet)closeSheet()}
 sheet.onkeydown=e=>{if(e.key==='Escape')closeSheet()}
 const save=()=>{try{sessionStorage.setItem('profile:'+a.id,JSON.stringify({name:a.name,photo:a.photo}))}catch{}closeSheet();main();if(el.id==='mineDetail')detail('个人资料')}
 const error=msg=>sheet.querySelector('small').textContent=msg
 if(!photo){
  const field=sheet.querySelector('input');field.value=a.name;field.select()
  sheet.querySelector('form').onsubmit=e=>{e.preventDefault();if(!field.value.trim())return error('请输入昵称');a.name=field.value.trim();save()}
  return
 }
 const update=url=>{if(a.photo.startsWith('blob:'))URL.revokeObjectURL(a.photo);a.photo=url;save()}
 sheet.querySelector('.resetFace').onclick=()=>update('prototype-mp/assets/look-1.svg')
 sheet.onchange=async e=>{
  const file=e.target.files?.[0];if(!file)return
  const url=URL.createObjectURL(file),image=new Image();image.src=url
  try{await image.decode();if(sheet.isConnected){
    const c=document.createElement('canvas');c.width=c.height=360
    const d=Math.min(image.width,image.height)
    c.getContext('2d').drawImage(image,(image.width-d)/2,(image.height-d)/2,d,d,0,0,360,360)
    update(c.toDataURL('image/jpeg',.92))
   }
   URL.revokeObjectURL(url)}
  catch{URL.revokeObjectURL(url);error('图片无法读取，请重新选择')}
 }
}
function main(){
 if(!q('.profile')||page>1)return
 const map=new Map()
 function add(el,k,fn){
 if(!el)return
 el.dataset.point=k;map.set(k,el)
 if(fn){el.onclick=fn;el.tabIndex=0;el.setAttribute('role','button');el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}}}
 }
 const face=q('.profile img')
 face.src=account().photo;face.style.objectPosition=face.src.startsWith('blob:')?'center':'center top';q('.profile h2').textContent=account().name;face.alt='头像，进入个人主页'
 add(face,'头像',()=>detail('个人资料'))
 const entry=q('.profile .homeEntry')
 entry.setAttribute('aria-label',account().name+'，进入个人主页')
 add(entry,'昵称',()=>detail('个人资料'))
 if(page===0)add(q('.profile .badge'),'身份徽章',()=>openCertificate(account()))
 if(page===0)q('.profile .badge').setAttribute('aria-label','查看我的社员证书')
 for(const el of qa('#screen .card button')){
 let name=el.innerText.replace(/[0-9\s›,]/g,'')
 if(el.matches('.giftLink'))name='积分商城'
 add(el,name)
 }
 return map
}
function detail(k,back=''){
 close();active=k
 const el=document.createElement('div');el.id='mineDetail';q('#phone').append(el)
 const role=page===1?'粉丝':'社员'
 let body='',title=k
 if(k==='系统设置'){
 el.className='simpleSettings'
 body=[settings.slice(0,2),settings.slice(2,4),settings.slice(4,6)].map(group=>'<section>'+group.map(v=>line(v,v==='微信助手绑定'?(sessionStorage.clawBound==='no'?'未绑定':'已绑定'):'')).join('')+'</section>').join('')+'<section>'+action('切换账号')+'</section>'
 }else if(k==='收货地址'){
 if(page===5)title='选择收货地址'
 body=items.map(([n,m,a],i)=>'<section><h3>'+safe(n)+'　'+safe(m.slice(0,3)+'****'+m.slice(-4))+'</h3><p>'+safe(a)+'</p>'+(page===5?line('选择此地址',items[i]===window.checkoutRecipient()?'当前收货地址':'',i):'')+line('默认地址',i?'设为默认':'已默认',i)+line('编辑地址','',i)+line('删除地址','',i)+'</section>').join('')||'<section><p>还没有收货地址</p></section>'
 body+=action('新增地址')+'<p>仅用于演示，请填写虚构资料。刷新后重置。</p>'
 }else if(k==='新增地址'||k==='编辑地址'){
 let row=k==='编辑地址'?items[idx]:[]
 body='<form><section>'+['收货人','手机号码','所在地区与详细地址'].map((s,i)=>'<label>'+s+'<input required maxlength="80" '+(i===1?'pattern="1[0-9]{10}" inputmode="numeric"':'')+'></label>').join('')+'<label><input type="checkbox"> 设为默认地址</label></section><button class="mineAction">保存地址</button></form>'
 }else if(k==='删除地址'){
 body='<section><p>确认删除这条示例地址？</p>'+line('取消')+line('确认删除')+'</section>'
 }else if(k==='个人资料'){
 el.className='accountPage'
 title='个人主页';body=homepage(account(),page!==1)
 }else if(k==='规则说明'){
 body='<section><h3>彩虹值</h3><p>每满 10 个已到账彩虹值自动转为 1 枚福星，余数保留。待到账部分暂不参与。</p>'+line('彩虹值')+line('福星')+'</section><section><h3>购物积分</h3><p>在积分商城兑换商品，普通市集不支持抵扣。</p>'+line('购物积分')+'</section>'
 }else if(k==='关于我们'){
 body='<img src="prototype-mp/assets/coop-field-cover.jpg" alt="田园"><section><h2>彩虹Life</h2><p>AI 时代的有机健康生活社区</p><p>在彩虹市集挑选食材，查看商品来源和检测报告。用小彩虹记录每日饮食，和家人一起管理健康。</p>'+line('彩虹市集')+line('合作社')+line('关注公众号','彩虹Life健康')+'</section>'
 }else if(k==='隐私与授权'){
 body=[['展示排行榜昵称','允许家庭成员查看记录'],['蓝牙','相册','麦克风']].map(list=>'<section>'+list.map(s=>line(s,flags[s]?'已开启':'已关闭')).join('')+'</section>').join('')+'<p>仅演示开关效果，不修改真实权限。</p>'
 }else{
 const note={'账号安全':'本机登录 · 示例账号','联系客服':'微信客服','关注公众号':'彩虹Life健康','切换账号':'当前为彩虹'+role+'，确认切换演示身份？','昵称':'当前昵称仅用于本次预览。'}
 body='<section><h3>'+note[k]+'</h3><p>原型演示，不会更改实际账号或发送消息。</p></section>'+action(k==='切换账号'?'确认切换':'返回')
 }
 el.innerHTML='<nav><button aria-label="返回">‹</button>'+title+'</nav>'+body
 const previous=()=>{if(back)detail(back,back==="关于我们"?"系统设置":"");else{close();if(page===5)return refreshDelivery();if(last)send({mineSelect:last})}}
 el.querySelector('nav button').onclick=previous
 const memberNo=el.querySelector('.coop .memberNo')
 if(memberNo){
  const entry=document.createElement('button');entry.className='memberNo';entry.textContent=memberNo.textContent+'  ›'
  entry.onclick=()=>openCertificate(account());memberNo.replaceWith(entry)
 }
 const form=el.querySelector('form')
 if(form){
 const inputs=[...form.querySelectorAll('input')]
 if(k==='编辑地址'){items[idx].forEach((v,i)=>inputs[i].value=v);inputs[3].checked=!idx}
 form.onsubmit=e=>{e.preventDefault();const row=inputs.slice(0,3).map(x=>x.value.trim());if(row.includes(''))return inputs[row.indexOf('')].focus()
 if(page===5)selectedRecipient=row
 if(k==='编辑地址')items.splice(idx,1)
 items.splice(inputs[3].checked?0:k==='新增地址'?items.length:idx,0,row);detail('收货地址')}
 }
 el.addEventListener('click',e=>{
 const b=e.target.closest('[data-line]');if(!b)return
 const s=b.dataset.line
 if(k==='个人资料'&&['性别','出生日期','所在地区'].includes(s))return editBasic(el,s)
 if(k==='个人资料'&&['昵称','更换头像'].includes(s))return editProfile(el,s==='更换头像')
 if(s==='返回'||s==='取消')return previous()
 if(k==='收货地址')idx=Number(b.dataset.i||0)
 if(s==='选择此地址'){selectedRecipient=items[idx];close();return refreshDelivery()}
 if(s==='默认地址'){items.unshift(...items.splice(idx,1));return detail(k)}
 if(s==='确认删除'){items.splice(idx,1);return detail('收货地址')}
 if(s==='确认切换')return send({switchMine:true})
 if(s==='查看社员权益'){close();source=1;return go(4)}
 if(['蓝牙','相册','麦克风','展示排行榜昵称','允许家庭成员查看记录'].includes(s)){flags[s]=!flags[s];return detail(k,back)}
 if(['彩虹值','福星','购物积分','积分商城'].includes(s))return info(s)
 if(['健康档案','微信助手绑定','消息通知'].includes(s))return info(s)
 const dest={'彩虹市集':'s-market','合作社':'s-rainbow-say'}[s]
 if(dest)return send({native:dest})
 detail(s,k)
 })
}
window.mineDetail=detail
const ink=v=>'#'+v.match(/\d+/g).slice(0,3).map(x=>(+x).toString(16).padStart(2,'0')).join('').toUpperCase()
function select(name){
 qa('.mineLit').forEach(x=>x.classList.remove('mineLit'));picked=name
 if(!name||page>1)return
 const target={'主页头像':'.portrait button','主页昵称':'.displayName','彩虹足迹':'.footsteps','资料编辑':'.basics','主页健康档案':'[data-line="健康档案"]','品牌落款':'.signature img'}[name]
 if(target&&active!=='个人资料')detail('个人资料')
 const group=target?'个人资料':settings.includes(name)?'系统设置':addresses.includes(name)?'收货地址':''
 if(group&&active!==group){last=group;detail(group)}
 if(!group&&active)close()
 const node=target?q('#mineDetail '+target):group?qa('#mineDetail [data-line]').find(x=>x.dataset.line===name):main()?.get(name)
 if(!node){send({mineName:name,uiSpecs:[['当前状态无此项','',null]]});return}
 last=target?'头像':group||name
 node.classList.add('mineLit');node.scrollIntoView({block:'center',inline:'nearest'})
 const row=(n,t)=>{const c=getComputedStyle(n);return [t,n.offsetWidth+' × '+n.offsetHeight,c.fontSize+' / '+c.fontWeight+' · '+ink(c.color),c.backgroundColor==='rgba(0, 0, 0, 0)'?'':ink(c.backgroundColor),c.borderRadius,'苹方']}
 const rows=name==='身份徽章'&&page===0?[[name+' · 展示尺寸',node.offsetWidth+' × '+node.offsetHeight,null],['卡面设计色',null,null,'#A9D45F']]:[row(node,name)]
 const i=node.querySelector('.ico'),b=node.querySelector('b')
 if(i){
 const scale=i.closest('.orders') ? 0.72 : 0.76
 rows.push(['图标底板',i.offsetWidth+' × '+i.offsetHeight,null,'#F6F6F1',getComputedStyle(i).borderRadius],['图标 · 描边 '+(2.05*scale).toFixed(2),[32*scale,32*scale].join(' × '),'#392D24'])
 if(i.querySelector('[stroke="#A9D45F"]'))rows.push(['局部点色','','#A9D45F'])
 }
 if(b)rows.push(row(b,'重点文字'))
 if(node.querySelector('.amount')){
 rows.push(row(node.querySelector('.assetLabel'),'资产名称'))
 }
 if(node.matches('.giftLink'))rows.push(row(node.querySelector('em'),'副标题'),row(node.querySelector('strong'),'兑换按钮'))
 send({mineName:name,uiSpecs:rows})
}
addEventListener('message',e=>{
 if(e.source!==parent)return
 if(e.data?.uiPick)select(e.data.mineKey)
 if(e.data?.tryMine&&picked===e.data.tryMine){select(picked);q('.mineLit')?.click()}
})
q('#screen').addEventListener('click',e=>{const n=e.target.closest('[data-point]');if(n)last=n.dataset.point},true)
new MutationObserver(()=>{if(page<2)main()}).observe(q('#screen'),{childList:true})
main()
})()
