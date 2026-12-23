(function(){
"use strict";
if(window.__scVerseBooted)return;
window.__scVerseBooted=true;
var BASE=(window.SCV_BASE||"assets/verse/").replace(/\/?$/,"/");
function loadGsap(cb){
  if(window.gsap)return cb();
  var s=document.createElement("script");
  s.src=window.SCV_GSAP||(BASE+"gsap.min.js");
  s.onload=cb;
  s.onerror=function(){console.warn("Smart Café Verse: GSAP failed to load");};
  document.head.appendChild(s);
}
function currentLang(){
  var html=document.documentElement;
  var root=document.querySelector(".sc-root");
  var lang=(root&&root.getAttribute("lang"))||html.lang||"en";
  return String(lang).toLowerCase().indexOf("fi")===0?"fi":"en";
}
function start(){
  var root=document.getElementById("scv");
  if(!root||!window.gsap)return;
  var $=function(s){return root.querySelector(s);};
  var $$=function(s){return Array.prototype.slice.call(root.querySelectorAll(s));};
  var u=function(n){return BASE+n;};
  var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  var ALL={en:"Hot, light ice or iced",fi:"Kuuma, vähän jäätä tai jäillä"};
  var D=[
   {cup:"pink",img:"menu-pink-lumi-latte",k:"pink",w:["Sakura","Sakura"],c:["#F9A8D4","#DB2777","#A3155A","#3B0724"],price:null,temp:{en:"Iced",fi:"Jäillä"},
    en:["Pink Iced Latte","Softness in full bloom.","Smooth, berry-inspired pink latte in our signature style."],fi:["Pink Jäälatte","Pehmeyttä täydessä kukassa.","Pehmeä, marjaisa pink latte raikkaassa studio-tyylissä."],
    n:[["berry1","Berry-inspired","Marjaisa"],["blossom","Pink Edition","Pink Edition"],["ice1","Over ice","Jäillä"]],
    f:"blossom petal1 petal2 petal3 petal1 petal2 blossom petal3 ice1 petal1 petal2 petal3"},
   {cup:"matcha",img:"21-matcha-latte",k:"turquoise",w:["Matcha","Matcha"],c:["#A7F3D0","#10B981","#08744F","#052E16"],price:[3.99,3.49],temp:ALL,
    en:["Matcha Latte","Calm, in vivid green.","The green character of matcha with the softness of milk."],fi:["Matchalatte","Tyyneyttä vihreänä.","Matchan vihreä makumaailma ja maidon pehmeys."],
    n:[["leaf1","Green matcha","Vihreä matcha"],["milk","Soft milk","Pehmeä maito"],["ice1","Hot or iced","Kuumana tai jäillä"]],
    f:"leaf1 leaf2 ice1 leaf1 leaf2 ice2 leaf1 leaf2 milk leaf2 leaf1 ice1"},
   {cup:"caramel",img:"16-caramel-macchiato",k:"pink",w:["Caramel","Karamelli"],c:["#FDE68A","#D97706","#8F4406","#2A1205"],price:[3.79,3.29],temp:ALL,
    en:["Caramel Macchiato","Layers of golden hour.","Layers of espresso, milk and caramel flavour."],fi:["Karamellimacchiato","Kultaisen hetken kerrokset.","Espresson, maidon ja karamellin kerroksellinen makumaailma."],
    n:[["bean1","Espresso","Espresso"],["drop","Caramel flavour","Karamelli"],["milk","Milk","Maito"]],
    f:"bean1 bean2 drop bean3 bean1 drop bean2 bean1 ice1 bean3 drop bean2"},
   {cup:"iced",img:"menu-turquoise-lumi-latte",k:"turquoise",w:["Iced","Jäinen"],c:["#A5F3FC","#00C9D2","#067C82","#042F2E"],price:[3.49,2.99],temp:ALL,
    en:["Italian Latte, iced","Cool as a Nordic morning.","A smooth classic of espresso and milk, also planned over ice."],fi:["Italialainen latte jäillä","Raikas kuin pohjoinen aamu.","Espresson ja maidon pehmeä klassikko, myös jäillä."],
    n:[["bean1","Ground espresso","Jauhettu espresso"],["milk","Velvety milk","Samettinen maito"],["ice1","Ice","Jäät"]],
    f:"ice1 ice2 bean1 ice2 ice1 bean2 ice1 ice2 bean3 ice2 bean1 ice1"},
   {cup:"mocha",img:"15-mocha",k:"turquoise",w:["Mocha","Mokka"],c:["#C4B5FD","#7C3AED","#45239B","#1E1B4B"],price:[3.79,3.29],temp:ALL,
    en:["Mocha","Midnight tastes of chocolate.","A rich meeting of coffee and chocolate."],fi:["Mokka","Keskiyö maistuu suklaalta.","Kahvin ja suklaan täyteläinen kohtaaminen."],
    n:[["bean1","Coffee","Kahvi"],["choc1","Chocolate","Suklaa"],["ice1","Hot or iced","Kuumana tai jäillä"]],
    f:"choc1 bean1 choc2 bean2 choc1 bean3 choc2 bean1 ice2 choc1 bean2 choc2"},
   {cup:"straw",img:"22-strawberry-matcha-latte",k:"pink",w:["Berry","Marja"],c:["#FDA4AF","#E11D48","#9A1236","#3B081B"],price:[3.99,3.49],temp:ALL,
    en:["Strawberry Matcha Latte","Berry meets matcha.","Strawberry notes, a soft milk base and green matcha."],fi:["Mansikka-matchalatte","Marja kohtaa matchan.","Mansikan marjaisuutta, pehmeää maitopohjaa ja vihreää matchaa."],
    n:[["berry1","Strawberry","Mansikka"],["leaf1","Green matcha","Vihreä matcha"],["milk","Soft milk","Pehmeä maito"]],
    f:"berry1 leaf1 berry2 leaf2 berry1 ice1 berry2 leaf1 berry1 leaf2 berry2 leaf1"}];
  var T={en:{explore:"Explore drink",notes:"Tasting notes",drag:"Drag to explore",auto:"Auto tour",tilt:"Tilt",scroll:"Scroll",
   fine:"Planned menu. Prices include 13.5% VAT and are confirmed before opening.",
   reg:"Planned price",open:"Planned opening price",serve:"Served",made:"Made by the Smart Café Barista",madeP:"See the Barista up close",tbc:"Pink Edition",tbc2:"Price to be confirmed",op:"at opening ",close:"Close"},
  fi:{explore:"Tutustu juomaan",notes:"Makumaailma",drag:"Vedä ja tutki",auto:"Automaattikierros",tilt:"Kallista",scroll:"Vieritä",
   fine:"Suunniteltu valikoima. Hinnat sis. ALV 13,5 % ja vahvistetaan ennen avausta.",
   reg:"Suunniteltu hinta",open:"Suunniteltu avaushinta",serve:"Tarjoilu",made:"Smart Café Baristan valmistama",madeP:"Katso Baristaa lähempää",tbc:"Pink Edition",tbc2:"Hinta vahvistetaan",op:"avaushinta ",close:"Sulje"}};
  var N=D.length,mod=function(n){return ((n%N)+N)%N;};
  var lang=currentLang(),W=0,H=0,mob=false,geo={},active=-1,vis=true,autoT=null;
  var S={p:0,mx:0,my:0,tx:0,ty:0};
  var money=function(v){return lang==="fi"?v.toFixed(2).replace(".",",")+" €":"€"+v.toFixed(2);};
  var hero=$("#scv-hero");
  var mk=function(t,c,p){var e=document.createElement(t);if(c)e.className=c;if(p)p.appendChild(e);return e;};
  var SL=[[.13,.24,118,.75,0,.09,.25],[.87,.20,104,.7,0,.90,.21],[.30,.15,58,.35,1.5,.27,.17],[.715,.40,64,.5,0,.86,.42],[.265,.585,50,.45,0,.10,.50],[.93,.50,150,1,5,1.0,.60],[.03,.50,140,1,6,-.01,.38],[.635,.13,46,.3,1.5,.68,.155],[.395,.33,54,.6,0,.20,.36],[.62,.77,72,.85,0,.80,.565],[.40,.83,54,.8,0,.24,.585],[.77,.70,60,.7,2,.70,.60]];
  var layers=D.map(function(d,i){
   var bg=mk("div","bg",$("#scv-bgs"));["g","a","m","b"].forEach(function(k,j){bg.style.setProperty("--"+k,j?d.c[j]:d.c[0]+"b8");});
   var word=mk("div","word",$("#scv-words"));
   var cup=mk("button","cup",$("#scv-cups"));cup.type="button";cup.tabIndex=-1;var im=mk("img","",cup);im.src=u("cup-"+d.cup+".webp");im.alt="";im.draggable=false;
   var fl=d.f.split(" ").map(function(s,j){var z=SL[j],e=mk("img","fl",z[3]>.65||j==9?$("#scv-ffront"):$("#scv-fback"));e.src=u(s+".webp");e.alt="";e.draggable=false;if(z[4])e.style.filter="blur("+z[4]+"px)";return{e:e,z:z,ph:(i*3+j)*1.73,rot:((j*67+i*31)%60)-30,big:/^ice|choc|blossom/.test(s)?1.05:/petal|milk|drop/.test(s)?.72:.92};});
   var b=mk("button","",$("#scv-line"));b.type="button";b.textContent="0"+(i+1);b.onclick=function(){go(i);};
   return{bg:bg,word:word,cup:cup,im:im,fl:fl,b:b};
  });
  function navH(){
   var el=document.querySelector(".site-header")||document.querySelector(".sc-bar")||document.querySelector(".preview-bar");
   return el?Math.min(120,el.offsetHeight):0;
  }
  function layout(){
   W=hero.clientWidth;H=hero.clientHeight;mob=W<=760;var nav=navH(),ct=$("#scv-copy").offsetTop;
   var ch,base;
   if(mob){base=ct-20;ch=Math.min(base-nav-34,W*1.12);}else{base=H*.80;ch=Math.min(H*.635,W*.44,base-nav-54);}
   var a=mob?W*.47:Math.min(W*.325,ch*.95);var b=mob?ch*.13:ch*.26;var b2=function(){b=Math.min(ch*.40,Math.max(b,(base-ct+14)/1.139));};
   if(!mob)b2();geo={ch:ch,base:base,a:a,b:b,yc:base-b,nav:nav};
   layers.forEach(function(l){var w=ch*.675;l.cup.style.width=w+"px";l.cup.style.height=ch+"px";l.w=w;
    l.word.style.fontSize="100px";var ww=l.word.offsetWidth;var fs=Math.min((W*(mob?.93:.80))/ww*100,mob?ch*.62:H*.40);l.word.style.fontSize=fs+"px";l.ww=l.word.offsetWidth;l.wh=l.word.offsetHeight;});
   var top=base-ch;layers.forEach(function(l){l.wy=Math.max(nav-(mob?6:14),top+ch*.13-l.wh*.62);});
   var h=$("#scv-halo");h.style.width=h.style.height=(mob?ch*1.06:ch*1.12)+"px";h.style.marginLeft=-(mob?ch*1.06:ch*1.12)/2+"px";h.style.top=base-ch*.52-(mob?ch*1.06:ch*1.12)/2+"px";
   var t=$("#scv-track"),ta=a*(mob?1.32:1.26),tb=mob?b*1.42:Math.min(b*1.3,ch*.37);t.style.cssText="left:"+(W/2-ta)+"px;top:"+(geo.yc-tb)+"px;width:"+ta*2+"px;height:"+tb*2+"px";
  }
  var lerpA=function(a,x){var i=Math.min(a.length-2,Math.floor(x)),f=Math.min(1,x-i);return a[i]+(a[i+1]-a[i])*f;};
  var TH=[0,98,140,180].map(function(v){return v*Math.PI/180;}),SC=[1,.53,.33,.24],OP=[1,1,.72,0],RY=[0,26,34,20];
  function render(time){
   var t=calm?0:time;var p=S.p,f0=Math.floor(p),fr=p-f0,i0=mod(f0),i1=mod(f0+1);
   S.mx+=(S.tx-S.mx)*.07;S.my+=(S.ty-S.my)*.07;
   layers.forEach(function(l,i){var d=mod(i-p+N/2)-N/2;var ad=Math.abs(d),sg=Math.sign(d);
    var on=i===i0||(i===i1&&fr>.001);l.bg.style.opacity=i===i0?1:on?fr:0;l.bg.style.zIndex=i===i1?1:0;l.bg.style.visibility=on?"visible":"hidden";
    var wo=Math.max(0,1-ad*1.7);l.word.style.opacity=wo;l.word.style.visibility=wo?"visible":"hidden";
    if(wo)l.word.style.transform="translate3d("+(-l.ww/2+d*W*.34-S.mx*22)+"px,"+(l.wy-S.my*10)+"px,0) scale("+(1-ad*.12)+")";
    var th=lerpA(TH,ad),s=lerpA(SC,ad),x=Math.sin(th)*geo.a*sg,y=geo.yc+Math.cos(th)*geo.b,op=lerpA(OP,ad);
    var bob=ad<.5?Math.sin(t*1.1)*3*(1-ad*2):0;
    l.cup.style.opacity=op;l.cup.style.visibility=op<.02?"hidden":"visible";l.cup.style.zIndex=Math.round(100-ad*20);
    l.cup.style.transform="translate3d("+(W/2+x-l.w/2+S.mx*(16-ad*8))+"px,"+(y-geo.ch+bob+S.my*5)+"px,0) perspective(1100px) rotateY("+(-sg*lerpA(RY,ad)+S.mx*7*(1-Math.min(1,ad)))+"deg) rotateX("+(-S.my*3*(1-Math.min(1,ad)))+"deg) scale("+s+")";
    var fo=Math.max(0,1-ad*1.9);
    l.fl.forEach(function(o){var z=o.z,e=o.e;if(!fo){if(o.v!==0){e.style.visibility="hidden";o.v=0;}return;}
     if(o.v!==1){e.style.visibility="visible";o.v=1;}
     var sz=z[2]*o.big*(mob?.56:Math.min(1.25,Math.max(.7,W/1440)));if(o.sz!==sz){e.style.width=sz+"px";o.sz=sz;}
     var px=(mob?z[5]:z[0])*W,py=mob?geo.nav+(z[6]-.12)*1.75*(geo.base-geo.nav):z[1]*H,k=z[3];
     var X=px-sz/2+Math.sin(t*.42+o.ph)*14*k+S.mx*-70*k+d*W*(.25+k*.75),Y=py-sz/2+Math.cos(t*.53+o.ph*1.3)*18*k+S.my*-46*k+ad*60*k;
     e.style.opacity=fo;e.style.transform="translate3d("+X+"px,"+Y+"px,0) rotate("+(o.rot+Math.sin(t*.3+o.ph)*16+d*80*k)+"deg) scale("+(1-ad*.3)+")";});});
   var m=mod(p),pos=m>N-1?(N-1)*(1-(m-(N-1))):m;var bw=layers[0].b.offsetWidth;$("#scv-pill").style.transform="translateX("+pos*bw+"px)";
   $("#scv-halo svg").style.transform="translate(-50%,-50%) rotate("+(p*60+t*2)+"deg)";
   var a=mod(Math.round(p));if(a!==active){active=a;copy(true);}
  }
  gsap.ticker.add(function(t){if(vis&&W)render(t);});
  function copy(anim){var d=D[active],L=T[lang],x=d[lang];
   $("#scv-num").textContent="0"+(active+1);$("#scv-name").textContent=x[0];$("#scv-head").textContent=x[1];$("#scv-note").textContent=x[2];
   $(".price").classList.toggle("txt",!d.price);$("#scv-price").textContent=d.price?money(d.price[0]):L.tbc;$("#scv-price2").textContent=d.price?L.op+money(d.price[1]):L.tbc2;
   $("#scv-notelist").replaceChildren.apply($("#scv-notelist"),d.n.map(function(n){var li=mk("li"),im=mk("img","",li);im.src=u(n[0]+".webp");im.alt="";li.appendChild(document.createTextNode(n[lang==="fi"?2:1]));return li;}));
   layers.forEach(function(l,i){l.b.setAttribute("aria-current",i===active);l.b.setAttribute("aria-label","0"+(i+1)+" "+D[i][lang][0]);l.cup.setAttribute("aria-label",D[i][lang][0]);});
   if(anim&&!calm){gsap.killTweensOf(root.querySelectorAll(".copy .a, .notes li"));gsap.fromTo(root.querySelectorAll(".copy .a"),{y:26,opacity:0},{y:0,opacity:1,duration:.6,stagger:.06,ease:"power3.out"});gsap.fromTo(root.querySelectorAll(".notes li"),{x:24,opacity:0},{x:0,opacity:1,duration:.55,stagger:.07,ease:"power3.out"});}}
  var tgt=S.p;
  function to(p,dur){dur=dur||1.05;tgt=p;gsap.killTweensOf(S,"p");gsap.to(S,{p:p,duration:calm?.01:dur,ease:"power3.out"});}
  var step=function(n){to(Math.round(tgt)+n);};
  function go(i){var d=mod(i-tgt+N/2)-N/2;to(Math.round(tgt+d),1.05+Math.abs(d)*.14);}
  var dn=null,moved=0;
  hero.addEventListener("pointerdown",function(e){if(e.button||e.target.closest(".copy button,.bar"))return;dn={x:e.clientX,p:S.p,t:performance.now(),lx:e.clientX,v:0,id:e.pointerId,cup:e.target.closest(".cup")};moved=0;gsap.killTweensOf(S,"p");stopAuto();});
  addEventListener("pointermove",function(e){if(e.pointerType==="mouse"||dn){S.tx=(e.clientX/Math.max(W,1)-.5)*2;S.ty=Math.max(-1,Math.min(1,(e.clientY/Math.max(H,1)-.5)*2));}
   if(!dn||e.pointerId!==dn.id)return;var dx=e.clientX-dn.x;moved=Math.max(moved,Math.abs(dx));if(moved>6){hero.classList.add("grab");S.p=dn.p-dx/(mob?W*.62:W*.30);}dn.v=.6*dn.v+.4*(e.clientX-dn.lx);dn.lx=e.clientX;});
  function up(e){if(!dn||e.pointerId!==dn.id)return;hero.classList.remove("grab");var c=dn.cup,start=Math.round(dn.p),v=dn.v;dn=null;if(e.pointerType!=="mouse"){S.tx=S.ty=0;}
   if(moved<=6){to(Math.round(S.p),.4);if(c&&e.type==="pointerup"){var i=layers.findIndex(function(l){return l.cup===c;});i===active?openSheet():go(i);}return;}
   var n=Math.round(S.p);if(n===start&&Math.abs(v)>3)n=start-Math.sign(v);to(n,.85);}
  addEventListener("pointerup",up);addEventListener("pointercancel",up);
  var wl=0;hero.addEventListener("wheel",function(e){if(e.ctrlKey)return;var h=Math.abs(e.deltaX)>Math.abs(e.deltaY),d=h?e.deltaX:e.deltaY,i=mod(Math.round(tgt)),now=performance.now();
   var top=hero.getBoundingClientRect().top;
   if(!h&&(top<-4||scrollY>hero.offsetHeight||(d>0&&i===N-1&&now-wl>520)||(d<0&&i===0)))return;e.preventDefault();if(Math.abs(d)<6||now-wl<520)return;wl=now;stopAuto();step(d>0?1:-1);},{passive:false});
  addEventListener("keydown",function(e){if($("#scv-sheet").open)return;var r=hero.getBoundingClientRect();if(r.bottom<80||r.top>innerHeight-80)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();stopAuto();step(e.key==="ArrowRight"?1:-1);}});
  function stopAuto(){if(autoT){clearInterval(autoT);autoT=null;dragUI();}}
  function dragUI(){$("#scv-drag").setAttribute("aria-pressed",!autoT);$("#scv-dragtxt").textContent=autoT?T[lang].auto:T[lang].drag;}
  $("#scv-drag").onclick=function(){if(autoT)stopAuto();else{step(1);autoT=setInterval(function(){if(vis&&!$("#scv-sheet").open)step(1);},3600);dragUI();}};
  var DO=window.DeviceOrientationEvent;var onTilt=function(e){if(e.gamma==null||dn)return;S.tx=Math.max(-1,Math.min(1,e.gamma/28));S.ty=Math.max(-1,Math.min(1,(e.beta-48)/34));};
  if(DO&&!calm){if(DO.requestPermission&&matchMedia("(pointer:coarse)").matches){var b=$("#scv-tilt");b.hidden=false;b.onclick=function(){DO.requestPermission().then(function(r){if(r==="granted")addEventListener("deviceorientation",onTilt);b.hidden=true;}).catch(function(){b.hidden=true;});};}else if(matchMedia("(pointer:coarse)").matches)addEventListener("deviceorientation",onTilt);}
  var sh=$("#scv-sheet");
  function sheetText(){var d=D[active],x=d[lang],L=T[lang];$("#scv-sName").textContent=x[0];$("#scv-sDesc").textContent=x[2];$("#scv-sImg").src=u(d.img+".webp");$("#scv-sImg").alt=x[0]+" · Smart Café & Lumi";$("#scv-sReg").textContent=d.price?money(d.price[0]):L.tbc2;$("#scv-sOpenW").style.display=d.price?"":"none";$("#scv-sOpen").textContent=d.price?money(d.price[1]):"";$("#scv-sTemp").textContent=d.temp[lang];$("#scv-sKiosk").src=u("kiosk-"+d.k+"-lumi-v3.webp");}
  function openSheet(){stopAuto();sheetText();if(sh.showModal)sh.showModal();if(!calm)gsap.fromTo(sh,{y:mob?320:50,opacity:0},{y:0,opacity:1,duration:.55,ease:"power3.out",clearProps:"transform,opacity"});}
  $("#scv-explore").onclick=openSheet;$("#scv-close").onclick=function(){sh.close();};$("#scv-sBar").onclick=function(){sh.close();};
  sh.addEventListener("click",function(e){if(e.target===sh){var r=sh.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)sh.close();}});
  function setLang(l){lang=l==="fi"?"fi":"en";$$("[data-scv]").forEach(function(e){e.textContent=T[lang][e.getAttribute("data-scv")]||"";});
   layers.forEach(function(x,i){x.word.textContent=D[i].w[lang==="fi"?1:0];});$("#scv-close").setAttribute("aria-label",T[lang].close);hero.setAttribute("aria-label","Smart Café Verse");
   dragUI();if(active>=0)copy();layout();}
  function syncFromPage(){setLang(currentLang());}
  document.addEventListener("click",function(e){
   if(e.target.closest("[data-lang],[data-sc-ql],[data-theme-set],[data-sc-set-theme]"))setTimeout(syncFromPage,0);
  });
  var mo=new MutationObserver(syncFromPage);
  mo.observe(document.documentElement,{attributes:true,attributeFilter:["lang","data-theme"]});
  var scRoot=document.querySelector(".sc-root");
  if(scRoot)mo.observe(scRoot,{attributes:true,attributeFilter:["lang","data-sc-theme"]});
  var scroll=root.querySelector(".scroll");
  if(scroll){var next=root.nextElementSibling;if(next){if(!next.id)next.id="scv-next";scroll.setAttribute("href","#"+next.id);}}
  var sbar=$("#scv-sBar");
  if(sbar){var kiosk=document.getElementById("kiosks")||document.querySelector(".sc-kcard");if(kiosk){if(!kiosk.id)kiosk.id="kiosks";sbar.setAttribute("href","#"+kiosk.id);}}
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;}).observe(hero);
  active=mod(S.p);setLang(lang);
  var rt;var rl=function(){cancelAnimationFrame(rt);rt=requestAnimationFrame(layout);};addEventListener("resize",rl);if(window.ResizeObserver)new ResizeObserver(rl).observe($("#scv-copy"));
  var ready=function(){layout();root.dataset.ready="1";};
  if(document.fonts&&document.fonts.load)document.fonts.load("800 40px Archivo").then(ready).catch(ready);else ready();
  if(!calm){gsap.from($("#scv-cups"),{y:90,opacity:0,duration:1.2,ease:"power3.out"});gsap.from($("#scv-words"),{y:60,opacity:0,duration:1.3,ease:"power3.out"});gsap.from($("#scv-track,#scv-halo"),{opacity:0,duration:1.2});copy(true);}
}
function boot(){loadGsap(start);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});
else boot();
})();
