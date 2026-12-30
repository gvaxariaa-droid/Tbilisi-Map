// Plot map server: static files plus an API that serves the plots and keeps the owner's edits. No dependencies.
// The repo is public, so it only holds encrypted files: data.enc.json (plots) here, edits.json on the "map-data" branch.
// Settings in Render: MAP_PASSWORD opens the data for guests (contacts are never sent to them),
// JWT_SECRET (random, kept from the old site) is mixed into the key of the contacts, so the short password alone cannot open them,
// GITHUB_TOKEN (contents: write on this repo) lets edits be saved. Without them only password viewing works.
const http=require('http'),https=require('https'),fs=require('fs'),path=require('path'),C=require('crypto');
const root=path.join(__dirname,'web'),TOKEN=(process.env.GITHUB_TOKEN||'').trim(),PW=(process.env.MAP_PASSWORD||'').trim(),SECRET=(process.env.JWT_SECRET||'').trim(),REPO=process.env.EDITS_REPO||'gvaxariaa-droid/Tbilisi-Map',BRANCH='map-data';
const API=process.env.GITHUB_API||'https://api.github.com'; // overridden only in local tests
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json'};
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
let fails=[];const good=new Set(),tag=pw=>C.createHash('sha256').update(pw).digest('hex');
async function login(pw){
  if(good.has(tag(pw)))return plots(pw);
  fails=fails.filter(t=>Date.now()-t<6e5);
  if(fails.length>=40)throw{code:429};
  try{const d=await plots(pw);good.add(tag(pw));return d}
  catch(e){fails.push(Date.now());throw{code:401}}
}

/* ---- edits.json on GitHub: {enc: encrypted {plotId: {status, geo, name, ...}}, priv: encrypted {plotId: contacts}} ---- */
function gh(method,url,body,anon){
  return new Promise((ok,no)=>{
    const u=new URL(API+url),q=(u.protocol==='http:'?http:https).request(u,{method,timeout:15000,headers:Object.assign({'user-agent':'plot-map','accept':'application/vnd.github+json'},TOKEN&&!anon?{authorization:'Bearer '+TOKEN}:{})},r=>{
      let s='';r.setEncoding('utf8');r.on('data',c=>s+=c);r.on('end',()=>{let j={};try{j=JSON.parse(s)}catch(e){}ok({code:r.statusCode,j})})});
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
      const f=await load(i>0),pub=await edits(f,pw),all=await people(f,pw),e=Object.assign({},pub[id],patch,{t:new Date().toISOString()});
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
function clean(b){
  const o={};
  if('status' in b){if(b.status!==null&&!STATUS.includes(b.status))throw{code:400};o.status=b.status}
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
  for(const [k,n] of [['name',120],['district',60],['k2',60],['terms',300],['note',1000],['risk',300]])if(k in b){if(b[k]!==null&&typeof b[k]!=='string')throw{code:400};o[k]=b[k]===null?null:str(b[k],n)}
  for(const k of ['area','ask','price','profit'])if(k in b){if(b[k]!==null&&b[k]!==''&&!(typeof b[k]==='number'&&isFinite(b[k])&&Math.abs(b[k])<1e11))throw{code:400};o[k]=b[k]}
  if('hidden' in b)o.hidden=b.hidden===true?true:null;
  if('added' in b)o.added=true;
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
      return json(r,200,{data:await plots(PW),edits:await edits(await load(),PW)});
    }
    if(q.method!=='POST'||(u!=='/api/login'&&u!=='/api/edit'))return json(r,404,{});
    const b=await body(q),pw=str(b.password,200),data=await login(pw);
    if(u==='/api/login'){const f=await load(true);return json(r,200,{saving:!!TOKEN,data,edits:await edits(f,pw),contacts:await people(f,pw)})}
    if(!TOKEN)throw{code:503};
    if(!/^[a-z0-9_-]{1,40}$/.test(b.id||'')||b.id==='__proto__')throw{code:400};
    return json(r,200,await save(pw,b.id,clean(b.patch||{})));
  }catch(e){if(!e.code||typeof e.code!=='number')console.error(e.message||e);json(r,typeof e.code==='number'?e.code:502,{})}
}
http.createServer((q,r)=>{
  const u=q.url.split('?')[0];
  if(u.startsWith('/api/'))return api(u,q,r);
  const name=u==='/'?'index.html':path.basename(u),t=types[path.extname(name)];
  if(!t){r.writeHead(404);return r.end()}
  fs.readFile(path.join(root,name),(e,b)=>{if(e){r.writeHead(404);return r.end()}
    r.writeHead(200,{'content-type':t,'cache-control':'no-cache','x-content-type-options':'nosniff','x-frame-options':'DENY'});r.end(b)});
}).listen(process.env.PORT||8080,'0.0.0.0',()=>{if(PW)login(PW).then(()=>load()).then(f=>edits(f,PW)).catch(()=>{})}); // prepares the keys, so the first visit is fast
