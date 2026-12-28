(()=>{
const q=s=>document.querySelector(s)
const style=document.createElement('style')
style.textContent=`
#s-product-detail .v3-pd-tools button{max-width:38px;max-height:38px}
#s-product-detail #v3-pd-cart i{right:-3px;top:-4px}
#s-market-categories .v3-category-results{padding-bottom:170px}
#v3-category-grid .v3-pcard .ft{padding-right:38px}

#s-home .dealHead{padding-inline:14px}
.shopFloat{position:absolute;z-index:24;display:grid;gap:10px;touch-action:none;user-select:none;transition:opacity .18s;pointer-events:none}
.shopFloat.dim,.v3-pd-tools.dim{opacity:.62}
.shopFloat button[hidden]{display:none!important}
#s-home .shopFloat button,:is(#s-market,#s-market-categories) .shopFloat button,#s-product-detail .v3-pd-tools button{pointer-events:auto;position:relative;inset:auto;display:grid;place-items:center;box-sizing:border-box;background:white;border:1px solid #eee;color:#000;box-shadow:0 2px 8px #0000000d;border-radius:50%;padding:0;width:40px;height:40px}
#s-product-detail .v3-pd-tools button[hidden]{display:none}
#s-product-detail .v3-pd-tools:not(.compact){gap:10px}
#s-home .shopFloat svg,:is(#s-market,#s-market-categories) .shopFloat svg,#s-product-detail .v3-pd-tools button svg{width:22px;height:22px}
.shopFloat .v3-cart-btn i{right:-3px;top:-4px}
.shopFloat button:active{background:#f6f6f6!important}
`
document.head.append(style)
const paths={help:'M4 14v-3a8 8 0 1 1 16 0v5q0 5-7 5h-1 M4 11h2v6H4q-2 0-2-3t2-3 M20 11h-2v6h2q2 0 2-3t-2-3',up:'M4 4h16M12 21V8M5 15l7-7 7 7'}
function control(id,label,type){
 const b=document.createElement('button')
 b.type='button';b.id=id;b.setAttribute('aria-label',label)
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[type]+'"/></svg>'
 return b
}
function fade(sc,rail){
 let timer
 sc.addEventListener('scroll',()=>{rail.classList.add('dim');clearTimeout(timer);timer=setTimeout(()=>rail.classList.remove('dim'),190)},{passive:true})
}
function install(id,home){
 const category=id==='market-categories'
 const page=q('#s-'+id),sc=page.querySelector(home?'.scroll':category?'.v3-category-results':'.v3-mk-right'),rail=document.createElement('div')
 const help=control(id+'Help','联系客服','help'),up=control(id+'Top','返回顶部','up')
 rail.className='shopFloat';rail.append(help)
 rail.append(q(home?'.v3-home-cart':'#'+id+'Cart'))
 rail.append(up);page.append(rail)
 help.onclick=()=>App.confirm('<b>彩虹平台客服</b>请在微信小程序内联系彩虹平台客服。',null,'我知道了','')
 up.onclick=()=>sc.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 let left=false,custom=null,drag=null,block=false,raf
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
 function render(){
  const box=page.getBoundingClientRect()
  if(!box.width||!page.offsetWidth||drag)return
  const scale=box.width/page.offsetWidth,h=page.clientHeight
  const hero=home&&sc.scrollTop<105
  const products=!home||(q('#groupZone').getBoundingClientRect().top-box.top)/scale<h-128
  help.hidden=!products||hero
  up.hidden=hero||sc.scrollTop<sc.clientHeight
  const height=rail.offsetHeight
  const edge=hero?false:left
  let x=edge?12:page.clientWidth-52
  let bottom=h-100-height,min=home?145:Math.max(145,(sc.getBoundingClientRect().top-box.top)/scale+6)
  let y=hero?Math.round((q("#v3-home-search").getBoundingClientRect().top-box.top)/scale-2):clamp(custom??bottom,min,bottom)
  if(!hero&&height){
   if(id==='market')min=Math.max(min,(q('#v3-market-shortcuts').getBoundingClientRect().bottom-box.top)/scale+4)
   const ranges=[]
   for(const b of sc.querySelectorAll(home?'.dealPrice button,.v3-visual-arrow,#liteTrend,#v3-home-scale,#v3-home-band':'.v3-pcard .ft button,.v3-pcard .nm,.v3-pcard .sub')){
    const r=b.getBoundingClientRect()
    if(!r.width||r.right<box.left+x*scale||r.left>box.left+(x+40)*scale)continue
    ranges.push([(r.top-box.top)/scale-6,(r.bottom-box.top)/scale+6])
   }
   const fits=t=>t>=min&&t<=bottom&&ranges.every(([a,b])=>t+height<=a+.01||t>=b-.01)
   if(!fits(y))y=ranges.flatMap(([a,b])=>[a-height,b]).filter(fits).sort((a,b)=>Math.abs(a-y)-Math.abs(b-y))[0]??y
  }
  rail.style.left=x+'px';rail.style.top=y+'px'
 }
 const schedule=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(render)}
 rail.onpointerdown=e=>{
  block=false
  if(e.button||home&&sc.scrollTop<105)return
  e.target.closest("button").setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,a:rail.offsetLeft,b:rail.offsetTop,scale:page.getBoundingClientRect().width/page.offsetWidth}
 }
 rail.onpointermove=e=>{
  if(!drag)return
  let dx=(e.clientX-drag.x)/drag.scale,dy=(e.clientY-drag.y)/drag.scale
  if(!block&&Math.hypot(dx,dy)<6)return
  block=true;rail.setPointerCapture(e.pointerId)
  rail.style.left=clamp(drag.a+dx,12,page.clientWidth-52)+'px'
  rail.style.top=clamp(drag.b+dy,145,page.clientHeight-100-rail.offsetHeight)+'px'
 }
 function finish(){
  if(!drag)return
  if(block){left=rail.offsetLeft+20<page.clientWidth/2;custom=rail.offsetTop}
  drag=null;render()
 }
 window.addEventListener('pointerup',finish);window.addEventListener('pointercancel',finish)
 rail.addEventListener('click',e=>{if(block&&e.detail){e.stopPropagation();e.preventDefault();block=false}},true)
 sc.addEventListener('scroll',schedule,{passive:true});fade(sc,rail)
 const ro=new ResizeObserver(schedule);ro.observe(page);ro.observe(sc);ro.observe(home?q('#groupZone'):q(category?'#v3-category-grid':'#v3-mk-grid'))
 addEventListener('weightUpdate',schedule);addEventListener('dealUpdate',schedule)
 App.on(page.id,schedule);render()
}
install('home',true);install('market',false);install('market-categories',false)
fade(q('#v3-pd-body'),q('.v3-pd-tools'))
})()
