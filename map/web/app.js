/* ნაკვეთების რუკა. განზრახ მარტივი JavaScript-ით, რომ ძველ Safari-შიც გაიხსნას. */
(function(){
'use strict';
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t),i;if(c)e.className=c;if(x!=null)e.textContent=x;for(i=3;i<arguments.length;i++)if(arguments[i])e.appendChild(arguments[i]);return e}
function put(p,a){while(p.firstChild)p.removeChild(p.firstChild);a.forEach(function(x){if(x)p.appendChild(x)})}
function btn(t,f,c){var b=el('button',c,t);b.type='button';b.onclick=f;return b}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}return null}
function nf(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
function num(x){return typeof x==='number'&&isFinite(x)}
function join(a){return a.filter(Boolean).join(', ')}
function safe(u){return /^https:\/\//.test(u||'')?u:null}
function dist(a,b){var x=(a.lng-b.lng)*111320*Math.cos(a.lat*Math.PI/180),y=(a.lat-b.lat)*111160;return Math.sqrt(x*x+y*y)}

/* ---------- ენა ---------- */
var W={
 title:['Tbilisi Property Map','Tbilisi Property Map'],q:['ქუჩა, კოდი ან პროექტი','Street, code or project'],all:['ყველა','All'],
 int:['საინტერესოა','Interesting'],mid:['საშუალოა','Average'],low:['საშუალოზე დაბალი','Below average'],bad:['არ ვარგა','Not suitable'],sold:['გაყიდულია','Sold'],off:['აღარ იყიდება','No longer for sale'],none:['შეუფასებელი','Not rated'],
 nocalc:['დაუთვლელია','Not calculated'],miss:['აკლია: ','Missing: '],prelim:['წინასწარი ანგარიში, კვლევის გარეშე. ','Preliminary figure, without a study. '],gain:['მომგებიანი','Profitable'],losing:['ზარალიანი','Loss-making'],sortP:['ჯერ დიდი მოგება','Highest profit first'],sortC:['ჯერ იაფი','Lowest price first'],sortA:['ჯერ დიდი ფართი','Largest first'],sortN:['ანბანით','By name'],sort:['დალაგება','Sort'],
 avgl:['1 კმ-ში საშუალოდ ','Average within 1 km '],avgc:['ბინების საშუალო საწყისი ფასი 1 კმ-ში','Average starting flat price within 1 km'],prs:['პროექტის მიხედვით','projects'],pr1:['პროექტის მიხედვით','project'],
 near:['სხვისი პროექტები','Other developers’ projects'],nothing:['ამ პირობით არაფერი მოიძებნა.','Nothing matches.'],back:['← სია','← List'],
 tb:['თბილისი','Tbilisi'],rs:['რუსთავი','Rustavi'],kt:['ქუთაისი','Kutaisi'],mln:[' მლნ','M'],k:[' ათ.','K'],m2:['მ²','m²'],m:['მ','m'],floors:['სართული','floors'],
 noprice:['ფასი უცნობია','Price unknown'],gmap:['Google Maps-ზე ნახვა','Open in Google Maps'],nearp:['სხვისი პროექტი','Another developer’s project'],flat:['ბინის ფასი 1 მ²-ზე','Flat price per m²'],flatp:['ბინის ფასი','Flat price'],fl:['სართულები','Floors'],st:['სტატუსი','Status'],
 approx:['ადგილი მიახლოებითია.','The location is approximate.'],ppage:['korter-ის გვერდი','Page on korter'],profit:['მოგება','Profit'],loss:['ზარალი','Loss'],terms:['ამ პირობით: ','On these terms: '],unk:['უცნობია','unknown'],
 block:['დაბრკოლება: ','Obstacle: '],warn:['ყურადღება: ','Note: '],ask:['მოთხოვნილი ფასი','Asking price'],plot:['ნაკვეთი','Plot'],cond:['ნაკვეთზე','On the plot'],upd:['განახლდა','Updated'],study:['სრული კვლევა (PDF)','Full study (PDF, Georgian)'],listing:['განცხადება','Listing'],
 code:['საკადასტრო კოდი','Cadastral code'],p1:['პროექტები 1 კმ-ში','Projects within 1 km'],nop:['1 კმ-ში პროექტი რუკაზე არ არის.','No projects on the map within 1 km.'],
 c_free:['თავისუფალია','Vacant'],c_house:['საცხოვრებელი სახლი','A house'],c_houses:['კერძო სახლები','Private houses'],c_project:['მზა პროექტი','Ready project'],c_slope:['უსწორმასწორო რელიეფი','Uneven ground'],c_block:['კორპუსი მაცხოვრებლებით','A block with residents'],c_empty:['ცარიელი შენობა','An empty building'],
 streets:['ქუჩები','Streets'],sat:['თანამგზავრი','Satellite'],zin:['მიახლოება','Zoom in'],zout:['დაშორება','Zoom out'],
 pw:['პაროლი','Password'],enter:['შესვლა','Sign in'],guest:['სტუმრად შესვლა','Continue as guest'],gtext:['პაროლით შესწორებაც შეგიძლიათ, სტუმრად მხოლოდ ნახვა, ნაკვეთების ფასებისა და მოგების გარეშე.','With the password you can edit. Guests can only view, without plot prices and profit.'],rem:['დაიმახსოვრე ამ კომპიუტერზე','Remember on this computer'],
 badpw:['პაროლი არასწორია.','Wrong password.'],many:['ბევრი მცდელობა იყო. სცადეთ 10 წუთში.','Too many attempts. Try again in 10 minutes.'],net:['კავშირი ვერ დამყარდა. სცადეთ თავიდან.','No connection. Try again.'],noguest:['სტუმრად შესვლა ჯერ ჩართული არ არის.','Guest access is not switched on yet.'],isguest:['სტუმარი','Guest'],isadm:['რედაქტორი','Editor'],login:['პაროლით შესვლა','Sign in'],logout:['გასვლა','Sign out'],
 edit:['რედაქტირება','Edit'],editoff:['დასრულება','Done'],save:['შენახვა','Save'],saving:['ინახება…','Saving…'],saved:['შენახულია.','Saved.'],cancel:['გაუქმება','Cancel'],undo:['უკან','Undo'],
 contacts:['კონტაქტები','Contacts'],cpriv:['სტუმარი ამას ვერ ხედავს.','Guests cannot see this.'],owner:['მეპატრონე','Owner'],agent:['აგენტი','Agent'],name:['სახელი','Name'],phone:['ტელეფონი','Phone'],addc:['+ კონტაქტის დამატება','+ Add a contact'],del:['წაშლა','Remove'],noc:['კონტაქტი დამატებული არ არის.','No contact added.'],
 info:['ინფორმაცია','Details'],district:['უბანი','District'],area:['ფართობი, მ²','Area, m²'],askf:['მოთხოვნილი ფასი, $','Asking price, $'],askxf:['ფასს დამატებით (ფართი, პარკინგი)','On top of the price (area, parking)'],pricef:['ბინის ფასი, $ / მ²','Flat price, $ / m²'],profitf:['მოგება, $ (ზარალი მინუსით)','Profit, $ (loss with a minus)'],termsf:['მოგების პირობა','Profit is based on'],note:['შენიშვნა','Note'],risk:['ყურადღება','Warning'],
 bounds:['საზღვრების შესწორება','Edit boundaries'],draw:['საზღვრების დახაზვა','Draw boundaries'],reset:['თავდაპირველი საზღვარი','Restore the original boundary'],newring:['+ კონტური','+ Outline'],
 ghint:['გადაიტანეთ წერტილები. წერტილზე დაჭერა მას შლის.','Drag the points. Tap a point to delete it.'],ahint:['დააჭირეთ რუკას და დასვით კუთხეები თანმიმდევრობით.','Tap the map to place the corners in order.'],
 addplot:['+ ახალი ნაკვეთი','+ New plot'],hide:['ნაკვეთის წაშლა რუკიდან','Remove the plot from the map'],hide2:['ნამდვილად წავშალო? დააჭირეთ ისევ','Really remove? Tap again'],needname:['ჩაწერეთ სახელი.','Enter a name.'],badnum:['ეს ველი მხოლოდ რიცხვია: ','This field takes a number only: '],
 local:['მუდმივი შენახვა ჯერ ჩართული არ არის. შესწორება მხოლოდ ამ კომპიუტერზეა.','Permanent saving is not switched on yet. The change is only on this computer.'],fail:['ვერ შეინახა. სცადეთ თავიდან.','Could not save. Try again.'],nomap:['რუკა ვერ ჩაიტვირთა. სია მაინც მუშაობს.','The map did not load. The list still works.'],
 r_list:['ნაკვეთების სია','List of plots'],r_gain:['შემოსავლიანობა','Profitability'],r_pj:['სხვისი პროექტები','Other developers’ projects'],r_pl:['მიწის ნაკვეთები','Land plots'],hidep:['პანელის დამალვა','Hide the panel'],showp:['პანელის გამოწევა','Show the panel'],lang:['English','ქართული'],
 withp:['პროექტით','with a project'],withq:['იყიდება პროექტით','Sold with a project'],full:['სრულად ნახვა','View in full'],close:['დახურვა','Close'],from:['-დან',''],
 addr:['მისამართი','Address'],comp:['კომპანია','Developer'],site:['ვებგვერდი','Website'],done:['ჩაბარება','Completion'],lng:['გრძედი','Longitude'],lat:['განედი','Latitude'],korter:['korter-ის ბმული','Link on korter'],listf:['განცხადების ბმული','Listing link'],codef:['საკადასტრო კოდები, მძიმით','Cadastral codes, comma separated'],
 photos:['ფოტოები','Photos'],addph:['+ ფოტოს დამატება','+ Add photos'],cover:['მთავარი','Main'],files:['PDF ფაილები','PDF files'],addpdf:['+ კვლევის PDF','+ Study PDF'],addprj:['+ პროექტის PDF','+ Project PDF'],pfiles:['პროექტის ფაილები','Project files'],study0:['კვლევა','Study'],pfile:['პროექტი','Project'],
 prices:['ფასები','Prices'],newp:['ახალი ფასი, $ / მ²','New price, $ / m²'],newto:['მდე, $ / მ² (თუ არის)','Up to, $ / m² (if any)'],when:['თარიღი','Date'],addprice:['ფასის დამატება','Add the price'],added:['დამატებულია','Added'],
 plans:['ბინები','Flats'],addplan:['+ ბინის დამატება','+ Add a flat'],rooms:['ოთახები','Rooms'],planp:['ბინის ფასი, $','Flat price, $'],planimg:['გეგმის ფოტო','Picture of the plan'],flata:['ბინის ფართი, მ²','Flat area, m²'],
 upl:['იტვირთება…','Uploading…'],upbad:['ეს ფაილი ვერ აიტვირთა. საჭიროა PDF ან ფოტო, 20 მბ-მდე.','This file could not be uploaded. A PDF or a photo up to 20 MB is needed.'],upoff:['ფაილის შენახვა ახლა ვერ ხერხდება. სცადეთ მოგვიანებით.','Files cannot be saved right now. Try later.'],
 addproj:['+ ახალი პროექტი','+ New project'],place:['დააჭირეთ რუკას იქ, სადაც პროექტია.','Tap the map where the project is.'],put:['რუკაზე მონიშვნა','Mark on the map'],moveit:['ადგილის შეცვლა','Move on the map'],hideproj:['პროექტის წაშლა რუკიდან','Remove the project from the map'],badurl:['ბმული უნდა იწყებოდეს https://-ით','The link must start with https://'],baddate:['თარიღი ჩაწერეთ ასე: 2026-12-30','Write the date like 2026-12-30'],
 night:['ღამის რეჟიმი','Night mode'],day:['დღის რეჟიმი','Day mode']};
var DE={'მთაწმინდა':'Mtatsminda','ჩუღურეთი':'Chughureti','ნაძალადევი':'Nadzaladevi','საბურთალო':'Saburtalo','ავლაბარი':'Avlabari','დიდი დიღომი':'Didi Dighomi','კოშიგორა':'Koshigora','ხარფუხი':'Kharpukhi'};
var TR={'ა':'a','ბ':'b','გ':'g','დ':'d','ე':'e','ვ':'v','ზ':'z','თ':'t','ი':'i','კ':'k','ლ':'l','მ':'m','ნ':'n','ო':'o','პ':'p','ჟ':'zh','რ':'r','ს':'s','ტ':'t','უ':'u','ფ':'p','ქ':'k','ღ':'gh','ყ':'q','შ':'sh','ჩ':'ch','ც':'ts','ძ':'dz','წ':'ts','ჭ':'ch','ხ':'kh','ჯ':'j','ჰ':'h'};
var en=store('map-lang')==='en';
function T(k){return W[k][en?1:0]}
function lat(s){return String(s||'').replace(/[ა-ჰ]+/g,function(w){var o=w.split('').map(function(c){return TR[c]||c}).join('');return o.charAt(0).toUpperCase()+o.slice(1)})}
function tx(p,f){return en?(p.en&&p.en[f])||(f==='district'?DE[p[f]]:0)||(f==='name'||f==='district'?lat(p[f]):p[f]||''):p[f]||''}
function ks(k){return en?String(k||'').replace(' და ',' and ').replace('განხილულია','considered').replace('დაშვება','assumed').replace('ზონით','by zone').replace('დასაზუსტებელი','unconfirmed').replace('გაზრდილი','raised'):k}
function pst(s){if(!en||!s)return s||'';
 [['ჩაბარდა 2026 წლის თებერვალში','completed February 2026'],[/(\d{4}) წლის ბოლო/,'end of $1'],['კვარტალი','quarter'],['ჩაბარდა','completed'],['დასრულდა','completed'],['აშენებულია','built'],['შენდება','under construction'],['მთავრდება','nearly finished'],['ჯერ არ იყიდება','not on sale yet'],['გაყიდულია','sold out'],['გადაყიდვა','resale'],['K2 მოთხოვნილია','K2 requested'],['პროექტი','planned']].forEach(function(r){s=s.replace(r[0],r[1])});return lat(s)}

/* ---------- ნიშნები ---------- */
var IC={list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',chart:'M4 19h16M6 15l4-5 3.500 3L19 6',build:'M5 20V5h9v15M14 10h5v10M3 20h18M8 9h3M8 13h3',plot:'M4 8.500 10 4l10 4.500-3.500 11L6 17zM10 4l1.500 7.500L6 17M11.500 11.500 20 8.500',moon:'M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400',globe:'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM3.500 12h17M12 3.500c-5 5-5 12 0 17M12 3.500c5 5 5 12 0 17',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.500 20c.8-4 3.800-5.500 7.500-5.500s6.700 1.500 7.500 5.500',out:'M10 4H5v16h5M9.500 12H20M16 7.500 20.500 12 16 16.500',plus:'M5 12h14M12 5v14',minus:'M5 12h14',left:'M14.500 5.500 8 12l6.500 6.500',right:'M9.500 5.500 16 12l-6.500 6.500',close:'M6 6l12 12M18 6 6 18',pen:'M4 20l1-4.500L16.500 4 20 7.500 8.500 19z',ok:'M5 12.500l5 5L19.500 7',file:'M7 3.500h7l4 4v13H7zM14 3.500v4h4'};
function icon(n,s){var N='http://www.w3.org/2000/svg',v=document.createElementNS(N,'svg'),p=document.createElementNS(N,'path');s=s||20;[['viewBox','0 0 24 24'],['width',s],['height',s],['fill','none'],['stroke','currentColor'],['stroke-width','1.8'],['stroke-linecap','round'],['stroke-linejoin','round'],['aria-hidden','true']].forEach(function(a){v.setAttribute(a[0],a[1])});p.setAttribute('d',IC[n]);v.appendChild(p);return v}
function ib(n,t,f,c){var b=btn(null,f,c);b.appendChild(icon(n));tip(b,t);return b}
function tip(b,t){b.title=t;b.setAttribute('aria-label',t)}
function press(b,on){b.setAttribute('aria-pressed',on?'true':'false')}

/* ---------- მდგომარეობა ---------- */
var COL={int:'#11734a',mid:'#b85c00',low:'#75503f',bad:'#cb1f1a',sold:'#6b7075',off:'#6b7075',none:'#0b5d63'},ST=['int','mid','low','bad','sold','off'];
var base,plots=[],projs=[],pub={},contacts={},drafts={},pend=[],pw=null,edit=false,saving=true,sel=null,flt='',msg='',G=null,place=null,map,shapes,dots,ed,lay={},pins={},pjm={},card=null;
var on={gain:store('map-gain')==='1',pj:store('map-pj')!=='0',pl:store('map-pl')!=='0'};
try{drafts=JSON.parse(store('map-drafts')||'{}')}catch(e){}
function cls(p){return COL[p.status]?p.status:'none'}
function money(v){return v>=1e6?(v/1e6).toFixed(v%1e5?2:1).replace('.',en?'.':',')+T('mln'):nf(v/1e3)+T('k')}
function gain(p){return(p.est?'≈ ':'')+(p.profit?(p.profit<0?'−':'+')+money(Math.abs(p.profit)):'0')}
/* ქინძისთავის წარწერა: ჩართულზე მოგება ან ზარალი, გამორთულზე ნაკვეთის ფასი */
function short(p){return on.gain?(num(p.profit)?gain(p):'?'):num(p.ask)?money(p.ask)+' $':''}
function perm(p){return num(p.ask)&&p.area?nf(p.ask/p.area)+' $ / '+T('m2'):''}
function pv(p){return num(p.profit)?p.profit:-1e12}
function weight(p){return on.gain?pv(p):p.ask||0}
/* ამ ველებში ჩვენი და მომხმარებლის დამატებული ერთად ჩანს, წაშლილი კი "gone" სიაშია */
var KEY={pdfs:function(x){return'f:'+x.id},photos:function(x){return'i:'+x},hist:function(x){return'h:'+x.d+':'+x.p},plans:function(x){return'n:'+x.k+'|'+x.n+'|'+(x.a||'')+'|'+(x.p||'')+'|'+(x.u||'')}};
function merge(seed,pre){var by={},ids=[];seed.forEach(function(p){var o={},k;for(k in p)o[k]=p[k];o.gone=[];if(pre){o.hist=(p.hist||[]).slice();if(num(p.price)&&!o.hist.some(function(h){return h.p===p.price}))o.hist.push({p:p.price,d:p.updated||'2026-12-28'})}by[p.id]=o;ids.push(p.id)});
 function layer(L){Object.keys(L).forEach(function(full){var i=full;if((full.indexOf('proj_')===0)!==!!pre)return;if(pre)i=full.slice(5);if(!by[i]){if(!L[full].added)return;by[i]={id:i,name:'',codes:[],gone:[],mine:1};ids.push(i)}
  var p=by[i],e=L[full],o={},k;for(k in p)o[k]=p[k];o.en={};for(k in p.en||{})o.en[k]=p.en[k];
  for(k in e){if(k==='contacts'||e[k]===null)continue;if(KEY[k]||k==='gone')o[k]=(p[k]||[]).concat(e[k]);else{o[k]=e[k];delete o.en[k];if(k==='profit'&&num(e[k]))o.est=0}}
  if(e.geo||num(e.lng))o.approx=false;by[i]=o})}
 layer(pub);if(pw)layer(drafts);pend.forEach(function(x){var o={};o[x.id]=x.p;layer(o)});
 return ids.map(function(i){var p=by[i];Object.keys(KEY).forEach(function(k){var seen={};p[k]=(p[k]||[]).filter(function(x){var q=KEY[k](x);if(seen[q]||p.gone.indexOf(q)>=0)return false;return seen[q]=1})});
  if(p.cover&&p.photos.indexOf(p.cover)>0)p.photos=[p.cover].concat(p.photos.filter(function(x){return x!==p.cover}));
  p.codes=p.codes||[];return p})}
function build(){
 plots=merge(base.plots).map(function(p){try{p.rings=typeof p.geo==='string'?JSON.parse(p.geo):p.geo||[]}catch(e){p.rings=[]}
  if(p.rings.length){var X=[],Y=[];p.rings.forEach(function(r){r.forEach(function(c){X.push(c[0]);Y.push(c[1])})});
   p.box=[[Math.min.apply(0,Y),Math.min.apply(0,X)],[Math.max.apply(0,Y),Math.max.apply(0,X)]];p.lat=(p.box[0][0]+p.box[1][0])/2;p.lng=(p.box[0][1]+p.box[1][1])/2}
  if(p.withp==null)p.withp=p.cond==='project';return p}).filter(ok);
 projs=merge(base.projects,true).map(function(p){p.hist.sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:0});var h=p.hist[0];if(h&&(h.p!==p.price||h.to)){p.price=h.p;p.priceText=h.to?nf(h.p)+'-'+nf(h.to):''}else if(!h){p.price=null;p.priceText=''}return p}).filter(ok);
 function ok(p){return num(p.lat)&&num(p.lng)&&!p.hidden}}
