import {readdirSync,writeFileSync} from 'node:fs';
const files=['./',...readdirSync('dist',{recursive:true,withFileTypes:true}).filter(f=>f.isFile()&&f.name!=='sw.js').map(f=>'./'+(f.parentPath+'/'+f.name).replace(/^dist\//,''))];
writeFileSync('dist/sw.js',`const C='lista-${Date.now()}',F=${JSON.stringify(files)};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lista-')&&x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});`);
