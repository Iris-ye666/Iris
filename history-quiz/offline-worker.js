'use strict';
const CACHE='iris-history-drill-offline-v1';
const HOME=new URL('./',self.registration.scope);
const MARKER='<meta name="history-drill-offline" content="v1">';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
function isHome(url){const u=new URL(url);return u.origin===HOME.origin && (u.pathname===HOME.pathname||u.pathname===HOME.pathname+'index.html')}
self.addEventListener('message',e=>{
 if(e.data?.type!=='SAVE_STUDY_APP'||!e.source?.url||!isHome(e.source.url)||!e.ports[0]) return;
 const p=e.ports[0];
 e.waitUntil((async()=>{
   try {
     const r=await fetch(HOME.href,{credentials:'same-origin',cache:'no-store'});
     if(!r.ok||!r.url||!isHome(r.url)||!r.headers.get('content-type')?.includes('text/html')) throw Error('登录会话或页面不可用');
     const s=await r.text();
     if(!s.includes(MARKER)||!s.includes('id="data"'))throw Error('刷题内容未加载');
     const c=await caches.open(CACHE);
     // Cache only this authorized study page, not redirects, login pages, or credentials.
     await c.put(HOME.href,new Response(s,{headers:{'Content-Type':'text/html; charset=utf-8','Referrer-Policy':'no-referrer'}}));
     p.postMessage({ok:true});
   } catch(err) {p.postMessage({ok:false});}
 })());
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||e.request.mode!=='navigate'||!isHome(e.request.url))return;
 e.respondWith((async()=>{
   // Honor live auth/permission responses and redirects; offline fallback is only for network failure.
   try {return await fetch(e.request)} catch(err) {
     const saved=await caches.match(HOME.href,{cacheName:CACHE});
     return saved || new Response('<meta charset="utf-8"><title>还没保存离线题库</title><p>请先联网打开刷题页，再点「保存题库到本机」。</p>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
   }
 })());
});