function people(id){var d=drafts[id];return(d&&'contacts' in d?d.contacts:contacts[id])||[]}
/* მომხმარებლის დამატებული სია ამ ველში, ახალი ჩანაწერის დასამატებლად */
function own(key,k){var d=drafts[key];return((d&&d[k])||(pub[key]&&pub[key][k])||[]).slice()}
function plus(key,k,items){var h={},g=own(key,'gone'),q=items.map(KEY[k]);h[k]=own(key,k).concat(items);if(g.some(function(x){return q.indexOf(x)>=0}))h.gone=g.filter(function(x){return q.indexOf(x)<0});return h}
function minus(key,k,item){var g=own(key,'gone');g.push(KEY[k](item));return{gone:g}}
var fk='';function fu(i){return'/f/'+i+(pw&&fk&&window.navigator.standalone?'?k='+fk:'')}
function src(u){return /^https:/.test(u)?u:'/f/'+u}

/* ---------- სერვერი ---------- */
function api(u,o){return fetch('/api/'+u,o?{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}:undefined).then(function(r){return r.json().then(function(j){if(!r.ok)throw r.status;return j})})}
function take(j){base=j.data;pub=j.edits}
function login(p){return api('login',{password:p}).then(function(j){pw=p;fk=j.fk||'';take(j);contacts=j.contacts;saving=j.saving;return flush()})}
/* რაც სერვერამდე ვერ მივიდა, ამ კომპიუტერზე ინახება და შემდეგ შესვლაზე თავიდან იგზავნება */
function flush(){var ids=saving?Object.keys(drafts):[];return ids.reduce(function(q,i){return q.then(function(){return api('edit',{password:pw,id:i,patch:drafts[i]}).then(function(j){pub=j.edits;contacts=j.contacts;delete drafts[i];store('map-drafts',JSON.stringify(drafts))})})},Promise.resolve()).catch(function(){})}
/* სერვერს შეიძლება ერთი წუთი დასჭირდეს გასაღვიძებლად: კავშირის შეცდომაზე თავიდან ვცდით */
function send(o,n){return api('edit',o).catch(function(c){if(typeof c==='number'&&c!==502||n<=0)throw c;return new Promise(function(ok){setTimeout(ok,4000)}).then(function(){return send(o,n-1)})})}
function save(id,patch){msg=T('saving');say();var w={id:id,p:patch};
 function done(){pend=pend.filter(function(x){return x!==w})}
 if('status' in patch&&Object.keys(patch).length===1){pend.push(w);build();refresh()}
 return send({password:pw,id:id,patch:patch},6).then(function(j){done();pub=j.edits;contacts=j.contacts;msg=T(pend.length?'saving':'saved')},function(c){done();
  if(c!==503){msg=T('fail');build();refresh();throw c}
  var d=drafts[id]||{},k;for(k in patch)d[k]=patch[k];drafts[id]=d;store('map-drafts',JSON.stringify(drafts));msg=T('local')
 }).then(function(){build();refresh()})}
