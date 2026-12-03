(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var store={get:function(k,d){try{var v=localStorage.getItem('sumoos.'+k);return v===null?d:v}catch(e){return d}},set:function(k,v){try{localStorage.setItem('sumoos.'+k,v)}catch(e){}}};

/* ---------- i18n ---------- */
var T={
en:{search:'Search apps',apps:'Apps',restart:'Restart',lang:'AR',close:'Close',minimize:'Minimize',maximize:'Maximize',openTab:'Open in new tab',
 gamr:'GAMR Restaurant',bones:'Bones Presentation',portfolio:'Designer Portfolio',dsa:'DSA Site',notepad:'Notepad',terminal:'Terminal',about:'About Tito',settings:'Settings',
 gamr_d:'Cinematic restaurant site',bones_d:'Scroll-driven anatomy deck',portfolio_d:'Selected design work',dsa_d:'Data structures notes',
 np_ph:'Start typing. Your note saves on this device.',np_clear:'Clear',np_save:'Download',np_saved:'Saved',words:'words',
 ab_role:'Designer and web builder',ab_p:'I build interactive websites and presentations. This desktop is one more of them: every app in it is a real project, running live.',
 ab_projects:'Projects',ab_info:'System',ab_os:'System',ab_by:'Built by',ab_home:'Home',ab_gh:'GitHub profile',
 st_wall:'Wallpaper',st_lang:'Language',st_reset:'Reset desktop layout',st_sys:'System',w_aurora:'Aurora',w_dawn:'Dawn',w_forest:'Forest',
 ctx_wall:'Next wallpaper',ctx_lang:'Switch to Arabic',ctx_reset:'Reset icon layout',ctx_term:'Open Terminal',loading:'Loading',g_night:'Good night',g_morn:'Good morning',g_aft:'Good afternoon',g_eve:'Good evening'},
ar:{search:'ابحث في التطبيقات',apps:'التطبيقات',restart:'إعادة تشغيل',lang:'EN',close:'إغلاق',minimize:'تصغير',maximize:'تكبير',openTab:'فتح في تبويب جديد',
 gamr:'مطعم جمر',bones:'عرض العظام',portfolio:'معرض التصميم',dsa:'موقع هياكل البيانات',notepad:'المفكرة',terminal:'الطرفية',about:'عن تيتو',settings:'الإعدادات',
 gamr_d:'موقع مطعم سينمائي',bones_d:'عرض تشريح بالتمرير',portfolio_d:'أعمال تصميم مختارة',dsa_d:'ملاحظات هياكل البيانات',
 np_ph:'ابدأ الكتابة. ملاحظتك تُحفظ على هذا الجهاز.',np_clear:'مسح',np_save:'تنزيل',np_saved:'تم الحفظ',words:'كلمة',
 ab_role:'مصمم ومطور مواقع',ab_p:'أبني مواقع وعروضاً تفاعلية. وهذا السطح واحد منها: كل تطبيق فيه مشروع حقيقي يعمل مباشرة.',
 ab_projects:'المشاريع',ab_info:'النظام',ab_os:'النظام',ab_by:'من تصميم وبناء',ab_home:'الصفحة',ab_gh:'حساب جيت هب',
 st_wall:'الخلفية',st_lang:'اللغة',st_reset:'إعادة ترتيب الأيقونات',st_sys:'النظام',w_aurora:'الشفق',w_dawn:'الفجر',w_forest:'الغابة',
 ctx_wall:'الخلفية التالية',ctx_lang:'التبديل إلى الإنجليزية',ctx_reset:'إعادة ترتيب الأيقونات',ctx_term:'فتح الطرفية',loading:'جارٍ التحميل',g_night:'تصبح على خير',g_morn:'صباح الخير',g_aft:'مساء الخير',g_eve:'مساء النور'}
};
var lang=store.get('lang','en'); if(!T[lang])lang='en';
function t(k){return T[lang][k]||T.en[k]||k}

/* ---------- icons ---------- */
var uid=0;
function tile(c1,c2,glyph,dark){
  var i='g'+(++uid), fg=dark?'#2b2418':'#fff';
  return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs>'+
  '<linearGradient id="'+i+'a" x1="0" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient>'+
  '<linearGradient id="'+i+'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
  '<radialGradient id="'+i+'c" cx=".5" cy="1" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
  '<filter id="'+i+'s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.2" flood-color="#000" flood-opacity=".35"/></filter></defs>'+
  '<rect x="2" y="2" width="60" height="60" rx="17" fill="url(#'+i+'a)"/>'+
  '<rect x="2" y="2" width="60" height="60" rx="17" fill="url(#'+i+'c)"/>'+
  '<path d="M6 22C6 11 13 5 22 5h20c9 0 16 6 16 17 0 0-10 7-26 7S6 22 6 22z" fill="url(#'+i+'b)" opacity=".55"/>'+
  '<rect x="2.5" y="2.5" width="59" height="59" rx="16.5" fill="none" stroke="#fff" stroke-opacity=".38"/>'+
  '<g filter="url(#'+i+'s)" fill="none" stroke="'+fg+'" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">'+glyph.replace(/FG/g,fg)+'</g></svg>';
}
var G={
 gamr:'<path d="M17 41h30"/><path d="M19 41a13 13 0 0 1 26 0"/><path d="M32 24v-3"/><circle cx="32" cy="20" r="1.6" fill="FG"/><path d="M22 46h20" stroke-opacity=".7"/>',
 bones:'<path d="M23 41l18-18" stroke-width="6"/><circle cx="21" cy="37" r="4.2" fill="FG" stroke="none"/><circle cx="26" cy="43" r="4.2" fill="FG" stroke="none"/><circle cx="38" cy="21" r="4.2" fill="FG" stroke="none"/><circle cx="43" cy="27" r="4.2" fill="FG" stroke="none"/>',
 portfolio:'<rect x="17" y="17" width="12" height="12" rx="3.5"/><rect x="35" y="17" width="12" height="12" rx="3.5" fill="FG" fill-opacity=".35"/><rect x="17" y="35" width="12" height="12" rx="3.5" fill="FG" fill-opacity=".35"/><circle cx="41" cy="41" r="6.5"/>',
 dsa:'<path d="M32 23l-11 17M32 23l11 17"/><circle cx="32" cy="21" r="5" fill="FG" fill-opacity=".25"/><circle cx="20" cy="43" r="5" fill="FG" fill-opacity=".25"/><circle cx="44" cy="43" r="5" fill="FG" fill-opacity=".25"/>',
 notepad:'<rect x="18" y="15" width="28" height="34" rx="5"/><path d="M24 25h16M24 32h16M24 39h9"/>',
 terminal:'<path d="M19 22l11 10-11 10"/><path d="M34 43h12"/>',
 about:'<circle cx="32" cy="24" r="7"/><path d="M18 48c1-9 7-13 14-13s13 4 14 13"/>',
 settings:'<path d="M18 22h28M18 32h28M18 42h28"/><circle cx="26" cy="22" r="4" fill="FG" fill-opacity=".4"/><circle cx="39" cy="32" r="4" fill="FG" fill-opacity=".4"/><circle cx="29" cy="42" r="4" fill="FG" fill-opacity=".4"/>'
};
var APPS=[
 {id:'gamr',type:'frame',url:'https://unkowen10.github.io/gamr-restaurant/',w:980,h:600,icon:function(){return tile('#ff8a50','#d9261c',G.gamr)}},
 {id:'bones',type:'frame',url:'https://unkowen10.github.io/bones-presentation/',w:980,h:600,icon:function(){return tile('#f4efe3','#b8aa8c',G.bones,true)}},
 {id:'portfolio',type:'frame',url:'https://unkowen10.github.io/designer-portfolio/',w:960,h:600,icon:function(){return tile('#a78bfa','#3b6df0',G.portfolio)}},
 {id:'dsa',type:'frame',url:'https://unkowen10.github.io/dsa-site/',w:940,h:580,icon:function(){return tile('#34d399','#0f766e',G.dsa)}},
 {id:'notepad',type:'notes',w:560,h:420,icon:function(){return tile('#fde68a','#f59e0b',G.notepad,true)}},
 {id:'terminal',type:'term',w:640,h:400,icon:function(){return tile('#273244','#06090f',G.terminal.replace(/FG/g,'#4ade80').replace('stroke="#fff"','stroke="#4ade80"'))}},
 {id:'about',type:'about',w:620,h:520,icon:function(){return tile('#5ccbff','#2457e6',G.about)}},
 {id:'settings',type:'settings',w:560,h:440,icon:function(){return tile('#a9b6c9','#4b5870',G.settings)}}
];
function app(id){return APPS.filter(function(a){return a.id===id})[0]}
// terminal glyph needs green strokes
APPS[5].icon=function(){return tile('#273244','#06090f',G.terminal).replace(/stroke="#fff"/g,'stroke="#4ade80"')};

var IC={
 close:'<svg viewBox="0 0 8 8"><path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
 min:'<svg viewBox="0 0 8 8"><path d="M1.5 4h5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
 max:'<svg viewBox="0 0 8 8"><path d="M1.5 6.5v-5h5M6.5 1.5v5h-5" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>',
 ext:'<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

/* ---------- state ---------- */
var desktop=$('#desktop'),iconsEl=$('#icons'),winsEl=$('#windows'),tbApps=$('#tb-apps');
var wins={},zTop=10,focusedId=null,cascade=0;
function isPhone(){return window.matchMedia('(max-width:720px)').matches}
function area(){return {w:desktop.clientWidth,h:desktop.clientHeight}}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}

/* ---------- desktop icons ---------- */
var iconEls={};
var GX=104,GY=108,PAD=18;
function defaultPos(i){
  var a=area(),rows=Math.max(1,Math.floor((a.h-PAD)/GY)),col=Math.floor(i/rows),row=i%rows;
  var x=PAD+col*GX,y=PAD+row*GY;
  if(document.documentElement.dir==='rtl')x=a.w-x-92;
  return {x:x,y:y};
}
function buildIcons(){
  iconsEl.innerHTML='';iconEls={};
  var saved={};try{saved=JSON.parse(store.get('pos','{}'))}catch(e){}
  APPS.forEach(function(a,i){
    var b=document.createElement('button');b.type='button';b.className='dicon';b.dataset.app=a.id;
    b.innerHTML=a.icon()+'<span></span>';
    iconsEl.appendChild(b);iconEls[a.id]=b;
    var p=saved[a.id]&&saved[a.id].d===document.documentElement.dir?saved[a.id]:null;
    p=p||defaultPos(i);
    b.style.left=p.x+'px';b.style.top=p.y+'px';
    wireIcon(b,a);
  });
  labelAll();
}
function savePos(){
  var o={};Object.keys(iconEls).forEach(function(id){var e=iconEls[id];o[id]={x:parseFloat(e.style.left)||0,y:parseFloat(e.style.top)||0,d:document.documentElement.dir}});
  store.set('pos',JSON.stringify(o));
}
function wireIcon(b,a){
  var sx,sy,ox,oy,moved=false,down=false,lastTap=0;
  b.addEventListener('pointerdown',function(e){
    if(e.button!==0)return;
    closeStart();closeCtx();
    selectIcon(b);
    if(isPhone())return;
    down=true;moved=false;sx=e.clientX;sy=e.clientY;ox=parseFloat(b.style.left);oy=parseFloat(b.style.top);
    b.setPointerCapture(e.pointerId);
  });
  b.addEventListener('pointermove',function(e){
    if(!down)return;
    var dx=e.clientX-sx,dy=e.clientY-sy;
    if(!moved&&Math.abs(dx)+Math.abs(dy)<5)return;
    moved=true;b.classList.add('drag');
    var r=area();
    b.style.left=clamp(ox+dx,4,r.w-96)+'px';
    b.style.top=clamp(oy+dy,4,r.h-100)+'px';
  });
  function end(e){
    if(!down)return;down=false;b.classList.remove('drag');
    if(moved){
      var x=Math.round((parseFloat(b.style.left)-PAD)/GX)*GX+PAD,y=Math.round((parseFloat(b.style.top)-PAD)/GY)*GY+PAD;
      var r=area();x=clamp(x,4,r.w-96);y=clamp(y,4,r.h-100);
      // avoid stacking on another icon
      var taken=Object.keys(iconEls).some(function(id){var o=iconEls[id];return o!==b&&Math.abs(parseFloat(o.style.left)-x)<40&&Math.abs(parseFloat(o.style.top)-y)<40});
      if(taken){x=parseFloat(b.style.left);y=parseFloat(b.style.top)}
      b.style.left=x+'px';b.style.top=y+'px';savePos();
    }
  }
  b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);
  b.addEventListener('click',function(){
    if(moved){moved=false;return}
    if(isPhone()){openApp(a.id);return}
    var n=Date.now();if(n-lastTap<500){openApp(a.id);lastTap=0}else lastTap=n;
  });
  b.addEventListener('dblclick',function(){if(!isPhone())openApp(a.id)});
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openApp(a.id)}});
}
function selectIcon(b){Object.keys(iconEls).forEach(function(id){iconEls[id].classList.toggle('sel',iconEls[id]===b)})}
desktop.addEventListener('pointerdown',function(e){if(e.target===desktop||e.target===iconsEl||e.target===winsEl){selectIcon(null);closeStart();closeCtx()}});
function labelAll(){
  Object.keys(iconEls).forEach(function(id){$('span',iconEls[id]).textContent=t(id)});
}

