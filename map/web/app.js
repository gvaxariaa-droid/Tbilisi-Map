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
 title:['ნაკვეთების რუკა','Land plots map'],q:['ქუჩა, კოდი ან პროექტი','Street, code or project'],all:['ყველა','All'],
 int:['საინტერესოა','Interesting'],mid:['საშუალოა','Average'],low:['საშუალოზე დაბალი','Below average'],bad:['არ ვარგა','Not suitable'],sold:['გაყიდულია','Sold'],off:['აღარ იყიდება','No longer for sale'],none:['შეუფასებელი','Not rated'],
 gain:['მომგებიანი','Profitable'],sortP:['ჯერ დიდი მოგება','Highest profit first'],sortC:['ჯერ იაფი','Lowest price first'],sortA:['ჯერ დიდი ფართი','Largest first'],sortN:['ანბანით','By name'],sort:['დალაგება','Sort'],
 proj:['პროექტები','Projects'],near:['მიმდებარე პროექტები','Nearby projects'],nothing:['ამ პირობით არაფერი მოიძებნა.','Nothing matches.'],back:['← სია','← List'],
 tb:['თბილისი','Tbilisi'],rs:['რუსთავი','Rustavi'],kt:['ქუთაისი','Kutaisi'],mln:[' მლნ','M'],k:[' ათ.','K'],m2:['მ²','m²'],m:['მ','m'],floors:['სართული','floors'],
 noprice:['ფასი უცნობია','Price unknown'],gmap:['Google Maps-ზე ნახვა','Open in Google Maps'],nearp:['მიმდებარე პროექტი','Nearby project'],flat:['ბინის ფასი 1 მ²-ზე','Flat price per m²'],flatp:['ბინის ფასი','Flat price'],fl:['სართულები','Floors'],st:['სტატუსი','Status'],
 approx:['ადგილი მიახლოებითია.','The location is approximate.'],ppage:['პროექტის გვერდი','Project page'],profit:['მოგება','Profit'],loss:['ზარალი','Loss'],terms:['ამ პირობით: ','On these terms: '],unk:['უცნობია','unknown'],
 block:['დაბრკოლება: ','Obstacle: '],warn:['ყურადღება: ','Note: '],ask:['მოთხოვნილი ფასი','Asking price'],plot:['ნაკვეთი','Plot'],cond:['ნაკვეთზე','On the plot'],upd:['განახლდა','Updated'],study:['სრული კვლევა','Full study (Georgian)'],listing:['განცხადება','Listing'],
 code:['საკადასტრო კოდი','Cadastral code'],p1:['პროექტები 1 კმ-ში','Projects within 1 km'],nop:['1 კმ-ში პროექტი რუკაზე არ არის.','No projects on the map within 1 km.'],
 c_free:['თავისუფალია','Vacant'],c_house:['საცხოვრებელი სახლი','A house'],c_houses:['კერძო სახლები','Private houses'],c_project:['მზა პროექტი','Ready project'],c_slope:['უსწორმასწორო რელიეფი','Uneven ground'],c_block:['კორპუსი მაცხოვრებლებით','A block with residents'],c_empty:['ცარიელი შენობა','An empty building'],
 streets:['ქუჩები','Streets'],sat:['თანამგზავრი','Satellite'],zin:['მიახლოება','Zoom in'],zout:['დაშორება','Zoom out'],
 pw:['პაროლი','Password'],enter:['შესვლა','Sign in'],guest:['სტუმრად შესვლა','Continue as guest'],gtext:['პაროლით შესწორებაც შეგიძლიათ, სტუმრად მხოლოდ ნახვა.','With the password you can edit. Guests can only view.'],rem:['დაიმახსოვრე ამ კომპიუტერზე','Remember on this computer'],
 badpw:['პაროლი არასწორია.','Wrong password.'],many:['ბევრი მცდელობა იყო. სცადეთ 10 წუთში.','Too many attempts. Try again in 10 minutes.'],net:['კავშირი ვერ დამყარდა. სცადეთ თავიდან.','No connection. Try again.'],noguest:['სტუმრად შესვლა ჯერ ჩართული არ არის.','Guest access is not switched on yet.'],isguest:['სტუმარი','Guest'],isadm:['რედაქტორი','Editor'],login:['პაროლით შესვლა','Sign in'],logout:['გასვლა','Sign out'],
 edit:['✎ რედაქტირება','✎ Edit'],editoff:['✓ დასრულება','✓ Done'],save:['შენახვა','Save'],saving:['ინახება…','Saving…'],saved:['შენახულია.','Saved.'],cancel:['გაუქმება','Cancel'],undo:['უკან','Undo'],
 contacts:['კონტაქტები','Contacts'],cpriv:['სტუმარი ამას ვერ ხედავს.','Guests cannot see this.'],owner:['მეპატრონე','Owner'],agent:['აგენტი','Agent'],name:['სახელი','Name'],phone:['ტელეფონი','Phone'],addc:['+ კონტაქტის დამატება','+ Add a contact'],del:['წაშლა','Remove'],noc:['კონტაქტი დამატებული არ არის.','No contact added.'],
 info:['ინფორმაცია','Details'],district:['უბანი','District'],area:['ფართობი, მ²','Area, m²'],askf:['მოთხოვნილი ფასი, $','Asking price, $'],pricef:['ბინის ფასი, $ / მ²','Flat price, $ / m²'],profitf:['მოგება, $ (ზარალი მინუსით)','Profit, $ (loss with a minus)'],termsf:['მოგების პირობა','Profit is based on'],note:['შენიშვნა','Note'],risk:['ყურადღება','Warning'],
 bounds:['საზღვრების შესწორება','Edit boundaries'],draw:['საზღვრების დახაზვა','Draw boundaries'],reset:['თავდაპირველი საზღვარი','Restore the original boundary'],newring:['+ კონტური','+ Outline'],
 ghint:['გადაიტანეთ წერტილები. წერტილზე დაჭერა მას შლის.','Drag the points. Tap a point to delete it.'],ahint:['დააჭირეთ რუკას და დასვით კუთხეები თანმიმდევრობით.','Tap the map to place the corners in order.'],
 addplot:['+ ახალი ნაკვეთი','+ New plot'],hide:['ნაკვეთის წაშლა რუკიდან','Remove the plot from the map'],hide2:['ნამდვილად წავშალო? დააჭირეთ ისევ','Really remove? Tap again'],needname:['ჩაწერეთ სახელი.','Enter a name.'],badnum:['ეს ველი მხოლოდ რიცხვია: ','This field takes a number only: '],
 local:['მუდმივი შენახვა ჯერ ჩართული არ არის. შესწორება მხოლოდ ამ კომპიუტერზეა.','Permanent saving is not switched on yet. The change is only on this computer.'],fail:['ვერ შეინახა. სცადეთ თავიდან.','Could not save. Try again.'],nomap:['რუკა ვერ ჩაიტვირთა. სია მაინც მუშაობს.','The map did not load. The list still works.'],
 night:['ღამის რეჟიმი','Night mode'],day:['დღის რეჟიმი','Day mode']};
