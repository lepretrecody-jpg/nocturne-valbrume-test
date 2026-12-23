/* NOCTURNE · La minute absente — Amorçage explicite navigateur / Capacitor iOS (1.0.0)
 *
 * Monte les écouteurs DOM/audio/cycle de vie uniquement dans un environnement navigateur actif
 * (sans effet de bord lors d'un import de test sous Node.js).
 */
(function (global) {
  'use strict';

  function startNocturneApp() {
    if (typeof initAudioUnlock === 'function') initAudioUnlock();
    if (typeof initValbrumeMap === 'function') initValbrumeMap();
    if (typeof initActionsController === 'function') initActionsController();
    if (typeof initInputHandlers === 'function') initInputHandlers();
    if (typeof initLifecycle === 'function') initLifecycle();
    if (typeof bootApp === 'function') return bootApp();
    return Promise.resolve();
  }

  global.NocturneBootstrap = Object.freeze({ start: startNocturneApp });

  if (
    typeof window !== 'undefined' &&
    typeof document !== 'undefined' &&
    !global.__NOCTURNE_NO_AUTO_BOOT__
  ) {
    startNocturneApp();
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.NocturneBootstrap;
  }
})(typeof window !== 'undefined' ? window : globalThis);