function say(){var m=$('msg');if(m)m.textContent=msg}
function upload(b){return new Promise(function(ok,no){var x=new XMLHttpRequest();x.open('POST','/api/upload');x.setRequestHeader('X-Key',encodeURIComponent(pw));x.setRequestHeader('Content-Type','application/octet-stream');
 x.onload=function(){var j={};try{j=JSON.parse(x.responseText)}catch(e){}if(x.status===200&&j.id)ok(j.id);else no(x.status)};x.onerror=function(){no(0)};x.send(b)})}
/* ფოტო გაგზავნამდე მცირდება, რომ რუკა სწრაფად იხსნებოდეს */
function shrink(f){return new Promise(function(ok,no){var u=URL.createObjectURL(f),i=new Image();i.onerror=function(){no(415)};i.onload=function(){var w=i.naturalWidth,h=i.naturalHeight,k=Math.min(1,1600/Math.max(w,h)),c=el('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);
  var s=atob(c.toDataURL('image/jpeg',.82).split(',')[1]),a=new Uint8Array(s.length),n;for(n=0;n<s.length;n++)a[n]=s.charCodeAt(n);ok(new Blob([a],{type:'image/jpeg'}))};i.src=u})}
/* ფაილის ასარჩევი ღილაკი; cb იღებს [{id,name}] */
function picker(t,pdf,cb,many){var l=el('label','bt2',null,el('span','',t)),i=el('input');i.type='file';i.accept=pdf?'application/pdf,.pdf':'image/*';i.multiple=!!many;l.appendChild(i);
 i.onchange=function(){var fs=[].slice.call(i.files),out=[];if(!fs.length)return;i.disabled=true;l.firstChild.textContent=T('upl');
  fs.reduce(function(q,f){return q.then(function(){if(f.size>(pdf?2e7:6e7))throw 413;return pdf?f:shrink(f)}).then(upload).then(function(id){if(pdf!==/pdf$/.test(id))throw 415;out.push({id:id,name:f.name.replace(/\.[^.]*$/,'').slice(0,110)})})},Promise.resolve())
  .catch(function(c){alertLine(l,T(c===413||c===415?'upbad':c===503?'upoff':'fail'))}).then(function(){i.disabled=false;i.value='';l.firstChild.textContent=t;if(out.length)cb(out)})};return l}
function alertLine(n,t){var p=n.nextSibling;if(!p||p.className!=='err'){p=el('p','err');p.setAttribute('role','alert');n.parentNode.insertBefore(p,n.nextSibling)}p.textContent=t}

/* ---------- რუკა ---------- */
function small(){return window.innerWidth<=760}
/* ფერი ფილაში ერთხელ იხატება. CSS ფილტრი ყოველ კადრზე თავიდან ითვლებოდა და გადიდებას ამუხრუჭებდა */
function calm(d,n){var i,r,g,b,y,s=n?.5:.45,k;for(i=0;i<d.length;i+=4){r=d[i];g=d[i+1];b=d[i+2];
  if(n){r=255-r;g=255-g;b=255-b;y=2*(.213*r+.715*g+.072*b);r=y-r;g=y-g;b=y-b;r=(r*.9-127.5)*.88+127.5;g=(g*.9-127.5)*.88+127.5;b=(b*.9-127.5)*.88+127.5}
  y=(.213*r+.715*g+.072*b)*(1-s);k=n?1:1.03;d[i]=(y+r*s)*k;d[i+1]=(y+g*s)*k;d[i+2]=(y+b*s)*k}}
function initMap(){
var Calm=L.TileLayer.extend({createTile:function(co,done){var c=document.createElement('canvas'),i=new Image();c.width=c.height=256;c.complete=false;c.setAttribute('role','presentation');i.crossOrigin='anonymous';
 i.onload=function(){var g=c.getContext('2d');g.drawImage(i,0,0,256,256);try{var d=g.getImageData(0,0,256,256);calm(d.data,store('map-night')==='1');g.putImageData(d,0,0)}catch(e){}c.complete=true;done(null,c)};
 i.onerror=function(){c.complete=true;done(new Error('tile'),c)};i.src=this.getTileUrl(co);return c}});
 map=L.map('map',{zoomControl:false,maxZoom:19,minZoom:7,renderer:L.canvas({padding:.2,tolerance:small()?8:3}),wheelDebounceTime:70,wheelPxPerZoomLevel:110}).setView([41.745,44.80],window.innerWidth<=760?11:12);map.attributionControl.setPrefix('').setPosition('bottomleft');
 lay.st=new Calm('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,updateWhenZooming:false,keepBuffer:3,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});
 lay.sat=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,updateWhenZooming:false,keepBuffer:3,attribution:'Esri, Maxar, Earthstar Geographics'}).addTo(map);
 L.control.scale({imperial:false}).addTo(map);
 shapes=L.layerGroup().addTo(map);dots=L.layerGroup().addTo(map);ed=L.layerGroup().addTo(map);
 map.on('moveend',function(){labels();thin()});map.on('click',function(e){if(place){var f=place;placeStop();return f(e.latlng)}if(G&&G.add){snap();G.rings[G.cur].push([e.latlng.lng,e.latlng.lat]);geoDraw()}});
 map.on('popupclose',function(e){if(card&&e.popup===card.pop)card=null})}
