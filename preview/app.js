(()=>{"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],A="assets/";
const u=n=>(window.CV&&CV[n])||A+n;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* Names, notes and prices come from the Smart Café menu data (data.js / menu-fi.js). */
const ALL={en:"Hot, light ice or iced",fi:"Kuuma, vähän jäätä tai jäillä"};
const D=[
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
const T={en:{nMenu:"Menu",nBarista:"Barista",nLumi:"Lumi",nExp:"Experience",explore:"Explore drink",notes:"Tasting notes",drag:"Drag to explore",auto:"Auto tour",tilt:"Tilt",scroll:"Scroll",
 beltH:"The Smart Café Conveyor",beltP:"Six signatures from our planned menu of 30. Tap a cup to bring it to the front.",fine:"Planned menu. Prices include 13.5% VAT and are confirmed before opening.",
 barH:"One Barista. Two colours.",barP:"The Smart Café Barista prepares every cup behind glass, in Sakura Pink or Smart Café Turquoise.",
 kPink:"Pink Barista",kPinkP:"Sakura Pink, with Lumi on the glowing ledge.",kTurq:"Turquoise Barista",kTurqP:"Our signature turquoise, with Lumi in a matching hat and scarf.",greet:"“Hi, we're Lumi from Smart Café. From the happiest country in the world, Finland.”",
 hostH:"Host a Smart Café",hostP:"We are looking for shopping malls, campuses, airports, transit hubs and offices in Uusimaa for our first pilot.",hostB:"Host a Smart Café",h1:"24/7 operation",h1p:"Fresh specialty coffee around the clock.",h2:"Compact footprint",h2p:"Fits malls, campuses, transit hubs and offices.",h3:"Automated service",h3p:"Remote monitoring, with daily service of about 30 minutes.",
 foot:"Pre-launch preview. 0 open locations yet, first pilot in preparation in Uusimaa.",reg:"Planned price",open:"Planned opening price",serve:"Served",made:"Made by the Smart Café Barista",madeP:"See the Barista up close",tbc:"Pink Edition",tbc2:"Price to be confirmed",op:"at opening ",close:"Close",pink:"Pink theme",turq:"Turquoise theme"},
fi:{nMenu:"Menu",nBarista:"Barista",nLumi:"Lumi",nExp:"Elämys",explore:"Tutustu juomaan",notes:"Makumaailma",drag:"Vedä ja tutki",auto:"Automaattikierros",tilt:"Kallista",scroll:"Vieritä",
 beltH:"Smart Café -liukuhihna",beltP:"Kuusi suosikkia suunnitellusta 30 juoman valikoimastamme. Napauta kuppia, niin se nousee esiin.",fine:"Suunniteltu valikoima. Hinnat sis. ALV 13,5 % ja vahvistetaan ennen avausta.",
 barH:"Yksi Barista. Kaksi väriä.",barP:"Smart Café Barista valmistaa jokaisen kupin lasin takana, Sakura-pinkkinä tai Smart Café -turkoosina.",
 kPink:"Pinkki Barista",kPinkP:"Sakura-pinkki, ja Lumi hohtavalla reunuksella.",kTurq:"Turkoosi Barista",kTurqP:"Tunnusvärimme turkoosi, ja Lumi samansävyisessä pipossa ja huivissa.",greet:"”Hei, me olemme Lumi Smart Cafesta, maailman onnellisimmasta maasta, Suomesta.”",
 hostH:"Smart Café tiloihisi",hostP:"Etsimme ensimmäiseen pilottiimme kauppakeskuksia, kampuksia, lentoasemia, liikenteen solmukohtia ja toimistoja Uudeltamaalta.",hostB:"Ota yhteyttä",h1:"Avoinna 24/7",h1p:"Tuoretta erikoiskahvia kellon ympäri.",h2:"Pieni tilantarve",h2p:"Sopii kauppakeskuksiin, kampuksille, asemille ja toimistoihin.",h3:"Automaattinen palvelu",h3p:"Etävalvonta, päivittäinen huolto noin 30 minuuttia.",
 foot:"Ennakkoesittely. 0 avointa toimipistettä, ensimmäinen pilotti valmisteilla Uudellamaalla.",reg:"Suunniteltu hinta",open:"Suunniteltu avaushinta",serve:"Tarjoilu",made:"Smart Café Baristan valmistama",madeP:"Katso Baristaa lähempää",tbc:"Pink Edition",tbc2:"Hinta vahvistetaan",op:"avaushinta ",close:"Sulje",pink:"Pinkki teema",turq:"Turkoosi teema"}};
const q=new URLSearchParams(location.search),N=D.length,mod=n=>((n%N)+N)%N;
let lang=q.get("lang")==="fi"?"fi":"en",W=0,H=0,mob=false,geo={},active=-1,vis=true,autoT=null;
const S={p:Math.min(N-1,Math.max(0,(+q.get("d")||1)-1)),mx:0,my:0,tx:0,ty:0};
const money=v=>lang==="fi"?v.toFixed(2).replace(".",",")+" €":"€"+v.toFixed(2);
const hero=$("#hero");

/* ---------- build ---------- */
const mk=(t,c,p)=>{const e=document.createElement(t);if(c)e.className=c;p&&p.append(e);return e};
// slots: x,y in hero fractions, size, depth(0 far..1 near), blur; first 7 also used on phones via mx,my
const SL=[[.13,.24,118,.75,0,.09,.25],[.87,.20,104,.7,0,.90,.21],[.30,.15,58,.35,1.5,.27,.17],[.715,.40,64,.5,0,.86,.42],[.265,.585,50,.45,0,.10,.50],[.93,.50,150,1,5,1.0,.60],[.03,.50,140,1,6,-.01,.38],[.635,.13,46,.3,1.5,.68,.155],[.395,.33,54,.6,0,.20,.36],[.62,.77,72,.85,0,.80,.565],[.40,.83,54,.8,0,.24,.585],[.77,.70,60,.7,2,.70,.60]];
const layers=D.map((d,i)=>{
 const bg=mk("div","bg",$("#bgs"));["g","a","m","b"].forEach((k,j)=>bg.style.setProperty("--"+k,j?d.c[j]:d.c[0]+"b8"));
 const word=mk("div","word",$("#words"));
 const cup=mk("button","cup",$("#cups"));cup.tabIndex=-1;const im=mk("img","",cup);im.src=u("cup-"+d.cup+".webp");im.alt="";im.draggable=false;
 const fl=d.f.split(" ").map((s,j)=>{const z=SL[j],e=mk("img","fl",z[3]>.65||j==9?$("#ffront"):$("#fback"));e.src=u(s+".webp");e.alt="";e.draggable=false;if(z[4])e.style.filter="blur("+z[4]+"px)";return{e,z,ph:(i*3+j)*1.73,rot:((j*67+i*31)%60)-30,big:/^ice|choc|blossom/.test(s)?1.05:/petal|milk|drop/.test(s)?.72:.92}});
 const b=mk("button","",$("#line"));b.textContent="0"+(i+1);b.onclick=()=>go(i);
 return{bg,word,cup,im,fl,b}});
[0,1].forEach(r=>D.forEach((d,i)=>{const b=mk("button","",$("#belt"));b.dataset.i=i;if(r){b.tabIndex=-1;b.setAttribute("aria-hidden","true")}b.innerHTML='<img src="'+u("cup-"+d.cup+".webp")+'" alt="" draggable="false"><b></b><small></small>';b.onclick=()=>{hero.scrollIntoView();go(i)}}));

/* ---------- layout ---------- */
function layout(){
 W=hero.clientWidth;H=hero.clientHeight;mob=W<=760;const nav=$(".nav").offsetHeight,ct=$("#copy").offsetTop;
 let ch,base;
 if(mob){base=ct-20;ch=Math.min(base-nav-34,W*1.12)}else{base=H*.80;ch=Math.min(H*.635,W*.44,base-nav-54)}
 const a=mob?W*.47:Math.min(W*.325,ch*.95);let b=mob?ch*.13:ch*.26;const b2=()=>b=Math.min(ch*.40,Math.max(b,(base-ct+14)/1.139));
 if(!mob)b2();geo={ch,base,a,b,yc:base-b,nav};
 layers.forEach(l=>{const w=ch*.675;l.cup.style.width=w+"px";l.cup.style.height=ch+"px";l.w=w;
  l.word.style.fontSize="100px";const ww=l.word.offsetWidth;const fs=Math.min((W*(mob?.93:.80))/ww*100,mob?ch*.62:H*.40);l.word.style.fontSize=fs+"px";l.ww=l.word.offsetWidth;l.wh=l.word.offsetHeight});
 const top=base-ch;layers.forEach(l=>l.wy=Math.max(nav-(mob?6:14),top+ch*.13-l.wh*.62));
 const h=$("#halo");h.style.width=h.style.height=(mob?ch*1.06:ch*1.12)+"px";h.style.marginLeft=-(mob?ch*1.06:ch*1.12)/2+"px";h.style.top=base-ch*.52-(mob?ch*1.06:ch*1.12)/2+"px";
 const t=$("#track"),ta=a*(mob?1.32:1.26),tb=mob?b*1.42:Math.min(b*1.3,ch*.37);t.style.cssText="left:"+(W/2-ta)+"px;top:"+(geo.yc-tb)+"px;width:"+ta*2+"px;height:"+tb*2+"px";}

/* ---------- render: everything follows one continuous value, S.p ---------- */
const lerpA=(a,x)=>{const i=Math.min(a.length-2,Math.floor(x)),f=Math.min(1,x-i);return a[i]+(a[i+1]-a[i])*f};
const TH=[0,98,140,180].map(v=>v*Math.PI/180),SC=[1,.53,.33,.24],OP=[1,1,.72,0],RY=[0,26,34,20];
function render(time){
 const t=calm?0:time;const p=S.p,f0=Math.floor(p),fr=p-f0,i0=mod(f0),i1=mod(f0+1);
 S.mx+=(S.tx-S.mx)*.07;S.my+=(S.ty-S.my)*.07;
 layers.forEach((l,i)=>{let d=mod(i-p+N/2)-N/2;const ad=Math.abs(d),sg=Math.sign(d);
  const on=i===i0||(i===i1&&fr>.001);l.bg.style.opacity=i===i0?1:on?fr:0;l.bg.style.zIndex=i===i1?1:0;l.bg.style.visibility=on?"visible":"hidden";
  const wo=Math.max(0,1-ad*1.7);l.word.style.opacity=wo;l.word.style.visibility=wo?"visible":"hidden";
  if(wo)l.word.style.transform="translate3d("+(-l.ww/2+d*W*.34-S.mx*22)+"px,"+(l.wy-S.my*10)+"px,0) scale("+(1-ad*.12)+")";
  const th=lerpA(TH,ad),s=lerpA(SC,ad),x=Math.sin(th)*geo.a*sg,y=geo.yc+Math.cos(th)*geo.b,op=lerpA(OP,ad);
  const bob=ad<.5?Math.sin(t*1.1)*3*(1-ad*2):0;
  l.cup.style.opacity=op;l.cup.style.visibility=op<.02?"hidden":"visible";l.cup.style.zIndex=Math.round(100-ad*20);
  l.cup.style.transform="translate3d("+(W/2+x-l.w/2+S.mx*(16-ad*8))+"px,"+(y-geo.ch+bob+S.my*5)+"px,0) perspective(1100px) rotateY("+(-sg*lerpA(RY,ad)+S.mx*7*(1-Math.min(1,ad)))+"deg) rotateX("+(-S.my*3*(1-Math.min(1,ad)))+"deg) scale("+s+")";
  const fo=Math.max(0,1-ad*1.9);
  l.fl.forEach(o=>{const z=o.z,e=o.e;if(!fo){if(o.v!==0){e.style.visibility="hidden";o.v=0}return}
   if(o.v!==1){e.style.visibility="visible";o.v=1}
   const sz=z[2]*o.big*(mob?.56:Math.min(1.25,Math.max(.7,W/1440)));if(o.sz!==sz){e.style.width=sz+"px";o.sz=sz}
   const px=(mob?z[5]:z[0])*W,py=mob?geo.nav+(z[6]-.12)*1.75*(geo.base-geo.nav):z[1]*H,k=z[3];
   const X=px-sz/2+Math.sin(t*.42+o.ph)*14*k+S.mx*-70*k+d*W*(.25+k*.75),Y=py-sz/2+Math.cos(t*.53+o.ph*1.3)*18*k+S.my*-46*k+ad*60*k;
   e.style.opacity=fo;e.style.transform="translate3d("+X+"px,"+Y+"px,0) rotate("+(o.rot+Math.sin(t*.3+o.ph)*16+d*80*k)+"deg) scale("+(1-ad*.3)+")"})});
 // timeline pill slides with the drag; wraps between 06 and 01
 const m=mod(p),pos=m>N-1?(N-1)*(1-(m-(N-1))):m;const bw=layers[0].b.offsetWidth;$("#pill").style.transform="translateX("+pos*bw+"px)";
 $("#halo svg").style.transform="translate(-50%,-50%) rotate("+(p*60+t*2)+"deg)";
 const a=mod(Math.round(p));if(a!==active){active=a;copy(true)}
}
gsap.ticker.add(t=>{if(vis&&W)render(t)});

/* ---------- copy ---------- */
function copy(anim){const d=D[active],L=T[lang],x=d[lang];
 $("#num").textContent="0"+(active+1);$("#name").textContent=x[0];$("#head").textContent=x[1];$("#note").textContent=x[2];
 $(".price").classList.toggle("txt",!d.price);$("#price").textContent=d.price?money(d.price[0]):L.tbc;$("#price2").textContent=d.price?L.op+money(d.price[1]):L.tbc2;
 $("#notelist").replaceChildren(...d.n.map(n=>{const li=mk("li"),im=mk("img","",li);im.src=u(n[0]+".webp");im.alt="";li.append(n[lang==="fi"?2:1]);return li}));
 layers.forEach((l,i)=>{l.b.setAttribute("aria-current",i===active);l.b.setAttribute("aria-label","0"+(i+1)+" "+D[i][lang][0]);l.cup.setAttribute("aria-label",D[i][lang][0])});
 document.querySelector("meta[name=theme-color]").content=d.c[3];
 if(anim&&!calm){gsap.killTweensOf(".copy .a,.notes li");gsap.fromTo(".copy .a",{y:26,opacity:0},{y:0,opacity:1,duration:.6,stagger:.06,ease:"power3.out"});gsap.fromTo(".notes li",{x:24,opacity:0},{x:0,opacity:1,duration:.55,stagger:.07,ease:"power3.out"})}}

/* ---------- navigation ---------- */
let tgt=S.p;
function to(p,dur=1.05){tgt=p;gsap.killTweensOf(S,"p");gsap.to(S,{p,duration:calm?.01:dur,ease:"power3.out"})}
const step=n=>to(Math.round(tgt)+n);
function go(i){let d=mod(i-tgt+N/2)-N/2;to(Math.round(tgt+d),1.05+Math.abs(d)*.14)}
let dn=null,moved=0;
hero.addEventListener("pointerdown",e=>{if(e.button||e.target.closest(".copy button,.bar"))return;dn={x:e.clientX,p:S.p,t:performance.now(),lx:e.clientX,v:0,id:e.pointerId,cup:e.target.closest(".cup")};moved=0;gsap.killTweensOf(S,"p");stopAuto()});
addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||dn){S.tx=(e.clientX/W-.5)*2;S.ty=Math.max(-1,Math.min(1,(e.clientY/H-.5)*2))}
 if(!dn||e.pointerId!==dn.id)return;const dx=e.clientX-dn.x;moved=Math.max(moved,Math.abs(dx));if(moved>6){hero.classList.add("grab");S.p=dn.p-dx/(mob?W*.62:W*.30)}dn.v=.6*dn.v+.4*(e.clientX-dn.lx);dn.lx=e.clientX});