var DE={'მთაწმინდა':'Mtatsminda','ჩუღურეთი':'Chughureti','ნაძალადევი':'Nadzaladevi','საბურთალო':'Saburtalo','ავლაბარი':'Avlabari','დიდი დიღომი':'Didi Dighomi','კოშიგორა':'Koshigora','ხარფუხი':'Kharpukhi'};
var TR={'ა':'a','ბ':'b','გ':'g','დ':'d','ე':'e','ვ':'v','ზ':'z','თ':'t','ი':'i','კ':'k','ლ':'l','მ':'m','ნ':'n','ო':'o','პ':'p','ჟ':'zh','რ':'r','ს':'s','ტ':'t','უ':'u','ფ':'p','ქ':'k','ღ':'gh','ყ':'q','შ':'sh','ჩ':'ch','ც':'ts','ძ':'dz','წ':'ts','ჭ':'ch','ხ':'kh','ჯ':'j','ჰ':'h'};
var en=store('map-lang')==='en';
function T(k){return W[k][en?1:0]}
function lat(s){return String(s||'').replace(/[ა-ჰ]+/g,function(w){var o=w.split('').map(function(c){return TR[c]||c}).join('');return o.charAt(0).toUpperCase()+o.slice(1)})}
function tx(p,f){return en?(p.en&&p.en[f])||(f==='district'?DE[p[f]]:0)||(f==='name'||f==='district'?lat(p[f]):p[f]||''):p[f]||''}
function ks(k){return en?String(k||'').replace('დაშვება','assumed').replace('დასაზუსტებელი','unconfirmed').replace('გაზრდილი','raised'):k}
function pst(s){if(!en||!s)return s||'';
 [['ჩაბარდა 2026 წლის თებერვალში','completed February 2026'],[/(\d{4}) წლის ბოლო/,'end of $1'],['კვარტალი','quarter'],['ჩაბარდა','completed'],['დასრულდა','completed'],['აშენებულია','built'],['შენდება','under construction'],['მთავრდება','nearly finished'],['ჯერ არ იყიდება','not on sale yet'],['გაყიდულია','sold out'],['გადაყიდვა','resale'],['K2 მოთხოვნილია','K2 requested'],['პროექტი','planned']].forEach(function(r){s=s.replace(r[0],r[1])});return lat(s)}

