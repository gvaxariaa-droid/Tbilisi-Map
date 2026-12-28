/* ნაკვეთების რუკა. განზრახ მარტივი JavaScript-ით, რომ ძველ Safari-შიც გაიხსნას. */
(function(){
'use strict';
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t),i;if(c)e.className=c;if(x!=null)e.textContent=x;for(i=3;i<arguments.length;i++)e.appendChild(arguments[i]);return e}
function put(p,a){while(p.firstChild)p.removeChild(p.firstChild);a.forEach(function(x){p.appendChild(x)})}
function nf(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
function num(x){return typeof x==='number'&&isFinite(x)}
function cls(p){return p.blocked?'stop':!num(p.profit)?'none':p.profit>=5e5?'good':p.profit>=0?'thin':'loss'}
function short(p){if(!num(p.profit))return p.name;var a=Math.abs(p.profit);return(p.profit<0?'−':'+')+(a>=1e6?(a/1e6).toFixed(1).replace('.',',')+' მლნ':nf(a/1e3)+' ათ.')}
function pv(p){return num(p.profit)?p.profit:-1e12}
function safe(u){return /^https:\/\//.test(u||'')?u:null}
function dist(a,b){var x=(a.lng-b.lng)*111320*Math.cos(a.lat*Math.PI/180),y=(a.lat-b.lat)*111160;return Math.sqrt(x*x+y*y)}
var COL={good:'#11734a',thin:'#b87700',loss:'#b3261e',stop:'#565d66',none:'#0b5d63'};
var plots=[],projs=[],sel=null,flt='',map,shapes,dots,pins={};

function start(D){
 plots=D.plots.map(function(p){p.rings=[];try{p.rings=p.geo?JSON.parse(p.geo):[]}catch(e){}
  if(p.rings.length){var X=[],Y=[];p.rings.forEach(function(r){r.forEach(function(c){X.push(c[0]);Y.push(c[1])})});
   p.box=[[Math.min.apply(0,Y),Math.min.apply(0,X)],[Math.max.apply(0,Y),Math.max.apply(0,X)]];p.lat=(p.box[0][0]+p.box[1][0])/2;p.lng=(p.box[0][1]+p.box[1][1])/2}
  p.codes=p.codes||[];return p}).filter(function(p){return num(p.lat)&&num(p.lng)});
 projs=D.projects.filter(function(p){return num(p.lat)&&num(p.lng)});
 if(!plots.some(function(p){return num(p.profit)})){$('flt').hidden=true;$('srt').options[0].hidden=true;$('srt').value='a'}
 list();
 try{initMap();draw()}catch(e){$('map').appendChild(el('p','msg','რუკა ვერ ჩაიტვირთა. სია მაინც მუშაობს.'))}
 var h=location.hash.slice(1);if(plots.some(function(p){return p.id===h}))pick(h,true)}

function initMap(){
 map=L.map('map',{zoomControl:false,maxZoom:19,minZoom:7}).setView([41.745,44.78],window.innerWidth<=760?11:12);map.attributionControl.setPrefix('');
 var st=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
 var sat=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Esri, Maxar, Earthstar Geographics'});
 L.control.zoom({position:'topright',zoomInTitle:'მიახლოება',zoomOutTitle:'დაშორება'}).addTo(map);
 L.control.layers({'ქუჩები':st,'თანამგზავრი':sat},null,{position:'topright',collapsed:false}).addTo(map);
 L.control.scale({imperial:false}).addTo(map);
 shapes=L.layerGroup().addTo(map);dots=L.layerGroup().addTo(map);
 map.on('zoomend moveend',thin);map.on('zoomend',labels)}

function hit(p,q){return[p.name,p.district].concat(p.codes||[]).join(' ').toLowerCase().indexOf(q)>=0}
function passes(p){return!flt||(flt==='good'?!p.blocked&&p.profit>0:flt==='loss'?!p.blocked&&p.profit<0:p.blocked||!!p.risk)}
function shown(){var q=$('q').value.trim().toLowerCase(),s=$('srt').value;
 return plots.filter(function(p){return passes(p)&&(!q||hit(p,q))}).sort(function(a,b){return s==='n'?String(a.name).localeCompare(b.name,'ka'):s==='a'?(b.area||0)-(a.area||0):pv(b)-pv(a)})}
function draw(){if(!map)return;var v={},c;shown().forEach(function(p){v[p.id]=1});
 shapes.clearLayers();dots.clearLayers();pins={};
 plots.forEach(function(p){if(!v[p.id]&&p.id!==sel)return;var on=p.id===sel;c=COL[cls(p)];
  p.rings.forEach(function(r){L.polygon(r.map(function(q){return[q[1],q[0]]}),{color:on?'#111':c,weight:on?3:2,fillColor:c,fillOpacity:on?.5:.35}).on('click',function(){pick(p.id)}).addTo(shapes)});
  var e=el('div','pin '+cls(p)+(on?' sel':''),short(p));e.title=p.name;
  pins[p.id]=L.marker([p.lat,p.lng],{icon:L.divIcon({html:e,iconSize:[0,0]}),keyboard:true,title:p.name,zIndexOffset:on?2000:1000}).on('click',function(){pick(p.id,map.getZoom()<15)}).addTo(shapes);pins[p.id].e=e});
 projs.forEach(function(p){var on='p:'+p.id===sel;if(!$('pj').checked&&!on)return;
  var t=el('div','',p.name);if(num(p.price)){t.appendChild(el('br'));t.appendChild(document.createTextNode(nf(p.price)+' $'))}
  L.circleMarker([p.lat,p.lng],{radius:on?10:7,color:on?'#111':'#fff',weight:on?3:1.5,fillColor:'#1f66ad',fillOpacity:1}).bindTooltip(t,{permanent:true,direction:'bottom',offset:[0,6],className:'pl'}).on('click',function(){pick('p:'+p.id)}).addTo(dots)});
 labels();thin()}
function labels(){var z=map.getZoom();dots.eachLayer(function(l){if(l.options.radius<10)l.setRadius(z<13?3.5:z<15?5:7);if(z>=16)l.openTooltip();else l.closeTooltip()})}
/* თუ წარწერები ერთმანეთს ფარავს, ნაკლები მოგება წერტილად იქცევა */
function thin(){var used=[];plots.slice().sort(function(a,b){return(b.id===sel)-(a.id===sel)||pv(b)-pv(a)}).forEach(function(p){var m=pins[p.id];if(!m)return;
 var q=map.latLngToContainerPoint([p.lat,p.lng]),w=short(p).length*4.6+14,bad=used.some(function(u){return Math.abs(u.x-q.x)<u.w+w&&Math.abs(u.y-q.y)<29});
 if(bad)m.e.classList.add('dot');else{m.e.classList.remove('dot');used.push({x:q.x,y:q.y,w:w})}})}

function join(a){return a.filter(Boolean).join(', ')}
function list(){var v=shown(),q=$('q').value.trim().toLowerCase(),o=[];
 v.forEach(function(p){var b=el('button','it',null,el('b','',p.name),el('span','m '+cls(p),num(p.profit)?short(p)+' $':''),el('small','',join([p.district,p.area?nf(p.area)+' მ²':'',p.k2?'K2 '+p.k2:''])+(p.blocked&&p.risk?'. '+p.risk:'')));b.onclick=function(){pick(p.id,true)};o.push(b)});
 if(q){var m=projs.filter(function(p){return hit(p,q)}).slice(0,20);if(m.length){o.push(el('p','msg','მიმდებარე პროექტები'));m.forEach(function(p){o.push(row(p))})}}
 if(!o.length)o.push(el('p','msg','ამ პირობით არაფერი მოიძებნა.'));put($('list'),o)}
function price(p){return p.priceText?p.priceText+' $':num(p.price)?nf(p.price)+' $':'ფასი უცნობია'}
function row(p,d){var b=el('button','nb',null,el('b','',p.name),el('span','',price(p)),el('small','',join([d!=null?nf(d)+' მ':'',p.k2?'K2 '+p.k2:'',p.floors?p.floors+' სართული':'',p.status])));if(d==null){b.style.paddingLeft=b.style.paddingRight='16px'}b.onclick=function(){pick('p:'+p.id,true)};return b}
function dl(a){var d=el('dl');a.forEach(function(x){if(x[1]){d.appendChild(el('dt','',x[0]));d.appendChild(el('dd','',x[1]))}});return d}
function link(t,u,c){var a=el('a',c,t);a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a}
function find(){var pr=sel.indexOf('p:')===0;return(pr?projs:plots).filter(function(x){return(pr?'p:':'')+x.id===sel})[0]}
function detail(){var b=el('button','back','← სია'),p=find(),pr=sel.indexOf('p:')===0,o;b.onclick=function(){pick(null)};
 var gm=link('Google Maps-ზე ნახვა','https://www.google.com/maps?q='+p.lat+','+p.lng,'lk');o=[b,el('h2','',p.name)];
 if(pr){o.push(el('p','mut','მიმდებარე პროექტი'),el('div','big',price(p)),el('div','mut','ბინის ფასი 1 მ²-ზე'),dl([['K2',p.k2],['სართულები',p.floors],['სტატუსი',p.status]]));
  if(p.approx)o.push(el('p','warn','ადგილი მიახლოებითია.'));if(safe(p.url))o.push(link('პროექტის გვერდი',p.url,'go'));o.push(gm)}
 else{o.push(el('div','mut',p.district));
  if(num(p.profit))o.push(el('div','big '+cls(p),(p.profit<0?'ზარალი ':'მოგება ')+nf(Math.abs(p.profit))+' $'),el('div','mut','ამ პირობით: '+(p.terms||'უცნობია')));
  if(p.risk)o.push(el('p','warn',(p.blocked?'დაბრკოლება: ':'ყურადღება: ')+p.risk+'.'));
  o.push(dl([['ბინის ფასი',num(p.price)?nf(p.price)+' $ / მ²':''],['ნაკვეთი',p.area?nf(p.area)+' მ²':''],['K2',p.k2],['განახლდა',p.updated]]));
  if(p.note)o.push(el('p','',p.note));if(p.approx)o.push(el('p','warn','ადგილი მიახლოებითია.'));
  if(safe(p.study))o.push(link('სრული კვლევა',p.study,'go'));o.push(gm);
  if(p.codes.length)o.push(el('h3','','საკადასტრო კოდი'),el('p','codes',p.codes.join(', ')));
  var n=projs.map(function(x){return[x,dist(p,x)]}).filter(function(x){return x[1]<=1000}).sort(function(a,b){return a[1]-b[1]});
  o.push(el('h3','','პროექტები 1 კმ-ში'));if(n.length)n.forEach(function(x){o.push(row(x[0],x[1]))});else o.push(el('p','mut','1 კმ-ში პროექტი რუკაზე არ არის.'))}
 put($('det'),o)}
function pick(id,fly){sel=id;$('list').hidden=!!id;$('det').hidden=!id;if(id)detail();
 $('body').scrollTop=0;if(window.innerWidth<=760)window.scrollTo(0,id?$('top').offsetHeight:0);
 try{history.replaceState(null,'',id&&id.indexOf('p:')?'#'+id:location.pathname)}catch(e){}
 draw();if(fly&&id&&map){var p=find();if(p.box)map.fitBounds(p.box,{maxZoom:17,padding:[60,60]});else map.setView([p.lat,p.lng],17)}}
$('q').oninput=function(){if(sel)pick(null);list();draw()};$('srt').onchange=list;$('pj').onchange=draw;
$('flt').onclick=function(e){var b=e.target;if(b.tagName!=='BUTTON')return;flt=b.getAttribute('data-f');[].forEach.call(this.children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});if(sel)pick(null);list();draw()};
$('cities').onclick=function(e){var c=e.target.getAttribute('data-c');if(c&&map){c=c.split(',').map(Number);map.setView([c[0],c[1]],c[2])}};

/* მონაცემები დაშიფრულია (AES-GCM), გასაღები პაროლიდან მიიღება მხოლოდ ბრაუზერში */
function b64(s){var a=atob(s),u=new Uint8Array(a.length),i;for(i=0;i<a.length;i++)u[i]=a.charCodeAt(i);return u}
function utf(s){return new TextEncoder().encode(s)}
function open(E,pw){return crypto.subtle.importKey('raw',utf(pw),'PBKDF2',false,['deriveKey']).then(function(k){return crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(E.salt),iterations:E.iter,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt'])}).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:b64(E.iv)},k,b64(E.data))}).then(function(b){return JSON.parse(new TextDecoder().decode(b))})}
function saved(v){try{if(v===undefined)return localStorage.getItem('map-pw');if(v===null)localStorage.removeItem('map-pw');else localStorage.setItem('map-pw',v)}catch(e){}return null}
function gate(E){$('gate').hidden=false;$('pw').focus();
 $('gf').onsubmit=function(e){e.preventDefault();var pw=$('pw').value.trim();if(!pw)return;$('ent').disabled=true;$('err').textContent='';
  open(E,pw).then(function(D){saved($('rem').checked?pw:null);$('pw').value='';$('gate').hidden=true;start(D)},function(){$('err').textContent='პაროლი არასწორია.'}).then(function(){$('ent').disabled=false})}}
fetch('data.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(E){
 if(!E.data)return start(E);var s=saved();if(!s)return gate(E);
 return open(E,s).then(start,function(){saved(null);gate(E)})
}).catch(function(){put($('list'),[el('p','msg','მონაცემები ვერ ჩაიტვირთა. განაახლეთ გვერდი.')])});
})();
