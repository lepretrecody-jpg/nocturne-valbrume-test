/* NOCTURNE · La minute absente — Garde-fou RAM & chargement paresseux (1.0.0)
 *
 * Diffère le décodage des planches .webp secondaires (Atelier, Portraits, Marées, modales)
 * et déclenche une libération sobre des feuilles hors écran lors des changements de vue
 * ou du passage en arrière-plan, tout en respectant .still, .contrast et prefers-reduced-motion.
 */
(function (global) {
  'use strict';

  const doc = global.document;
  if (!doc) return;

  const SECONDARY_SHEETS = [
    'atelier.webp',
    'cards.webp',
    'coast.webp',
    'courrier.webp',
    'dock.webp',
    'hauts.webp',
    'libre.webp',
    'ligne.webp',
    'locals.webp',
    'marees.webp',
    'medaillons.webp',
    'medals.webp',
    'new.webp',
    'nuit.webp',
    'office.webp',
    'pluie17.webp',
    'portraits.webp',
    'rivages.webp',
    'rives.webp',
    'scenes.webp',
    'sols.webp',
    'tram.webp',
    'visages.webp',
  ];

  const decodedCache = new Map();
  let observer = null;
  let enabled = false;

  function isReducedMotion() {
    try {
      const root = doc.documentElement;
      if (root && root.classList.contains('still')) return true;
      if (doc.body && doc.body.classList.contains('still')) return true;
      if (typeof global.matchMedia === 'function' && global.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return true;
      }
    } catch (_) {
      return false;
    }
    return false;
  }

  function isStandaloneNoManifest() {
    try {
      const proto = global.location && global.location.protocol;
      if (proto === 'file:') return true;
      if ((proto === 'http:' || proto === 'https:') && !doc.querySelector('link[rel="manifest"]')) {
        return true;
      }
    } catch (_) {}
    return false;
  }

  function decodeSheet(filename) {
    if (!filename || SECONDARY_SHEETS.indexOf(filename) === -1) return Promise.resolve(false);
    if (isStandaloneNoManifest()) return Promise.resolve(false);
    if (decodedCache.has(filename)) return decodedCache.get(filename);
    const p = new Promise((resolve) => {
      try {
        const img = new Image();
        img.decoding = 'async';
        img.src = './' + filename;
        const finish = (ok) => {
          if (typeof img.decode === 'function') {
            img.decode().then(() => resolve(true)).catch(() => resolve(ok));
          } else {
            resolve(ok);
          }
        };
        img.onload = () => finish(true);
        img.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
    decodedCache.set(filename, p);
    return p;
  }

  function setActiveTokens(tokens) {
    const root = doc.documentElement;
    if (!root) return;
    const clean = Array.from(new Set(tokens.filter(Boolean))).join(' ');
    if (root.getAttribute('data-ram-active') !== clean) {
      root.setAttribute('data-ram-active', clean);
    }
  }

  function syncForCurrentView() {
    if (!enabled) return;
    const main = doc.querySelector('main');
    const dlg = doc.querySelector('dialog');
    const tokens = [];

    if (main) {
      if (main.querySelector('.game')) {
        tokens.push('surface');
        if (main.querySelector('.coastal')) tokens.push('coastal');
        if (main.querySelector('.portrait.extra')) {
          tokens.push('extra');
          decodeSheet('new.webp');
        }
        decodeSheet('portraits.webp');
      } else if (main.querySelector('.office')) {
        tokens.push('surface');
        decodeSheet('office.webp');
      } else if (main.querySelector('.profile3')) {
        decodeSheet('medaillons.webp');
        decodeSheet('medals.webp');
      }
    }

    if (dlg && dlg.hasAttribute('open')) {
      if (dlg.querySelector('.ville16, .plan16')) {
        decodeSheet('ligne.webp');
        decodeSheet('rives.webp');
      }
      if (dlg.querySelector('.routes, .marees')) {
        decodeSheet('marees.webp');
      }
      if (dlg.querySelector('.extra, .portrait.extra')) {
        tokens.push('extra');
        decodeSheet('new.webp');
      }
    }

    setActiveTokens(tokens);
  }

  function releaseOffscreen() {
    setActiveTokens([]);
    if (decodedCache.size > 6) {
      const keys = Array.from(decodedCache.keys());
      for (let i = 0; i < keys.length - 4; i++) {
        decodedCache.delete(keys[i]);
      }
    }
  }

  function enable() {
    if (enabled) return;
    enabled = true;
    const root = doc.documentElement;
    if (root) {
      root.setAttribute('data-ram-lazy', '1');
      if (isReducedMotion()) root.setAttribute('data-ram-motion', 'reduced');
    }
    syncForCurrentView();

    if (typeof global.MutationObserver === 'function') {
      const target = doc.body || root;
      if (target) {
        observer = new global.MutationObserver(() => syncForCurrentView());
        observer.observe(target, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['open', 'class'],
        });
      }
    }

    doc.addEventListener('visibilitychange', () => {
      if (doc.hidden) releaseOffscreen();
      else syncForCurrentView();
    }, { passive: true });
  }

  if (!global.__NOCTURNE_NO_AUTO_INIT__) {
    if (doc.readyState === 'loading') {
      doc.addEventListener('DOMContentLoaded', enable, { once: true });
    } else {
      enable();
    }
  }

  global.NocturneRamGuard = Object.freeze({
    enable,
    releaseOffscreen,
    decodeSheet,
    getDecodedCount: () => decodedCache.size,
  });
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) { module.exports = (typeof window !== 'undefined' ? window : globalThis).NocturneRamGuard || {}; }