/* ---------- მდგომარეობა ---------- */
var COL={int:'#11734a',mid:'#a36100',low:'#6d4c41',bad:'#c4211a',sold:'#565d66',off:'#565d66',none:'#0b5d63'},ST=['int','mid','low','bad','sold','off'];
var base,plots=[],projs=[],pub={},contacts={},drafts={},pend=[],pw=null,edit=false,saving=true,sel=null,flt='',msg='',G=null,map,shapes,dots,ed,lay={},pins={};
try{drafts=JSON.parse(store('map-drafts')||'{}')}catch(e){}
function cls(p){return COL[p.status]?p.status:'none'}
function money(v){return v>=1e6?(v/1e6).toFixed(v%1e5?2:1).replace('.',en?'.':',')+T('mln'):nf(v/1e3)+T('k')}
function short(p){return num(p.profit)?(p.profit<0?'−':'+')+money(Math.abs(p.profit)):num(p.ask)?money(p.ask)+' $':p.area?nf(p.area)+' '+T('m2'):tx(p,'name')}
function pv(p){return num(p.profit)?p.profit:-1e12}
function build(){var by={},ids=[];base.plots.forEach(function(p){by[p.id]=p;ids.push(p.id)});
 function layer(L){Object.keys(L).forEach(function(i){if(!by[i]){if(!L[i].added)return;by[i]={id:i,name:'',codes:[]};ids.push(i)}
  var p=by[i],o={},k;for(k in p)o[k]=p[k];o.en={};for(k in p.en||{})o.en[k]=p.en[k];for(k in L[i])if(k!=='contacts'&&L[i][k]!==null){o[k]=L[i][k];delete o.en[k]}if(L[i].geo)o.approx=false;by[i]=o})}
 layer(pub);if(pw)layer(drafts);pend.forEach(function(x){var o={};o[x.id]=x.p;layer(o)});
 plots=ids.map(function(i){var p=by[i],o={},k;for(k in p)o[k]=p[k];p=o;try{p.rings=typeof p.geo==='string'?JSON.parse(p.geo):p.geo||[]}catch(e){p.rings=[]}
  if(p.rings.length){var X=[],Y=[];p.rings.forEach(function(r){r.forEach(function(c){X.push(c[0]);Y.push(c[1])})});
   p.box=[[Math.min.apply(0,Y),Math.min.apply(0,X)],[Math.max.apply(0,Y),Math.max.apply(0,X)]];p.lat=(p.box[0][0]+p.box[1][0])/2;p.lng=(p.box[0][1]+p.box[1][1])/2}
  p.codes=p.codes||[];return p}).filter(function(p){return num(p.lat)&&num(p.lng)&&!p.hidden})}
function people(id){var d=drafts[id];return(d&&'contacts' in d?d.contacts:contacts[id])||[]}

/* ---------- სერვერი ---------- */
function api(u,o){return fetch('/api/'+u,o?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}:undefined).then(function(r){return r.json().then(function(j){if(!r.ok)throw r.status;return j})})}
function take(j){base=j.data;pub=j.edits;projs=base.projects.filter(function(p){return num(p.lat)&&num(p.lng)})}
function login(p){return api('login',{password:p}).then(function(j){pw=p;take(j);contacts=j.contacts;saving=j.saving;return flush()})}
/* რაც სერვერამდე ვერ მივიდა, ამ კომპიუტერზე ინახება და შემდეგ შესვლაზე თავიდან იგზავნება */
function flush(){var ids=saving?Object.keys(drafts):[];return ids.reduce(function(q,i){return q.then(function(){return api('edit',{password:pw,id:i,patch:drafts[i]}).then(function(j){pub=j.edits;contacts=j.contacts;delete drafts[i];store('map-drafts',JSON.stringify(drafts))})})},Promise.resolve()).catch(function(){})}
/* სერვერს შეიძლება ერთი წუთი დასჭირდეს გასაღვიძებლად: კავშირის შეცდომაზე თავიდან ვცდით */
function send(o,n){return api('edit',o).catch(function(c){if(typeof c==='number'&&c!==502||n<=0)throw c;return new Promise(function(ok){setTimeout(ok,4000)}).then(function(){return send(o,n-1)})})}
function save(id,patch){msg=T('saving');say();var w={id:id,p:patch};
 function done(){pend=pend.filter(function(x){return x!==w})}
 if('status' in patch){pend.push(w);build();refresh()}
 return send({password:pw,id:id,patch:patch},6).then(function(j){done();pub=j.edits;contacts=j.contacts;msg=T(pend.length?'saving':'saved')},function(c){done();
  if(c!==503){msg=T('fail');build();refresh();throw c}
  var d=drafts[id]||{},k;for(k in patch)d[k]=patch[k];drafts[id]=d;store('map-drafts',JSON.stringify(drafts));msg=T('local')
 }).then(function(){build();refresh()})}
