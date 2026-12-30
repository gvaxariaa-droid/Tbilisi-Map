// Plot map server: static files plus an API that serves the plots and keeps the owner's edits. No dependencies.
// The repo is public, so it only holds encrypted files: data.enc.json (plots) and files/*.enc (studies, photos) here,
// edits.json and the owner's own uploads (files/*.enc) on the "map-data" branch.
// Settings in Render: MAP_PASSWORD opens the data for guests (contacts are never sent to them),
// JWT_SECRET (random, kept from the old site) is mixed into the key of the contacts, so the short password alone cannot open them,
// GITHUB_TOKEN (contents: write on this repo) lets edits be saved. Without them only password viewing works.
const http=require('http'),https=require('https'),fs=require('fs'),path=require('path'),C=require('crypto');
const root=path.join(__dirname,'web'),TOKEN=(process.env.GITHUB_TOKEN||'').trim(),PW=(process.env.MAP_PASSWORD||'').trim(),SECRET=(process.env.JWT_SECRET||'').trim(),REPO=process.env.EDITS_REPO||'gvaxariaa-droid/Tbilisi-Map',BRANCH='map-data';
const API=process.env.GITHUB_API||'https://api.github.com'; // overridden only in local tests
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.txt':'text/plain; charset=utf-8','.xml':'application/xml'};
const STATUS=['int','mid','low','bad','sold','off'];

/* ---- password and encryption ---- */
const keys=new Map();
function derive(pw,salt,iter){
  const id=C.createHash('sha256').update(salt+'|'+iter+'|'+pw).digest('hex');
  if(!keys.has(id)){
    if(keys.size>50)keys.clear();
    keys.set(id,new Promise((ok,no)=>C.pbkdf2(pw,Buffer.from(salt,'base64'),iter,32,'sha256',(e,k)=>e?no(e):ok(k))));
  }
  return keys.get(id);
}
async function decrypt(E,pw){
  const k=await derive(pw,E.salt,E.iter),b=Buffer.from(E.data,'base64'),d=C.createDecipheriv('aes-256-gcm',k,Buffer.from(E.iv,'base64'));
  d.setAuthTag(b.subarray(-16));
  return JSON.parse(Buffer.concat([d.update(b.subarray(0,-16)),d.final()]).toString());
}
async function encrypt(obj,pw,salt,iter){
  const k=await derive(pw,salt,iter),iv=C.randomBytes(12),c=C.createCipheriv('aes-256-gcm',k,iv);
  const data=Buffer.concat([c.update(JSON.stringify(obj)),c.final(),c.getAuthTag()]).toString('base64');
  return{salt,iv:iv.toString('base64'),iter,data};
}
const plots=pw=>decrypt(JSON.parse(fs.readFileSync(path.join(__dirname,'data.enc.json'))),pw);
/* ---- PDFs and photos: files/<id>.enc = salt(16) + iv(12) + AES-256-GCM data + tag(16). The id never changes its content. ---- */
const FTYPE={pdf:'application/pdf',jpg:'image/jpeg',png:'image/png',webp:'image/webp'},FID=/^[a-z0-9_-]{1,80}\.(pdf|jpg|png|webp)$/,FMAX=20e6;
const recent=new Map();let recentSize=0;
function keep(id,b){recent.delete(id);recent.set(id,b);recentSize+=b.length;for(const [k,v] of recent){if(recentSize<=6e7||k===id)break;recent.delete(k);recentSize-=v.length}}
async function fileGet(id,pw){
  if(recent.has(id))return recent.get(id);
  let b=await fs.promises.readFile(path.join(__dirname,'files',id+'.enc')).catch(()=>null);
  if(!b){
    const u='/repos/'+REPO+'/contents/files/'+id+'.enc?ref='+BRANCH;let r=await gh('GET',u,null,false,true);
    if(r.code===401)r=await gh('GET',u,null,true,true);
    if(r.code!==200)throw{code:r.code===404?404:502};
    b=r.b;
  }
  const k=await derive(pw,b.subarray(0,16).toString('base64'),600000),d=C.createDecipheriv('aes-256-gcm',k,b.subarray(16,28));d.setAuthTag(b.subarray(-16));
  const o=Buffer.concat([d.update(b.subarray(28,-16)),d.final()]);if(!recent.has(id))keep(id,o);return o;
}
function kind(b){const h=b.subarray(0,12).toString('latin1');return h.startsWith('%PDF-')?'pdf':h.startsWith('\xff\xd8\xff')?'jpg':h.startsWith('\x89PNG')?'png':h.startsWith('RIFF')&&h.slice(8)==='WEBP'?'webp':null}
async function filePut(pw,b){
  const t=kind(b);if(!t)throw{code:415};
  const f=await load(),salt=f.enc?f.enc.salt:C.randomBytes(16).toString('base64'),k=await derive(pw,salt,600000),iv=C.randomBytes(12),c=C.createCipheriv('aes-256-gcm',k,iv);
  const id='u'+C.randomBytes(10).toString('hex')+'.'+t,out=Buffer.concat([Buffer.from(salt,'base64'),iv,c.update(b),c.final(),c.getAuthTag()]);
  const put=async()=>{for(let i=0;;i++){
    const r=await gh('PUT','/repos/'+REPO+'/contents/files/'+id+'.enc',{message:'Add a file',branch:BRANCH,content:out.toString('base64')});
    if(r.code===201||r.code===200)return;
    if((r.code===409||r.code===422)&&i<3)continue; // the branch moved
    throw{code:r.code===401||r.code===403||r.code===404?503:502};
  }};
  await(queue=queue.catch(()=>{}).then(put)); // one write at a time: every write moves the branch
  keep(id,b);return id;
}
function raw(q,max){return new Promise((ok,no)=>{const a=[];let n=0;q.on('data',c=>{n+=c.length;if(n>max){no({code:413});q.destroy()}else a.push(c)});q.on('end',()=>ok(Buffer.concat(a)));q.on('error',no)})}

