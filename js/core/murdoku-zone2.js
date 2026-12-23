let N=6,idx = 0,
  D,
  E,
  names,
  rooms,
  story,
  profile = { card:newCard(),schema: 5, active: 0, games: {} };
function bind(k, saved=profile.games[k]) {
  zoomed=false;moving=-1;
  idx = k;
  D=layout(k,saved);
  E=D===CAT[k]?engines[k]:engine(D);
  N=D.rooms.length;
  names = E.people.map((a) => a.name);
  rooms = Object.values(D.labels);
  story = chapters[k].slice(6, 9);
  if(N>6&&k<5)story[2]+=[" Inès a posé ses pinceaux au premier cri. Elle réparait le vitrail brisé par la dernière tempête."," Le registre de nuit porte deux signatures de plus. Irma devait corriger le dernier placard avant que Léon ne lance la presse."," Awa classait les registres que Jun venait de relier. Émile, appelé pour la pendule arrêtée, a entendu la clef tourner."][k-2];
}
const engines = CAT.map(engine);
bind(0);
const $ = (s) => document.querySelector(s),
  root = $("main"),
  dlg = $("dialog");
let nudged = false,
  S = fresh(),
  home = true,
  started = false,
  timer,
  toastTimer,
  mark = "",
  last = performance.now(),
  drag,
  answer = [],
  busy = false;
const current = () => S.hist[S.at],
  count = () => current().p.filter(Boolean).length,
  fmt = ms=>exactTime(ms);
const btn = (a, t, c = "", extra = "") =>
    `<button data-a="${a}" class="${c}" ${extra}>${t}</button>`,
  wide = (a, t, c = "") => btn(a, t, "wide " + c),
  primary = (a, t) => wide(a, t, "primary"),
  pressed = (b) => 'aria-pressed="' + b + '"';
const nav = () =>
  "<nav>" +
  btn("files", "Affaire") +
  btn("rules", "Règles") +
  btn("settings", "Réglages") +
  "</nav>";
function msg(t) {
  if(!home&&S.phase==='play'&&!dlg.open&&$('#at96')){
    const banner=$('#at96');banner.textContent=t;clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>{if(banner.isConnected&&banner.textContent===t)updateInfo()},3000);return
  }
  let b = $("#toast");
  b.textContent = t;
  b.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (b.hidden = true), 2600);
}
function panel(title, body) {
  dlg.innerHTML =
    "<header><h2>" +
    title +
    "</h2>" +
    btn("close", "✕", "plain", 'aria-label="Fermer"') +
    "</header>" +
    body;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
function closePanel() {
  dlg.close();
}
function theme() {
  document.documentElement.className = ["large", "contrast", "motion"]
    .map((k) => (S.prefs[k] ? (k === "motion" ? "still" : k) : ""))
    .join(" ");
}
function phase(a, page = 0) {
  tick();
  if (S.phase === "guide" && S.returnTo && a !== "guide") {
    a = S.returnTo;
    page = S.returnPage;
    delete S.returnTo;
    delete S.returnPage;
  }
  S.phase = a;
  S.page = page;
  if(a==="intro"&&page===1)signature(idx);
  home = false;
  update();
}
function reveal(kind){
 S.clock.assisted=true;
 if(!S.clock.support.includes(kind))S.clock.support.push(kind);
 save()
}
function update() {
 if(!home){
  const recent=Object.values(profile.games).filter(g=>g.touch).sort((a,b)=>a.touch-b.touch);
  if(recent.at(-1)?.touch>=1e12)recent.forEach((g,i)=>g.touch=i+1);
  S.touch=1+(recent.at(-1)?.touch||0)
 }
  alignTime();
  brief = false;
  if (S.phase === "play" && S.mode !== 3) exam = "";
  started = true;
  mark = "";
  focusObject = "";
  save();
  render();
}