function say(){var m=$('msg');if(m)m.textContent=msg}

/* ---------- რუკა ---------- */
function initMap(){
 map=L.map('map',{zoomControl:false,maxZoom:19,minZoom:7}).setView([41.745,44.80],window.innerWidth<=760?11:12);map.attributionControl.setPrefix('');
 lay.st=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,className:'osm',attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
 lay.sat=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Esri, Maxar, Earthstar Geographics'});
 controls();L.control.scale({imperial:false}).addTo(map);
 shapes=L.layerGroup().addTo(map);dots=L.layerGroup().addTo(map);ed=L.layerGroup().addTo(map);
 map.on('zoomend moveend',thin);map.on('zoomend',labels);map.on('click',function(e){if(G&&G.add){snap();G.rings[G.cur].push([e.latlng.lng,e.latlng.lat]);geoDraw()}})}
function controls(){if(!map)return;if(lay.z){map.removeControl(lay.z);map.removeControl(lay.c)}var o={};o[T('streets')]=lay.st;o[T('sat')]=lay.sat;
 lay.z=L.control.zoom({position:'topright',zoomInTitle:T('zin'),zoomOutTitle:T('zout')}).addTo(map);lay.c=L.control.layers(o,null,{position:'topright',collapsed:false}).addTo(map)}
function hit(p,q){return[p.name,p.district,tx(p,'name'),tx(p,'district')].concat(p.codes||[]).join(' ').toLowerCase().indexOf(q)>=0}
function passes(p){var s=cls(p);return!flt||(flt==='gain'?p.profit>0&&!p.blocked:flt==='mid'?s==='mid'||s==='low':flt==='sold'?s==='sold'||s==='off':s===flt)}
function shown(){var q=$('q').value.trim().toLowerCase(),s=$('srt').value;
 return plots.filter(function(p){return passes(p)&&(!q||hit(p,q))}).sort(function(a,b){return s==='n'?String(tx(a,'name')).localeCompare(tx(b,'name'),en?'en':'ka'):s==='a'?(b.area||0)-(a.area||0):s==='c'?(a.ask||1e12)-(b.ask||1e12):pv(b)-pv(a)||(b.area||0)-(a.area||0)})}
function draw(){if(!map||!base)return;var v={};shown().forEach(function(p){v[p.id]=1});
 shapes.clearLayers();dots.clearLayers();pins={};
 plots.forEach(function(p){if(!v[p.id]&&p.id!==sel||G&&G.id===p.id)return;var on=p.id===sel,c=COL[cls(p)];
  p.rings.forEach(function(r){L.polygon(r.map(function(q){return[q[1],q[0]]}),{color:on?dk():c,weight:on?3:2,fillColor:c,fillOpacity:on?.5:.35,interactive:!G}).on('click',function(){pick(p.id)}).addTo(shapes)});
  if(G)return;
  var e=el('div','pin '+cls(p)+(on?' sel':'')+(p.approx?' apx':''),short(p));e.title=tx(p,'name');
  pins[p.id]=L.marker([p.lat,p.lng],{icon:L.divIcon({html:e,iconSize:[0,0]}),keyboard:true,title:tx(p,'name'),zIndexOffset:on?2000:1000}).on('click',function(){pick(p.id,map.getZoom()<15)}).addTo(shapes);pins[p.id].e=e});
 if(!G)projs.forEach(function(p){var on='p:'+p.id===sel;if(!$('pj').checked&&!on)return;
  var t=el('div','',tx(p,'name'));if(num(p.price)){t.appendChild(el('br'));t.appendChild(document.createTextNode(nf(p.price)+' $'))}
  L.circleMarker([p.lat,p.lng],{radius:on?10:7,color:on?'#111':'#fff',weight:on?3:1.5,fillColor:'#1f66ad',fillOpacity:1}).bindTooltip(t,{permanent:true,direction:'bottom',offset:[0,6],className:'pl'}).on('click',function(){pick('p:'+p.id)}).addTo(dots)});
 labels();thin()}
