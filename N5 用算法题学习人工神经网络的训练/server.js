const http=require('node:http');const fs=require('node:fs');const path=require('node:path');
const ROOT=__dirname;const PORT=process.env.PORT||3456;const HOST='0.0.0.0';
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.md':'text/plain; charset=utf-8','.txt':'text/plain; charset=utf-8'};
http.createServer((req,res)=>{const url=new URL(req.url,'http://'+HOST);const raw=decodeURIComponent(url.pathname);
 const file=raw==='/'?'/index.html':raw;const full=path.join(ROOT,path.normalize(file).replace(/^(\.\.[/\\])+/,''));
 if(!full.startsWith(ROOT)){res.writeHead(403).end('forbidden');return;}
 fs.readFile(full,(err,buf)=>{if(err){res.writeHead(404,{'content-type':'text/plain; charset=utf-8'}).end('404');return;}
 res.writeHead(200,{'content-type':TYPES[path.extname(full).toLowerCase()]||'application/octet-stream','cache-control':'no-store'});res.end(buf);});
}).listen(PORT,HOST,()=>console.log('serving '+ROOT+' at http://'+HOST+':'+PORT));