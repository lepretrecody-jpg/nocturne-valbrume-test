/* NOCTURNE · La minute absente — Persistance IndexedDB `nocturne-atelier-v1` (1.0.0) */
let db,
  rev = 0,
  queue = Promise.resolve(),
  blocked = "",
  backups = [],
  rawHead;
const warn = () => {
  let b = typeof document !== "undefined" ? document.querySelector("#warning") : null;
  if (!b) return;
  b.hidden = !blocked;
  b.textContent = blocked + " · Sauvegardes";
};
function openDB() {
  return new Promise((ok, no) => {
    let req = indexedDB.open("nocturne-atelier-v1", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("games");
    req.onerror = () => no(req.error);
    req.onsuccess = () => {
      db = req.result;
      ok();
    };
  });
}
function pack(s) {
  let body = JSON.stringify(checked(s)),
    hash = 5381;
  for (let i = 0; i < body.length; i++)
    hash = Math.imul(hash, 33) ^ body.charCodeAt(i);
  const copy={body,hash,date:Date.now()};
  unpack(copy);
  return copy;
}
// The same immutable serialization is seen in several consecutive transactions.
// Reuse only successful checks of the exact string and checksum. Imports, loads
// and restores still parse and validate the full record every time.
const verified99 = new Map();
function unpack(x) {
  if(typeof x?.body!=="string")throw Error("Enveloppe absente");
  let hash = 5381;
  for (let i = 0; i < x.body.length; i++)
    hash = Math.imul(hash, 33) ^ x.body.charCodeAt(i);
  if (hash !== x.hash) throw Error();
  const value=checked(JSON.parse(x.body));
  verified99.set(x.body,x.hash);
  if(verified99.size>6)verified99.delete(verified99.keys().next().value);
  return value;
}
function good(x) {
  if(typeof x?.body!=="string"||!Number.isInteger(x.hash))return false;
  if(verified99.get(x.body)===x.hash)return true;
  try {
    unpack(x);
    return true;
  } catch {
    return false;
  }
}
// Retain the last fully checked envelope for this card only. Equality of
// the whole stored record AND revision/lease is required before reuse.
let receipt99=null;
function transaction(next, recover = false, id=owner, epoch=lease) {
  return new Promise((ok, no) => {
    let tx = db.transaction("games", next ? "readwrite" : "readonly"),
      store = tx.objectStore("games"),
      guard=store.get(selectionKey),req = store.get(id),
      result,
      after;
    tx.onabort = () => no(Error("Progression non enregistrée"));
    tx.oncomplete = () => {
      if (after) {
        rev = after.rev;
        backups = after.copies;
        rawHead = JSON.stringify(after);receipt99={id,epoch,raw:rawHead};
        window.NocturneIOS?.mirrorSave(id,rawHead,{id:owner,epoch:lease});
      }
      ok(result);
    };
    req.onsuccess = () => {
      const active=selected(guard.result);
      if(active.id!==id||active.epoch!==epoch||owner!==id||lease!==epoch){no(Error("Autre onglet actif · Lecture seule"));return}
      let x = req.result ?? { rev: 0, copies: [] };
      let copies = Array.isArray(x.copies)
        ? x.copies.filter(good).slice(0, 3)
        : [];
      if (!next) {
        rawHead = JSON.stringify(x);receipt99=null;
        backups = copies;
        rev = x.rev;
        if (req.result !== undefined) {
          if (!integer(rev) || !good(x.head)) {
            blocked = "Sauvegarde endommagée";
            try { unpack(x.head) } catch(e) {
              if(knownImportErrors.includes(e.message))blocked+=" · "+e.message;
            }
            return;
          }
          result = unpack(x.head);receipt99={id,epoch,raw:rawHead};
        }
        return;
      }
      if (rev !== x.rev || rawHead !== JSON.stringify(x)) {
        no(Error("Autre onglet actif · Lecture seule"));
        return;
      }
      const validHead=!!x.head&&((receipt99?.id===id&&receipt99.epoch===epoch&&receipt99.raw===rawHead)||good(x.head));
      if (!recover && x.head && !validHead) {
        no(Error("Sauvegarde endommagée"));
        return;
      }
      if (validHead && next.body !== x.head.body) copies.unshift(x.head);
      after = {
        rev: (integer(rev) ? rev : 0) + 1,
        head: next,
        copies: copies.slice(0, 3),
      };
      try {
        // Preserve the complete envelope, even when its active profile cannot migrate.
        if (x.head && ((recover&&!validHead) || (validHead&&JSON.parse(x.head.body).schema!==5)))
          store.put(x, id + ":recovery:" + Date.now());
        store.put(after, id);
      } catch (err) {
        after = null;
        tx.abort();
        no(
          Error(
            err.name === "QuotaExceededError"
              ? "Progression non enregistrée · Espace insuffisant"
              : "Progression non enregistrée",
          ),
        );
      }
    };
  });
}
let writes13=0;
function save() {
  if(!db||blocked||switching)return;
  if(typeof available==="function"&&!available(idx))return;
  tick();const id=owner,epoch=lease;
  let snap;
  try {
    snap = pack(snapshot());
  } catch {
    blocked = "État invalide";
    warn();
    return;
  }
  writes13++;queue = queue
    .then(() => (blocked ? null : transaction(snap,false,id,epoch)))
    .catch((e) => {
      blocked = e.message;
      warn();
    }).finally(()=>{writes13--});
}
async function replace(s) {
  await queue;
  try {
    if (!db) await openDB();
    const migrated=s.card.migrated;delete s.card.migrated;
    await transaction(pack(s), true);
    blocked = "";
    warn();
    loadProfile(s);
    if (typeof syncProfileFromCard3 === 'function') syncProfileFromCard3(profile.card);
    home = false;started=true;if(migrated)migrationNotice();
    closePanel();
    render();
    sound();
  } catch (e) {
    blocked = e.message;
    warn();
  }
}

// An independent head and three recovery snapshots per local card.
// The lease changes only at profile transitions, rev at each commit.
const mainKey=CAT[0].id,selectionKey='office.selection.1';
let owner=mainKey,lease=0,switching=false;
function selected(x){return x||{id:mainKey,epoch:0}}
function readDB(key){
 return new Promise((ok,no)=>{
  const req=db.transaction('games').objectStore('games').get(key);
  req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error)
 })
}
function switchDB(id,incoming=null,erase=false){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('games','readwrite'),st=tx.objectStore('games');
  let error='Changement impossible',next,head;
  tx.onabort=()=>reject(Error(error));
  tx.oncomplete=()=>resolve({next,head});
  const check=st.get(selectionKey);
  check.onsuccess=()=>{
   const at=selected(check.result);
   if(at.id!==owner||at.epoch!==lease){error='Autre onglet actif · Lecture seule';tx.abort();return}
   const previous=st.get(owner);
   previous.onsuccess=()=>{
    if(JSON.stringify(previous.result??{rev:0,copies:[]})!==rawHead){error='Autre onglet actif · Lecture seule';tx.abort();return}
    const q=st.get(id);
    q.onsuccess=()=>{
     head=q.result;
     if(incoming){
      if(head)return tx.abort();
      head={rev:1,head:incoming,copies:[]};st.put(head,id)
     }
     if(!head||!good(head.head))return tx.abort();
     next={id,epoch:lease+1};st.put(next,selectionKey);
     if(erase)st.delete(owner)
    }
   }
  }
 })
}
async function changeCard(id,data=null,erase=false){
 if(busy||blocked)return;
 tick();if(started)save();
 switching=busy=true;
 try{
  await queue;
  if(blocked)return;
  const migrated=data?.card.migrated; if(data)delete data.card.migrated;
  const {next,head}=await switchDB(id,data?pack(data):null,erase);
  owner=next.id;lease=next.epoch;rev=head.rev;rawHead=JSON.stringify(head);
  backups=head.copies.filter(good).slice(0,3);
  loadProfile(unpack(head.head));if(typeof syncProfileFromCard3==='function')syncProfileFromCard3(profile.card);receipt99={id:owner,epoch:lease,raw:rawHead};window.NocturneIOS?.mirrorSave(owner,rawHead,{id:owner,epoch:lease});started=true;home=!migrated;if(home)coverView3="office";pending=null;
  closePanel();clearTimeout(toastTimer);$('#toast').hidden=true;
  brief=false;cancelDrag();sound();render();if(migrated)migrationNotice();
 }catch(e){if(e.message.includes('onglet')){blocked=e.message;warn()}else msg('Changement impossible. Votre carte reste active.')}
 finally{switching=busy=false;alignTime();news11()}
}
async function localCards(){
 await queue;
 const all=await new Promise((ok,no)=>{
  const result=[],q=db.transaction('games').objectStore('games').openCursor();
  q.onerror=()=>no(q.error);
  q.onsuccess=()=>{
   let item=q.result;if(!item)return ok(result);
   if((item.key===mainKey||/^card-\d+-\d+$/.test(item.key))&&good(item.value.head))result.push([item.key,unpack(item.value.head)]);
   item.continue()
  }
 });
 return all.filter(([id])=>id!==owner)
}
const cardKey=()=> 'card-'+crypto.getRandomValues(new Uint32Array(2)).join('-');

function migrationNotice(){
 const z=summary(profile);
 msg("Carte locale · "+z.total+" affaire(s) reprise(s), "+Object.keys(z.won).length+" distinction(s). Nommez votre carte au bureau.")
}

