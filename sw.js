// есть сеть — сразу свежая страница; нет сети или она дольше 2,5 с — из памяти телефона
const C='treker-7ed0d21842',F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('treker-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
const page=async()=>{
  const c=await caches.open(C),old=await c.match('./'),net=fetch('./',{cache:'no-cache'}).then(async r=>{if(!r.ok)throw r.status;await c.put('./',r.clone());return r});
  return old?Promise.race([net.catch(()=>old.clone()),new Promise(r=>setTimeout(()=>r(old.clone()),2500))]):net};
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(e.request.mode==='navigate'?page():caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