function sat(v){if(!map)return;if(v){map.removeLayer(lay.st);lay.sat.addTo(map)}else{map.removeLayer(lay.sat);lay.st.addTo(map)}press($('bst'),!v);press($('bsa'),v);if(!G)draw()}
function hit(p,q){return[p.name,p.district,p.address,p.company,tx(p,'name'),tx(p,'district'),tx(p,'address')].concat(p.codes||[]).join(' ').toLowerCase().indexOf(q)>=0}
function passes(p){var s=cls(p);return!flt||(flt==='gain'?p.profit>0&&!p.blocked:flt==='loss'?p.profit<0:flt==='mid'?s==='mid'||s==='low':flt==='sold'?s==='sold'||s==='off':s===flt)}
function shown(){var q=$('q').value.trim().toLowerCase(),s=$('srt').value;
 return plots.filter(function(p){return passes(p)&&(!q||hit(p,q))}).sort(function(a,b){return s==='n'?String(tx(a,'name')).localeCompare(tx(b,'name'),en?'en':'ka'):s==='a'?(b.area||0)-(a.area||0):s==='c'?(a.ask||1e12)-(b.ask||1e12):pv(b)-pv(a)||(b.area||0)-(a.area||0)})}
/* NEW: ბოლოს დამატებული ნაკვეთი ან პროექტი. გახსნისას ქრება ყველა მოწყობილობაზე. სტუმარს არ უჩანს */
var seen={},news={};try{seen=JSON.parse(store('map-seen')||'{}')}catch(e){}
function fresh(p,k){return!!(pw&&p.isnew&&!p.seen&&!seen[k])}
function badge(p,k,f){news[k]=L.marker([p.lat,p.lng],{icon:L.divIcon({html:el('div','nw','NEW'),iconSize:[0,0]}),title:tx(p,'name'),zIndexOffset:2500}).on('click',f).addTo(shapes)}
function opened(p,k){if(!fresh(p,k))return;seen[k]=1;store('map-seen',JSON.stringify(seen));if(news[k]){shapes.removeLayer(news[k]);delete news[k]}
 api('edit',{password:pw,id:k,patch:{seen:true}}).then(function(j){if(pw)pub=j.edits}).catch(function(){})}
function draw(){if(!map||!base)return;var v={};if(on.pl)shown().forEach(function(p){v[p.id]=1});
 shapes.clearLayers();dots.clearLayers();pins={};pjm={};news={};
 plots.forEach(function(p){if(!v[p.id]&&p.id!==sel||G&&G.id===p.id)return;var o=p.id===sel,c=COL[cls(p)];
  p.rings.forEach(function(r){L.polygon(r.map(function(q){return[q[1],q[0]]}),{color:o?dk():c,weight:o?3:2,fillColor:c,fillOpacity:o?.5:.35,interactive:!G&&!place}).on('click',function(){pick(p.id)}).addTo(shapes)});
  if(G||place)return;
  var s=short(p),e=el('div','pin '+cls(p)+(o?' sel':'')+(p.approx?' apx':'')+(s?'':' dot'),s);
  pins[p.id]=L.marker([p.lat,p.lng],{icon:L.divIcon({html:e,iconSize:[0,0]}),keyboard:true,title:tx(p,'name'),zIndexOffset:o?2000:1000}).on('click',function(){pick(p.id,map.getZoom()<15)}).addTo(shapes);pins[p.id].e=e;if(fresh(p,p.id))badge(p,p.id,function(){pick(p.id,map.getZoom()<15)})});
 if(!G&&!place)projs.forEach(function(p){var o='p:'+p.id===sel;if(!on.pj&&!o)return;
  pjm[p.id]=L.circleMarker([p.lat,p.lng],{radius:o?10:7,color:o?'#111':'#fff',weight:o?3:1.5,fillColor:'#5f7383',fillOpacity:1}).on('click',function(){openCard(p)}).addTo(dots);pjm[p.id].p=p;pjm[p.id].on0=o;if(fresh(p,'proj_'+p.id))badge(p,'proj_'+p.id,function(){openCard(p)})});
 labels();thin()}
/* წარწერა მხოლოდ ახლო ხედზე და მხოლოდ ეკრანზე ხილულ პროექტებს აქვს */
function labels(){var z=map.getZoom(),B=map.getBounds().pad(.1),used=[];dots.eachLayer(function(l){var p=l.p;var ra=z<13?3.5:z<15?5:7;if(!l.on0&&l.getRadius()!==ra)l.setRadius(ra);
 var q=z>=16&&B.contains(l.getLatLng())&&map.latLngToContainerPoint(l.getLatLng()),free=q&&!used.some(function(u){return Math.abs(u.x-q.x)<110&&Math.abs(u.y-q.y)<34});
 if(free){used.push(q);if(!l.getTooltip()){var t=el('div','',tx(p,'name'));if(num(p.price)){t.appendChild(el('br'));t.appendChild(document.createTextNode(nf(p.price)+' $'))}l.bindTooltip(t,{permanent:true,direction:'bottom',offset:[0,6],className:'pl'})}}else if(l.getTooltip())l.unbindTooltip()})}
/* თუ წარწერები ერთმანეთს ფარავს, ნაკლებად მნიშვნელოვანი წერტილად იქცევა */
function thin(){var used=[];plots.slice().sort(function(a,b){return(b.id===sel)-(a.id===sel)||weight(b)-weight(a)||(b.area||0)-(a.area||0)}).forEach(function(p){var m=pins[p.id];if(!m)return;var s=short(p);if(!s){m.setZIndexOffset(p.id===sel?2000:0);return}
 var q=map.latLngToContainerPoint([p.lat,p.lng]),w=s.length*4.4+12,bad=used.some(function(u){return Math.abs(u.x-q.x)<u.w+w&&Math.abs(u.y-q.y)<29});
 m.setZIndexOffset(p.id===sel?2000:bad?0:1000);if(bad)m.e.classList.add('dot');else{m.e.classList.remove('dot');used.push({x:q.x,y:q.y,w:w})}})}
/* სხვისი პროექტის პატარა ფანჯარა */
function openCard(p){if(G||place)return;opened(p,'proj_'+p.id);var d=el('div','card'),t=el('div','t'),sm=small();if(sm)panel('rail');
 if(p.photos.length)d.appendChild(img(p.photos[0],tx(p,'name'),'cph'));
 t.appendChild(el('h2','',tx(p,'name')));var a=join([tx(p,'address'),tx(p,'district')]);if(a)t.appendChild(el('p','mut',a));
 t.appendChild(el('div','cpr',price(p)+(num(p.price)?' / '+T('m2'):'')));var h=p.hist[0];if(h&&num(p.price))t.appendChild(el('p','mut sm',dm(h.d)));
 if(p.company)t.appendChild(el('p','mut',p.company));t.appendChild(btn(T('full'),function(){closeCard();panel('full');pick('p:'+p.id)},'go'));d.appendChild(t);
 card={id:p.id,pop:L.popup({className:'cardp',closeButton:true,minWidth:sm?230:290,maxWidth:sm?230:290,autoPanPaddingTopLeft:[14,74],autoPanPaddingBottomRight:[14,14],offset:[0,-4]}).setLatLng([p.lat,p.lng]).setContent(d)};card.pop.openOn(map)}