function up(e){if(!dn||e.pointerId!==dn.id)return;hero.classList.remove("grab");const c=dn.cup,start=Math.round(dn.p),v=dn.v;dn=null;if(e.pointerType!=="mouse"){S.tx=S.ty=0}
 if(moved<=6){to(Math.round(S.p),.4);if(c&&e.type==="pointerup"){const i=layers.findIndex(l=>l.cup===c);i===active?openSheet():go(i)}return}
 let n=Math.round(S.p);if(n===start&&Math.abs(v)>3)n=start-Math.sign(v);to(n,.85)}
addEventListener("pointerup",up);addEventListener("pointercancel",up);
let wl=0;hero.addEventListener("wheel",e=>{if(e.ctrlKey)return;const h=Math.abs(e.deltaX)>Math.abs(e.deltaY),d=h?e.deltaX:e.deltaY,i=mod(Math.round(tgt)),now=performance.now();
 // vertical wheel walks through the drinks, then releases to the page
 if(!h&&(scrollY>4||(d>0&&i===N-1&&now-wl>520)||(d<0&&i===0)))return;e.preventDefault();if(Math.abs(d)<6||now-wl<520)return;wl=now;stopAuto();step(Math.sign(d))},{passive:false});
addEventListener("keydown",e=>{if($("#sheet").open||scrollY>H*.6)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();stopAuto();step(e.key==="ArrowRight"?1:-1)}});
function stopAuto(){if(autoT){clearInterval(autoT);autoT=null;dragUI()}}
function dragUI(){$("#drag").setAttribute("aria-pressed",!autoT);$("#dragtxt").textContent=autoT?T[lang].auto:T[lang].drag}
$("#drag").onclick=()=>{if(autoT)stopAuto();else{step(1);autoT=setInterval(()=>vis&&!$("#sheet").open&&step(1),3600);dragUI()}};

