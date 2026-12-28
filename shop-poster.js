const themes=['品牌经典','店主专属','有机生活','小店开业','彩虹星球']
const shopArt=[],shopImages=[]
function shopImage(i){
 if(!shopImages[i])shopImages[i]=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='shop-art/'+i+'.js'
  script.onload=()=>resolve(certImage(shopArt[i]))
  script.onerror=reject
  document.head.append(script)
 }).catch(e=>{delete shopImages[i];throw e})
 return shopImages[i]
}
function shopName(){
 return window.memberAccount().name+'的彩虹小店'
}
function drawShop(c,i,art,face,account,bird){
 c.setTransform(2,0,0,2,0,0)
 c.fillStyle='#fff8ec';c.fillRect(0,0,1024,1536)
 c.save()
 const edge=['M0 1150 Q110 1095 552 1100 Q880 1080 1024 1120','M0 1178 C200 1130 300 1250 720 1175 Q910 1140 1024 1178','M0 1150 H1024','M0 1146 Q470 1176 1024 1144','M0 1190 Q150 1145 350 1190 T750 1190 Q900 1155 1024 1190'][i]
 c.clip(new Path2D(edge+' V0 H0 Z'))
 c.drawImage(art,0,0,1024,1536)
 c.restore()
 const fit=(s,w)=>{
  let a=Array.from(s)
  while(a.length&&c.measureText(a.join('')+'…').width>w)a.pop()
  return c.measureText(s).width>w?a.join('')+'…':s
 }
 if(i===1){
  c.save();c.translate(27,171);c.rotate(-.105)
  const g=c.createLinearGradient(0,-45,0,150)
  g.addColorStop(0,'#ffedc6');g.addColorStop(1,'#fff3d8')
  c.fillStyle=g;c.beginPath();c.roundRect(-24,-79,590,217,35);c.fill()
  c.fillStyle='#542611';c.font='bold 82px "Kaiti SC","STKaiti",serif'
  c.fillText('你好，我是'+fit(account.name,260),0,103,545)
  c.restore()
 }
 c.save();c.beginPath();c.arc(136,1355,99,0,2*Math.PI);c.clip()
 c.fillStyle='#fae9cd';c.fillRect(35,1254,202,202);const d=Math.min(face.width,face.height);c.drawImage(face,(face.width-d)/2,0,d,d,37,1256,198,198);c.restore()
 c.fillStyle='#d5bf9f';c.fillRect(259,1292,2,126)
 c.fillStyle='#502d1a';c.font='bold 60px "PingFang SC",sans-serif'
 c.fillText(fit(account.name,164)+'的彩虹小店',287,1343,424)
 c.font='40px "PingFang SC",sans-serif'
 c.fillText('长按识别，进店逛逛',289,1413)
 paintMiniCode(c,865,1355,135,bird,account.miniCodeImage)
}