/* ---------- taskbar ---------- */
function tbBtn(w){
  var b=document.createElement('button');b.type='button';b.className='tb-app';b.title=t(w.app.id);
  b.innerHTML=w.app.icon()+'<span></span>';$('span',b).textContent=t(w.app.id);
  b.addEventListener('click',function(){
    closeStart();
    if(w.min){restore(w);focus(w)}
    else if(focusedId===w.app.id)minimize(w);
    else focus(w);
  });
  tbApps.appendChild(b);return b;
}
function refreshTb(){
  Object.keys(wins).forEach(function(id){var w=wins[id];var on=focusedId===id&&!w.min;w.tb.classList.toggle('act',on);if(on&&w.tb.scrollIntoView)w.tb.scrollIntoView({block:'nearest',inline:'nearest'})});
}

/* ---------- windows ---------- */
function openApp(id){
  closeStart();
  var w=wins[id];
  if(w){if(w.min)restore(w);focus(w);return w}
  var a=app(id),r=area(),ph=isPhone();
  var rtl=document.documentElement.dir==='rtl',side=r.w>=1000?236:8;
  var ux=rtl?8:side,uw=r.w-side-8;
  var width=Math.min(a.w,uw),height=Math.min(a.h,r.h-30);
  var n=(cascade++)%6;
  var x=clamp(ux+Math.round((uw-width)/2)+(n-2)*(rtl?-26:26),ux,Math.max(ux,ux+uw-width));
  var y=clamp(Math.round((r.h-height)/2)+(n-2)*24-10,8,Math.max(8,r.h-height-8));
  var el=document.createElement('div');el.className='win';el.dataset.app=id;
  el.style.cssText='left:'+x+'px;top:'+y+'px;width:'+width+'px;height:'+height+'px';
  el.innerHTML='<div class="wbar"><div class="wctl"><button class="c-close" type="button"></button><button class="c-min" type="button"></button><button class="c-max" type="button"></button></div>'+
   '<div class="wtitle">'+a.icon()+'<span></span></div>'+(a.type==='frame'?'<button class="wext" type="button"></button>':'<i style="width:28px"></i>')+'</div>'+
   '<div class="wbody"><div class="shield"></div></div>'+
   ['n','s','e','w','ne','nw','se','sw'].map(function(d){return '<i class="rz '+d+'" data-d="'+d+'"></i>'}).join('');
  winsEl.appendChild(el);
  $('.c-close',el).innerHTML=IC.close;$('.c-min',el).innerHTML=IC.min;$('.c-max',el).innerHTML=IC.max;
  var ext=$('.wext',el);if(ext)ext.innerHTML=IC.ext;
  var w={app:a,el:el,min:false,max:false,prev:null};
  w.tb=tbBtn(w);wins[id]=w;
  buildBody(w);titleWin(w);wireWin(w);focus(w);
  return w;
}
function titleWin(w){
  $('.wtitle span',w.el).textContent=t(w.app.id);
  $('.c-close',w.el).setAttribute('aria-label',t('close'));$('.c-min',w.el).setAttribute('aria-label',t('minimize'));$('.c-max',w.el).setAttribute('aria-label',t('maximize'));
  var e=$('.wext',w.el);if(e){e.setAttribute('aria-label',t('openTab'));e.title=t('openTab')}
  $('span',w.tb).textContent=t(w.app.id);w.tb.title=t(w.app.id);
}
function focus(w){
  if(w.min)restore(w);
  Object.keys(wins).forEach(function(id){wins[id].el.classList.toggle('focused',wins[id]===w)});
  w.el.style.zIndex=++zTop;focusedId=w.app.id;refreshTb();
  if(!isPhone()){var f=w.el.querySelector('.term input,.np textarea');if(f&&document.activeElement!==f)setTimeout(function(){f.focus({preventScroll:true})},30)}
}
function minimize(w){
  w.min=true;w.el.classList.add('min');
  if(focusedId===w.app.id){focusedId=null;
    var next=Object.keys(wins).map(function(i){return wins[i]}).filter(function(o){return !o.min}).sort(function(a,b){return (+b.el.style.zIndex)-(+a.el.style.zIndex)})[0];
    if(next)focus(next)}
  refreshTb();
}
function restore(w){w.min=false;w.el.classList.remove('min')}
function closeWin(w){
  w.el.classList.add('closing');if(w.cleanup)w.cleanup();
  setTimeout(function(){w.el.remove();w.tb.remove()},170);
  delete wins[w.app.id];
  if(focusedId===w.app.id){focusedId=null;
    var next=Object.keys(wins).map(function(i){return wins[i]}).filter(function(o){return !o.min}).sort(function(a,b){return (+b.el.style.zIndex)-(+a.el.style.zIndex)})[0];
    if(next)focus(next)}
  refreshTb();
}
function toggleMax(w){
  var r=area(),el=w.el;focus(w);
  el.classList.add('snap');setTimeout(function(){el.classList.remove('snap')},260);
  if(w.max){var p=w.prev;el.style.left=p.x+'px';el.style.top=p.y+'px';el.style.width=p.w+'px';el.style.height=p.h+'px';w.max=false;el.classList.remove('max')}
  else{w.prev={x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth,h:el.offsetHeight};
    el.style.left='0px';el.style.top='0px';el.style.width=r.w+'px';el.style.height=r.h+'px';w.max=true;el.classList.add('max')}
}
function wireWin(w){
  var el=w.el,bar=$('.wbar',el);
  el.addEventListener('pointerdown',function(){if(focusedId!==w.app.id||w.min)focus(w)},true);
  $('.c-close',el).addEventListener('click',function(){closeWin(w)});
  $('.c-min',el).addEventListener('click',function(){minimize(w)});
  $('.c-max',el).addEventListener('click',function(){toggleMax(w)});
  var ext=$('.wext',el);if(ext)ext.addEventListener('click',function(){window.open(w.app.url,'_blank','noopener')});
  $('.shield',el).addEventListener('pointerdown',function(){focus(w)});
  bar.addEventListener('dblclick',function(e){if(!isPhone()&&!e.target.closest('button'))toggleMax(w)});
  // drag
  bar.addEventListener('pointerdown',function(e){
    if(e.button!==0||e.target.closest('button')||isPhone()||w.max)return;
    var sx=e.clientX,sy=e.clientY,ox=el.offsetLeft,oy=el.offsetTop,r=area();
    bar.setPointerCapture(e.pointerId);document.body.classList.add('dragging');
    function mv(ev){
      el.style.left=clamp(ox+ev.clientX-sx,-el.offsetWidth+120,r.w-120)+'px';
      el.style.top=clamp(oy+ev.clientY-sy,0,r.h-46)+'px';
    }
    function up(){bar.removeEventListener('pointermove',mv);bar.removeEventListener('pointerup',up);bar.removeEventListener('pointercancel',up);document.body.classList.remove('dragging')}
    bar.addEventListener('pointermove',mv);bar.addEventListener('pointerup',up);bar.addEventListener('pointercancel',up);
  });
  // resize
  Array.prototype.forEach.call(el.querySelectorAll('.rz'),function(h){
    h.addEventListener('pointerdown',function(e){
      if(e.button!==0||isPhone()||w.max)return;e.preventDefault();e.stopPropagation();focus(w);
      var d=h.dataset.d,sx=e.clientX,sy=e.clientY,ox=el.offsetLeft,oy=el.offsetTop,ow=el.offsetWidth,oh=el.offsetHeight,r=area();
      var minW=320,minH=220;
      h.setPointerCapture(e.pointerId);document.body.classList.add('dragging');
      function mv(ev){
        var dx=ev.clientX-sx,dy=ev.clientY-sy,x=ox,y=oy,wd=ow,ht=oh;
        if(d.indexOf('e')>-1)wd=clamp(ow+dx,minW,r.w-ox);
        if(d.indexOf('s')>-1)ht=clamp(oh+dy,minH,r.h-oy);
        if(d.indexOf('w')>-1){wd=clamp(ow-dx,minW,ox+ow);x=ox+ow-wd}
        if(d.indexOf('n')>-1){ht=clamp(oh-dy,minH,oy+oh);y=oy+oh-ht}
        el.style.left=x+'px';el.style.top=y+'px';el.style.width=wd+'px';el.style.height=ht+'px';
      }
      function up(){h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);document.body.classList.remove('dragging')}
      h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
    });
  });
}

