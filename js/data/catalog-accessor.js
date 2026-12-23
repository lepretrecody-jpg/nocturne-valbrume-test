/* NOCTURNE · La minute absente — Accesseur en lecture seule des données d'affaires (1.0.0)
 *
 * Expose les données du catalogue (Campagne, Jeu libre, Marées, Gardes, Courrier/Tram, Dossiers noirs)
 * sans jamais modifier CAT, PRIOR ou CLASSIC.
 */
(function (global) {
  'use strict';

  function createCatalogAccessor() {
    const hasCat = typeof CAT !== 'undefined';
    return Object.freeze({
      getCatalog: () => (hasCat ? CAT : []),
      getPrior: () => (typeof PRIOR !== 'undefined' ? PRIOR : []),
      getClassic: () => (typeof CLASSIC !== 'undefined' ? CLASSIC : []),
      getCaseByIndex: (k) => (hasCat ? CAT[k] || null : null),
      getCaseById: (id) => (hasCat && typeof idIndex !== 'undefined' ? CAT[idIndex.get(id)] || null : null),
      getIndexById: (id) => (typeof idIndex !== 'undefined' ? idIndex.get(id) : undefined),
      getChapterIds: () => (typeof chapterIds !== 'undefined' ? chapterIds.slice() : []),
      getFreeKeys: () => (typeof freeKeys !== 'undefined' ? freeKeys.slice() : []),
      getTideKeys: () => (typeof tideKeys !== 'undefined' ? tideKeys.slice() : []),
      getBlackKeys: () => (typeof black15 !== 'undefined' ? black15.slice() : []),
      getRoutes: () => (typeof routes13 !== 'undefined' ? routes13 : []),
      getChapters: () => (typeof chapters !== 'undefined' ? chapters : []),
      getAwards: () => (typeof awards !== 'undefined' ? awards : []),
      getRanks: () => (typeof ranks !== 'undefined' ? ranks : []),
      getRateTable: () => (typeof rateTable !== 'undefined' ? rateTable : {}),
    });
  }

  const api = createCatalogAccessor();
  global.NocturneData = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
