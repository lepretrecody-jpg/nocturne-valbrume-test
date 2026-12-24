/* NOCTURNE · La minute absente — Extensions Jalon 16 (Version 1.0.0)
 *
 * 1. Synopsis en mode libre (affichage unifié + générateur déterministe sans doublon ni texte vide)
 * 2. Extension de campagne (+3 affaires progressives : Dossiers 06, 07 et 08 — 7x7, 8x8, 9x9)
 * 3. Différenciation chromatique des pièces (palette 9 teintes calibrée CIELAB + coloration de graphe)
 * 4. Parcours de découverte au premier lancement (3 écrans illustrés, persistance nocturne_onboarding_v1_done)
 * 5. Audit et fallback visuel propre pour les portraits (médaillon monogramme Art Déco SVG)
 * 6. Grille compacte multi-lignes pour les cases à 3+ suppositions + aperçu survol / appui long
 */
(function (global) {
  'use strict';

  const ONBOARDING_KEY =
    (global.NocturneLocalStorage && global.NocturneLocalStorage.ONBOARDING_KEY) ||
    'nocturne_onboarding_v1_done';

  // =========================================================================
  // AXE 2 : EXTENSION DE CAMPAGNE (+3 ENQUÊTES PROGRESSIVES — DOSSIERS 06–08)
  // =========================================================================
  const EXTRA_CAMPAIGN_CASES = [
    {
      id: 'valbrume-013',
      version: 1,
      mode: 'campagne',
      campaignOrder: 6,
      level: 2,
      prereq: 'valbrume-005',
      decor: 2,
      soundscape: 2,
      chime: 293,
      labels: {
        A: 'Beffroi',
        B: 'Balancier',
        C: 'Clocheton',
        D: 'Mécanisme',
        E: 'Cabinet',
        F: 'Palier',
        G: 'Archives',
      },
      rooms: [
        'AAABBCC',
        'AAABBCC',
        'DDDBBCC',
        'DDDBEEE',
        'FFGGEEE',
        'FFGGEEE',
        'FFGGGGG',
      ],
      objects: [
        { id: 'o0', kind: 'table', cells: ['A1', 'A2'], occupiable: false },
        { id: 'o1', kind: 'coffre', cells: ['F1'], occupiable: false },
        { id: 'o2', kind: 'étagère', cells: ['D2'], occupiable: false },
        { id: 'o3', kind: 'caisse', cells: ['B4'], occupiable: false },
        { id: 'o4', kind: 'valise', cells: ['G4'], occupiable: false },
        { id: 'o5', kind: 'plante', cells: ['E6'], occupiable: false },
        { id: 'o6', kind: 'table', cells: ['B6'], occupiable: false },
        { id: 'o7', kind: 'coffre', cells: ['D7'], occupiable: false },
        { id: 'o8', kind: 'tapis', cells: ['B3', 'C3'], occupiable: true },
        { id: 'o9', kind: 'chaise', cells: ['G6'], occupiable: true },
      ],
      victim: 'Martial',
      victimId: 'p6',
      suspects: [
        {
          id: 'p0',
          name: 'Clarisse',
          job: 'Horlogère',
          rule: ['and', ['room', 'F'], ['row', 5]],
          text: 'Clarisse surveillait le palier, sur la cinquième ligne.',
          lead: 'La cinquième ligne ne traverse le palier que sur deux cases. Comparez-les aux colonnes déjà contraintes.',
        },
        {
          id: 'p1',
          name: 'Benoît',
          job: 'Sonneur',
          rule: ['beside', 'caisse'],
          text: 'Benoît se tenait à côté de la caisse.',
          lead: 'Les murs du mécanisme coupent les voisins de la caisse. Vérifiez quelles lignes restent libres.',
        },
        {
          id: 'p2',
          name: 'Nadia',
          job: 'Archiviste',
          rule: ['and', ['room', 'G'], ['row', 6]],
          text: 'Nadia rangeait un cahier dans les archives, ligne 6.',
          lead: 'Dans les archives, la plante et le mur réduisent la sixième ligne. Croisez ensuite avec le coffre et le palier.',
        },
        {
          id: 'p3',
          name: 'Romain',
          job: 'Messager',
          rule: ['beside', 'valise'],
          text: 'Romain attendait à côté de la valise.',
          lead: 'Repérez les deux cases libres touchant la valise dans le cabinet sans franchir la cloison.',
        },
        {
          id: 'p4',
          name: 'Sabine',
          job: 'Conservatrice',
          rule: ['room', 'C'],
          text: 'Sabine vérifiait les poids dans le clocheton.',
          lead: 'Éliminez d’abord les lignes et colonnes occupées par les autres témoins avant de refermer le clocheton.',
        },
        {
          id: 'p5',
          name: 'Thibaut',
          job: 'Mécanicien',
          rule: ['and', ['room', 'A'], ['row', 2]],
          text: 'Thibaut réglait le tambour au beffroi, ligne 2.',
          lead: 'La table occupe le bord gauche du beffroi : comparez les deux cases restantes sur la deuxième ligne.',
        },
      ],
      chapter: [
        'Le cadran arrêté',
        'Beffroi du Vieux Centre',
        '00 h 17',
        'Le pignon limé',
        'Dossier 06 · Beffroi',
        'Examiner le pignon',
        'Dix-sept minutes après minuit, le grand carillon de Valbrume s’interrompt net. Dans la chambre des poids, un feuillet du registre municipal manque au dos du cadran.',
        'Martial, maître horloger de la ville, venait de relever un décalage volontaire sur la sonnerie du port. On le retrouve sans vie au bas de l’escalier intérieur.',
        'Aucun témoignage n’offre de pose immédiate : croisez les axes réservés et la règle de la victime.',
        'Une dent du pignon porte une trace de lime récente. {n} avait retardé le carillon de dix-sept minutes pour masquer l’heure réelle d’une livraison au port. Martial avait noté l’écart dans les archives.',
      ],
      portraits: {
        Clarisse: ['medaillons', 0],
        'Benoît': ['medaillons', 1],
        Nadia: ['medaillons', 2],
        Romain: ['medaillons', 3],
        Sabine: ['medaillons', 4],
        Thibaut: ['medaillons', 5],
        Martial: ['medaillons', 7],
      },
      geo: 2,
    },
    {
      id: 'valbrume-014',
      version: 1,
      mode: 'campagne',
      campaignOrder: 7,
      level: 3,
      prereq: 'valbrume-013',
      decor: 4,
      soundscape: 4,
      chime: 246,
      labels: {
        A: 'Cale sèche',
        B: 'Charpente',
        C: 'Voilerie',
        D: 'Forge',
        E: 'Chantier',
        F: 'Dépôt',
        G: 'Quai',
        H: 'Bureau',
      },
      rooms: [
        'AAABBBCC',
        'AAABBBCC',
        'DDDBBCCC',
        'DDDDEECC',
        'FFFDEEEE',
        'FFGDEEEH',
        'FFGGHHHH',
        'FFGGHHHH',
      ],
      objects: [
        { id: 'o0', kind: 'caisse', cells: ['B1'], occupiable: false },
        { id: 'o1', kind: 'table', cells: ['E1', 'E2'], occupiable: false },
        { id: 'o2', kind: 'étagère', cells: ['H2'], occupiable: false },
        { id: 'o3', kind: 'coffre', cells: ['C4'], occupiable: false },
        { id: 'o4', kind: 'valise', cells: ['F4'], occupiable: false },
        { id: 'o5', kind: 'plante', cells: ['A6'], occupiable: false },
        { id: 'o6', kind: 'table', cells: ['D6'], occupiable: false },
        { id: 'o7', kind: 'caisse', cells: ['G6'], occupiable: false },
        { id: 'o8', kind: 'coffre', cells: ['F8'], occupiable: false },
        { id: 'o9', kind: 'étagère', cells: ['C8'], occupiable: false },
        { id: 'o10', kind: 'valise', cells: ['H8'], occupiable: false },
        { id: 'o11', kind: 'tapis', cells: ['D3', 'E3'], occupiable: true },
        { id: 'o12', kind: 'chaise', cells: ['B7'], occupiable: true },
      ],
      victim: 'Laurent',
      victimId: 'p7',
      suspects: [
        {
          id: 'p0',
          name: 'Estelle',
          job: 'Charpentière',
          rule: ['and', ['room', 'C'], ['row', 3]],
          text: 'Estelle mesurait une toile à la voilerie, ligne 3.',
          lead: 'La troisième ligne traverse la voilerie sur trois cases : confrontez-les au second témoin présent dans la même salle.',
        },
        {
          id: 'p1',
          name: 'Damien',
          job: 'Contremaître',
          rule: ['beside', 'coffre'],
          text: 'Damien se trouvait à côté d’un coffre-fort.',
          lead: 'Deux coffres-forts existent sur le plan : comparez leurs voisins possibles à la lumière des lignes déjà prises.',
        },
        {
          id: 'p2',
          name: 'Margot',
          job: 'Voilier',
          rule: ['room', 'C'],
          text: 'Margot travaillait dans la voilerie.',
          lead: 'Estelle et Margot partagent la voilerie : quelles colonnes et lignes s’ouvrent une fois leur duo pris en compte ?',
        },
        {
          id: 'p3',
          name: 'Xavier',
          job: 'Gréeur',
          rule: ['and', ['room', 'G'], ['row', 7]],
          text: 'Xavier vérifiait les amarres sur le quai, ligne 7.',
          lead: 'Sur la septième ligne du quai, seules deux colonnes sont accessibles : observez leurs impacts sur la cale sèche.',
        },
        {
          id: 'p4',
          name: 'Camille',
          job: 'Inspectrice',
          rule: ['beside', 'plante'],
          text: 'Camille s’était arrêtée à côté de la plante.',
          lead: 'Dans le dépôt, la plante touche trois cases libres. L’une bloque un axe indispensable plus haut.',
        },
        {
          id: 'p5',
          name: 'Gaspard',
          job: 'Archiviste',
          rule: ['and', ['room', 'A'], ['row', 2]],
          text: 'Gaspard inspectait la cale sèche, ligne 2.',
          lead: 'Comparez la deuxième ligne de la cale sèche avec l’autre témoin présent dans la même pièce.',
        },
        {
          id: 'p6',
          name: 'Hélène',
          job: 'Comptable',
          rule: ['room', 'A'],
          text: 'Hélène contrôlait la coque en cale sèche.',
          lead: 'La caisse bloque une case en cale sèche. Croisez les colonnes libres entre Gaspard, Hélène et le dépôt.',
        },
      ],
      chapter: [
        'La cale des archives',
        'Chantier naval des Canaux',
        '02 h 41',
        'Le bordereau mouillé',
        'Dossier 07 · Chantier',
        'Déplier le bordereau',
        'Sous la coque d’une barge en réparation, une caisse scellée porte le tampon disparu du registre municipal. L’eau du canal reflète une lampe encore chaude.',
        'Laurent, commis aux archives maritimes, avait convoqué la brigade de nuit au chantier naval. Il est retrouvé mort près du bureau des plans.',
        'Deux pièces accueillent plusieurs témoins : utilisez les éliminations croisées et l’isolement du coupable avec Laurent.',
        'Le bordereau recense trois cargaisons sorties sans droit de quai. {n} dissimulait les doubles dans la double coque et a réduit Laurent au silence avant l’ouverture des écluses.',
      ],
      portraits: {
        Estelle: ['medaillons', 6],
        Damien: ['medaillons', 9],
        Margot: ['medaillons', 8],
        Xavier: ['medaillons', 11],
        Camille: ['medaillons', 10],
        Gaspard: ['medaillons', 13],
        'Hélène': ['medaillons', 12],
        Laurent: ['medaillons', 15],
      },
      geo: 4,
    },
    {
      id: 'valbrume-015',
      version: 1,
      mode: 'campagne',
      campaignOrder: 8,
      level: 4,
      prereq: 'valbrume-014',
      decor: 11,
      soundscape: 11,
      chime: 196,
      labels: {
        A: 'Lanterne',
        B: 'Galerie',
        C: 'Optique',
        D: 'Escalier',
        E: 'Quart',
        F: 'Salle basse',
        G: 'Réserve',
        H: 'Vigie',
        I: 'Passerelle',
      },
      rooms: [
        'AAABBBCCC',
        'AAABBBCCC',
        'DAABBECCC',
        'DDDBBEEEI',
        'DDFFGEEEI',
        'DFFFGGHHI',
        'FFFFGGHHI',
        'FFGGGGHHI',
        'FFGGGGHHH',
      ],
      objects: [
        { id: 'o0', kind: 'coffre', cells: ['A1'], occupiable: false },
        { id: 'o1', kind: 'table', cells: ['E1', 'E2'], occupiable: false },
        { id: 'o2', kind: 'étagère', cells: ['I2'], occupiable: false },
        { id: 'o3', kind: 'caisse', cells: ['C3'], occupiable: false },
        { id: 'o4', kind: 'valise', cells: ['G3'], occupiable: false },
        { id: 'o5', kind: 'plante', cells: ['A5'], occupiable: false },
        { id: 'o6', kind: 'coffre', cells: ['E5'], occupiable: false },
        { id: 'o7', kind: 'table', cells: ['H5'], occupiable: false },
        { id: 'o8', kind: 'étagère', cells: ['C7'], occupiable: false },
        { id: 'o9', kind: 'caisse', cells: ['F7'], occupiable: false },
        { id: 'o10', kind: 'valise', cells: ['I7'], occupiable: false },
        { id: 'o11', kind: 'plante', cells: ['E9'], occupiable: false },
        { id: 'o12', kind: 'table', cells: ['H9'], occupiable: false },
        { id: 'o13', kind: 'tapis', cells: ['D4', 'E4'], occupiable: true },
        { id: 'o14', kind: 'chaise', cells: ['B8'], occupiable: true },
        { id: 'o15', kind: 'chaise', cells: ['G8'], occupiable: true },
      ],
      victim: 'Germain',
      victimId: 'p8',
      suspects: [
        {
          id: 'p0',
          name: 'Béatrice',
          job: 'Gardienne',
          rule: ['and', ['room', 'B'], ['row', 4]],
          text: 'Béatrice se trouvait dans la galerie, ligne 4.',
          lead: 'Sur la quatrième ligne, la galerie ne compte que deux colonnes. Comparez leur effet sur les témoins voisins.',
        },
        {
          id: 'p1',
          name: 'Quentin',
          job: 'Électricien',
          rule: ['beside', 'chaise'],
          text: 'Quentin se tenait à côté d’une chaise.',
          lead: 'Deux chaises sont réparties entre la salle basse et la réserve : croisez leurs côtés libres avec les lignes déjà verrouillées.',
        },
        {
          id: 'p2',
          name: 'Solène',
          job: 'Cartographe',
          rule: ['beside', 'table'],
          text: 'Solène consultait un plan à côté d’une table.',
          lead: 'Trois tables jalonnent le phare : repérez celles dont les côtés restent disponibles après les contraintes de lignes.',
        },
        {
          id: 'p3',
          name: 'Mathieu',
          job: 'Pilote',
          rule: ['beside', 'valise'],
          text: 'Mathieu attendait à côté d’une valise.',
          lead: 'Comparez les deux valises (optique et passerelle) en vérifiant les cloisons et la pièce de Germain.',
        },
        {
          id: 'p4',
          name: 'Pauline',
          job: 'Ingénieure',
          rule: ['and', ['room', 'A'], ['row', 2]],
          text: 'Pauline réglait le miroir dans la lanterne, ligne 2.',
          lead: 'La lanterne se resserre sur la deuxième ligne ; confrontez ses colonnes à celles de la salle basse.',
        },
        {
          id: 'p5',
          name: 'Olivier',
          job: 'Veilleur',
          rule: ['and', ['room', 'F'], ['row', 9]],
          text: 'Olivier surveillait la salle basse, ligne 9.',
          lead: 'La neuvième ligne de la salle basse n’offre que deux cases, qui conditionnent immédiatement les colonnes A et B.',
        },
        {
          id: 'p6',
          name: 'Valérie',
          job: 'Archiviste',
          rule: ['room', 'F'],
          text: 'Valérie relevait les scellés dans la salle basse.',
          lead: 'Ne cherchez pas Valérie en premier : laissez les axes des autres témoins réduire progressivement la salle basse.',
        },
        {
          id: 'p7',
          name: 'Arnaud',
          job: 'Capitaine',
          rule: ['and', ['room', 'G'], ['row', 8]],
          text: 'Arnaud vérifiait les fanaux dans la réserve, ligne 8.',
          lead: 'Sur la huitième ligne de la réserve, croisez les quatre colonnes avec la galerie et la salle basse.',
        },
      ],
      chapter: [
        'La minute absente',
        'Phare de la Passe',
        '23 h 59',
        'Le dernier feuillet',
        'Dossier 08 · Final',
        'Ouvrir le feuillet',
        'À vingt-trois heures cinquante-neuf, le faisceau du phare s’éteint pendant soixante secondes exactes. Le registre disparu de Valbrume attend sur la table d’optique.',
        'Germain, dernier signataire du livre d’ordres, venait de réunir tous les témoins du port pour clore l’affaire. Il ne verra pas sonner minuit.',
        'Grille finale 9 × 9 : aucun indice isolé ne suffit. Combinez réservations d’axes, voisinages contraints et solitude du coupable.',
        'La page arrachée au registre portait le nom du commanditaire de toute la filière. {n} a coupé la lentille pendant la minute absente pour détruire la preuve avant minuit. Le feu s’est rallumé sur sa trace.',
      ],
      portraits: {
        'Béatrice': ['medaillons', 14],
        Quentin: ['medaillons', 17],
        'Solène': ['medaillons', 16],
        Mathieu: ['medaillons', 19],
        Pauline: ['medaillons', 18],
        Olivier: ['medaillons', 22],
        'Valérie': ['medaillons', 20],
        Arnaud: ['medaillons', 25],
        Germain: ['tram', 1],
      },
      geo: 5,
    },
  ];

  function registerExtraCampaignCases() {
    if (typeof CAT === 'undefined' || !Array.isArray(CAT)) return;
    for (const spec of EXTRA_CAMPAIGN_CASES) {
      if (typeof idIndex !== 'undefined' && idIndex.has(spec.id)) continue;
      const caseObj = {
        id: spec.id,
        version: spec.version,
        mode: spec.mode,
        campaignOrder: spec.campaignOrder,
        level: spec.level,
        prereq: spec.prereq,
        decor: spec.decor,
        soundscape: spec.soundscape,
        chime: spec.chime,
        labels: spec.labels,
        rooms: spec.rooms,
        objects: spec.objects,
        victim: spec.victim,
        victimId: spec.victimId,
        suspects: spec.suspects,
        chapter: spec.chapter,
      };
      const newIdx = CAT.length;
      CAT.push(caseObj);
      if (typeof idIndex !== 'undefined') idIndex.set(caseObj.id, newIdx);
      if (typeof chapters !== 'undefined') chapters.push(caseObj.chapter);
      if (typeof variants !== 'undefined') variants.set(caseObj.id + '/' + caseObj.version, caseObj);
      if (typeof rateTable !== 'undefined') {
        const mins = { 6: 4, 7: 6, 8: 9, 9: 12 }[caseObj.rooms.length] || 9;
        rateTable[caseObj.id] = { 1: [null, mins] };
      }
      if (typeof limits !== 'undefined' && typeof rate === 'function') {
        limits[caseObj.id] = rate(caseObj.id, caseObj.version);
      }
      if (typeof portraits99 !== 'undefined' && spec.portraits) {
        for (const [personName, ref] of Object.entries(spec.portraits)) {
          portraits99[caseObj.id + '/' + personName] = ref;
        }
      }
      if (typeof engines !== 'undefined' && typeof engine === 'function') {
        engines.push(engine(caseObj));
      }
      if (typeof campaignIds !== 'undefined' && !campaignIds.includes(caseObj.id)) {
        campaignIds.push(caseObj.id);
      }
      if (typeof geo16 !== 'undefined' && spec.geo != null) {
        geo16[caseObj.id] = spec.geo;
      }
    }
  }


  // =========================================================================
  // JALON 17 : +2 ENQUÊTES 9×9 EXTRÊME EN MODE LIBRE (54 -> 56 DOSSIERS)
  // =========================================================================
  const EXTRA_FREE_EXTREME_CASES17 = [
    {
      id: 'libre-extreme-01',
      version: 1,
      mode: 'libre',
      level: 4,
      decor: 6,
      soundscape: 6,
      chime: 247,
      labels: {
        A: 'Atelier',
        B: 'Cadran',
        C: 'Fonderie',
        D: 'Couloir',
        E: 'Bureau',
        F: 'Verrière',
        G: 'Réserve',
        H: 'Vestibule',
        I: 'Loge',
      },
      rooms: [
        'AAAABBCCC',
        'AAAABBCCC',
        'DDDBBBCCC',
        'DDDBEEEII',
        'DDFFEEEII',
        'FFFFGGHII',
        'FFGGGGHHI',
        'FFFGGGHHI',
        'FFGGGGHHH',
      ],
      objects: [
        { id: 'o0', kind: 'valise', cells: ['F8'], occupiable: false },
        { id: 'o1', kind: 'coffre', cells: ['I2'], occupiable: false },
        { id: 'o2', kind: 'étagère', cells: ['E2'], occupiable: false },
        { id: 'o3', kind: 'table', cells: ['A4'], occupiable: false },
        { id: 'o4', kind: 'caisse', cells: ['H9'], occupiable: false },
        { id: 'o5', kind: 'plante', cells: ['E8'], occupiable: false },
        { id: 'o6', kind: 'valise', cells: ['F6'], occupiable: false },
        { id: 'o7', kind: 'coffre', cells: ['C2'], occupiable: false },
        { id: 'o8', kind: 'étagère', cells: ['E3'], occupiable: false },
        { id: 'o9', kind: 'table', cells: ['E6'], occupiable: false },
        { id: 'o10', kind: 'table', cells: ['B8'], occupiable: false },
        { id: 'o11', kind: 'coffre', cells: ['B1'], occupiable: false },
        { id: 'o12', kind: 'chaise', cells: ['D5'], occupiable: true },
        { id: 'o13', kind: 'chaise', cells: ['B5'], occupiable: true },
        { id: 'o14', kind: 'tapis', cells: ['G5', 'F5'], occupiable: true },
      ],
      victim: 'Théodore',
      victimId: 'p8',
      suspects: [
        {
          id: 'p0',
          name: 'Irène',
          job: 'Horlogère',
          rule: ['beside', 'valise'],
          text: 'Irène vérifiait un mouvement à côté d’une valise.',
          lead: 'Deux valises se font face dans la réserve : leurs cloisons ne laissent que deux cases libres sur la même colonne.',
        },
        {
          id: 'p1',
          name: 'Victor',
          job: 'Fondeur',
          rule: ['room', 'C'],
          text: 'Victor surveillait les moules dans la fonderie.',
          lead: 'La fonderie couvre trois lignes en haut à droite ; croisez ses colonnes avec le couloir et le vestibule.',
        },
        {
          id: 'p2',
          name: 'Céleste',
          job: 'Dessinatrice',
          rule: ['room', 'B'],
          text: 'Céleste relevait les cotes dans la salle du cadran.',
          lead: 'Entre les étagères et la colonne d’Irène, le cadran se réduit dès que les axes voisins sont réservés.',
        },
        {
          id: 'p3',
          name: 'Bastien',
          job: 'Contremaître',
          rule: ['beside', 'table'],
          text: 'Bastien pointait les livraisons à côté d’une table.',
          lead: 'Trois tables sont réparties entre couloir, bureau et verrière : éliminez les axes déjà verrouillés.',
        },
        {
          id: 'p4',
          name: 'Noémie',
          job: 'Comptable',
          rule: ['and', ['room', 'H'], ['row', 9]],
          text: 'Noémie contrôlait le registre dans le vestibule, ligne 9.',
          lead: 'La caisse coupe la neuvième ligne du vestibule : il ne reste que deux colonnes à arbitrer avec la victime.',
        },
        {
          id: 'p5',
          name: 'Gaspard',
          job: 'Magasinier',
          rule: ['room', 'G'],
          text: 'Gaspard inventoriait les ressorts dans la réserve.',
          lead: 'Les valises et la plante découpent la réserve ; utilisez les réservations d’axes pour isoler sa ligne.',
        },
        {
          id: 'p6',
          name: 'Margaux',
          job: 'Verrière',
          rule: ['room', 'F'],
          text: 'Margaux nettoyait les lentilles sous la verrière.',
          lead: 'Grande pièce centrale : ne cherchez pas Margaux en premier, laissez les lignes et colonnes voisines se refermer.',
        },
        {
          id: 'p7',
          name: 'Laurent',
          job: 'Veilleur',
          rule: ['and', ['room', 'D'], ['row', 3]],
          text: 'Laurent faisait sa ronde dans le couloir, ligne 3.',
          lead: 'Sur la troisième ligne, le couloir occupe trois colonnes à gauche : confrontez-les aux bords des tables.',
        },
      ],
      chapter: [
        'L’horlogerie des brumes',
        'Manufacture des Brumes',
        '01 h 42',
        'Le ressort cassé',
        'Libre · Extrême I',
        'Examiner le ressort',
        'À une heure quarante-deux, les établis de la manufacture des Brumes se figent d’un seul coup : un ressort maître a sauté sous pression.',
        'Théodore, maître-régleur de nuit, est retrouvé inanimé au pied du vestibule avant la relève des fondeurs. Huit employés jurent n’avoir pas quitté leur poste.',
        'Grille Extrême 9 × 9 : aucune pose triviale au départ. Croisez les réservations d’axes, les voisinages d’objets et la règle de solitude.',
        'Un éclat d’acier trempé s’est logé dans le revers de {n}. Seul avec Théodore dans le vestibule à 01 h 42, {n} a maquillé l’incident en bris mécanique.',
      ],
      portraits: {
        'Irène': ['medaillons', 21],
        Victor: ['tram', 3],
        'Céleste': ['medaillons', 23],
        Bastien: ['tram', 5],
        'Noémie': ['medaillons', 24],
        Gaspard: ['tram', 8],
        Margaux: ['medaillons', 26],
        Laurent: ['tram', 10],
        'Théodore': ['tram', 12],
      },
    },
    {
      id: 'libre-extreme-02',
      version: 1,
      mode: 'libre',
      level: 4,
      decor: 8,
      soundscape: 8,
      chime: 185,
      labels: {
        A: 'Rotonde',
        B: 'Vestibule',
        C: 'Cartothèque',
        D: 'Salle d’eau',
        E: 'Dépôt',
        F: 'Crypte',
        G: 'Caveau',
        H: 'Galerie',
        I: 'Bureau',
      },
      rooms: [
        'AAABBBCCC',
        'AAABBBCCC',
        'AADDBBCCC',
        'DDDEEEIII',
        'DDDEEEHII',
        'FFGEEEHII',
        'FFGGHHHII',
        'FFGGGHHHI',
        'FFFGGGGHH',
      ],
      objects: [
        { id: 'o0', kind: 'valise', cells: ['C3'], occupiable: false },
        { id: 'o1', kind: 'table', cells: ['I2'], occupiable: false },
        { id: 'o2', kind: 'caisse', cells: ['A6'], occupiable: false },
        { id: 'o3', kind: 'coffre', cells: ['E2'], occupiable: false },
        { id: 'o4', kind: 'plante', cells: ['I3'], occupiable: false },
        { id: 'o5', kind: 'étagère', cells: ['G6'], occupiable: false },
        { id: 'o6', kind: 'valise', cells: ['I5'], occupiable: false },
        { id: 'o7', kind: 'table', cells: ['H7'], occupiable: false },
        { id: 'o8', kind: 'caisse', cells: ['C1'], occupiable: false },
        { id: 'o9', kind: 'coffre', cells: ['F7'], occupiable: false },
        { id: 'o10', kind: 'table', cells: ['G7'], occupiable: false },
        { id: 'o11', kind: 'coffre', cells: ['D8'], occupiable: false },
        { id: 'o12', kind: 'chaise', cells: ['G9'], occupiable: true },
        { id: 'o13', kind: 'chaise', cells: ['B3'], occupiable: true },
        { id: 'o14', kind: 'tapis', cells: ['A4', 'B4'], occupiable: true },
      ],
      victim: 'Octavie',
      victimId: 'p8',
      suspects: [
        {
          id: 'p0',
          name: 'Isidore',
          job: 'Hydrographe',
          rule: ['room', 'D'],
          text: 'Isidore lavait des plaques gravées dans la salle d’eau.',
          lead: 'La salle d’eau s’étend sur trois lignes à gauche : croisez ses colonnes avec la crypte et les coffres.',
        },
        {
          id: 'p1',
          name: 'Delphine',
          job: 'Relieuse',
          rule: ['room', 'C'],
          text: 'Delphine classait des portulans dans la cartothèque.',
          lead: 'La troisième ligne de la cartothèque est réservée par Sébastien ; observez les deux lignes supérieures.',
        },
        {
          id: 'p2',
          name: 'Édouard',
          job: 'Serrurier',
          rule: ['room', 'F'],
          text: 'Édouard vérifiait les verrous de la crypte.',
          lead: 'La septième ligne de la crypte appartient déjà à Amélie : réduisez les colonnes restantes de la crypte.',
        },
        {
          id: 'p3',
          name: 'Camille',
          job: 'Greffière',
          rule: ['beside', 'coffre'],
          text: 'Camille scellait une liasse à côté d’un coffre.',
          lead: 'Trois coffres sont dispersés entre vestibule, galerie et caveau : vérifiez lesquels conservent une case libre.',
        },
        {
          id: 'p4',
          name: 'Sébastien',
          job: 'Archiviste',
          rule: ['and', ['room', 'C'], ['row', 3]],
          text: 'Sébastien relevait un relevé de marée en cartothèque, ligne 3.',
          lead: 'La plante bloque l’angle droit de la troisième ligne : seules deux colonnes restent ouvertes en cartothèque.',
        },
        {
          id: 'p5',
          name: 'Fabienne',
          job: 'Graveuse',
          rule: ['room', 'H'],
          text: 'Fabienne rangeait ses burins dans la galerie.',
          lead: 'Entre les tables et l’étagère, la galerie se referme dès que les lignes basses du caveau sont fixées.',
        },
        {
          id: 'p6',
          name: 'Léonard',
          job: 'Gardien',
          rule: ['beside', 'chaise'],
          text: 'Léonard faisait halte à côté d’une chaise.',
          lead: 'Comparez les deux chaises (rotonde et caveau) avec la solitude de la victime et les axes de la crypte.',
        },
        {
          id: 'p7',
          name: 'Amélie',
          job: 'Copiste',
          rule: ['and', ['room', 'F'], ['row', 7]],
          text: 'Amélie recopiait une carte marine dans la crypte, ligne 7.',
          lead: 'Deux colonnes seulement en ligne 7 de la crypte : elles gouvernent immédiatement le haut gauche du plan.',
        },
      ],
      chapter: [
        'La crypte des cartes',
        'Archives de la Darse',
        '03 h 18',
        'Le compas faussé',
        'Libre · Extrême II',
        'Vérifier le compas',
        'À trois heures dix-huit, la lampe à pétrole des archives hydrographiques vacille sous la voûte humide : une carte des hauts-fonds a disparu du pupitre.',
        'Octavie, conservatrice adjointe, gisait près des casiers du caveau, un compas de laiton tordu dans la main. Huit spécialistes travaillaient de nuit sous la Darse.',
        'Grille Extrême 9 × 9 : aucun emplacement n’est donné d’emblée. Combinez réservations d’axes, voisinages d’objets et pièce unique de la victime.',
        'Le compas tordu porte l’encoche du porte-mines de {n}. Seul avec Octavie dans le caveau à 03 h 18, {n} a voulu effacer la trace du relevé avant l’aube.',
      ],
      portraits: {
        Isidore: ['tram', 15],
        Delphine: ['tram', 0],
        'Édouard': ['tram', 17],
        Camille: ['tram', 2],
        'Sébastien': ['tram', 19],
        Fabienne: ['tram', 4],
        'Léonard': ['tram', 22],
        'Amélie': ['tram', 6],
        Octavie: ['tram', 7],
      },
    },
  ];

  function registerExtraFreeExtremeCases17() {
    if (typeof CAT === 'undefined' || !Array.isArray(CAT)) return;
    for (const spec of EXTRA_FREE_EXTREME_CASES17) {
      if (typeof idIndex !== 'undefined' && idIndex.has(spec.id)) continue;
      const caseObj = {
        id: spec.id,
        version: spec.version,
        mode: spec.mode,
        level: spec.level,
        decor: spec.decor,
        soundscape: spec.soundscape,
        chime: spec.chime,
        labels: spec.labels,
        rooms: spec.rooms,
        objects: spec.objects,
        victim: spec.victim,
        victimId: spec.victimId,
        suspects: spec.suspects,
        chapter: spec.chapter,
      };
      const newIdx = CAT.length;
      CAT.push(caseObj);
      if (typeof idIndex !== 'undefined') idIndex.set(caseObj.id, newIdx);
      if (typeof chapters !== 'undefined') chapters.push(caseObj.chapter);
      if (typeof variants !== 'undefined') variants.set(caseObj.id + '/' + caseObj.version, caseObj);
      if (typeof rateTable !== 'undefined') {
        rateTable[caseObj.id] = { 1: [null, 12] };
      }
      if (typeof limits !== 'undefined' && typeof rate === 'function') {
        limits[caseObj.id] = rate(caseObj.id, caseObj.version);
      }
      if (typeof portraits99 !== 'undefined' && spec.portraits) {
        for (const [personName, ref] of Object.entries(spec.portraits)) {
          portraits99[caseObj.id + '/' + personName] = ref;
        }
      }
      if (typeof engines !== 'undefined' && typeof engine === 'function') {
        const eng = engine(caseObj);
        const origStep = eng.step;
        let cachedRoute17 = null;
        eng.step = function stepExtreme17(p, preferred = -1) {
          const base = origStep(p, preferred);
          if (base && (base.bad !== undefined || base.i !== undefined)) return base;
          if (typeof deductions15 === 'function') {
            try {
              cachedRoute17 = cachedRoute17 || deductions15(eng.domains, eng.room, eng.people);
              const nxt = cachedRoute17.find((q) => !p[q.i]);
              if (nxt) return nxt;
            } catch (_) {}
          }
          return base || {};
        };
        engines.push(eng);
      }
      if (typeof freeKeys !== 'undefined' && Array.isArray(freeKeys) && !freeKeys.includes(newIdx)) {
        freeKeys.push(newIdx);
      }
    }
  }

  // Override global modeName / tag / library / archive cleanly (without altering murdoku-zone1.js bytes)
  function installCampaignOverrides() {
    const origModeName = typeof global.modeName === 'function' ? global.modeName : null;
    if (origModeName) {
      global.modeName = function modeName(k) {
        const d = typeof CAT !== 'undefined' ? CAT[k] : null;
        if (d && d.mode === 'campagne') {
          const lvl =
            typeof levelNames !== 'undefined' && levelNames[d.level]
              ? levelNames[d.level]
              : 'Difficile';
          return 'Campagne · ' + lvl;
        }
        return origModeName(k);
      };
    }

    const origTag = typeof global.tag === 'function' ? global.tag : null;
    if (origTag) {
      global.tag = function tag(k) {
        const d = typeof CAT !== 'undefined' ? CAT[k] : null;
        if (d && d.mode === 'campagne') {
          const num = d.campaignOrder || (typeof campaignIds !== 'undefined' ? campaignIds.indexOf(d.id) + 1 : 6);
          return 'Dossier ' + String(num).padStart(2, '0');
        }
        return origTag(k);
      };
    }

    if (typeof global.library === 'function') {
      global.library = function library(garde = false) {
        const chosen = typeof today === 'function' ? today() : 5;
        const campKeys =
          typeof campaignIds !== 'undefined' && typeof idIndex !== 'undefined'
            ? campaignIds.map((id) => idIndex.get(id)).filter((k) => k != null)
            : [0, 1, 2, 3, 4];
        const order = garde
          ? [chosen, ...[5, 6, 7, 8, 9, 10, 11].filter((n) => n !== chosen)]
          : campKeys;
        const lvlLabel = (k) => {
          const d = CAT[k];
          if (d && d.mode === 'campagne' && typeof levelNames !== 'undefined') {
            return levelNames[d.level] || 'Difficile';
          }
          return ['Facile', 'Facile', 'Facile', 'Intermédiaire', 'Difficile'][k] || 'Libre';
        };
        panel(
          garde ? 'Affaires de garde' : 'La minute absente',
          '<p>' +
            (garde
              ? 'Sept gardes courtes. La sélection change à minuit et revient tous les sept jours. Vos parties restent en place.'
              : 'Valbrume · ' + campKeys.length + ' affaires progressives liées par un registre disparu.') +
            '</p>' +
            order
              .map((k) => {
                const g = profile.games[k];
                const status = g?.record
                  ? 'Classée'
                  : g
                    ? g.hist[g.at].p.filter(Boolean).length + '/' + g.ids.length
                    : available(k)
                      ? lvlLabel(k)
                      : 'Verrouillé';
                return btn(
                  'open:' + k,
                  scene(k) +
                    '<span><small>' +
                    (k === chosen ? 'Aujourd’hui' : (CAT[k]?.mode === 'campagne' ? 'Dossier ' + String(CAT[k].campaignOrder || 6).padStart(2, '0') : tag(k))) +
                    ' · ' +
                    status +
                    ' · ' +
                    (g?.ids.length || CAT[k].rooms.length) +
                    ' × ' +
                    (g?.ids.length || CAT[k].rooms.length) +
                    '</small><br>' +
                    titleAt(k) +
                    '</span>',
                  'entry',
                  available(k) ? '' : 'disabled',
                );
              })
              .join('') +
            wide('archive', 'Pièces à conviction') +
            wide(garde ? 'campaign' : 'watch', garde ? 'La campagne' : 'Les affaires de garde'),
        );
      };
    }

    if (typeof global.archive === 'function') {
      global.archive = function archive() {
        const campKeys =
          typeof campaignIds !== 'undefined' && typeof idIndex !== 'undefined'
            ? campaignIds.map((id) => idIndex.get(id)).filter((k) => k != null)
            : [0, 1, 2, 3, 4];
        const campSet = new Set(campKeys);
        panel(
          'Les pièces à conviction',
          campKeys
            .map((k) => {
              const ch = chapters[k];
              return profile.games[k]?.record
                ? wide('exhibit:' + k, (CAT[k]?.mode === 'campagne' ? 'Dossier ' + String(CAT[k].campaignOrder || 6).padStart(2, '0') : tag(k)) + ' · ' + ch[3])
                : '<p>' + (CAT[k]?.mode === 'campagne' ? 'Dossier ' + String(CAT[k].campaignOrder || 6).padStart(2, '0') : tag(k)) + ' · Sous scellés</p>';
            })
            .join('') +
            (complete() ? primary('epilogue', 'Épilogue') : '') +
            CAT.map((d, i) =>
              !campSet.has(i) && profile.games[i]?.record
                ? wide('exhibit:' + i, modeName(i) + ' · ' + titleAt(i))
                : '',
            ).join('') +
            (complete() ? wide('tides', 'La chambre des marées') : '') +
            wide('credits', 'Générique'),
        );
      };
    }
  }

  // =========================================================================
  // AXE 1 : SYNOPSIS EN MODE LIBRE (DÉTERMINISTE, SANS DOUBLON NI TEXTE VIDE)
  // =========================================================================
  function hashSeed16(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  const FALLBACK_HOURS16 = [
    '00 h 14', '01 h 08', '02 h 23', '03 h 45', '04 h 52', '05 h 30',
    '06 h 18', '19 h 42', '20 h 55', '21 h 37', '22 h 19', '23 h 48',
  ];
  const FALLBACK_HOOKS16 = [
    'Une lampe encore tiède éclaire un carnet refermé à la hâte.',
    'Un scellé brisé attend sur le comptoir avant la relève de nuit.',
    'Une clé inconnue a glissé sous la porte au moment du drame.',
    'Les témoins ont tous entendu le même coup sourd avant le silence.',
    'Un billet raturé contredit l’heure inscrite au registre.',
    'Deux empreintes divergent autour de la pièce principale.',
  ];

  function getFreeSynopsis16(k) {
    const d = typeof CAT !== 'undefined' ? CAT[k] : null;
    if (!d) {
      return {
        place: 'Valbrume',
        time: '23 h 59',
        placeTime: 'Valbrume · 23 h 59',
        hook: 'Un dossier indépendant à reconstituer.',
        context: 'Croisez chaque témoignage pour isoler le coupable.',
        short: 'Un dossier indépendant à reconstituer.',
      };
    }
    const ch = (typeof chapters !== 'undefined' && chapters[k]) || d.chapter || [];
    const seed = hashSeed16(d.id + '|' + d.victim + '|' + d.rooms.length);
    const roomValues = Object.values(d.labels || {});
    const place =
      (ch[1] && String(ch[1]).trim()) ||
      (roomValues.length ? 'Secteur « ' + roomValues[0] + ' »' : 'Quartier de Valbrume');
    const time =
      (ch[2] && String(ch[2]).trim()) || FALLBACK_HOURS16[seed % FALLBACK_HOURS16.length];
    const hookRaw =
      (ch[6] && String(ch[6]).trim()) ||
      FALLBACK_HOOKS16[seed % FALLBACK_HOOKS16.length] +
        ' ' +
        d.victim +
        ' a été retrouvé sans vie entre ' +
        roomValues.slice(0, 2).join(' et ') +
        '.';
    const contextRaw =
      (ch[7] && String(ch[7]).trim()) ||
      (ch[8] && String(ch[8]).trim()) ||
      'Reconstituez les ' +
        d.rooms.length +
        ' positions à ' +
        time +
        ' pour désigner qui était seul avec ' +
        d.victim +
        '.';
    const short = hookRaw.length > 132 ? hookRaw.slice(0, 129).replace(/\s+\S*$/, '') + '…' : hookRaw;
    return {
      place,
      time,
      placeTime: place + ' · ' + time,
      hook: hookRaw,
      context: contextRaw,
      short,
    };
  }

  function renderFreeSynopsisCard16(k, compact) {
    const syn = getFreeSynopsis16(k);
    const esc = typeof escapeName === 'function' ? escapeName : (s) => String(s);
    if (compact) {
      return (
        '<span class="free-synopsis16 is-compact">' +
        '<em class="free-syn-meta16">' + esc(syn.placeTime) + '</em>' +
        '<span class="free-syn-hook16">' + esc(syn.short) + '</span>' +
        '</span>'
      );
    }
    return (
      '<div class="free-synopsis16">' +
      '<div class="free-syn-meta16">' + esc(syn.placeTime) + '</div>' +
      '<p class="free-syn-hook16">' + esc(syn.hook) + '</p>' +
      '<p class="free-syn-ctx16">' + esc(syn.context) + '</p>' +
      '</div>'
    );
  }

  function syncFreeSynopsisBanner16() {
    if (typeof document === 'undefined' || typeof root === 'undefined' || !root) return;
    if (typeof home !== 'undefined' && home) return;
    if (typeof S === 'undefined' || S?.phase !== 'play' || typeof D === 'undefined' || !D) return;
    const gameEl = root.querySelector('.game');
    if (!gameEl) return;
    const existing = gameEl.querySelector('.case-synopsis16');
    if (D.mode !== 'libre') {
      if (existing) existing.remove();
      return;
    }
    const syn = getFreeSynopsis16(idx);
    const esc = typeof escapeName === 'function' ? escapeName : (s) => String(s);
    let box = existing;
    if (!box) {
      box = document.createElement('section');
      box.className = 'case-synopsis16';
      box.setAttribute('aria-label', 'Synopsis de l’enquête');
      const titleEl = gameEl.querySelector('.gameTitle');
      if (titleEl && titleEl.parentNode) {
        titleEl.parentNode.insertBefore(box, titleEl.nextSibling);
      } else {
        gameEl.insertBefore(box, gameEl.firstChild);
      }
    }
    const key = idx + '|' + syn.placeTime;
    if (box.getAttribute('data-syn-key') !== key) {
      box.setAttribute('data-syn-key', key);
      box.innerHTML =
        '<div class="case-syn-head16">' +
        '<span class="case-syn-pill16">Synopsis · ' + esc(syn.placeTime) + '</span>' +
        '<button type="button" data-a="files" class="case-syn-more16" aria-label="Lire le dossier complet">Dossier ›</button>' +
        '</div>' +
        '<p class="case-syn-text16"><strong>' + esc(syn.hook) + '</strong> ' + esc(syn.context) + '</p>';
    }
  }

  // =========================================================================
  // AXE 3 : CONTRASTE & DIFFÉRENCIATION DES COULEURS DE PIÈCES (ΔE >= 26)
  // =========================================================================
  // Palette architecturale nocturne 9 teintes calibrée CIELAB (toutes >= 4.69:1 face à #10212b)
  const ROOM_PALETTE16 = [
    'f4e1ae', // 0: Parchemin ambré clair (CR 12.73:1)
    '76acc7', // 1: Ardoise marine (CR 6.67:1)
    'd98b73', // 2: Terre cuite cuivrée (CR 6.19:1)
    '83c49d', // 3: Vert-de-gris sauge (CR 8.12:1)
    'b89ad1', // 4: Lavande brumeuse (CR 6.73:1)
    'c7b058', // 5: Laiton doré (CR 7.67:1)
    '63918f', // 6: Pétrole adouci (CR 4.69:1)
    'f0c8d2', // 7: Rose poudré clair (CR 10.90:1)
    'a1887f', // 8: Pierre brune (CR 4.98:1)
  ];

  const PALETTE_DE16 = [
    [0.0, 52.7, 37.4, 35.2, 60.2, 26.9, 47.8, 32.3, 37.6],
    [52.7, 0.0, 58.5, 37.8, 32.6, 67.4, 19.5, 36.9, 34.6],
    [37.4, 58.5, 0.0, 58.0, 49.6, 37.8, 52.7, 33.2, 26.3],
    [35.2, 37.8, 58.0, 0.0, 62.9, 43.3, 27.4, 47.6, 40.3],
    [60.2, 32.6, 49.6, 62.9, 0.0, 75.5, 43.9, 29.8, 36.2],
    [26.9, 67.4, 37.8, 43.3, 75.5, 0.0, 55.2, 52.0, 42.7],
    [47.8, 19.5, 52.7, 27.4, 43.9, 55.2, 0.0, 42.0, 27.0],
    [32.3, 36.9, 33.2, 47.6, 29.8, 52.0, 42.0, 0.0, 27.8],
    [37.6, 34.6, 26.3, 40.3, 36.2, 42.7, 27.0, 27.8, 0.0],
  ];

  function computeRoomPalette16(caseData, decorSeed) {
    const roomsGrid = caseData.rooms;
    const n = roomsGrid.length;
    const adj = {};
    const roomSet = new Set();
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const r = roomsGrid[y][x];
        roomSet.add(r);
        if (!adj[r]) adj[r] = new Set();
        if (x + 1 < n && roomsGrid[y][x + 1] !== r) {
          const nb = roomsGrid[y][x + 1];
          adj[r].add(nb);
          if (!adj[nb]) adj[nb] = new Set();
          adj[nb].add(r);
        }
        if (y + 1 < n && roomsGrid[y + 1][x] !== r) {
          const nb = roomsGrid[y + 1][x];
          adj[r].add(nb);
          if (!adj[nb]) adj[nb] = new Set();
          adj[nb].add(r);
        }
      }
    }
    const roomIds = Array.from(roomSet).sort((a, b) => adj[b].size - adj[a].size || a.localeCompare(b));
    const offset = Math.abs(Number(decorSeed) || 0) % ROOM_PALETTE16.length;
    const assignedIdx = {};
    const used = new Set();
    const pLen = ROOM_PALETTE16.length;

    for (const r of roomIds) {
      let bestCi = offset;
      let bestScore = -1;
      for (let k = 0; k < pLen; k++) {
        const ci = (k + offset) % pLen;
        if (used.has(ci) && roomIds.length <= pLen) continue;
        const neighIdxs = [];
        for (const nb of adj[r]) {
          if (assignedIdx[nb] !== undefined) neighIdxs.push(assignedIdx[nb]);
        }
        let score;
        if (!neighIdxs.length) {
          score = 100 - k * 0.01;
        } else {
          let minD = 999;
          let sumD = 0;
          for (const ni of neighIdxs) {
            const d = PALETTE_DE16[ci][ni];
            if (d < minD) minD = d;
            sumD += d;
          }
          score = minD * 10 + sumD / neighIdxs.length;
        }
        if (score > bestScore) {
          bestScore = score;
          bestCi = ci;
        }
      }
      assignedIdx[r] = bestCi;
      used.add(bestCi);
    }

    const colorMap = {};
    let minAdjDeltaE = 999;
    for (const r of roomIds) {
      colorMap[r] = '#' + ROOM_PALETTE16[assignedIdx[r]];
      for (const nb of adj[r]) {
        if (r < nb) {
          const de = PALETTE_DE16[assignedIdx[r]][assignedIdx[nb]];
          if (de < minAdjDeltaE) minAdjDeltaE = de;
        }
      }
    }
    return { colorMap, minAdjDeltaE };
  }

  function installPaletteOverride() {
    if (typeof global.makePlan !== 'function') return;
    const origMakePlan = global.makePlan;
    global.makePlan = function makePlan() {
      const html = origMakePlan();
      if (typeof D === 'undefined' || !D || !D.rooms) return html;
      const decorSeed = D.decor ?? (typeof idIndex !== 'undefined' ? idIndex.get(D.id) : 0);
      const { colorMap } = computeRoomPalette16(D, decorSeed);
      return html.replace(
        /<rect x="(\d+)" y="(\d+)" width="60" height="60" fill="#[0-9a-fA-F]{6}"\/>/g,
        (match, sx, sy) => {
          const col = Math.floor(Number(sx) / 60);
          const row = Math.floor(Number(sy) / 60);
          const r = D.rooms[row]?.[col];
          const nextFill = r && colorMap[r];
          if (!nextFill) return match;
          return '<rect x="' + sx + '" y="' + sy + '" width="60" height="60" fill="' + nextFill + '"/>';
        },
      );
    };
    if (typeof plans !== 'undefined' && plans && typeof plans.clear === 'function') {
      plans.clear();
    }
  }

  // =========================================================================
  // AXE 5 : AUDIT & FALLBACK VISUEL PROPRE POUR LES PORTRAITS
  // =========================================================================
  const PORTRAIT_SHEET_DIMS16 = {
    medaillons: [3, 9],
    base: [6, 5],
    extra: [3, 2],
    locals: [6, 7],
    port: [3, 3],
    marees: [7, 4],
    hauts: [7, 6],
    pli: [7, 7],
    libre: [7, 7],
    tram: [7, 7],
    visages: [7, 7],
  };

  const FALLBACK_BG16 = ['#274957', '#5d3439', '#3b4a3f', '#4e3b5c', '#5b472d', '#2d4759'];

  function renderPortraitFallback16(name) {
    const clean = String(name || '?').trim();
    const parts = clean.split(/[\s\-’']+/).filter(Boolean);
    const initials = (
      parts.length >= 2
        ? parts[0][0] + parts[1][0]
        : clean.slice(0, 2)
    ).toUpperCase();
    const bg = FALLBACK_BG16[hashSeed16(clean) % FALLBACK_BG16.length];
    const esc = typeof escapeName === 'function' ? escapeName : (s) => String(s);
    return (
      '<span class="portrait portrait-fallback16" aria-hidden="true" data-face="fallback-' +
      esc(initials) +
      '" style="--fb-bg:' +
      bg +
      '">' +
      '<svg viewBox="0 0 60 60" aria-hidden="true">' +
      '<circle cx="30" cy="30" r="28" fill="' +
      bg +
      '" stroke="#e4bf82" stroke-width="2.5"/>' +
      '<circle cx="30" cy="30" r="23.5" fill="none" stroke="#f5dfae" stroke-width="0.9" opacity="0.55"/>' +
      '<text x="30" y="36" text-anchor="middle" fill="#f7e8c4" font-family="Georgia,serif" font-size="21" font-weight="700">' +
      esc(initials) +
      '</text>' +
      '</svg></span>'
    );
  }

  function installPortraitFallbackOverride() {
    if (typeof global.drawFace17 !== 'function') return;
    const origDrawFace17 = global.drawFace17;
    global.drawFace17 = function drawFace17(i) {
      if (typeof S !== 'undefined' && S?.phase === 'guide') {
        return origDrawFace17(i);
      }
      const personName = typeof names !== 'undefined' ? names[i] : '';
      const ref =
        typeof portraits99 !== 'undefined' && typeof D !== 'undefined' && D
          ? portraits99[D.id + '/' + personName] ||
            (typeof CAT !== 'undefined' && CAT[idx] ? portraits99[CAT[idx].id + '/' + personName] : null)
          : null;
      if (!Array.isArray(ref) || ref.length < 2) {
        return renderPortraitFallback16(personName);
      }
      const [sheet, slot] = ref;
      const dims = PORTRAIT_SHEET_DIMS16[sheet];
      if (!dims || !Number.isInteger(slot) || slot < 0 || slot >= dims[0] * dims[1]) {
        return renderPortraitFallback16(personName);
      }
      const [w, h] = dims;
      return (
        '<span class="portrait ' +
        sheet +
        '" aria-hidden="true" data-face="' +
        sheet +
        '-' +
        slot +
        '" style="background-position:' +
        ((slot % w) * 100) / (w - 1) +
        '% ' +
        (Math.floor(slot / w) * 100) / (h - 1) +
        '%"></span>'
      );
    };
    if (typeof portraits17 !== 'undefined' && portraits17 && typeof portraits17.clear === 'function') {
      portraits17.clear();
    }
  }

  function auditPortraits16() {
    const missing = [];
    const invalid = [];
    let checkedCount = 0;
    const pools = [
      ['CAT', typeof CAT !== 'undefined' ? CAT : []],
      ['PRIOR', typeof PRIOR !== 'undefined' ? PRIOR : []],
      ['CLASSIC', typeof CLASSIC !== 'undefined' ? CLASSIC : []],
    ];
    for (const [poolName, pool] of pools) {
      for (const d of pool) {
        const people = [...(d.suspects || []).map((s) => s.name), d.victim];
        for (const nm of people) {
          checkedCount++;
          const key = d.id + '/' + nm;
          const ref = typeof portraits99 !== 'undefined' ? portraits99[key] : null;
          if (!ref) {
            missing.push({ pool: poolName, id: d.id, name: nm });
          } else {
            const [sheet, slot] = ref;
            const dims = PORTRAIT_SHEET_DIMS16[sheet];
            if (!dims || !Number.isInteger(slot) || slot < 0 || slot >= dims[0] * dims[1]) {
              invalid.push({ pool: poolName, id: d.id, name: nm, sheet, slot });
            }
          }
        }
      }
    }
    return { checkedCount, missing, invalid };
  }

  // =========================================================================
  // AXE 4 : PARCOURS DE DÉCOUVERTE AU PREMIER LANCEMENT (3 ÉCRANS ILLUSTRÉS)
  // =========================================================================
  const ONBOARDING_STEPS16 = [
    {
      kicker: 'Bienvenue à Valbrume · 1 / 3',
      title: 'Une personne par ligne et par colonne',
      body: 'Placez chaque suspect et la victime sur le plan. Les murs séparent les pièces, mais <strong>ne bloquent jamais les axes</strong> : les croix ivoire indiquent les lignes et colonnes déjà occupées.',
      svg:
        '<svg class="onboard-svg16" viewBox="0 0 260 132" aria-hidden="true">' +
        '<rect x="6" y="6" width="248" height="120" rx="10" fill="#0d222e" stroke="#d9b474" stroke-width="1.4"/>' +
        '<g transform="translate(50 18)">' +
        '<rect x="0" y="0" width="80" height="48" fill="#f4e1ae"/>' +
        '<rect x="80" y="0" width="80" height="48" fill="#76acc7"/>' +
        '<rect x="0" y="48" width="80" height="48" fill="#83c49d"/>' +
        '<rect x="80" y="48" width="80" height="48" fill="#d98b73"/>' +
        '<path d="M40 0v96M120 0v96M0 24h160M0 72h160" stroke="#10212b" stroke-opacity="0.3" stroke-width="1"/>' +
        '<path d="M80 0v96M0 48h160" stroke="#1b1412" stroke-width="4.2"/>' +
        '<path d="M80 0v96M0 48h160" stroke="#f1cb84" stroke-width="1.1"/>' +
        '<circle cx="20" cy="12" r="9.5" fill="#165a62" stroke="#fff5d8" stroke-width="2"/>' +
        '<text x="20" y="16" text-anchor="middle" fill="#fff8e4" font-size="10" font-weight="700">A</text>' +
        '<g stroke="#fff8e4" stroke-width="2" stroke-linecap="round">' +
        '<path d="M55 7l10 10m0-10l-10 10M95 7l10 10m0-10l-10 10M135 7l10 10m0-10l-10 10"/>' +
        '<path d="M15 31l10 10m0-10l-10 10M15 55l10 10m0-10l-10 10M15 79l10 10m0-10l-10 10"/>' +
        '</g>' +
        '<rect x="0" y="0" width="160" height="96" fill="none" stroke="#e4bf82" stroke-width="2"/>' +
        '</g></svg>',
    },
    {
      kicker: 'Règle d’or · 2 / 3',
      title: 'Le coupable est seul avec la victime',
      body: 'Dans la pièce de la victime, <strong>exactement un suspect</strong> partage la salle — c’est le coupable. Et « <strong>à côté d’un meuble</strong> » signifie un bord commun dans la même pièce, jamais en diagonale ni à travers un mur.',
      svg:
        '<svg class="onboard-svg16" viewBox="0 0 260 132" aria-hidden="true">' +
        '<rect x="6" y="6" width="248" height="120" rx="10" fill="#0d222e" stroke="#d9b474" stroke-width="1.4"/>' +
        '<g transform="translate(26 18)">' +
        '<rect x="0" y="0" width="96" height="96" rx="4" fill="#f4e1ae" stroke="#e4bf82" stroke-width="2"/>' +
        '<text x="48" y="16" text-anchor="middle" fill="#10212b" font-size="10" font-weight="700">Pièce de la victime</text>' +
        '<circle cx="30" cy="54" r="14" fill="#822f31" stroke="#fff5d8" stroke-width="2"/>' +
        '<text x="30" y="58" text-anchor="middle" fill="#fff5d8" font-size="10" font-weight="700">Vict.</text>' +
        '<circle cx="68" cy="54" r="14" fill="#165a62" stroke="#fff5d8" stroke-width="2"/>' +
        '<text x="68" y="58" text-anchor="middle" fill="#fff5d8" font-size="10" font-weight="700">1 seul</text>' +
        '<text x="48" y="88" text-anchor="middle" fill="#6b2323" font-size="9.5" font-weight="700">= Coupable</text>' +
        '</g>' +
        '<g transform="translate(142 18)">' +
        '<rect x="0" y="0" width="96" height="96" rx="4" fill="#83c49d" stroke="#e4bf82" stroke-width="2"/>' +
        '<rect x="33" y="33" width="30" height="30" rx="4" fill="#4f3324" stroke="#f2cf8b" stroke-width="1.5"/>' +
        '<text x="48" y="52" text-anchor="middle" fill="#f7e4bc" font-size="9" font-weight="700">Meuble</text>' +
        '<circle cx="48" cy="18" r="7" fill="#165a62"/><text x="48" y="21" text-anchor="middle" fill="#fff" font-size="10">✓</text>' +
        '<circle cx="48" cy="78" r="7" fill="#165a62"/><text x="48" y="81" text-anchor="middle" fill="#fff" font-size="10">✓</text>' +
        '<circle cx="18" cy="48" r="7" fill="#165a62"/><text x="18" y="51" text-anchor="middle" fill="#fff" font-size="10">✓</text>' +
        '<circle cx="78" cy="48" r="7" fill="#165a62"/><text x="78" y="51" text-anchor="middle" fill="#fff" font-size="10">✓</text>' +
        '<text x="18" y="21" text-anchor="middle" fill="#7c2525" font-size="11" font-weight="700">×</text>' +
        '<text x="78" y="21" text-anchor="middle" fill="#7c2525" font-size="11" font-weight="700">×</text>' +
        '<text x="18" y="81" text-anchor="middle" fill="#7c2525" font-size="11" font-weight="700">×</text>' +
        '<text x="78" y="81" text-anchor="middle" fill="#7c2525" font-size="11" font-weight="700">×</text>' +
        '</g></svg>',
    },
    {
      kicker: 'Prise en main · 3 / 3',
      title: 'Placer, Crayon, Exclure & Examiner',
      body: 'Sélectionnez un portrait pour lire son témoignage. Le mode <strong>Crayon</strong> note plusieurs hypothèses visibles côte à côte dans chaque case (maintenez ou survolez pour l’aperçu complet). Vous pourrez revoir cette démo à tout moment depuis <strong>Règles</strong> ou <strong>Réglages</strong>.',
      svg:
        '<svg class="onboard-svg16" viewBox="0 0 260 132" aria-hidden="true">' +
        '<rect x="6" y="6" width="248" height="120" rx="10" fill="#0d222e" stroke="#d9b474" stroke-width="1.4"/>' +
        '<g transform="translate(18 22)" font-family="system-ui,sans-serif">' +
        '<rect x="0" y="0" width="106" height="38" rx="7" fill="#173a48" stroke="#e4bf82" stroke-width="1.3"/>' +
        '<text x="53" y="16" text-anchor="middle" fill="#f3d9a8" font-size="11" font-weight="700">Placer</text>' +
        '<text x="53" y="30" text-anchor="middle" fill="#d8e7ea" font-size="9">Pose un suspect</text>' +
        '<rect x="118" y="0" width="106" height="38" rx="7" fill="#173a48" stroke="#e4bf82" stroke-width="1.3"/>' +
        '<text x="171" y="16" text-anchor="middle" fill="#f3d9a8" font-size="11" font-weight="700">Crayon</text>' +
        '<text x="171" y="30" text-anchor="middle" fill="#d8e7ea" font-size="9">Al · Lu · Ro · Id</text>' +
        '<rect x="0" y="48" width="106" height="38" rx="7" fill="#173a48" stroke="#8aa3ad" stroke-width="1.1"/>' +
        '<text x="53" y="64" text-anchor="middle" fill="#f3d9a8" font-size="11" font-weight="700">Exclure</text>' +
        '<text x="53" y="78" text-anchor="middle" fill="#d8e7ea" font-size="9">Écarte une case</text>' +
        '<rect x="118" y="48" width="106" height="38" rx="7" fill="#173a48" stroke="#8aa3ad" stroke-width="1.1"/>' +
        '<text x="171" y="64" text-anchor="middle" fill="#f3d9a8" font-size="11" font-weight="700">Examiner</text>' +
        '<text x="171" y="78" text-anchor="middle" fill="#d8e7ea" font-size="9">Inspecte sol &amp; meuble</text>' +
        '</g></svg>',
    },
  ];

  let onboardingShownThisLaunch17 = false;
  let onboardingOpen16 = false;
  let onboardingCloseBound16 = false;

  function isOnboardingDone16() {
    return Boolean(onboardingShownThisLaunch17);
  }

  function markOnboardingDone16() {
    onboardingOpen16 = false;
    onboardingShownThisLaunch17 = true;
    try {
      if (global.NocturneLocalStorage) {
        global.NocturneLocalStorage.setItem(ONBOARDING_KEY, '1');
      } else if (global.localStorage) {
        global.localStorage.setItem(ONBOARDING_KEY, '1');
      }
    } catch (_) {}
    return true;
  }

  function bindOnboardingClose16() {
    if (onboardingCloseBound16 || typeof dlg === 'undefined' || !dlg || typeof dlg.addEventListener !== 'function') {
      return;
    }
    onboardingCloseBound16 = true;
    dlg.addEventListener('close', () => {
      if (onboardingOpen16) {
        onboardingOpen16 = false;
        markOnboardingDone16();
      }
    });
  }

  function openOnboarding16(stepIndex) {
    bindOnboardingClose16();
    onboardingOpen16 = true;
    const step = Math.max(0, Math.min(ONBOARDING_STEPS16.length - 1, Number(stepIndex) || 0));
    const item = ONBOARDING_STEPS16[step];
    const isLast = step === ONBOARDING_STEPS16.length - 1;
    const dots = ONBOARDING_STEPS16.map((_, i) =>
      '<span class="onboard-dot16' + (i === step ? ' is-active' : '') + '" aria-hidden="true"></span>',
    ).join('');
    const body =
      '<div class="onboard16" data-step="' +
      step +
      '">' +
      '<div class="onboard-kicker16">' +
      item.kicker +
      '</div>' +
      item.svg +
      '<h3 class="onboard-title16">' +
      item.title +
      '</h3>' +
      '<p class="onboard-body16">' +
      item.body +
      '</p>' +
      '<div class="onboard-dots16" aria-hidden="true">' +
      dots +
      '</div>' +
      '<div class="onboard-actions16">' +
      (step > 0 ? btn('onboardStep16:' + (step - 1), '‹ Précédent', 'onboard-prev16') : '') +
      (isLast
        ? primary('onboardFinish16', 'Commencer à enquêter')
        : primary('onboardStep16:' + (step + 1), 'Suivant ›')) +
      '</div>' +
      '<div class="onboard-foot16">' +
      btn('onboardSkip16', 'Passer · Jouer tout de suite', 'onboard-skip16') +
      '</div>' +
      '</div>';
    if (typeof panel === 'function') {
      panel('Comment enquêter', body);
    }
  }

  function maybeStartOnboarding16() {
    if (onboardingShownThisLaunch17) return false;
    if (typeof dlg !== 'undefined' && dlg && dlg.open) return false;
    onboardingShownThisLaunch17 = true;
    openOnboarding16(0);
    return true;
  }

  // =========================================================================
  // AXE 6 : LISIBILITÉ DES CASES AVEC 3+ SUPPOSITIONS (GRILLE COMPACTE + APERÇU)
  // =========================================================================
  // Jalon 17 : Codes courts uniformes 2 lettres (ex. Ir, Id, In, Is) pour éviter toute confusion I / O / 0
  function codes17(list) {
    const fold = (x) => String(x || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    const letters = (list || []).map((n) => [...String(n || '').replace(/[^\p{L}]/gu, '')]);
    const used = new Set();
    return letters.map((chars, i) => {
      if (!chars.length) return String(i + 1);
      const first = chars[0].toUpperCase();
      let code = chars.length >= 2 ? first + chars[1].toLowerCase() : first;
      if (used.has(fold(code))) {
        let alt = null;
        for (let j = 2; j < chars.length; j++) {
          const candidate = first + chars[j].toLowerCase();
          if (!used.has(fold(candidate))) {
            alt = candidate;
            break;
          }
        }
        code = alt || first + String(i + 1);
      }
      while (used.has(fold(code))) code += '·';
      used.add(fold(code));
      return code;
    });
  }

  function installShortCodeOverride17() {
    global.codes14 = codes17;
  }

  function getCellNoteEntries16(c) {
    if (typeof current !== 'function' || typeof names === 'undefined' || typeof N === 'undefined') {
      return [];
    }
    const notes = current().notes || {};
    const m = notes[c] || 0;
    if (!m) return [];
    const codes = codes17(names);
    const entries = [];
    for (let l = 0; l < names.length; l++) {
      if (m & (1 << l)) {
        entries.push({ kind: 'pencil', code: codes[l], name: names[l] });
      } else if (m & (1 << (N + l))) {
        entries.push({ kind: 'exclude', code: '×' + codes[l], name: names[l] });
      }
    }
    return entries;
  }

  function formatNotesPreviewText16(c, entries) {
    const pencil = entries.filter((e) => e.kind === 'pencil').map((e) => e.name);
    const excl = entries.filter((e) => e.kind === 'exclude').map((e) => e.name);
    const parts = [];
    if (pencil.length) parts.push('Hypothèses : ' + pencil.join(', '));
    if (excl.length) parts.push('Exclus : ' + excl.join(', '));
    return c + ' · ' + parts.join(' · ');
  }

  function syncMultiNotes16() {
    if (typeof document === 'undefined' || typeof root === 'undefined' || !root) return;
    if (typeof home !== 'undefined' && home) return;
    if (typeof S === 'undefined' || S?.phase !== 'play') return;
    const cells = root.querySelectorAll('.game .map .cell');
    if (!cells || !cells.length) return;

    const p = current().p;
    const axes = typeof occupied === 'function' ? occupied(p, moving) : null;
    const esc = typeof escapeName === 'function' ? escapeName : (s) => String(s);

    for (const el of cells) {
      const da = el.getAttribute('data-a') || '';
      if (!da.startsWith('cell:')) continue;
      const c = da.slice(5);
      const occupiedByPawn = p.includes(c);
      const isAxis = !occupiedByPawn && E.open(c) && axes && crossed(axes, c);
      const entries = !occupiedByPawn && !isAxis ? getCellNoteEntries16(c) : [];
      const strongEl = el.querySelector('strong');

      if (entries.length >= 3) {
        const countCls =
          entries.length === 3
            ? 'n3'
            : entries.length === 4
              ? 'n4'
              : entries.length <= 6
                ? 'n6'
                : 'n7plus';
        const preview = formatNotesPreviewText16(c, entries);
        const gridMarkup =
          '<span class="notes-grid16 ' +
          countCls +
          '" data-count="' +
          entries.length +
          '">' +
          entries
            .map(
              (item) =>
                '<span class="note-chip16' +
                (item.kind === 'exclude' ? ' is-excl' : '') +
                '">' +
                esc(item.code) +
                '</span>',
            )
            .join('') +
          '</span>';
        if (strongEl) {
          strongEl.className = 'notes-box16 notes-badge17 ' + countCls;
          strongEl.innerHTML = gridMarkup;
        }
        el.classList.add('has-multi-notes16');
        el.setAttribute('title', preview);
        el.setAttribute('data-notes-preview', preview);
      } else if (entries.length > 0) {
        const preview = formatNotesPreviewText16(c, entries);
        const singleCls = entries.length === 1 ? 'n1' : 'n2';
        if (strongEl) {
          strongEl.className = 'notes-badge17 ' + singleCls;
          strongEl.innerHTML =
            '<span class="notes-inline17 ' +
            singleCls +
            '" data-count="' +
            entries.length +
            '">' +
            entries
              .map(
                (item) =>
                  '<span class="note-chip16' +
                  (item.kind === 'exclude' ? ' is-excl' : '') +
                  '">' +
                  esc(item.code) +
                  '</span>',
              )
              .join('') +
            '</span>';
        }
        el.classList.remove('has-multi-notes16');
        el.setAttribute('title', preview);
        el.setAttribute('data-notes-preview', preview);
      } else {
        el.classList.remove('has-multi-notes16');
        el.removeAttribute('data-notes-preview');
        el.removeAttribute('title');
      }
    }
  }

  let previewEl16 = null;
  let previewTimer16 = null;

  function showNotesPreview16(cellEl, opts) {
    if (typeof document === 'undefined' || !cellEl) return;
    const text = cellEl.getAttribute('data-notes-preview');
    if (!text) return;
    clearTimeout(previewTimer16);
    previewTimer16 = null;
    if (!previewEl16 || !previewEl16.isConnected) {
      previewEl16 = document.createElement('div');
      previewEl16.id = 'notes-preview16';
      previewEl16.className = 'notes-preview16';
      previewEl16.setAttribute('role', 'tooltip');
      previewEl16.hidden = true;
      document.body.appendChild(previewEl16);
    }
    previewEl16.textContent = text;
    previewEl16.hidden = false;
    const autoHideMs = opts && Number(opts.autoHideMs) > 0 ? Number(opts.autoHideMs) : 0;
    if (autoHideMs > 0) {
      previewTimer16 = setTimeout(() => {
        previewTimer16 = null;
        if (previewEl16) previewEl16.hidden = true;
      }, autoHideMs);
    }
  }

  function hideNotesPreview16() {
    clearTimeout(previewTimer16);
    previewTimer16 = null;
    if (previewEl16) previewEl16.hidden = true;
  }

  // =========================================================================
  // INITIALISATION IMMÉDIATE AU CHARGEMENT DU MODULE
  // =========================================================================
  registerExtraCampaignCases();
  registerExtraFreeExtremeCases17();
  installCampaignOverrides();
  installShortCodeOverride17();
  installPaletteOverride();
  installPortraitFallbackOverride();

  const api = Object.freeze({
    ONBOARDING_KEY,
    EXTRA_CAMPAIGN_IDS: EXTRA_CAMPAIGN_CASES.map((c) => c.id),
    EXTRA_FREE_EXTREME_IDS17: EXTRA_FREE_EXTREME_CASES17.map((c) => c.id),
    codes17,
    ROOM_PALETTE16: ROOM_PALETTE16.slice(),
    getFreeSynopsis16,
    renderFreeSynopsisCard16,
    syncFreeSynopsisBanner16,
    computeRoomPalette16,
    renderPortraitFallback16,
    auditPortraits16,
    isOnboardingDone16,
    markOnboardingDone16,
    openOnboarding16,
    maybeStartOnboarding16,
    getCellNoteEntries16,
    syncMultiNotes16,
    showNotesPreview16,
    hideNotesPreview16,
  });

  global.NocturneJalon16 = api;
  global.getFreeSynopsis16 = getFreeSynopsis16;
  global.renderFreeSynopsisCard16 = renderFreeSynopsisCard16;
  global.syncFreeSynopsisBanner16 = syncFreeSynopsisBanner16;
  global.openOnboarding16 = openOnboarding16;
  global.isOnboardingDone16 = isOnboardingDone16;
  global.markOnboardingDone16 = markOnboardingDone16;
  global.maybeStartOnboarding16 = maybeStartOnboarding16;
  global.syncMultiNotes16 = syncMultiNotes16;
  global.showNotesPreview16 = showNotesPreview16;
  global.hideNotesPreview16 = hideNotesPreview16;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