function labels(){var z=map.getZoom();dots.eachLayer(function(l){if(l.options.radius<10)l.setRadius(z<13?3.5:z<15?5:7);if(z>=16)l.openTooltip();else l.closeTooltip()})}
/* თუ წარწერები ერთმანეთს ფარავს, ნაკლებად მნიშვნელოვანი წერტილად იქცევა */
function thin(){var used=[];plots.slice().sort(function(a,b){return(b.id===sel)-(a.id===sel)||pv(b)-pv(a)||(b.area||0)-(a.area||0)}).forEach(function(p){var m=pins[p.id];if(!m)return;
 var q=map.latLngToContainerPoint([p.lat,p.lng]),w=short(p).length*4.6+14,bad=used.some(function(u){return Math.abs(u.x-q.x)<u.w+w&&Math.abs(u.y-q.y)<29});
 m.setZIndexOffset(p.id===sel?2000:bad?0:1000);if(bad)m.e.classList.add('dot');else{m.e.classList.remove('dot');used.push({x:q.x,y:q.y,w:w})}})}

/* ---------- საზღვრების შესწორება ---------- */
function areaOf(R){var s=0;R.forEach(function(r){var a=0,i,j,k;if(r.length<3)return;k=111320*Math.cos(r[0][1]*Math.PI/180);for(i=0;i<r.length;i++){j=(i+1)%r.length;a+=(r[i][0]-r[0][0])*k*(r[j][1]-r[0][1])*111160-(r[j][0]-r[0][0])*k*(r[i][1]-r[0][1])*111160}s+=Math.abs(a/2)});return s}
function snap(){G.hist.push(JSON.stringify([G.rings,G.add,G.cur]))}
function geoStart(p){G={id:p.id,hist:[],rings:p.rings.map(function(r){return r.slice(0,-1).map(function(c){return c.slice()})}),add:false,cur:0};
 if(!G.rings.length){G.rings=[[]];G.add=true}$('geo').hidden=false;document.body.className='geo';
 map.invalidateSize();if(p.box)map.fitBounds(p.box,{maxZoom:19,padding:[50,50]});else map.setView([p.lat,p.lng],17);draw();geoDraw();if(window.innerWidth<=760)window.scrollTo(0,0)}
function geoStop(){G=null;ed.clearLayers();$('geo').hidden=true;document.body.className='';map.invalidateSize();draw()}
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
function list(){var v=shown(),q=$('q').value.trim().toLowerCase(),o=[];
 if(edit)o.push(btn(T('addplot'),addPlot,'go add'));
 v.forEach(function(p){var s=cls(p),b=btn(null,function(){pick(p.id,true)},'it');b.appendChild(el('b','',tx(p,'name')));b.appendChild(el('span','m',num(p.profit)?short(p)+' $':num(p.ask)?short(p):''));
  b.appendChild(el('small','',null,el('i','tag '+s,T(s)),document.createTextNode(join([tx(p,'district'),p.area?nf(p.area)+' '+T('m2'):'',p.k2?'K2 '+ks(p.k2):'']))));o.push(b)});
 if(q){var m=projs.filter(function(p){return hit(p,q)}).slice(0,20);if(m.length){o.push(el('p','msg',T('near')));m.forEach(function(p){o.push(row(p))})}}
 if(!v.length&&!(q&&m.length))o.push(el('p','msg',T('nothing')));put($('list'),o);
 [].forEach.call($('flt').children,function(b){var f=b.getAttribute('data-f'),k=flt;b.setAttribute('aria-pressed',f===k?'true':'false');flt=f;b.lastChild.textContent=' '+plots.filter(passes).length;flt=k})}
