/* NOCTURNE · La minute absente — Service Worker Web/PWA (Version 1.0.0)
 * Usage strictement Web/PWA : jamais enregistré (et désenregistré) en contexte natif Capacitor iOS.
 */
const root=new URL(self.registration.scope);
const prefix="nocturne-valbrume-"+encodeURIComponent(root.pathname)+":";
const key=prefix+"v100j21a4d7";
const files = [
  "./",
  "./index.html",
  "./css/ios-webkit.css",
  "./css/cover-profile.css",
  "./css/jalon7-polish.css",
  "./css/ram-lazy.css",
  "./js/shell-ios/ios-bridge.js",
  "./js/shell-ios/storage-local.js",
  "./js/core/daily-core.js",
  "./js/ui/daily-ui.js",
  "./js/ui/cover-profile.js",
  "./js/ui/game-feel.js",
  "./js/shell-ios/ram-guard.js",
  "./js/core/murdoku-zone1.js",
  "./js/shell-ios/storage-idb.js",
  "./js/ui/audio-engine.js",
  "./js/core/murdoku-zone2.js",
  "./js/ui/renderer-screen.js",
  "./js/core/murdoku-zone3.js",
  "./js/ui/office-views.js",
  "./js/ui/modes-views.js",
  "./js/ui/valbrume-map.js",
  "./js/ui/jalon16-enhancements.js",
  "./js/ui/jalon18-difficulty.js",
  "./js/ui/actions-controller.js",
  "./js/ui/jalon20-topchrono.js",
  "./js/ui/input-handlers.js",
  "./js/shell-ios/lifecycle.js",
  "./js/data/catalog-accessor.js",
  "./js/core/engine-facade.js",
  "./js/bootstrap.js",
  "./manifest.webmanifest",
  "./icon192.png",
  "./icon512.png",
  "./pluie17.webp","./medaillons.webp","./nuit.webp","./visages.webp","./rives.webp","./ligne.webp","./tram.webp","./hauts.webp","./courrier.webp","./libre.webp","./marees.webp","./office.webp","./medals.webp","./cards.webp","./dock.webp","./coast.webp","./new.webp",
  "./atelier.webp",
  "./sols.webp", "./rivages.webp",
  "./locals.webp",
  "./scenes.webp",
  "./portraits.webp",
];
self.oninstall = (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(key);
      try {
        await cache.addAll(
          files.map((f) => new Request(f, { cache: "reload" })),
        );
        const doc=await cache.match(new URL("index.html",root).href);
        if(!doc?.headers.get("content-type")?.includes("text/html")||!(await doc.text()).includes("NOCTURNE 1.0.0"))throw Error("Version incomplète");
      } catch (error) {
        await caches.delete(key);
        throw error;
      }
    })(),
  );
self.onactivate = (e) =>
  e.waitUntil(
    (async () => {
      for (let k of await caches.keys())
        if ((k.startsWith(prefix)||(/^nocturne-valbrume-[a-f0-9]{12}$/.test(k)&&await (await caches.open(k)).match(root.href))) && k !== key)
          await caches.delete(k);
      await clients.claim();
    })(),
  );
self.onmessage = (e) => {
  if (e.data === "check-cache" && e.ports[0])
    e.waitUntil(
      (async () => {
        const cache = await caches.open(key);
        const ok = (await Promise.all(files.map((f) => cache.match(f)))).every(
          (r) => r?.ok,
        );
        e.ports[0].postMessage(ok);
      })(),
    );
};
self.onfetch = event => {
 const q=event.request,u=new URL(q.url);
 if(q.method!=="GET"||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 const documentRoute=q.mode==="navigate"&&(u.pathname===root.pathname||u.pathname===root.pathname+"index.html");
 event.respondWith((async()=>{
  const cache=await caches.open(key);
  const hit=await cache.match(q);
  if(hit)return hit;
  if(documentRoute){
   const page=await cache.match(new URL("index.html",root).href);
   if(page?.ok&&page.headers.get("content-type")?.includes("text/html"))return page
  }
  return fetch(q)
 })())
};