/* ---------- window bodies ---------- */
function buildBody(w){
  var body=$('.wbody',w.el),a=w.app;
  if(a.type==='frame'){
    var ld=document.createElement('div');ld.className='loader';ld.innerHTML='<div class="spin" role="status"></div>';body.appendChild(ld);
    var f=document.createElement('iframe');f.src=a.url;f.title=t(a.id);f.setAttribute('allow','fullscreen; autoplay');
    f.addEventListener('load',function(){ld.classList.add('off')});body.insertBefore(f,$('.shield',body));
    setTimeout(function(){ld.classList.add('off')},9000);
  }else if(a.type==='notes')buildNotes(w,body);
  else if(a.type==='term')buildTerm(w,body);
  else if(a.type==='about')buildAbout(w,body);
  else if(a.type==='settings')buildSettings(w,body);
}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}

function buildNotes(w,body){
  var box=el('div','np'),bar=el('div','np-bar'),ta=document.createElement('textarea'),st=el('span','np-stat');
  var clr=el('button','btn'),dl=el('button','btn');clr.type=dl.type='button';
  bar.appendChild(clr);bar.appendChild(dl);bar.appendChild(el('span','grow'));bar.appendChild(st);
  box.appendChild(bar);box.appendChild(ta);body.insertBefore(box,$('.shield',body));
  ta.dir='auto';ta.value=store.get('note','');
  function stat(saved){var n=(ta.value.trim().match(/\S+/g)||[]).length;st.textContent=n+' '+t('words')+(saved?'  |  '+t('np_saved'):'')}
  function lab(){clr.textContent=t('np_clear');dl.textContent=t('np_save');ta.placeholder=t('np_ph');stat(true)}
  var tm;ta.addEventListener('input',function(){stat(false);clearTimeout(tm);tm=setTimeout(function(){store.set('note',ta.value);stat(true)},300)});
  clr.addEventListener('click',function(){ta.value='';store.set('note','');stat(true);ta.focus()});
  dl.addEventListener('click',function(){var b=new Blob([ta.value],{type:'text/plain'}),u=URL.createObjectURL(b),a=el('a');a.href=u;a.download='note.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},500)});
  w.relabel=lab;lab();
  if(!isPhone())setTimeout(function(){ta.focus()},260);
}

function buildTerm(w,body){
  var term=el('div','term'),hist=[],hi=0;
  body.insertBefore(term,$('.shield',body));
  var PS='guest@sumo-os:~$';
  var row=el('div','row'),ps=el('span','ps',PS),inp=document.createElement('input');
  inp.type='text';inp.autocomplete='off';inp.autocapitalize='off';inp.spellcheck=false;inp.setAttribute('aria-label','command');
  row.appendChild(ps);row.appendChild(inp);term.appendChild(row);
  function out(txt,cls){var d=el('div','ln'+(cls?' '+cls:''),txt);term.insertBefore(d,row);term.scrollTop=term.scrollHeight}
  out('Sumo OS terminal 1.0','acc');out("Type 'help' to see what I can do.",'dim');out('');
  var fortunes=['A bug is just a feature that has not been explained yet.','There are 10 kinds of people: those who read binary and those who do not.','It works on my machine.','Premature optimization is the root of all evil. Ship it first.','Weeks of coding can save you hours of planning.'];
  var cmds={
   help:function(){['help          this list','about         who built this','ls            list apps','open <app>    open an app (gamr, bones, portfolio, dsa, notepad, about, settings)','projects      list the live projects','neofetch      system info','whoami        who are you','date          current date and time','echo <text>   repeat text','theme <name>  aurora, dawn or forest','lang <en|ar>  switch language','fortune       a programmer proverb','cowsay <text> a cow says it','coffee        brew something','github        open the GitHub profile','history       commands so far','clear         clear the screen','exit          close this window'].forEach(function(l){out(l)})},
   about:function(){out('Sumo OS is a desktop in a browser, built by Tito Sumo.');out('Every app here is a real project running live.')},
   ls:function(){out(APPS.map(function(a){return a.id}).join('   '))},
   projects:function(){APPS.filter(function(a){return a.type==='frame'}).forEach(function(a){out(a.id.padEnd(10)+a.url.replace('https://',''),'acc')})},
   open:function(a){var id=(a[0]||'').toLowerCase();if(id==='gamr-restaurant')id='gamr';if(id==='bones-presentation')id='bones';if(id==='designer-portfolio')id='portfolio';if(id==='dsa-site')id='dsa';
     if(!app(id)){out('open: no such app: '+(a[0]||''),'err');return}out('Opening '+id+' ...','dim');openApp(id)},
   neofetch:function(){['  .-------.       guest@sumo-os',' /  S  O   \\      -------------','|   \\_/     |     OS: Sumo OS 1.0','|  ___      |     Host: your browser','|  \\ /      |     Apps: '+APPS.length,' \\  Sumo   /      Fonts: self-hosted','  \'-------\'       Theme: '+(document.body.className.replace('wp-','')||'aurora')].forEach(function(l){out(l,'acc')})},
   whoami:function(){out('guest')},
   date:function(){out(new Date().toString())},
   echo:function(a){out(a.join(' '))},
   theme:function(a){var n=(a[0]||'').toLowerCase();if(['aurora','dawn','forest'].indexOf(n)<0){out('usage: theme aurora|dawn|forest','err');return}setWall(n);out('Theme set to '+n,'dim')},
   lang:function(a){var n=(a[0]||'').toLowerCase();if(!T[n]){out('usage: lang en|ar','err');return}setLang(n);out('Language set to '+n,'dim')},
   fortune:function(){out(fortunes[Math.floor(Math.random()*fortunes.length)])},
   cowsay:function(a){var m=a.join(' ')||'moo';out(' '+'_'.repeat(m.length+2));out('< '+m+' >');out(' '+'-'.repeat(m.length+2));['        \\   ^__^','         \\  (oo)\\_______','            (__)\\       )\\/\\','                ||----w |','                ||     ||'].forEach(function(l){out(l)})},
   coffee:function(){['   ( (','    ) )','  .......','  |     |]','  \\     /','   `---\'','Brewed. Back to work.'].forEach(function(l){out(l,'dim')})},
   github:function(){out('Opening github.com/unkowen10 ...','dim');window.open('https://github.com/unkowen10','_blank','noopener')},
   history:function(){hist.forEach(function(h,i){out((i+1)+'  '+h)})},
   clear:function(){Array.prototype.slice.call(term.children).forEach(function(c){if(c!==row)c.remove()})},
   exit:function(){closeWin(w)},
   sudo:function(){out('guest is not in the sudoers file. This incident will be reported.','err')},
   rm:function(a){if(a.join(' ').indexOf('-rf')>-1){out('Deleting everything ...','err');document.body.classList.add('glitch');setTimeout(function(){document.body.classList.remove('glitch');out('Just kidding. Nothing was harmed.','dim')},1300)}else out('rm: missing operand','err')},
   ping:function(){out('pong','dim')},
   uname:function(){out('SumoOS 1.0 browser x86_64')}
  };
  function run(v){
    out(PS+' '+v,'dim');v=v.trim();if(!v)return;hist.push(v);hi=hist.length;
    var p=v.split(/\s+/),c=p[0].toLowerCase(),f=cmds[c];
    if(f)f(p.slice(1));else out(c+': command not found. Try help.','err');
  }
  inp.addEventListener('keydown',function(e){
    if(e.key==='Enter'){var v=inp.value;inp.value='';run(v)}
    else if(e.key==='ArrowUp'){if(hi>0){hi--;inp.value=hist[hi]}e.preventDefault()}
    else if(e.key==='ArrowDown'){if(hi<hist.length-1){hi++;inp.value=hist[hi]}else{hi=hist.length;inp.value=''}e.preventDefault()}
    else if(e.key==='Tab'){e.preventDefault();var s=inp.value.trim();if(s&&s.indexOf(' ')<0){var m=Object.keys(cmds).filter(function(k){return k.indexOf(s)===0});if(m.length===1)inp.value=m[0]+' '}}
    else if(e.key==='l'&&e.ctrlKey){e.preventDefault();cmds.clear()}
  });
  term.addEventListener('click',function(){if(!getSelection().toString())inp.focus()});
  if(!isPhone())setTimeout(function(){inp.focus()},260);
}

function buildAbout(w,body){
  var box=el('div','about');body.insertBefore(box,$('.shield',body));
  function render(){
    box.innerHTML='';
    var h=el('div','about-head');var av=document.createElement('div');av.innerHTML=tile('#7dd3fc','#8b5cf6','<path d="M38 23c-2-3-6-4-9-3-4 1-5 5-3 7 3 2 8 3 10 6 1 3-1 6-5 7-3 1-7 0-9-3" stroke-width="4"/>');h.appendChild(av.firstChild);
    var tx=el('div');tx.appendChild(el('h2','','Tito Sumo'));tx.appendChild(el('p','role',t('ab_role')));h.appendChild(tx);box.appendChild(h);
    box.appendChild(el('p','',t('ab_p')));
    box.appendChild(el('h3','',t('ab_projects')));
    var pl=el('div','plist');
    APPS.filter(function(a){return a.type==='frame'}).forEach(function(a){
      var b=el('button','pcard');b.type='button';b.innerHTML=a.icon();var d=el('div');d.appendChild(el('b','',t(a.id)));d.appendChild(el('small','',t(a.id+'_d')));b.appendChild(d);
      b.addEventListener('click',function(){openApp(a.id)});pl.appendChild(b);
    });
    box.appendChild(pl);
    box.appendChild(el('h3','',t('ab_info')));
    var kv=el('div','kv');[[t('ab_os'),'Sumo OS 1.0'],[t('ab_by'),'Tito Sumo'],['GitHub','unkowen10']].forEach(function(r){kv.appendChild(el('b','',r[0]));kv.appendChild(el('span','',r[1]))});box.appendChild(kv);
    var a=el('a','linkbtn',t('ab_gh'));a.href='https://github.com/unkowen10';a.target='_blank';a.rel='noopener';box.appendChild(el('div')).appendChild(a);
  }
  w.relabel=render;render();
}

function buildSettings(w,body){
  var box=el('div','set');body.insertBefore(box,$('.shield',body));
  function render(){
    box.innerHTML='';
    var s1=el('section');s1.appendChild(el('h3','',t('st_wall')));var g=el('div','wps');
    var cur=currentWall();
    [['aurora','linear-gradient(135deg,#5b3df5,#06b6d4 55%,#ec4899)'],['dawn','linear-gradient(135deg,#ff7a45,#f43f5e 55%,#fbbf24)'],['forest','linear-gradient(135deg,#10b981,#0ea5e9 55%,#84cc16)']].forEach(function(p){
      var b=el('button','wpb'+(cur===p[0]?' on':''));b.type='button';var i=el('i');i.style.background=p[1];b.appendChild(i);b.appendChild(el('span','',t('w_'+p[0])));
      b.addEventListener('click',function(){setWall(p[0])});g.appendChild(b);
    });
    s1.appendChild(g);box.appendChild(s1);
    var s2=el('section');s2.appendChild(el('h3','',t('st_lang')));var sg=el('div','seg');
    [['en','English'],['ar','العربية']].forEach(function(p){var b=el('button',lang===p[0]?'on':'',p[1]);b.type='button';b.addEventListener('click',function(){setLang(p[0])});sg.appendChild(b)});
    s2.appendChild(sg);box.appendChild(s2);
    var s3=el('section');s3.appendChild(el('h3','',t('st_sys')));var rb=el('button','btn',t('st_reset'));rb.type='button';rb.addEventListener('click',resetIcons);s3.appendChild(rb);box.appendChild(s3);
  }
  w.relabel=render;render();
}

/* ---------- global actions ---------- */
function currentWall(){var m=document.body.className.match(/wp-(\w+)/);return m?m[1]:'aurora'}
function setWall(n){document.body.className=document.body.className.replace(/wp-\w+/,'wp-'+n);store.set('wall',n);Object.keys(wins).forEach(function(i){if(wins[i].app.type==='settings')wins[i].relabel()})}
function resetIcons(){store.set('pos','{}');buildIcons()}
function setLang(l){
  lang=l;store.set('lang',l);
  var d=document.documentElement;d.lang=l;d.dir=l==='ar'?'rtl':'ltr';
  // mirror icon positions
  buildIcons();
  applyI18n();
  Object.keys(wins).forEach(function(id){var w=wins[id];titleWin(w);if(w.relabel)w.relabel()});
  tick();
}
function applyI18n(){
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'),function(e){e.textContent=t(e.dataset.i18n)});
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-ph]'),function(e){e.placeholder=t(e.dataset.i18nPh)});
  $('#tray-lang').textContent=t('lang');$('#start-lang').textContent=t('lang');
  labelAll();buildStart($('#start-q').value);
  document.title='Sumo OS';
}

/* ---------- start menu ---------- */
var startEl=$('#start');
function buildStart(q){
  var g=$('#start-grid');g.innerHTML='';q=(q||'').toLowerCase().trim();
  APPS.filter(function(a){return !q||t(a.id).toLowerCase().indexOf(q)>-1||a.id.indexOf(q)>-1}).forEach(function(a){
    var b=el('button','dicon');b.type='button';b.innerHTML=a.icon()+'<span></span>';$('span',b).textContent=t(a.id);
    b.addEventListener('click',function(){openApp(a.id)});g.appendChild(b);
  });
}
function openStart(){startEl.hidden=false;$('#start-q').value='';buildStart('');if(!isPhone())$('#start-q').focus()}
function closeStart(){startEl.hidden=true}
$('#start-btn').addEventListener('click',function(e){e.stopPropagation();closeCtx();startEl.hidden?openStart():closeStart()});
$('#start-q').addEventListener('input',function(e){buildStart(e.target.value)});
$('#start-q').addEventListener('keydown',function(e){if(e.key==='Enter'){var f=$('#start-grid .dicon');if(f)f.click()}if(e.key==='Escape')closeStart()});
$('#start-lang').addEventListener('click',function(){setLang(lang==='en'?'ar':'en')});
$('#tray-lang').addEventListener('click',function(){setLang(lang==='en'?'ar':'en')});
$('#start-restart').addEventListener('click',function(){location.reload()});
document.addEventListener('pointerdown',function(e){if(!startEl.hidden&&!e.target.closest('#start')&&!e.target.closest('#start-btn'))closeStart();if(!ctx.hidden&&!e.target.closest('#ctx'))closeCtx()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeStart();closeCtx()}});