/* ---------- device tilt ---------- */
const DO=window.DeviceOrientationEvent;const onTilt=e=>{if(e.gamma==null||dn)return;S.tx=Math.max(-1,Math.min(1,e.gamma/28));S.ty=Math.max(-1,Math.min(1,(e.beta-48)/34))};
if(DO&&!calm){if(DO.requestPermission&&matchMedia("(pointer:coarse)").matches){const b=$("#tilt");b.hidden=false;b.onclick=()=>DO.requestPermission().then(r=>{if(r==="granted")addEventListener("deviceorientation",onTilt);b.hidden=true}).catch(()=>b.hidden=true)}else if(matchMedia("(pointer:coarse)").matches)addEventListener("deviceorientation",onTilt)}

/* ---------- drink sheet ---------- */
const sh=$("#sheet");
function sheetText(){const d=D[active],x=d[lang],L=T[lang];$("#sName").textContent=x[0];$("#sDesc").textContent=x[2];$("#sImg").src=u(d.img+".webp");$("#sImg").alt=x[0]+" · Smart Café & Lumi";$("#sReg").textContent=d.price?money(d.price[0]):L.tbc2;$("#sOpenW").style.display=d.price?"":"none";$("#sOpen").textContent=d.price?money(d.price[1]):"";$("#sTemp").textContent=d.temp[lang];$("#sKiosk").src=u("kiosk-"+d.k+"-lumi-v3.webp")}
function openSheet(){stopAuto();sheetText();sh.showModal();if(!calm)gsap.fromTo(sh,{y:mob?320:50,opacity:0},{y:0,opacity:1,duration:.55,ease:"power3.out",clearProps:"transform,opacity"})}
$("#explore").onclick=openSheet;$("#close").onclick=()=>sh.close();$("#sBar").onclick=()=>sh.close();sh.addEventListener("click",e=>{if(e.target===sh){const r=sh.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)sh.close()}});