function closeCard(){if(card&&map)map.closePopup(card.pop);card=null}
function img(u,alt,c,big){var i=el('img',c);i.alt=alt||'';i.loading='lazy';i.onerror=function(){i.style.display='none'};i.src=src(u);return i}
/* ადგილის მონიშვნა ერთი დაჭერით */
function placeStart(f){place=f;closeCard();$('geo').hidden=false;document.body.classList.add('geo');put($('geo'),[el('p','',T('place')),btn(T('cancel'),function(){placeStop()})]);map.invalidateSize();draw();if(small())panel('none')}
function placeStop(){place=null;document.body.classList.remove('geo');geoBar();$('geo').hidden=true;map.invalidateSize();draw();if(small())panel('full')}

/* ---------- საზღვრების შესწორება ---------- */
function areaOf(R){var s=0;R.forEach(function(r){var a=0,i,j,k;if(r.length<3)return;k=111320*Math.cos(r[0][1]*Math.PI/180);for(i=0;i<r.length;i++){j=(i+1)%r.length;a+=(r[i][0]-r[0][0])*k*(r[j][1]-r[0][1])*111160-(r[j][0]-r[0][0])*k*(r[i][1]-r[0][1])*111160}s+=Math.abs(a/2)});return s}
function snap(){G.hist.push(JSON.stringify([G.rings,G.add,G.cur]))}
function geoStart(p){G={id:p.id,hist:[],rings:p.rings.map(function(r){return r.slice(0,-1).map(function(c){return c.slice()})}),add:false,cur:0};
 if(!G.rings.length){G.rings=[[]];G.add=true}$('geo').hidden=false;document.body.classList.add('geo');
 map.invalidateSize();if(p.box)map.fitBounds(p.box,{maxZoom:19,padding:[50,50]});else map.setView([p.lat,p.lng],17);draw();geoDraw();if(small())panel('none')}
function geoStop(){G=null;ed.clearLayers();$('geo').hidden=true;document.body.classList.remove('geo');map.invalidateSize();draw();if(small())panel('full')}
function geoDraw(){ed.clearLayers();var small=0;G.rings.forEach(function(r){small+=r.length});small=small>150;
 G.rings.forEach(function(r,n){function ll(c){return[c[1],c[0]]}
  var open=G.add&&n===G.cur,poly=(r.length>2?L.polygon(r.map(ll),{color:dk(),weight:3,fillColor:'#ffb300',fillOpacity:.35,interactive:false}):L.polyline(r.map(ll),{color:dk(),weight:3,interactive:false})).addTo(ed);
  function move(){poly.setLatLngs(r.map(ll));geoInfo()}
  r.forEach(function(c,i){
   L.marker(ll(c),{draggable:true,icon:L.divIcon({className:'vx',iconSize:[26,26]}),zIndexOffset:3000}).addTo(ed)
    .on('dragstart',snap).on('drag',function(e){var q=e.target.getLatLng();c[0]=q.lng;c[1]=q.lat;move()}).on('dragend',geoDraw)
    .on('click',function(){snap();r.splice(i,1);if(r.length<3&&!open&&G.rings.length>1){G.rings.splice(n,1);G.cur=0}else if(r.length<3){G.add=true;G.cur=n}geoDraw()});
   if(r.length<3||small||open)return;var d=r[(i+1)%r.length],m=[(c[0]+d[0])/2,(c[1]+d[1])/2];
   L.marker(ll(m),{draggable:true,icon:L.divIcon({className:'vx mid',iconSize:[26,26]}),zIndexOffset:2500}).addTo(ed)
    .on('dragstart',function(){snap();r.splice(i+1,0,m)}).on('drag',function(e){var q=e.target.getLatLng();m[0]=q.lng;m[1]=q.lat;move()}).on('dragend',geoDraw)})});
 geoInfo()}
function geoInfo(){var ok=G.rings.some(function(r){return r.length>2});$('gh').textContent=T(G.add?'ahint':'ghint')+(ok?' '+nf(areaOf(G.rings))+' '+T('m2'):'');$('gs').disabled=!ok;$('gu').disabled=!G.hist.length;$('gn').setAttribute('aria-pressed',G.add?'true':'false')}
function r6(x){return Math.round(x*1e6)/1e6}
function geoBar(){put($('geo'),[el('p','',''),el('div','')]);var h=$('geo').firstChild,b=$('geo').lastChild;h.id='gh';
 function add(id,t,f,c){var x=btn(t,f,c);x.id=id;b.appendChild(x)}
 add('gs',T('save'),function(){var id=G.id,R=G.rings.filter(function(r){return r.length>2}).map(function(r){r=r.map(function(c){return[r6(c[0]),r6(c[1])]});r.push(r[0].slice());return r});$('gs').disabled=true;$('gh').textContent=T('saving');
  save(id,{geo:R}).then(geoStop,function(){$('gs').disabled=false;$('gh').textContent=T('fail')})},'pri');
 add('gu',T('undo'),function(){var h=JSON.parse(G.hist.pop());G.rings=h[0];G.add=h[1];G.cur=h[2];geoDraw()});
 add('gn',T('newring'),function(){snap();if(G.add&&G.rings[G.cur].length>2)G.add=false;else if(!G.add){G.rings.push([]);G.cur=G.rings.length-1;G.add=true}geoDraw()});
 add('gc',T('cancel'),geoStop)}


/* ---------- სია და ბარათი ---------- */
function list(){var v=shown(),q=$('q').value.trim().toLowerCase(),o=[],m=[];
 if(edit){o.push(btn(T('addplot'),addPlot,'go add'));o.push(btn(T('addproj'),addProj,'go add two'))}
 v.forEach(function(p){var s=cls(p),b=btn(null,function(){pick(p.id,true)},'it '+s),x=on.gain,r=around(p);if(r)b.appendChild(el('small','av',T('avgl'),el('em','',nf(r.avg)+' $ / '+T('m2'))));b.appendChild(el('b','',tx(p,'name'),fresh(p,p.id)?el('i','nwi','NEW'):null));b.appendChild(el('span','m'+(x&&p.profit<0?' neg':x&&p.profit>0?' pos':x&&!num(p.profit)?' mut':''),x?(num(p.profit)?gain(p)+' $':T('nocalc')):num(p.ask)?money(p.ask)+' $':''));
  b.appendChild(el('small','',null,el('i',s,T(s)),document.createTextNode(' · '+join([tx(p,'district'),p.area?nf(p.area)+' '+T('m2'):'',p.k2?'K2 '+ks(p.k2):'',p.withp?T('withp'):'']))));b.appendChild(el('small','r',x?(num(p.profit)?'':tx(p,'miss')?T('miss')+tx(p,'miss'):''):perm(p)));o.push(b)});
 if(q){m=projs.filter(function(p){return hit(p,q)}).slice(0,20);if(m.length){o.push(el('p','msg',T('near')));m.forEach(function(p){o.push(row(p))})}}
 if(!v.length&&!m.length)o.push(el('p','msg',T('nothing')));put($('list'),o);
 [].forEach.call($('flt').children,function(b){var f=b.getAttribute('data-f'),k=flt;press(b,f===k);flt=f;b.lastChild.textContent=' '+plots.filter(passes).length;flt=k})}
function around(p){var n=0,t=0,lo=0,hi=0;projs.forEach(function(x){if(!num(x.price)||dist(p,x)>1000)return;n++;t+=x.price;lo=lo?Math.min(lo,x.price):x.price;hi=Math.max(hi,x.price)});return n?{n:n,avg:Math.round(t/n/10)*10,lo:lo,hi:hi}:null}
function price(p){return p.priceText?p.priceText+' $':num(p.price)?nf(p.price)+' $':T('noprice')}
function dm(d){return d?d.split('-').reverse().join('.'):''}
function row(p,d){var b=btn(null,function(){pick('p:'+p.id,true)},'nb'+(d==null?' pad':''));b.appendChild(el('b','',tx(p,'name'),fresh(p,'proj_'+p.id)?el('i','nwi','NEW'):null));b.appendChild(el('span','',price(p)));b.appendChild(el('small','',join([d!=null?nf(d)+' '+T('m'):'',tx(p,'address'),p.k2?'K2 '+ks(p.k2):'',floors(p),pst(p.status)])));return b}
function floors(p){return p.floors?(p.floors==='ვილები'?(en?'villas':p.floors):p.floors+' '+T('floors')):''}
function dl(a){var d=el('dl');a.forEach(function(x){if(x[1]){d.appendChild(el('dt','',x[0]));d.appendChild(x[1].nodeType?el('dd','',null,x[1]):el('dd','',x[1]))}});return d}
function link(t,u,c){var a=el('a',c,t);a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a}
function call(t){var a=el('a','lk',t);a.href='tel:'+t.replace(/[^\d+]/g,'');return a}
function find(){var pr=sel.indexOf('p:')===0;return(pr?projs:plots).filter(function(x){return(pr?'p:':'')+x.id===sel})[0]}
function dot(s){return /\.$/.test(s)?s:s+'.'}
function statusRow(p){var d=el('div','chips sts');ST.forEach(function(s){var b=btn(T(s),function(){save(p.id,{status:s}).catch(function(){})},s);press(b,p.status===s);d.appendChild(b)});return d}
function gallery(p){if(!p.photos.length)return null;var d=el('div','gal'),n=0,m=img(p.photos[0],tx(p,'name'),'main'),b=btn(null,function(){view(p.photos,n)},'gm');tip(b,T('photos'));b.appendChild(m);d.appendChild(b);
 if(p.photos.length>1){var s=el('div','ths');p.photos.forEach(function(u,i){var t=btn(null,function(){n=i;m.style.display='';m.src=src(u)});tip(t,T('photos')+' '+(i+1));t.appendChild(img(u));s.appendChild(t)});d.appendChild(s)}return d}
