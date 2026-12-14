(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tabs=[].slice.call(document.querySelectorAll('.tabs button')),
      bar=document.querySelector('.tabs__bar'),
      hero=document.querySelector('.hero');

  function moveBar(){
    var b=document.querySelector('.tabs button[aria-selected=true]');
    if(!b)return;
    var w=b.firstElementChild.offsetWidth+40;
    bar.style.width=w+'px';
    bar.style.transform='translateX('+(b.offsetLeft+b.offsetWidth/2-w/2)+'px)';
  }
  function show(name,fromClick){
    if(!document.getElementById('p-'+name))name='mission';
    tabs.forEach(function(b){b.setAttribute('aria-selected',b.dataset.tab===name)});
    document.querySelectorAll('.panel').forEach(function(p){p.hidden=p.id!=='p-'+name});
    moveBar();
    if(fromClick){
      history.replaceState(null,'','#'+name);
      if(scrollY>hero.offsetHeight)window.scrollTo({top:hero.offsetHeight,behavior:'auto'});
    }
    update();
  }
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.tab,true)})});
  addEventListener('resize',moveBar);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(moveBar);

  function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
  function anim(dur,fn){var t0=null;(function step(n){if(t0===null)t0=n;var t=Math.min(1,(n-t0)/dur);fn(ease(t));if(t<1)requestAnimationFrame(step)})(performance.now())}
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      io.unobserve(e.target);
      var el=e.target;
      if(reduce)return;
      if(el.classList.contains('v'))anim(1600,function(p){
        el.textContent=Math.round(el.dataset.a*p)+'-'+Math.round(el.dataset.b*p)+el.dataset.s});
      if(el.classList.contains('ring')){
        var arc=el.querySelector('.ring__arc'),num=el.querySelector('.ring__num'),unit=el.querySelector('.ring__unit'),total=+el.dataset.days||7;
        anim(+el.dataset.duration||2800,function(p){
          arc.style.strokeDashoffset=100-100*p;
          var n=Math.min(total,Math.max(1,Math.ceil(p*total-1e-6)));
          num.textContent=n;unit.textContent=lang==='zh'?' 天':(n===1?' day':' days')});
      }
    });
  },{threshold:.5}):null;
  if(io)document.querySelectorAll('.v,.ring').forEach(function(el){io.observe(el)});

  var secs=[].slice.call(document.querySelectorAll('.svc__sec')),busy=false;
  function update(){
    busy=false;
    var idx=-1;
    secs.forEach(function(s,i){
      var r=s.getBoundingClientRect();
      if(r.height&&r.top<=80&&r.bottom>innerHeight*.3)idx=i;
    });
    secs.forEach(function(s,i){s.classList.toggle('on',i===idx)});
  }
  addEventListener('scroll',function(){if(!busy){busy=true;requestAnimationFrame(update)}},{passive:true});
    /* ===== 中英切换 ===== */
  var ZH={
    "About Us":"关于我们","Contact":"联系我们",
    "Smooth Sailing for Every Voyage.":"每一次航行，顺畅无阻。",
    "Marine technology for a sustainable future.":"面向可持续未来的海洋科技。",
    "mission":"使命","technology":"技术","story":"故事","services":"服务",

    "We deliver intelligent, embedded solutions tailored for the marine industry.":"我们为海事行业提供量身定制的智能嵌入式解决方案。",
    "Why MoonShield?":"为什么选择 MoonShield？",
    "Biofouling on a ship's hull slows the vessel down, increases fuel consumption and carbon emissions, and leads to additional hull-cleaning work and economic losses. Moonshield's technology uses ultrasonic devices installed inside the hull to prevent marine organisms from accumulating, thereby reducing fuel consumption and carbon emissions.":"船体生物污损会使船舶航速下降、燃油消耗和碳排放增加，并带来额外的船体清洁工作和经济损失。Moonshield 的技术在船体内部安装超声波装置，防止海洋生物富集，从而降低燃油消耗和碳排放。",

    "Chemical-free ultrasonic protection against biofouling.":"无化学药剂的超声波防生物污损技术。",
    "The ultrasonic anti-biofouling system uses transducers to generate high-frequency vibrations, creating a microscopic cavitation effect on the hull surface. This cavitation disrupts biofilm formation and inhibits the settlement of fouling larvae.":"超声波防生物污损系统利用换能器产生高频振动，在船体表面形成微观空化效应。空化效应可破坏生物膜形成，并抑制污损生物幼体附着。",
    "This technology physically alters the microenvironment at the hull surface to reduce marine biofouling without the use of chemical agents. The system features low power consumption, environmental friendliness, and zero chemical pollution.":"该技术通过物理方式改变船体表面的微环境，在无需使用化学药剂的情况下减少海洋生物污损。系统具有低功耗、环保、零化学污染的特点。",
    "How does it work?":"原理是什么？",
    "A transducer bonded to the inner hull wall vibrates at high frequency. The vibration travels through the plate and creates a microscopic cavitation effect at the surface, disrupting biofilm formation and keeping fouling organisms from settling.":"粘接在船体内壁的换能器以高频振动，振动穿过钢板，在船体表面形成微观空化效应，破坏生物膜形成，阻止污损生物附着。",
    "Our Product":"我们的产品","Hydro Wave Series":"Hydro Wave 系列","Bulk Wave Series":"Bulk Wave 系列",

    "How did it start?":"我们是如何开始的？",
    "We discovered that biofouling predominantly accumulates in a vessel's niche areas—out of sight and notoriously difficult to control. Critical components like the propulsion system, sea chest gratings, seawater piping, and bow thrusters are particularly vulnerable.":"我们发现，生物污损主要积聚在船舶的隐蔽区域——这些地方不易察觉，也很难控制。推进系统、海底门格栅、海水管路和艏侧推等关键部件尤其容易受影响。",
    "Propulsion System":"推进系统","Sea chest grating":"海底门格栅","Seawater piping":"海水管路","Bow thruster":"艏侧推",

    "Confirmation of Proposal and Quote":"方案与报价确认",
    "Select the vessel and share drawings; we return equipment selection, mounting plan and quotation. On site survey (recommended). If possible, our engineers board the vessel to verify conditions and raise the accuracy of the technical proposal.":"选定船舶并提供图纸，我们将返回设备选型、安装方案和报价。建议进行现场勘查：条件允许时，我们的工程师会登船核实现场情况，提高技术方案的准确性。",
    "Cooling System":"冷却系统","Provide us with:":"请提供：",
    "General Arrangement":"总布置图","E/R Arrangement":"机舱布置图","Sea Chest Arrangement":"海底门布置图",
    "Sea Water Cooling / Piping Diagram":"海水冷却 / 管路图","Plate Heat Exchanger / Sea Cooler Datasheet":"板式换热器 / 海水冷却器数据表",
    "Hull":"船体","Shell Expansion Drawing":"外板展开图","Midship Section":"舯剖面图","Tank Arrangement (if possible)":"舱室布置图（如可提供）",

    "Order and Production":"订单与生产",
    "Each vessel is built to its own configuration – typically around a 7-day lead time.":"每艘船按各自配置定制，交付周期通常约 7 天。",

    "Delivery, Installation and Training":"交付、安装与培训",
    "Performs on-board installation and commissioning while the vessel is in dry dock, and provide operating manuals and training.":"在船舶进坞期间进行船上安装与调试，并提供操作手册和培训。",
    "Bulk Wave installation / in Cooling System":"Bulk Wave 安装 / 冷却系统",
    "Area Wave installation / in Ballast Tanker":"Area Wave 安装 / 压载舱",
    "Grind the mounting surface":"打磨安装面","Bond adapter rings (Bulk Wave)":"粘接适配环（Bulk Wave）",
    "Fit transducers, dress cables":"安装换能器，整理线缆","Weld bracket, mount & commission controller":"焊接支架，安装并调试控制器",
    "Our Collaborators":"合作伙伴",

    "See the real impact now.":"立即见证真实成效。","Schedule a call with us.":"与我们预约一次沟通。","Email":"邮件联系",

    "General arrangement":"总布置图","E/R":"机舱","Sea chest":"海底门","Tanks":"舱室","Midship section":"舯剖面图",
    "Tank arrangement":"舱室布置","Shell expansion":"外板展开图","Discharge":"排水口",
    "1 Cooling System":"1 冷却系统","2 Hull":"2 船体",
    "mission":"使命","technology":"技术","background":"背景","services":"服务",

    "National & Regional Regulations":"国家与地区法规",
    "Non-compliance may lead to fines, delays or entry restrictions, depending on local rules. To maintain a hull biofouling management plan can help to reduce compliance risks.":"不合规可能导致罚款、延误或入境限制，具体取决于当地法规。制定并维护船体生物污损管理计划有助于降低合规风险。",
    "Chapter 4 penalties from 10 Jan 2028":"2028 年 1 月 10 日起实施第 4 章罚则",
    "NORMAM-401/DPC obligations remain in force during transition":"过渡期内 NORMAM-401/DPC 义务继续有效",
    "Brazil":"巴西",
    "Mandatory PAR from 1 May 2025":"2025 年 5 月 1 日起强制执行 PAR",
    "CRMS since Oct 2023. Inspection guidance updated in 2026.":"CRMS 自 2023 年 10 月起实施，检查指南已于 2026 年更新。",
    "New Zealand":"新西兰",
    "Education phase ended 15 Dec 2023":"宣导期已于 2023 年 12 月 15 日结束",
    "Rules since Jun 2022. Non-commercial PAR updated Jun 2026.":"法规自 2022 年 6 月起实施，非商业 PAR 已于 2026 年 6 月更新。",
    "Australia":"澳大利亚",
    "Rules since 2017. Vessels >= 300 GRT capable of carrying ballast.":"法规自 2017 年起实施，适用于总吨位 ≥ 300 且可载压载水的船舶。",
    "California, US":"美国加利福尼亚州",
  };
  var lang='en',lb=document.getElementById('lang');
  try{lang=localStorage.getItem('lang')||'en'}catch(e){}
  function norm(s){return s.replace(/\s+/g,' ').trim()}
  function setLang(l){
    lang=l;
    try{localStorage.setItem('lang',l)}catch(e){}
    document.documentElement.lang=l==='zh'?'zh-CN':'en';
    document.title=l==='zh'?'Moonshield | 每一次航行，顺畅无阻':'Moonshield | Smooth Sailing for Every Voyage';
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      return /^(SCRIPT|STYLE|IFRAME|NOSCRIPT)$/.test(n.parentNode.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
    var n;
    while(n=w.nextNode()){
      if(n.__en===undefined){
        var k=norm(n.nodeValue);
        if(!ZH[k])continue;
        n.__en=n.nodeValue;n.__k=k;
      }
      n.nodeValue=l==='zh'?n.__en.replace(n.__en.trim(),ZH[n.__k]):n.__en;
    }
    document.querySelectorAll('.ring__unit').forEach(function(u){u.textContent=l==='zh'?' 天':' days'});
    if(lb){lb.children[0].classList.toggle('on',l==='zh');lb.children[1].classList.toggle('on',l==='en')}
    moveBar();
    moveBar();
    document.querySelectorAll('iframe.emb').forEach(function(f){
      try{ f.contentWindow.postMessage({type:'lang', lang:l}, '*'); }catch(e){}
    });
  }
  if(lb)lb.addEventListener('click',function(e){e.preventDefault();setLang(lang==='zh'?'en':'zh')});
  show(location.hash.slice(1)||'mission');
    setLang(lang);
})();
