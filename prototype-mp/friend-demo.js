// 一级直推小店独立演示数据，金额按分计算
window.friendDemo=function(today){
 const prices=[3900,5900,7000,8800,5900,7900,4450,5990,39900]
 return ['小王','小禾食光','阿宁','晴天厨房','陈雨','小满','果果一家','麦田','山间日记'].map((name,i)=>{
  const orders=[]
  for(let d=0;d<370;d++){
   const date=new Date(today);date.setDate(date.getDate()-d)
   const day=[date.getFullYear(),date.getMonth()+1,date.getDate()].map(n=>String(n).padStart(2,'0')).join('-')
   if(i===0&&d===0){
    orders.push({day,source:'self',cents:30000},{day,source:'share',cents:50000},{day,source:'downline',cents:80000})
    continue
   }
   const count=(i===8&&d<65)||(i===7&&d<4)?0:((i+3)*17+d*13+((i+6)*(d+1)*31)%47)%9
   for(let j=0;j<count;j++){
    const item=(i*5+d+j*2)%9
    orders.push({day,source:j%3?'share':'self',cents:prices[item]})

   }
  }
  return {name,i,orders}
 })
}