/* ფოტო მთელ ეკრანზე */
function view(a,n){var v=$('view'),i=el('img');function go(k){n=(n+k+a.length)%a.length;i.src=src(a[n])}function shut(){v.hidden=true;put(v,[]);document.onkeydown=null}
 i.alt='';i.onclick=function(){if(a.length>1)go(1)};put(v,[i,ib('close',T('close'),shut,'vc'),a.length>1?ib('left','‹',function(){go(-1)},'vl'):null,a.length>1?ib('right','›',function(){go(1)},'vr'):null]);v.hidden=false;go(0);
 document.onkeydown=function(e){if(e.keyCode===27)shut();if(a.length>1&&e.keyCode===37)go(-1);if(a.length>1&&e.keyCode===39)go(1)};v.onclick=function(e){if(e.target===v)shut()}}
function pdfRow(x,t){var a=link(null,fu(x.id),'fl');a.appendChild(icon('file'));a.appendChild(el('span','',x.n||t));return a}
function plansBox(p){if(!p.plans.length)return[];var g=el('div','plans'),U=p.plans.filter(function(x){return x.u}).map(function(x){return x.u});p.plans.forEach(function(x){var c=el('div','plan');if(x.u){var b=btn(null,function(){view(U,U.indexOf(x.u))},'gm');tip(b,T('plans'));b.appendChild(img(x.u));c.appendChild(b)}
  c.appendChild(el('b','',[x.k?rm(x.k):'',sz(x)].filter(Boolean).join(' · ')));if(num(x.p))c.appendChild(el('span','',pf0(x)));if(x.n)c.appendChild(el('small','mut',en?lat(x.n):x.n));g.appendChild(c)});return[el('h3','',T('plans')),g]}
function sz(x){return num(x.a)?(x.a+(x.b?'-'+x.b:'')).replace(/\./g,en?'.':',')+' '+T('m2'):''}
function pf0(x){return x.f?(en?'from '+nf(x.p)+' $':nf(x.p)+' $-დან'):nf(x.p)+' $'}
function rm(k){if(k==='სტუდიო')return en?'Studio':k;return /^\d+$/.test(k)?k+(en?' rooms':' ოთახი'):en?lat(k):k}
function detail(){var p=find(),pr=sel.indexOf('p:')===0,o;if(!p)return pick(null);
 var gm=link(T('gmap'),'https://www.google.com/maps?q='+p.lat+','+p.lng,'lk'),m=el('p','say',msg);m.id='msg';m.setAttribute('role','status');
 o=[btn(T('back'),function(){pick(null)},'back'),edit?null:gallery(p),el('h2','',tx(p,'name'))];
 if(pr){o.push(el('p','mut',join([tx(p,'address'),tx(p,'district')])||T('nearp')),m);if(edit){projForm(p,o);return put($('det'),o)}
  var h=p.hist[0];o.push(el('div','big',price(p),num(p.price)?el('small','',' / '+T('m2')):null));if(num(p.price)&&h)o.push(el('div','mut',T('flat')+', '+T('added').toLowerCase()+' '+dm(h.d)));
  if(p.hist.length>1){var H=el('ul','old');p.hist.slice(1).forEach(function(x){H.appendChild(el('li','',nf(x.p)+(x.to?'-'+nf(x.to):'')+' $ · '+dm(x.d)))});o.push(H)}
  o.push(dl([[T('comp'),en?lat(p.company):p.company],[T('phone'),p.phone?call(p.phone):''],[T('site'),safe(p.site)?link(p.site.replace(/^https:\/\/(www\.)?/,'').replace(/\/$/,'').slice(0,40),p.site,'lk'):''],[T('done'),pst(p.done)],['K2',ks(p.k2)],[T('fl'),en&&p.floors==='ვილები'?'villas':p.floors],[T('st'),p.status===p.done?'':pst(p.status)],[T('code'),p.codes.join(', ')]]));
  if(p.approx)o.push(el('p','warn',T('approx')));o=o.concat(plansBox(p));o.push(gm);
  if(p.pdfs.length){o.push(el('h3','',T('pfiles')));p.pdfs.forEach(function(x){o.push(pdfRow(x,T('pfile')))})}return put($('det'),o)}
 var s=cls(p);o.push(el('div','mut',tx(p,'district')));
 if(pw)o.push(statusRow(p));else o.push(el('p','',null,el('i','tag '+s,T(s))));
 o.push(m);
 if(edit){form(p,o);return put($('det'),o)}
 if(num(p.ask))o.push(el('div','big',nf(p.ask)+' $',perm(p)?el('small','',perm(p)):null),tx(p,'askx')?el('div','pl2 sm2',tx(p,'askx')):null,el('div','mut',T('ask')));
 if(num(p.profit))o.push(el('div','pl2 '+(p.profit<0?'neg':'pos'),T(p.profit<0?'loss':'profit')+(p.est?' ≈ ':' ')+nf(Math.abs(p.profit))+' $'),el('div','mut',(p.est?T('prelim'):'')+T('terms')+(tx(p,'terms')||T('unk'))));else if(pw&&tx(p,'miss'))o.push(el('div','mut',T('nocalc')+'. '+T('miss')+tx(p,'miss')));
 if(p.risk)o.push(el('p','warn',T(p.blocked?'block':'warn')+dot(tx(p,'risk'))));
 var k=el('span','',ks(p.k2)||T('unk'));if(p.withp)k.appendChild(el('i','wp',T('withp')));
 o.push(dl([[T('plot'),p.area?nf(p.area)+' '+T('m2'):''],['K2',p.k2||p.withp?k:''],[T('flatp'),num(p.price)?nf(p.price)+' $ / '+T('m2'):''],[T('cond'),p.cond?T('c_'+p.cond):''],[T('upd'),dm(p.t?p.t.slice(0,10):p.updated)]]));
 if(p.note)o.push(el('p','',tx(p,'note')));if(p.approx)o.push(el('p','warn',T('approx')));
 if(pw){o.push(el('h3','',T('contacts')));var c=people(p.id);if(!c.length)o.push(el('p','mut',T('noc')));c.forEach(function(x){o.push(el('p','ct',null,el('b','',x.name||T(x.role)),el('small','',' '+T(x.role)+' '),x.phone?call(x.phone):null))})}
 var st=p.pdfs.filter(function(x){return x.g!=='proj'}),pf=p.pdfs.filter(function(x){return x.g==='proj'});
 st.forEach(function(x,i){var a=link(null,fu(x.id),i?'fl':'go');a.appendChild(icon('file'));a.appendChild(el('span','',x.n||T('study')));o.push(a)});
 if(safe(p.listing))o.push(link(T('listing'),p.listing,'lk'));o.push(gm);
 if(p.codes.length)o.push(el('h3','',T('code')),el('p','codes',p.codes.join(', ')));
 var n=projs.map(function(x){return[x,dist(p,x)]}).filter(function(x){return x[1]<=1000}).sort(function(a,b){return a[1]-b[1]});
 var r=around(p);o.push(el('h3','',T('p1')));if(r)o.push(el('div','avb',null,el('b','',nf(r.avg)+' $ / '+T('m2')),el('span','',T('avgc')),el('small','',(r.n>1?nf(r.lo)+' - '+nf(r.hi)+' $, ':'')+r.n+' '+T(r.n>1?'prs':'pr1'))));if(n.length)n.forEach(function(x){o.push(row(x[0],x[1]))});else o.push(el('p','mut',T('nop')));
 if(pf.length){o.push(el('h3','',T('pfiles')));pf.forEach(function(x){o.push(pdfRow(x,T('pfile')))})}
 put($('det'),o)}

/* ---------- რედაქტირება ---------- */
function field(t,v,multi){var l=el('label','f',null,el('span','',t)),i=el(multi?'textarea':'input');if(!multi)i.type='text';i.value=v==null?'':v;if(multi)i.rows=3;l.appendChild(i);l.i=i;return l}
function choice(t,v,a){var l=el('label','f',null,el('span','',t)),s=el('select');a.forEach(function(x){var q=el('option','',x[1]);q.value=x[0];s.appendChild(q)});s.value=v;l.appendChild(s);l.i=s;return l}
function toNum(v){return Number(v.replace(/[\s$]/g,'').replace('−','-').replace(',','.'))}
function go(b,m,q){b.disabled=true;m.textContent=T('saving');return q.catch(function(){b.disabled=false;m.textContent=T('fail')})}
/* ფოტოების და PDF-ების მართვა: ყოველი ცვლილება მაშინვე ინახება */
function photoEdit(p,key,o){var d=el('div','phs');o.push(el('h3','',T('photos')));
 p.photos.forEach(function(u,i){var c=el('div','ph1',null,img(u)),r=el('div','');r.appendChild(btn(T('cover'),function(){save(key,{cover:u}).catch(function(){})}));press(r.lastChild,i===0);r.appendChild(sure(T('del'),function(){save(key,minus(key,'photos',u)).catch(function(){})}));c.appendChild(r);d.appendChild(c)});
 o.push(d,picker(T('addph'),false,function(a){save(key,plus(key,'photos',a.map(function(x){return x.id}))).catch(function(){})},true))}
