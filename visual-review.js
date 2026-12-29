function setupReview({entries,frame,mods,home,getKey,record,activate,load,progress}){
const $=s=>document.querySelector(s),make=(tag,text)=>{const el=document.createElement(tag);if(text)el.textContent=text;return el}
const panel=make('article');panel.id='stylebook';panel.hidden=true;$('.stage').append(panel)
document.head.insertAdjacentHTML('beforeend',`<style>
#stylebook{width:min(620px,100%);max-height:100%;overflow:auto;box-sizing:border-box;background:white;border-radius:20px;padding:clamp(16px,3vw,36px);color:#1a1a1a;font:14px/1.6 "PingFang SC",sans-serif}
.stage:has(#stylebook:not([hidden]))>:not(#stylebook){display:none!important}
#stylebook section{padding:16px 0;border-top:1px solid #eee;display:flex;align-items:center;gap:14px;flex-wrap:wrap}
#stylebook small{color:#69645f;font:13px/1.6 system-ui;margin-left:auto}
#stylebook h2{font-size:24px;margin:6px 0 22px}
#stylebook em{font-style:normal;color:#47601f;font-weight:600}
#stylebook i{display:inline-block;width:42px;height:38px;border-radius:9px;border:1px solid #0001}
#stylebook button{font:600 16px system-ui;border:0;cursor:pointer}
#outline .micro{margin:0 0 4px 12px;border-left:1px solid #d9e3d9;padding-left:5px}
#outline .micro summary{font-size:12px;color:#54705b;padding:6px 10px}
#outline .micro button{font-size:12px;padding:8px;gap:6px}
#outline i{flex:none}#outline button{overflow-wrap:anywhere}
#outline #bookGroup>summary{border-bottom:1px solid #eee}
#meeting #spec{overflow-wrap:anywhere}
</style>`)
const ink='#2B1D17',lime='#C6F34B',gray='#F6F6F6'
const pill=(label,bg=ink,fg=lime,h=46,r=24)=>'<button style="font-size:'+(h===40?14:16)+'px;padding:0 18px;height:'+h+'px;border-radius:'+r+'px;color:'+fg+';background:'+bg+'">'+label+'</button>'
const chapters=[
['品牌色彩','白底承载信息。青柠绿用于操作和选中，品牌专色 PANTONE 2296 C 的屏幕值待确认。',['页面与弹窗','标题与主价格','操作与选中','主图绿框','商品卖点','辅助文字','未选中边框','分隔线'].map((x,i)=>{let c=['#FFFFFF','#1A1A1A',lime,'#A9D45F','#AB5200','#666666','#D8D8D8','#EEEEEE'][i];return ['<i style="background:'+c+'"></i>'+x,c]})],
['字体与层级','中文优先苹方，安卓跟随系统无衬线字体。以 375 px 宽为基准，字号、行高、字重按顺序列出。',[['页面与详情标题',18,26,600],['模块标题',16,24,600],['商品列表标题',15,22,600],['正文和规格',14,21,400],['盐田生虾，白灼尝鲜甜',14,21,500],['时间和辅助信息',13,20,400],['身份标签',12,20,600]].map(([t,s,h,w])=>['<span style="font-size:'+s+'px;line-height:'+h+'px;font-weight:'+w+';color:'+(w===500?'#AB5200':ink)+'">'+t+'</span>',s+' / '+h+' px · '+w])],
['金额与数字','金额符号缩小，数字基线对齐。粉丝只看售价。社员有优惠才显示对比价，划线放在数字后面。',[32,24,22].map((s,i)=>['<b style="font:700 '+s+'px Arial"><span style="font-size:65%">¥</span>49.90</b>', ['详情','弹窗','列表'][i]+' · '+s+' px']).concat([['<b>650</b> 积分','单位与数值分层']])],
['图标','统一线性图标，品牌形象和独立插画另行设计。',['M4 4h2l3 12h10l2-9H7M10 20h1m6 0h1','M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0','M15 5l-7 7 7 7'].map((d,i)=>['<svg width="22" height="22" viewBox="0 0 24 24"><path d="'+d+'" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"/></svg>'+['购物车','搜索','返回'][i],'22 px · 线宽 1.8'])],
['间距与圆角','页面边距 16 px，卡片内边距和模块间距 12 px，标题与正文间距 8 px。优先用留白分组，需要明确区分功能区时再使用分隔线。',[8,12,20].map((r,i)=>['<span style="padding:16px 32px;background:#f6f6f6;border-radius:'+r+'px">'+['规格选项','商品卡片','底部弹窗'][i]+'</span>','圆角 '+r+' px'])],
['操作按钮','同一操作区只设一个主按钮。双按钮等高，底部预留安全区。',[[pill('立即购买'),'主操作 · 46 px'],[pill('加入购物车',lime,ink),'次操作 · 46 px'],[pill('暂不可选',gray,'#888'),'禁用 · 不响应点击']]],
['标签与身份','身份标识和价格标签分开使用，避免同一行出现多个亮色标签。',[['<b style="background:#DDEEBF;border-radius:10px;padding:0 8px;display:inline-block;font-size:12px;line-height:20px;color:#1A1A1A;font-weight:600">社员</b>','浅绿底 #DDEEBF · 12 px'],['<b style="background:#C6F34B;border-radius:5px;padding:3px 6px;font-size:12px">社员价</b>','青柠绿 · 12 px']]],
['输入与搜索','输入框保留清晰的提示，清空和取消操作分开。',[['<input type="search" placeholder="搜索商品名称" style="border:0;border-radius:20px;background:#f6f6f6;padding:0 16px;height:40px;font-size:14px;max-width:100%">','搜索 · 40 px']]],
['弹窗与规格','单规格保留规格栏并默认选中。商品信息下方留白，仅在小计上方保留 1 px 分隔线 #EEEEEE。未选中用纯白底和 1 px 浅灰边框 #D8D8D8。多规格选中用青柠底和深咖字，取消对勾。点击样例可切换。',[['<div id="demoChoice">'+pill('单盒',lime,ink,40,8)+' '+pill('双盒','#FFFFFF',ink,40,8)+'</div>','选项高 40 px'],['<b>购买数量</b>　−　1　＋','数量最少 1 件'],[pill('确认订单'),'底部固定操作']]],
['导航','文字为主，选中项加深加粗。底部导航复用统一线性图标。',[['‹　　 <b>商品详情</b>','顶部标题 · 18 px'],['<b>今日主推</b>　即将结束　活动预告','选中加粗'],['<b>首页</b>　市集　小彩虹 AI　合作社　我的','导航标签 · 12 px']]],
['通用反馈','加载时防止重复提交，失败时保留已填写的信息。',[['正在加载…','等待'],['购物车还是空的','空状态'],['已加入购物车','成功'],['加载失败　<b>重新加载</b>','失败与重试']]],
['特殊背景与图片','渐变可用于资产卡、健康数据和订单状态区。列表正文保持清晰。图片另列设计任务，不限制图片内的创意排版。',[['<div style="background:linear-gradient(115deg,#1e4025,#557734);padding:18px;color:white;border-radius:14px;width:100%">可用彩虹值<br><b style="font-size:32px">8</b></div>','渐变示例 · 非定稿'],['首页场景、数字人、品牌徽章','独立素材'],['商品主图、详情长图、分享海报','另行设计']]]
]
const group=make('details');group.id='bookGroup';group.append(make('summary','00　设计规范'));$('#progress').after(group)
let active=null
const rows=[],trees=new Map()
function add(root,name,id,host,sel,mode){
 const btn=make('button');btn.append(make('small',String(host.querySelectorAll('button').length+1).padStart(2,'0')),document.createTextNode(name),make('i'));host.append(btn)
 const row={id,btn,name,label:root?root.label+' · '+root.name:'设计规范',root,sel,mode,group:root?.group||group}
 rows.push(row);btn.onclick=()=>pick(row);return row
}
chapters.forEach(([name],i)=>add(null,name,'style-'+i,group,'',i))
const assetGroup=make('details')
assetGroup.append(make('summary','品牌设计资产'))
group.after(assetGroup)
const specimen=(file,alt,bg='#fff',size=136)=>['<a href="'+file+'" target="_blank" rel="noopener"><img style="display:block;max-width:100%;width:'+size+'px;max-height:158px;object-fit:contain;background:'+bg+';border-radius:8px" src="'+file+'" alt="'+alt+'"></a>',alt+' · '+file]
const marks=[
 ['购物车','M2 4h3l3 12h11l2-9H6M10 20h.1M18 20h.1'],['搜索','M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0'],['返回','M15 5l-7 7 7 7'],['关闭','M5 5l14 14M19 5L5 19'],['分享','M14 3l6 5-6 5M20 8C9 8 9 12 8 15M4 8v12h16v-5'],['客服','M3 14v-2a9 9 0 0 1 18 0v5q0 4-7 4M3 12h4v6H3ZM21 12h-4v6h4'],['订单','M5 3h14v18H5ZM9 8h6M9 12h6M9 16h3'],['加购','M4 12h16M12 4v16']
].map(([n,d],j)=>['<svg width="'+(j===2||j===3?20:22)+'" height="'+(j===2||j===3?20:22)+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>　'+n,'圆角线条 · '+(j===2||j===3?20:22)+' px / 1.8'])
const assets=[
['小鸟与标识','保留鸟身、眼睛和三色叠翼。点击图片查看原图。',[specimen('彩虹星球合作社-logo竖版-彩色.png','标准组合'),specimen('彩虹星球合作社-logo横版-反白.png','反白组合',ink,260),specimen('prototype-mp/assets/logo-bird.png','小尺寸预览'),['矢量母件','彩虹星球合作社-logo主原件-多方案.ai'],['竖版母件','彩虹星球合作社-logo竖版.psd · 687 × 480']]],
['品牌色板','PANTONE 2296 C 为品牌印刷专色，屏幕标准色待确认。主图绿框和操作绿按各自用途保留。',[['品牌标准绿','PANTONE 2296 C · 暂不模拟'],...chapters[0][2],['<i style="background:#2b1d17"></i> 品牌按钮','#2B1D17'],['<i style="background:#284e36"></i> 积分卡文字','#284E36']]],
['字体与数字','界面中文优先苹方，安卓使用系统无衬线字体。商品主图字体仅用于图片制作。',[...chapters[1][2],...chapters[2][2],['主图卖点','OPPO Sans 4.0 · 粗体 43.4 磅'],['主图品名','阿里妈妈数黑体 · 55.9 磅']]],
['功能图标库','底栏 24 px，快捷入口 26 px。通用图标采用圆端线条，点击区域建议至少 44 × 44 px。',marks],
['身份卡与印章','社员与粉丝使用相同卡面，只有社员显示徽章。身份印章与资产标识分开使用，商品卡、订单列表不重复盖章。',[specimen('社员卡田垄.svg','共用卡面 · 粉丝不显示徽章','white',320),...['虹弧','星芒','叠叶'].map((n,i)=>specimen('资产标识_'+n+'.svg',['彩虹值','福星','积分'][i],'white',90))]],
['资产背景与叠翼','商城用三色叠翼，资产明细统一白底。动态数字、入口由页面单独渲染。',['商城叠翼'].map(n=>specimen(n+'.svg',n,'#eff4d6',320))],
['商品图片与模板','商品主图尺寸为 800 × 800 px。使用高清原图，避免放大低清缩略图。',[specimen('绿框-小麦-800画布.png','800 × 800 原件','#fafafa',158),specimen('主图-LOGO白-259x56.png','顶标坐标（270，14）',ink,259),['市集轮播','建议 1200 × 800，比例 3∶2'],['详情长图','建议宽 750 或 800 px，连续无缝'],['商品分享','沿用 2160 × 3840 px，二维码实机验扫'],['待换图 · 十零鸡蛋','prod-egg.jpg 仅宽 200 px，需同款高清主图']]],
['控件与异常状态','选中、不可用、空白和失败分别展示。失败保留已填内容。下方是设计演示，不会提交订单。',[...chapters[5][2],...chapters[8][2],['<div id="stateDemo"><select aria-label="预览状态"><option>空购物车</option><option>加载中</option><option>已加入购物车</option><option>加载失败</option></select><p role="status"></p></div>','切换预览 · 含重试']]],
['视觉规范与验收','独立清单用于核对基础规范，新增素材请查看左侧「品牌设计资产」。',[['<a target="_blank" href="彩虹星球小程序视觉规范与逐项验收.html">打开交互版</a>','支持搜索和勾选'],['<a target="_blank" href="彩虹星球小程序视觉规范与逐项验收.pdf">查看 PDF</a>','适合打印']]]
]
const firstAsset=chapters.length
assets.forEach((item,i)=>{
 chapters.push(item)
 const row=add(null,item[0],'asset-'+i,assetGroup,'',firstAsset+i)
 row.label='品牌设计资产'
 row.group=assetGroup
})
function tree(x){
 if(!trees.has(x)){let d=make('details');d.className='micro';d.append(make('summary','查看细项'));x.btn.after(d);trees.set(x,d)}
 return trees.get(x)
}
function split(id,pairs,mode=''){
 const x=entries.find(v=>v.id===id);if(!x)return
 for(const [name,sel] of pairs)add(x,name,'part:'+id+':'+name,tree(x),sel,mode)
}
function series(i,names,prefix){split(mods[i],names.split(' ').map((n,j)=>[n,prefix+(j+1)+')']))}
split(mods[1],[['头像','#dressOpen .faceClip'],['图标与换装文字','#dressOpen small']])
split(mods[3],[['搜索商品','#v3-home-search'],['悬浮购物车','.v3-home-cart'],['购物车角标','.v3-home-cart i']])
split(mods[5],[['点击数字人','.v3-mascot-halo']])
split(mods[5],[['返回首页','header button'],['男生','.types button:first-child'],['女生','.types button:last-child'],['形象放大','.model'],['拍照','.sources button:first-child'],['相册','.sources button:last-child'],['基础款','.styles button:nth-child(1)'],['彩虹卫衣','.styles button:nth-child(2)'],['不戴帽','.styles button:nth-child(3)'],['彩虹帽子','.styles button:nth-child(4)'],['使用该形象','article .apply']].map(([n,s])=>[n,'#wardrobe '+s]),'dress')
split(mods[15],[['睡眠详情','.v3-sleep-visual'],['连接手环','#v3-home-band']])
split(mods[17],[['碳水','#v3-macro-carb'],['蛋白质','#v3-macro-protein'],['脂肪','#v3-macro-fat'],['剩余热量','#v3-diet-remaining']])
split(mods[19],[['商品封面','.v3-grp-hero'],['活动条','.v3-grp-bar'],['商品名','.dealName'],['商品卖点','.v3-grp-sub'],['活动价格','.dealPrice .v3-dp'],['去看看','.dealPrice button']])
split('s-ai-chat',['早餐推荐','晚餐搭配','体脂秤解读','查询物流'].map((n,i)=>[n,'.grpA-chips button:nth-child('+(i+1)+')']))
for(const [i,n] of ['日常问候','主动邀请','健康提醒','饮食提醒','奖励到账','全部完成'].entries())split(mods[9],[[n,'#v3-mascot-say']],'talk'+i)
for(const [i,n] of ['完善健康档案','未连接体脂秤','暂无测量数据','已有测量数据'].entries())split(mods[13],[[n,['#liteAction','#v3-home-scale','#v3-home-scale','.v3-wt-card'][i]]],'weight'+i)
series(7,'打卡 饮食 睡眠 运动 对话 分享','.v3-bubble:nth-of-type(')
series(11,'拍一餐 三餐搭配 饮食记录 健康周报','.v3-king5 button:nth-child(')
split(mods[13],[['连接体脂秤','#v3-home-scale'],['看趋势','#liteTrend'],['目标进度','#liteGoal'],['身体指标','#liteDetails']])
series(19,'今日主推 即将结束 活动预告','#v3-grp-tabs button:nth-child(')
series(21,'首页 市集 小彩虹 AI 合作社 我的','#v3-tabbar .tb:nth-child(')
split(mods[19],[['悬浮客服','#homeHelp'],['悬浮购物车','.v3-home-cart'],['返回顶部','#homeTop']])
split('s-market',[['悬浮客服','#marketHelp'],['返回顶部','#marketTop'],['搜索框','.v3-mk-ipt'],['购物车','#marketCart'],['分类入口','#v3-market-shortcuts'],['轮播图','#v3-market-banners'],['轮播切换','.v3-market-dots'],['商品主图','.v3-pcard .im'],['商品名称','.v3-pcard .nm'],['一句话卖点','.v3-pcard .sub'],['商品价格','.v3-pcard .v3-dp'],['快捷加购','.v3-pcard .add']])
const pd='s-product-detail'
split(pd,[['主图轮播','#v3-pd-gallery'],['上一张','[data-gallery-step="-1"]'],['下一张','[data-gallery-step="1"]'],['图片页码','.v3-pd-gallery-nav output'],['主价格','.v3-pd-info .pay'],['售价划线','.v3-pd-info .compare'],['分享奖励显隐','#v3-share-toggle'],['商品名称','.v3-pd-title'],['一句话卖点','.v3-pd-selling-point'],['店铺信息','.v3-pd-store'],['进店','#v3-pd-store-entry'],['详情长图','.v3-pd-detail-gallery img'],['购物车','#v3-pd-cart'],['分享商品','#v3-pd-share'],['送礼','#v3-pd-giftbtn'],['客服','#v3-pd-customer'],['加入购物车','#v3-pd-add'],['立即购买','#v3-pd-buy']])

split(pd,[['商品海报','#productPaper'],['海报缩略图','#productPoster nav'],['上一张海报','#prevPoster'],['下一张海报','#nextPoster'],['保存商品海报','#saveProduct'],['分享到朋友圈','#posterMoments'],['分享好友','#posterFriend'],['复制链接','#v3-pd-share-copy'],['关闭分享','#v3-pd-share-close']],'share')
split(pd,[['单规格展示','#v3-sku .choices button']],'single')
split(pd,[['规格缩略图','header img'],['规格单价','.sku-price'],['多规格选项','.choices'],['规格选中','.choices button[aria-pressed=true]'],['规格未选中','.choices button[aria-pressed=false]'],['库存提示','.quantity small'],['减少数量','[aria-label="减少数量"]'],['购买数量','output'],['增加数量','[aria-label="增加数量"]'],['商品小计','footer b'],['确认订单','.submit-sku'],['关闭弹窗','.close-sku']].map(([n,s])=>[n,'#v3-sku '+s]),'sku')
split(pd,[['确认加购','#v3-sku .submit-sku']],'add')
split(pd,[['修改规格','#v3-sku .edit-spec'],['确认支付','#v3-sku .submit-sku']],'review')
split('s-cart',[['选择商品','[data-cck]'],['商品详情','.v3-cart-item .im'],['已选规格','.v3-cart-spec'],['减少或移除','[data-sub]'],['全选','#cartAll'],['管理','#cartManage'],['已省金额','#v3-cart-tip'],['增加数量','[data-plus]'],['合计金额','#v3-cart-total'],['去结算','#v3-cart-pay']])
for(const [n,s,m] of [['修改规格','#v3-sku .choices','spec'],['部分选中','#cartAll','partial'],['未选中','#v3-cart-pay','none'],['批量删除','#v3-cart-pay','manage'],['售罄与下架','.invalid','invalid'],['库存不足','.cartNotice','short'],['库存上限','[data-plus]','max'],['价格变化','.cartNotice','price'],['跨品牌同付','#v3-cart-list','brands'],['确认订单','#cartReview','checkout'],['收货信息','#cartAddress','address'],['商品与数量','#cartReviewItems','lines'],['立即付款','#cartConfirm','pay'],['空购物车','#cartEmpty','empty']])split('s-cart',[[n,s]],'cart-'+m)
for(const [id,list] of Object.entries({
 "s-market": [
  [
   "营养早餐",
   "[data-inspect-label=\"营养早餐\"]"
  ],
  [
   "水果蔬菜",
   "[data-inspect-label=\"水果蔬菜\"]"
  ],
  [
   "优质蛋白",
   "[data-inspect-label=\"优质蛋白\"]"
  ],
  [
   "米面粮油",
   "[data-inspect-label=\"米面粮油\"]"
  ],
  [
   "盐田虾",
   "[data-inspect-label=\"盐田虾\"]"
  ],
  [
   "姜黄片",
   "[data-inspect-label=\"姜黄片\"]"
  ]
 ],
 "s-market-categories": [
  [
   "搜索商品",
   "#v3-category-q"
  ],
  [
   "全部商品",
   "[data-inspect-label=\"全部商品\"]"
  ],
  [
   "营养早餐",
   "[data-inspect-label=\"营养早餐\"]"
  ],
  [
   "水果蔬菜",
   "[data-inspect-label=\"水果蔬菜\"]"
  ],
  [
   "优质蛋白",
   "[data-inspect-label=\"优质蛋白\"]"
  ],
  [
   "米面粮油",
   "[data-inspect-label=\"米面粮油\"]"
  ],
  [
   "面点烘焙",
   "[data-inspect-label=\"面点烘焙\"]"
  ],
  [
   "坚果饮品",
   "[data-inspect-label=\"坚果饮品\"]"
  ],
  [
   "纯净美妆",
   "[data-inspect-label=\"纯净美妆\"]"
  ],
  [
   "生活好物",
   "[data-inspect-label=\"生活好物\"]"
  ]
 ],
 "s-product-detail": [
  [
   "全部笔记",
   "[data-inspect-label=\"全部笔记\\ ›\"]"
  ],
  [
   "视频笔记",
   "[data-inspect-label=\"视频\\ 01\\:42\"]"
  ],
  [
   "图文",
   "[data-inspect-label=\"图文\"]"
  ],
  [
   "购物车",
   "#v3-pd-cart"
  ],
  [
   "分享商品",
   "#v3-pd-share"
  ],
  [
   "送礼",
   "#v3-pd-giftbtn"
  ],
  [
   "客服",
   "#v3-pd-customer"
  ],
  [
   "加入购物车",
   "#v3-pd-add"
  ],
  [
   "立即购买",
   "#v3-pd-buy"
  ]
 ],
  "s-rainbow-say": [
  [
   "首图",
   "#s-rainbow-say .c05-cover"
  ],
  [
   "我有需求",
   "#rc-new"
  ],
  [
   "共同选品",
   "#rc-pick"
  ],
  [
   "社员活动",
   "#rc-events"
  ],
  [
   "我的参与",
   "#rc-mine"
  ],
  [
   "当期活动",
   "#coop-feature button"
  ],
  [
   "推荐",
   "[data-nt=all]"
  ],
  [
   "基地溯源",
   "[data-nt=origin]"
  ],
  [
   "产品共创",
   "[data-nt=craft]"
  ],
  [
   "社员生活",
   "[data-nt=eat]"
  ],
  [
   "彩虹说笔记",
   "#v3-xhs-grid [data-nid]"
  ]
 ],
 "s-coop-demand": [
  [
   "你的需求",
   "#coop-demand-text"
  ],
  [
   "提交需求",
   "#coop-form button[type=submit]"
  ],
  [
   "我提过的",
   "[data-coop-records=demand]"
  ],
  [
   "支持同类需求",
   "#coop-supports [data-support]"
  ]
 ],
 "s-coop-pick": [
  [
   "正在征集",
   "[data-coop-phase=open]"
  ],
  [
   "往期结果",
   "[data-coop-phase=past]"
  ],
  [
   "选品图片",
   "[data-coop-choice]"
  ],
  [
   "确认选择",
   "#coop-confirm"
  ],
  [
   "更多征集",
   "[data-poll]"
  ]
 ],
 "s-coop-events": [
  [
   "新品试吃",
   "[data-coop-kind=taste]"
  ],
  [
   "线下活动",
   "[data-coop-kind=meet]"
  ],
  [
   "我的报名",
   "#s-coop-events [data-coop-records=event]"
  ],
  [
   "活动入口",
   "#coop-events .c05-button"
  ]
 ],
 "s-rc-history": [
  [
   "全部",
   "[data-filter-record=all]"
  ],
  [
   "需求",
   "[data-filter-record=demand]"
  ],
  [
   "选品",
   "[data-filter-record=pick]"
  ],
  [
   "活动",
   "[data-filter-record=event]"
  ],
  [
   "参与记录",
   "#rc-history"
  ]
 ],
 "s-coop-event": [
  [
   "当期活动",
   "#coop-event-body .c05-event-media"
  ],
  [
   "怎么参与",
   "#coop-event-body .c05-steps"
  ],
  [
   "报名与进度",
   "#coop-event-foot .c05-primary"
  ]
 ],
 "s-coop-about": [
  [
   "介绍长图",
   ".v3-coop-about-art img"
  ],
  [
   "基地入口",
   ".v3-coop-about-art button[aria-label=\"彩虹星球自建共建基地\"]"
  ]
 ],
 "s-note-detail": [
  [
   "彩虹星球合作社 十零鸡蛋",
   "#v3-nd-body .v3-nd-prod"
  ],
  [
   "去看看",
   "#v3-nd-body .v3-nd-prod .go"
  ]
 ],
 "s-cart": [],
 "s-ai-chat": [],
 "s-chat-recommend": [
  [
   "返回",
   "[data-inspect-label=\"返回\"]"
  ],
  [
   "设备",
   "[data-inspect-label=\"设备\"]"
  ],
  [
   "对话",
   "[data-inspect-label=\"对话\"]"
  ],
  [
   "健康",
   "[data-inspect-label=\"健康\"]"
  ],
  [
   "去看看",
   "[data-inspect-label=\"去看看\"]"
  ],
  [
   "我的健康档案",
   "[data-inspect-label=\"我的健康档案\"]"
  ],
  [
   "拍餐识热量",
   "[data-inspect-label=\"📷\\ 拍餐识热量\"]"
  ],
  [
   "拍配料查添加",
   "[data-inspect-label=\"🔍\\ 拍配料查添加\"]"
  ],
  [
   "AI 读报告",
   "[data-inspect-label=\"📄\\ AI\\ 读报告\"]"
  ],
  [
   "健康任务",
   "[data-inspect-label=\"✅\\ 健康任务\"]"
  ],
  [
   "切换输入",
   "[data-inspect-label=\"切换输入\"]"
  ],
  [
   "拍照",
   "[data-inspect-label=\"拍照\"]"
  ],
  [
   "更多",
   "[data-inspect-label=\"更多\"]"
  ]
 ],
 "s-chat-diet": [
  [
   "返回",
   "[data-inspect-label=\"返回\"]"
  ],
  [
   "设备",
   "[data-inspect-label=\"设备\"]"
  ],
  [
   "对话",
   "[data-inspect-label=\"对话\"]"
  ],
  [
   "健康",
   "[data-inspect-label=\"健康\"]"
  ],
  [
   "修改",
   "[data-inspect-label=\"修改\"]"
  ],
  [
   "确认记录",
   "[data-inspect-label=\"确认记录\"]"
  ],
  [
   "我的健康档案",
   "[data-inspect-label=\"我的健康档案\"]"
  ],
  [
   "拍餐识热量",
   "[data-inspect-label=\"📷\\ 拍餐识热量\"]"
  ],
  [
   "拍配料查添加",
   "[data-inspect-label=\"🔍\\ 拍配料查添加\"]"
  ],
  [
   "AI 读报告",
   "[data-inspect-label=\"📄\\ AI\\ 读报告\"]"
  ],
  [
   "健康任务",
   "[data-inspect-label=\"✅\\ 健康任务\"]"
  ],
  [
   "切换输入",
   "[data-inspect-label=\"切换输入\"]"
  ],
  [
   "拍照",
   "[data-inspect-label=\"拍照\"]"
  ],
  [
   "更多",
   "[data-inspect-label=\"更多\"]"
  ]
 ],
 "s-chat-scale": [
  [
   "返回",
   "[data-inspect-label=\"返回\"]"
  ],
  [
   "设备",
   "[data-inspect-label=\"设备\"]"
  ],
  [
   "对话",
   "[data-inspect-label=\"对话\"]"
  ],
  [
   "健康",
   "[data-inspect-label=\"健康\"]"
  ],
  [
   "内脏脂肪怎么降下来",
   "[data-inspect-label=\"内脏脂肪怎么降下来\"]"
  ],
  [
   "晚餐主食减半怎么吃",
   "[data-inspect-label=\"晚餐主食减半怎么吃\"]"
  ],
  [
   "每周减多少体重比较合适",
   "[data-inspect-label=\"每周减多少体重比较合适\"]"
  ],
  [
   "我的健康档案",
   "[data-inspect-label=\"我的健康档案\"]"
  ],
  [
   "拍餐识热量",
   "[data-inspect-label=\"📷\\ 拍餐识热量\"]"
  ],
  [
   "拍配料查添加",
   "[data-inspect-label=\"🔍\\ 拍配料查添加\"]"
  ],
  [
   "AI 读报告",
   "[data-inspect-label=\"📄\\ AI\\ 读报告\"]"
  ],
  [
   "健康任务",
   "[data-inspect-label=\"✅\\ 健康任务\"]"
  ],
  [
   "切换输入",
   "[data-inspect-label=\"切换输入\"]"
  ],
  [
   "拍照",
   "[data-inspect-label=\"拍照\"]"
  ],
  [
   "更多",
   "[data-inspect-label=\"更多\"]"
  ]
 ],
 "s-chat-order": [
  [
   "返回",
   "[data-inspect-label=\"返回\"]"
  ],
  [
   "设备",
   "[data-inspect-label=\"设备\"]"
  ],
  [
   "对话",
   "[data-inspect-label=\"对话\"]"
  ],
  [
   "健康",
   "[data-inspect-label=\"健康\"]"
  ],
  [
   "查看全部物流信息",
   "#grpA-oc-logi"
  ],
  [
   "查看我的全部订单",
   "[data-inspect-label=\"查看我的全部订单\"]"
  ],
  [
   "鸡蛋收到后怎么保存？",
   "[data-inspect-label=\"鸡蛋收到后怎么保存？\"]"
  ],
  [
   "收到的鸡蛋碎了怎么办",
   "[data-inspect-label=\"收到的鸡蛋碎了怎么办\"]"
  ],
  [
   "我的健康档案",
   "[data-inspect-label=\"我的健康档案\"]"
  ],
  [
   "拍餐识热量",
   "[data-inspect-label=\"📷\\ 拍餐识热量\"]"
  ],
  [
   "拍配料查添加",
   "[data-inspect-label=\"🔍\\ 拍配料查添加\"]"
  ],
  [
   "AI 读报告",
   "[data-inspect-label=\"📄\\ AI\\ 读报告\"]"
  ],
  [
   "健康任务",
   "[data-inspect-label=\"✅\\ 健康任务\"]"
  ],
  [
   "切换输入",
   "[data-inspect-label=\"切换输入\"]"
  ],
  [
   "拍照",
   "[data-inspect-label=\"拍照\"]"
  ],
  [
   "更多",
   "[data-inspect-label=\"更多\"]"
  ]
 ],
 "s-health": [
  [
   "返回",
   "[data-inspect-label=\"返回\"]"
  ],
  [
   "设备",
   "[data-inspect-label=\"设备\"]"
  ],
  [
   "对话",
   "[data-inspect-label=\"对话\"]"
  ],
  [
   "健康",
   "[data-inspect-label=\"健康\"]"
  ],
  [
   "本人",
   "[data-inspect-label=\"本人\"]"
  ],
  [
   "妈妈",
   "[data-inspect-label=\"妈妈\"]"
  ],
  [
   "爸爸",
   "[data-inspect-label=\"爸爸\"]"
  ],
  [
   "问问小彩虹",
   "#grpB-ai-ask"
  ]
 ],
 "s-device": [
  [
   "返回",
   "[data-inspect-label=\"返回\"]"
  ],
  [
   "设备",
   "[data-inspect-label=\"设备\"]"
  ],
  [
   "对话",
   "[data-inspect-label=\"对话\"]"
  ],
  [
   "健康",
   "[data-inspect-label=\"健康\"]"
  ],
  [
   "操作视频",
   "[data-inspect-label=\"操作视频\"]"
  ],
  [
   "开始测量",
   "[data-inspect-label=\"开始测量\"]"
  ],
  [
   "设置",
   "[data-inspect-label=\"设置\"]"
  ]
 ],
 "s-scale-history": [["月份","#scaleHistory .monthNav"],["身体变化","#scaleHistory .bodyMetrics"],["历史记录","#scaleHistory .historyList"]],
 "s-task-center": [
  [
   "去打卡",
   "[data-inspect-label=\"去打卡\"]"
  ],
  [
   "去完成",
   "[data-inspect-label=\"去完成\"]"
  ],
  [
   "去测量",
   "[data-inspect-label=\"去测量\"]"
  ],
  [
   "去聊聊",
   "[data-inspect-label=\"去聊聊\"]"
  ]
 ],
 "s-member-hall": [
  [
   "积分明细",
   "[data-inspect-label=\"积分明细\\ ›\"]"
  ],
  [
   "如何获得积分",
   "[data-inspect-label=\"如何获得积分\\ ›\"]"
  ],
  [
   "搜索商品",
   "[data-inspect-label=\"搜索商品\"]"
  ],
  [
   "轮播商品",
   "[data-inspect-label=\"精选好物　·　90\\ 积分\"]"
  ],
  [
   "第1张",
   "[data-inspect-label=\"第1张\"]"
  ],
  [
   "第2张",
   "[data-inspect-label=\"第2张\"]"
  ],
  [
   "第3张",
   "[data-inspect-label=\"第3张\"]"
  ],
  [
   "全部商品",
   "[data-inspect-label=\"全部商品\"]"
  ],
  [
   "营养早餐",
   "[data-inspect-label=\"营养早餐\"]"
  ],
  [
   "水果蔬菜",
   "[data-inspect-label=\"水果蔬菜\"]"
  ],
  [
   "优质蛋白",
   "[data-inspect-label=\"优质蛋白\"]"
  ],
  [
   "米面粮油",
   "[data-inspect-label=\"米面粮油\"]"
  ],
  [
   "面点烘焙",
   "[data-inspect-label=\"面点烘焙\"]"
  ],
  [
   "坚果饮品",
   "[data-inspect-label=\"坚果饮品\"]"
  ],
  [
   "纯净美妆",
   "[data-inspect-label=\"纯净美妆\"]"
  ],
  [
   "生活好物",
   "[data-inspect-label=\"生活好物\"]"
  ],
  [
   "不限积分",
   "[data-inspect-label=\"不限积分\"]"
  ],
  [
   "低于100",
   "[data-inspect-label=\"低于100\"]"
  ],
  [
   "500及以上",
   "[data-inspect-label=\"\\35 00及以上\"]"
  ],
  [
   "积分排序",
   "[data-inspect-label=\"积分排序\\ ↕\"]"
  ],
  [
   "兑换商品卡",
   "[data-inspect-label=\"有机七彩花生\"]"
  ]
 ],
 "s-invite-member": [
  [
   "上一张",
   "[data-inspect-label=\"上一张\"]"
  ],
  [
   "下一张",
   "[data-inspect-label=\"下一张\"]"
  ],
  [
   "第1张海报",
   "[data-inspect-label=\"第1张海报\"]"
  ],
  [
   "第2张海报",
   "[data-inspect-label=\"第2张海报\"]"
  ],
  [
   "第3张海报",
   "[data-inspect-label=\"第3张海报\"]"
  ],
  [
   "下载海报",
   "#download"
  ],
  [
   "分享到朋友圈",
   "[data-inspect-label=\"分享到朋友圈\"]"
  ],
  [
   "复制链接",
   "[data-inspect-label=\"复制链接\"]"
  ],
  [
   "分享好友",
   "[data-inspect-label=\"分享好友\"]"
  ]
 ],
 "s-join": [["入社商品图", ".scalePic"], ["购买商品并入社", ".joinPay"]],
 "s-join-order": [["收货地址",".joinAddress"],["入社商品",".joinLine"],["订单备注","#joinMemo"],["邀请人",".joinSponsor"],["提交订单",".joinCheckout button"]],
 "s-join-success": [["社员证书",".certView canvas"],["保存证书",".certActions button:first-child"],["分享证书",".certActions button:last-child"],["关闭证书",".certClose"]],
 "s-store-poster-reference": [
  [
   "上一张",
   "[data-inspect-label=\"上一张\"]"
  ],
  [
   "下一张",
   "[data-inspect-label=\"下一张\"]"
  ],
  [
   "第1张海报",
   "[data-inspect-label=\"第1张海报\"]"
  ],
  [
   "第2张海报",
   "[data-inspect-label=\"第2张海报\"]"
  ],
  [
   "第3张海报",
   "[data-inspect-label=\"第3张海报\"]"
  ],
  [
   "下载海报",
   "#download"
  ],
  [
   "分享到朋友圈",
   "[data-inspect-label=\"分享到朋友圈\"]"
  ],
  [
   "复制链接",
   "[data-inspect-label=\"复制链接\"]"
  ],
  [
   "分享好友",
   "[data-inspect-label=\"分享好友\"]"
  ]
 ],
 "s-referral-data": [["好友小店销售额", ".rankHead"], ["指标说明", ".rankHead button"], ["今日", ".periods button:nth-child(1)"], ["昨日", ".periods button:nth-child(2)"], ["近7天", ".periods button:nth-child(3)"], ["本月", ".periods button:nth-child(4)"], ["上月", ".periods button:nth-child(5)"], ["更多时间", ".periods button:nth-child(6)"], ["订单数排序", ".rh button:first-of-type"], ["金额排序", ".rh button:last-of-type"], ["前三名徽章", ".medal"]],
 "s-order-list": [
 ["底栏 · 联系客服","#s-order-detail #ocBar [data-act-order=support]"],["彩虹平台客服","#s-order-detail .otSupport"],["售后 · 选择类型","#s-order-detail .afPick"],["售后 · 填写申请","#s-order-detail .afForm"],["售后 · 平台审核","#s-order-detail .afpending"],["售后 · 待寄回","#s-order-detail .afsend"],["售后 · 退货物流","#s-order-detail .aftransit"],["售后 · 退款成功","#s-order-detail .afsuccess"],["售后 · 申请驳回","#s-order-detail .afreject"],
  [
    "搜索订单",
    "#s-order-list #ocSearch"
  ],
  [
    "全部",
    "#s-order-list [data-s=all]"
  ],
  [
    "待付款",
    "#s-order-list [data-s=waiting]"
  ],
  [
    "待发货",
    "#s-order-list [data-s=pay]"
  ],
  [
    "待收货",
    "#s-order-list [data-s=ship]"
  ],
  [
    "待评价",
    "#s-order-list [data-s=done]"
  ],
  [
    "退款售后",
    "#s-order-list [data-s=refund]"
  ],
  [
    "品牌店铺与状态",
    "#s-order-list .ocHead"
  ],
  [
    "商品与金额",
    "#s-order-list .ocProduct"
  ],
  [
    "奖励提示",
    "#s-order-list .ocNote"
  ],
  [
    "订单详情",
    "#s-order-list [data-od]"
  ],
  [
    "查看物流",
    "#s-order-list [data-act-order=log]"
  ],
  [
    "提醒发货",
    "#s-order-list [data-act-order=remind]"
  ],
  [
    "去付款",
    "#s-order-list [data-act-order=pay]"
  ],
  [
    "去评价",
    "#s-order-list [data-act-order=review]"
  ],
  [
    "再次购买",
    "#s-order-list [data-act-order=again]"
  ],
  [
    "详情 · 订单状态",
    "#s-order-detail .ocTitle"
  ],
  [
    "详情 · 物流轨迹",
    "#s-order-detail .ocLog"
  ],
  [
    "详情 · 收货信息",
    "#s-order-detail .ocAddress"
  ],
  [
    "详情 · 费用明细",
    "#s-order-detail .ocBill"
  ],
  [
    "详情 · 自购奖励",
    "#s-order-detail .ocBill .ocNote"
  ],
  [
    "详情 · 订单信息",
    "#s-order-detail .ocInfo"
  ],
  [
    "详情 · 底部操作",
    "#s-order-detail .ocBar"
  ],
  [
    "自购订单",
    "#s-order-list #ocOwn"
  ],
  [
    "分享订单",
    "#s-order-list #ocShare"
  ],
  [
    "分享 · 待发货",
    "#s-order-list [data-s=share1]"
  ],
  [
    "分享 · 待收货",
    "#s-order-list [data-s=share2]"
  ],
  [
    "分享 · 已收货",
    "#s-order-list [data-s=share3]"
  ],
  [
    "分享 · 退款售后",
    "#s-order-list [data-s=share4]"
  ],
  [
    "分享 · 购买用户",
    "#s-order-list .ocShare .ocBuyer"
  ],
  [
    "分享 · 收件信息",
    "#s-order-detail .ocShareAddress"
  ],
  [
    "分享 · 商品与订单",
    "#s-order-detail .ocShare"
  ],
  [
    "分享 · 物流跟踪",
    "#s-order-detail .ocShareLog"
  ],
  [
    "分享 · 订单进度",
    "#s-order-detail .ocProgress"
  ],
  [
    "自购 · 彩虹值流水",
    "#s-order-detail .ocFlow"
  ],
  [
    "分享 · 查看物流",
    "#s-order-list .ocShare [data-act-order=log]"
  ]
,
["分享 · 买家头像", "#s-order-list .ocShare .ocBuyer img"], ["分享 · 买家昵称", "#s-order-list .ocShare .ocBuyer b"], ["详情 · 品牌店铺", "#s-order-detail .ocBill .ocShop"], ["分享 · 品牌店铺", "#s-order-detail .ocShare .ocShop"], ["商品图片", "#s-order-list .ocProduct img"], ["商品名称", "#s-order-list .ocName"], ["订单金额", "#s-order-list .ocProduct em"], ["订单状态", "#s-order-list .ocHead b"], ["复制订单号", "#s-order-detail .ocInfo [data-act-order=copy]"]
,

  [
    "店铺名称",
    "#s-order-list .ocShop"
  ],
  [
    "展开多商品",
    "#s-order-list [data-act-order=expand]"
  ],
  [
    "退款金额",
    "#s-order-list .otRefund"
  ],
  [
    "分包收货",
    "#s-order-list [data-act-order=packages]"
  ],
  [
    "分包物流",
    "#s-order-detail .otPackages"
  ],
  [
    "包裹一",
    "#s-order-detail .otPack1"
  ],
  [
    "包裹二",
    "#s-order-detail .otPack2"
  ],
  [
    "按包裹确认收货",
    "#s-order-detail .otParcelLinks [data-act-order^=pack-]"
  ],
  [
    "单品售后",
    "#s-order-detail .otItemAction"
  ],
  [
    "晒单入口",
    "#s-order-detail .ocBar [data-act-order=poster]"
  ],
  [
    "评价打分",
    "#s-order-detail .otStars"
  ],
  [
    "评价内容",
    "#s-order-detail .otReview textarea"
  ],
  [
    "图片与视频",
    "#s-order-detail .otUpload"
  ],
  [
    "物流服务评价",
    "#s-order-detail .otChecks"
  ],
  [
    "购物清单海报",
    "#s-order-detail .otPoster"
  ],
  [
    "下载海报",
    "#s-order-detail [data-act-order=savePaper]"
  ],
  [
    "晒单渠道",
    "#s-order-detail .otChannels"
  ],
  [
    "交易快照",
    "#s-order-detail .otSnapshot"
  ]
],
 "s-rainbow": [

  [
   "全部任务",
   "[data-inspect-label=\"全部任务\\ ›\"]"
  ],
  [
   "去打卡",
   "[data-inspect-label=\"去打卡\"]"
  ],
  [
   "去完成",
   "[data-inspect-label=\"去完成\"]"
  ],
  [
   "去测量",
   "[data-inspect-label=\"去测量\"]"
  ],
  [
   "去聊聊",
   "[data-inspect-label=\"去聊聊\"]"
  ]
 ],
 "s-health-weekly": [["上一周","[data-week=prev]"],["下一周","[data-week=next]"],["三项数据","#weeklyContent .overview"],["身体变化","#weeklyContent section:first-of-type"],["饮食记录","[data-week=diary]"],["每日热量","[data-week=food]"],["日均步数","[data-week=steps]"],["日均睡眠","[data-week=sleep]"]],
 "s-trio-detail": [["食谱","#recipeView"],["选购食材","#buyRecipe"],["记录这一餐","#recordRecipe"]],
 "s-trio-shop": [["餐次","#shopTabs"],["已有食材","#need"],["关联商品","#goods"],["加入购物车","#trioBuy"]],
 "s-trio": [["日期" ,"#trioDate"],["全天餐盘","#hpPlate"],["食谱营养预估","#trioFacts"],["换一套","#swapDay"],["搭配偏好","#trioPrefs"],["早餐","#trioMeals article:nth-child(1)"],["午餐","#trioMeals article:nth-child(2)"],["晚餐","#trioMeals article:nth-child(3)"],["食材清单","#trioList"]],
 "s-diet-list": [["日期切换","#bookDate"],["营养汇总","#bookSummary"],["餐食记录","#bookRows"],["记录一餐","#bookAdd"]],
 "s-profile": [["基础信息","[data-group-id='0']"],["家庭成员",".familyLink"],["健康目标",".hpGoals"],["保存",".hfSave"]]
})){
 const x=entries.find(v=>v.id===id);if(!x)continue
 for(const [name,sel] of list)if(!rows.some(v=>v.root===x&&(v.name===name||v.sel===sel)))add(x,name,'live:'+id+':'+name,tree(x),sel,'live')
}
for(const d of trees.values())d.firstChild.textContent='查看细项 · '+d.querySelectorAll('button').length
function mark(r){
 active=r;rows.forEach(v=>v.btn.classList.toggle('on',v===r))
 panel.hidden=!!r?.root||!r
 if(!r)return
 r.group.open=true;if(r.root)tree(r.root).open=true
 $('#topic').textContent=r.name;$('#crumb').textContent=r.label
 r.btn.scrollIntoView({block:'nearest'});load()
}
function pick(r){
 if(r.root){activate(r.root);mark(r);if(r.mode.startsWith('weight'))$('#weightModes').children[+r.mode.slice(6)].click();
 const note=make('p',r.mode==='dress'?'已打开换装页。点击目标可试用，拍照与相册由本人触发。':r.sel.startsWith('#v3-sku')?'商品信息下方留白，仅在小计上方保留 1 px 分隔线 #EEEEEE。未选中用纯白底和 1 px 浅灰边框 #D8D8D8。单规格保留规格栏并默认选中，多规格用青柠绿标明选中项。检查价格、小计和库存是否随选择同步。':'点击预览中的高亮区域，查看交互效果。')
 $('#notes').prepend(note);$('#spec').textContent='正在定位…';return}
 activate(null);group.open=false;assetGroup.open=false;mark(r)
 const [name,desc,samples]=chapters[r.mode]
 panel.innerHTML='<em>彩虹 · '+r.label+'　/　'+String(r.mode>=firstAsset?r.mode-firstAsset+1:r.mode+1).padStart(2,'0')+'</em><h2>'+name+'</h2>'+samples.map(([demo,n])=>'<section><div>'+demo+'</div><small>'+n+'</small></section>').join('')+'<p>'+desc+'</p>'
 panel.scrollTop=0
 const stateDemo=$('#stateDemo')
 if(stateDemo){
 const select=stateDemo.querySelector('select'),notice=stateDemo.querySelector('p')
 select.onchange=()=>{notice.innerHTML=['购物车还是空的，去市集看看吧。','<progress aria-label="正在加载"></progress> 正在加载…','已加入购物车','加载失败　<button style="border-radius:18px;padding:6px 14px;background:#2b1d17;color:#c6f34b">重试</button>'][select.selectedIndex]}
 stateDemo.onclick=e=>{if(e.target.tagName==='BUTTON'){select.selectedIndex=1;select.onchange();setTimeout(()=>{if(select.selectedIndex===1)notice.textContent='加载完成'},800)}}
 select.onchange()
 }
 if($('#demoChoice')){
 const demo=$('#demoChoice')
 const show=el=>{for(const b of demo.children){b.style.background=b===el?lime:'#FFFFFF';b.style.border='1px solid '+(b===el?'transparent':'#D8D8D8');b.setAttribute('aria-pressed',String(b===el))}}
 show(demo.firstElementChild);demo.onclick=e=>{if(e.target.tagName==='BUTTON')show(e.target)}
 }
 $('#spec').textContent='设计基准 · 375 px 宽。样例为建议值，实际页面可逐项核对。'
 $('#notes').textContent=desc
 for(let s of ['states','options','agenda','issues','jumpIssue','weightPanel','dewPanel','talkPanel','dealPanel'])$('#'+s).hidden=true
 $('#meeting').scrollTop=0
}
function send(){
 if(active?.root?.id===mods[13])frame.contentWindow.postMessage({weightStage:active.mode.startsWith('weight')?+active.mode.slice(6):active.sel==='#v3-home-scale'?1:3},'*')
 if(active?.mode?.startsWith?.('talk'))frame.contentWindow.postMessage({talkSelect:+active.mode.slice(4)},'*')
 if(active?.root)frame.contentWindow.postMessage({inspectItem:active.id,sel:active.sel,mode:active.mode},'*')}
frame.addEventListener('load',send)
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow)return
 const d=e.data||{}
 if(active&&d.inspected===active.id)$('#spec').textContent=d.result
})
const input=$('#outline input'),old=input.oninput
input.oninput=e=>{
 old(e);const term=input.value.trim()
 for(const [x,d] of trees){let found=false
 for(const r of rows.filter(v=>v.root===x)){const show=(r.label+r.name).includes(term);r.btn.style.display=show?'':'none';found||=show}
 d.hidden=!found;d.open=term?found:active?.root===x
 if(found&&term){x.group.open=true;x.btn.style.display=''}
 }
 for(const r of rows.filter(v=>!v.root))r.btn.style.display=(r.label+r.name).includes(term)?'':'none'
 for(const host of [group,assetGroup])host.open=term?[...host.querySelectorAll('button')].some(b=>!b.style.display):active?.group===host
}
return {rows,send,reset(){mark(null);assetGroup.open=false;group.open=false;for(const d of trees.values())d.open=false},get active(){return active}}
}
