// 邀请海报：统一按 1080 × 1920 排版，导出时沿用画布的二倍缩放。
function inviteScene(c,k){
 c.save()
 const wash=(colors,y=0,end=1920)=>{
  const g=c.createLinearGradient(0,y,0,end)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
 }
 const oval=(x,y,w,h,color,a=0)=>{
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,2*Math.PI);c.fill()
 }
 const shape=(d,color)=>{c.fillStyle=color;c.fill(new Path2D(d))}
 const sprig=(x,y,angle,scale,color)=>{
  c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale)
  c.strokeStyle=color;c.lineWidth=5;c.stroke(new Path2D('M0 0 Q48 -140 8 -350'))
  for(let j=0;j<6;j++){
   c.save();c.translate(19+8*Math.sin(j*.77),-57-j*49);c.scale(j%2?-1:1,1)
   shape('M0 0 Q19 -82 123 -96 Q98 -21 0 0',color);c.restore()
  }
  oval(7,-362,20,65,color,-.24);c.restore()
 }
 c.fillStyle=wash([['#b9e5f2','#e2f8f3','#d1f0e9','#fffbee'],['#f9dcb9','#fff3db','#ffe0b6','#fff9ef'],['#f9e0aa','#fff2cf','#f7e5b9','#fff9e9']][k])
 c.fillRect(0,0,1080,1920)
 if(k===0){
  c.save();c.filter='blur(12px)';c.lineWidth=22
  ;['#f697794a','#ffd8726e','#b8df7955','#74d6d652','#b6a4e344'].forEach((v,i)=>{
   c.beginPath();c.strokeStyle=wash([v,v.slice(0,7)+'00'],625,1070);c.arc(531,1010,521-i*22,Math.PI-.2,2*Math.PI+.2);c.stroke()
  });c.restore()
  function cloud(x,y,s){
   c.save();c.translate(x,y);c.scale(s,s)
   shape('M-250 0Q-239 -64 -148 -60C-85 -193 70 -134 86 -62Q180 -98 203 0Z',wash(['#fffffff2','#ffffff08'],-116,0));c.restore()
  }
  cloud(48,534,.83);cloud(1038,655,.9);cloud(52,1240,1.2);cloud(985,1340,1.15);cloud(268,108,.55)
 }else if(k===1){
  c.save();c.filter='blur(22px)';c.transform(1,-.45,.2,1,-160,240)
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){c.fillStyle='#fffdf996';c.fillRect(i*395-60,j*650-410,330,567)}
  c.restore()
  c.save();c.filter='blur(17px)';sprig(1100,490,-.21,1.5,'#92683732');sprig(-60,1320,.12,1.68,'#97682e38');c.restore()
  shape('M0 1232 L1080 1180V1920H0Z',wash(['#f3c792','#fff5e5'],1200,1670))
  shape('M0 1450L640 1200L1050 1182L0 1660Z','#fffdf43d')
 }else{
  oval(863,629,134,134,'#fffbeecc')
  shape('M0 666Q170 720 400 898T810 790Q970 675 1080 715V1510H0Z','#d6cc8e')
  shape('M0 940Q190 748 433 888T1080 805V1510H0Z','#b9bf80')
  shape('M0 972Q382 1190 740 1050T1080 930V1510H0Z','#939f60')
  shape('M0 1160Q455 1250 1080 1130V1920H0Z',wash(['#cfce84','#fff4d6','#fff9eb'],1150,1800))
  sprig(-44,806,.11,.94,'#637538ae');sprig(1098,905,-.28,.86,'#76833eb0')
 }
 c.save();c.filter='blur(25px)';oval(540,k===0?1420:1340,k===0?208:366,30,'#59381129');c.restore()
 c.restore()
}
function inviteGrain(c){
 if(!inviteGrain.tile){
  const tile=document.createElement('canvas');tile.width=tile.height=256
  const g=tile.getContext('2d'),p=g.createImageData(256,256)
  let seed=31
  for(let i=3;i<p.data.length;i+=4){seed=seed*16807%2147483647;p.data[i]=seed%17}
  g.putImageData(p,0,0);inviteGrain.tile=tile
 }
 c.save();c.fillStyle=c.createPattern(inviteGrain.tile,'repeat');c.fillRect(0,0,1080,1920);c.restore()
}
