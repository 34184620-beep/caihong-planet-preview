(()=>{
 const el=id=>document.getElementById('rc-'+id),track=el('track'),detail=el('detail'),history=el('history');
 const key='coop-demo-v1';
 let data={};
 try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const products=[
  ['早餐燕麦','prod-oat.jpg','征集中','你更喜欢哪种包装？'],
  ['家庭装鸡蛋','prod-egg.jpg','认购中','30 枚装 · 定制价 ¥69'],
  ['有机小米','pantry-millet.webp','生产中','500 克 × 5 袋 · 正在分装']
 ];
 const stages={
  open:['认购中','参与认购'],held:['已付意向金','查看认购'],due:['待付尾款','支付尾款'],paid:['已付清','查看进度'],making:['生产中','查看进度'],failed:['未达标','查看退款'],cancel:['已退出','重新认购']
 };
 const stage=()=>data.egg||'open';
 const action=(id,label,cls='main')=>`<button class="rc-${cls}" data-rc-action="${id}">${label}</button>`;
 function cards(){
  const [status,cta]=stages[stage()];
  track.innerHTML=products.map(([name,img,state,desc],i)=>`<article class="rc-card">
   <img src="assets/${img}" alt=""><small>${i===1?status:state} · 演示</small><b>${name}</b>
   <p>${desc}</p><button data-show="${i}">${[data.oats?'修改选择':'我有兴趣',cta,'查看进度'][i]} ›</button></article>`).join('');
  history.innerHTML='<small>本机演示记录</small>';
  const add=(i,label)=>{
   const b=document.createElement(i<0?'div':'button');b.className='rc-row';b.textContent=label;
   if(i>=0){b.dataset.show=i;b.append(' ›')}history.append(b);
  };
  if(data.oats)add(0,'早餐燕麦 · '+data.oats);
  if(data.egg)add(1,'家庭装鸡蛋 · '+status);
  for(const text of data.requests||[])add(-1,'我的需求 · '+text);
  if(history.children.length===1)add(-1,'还没有参与记录');
 }
 function save(){
  cards();
  try{localStorage.setItem(key,JSON.stringify(data))}catch{App.toast('仅保存在本次预览')}
 }
 const dots=[...el('dots').children];
 function mark(){dots.forEach((b,i)=>b.setAttribute('aria-current',String(i===Math.round(track.scrollLeft/(track.clientWidth+10)))))}
 dots.forEach((b,i)=>b.onclick=()=>track.scrollTo({left:i*(track.clientWidth+10),behavior:'smooth'}));
 track.addEventListener('scroll',mark);mark();cards();
 for(const root of [track,history])root.onclick=e=>{
  const b=e.target.closest('[data-show]');if(!b)return;
  render(Number(b.dataset.show));App.go('s-rc-detail');
 };
 const choices=['一人一小袋','全家分享装'];
 function render(i){
  const [name,img,state,desc]=products[i];
  detail.innerHTML=`<small>本机演示 · 不会实际扣款或发货</small><div class="rc-row"><img src="assets/${img}" alt=""><strong>${name}<br><small>${i===1?stages[stage()][0]:state}</small></strong></div>`;
  if(i===0){
   detail.innerHTML+='<h2>'+desc+'</h2><p>免费参与，选择后可在「我的参与」修改。</p>'+choices.map((v,j)=>`<button class="rc-choice" aria-pressed="${data.oats===v}" data-rc-action="vote${j}">${v}</button>`).join('');
   return;
  }
  if(i===2||stage()==='making'){
   detail.innerHTML+='<h2>正在分装</h2><p>'+desc.split(' · ')[0]+'</p><div class="rc-row">认购达标 <small>已完成</small></div><div class="rc-row">分装生产 <small>进行中</small></div><div class="rc-row">检测与发货 <small>待开始</small></div>';
   if(i===2)return;
  }else{
   const s=stage(),paid=s==='paid',due=s==='due',failed=s==='failed';
   const count=paid?499:due?498:s==='held'?329:328;
   const amount=data.refund||10;
   detail.innerHTML+=`<h2>30 枚装 · ¥69</h2>`+(failed||s==='cancel'?`<p>${failed?'未达到生产条件':'已退出认购'}，¥${amount} 已模拟原路退回。</p>`:`
    <div class="rc-row">${paid||due?'已付清':'意向认购'}<b>${count} / 500 份</b></div>
    <progress value="${count}" max="500"></progress>
    <p>每人 1 份。先付 ¥10 意向金，意向满 500 份后补 ¥59 尾款。付清满 500 份才安排生产。</p>
    <p>认购期 7 天，达标后 48 小时内补款。生产前可退出，未达标或逾期未补款自动原路退款。预计生产后 14 天内发货。</p>`)+
    ({held:'<b>已模拟支付 ¥10，等待认购达标</b>',due:'<b>意向已达标，¥10 已抵扣</b>'+action('paid','模拟支付尾款 ¥59'),paid:'<b>已模拟付清 ¥69，等待生产达标</b>',failed:'',open:action('held','模拟支付意向金 ¥10'),cancel:action('held','重新模拟认购 ¥10')})[s];
   if(['held','paid','due'].includes(s))detail.innerHTML+=action('cancel','退出并模拟退款 ¥'+(paid?69:10),'alt');
  }
  const next={held:['due','意向达标'],due:['failed','尾款逾期'],paid:['making','付清达标']}[stage()];
  if(next||['making','failed'].includes(stage()))detail.innerHTML+='<details><summary>演示控制</summary>'+(next?action(...next):'')+(['held','paid'].includes(stage())?action('failed','截止未达标'):'')+action('reset','重置本次认购','alt')+'</details>';
 }
 detail.onclick=e=>{
  const id=e.target.closest('[data-rc-action]')?.dataset.rcAction;if(!id)return;
  if(id.startsWith('vote')){data.oats=choices[+id.slice(-1)];save();render(0);App.toast('选择已记录在本机');return}
  if(id==='cancel'||id==='failed')data.refund=stage()==='paid'?69:10;
  if(id==='reset'){delete data.egg;delete data.refund}else data.egg=id;
  save();render(1);detail.scrollTop=0;
 };
 document.getElementById('coop-form').onsubmit=e=>{
  e.preventDefault();const f=e.target.elements.demand,v=f.value.trim();
  if(!v)return App.toast('请填写食材需求');
  data.requests=[v,...(data.requests||[]).filter(x=>x!==v)];save();f.value='';App.back();App.toast('已保存到「我的参与」');
 };
})();
