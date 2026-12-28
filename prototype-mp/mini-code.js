// 本地原型仅演示样式。正式版传入微信按小店或商品场景生成的完整小程序码图片。
window.paintMiniCode=function(c,x,y,r,bird,code){
 if(code){c.drawImage(code,x-r,y-r,2*r,2*r);return}
 c.save();c.translate(x,y);c.scale(r/140,r/140)
 function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 dot(0,0,139,'#fff')
 c.lineCap='round';c.strokeStyle='#211d19';c.lineWidth=6
 let seed=23
 for(let i=0;i<48;i++){
  c.rotate(Math.PI/24)
  for(let j=0;j<8;j++){
   seed=seed*48271%2147483647
   if(seed%4===0||j<3&&i%2)continue
   const a=57+j*10,b=j<7&&seed%3===0?10:0
   c.beginPath();c.moveTo(a,0);c.lineTo(a+b+.01,0);c.stroke()
   if(b)j++
  }
 }
 dot(0,0,48,'#fff8eb');c.drawImage(bird,-39,-39,78,78)
 dot(91,88,31,'white');dot(91,88,26,'#07bf62')
 c.strokeStyle='white';c.lineWidth=4
 c.beginPath();c.moveTo(98,85);c.bezierCurveTo(108,80,92,69,91,80);c.lineTo(91,96);c.bezierCurveTo(90,108,74,96,84,91);c.stroke()
 c.restore()
}
