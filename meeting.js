(()=>{
const $=s=>document.querySelector(s),home=allPages[0]
const mods=['头像与换装','.v3-user-pill','搜索与购物车','.v3-home-search','数字人与换装','.v3-mascot-halo','任务气泡','.v3-bubble','对话提示','.v3-mascot-say','快捷入口','.v3-king5','身体管理','.v3-wt-card','昨夜睡眠','.v3-recovery-card','今日饮食','.v3-diet-visual-card','商品推荐','.v3-grp-tabs','底部导航','#v3-tabbar']
const profilePage={id:'s-profile',title:'个人建档',group:'健康管理'}
allPages.push(profilePage);mobilePages.add(new Option(profilePage.title,profilePage.id))
const diaryPage={id:'s-diet-list',title:'饮食记录',group:'健康管理'}
const trioPage={id:'s-trio',title:'三餐搭配',group:'健康管理'}
const trioIndex=allPages.push(trioPage)-1
mobilePages.add(new Option('三餐搭配',trioPage.id))
const recipePages=[{id:"s-health-weekly",title:"健康周报",group:"健康管理"},{id:'s-trio-detail',title:'单餐食谱详情',group:'健康管理'},{id:'s-trio-shop',title:'食材清单与商品',group:'健康管理'}]
const recipeIndices=recipePages.map(p=>{mobilePages.add(new Option(p.title,p.id));return allPages.push(p)-1})
const diaryIndex=allPages.push(diaryPage)-1
mobilePages.add(new Option('饮食记录',diaryPage.id))
const historyPage={id:'s-scale-history',title:'测量记录',group:'健康管理'}
allPages.push(historyPage);mobilePages.add(new Option(historyPage.title,historyPage.id))
const pageIndex=id=>allPages.findIndex(p=>p.id===id)
const sections=[['首页',[]],['市集与订单',[1,2,3,pageIndex('s-cart'),pageIndex('s-order-list')]],['小彩虹 AI',[5,6,7,8,9]],['健康管理',[allPages.indexOf(profilePage),10,11,12,pageIndex(historyPage.id),recipeIndices[0],diaryIndex,trioIndex,...recipeIndices.slice(1)]],['合作社',[...coopIds].map(pageIndex)],['我的',['s-mine','s-member-hall','s-invite-member','s-join','s-join-order','s-join-success','s-store-poster-reference','s-referral-data','s-rainbow'].map(pageIndex)]]
let review;let entries=[],data={},key,state='社员',preview=false
const db='rainbow-review-01'
try{data=JSON.parse(localStorage.getItem(db)||'{}')}catch{}
document.head.insertAdjacentHTML('beforeend',`<style>
body:not(.clean) #phone-box.pageSelected{filter:drop-shadow(0 0 16px #ffffffed)}
body{--green:#20563c;background:#eff2ed}
.topbar{padding:0 18px;gap:10px}.topbar h1{font-size:15px}
#page-list{display:none}.sidebar{width:219px;padding:20px 12px}
#outline button,#meeting button,#meeting select,#meeting textarea,.topbar button{font:inherit;cursor:pointer;border:0;border-radius:9px;background:#eef3ed;color:#284b38;padding:8px 12px;font-size:13px}
#outline summary{font-weight:600;cursor:pointer;padding:14px 6px;font-size:14px}
#outline button{display:flex;align-items:center;gap:9px;text-align:left;width:100%;background:none;color:#506258;padding:10px}
#outline small{color:#89998f;font-variant-numeric:tabular-nums}
#outline button:hover{background:#f4f7f3}
#outline button.on,.topbar button.on,#meeting button.on{color:white;background:var(--green)}
#outline .on small{color:#cce8cb}
#outline i{margin-left:auto;background:#cbd4ce;width:7px;height:7px;border-radius:50%}
#outline i[data-s="已确认"]{background:#5cca83}
#outline i[data-s="需要调整"]{background:#ffad4a}
#outline details{border-bottom:1px solid #edf0ec;padding-bottom:3px}
#outline input{width:100%;border:none;background:#f3f6f3;border-radius:8px;padding:10px}
#progress{font-size:12px;color:#52725d;margin:13px 5px 4px}
#meeting{background:white;overflow:auto;width:312px;padding:22px;color:#20392c;font:13px/1.6 "PingFang SC",sans-serif}
#meeting h2{font-size:20px;margin:3px 0 12px}
#meeting h4{margin:18px 0 6px;font-size:14px}
#meeting textarea{width:100%;height:80px;resize:vertical;cursor:text}
#meeting small,#meeting p{color:#68796e}
#meeting button{padding:7px 9px;margin:3px 3px 3px 0}
#spec article{border-bottom:1px solid #edf1eb;padding:7px 0;font-variant-numeric:tabular-nums}
#spec b{float:right}#spec small{display:block;font-size:12px}
.stage{gap:18px;padding:16px}
.clean #meeting,.clean .sidebar,.clean .topbar>*:not(#view),.clean .info-bar{display:none!important}
#states[hidden]{display:none}#view{margin-left:auto}
#meeting{width:348px;padding:20px;line-height:1.65;scrollbar-gutter:stable}
#meeting h4{font-size:14px;margin:16px 0 8px}
#meeting p,#meeting small{font-size:13px;color:#50665a}
#meeting li{margin:5px 0}
#meeting ul{padding-left:17px;margin:6px 0}
#meeting li::marker{color:#71994a}
#meeting .issues{background:#fff6e2;color:#734716;padding:12px 14px;margin:15px 0;border-radius:14px}
#meeting .issues li::marker{color:#b57c26}
#spec article{border:0;background:#f5f8f4;padding:9px 12px;border-radius:10px;margin:5px 0}
#spec header,#spec div{display:flex;justify-content:space-between;gap:6px;align-items:center}
#spec div{color:#50665a;font-size:12px;flex-wrap:wrap}
#spec i{display:inline-block;width:12px;height:12px;border-radius:4px;box-shadow:inset 0 0 0 1px #1222111a;vertical-align:-1px;margin-right:5px}
#spec strong{font-size:13px}
#meeting details{border-top:1px solid #e2eae4;padding:12px 0;margin-top:14px}
#meeting summary{font-weight:600;cursor:pointer}
#meeting #jumpIssue{float:right;background:#fff3d7;color:#80511d;font-weight:600;margin-right:0}#meeting #dewCount{margin:6px 0}
#side-fold{margin:0}
@media(max-width:1020px){#meeting{width:265px;padding:14px}.topbar h1{display:none}}
@media(max-width:760px){#meeting,.topbar .rainbow{display:none}.topbar h1{display:block}.topbar{justify-content:space-between}}
.topbar{position:relative;z-index:80}#sceneMenu{position:relative;font-size:13px}#sceneMenu summary{cursor:pointer;color:#315b27}#scenePick{position:absolute;right:0;top:30px;background:white;box-shadow:0 8px 30px #152e1924;padding:12px;border-radius:15px;white-space:nowrap}#scenePick button{margin:3px}#weightModes{display:grid;gap:5px;margin-bottom:8px}#meeting #weightPanel button{text-align:left}#weightPanel small{display:block;line-height:1.7}
</style>`)
$('.topbar').insertAdjacentHTML('beforeend','<button id="view">只看原型</button>')
$('.sidebar').insertAdjacentHTML('beforeend','<div id="outline"><input placeholder="查找页面或模块"><div id="progress"></div></div>')
$('.main').insertAdjacentHTML('beforeend',`<aside id="meeting"><small id="crumb"></small><button id="jumpIssue" hidden>待确认 ↓</button><h2 id="topic"></h2><div id="states"><button>社员</button><button>粉丝</button><button>长昵称</button></div>
<div id="values"><h4>字体、颜色与尺寸</h4><small>尺寸按宽 × 高显示，单位为 px。</small><div id="spec"></div></div>
<div id="notes"></div>
<section id="agenda" class="issues"><b>待确认 · 健康档案</b><ul><li>首次进入是否直接打开建档表单？</li><li>建档后默认展示个人资料还是身体指标？</li><li>家庭成员切换入口放在哪里？</li></ul><button data-review="s-profile">个人建档</button><button data-review="s-health">健康概览</button></section>
<section id="issues" class="issues" hidden></section>
<details id="options"><summary>背景与配色</summary></details>
<details id="feedback"><summary>反馈记录</summary><select id="decision"><option>未讨论</option><option>需要调整</option><option>已确认</option></select> <select id="owner"><option>未分配</option><option>设计</option><option>技术</option><option>产品</option></select><p style="margin:9px 0"><textarea id="opinion" placeholder="记录修改意见和确认结果"></textarea></p><small id="saveMsg"></small><hr style="border:0;border-top:1px solid #eee;margin:15px 0"><button id="sheet">导出表格</button><button id="backup">备份</button><button id="restore">导入</button><input type="file" hidden id="file" accept=".json"></details></aside>`)
sections.forEach(([label,ids],i)=>{
 const group=document.createElement('details');group.innerHTML='<summary>'+label+'</summary>';$('#outline').append(group)
 ;(i?ids:Array.from({length:11},(_,n)=>n)).forEach((n,j)=>{
 const p=i?allPages[n]:home,name=i?p.title:mods[2*n],id=i?p.id:mods[2*n+1],btn=document.createElement('button')
 btn.innerHTML='<small>'+String(j+1).padStart(2,'0')+'</small>'+name+'<i></i>';group.append(btn)
 const entry={p,name,id,btn,group,label};entries.push(entry)
 btn.onclick=()=>{
 selected=true
 next=entry;goPage(p)
}
 })
})
let next,selected=false
const mineMain=entries.find(x=>x.id==='s-mine')
const mn=mineMain.group
const parts=[
 ['个人信息','头像 昵称 身份徽章','头像、昵称和箭头打开个人主页，社员点击徽章可查看证书。'],
 ['社区资产','彩虹值 福星 积分 积分商城','社员专属。各项余额与明细对应，积分商城横幅高 80 px，圆角 12 px。社员专属信封居中，深咖底配青柠绿按钮，整条可点。'],
 ['我的订单','查看全部 待付款 待发货 待收货 待评价 退款售后','查看全部打开订单列表，其余入口直接定位对应状态。'],
 ['我的工具','邀请社员 小店海报 好友风云榜 收货地址 健康档案 健康任务 智能设备 系统设置','社员显示八项工具，粉丝显示五项。家庭成员归健康档案，打卡日历归健康任务，微信助手与消息通知归系统设置。'],
 ['系统设置页','账号安全 隐私与授权 微信助手绑定 消息通知 联系客服 关于我们 切换账号','设置内页。授权、账号和微信操作只演示界面，不调用外部服务。'],
 ['收货地址页','新增地址 编辑地址 默认地址 删除地址','原型仅用示例数据。编辑可取消，删除必须二次确认。'],
 ['个人主页','主页头像 主页昵称 彩虹足迹 资料编辑 主页健康档案 品牌落款','个人主页设计']
]
const flows={'头像':'个人主页','昵称':'个人主页','彩虹值':'彩虹值明细','福星':'福星明细','积分':'积分明细','邀请社员':'邀请海报与分享','小店海报':'小店海报与保存','好友风云榜':'好友排行与筛选','健康档案':'个人建档','家庭档案':'家庭成员列表','智能设备':'设备管理','微信助手':'微信助手绑定','消息订阅':'消息通知','查看全部':'全部订单','待评价':'待评价订单与评价表单'}
const mineBrief={
 '主页头像':'头像 86 像素，社员叠加圆章。点击头像可更换图片。',
 '主页昵称':'点击昵称修改，保存后同步个人中心。',
 '彩虹足迹':'社员展示累计购买、健康打卡、邀请社员。粉丝展示前两项。数据为演示。',
 '资料编辑':'性别、出生日期、所在地区可选填，当前仅在本次预览保存。',
 '主页健康档案':'查看和管理个人健康档案。',
 '品牌落款':'手写标语仅用于预览。',
 "头像": "社员头像宽为卡宽的 17%，白边 2 像素。点击进入个人主页。",
 "昵称": "点击昵称或箭头进入个人主页，在主页修改昵称。字号 20 像素，字重 600。长昵称单行省略，保留身份徽章。",
 "身份徽章": "社员与粉丝共用同一张绿色卡面。社员点击右侧徽章可查看社员证书，粉丝不显示徽章。",
 "彩虹值": "按已到账和待到账区分记录，核对可用数与入口余额。",
 "福星": "分开呈现可用与待解锁数量，核对转入记录。",
 "积分": "资产卡下方直接展示变动明细。底部只保留「去积分商城兑换」，按钮高 46 px，字号 16 px。",
 "积分商城": "浅绿田垄横幅，展示七彩花生、小米和吊干枣。深咖按钮配青柠字，点击后选商品和规格。",
 "查看全部": "默认选中全部，检查普通订单和积分兑换订单。",
 "待付款": "直接选中待付款。没有待付款订单时显示空状态。",
 "待发货": "直接选中待发货，检查提醒发货的反馈。",
 "待收货": "直接选中待收货，点查看物流检查订单信息。",
 "待评价": "直接选中待评价，选择星级并填写体验。提交模拟评价后移出待评价。",
 "退款售后": "直接选中退款售后，检查退款状态和积分变动。",
 "邀请社员": "选择海报主题，预览和保存。分享只演示，不发送邀请。",
 "好友风云榜": "检查排行、筛选条件以及没有数据的展示。",
 "小店海报": "预览小店海报，检查切换主题、放大与保存。",
 "健康任务": "进入健康任务，检查当日进度和任务入口。",
 "打卡日历": "切换日期查看打卡记录，核对当日选中状态。",
 "智能设备": "进入设备页，检查设备状态和绑定引导。",
 "健康档案": "点基础信息一次填写身体数据、活动量和健康目标。目标体重仅在减脂、增肌或健康增重时选填。",
 "家庭档案": "点选家庭成员，查看对应资料，返回成员列表。",
 "微信助手": "进入微信助手绑定页，检查授权引导和返回。",
 "消息订阅": "查看各类订阅状态，检查关闭与重新申请流程。",
 "收货地址": "显示脱敏手机号和默认标记。可新增、编辑、设默认和删除示例地址。",
 "系统设置": "进入系统设置列表，分账号、授权、品牌服务与切换账号。",
 "账号安全": "展示当前登录状态，不读取真实账号。",
 "隐私与授权": "管理昵称、家庭记录可见性及设备权限。",
 "微信助手绑定": "查看微信助手的绑定状态和操作指引。",
 "消息通知": "查看各项消息通知的订阅状态。",
 "我的身份": "根据社员或粉丝展示权益，粉丝可进入入社流程。",
 "授权管理": "蓝牙、相册、麦克风分别演示开关，不触发系统权限。",
 "关于我们": "使用彩虹田园照片和社区定位，提供彩虹市集与合作社入口。",
 "联系客服": "展示微信客服入口，仅预览，不发消息。",
 "关注公众号": "展示公众号名称，正式关注渠道待配置。",
 "切换账号": "确认后切换社员或粉丝演示身份，不退出真实账号。",
 "新增地址": "填写示例收货人、11 位手机号和地址，校验后保存。",
 "编辑地址": "回填当前示例地址，保存后更新。返回放弃未保存修改。",
 "默认地址": "将所选地址置顶，列表中仅一项显示已默认。",
 "删除地址": "确认后移除示例地址，取消保留。列表为空仍保留新增入口。"
}
let pos=entries.indexOf(mineMain)+1
for(const [i,[group,labels,rule]] of parts.entries()){
 const heading=document.createElement('div');heading.textContent=group;heading.style='font-size:12px;font-weight:600;padding:12px 10px 4px;color:#73806d';mn.insertBefore(heading,entries[pos].btn)
 labels.split(' ').forEach((name,j)=>{
 const btn=document.createElement('button'),id='mine-'+name
 const code=(i+1)+'.'+String(j+1).padStart(2,'0')
 btn.innerHTML='<small>'+code+'</small>'+name+'<i></i>';mn.insertBefore(btn,entries[pos].btn)
 const entry={p:mineMain.p,name,id,btn,group:mn,label:'我的 · '+group,rule:mineBrief[name],code,flow:flows[name]||name}
 entries.splice(pos++,0,entry)
 btn.onclick=()=>{
 if(i===1||i===3&&j<3)mineView='member'
 if(!preview&&cur===mineMain.p&&$('#role').value===mineView&&frame.src.includes('personal.html')){
 next=entry;window.refreshUI(cur);send()
 }else{preview=false;next=entry;goPage(entry.p)}
 }
 })
}
const mallEntry=entries.find(x=>x.id==='s-member-hall')
for(const [i,name] of ['彩虹值','福星','购物积分'].entries()){
 const btn=document.createElement('button'),id='ledger-'+name
 btn.innerHTML='<small>7.0'+(i+1)+'</small>'+(i===2?'积分':name)+'明细<i></i>'
 mn.insertBefore(btn,entries[pos].btn)
 const x={p:mallEntry.p,name:(i===2?'积分':name)+'明细',id,btn,group:mn,label:'我的 · 社区资产'}
 entries.splice(pos++,0,x)
 btn.onclick=()=>{mineView='member';detail=name;next=x;goPage(mallEntry.p)}
}
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow||cur!==mallEntry.p||!Object.hasOwn(e.data||{},'ledgerName'))return
 const x=entries.find(v=>v.id==='ledger-'+e.data.ledgerName)||mallEntry
 if(key!==x.id){next=x;window.refreshUI(cur);send()}
 if(x!==mallEntry){
 $('#topic').textContent=e.data.ledgerName.replace('购物积分','积分')+(e.data.single?'流水详情':'明细')
 $('#notes').textContent='核对来源、单号或批次、时间及余额变化。待到账与待解锁单独列示。'
 }
})
$('#outline input').oninput=e=>{
 const term=e.target.value.trim()
 entries.forEach(x=>{x.btn.style.display=(x.name+' '+x.label).includes(term)?'':'none'})
 for(const group of new Set(entries.map(x=>x.group))) group.open=entries.some(x=>x.group===group&&(term?!x.btn.style.display:x.id===key))
 mn.querySelectorAll(':scope>div').forEach(el=>el.hidden=!!term)
}
const allRows=()=>entries.concat(review?.rows||[])
function progress(){
 let count=0,fix=0
 allRows().forEach(x=>{let s=data[x.id]?.s;x.btn.lastChild.dataset.s=s||'';count+=+(s==='已确认');fix+=+(s==='需要调整')})
 $('#progress').textContent='已确认 '+count+' / '+allRows().length+'　待调整 '+fix
}
function load(){
 let row=data[review?.active?.id||key]||{}
 $('#decision').value=row.s||'未讨论';$('#owner').value=row.o||'未分配';$('#opinion').value=row.n||'';$('#saveMsg').textContent='记录保存在当前浏览器';progress()
}
function save(){try{localStorage.setItem(db,JSON.stringify(data));$('#saveMsg').textContent='已保存到当前浏览器'}catch{$('#saveMsg').textContent='本地保存失败，请导出备份'}progress()}
for(let el of ['#decision','#owner','#opinion'])$(el).oninput=()=>{data[review?.active?.id||key]={s:$('#decision').value,o:$('#owner').value,n:$('#opinion').value};save()}
function exportFile(json){
 let rows=[['栏目','模块','状态','对接','意见','待确认事项'],...allRows().map(x=>{let r=data[x.id]||{};return [x.label,x.name,r.s||'未讨论',r.o||'',r.n||'',x.rule?x.code+' '+x.rule:x.id===mods[19]?dealTopic:x.id===mods[13]?weightTopic:x.id===mods[9]?talkTopic:x.id===mods[7]?dewTopic:x.id===mods[5]?dressTopic:agendaKeys.includes(x.id)?'待确认 · 健康档案点击后的展示内容与成员切换':'']})]
 let csv='\uFEFF'+rows.map(r=>r.map(v=>'"'+v.replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([json?JSON.stringify(data):csv]));a.download='彩虹评审记录'+(json?'.json':'.csv');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
$('#sheet').onclick=()=>exportFile(false);$('#backup').onclick=()=>exportFile(true);$('#restore').onclick=()=>$('#file').click()
$('#file').onchange=async e=>{try{let rows=JSON.parse(await e.target.files[0].text());if(!rows||Array.isArray(rows)||typeof rows!=='object'||Object.entries(rows).some(([k,v])=>!allRows().some(x=>x.id===k)&&!k.startsWith("live:")||!['未讨论','需要调整','已确认'].includes(v.s)||typeof v.n!=='string'||typeof v.o!=='string'))throw Error();if(confirm('导入会覆盖同一模块的记录，继续吗？')){data={...data,...rows};load();save()}}catch{alert('请选择本页面导出的备份')}e.target.value=''}
let tone=0
const badges=[['浅绿黑字','#DDEEBF','#1A1A1A'],['黑棕青柠','#2B1D17','#C6F34B']]
$('#options').insertAdjacentHTML('beforeend','<div id="tones"><small>社员徽章配色</small><div><button></button><button></button></div><div id="ink"></div><small>默认用浅绿底，取主图绿框色的 40% 与白色混合，黑棕青柠仅供对比。</small></div>')
function colors(){
 $('#tones').hidden=key!==mods[1]
 $('#ink').textContent='底色 '+badges[tone][1]+'　文字 '+badges[tone][2]
 document.querySelectorAll('#tones button').forEach((b,i)=>{
 b.textContent=badges[i][0]
 b.style.cssText='background:'+badges[i][1]+';color:'+badges[i][2]+';margin:7px 9px 7px 2px;border-radius:18px;outline-offset:2px;outline:'+(tone===i?'2px solid #68845c':'none')
 b.setAttribute('aria-pressed',tone===i)
 b.onclick=()=>{tone=i;colors();send()}
 })
}
const dressTopic='招手、换装时，怎么保持脸、发型和品牌图案一致？衣服和帽子能分层替换吗？重新生成形象的耗时和费用是多少？用户拒绝相机权限后如何引导？照片保存多久，怎么删除？头像和首页怎么同步，失败时怎么保留原形象？'
const agendaKeys=[mods[13],'s-profile','s-health']
document.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>goPage(allPages.find(p=>p.id===b.dataset.review)))
let scene=0,customImage=''
$('#view').insertAdjacentHTML('beforebegin','<details id="sceneMenu"><summary>换背景</summary><div id="scenePick"><div><button class="on">田园露台</button><button>窗边晨光</button><button>上传预览</button></div><input type="file" id="sceneFile" hidden accept="image/png,image/jpeg,image/webp"></div></details>')
function chooseScene(i){
 scene=i;$('#sceneMenu').open=false
 document.querySelectorAll('#scenePick button').forEach((z,n)=>z.classList.toggle('on',n===i))
 send()
}
document.querySelectorAll('#scenePick button').forEach((b,i)=>b.onclick=()=>i===2?$('#sceneFile').click():chooseScene(i))
$('#sceneFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value=''
 if(!file)return
 if(!['image/png','image/jpeg','image/webp'].includes(file.type))return alert('请选择 JPG、PNG 或 WebP 图片')
 const reader=new FileReader()
 reader.onload=async()=>{const img=new Image();img.src=reader.result
 try{await img.decode();customImage=reader.result;chooseScene(2)}catch{alert('图片无法打开，请重新选择')}}
 reader.readAsDataURL(file)
}
const dewTopic='各项任务的完成条件是什么？运动和睡眠数据从哪来，分享成功怎么算？能量和彩虹值有什么关系？奖励何时到账，每天几点重置？'
$('#topic').insertAdjacentHTML('afterend',`<section id="dewPanel" hidden>
<b>切换任务状态</b><div><button data-dew="mix">恢复默认状态</button><button data-dew="todo">待完成</button><button data-dew="ready">待领取</button><button data-dew="claimed">部分已领取</button><button data-dew="done">全部完成</button><button data-dew="last">重播最后一个气泡</button></div>
<p id="dewCount"></p></section>`)
document.querySelectorAll('[data-dew]').forEach(b=>b.onclick=()=>{

 frame.contentWindow.postMessage({dewMode:b.dataset.dew},'*')
})
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow||!Array.isArray(e.data?.dewCounts))return
 const [a,b,c]=e.data.dewCounts
 $('#dewCount').textContent='待完成 '+a+'　待领取 '+b+'　已领取 '+c
})
const talkTopic='问候和用餐提醒分别几点出现？周报看过后还提醒吗？一天最多提醒几次？什么时候能显示到账？后台能否配置文案、跳转、条件、优先级和开关？'
$('#topic').insertAdjacentHTML('afterend',`<section id="talkPanel" hidden>
<b>切换对话提示</b><div>${['日常问候','主动邀请','健康提醒','饮食提醒','奖励到账','全部完成'].map((label,i)=>'<button data-talk="'+i+'">'+label+'</button>').join('')}</div>
<article style="margin:10px 0;padding:12px;border-radius:14px;background:#f1f6e9;line-height:1.8"><b id="talkLabel"></b><div id="talkWhen"></div><div id="talkWhere"></div></article>
</section>`)
document.querySelectorAll('[data-talk]').forEach(b=>b.onclick=()=>{
 frame.contentWindow.postMessage({talkSelect:Number(b.dataset.talk)},'*')
})
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow||!Array.isArray(e.data?.talkInfo))return
 const [,label,when,where]=e.data.talkInfo
 $('#talkLabel').textContent=label;$('#talkWhen').textContent='触发 · '+when;$('#talkWhere').textContent='点击 · '+where
 document.querySelectorAll('[data-talk]').forEach(b=>b.classList.toggle('on',Number(b.dataset.talk)===e.data.talkIndex))
})
const weightTopic='调整目标后，进度从哪次称重开始算？换秤或连接失败时，怎样提示用户重新连接？'
$('#topic').insertAdjacentHTML('afterend','<section hidden id="bandPanel"><div style="display:grid;gap:5px"><button data-band="soon">暂未开放</button><button data-band="disconnected">手环未连接</button><button data-band="waiting">已连接，待同步</button><button data-band="ready">已连接，已同步</button></div></section>')
const bandButtons=document.querySelectorAll('#bandPanel button')
bandButtons.forEach(b=>b.onclick=()=>frame.contentWindow.postMessage({bandPreview:b.dataset.band},'*'))
window.addEventListener('message',e=>{
 if(e.source===frame.contentWindow&&e.data?.bandNow)bandButtons.forEach(b=>{
   const on=b.dataset.band===e.data.bandNow
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)
 })
})
let weightStage=3,measurePreview=5
$('#topic').insertAdjacentHTML('afterend','<section hidden id="weightPanel"><div id="weightModes"><button>未完善健康档案</button><button>已设置，未连接体脂秤</button><button>已连接，暂无测量数据</button><button>当前记录</button><button>单次测量</button><button>多次测量</button></div><small></small></section>')
function paintWeight(){
 document.querySelectorAll('#weightModes button').forEach((b,i)=>{
   const active=i===(measurePreview||weightStage);b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)
   b.onclick=()=>{measurePreview=i>3?i:0;weightStage=Math.min(3,i);paintWeight();send()}
 })
 $('#weightPanel small').textContent=['未建档也能直接连接体脂秤。点「完善健康档案」一次填写身体信息、活动量和目标。入口白底黑字，13 px，边框 #D8D8D8。','尚无测量值，点「连接体脂秤」授权蓝牙。','已连接。点「上秤测量」，体重和体脂率同步至本人档案。','点主数字看报告，点身体管理修改目标，点下方指标切换曲线，点日期查看当天数据。单次和多次测量使用示例，点「当前记录」恢复。'][weightStage]
}
paintWeight()
addEventListener('message',e=>{
 if(e.source===frame.contentWindow&&[0,1,2,3].includes(e.data?.weightStageNow)){weightStage=e.data.weightStageNow;if(weightStage!==3||e.data.endBodyPreview)measurePreview=0;paintWeight()}
})
const dealTopic='今日主推由谁选品和排序？活动预告提前多久提醒？售罄商品保留多久？'
const dealStates={hot:'今日主推',selected:'更多商品',ending:'即将结束',soon:'活动预告',reminded:'已设提醒',sold:'已售罄',ended:'已结束',empty:'暂无活动'}
let dealPreview='hot'
$('#topic').insertAdjacentHTML('afterend','<section id="dealPanel" hidden><div></div><p></p><small></small></section>')
function paintDeals(){
 const panel=$('#dealPanel')
 panel.querySelector('div').innerHTML=Object.entries(dealStates).map(([k,n])=>`<button style="margin:0 4px 6px 0" data-scene="${k}" class="${k===dealPreview?'on':''}">${n}</button>`).join('')
 panel.querySelector('p').innerHTML=['社员','粉丝'].map(n=>`<button data-person="${n}" class="${(state==='粉丝'?'粉丝':'社员')===n?'on':''}">${n}</button>`).join(' ')
 panel.querySelector('small').textContent={hot:'点商品卡进入详情。',selected:'核对不同商品的标题和卖点。点「今日主推」恢复原列表。',ending:'倒计时结束后关闭购买入口。',soon:'点「提醒我」设置开团提醒。',reminded:'再点一次即可取消提醒。',sold:'库存不足时停用购买按钮。',ended:'活动结束后无法继续购买。',empty:'没有活动时可直接去市集。'}[dealPreview]
}
$('#dealPanel').onclick=e=>{
 const {scene,person}=e.target.dataset
 if(scene)dealPreview=scene
 else if(person){state=person;mineView=person==='粉丝'?'user':'member';document.querySelectorAll('#states button').forEach(b=>b.classList.toggle('on',b.textContent===state))}
 else return
 paintDeals();send()
}
addEventListener('message',e=>{if(e.source===frame.contentWindow&&Object.hasOwn(dealStates,e.data?.dealNow)){dealPreview=e.data.dealNow;paintDeals()}})
const isMarketPage=()=>key==='s-market'||key==='s-market-categories'
const sourceSpec='直接展示商品名称，商品来源在详情的品牌店铺查看。'
const cardSurface='列表和商品卡都用纯白 #FFFFFF。卡片用 1 px 浅灰边框 #F0F0F0，不加阴影。'
const priceRule='粉丝只显示售价，不显示社员价或积分奖励。社员价低于售价时，社员可看到两种价格，售价加划线。两价相同时只显示售价。'
const priceSpec='主价用近黑 #1A1A1A，数字优先用 Arial，字重 700。¥ 和小数与整数底部对齐。售价对比用中灰 #666666。'
const strokeSpec='青柠绿笔触放在售价数字下层，从左下往右上轻划，粗约 1.5 px。宽度随金额变化，两端各延伸 3 px，数字和小数点完整显示。'
const notes=[
 ['点头像、衣服图标或「换装」文字均可打开换装。','头像 54 × 54 px，标签 46 × 18 px，居中压住头像底部 9 px。黑底 #000000，短袖图标 12 px，文字 11 px、字重 600，均为青柠绿 #C6F34B。'],
 ['点「搜索」进入市集搜索，搜索框 76 × 36 px。','首屏购物车在搜索框右侧。下滑后整组可拖动，松手贴边。白底黑图标，按钮 40 px，图标 22 px，间距 10 px。客服为微信入口演示。'],
 ['进入首页时，分身挥手 6 秒，天空手写口号常驻，脚下显示对话入口、提醒或任务反馈。点击「在彩虹星球，把自己重新养一遍」进入小彩虹 AI 对话。再点人物挥手 1.6 秒。连点不叠加，也不算对话任务。','点头像换装。拍照和相册直接展示，男女都能单独换卫衣、戴帽子。','换装页点人物放大。确认后同步头像和首页，取消后保留原形象。周边颜色和图案以实物为准。'],
 ['点「打卡」完成任务，再点「+1」领取。分享暂时进入任务中心。','领取失败时保留气泡，重复点击只能到账一次。已领取的气泡当天隐藏。'],
 ['点人物只打招呼，点提示才跳转。声波不会打开麦克风。','先显示操作反馈，再看健康、用餐和日常提醒。到账显示 3 秒后恢复，全部完成后保留提示。'],
 ['四个入口与身体管理共用纯白底，四列等宽。图标 26 × 26 px，纯黑线条 #000000，无填色。文字 13 px，字重 500，图文间距 6 px。整列可点。'],
 ['体脂秤可先连接。未填身高不算 BMI，未填目标不显示进度。进度从首次体重算到目标体重，范围为 0–100%。缺少数据时显示短横线，隐藏进度点和百分比。','健康区整块纯白 #FFFFFF，测量和趋势入口纯黑 #000000，12 px。距目标 28 px，初始和目标 20 px，下排 18 px。进度条高 4 px，绿色 #A9D45F。测量数据与蓝牙授权均为原型演示。'],
 ['未连接时保留「连接手环」。同步前时长显示短横线，同步后显示 28 px 黑色数字。标题 15 px，月亮图标 16 px，手环入口 12 px，均为纯黑 #000000。'],
 ['果蔬、碳水、蛋白按克统计，剩余热量用千卡。标题 15 px，餐碗图标 16 px、纯黑 #000000，数据 12 px，剩余热量 15 px。进度条高 4 px，绿色 #A9D45F，底轨 #EEEEEE。'],
 ['开团和市集共用一句话卖点，规格放在加购和购买弹窗里。',priceRule,'预告商品开团后才可购买。倒计时和库存使用演示数据，提醒不会实际发送。'],
 ['白底 #FFFFFF，顶部分隔线 1 px，#EEEEEE。苹方 12 px，行高 16 px。','当前栏目用实心图标，文字和图标为 #1A1A1A，字重 600。其余栏目用 #666666 线框，文字 #666666，字重 400。','图标 24 px，线宽 1.8 px，图文间距 4 px。合作社用三人图标。','小彩虹保留彩色形象，36 × 36 px，收进底栏，文字 #1A1A1A。点击进入独立对话页。']
]
$('#jumpIssue').onclick=()=>$('#meeting .issues:not([hidden])')?.scrollIntoView({block:'start'})
const mealNotes={
 's-diet-add':'<h4>拍一餐</h4><p>示例取景 · 点击快门体验。将完整餐盘放在四个白色取景角内，也可以从相册选图或输入文字。</p><p>可多选照片、继续拍摄、预览、替换和移除。照片数量不设固定上限。桌面端拍摄调用文件选择。取景与识别为演示，多图合并预设食物，不分析真实图片。随餐补剂在确认餐食时添加，单独记录请到饮食记录。</p>',
 's-diet-confirm':'<h4>确认餐食</h4><p>选「其他」可指定食物类别，按克数折算餐盘进度。点管理照片可以追加或替换，重新识别会更新食物列表。添加食物选「其他」可输入名称、份量和单位。随餐服用的补剂可在食物列表下方添加，确认记录后保存。已保存的补剂在饮食记录里单独管理。</p>'
};
let lastMealScreen='';
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow||typeof e.data?.mealScreen!=='string')return;
 const id=e.data.mealScreen;
 if(Object.hasOwn(mealNotes,id)||id==='s-diet-list'){
   lastMealScreen=id;
   $('#notes').innerHTML=mealNotes[id]||'<h4>饮食记录</h4><p>每日进度与首页、三餐搭配共用档案估算值。点「营养详情」查看能量占比。选择日期，在营养补剂右侧点击「＋ 添加」，无需拍照。点击已记录的补剂可修改或移除。</p><p>补剂独立统计，不计入餐数。同一标签页内保留记录，上传照片仅在当前页面预览。</p>';
 }else if(lastMealScreen){lastMealScreen='';renderNotes()}
});
let bodyPrevious=null;
const bodyNotes={
 '体重测量':'选择本人或家人，赤脚上秤并握住手柄。等待测量结束，断开或超时可重试。',
 '测量结果':'根据健康目标显示主指标。黑色数字显示本次测量，与同一成员上一次的记录比较。仅获得体重时可以重新测量。点击下方按钮查看完整报告。',
 '完整身体报告':'切换肌肉量和脂肪量查看五个部位。左右以受测者本人为准。点部位或展开分类查看近30天记录。返回时保留本次测量。',
 '测量记录':'月度趋势按天取最后一次记录。点图上的圆点查当天读数，再点读数看报告。只有一天时显示数值、时间和日期标记。点击任意一条记录查看当时的结果和报告，手填体重单独显示。'
}
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow||typeof e.data?.bodyNote!=='string')return
 const name=e.data.bodyNote
 if(Object.hasOwn(bodyNotes,name)){
   bodyPrevious??={key,title:$('#topic').textContent,hidden:$('#weightPanel').hidden}
   $('#topic').textContent=name
   $('#weightPanel').hidden=true
 }else if(bodyPrevious){
   if(key===bodyPrevious.key){$('#topic').textContent=bodyPrevious.title;$('#weightPanel').hidden=bodyPrevious.hidden}
   bodyPrevious=null
 }
 if(Object.hasOwn(bodyNotes,name))$('#notes').innerHTML='<h4>'+name+'</h4><p>'+bodyNotes[name]+'</p><h4>数据说明</h4><p>当前使用演示数据。分部位数值、内脏脂肪单位和基础代谢等以厂商接口为准。</p>'
 else renderNotes()
})
const coopTips={
 's-rainbow-say':'水彩进入完整介绍。四个入口分别打开需求、选品、活动和参与记录。试吃卡进入详情，彩虹说按分类查看笔记。',
 's-coop-demand':'填写需求或支持已有建议。「我提过的」可查看和补充，内容仅留在本机演示中。',
 's-coop-pick':'点选图片后确认。蔬菜可多选，同一征集再次确认会更新原记录，往期页不虚构统计。',
 's-coop-events':'查看试吃、线下手作及我的报名。活动均为示意，不收集联系方式。',
 's-rc-history':'需求、支持、选品和报名按类别回查。空白时标注示例，旧版记录只读保留。',
 's-coop-event':'报名或登记意向仅作本机演示，可查看进度、补充反馈和撤回。不会真实报名或付款。',
 's-coop-about':'保留原有介绍长图和原有分区跳转。未配套的说明仍沿用原型占位。',
 's-note-detail':'六张首页卡片分别打开图文笔记。旧版笔记只保留原有商品关联。'
}
function renderNotes(){
 $('#issues').hidden=true;$('#issues').textContent='';$('#jumpIssue').hidden=!agendaKeys.includes(key)
 if(Object.hasOwn(coopTips,key)){
   $('#notes').innerHTML='<h4>合作社 · 离线演示</h4><p>'+coopTips[key]+'</p>'
   return
 }
 if(key==='s-profile'){ $('#notes').innerHTML='<h4>建档信息</h4><p>填写性别、出生日期、身高、当前体重和活动量，选择一个健康目标后保存。已测量时可带入体重，也可手动填写。</p><p>选择减脂、增肌或健康增重时，可填写目标体重。</p>';return }
 if(key===mods[13]){$('#notes').innerHTML='<h4>数据与操作</h4><p>首页按健康目标展示今天的最新读数。点击下方指标可切换，点击主数值查看测量报告，点击「身体管理」修改目标。</p><p>变化值与昨天最后一次测量结果比较。昨天未测量时不显示变化值。周趋势见「健康周报」。</p>';return}
 if([mods[15],mods[17],'今日饮食','昨夜睡眠'].includes(key)){$('#notes').innerHTML=(key===mods[17]||key==='今日饮食')?'<h4>今日饮食</h4><p>果蔬、碳水、蛋白分别按果蔬可食重量、碳水和蛋白质克数统计。各项进度与饮食记录共用目标，三条进度条统一使用品牌绿。点击查看饮食记录。</p>':'<h4>昨夜睡眠</h4><p>手环为状态演示。点「连接手环」允许蓝牙访问，再点「同步数据」。同步前不显示时长，同步后可查看睡眠记录。可在上方切换四种连接状态。</p>';return}

 if(key==='s-scale-history'){
  $('#notes').innerHTML='<h4>月度趋势与测量记录</h4><p>未测量时展示近 63 天的示例数据，可切换体重、体脂率、肌肉量、内脏脂肪、基础代谢等指标。首次测量后只显示本人记录。趋势图每天取最后一次测量，历史记录保留每一次。点一条记录可查看当次结果。</p>';return
 }
 if(key==='s-health-weekly'){
 $('#notes').innerHTML='<h4>查看周报</h4><p>左右切换周次，本周统计到今天。可切换七项身体指标，点击日期或测量点查看当天读数。</p><h4>统计规则</h4><p>同日取最后一次测量，周变化取首末两个有效日期的读数之差。仅一天有数据时只显示测量点，缺测日期不连线。手动填写的体重仅用于体重和 BMI 统计。</p><p>饮食日均值只统计有记录的日期。点击饮食记录可查看该周最近一次记录。</p><h4>数据说明</h4><p>上周为示例数据。体脂秤使用模拟记录，步数和睡眠尚未接入设备。</p><h4>显示规格</h4><p>标题 16 px，概览数字 23 px，主要读数 30 px，辅助文字 12 px。白底，正文 #111111，辅助文字 #666666，进度条 #A9D45F。</p>';return
 }
 if(key.startsWith('s-trio')){
 const note={'s-trio':'餐盘展示全天果蔬、碳水和蛋白的建议搭配，颜色区分类别，条形显示克数进度。在对应餐次点「换食材」调整搭配，保存搭配不计摄入。商品营养按每人食用量估算。根据性别、年龄、身高、体重和活动量估算成人维持能量。资料不足时显示通用参考。餐盘比例随健康目标调整。缺少份量的项目不计入进度。已记录餐次打开饮食记录，换一套只换未记录餐次。','s-trio-detail':'人数调整备菜量。选购食材打开当前餐清单。记录按一人份确认，未来的计划不提前入账。','s-trio-shop':'方框勾选已备齐的食材，点击「＋」增加一件商品，减到零即取消。各餐分别勾选，全天汇总。备齐后直接显示做法，取消勾选可重新选购。做菜用量按人数计算，商品按包装购买。粉丝只显示售价，不展示社员价或积分奖励。'};
 $('#notes').innerHTML='<h4>'+({'s-trio':'三餐搭配','s-trio-detail':'单餐食谱','s-trio-shop':'食材清单'}[key]||trioPage.title)+'</h4><p>'+note[key]+'</p><h4>食谱筛选</h4><p>从九份预设食谱中按烹饪时间和忌口筛选，优先展示符合目标与历史搭配的餐食。档案里的忌口与过敏按食材名称匹配，需本人核对。点击「换一餐」可自己选菜。人数只影响备菜量。没有符合条件的食谱时，需调整偏好才能保存。</p><h4>商品匹配</h4><p>在食材清单中展示有匹配商品且尚未备齐的食材。没有匹配商品时隐藏商品区，仍可查看清单。</p><h4>当前范围</h4><p>首页保留原有活动。体脂秤数据、健康目标和饮食记录不用于商品排序。营养数值为估算，实际含量以包装标示为准。</p>';return
 }
 if(mealNotes[key]){$('#notes').innerHTML=mealNotes[key];return}
 if(key==='s-diet-list'){
 $('#notes').innerHTML='<h4>日期与餐食</h4><p>点击月份展开日历，绿点表示当天有记录。点击餐次旁的加号补录，点击餐食可编辑或删除。</p><h4>样式</h4><p>纯白底，餐次 16px，食物名称 15px，缩略图 52px，圆角 8px。热量统一用千卡。</p><h4>注意事项</h4><p>进度条与首页使用相同的每日目标。点击营养详情查看三种营养素的能量占比。已知份量按类别折算参考份。自定义食物可选类别，缺失的营养数据不计入。补剂按日期单独统计，不计入餐数。无照片的记录只展示文字。当前识别为模拟演示，刷新后还原示例数据。</p>';return
 }
 const n=mods.indexOf(key)<0?-1:(mods.indexOf(key)-1)/2
 const list=items=>'<ul>'+items.map(t=>'<li>'+t+'</li>').join('')+'</ul>'
 const details=key==='s-member-hall'?['商城顶部积分卡高 122 px，圆角 18 px。右侧约 48% 用品牌鸟翼的蜜金、湖蓝、嫩绿三层叠色，融入田野曲线。背景随卡片缩放，文字和按钮独立显示。','余额 38 px，深绿 #284E36。下方保留积分明细入口。']:key==='s-order-list'?['列表显示店铺与状态。18 位订单号在详情中复制，支持搜索。','同品牌多仓保留一单。部分发货归待发货，部分签收归待收货。分别确认全部包裹后进入待评价。','包裹按钮 13 px，白底细边，选中底色 #FAF8F5，边框 #61544A。点最新进度展开历史轨迹，商品用细线分组，组末以文字操作查看物流、确认收货，每包只确认一次。结算说明见订单信息。','商品规格下方使用 13 px 售后文字按钮。未发货仅退款，发货后可选仅退款或退货退款。按数量核算退款，最多附 6 个图片或视频。左栏可预览审核、寄回和结果。底栏「联系客服」统一进入彩虹平台客服，带上订单编号和商品。','对应包裹确认收货满 7 天结算。自购看彩虹值，符合条件的分享看积分。退款只影响对应数量。']:key==='s-cart'?['纯白底，商品平铺，不按品牌分组。图片 88 px，圆角 10 px。商品名 15 px，规格 13 px，价格 22 px。','社员看社员价和已省金额，粉丝只看售价。全选跳过失效商品。','点规格修改，减到一件再点减号需要确认删除。管理模式单独勾选。','确认订单时核对地址、规格和发货时间。调整数量后实付金额同步更新。一次付款，成功后在我的订单按品牌店铺分别查看。地址、时效和支付均为演示。']:key==='s-product-detail'?['白底 #FFFFFF。主价 32 px，商品标题 18 px，深咖色 #2B1D17。卖点 15 px，深琥珀 #AB5200。','粉丝只显示售价，不显示社员价或积分奖励。社员有优惠时展示社员价，划去售价。有差价才显示分享奖励。积分按分享成交估算，默认隐藏，右侧眼睛切换并记住偏好。',strokeSpec,'价格下方 6 px 显示积分，标题上方留 14 px，卖点上方留 6 px。详情页不显示来源标签，长图直接展示。','购物车与分享在右侧悬浮，购物车在上，避开检测报告和店铺入口，向下浏览一屏后可返回顶部。','点加入购物车或立即购买，先选规格和数量。单规格用青柠底默认选中，多规格按所选规格更新价格，确认后再加购或购买。','底栏保留送礼、客服。加购用青柠绿 #C6F34B，购买用深咖 #2B1D17。按钮高 46 px，文字 16 px，窄屏 14 px。','弹窗白底，商品名 15 px，规格 14 px，小计 21 px。生虾单盒和双盒分别用 18 件、3 件模拟库存，双盒按两盒计价。','加购会扣除购物车已有数量。立即购买先核对规格、数量和小计，可返回修改，再进入模拟支付。','品牌店铺只展示同品牌在售商品，不更改邀请关系。标识 40 px，名称 16 px，数量 13 px，进店按钮 72 × 32 px。','分享页点缩略图或左右滑动切换，点击海报放大。商品名最多两行，底部固定品牌和码区。主图版与场景版只显示售价，简约版不带价格。本机预览码不具备微信跳转能力。','设计任务 · 每款商品准备主图、场景图和无价推荐素材，海报按 2160 × 3840 px 输出。','十零鸡蛋展示示例摘要，正式使用时需关联对应商品的报告原件。']:isMarketPage()?[cardSurface,sourceSpec,'搜索框高 40 px，底色 #F6F6F6，文字 14 px。客服、购物车右侧悬浮，按钮 40 px，图标 22 px，间距 10 px。滚动一屏后显示返回顶部。','分类图 52 px，默认显示四类，点「展开」查看全部八类，分类位于轮播下方，吸顶后保留分类图标和文字。轮播图比例 3∶2，支持滑动和点击跳转。','可切换社员和粉丝查看价格。','卖点用深琥珀色 #AB5200，苹方 12 px，字重 500。','标题预留两行，卖点一行，主价与加购按钮居中对齐，售价在下一行。屏宽小于 360 px 时，主价 18 px，卖点 12 px。',priceSpec,strokeSpec]
 :n===9?[cardSurface,sourceSpec,'分类栏独立吸顶。进入商品区显示平台客服，超过一屏显示返回顶部。商品区、主图底色及页尾统一纯白 #FFFFFF。分类只显示文字。选中项 17 px、字重 600、近黑 #1A1A1A，未选中项 15 px、字重 500、灰色 #666666。切换过渡 180 ms。','主图比例 16∶9，卡片圆角 16 px，间距 12 px。活动条和社员价标签用青柠绿 #C6F34B。','活动条高 32 px，左右留 12 px。深咖色 #2B1D17，苹方 15 px（30 rpx），字重 600。','活动名称靠左，倒计时和开团时间靠右，字号 13 px。','商品名 16 px。卖点用深琥珀色 #AB5200，苹方 13 px，字重 500。','主价 25 px，屏宽小于 360 px 时用 23 px。',priceSpec,strokeSpec,'购买按钮深咖底 #2B1D17，青柠字 #C6F34B。滚到开团区，购物车移至标题旁。']:n===6?['卡片圆角 18 px，左右留白 14 px。目标区用暖米白 #FAF8E9 到浅绿 #EFF7D6。','进度条高 5 px，从 #75A936 渐变至绿框色 #A9D45F。节点直径 11 px，白边 2 px，外圈带柔和彩虹光晕。','中文用苹方，数字优先用 DIN Alternate。单位 11 px，辅助文字 #827C70。']:n===3?['待完成用乳白磨砂，模糊 10 px，白边 1 px。待领取用浅绿底和彩虹光边 2 px。','打卡、饮食、睡眠分别为 58、60、54 px。运动、对话、分享分别为 54、52、56 px。','上下浮动 4 px。达标切换 320 毫秒，光边每 5 秒明暗变化一次。','领取时回弹 180 毫秒，消散 270 毫秒，5 颗星光在 560 毫秒内散开。开启减少动态效果后跳过动画。']:n===4?['最大宽度 240 px。上浮 5 px，淡入 320 毫秒，声波每 4.8 秒轻动一次。']:n===2?['换装确认按钮高 48 px，深咖底 #2C1D17，青柠字 #C8F44D。']:[]
 $('#notes').innerHTML=(details.length?'<h4>样式与动效</h4>'+list(details):'')+(isMarketPage()?'<h4>注意事项</h4>'+list([priceRule,'点击商品进入详情，点右侧加号直接加购。']):notes[n]?'<h4>注意事项</h4>'+list(notes[n]):'')
 const issue=key==='s-order-list'?'已转成福星的彩虹值遇到退款时如何追回？':key==='s-cart'?'运费、优惠和部分退款如何分摊到各子单？':key==='s-product-detail'?'后台如何按商品更新多张海报并生成带小店信息的小程序码？库存变化时如何提示用户重新确认数量？多规格商品切换时，主图和价格由哪些商品字段提供？':n===9?dealTopic:n===6?weightTopic:[dressTopic,dewTopic,talkTopic][n-2]
 $('#jumpIssue').hidden=!issue&&!agendaKeys.includes(key)
 $('#issues').hidden=!issue
 $('#issues').innerHTML=issue?'<b>待确认</b>'+list(issue.match(/[^？]+？/g)):''
}
const extra={
'.v3-recovery-card':[['标题','.v3-recovery-card strong'],['提示','#v3-recovery-home-status'],['连接按钮','#v3-home-band']],
'.v3-diet-visual-card':[['标题','.v3-diet-visual-card strong'],['营养名称','.v3-macro-row span'],['数值','#v3-macro-carb']],
'.v3-grp-tabs':[['选中','.v3-grp-tabs .on'],['未选中','.v3-grp-tabs button:not(.on)'],['商品卡','.dealCard'],['主图','.dealCard .v3-grp-hero'],['商品名','.dealName'],['一句话卖点','.dealCard .v3-grp-sub .s'],['活动条','.dealCard .v3-grp-bar'],['价格标签','.dealPrice .price-label'],['社员价','.dealPrice .mp b'],['售价','.dealPrice .np b'],['操作','.dealPrice button'],['活动时间','.dealCard .v3-grp-bar small']],
'#v3-tabbar':[['选中','#v3-tabbar .on span'],['未选中','#v3-tabbar .tb:not(.on):not(.ai-center) span']],

'.v3-mascot-say':[['提示文字','#v3-mascot-say span'],['声波','#v3-mascot-say i']],
'.v3-mascot-halo':[['换装入口','#dressOpen'],['人物素材','.v3-mascot-halo img']],
'.v3-user-pill':[['换装头像','#dressOpen .faceClip'],['换装文字','#dressOpen small']],
'.v3-home-search':[['搜索文字','.v3-home-search span'],['购物车','.v3-home-cart']],
'.v3-bubble':[['奖励','.v3-bubble[data-step="1"] b'],['任务','.v3-bubble span']],
'.v3-king5':[['图标','.v3-king5 .kic'],['名称','.v3-king5 button span:last-child']],
'.v3-wt-card':[['标题','.v3-wt-card h3'],['体脂秤入口','#v3-home-scale'],['标签','#liteCaption'],['初始体重','#liteStart'],['目标进度','#goalPercent'],['距目标','#liteGap'],['进度条','.liteTrack'],['当前体重','#liteNow'],['体脂率','#liteFat'],['BMI','#liteBMI'],['操作','#liteAction']]
}
function send(){
 let x=entries.find(x=>x.id===key)
 frame.contentWindow.postMessage({uiPick:true,mineKey:!preview&&key.startsWith("mine-")?key.slice(5):null,dealPreview:key===mods[19]?dealPreview:null,weightStage,measurePreview,inspectPage:x.p!==home&&!preview,highlight:selected&&!preview&&!review?.active,talkQuery:key===mods[9],tone,state,scene,background:scene===2?customImage:null,parts:x.p===home&&!preview&&!review?.active?[[x.name,key],...(extra[key]||[])]:null},'*')
}
let followingWeek=false;
addEventListener('message',e=>{
 const id=e.data?.weeklyScreen;
 if(e.source===frame.contentWindow&&id&&id!=='s-weigh'&&id!=='s-scale-history'&&bodyPrevious){
  if(key===bodyPrevious.key){$('#topic').textContent=bodyPrevious.title;$('#weightPanel').hidden=bodyPrevious.hidden;renderNotes()}
  bodyPrevious=null
 }
 if(e.source!==frame.contentWindow||!id)return;
 if(id==='s-home'&&cur===home){followingWeek=false;return}
 if(['s-profile','s-health-weekly','s-trio','s-trio-shop','s-trio-detail','s-diet-list'].includes(id))followingWeek=true;
 else if(!followingWeek)return;
 if(!['s-profile','s-health-weekly','s-diet-list','s-trio','s-trio-detail','s-trio-shop'].includes(id))followingWeek=false;
 const target=allPages.find(p=>p.id===id);
 if(target&&target.id!==key&&(followingWeek||id==='s-home')){
   cur=target;mobilePages.value=id;window.refreshUI(target)
 }
});
frame.addEventListener('load',send)
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow)return
 const id=e.data?.coopReviewReady
 if(id&&coopIds.has(id)&&id===cur.id){send();review?.send();return}
 if(e.data?.weeklyScreen===cur.id&&coopFrameId===cur.id&&!review?.active)send()
})
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow||!Array.isArray(e.data?.uiSpecs))return
 if(review?.active||preview||key.startsWith('mine-')&&e.data.mineName!==key.slice(5))return
 const spec=$('#spec')
 spec.replaceChildren()
 const rows=e.data.uiSpecs
 if(!rows.length)spec.textContent=!mods.includes(key)?'当前页面暂无样式数据。':key===mods[7]?'点击「恢复默认状态」重新显示气泡。':'返回页面后查看参数。'
 for(const [title,size,font,bg,r,family] of [...rows].sort((a,b)=>Number(!!b[2])-Number(!!a[2]))){
  const el=document.createElement('article')
  function row(a,b,paint){
   const line=document.createElement('div'),value=document.createElement('span')
   if(paint&&/^#[0-9A-F]{8}$/i.test(paint))b=paint.slice(0,7)+' · '+Math.round(parseInt(paint.slice(7),16)*100/255)+'% 不透明'
   if(paint){const chip=document.createElement('i');chip.style.background=paint;value.append(chip)}
   value.append(b);line.append(a,value);el.append(line)
  }
  const head=document.createElement('header'),name=document.createElement('strong')
  name.textContent=title;head.append(name,size?size+' px':'');el.append(head)
  if(font){
   const [style,ink]=font.split(' · ')
   if(ink){row(family||'系统字体',style.replace(' / ',' · 字重 '));row('文字',ink,ink)}
   else row('颜色',font,font)
  }
  if(bg&&title!=='任务气泡')row('底色',bg,bg)
  if(title==='任务气泡')row('底色','乳白磨砂 / 浅绿渐变')
  if(r&&r!=='0px')row('样式',r.replace(/#FFFFFFEE/g,'白色').replace(/^0px · /,'').replace(/^(\d+px|\d+%)/,'圆角 $1'))
  spec.append(el)
 }
})
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow||!e.data?.mineSelect||preview)return
 const x=entries.find(y=>y.id==='mine-'+e.data.mineSelect)
 if(x){next=x;window.refreshUI(mineMain.p);send()}
})
function layout(){
 document.body.classList.toggle('clean',preview)
 $('#view').textContent=preview?'返回设计说明':'只看原型'
 fitPhone()
}
window.refreshUI=p=>{
 state=mineView==='user'?'粉丝':'社员'
 review?.reset()
 let x=next||entries.find(x=>x.p===p)
 selected=!!next;next=null
 $('#phone-box').classList.toggle('pageSelected',selected&&p!==home&&!key.startsWith("mine-"))
 if(!x)return
 key=x.id;$('#bandPanel').hidden=key!==mods[15];if(key===mods[15])frame.contentWindow.postMessage({bandQuery:true},'*');$("#dealPanel").hidden=key!==mods[19];paintDeals();$("#talkPanel").hidden=key!==mods[9];$("#dewPanel").hidden=key!==mods[7];$('#sceneMenu').hidden=p!==home;$('#sceneMenu').open=false;$('#weightPanel').hidden=key!==mods[13];$('#agenda').hidden=!agendaKeys.includes(key);colors();entries.forEach(y=>{y.btn.classList.toggle('on',y===x);y.group.open=y.group===x.group})
 $('#crumb').textContent=x.label;$('#topic').textContent=x.name;$('#states').hidden=!isMarketPage()&&key!=='s-product-detail'&&key!=='s-cart'
 $('#states').lastElementChild.hidden=isMarketPage()||key==='s-product-detail'||key==='s-cart'
 const activeState=(isMarketPage()||key==='s-product-detail'||key==='s-cart')&&state==='长昵称'?'社员':state
 document.querySelectorAll('#states button').forEach(b=>b.classList.toggle('on',b.textContent===activeState))
 $('#feedback').open=false;$('#meeting').scrollTop=0
 $('#spec').textContent='正在读取页面…'
 $('#options').hidden=true
 $('#options summary').textContent='身份徽章配色'
 renderNotes()
 if(x===mineMain)$('#notes').innerHTML='<h4>个人中心</h4><p>在左侧选择头像、资产或订单等项目，查看对应位置和交互说明。</p>'
 if(x.rule){
 $('#notes').innerHTML='<h4>'+x.code+' · 交互说明</h4><p>'+x.rule+'</p><p>点击进入「'+x.flow+'」</p><button id="tryMine">演示点击效果</button>'
 const action=$('#tryMine')
 if(['身份徽章','品牌落款','彩虹足迹'].includes(x.name)){
 action.previousElementSibling.remove();action.remove()
 }else{
 if(x.flow===x.name)action.previousElementSibling.remove()
 action.textContent='预览交互'
 action.onclick=()=>frame.contentWindow.postMessage({tryMine:x.name},'*')
 }
 x.btn.scrollIntoView({block:'nearest'})
 }
 load();requestAnimationFrame(layout)
}
$('#view').onclick=()=>{preview=!preview;layout();send();if(!preview)review?.send()}
document.querySelectorAll('#states button').forEach(b=>{b.classList.toggle('on',b.textContent===state);b.onclick=()=>{state=b.textContent;mineView=state==='粉丝'?'user':'member';colors();document.querySelectorAll('#states button').forEach(z=>z.classList.toggle('on',z===b));send();review?.send()}})
review=setupReview({entries,frame,mods,home,getKey:()=>key,load,progress,activate:x=>{if(x)x.btn.click();else entries.forEach(y=>{y.btn.classList.remove('on');y.group.open=false})}})
addEventListener('resize',layout);if(window.menuHash===historyPage.id)goPage(historyPage);if(window.initialProfile)goPage(profilePage);for(const p of recipePages)if(p.id===window.menuHash)goPage(p);if(window.initialTrio)goPage(trioPage);if(window.initialDiary)goPage(diaryPage);window.refreshUI(cur);layout();send()
if(new URLSearchParams(location.search).get('review')==='brand'){
 requestAnimationFrame(()=>review.rows.find(r=>r.id==='asset-0').btn.click())
}
})()