/* ---------- context menu ---------- */
var ctx=$('#ctx');
function closeCtx(){ctx.hidden=true}
desktop.addEventListener('contextmenu',function(e){
  if(e.target.closest('.win'))return;e.preventDefault();closeStart();
  ctx.innerHTML='';
  [['ctx_wall',function(){var o=['aurora','dawn','forest'];setWall(o[(o.indexOf(currentWall())+1)%3])}],['ctx_lang',function(){setLang(lang==='en'?'ar':'en')}],['ctx_term',function(){openApp('terminal')}],['hr'],['ctx_reset',resetIcons]].forEach(function(it){
    if(it[0]==='hr'){ctx.appendChild(document.createElement('hr'));return}
    var b=el('button','',t(it[0]));if(it[0]==='ctx_lang')b.textContent=lang==='en'?T.en.ctx_lang:T.ar.ctx_lang;b.type='button';b.addEventListener('click',function(){closeCtx();it[1]()});ctx.appendChild(b)});
  ctx.hidden=false;
  var x=Math.min(e.clientX,innerWidth-ctx.offsetWidth-8),y=Math.min(e.clientY,innerHeight-ctx.offsetHeight-8);
  ctx.style.left=Math.max(8,x)+'px';ctx.style.top=Math.max(8,y)+'px';
});