function price(p){return p.priceText?p.priceText+' $':num(p.price)?nf(p.price)+' $':T('noprice')}
function row(p,d){var b=btn(null,function(){pick('p:'+p.id,true)},'nb'+(d==null?' pad':''));b.appendChild(el('b','',tx(p,'name')));b.appendChild(el('span','',price(p)));b.appendChild(el('small','',join([d!=null?nf(d)+' '+T('m'):'',p.k2?'K2 '+ks(p.k2):'',p.floors?(p.floors==='ვილები'?(en?'villas':p.floors):p.floors+' '+T('floors')):'',pst(p.status)])));return b}
function dl(a){var d=el('dl');a.forEach(function(x){if(x[1]){d.appendChild(el('dt','',x[0]));d.appendChild(el('dd','',x[1]))}});return d}
function link(t,u,c){var a=el('a',c,t);a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a}
function find(){var pr=sel.indexOf('p:')===0;return(pr?projs:plots).filter(function(x){return(pr?'p:':'')+x.id===sel})[0]}
function dot(s){return /\.$/.test(s)?s:s+'.'}
function statusRow(p){var d=el('div','chips sts');ST.forEach(function(s){var b=btn(T(s),function(){save(p.id,{status:s}).catch(function(){})},s);b.setAttribute('aria-pressed',p.status===s?'true':'false');d.appendChild(b)});return d}
function detail(){var p=find(),pr=sel.indexOf('p:')===0,o;if(!p)return pick(null);
 var gm=link(T('gmap'),'https://www.google.com/maps?q='+p.lat+','+p.lng,'lk');o=[btn(T('back'),function(){pick(null)},'back'),el('h2','',tx(p,'name'))];
 if(pr){o.push(el('p','mut',T('nearp')),el('div','big',price(p)),el('div','mut',T('flat')),dl([['K2',ks(p.k2)],[T('fl'),en&&p.floors==='ვილები'?'villas':p.floors],[T('st'),pst(p.status)]]));
  if(p.approx)o.push(el('p','warn',T('approx')));if(safe(p.url))o.push(link(T('ppage'),p.url,'go'));o.push(gm);return put($('det'),o)}
 var s=cls(p);o.push(el('div','mut',tx(p,'district')));
 if(pw)o.push(statusRow(p));else o.push(el('p','',null,el('i','tag big1 '+s,T(s))));
 o.push(el('p','say',msg));o[o.length-1].id='msg';o[o.length-1].setAttribute('role','status');
 if(edit){form(p,o);return put($('det'),o)}
 if(num(p.profit))o.push(el('div','big',T(p.profit<0?'loss':'profit')+' '+nf(Math.abs(p.profit))+' $'),el('div','mut',T('terms')+(tx(p,'terms')||T('unk'))));
 else if(num(p.ask))o.push(el('div','big',nf(p.ask)+' $'),el('div','mut',T('ask')));
 if(p.risk)o.push(el('p','warn',T(p.blocked?'block':'warn')+dot(tx(p,'risk'))));
 o.push(dl([[T('ask'),num(p.profit)&&num(p.ask)?nf(p.ask)+' $':''],[T('flatp'),num(p.price)?nf(p.price)+' $ / '+T('m2'):''],[T('plot'),p.area?nf(p.area)+' '+T('m2'):''],['K2',ks(p.k2)],[T('cond'),p.cond?T('c_'+p.cond):''],[T('upd'),p.t?p.t.slice(0,10):p.updated]]));
 if(p.note)o.push(el('p','',tx(p,'note')));if(p.approx)o.push(el('p','warn',T('approx')));
 if(pw){o.push(el('h3','',T('contacts')));var c=people(p.id);if(!c.length)o.push(el('p','mut',T('noc')));c.forEach(function(x){var a=el('a','lk',x.phone);a.href='tel:'+x.phone.replace(/[^\d+]/g,'');o.push(el('p','ct',null,el('b','',x.name||T(x.role)),el('small','',' '+T(x.role)+' '),x.phone?a:null))})}
 if(safe(p.study))o.push(link(T('study'),p.study,'go'));if(safe(p.listing))o.push(link(T('listing'),p.listing,'lk'));o.push(gm);
 if(p.codes.length)o.push(el('h3','',T('code')),el('p','codes',p.codes.join(', ')));
 var n=projs.map(function(x){return[x,dist(p,x)]}).filter(function(x){return x[1]<=1000}).sort(function(a,b){return a[1]-b[1]});
 o.push(el('h3','',T('p1')));if(n.length)n.forEach(function(x){o.push(row(x[0],x[1]))});else o.push(el('p','mut',T('nop')));
 put($('det'),o)}

