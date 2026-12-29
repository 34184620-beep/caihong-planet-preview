/* 合作社 05。静态文件内演示，不登录、不传输、不调用支付。
 * featured 取 events 中的一个键；没有当期活动时改为 null，首页自动收起整块。
 */
window.Coop05 = (() => {
  'use strict';
  const featured = 'muffin';
  const home = 's-rainbow-say';
  const routes = {demand:'s-coop-demand', pick:'s-coop-pick', event:'s-coop-events', history:'s-rc-history', detail:'s-coop-event'};
  const icons = {demand:'demand', pick:'choice', event:'events'};
  const groups = {origin:'基地溯源', craft:'产品共创', eat:'社员生活'};
  const example = '想要适合两个人的小份蔬菜箱';
  const requests = {
    mango: ['mango','芒果能按成熟度搭配吗？','这样可以分几天吃。'],
    apple: ['apple','想要小个头的苹果，','方便孩子带去学校。'],
    yogurt:['yogurt','想要不加糖的原味酸奶，','自己配水果吃。']
  };
  const questions = {
    fruit: {title:'下一款水果，你想先尝哪种？', short:'下一款水果', choices:['樱桃','芒果'], pictures:['cherry-choice','mango-choice']},
    box: {title:'蔬菜箱里想多放哪些菜？', short:'蔬菜箱', choices:['叶菜','根茎菜','菌菇'], multi:true, image:'greens', note:'叶菜、根茎菜、菌菇，可多选'},
    apple: {title:'苹果，你喜欢哪种口感？', short:'苹果口感', choices:['清脆多汁','绵软细腻'], image:'apple', note:'清脆多汁，还是绵软细腻？'}
  };
  const events = {
    muffin: {
      kind:'taste', label:'新品试吃', title:'果粒麦芬，想请你先尝尝', short:'果粒麦芬试吃',
      note:'尝尝甜度，聊聊果粒够不够多。', action:'去报名',
      intro:['咬一口，果粒够不够多？甜度合不合适？','如果再做一版，你希望我们改哪一点？'],
      steps:[['提交报名','点击「提交报名」仅作本机演示。'],['查看试吃安排','到「我的参与」查看报名进度和试吃安排。'],['说说试吃感受','尝过以后，回到活动页写下你的感受。']],
      feedback:'想和我们分享哪些试吃感受？', placeholder:'比如，甜度刚好，想再多一点果粒。'
    },
    workshop: {
      kind:'meet', label:'线下手作', title:'一起动手包汤圆', short:'线下包汤圆',
      note:'和面、包馅，再围桌吃一碗。', action:'看安排',
      intro:['一起练习揉面和收口，最后煮一锅汤圆。','时间和地点待定，意向登记仅作本机演示。'],
      steps:[['一起和面','把糯米面团分成小份，搓圆、按出小窝。'],['包馅收口','两人一组，把馅料包进面团，轻轻收紧。'],['下锅分享','看看哪一种收口方法能把馅包得更稳。']],
      feedback:'你希望现场多练哪一步？', placeholder:'比如，想学怎么包得饱满又不露馅。'
    }
  };
  // 首页只放六篇设计稿中的笔记。原商品笔记继续使用原型内的 NOTES 和商品详情。
  const stories = [
    {id:'coop-tea', image:'tea', type:'origin', by:'茶园手记', title:['山坡上的茶树，为什么','要种成一垄一垄的？'],
      body:['顺着照片看，茶树沿着坡面排成一行行绿带，行间留出了采茶人落脚的地方。','这样的行道方便采摘、修剪和搬运。沿等高线布置的茶垄，也能让顺坡流下的雨水慢一些。','下次看茶园，可以找找垄间的小路，看看它们如何绕过山坡。']},
    {id:'coop-cherry', image:'cherry', type:'craft', by:'选品讨论', title:['挑樱桃，你更在意','甜度还是脆度？'],
      body:['同样一碗樱桃，有人先挑甜的，有人喜欢咬下去那一下清脆。','你最在意的是入口的甜味、果肉的脆度，还是一点点酸味？告诉我们你的偏好，选品时就能把问题问得更具体。'],
      action:['说说我的口感偏好','demand','挑樱桃时，我最在意']},
    {id:'coop-oats', image:'oats', type:'eat', by:'早餐分享', title:['把白粥换成燕麦，','我的两周早餐记录'],
      body:['第一周，早晨煮一小锅燕麦，配个水煮蛋。第二周，我把香蕉切片铺在上面，给简单的早餐换个口感。','我喜欢保留一点颗粒感。家人更喜欢软糯的，就再多煮一会儿。早上赶时间，也能提前把碗和需要的配料摆好。']},
    {id:'coop-mango', image:'mango', type:'eat', by:'厨房小记', title:['芒果花刀这样切，','轻轻一翻就能吃'],
      body:['先洗净芒果，沿果核两侧切下果肉。把带皮的一面放在砧板上，切出间距接近的方格，别切穿果皮。','放下刀，从果皮一面轻轻向上顶，让果肉一块块散开。用勺子沿果皮取下，拌酸奶也很方便。']},
    {id:'coop-box', image:'greens', type:'craft', by:'选品讨论', title:['给家里配一箱菜，','你想多放哪几样？'],
      body:['常在家开火，可能希望有几样随手就能炒的叶菜。每周只做几顿饭，耐放的根茎菜可能更合适。','选一选你家常用的菜，可以多选。想调整每样的分量，也可以单独提需求。'],
      action:['一起选蔬菜','pick','box']},
    {id:'coop-dumplings', image:'dumplings', type:'eat', by:'手作分享', title:['自己动手包汤圆，','怎么收口不露馅？'],
      body:['取一小团糯米面团搓圆，用拇指慢慢压出小窝。馅料放在中间，边缘留出能捏合的一圈。','一手托住底部，一手转着把四周的面皮往上推。等看不见馅了，捏紧收口，再在掌心轻轻搓圆。'],
      action:['看看线下手作安排','detail','workshop']}
  ];
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const image = (name,alt='') => `<img src="coop05/${name}.png" alt="${escape(alt)}">`;
  const arrow = '<i aria-hidden="true" class="c05-next"></i>';
  const tick = '<i aria-hidden="true" class="c05-tick"></i>';
  const muffin = `<span class="c05-muffin">${image('muffin','果粒麦芬')}</span>`;
  const clean = v => typeof v === 'string' ? v.trim() : '';
  const normal = v => clean(v).replace(/\s+/g,' ');
  const validText = v => Boolean(clean(v)) && v.length<=300;
  const list = v => Array.isArray(v) ? v : [];
  const $ = id => document.getElementById(id);

  function install(app, oldNotes, openNote) {
    const key='rainbow-coop-05';
    let memoryOnly=false, invalid=false;
    function read(k) {
      try {
        const value=localStorage.getItem(k);
        if(value===null)return {};
        const obj=JSON.parse(value);
        if(obj && typeof obj==='object' && !Array.isArray(obj))return obj;
        if(k===key)invalid=true;
      } catch(err) {
        if(k===key){memoryOnly=true;invalid=err instanceof SyntaxError}
      }
      return {};
    }
    const legacy=read('coop-demo-v1'); // 旧键只读，保留未识别字段、历史选择与认购状态。
    const oldRequests=[...new Set(list(legacy.requests).filter(validText).map(clean))];
    const stages={open:'认购中',held:'已付意向金',due:'待付尾款',paid:'已付清',making:'生产中',failed:'未达标',cancel:'已退出'};
    const oldEgg=Object.hasOwn(stages,legacy.egg)?stages[legacy.egg]:'';
    const oldOats=clean(legacy.oats);
    function sanitize(raw){
      const data={requests:[], support:[], votes:{}, bookings:{}};
      for(const row of list(raw.requests)){
        if(validText(row?.text)&&!data.requests.some(r=>normal(r.text)===normal(row.text)))
          data.requests.push({text:clean(row.text),extra:list(row.extra).filter(validText).map(clean)});
      }
      data.support=Object.keys(requests).filter(id=>list(raw.support).includes(id));
      for(const [id,q] of Object.entries(questions)){
        const selections=q.choices.filter(v=>list(raw.votes?.[id]).includes(v));
        if(selections.length)data.votes[id]=q.multi?selections:selections.slice(0,1);
      }
      for(const id of Object.keys(events)){
        const booking=raw.bookings?.[id];
        if(booking?.joined===true)data.bookings[id]={joined:true,feedback:clean(booking.feedback).slice(0,300)};
      }
      return data;
    }
    let data=sanitize(read(key));
    let filter='all', noteTab='all', archive=false, phase='open', kind='all', eventId='muffin', pollId='fruit';
    let draft={}, supplements=new Map(), feedbackDraft={};
    function save(message){
      if(!memoryOnly&&!invalid) {
        try{localStorage.setItem(key,JSON.stringify(data))}
        catch{memoryOnly=true}
      }
      app.toast(message+((memoryOnly||invalid)?' · 仅本次预览':' · 仅本机演示'),2000);
    }
    function switchGroup(selector,field,current){
      document.querySelectorAll(selector).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[field]===current)));
    }
    function jump(id){
      // 从记录进入详情后再次点“我的参与”，回到已有那一层，避免相互叠页。
      const at=app.stack.lastIndexOf(id);
      if(at<0){app.go(id);return}
      app.stack.length=at+1;
      app._show(id,'enter-left');
    }
    function goRecords(type){
      filter=type;
      jump(routes.history);
      $('rc-history').parentElement.scrollTop=0;
    }
    function openEvent(id){
      if(!Object.hasOwn(events,id))return;
      eventId=id;
      jump(routes.detail);
    }
    function openPick(id){
      if(!Object.hasOwn(questions,id))return;
      phase='open';pollId=id;
      jump(routes.pick);
      $('coop-polls').parentElement.scrollTop=0;
    }
    function goMain(id){
      if(id===routes.history)filter='all';
      if(id===routes.pick){phase='open';pollId='fruit'}
      if(id===routes.event)kind='all';
      jump(id);
    }
    function feature(){
      const host=$('coop-feature'),ev=events[featured];
      if(!ev){host.replaceChildren();return}
      const label=data.bookings[featured]?'查看进度':ev.action;
      host.innerHTML=`<button type="button" class="c05-invite" data-event="${featured}">
        <span class="c05-copy"><small>${ev.label}</small><b>${ev.title}</b><span class="c05-button">${label}${arrow}</span></span>
        ${featured==='muffin'?muffin:image('workshop')}</button>`;
    }
    function renderNotes(){
      switchGroup('#v3-xhs-tabs [data-nt]','nt',noteTab);
      const items=stories.filter(n=>noteTab==='all'||noteTab===n.type);
      const current=items.map(n=>`<button class="c05-story-card" data-nid="${n.id}">
        ${image(n.image)}<b>${n.title.join('<br>')}</b><small><span>${groups[n.type]}</span><i></i>${n.by}</small></button>`).join('');
      const more=oldNotes.filter(n=>noteTab==='all'?archive:n.type===noteTab);
      $('v3-xhs-grid').innerHTML=current+(more.length?`<section class="c05-archive"><h3>更多笔记</h3>${more.map(n=>
        `<button data-nid="${escape(n.id)}">${escape(n.title)}${arrow}</button>`).join('')}</section>`:'');
    }
    function renderDetail(id){
      const n=stories.find(item=>item.id===id);
      if(!n)return false;
      $('v3-nd-body').innerHTML=`<article class="c05-story">${image(n.image,n.title.join(''))}
        <small>${groups[n.type]} · ${n.by}</small><h2>${n.title.join('')}</h2>
        ${n.body.map(text=>`<p>${text}</p>`).join('')}
        ${n.action?`<button class="c05-primary" data-story-action="${n.id}">${n.action[0]}${arrow}</button>`:''}</article>`;
      return true;
    }
    function allNotes(){
      noteTab='all';archive=true;
      app.tab(home);
      const tabs=$('v3-xhs-tabs');
      $(home).querySelector('.scroll').scrollTop=tabs.offsetTop-$(home).querySelector('.scroll').offsetTop-38;
    }

    const demand=$('coop-demand-text');
    function count(){ $('coop-count').textContent=demand.value.length+' / 300' }
    demand.addEventListener('input',count);
    function checkText(field,message){
      if(!clean(field.value)){app.toast(message);field.focus();return false}
      if(field.value.length>300){app.toast('请控制在 300 字以内');field.focus();return false}
      return true;
    }
    $('coop-form').addEventListener('submit',e=>{
      e.preventDefault();
      if(app.stack.at(-1)!==routes.demand)return;
      if(!checkText(demand,'请先写下你的需求'))return;
      const text=clean(demand.value);
      const duplicate=[...oldRequests,...data.requests.map(r=>r.text)].some(v=>normal(v)===normal(text));
      if(!duplicate)data.requests.unshift({text,extra:[]});
      demand.value='';count();
      if(duplicate)app.toast('这条需求已记录，可直接补充');
      else save('需求已记录');
      goRecords('demand');
    });
    function supportLabel(id){
      const active=data.support.includes(id);
      return (active?tick:'<i class="c05-plus" aria-hidden="true"></i>')+(active?'已支持':'我也想要');
    }
    function renderSupports(){
      count();
      $('coop-supports').innerHTML=Object.entries(requests).map(([id,[img,line1,line2]])=>
        `<article class="c05-support">${image(img)}<p>${line1}<br>${line2}</p>
          <button class="c05-support-btn" data-support="${id}" aria-pressed="${data.support.includes(id)}">${supportLabel(id)}</button></article>`).join('');
    }
    function toggleSupport(id,b){
      if(!Object.hasOwn(requests,id))return;
      const active=data.support.includes(id);
      if(active)data.support=data.support.filter(v=>v!==id);else data.support.push(id);
      if(b.closest('#rc-history'))renderRecords();
      else {b.setAttribute('aria-pressed',String(!active));b.innerHTML=supportLabel(id)}
      save(active?'已取消支持':'已支持，已记入「我的参与」');
    }

    function selected(){
      // “选中”是待确认草稿，按确认才生成记录。草稿和已保存选项分别保留。
      if(!draft[pollId])draft[pollId]=[...(data.votes[pollId]||[questions[pollId].choices[0]])];
      return draft[pollId];
    }
    function voteText(){
      if(!data.votes[pollId])return '确认选择';
      return data.votes[pollId].join('|')===selected().join('|')?'查看我的选择':'更新选择';
    }
    function renderPolls(){
      switchGroup('[data-coop-phase]','coopPhase',phase);
      const host=$('coop-polls');
      if(phase==='past'){
        host.innerHTML=`<section class="c05-previous"><h2>往期结果</h2>
          ${oldOats?`<article><h3>早餐燕麦包装</h3><p class="c05-hint">我上次选了「${escape(oldOats)}」</p></article>`:''}
          <p class="c05-hint">暂无已公布的选品结果。征集结束后，可在这里回看。</p>
          <button class="c05-primary" data-coop-phase="open">看看正在征集的商品</button></section>`;
        return;
      }
      const q=questions[pollId],chosen=selected();
      host.innerHTML=`<h2 class="c05-poll-title">${q.title}</h2>
        ${q.pictures?'':`<img class="c05-poll-banner" src="coop05/${q.image}.png" alt="">`}
        ${q.multi?'<p class="c05-hint">可多选，请至少选一项。</p>':''}
        <div class="c05-choices${q.pictures?'':' c05-multi'}" role="group" aria-label="${q.title}">
          ${q.choices.map((v,i)=>`<button data-coop-choice="${i}" aria-pressed="${chosen.includes(v)}">
          ${q.pictures?image(q.pictures[i]):''}<b>${v}<i>${tick}</i></b></button>`).join('')}
        </div>
        <button id="coop-confirm" class="c05-primary" data-vote="save">${voteText()}</button>
        <h2 class="c05-more">更多征集</h2>
        ${Object.entries(questions).filter(([id])=>id!==pollId).map(([id,other])=>
          `<button class="c05-subpoll" data-poll="${id}">${image(other.image||other.pictures[0])}
            <span><b>${other.title}</b><small>${data.votes[id]?'已选 · '+data.votes[id].join('、'):other.note||other.choices.join('、')}</small></span>${arrow}</button>`).join('')}`;
    }
    function choose(index){
      const q=questions[pollId],v=q.choices[index],sel=selected();
      if(!v)return;
      draft[pollId]=q.multi?q.choices.filter(x=>x===v?!sel.includes(x):sel.includes(x)):[v];
      $('coop-polls').querySelectorAll('[data-coop-choice]').forEach((node,i)=>node.setAttribute('aria-pressed',String(selected().includes(q.choices[i]))));
      $('coop-confirm').textContent=voteText();
    }
    function confirmVote(){
      if(!selected().length)return app.toast('请至少选一项');
      const prev=data.votes[pollId];
      if(prev?.join('|')===selected().join('|'))return goRecords('pick');
      data.votes[pollId]=[...selected()];
      $('coop-confirm').textContent=voteText();
      save(prev?'选择已更新':'选择已记录');
    }
    function media(id){
      return id==='muffin'?muffin:image('workshop','手工汤圆下锅');
    }
    function category(ev){return `<small class="c05-kind${ev.kind==='meet'?' c05-green':''}">${ev.label}</small>`}
    function renderEvents(){
      switchGroup('[data-coop-kind]','coopKind',kind);
      $('coop-events').innerHTML=Object.entries(events).filter(([,ev])=>kind==='all'||ev.kind===kind).map(([id,ev])=>
        `<article class="c05-event-card">
          <button class="c05-event-media" data-event="${id}" aria-label="查看${ev.short}详情">${media(id)}</button>
          <div class="c05-event-text"><div>${category(ev)}<h2>${ev.title}</h2><p>${ev.note}</p></div>
            <button class="c05-button${id==='muffin'?'':' c05-pale'}" data-event="${id}">${data.bookings[id]?'查看进度':ev.action}</button>
          </div></article>`).join('');
    }
    function renderEvent(){
      const ev=events[eventId], booking=data.bookings[eventId], meet=ev.kind==='meet';
      const form=booking?`<section class="c05-saved" role="status"><b>${booking.feedback?'反馈已记录':meet?'参与意向已登记':'报名已提交'}</b>
        <button class="c05-text-link" data-withdraw="${eventId}">${meet?'撤回意向':'撤回报名'}</button>
        <p>仅本机演示，未发送报名信息。${meet?'时间和地点待定。':'试吃安排待定。'}</p>
        ${booking.feedback?`<p>我的反馈 · ${escape(booking.feedback)}</p>`:''}</section>`:'';
      $('coop-event-body').innerHTML=`<div class="c05-event-media">${media(eventId)}</div>
        <div class="c05-detail">${category(ev)}<h2>${ev.title}</h2><p>${ev.intro.join('<br>')}</p></div>
        ${form}<div class="c05-steps"><h3>${meet?'活动安排':'怎么参与'}</h3><ol>
        ${ev.steps.map(([heading,note],i)=>`<li><span>${i+1}</span><b>${heading}</b><p>${note}</p></li>`).join('')}</ol></div>
        ${booking?`<form class="c05-editor c05-feedback" data-feedback="${eventId}" novalidate autocomplete="off">
          <label for="coop-feedback">${ev.feedback}</label>
          <textarea maxlength="300" id="coop-feedback" required placeholder="${ev.placeholder}"></textarea>
          <div><small class="c05-hint">仅本机预览，请勿填写个人信息</small>
          <button class="c05-button c05-pale" type="submit">${booking.feedback?'更新反馈':'保存反馈'}</button></div></form>`:''}`;
      if(booking)$('coop-feedback').value=feedbackDraft[eventId]??booking.feedback;
      $('coop-event-foot').innerHTML=booking?
        '<button class="c05-primary" data-coop-records="event">查看我的报名</button>':
        `<button class="c05-primary" data-register="${eventId}">${meet?'登记参与意向':'提交报名'}</button>`;
    }
    function register(id){
      if(id!==eventId||data.bookings[id])return;
      data.bookings[id]={joined:true,feedback:''};
      save(id==='muffin'?'报名已记录':'意向已登记');
      renderEvent();
      $('coop-event-body').scrollTop=0;
    }
    function withdraw(id){
      if(id!==eventId||!data.bookings[id])return;
      app.confirm('撤回这次本机演示记录？相关反馈也会一并移除。',()=>{
        delete data.bookings[id];delete feedbackDraft[id];renderEvent();save('已撤回');
      },'撤回','保留');
    }
    $('coop-event-body').addEventListener('input',e=>{
      if(e.target.id==='coop-feedback')feedbackDraft[eventId]=e.target.value;
    });
    $('coop-event-body').addEventListener('submit',e=>{
      e.preventDefault();
      const field=$('coop-feedback'),booking=data.bookings[eventId];
      if(!booking||!field||!checkText(field,'请写下你的感受或建议'))return;
      if(booking.feedback===clean(field.value))return app.toast('反馈已经保存');
      booking.feedback=clean(field.value);delete feedbackDraft[eventId];
      renderEvent();$('coop-event-body').scrollTop=0;save('反馈已记录');
    });

    function record(type,status,body,fresh=false){
      return `<article class="c05-record" data-record-type="${type}">
        <img src="coop05/${icons[type]}.svg" alt="">
        <header><b>${{demand:'我的需求',pick:'我的选品',event:'我的活动'}[type]}</b><small class="${fresh?'c05-new':''}">${status}</small></header>${body}</article>`;
    }
    function mini(picture,title,attr,label){
      return `<button class="c05-mini" ${attr}>${picture}<span><b>${escape(title)}</b><small>${label}${arrow}</small></span></button>`;
    }
    function demandRows(){
      const rows=[...data.requests];
      for(const text of oldRequests){
        if(!rows.some(row=>normal(text)===normal(row.text)))rows.push({text,extra:[],legacy:true});
      }
      return rows;
    }
    function examplesOnly(){
      return filter==='all'&&!data.requests.length&&!oldRequests.length&&!data.support.length&&
        !oldOats&&!oldEgg&&!Object.keys(data.votes).length&&!Object.keys(data.bookings).length;
    }
    function demandEntry(row,index,sample){
      const reply=sample||row.text===example;
      const fresh=reply&&!row.extra.length;
      const status=sample?'示例 · 有新回复':row.extra.length?'已补充':reply?'有新回复':row.legacy?'原有记录':'已提交';
      const content=`<h3>${escape(row.text)}</h3><div class="c05-reply">
        ${reply?'<b>合作社回复'+(sample?'':' · 示例')+'</b><p>你们一周在家做几顿饭？<br>平时最想搭配哪几样菜？</p>':!row.extra.length?'<p>需求已记在本机，暂无回复。</p>':''}
        ${row.extra.map(text=>`<p class="c05-addition">我的补充 · ${escape(text)}</p>`).join('')}
        <button class="c05-button" data-supplement="${index}">补充需求</button>
        <form data-extra="${index}" class="c05-editor" hidden novalidate autocomplete="off">
          <textarea aria-label="补充需求" maxlength="300" required placeholder="比如，每周在家做三顿饭，想多配些叶菜。"></textarea>
          <small class="c05-hint">仅本机预览，请勿填写个人信息</small>
          <div><button type="button" class="c05-text-link" data-drop-extra="${index}">取消</button>
          <button type="submit" class="c05-button">保存补充</button></div>
        </form></div>`;
      return record('demand',status,content,fresh);
    }
    function fromIndex(i){return i==='demo'?{text:example,extra:[]}:demandRows()[Number(i)]}
    function editor(i,open){
      const row=fromIndex(i);
      if(!row)return;
      const panel=$('rc-history').querySelector(`[data-extra="${i}"]`);
      const btn=$('rc-history').querySelector(`[data-supplement="${i}"]`);
      if(!panel||!btn)return;
      panel.hidden=!open;btn.hidden=open;
      if(open){
        const field=panel.querySelector('textarea');
        field.value=supplements.get(row.text)||'';
        field.focus();
      }else{
        supplements.delete(row.text);btn.focus();
      }
    }
    $('rc-history').addEventListener('input',e=>{
      const panel=e.target.closest('[data-extra]');
      if(panel){const row=fromIndex(panel.dataset.extra);if(row)supplements.set(row.text,e.target.value)}
    });
    $('rc-history').addEventListener('submit',e=>{
      e.preventDefault();
      const row=fromIndex(e.target.dataset.extra);
      const field=e.target.querySelector('textarea');
      if(!row||!field||!checkText(field,'请先写下补充内容'))return;
      const v=clean(field.value);
      if([row.text,...row.extra].some(text=>normal(text)===normal(v)))return app.toast('这段内容已在需求中');
      data.requests=data.requests.filter(item=>item.text!==row.text);
      data.requests.unshift({text:row.text,extra:[...row.extra,v]});
      supplements.delete(row.text);save('补充已记录');renderRecords();
      $('rc-history').parentElement.scrollTop=0;
    });
    function renderRecords(){
      switchGroup('[data-filter-record]','filterRecord',filter);
      const visible=type=>filter==='all'||filter===type;
      const sample=examplesOnly();
      const out=[];
      if(visible('demand')){
        if(sample)out.push(demandEntry({text:example,extra:[]},'demo',true));
        demandRows().forEach((row,i)=>out.push(demandEntry(row,i,false)));
        for(const id of data.support){
          const [,t,u]=requests[id];
          out.push(record('demand','我支持的',`<div class="c05-strip"><p>${t}${u}</p><button class="c05-link" data-support="${id}" aria-pressed="true">取消支持</button></div>`));
        }
      }
      if(visible('event')){
        for(const [id,ev] of Object.entries(events)){
          const booking=data.bookings[id];
          if(!booking&&!(sample&&id==='muffin'))continue;
          const status=sample?'示例 · 报名已提交':booking.feedback?'已反馈':id==='muffin'?'报名已提交':'意向已登记';
          out.push(record('event',status,mini(media(id),ev.short,`data-event="${id}"`,sample?'查看活动':id==='muffin'?'查看报名进度':'查看活动安排')));
        }
      }
      if(visible('pick')){
        for(const [id,q] of Object.entries(questions)){
          const votes=data.votes[id]||(sample&&id==='fruit'?['樱桃']:null);
          if(!votes)continue;
          const img=q.image||q.pictures[q.choices.indexOf(votes[0])];
          out.push(record('pick',sample?'示例 · 征集中':'征集中',mini(image(img),q.short+'，我选了'+votes.join('、'),`data-poll="${id}"`,'查看征集')));
        }
        if(oldOats)out.push(record('pick','历史记录',mini(image('oats'),'早餐燕麦 · '+oldOats,'data-old-record="oats"','查看原有记录')));
        if(oldEgg)out.push(record('pick','历史记录',`<button class="c05-strip" data-old-record="egg">家庭装鸡蛋 · ${oldEgg}${arrow}</button>`));
      }
      if(!out.length){
        const [message,label]={event:['还没有报名活动','去看社员活动'],pick:['还没有确认选品','去共同选品'],demand:['还没有提出或支持的需求','去提需求']}[filter];
        out.push(`<div class="c05-center"><h3>${message}</h3><button class="c05-link" data-coop-go="${routes[filter]}">${label}${arrow}</button></div>`);
      }
      $('rc-history').innerHTML=out.join('')+
        (sample?'<p class="c05-history-foot">以上是示例，参与后这里会显示你的本机记录。</p>':
         `<p class="c05-history-foot">${memoryOnly||invalid?'存储不可用，新记录仅在本次预览保留。':'本机演示记录，未向外发送。'}</p>`);
    }
    function legacyDetail(){
      $('rc-detail').innerHTML=`<h2 style="margin-top:18px">原有参与记录</h2>
        <section class="c05-old">${oldOats?`<p>早餐燕麦 · ${escape(oldOats)}</p>`:''}
        ${oldEgg?`<p>家庭装鸡蛋 · ${oldEgg}</p>`:''}${!oldEgg&&!oldOats?'暂无旧版选品记录':''}</section>
        <p class="c05-hint">这里只读原型中的历史演示状态，未产生交易。</p>
        <button class="c05-link" data-coop-records="all">查看我的参与${arrow}</button>`;
    }
    function handle(e){
      const b=e.target.closest('button');
      if(!b||b.disabled)return;
      const x=b.dataset;
      if(x.coopGo)return goMain(x.coopGo);
      if(x.coopRecords)return goRecords(x.coopRecords);
      if(x.event)return openEvent(x.event);
      if(x.nt){noteTab=x.nt;archive=false;return renderNotes()}
      if(x.nid)return openNote(x.nid);
      if(x.storyAction){
        const [,where,value]=stories.find(n=>n.id===x.storyAction).action;
        if(where==='detail')return openEvent(value);
        if(where==='pick')return openPick(value);
        if(!demand.value){demand.value=value;count()}
        return goMain(routes.demand);
      }
      if(x.support)return toggleSupport(x.support,b);
      if(x.coopPhase){phase=x.coopPhase;renderPolls();$('coop-polls').parentElement.scrollTop=0;return}
      if(x.coopChoice!==undefined)return choose(Number(x.coopChoice));
      if(x.vote)return confirmVote();
      if(x.poll)return openPick(x.poll);
      if(x.coopKind){kind=x.coopKind;renderEvents();return}
      if(x.filterRecord){filter=x.filterRecord;renderRecords();return}
      if(x.register)return register(x.register);
      if(x.withdraw)return withdraw(x.withdraw);
      if(x.supplement!==undefined)return editor(x.supplement,true);
      if(x.dropExtra!==undefined)return editor(x.dropExtra,false);
      if(x.oldRecord)return jump('s-rc-detail');
    }
    document.querySelectorAll('.screen.c05, #v3-nd-body').forEach(root=>root.addEventListener('click',handle));
    const renderers={
      [home]:()=>{feature();renderNotes()}, [routes.demand]:renderSupports,
      [routes.pick]:renderPolls, [routes.event]:renderEvents, [routes.history]:renderRecords,
      [routes.detail]:renderEvent, 's-rc-detail':legacyDetail
    };
    for(const id of [...Object.keys(renderers),'s-coop-about','s-note-detail']){
      app.on(id,el=>{
        if(id!==home&&app.stack.length===1&&!(location.hash==='#'+id&&/fromPersonal=1|mineOrigin=1/.test(location.search))){
          app.stack.unshift(home);
          if(id===routes.detail)app.stack.splice(1,0,routes.event);
        }
        const back=el.querySelector('.nav-bar .back');
        if(back)back.setAttribute('aria-label','返回');
        renderers[id]?.();
      });
    }
    app.on('s-farm-print',()=>{
      // 原型目录的旧走访页仍可单独打开，不在新版首页增加入口。
      const picture=$('coop-print');
      if(picture&&!picture.getAttribute('src')){
        picture.src='assets/story-11.jpg';picture.alt='走进番茄大棚';
      }
    });
    if(parent!==window)addEventListener('message',e=>{
      if(e.source!==parent)return;
      const id=e.data?.coopReviewJump;
      if(!id||!(Object.hasOwn(renderers,id)||id==='s-note-detail'||id==='s-coop-about'))return;
      if(id===routes.history)filter='all';
      if(id===routes.event)kind='all';
      if(id===routes.detail)eventId='muffin';
      if(id===routes.pick){phase='open';pollId='fruit'}
      if(id===home){noteTab='all';archive=false}
      if(id==='s-note-detail')app.state.curNoteId='n-egg-1';
      app.jump(id);
      parent.postMessage({coopReviewReady:id},'*');
    });
    return {renderNotes,renderDetail,allNotes};
  }
  return {install};
})();
