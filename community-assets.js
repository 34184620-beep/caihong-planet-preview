(()=>{
const sample={
彩虹值:[
['自购奖励',28,'待到账','12-14 09:12','有机土豆','CH12140017','已确认收货','¥51.00'],
['自购奖励',58,'已到账','12-13 10:32','有机七彩花生','CH12030012','已完成','¥37.00'],
['邀请新用户',50,'已到账','12-12 15:30','首次激活','YQ1212008'],
['日常分享',20,'已到账','12-11 08:35','分享商品 · 有机土豆','FX1211008'],

['推荐购买',200,'已到账','12-10 10:11','有机西红柿','CH11300021','已完成','¥88.00']],
福星:[
['推荐入社奖励',3,'待到账','12-14 10:00','八电极 AI 体脂秤','CH12140055','待收货','¥399.00'],
['推荐入社奖励',4,'待解锁','12-13 10:10','八电极 AI 体脂秤','CH12030010','已完成','¥399.00'],

['本人入社奖励',10,'已到账','11-10 08:30','八电极 AI 体脂秤','CH11010018','已完成','¥399.00']]}
function convertRewards(entries,stars){
 let remainder=0,credits=[],available=stars.slice()
 for(const entry of [...entries].reverse()){
  credits.unshift(entry)
  const [source,value,state,time,name,ref,status,price]=entry
  if(state!=='已到账')continue
  remainder+=value
  const units=Math.floor(remainder/10)
  if(units<1)continue
  remainder-=units*10
  const link='ZF'+ref
  const shared={link,source,units,remainder}
  credits.unshift(['自动转福星',-units*10,'已转福星',time,name,ref,status,price,shared])
  available.unshift(['彩虹值转入',units,'已到账',time,name,ref,status,price,shared])
 }
 available.sort((x,y)=>y[3].localeCompare(x[3]))
 return {彩虹值:credits,福星:available}
}
const converted=convertRewards(sample.彩虹值,sample.福星)

const available=rows=>rows.reduce((v,r)=>v+(['已到账','已转福星'].includes(r[2])?r[1]:0),0)
window.communityAssets={converted,available,points:650,label:key=>key==='购物积分'?'积分':key}
})()