/* ---- guests. The person decided on 2026-12-30 (14:53) that guests see everything except the contacts. GUEST_LIMITED=1 switches the closed mode on again:
   no asking price, profit or loss, terms, flat price, notes, listing link or study of a plot. Only the fields listed here leave the server. ---- */
const OPEN=['id','name','district','codes','area','k2','withp','cond','geo','lng','lat','approx','status','updated','t','hidden','added','photos','cover'],SHUT=['ask','askx','terms','profit','note','risk','contacts','isnew','seen'];
const MONEY=/[$₾€]|\d{4,}|\d[\d .,]*\s*(ათას|მილიონ|მლნ|ლარ|დოლ|k\b|m\b|mln|million|thousand|usd|gel)|ფას|მოგებ|ზარალ|price|profit|loss/i;
const FULL=process.env.GUEST_LIMITED!=='1',HIDE=['contacts','isnew','seen'],all=p=>{const o=Object.assign({},p);for(const k of HIDE)delete o[k];return o};
function openPlot(p){
  if(FULL)return all(p);
  const o={};for(const k of OPEN)if(k in p)o[k]=p[k];
  if('risk' in p){o.risk=p.risk&&MONEY.test(p.risk+' '+(p.en&&p.en.risk||''))?'':p.risk;if('blocked' in p)o.blocked=p.blocked}
  if(p.en){o.en={};for(const k of ['name','district'])if(p.en[k])o.en[k]=p.en[k];if(o.risk&&p.en.risk)o.en.risk=p.en.risk}
  if(p.pdfs)o.pdfs=p.pdfs.filter(x=>x.g==='proj');
  if(p.gone)o.gone=p.gone.filter(x=>/^[fi]:/.test(x));
  return o;
}
function openProj(p){if(FULL)return all(p);const o=Object.assign({},p);for(const k of SHUT)delete o[k];if(p.en){o.en=Object.assign({},p.en);for(const k of SHUT)delete o.en[k]}return o}
function forGuest(d,e){
  const x={};for(const id in e)x[id]=id.startsWith('proj_')?openProj(e[id]):openPlot(e[id]);
  return{full:FULL,data:{plots:d.plots.map(openPlot),projects:d.projects.map(openProj)},edits:x};
}
/* a guest opens only the PDFs that a guest sees; a signed-in browser carries a signed cookie */
async function pdfOpen(id){
  const g=forGuest(await plots(PW),await edits(await load(),PW)),has=p=>(p.pdfs||[]).some(x=>x.id===id&&(FULL||x.g!=='study'))&&!(p.gone||[]).includes('f:'+id);
  return g.data.plots.concat(g.data.projects,Object.values(g.edits)).some(has);
}
const sign=t=>C.createHmac('sha256','files|'+SECRET+'|'+PW).update(String(t)).digest('hex'),DAYS=30;
const pass=()=>{const t=Date.now()+DAYS*864e5;return'tpm='+t+'.'+sign(t)+'; Path=/f/; Max-Age='+DAYS*86400+'; HttpOnly; Secure; SameSite=Lax'};
/* the phone app opens a PDF in a window that may not have the cookie: there the link carries a one-day key */
const dayKey=()=>{const t=Date.now()+864e5;return t+'.'+sign(t)};
function member(q){
  const m=/(?:^|;\s*)tpm=(\d+)\.([0-9a-f]{64})(?:;|$)/.exec(q.headers.cookie||'')||/[?&]k=(\d+)\.([0-9a-f]{64})$/.exec(q.url);
  return!!m&&+m[1]>Date.now()&&C.timingSafeEqual(Buffer.from(m[2]),Buffer.from(sign(m[1])));
}

