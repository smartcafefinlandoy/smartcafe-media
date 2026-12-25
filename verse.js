(function(){
"use strict";
if(window.__scVerseBooted)return;
window.__scVerseBooted=true;
var BASE=(window.SCV_BASE||"assets/verse/").replace(/\/?$/,"/");
var SUPPORTED=["en","fi","sv","de","fr","es","ja","ko","zh","ar"];
function normLang(raw){
  var c=String(raw||"en").toLowerCase().trim().replace("_","-").split("-")[0];
  return SUPPORTED.indexOf(c)!==-1?c:"en";
}
function loadGsap(cb){
  if(window.gsap)return cb();
  var s=document.createElement("script");
  s.src=window.SCV_GSAP||(BASE+"gsap.min.js");
  s.onload=cb;
  s.onerror=function(){console.warn("Smart Café Verse: GSAP failed to load");};
  document.head.appendChild(s);
}
function currentLang(){
  if(window.SC_I18N_GLOBAL&&typeof window.SC_I18N_GLOBAL.getLang==="function"){
    return normLang(window.SC_I18N_GLOBAL.getLang());
  }
  var html=document.documentElement;
  var root=document.querySelector(".sc-root");
  var lang=(root&&root.getAttribute("lang"))||html.lang||"en";
  return normLang(lang);
}
function start(){
  var root=document.getElementById("scv");
  if(!root||!window.gsap)return;
  var $=function(s){return root.querySelector(s);};
  var $$=function(s){return Array.prototype.slice.call(root.querySelectorAll(s));};
  var u=function(n){return BASE+n;};
  var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  var ALL={
    en:"Hot, light ice or iced",
    fi:"Kuuma, vähän jäätä tai jäillä",
    sv:"Varm, lite is eller med is",
    de:"Heiß, wenig Eis oder auf Eis",
    fr:"Chaud, peu de glace ou glacé",
    es:"Caliente, poco hielo o con hielo",
    ja:"ホット・氷少なめ・アイス",
    ko:"핫 · 얼음 적게 · 아이스",
    zh:"热饮、少冰或冰饮",
    ar:"ساخن، قليل الثلج أو مثلّج"
  };
  var ICED={
    en:"Iced",fi:"Jäillä",sv:"Med is",de:"Auf Eis",fr:"Glacé",es:"Con hielo",ja:"アイス",ko:"아이스",zh:"冰饮",ar:"مثلّج"
  };
  var D=[
   {cup:"pink",img:"menu-pink-lumi-latte",k:"pink",
    w:{en:"Sakura",fi:"Sakura",sv:"Sakura",de:"Sakura",fr:"Sakura",es:"Sakura",ja:"サクラ",ko:"사쿠라",zh:"樱花",ar:"ساكورا"},
    c:["#F9A8D4","#DB2777","#A3155A","#3B0724"],price:null,temp:ICED,
    en:["Pink Iced Latte","Softness in full bloom.","Smooth, berry-inspired pink latte in our signature style."],
    fi:["Pink Jäälatte","Pehmeyttä täydessä kukassa.","Pehmeä, marjaisa pink latte raikkaassa studio-tyylissä."],
    sv:["Pink Islatte","Mjukhet i full blom.","Len, bärinspirerad rosa latte i vår signaturstil."],
    de:["Pink Iced Latte","Sanftheit in voller Blüte.","Samtiger, beerig inspirierter Pink Latte in unserem Signaturstil."],
    fr:["Pink Iced Latte","La douceur en pleine floraison.","Un latte rose velouté aux notes de baies, dans notre style signature."],
    es:["Pink Iced Latte","Suavidad en plena floración.","Suave latte rosa con notas de frutos rojos en nuestro estilo insignia."],
    ja:["ピンクアイスラテ","満開のやわらかさ。","ベリー香るなめらかなピンクラテを、シグネチャースタイルで。"],
    ko:["핑크 아이스 라떼","만개한 부드러움.","베리 향이 감도는 부드러운 시그니처 핑크 라떼."],
    zh:["樱花粉冰拿铁","温柔盛放。","顺滑莓果风味粉色拿铁，标志性北欧风尚。"],
    ar:["لاتيه وردي مثلّج","نعومة في أوج تفتّحها","لاتيه وردي ناعم بنفحات التوت بأسلوبنا المميّز"],
    n:[
      ["berry1",{en:"Berry-inspired",fi:"Marjaisa",sv:"Bärinspirerad",de:"Beerig inspiriert",fr:"Notes de baies",es:"Con notas de frutos rojos",ja:"ベリー風味",ko:"베리 풍미",zh:"莓果风味",ar:"بنفحات التوت"}],
      ["blossom",{en:"Pink Edition",fi:"Pink Edition",sv:"Pink Edition",de:"Pink Edition",fr:"Édition Rose",es:"Edición Rosa",ja:"ピンクエディション",ko:"핑크 에디션",zh:"樱花粉限定",ar:"إصدار ساكورا الوردي"}],
      ["ice1",{en:"Over ice",fi:"Jäillä",sv:"Över is",de:"Auf Eis",fr:"Sur glace",es:"Con hielo",ja:"オンザロック",ko:"아이스",zh:"加冰享用",ar:"مع الثلج"}]
    ],
    f:"blossom petal1 petal2 petal3 petal1 petal2 blossom petal3 ice1 petal1 petal2 petal3"},
   {cup:"matcha",img:"21-matcha-latte",k:"turquoise",
    w:{en:"Matcha",fi:"Matcha",sv:"Matcha",de:"Matcha",fr:"Matcha",es:"Matcha",ja:"抹茶",ko:"말차",zh:"抹茶",ar:"ماتشا"},
    c:["#A7F3D0","#10B981","#08744F","#052E16"],price:[3.99,3.49],temp:ALL,
    en:["Matcha Latte","Calm, in vivid green.","The green character of matcha with the softness of milk."],
    fi:["Matchalatte","Tyyneyttä vihreänä.","Matchan vihreä makumaailma ja maidon pehmeys."],
    sv:["Matchalatte","Lugn i klargrönt.","Matchans gröna karaktär förenad med len mjölk."],
    de:["Matcha Latte","Ruhe in leuchtendem Grün.","Der grüne Charakter von Matcha vereint mit sanfter Milch."],
    fr:["Matcha Latte","Le calme en vert éclatant.","Le caractère végétal du matcha uni à la douceur du lait."],
    es:["Matcha Latte","Calma en verde vibrante.","El carácter verde del matcha con la suavidad de la leche."],
    ja:["抹茶ラテ","鮮やかな緑の静けさ。","抹茶の豊かな香りとミルクのやさしさが調和。"],
    ko:["말차 라떼","선명한 초록의 고요함.","말차의 깊은 풍미와 부드러운 우유의 조화."],
    zh:["抹茶拿铁","翠绿中的宁静。","清雅抹茶本味与丝滑牛奶的柔和交融。"],
    ar:["ماتشا لاتيه","هدوء بلون أخضر نضر","نكهة الماتشا الخضراء مع نعومة الحليب"],
    n:[
      ["leaf1",{en:"Green matcha",fi:"Vihreä matcha",sv:"Grön matcha",de:"Grüner Matcha",fr:"Matcha vert",es:"Matcha verde",ja:"香り高い抹茶",ko:"그린 말차",zh:"清香抹茶",ar:"ماتشا خضراء"}],
      ["milk",{en:"Soft milk",fi:"Pehmeä maito",sv:"Len mjölk",de:"Sanfte Milch",fr:"Lait velouté",es:"Leche suave",ja:"やさしいミルク",ko:"부드러운 우유",zh:"顺滑牛奶",ar:"حليب ناعم"}],
      ["ice1",{en:"Hot or iced",fi:"Kuumana tai jäillä",sv:"Varm eller med is",de:"Heiß oder auf Eis",fr:"Chaud ou glacé",es:"Caliente o con hielo",ja:"ホットまたはアイス",ko:"핫 또는 아이스",zh:"热饮或冰饮",ar:"ساخن أو مثلّج"}]
    ],
    f:"leaf1 leaf2 ice1 leaf1 leaf2 ice2 leaf1 leaf2 milk leaf2 leaf1 ice1"},
   {cup:"caramel",img:"16-caramel-macchiato",k:"pink",
    w:{en:"Caramel",fi:"Karamelli",sv:"Karamell",de:"Karamell",fr:"Caramel",es:"Caramelo",ja:"キャラメル",ko:"카라멜",zh:"焦糖",ar:"كراميل"},
    c:["#FDE68A","#D97706","#8F4406","#2A1205"],price:[3.79,3.29],temp:ALL,
    en:["Caramel Macchiato","Layers of golden hour.","Layers of espresso, milk and caramel flavour."],
    fi:["Karamellimacchiato","Kultaisen hetken kerrokset.","Espresson, maidon ja karamellin kerroksellinen makumaailma."],
    sv:["Karamellmacchiato","Lager av gyllene timme.","Lager av espresso, mjölk och karamellsmak."],
    de:["Caramel Macchiato","Schichten der goldenen Stunde.","Schichten aus Espresso, Milch und feinem Karamellaroma."],
    fr:["Caramel Macchiato","Les strates de l'heure dorée.","Des couches d'espresso, de lait et de saveur caramel."],
    es:["Caramel Macchiato","Capas de la hora dorada.","Capas de espresso, leche y sabor a caramelo."],
    ja:["キャラメルマキアート","黄金色の重なり。","エスプレッソ、ミルク、キャラメルの美しい層。"],
    ko:["카라멜 마키아토","골든 아워의 레이어.","에스프레소와 우유, 달콤한 카라멜의 조화로운 층."],
    zh:["焦糖玛奇朵","金色时刻的层次。","意式浓缩、丝滑牛奶与焦糖风味层层交织。"],
    ar:["كراميل ماكياتو","طبقات الساعة الذهبية","طبقات من الإسبريسو والحليب ونكهة الكراميل"],
    n:[
      ["bean1",{en:"Espresso",fi:"Espresso",sv:"Espresso",de:"Espresso",fr:"Espresso",es:"Espresso",ja:"エスプレッソ",ko:"에스프레소",zh:"意式浓缩",ar:"إسبريسو"}],
      ["drop",{en:"Caramel flavour",fi:"Karamelli",sv:"Karamellsmak",de:"Karamellaroma",fr:"Saveur caramel",es:"Sabor a caramelo",ja:"キャラメル風味",ko:"카라멜 풍미",zh:"焦糖风味",ar:"نكهة الكراميل"}],
      ["milk",{en:"Milk",fi:"Maito",sv:"Mjölk",de:"Milch",fr:"Lait",es:"Leche",ja:"ミルク",ko:"우유",zh:"牛奶",ar:"حليب"}]
    ],
    f:"bean1 bean2 drop bean3 bean1 drop bean2 bean1 ice1 bean3 drop bean2"},
   {cup:"iced",img:"menu-turquoise-lumi-latte",k:"turquoise",
    w:{en:"Iced",fi:"Jäinen",sv:"Isad",de:"Eisgekühlt",fr:"Glacé",es:"Helado",ja:"アイス",ko:"아이스",zh:"冰萃",ar:"مثلّج"},
    c:["#A5F3FC","#00C9D2","#067C82","#042F2E"],price:[3.49,2.99],temp:ALL,
    en:["Italian Latte, iced","Cool as a Nordic morning.","A smooth classic of espresso and milk, also planned over ice."],
    fi:["Italialainen latte jäillä","Raikas kuin pohjoinen aamu.","Espresson ja maidon pehmeä klassikko, myös jäillä."],
    sv:["Italiensk islatte","Sval som en nordisk morgon.","En len klassiker med espresso och mjölk, även serverad över is."],
    de:["Italienischer Latte, geeist","Frisch wie ein nordischer Morgen.","Ein sanfter Klassiker aus Espresso und Milch, auch auf Eis."],
    fr:["Latte italien glacé","Frais comme un matin nordique.","Un grand classique doux d'espresso et de lait, aussi sur glace."],
    es:["Latte italiano con hielo","Fresco como una mañana nórdica.","Un clásico suave de espresso y leche, también con hielo."],
    ja:["イタリアンアイスラテ","北欧の朝のように爽やか。","エスプレッソとミルクの定番を、すっきりアイスでも。"],
    ko:["이탈리안 아이스 라떼","북유럽의 아침처럼 시원하게.","에스프레소와 우유의 부드러운 클래식, 아이스로도 완벽하게."],
    zh:["意式冰拿铁","如北欧清晨般清冽。","意式浓缩与牛奶的顺滑经典，冰饮更清爽。"],
    ar:["لاتيه إيطالي مثلّج","منعش كصباحٍ شمالي","كلاسيكية ناعمة من الإسبريسو والحليب، تُقدّم أيضاً مع الثلج"],
    n:[
      ["bean1",{en:"Ground espresso",fi:"Jauhettu espresso",sv:"Malet espresso",de:"Gemahlener Espresso",fr:"Espresso moulu",es:"Espresso molido",ja:"挽きたてエスプレッソ",ko:"갓 분쇄한 에스프레소",zh:"现磨浓缩",ar:"إسبريسو مطحون طازجاً"}],
      ["milk",{en:"Velvety milk",fi:"Samettinen maito",sv:"Sammetslen mjölk",de:"Samtige Milch",fr:"Lait velouté",es:"Leche aterciopelada",ja:"なめらかミルク",ko:"벨벳 우유",zh:"丝绒牛奶",ar:"حليب مخملي"}],
      ["ice1",{en:"Ice",fi:"Jäät",sv:"Is",de:"Eis",fr:"Glace",es:"Hielo",ja:"氷",ko:"얼음",zh:"冰块",ar:"ثلج"}]
    ],
    f:"ice1 ice2 bean1 ice2 ice1 bean2 ice1 ice2 bean3 ice2 bean1 ice1"},
   {cup:"mocha",img:"15-mocha",k:"turquoise",
    w:{en:"Mocha",fi:"Mokka",sv:"Mocka",de:"Mokka",fr:"Moka",es:"Moca",ja:"モカ",ko:"모카",zh:"摩卡",ar:"موكا"},
    c:["#C4B5FD","#7C3AED","#45239B","#1E1B4B"],price:[3.79,3.29],temp:ALL,
    en:["Mocha","Midnight tastes of chocolate.","A rich meeting of coffee and chocolate."],
    fi:["Mokka","Keskiyö maistuu suklaalta.","Kahvin ja suklaan täyteläinen kohtaaminen."],
    sv:["Mocka","Midnatt smakar choklad.","Ett fylligt möte mellan kaffe och choklad."],
    de:["Mokka","Mitternacht schmeckt nach Schokolade.","Eine vollmundige Verbindung aus Kaffee und Schokolade."],
    fr:["Moka","Minuit a le goût du chocolat.","Une rencontre généreuse entre café et chocolat."],
    es:["Moca","La medianoche sabe a chocolate.","Un encuentro intenso de café y chocolate."],
    ja:["モカ","真夜中はチョコレートの香り。","コーヒーとチョコレートが織りなす豊かな味わい。"],
    ko:["모카","한밤의 초콜릿 풍미.","진한 커피와 초콜릿의 깊은 만남."],
    zh:["摩卡","午夜的巧克力香气。","醇厚咖啡与浓郁巧克力的美妙邂逅。"],
    ar:["موكا","منتصف الليل بطعم الشوكولاتة","التقاء غني بين القهوة والشوكولاتة"],
    n:[
      ["bean1",{en:"Coffee",fi:"Kahvi",sv:"Kaffe",de:"Kaffee",fr:"Café",es:"Café",ja:"コーヒー",ko:"커피",zh:"咖啡",ar:"قهوة"}],
      ["choc1",{en:"Chocolate",fi:"Suklaa",sv:"Choklad",de:"Schokolade",fr:"Chocolat",es:"Chocolate",ja:"チョコレート",ko:"초콜릿",zh:"巧克力",ar:"شوكولاتة"}],
      ["ice1",{en:"Hot or iced",fi:"Kuumana tai jäillä",sv:"Varm eller med is",de:"Heiß oder auf Eis",fr:"Chaud ou glacé",es:"Caliente o con hielo",ja:"ホットまたはアイス",ko:"핫 또는 아이스",zh:"热饮或冰饮",ar:"ساخن أو مثلّج"}]
    ],
    f:"choc1 bean1 choc2 bean2 choc1 bean3 choc2 bean1 ice2 choc1 bean2 choc2"},
   {cup:"straw",img:"22-strawberry-matcha-latte",k:"pink",
    w:{en:"Berry",fi:"Marja",sv:"Bär",de:"Beere",fr:"Baie",es:"Fresa",ja:"ベリー",ko:"베리",zh:"草莓",ar:"توت"},
    c:["#FDA4AF","#E11D48","#9A1236","#3B081B"],price:[3.99,3.49],temp:ALL,
    en:["Strawberry Matcha Latte","Berry meets matcha.","Strawberry notes, a soft milk base and green matcha."],
    fi:["Mansikka-matchalatte","Marja kohtaa matchan.","Mansikan marjaisuutta, pehmeää maitopohjaa ja vihreää matchaa."],
    sv:["Jordgubbs-matchalatte","Bär möter matcha.","Jordgubbstoner, len mjölkbas och grön matcha."],
    de:["Erdbeer-Matcha Latte","Beere trifft Matcha.","Erdbeernoten, sanfte Milchbasis und grüner Matcha."],
    fr:["Matcha Latte Fraise","La fraise rencontre le matcha.","Notes de fraise, base de lait douce et matcha vert."],
    es:["Matcha Latte de Fresa","La fresa se une al matcha.","Notas de fresa, suave base láctea y matcha verde."],
    ja:["ストロベリー抹茶ラテ","ベリーと抹茶の出会い。","いちごの甘酸っぱさ、やさしいミルク、鮮やかな抹茶。"],
    ko:["딸기 말차 라떼","베리와 말차의 만남.","상큼한 딸기 풍미, 부드러운 우유, 그린 말차의 조화."],
    zh:["草莓抹茶拿铁","草莓邂逅抹茶。","清甜草莓风味、顺滑奶底与清香抹茶。"],
    ar:["ماتشا لاتيه بالفراولة","الفراولة تلتقي بالماتشا","نفحات الفراولة مع قاعدة حليب ناعمة وماتشا خضراء"],
    n:[
      ["berry1",{en:"Strawberry",fi:"Mansikka",sv:"Jordgubbe",de:"Erdbeere",fr:"Fraise",es:"Fresa",ja:"ストロベリー",ko:"딸기",zh:"草莓",ar:"فراولة"}],
      ["leaf1",{en:"Green matcha",fi:"Vihreä matcha",sv:"Grön matcha",de:"Grüner Matcha",fr:"Matcha vert",es:"Matcha verde",ja:"香り高い抹茶",ko:"그린 말차",zh:"清香抹茶",ar:"ماتشا خضراء"}],
      ["milk",{en:"Soft milk",fi:"Pehmeä maito",sv:"Len mjölk",de:"Sanfte Milch",fr:"Lait velouté",es:"Leche suave",ja:"やさしいミルク",ko:"부드러운 우유",zh:"顺滑牛奶",ar:"حليب ناعم"}]
    ],
    f:"berry1 leaf1 berry2 leaf2 berry1 ice1 berry2 leaf1 berry1 leaf2 berry2 leaf1"}];
  var T={
    en:{explore:"Explore drink",notes:"Tasting notes",drag:"Drag to explore",auto:"Auto tour",tilt:"Tilt",scroll:"Scroll",
      fine:"Planned menu. Prices include 13.5% VAT and are confirmed before opening.",
      reg:"Planned price",open:"Planned opening price",serve:"Served",made:"Made by the Smart Café Barista",madeP:"See the Barista up close",tbc:"Pink Edition",tbc2:"Price to be confirmed",op:"at opening ",close:"Close"},
    fi:{explore:"Tutustu juomaan",notes:"Makumaailma",drag:"Vedä ja tutki",auto:"Automaattikierros",tilt:"Kallista",scroll:"Vieritä",
      fine:"Suunniteltu valikoima. Hinnat sis. ALV 13,5 % ja vahvistetaan ennen avausta.",
      reg:"Suunniteltu hinta",open:"Suunniteltu avaushinta",serve:"Tarjoilu",made:"Smart Café Baristan valmistama",madeP:"Katso Baristaa lähempää",tbc:"Pink Edition",tbc2:"Hinta vahvistetaan",op:"avaushinta ",close:"Sulje"},
    sv:{explore:"Utforska dryck",notes:"Smaknoter",drag:"Dra för att utforska",auto:"Autotur",tilt:"Luta",scroll:"Scrolla",
      fine:"Planerad meny. Priserna inkluderar 13,5 % moms och bekräftas före öppning.",
      reg:"Planerat pris",open:"Planerat öppningspris",serve:"Servering",made:"Bryggd av Smart Café Barista",madeP:"Se Baristan på nära håll",tbc:"Pink Edition",tbc2:"Pris bekräftas",op:"öppningspris ",close:"Stäng"},
    de:{explore:"Getränk entdecken",notes:"Geschmacksnoten",drag:"Ziehen zum Entdecken",auto:"Auto-Tour",tilt:"Neigen",scroll:"Scrollen",
      fine:"Geplantes Menü. Preise inkl. 13,5 % MwSt., endgültig bestätigt vor Eröffnung.",
      reg:"Geplanter Preis",open:"Geplanter Eröffnungspreis",serve:"Servierart",made:"Zubereitet von Smart Café Barista",madeP:"Barista aus der Nähe ansehen",tbc:"Pink Edition",tbc2:"Preis wird bestätigt",op:"zur Eröffnung ",close:"Schließen"},
    fr:{explore:"Découvrir la boisson",notes:"Notes de dégustation",drag:"Glissez pour explorer",auto:"Visite auto",tilt:"Incliner",scroll:"Défiler",
      fine:"Menu prévu. Prix TVA 13,5 % incluse, confirmés avant l'ouverture.",
      reg:"Prix prévu",open:"Prix d'ouverture prévu",serve:"Service",made:"Préparé par Smart Café Barista",madeP:"Voir le Barista de près",tbc:"Édition Rose",tbc2:"Prix à confirmer",op:"à l'ouverture ",close:"Fermer"},
    es:{explore:"Explorar bebida",notes:"Notas de cata",drag:"Arrastra para explorar",auto:"Recorrido auto",tilt:"Inclinar",scroll:"Desplazar",
      fine:"Menú previsto. Los precios incluyen 13,5 % de IVA y se confirman antes de la apertura.",
      reg:"Precio previsto",open:"Precio de apertura previsto",serve:"Servicio",made:"Preparado por Smart Café Barista",madeP:"Ver el Barista de cerca",tbc:"Edición Rosa",tbc2:"Precio por confirmar",op:"en apertura ",close:"Cerrar"},
    ja:{explore:"ドリンクを見る",notes:"テイスティングノート",drag:"ドラッグして探索",auto:"自動ツアー",tilt:"傾ける",scroll:"スクロール",
      fine:"予定メニュー。価格は付加価値税13.5%込みで、オープン前に確定します。",
      reg:"予定価格",open:"オープン予定価格",serve:"提供スタイル",made:"Smart Café Baristaが抽出",madeP:"Baristaを詳しく見る",tbc:"ピンクエディション",tbc2:"価格未定",op:"オープン価格 ",close:"閉じる"},
    ko:{explore:"음료 살펴보기",notes:"테이스팅 노트",drag:"드래그하여 탐색",auto:"자동 투어",tilt:"기울이기",scroll:"스크롤",
      fine:"예정 메뉴입니다. 가격은 부가세 13.5% 포함이며 오픈 전 확정됩니다.",
      reg:"예정 가격",open:"오픈 예정가",serve:"제공 방식",made:"Smart Café Barista 제조",madeP:"Barista 자세히 보기",tbc:"핑크 에디션",tbc2:"가격 추후 확정",op:"오픈가 ",close:"닫기"},
    zh:{explore:"探索饮品",notes:"风味笔记",drag:"拖动探索",auto:"自动巡览",tilt:"倾斜",scroll:"向下滚动",
      fine:"计划菜单。价格含 13.5% 增值税，开业前最终确认。",
      reg:"计划价格",open:"开业优惠价",serve:"饮用方式",made:"由 Smart Café Barista 现制",madeP:"近距离了解 Barista",tbc:"樱花粉限定",tbc2:"价格待确认",op:"开业价 ",close:"关闭"},
    ar:{explore:"استكشف المشروب",notes:"نكهات التذوّق",drag:"اسحب للاستكشاف",auto:"جولة تلقائية",tilt:"إمالة",scroll:"مرّر للأسفل",
      fine:"قائمة مخطّطة. الأسعار تشمل ضريبة 13.5% وتُؤكّد قبل الافتتاح.",
      reg:"السعر المخطّط",open:"سعر الافتتاح المخطّط",serve:"التقديم",made:"محضّر بواسطة Smart Café Barista",madeP:"شاهد Barista عن قرب",tbc:"إصدار ساكورا الوردي",tbc2:"السعر يُؤكّد لاحقاً",op:"عند الافتتاح ",close:"إغلاق"}
  };
  var N=D.length,mod=function(n){return ((n%N)+N)%N;};
  var lang=currentLang(),W=0,H=0,mob=false,geo={},active=-1,vis=true,autoT=null;
  var S={p:0,mx:0,my:0,tx:0,ty:0};
  var COMMA_LANGS={fi:1,sv:1,de:1,fr:1,es:1};
  var money=function(v){return COMMA_LANGS[lang]?v.toFixed(2).replace(".",",")+" €":"€"+v.toFixed(2);};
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
   var el=document.querySelector(".site-header")||document.querySelector(".sc-bar");
   return el?Math.min(120,el.offsetHeight):0;
  }
  function layout(){
   W=hero.clientWidth;H=hero.clientHeight;mob=W<=760;var nav=navH(),ct=$("#scv-copy").offsetTop;
   var ch,base;
   if(mob){
    var avail=Math.max(150,ct-nav-18);
    ch=Math.min(avail*.86,W*.54,280);
    base=nav+avail*.5+ch*.5;
   }else{
    ch=Math.min(H*.56,W*.29,510);
    base=H*.52+ch*.5;
   }
   geo={ch:ch,base:base,nav:nav};
   layers.forEach(function(l){l.im.style.height=ch+"px";l.w=ch*.62;l.cup.style.width=l.w+"px";});
   var h=$("#scv-halo");h.style.width=h.style.height=ch*1.28+"px";h.style.top=(base-ch*.5)+"px";
   var bw=layers[0].b.offsetWidth;$("#scv-pill").style.width=bw+"px";
  }
  var lerpA=function(a,x){var i=Math.min(a.length-2,Math.floor(x)),f=x-i;return a[i]+(a[i+1]-a[i])*f;};
  var SC=[1,.44,.22,.10],OP=[1,.74,.28,0],RY=[0,19,28,34];
  function render(t){
   S.mx+=(S.tx-S.mx)*.08;S.my+=(S.ty-S.my)*.08;
   var p=S.p,sp=mob?W*.48:Math.min(W*.30,430);
   layers.forEach(function(l,i){
    var d=mod(i-p+N/2)-N/2,ad=Math.abs(d),sg=d<0?-1:1;
    l.bg.style.opacity=Math.max(0,1-ad*1.25);
    var wo=Math.max(0,1-ad*1.65);l.word.style.opacity=wo;
    l.word.style.transform="translate3d("+(-50+d*28+S.mx*-1.4)+"%,"+(-50+S.my*-1.2)+"%,0) scale("+(1-ad*.1)+")";
    var s=lerpA(SC,ad),op=lerpA(OP,ad),x=d*sp+(ad>1?sg*(ad-1)*sp*.2:0),y=geo.base-Math.pow(ad,1.35)*(mob?24:42);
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
  function copy(anim){var d=D[active],L=T[lang]||T.en,x=d[lang]||d.en;
   $("#scv-num").textContent="0"+(active+1);$("#scv-name").textContent=x[0];$("#scv-head").textContent=x[1];$("#scv-note").textContent=x[2];
   $(".price").classList.toggle("txt",!d.price);$("#scv-price").textContent=d.price?money(d.price[0]):L.tbc;$("#scv-price2").textContent=d.price?L.op+money(d.price[1]):L.tbc2;
   $("#scv-notelist").replaceChildren.apply($("#scv-notelist"),d.n.map(function(n){var li=mk("li"),im=mk("img","",li);im.src=u(n[0]+".webp");im.alt="";var lbl=n[1]&&(n[1][lang]||n[1].en)||"";li.appendChild(document.createTextNode(lbl));return li;}));
   layers.forEach(function(l,i){var dn=(D[i][lang]||D[i].en)[0];l.b.setAttribute("aria-current",i===active);l.b.setAttribute("aria-label","0"+(i+1)+" "+dn);l.cup.setAttribute("aria-label",dn);});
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
  function dragUI(){var L=T[lang]||T.en;var dEl=$("#scv-drag"),dtEl=$("#scv-dragtxt");if(dEl)dEl.setAttribute("aria-pressed",!autoT);if(dtEl)dtEl.textContent=autoT?L.auto:L.drag;}
  $("#scv-drag").onclick=function(){if(autoT)stopAuto();else{step(1);autoT=setInterval(function(){if(vis&&!$("#scv-sheet").open)step(1);},3600);dragUI();}};
  var DO=window.DeviceOrientationEvent;var onTilt=function(e){if(e.gamma==null||dn)return;S.tx=Math.max(-1,Math.min(1,e.gamma/28));S.ty=Math.max(-1,Math.min(1,(e.beta-48)/34));};
  if(DO&&!calm){if(DO.requestPermission&&matchMedia("(pointer:coarse)").matches){var b=$("#scv-tilt");b.hidden=false;b.onclick=function(){DO.requestPermission().then(function(r){if(r==="granted")addEventListener("deviceorientation",onTilt);b.hidden=true;}).catch(function(){b.hidden=true;});};}else if(matchMedia("(pointer:coarse)").matches)addEventListener("deviceorientation",onTilt);}
  var sh=$("#scv-sheet");
  function sheetText(){var d=D[active],x=d[lang]||d.en,L=T[lang]||T.en;$("#scv-sName").textContent=x[0];$("#scv-sDesc").textContent=x[2];$("#scv-sImg").src=u(d.img+".webp");$("#scv-sImg").alt=x[0]+" · Smart Café & Lumi";$("#scv-sReg").textContent=d.price?money(d.price[0]):L.tbc2;$("#scv-sOpenW").style.display=d.price?"":"none";$("#scv-sOpen").textContent=d.price?money(d.price[1]):"";$("#scv-sTemp").textContent=d.temp[lang]||d.temp.en;$("#scv-sKiosk").src=u("kiosk-"+d.k+"-lumi-v3.webp");}
  function openSheet(){stopAuto();sheetText();if(sh.showModal)sh.showModal();if(!calm)gsap.fromTo(sh,{y:mob?320:50,opacity:0},{y:0,opacity:1,duration:.55,ease:"power3.out",clearProps:"transform,opacity"});}
  $("#scv-explore").onclick=openSheet;$("#scv-close").onclick=function(){sh.close();};$("#scv-sBar").onclick=function(){sh.close();};
  sh.addEventListener("click",function(e){if(e.target===sh){var r=sh.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)sh.close();}});
  function setLang(l){lang=normLang(l);var L=T[lang]||T.en;$$("[data-scv]").forEach(function(e){e.textContent=L[e.getAttribute("data-scv")]||"";});
   layers.forEach(function(x,i){x.word.textContent=(D[i].w&&D[i].w[lang])||D[i].w.en;});$("#scv-close").setAttribute("aria-label",L.close);hero.setAttribute("aria-label","Smart Café Verse");
   dragUI();if(active>=0)copy();if(sh&&sh.open)sheetText();layout();}
  function syncFromPage(){setLang(currentLang());}
  document.addEventListener("click",function(e){
   if(e.target.closest("[data-lang],[data-sc-ql],[data-sc-lang-opt],[data-sc-chip-lang],[data-theme-set],[data-sc-set-theme]"))setTimeout(syncFromPage,0);
  });
  window.addEventListener("sc:langchange",function(e){setLang(e&&e.detail&&e.detail.lang||currentLang());});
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
