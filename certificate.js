// 社员纪念海报。预览和下载共享同一张画布。

function joinedDay(){
 const key='demo-000087-day'
 if(!localStorage.getItem(key))localStorage.setItem(key,new Date().toLocaleDateString('sv-SE'))
 return localStorage.getItem(key)
}
async function certImage(src){
 const im=new Image();im.src=src;await im.decode();return im
}
function openCertificate(account,afterJoin=false){
 const host=$('phone')
 if(host.querySelector('.certView'))return
 const number=paid?'000087':'000086',date=paid?joinedDay():'2021-08-29'
 const box=document.createElement('div')
 box.className='certView';box.setAttribute('role','dialog');box.setAttribute('aria-label','我的社员证书')
 box.innerHTML=`<canvas width="1080" height="1440" aria-label="我的社员证书"></canvas>
 <div class="certActions"><button disabled>保存证书</button><button disabled>分享证书</button></div>
 <small aria-live="polite"></small><button class="certClose" aria-label="关闭证书">×</button>`
 host.append(box)
 const paper=box.querySelector('canvas'),[save,share]=box.querySelectorAll('.certActions button'),note=box.querySelector('small')
 certImage(certSeal).then(seal=>{
  drawCertificate(paper.getContext('2d'),0,account.name,number,date,[seal])
  save.disabled=share.disabled=false
 }).catch(e=>{console.error(e);note.textContent='证书生成失败，请重新打开'})
 const filename=()=>'社员证书-'+number+'.png'
 save.onclick=()=>{const link=document.createElement('a');link.href=paper.toDataURL();link.download=filename();link.click()}
 share.onclick=()=>paper.toBlob(async blob=>{
  const files=[new File([blob],filename(),{type:'image/png'})]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
  note.textContent='请先保存证书，再发给好友或分享到朋友圈'
 })
 const close=()=>{box.remove();if(afterJoin)memberHome()}
 box.querySelector('.certClose').onclick=close
 box.onkeydown=e=>{if(e.key==='Escape')close()}
 box.querySelector('.certClose').focus({preventScroll:true})
}
function drawCertificate(c,k,name,no,day,[seal,bag,planet,signature,bird,face]){
 const ink=['#49331f','#693622','#174d39'][k],gold=['#8c6735','#955124','#356650'][k]
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 function text(t,x,y,s,color=ink,font='"PingFang SC",sans-serif',weight=500,align='center',width=920){
  c.textAlign=align;c.fillStyle=color;c.font=weight+' '+s+'px '+font;c.fillText(t,x,y,width)
 }
 const pen='"Kaiti SC","STKaiti",serif',song='"Songti SC",serif'
 function disk(x,y,r,paint){
  c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip();paint();c.restore()
 }
 function stamp(x,y,d){
  disk(x,y,d/2,()=>c.drawImage(seal,x-d/2-d*2.418*.8404,y-d/2-d*.6278*.4704,d*3.418,d*1.6278))
  c.strokeStyle='#c7a359';c.lineWidth=2;c.beginPath();c.arc(x,y,d/2+6,0,Math.PI*2);c.stroke()
 }
 return paintMemberPaper(c,name,no,day,stamp,text,pen,song)
}
function paintMemberPaper(c,name,no,day,stamp,text,pen,song){
 const paper=c.createImageData(1080,1440)
 let seed=86
 for(let i=0;i<paper.data.length;i+=4){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const v=((seed>>>28)-7.5)*.38
  paper.data[i]=241+v;paper.data[i+1]=245+v;paper.data[i+2]=233+v;paper.data[i+3]=255
 }
 c.putImageData(paper,0,0)
 c.save()
 // 固定纤维分布，保持每次下载的纸纹一致
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 for(let i=0;i<16000;i++){
  const x=random()*1080,y=random()*1440,a=random()*Math.PI,d=3+random()*13
  c.strokeStyle=i%2?'#ffffff35':'#7873480b';c.lineWidth=.7
  c.beginPath();c.moveTo(x,y);c.lineTo(x+d*Math.cos(a),y+d*Math.sin(a));c.stroke()
 }
 c.restore()
 const gold='#ad9756' 
 c.strokeStyle=gold;c.lineWidth=4;c.strokeRect(34,34,1012,1372)
 c.lineWidth=1.5;c.strokeRect(46,46,988,1348)
 function wheat(x,y,angle,scale){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale)
  c.fillStyle=gold;c.lineWidth=1.6;c.stroke(new Path2D('M0 5Q-3-13 0-54'))
  for(let i=0;i<5;i++){
   c.translate(0,-9);c.fill(new Path2D('M-2 0Q-12-3-10-13Q-2-10-2 0M1-3Q12-7 10-16Q1-12 1-3'))
  }
  c.fill(new Path2D('M0-6Q-7-17 0-24Q7-17 0-6'));c.restore()
 }
 for(const x of [1,-1])for(const y of [1,-1]){
  c.save();c.translate(x===1?0:1080,y===1?0:1440);c.scale(x,y);wheat(62,111,.78,.98);c.restore()
 }
 c.save()
 const rim=c.createLinearGradient(439,142,641,355)
 ;['#a07b32','#ffedb0','#bd923c','#ffe7a0','#96712c'].forEach((color,i)=>rim.addColorStop(i/4,color))
 c.fillStyle=rim;c.shadowColor='#54380940';c.shadowOffsetY=7;c.shadowBlur=14
 c.beginPath();c.arc(540,252,146,0,Math.PI*2);c.fill();c.restore()
 stamp(540,252,280)
 c.save();c.strokeStyle='#fffde2ba';c.lineWidth=2
 c.beginPath();c.arc(540,252,138,Math.PI,Math.PI*1.87);c.stroke();c.restore()
 const script='"Xingkai SC","STXingkai",'+pen
 c.font='600 132px '+script
 const size=Math.min(132,Math.floor(132*870/Math.max(1,c.measureText(name).width)))
 text(name,540,548,size,'#34291e',script,600)
 text('欢迎加入彩虹星球合作社',540,644,53,'#25452f',song,600)
 for(const [i,label,value] of [[0,'社员编号',no],[1,'入社日期',day.replaceAll('-','.')]]){
  const y=737+i*65
  c.letterSpacing='4px'
  text(label,315,y,40,'#78662f',song,600,'left')
  c.letterSpacing='3px'
  text(value,535,y,44,'#735922','Georgia,serif',500,'left')
 }
 c.letterSpacing='0px'
 c.stroke(new Path2D('M258 870H476M604 870H822'))
 wheat(538,883,-1.07,.78);wheat(542,883,1.07,.78)
 const lines=['以消费为力量，','保护我们的餐桌，','保护我们的家人，','保护我们的地球。']
 c.letterSpacing='6px'
 lines.forEach((t,i)=>text(t,553,965+76*i,51,'#40512d',pen))
 c.letterSpacing='0px'
 // 社员原章.svg 的彩虹鸟轮廓
 const bird=new Path2D('M8 127L44 91L29 70L42 50L32 48L51 29L42 24L63 11Q89-4 104 24L110 27Q135 9 163 35L192 64L126 130Q103 149 80 129L62 113L36 139Q24 148 8 127Z M42 24L71 78Q86 101 111 89L136 75L104 24 M29 70L72 103Q99 121 118 103L136 75 M32 48L75 96Q96 110 115 96L136 75')
 bird.moveTo(169,65);bird.arc(161,65,8,0,Math.PI*2)
 c.save();c.translate(442,1225);c.lineJoin='round';c.lineWidth=5
 c.shadowBlur=3;c.shadowColor='#54533344';c.strokeStyle='#93976d66';c.stroke(bird)
 c.translate(1.5,3);c.shadowColor='#ffffff';c.strokeStyle='#ffffffe0';c.stroke(bird)
 c.translate(-.75,-1.5);c.shadowBlur=0;c.lineWidth=3;c.strokeStyle='#e4e8d6';c.stroke(bird);c.restore()
}