/* ---------- clock ---------- */
function tick(){
  var d=new Date(),loc=lang==='ar'?'ar-EG':'en-GB';
  $('#clock-t').textContent=d.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit',hour12:false});
  $('#w-t').textContent=$('#clock-t').textContent;$('#w-d').textContent=d.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long'});
  var hr=d.getHours();$('#w-g').textContent=t(hr<5?'g_night':hr<12?'g_morn':hr<18?'g_aft':'g_eve');
  $('#clock-d').textContent=d.toLocaleDateString(loc,{weekday:'short',day:'numeric',month:'short'});
}
setInterval(tick,1000);

/* ---------- resize ---------- */
window.addEventListener('resize',function(){
  var r=area();
  Object.keys(wins).forEach(function(id){var w=wins[id],e=w.el;
    if(w.max){e.style.width=r.w+'px';e.style.height=r.h+'px';return}
    var wd=Math.min(e.offsetWidth,r.w),ht=Math.min(e.offsetHeight,r.h);
    e.style.width=wd+'px';e.style.height=ht+'px';
    e.style.left=clamp(e.offsetLeft,0,Math.max(0,r.w-wd))+'px';e.style.top=clamp(e.offsetTop,0,Math.max(0,r.h-ht))+'px';
  });
  Object.keys(iconEls).forEach(function(id){var b=iconEls[id];b.style.left=clamp(parseFloat(b.style.left),4,Math.max(4,r.w-96))+'px';b.style.top=clamp(parseFloat(b.style.top),4,Math.max(4,r.h-100))+'px'});
});

/* ---------- init ---------- */
(function init(){
  var wall=store.get('wall','aurora');document.body.className='wp-'+(['aurora','dawn','forest'].indexOf(wall)>-1?wall:'aurora');
  var d=document.documentElement;d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';
  buildIcons();applyI18n();tick();
  var done=function(){$('#boot').classList.add('done')};
  var fast=/[?&]noboot/.test(location.search);
  if(fast)done();else setTimeout(done,1500);
  var q=(location.hash||'').replace('#','');if(app(q))setTimeout(function(){openApp(q)},fast?0:1700);
  window.__sumo={openApp:openApp,wins:wins,setLang:setLang,setWall:setWall};
})();
})();
