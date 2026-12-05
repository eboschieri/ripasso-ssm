/* Ripasso SSM — service worker
   - index.html: prima internet (così chi apre l'app vede subito l'ultima versione), poi la copia salvata se sei offline
   - contenuti/ (quiz e materiale condivisi): sempre da internet; se sei offline, la copia salvata sul telefono
   - il resto (icone, librerie, font): copia salvata, aggiornata in background
   Non serve più cambiare questo file a ogni aggiornamento. */
const V='ripasso-ssm-v9',MAT='ripasso-ssm-materiale',CORE=['./','./index.html','./manifest.webmanifest','./jszip.min.js','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==MAT).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function pagina(e){
  const c=await caches.open(V),req=e.request;
  const net=fetch(req).then(r=>{if(r&&r.ok)c.put(req.mode==='navigate'?'./index.html':req,r.clone());return r});
  try{return await Promise.race([net,new Promise((_,no)=>setTimeout(()=>no('lento'),4000))])}
  catch(x){e.waitUntil(net.catch(()=>{}));const hit=await c.match(req,{ignoreSearch:true})||await c.match('./index.html');if(hit)return hit;
    try{return await net}catch(y){return new Response('Sei offline',{status:504})}}
}
async function contenuto(req){
  try{const r=await fetch(req);if(r&&r.ok)return r;throw 0}
  catch(x){const hit=await caches.match(req,{ignoreSearch:true});return hit||new Response('',{status:504})}
}
async function risorsa(e){
  const c=await caches.open(V),hit=await c.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(e.request,r.clone());return r}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  return (await net)||new Response('',{status:504});
}
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url),mine=u.origin===self.location.origin;
  if(u.hostname==='api.github.com')return; // elenco dei file su GitHub: sempre fresco, mai dalla copia salvata
  if(mine&&u.pathname.includes('/contenuti/'))return e.respondWith(contenuto(req));
  if(req.mode==='navigate'||(mine&&/\/(index\.html)?$/.test(u.pathname)))return e.respondWith(pagina(e));
  e.respondWith(risorsa(e));
});
