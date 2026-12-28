(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
#s-home .v3-user-pill{background:none;box-shadow:none;backdrop-filter:none;padding:0;flex:1;gap:9px;min-height:44px;border-radius:0;outline:none!important}
#dressOpen{position:relative;flex:none;width:54px;height:48px;padding:0;margin-left:4px;border:0;background:transparent;cursor:pointer}
#dressOpen .faceClip{position:absolute;left:0;top:-8px;box-sizing:border-box;width:54px;height:54px;border:2px solid white;background:#fff9d9;overflow:hidden;border-radius:50%}
#dressOpen .faceClip img{position:absolute;width:150%;height:auto;max-width:none;left:-25%;top:0;border:0}
#dressOpen small{position:absolute;left:4px;top:37px;display:flex;width:46px;height:18px;gap:2px;justify-content:center;align-items:center;white-space:nowrap;background:#000;color:#C6F34B;border-radius:9px;font:600 11px/16px "PingFang SC",sans-serif}
</style>`)
const q=s=>document.querySelector(s)
let role,focus


const viewport=q('#viewport'),scrollArea=q('#s-home .scroll')
const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg')
overlay.id='reviewFocus'
overlay.setAttribute('aria-hidden','true')
overlay.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1100;overflow:hidden'
viewport.append(overlay)
const related={'.v3-home-search':'.v3-home-cart','.v3-mascot-halo':'#dressOpen'}
overlay.innerHTML='<defs><filter id="softEdge" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5"/></filter><mask id="focusCut" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><rect width="100%" height="100%" fill="white"/><g fill="black" filter="url(#softEdge)"></g></mask></defs><rect width="100%" height="100%" fill="#10241d" mask="url(#focusCut)"/>'
overlay.style.opacity=0
const holes=overlay.querySelector('g'),homeScreen=q('#s-home')
let raf=0,reviewSelected=false,prev='',fade
function clearFocus(){
 fade?.cancel();overlay.style.opacity=0;prev='';holes.replaceChildren()
}
function highlight(){
 raf=0
 const key=focus?.[0]?.[1]
 if(!key||!homeScreen.classList.contains('active')||!reviewSelected){clearFocus();return}
 if(homeScreen.getAnimations().some(a=>a.playState==='running'&&['enterR','enterL'].includes(a.animationName))){
  clearFocus();queueFocus();return
 }
 const root=overlay.getBoundingClientRect()
 if(!root.width||!root.height){clearFocus();return}
 const sx=overlay.clientWidth/root.width,sy=overlay.clientHeight/root.height
 const boxes=[]
 function box(nodes,round=false){
  const rs=nodes.filter(n=>n&&n.offsetWidth&&getComputedStyle(n).visibility==='visible').map(n=>n.getBoundingClientRect())
  if(!rs.length)return
  const x=(Math.min(...rs.map(r=>r.left))-root.left)*sx-7
  const y=(Math.min(...rs.map(r=>r.top))-root.top)*sy-7
  const w=(Math.max(...rs.map(r=>r.right))-root.left)*sx+7-x
  const h=(Math.max(...rs.map(r=>r.bottom))-root.top)*sy+7-y
  if(x+w<0||y+h<0||x>overlay.clientWidth||y>overlay.clientHeight)return
  boxes.push([x,y,w,h,round?Math.min(w,h)/2:21])
 }
 if(key==='.v3-bubble')homeScreen.querySelectorAll(key).forEach(b=>box([b],true))
 else if(key==='.v3-grp-tabs')box([q('#groupZone')])
 else if(key==='.v3-user-pill')box([q('#dressOpen')])
 else{
  box([q(key)],key==='.v3-home-search'||key==='.v3-mascot-say')
  if(related[key])box([q(related[key])],true)
 }
 if(!boxes.length){clearFocus();return}
 while(holes.childElementCount>boxes.length)holes.lastChild.remove()
 boxes.forEach((values,i)=>{
  let r=holes.children[i]
  if(!r){r=document.createElementNS(overlay.namespaceURI,'rect');holes.append(r)}
  ;['x','y','width','height','rx'].forEach((attr,k)=>{
   const v=String(Math.round(values[k]*2)/2)
   if(r.getAttribute(attr)!==v)r.setAttribute(attr,v)
  })
 })
 if(prev!==key){
  prev=key;fade?.cancel();overlay.style.opacity=.32
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)fade=overlay.animate([{opacity:0},{opacity:.46,offset:.32},{opacity:.32}],650)
 }
 if(['.v3-bubble','.v3-mascot-halo','.v3-mascot-say'].includes(key)&&!matchMedia('(prefers-reduced-motion: reduce)').matches)queueFocus()
}
function queueFocus(){if(!raf)raf=requestAnimationFrame(highlight)}
function locate(){
 const key=focus?.[0]?.[1],node=key&&q(key==='.v3-grp-tabs'?'#groupZone':key)
 q('#groupZone').style.minHeight=key==='.v3-grp-tabs'&&reviewSelected?Math.max(350,scrollArea.clientHeight-200)+'px':''
 if(node&&reviewSelected&&scrollArea&&q('#s-home.active')){
  const low=['.v3-wt-card','.v3-recovery-card','.v3-diet-visual-card','.v3-grp-tabs'].includes(key)
  scrollArea.scrollTop=low?scrollArea.scrollTop+node.getBoundingClientRect().top-scrollArea.getBoundingClientRect().top-140:0
 }
 clearFocus();queueFocus()
}
scrollArea?.addEventListener('scroll',queueFocus,{passive:true})
addEventListener('resize',queueFocus)
const observeSize=new ResizeObserver(queueFocus)
observeSize.observe(viewport)
homeScreen.querySelectorAll('.v3-hero-top,.v3-user-pill,.v3-stage-arena,.v3-mascot-say,.v3-king5,.v3-sheet-zone,.v3-wt-card,.v3-home-health-summary,.v3-grp-tabs').forEach(el=>observeSize.observe(el))
homeScreen.addEventListener('animationend',queueFocus)
homeScreen.addEventListener('transitionend',queueFocus)
homeScreen.addEventListener('load',queueFocus,true)

function measure(){
 queueFocus()
 if(!focus)return
 if(!q('#s-home.active')){parent.postMessage({uiSpecs:[]},'*');return}
 let specs=[]
 for(let [name,sel] of focus){
 let x=q(sel);if(sel===".v3-grp-tabs")name="分类栏";if(!x||!x.offsetWidth||getComputedStyle(x).visibility==='hidden')continue
 let c=getComputedStyle(x),color=v=>v.replace(/^rgba?\((.*)\)$/,(m,a)=>'#'+a.split(',').map((n,i)=>Math.round(i===3?+n*255:+n).toString(16).padStart(2,'0')).join('').toUpperCase())
 specs.push([name,x.offsetWidth+' × '+x.offsetHeight, x.textContent.trim()&&x.childElementCount===0?c.fontSize+' / '+c.fontWeight+' · '+color(c.color):'',c.backgroundColor==='rgba(0, 0, 0, 0)'?'':color(c.backgroundColor),c.borderRadius+(c.borderTopWidth!=='0px'?' · 描边 '+c.borderTopWidth+' '+color(c.borderTopColor):'')+(c.gap!=='normal'?' · 间距 '+c.gap:''),c.fontFamily.split(',')[0].replaceAll('"','').replace('PingFang SC','苹方').replace('-apple-system','系统字体')])
 }
 parent.postMessage({uiSpecs:specs},'*')
}
addEventListener('talkUpdate',()=>{if(focus?.[0]?.[1]==='.v3-mascot-say')requestAnimationFrame(measure)})
addEventListener('dealUpdate',()=>{if(focus?.[0]?.[1]==='.v3-grp-tabs')requestAnimationFrame(measure)})
addEventListener('weightUpdate',()=>{if(focus?.[0]?.[1]==='.v3-wt-card')requestAnimationFrame(measure)})
addEventListener('dewUpdate',()=>{if(focus?.[0]?.[1]==='.v3-bubble')requestAnimationFrame(measure)})
new MutationObserver(measure).observe(q('#s-home'),{attributes:true,attributeFilter:['class']})
addEventListener('message',e=>{
 if(e.source!==parent||!e.data?.uiPick)return
 document.body.dataset.tone=e.data.tone||0;focus=e.data.parts;reviewSelected=!!e.data.highlight;requestAnimationFrame(locate)
 if(q('#s-home.active,#s-market.active,#s-cart.active,#s-market-categories.active,#s-product-detail.active')){
 const r=e.data.state||'社员'
 if(role!==r){role=r;App.setRole(r==='粉丝'?'user':'member')
 window.homeProfileName=r==='长昵称'?'彩虹用户6820':r==='粉丝'?'小林':'张波'
 }
 }
 requestAnimationFrame(measure)
})
})()
;(()=>{
 if(parent===window)return
 let enabled=false,raf
 const ink=v=>v.replace(/^rgba?\((.*)\)$/,(m,a)=>'#'+a.split(',').map((n,i)=>Math.round(i===3?255*n:+n).toString(16).padStart(2,'0')).join('').toUpperCase())
 function read(){
  if(!enabled)return
  const root=document.querySelector('.screen.active,#phone #screen,main article')||document.body
  const specs=[],used=new Set()
  const fields=root.matches('#s-market,#s-market-categories')
    ? [['商品名称','.v3-pcard .nm'],['一句话卖点','.v3-pcard .sub'],['价格标签','.v3-pcard .price-label'],['社员价','.v3-pcard .mp b'],['售价','.v3-pcard .np b'],['加购','.v3-pcard .add']]
    : [['页面标题','.nav-bar .title,#nav b,main header b,#nav,main header'],['标题','h1,h2,h3,strong,b'],['正文','p,span,label'],['按钮','button'],['辅助文字','small,.sub,.desc']]
  for(const [label,selector] of fields){
   const node=[...(label==='页面标题'?document:root).querySelectorAll(selector)].find(x=>x.offsetWidth&&x.offsetHeight&&(/[一-龥]/.test(x.textContent)||x.closest('.v3-dp,.v3-pcard .add'))&&!used.has(x)&&x.childElementCount<5)
   if(!node)continue
   used.add(node)
   const c=getComputedStyle(node)
   specs.push([label,node.offsetWidth+' × '+node.offsetHeight,c.fontSize+' / '+c.fontWeight+' · '+ink(c.color),c.backgroundColor==='rgba(0, 0, 0, 0)'?'':ink(c.backgroundColor),c.borderRadius,c.fontFamily.split(',')[0].replaceAll('"','').replace(/^-apple-system$/,'系统字体').replace('PingFang SC','苹方')])
  }
  parent.postMessage({uiSpecs:specs},'*')
 }
 const watch=new MutationObserver(()=>{if(enabled){cancelAnimationFrame(raf);raf=requestAnimationFrame(read)}})
 addEventListener('message',e=>{
  if(e.source!==parent||!e.data?.uiPick)return
  enabled=!!e.data.inspectPage;watch.disconnect()
  if(enabled){watch.observe(document.body,{childList:true,subtree:true,attributeFilter:['class']});requestAnimationFrame(read)}
 })
})()
