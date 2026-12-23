/* NOCTURNE · La minute absente — Entrées tactiles, clavier et glisser-déposer (1.0.0) */
let suppress = 0,
  previous = "",
  when = 0;
let mapTouch=null;
function cancelDrag(interrupted=true) {
  if(interrupted||drag?.moved&&!dlg.open)stopMove();
  drag = null;
  document.querySelector(".hover")?.classList.remove("hover");
}
function initInputHandlers() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
document.addEventListener("pointerdown",e=>{
 mapTouch=e.target.closest(".zoomed .viewport")?{id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}:null
},true);
document.addEventListener("pointermove",e=>{
 if(mapTouch?.id===e.pointerId&&Math.hypot(e.clientX-mapTouch.x,e.clientY-mapTouch.y)>7)mapTouch.moved=true
},true);
document.addEventListener("pointercancel",()=>{if(mapTouch)mapTouch.moved=true},true);
document.addEventListener("click", (e) => {
  if(e.detail&&mapTouch?.moved&&e.target.closest(".cell"))return;
  let action = e.target.closest("button")?.dataset.a;
  if (!action || performance.now() < suppress) return;
  if (
    e.detail &&
    /^(confirm|next|remove)/.test(action) &&
    previous === action &&
    performance.now() - when < 250
  )
    return;
  previous = action;
  when = performance.now();
  tick();
  if (S.prefs.sound && ac?.state !== "running") sound();
  act(action);
});
$("#warning").onclick = storage;
document.addEventListener("keydown", (e) => {
  if(!dlg.open&&e.key==="Escape"){
    if(home&&coverView3==="profile"){act("cover3");$('[data-a="openProfile3"]')?.focus();return}
    if(moving>=0)stopMove();else if(zoomed)act("zoom");return
  }
  if (dlg.open || !e.target.matches(".cell")) return;
  let n = { ArrowUp: -N, ArrowDown: N, ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (n) {
    e.preventDefault();
    let col=[...root.querySelectorAll('.cell')].indexOf(e.target)%N;
    if((n===1&&col===N-1)||(n===-1&&!col))return;
    document
      .querySelectorAll(".cell")
      [[...document.querySelectorAll(".cell")].indexOf(e.target) + n]?.focus();
  }
});
document.addEventListener("submit", (e) => {
  if (e.target && e.target.id === "p3-form") {
    e.preventDefault();
    const inp = $("#p3-pseudo");
    if (!inp || !window.NocturneCoverProfile) return;
    const res = typeof applyUnifiedPseudo3 === "function" ? applyUnifiedPseudo3(inp.value) : window.NocturneCoverProfile.savePseudo(inp.value);
    if (!res.ok) {
      const st = $("#p3-status");
      if (st) st.textContent = res.error;
      inp.focus();
      return;
    }
    render();
    $("#p3-pseudo")?.focus();
  }
});
document.addEventListener("nocturne:profile-restored", () => {
  if (typeof syncCardFromProfile3 === "function") syncCardFromProfile3();
  if (home && (coverView3 === "cover" || coverView3 === "profile") && document.activeElement?.id !== "p3-pseudo") {
    render();
  }
});
document.addEventListener("pointerdown", (e) => {
  if (!e.isPrimary) {
    cancelDrag();
    suppress = performance.now() + 600;
    return;
  }
  let t = e.target.closest(".faces button");
  if (t && S.prefs.drag && !blocked)
    drag = {
      x: e.clientX,
      y: e.clientY,
      i: +t.dataset.a.split(":")[1],
      id: e.pointerId,
    };
});
document.addEventListener("pointermove", (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 9&&!drag.moved){
    drag.moved=true;
    if(moving!==drag.i){moving=current().p[drag.i]?drag.i:-1;render()}
  }
  if (drag.moved) {
    $(".hover")?.classList.remove("hover");
    document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest("button.cell")
      ?.classList.add("hover");
  }
});
document.addEventListener("pointerup", (e) => {
  if (drag?.moved && drag.id === e.pointerId) {
    suppress = performance.now() + 400;
    let t = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest("button.cell");
    if (t&&E.open(t.dataset.a.slice(5))&&!current().p.includes(t.dataset.a.slice(5))&&E.conflict(current().p,drag.i,t.dataset.a.slice(5))<0) {
      S.sel = drag.i;
      S.mode = 0;
      update();
      act(t.dataset.a);
    }else if(t){
      const c=t.dataset.a.slice(5);
      msg(c+" · "+(!E.open(c)?"Obstacle":reason(c,occupied(current().p,drag.i))||"Case occupée"))
    }
  }
  cancelDrag(false);
});
window.addEventListener("pointercancel", cancelDrag);
window.addEventListener("blur", cancelDrag);
}
