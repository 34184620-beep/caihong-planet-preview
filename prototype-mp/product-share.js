(()=>{
const $=id=>document.getElementById(id)
const host=document.createElement('div')
host.id='productPoster';host.hidden=true
host.innerHTML=`<header><button id="v3-pd-share-close" aria-label="返回商品详情">‹</button>分享商品</header>
<div class="stage"><button id="prevPoster" aria-label="上一张">‹</button><canvas width="2160" height="3840" id="productPaper" role="button" tabindex="0" aria-label="放大商品海报"></canvas><button id="nextPoster" aria-label="下一张">›</button></div>
<nav>${['商品主图','商品场景','简约推荐'].map(n=>'<button aria-label="'+n+'"><canvas width="108" height="192"></canvas></button>').join('')}</nav>
<footer><button id="saveProduct">保存商品海报</button><div id="posterActions"></div></footer>
<div id="posterTip" hidden><article><strong></strong><p></p><input id="v3-pd-share-link" readonly hidden><button id="posterOK"></button><button id="posterCancel">取消</button></article></div>`
$('s-product-detail').append(host)
const c=$('productPaper'),tip=$('posterTip'),url=$('v3-pd-share-link'),save=$('saveProduct')
const dots=[...host.querySelectorAll('nav button')]
let product,index=0,seq=0,start,owner,load
function resources(){
 return load||=Promise.all(['mini-code.js','poster-images.js'].map(src=>new Promise((ok,fail)=>{let s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=fail;document.head.append(s)})))
}
window.loadPosterAssets=resources
function message(title,body,label,action,link=false){
 tip.hidden=false;tip.querySelector('strong').textContent=title;tip.querySelector('p').textContent=body;url.hidden=!link
 $('posterOK').textContent=label;$('posterOK').onclick=()=>{tip.hidden=true;action()}
}
$('posterCancel').onclick=()=>tip.hidden=true
function close(){host.hidden=true;tip.hidden=true;host.classList.remove('zoomed');seq++;$('v3-pd-share').focus()}
$('v3-pd-share-close').onclick=()=>host.classList.contains('zoomed')?zoom():close()
function zoom(){host.classList.toggle('zoomed')}
function download(){
 if(save.disabled)return
 const filename=product.name+'-'+(index+1)+'.jpg'
 c.toBlob(blob=>{if(!blob)return;const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},'image/jpeg',.95)
}
save.onclick=download
const paths=['M4 12a8 8 0 1 1 16 0 8 8 0 1 1-16 0M4 12h5l3-8m8 8h-5l-3 8M6 7l4 6 8 4M18 7l-4 6-8 4','M10 14a4.5 4.5 0 0 0 6.4 0l4-4A4.5 4.5 0 0 0 14 4l-2 2M14 10a4.5 4.5 0 0 0-6.4 0l-4 4A4.5 4.5 0 0 0 10 20l2-2','M4 15l-1 4 5-2q10 1 10-7C18 1 1 1 1 10q0 3 3 5M11 18q3 3 7 2l4 2-1-4q4-5-1-8']
const actions=[
 ()=>message('分享到朋友圈','保存当前海报后，打开微信朋友圈，选择这张图片发布。','保存当前海报',download),
 ()=>message('复制链接',location.protocol==='file:'?'本机预览链接仅在当前设备可用。':'打开链接查看这款商品。','复制链接',async()=>{try{await navigator.clipboard.writeText(url.value);App.mpToast('链接已复制','success',1100)}catch{tip.hidden=false;url.select();tip.querySelector('p').textContent='请手动复制下方链接。'}},true),
 ()=>{message('分享好友',product.name+' · '+(product.cardPitch||'查看商品详情'),'预览好友打开的商品',()=>window.open(url.value.replace('#','&preview=user#'),'_blank','noopener'));const pic=document.createElement('img');pic.style='width:78px;height:78px;object-fit:contain;display:block;margin-bottom:10px';pic.src=document.querySelector('#v3-pd-body .v3-pd-hero img')?.src||'assets/logo-bird.png';tip.querySelector('p').prepend(pic)}]
;['分享到朋友圈','复制链接','分享好友'].forEach((n,i)=>{let b=document.createElement('button');b.id=['posterMoments','v3-pd-share-copy','posterFriend'][i];b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'+n;b.onclick=actions[i];$('posterActions').append(b)})
async function draw(i,thumb=false){
 const k=(i+3)%3,p=product,t=thumb?seq:++seq
 const ctx=thumb?dots[k].firstChild.getContext('2d'):c.getContext('2d')
 if(!thumb){
 index=k
 dots.forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
 save.disabled=true;c.style.opacity='.3'}
 try{
 await resources()
 const pics=window.posterImages
 const base='assets/product-main/'+p.p+'.webp',scene='assets/home-cover/'+p.p+'.webp',alt='assets/product-gallery/'+p.p+'/02.webp'
 const main=pics[base]||pics['assets/prod-'+p.p+'.jpg']
 const im=new Image();im.src=(k===1&&(pics[scene]||pics[alt]))||main||pics['assets/market-category-photos.jpg'];await im.decode()
 if(t!==seq)return
 const ink=['#2B1D17','#173e2b','#2B1D17'][k],bg=['#fff','#173e2b','#faf6ed'][k],fg=k===1?'#fff':ink
 const scale=thumb ? 0.1 : 2;ctx.setTransform(scale,0,0,scale,0,0)
 function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 rect(0,0,1080,1920,bg)
 let sx=0,sy=0,sw=im.width,sh=im.height
 if(!main&&!pics[scene]&&!pics[alt]){let ix=['demo-grain','demo-produce','demo-bakery','demo-drinks','demo-beauty','demo-lifestyle'].indexOf(p.p);ix=[3,1,4,5,6,7][ix]||0;sw/=4;sh/=2;sx=sw*(ix%4);sy=sh*Math.floor(ix/4)}
 function type(size,w){ctx.font=w+' '+size+'px "PingFang SC","Microsoft YaHei",sans-serif'}
 function txt(str,x,y,size,color=fg,w=600,max=950,lines=1){
  let rows
  do{
   type(size,w);rows=['']
   for(const a of String(str)){
    if(ctx.measureText(rows.at(-1)+a).width>max)rows.push('')
    rows[rows.length-1]+=a
   }
   if(size<=32||rows.length<=lines&&(rows.length===1||rows.at(-1).length>=4))break
   size-=2
  }while(true)
  if(rows.length>lines)rows[lines-1]=rows[lines-1].slice(0,-1)+'…'
  ctx.fillStyle=color;rows.slice(0,lines).forEach((row,j)=>ctx.fillText(row,x,y+j*size*1.21))
  return y+(Math.min(lines,rows.length)-1)*size*1.21
 }
 function photo(x,y,w,h,r){
  ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.clip()
  const scale=Math.min(w/sw,h/sh)
  ctx.drawImage(im,sx,sy,sw,sh,x+(w-sw*scale)/2,y+(h-sh*scale)/2,sw*scale,sh*scale)
  ctx.restore()
 }
 const brand=new Image();brand.src=pics['assets/logo-bird.png'];await brand.decode()
 if(t!==seq)return
 const name=p.name.replace(/^彩虹星球合作社\s*/,'')||p.name
 const pitch=p.cardPitch||p.sku||''
 if(k===0){
  photo(0,0,1080,1080,0)
  const end=txt(name,60,1190,74,ink,650,960,2)
  txt(pitch,62,end+84,47,'#974818',500,952)
 }else if(k===1){
  const height=Math.min(1000,980*sh/sw)
  const top=height<780?340:72
  if(top===340){
   rect(58,78,110,12,'#c6f34b')
   txt(pitch,56,209,62,'#edfad9',550,960,2)
  }
  photo(50,top,980,height,32)
  const end=txt(name,56,top+height+116,78,fg,650,962,2)
  if(top!==340)txt(pitch,58,end+84,47,'#deecce',450,950)
  else txt(p.sku||'',58,end+84,46,'#deecce',450,958)
 }else{
  rect(62,76,108,14,'#a9d45f')
  const end=txt(name,58,218,76,ink,650,964,2)
  txt(pitch,60,end+88,48,'#904612',500,955)
  photo(62,492,956,956,30)
 }
 if(k!==2&&Number.isFinite(p.np)){
  txt('售价',62,1486,42,fg,500)
  txt('¥',175,1490,68,fg,600)
  txt(String(p.np),225,1490,114,fg,700,740)
 }
 rect(0,1570,1080,350,'#fff')
 if(!k)rect(60,1570,960,2,'#eae8e4')
 ctx.drawImage(brand,58,1667,96,96)
 txt(owner,175,1738,50,'#2b1d17',600,515)
 txt(location.protocol==='file:'?'商品预览码 · 仅供演示':'长按识别，查看商品',65,1836,38,'#736c65',400,616)
 paintMiniCode(ctx,860,1745,140,brand,p.miniCodeImage)
 if(thumb)return
 dots[k].firstChild.getContext('2d').drawImage(c,0,0,108,192)
 dots.forEach((b,j)=>{if(j!==k)draw(j,true)})
 save.disabled=false;c.style.opacity='1'
 }catch(err){if(thumb||t!==seq)return;console.error(err);message('海报加载失败','请重新加载商品图片。','重试',()=>{load=null;draw(k)})}
}
dots.forEach((b,i)=>b.onclick=()=>draw(i))
$('prevPoster').onclick=()=>draw(index-1);$('nextPoster').onclick=()=>draw(index+1)
c.onpointerdown=e=>{start=e.clientX;c.setPointerCapture(e.pointerId)}
c.onpointerup=e=>{let d=e.clientX-start;Math.abs(d)>28?draw(index+(d<0?1:-1)):zoom()}
c.onkeydown=e=>{if(e.key==='Enter')zoom()}
document.addEventListener('keydown',e=>{if(host.hidden)return;if(e.key==='Escape'){if(!tip.hidden)tip.hidden=true;else $('v3-pd-share-close').click()}if(e.key==='ArrowRight')draw(index+1);if(e.key==='ArrowLeft')draw(index-1)})
window.showProductPoster=(p,brand)=>{
 product=p;owner=brand||'彩虹星球合作社'
 const u=new URL(location.pathname,location.href);u.searchParams.set('product',p.id);u.searchParams.set('shop','demo-zhangbo');u.hash='s-product-detail';url.value=u.href
 host.hidden=false;tip.hidden=true;host.classList.remove('zoomed');draw(0)
}
})()