/* ---------- language, theme, page ---------- */
function setLang(l){lang=l;document.documentElement.lang=l;$$("[data-t]").forEach(e=>e.textContent=T[l][e.dataset.t]);$$("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===l));
 layers.forEach((x,i)=>x.word.textContent=D[i].w[l==="fi"?1:0]);$("#close").setAttribute("aria-label",T[l].close);$("[data-theme-set=pink]").setAttribute("aria-label",T[l].pink);$("[data-theme-set=turquoise]").setAttribute("aria-label",T[l].turq);hero.setAttribute("aria-label",T[l].beltH);
 $$("#belt button").forEach(b=>{const d=D[b.dataset.i];b.children[1].textContent=d[l][0];b.children[2].textContent=d.price?money(d.price[0]):T[l].tbc2});dragUI();if(active>=0)copy();layout()}
function setTheme(t){document.documentElement.dataset.theme=t;$$("[data-theme-set]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.themeSet===t))}
$$("[data-lang]").forEach(b=>b.onclick=()=>setLang(b.dataset.lang));$$("[data-theme-set]").forEach(b=>b.onclick=()=>setTheme(b.dataset.themeSet));
addEventListener("scroll",()=>$(".nav").classList.toggle("solid",scrollY>H*.55),{passive:true});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);
const st=$("#strip");let sd=null;st.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse")sd={x:e.clientX,s:st.scrollLeft}});addEventListener("pointermove",e=>{if(sd){st.classList.add("grab");st.scrollLeft=sd.s-(e.clientX-sd.x)}});addEventListener("pointerup",()=>{sd=null;st.classList.remove("grab")});
$$('a[href="#lumi"]').forEach(a=>a.onclick=e=>{e.preventDefault();$("#barista").scrollIntoView();st.scrollTo({left:$("#lumi").offsetLeft-st.offsetLeft-20,behavior:calm?"auto":"smooth"})});

setTheme(q.get("theme")==="turquoise"?"turquoise":"pink");active=mod(S.p);setLang(lang);
let rt;const rl=()=>{cancelAnimationFrame(rt);rt=requestAnimationFrame(layout)};addEventListener("resize",rl);new ResizeObserver(rl).observe($("#copy"));
document.fonts.load("800 40px Archivo").then(()=>{layout();document.documentElement.dataset.ready=1});
if(!calm){gsap.from("#cups",{y:90,opacity:0,duration:1.2,ease:"power3.out"});gsap.from("#words",{y:60,opacity:0,duration:1.3,ease:"power3.out"});gsap.from("#track,#halo",{opacity:0,duration:1.2});copy(true)}
})();
