/* NOCTURNE · La minute absente — Cycle de vie mobile, horloge et amorçage hors ligne (1.0.0) */
// Active les retours tactiles par défaut pour un profil neuf (les profils enregistrés conservent leur réglage).
if (typeof S !== "undefined" && S && S.prefs && !started) {
  S.prefs.vibe = true;
}
// A foreground interval belongs to its original game, even during a route change.
let running=null;
function tick(now=performance.now()){
 if(running){
  const elapsed=now-last;
  if(elapsed<0||!Number.isFinite(elapsed)||Math.abs(Date.now()-wall-elapsed)>4000)running.clock.reliable=false;
  running.ms+=Math.max(0,Math.floor(now)-Math.floor(last));
 }
 last=now;wall=Date.now();
}
let wall=Date.now();
function alignTime(){
 tick();
 if(running)running.clock.open=false;
 running=!document.hidden&&!home&&!switching&&S.phase==="play"?S:null;
 if(running){running.clock.first??=running.run;running.clock.open=true}
}
function suspendClock(){
 tick();if(running)running.clock.open=false;running=null;
 if(started&&!busy)save()
}
let __lifecycleBound11 = false;
function initLifecycle() {
  if (__lifecycleBound11 || typeof document === 'undefined' || typeof window === 'undefined') return;
  __lifecycleBound11 = true;
window.addEventListener('pageshow',()=>{schedule98();if(typeof profile!=='undefined'&&profile)refresh98()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){refresh98();schedule98()}});
setInterval(tick,1000);
setInterval(()=>{if(running&&!busy)save()},15000);
document.addEventListener("visibilitychange",()=>{
 cancelDrag();
 if(document.hidden){clearTimeout(timer);suspendClock()}
 else {alignTime();if(!home&&S.phase==="intro")render()}
 if(ac)sound()
});
window.addEventListener("pagehide",()=>{audioSleep=true;sound();suspendClock()});
window.addEventListener("pageshow",()=>{audioSleep=false;if(ac)sound();if(started)alignTime()});
window.NocturneIOS?.registerLifecycle({
 onPause:()=>{cancelDrag();clearTimeout(timer);audioSleep=true;sound();suspendClock()},
 onResume:()=>{audioSleep=false;if(ac&&S.prefs.sound&&ac.state!=="running")ac.resume().catch(()=>{});if(ac)sound();if(started)alignTime();if(typeof profile!=="undefined"&&profile){refresh98();schedule98()}}
});
matchMedia("(max-height:635px) and (orientation:portrait)").addEventListener(
  "change",
  () => {
    if (!home && S.phase === "play") render();
  },
);
}
function bootApp() {
  return (async()=>{
 try{
  await openDB();
  const active=selected(await readDB(selectionKey));owner=active.id;lease=active.epoch;
  let data=await transaction();
  if(!data&&!blocked&&window.NocturneIOS?.isNative){
   const mirror=await window.NocturneIOS.mirrorRestore(owner);
   if(mirror&&mirror.head&&good(mirror.head)){
    if(mirror.selection&&typeof mirror.selection.id==="string"){
     owner=mirror.selection.id;lease=Number.isInteger(mirror.selection.epoch)?mirror.selection.epoch:0;
    }
    const cleanCopies=Array.isArray(mirror.copies)?mirror.copies.filter(good).slice(0,3):[];
    await new Promise((ok,no)=>{
     const tx=db.transaction("games","readwrite"),st=tx.objectStore("games");
     st.put({id:owner,epoch:lease},selectionKey);
     st.put({rev:Number.isInteger(mirror.rev)?mirror.rev:1,head:mirror.head,copies:cleanCopies},owner);
     tx.oncomplete=ok;tx.onabort=()=>no(tx.error);tx.onerror=()=>no(tx.error);
    });
    data=await transaction();
   }
  }
  if(data){
   loadProfile(data);started=true;
   if(typeof syncProfileFromCard3==='function')syncProfileFromCard3(profile.card);
   if(profile.card.migrated){
    delete profile.card.migrated;home=false;
    migrationNotice();
    save()
   }
  } else {
   if (typeof S !== 'undefined' && S && S.prefs) S.prefs.vibe = true;
   if (typeof syncCardFromProfile3==='function') syncCardFromProfile3();
  }
 }catch(e){blocked=e.message.includes("onglet")?e.message:"Progression non enregistrée"}
 warn();render();
 if (typeof maybeStartOnboarding16 === 'function') maybeStartOnboarding16();
  const isCapNative = Boolean(
    (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform()) ||
    window.NocturneIOS?.isNative
  );
  if (isCapNative) {
    if (window.NocturneIOS?.disableServiceWorker) {
      window.NocturneIOS.disableServiceWorker();
    } else if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => {});
    }
    offline = "Application hors ligne intégrée";
    if ($("#offline")) $("#offline").textContent = offline;
  } else if (
    document.querySelector("link[rel=manifest]") &&
    location.protocol !== "file:" &&
    "serviceWorker" in navigator
  )
    navigator.serviceWorker
      .register("./sw.js",{updateViaCache:"none"})
      .then(async (reg) => {
        await navigator.serviceWorker.ready;
        const status=async()=>{
          if(reg.waiting){
            await queue;
            offline=blocked?"Sauvegarde à vérifier avant la mise à jour":"Mise à jour prête · fermer tous les onglets après sauvegarde"
          }else if(!reg.installing)offline="Disponible hors ligne";
          if($("#offline"))$("#offline").textContent=offline;
        };
        const observe=()=>{
          let w=reg.installing;
          if(w)w.addEventListener("statechange",()=>{if(["installed","activated","redundant"].includes(w.state))status()});
        };
        reg.addEventListener("updatefound",observe);observe();
        let channel=new MessageChannel();
        channel.port1.onmessage=e=>{if(e.data===true)status()};
        (await navigator.serviceWorker.ready).active?.postMessage("check-cache",[channel.port2])
      })
      .catch(() => msg("Cache hors ligne indisponible"));
})();
}
