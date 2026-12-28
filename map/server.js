// Static server for the plot map. No database and no dependencies.
const http=require('http'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'web');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json'};
http.createServer((q,r)=>{
  const u=q.url.split('?')[0];
  if(u==='/api/health'){r.writeHead(200,{'content-type':'application/json'});return r.end('{"ok":true}')}
  const name=u==='/'?'index.html':path.basename(u),t=types[path.extname(name)];
  if(!t){r.writeHead(404);return r.end()}
  fs.readFile(path.join(root,name),(e,b)=>{if(e){r.writeHead(404);return r.end()}
    r.writeHead(200,{'content-type':t,'cache-control':'no-cache','x-content-type-options':'nosniff','x-frame-options':'DENY'});r.end(b)});
}).listen(process.env.PORT||8080,'0.0.0.0');
