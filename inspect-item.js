(()=>{
 if(parent===window)return
 const $=s=>document.querySelector(s)
 let target,job=0
 const css=document.createElement('style')
 css.textContent='.rainFocus{outline:3px solid #a9d45f!important;outline-offset:2px;box-shadow:0 0 0 6px #ffffffdd,0 0 24px #a9d45faa!important;filter:brightness(1.05)}#s-home #liteAction.rainFocus{outline:none!important;box-shadow:0 0 0 4px #0001!important;filter:none}#s-home .profileRow em.rainFocus{outline:none!important;box-shadow:0 0 14px 5px rgba(146,201,57,.52)!important;filter:none}'
 document.head.append(css)
 function clear(){target?.classList.remove('rainFocus');target=null;job++}
 function discover(){
 const root=$('.screen.active')||$('#phone')||document.body,controls=[],seen=new Set()
 if(root.id==='s-home')return
 for(const b of root.querySelectorAll('button,[role=button],input,[onclick]')){
 if(b.closest('[hidden]')||!b.offsetWidth||b.closest('[inert],.sheet:not(.show),.v3-pcard,.v3-cart-item,#v3-sku,#menu'))continue
 let name=(b.getAttribute('aria-label')||b.placeholder||b.innerText||'').trim().split('\n')[0].trim()
 if(!name||name.length>18||seen.has(name)||!/[一-龥]/.test(name))continue
 seen.add(name);b.dataset.inspectLabel=name
 controls.push([name,b.id?'#'+CSS.escape(b.id):'[data-inspect-label="'+CSS.escape(name)+'"]'])
 }
 
 }
 addEventListener('load',()=>setTimeout(discover,400))
 addEventListener('message',e=>{
 if(e.source!==parent)return
 const {inspectItem,sel,mode,uiPick}=e.data||{}
 if(uiPick){clear();setTimeout(discover,450);return}
 if(!inspectItem)return
 clear();const token=job
 setTimeout(()=>{
 if(token!==job)return
 if(mode?.startsWith('cart-'))window.cartScene(mode.slice(5))
 if(['#homeTop','#marketTop','#homeHelp'].includes(sel)){
 const sc=sel==='#marketTop'?$('#s-market .v3-mk-right'):$('#s-home .scroll')
 sc.scrollTop=sc.clientHeight+60
 }
 if(mode==='dress')$('#dressOpen').click()
 if(['sku','single','review','add','share','rule'].includes(mode)){
 App.openProduct(mode==='single'?'p-millet':'p-raw-shrimp')
 if(mode==='share')$('#v3-pd-share').click()
 else if(mode==='rule'){if($('#v3-share-details')?.hidden)$('#v3-share-toggle')?.click()}
 else {$(mode==='add'?'#v3-pd-add':'#v3-pd-buy').click();if(mode==='review')$('#v3-sku .submit-sku').click()}
 }
 setTimeout(()=>{
 if(token!==job)return
 discover();const el=[...document.querySelectorAll(sel)].find(n=>n.getClientRects().length&&n.offsetWidth&&(!n.closest('.screen')||n.closest('.screen.active')))
 let result='当前状态未显示这一项，请检查身份、库存或页面状态。'
 if(el){
 target=el
 const orderRoot=el.closest('#s-order-list,#s-order-detail')
 const sc=el.closest('.scroll')
 if(orderRoot){
   if(sc)sc.scrollTop+=el.getBoundingClientRect().top-sc.getBoundingClientRect().top-(sc.clientHeight-el.offsetHeight)/2
 }else el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'})
 const c=getComputedStyle(el),color=v=>v.replace(/^rgb\((.*)\)$/,(_,s)=>'#'+s.split(',').map(x=>(+x).toString(16).padStart(2,'0')).join('').toUpperCase())
 result='实测尺寸　'+el.offsetWidth+' × '+el.offsetHeight+' px　字号 '+c.fontSize+'　字重 '+c.fontWeight+'　文字 '+color(c.color)+'　底色 '+(c.backgroundColor==='rgba(0, 0, 0, 0)'?'透明':color(c.backgroundColor))+'　圆角 '+c.borderRadius
 el.classList.add('rainFocus')
 }
 parent.postMessage({inspected:inspectItem,result},'*')
 },400)
 },260)
 })
 addEventListener('pointerdown',clear,true)
})()
