/* NOCTURNE · La minute absente — Micro-interactions & retours haptiques (1.0.0)
 *
 * Module 100 % autonome et débrayable, isolé du moteur Murdoku :
 * - Écouteurs délégués passifs pour l'impulsion tactile et le centrage clavier mobile.
 * - MutationObserver léger sur <main>, <dialog> et #toast pour les micro-transitions.
 * - Retours haptiques via window.NocturneIOS.haptic() (ou navigator.vibrate) avec dédoublonnage.
 * - Respect strict de .still et prefers-reduced-motion.
 */
(function (global) {
  'use strict';

  const doc = global.document;
  if (!doc) return;

  const PRESS_SELECTOR =
    'button.primary, .faces button, .tools button, .cover3 button, .profile3 button, .office button, header button';
  const LIGHT_ACTIONS =
    /^(pick:|mode:|scope:|enterHub3|openProfile3|cover3|setBadge3:|setFace3:|profileTab3:|toggleSound14|coverRules15|openOnboarding16|onboardStep16:|onboardSkip16|onboardFinish16|dailyStart3|dailyChallenge3|dailyCopySummary3|identity|roster|cabinet|ledger|post98|tides|ville|zoom|clear|hint:|settings|storage|campaign|watch|free|archive|files|fair)/;
  const SEAL_ACTIONS = /^(accuse|confirm|resetProfile3Confirm)$/;
  const ENGINE_HAPTIC_ACTIONS = /^(cell:|undo|redo|remove)$/;

  let enabled = false;
  let mainObserver = null;
  let dialogObserver = null;
  let toastObserver = null;
  let lastView = '';
  let lastLightAt = 0;
  let lastSealAt = 0;
  let activePressEl = null;
  let pressTimer = 0;

  function isReducedMotion() {
    try {
      if (doc.documentElement && doc.documentElement.classList.contains('still')) return true;
      if (doc.body && doc.body.classList.contains('still')) return true;
      if (typeof global.matchMedia === 'function' && global.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return true;
      }
    } catch (_) {
      return false;
    }
    return false;
  }

  function isHapticAllowed() {
    try {
      if (global.NocturneCore && typeof global.NocturneCore.getContext === 'function') {
        const ctx = global.NocturneCore.getContext();
        if (ctx && ctx.S && ctx.S.prefs && typeof ctx.S.prefs.vibe === 'boolean') {
          return ctx.S.prefs.vibe;
        }
      }
    } catch (_) {}
    return true;
  }

  function triggerHaptic(kind) {
    if (!enabled || !isHapticAllowed()) return;
    const now = Date.now();
    const isSeal = kind === 'seal';
    if (isSeal) {
      if (now - lastSealAt < 480) return;
      lastSealAt = now;
    } else {
      if (now - lastLightAt < 90) return;
      lastLightAt = now;
    }
    try {
      const bridge = global.NocturneIOS;
      if (bridge && typeof bridge.haptic === 'function') {
        bridge.haptic(isSeal ? 'seal' : 'light');
        return;
      }
      if (global.navigator && typeof global.navigator.vibrate === 'function') {
        global.navigator.vibrate(isSeal ? 18 : 7);
      }
    } catch (_) {
      // Silencieux si les vibrations sont indisponibles.
    }
  }

  function pulseClass(el, cls, durationMs) {
    if (!el || isReducedMotion()) return;
    try {
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
      global.setTimeout(() => {
        el.classList.remove(cls);
      }, durationMs);
    } catch (_) {
      // Ignorer si le nœud a été détaché.
    }
  }

  function clearPress() {
    if (pressTimer) {
      global.clearTimeout(pressTimer);
      pressTimer = 0;
    }
    if (activePressEl) {
      activePressEl.classList.remove('gf-press');
      activePressEl = null;
    }
  }

  function onPointerDown(e) {
    if (!enabled || (typeof e.isPrimary === 'boolean' && !e.isPrimary)) return;
    if (isReducedMotion()) return;
    const btn = e.target && e.target.closest ? e.target.closest(PRESS_SELECTOR) : null;
    if (!btn || btn.disabled) return;
    clearPress();
    activePressEl = btn;
    btn.classList.add('gf-press');
    pressTimer = global.setTimeout(clearPress, 180);
  }

  function onClick(e) {
    if (!enabled) return;
    const btn = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!btn || btn.disabled) return;
    const action = btn.dataset ? btn.dataset.a || '' : '';
    if (action) {
      if (ENGINE_HAPTIC_ACTIONS.test(action)) return;
      if (SEAL_ACTIONS.test(action)) {
        triggerHaptic('seal');
      } else if (LIGHT_ACTIONS.test(action)) {
        triggerHaptic('light');
      }
      return;
    }
    if (btn.type === 'submit' && btn.closest && btn.closest('#p3-form')) {
      triggerHaptic('light');
    }
  }

  function onFocusIn(e) {
    if (!enabled) return;
    const target = e.target;
    if (!target || target.id !== 'p3-pseudo') return;
    global.setTimeout(() => {
      try {
        if (doc.activeElement !== target) return;
        const form = target.closest('.profile3-form') || target;
        if (typeof form.scrollIntoView === 'function') {
          form.scrollIntoView({
            block: 'center',
            behavior: isReducedMotion() ? 'auto' : 'smooth',
          });
        }
      } catch (_) {
        // Ignorer si scrollIntoView échoue dans un contexte réduit.
      }
    }, 180);
  }

  function detectView(mainEl) {
    if (!mainEl) return '';
    if (mainEl.querySelector('.cover3')) return 'cover';
    if (mainEl.querySelector('.profile3')) return 'profile';
    if (mainEl.querySelector('.office')) return 'office';
    if (mainEl.querySelector('.game')) return 'game';
    if (mainEl.querySelector('.screen')) return 'screen';
    return '';
  }

  function handleMainMutations(mutations, mainEl) {
    if (!enabled) return;
    const currentView = detectView(mainEl);
    if (currentView && currentView !== lastView) {
      const prevView = lastView;
      lastView = currentView;
      if (prevView && (currentView === 'cover' || currentView === 'profile' || currentView === 'office')) {
        const viewRoot = mainEl.firstElementChild;
        if (viewRoot) pulseClass(viewRoot, 'gf-view-in', 240);
      }
    }

    for (let i = 0; i < mutations.length; i++) {
      const m = mutations[i];
      if (m.type === 'attributes' && m.attributeName === 'class') {
        const target = m.target;
        if (
          target &&
          target.matches &&
          target.matches('.faces button.done') &&
          !(m.oldValue && /\bdone\b/.test(m.oldValue))
        ) {
          pulseClass(target, 'gf-done-pop', 280);
          triggerHaptic('light');
        }
      } else if (m.type === 'childList' && m.addedNodes && m.addedNodes.length) {
        const parent = m.target;
        if (parent && parent.matches && parent.matches('.grid .cell')) {
          for (let j = 0; j < m.addedNodes.length; j++) {
            const n = m.addedNodes[j];
            if (n.nodeType === 1 && n.matches && n.matches('.portrait, strong, b')) {
              pulseClass(parent, 'gf-pawn-pop', 250);
              break;
            }
          }
        }
        for (let j = 0; j < m.addedNodes.length; j++) {
          const n = m.addedNodes[j];
          if (n.nodeType !== 1) continue;
          const seal =
            n.matches && n.matches('.caseClosed')
              ? n
              : n.querySelector
                ? n.querySelector('.caseClosed')
                : null;
          if (seal) {
            pulseClass(seal, 'gf-seal-glow', 280);
            triggerHaptic('seal');
            break;
          }
        }
      }
    }
  }

  function bindObservers() {
    if (typeof global.MutationObserver !== 'function') return;
    const mainEl = doc.querySelector('main');
    const dialogEl = doc.querySelector('dialog');
    const toastEl = doc.getElementById('toast');

    if (mainEl) {
      lastView = detectView(mainEl);
      mainObserver = new global.MutationObserver((mutations) => {
        handleMainMutations(mutations, mainEl);
      });
      mainObserver.observe(mainEl, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeOldValue: true,
        attributeFilter: ['class'],
      });
    }

    if (dialogEl) {
      dialogObserver = new global.MutationObserver((mutations) => {
        if (!enabled) return;
        for (let i = 0; i < mutations.length; i++) {
          if (mutations[i].attributeName === 'open' && dialogEl.hasAttribute('open')) {
            pulseClass(dialogEl, 'gf-dialog-in', 240);
            const seal = dialogEl.querySelector('.caseClosed');
            if (seal) {
              pulseClass(seal, 'gf-seal-glow', 280);
              triggerHaptic('seal');
            }
            break;
          }
        }
      });
      dialogObserver.observe(dialogEl, { attributes: true, attributeFilter: ['open'] });
    }

    if (toastEl) {
      toastObserver = new global.MutationObserver((mutations) => {
        if (!enabled) return;
        for (let i = 0; i < mutations.length; i++) {
          if (mutations[i].attributeName === 'hidden' && !toastEl.hidden) {
            pulseClass(toastEl, 'gf-toast-in', 240);
            break;
          }
        }
      });
      toastObserver.observe(toastEl, { attributes: true, attributeFilter: ['hidden'] });
    }
  }

  function disconnectObservers() {
    if (mainObserver) {
      mainObserver.disconnect();
      mainObserver = null;
    }
    if (dialogObserver) {
      dialogObserver.disconnect();
      dialogObserver = null;
    }
    if (toastObserver) {
      toastObserver.disconnect();
      toastObserver = null;
    }
  }

  function enable() {
    if (enabled) return;
    enabled = true;
    doc.addEventListener('pointerdown', onPointerDown, { passive: true });
    doc.addEventListener('pointerup', clearPress, { passive: true });
    doc.addEventListener('pointercancel', clearPress, { passive: true });
    doc.addEventListener('click', onClick, { passive: true });
    doc.addEventListener('focusin', onFocusIn, { passive: true });
    bindObservers();
  }

  function disable() {
    if (!enabled) return;
    enabled = false;
    clearPress();
    doc.removeEventListener('pointerdown', onPointerDown);
    doc.removeEventListener('pointerup', clearPress);
    doc.removeEventListener('pointercancel', clearPress);
    doc.removeEventListener('click', onClick);
    doc.removeEventListener('focusin', onFocusIn);
    disconnectObservers();
  }

  if (!global.__NOCTURNE_NO_AUTO_INIT__) {
    if (doc.readyState === 'loading') {
      doc.addEventListener('DOMContentLoaded', enable, { once: true });
    } else {
      enable();
    }
  }

  global.NocturneGameFeel = Object.freeze({
    enable,
    disable,
    isEnabled: () => enabled,
    triggerHaptic,
  });
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) { module.exports = (typeof window !== 'undefined' ? window : globalThis).NocturneGameFeel || {}; }