let fails=[];const good=new Set(),tag=pw=>C.createHash('sha256').update(pw).digest('hex');
async function login(pw){
  if(good.has(tag(pw)))return plots(pw);
  fails=fails.filter(t=>Date.now()-t<6e5);
  if(fails.length>=40)throw{code:429};
  try{const d=await plots(pw);good.add(tag(pw));return d}
  catch(e){fails.push(Date.now());throw{code:401}}
}

/* ---- edits.json on GitHub: {enc: encrypted {plotId: {status, geo, name, ...}}, priv: encrypted {plotId: contacts}} ---- */
function gh(method,url,body,anon,bin){
  return new Promise((ok,no)=>{
    const u=new URL(API+url),q=(u.protocol==='http:'?http:https).request(u,{method,timeout:body||bin?60000:15000,headers:Object.assign({'user-agent':'plot-map','accept':bin?'application/vnd.github.raw+json':'application/vnd.github+json'},TOKEN&&!anon?{authorization:'Bearer '+TOKEN}:{})},r=>{
      const a=[];r.on('data',c=>a.push(c));r.on('error',no);r.on('end',()=>{const b=Buffer.concat(a);let j={};if(!bin||r.statusCode!==200)try{j=JSON.parse(b.toString())}catch(e){}ok({code:r.statusCode,j,b})})});
    q.on('timeout',()=>q.destroy(new Error('timeout')));q.on('error',no);q.end(body&&JSON.stringify(body));
  });
}
let file=null; // {sha, enc, pub}
async function load(force){
  if(file&&!force)return file;
  const u='/repos/'+REPO+'/contents/edits.json?ref='+BRANCH;let r=await gh('GET',u);
  if(r.code===401)r=await gh('GET',u,null,true); // expired token: viewing must keep working
  if(r.code===404)return file={sha:undefined,enc:null};
  if(r.code!==200)throw{code:r.code===401?503:502};
  const j=JSON.parse(Buffer.from(r.j.content,'base64').toString());
  return file={sha:r.j.sha,enc:j.enc||null,priv:j.priv||null};
}
const edits=async(f,pw)=>f.enc?decrypt(f.enc,pw).catch(()=>{throw{code:409}}):{};
const people=async(f,pw)=>f.priv?decrypt(f.priv,pw+'|'+SECRET).catch(()=>{throw{code:409}}):{};
let queue=Promise.resolve();
function save(pw,id,patch){
  const run=async()=>{
    for(let i=0;;i++){
      const f=await load(i>0),pub=await edits(f,pw),all=await people(f,pw),e=Object.assign({},pub[id],patch,Object.keys(patch).join()==='seen'?{}:{t:new Date().toISOString()});
      if('contacts' in patch){if(patch.contacts)all[id]=patch.contacts;else delete all[id]}
      delete e.contacts;Object.keys(e).forEach(k=>{if(e[k]===null)delete e[k]});pub[id]=e;
      const salt=x=>x?x.salt:C.randomBytes(16).toString('base64');
      const enc=await encrypt(pub,pw,salt(f.enc),600000),priv='contacts' in patch?await encrypt(all,pw+'|'+SECRET,salt(f.priv),600000):f.priv;
      const r=await gh('PUT','/repos/'+REPO+'/contents/edits.json',{message:'Update map edits',branch:BRANCH,sha:f.sha,content:Buffer.from(JSON.stringify({enc,priv})).toString('base64')});
      if(r.code===200||r.code===201){file={sha:r.j.content.sha,enc,priv};return{edits:pub,contacts:all}}
      if((r.code===409||r.code===422)&&i<3)continue;
      file=null;throw{code:r.code===401||r.code===403||r.code===404?503:502};
    }
  };
  return queue=queue.catch(()=>{}).then(run);
}
const str=(s,n)=>typeof s==='string'?s.trim().slice(0,n):'';
const DAY=/^\d{4}-\d\d-\d\d$/,web=u=>typeof u==='string'&&/^https:\/\/[^\s"'<>]{3,500}$/.test(u);
const LISTS={ // the owner's additions; ours come from data.enc.json and are shown together
  pdfs:x=>FID.test(x.id)&&/pdf$/.test(x.id)&&{id:x.id,n:str(x.n,120),g:x.g==='proj'?'proj':'study'},
  photos:x=>typeof x==='string'&&(FID.test(x)&&!/pdf$/.test(x)||web(x))&&x,
  hist:x=>DAY.test(x.d)&&num(x.p)&&{p:x.p,to:num(x.to)?x.to:null,d:x.d},
  plans:x=>({k:str(x.k,40),n:str(x.n,80),a:num(x.a)?x.a:null,p:num(x.p)?x.p:null,u:typeof x.u==='string'&&(FID.test(x.u)||web(x.u))?x.u:null}),
  gone:x=>str(x,600),
  codes:x=>str(x,40)
};
const num=v=>typeof v==='number'&&isFinite(v)&&Math.abs(v)<1e11;
function clean(b,proj){
  const o={};
  for(const k in LISTS)if(k in b){
    if(b[k]===null){o[k]=null;continue}
    if(!Array.isArray(b[k])||b[k].length>400)throw{code:400};
    o[k]=b[k].map(x=>x&&LISTS[k](x)).filter(Boolean);
    if(o[k].length!==b[k].length)throw{code:400};
  }
  if(proj){
    for(const [k,n] of [['status',160],['address',160],['company',120],['phone',60],['done',60],['floors',60],['priceText',60]])if(k in b){if(b[k]!==null&&typeof b[k]!=='string')throw{code:400};o[k]=b[k]===null?null:str(b[k],n)}
    for(const [k,lo,hi] of [['lng',39,47],['lat',40.5,44]])if(k in b){if(!num(b[k])||b[k]<lo||b[k]>hi)throw{code:400};o[k]=b[k]}
  }
  for(const k of ['site','url','listing','cover'])if(k in b){if(b[k]&&!web(b[k])&&!(k==='cover'&&FID.test(b[k])))throw{code:400};o[k]=b[k]||(b[k]===null?null:'')}
  if('withp' in b){if(![null,true,false].includes(b.withp))throw{code:400};o.withp=b.withp}
  if('cond' in b){if(b.cond!==null&&!['','free','house','houses','project','slope','block','empty'].includes(b.cond))throw{code:400};o.cond=b.cond}
  if('status' in b&&!proj){if(b.status!==null&&!STATUS.includes(b.status))throw{code:400};o.status=b.status}
  if('geo' in b){
    if(b.geo!==null){
      const ok=Array.isArray(b.geo)&&b.geo.length>0&&b.geo.length<=60&&b.geo.every(r=>Array.isArray(r)&&r.length>=4&&r.length<=2000&&r.every(p=>Array.isArray(p)&&p.length===2&&p[0]>39&&p[0]<47&&p[1]>40.5&&p[1]<44));
      if(!ok)throw{code:400};
    }
    o.geo=b.geo;
  }
  if('contacts' in b){
    if(!SECRET)throw{code:502};
    if(!Array.isArray(b.contacts)||b.contacts.length>20)throw{code:400};
    o.contacts=b.contacts.map(c=>({name:str(c.name,120),phone:str(c.phone,40),role:c.role==='agent'?'agent':'owner'})).filter(c=>c.name||c.phone);
    if(!o.contacts.length)o.contacts=null;
  }
  for(const [k,n] of [['name',120],['district',60],['k2',60],['askx',160],['terms',300],['note',1000],['risk',300]])if(k in b){if(b[k]!==null&&typeof b[k]!=='string')throw{code:400};o[k]=b[k]===null?null:str(b[k],n)}
  for(const k of ['area','ask','price','profit'])if(k in b){if(b[k]!==null&&b[k]!==''&&!(typeof b[k]==='number'&&isFinite(b[k])&&Math.abs(b[k])<1e11))throw{code:400};o[k]=b[k]}
  if('hidden' in b)o.hidden=b.hidden===true?true:null;
  if('added' in b)o.added=true;
  if('seen' in b)o.seen=true;
  if(!Object.keys(o).length)throw{code:400};
  return o;
}

/* ---- http ---- */
function json(r,code,o){r.writeHead(code,{'content-type':'application/json','cache-control':'no-store'});r.end(JSON.stringify(o))}
function body(q){return new Promise((ok,no)=>{let s='';q.setEncoding('utf8');q.on('data',c=>{s+=c;if(s.length>4e5){no({code:413});q.destroy()}});q.on('end',()=>{try{ok(JSON.parse(s))}catch(e){no({code:400})}});q.on('error',no)})}
async function api(u,q,r){
  try{
    if(u==='/api/health')return json(r,200,{ok:true,saving:!!TOKEN,guests:!!PW});
    if(u==='/api/data'&&q.method==='GET'){
      if(!PW)throw{code:503};
      return json(r,200,forGuest(await plots(PW),await edits(await load(),PW)));
    }
    if(u==='/api/logout'&&q.method==='POST'){r.setHeader('set-cookie','tpm=; Path=/f/; Max-Age=0; HttpOnly; Secure; SameSite=Lax');return json(r,200,{})}
    if(u==='/api/upload'&&q.method==='POST'){
      let pw='';try{pw=str(decodeURIComponent(q.headers['x-key']||''),200)}catch(e){}
      await login(pw);if(!TOKEN)throw{code:503};
      return json(r,200,{id:await filePut(pw,await raw(q,FMAX))});
    }
    if(q.method!=='POST'||(u!=='/api/login'&&u!=='/api/edit'))return json(r,404,{});
    const b=await body(q),pw=str(b.password,200),data=await login(pw);
    if(u==='/api/login'){const f=await load(true);if(PW&&pw===PW)r.setHeader('set-cookie',pass());return json(r,200,{fk:PW&&pw===PW?dayKey():'',saving:!!TOKEN,data,edits:await edits(f,pw),contacts:await people(f,pw)})}
    if(!TOKEN)throw{code:503};
    if(!/^[a-z0-9_-]{1,80}$/.test(b.id||'')||b.id==='__proto__')throw{code:400};
    return json(r,200,await save(pw,b.id,clean(b.patch||{},b.id.startsWith('proj_'))));
  }catch(e){if(!e.code||typeof e.code!=='number')console.error(e.message||e);json(r,typeof e.code==='number'?e.code:502,{})}
}
async function sendFile(id,q,r){
  try{
    if(!FID.test(id))throw{code:404};
    if(!PW)throw{code:503};
    const pdf=/pdf$/.test(id);
    if(pdf&&!member(q)&&!await pdfOpen(id))throw{code:403};
    const b=await fileGet(id,PW);
    r.writeHead(200,{'content-type':FTYPE[id.split('.').pop()],'content-length':b.length,'content-disposition':'inline; filename="'+id+'"','cache-control':pdf?'private, no-store':'private, max-age=604800','x-content-type-options':'nosniff','referrer-policy':'no-referrer','x-robots-tag':'noindex'});r.end(b);
  }catch(e){if(typeof e.code!=='number')console.error(e.message||e);r.writeHead(typeof e.code==='number'?e.code:502,{'content-type':'text/plain'});r.end('File is not available')}
}
http.createServer((q,r)=>{
  const u=q.url.split('?')[0];
  if(u.startsWith('/api/'))return api(u,q,r);
  if(u.startsWith('/f/'))return sendFile(u.slice(3),q,r);
  const name=u==='/'?'index.html':path.basename(u),t=types[path.extname(name)];
  if(!t){r.writeHead(404);return r.end()}
  fs.readFile(path.join(root,name),(e,b)=>{if(e){r.writeHead(404);return r.end()}
    r.writeHead(200,{'content-type':t,'cache-control':'no-cache','x-content-type-options':'nosniff','x-frame-options':'DENY','x-robots-tag':'noindex, nofollow'});r.end(b)});
}).listen(process.env.PORT||8080,'0.0.0.0',()=>{if(PW)login(PW).then(()=>load()).then(f=>edits(f,PW)).catch(()=>{})}); // prepares the keys, so the first visit is fast
