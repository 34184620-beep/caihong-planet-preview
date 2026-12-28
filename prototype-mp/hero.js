(()=>{
const q=s=>document.querySelector(s),home=q('#s-home')
document.head.insertAdjacentHTML('beforeend',`<style>
#s-home{--scene:url(assets/terrace.png)}
#s-home[data-scene="1"]{--scene:url(assets/window.png)}
#s-home .v3-hero-stage{padding:86px 16px 110px;background:linear-gradient(#ffffffe0 0%,#ffffff61 19%,transparent 33%,transparent 73%,#fff9 93%,#F3F5EF),var(--scene) center center/cover}
#s-home .v3-bubble{backdrop-filter:blur(6px)}
#s-home .profileRow b{font-size:16px}
#s-home .v3-mascot-shadow{background:radial-gradient(ellipse,#5b392565,transparent 70%)}
#s-home .v3-hero-top{padding:0;gap:10px}
#s-home .v3-user-pill{flex:0 0 auto;display:flex;cursor:default}
#s-home .v3-home-search,#s-home .v3-home-cart{width:38px;height:38px;flex:none;display:flex;align-items:center;justify-content:center;background:#fffc;border-radius:20px;color:#2b1d17;padding:0;box-shadow:0 2px 8px #44301408}
#s-home .v3-home-search{margin-left:auto;margin-right:8px;width:clamp(110px,calc(100% - 148px),164px);height:44px;border-radius:22px;box-shadow:none;justify-content:flex-start;padding-left:14px;background:#ffffffd9;color:#666;gap:7px;font:400 14px "PingFang SC",sans-serif}
#s-home .v3-home-search svg{width:17px;height:17px}
#s-home .v3-home-cart{position:absolute;top:465px;right:22px;z-index:23;width:42px;height:42px;border-radius:50%;background:#fffffff2;box-shadow:0 3px 12px #38251524}
#s-home .v3-home-cart i{background:#f04d3c}
#s-home .v3-mascot-say{max-width:calc(100% - 110px)}
#dressOpen:active{opacity:.6}
#s-home .v3-home-search[data-focus-ui]{outline:none!important}
#s-home .v3-stage-arena{height:382px;margin-top:2px}
#s-home .v3-mascot-halo{width:150px;height:310px;margin:9px 0 0;background:none;position:absolute;top:0}
#s-home .v3-mascot-halo img{height:310px;width:auto;max-width:none;flex:none;filter:drop-shadow(0 6px 9px #475e2315)}
#s-home .v3-mascot-halo{touch-action:manipulation}
#s-home .greetingPose{position:absolute;inset:0 -80px;pointer-events:none;background:url(assets/greetings.png) no-repeat;background-size:400% 200%;opacity:0;filter:drop-shadow(0 6px 9px #475e2315)}
#s-home .greetingPose,#s-home .v3-mascot-halo img{transition:opacity 95ms ease-out}
#s-home .greeting .greetingPose{opacity:1}
#s-home .greeting img{opacity:0}
@media(prefers-reduced-motion:reduce){#s-home .greetingPose,#s-home .v3-mascot-halo img{transition:none}}
#s-home .v3-mascot-shadow{position:absolute;top:313px;width:110px;height:17px}
#s-home .v3-mascot-say{position:absolute;bottom:11px;margin:0;font-size:12px;border:none;padding:6px 14px}
#s-home .v3-bubble{
 width:var(--dia);height:var(--dia);padding:0;border:1px solid #fffe;gap:1px;
 background:rgba(249,252,244,.62);backdrop-filter:blur(10px) saturate(.74);-webkit-backdrop-filter:blur(10px) saturate(.74);
 box-shadow:inset 0 1px 5px #fff9,0 4px 13px #24361120;
 animation:dew var(--period) ease-in-out var(--delay) infinite;transition:background-color .28s,box-shadow .28s
}
#s-home .v3-bubble[data-step="1"]{
 background:radial-gradient(ellipse at 48% 51%,#e1ffaafb 5%,#d8fa99cc 43%,#fbffecaf 72%),linear-gradient(140deg,#c8f9ffba,#fff7bda1 55%,#edceffad);
 box-shadow:inset 0 0 7px 2px #fffc,0 0 12px #c6ed7f70,0 3px 9px #5346251f;
}
#s-home .v3-bubble[data-step="1"]:before{
 content:"";position:absolute;inset:-1px;border-radius:50%;pointer-events:none;
 background:conic-gradient(from -20deg,#fff,#a2efff 12%,#fbb5d9 22%,#ffeda2 34%,#fff 40%,#98e5ff 48%,#d6baff 58%,#ffbfc9 67%,#ffed94 77%,#fff 84%,#c7b9ff 94%,#fff);
 padding:2px;-webkit-mask:linear-gradient(white 0 0) content-box,linear-gradient(white 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
 animation:rainShine 5s ease-in-out var(--delay) infinite
}
#s-home .v3-bubble[data-step="1"]:after{
 content:"";position:absolute;inset:1px;border-radius:50%;pointer-events:none;
 background:radial-gradient(ellipse 14% 6% at 49% 10%,white 35%,#fffa 60%,transparent),radial-gradient(ellipse 22% 5% at 52% 94%,#fff,transparent);transform:rotate(-35deg)
}
@keyframes rainShine{0%,100%{opacity:.72}50%{opacity:1}}
#s-home .v3-bubble b{font:700 19px/20px -apple-system,sans-serif;color:#38651E}
#s-home .v3-bubble span{font:500 12px/16px "PingFang SC",sans-serif;color:#405A2D;margin:0}
#s-home .v3-bubble[data-step="2"]{visibility:hidden;pointer-events:none;animation:none}
#s-home .v3-bubble[data-focus-ui]{outline:none!important}
#s-home .v3-b1{left:16%;top:9px}
#s-home .v3-b2{left:0;top:120px}
#s-home .v3-b3{left:13%;top:241px}
#s-home .v3-b4{right:13%;top:31px}
#s-home .v3-b5{right:1%;top:139px}
#s-home .v3-b6{right:15%;top:252px}
#s-home .brandHello{position:absolute;z-index:6;top:10px;left:calc(50% - 140px);background:rgba(255,255,255,.96);color:#191919;text-align:left;white-space:nowrap;font:500 14px/20px "PingFang SC",sans-serif;padding:5px 14px;border:0;border-radius:25px;filter:drop-shadow(0 4px 7px #28353f22);cursor:pointer}
#s-home .brandHello:after{content:"";position:absolute;right:31px;bottom:-9px;width:22px;height:14px;background:white;clip-path:polygon(0 0,65% 0,100% 100%)}
#s-home .v3-mascot-halo{margin:0;top:49px;height:276px}
#s-home .v3-mascot-halo img{height:276px}
#s-home .greetingPose{inset:0 -63px}
#s-home .v3-b1{top:69px;left:10%}
#s-home .v3-b4{top:69px;right:10%}
#s-home .v3-b2,#s-home .v3-b5{top:157px}
#s-home .v3-b3,#s-home .v3-b6{top:246px}
@media(max-width:350px){#s-home .brandHello{left:3%;font-size:13px}#s-home .v3-b1{left:4%}#s-home .v3-b4{right:4%}}
@keyframes dew{0%,100%{translate:0 2px}50%{translate:0 -2px}}
#s-home .spark{position:absolute;z-index:9;width:12px;height:12px;pointer-events:none;filter:drop-shadow(0 0 3px #fff5ad)}
#s-home .spark:before{content:"";position:absolute;inset:0;background:radial-gradient(white 12%,#ffdc71 65%);clip-path:polygon(50% 0,62% 37%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 37%)}
@media(prefers-reduced-motion:reduce){#s-home .v3-bubble,#s-home .v3-bubble[data-step="1"]:before{animation:none;transition:none}}
#s-home .v3-king5{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin:0 6px 8px}
#s-home .v3-king5 button{gap:6px;padding:4px 0;color:#1a1a1a}
#s-home .v3-king5 .kic{height:26px;width:26px;background:none;padding:0;box-shadow:none;color:#000}
#s-home .v3-king5 span:last-child{font:500 13px/18px var(--ui-type);color:inherit;background:none;padding:0}
#wardrobe{position:absolute;inset:0;z-index:1200;color:#2c1d17;background:radial-gradient(ellipse at 50% 32%,#fffef4 6%,transparent 57%),linear-gradient(#fff9e8,#dfeec7 56%,#fcfaf3);display:flex;flex-direction:column;padding-top:43px}
#wardrobe [hidden],#wardrobe[hidden]{display:none}
#wardrobe button{color:inherit;font-size:14px}
#wardrobe header{text-align:center;line-height:44px;font-size:17px;position:relative}
#wardrobe header button{position:absolute;left:10px;width:44px;height:44px;font-size:28px}
#wardrobe .model{position:relative;flex:1;min-height:0;width:100%;background:linear-gradient(#ffffff00,#ffffff66)}
#wardrobe .model:before{content:"";position:absolute;top:calc(50% + min(43%,175px) - 15px);left:29%;width:42%;height:30px;background:radial-gradient(ellipse,#6b73344d,transparent 68%)}
#wardrobe .model img{position:absolute;inset:0;margin:auto;height:86%;max-height:350px;object-fit:contain}
#wardrobe .model.zoom{position:absolute;inset:0;z-index:8;background:#fafbef}
#wardrobe .zoom img{max-height:none}
#wardrobe .model span{position:absolute;right:20px;bottom:18px;border-radius:50%;background:#fffc;padding:9px;display:flex}
#wardrobe article{background:#fffefbf5;border-radius:28px 28px 0 0;padding:20px 22px 34px;box-shadow:0 -8px 32px #59702709}
#wardrobe .types,#wardrobe .sources,#wardrobe .styles{display:flex;justify-content:center;gap:8px}
#wardrobe .types{align-self:center;border-radius:30px;background:#fff9;padding:4px;gap:0}
#wardrobe .types button{padding:6px 22px;border-radius:22px;color:#615d50;font-size:13px}
#wardrobe .types [aria-pressed=true]{background:#34482c;color:white}
#wardrobe .sources{padding:0 16px 16px;gap:12px}
#wardrobe .sources button{background:#ffffffe6;border:1px solid white;border-radius:22px;display:flex;align-items:center;justify-content:center;gap:7px;height:40px;flex:1;font-weight:600}
#wardrobe .sources svg{color:#476629}
#wardrobe .styles{margin:12px 0 16px}
#wardrobe .styles button{position:relative;flex:1;min-width:0;background:#f7f6ef;border:2px solid transparent;border-radius:16px;font-size:12px;padding:5px 0 9px}
#wardrobe .styles button[aria-pressed=true]{border-color:#A9D45F;background:#f3f9e7}
#wardrobe .styles button[aria-pressed=true]:after{content:"✓";position:absolute;right:4px;top:4px;color:white;background:#456823;border-radius:50%;width:16px;line-height:16px}
#wardrobe .styles span{display:block;height:61px;overflow:hidden;margin-bottom:5px}
#wardrobe .styles img{height:196px;max-width:none;margin:auto;display:block}
#wardrobe .styles button:first-child img,#wardrobe .styles button:nth-child(2) img{transform:translateY(-51px)}
#wardrobe .brand{display:flex;justify-content:space-between;align-items:center;font-size:17px}
#wardrobe .brand small{font-size:12px;color:#657453}
#wardrobe .apply{background:#2C1D17;color:#C8F44D;width:100%;height:48px;border-radius:25px;font-size:16px;font-weight:600}
#wardrobe aside{position:absolute;inset:0;background:#24201655;display:flex;align-items:end;z-index:10}
#wardrobe aside article{width:100%;background:white}
#wardrobe p{color:#756e61;font-size:13px;text-align:center;margin:14px 0}
#wardrobe aside img,#wardrobe video{display:block;max-height:36vh;max-width:100%;margin:16px auto;border-radius:16px}
#wardrobe .model{overflow:hidden}
#wardrobe .model img{max-width:100%}
#wardrobe .model.zoom{height:100%}
@media(max-height:710px){#wardrobe{padding-top:16px}#wardrobe article{padding:14px}#wardrobe .styles{margin:8px 0}}
</style>`)
const icon=(path,w=21)=>'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>'
home.append(q('.v3-home-cart'))
const search=q('#v3-home-search')
search.innerHTML=icon('<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>')+'<span>搜索好物</span>'
q('.v3-home-cart span').outerHTML=icon('<path d="M2 3h3l3 12h11l2-9H6"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/>')
const paths=[
 '<path d="M4.5 6.5h3l1.8-3h5.4l1.8 3h3A2.5 2.5 0 0 1 22 9v9a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18V9a2.5 2.5 0 0 1 2.5-2.5Z"/><circle cx="12" cy="13" r="4.1"/>',
 '<circle cx="14.8" cy="12" r="7.6"/><path d="M14.8 4.4V12h7.6M1.5 3v5a2 2 0 0 0 4 0V3M3.5 3v18"/>',
 '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M2.5 7H6m-3.5 5H6m-3.5 5H6M10 8h6m-6 4h6m-6 4h4"/>',
 '<path d="M3 3v17a1 1 0 0 0 1 1h17M8 16v-5m5 5V5m5 11V8"/>'
]
home.querySelectorAll('.v3-king5 .kic').forEach((x,i)=>x.innerHTML=icon(paths[i],26))
q('.v3-user-pill').insertAdjacentHTML('afterbegin','<button id="dressOpen" aria-label="数字人换装"><span class="faceClip"><img alt="" src="assets/home-digital-avatar.png"></span><small><svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20"><path d="M1 6l6-3q3 5 6 0l6 3-2 5-2-1v7H5v-7l-2 1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>换装</small></button>')
const avatar=q('.v3-mascot-halo img')
const asset=i=>'assets/look-'+i+'.svg'
avatar.src=q("#dressOpen img").src=asset(1)
q('#viewport').insertAdjacentHTML('beforeend',`<div id="wardrobe" hidden role="dialog" aria-label="我的形象">
<header><button aria-label="返回">‹</button><b>我的形象</b></header>
<div class="types"><button>男生</button><button>女生</button></div>
<button class="model" aria-label="放大或缩小预览"><img alt="我的数字分身"><span>${icon('<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',16)}</span></button>
<div class="sources"><button>${icon(paths[0],19)}拍照</button><button>${icon('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m4 18 5-5 3 3 4-5 5 6"/>',19)}从相册选择</button></div>
<article><div class="brand"><b>我的穿搭</b><small>彩虹星球合作社</small></div>
<div class="styles">${['基础款','彩虹卫衣','不戴帽','彩虹帽子'].map(n=>'<button><span><img alt=""></span>'+n+'</button>').join('')}</div>
<button class="apply">使用该形象</button></article>
<aside hidden><article><div class="brand"><b>我的照片</b><button>取消</button></div><video autoplay playsinline muted hidden></video><img hidden alt="照片预览"><p role="status"></p><input type="file" hidden accept="image/*"><button class="apply" hidden></button></article></aside></div>`)
const panel=q('#wardrobe'),model=q('#wardrobe .model'),sheet=q('#wardrobe aside'),file=sheet.querySelector('input'),preview=sheet.querySelector('img'),action=sheet.querySelector('.apply'),video=sheet.querySelector('video'),note=sheet.querySelector('p')
let chosen=1,draft=1,timer,request=0
const mascot=avatar.parentElement
const greeting=document.createElement('span')
greeting.className='greetingPose'
greeting.setAttribute('aria-hidden','true')
mascot.append(greeting)
const poses=new Image()
poses.src='assets/greetings.png'
let endGreeting,waiting=false
function rest(){
 clearTimeout(endGreeting)
 waiting=false
 mascot.classList.remove('greeting')
}
const hello=document.createElement('button')
hello.className='brandHello'
hello.innerHTML='在彩虹星球，<br>把自己重新养一遍'
hello.setAttribute('aria-label','在彩虹星球，把自己重新养一遍。进入小彩虹 AI 对话')
hello.onclick=()=>App.go('s-ai-chat')
mascot.before(hello)
async function greet(duration=1600){
 if(waiting||mascot.classList.contains('greeting'))return
 waiting=true
 try{await poses.decode()}catch{rest();return}
 if(!waiting||!home.classList.contains('active')||!panel.hidden){rest();return}
 waiting=false
 greeting.style.backgroundPosition=(chosen%4*100/3)+'% '+(chosen>3?100:0)+'%'
 mascot.classList.add('greeting')
 endGreeting=setTimeout(rest,duration)
}
mascot.onclick=()=>greet()
mascot.onkeydown=e=>{
 if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)greet()}
}
let wasActive=false
function onHome(){
 const active=home.classList.contains('active')
 if(active&&!wasActive)greet(6000)
 if(!active)rest()
 wasActive=active
}
new MutationObserver(onHome).observe(home,{attributes:true,attributeFilter:['class']})
onHome()
function show(i){
 draft=i
 model.querySelector('img').src=asset(i)
 panel.querySelectorAll('.types button').forEach((b,n)=>{
  b.setAttribute('aria-pressed',n===i>>2)
  b.onclick=()=>show((draft&3)+4*n)
 })
 panel.querySelectorAll('.styles button').forEach((b,n)=>{
  const mask=n<2?1:2,next=(i&~mask)|((n%2)*mask)
  b.setAttribute('aria-pressed',next===i)
  b.querySelector('img').src=asset(next)
  b.onclick=()=>show(next)
 })
}
function stop(){video.srcObject?.getTracks().forEach(t=>t.stop());video.srcObject=null;video.hidden=true}
function dismiss(){request++;clearTimeout(timer);stop();sheet.hidden=true;if(preview.src)URL.revokeObjectURL(preview.src);preview.removeAttribute('src');action.hidden=preview.hidden=true;file.value=''}
function close(){dismiss();model.classList.remove('zoom');panel.hidden=true}
q('#dressOpen').onclick=()=>{rest();show(chosen);panel.hidden=false}
model.onclick=()=>model.classList.toggle('zoom')
q('#wardrobe header button').onclick=close
q('#wardrobe > article .apply').onclick=()=>{chosen=draft;avatar.src=q('#dressOpen img').src=asset(chosen);close()}
sheet.querySelector('button').onclick=dismiss
function button(label,fn){action.hidden=false;action.textContent=label;action.onclick=fn}
function photo(url){
 stop();sheet.hidden=preview.hidden=false;preview.src=url
 note.textContent='请确认照片清晰，正面仅有一人'
 button('生成形象',()=>{action.hidden=true;note.textContent='正在生成…';timer=setTimeout(()=>{note.textContent='当前为试穿示例，照片仅在本机预览';button('查看穿搭',dismiss)},1100)})
}
const [camera,album]=panel.querySelectorAll('.sources button')
album.onclick=()=>{dismiss();file.removeAttribute('capture');file.click()}
file.onchange=()=>{if(file.files[0])photo(URL.createObjectURL(file.files[0]))}
camera.onclick=async()=>{
 dismiss()
 if(/Android|iPhone|iPad/i.test(navigator.userAgent)){file.setAttribute('capture','user');file.click();return}
 const id=request
 sheet.hidden=false;note.textContent='正在打开相机…'
 try{
 const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false})
 if(id!==request){stream.getTracks().forEach(t=>t.stop());return}
 video.hidden=false;video.srcObject=stream;note.textContent='请正对镜头，保持光线充足'
 button('拍摄',()=>{if(!video.videoWidth)return;const c=document.createElement('canvas');c.width=video.videoWidth;c.height=video.videoHeight;c.getContext('2d').drawImage(video,0,0);photo(c.toDataURL())})
 }catch{if(id===request){stop();note.textContent='无法打开相机，请检查相机权限或选择照片';button('从相册选择',album.onclick)}}
}
addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){if(!sheet.hidden)dismiss();else if(model.classList.contains('zoom'))model.classList.remove('zoom');else close()}})
addEventListener('message',e=>{if(e.source===parent&&e.data?.uiPick){home.dataset.scene=e.data.scene||0
const img=e.data.background
if(typeof img==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+/=]+$/.test(img))home.style.setProperty('--scene','url("'+img+'")')
else home.style.removeProperty('--scene')}})
})()
;(()=>{
 const arena=document.querySelector('#v3-bubble-arena'),say=arena.querySelector('.v3-mascot-say')
 const bubbles=[...arena.querySelectorAll('.v3-bubble')]
 const names=bubbles.map(b=>b.querySelector('span').textContent)
 const routes=['','s-diet-add','s-sleep-month','s-sport','s-ai-chat','s-task-center']
 const shapes=['M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4M17 3v4M3 10h18M8 15l3 3 5-5','M5 3v7h6V3M8 3v18M18 21V3q-6 6-3 11h3','M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12ZM17 3v6m-3-3h6','M2 13h5l3-9 4 16 3-7h5','M3 4h18v13H9l-6 4Z M8 9h8M8 13h5','M14 4l7 6-7 6v-4Q6 12 3 20 3 8 14 8Z']
 const modes={reward:[2,1,0,1,0,1],mix:[0,1,0,1,0,1],todo:[0,0,0,0,0,0],ready:[1,1,1,1,1,1],claimed:[2,1,0,2,0,1],done:[2,2,2,2,2,2],last:[1,2,2,2,2,2]}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let steps,epoch=0,replay
 say.setAttribute('aria-live','polite')
 const prompts=[
  ['日常问候','早安！昨晚睡得好吗？','清晨首次打开首页','小彩虹 AI 对话','s-ai-chat'],
  ['主动邀请','今天想聊点什么？','没有更优先的提醒时','小彩虹 AI 对话','s-ai-chat'],
  ['健康提醒','你的健康周报出来啦！','新周报已生成且未读','健康周报','s-health-weekly'],
  ['饮食提醒','晚餐吃什么？我帮你搭配','临近晚餐，还没确定吃什么','下一餐怎么搭','s-next-meal'],
  ['奖励到账','打卡能量 +1，已到账','领取成功后显示 3 秒','今日能量记录','energy'],
  ['全部完成','今天的任务全部完成啦！','六项任务奖励全部领取','今日任务清单','complete'],
  ['打卡成功','打卡成功，点 +1 领取','打卡后显示 3 秒','领取打卡能量','claim']
 ]
 document.head.insertAdjacentHTML('beforeend',`<style>
 #s-home #v3-mascot-say{display:flex;align-items:center;justify-content:center;gap:10px;box-sizing:border-box;height:38px;max-width:min(240px,calc(100% - 94px));padding:0 15px;color:#2B1D17;font:500 13px/18px "PingFang SC",sans-serif;background:#ffffffeb;border:1px solid #ffffffbd;border-radius:19px;box-shadow:0 4px 14px #59441b14;bottom:10px;outline-offset:3px}
 #s-home #v3-mascot-say:before{content:"";position:absolute;top:-7px;left:calc(50% - 7px);width:14px;height:7px;background:#ffffffeb;clip-path:polygon(50% 0,100% 100%,0 100%)}
 @media(max-width:350px){#s-home #v3-mascot-say{padding:0 10px;gap:6px}}
 #v3-mascot-say span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #v3-mascot-say i{display:flex;align-items:center;gap:2px;height:18px;flex:none}
 #v3-mascot-say u{width:3px;background:#608D28;height:7px;border-radius:4px;animation:rainTalk 4.8s ease-in-out infinite}
 #v3-mascot-say u:nth-child(2){height:16px;animation-delay:.12s;background:#8DB941}
 #v3-mascot-say u:nth-child(3){height:11px;animation-delay:.24s}
 #v3-mascot-say u:last-child{height:6px;animation-delay:.36s}
 @keyframes rainTalk{0%,24%,100%{transform:scaleY(1)}6%,18%{transform:scaleY(.42)}12%{transform:scaleY(1.18)}}
 @media(prefers-reduced-motion:reduce){#v3-mascot-say u{animation:none}}
 #talkSheet{position:absolute;inset:0;background:#1f291d55;z-index:1199;align-items:end;display:flex}
 #talkSheet[hidden]{display:none}
 #talkSheet article{background:#fff;width:100%;padding:24px 22px 38px;border-radius:26px 26px 0 0;color:#2B1D17}
 #talkSheet button{float:right;color:#456823;font-size:14px}
 #talkSheet h3{font-size:18px;margin:0 0 18px}
 #talkSheet p{padding:12px 14px;background:#f2f8e6;border-radius:14px;margin:0 0 8px;color:#456823;font-size:14px}
 #talkSheet section{display:flex;justify-content:space-between;padding:14px 4px;border-bottom:1px solid #edf0e8;font-size:15px}
 #talkSheet strong{color:#456823}
 </style>`)
 const sheet=document.createElement('div')
 sheet.id='talkSheet';sheet.hidden=true;sheet.setAttribute('role','dialog')
 document.querySelector('#viewport').append(sheet)
 sheet.onclick=e=>{if(e.target===sheet||e.target.closest('button'))sheet.hidden=true}
 addEventListener('keydown',e=>{if(e.key==='Escape')sheet.hidden=true})
 let current=1,base=1,restore
 function display(n){
  clearTimeout(restore);current=n
  const [,label,,target]=prompts[n]
  say.innerHTML='<span>'+label+'</span><i aria-hidden="true"><u></u><u></u><u></u><u></u></i>'
  say.setAttribute('aria-label',label+' · '+target)
  if(!reduced.matches)say.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'ease-out'})
  parent.postMessage({talkInfo:prompts[n],talkIndex:n},'*')
  dispatchEvent(new Event('talkUpdate'))
  if(n===4||n===6)restore=setTimeout(()=>display(base),3000)
 }
 say.setAttribute('role','button');say.tabIndex=0
 say.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();say.click()}}
 say.onclick=()=>{
  const route=prompts[current][4]
  if(route==='claim'){tap(0);return}
  if(route.startsWith('s-')){App.go(route);return}
  const done=steps.filter(x=>x===2).length,all=route==='complete'
  sheet.innerHTML='<article><button>关闭</button><h3>'+prompts[current][3]+'</h3><p>今日已领取 '+done+' 份打卡能量</p>'+names.map((name,i)=>steps[i]===2?'<section>'+name+'<strong>'+(all?'已完成':'能量 +1')+'</strong></section>':'').join('')+'</article>'
  sheet.hidden=false
 }
 addEventListener('message',e=>{
  if(e.source!==parent)return
  if(e.data?.talkQuery)parent.postMessage({talkInfo:prompts[current],talkIndex:current},'*')
  const n=e.data?.talkSelect
  if(!Number.isInteger(n)||n<0||n>5)return
  sheet.hidden=true
  if(!document.querySelector('#s-home.active'))App.go('s-home')
  reset(n===5?'done':n===4?'reward':'mix',n)
  document.querySelector('#s-home .scroll')?.scrollTo(0,0)
 })
 function update(n){
  const done=steps.filter(x=>x===2).length,ready=steps.filter(x=>x===1).length
  display(done===6?5:n)
  dispatchEvent(new Event('dewUpdate'))
  parent.postMessage({dewCounts:[6-done-ready,ready,done]},'*')
 }
 function draw(i){
  const b=bubbles[i],s=steps[i]
  b.dataset.step=s;b.disabled=s===2
  b.setAttribute('aria-label',names[i]+'，'+['待完成','领取 1 份能量','已领取'][s])
  b.querySelector('b').innerHTML=s?'+1':'<svg width="18" height="18" style="display:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[i]+'"/></svg>'
 }
 function reset(mode,n=1){
  sheet.hidden=true;base=n<4?n:n===4?base:1
  epoch++;clearTimeout(replay);arena.querySelectorAll('.spark').forEach(x=>x.remove())
  steps=modes[mode].slice()
  bubbles.forEach((b,i)=>{b.getAnimations().filter(a=>!a.animationName).forEach(a=>a.cancel());draw(i)})
  update(n)
 }
 async function tap(i){
  const b=bubbles[i],id=epoch
  if(b.disabled)return
  b.disabled=true
  if(!reduced.matches)await b.animate([{scale:1},{scale:.88},{scale:1.07},{scale:1}],180).finished.catch(()=>{})
  if(id!==epoch)return
  if(!steps[i]){
   if(i){b.disabled=false;App.go(routes[i]);return}
   steps[i]=1;draw(i);update(6)
   if(!reduced.matches)b.animate([{scale:.92,opacity:.7},{scale:1.06},{scale:1}],320)
   return
  }
  if(!reduced.matches){
   const r=b.getBoundingClientRect(),area=arena.getBoundingClientRect()
   for(let j=0;j<5;j++){
    const dot=document.createElement('i'),angle=(j*2/5-.39)*Math.PI
    dot.className='spark';dot.style.left=r.left-area.left+r.width/2-6+'px';dot.style.top=r.top-area.top+r.height/2-6+'px'
    arena.append(dot)
    const position=(d,k)=>'translate('+Math.cos(angle)*d+'px,'+Math.sin(angle)*d+'px) scale('+k+')'
    dot.animate([{transform:position(16,.25),opacity:0},{transform:position(33,j%2?.82:1.25),opacity:1,offset:.35},{transform:position(48,.1),opacity:0}],{duration:560,easing:'ease-out'}).onfinish=()=>dot.remove()
   }
   await b.animate([{scale:1,opacity:1},{scale:1.1,opacity:.9},{scale:.2,opacity:0}],{duration:270,fill:'forwards'}).finished.catch(()=>{})
  }
  if(id!==epoch)return
  steps[i]=2;draw(i);update(4)
  if(current===5)App.mpToast('打卡能量 +1','success',950)
 }
 bubbles.forEach((b,i)=>{
  b.style.setProperty('--dia',[58,60,54,54,52,56][i]+'px')
  b.style.setProperty('--period',3.2+i*.24+'s')
  b.style.setProperty('--delay',-i*.71+'s')
  b.onclick=()=>tap(i)
 })
 reset('mix')
 addEventListener('message',e=>{
  if(e.source!==parent||!Object.hasOwn(modes,e.data?.dewMode))return
  if(!document.querySelector('#s-home.active'))App.go('s-home')
  reset(e.data.dewMode)
  if(e.data.dewMode==='last')replay=setTimeout(()=>tap(0),650)
 })
})()