/* ---------- რედაქტირება ---------- */
function field(t,v,multi){var l=el('label','f',null,el('span','',t)),i=el(multi?'textarea':'input');if(!multi)i.type='text';i.value=v==null?'':v;if(multi)i.rows=3;l.appendChild(i);l.i=i;return l}
var F=[['name','name'],['district','district'],['area','area',1],['k2','k2l'],['ask','askf',1],['price','pricef',1],['profit','profitf',1],['terms','termsf',2],['note','note',2],['risk','risk',2]];
W.k2l=['K2','K2'];
function form(p,o){var fs={},cs=[],box=el('div'),hid;
 if(p.rings.length||num(p.lat))o.push(btn(T(p.rings.length?'bounds':'draw'),function(){geoStart(p)},'go'));
 if(pub[p.id]&&pub[p.id].geo&&!pub[p.id].added)o.push(btn(T('reset'),function(){save(p.id,{geo:null}).catch(function(){})},'lk'));
 o.push(el('h3','',T('info')));F.forEach(function(f){fs[f[0]]=field(T(f[1]),p[f[0]],f[2]===2);o.push(fs[f[0]])});
 o.push(el('h3','',T('contacts')),el('p','mut',T('cpriv')),box);
 function add(c){var r=el('div','cc'),s=el('select'),n=field(T('name'),c.name),t=field(T('phone'),c.phone);t.i.type='tel';['owner','agent'].forEach(function(k){var q=el('option','',T(k));q.value=k;s.appendChild(q)});s.value=c.role||'owner';s.setAttribute('aria-label',T('contacts'));
  var e={g:function(){return{name:n.i.value.trim(),phone:t.i.value.trim(),role:s.value}}};cs.push(e);[s,n,t,btn(T('del'),function(){cs.splice(cs.indexOf(e),1);box.removeChild(r)},'lk')].forEach(function(x){r.appendChild(x)});box.appendChild(r)}
 var had=people(p.id);had.forEach(add);if(!had.length)add({});
 o.push(btn(T('addc'),function(){add({})},'lk'));
 var m=el('p','say','');m.setAttribute('role','status');
 o.push(btn(T('save'),function(){var h={},v,k,i,b=this;
  for(i=0;i<F.length;i++){k=F[i][0];v=fs[k].i.value.trim();if(F[i][2]===1&&v){v=Number(v.replace(/[\s$]/g,'').replace('−','-').replace(',','.'));if(!isFinite(v)){m.textContent=T('badnum')+T(F[i][1]);fs[k].i.focus();return}}if(v!==(p[k]==null?'':p[k]))h[k]=v}
  if(h.name===''){m.textContent=T('needname');return}
  v=cs.map(function(c){return c.g()}).filter(function(c){return c.name||c.phone});if(JSON.stringify(v)!==JSON.stringify(had.map(function(c){return{name:c.name,phone:c.phone,role:c.role}})))h.contacts=v;
  if(!Object.keys(h).length){m.textContent=T('saved');return}
  b.disabled=true;m.textContent=T('saving');save(p.id,h).catch(function(){b.disabled=false;m.textContent=T('fail')})},'go'),m);
 hid=btn(T('hide'),function(){if(!hid.sure){hid.sure=1;hid.textContent=T('hide2');return}save(p.id,{hidden:true}).then(function(){pick(null)},function(){})},'lk danger');o.push(hid)}
function addPlot(){var n=field(T('name'),''),m=el('p','say','');
 put($('list'),[el('div','new',null,n,btn(T('draw'),function(){var v=n.i.value.trim();if(!v){m.textContent=T('needname');return}var c=map.getCenter(),id='u'+Date.now().toString(36),d={};
  d={added:true,name:v,status:'mid'};
  G={id:id,hist:[],rings:[[]],add:true,cur:0,fresh:d};var keep=save;$('geo').hidden=false;document.body.className='geo';map.invalidateSize();draw();geoDraw();
  $('gs').onclick=function(){var r=G.rings.filter(function(r){return r.length>2}).map(function(r){r=r.map(function(c){return[r6(c[0]),r6(c[1])]});r.push(r[0].slice());return r});d.geo=r;d.area=Math.round(areaOf(r));$('gs').disabled=true;$('gh').textContent=T('saving');
   keep(id,d).then(function(){geoStop();geoBar();pick(id,true)},function(){$('gs').disabled=false;$('gh').textContent=T('fail')})};
  $('gc').onclick=function(){geoStop();geoBar();list()}},'go'),btn(T('cancel'),list,'lk'),m)]);n.i.focus()}

function refresh(){list();if(sel)detail();draw()}
function pick(id,fly){if(G)return;if(id!==sel)msg='';sel=id;$('list').hidden=!!id;$('det').hidden=!id;if(id)detail();else list();
 $('body').scrollTop=0;if(window.innerWidth<=760)window.scrollTo(0,id?$('top').offsetHeight:0);
 try{history.replaceState(null,'',id&&id.indexOf('p:')?'#'+id:location.pathname)}catch(e){}
 draw();if(fly&&id&&map){var p=find();if(p.box)map.fitBounds(p.box,{maxZoom:17,padding:[60,60]});else map.setView([p.lat,p.lng],17)}}

