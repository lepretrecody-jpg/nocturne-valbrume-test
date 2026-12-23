/* NOCTURNE · La minute absente — Façade du moteur logique & état de partie (1.0.0)
 *
 * Encapsule les 3 zones Murdoku conservées intactes (SHA-256 inchangés) derrière une API
 * explicite pour les couches UI, Shell iOS et la suite de tests de non-régression Node.js.
 */
(function (global) {
  'use strict';

  function createCoreFacade() {
    return Object.freeze({
      engine: (...args) => engine(...args),
      deductions15: (...args) => deductions15(...args),
      hint15: (...args) => hint15(...args),
      summary: (...args) => summary(...args),
      careerCheck: (...args) => careerCheck(...args),
      checkGame: (...args) => checkGame(...args),
      checked: (...args) => checked(...args),
      fresh: (...args) => fresh(...args),
      layout: (...args) => layout(...args),
      canPlay: (...args) => canPlay(...args),
      modeName: (...args) => modeName(...args),
      rate: (...args) => rate(...args),
      rateOK: (...args) => rateOK(...args),
      finalise: (...args) => finalise(...args),
      recoverNotices: (...args) => recoverNotices(...args),
      occupied: (...args) => occupied(...args),
      owners: (...args) => owners(...args),
      crossed: (...args) => crossed(...args),
      reason: (...args) => reason(...args),
      snapshot: () => snapshot(),
      loadProfile: (x) => loadProfile(x),
      bind: (...args) => bind(...args),
      phase: (...args) => phase(...args),
      update: () => update(),
      map: (...args) => map(...args),
      game: () => game(),
      push: (a) => push(a),
      place: (...args) => place(...args),
      hint: (level) => hint(level),
      accuse: () => accuse(),
      goalsFor: (...args) => goalsFor(...args),
      recommend: (...args) => recommend(...args),
      pack: (s) => pack(s),
      unpack: (x) => unpack(x),
      good: (x) => good(x),
      act: (action) => act(action),
      openCase: (k) => openCase(k),
      save: () => save(),
      getContext: () => ({
        idx,
        N,
        D,
        E,
        S,
        profile,
        home,
        started,
        moving,
        zoomed,
        blocked,
        rev,
        backups,
        current: current(),
      }),
      daily: global.NocturneDailyCore || null,
    });
  }

  const api = createCoreFacade();
  global.NocturneCore = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