function pdfEdit(p,key,o,both){o.push(el('h3','',T('files')));
 p.pdfs.forEach(function(x){var r=el('div','rw');r.appendChild(pdfRow(x,T(x.g==='proj'?'pfile':'study0')));r.appendChild(sure(T('del'),function(){save(key,minus(key,'pdfs',x)).catch(function(){})}));o.push(r)});
 function up(t,g){o.push(picker(t,true,function(a){save(key,plus(key,'pdfs',a.map(function(x){return{id:x.id,n:x.name,g:g}}))).catch(function(){})},true))}
 if(both)up(T('addpdf'),'study');up(T('addprj'),'proj')}
/* წაშლა მეორე დაჭერაზე ხდება */
function sure(t,f){var b=btn(t,function(){if(!b.s){b.s=1;b.textContent=t+'?';setTimeout(function(){b.s=0;b.textContent=t},4000);return}b.disabled=true;f()},'dl2');return b}
function read(F,fs,p,m){var h={},i,k,v;for(i=0;i<F.length;i++){k=F[i][0];v=fs[k].i.value.trim();if(F[i][2]===1&&v){v=toNum(v);if(!isFinite(v)){m.textContent=T('badnum')+T(F[i][1]);fs[k].i.focus();return null}}
  if(F[i][2]===3&&v){if(!/^https?:/.test(v))v='https://'+v;v=v.replace(/^http:/,'https:');if(!/^https:\/\/[^\s"'<>]{3,}$/.test(v)){m.textContent=T('badurl');fs[k].i.focus();return null}}
  if(v!==(p[k]==null?'':p[k]))h[k]=v}
 if(h.name===''){m.textContent=T('needname');fs.name.i.focus();return null}return h}
function remover(t,f){var hid=btn(t,function(){if(!hid.s){hid.s=1;hid.textContent=T('hide2');return}f()},'lk danger');return hid}
var F=[['name','name'],['district','district'],['area','area',1],['k2','k2l'],['ask','askf',1],['askx','askxf'],['price','pricef',1],['profit','profitf',1],['terms','termsf',2],['note','note',2],['risk','risk',2],['listing','listf',3]];
W.k2l=['K2','K2'];
function form(p,o){var fs={},cs=[],box=el('div'),m=el('p','say','');m.setAttribute('role','status');
 if(p.rings.length||num(p.lat))o.push(btn(T(p.rings.length?'bounds':'draw'),function(){geoStart(p)},'go'));
 if(pub[p.id]&&pub[p.id].geo&&!pub[p.id].added)o.push(btn(T('reset'),function(){save(p.id,{geo:null}).catch(function(){})},'lk'));
 photoEdit(p,p.id,o);pdfEdit(p,p.id,o,true);
 o.push(el('h3','',T('info')));F.forEach(function(f){fs[f[0]]=field(T(f[1]),p[f[0]],f[2]===2);o.push(fs[f[0]]);
  if(f[0]==='k2'){fs.withp=choice(T('withq'),p.withp?'1':'0',[['0',en?'No':'არა'],['1',en?'Yes':'კი']]);fs.cond=choice(T('cond'),p.cond||'',[['','…']].concat(['free','house','houses','project','slope','block','empty'].map(function(c){return[c,T('c_'+c)]})));o.push(fs.withp,fs.cond)}});
 fs.codes=field(T('codef'),p.codes.join(', '),true);o.push(fs.codes);
 o.push(el('h3','',T('contacts')),el('p','mut',T('cpriv')),box);
 function add(c){var r=el('div','cc'),s=el('select'),n=field(T('name'),c.name),t=field(T('phone'),c.phone);t.i.type='tel';['owner','agent'].forEach(function(k){var q=el('option','',T(k));q.value=k;s.appendChild(q)});s.value=c.role||'owner';s.setAttribute('aria-label',T('contacts'));
  var e={g:function(){return{name:n.i.value.trim(),phone:t.i.value.trim(),role:s.value}}};cs.push(e);[s,n,t,btn(T('del'),function(){cs.splice(cs.indexOf(e),1);box.removeChild(r)},'lk')].forEach(function(x){r.appendChild(x)});box.appendChild(r)}
 var had=people(p.id);had.forEach(add);if(!had.length)add({});
 o.push(btn(T('addc'),function(){add({})},'lk'));
 o.push(btn(T('save'),function(){var h=read(F,fs,p,m),v;if(!h)return;
  if((fs.withp.i.value==='1')!==!!p.withp)h.withp=fs.withp.i.value==='1';if(fs.cond.i.value!==(p.cond||''))h.cond=fs.cond.i.value;
  v=fs.codes.i.value.split(/[,;\s]+/).filter(Boolean);if(v.join()!==p.codes.join())h.codes=v;
  v=cs.map(function(c){return c.g()}).filter(function(c){return c.name||c.phone});if(JSON.stringify(v)!==JSON.stringify(had.map(function(c){return{name:c.name,phone:c.phone,role:c.role}})))h.contacts=v;
  if(!Object.keys(h).length){m.textContent=T('saved');return}go(this,m,save(p.id,h))},'go stick'),m);
 o.push(remover(T('hide'),function(){save(p.id,{hidden:true}).then(function(){pick(null)},function(){})}))}
var FP=[['name','name'],['address','addr'],['district','district'],['company','comp'],['phone','phone'],['site','site',3],['done','done'],['k2','k2l'],['floors','fl'],['status','st'],['url','korter',3]];
function projForm(p,o){var key='proj_'+p.id,fs={},m=el('p','say',''),a=field(T('newp'),''),b=field(T('newto'),''),d=field(T('when'),new Date().toISOString().slice(0,10)),pm=el('p','err');m.setAttribute('role','status');
 o.push(btn(T('moveit'),function(){placeStart(function(q){save(key,{lng:r6(q.lng),lat:r6(q.lat)}).catch(function(){})})},'go'));
 o.push(el('h3','',T('prices')));p.hist.forEach(function(x){o.push(el('div','rw',null,el('span','',nf(x.p)+(x.to?'-'+nf(x.to):'')+' $ · '+dm(x.d)),sure(T('del'),function(){save(key,minus(key,'hist',x)).catch(function(){})})))});
 o.push(el('div','cc',null,a,b,d,btn(T('addprice'),function(){var v=toNum(a.i.value.trim()||'x'),t=b.i.value.trim(),w=d.i.value.trim();t=t?toNum(t):null;if(!isFinite(v)||t!==null&&!isFinite(t)){pm.textContent=T('badnum')+T('newp');return}if(!/^\d{4}-\d\d-\d\d$/.test(w)){pm.textContent=T('baddate');return}
  go(this,pm,save(key,plus(key,'hist',[{p:v,to:t,d:w}])))},'go'),pm));
 photoEdit(p,key,o);
 o.push(el('h3','',T('plans')));p.plans.forEach(function(x){o.push(el('div','rw',null,el('span','',[x.k?rm(x.k):'',sz(x),num(x.p)?pf0(x):'',x.n].filter(Boolean).join(' · ')),sure(T('del'),function(){save(key,minus(key,'plans',x)).catch(function(){})})))});
 (function(){var k=field(T('rooms'),''),s=field(T('flata'),''),q=field(T('planp'),''),e=el('p','err'),u=null,c;
  function num0(i){var v=i.value.trim();return v?toNum(v):null}
  c=el('div','cc',null,k,s,q);c.appendChild(picker(T('planimg'),false,function(z){u=z[0].id;e.textContent='✓ '+z[0].name}));c.appendChild(btn(T('addplan'),function(){var A=num0(s.i),P=num0(q.i);if(A!==null&&!isFinite(A)||P!==null&&!isFinite(P)){e.textContent=T('badnum')+T('area');return}if(!k.i.value.trim()&&A===null&&!u)return;go(this,e,save(key,plus(key,'plans',[{k:k.i.value.trim(),n:'',a:A,p:P,u:u}])))},'go'));c.appendChild(e);o.push(c)})();
 pdfEdit(p,key,o);
 o.push(el('h3','',T('info')));FP.forEach(function(f){fs[f[0]]=field(T(f[1]),p[f[0]]);o.push(fs[f[0]])});
 o.push(btn(T('save'),function(){var h=read(FP,fs,p,m);if(!h)return;if(!Object.keys(h).length){m.textContent=T('saved');return}go(this,m,save(key,h))},'go stick'),m,
  remover(T('hideproj'),function(){save(key,{hidden:true}).then(function(){pick(null)},function(){})}))}
function addProj(){var n=field(T('name'),''),m=el('p','say','');
 put($('list'),[el('div','new',null,n,btn(T('put'),function(){var v=n.i.value.trim(),id='u'+Date.now().toString(36);if(!v){m.textContent=T('needname');return}
  placeStart(function(q){m.textContent=T('saving');save('proj_'+id,{added:true,name:v,lng:r6(q.lng),lat:r6(q.lat)}).then(function(){pick('p:'+id)},function(){m.textContent=T('fail')})})},'go'),btn(T('cancel'),list,'lk'),m)]);n.i.focus()}
function addPlot(){var n=field(T('name'),''),m=el('p','say','');
 put($('list'),[el('div','new',null,n,btn(T('draw'),function(){var v=n.i.value.trim();if(!v){m.textContent=T('needname');return}var id='u'+Date.now().toString(36),d={added:true,name:v,status:'mid'};
  G={id:id,hist:[],rings:[[]],add:true,cur:0,fresh:d};$('geo').hidden=false;document.body.classList.add('geo');map.invalidateSize();draw();geoDraw();if(small())panel('none');
  $('gs').onclick=function(){var r=G.rings.filter(function(r){return r.length>2}).map(function(r){r=r.map(function(c){return[r6(c[0]),r6(c[1])]});r.push(r[0].slice());return r});d.geo=r;d.area=Math.round(areaOf(r));$('gs').disabled=true;$('gh').textContent=T('saving');
   save(id,d).then(function(){geoStop();geoBar();pick(id,true)},function(){$('gs').disabled=false;$('gh').textContent=T('fail')})};
  $('gc').onclick=function(){geoStop();geoBar();list()}},'go'),btn(T('cancel'),list,'lk'),m)]);n.i.focus()}

function refresh(){list();if(sel)detail();draw()}
function pick(id,fly){if(G||place)return;document.body.classList[id?'add':'remove']('op');if(id!==sel)msg='';if(id)panel('full');closeCard();sel=id;if(id){var w=find();if(w)opened(w,id.indexOf('p:')===0?'proj_'+id.slice(2):id)}$('list').hidden=!!id;$('det').hidden=!id;$('flt').hidden=$('srt').hidden=!!id;if(id)detail();else list();
 $('body').scrollTop=0;
 try{history.replaceState(null,'',id&&id.indexOf('p:')?'#'+id:location.pathname)}catch(e){}
 draw();if(fly&&id&&map){var p=find();if(p&&p.box)map.fitBounds(p.box,{maxZoom:17,padding:[60,60]});else if(p)map.setView([p.lat,p.lng],17)}}

/* ---------- პანელი: full = ყველაფერი, rail = მხოლოდ ნიშნები, none = მხოლოდ ისარი ---------- */
var pan='full';
function panel(v){if(pan===v)return;pan=v;var c=document.body.classList;c[v==='none'?'add':'remove']('p0');c[v==='rail'?'add':'remove']('p1');arrow();$('side').setAttribute('aria-hidden',v==='none'?'true':'false');
 [0,130,280].forEach(function(t){setTimeout(function(){if(map)map.invalidateSize({pan:false})},t)})}
function arrow(){var a=$('arr'),o=pan==='none';put(a,[icon(o?'right':'left',18)]);tip(a,T(o?'showp':'hidep'));a.setAttribute('aria-expanded',o?'false':'true');press($('r_list'),pan==='full')}

/* ---------- ენა, ღამე, შესვლა ---------- */
function dk(){return store('map-night')==='1'||map&&map.hasLayer(lay.sat)?'#fff':'#111'}
function theme(){var n=store('map-night')==='1';document.documentElement.setAttribute('data-theme',n?'dark':'light');put($('night'),[icon(n?'sun':'moon',22)]);tip($('night'),T(n?'day':'night'));if(map&&lay.st&&lay.now!==n&&map.hasLayer(lay.st))lay.st.redraw();lay.now=n}
function toggles(){[['r_gain','gain','chart'],['r_pj','pj','build'],['r_pl','pl','plot']].forEach(function(x){var b=$(x[0]);put(b,[icon(x[2],24)]);tip(b,T(x[0]));press(b,on[x[1]]);b.onclick=function(){on[x[1]]=!on[x[1]];store('map-'+x[1],on[x[1]]?'1':'0');press(b,on[x[1]]);if(x[1]==='pj')closeCard();if(!base||G)return;if(!sel&&x[1]==='gain')list();draw()}});
 put($('r_list'),[icon('list',24)]);tip($('r_list'),T('r_list'));arrow()}
function words(){document.documentElement.lang=en?'en':'ka';document.title='Tbilisi Property Map · TPM';[].forEach.call(document.querySelectorAll('[data-t]'),function(e){e.textContent=T(e.getAttribute('data-t'))});
 $('q').placeholder=T('q');$('q').setAttribute('aria-label',T('q'));$('srt').setAttribute('aria-label',T('sort'));$('pw').setAttribute('aria-label',T('pw'));$('pw').placeholder=T('pw');
 put($('lang'),[icon('globe',22)]);tip($('lang'),T('lang'));$('glang').textContent=T('lang');put($('zo'),[icon('minus')]);put($('zi'),[icon('plus')]);tip($('zo'),T('zout'));tip($('zi'),T('zin'));toggles();theme();who();geoBar();$('geo').hidden=!G}
/* სტუმარი ნაკვეთის ფასს და მოგება-ზარალს ვერ ხედავს: სერვერი არ უგზავნის, ღილაკებიც იმალება */
var order='p';
function rights(){var s=$('srt'),v=order,g=!pw;on.gain=!g&&store('map-gain')==='1';$('r_gain').style.display=g?'none':'';press($('r_gain'),on.gain);
 ['gain','loss'].forEach(function(f){document.querySelector('[data-f='+f+']').style.display=g?'none':'';if(g&&flt===f)flt=''});
 put(s,(g?['a','n']:['p','c','a','n']).map(function(k){var o=el('option','',T('sort'+k.toUpperCase()));o.value=k;return o}));s.value=g&&v!=='n'?'a':v;if(s.selectedIndex<0)s.selectedIndex=0}
function who(){rights();$('who').textContent=T(pw?'isadm':'isguest');put($('io'),[icon(pw?'out':'user',22)]);tip($('io'),T(pw?'logout':'login'));$('ed').hidden=$('ed').parentNode.hidden=!pw;put($('ed'),[icon(edit?'ok':'pen',18),el('span','',T(edit?'editoff':'edit'))]);press($('ed'),edit)}
function gate(o){$('gate').hidden=!o;if(o)$('err').textContent=''}
function enter(){gate(false);who();build();
 if(!map&&!lay.no)try{initMap()}catch(e){map=null;lay.no=1;$('map').appendChild(el('p','msg',T('nomap')))}
 refresh();var h=location.hash.slice(1);if(!sel&&plots.some(function(p){return p.id===h}))pick(h,true)}
function guest(){$('gst').disabled=true;$('err').textContent='';return api('data').then(function(j){take(j);store('map-guest','1');enter()}).catch(function(c){gate(true);$('err').textContent=T(c===503?'noguest':'net')}).then(function(){$('gst').disabled=false})}
$('lang').onclick=$('glang').onclick=function(){if(G||place)return;en=!en;store('map-lang',en?'en':'ka');msg='';closeCard();words();if(base)refresh()};
$('night').onclick=function(){store('map-night',store('map-night')==='1'?'0':'1');theme();if(!G&&!place)draw()};
$('io').onclick=function(){if(G||place)return;if(!pw)return gate(true);pw=null;edit=false;contacts={};store('map-pw',null);api('logout',{}).catch(function(){});if(sel)pick(null);guest()};
$('ed').onclick=function(){if(G||place)return;edit=!edit;msg='';who();if(edit)panel('full');refresh()};
$('arr').onclick=function(){panel(pan==='none'?'full':'none')};
$('r_list').onclick=function(){panel(pan==='full'?'rail':'full')};
$('bst').onclick=function(){sat(false)};$('bsa').onclick=function(){sat(true)};
$('zi').onclick=function(){if(map)map.zoomIn()};$('zo').onclick=function(){if(map)map.zoomOut()};
$('gst').onclick=guest;
$('gf').onsubmit=function(e){e.preventDefault();var v=$('pw').value.trim();if(!v)return;$('ent').disabled=true;$('err').textContent='';
 login(v).then(function(){store('map-pw',$('rem').checked?v:null);$('pw').value='';enter()}).catch(function(c){$('err').textContent=T(c===401?'badpw':c===429?'many':'net')}).then(function(){$('ent').disabled=false})};
$('q').oninput=function(){if(G||place)return;if(this.value&&pan!=='full')panel('full');if(sel)pick(null);list();draw()};$('srt').onchange=function(){order=this.value;list()};
$('flt').onclick=function(e){var b=e.target;while(b&&b!==this&&b.tagName!=='BUTTON')b=b.parentNode;if(!b||b===this||G||place)return;flt=b.getAttribute('data-f');if(sel)pick(null);list();draw()};
$('cities').onclick=function(e){var c=e.target.getAttribute('data-c');if(c&&map){c=c.split(',').map(Number);map.setView([c[0],c[1]],c[2])}};

/* სანამ გვერდი გახსნილია, სერვერი არ იძინებს */
setInterval(function(){if(!document.hidden)fetch('/api/health').catch(function(){})},300000);
words();
(function(){var s=store('map-pw'),g=store('map-guest')==='1';
 if(s)login(s).then(enter).catch(function(c){if(c===401)store('map-pw',null);gate(true);$('err').textContent=T(c===401?'badpw':'net')});
 else if(g)guest();else gate(true)})();
})();