/* ---------- ენა, ღამე, შესვლა ---------- */
function dk(){return store('map-night')==='1'&&!(map&&map.hasLayer(lay.sat))?'#fff':'#111'}
function theme(){var n=store('map-night')==='1';document.documentElement.setAttribute('data-theme',n?'dark':'light');$('night').textContent=n?'☀':'☾';$('night').title=T(n?'day':'night');$('night').setAttribute('aria-label',T(n?'day':'night'))}
function words(){document.documentElement.lang=en?'en':'ka';document.title=T('title');[].forEach.call(document.querySelectorAll('[data-t]'),function(e){e.textContent=T(e.getAttribute('data-t'))});
 $('q').placeholder=T('q');$('q').setAttribute('aria-label',T('q'));$('srt').setAttribute('aria-label',T('sort'));$('pw').setAttribute('aria-label',T('pw'));$('pw').placeholder=T('pw');
 [].forEach.call(document.querySelectorAll('.lang'),function(b){b.textContent=en?'ქარ':'EN';b.setAttribute('aria-label',en?'ქართულად':'English')});theme();who();geoBar();$('geo').hidden=!G}
function who(){$('who').textContent=T(pw?'isadm':'isguest');$('io').textContent=T(pw?'logout':'login');$('ed').hidden=!pw;$('ed').textContent=T(edit?'editoff':'edit');$('ed').setAttribute('aria-pressed',edit?'true':'false')}
function gate(on){$('gate').hidden=!on;if(on)$('err').textContent=''}
function enter(){gate(false);who();build();
 if(!map&&!lay.no)try{initMap()}catch(e){map=null;lay.no=1;$('map').appendChild(el('p','msg',T('nomap')))}
 refresh();var h=location.hash.slice(1);if(!sel&&plots.some(function(p){return p.id===h}))pick(h,true)}
function guest(){$('gst').disabled=true;$('err').textContent='';return api('data').then(function(j){take(j);store('map-guest','1');enter()}).catch(function(c){gate(true);$('err').textContent=T(c===503?'noguest':'net')}).then(function(){$('gst').disabled=false})}
[].forEach.call(document.querySelectorAll('.lang'),function(b){b.onclick=function(){if(G)return;en=!en;store('map-lang',en?'en':'ka');msg='';words();controls();if(base)refresh()}});
$('night').onclick=function(){store('map-night',store('map-night')==='1'?'0':'1');theme();if(!G)draw()};
$('io').onclick=function(){if(G)return;if(!pw)return gate(true);pw=null;edit=false;contacts={};store('map-pw',null);if(sel)pick(null);guest()};
$('ed').onclick=function(){if(G)return;edit=!edit;msg='';who();refresh()};
$('gst').onclick=guest;
$('gf').onsubmit=function(e){e.preventDefault();var v=$('pw').value.trim();if(!v)return;$('ent').disabled=true;$('err').textContent='';
 login(v).then(function(){store('map-pw',$('rem').checked?v:null);$('pw').value='';enter()}).catch(function(c){$('err').textContent=T(c===401?'badpw':c===429?'many':'net')}).then(function(){$('ent').disabled=false})};
$('q').oninput=function(){if(G)return;if(sel)pick(null);list();draw()};$('srt').onchange=list;$('pj').onchange=draw;
$('flt').onclick=function(e){var b=e.target;while(b&&b!==this&&b.tagName!=='BUTTON')b=b.parentNode;if(!b||b===this||G)return;flt=b.getAttribute('data-f');if(sel)pick(null);list();draw()};
$('cities').onclick=function(e){var c=e.target.getAttribute('data-c');if(c&&map){c=c.split(',').map(Number);map.setView([c[0],c[1]],c[2])}};

/* სანამ გვერდი გახსნილია, სერვერი არ იძინებს */
setInterval(function(){if(!document.hidden)fetch('/api/health').catch(function(){})},300000);
words();
(function(){var s=store('map-pw'),g=store('map-guest')==='1';
 if(s)login(s).then(enter).catch(function(c){if(c===401)store('map-pw',null);gate(true);$('err').textContent=T(c===401?'badpw':'net')});
 else if(g)guest();else gate(true)})();
})();
