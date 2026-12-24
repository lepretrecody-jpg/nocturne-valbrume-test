/* NOCTURNE · La minute absente — Extensions Jalon 19 (Version 1.0.0)
 *
 * 1. Déduction 100 % humaine sans pari (deductions19) : Singles, Verrous d'axes (size=1),
 *    Solitude directe de la victime, Axes cachés, Paires d'axes (size=2) et Duo final —
 *    zéro bifurcation, zéro triplet opaque, zéro coup de chance sur 62/62 grilles.
 * 2. Restauration des 34 témoignages Facile & Moyen d'origine + ambiguïté littéraire sobre
 *    uniquement sur les 22 dossiers Difficile / Expert / Extrême + 6 nouvelles Extrême.
 * 3. Décors nocturnes inédits pour le Chapitre II (« L’heure d’ombre », Dossiers 09–11) :
 *    palette cyanotype / cuivre / ardoise (ΔE >= 38), 3 textures architecturales SVG dédiées
 *    (tôles rivetées, arcs de marégraphe, parquet chevron chambre forte) et cadre nuit/cuivre.
 */
(function (global) {
  'use strict';

  const UPGRADED_CLUES18 = {"valbrume-005": [{"rule": ["on", "tapis"], "text": "Agathe se trouvait sur le tapis.", "lead": "Comparez les deux colonnes du tapis avec la position de Zoé."}, {"rule": ["and", ["row", 3], ["notRooms", ["C"]]], "text": "Basile était sur la ligne 3, hors de l’index.", "lead": "Suivez la ligne 3 en écartant la ou les pièces exclues, puis croisez avec les colonnes."}, {"rule": ["room", "E"], "text": "Diane consultait les dossiers de la salle bleue.", "lead": "Au lieu de partir de Diane, cherchez quelles colonnes les autres témoins permettent déjà d’écarter."}, {"rule": ["room", "A"], "text": "Hugo consultait les plans dans la salle des plans.", "lead": "La salle des plans se rétrécit. Vérifiez aussi son prolongement en dessous."}, {"rule": ["and", ["beside", "coffre"], ["row", 6]], "text": "Zoé était à côté du coffre-fort, ligne 6.", "lead": "Vérifiez les quatre côtés du coffre puis la ligne annoncée."}, {"rule": ["notRooms", ["B", "F"]], "text": "On n’a vu Awa ni dans les fonds, ni dans le greffe.", "lead": "Écartez ces 2 pièces pour Awa, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["and", ["room", "C"], ["row", 2]], "text": "Émile réglait la pendule dans la salle Index, ligne 2.", "lead": "Croisez les colonnes encore disponibles avec la ligne indiquée dans Index."}, {"rule": ["notRooms", ["B", "C", "D"]], "text": "On n’a vu Jun ni dans les fonds, ni dans l’index, ni dans le cabinet.", "lead": "Écartez ces 3 pièces pour Jun, puis laissez les lignes et colonnes réservées refermer ses cases."}], "douane-001": [{"rule": ["notRooms", ["A", "C", "F"]], "text": "Flore ne se trouvait ni dans la pesée, ni dans les coffres, ni dans les scellés.", "lead": "Écartez ces 3 pièces pour Flore, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["on", "chaise"], "text": "Abel était sur une chaise.", "lead": "Comparez la ligne de chaque siège à celle de Nina."}, {"rule": ["and", ["beside", "coffre"], ["row", 2]], "text": "Nina était à côté d’un coffre-fort, ligne 2.", "lead": "Le lit réserve une colonne. Vérifiez aussi les côtés du coffre du sas."}, {"rule": ["room", "A"], "text": "Oscar se trouvait à la pesée.", "lead": "Suivez la pesée jusqu’au tapis et vérifiez les axes libres."}, {"rule": ["or", ["beside", "caisse"], ["room", "E"]], "text": "Mei se trouvait à côté d’une caisse ou dans le guichet.", "lead": "Croisez les cases proches d’une caisse et celles du guichet avec les axes déjà réservés."}, {"rule": ["inRooms", ["A", "C"]], "text": "Un témoin a aperçu Rudy dans la pesée ou dans les coffres.", "lead": "Limitez vos hypothèses pour Rudy à ces deux pièces et suivez les axes déjà verrouillés."}, {"rule": ["and", ["room", "D"], ["row", 4]], "text": "Tara attendait au hangar, ligne 4.", "lead": "Les deux chaises sont alignées. Que cela interdit-il à Tara dans le hangar ?"}, {"rule": ["on", "lit"], "text": "Gus était sur le lit.", "lead": "Le lit traverse deux lignes. Laquelle Nina occupe-t-elle forcément ?"}], "libre-06": [{"rule": ["and", ["room", "E"], ["notBeside", "caisse"]], "text": "Maud se trouvait dans la galerie, loin de toute caisse.", "lead": "Dans la galerie, écartez toute case touchant une caisse (hors diagonale)."}, {"rule": ["or", ["beside", "valise"], ["beside", "plante"]], "text": "Hugo se tenait à côté d’une valise ou d’une plante.", "lead": "Comparez les cases voisines de ces deux objets dans leurs pièces respectives, puis éliminez par les axes."}, {"rule": ["or", ["beside", "table"], ["room", "C"]], "text": "Léo se trouvait à côté d’une table ou dans le salon.", "lead": "Croisez les cases proches d’une table et celles du salon avec les axes déjà réservés."}, {"rule": ["beside", "chaise"], "text": "Lucie se trouvait à côté de la chaise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "B"], ["row", 2]], "text": "Jade se trouvait dans le patio, ligne 2.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "F"], ["row", 6]], "text": "Sami se trouvait dans l’atelier, ligne 6.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "A"], ["row", 1]], "text": "Anna se trouvait dans la serre, ligne 1.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}], "libre-07": [{"rule": ["notRooms", ["B", "D", "E"]], "text": "On n’a vu Théo ni dans le hangar, ni dans l’atelier, ni dans la galerie.", "lead": "Écartez ces 3 pièces pour Théo, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["and", ["room", "C"], ["row", 4]], "text": "Éva se trouvait sur le quai, ligne 4.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["inRooms", ["A", "F"]], "text": "Un témoin a aperçu Lila dans le dépôt ou dans le bureau.", "lead": "Limitez vos hypothèses pour Lila à ces deux pièces et suivez les axes déjà verrouillés."}, {"rule": ["and", ["row", 5], ["notRooms", ["D"]]], "text": "Tom était sur la ligne 5, hors de l’atelier.", "lead": "Suivez la ligne 5 en écartant la ou les pièces exclues, puis croisez avec les colonnes."}, {"rule": ["beside", "étagère"], "text": "Alice se trouvait à côté de l’étagère.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "A"], ["row", 2]], "text": "Jules se trouvait dans le dépôt, ligne 2.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["beside", "plante"], "text": "Paul se trouvait à côté de la plante.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "presse"], "text": "Nina se trouvait à côté de la presse.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}], "marees-02": [{"rule": ["or", ["beside", "caisse"], ["beside", "coffre"]], "text": "Élie se tenait à côté d’une caisse ou d’un coffre-fort.", "lead": "Comparez les cases voisines de ces deux objets dans leurs pièces respectives, puis éliminez par les axes."}, {"rule": ["beside", "tapis"], "text": "Jean se trouvait à côté du tapis.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "coffre"], "text": "Mina se trouvait à côté d’un coffre-fort.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "E"], ["row", 8]], "text": "Luce se trouvait sous la verrière, ligne 8.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["or", ["beside", "étagère"], ["room", "D"]], "text": "Idris se trouvait à côté d’une étagère ou dans la galerie.", "lead": "Croisez les cases proches d’une étagère et celles de la galerie avec les axes déjà réservés."}, {"rule": ["and", ["room", "D"], ["row", 4]], "text": "Olga se trouvait dans la galerie, ligne 4.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["or", ["beside", "valise"], ["beside", "tapis"]], "text": "Nino se tenait à côté d’une valise ou d’un tapis.", "lead": "Comparez les cases voisines de ces deux objets dans leurs pièces respectives, puis éliminez par les axes."}], "marees-03": [{"rule": ["and", ["row", 1], ["notRooms", ["A"]]], "text": "Berthe était sur la ligne 1, hors de la lanterne.", "lead": "Suivez la ligne 1 en écartant la ou les pièces exclues, puis croisez avec les colonnes."}, {"rule": ["and", ["room", "E"], ["row", 8]], "text": "Émile se trouvait dans la réserve, ligne 8.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "D"], ["row", 7]], "text": "Salomé se trouvait dans la galerie, ligne 7.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["or", ["beside", "caisse"], ["beside", "valise"]], "text": "Alain se tenait à côté d’une caisse ou d’une valise.", "lead": "Comparez les cases voisines de ces deux objets dans leurs pièces respectives, puis éliminez par les axes."}, {"rule": ["and", ["room", "D"], ["notBeside", "chaise"]], "text": "Clara se trouvait dans la galerie, loin de toute chaise.", "lead": "Dans la galerie, écartez toute case touchant une chaise (hors diagonale)."}, {"rule": ["or", ["beside", "valise"], ["beside", "étagère"]], "text": "Édith se tenait à côté d’une valise ou d’une étagère.", "lead": "Comparez les cases voisines de ces deux objets dans leurs pièces respectives, puis éliminez par les axes."}, {"rule": ["on", "tapis"], "text": "Louis se trouvait sur le tapis.", "lead": "Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."}, {"rule": ["and", ["room", "C"], ["row", 3]], "text": "Léna se trouvait dans l’atelier, ligne 3.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}], "pli-voiles": [{"rule": ["beside", "caisse"], "text": "Luis se trouvait à côté de la caisse.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["room", "B"], "text": "Côme se trouvait dans la réserve.", "lead": "Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."}, {"rule": ["and", ["room", "F"], ["row", 5]], "text": "Inès se trouvait dans le hangar, ligne 5.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["on", "chaise"], "text": "Axel se trouvait sur une chaise.", "lead": "Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."}, {"rule": ["beside", "valise"], "text": "Nina se trouvait à côté de la valise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["or", ["beside", "étagère"], ["beside", "chaise"]], "text": "Édith se tenait à côté d’une étagère ou d’une chaise.", "lead": "Comparez les cases voisines de ces deux objets dans leurs pièces respectives, puis éliminez par les axes."}, {"rule": ["and", ["room", "C"], ["row", 1]], "text": "Joël se trouvait dans le salon, ligne 1.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}], "pli-poste": [{"rule": ["and", ["room", "C"], ["row", 2]], "text": "Luc se trouvait dans le dépôt, ligne 2.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["beside", "table"], "text": "Jade se trouvait à côté de la table.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "plante"], "text": "Pierre se trouvait à côté de la plante.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "valise"], "text": "Alba se trouvait à côté de la valise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "F"], ["row", 4]], "text": "Denis se trouvait dans le hall, ligne 4.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "B"], ["row", 1]], "text": "Mona se trouvait dans le bureau, ligne 1.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["beside", "étagère"], "text": "Idris se trouvait à côté d’une étagère.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "G"], ["row", 6]], "text": "Léna se trouvait dans l’atelier, ligne 6.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}], "hauts-loge": [{"rule": ["and", ["room", "F"], ["row", 7]], "text": "Albert était dans la zone « Entrée », ligne 7.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["notRooms", ["B", "E", "F"]], "text": "Agata ne se trouvait ni dans le hall, ni dans la galerie, ni dans l’entrée.", "lead": "Écartez ces 3 pièces pour Agata, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["and", ["room", "H"], ["row", 6]], "text": "Louis était dans la zone « Réserve », ligne 6.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["beside", "coffre"], "text": "Nora était à côté d’un coffre-fort.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["notRooms", ["E", "F", "G"]], "text": "On n’a vu Victor ni dans la galerie, ni dans l’entrée, ni dans l’atelier.", "lead": "Écartez ces 3 pièces pour Victor, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["beside", "caisse"], "text": "Mina était à côté de la caisse.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "A"], ["row", 1]], "text": "Yves était dans la zone « Loge », ligne 1.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}], "hauts-etoile": [{"rule": ["notRooms", ["G", "H"]], "text": "Irène ne se trouvait ni dans la loge, ni dans la réserve.", "lead": "Écartez ces 2 pièces pour Irène, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["and", ["room", "E"], ["row", 5]], "text": "Simon se trouvait dans l’atelier, ligne 5.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "H"], ["row", 9]], "text": "Marie se trouvait dans la réserve, ligne 9.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["beside", "valise"], "text": "Malik se trouvait à côté de la valise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "coffre"], "text": "Alice se trouvait à côté du coffre-fort.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "C"], ["row", 2]], "text": "Anton se trouvait dans le salon, ligne 2.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "I"], ["row", 7]], "text": "Kaori se trouvait dans le dépôt, ligne 7.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["beside", "caisse"], "text": "Eli se trouvait à côté d’une caisse.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}], "tram-cadrans": [{"rule": ["beside", "valise"], "text": "Armand se trouvait à côté de la valise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["notRooms", ["D", "E", "H"]], "text": "Ninon ne se trouvait ni dans le polissage, ni dans la réserve, ni dans les archives.", "lead": "Écartez ces 3 pièces pour Ninon, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["and", ["room", "C"], ["row", 1]], "text": "Émile se trouvait dans la zone « Stock », ligne 1.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "B"], ["row", 2]], "text": "Cléo se trouvait dans la zone « Montage », ligne 2.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "F"], ["row", 6]], "text": "Charles se trouvait dans la zone « Atelier », ligne 6.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["or", ["beside", "table"], ["beside", "chaise"]], "text": "Lucie se tenait à côté d’une table ou d’une chaise.", "lead": "Comparez les cases voisines de ces deux objets dans leurs pièces respectives, puis éliminez par les axes."}, {"rule": ["beside", "chaise"], "text": "Gina se trouvait à côté d’une chaise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}], "tram-depot": [{"rule": ["beside", "table"], "text": "Anna se trouvait à côté d’une table.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["notRooms", ["B", "D", "G"]], "text": "Victor ne se trouvait ni dans l’atelier, ni dans le guichet, ni dans le dépôt.", "lead": "Écartez ces 3 pièces pour Victor, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["beside", "plante"], "text": "Blanche se trouvait à côté d’une plante.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["on", "tapis"], "text": "Félix se trouvait sur le tapis.", "lead": "Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."}, {"rule": ["and", ["room", "A"], ["row", 1]], "text": "Alice se trouvait dans la zone « Remise », ligne 1.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["room", "A"], "text": "Fernand se trouvait dans la zone « Remise ».", "lead": "Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."}, {"rule": ["and", ["room", "F"], ["row", 6]], "text": "Berthe se trouvait dans la zone « Hangar », ligne 6.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["inRooms", ["E", "I"]], "text": "Côme se trouvait dans la cour ou dans la régie.", "lead": "Limitez vos hypothèses pour Côme à ces deux pièces et suivez les axes déjà verrouillés."}], "rives-poids": [{"rule": ["or", ["beside", "coffre"], ["beside", "caisse"]], "text": "Noémie se tenait à côté d’un coffre-fort ou d’une caisse.", "lead": "Comparez les cases voisines de ces deux objets dans leurs pièces respectives, puis éliminez par les axes."}, {"rule": ["beside", "table"], "text": "Paul était à côté d’une table.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["room", "E"], "text": "Berthe était dans la zone « Bureau ».", "lead": "Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."}, {"rule": ["and", ["room", "A"], ["row", 1]], "text": "Éric était dans la zone « Cabine », ligne 1.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["beside", "chaise"], "text": "Alice était à côté d’une chaise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["room", "H"], "text": "Sami était dans la zone « Accès ».", "lead": "Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."}, {"rule": ["and", ["room", "G"], ["row", 7]], "text": "Nina était dans la zone « Poulie », ligne 7.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}], "rives-ecluse": [{"rule": ["and", ["room", "D"], ["row", 3]], "text": "Anaïs était dans la zone « Bassin », ligne 3.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["beside", "caisse"], "text": "Alban était à côté d’une caisse.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "plante"], "text": "Mireille était à côté d’une plante.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "valise"], "text": "Daniel était à côté de la valise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "F"], ["row", 4]], "text": "Inès était dans la zone « Hangar », ligne 4.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "A"], ["row", 1]], "text": "Rémy était dans la zone « Écluse », ligne 1.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["room", "C"], "text": "Elsa était dans la zone « Loge ».", "lead": "Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."}, {"rule": ["and", ["room", "H"], ["row", 7]], "text": "Léo était dans la zone « Atelier », ligne 7.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}], "noir-ormes": [{"rule": ["beside", "chaise"], "text": "Véra était à côté d’une chaise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "E"], ["row", 5]], "text": "Armand était dans la zone « Galerie », ligne 5.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "A"], ["row", 1]], "text": "Jeanne était dans la zone « Salon », ligne 1.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["room", "D"], "text": "Émile était dans la zone « Étude ».", "lead": "Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."}, {"rule": ["beside", "tapis"], "text": "Diane était à côté du tapis.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "coffre"], "text": "Léandre était à côté d’un coffre-fort.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "table"], "text": "Inès était à côté d’une table.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "G"], ["row", 9]], "text": "Paule était dans la zone « Office », ligne 9.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}], "noir-cercle": [{"rule": ["beside", "étagère"], "text": "Hugo était à côté d’une étagère.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["room", "F"], "text": "Alice était dans la zone « Bureau ».", "lead": "Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."}, {"rule": ["beside", "plante"], "text": "Simon était à côté d’une plante.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "B"], ["row", 3]], "text": "Élise était dans la zone « Entrée », ligne 3.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["beside", "caisse"], "text": "Marc était à côté d’une caisse.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["room", "A"], "text": "Adèle était dans la zone « Club ».", "lead": "Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."}, {"rule": ["beside", "table"], "text": "Yanis était à côté d’une table.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "coffre"], "text": "Zoé était à côté d’un coffre-fort.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}], "noir-bal": [{"rule": ["beside", "étagère"], "text": "Iris était à côté d’une étagère.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["and", ["room", "A"], ["row", 2]], "text": "René était dans la zone « Bal », ligne 2.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "H"], ["row", 6]], "text": "Anaïs était dans la zone « Balcon », ligne 6.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["and", ["room", "C"], ["row", 1]], "text": "Jules était dans la zone « Atelier », ligne 1.", "lead": "Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}, {"rule": ["beside", "chaise"], "text": "Agnès était à côté d’une chaise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "caisse"], "text": "Maxime était à côté d’une caisse.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "valise"], "text": "Léa était à côté d’une valise.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}, {"rule": ["beside", "coffre"], "text": "Alba était à côté d’un coffre-fort.", "lead": "Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}], "valbrume-013": [{"rule": ["and", ["room", "F"], ["row", 5]], "text": "Clarisse surveillait le palier, sur la cinquième ligne.", "lead": "La cinquième ligne ne traverse le palier que sur deux cases. Comparez-les aux colonnes déjà contraintes."}, {"rule": ["beside", "caisse"], "text": "Benoît se tenait à côté de la caisse.", "lead": "Les murs du mécanisme coupent les voisins de la caisse. Vérifiez quelles lignes restent libres."}, {"rule": ["and", ["room", "G"], ["row", 6]], "text": "Nadia rangeait un cahier dans les archives, ligne 6.", "lead": "Dans les archives, la plante et le mur réduisent la sixième ligne. Croisez ensuite avec le coffre et le palier."}, {"rule": ["beside", "valise"], "text": "Romain attendait à côté de la valise.", "lead": "Repérez les deux cases libres touchant la valise dans le cabinet sans franchir la cloison."}, {"rule": ["notRooms", ["A", "B", "G"]], "text": "On n’a vu Sabine ni dans le beffroi, ni dans le balancier, ni dans les archives.", "lead": "Écartez ces 3 pièces pour Sabine, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["and", ["room", "A"], ["row", 2]], "text": "Thibaut réglait le tambour au beffroi, ligne 2.", "lead": "La table occupe le bord gauche du beffroi : comparez les deux cases restantes sur la deuxième ligne."}], "valbrume-014": [{"rule": ["and", ["room", "C"], ["row", 3]], "text": "Estelle mesurait une toile à la voilerie, ligne 3.", "lead": "La troisième ligne traverse la voilerie sur trois cases : confrontez-les au second témoin présent dans la même salle."}, {"rule": ["beside", "coffre"], "text": "Damien se trouvait à côté d’un coffre-fort.", "lead": "Deux coffres-forts existent sur le plan : comparez leurs voisins possibles à la lumière des lignes déjà prises."}, {"rule": ["room", "C"], "text": "Margot travaillait dans la voilerie.", "lead": "Estelle et Margot partagent la voilerie : quelles colonnes et lignes s’ouvrent une fois leur duo pris en compte ?"}, {"rule": ["and", ["room", "G"], ["row", 7]], "text": "Xavier vérifiait les amarres sur le quai, ligne 7.", "lead": "Sur la septième ligne du quai, seules deux colonnes sont accessibles : observez leurs impacts sur la cale sèche."}, {"rule": ["beside", "plante"], "text": "Camille s’était arrêtée à côté de la plante.", "lead": "Dans le dépôt, la plante touche trois cases libres. L’une bloque un axe indispensable plus haut."}, {"rule": ["and", ["room", "A"], ["row", 2]], "text": "Gaspard inspectait la cale sèche, ligne 2.", "lead": "Comparez la deuxième ligne de la cale sèche avec l’autre témoin présent dans la même pièce."}, {"rule": ["room", "A"], "text": "Hélène contrôlait la coque en cale sèche.", "lead": "La caisse bloque une case en cale sèche. Croisez les colonnes libres entre Gaspard, Hélène et le dépôt."}], "valbrume-015": [{"rule": ["notRooms", ["C", "E", "I"]], "text": "On n’a vu Béatrice ni dans l’optique, ni dans le quart, ni dans la passerelle.", "lead": "Écartez ces 3 pièces pour Béatrice, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["beside", "chaise"], "text": "Quentin se tenait à côté d’une chaise.", "lead": "Deux chaises sont réparties entre la salle basse et la réserve : croisez leurs côtés libres avec les lignes déjà verrouillées."}, {"rule": ["beside", "table"], "text": "Solène consultait un plan à côté d’une table.", "lead": "Trois tables jalonnent le phare : repérez celles dont les côtés restent disponibles après les contraintes de lignes."}, {"rule": ["beside", "valise"], "text": "Mathieu attendait à côté d’une valise.", "lead": "Comparez les deux valises (optique et passerelle) en vérifiant les cloisons et la pièce de Germain."}, {"rule": ["and", ["room", "A"], ["row", 2]], "text": "Pauline réglait le miroir dans la lanterne, ligne 2.", "lead": "La lanterne se resserre sur la deuxième ligne ; confrontez ses colonnes à celles de la salle basse."}, {"rule": ["and", ["room", "F"], ["row", 9]], "text": "Olivier surveillait la salle basse, ligne 9.", "lead": "La neuvième ligne de la salle basse n’offre que deux cases, qui conditionnent immédiatement les colonnes A et B."}, {"rule": ["and", ["room", "F"], ["row", 6]], "text": "Valérie se trouvait dans la salle basse, ligne 6.", "lead": "Sur la ligne 6, vérifiez les colonnes accessibles dans la salle basse."}, {"rule": ["inRooms", ["G", "H"]], "text": "Arnaud se trouvait dans la réserve ou dans la vigie.", "lead": "Limitez vos hypothèses pour Arnaud à ces deux pièces et suivez les axes déjà verrouillés."}], "libre-extreme-01": [{"rule": ["beside", "valise"], "text": "Irène vérifiait un mouvement à côté d’une valise.", "lead": "Deux valises se font face dans la réserve : leurs cloisons ne laissent que deux cases libres sur la même colonne."}, {"rule": ["room", "C"], "text": "Victor surveillait les moules dans la fonderie.", "lead": "La fonderie couvre trois lignes en haut à droite ; croisez ses colonnes avec le couloir et le vestibule."}, {"rule": ["room", "B"], "text": "Céleste relevait les cotes dans la salle du cadran.", "lead": "Entre les étagères et la colonne d’Irène, le cadran se réduit dès que les axes voisins sont réservés."}, {"rule": ["notRooms", ["E", "H", "I"]], "text": "On n’a vu Bastien ni dans le bureau, ni dans le vestibule, ni dans la loge.", "lead": "Écartez ces 3 pièces pour Bastien, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["and", ["room", "H"], ["row", 9]], "text": "Noémie contrôlait le registre dans le vestibule, ligne 9.", "lead": "La caisse coupe la neuvième ligne du vestibule : il ne reste que deux colonnes à arbitrer avec la victime."}, {"rule": ["room", "G"], "text": "Gaspard inventoriait les ressorts dans la réserve.", "lead": "Les valises et la plante découpent la réserve ; utilisez les réservations d’axes pour isoler sa ligne."}, {"rule": ["inRooms", ["C", "F"]], "text": "Margaux se trouvait dans la fonderie ou dans la verrière.", "lead": "Limitez vos hypothèses pour Margaux à ces deux pièces et suivez les axes déjà verrouillés."}, {"rule": ["and", ["room", "D"], ["row", 3]], "text": "Laurent faisait sa ronde dans le couloir, ligne 3.", "lead": "Sur la troisième ligne, le couloir occupe trois colonnes à gauche : confrontez-les aux bords des tables."}], "libre-extreme-02": [{"rule": ["notRooms", ["E", "G", "H"]], "text": "On n’a vu Isidore ni dans le dépôt, ni dans le caveau, ni dans la galerie.", "lead": "Écartez ces 3 pièces pour Isidore, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"rule": ["inRooms", ["A", "C"]], "text": "Delphine se trouvait dans la rotonde ou dans la cartothèque.", "lead": "Limitez vos hypothèses pour Delphine à ces deux pièces et suivez les axes déjà verrouillés."}, {"rule": ["room", "F"], "text": "Édouard vérifiait les verrous de la crypte.", "lead": "La septième ligne de la crypte appartient déjà à Amélie : réduisez les colonnes restantes de la crypte."}, {"rule": ["and", ["room", "B"], ["row", 2]], "text": "Camille se trouvait dans le vestibule, ligne 2.", "lead": "Sur la ligne 2, vérifiez les colonnes accessibles dans le vestibule."}, {"rule": ["and", ["room", "C"], ["row", 3]], "text": "Sébastien relevait un relevé de marée en cartothèque, ligne 3.", "lead": "La plante bloque l’angle droit de la troisième ligne : seules deux colonnes restent ouvertes en cartothèque."}, {"rule": ["room", "H"], "text": "Fabienne rangeait ses burins dans la galerie.", "lead": "Entre les tables et l’étagère, la galerie se referme dès que les lignes basses du caveau sont fixées."}, {"rule": ["beside", "chaise"], "text": "Léonard faisait halte à côté d’une chaise.", "lead": "Comparez les deux chaises (rotonde et caveau) avec la solitude de la victime et les axes de la crypte."}, {"rule": ["and", ["room", "F"], ["row", 7]], "text": "Amélie recopiait une carte marine dans la crypte, ligne 7.", "lead": "Deux colonnes seulement en ligne 7 de la crypte : elles gouvernent immédiatement le haut gauche du plan."}]};
  const EXTRA_CAMPAIGN_CHAPTER2_18 = [{"id": "valbrume-c2-01", "version": 1, "mode": "campagne", "level": 4, "decor": 0, "soundscape": 0, "chime": 208, "labels": {"A": "Chantier", "B": "Cale sèche", "C": "Forge", "D": "Charpente", "E": "Treuil", "F": "Soute", "G": "Quai", "H": "Guérite", "I": "Bureau"}, "rooms": ["AAABBBCCC", "AAABBBCCC", "DDDBBBCCC", "DDDEEEIII", "DDDEEEIII", "FFGEEEHII", "FFGGGHHHI", "FFFGGHHHI", "FFFGGHHHH"], "objects": [{"id": "o0", "kind": "établi", "cells": ["H3"], "occupiable": false}, {"id": "o1", "kind": "établi", "cells": ["F9"], "occupiable": false}, {"id": "o2", "kind": "tonneau", "cells": ["I5"], "occupiable": false}, {"id": "o3", "kind": "tonneau", "cells": ["H2"], "occupiable": false}, {"id": "o4", "kind": "vitrine", "cells": ["E4"], "occupiable": false}, {"id": "o5", "kind": "vitrine", "cells": ["G9"], "occupiable": false}, {"id": "o6", "kind": "statue", "cells": ["C5"], "occupiable": false}, {"id": "o7", "kind": "statue", "cells": ["F3"], "occupiable": false}, {"id": "o8", "kind": "lanterne", "cells": ["B4"], "occupiable": false}, {"id": "o9", "kind": "lanterne", "cells": ["F4"], "occupiable": false}, {"id": "o10", "kind": "colonne", "cells": ["C7"], "occupiable": false}, {"id": "o11", "kind": "colonne", "cells": ["E1"], "occupiable": false}, {"id": "o12", "kind": "fauteuil", "cells": ["I9"], "occupiable": true}, {"id": "o13", "kind": "fauteuil", "cells": ["D1"], "occupiable": true}, {"id": "o14", "kind": "caillebotis", "cells": ["H7", "H8"], "occupiable": true}], "victim": "Cyprien", "victimId": "p8", "suspects": [{"id": "p0", "name": "Inès", "job": "Charpentière", "rule": ["notRooms", ["B", "E"]], "text": "Inès ne se trouvait ni dans la cale sèche, ni dans le treuil.", "lead": "Écartez ces 2 pièces pour Inès, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"id": "p1", "name": "Armand", "job": "Grutier", "rule": ["notRooms", ["C", "E"]], "text": "On n’a vu Armand ni dans la forge, ni dans le treuil.", "lead": "Écartez ces 2 pièces pour Armand, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"id": "p2", "name": "Mireille", "job": "Inspectrice", "rule": ["beside", "fauteuil"], "text": "Mireille se tenait à côté d’un fauteuil.", "lead": "Repérez les cases libres touchant un fauteuil dans la même pièce."}, {"id": "p3", "name": "Damien", "job": "Soudeur", "rule": ["on", "caillebotis"], "text": "Damien avait pris place sur un caillebotis.", "lead": "Repérez les cases occupables couvertes par un caillebotis et croisez avec les axes libres."}, {"id": "p4", "name": "Solange", "job": "Comptable", "rule": ["and", ["room", "B"], ["row", 3]], "text": "Solange se trouvait dans la cale sèche, ligne 3.", "lead": "Sur la ligne 3, vérifiez les colonnes accessibles dans la cale sèche."}, {"id": "p5", "name": "Florent", "job": "Mécanicien", "rule": ["and", ["room", "D"], ["notBeside", "lanterne"]], "text": "Florent se trouvait dans la charpente, loin de toute lanterne.", "lead": "Dans la charpente, écartez toute case touchant une lanterne (hors diagonale)."}, {"id": "p6", "name": "Nadine", "job": "Veilleuse", "rule": ["and", ["row", 8], ["notRooms", ["F", "H"]]], "text": "Nadine était sur la ligne 8, ni dans la soute, ni dans la guérite.", "lead": "Suivez la ligne 8 en écartant la ou les pièces exclues, puis croisez avec les colonnes."}, {"id": "p7", "name": "Hervé", "job": "Contremaître", "rule": ["inRooms", ["C", "D"]], "text": "Un témoin a aperçu Hervé dans la forge ou dans la charpente.", "lead": "Limitez vos hypothèses pour Hervé à ces deux pièces et suivez les axes déjà verrouillés."}], "chapter": ["Le chantier des brumes", "Cale sèche du Bassin Sud", "02 h 14", "Le rivet fendu", "Chapitre II · Dossier 09", "Examiner le rivet", "Deux heures quatorze : la pompe de la cale sèche s’étouffe sous un brouillard épais. Un second registre, caché sous la quille du remorqueur, a été ouvert de force.", "Cyprien, chef de bassin, est retrouvé sans vie alors que huit ouvriers de nuit affirment ne pas avoir quitté leur poste.", "Chapitre II · Extrême 9 × 9 : 100 % déductible sans pari. Appuyez-vous sur les réservations de lignes, les exclusions de pièces et la solitude de la victime.", "Le rivet fendu dans la boîte à outils de {n} porte la même trace de lime que le verrou du registre. Seul avec Cyprien à 02 h 14, {n} voulait enterrer le nom du second commanditaire."], "portraits": {"Inès": ["tram", 9], "Armand": ["tram", 24], "Mireille": ["tram", 11], "Damien": ["tram", 26], "Solange": ["tram", 13], "Florent": ["tram", 29], "Nadine": ["tram", 14], "Hervé": ["tram", 31], "Cyprien": ["tram", 33]}, "chapterNum": 2, "campaignOrder": 9}, {"id": "valbrume-c2-02", "version": 1, "mode": "campagne", "level": 4, "decor": 2, "soundscape": 2, "chime": 175, "labels": {"A": "Station", "B": "Galerie", "C": "Optique", "D": "Escalier", "E": "Chambre", "F": "Salle basse", "G": "Réserve", "H": "Timonerie", "I": "Passerelle"}, "rooms": ["AAAABBCCC", "AAAABBCCC", "AAADBBCCC", "DDDDDEEII", "DDFFFEEII", "FFFFGEEII", "FFGGGHHII", "FFGGGHHHI", "FFGGGGHHH"], "objects": [{"id": "o0", "kind": "établi", "cells": ["I9"], "occupiable": false}, {"id": "o1", "kind": "établi", "cells": ["I2"], "occupiable": false}, {"id": "o2", "kind": "tonneau", "cells": ["B2"], "occupiable": false}, {"id": "o3", "kind": "tonneau", "cells": ["D8"], "occupiable": false}, {"id": "o4", "kind": "vitrine", "cells": ["C1"], "occupiable": false}, {"id": "o5", "kind": "vitrine", "cells": ["C9"], "occupiable": false}, {"id": "o6", "kind": "statue", "cells": ["I1"], "occupiable": false}, {"id": "o7", "kind": "statue", "cells": ["I7"], "occupiable": false}, {"id": "o8", "kind": "lanterne", "cells": ["D4"], "occupiable": false}, {"id": "o9", "kind": "lanterne", "cells": ["E8"], "occupiable": false}, {"id": "o10", "kind": "colonne", "cells": ["F9"], "occupiable": false}, {"id": "o11", "kind": "colonne", "cells": ["C3"], "occupiable": false}, {"id": "o12", "kind": "fauteuil", "cells": ["D2"], "occupiable": true}, {"id": "o13", "kind": "fauteuil", "cells": ["F2"], "occupiable": true}, {"id": "o14", "kind": "caillebotis", "cells": ["F7", "G7"], "occupiable": true}], "victim": "Anselme", "victimId": "p8", "suspects": [{"id": "p0", "name": "Irma", "job": "Hydrographe", "rule": ["and", ["room", "H"], ["row", 9]], "text": "Irma se trouvait dans la timonerie, ligne 9.", "lead": "Sur la ligne 9, vérifiez les colonnes accessibles dans la timonerie."}, {"id": "p1", "name": "Brice", "job": "Radiotélégraphiste", "rule": ["and", ["room", "B"], ["row", 1]], "text": "Brice se trouvait dans la galerie, ligne 1.", "lead": "Sur la ligne 1, vérifiez les colonnes accessibles dans la galerie."}, {"id": "p2", "name": "Colette", "job": "Veilleuse", "rule": ["and", ["room", "E"], ["row", 6]], "text": "Colette se trouvait dans la chambre, ligne 6.", "lead": "Sur la ligne 6, vérifiez les colonnes accessibles dans la chambre."}, {"id": "p3", "name": "Tristan", "job": "Pilote", "rule": ["and", ["room", "A"], ["notBeside", "tonneau"]], "text": "Tristan se trouvait dans la station, loin de tout tonneau.", "lead": "Dans la station, écartez toute case touchant un tonneau (hors diagonale)."}, {"id": "p4", "name": "Estelle", "job": "Cartographe", "rule": ["and", ["row", 8], ["notRooms", ["F", "H"]]], "text": "Estelle était sur la ligne 8, ni dans la salle basse, ni dans la timonerie.", "lead": "Suivez la ligne 8 en écartant la ou les pièces exclues, puis croisez avec les colonnes."}, {"id": "p5", "name": "Ludovic", "job": "Serrurier", "rule": ["and", ["room", "D"], ["row", 5]], "text": "Ludovic se trouvait dans l’escalier, ligne 5.", "lead": "Sur la ligne 5, vérifiez les colonnes accessibles dans l’escalier."}, {"id": "p6", "name": "Paule", "job": "Archiviste", "rule": ["and", ["room", "B"], ["notBeside", "fauteuil"]], "text": "Paule se trouvait dans la galerie, loin de tout fauteuil.", "lead": "Dans la galerie, écartez toute case touchant un fauteuil (hors diagonale)."}, {"id": "p7", "name": "Rémi", "job": "Gardien", "rule": ["notRooms", ["F", "G"]], "text": "On n’a vu Rémi ni dans la salle basse, ni dans la réserve.", "lead": "Écartez ces 2 pièces pour Rémi, puis laissez les lignes et colonnes réservées refermer ses cases."}], "chapter": ["La tour des marégraphes", "Jetée Nord · Tour des Marées", "03 h 47", "Le cylindre encreur", "Chapitre II · Dossier 10", "Lire le cylindre", "À trois heures quarante-sept, l’aiguille du marégraphe de la Jetée Nord trace une coupure franche de soixante secondes : quelqu’un a soulevé le flotteur.", "Anselme, gardien des relevés, est découvert sans vie dans la tour. Les huit témoins livrent des dépositions mêlant repères, distances et exclusions.", "Chapitre II · Extrême 9 × 9 : zéro devinette. Repérez les paires d’axes et éliminez les salles impossibles pour la victime.", "L’encre violette du cylindre tache les gants de {n}. Seul avec Anselme à 03 h 47, {n} a falsifié la courbe de marée pour couvrir un accostage clandestin."], "portraits": {"Irma": ["tram", 16], "Brice": ["tram", 36], "Colette": ["tram", 18], "Tristan": ["tram", 38], "Estelle": ["tram", 20], "Ludovic": ["tram", 40], "Paule": ["tram", 21], "Rémi": ["tram", 43], "Anselme": ["tram", 45]}, "chapterNum": 2, "campaignOrder": 10, "prereq": "valbrume-c2-01"}, {"id": "valbrume-c2-03", "version": 1, "mode": "campagne", "level": 4, "decor": 4, "soundscape": 4, "chime": 147, "labels": {"A": "Hall", "B": "Salon", "C": "Archives", "D": "Couloir", "E": "Étude", "F": "Cabinet", "G": "Caveau", "H": "Bureau", "I": "Greffe"}, "rooms": ["AABBBCCCC", "AABBBCCCC", "AADDBBCCC", "DDDDDEEII", "DFFEEEEII", "DFFGGEEII", "FFFGGHHII", "FFFGGHHHI", "FFGGGGHHH"], "objects": [{"id": "o0", "kind": "établi", "cells": ["A6"], "occupiable": false}, {"id": "o1", "kind": "établi", "cells": ["A4"], "occupiable": false}, {"id": "o2", "kind": "tonneau", "cells": ["E9"], "occupiable": false}, {"id": "o3", "kind": "tonneau", "cells": ["C4"], "occupiable": false}, {"id": "o4", "kind": "vitrine", "cells": ["C6"], "occupiable": false}, {"id": "o5", "kind": "vitrine", "cells": ["B7"], "occupiable": false}, {"id": "o6", "kind": "statue", "cells": ["E5"], "occupiable": false}, {"id": "o7", "kind": "statue", "cells": ["C9"], "occupiable": false}, {"id": "o8", "kind": "lanterne", "cells": ["H8"], "occupiable": false}, {"id": "o9", "kind": "lanterne", "cells": ["F2"], "occupiable": false}, {"id": "o10", "kind": "colonne", "cells": ["G8"], "occupiable": false}, {"id": "o11", "kind": "colonne", "cells": ["I5"], "occupiable": false}, {"id": "o12", "kind": "fauteuil", "cells": ["D6"], "occupiable": true}, {"id": "o13", "kind": "fauteuil", "cells": ["C5"], "occupiable": true}, {"id": "o14", "kind": "caillebotis", "cells": ["E4", "D4"], "occupiable": true}], "victim": "Sévérin", "victimId": "p8", "suspects": [{"id": "p0", "name": "Ida", "job": "Notaire", "rule": ["and", ["row", 8], ["notRooms", ["F", "G"]]], "text": "Ida était sur la ligne 8, ni dans le cabinet, ni dans le caveau.", "lead": "Suivez la ligne 8 en écartant la ou les pièces exclues, puis croisez avec les colonnes."}, {"id": "p1", "name": "Gilles", "job": "Commissaire", "rule": ["and", ["room", "A"], ["row", 1]], "text": "Gilles se trouvait dans le hall, ligne 1.", "lead": "Sur la ligne 1, vérifiez les colonnes accessibles dans le hall."}, {"id": "p2", "name": "Odette", "job": "Greffière", "rule": ["notRooms", ["G", "I"]], "text": "Odette ne se trouvait ni dans le caveau, ni dans le greffe.", "lead": "Écartez ces 2 pièces pour Odette, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"id": "p3", "name": "Romuald", "job": "Armateur", "rule": ["and", ["room", "F"], ["row", 5]], "text": "Romuald se trouvait dans le cabinet, ligne 5.", "lead": "Sur la ligne 5, vérifiez les colonnes accessibles dans le cabinet."}, {"id": "p4", "name": "Bérénice", "job": "Conservatrice", "rule": ["and", ["room", "G"], ["row", 9]], "text": "Bérénice se trouvait dans le caveau, ligne 9.", "lead": "Sur la ligne 9, vérifiez les colonnes accessibles dans le caveau."}, {"id": "p5", "name": "Cédric", "job": "Secrétaire", "rule": ["inRooms", ["C", "E"]], "text": "Un témoin a aperçu Cédric dans les archives ou dans l’étude.", "lead": "Limitez vos hypothèses pour Cédric à ces deux pièces et suivez les axes déjà verrouillés."}, {"id": "p6", "name": "Valentin", "job": "Huissier", "rule": ["beside", "lanterne"], "text": "Valentin se tenait à côté d’une lanterne.", "lead": "Repérez les cases libres touchant une lanterne dans la même pièce."}, {"id": "p7", "name": "Simone", "job": "Directrice", "rule": ["and", ["room", "D"], ["row", 3]], "text": "Simone se trouvait dans le couloir, ligne 3.", "lead": "Sur la ligne 3, vérifiez les colonnes accessibles dans le couloir."}], "chapter": ["Le salon des archives noires", "Capitainerie · Aile Scellée", "04 h 59", "Le sceau d’ébène", "Chapitre II · Dossier 11", "Briser le sceau", "Quatre heures cinquante-neuf, une minute avant la relève de l’aube : l’aile scellée de la capitainerie s’ouvre pour la dernière fois sur le dossier noir de Valbrume.", "Sévérin, syndic du port, gît dans l’aile scellée tandis que huit notables livrent des témoignages nuancés qui s’emboîtent au millimètre.", "Chapitre II · Final Extrême 9 × 9 : chaîne logique complète sans aucun hasard. Enchaînez réservations d’axes et exclusions de salles.", "Le sceau d’ébène brisé correspond au cachet privé de {n}. Seul avec Sévérin à 04 h 59, {n} signait la dernière page de l’heure d’ombre."], "portraits": {"Ida": ["tram", 23], "Gilles": ["tram", 47], "Odette": ["tram", 25], "Romuald": ["hauts", 1], "Bérénice": ["tram", 27], "Cédric": ["hauts", 2], "Valentin": ["hauts", 4], "Simone": ["tram", 28], "Sévérin": ["hauts", 5]}, "chapterNum": 2, "campaignOrder": 11, "prereq": "valbrume-c2-02"}, {"id": "valbrume-c2-04", "version": 1, "mode": "campagne", "level": 2, "decor": 1, "soundscape": 1, "chime": 220, "labels": {"A": "Écluse", "B": "Passerelle", "C": "Machinerie", "D": "Cabine", "E": "Quai", "F": "Appontement", "G": "Dépôt", "H": "Poste"}, "rooms": ["AAABBBCC", "AAABBBCC", "AADDDCCC", "EEDDDFFF", "EEEDGFFF", "EEGGGHHH", "GGGGHHHH", "GGGGHHHH"], "objects": [{"id": "o0", "kind": "établi", "cells": ["A4"], "occupiable": false}, {"id": "o1", "kind": "établi", "cells": ["A5"], "occupiable": false}, {"id": "o2", "kind": "tonneau", "cells": ["D3"], "occupiable": false}, {"id": "o3", "kind": "tonneau", "cells": ["A2"], "occupiable": false}, {"id": "o4", "kind": "vitrine", "cells": ["A8"], "occupiable": false}, {"id": "o5", "kind": "vitrine", "cells": ["B1"], "occupiable": false}, {"id": "o6", "kind": "statue", "cells": ["E8"], "occupiable": false}, {"id": "o7", "kind": "lanterne", "cells": ["F3"], "occupiable": false}, {"id": "o8", "kind": "lanterne", "cells": ["F6"], "occupiable": false}, {"id": "o9", "kind": "colonne", "cells": ["C4"], "occupiable": false}, {"id": "o10", "kind": "fauteuil", "cells": ["G5"], "occupiable": true}, {"id": "o11", "kind": "fauteuil", "cells": ["C6"], "occupiable": true}, {"id": "o12", "kind": "caillebotis", "cells": ["A6", "B6"], "occupiable": true}], "victim": "Gaston", "victimId": "p7", "suspects": [{"id": "p0", "name": "Claire", "job": "Éclusière", "rule": ["and", ["room", "C"], ["row", 2]], "text": "Claire se trouvait dans la machinerie, ligne 2.", "lead": "Sur la ligne 2, vérifiez les colonnes accessibles dans la machinerie."}, {"id": "p1", "name": "Benoît", "job": "Mécanicien", "rule": ["and", ["room", "G"], ["beside", "vitrine"]], "text": "Benoît se trouvait dans le dépôt, à côté d’une vitrine.", "lead": "Repérez les cases touchant une vitrine dans le dépôt."}, {"id": "p2", "name": "Hélène", "job": "Pilote", "rule": ["notRooms", ["B", "F"]], "text": "On n’a vu Hélène ni dans la passerelle, ni dans l’appontement.", "lead": "Écartez ces 2 pièces pour Hélène, puis laissez les axes réservés refermer ses cases."}, {"id": "p3", "name": "Mathieu", "job": "Veilleur", "rule": ["inRooms", ["B", "E"]], "text": "Mathieu a été vu dans la passerelle ou dans le quai.", "lead": "Limitez vos hypothèses pour Mathieu à ces deux pièces et suivez les axes verrouillés."}, {"id": "p4", "name": "Agnès", "job": "Cartographe", "rule": ["and", ["room", "A"], ["row", 1]], "text": "Agnès se trouvait dans l’écluse, ligne 1.", "lead": "Sur la ligne 1, vérifiez les colonnes accessibles dans l’écluse."}, {"id": "p5", "name": "Olivier", "job": "Timonier", "rule": ["on", "fauteuil"], "text": "Olivier avait pris place sur un fauteuil.", "lead": "Repérez les cases occupables couvertes par un fauteuil et croisez avec les axes."}, {"id": "p6", "name": "Noémie", "job": "Commis", "rule": ["and", ["room", "G"], ["row", 7]], "text": "Noémie se trouvait dans le dépôt, ligne 7.", "lead": "Sur la ligne 7, vérifiez les colonnes accessibles dans le dépôt."}], "chapter": ["L’écluse des fanaux", "Bassin des Écluses", "00 h 38", "La clef de vanne", "Chapitre II · Dossier 12", "Examiner la clef", "Minuit trente-huit : les portes de l’écluse restent entrouvertes sur le bassin noir. Quelqu’un a forcé la vanne de vidange pour faire disparaître une caisse lestée.", "Gaston, maître éclusier, est retrouvé sans vie au bord du sas alors que sept agents de quart soutiennent n’avoir croisé personne.", "Chapitre II · Difficile 8 × 8 : 100 % déductible sans pari. Croisez les pièces exclues, les meubles et la solitude de la victime.", "La clef de vanne dissimulée dans la vareuse de {n} porte encore la graisse de l’arbre de transmission. Seul avec Gaston à 00 h 38, {n} a ouvert le sas pour couvrir la livraison."], "portraits": {"Claire": ["tram", 18], "Benoît": ["tram", 31], "Hélène": ["tram", 20], "Mathieu": ["tram", 33], "Agnès": ["tram", 21], "Olivier": ["tram", 36], "Noémie": ["tram", 23], "Gaston": ["tram", 38]}, "chapterNum": 2, "campaignOrder": 12, "prereq": "valbrume-c2-03"}, {"id": "valbrume-c2-05", "version": 1, "mode": "campagne", "level": 2, "decor": 3, "soundscape": 3, "chime": 196, "labels": {"A": "Corderie", "B": "Atelier", "C": "Fosse", "D": "Magasin", "E": "Galerie", "F": "Vestiaire", "G": "Bureau", "H": "Sas"}, "rooms": ["AABBBCCC", "AABBBCCC", "AABDDCCC", "EEEDDDFF", "EEEDDDFF", "EGGGHHFF", "GGGHHHHH", "GGGHHHHH"], "objects": [{"id": "o0", "kind": "établi", "cells": ["G8"], "occupiable": false}, {"id": "o1", "kind": "établi", "cells": ["B5"], "occupiable": false}, {"id": "o2", "kind": "tonneau", "cells": ["C6"], "occupiable": false}, {"id": "o3", "kind": "tonneau", "cells": ["C8"], "occupiable": false}, {"id": "o4", "kind": "vitrine", "cells": ["H8"], "occupiable": false}, {"id": "o5", "kind": "vitrine", "cells": ["F8"], "occupiable": false}, {"id": "o6", "kind": "statue", "cells": ["B8"], "occupiable": false}, {"id": "o7", "kind": "lanterne", "cells": ["B6"], "occupiable": false}, {"id": "o8", "kind": "lanterne", "cells": ["A2"], "occupiable": false}, {"id": "o9", "kind": "colonne", "cells": ["G2"], "occupiable": false}, {"id": "o10", "kind": "fauteuil", "cells": ["F2"], "occupiable": true}, {"id": "o11", "kind": "fauteuil", "cells": ["D1"], "occupiable": true}, {"id": "o12", "kind": "caillebotis", "cells": ["D8", "E8"], "occupiable": true}], "victim": "Fernand", "victimId": "p7", "suspects": [{"id": "p0", "name": "Élodie", "job": "Cordière", "rule": ["and", ["room", "C"], ["row", 1]], "text": "Élodie se trouvait dans la fosse, ligne 1.", "lead": "Sur la ligne 1, vérifiez les colonnes accessibles dans la fosse."}, {"id": "p1", "name": "Arnaud", "job": "Magasinier", "rule": ["beside", "établi"], "text": "Arnaud se tenait à côté d’un établi.", "lead": "Repérez les cases libres touchant un établi dans la même pièce."}, {"id": "p2", "name": "Lucie", "job": "Contrôleuse", "rule": ["inRooms", ["B", "H"]], "text": "Un témoin a aperçu Lucie dans l’atelier ou dans le sas.", "lead": "Limitez vos hypothèses pour Lucie à ces deux pièces et suivez les axes verrouillés."}, {"id": "p3", "name": "Thierry", "job": "Gréeur", "rule": ["and", ["room", "C"], ["beside", "fauteuil"]], "text": "Thierry se trouvait dans la fosse, à côté d’un fauteuil.", "lead": "Repérez les cases touchant un fauteuil dans la fosse."}, {"id": "p4", "name": "Margaux", "job": "Secrétaire", "rule": ["inRooms", ["B", "C"]], "text": "Margaux a été vu dans l’atelier ou dans la fosse.", "lead": "Limitez vos hypothèses pour Margaux à ces deux pièces et suivez les axes verrouillés."}, {"id": "p5", "name": "Sébastien", "job": "Ouvrier", "rule": ["and", ["room", "E"], ["row", 5]], "text": "Sébastien se trouvait dans la galerie, ligne 5.", "lead": "Sur la ligne 5, vérifiez les colonnes accessibles dans la galerie."}, {"id": "p6", "name": "Céline", "job": "Intendante", "rule": ["and", ["room", "H"], ["row", 6]], "text": "Céline se trouvait dans le sas, ligne 6.", "lead": "Sur la ligne 6, vérifiez les colonnes accessibles dans le sas."}], "chapter": ["Le dépôt des câbles", "Hangar des Cordiers", "01 h 12", "Le filin tranché", "Chapitre II · Dossier 13", "Inspecter le filin", "Une heure douze : un câble d’acier cède net dans le hangar des cordiers, laissant filer vers la rade une chaloupe sans feux.", "Fernand, garde du dépôt, est découvert inanimé près des bobines. Sept témoins présents au hangar livrent des emplacements précis mais indirects.", "Chapitre II · Difficile 8 × 8 : zéro hasard. Enchaînez réservations de lignes, mobilier maritime et exclusions de pièces.", "La pince coupante retrouvée chez {n} porte des brins d’acier identiques au filin tranché. Seul avec Fernand à 01 h 12, {n} a saboté le treuil pour retarder la relève."], "portraits": {"Élodie": ["tram", 25], "Arnaud": ["tram", 40], "Lucie": ["tram", 27], "Thierry": ["tram", 43], "Margaux": ["tram", 28], "Sébastien": ["tram", 45], "Céline": ["tram", 30], "Fernand": ["tram", 47]}, "chapterNum": 2, "campaignOrder": 13, "prereq": "valbrume-c2-04"}, {"id": "valbrume-c2-06", "version": 1, "mode": "campagne", "level": 2, "decor": 5, "soundscape": 5, "chime": 185, "labels": {"A": "Halle", "B": "Glacière", "C": "Pesée", "D": "Caisse", "E": "Quai", "F": "Chambre", "G": "Couloir", "H": "Loge"}, "rooms": ["AAABBCCC", "AAABBCCC", "DDDBBCCC", "DDDEEEFF", "DDDEEEFF", "GGEEEHFF", "GGGHHHHH", "GGGHHHHH"], "objects": [{"id": "o0", "kind": "établi", "cells": ["B7"], "occupiable": false}, {"id": "o1", "kind": "établi", "cells": ["C3"], "occupiable": false}, {"id": "o2", "kind": "tonneau", "cells": ["H3"], "occupiable": false}, {"id": "o3", "kind": "tonneau", "cells": ["E6"], "occupiable": false}, {"id": "o4", "kind": "vitrine", "cells": ["C5"], "occupiable": false}, {"id": "o5", "kind": "vitrine", "cells": ["A6"], "occupiable": false}, {"id": "o6", "kind": "statue", "cells": ["D2"], "occupiable": false}, {"id": "o7", "kind": "lanterne", "cells": ["G2"], "occupiable": false}, {"id": "o8", "kind": "lanterne", "cells": ["F4"], "occupiable": false}, {"id": "o9", "kind": "colonne", "cells": ["B6"], "occupiable": false}, {"id": "o10", "kind": "fauteuil", "cells": ["F7"], "occupiable": true}, {"id": "o11", "kind": "fauteuil", "cells": ["G6"], "occupiable": true}, {"id": "o12", "kind": "caillebotis", "cells": ["A3", "A4"], "occupiable": true}], "victim": "Marcel", "victimId": "p7", "suspects": [{"id": "p0", "name": "Amélie", "job": "Mareyeuse", "rule": ["on", "fauteuil"], "text": "Amélie avait pris place sur un fauteuil.", "lead": "Repérez les cases occupables couvertes par un fauteuil et croisez avec les axes."}, {"id": "p1", "name": "Vincent", "job": "Crieur", "rule": ["and", ["room", "B"], ["row", 1]], "text": "Vincent se trouvait dans la glacière, ligne 1.", "lead": "Sur la ligne 1, vérifiez les colonnes accessibles dans la glacière."}, {"id": "p2", "name": "Delphine", "job": "Caissière", "rule": ["notRooms", ["A", "C"]], "text": "On n’a vu Delphine ni dans la halle, ni dans la pesée.", "lead": "Écartez ces 2 pièces pour Delphine, puis laissez les axes réservés refermer ses cases."}, {"id": "p3", "name": "Xavier", "job": "Armateur", "rule": ["and", ["room", "C"], ["row", 3]], "text": "Xavier se trouvait dans la pesée, ligne 3.", "lead": "Sur la ligne 3, vérifiez les colonnes accessibles dans la pesée."}, {"id": "p4", "name": "Marine", "job": "Inspectrice", "rule": ["inRooms", ["E", "G"]], "text": "Marine a été vu dans le quai ou dans le couloir.", "lead": "Limitez vos hypothèses pour Marine à ces deux pièces et suivez les axes verrouillés."}, {"id": "p5", "name": "Jérôme", "job": "Docker", "rule": ["on", "caillebotis"], "text": "Jérôme avait pris place sur un caillebotis.", "lead": "Repérez les cases occupables couvertes par un caillebotis et croisez avec les axes."}, {"id": "p6", "name": "Sophie", "job": "Comptable", "rule": ["and", ["room", "G"], ["notBeside", "établi"]], "text": "Sophie se trouvait dans le couloir, loin de tout établi.", "lead": "Écartez toute case touchant un établi (hors diagonale) dans le couloir."}], "chapter": ["La criée déserte", "Halle aux Marées", "01 h 54", "Le jeton d’étain", "Chapitre II · Dossier 14", "Observer le jeton", "Une heure cinquante-quatre : sous les verrières givrées de la criée, les balances affichent encore le poids d’une cargaison jamais déclarée au greffe.", "Marcel, vérificateur des lots, est retrouvé sans vie avant l’arrivée des chalutiers. Sept habitués de la halle décrivent leurs mouvements.", "Chapitre II · Difficile 8 × 8 : chaîne logique intégrale. Repérez les pièces impossibles pour la victime avant de verrouiller les axes.", "Le jeton d’étain numéroté dans la poche de {n} provenait de la caisse de contrebande. Seul avec Marcel à 01 h 54, {n} voulait effacer l’écart de pesée."], "portraits": {"Amélie": ["tram", 34], "Vincent": ["hauts", 1], "Delphine": ["tram", 35], "Xavier": ["hauts", 2], "Marine": ["tram", 37], "Jérôme": ["hauts", 4], "Sophie": ["tram", 39], "Marcel": ["hauts", 5]}, "chapterNum": 2, "campaignOrder": 14, "prereq": "valbrume-c2-05"}, {"id": "valbrume-c2-07", "version": 1, "mode": "campagne", "level": 4, "decor": 0, "soundscape": 0, "chime": 165, "labels": {"A": "Vigie", "B": "Radio", "C": "Cartes", "D": "Escalier", "E": "Dortoir", "F": "Cuisine", "G": "Réserve", "H": "Terrasse", "I": "Bureau"}, "rooms": ["AAABBBCCC", "AAABBBCCC", "AAADDBCCC", "EEEDDDFFF", "EEEDDDFFF", "EEGDDHFFF", "GGGGHHIII", "GGGGHHIII", "GGGHHHIII"], "objects": [{"id": "o0", "kind": "établi", "cells": ["A8"], "occupiable": false}, {"id": "o1", "kind": "établi", "cells": ["F7"], "occupiable": false}, {"id": "o2", "kind": "tonneau", "cells": ["I1"], "occupiable": false}, {"id": "o3", "kind": "tonneau", "cells": ["A4"], "occupiable": false}, {"id": "o4", "kind": "vitrine", "cells": ["F1"], "occupiable": false}, {"id": "o5", "kind": "vitrine", "cells": ["G7"], "occupiable": false}, {"id": "o6", "kind": "statue", "cells": ["B8"], "occupiable": false}, {"id": "o7", "kind": "statue", "cells": ["H7"], "occupiable": false}, {"id": "o8", "kind": "lanterne", "cells": ["D4"], "occupiable": false}, {"id": "o9", "kind": "lanterne", "cells": ["C1"], "occupiable": false}, {"id": "o10", "kind": "colonne", "cells": ["D1"], "occupiable": false}, {"id": "o11", "kind": "colonne", "cells": ["I4"], "occupiable": false}, {"id": "o12", "kind": "fauteuil", "cells": ["A2"], "occupiable": true}, {"id": "o13", "kind": "fauteuil", "cells": ["A7"], "occupiable": true}, {"id": "o14", "kind": "caillebotis", "cells": ["I7", "I8"], "occupiable": true}], "victim": "Hector", "victimId": "p8", "suspects": [{"id": "p0", "name": "Élise", "job": "Guetteuse", "rule": ["and", ["room", "G"], ["beside", "établi"]], "text": "Élise se trouvait dans la réserve, à côté d’un établi.", "lead": "Repérez les cases touchant un établi dans la réserve."}, {"id": "p1", "name": "Laurent", "job": "Opérateur", "rule": ["and", ["room", "A"], ["row", 1]], "text": "Laurent se trouvait dans la vigie, ligne 1.", "lead": "Sur la ligne 1, vérifiez les colonnes accessibles dans la vigie."}, {"id": "p2", "name": "Valérie", "job": "Météorologue", "rule": ["notRooms", ["B", "F"]], "text": "Valérie ne se trouvait ni dans la radio, ni dans la cuisine.", "lead": "Écartez ces 2 pièces pour Valérie, puis laissez les axes réservés refermer ses cases."}, {"id": "p3", "name": "Patrice", "job": "Chef de poste", "rule": ["on", "caillebotis"], "text": "Patrice avait pris place sur un caillebotis.", "lead": "Repérez les cases occupables couvertes par un caillebotis et croisez avec les axes."}, {"id": "p4", "name": "Chloé", "job": "Télégraphiste", "rule": ["inRooms", ["B", "E"]], "text": "Un témoin a aperçu Chloé dans la radio ou dans le dortoir.", "lead": "Limitez vos hypothèses pour Chloé à ces deux pièces et suivez les axes verrouillés."}, {"id": "p5", "name": "Didier", "job": "Mécanicien", "rule": ["and", ["room", "I"], ["beside", "statue"]], "text": "Didier se trouvait dans le bureau, à côté d’une statue.", "lead": "Repérez les cases touchant une statue dans le bureau."}, {"id": "p6", "name": "Audrey", "job": "Archiviste", "rule": ["and", ["room", "D"], ["row", 4]], "text": "Audrey se trouvait dans l’escalier, ligne 4.", "lead": "Sur la ligne 4, vérifiez les colonnes accessibles dans l’escalier."}, {"id": "p7", "name": "Nicolas", "job": "Matelot", "rule": ["and", ["room", "B"], ["beside", "vitrine"]], "text": "Nicolas se trouvait dans la radio, à côté d’une vitrine.", "lead": "Repérez les cases touchant une vitrine dans la radio."}], "chapter": ["Le sémaphore muet", "Pointe du Sémaphore", "02 h 46", "La lentille fêlée", "Chapitre II · Dossier 15", "Examiner la lentille", "Deux heures quarante-six : le faisceau du sémaphore s’interrompt exactement soixante secondes, laissant entrer dans la passe un cargo sans pavillon.", "Hector, maître guetteur, gît dans la station tandis que huit membres de l’équipe de nuit livrent des témoignages croisés.", "Chapitre II · Extrême 9 × 9 : 100 % déductible sans pari. Appuyez-vous sur les paires d’axes et les exclusions de salles.", "L’éclat de verre taillé retrouvé dans le manteau de {n} appartient à la lentille fêlée. Seul avec Hector à 02 h 46, {n} a masqué le signal pour guider le navire."], "portraits": {"Élise": ["tram", 41], "Laurent": ["hauts", 7], "Valérie": ["tram", 42], "Patrice": ["hauts", 9], "Chloé": ["tram", 44], "Didier": ["hauts", 11], "Audrey": ["tram", 46], "Nicolas": ["hauts", 13], "Hector": ["hauts", 15]}, "chapterNum": 2, "campaignOrder": 15, "prereq": "valbrume-c2-06"}, {"id": "valbrume-c2-08", "version": 1, "mode": "campagne", "level": 2, "decor": 2, "soundscape": 2, "chime": 175, "labels": {"A": "Cale", "B": "Voilerie", "C": "Menuiserie", "D": "Forge", "E": "Coffre", "F": "Ponton", "G": "Atelier", "H": "Bureau"}, "rooms": ["AAABBBCC", "AAABBBCC", "DDDBBBCC", "DDDEEEFF", "GGDEEEFF", "GGGEEHFF", "GGGHHHHH", "GGHHHHHH"], "objects": [{"id": "o0", "kind": "établi", "cells": ["C3"], "occupiable": false}, {"id": "o1", "kind": "établi", "cells": ["C1"], "occupiable": false}, {"id": "o2", "kind": "tonneau", "cells": ["E3"], "occupiable": false}, {"id": "o3", "kind": "tonneau", "cells": ["D7"], "occupiable": false}, {"id": "o4", "kind": "vitrine", "cells": ["G4"], "occupiable": false}, {"id": "o5", "kind": "vitrine", "cells": ["D6"], "occupiable": false}, {"id": "o6", "kind": "statue", "cells": ["H1"], "occupiable": false}, {"id": "o7", "kind": "lanterne", "cells": ["B3"], "occupiable": false}, {"id": "o8", "kind": "lanterne", "cells": ["A8"], "occupiable": false}, {"id": "o9", "kind": "colonne", "cells": ["G5"], "occupiable": false}, {"id": "o10", "kind": "fauteuil", "cells": ["E8"], "occupiable": true}, {"id": "o11", "kind": "fauteuil", "cells": ["F5"], "occupiable": true}, {"id": "o12", "kind": "caillebotis", "cells": ["D2", "E2"], "occupiable": true}], "victim": "Prosper", "victimId": "p7", "suspects": [{"id": "p0", "name": "Juliette", "job": "Voilière", "rule": ["and", ["room", "E"], ["notBeside", "établi"]], "text": "Juliette se trouvait dans le coffre, loin de tout établi.", "lead": "Écartez toute case touchant un établi (hors diagonale) dans le coffre."}, {"id": "p1", "name": "Antoine", "job": "Charpentier", "rule": ["on", "caillebotis"], "text": "Antoine avait pris place sur un caillebotis.", "lead": "Repérez les cases occupables couvertes par un caillebotis et croisez avec les axes."}, {"id": "p2", "name": "Nathalie", "job": "Dessinatrice", "rule": ["on", "fauteuil"], "text": "Nathalie avait pris place sur un fauteuil.", "lead": "Repérez les cases occupables couvertes par un fauteuil et croisez avec les axes."}, {"id": "p3", "name": "Fabien", "job": "Calfat", "rule": ["and", ["room", "G"], ["row", 5]], "text": "Fabien se trouvait dans l’atelier, ligne 5.", "lead": "Sur la ligne 5, vérifiez les colonnes accessibles dans l’atelier."}, {"id": "p4", "name": "Aurore", "job": "Apprentie", "rule": ["inRooms", ["D", "E"]], "text": "Un témoin a aperçu Aurore dans la forge ou dans le coffre.", "lead": "Limitez vos hypothèses pour Aurore à ces deux pièces et suivez les axes verrouillés."}, {"id": "p5", "name": "Denis", "job": "Maître d’œuvre", "rule": ["notRooms", ["A", "D"]], "text": "Denis ne se trouvait ni dans la cale, ni dans la forge.", "lead": "Écartez ces 2 pièces pour Denis, puis laissez les axes réservés refermer ses cases."}, {"id": "p6", "name": "Marion", "job": "Fournisseuse", "rule": ["and", ["room", "G"], ["row", 6]], "text": "Marion se trouvait dans l’atelier, ligne 6.", "lead": "Sur la ligne 6, vérifiez les colonnes accessibles dans l’atelier."}], "chapter": ["La cale des voiliers", "Forme des Voiliers", "03 h 22", "Le compas faussé", "Chapitre II · Dossier 16", "Vérifier le compas", "Trois heures vingt-deux : dans la forme des voiliers, les plans d’une coque à double fond ont été arrachés du registre d’armement.", "Prosper, maître charpentier, est retrouvé sans vie au milieu des gabarits. Sept artisans présents dans le chantier témoignent.", "Chapitre II · Difficile 8 × 8 : 100 % logique humaine. Combinez repères de meubles, exclusions de pièces et axes verrouillés.", "Le compas de cuivre caché dans le sac de {n} porte la gravure personnelle de Prosper. Seul avec lui à 03 h 22, {n} voulait effacer les plans du double fond."], "portraits": {"Juliette": ["tram", 48], "Antoine": ["hauts", 17], "Nathalie": ["hauts", 0], "Fabien": ["hauts", 19], "Aurore": ["hauts", 3], "Denis": ["hauts", 20], "Marion": ["hauts", 6], "Prosper": ["hauts", 22]}, "chapterNum": 2, "campaignOrder": 16, "prereq": "valbrume-c2-07"}, {"id": "valbrume-c2-09", "version": 1, "mode": "campagne", "level": 4, "decor": 4, "soundscape": 4, "chime": 156, "labels": {"A": "Salorge", "B": "Quai", "C": "Douane", "D": "Balances", "E": "Couloir", "F": "Cellier", "G": "Hangar", "H": "Guérite", "I": "Greffe"}, "rooms": ["AABBCCCCC", "AABBCCCCC", "AABBBDDCC", "EEBBBDDFF", "EEEDDDDFF", "EEGGHHFFF", "GGGGHHIII", "GGGGHHIII", "GGGHHHIII"], "objects": [{"id": "o0", "kind": "établi", "cells": ["G8"], "occupiable": false}, {"id": "o1", "kind": "établi", "cells": ["E1"], "occupiable": false}, {"id": "o2", "kind": "tonneau", "cells": ["E9"], "occupiable": false}, {"id": "o3", "kind": "tonneau", "cells": ["A6"], "occupiable": false}, {"id": "o4", "kind": "vitrine", "cells": ["A3"], "occupiable": false}, {"id": "o5", "kind": "vitrine", "cells": ["E3"], "occupiable": false}, {"id": "o6", "kind": "statue", "cells": ["C3"], "occupiable": false}, {"id": "o7", "kind": "statue", "cells": ["C4"], "occupiable": false}, {"id": "o8", "kind": "lanterne", "cells": ["B4"], "occupiable": false}, {"id": "o9", "kind": "lanterne", "cells": ["F7"], "occupiable": false}, {"id": "o10", "kind": "colonne", "cells": ["I3"], "occupiable": false}, {"id": "o11", "kind": "colonne", "cells": ["B6"], "occupiable": false}, {"id": "o12", "kind": "fauteuil", "cells": ["F9"], "occupiable": true}, {"id": "o13", "kind": "fauteuil", "cells": ["G4"], "occupiable": true}, {"id": "o14", "kind": "caillebotis", "cells": ["C7", "D7"], "occupiable": true}], "victim": "Léonard", "victimId": "p8", "suspects": [{"id": "p0", "name": "Florence", "job": "Douanière", "rule": ["and", ["room", "C"], ["beside", "établi"]], "text": "Florence se trouvait dans la douane, à côté d’un établi.", "lead": "Repérez les cases touchant un établi dans la douane."}, {"id": "p1", "name": "Stéphane", "job": "Courtier", "rule": ["notRooms", ["E", "H"]], "text": "On n’a vu Stéphane ni dans le couloir, ni dans la guérite.", "lead": "Écartez ces 2 pièces pour Stéphane, puis laissez les axes réservés refermer ses cases."}, {"id": "p2", "name": "Béatrice", "job": "Vérificatrice", "rule": ["beside", "lanterne"], "text": "Béatrice se tenait à côté d’une lanterne.", "lead": "Repérez les cases libres touchant une lanterne dans la même pièce."}, {"id": "p3", "name": "Gérard", "job": "Gardien", "rule": ["and", ["room", "C"], ["row", 1]], "text": "Gérard se trouvait dans la douane, ligne 1.", "lead": "Sur la ligne 1, vérifiez les colonnes accessibles dans la douane."}, {"id": "p4", "name": "Cécile", "job": "Greffière", "rule": ["and", ["room", "H"], ["row", 6]], "text": "Cécile se trouvait dans la guérite, ligne 6.", "lead": "Sur la ligne 6, vérifiez les colonnes accessibles dans la guérite."}, {"id": "p5", "name": "François", "job": "Docker", "rule": ["inRooms", ["C", "F"]], "text": "François a été vu dans la douane ou dans le cellier.", "lead": "Limitez vos hypothèses pour François à ces deux pièces et suivez les axes verrouillés."}, {"id": "p6", "name": "Virginie", "job": "Négociante", "rule": ["on", "caillebotis"], "text": "Virginie avait pris place sur un caillebotis.", "lead": "Repérez les cases occupables couvertes par un caillebotis et croisez avec les axes."}, {"id": "p7", "name": "Pascal", "job": "Chauffeur", "rule": ["and", ["room", "D"], ["row", 4]], "text": "Pascal se trouvait dans les balances, ligne 4.", "lead": "Sur la ligne 4, vérifiez les colonnes accessibles dans les balances."}], "chapter": ["L’entrepôt des sels", "Docks de la Salorge", "04 h 08", "Le plomb de douane", "Chapitre II · Dossier 17", "Peser le plomb", "Quatre heures huit : sous les monticules de sel brut des docks, un scellé de douane a été fondu puis refrappé à la hâte.", "Léonard, inspecteur des entrepôts, est découvert sans vie entre les travées alors que huit personnes de service livrent leurs repères.", "Chapitre II · Extrême 9 × 9 : zéro devinette. Exploitez les paires de lignes/colonnes et la solitude de la victime pour dénouer la grille.", "La matrice de plomb retrouvée dans la mallette de {n} correspond au faux scellé de la salorge. Seul avec Léonard à 04 h 08, {n} couvrait la dernière cargaison."], "portraits": {"Florence": ["hauts", 8], "Stéphane": ["hauts", 24], "Béatrice": ["hauts", 10], "Gérard": ["hauts", 26], "Cécile": ["hauts", 12], "François": ["hauts", 27], "Virginie": ["hauts", 14], "Pascal": ["hauts", 29], "Léonard": ["hauts", 31]}, "chapterNum": 2, "campaignOrder": 17, "prereq": "valbrume-c2-08"}, {"id": "valbrume-c2-10", "version": 1, "mode": "campagne", "level": 4, "decor": 1, "soundscape": 6, "chime": 138, "labels": {"A": "Lanterne", "B": "Optique", "C": "Veille", "D": "Escalier", "E": "Chambre", "F": "Soute", "G": "Galerie", "H": "Atelier", "I": "Vestibule"}, "rooms": ["AAABBBCCC", "AAABBBCCC", "DDDBBBCCC", "DDDEEEIII", "DDDEEEIII", "FFGEEEHII", "FFGGGHHHI", "FFFGGHHHI", "FFFGGHHHH"], "objects": [{"id": "o0", "kind": "établi", "cells": ["G1"], "occupiable": false}, {"id": "o1", "kind": "établi", "cells": ["H3"], "occupiable": false}, {"id": "o2", "kind": "tonneau", "cells": ["B5"], "occupiable": false}, {"id": "o3", "kind": "tonneau", "cells": ["F9"], "occupiable": false}, {"id": "o4", "kind": "vitrine", "cells": ["B9"], "occupiable": false}, {"id": "o5", "kind": "vitrine", "cells": ["G4"], "occupiable": false}, {"id": "o6", "kind": "statue", "cells": ["A6"], "occupiable": false}, {"id": "o7", "kind": "statue", "cells": ["D6"], "occupiable": false}, {"id": "o8", "kind": "lanterne", "cells": ["E2"], "occupiable": false}, {"id": "o9", "kind": "lanterne", "cells": ["F6"], "occupiable": false}, {"id": "o10", "kind": "colonne", "cells": ["A8"], "occupiable": false}, {"id": "o11", "kind": "colonne", "cells": ["G2"], "occupiable": false}, {"id": "o12", "kind": "fauteuil", "cells": ["I4"], "occupiable": true}, {"id": "o13", "kind": "fauteuil", "cells": ["E3"], "occupiable": true}, {"id": "o14", "kind": "caillebotis", "cells": ["B1", "C1"], "occupiable": true}], "victim": "Octave", "victimId": "p8", "suspects": [{"id": "p0", "name": "Isabelle", "job": "Ingénieure", "rule": ["and", ["room", "B"], ["row", 2]], "text": "Isabelle se trouvait dans l’optique, ligne 2.", "lead": "Sur la ligne 2, vérifiez les colonnes accessibles dans l’optique."}, {"id": "p1", "name": "Frédéric", "job": "Gardien-chef", "rule": ["and", ["room", "F"], ["beside", "statue"]], "text": "Frédéric se trouvait dans la soute, à côté d’une statue.", "lead": "Repérez les cases touchant une statue dans la soute."}, {"id": "p2", "name": "Monique", "job": "Inspectrice", "rule": ["and", ["row", 7], ["notRooms", ["F", "H"]]], "text": "Monique était sur la ligne 7, ni dans la soute, ni dans l’atelier.", "lead": "Suivez la ligne 7 en écartant les pièces exclues, puis croisez avec les colonnes."}, {"id": "p3", "name": "Philippe", "job": "Pilote", "rule": ["inRooms", ["D", "H"]], "text": "Philippe a été vu dans l’escalier ou dans l’atelier.", "lead": "Limitez vos hypothèses pour Philippe à ces deux pièces et suivez les axes verrouillés."}, {"id": "p4", "name": "Sabrina", "job": "Photographe", "rule": ["inRooms", ["A", "F"]], "text": "Un témoin a aperçu Sabrina dans la lanterne ou dans la soute.", "lead": "Limitez vos hypothèses pour Sabrina à ces deux pièces et suivez les axes verrouillés."}, {"id": "p5", "name": "Thibault", "job": "Électricien", "rule": ["notRooms", ["B", "C"]], "text": "On n’a vu Thibault ni dans l’optique, ni dans la veille.", "lead": "Écartez ces 2 pièces pour Thibault, puis laissez les axes réservés refermer ses cases."}, {"id": "p6", "name": "Corinne", "job": "Archiviste", "rule": ["and", ["room", "E"], ["beside", "lanterne"]], "text": "Corinne se trouvait dans la chambre, à côté d’une lanterne.", "lead": "Repérez les cases touchant une lanterne dans la chambre."}, {"id": "p7", "name": "Guillaume", "job": "Officier", "rule": ["on", "caillebotis"], "text": "Guillaume avait pris place sur un caillebotis.", "lead": "Repérez les cases occupables couvertes par un caillebotis et croisez avec les axes."}], "chapter": ["Le fanal du Cap Noir", "Phare du Cap Noir", "05 h 15", "Le carnet de feu", "Chapitre II · Dossier 18", "Ouvrir le carnet", "Cinq heures quinze, aux portes de l’aube : dans la coupole du Cap Noir, le carnet de feu rassemble enfin tous les noms de l’heure d’ombre.", "Octave, conservateur du phare, est retrouvé sans vie au pied de l’optique. Huit témoins livrent des dépositions complexes qui ferment le dossier.", "Chapitre II · Grand Final Extrême 9 × 9 : chaîne déductive pure sans aucun pari. Croisez exclusions, mobilier et paires d’axes.", "La page arrachée du carnet de feu dans le manteau de {n} porte la signature du commanditaire final. Seul avec Octave à 05 h 15, {n} tentait d’éteindre le phare de Valbrume."], "portraits": {"Isabelle": ["hauts", 16], "Frédéric": ["hauts", 33], "Monique": ["hauts", 18], "Philippe": ["hauts", 36], "Sabrina": ["hauts", 21], "Thibault": ["visages", 1], "Corinne": ["hauts", 23], "Guillaume": ["visages", 3], "Octave": ["visages", 5]}, "chapterNum": 2, "campaignOrder": 18, "prereq": "valbrume-c2-09"}];
  const EXTRA_FREE_EXTREME18 = [{"id": "libre-extreme-03", "version": 1, "mode": "libre", "level": 4, "decor": 3, "soundscape": 3, "chime": 233, "labels": {"A": "Atelier", "B": "Presse", "C": "Fonderie", "D": "Couloir", "E": "Bureau", "F": "Reliure", "G": "Réserve", "H": "Vestibule", "I": "Vitrine"}, "rooms": ["AAABBCCCC", "AAABBCCCC", "DDDBBBCCC", "DDDBEEEII", "DDFFEEEII", "FFFFGGHII", "FFFGGGHHI", "FFGGGGHHI", "FFGGGGHHH"], "objects": [{"id": "o0", "kind": "table", "cells": ["F3"], "occupiable": false}, {"id": "o1", "kind": "table", "cells": ["B2"], "occupiable": false}, {"id": "o2", "kind": "coffre", "cells": ["E5"], "occupiable": false}, {"id": "o3", "kind": "coffre", "cells": ["B7"], "occupiable": false}, {"id": "o4", "kind": "étagère", "cells": ["A9"], "occupiable": false}, {"id": "o5", "kind": "étagère", "cells": ["D7"], "occupiable": false}, {"id": "o6", "kind": "caisse", "cells": ["D3"], "occupiable": false}, {"id": "o7", "kind": "caisse", "cells": ["G5"], "occupiable": false}, {"id": "o8", "kind": "valise", "cells": ["C4"], "occupiable": false}, {"id": "o9", "kind": "valise", "cells": ["A2"], "occupiable": false}, {"id": "o10", "kind": "plante", "cells": ["G9"], "occupiable": false}, {"id": "o11", "kind": "plante", "cells": ["D2"], "occupiable": false}, {"id": "o12", "kind": "chaise", "cells": ["G3"], "occupiable": true}, {"id": "o13", "kind": "chaise", "cells": ["B6"], "occupiable": true}, {"id": "o14", "kind": "tapis", "cells": ["D6", "C6"], "occupiable": true}], "victim": "Évariste", "victimId": "p8", "suspects": [{"id": "p0", "name": "Isabelle", "job": "Typographe", "rule": ["and", ["room", "B"], ["notBeside", "plante"]], "text": "Isabelle se trouvait dans la presse, loin de toute plante.", "lead": "Dans la presse, écartez toute case touchant une plante (hors diagonale)."}, {"id": "p1", "name": "Pascal", "job": "Pressier", "rule": ["on", "chaise"], "text": "Pascal avait pris place sur une chaise.", "lead": "Repérez les cases occupables couvertes par une chaise et croisez avec les axes libres."}, {"id": "p2", "name": "Fanny", "job": "Correctrice", "rule": ["notRooms", ["A", "B", "D"]], "text": "Fanny ne se trouvait ni dans l’atelier, ni dans la presse, ni dans le couloir.", "lead": "Écartez ces 3 pièces pour Fanny, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"id": "p3", "name": "Thierry", "job": "Relieur", "rule": ["beside", "caisse"], "text": "Thierry patientait à côté d’une caisse.", "lead": "Repérez les cases libres touchant une caisse dans la même pièce."}, {"id": "p4", "name": "Lucie", "job": "Éditrice", "rule": ["inRooms", ["C", "G"]], "text": "Lucie se trouvait dans la fonderie ou dans la réserve.", "lead": "Limitez vos hypothèses pour Lucie à ces deux pièces et suivez les axes déjà verrouillés."}, {"id": "p5", "name": "Benoît", "job": "Graveur", "rule": ["and", ["room", "E"], ["notBeside", "coffre"]], "text": "Benoît se trouvait dans le bureau, loin de tout coffre-fort.", "lead": "Dans le bureau, écartez toute case touchant un coffre-fort (hors diagonale)."}, {"id": "p6", "name": "Carine", "job": "Libraire", "rule": ["and", ["room", "H"], ["row", 7]], "text": "Carine se trouvait dans le vestibule, ligne 7.", "lead": "Sur la ligne 7, vérifiez les colonnes accessibles dans le vestibule."}, {"id": "p7", "name": "Olivier", "job": "Coursier", "rule": ["room", "C"], "text": "Olivier s’attardait dans la fonderie.", "lead": "Dans la fonderie, éliminez progressivement les lignes et colonnes réservées par les autres témoins."}], "chapter": ["L’imprimerie muette", "Passage des Plombs", "00 h 51", "Le caractère inversé", "Libre · Extrême III", "Examiner le plomb", "À minuit cinquante et un, les rotatives du passage des Plombs s’arrêtent en plein tirage d’une édition clandestine que personne ne devait lire.", "Évariste, maître imprimeur, est découvert sans vie dans l’atelier. Les huit membres de l’imprimerie laissent des indices sobres mais ambigus.", "Grille Extrême 9 × 9 : 100 % logique sans pari. Croisez exclusions de pièces, distances aux meubles et axes cachés.", "Un plomb d’imprimerie taché d’encre fraîche trahit {n}. Seul avec Évariste à 00 h 51, {n} a détruit la forme avant le tirage."], "portraits": {"Isabelle": ["tram", 30], "Pascal": ["hauts", 7], "Fanny": ["tram", 34], "Thierry": ["hauts", 9], "Lucie": ["tram", 35], "Benoît": ["hauts", 11], "Carine": ["tram", 37], "Olivier": ["hauts", 13], "Évariste": ["hauts", 15]}}, {"id": "libre-extreme-04", "version": 1, "mode": "libre", "level": 4, "decor": 7, "soundscape": 7, "chime": 196, "labels": {"A": "Verrière", "B": "Quai", "C": "Guichet", "D": "Passage", "E": "Consigne", "F": "Salle d’attente", "G": "Dépôt", "H": "Poste", "I": "Cabine radio"}, "rooms": ["AAABBBCCC", "AAABBBCCC", "DDABBBCCC", "DDDEEEIII", "DDFFEEEII", "FFFFGEEII", "FFGGGHHII", "FFGGGHHHI", "FFFGGHHHH"], "objects": [{"id": "o0", "kind": "table", "cells": ["I4"], "occupiable": false}, {"id": "o1", "kind": "table", "cells": ["G1"], "occupiable": false}, {"id": "o2", "kind": "coffre", "cells": ["E3"], "occupiable": false}, {"id": "o3", "kind": "coffre", "cells": ["D4"], "occupiable": false}, {"id": "o4", "kind": "étagère", "cells": ["B7"], "occupiable": false}, {"id": "o5", "kind": "étagère", "cells": ["D9"], "occupiable": false}, {"id": "o6", "kind": "caisse", "cells": ["F4"], "occupiable": false}, {"id": "o7", "kind": "caisse", "cells": ["G4"], "occupiable": false}, {"id": "o8", "kind": "valise", "cells": ["E9"], "occupiable": false}, {"id": "o9", "kind": "valise", "cells": ["F3"], "occupiable": false}, {"id": "o10", "kind": "plante", "cells": ["B2"], "occupiable": false}, {"id": "o11", "kind": "plante", "cells": ["H9"], "occupiable": false}, {"id": "o12", "kind": "chaise", "cells": ["I2"], "occupiable": true}, {"id": "o13", "kind": "chaise", "cells": ["A1"], "occupiable": true}, {"id": "o14", "kind": "tapis", "cells": ["I1", "H1"], "occupiable": true}], "victim": "Hector", "victimId": "p8", "suspects": [{"id": "p0", "name": "Ivan", "job": "Aiguilleur", "rule": ["inRooms", ["A", "F"]], "text": "Ivan se trouvait dans la verrière ou dans la salle d’attente.", "lead": "Limitez vos hypothèses pour Ivan à ces deux pièces et suivez les axes déjà verrouillés."}, {"id": "p1", "name": "Sabine", "job": "Cheffe de quai", "rule": ["and", ["room", "G"], ["row", 7]], "text": "Sabine se trouvait dans le dépôt, ligne 7.", "lead": "Sur la ligne 7, vérifiez les colonnes accessibles dans le dépôt."}, {"id": "p2", "name": "Maxence", "job": "Douanier", "rule": ["and", ["room", "D"], ["row", 3]], "text": "Maxence se trouvait dans le passage, ligne 3.", "lead": "Sur la ligne 3, vérifiez les colonnes accessibles dans le passage."}, {"id": "p3", "name": "Corinne", "job": "Guichetière", "rule": ["notRooms", ["B", "E", "I"]], "text": "On n’a vu Corinne ni dans le quai, ni dans la consigne, ni dans la cabine radio.", "lead": "Écartez ces 3 pièces pour Corinne, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"id": "p4", "name": "Jérôme", "job": "Bagagiste", "rule": ["and", ["room", "I"], ["row", 5]], "text": "Jérôme se trouvait dans la cabine radio, ligne 5.", "lead": "Sur la ligne 5, vérifiez les colonnes accessibles dans la cabine radio."}, {"id": "p5", "name": "Aline", "job": "Télégraphiste", "rule": ["and", ["room", "H"], ["row", 9]], "text": "Aline se trouvait dans le poste, ligne 9.", "lead": "Sur la ligne 9, vérifiez les colonnes accessibles dans le poste."}, {"id": "p6", "name": "Gérard", "job": "Conducteur", "rule": ["and", ["room", "F"], ["notBeside", "étagère"]], "text": "Gérard se trouvait dans la salle d’attente, loin de toute étagère.", "lead": "Dans la salle d’attente, écartez toute case touchant une étagère (hors diagonale)."}, {"id": "p7", "name": "Noëlle", "job": "Contrôleuse", "rule": ["and", ["room", "F"], ["row", 6]], "text": "Noëlle se trouvait dans la salle d’attente, ligne 6.", "lead": "Sur la ligne 6, vérifiez les colonnes accessibles dans la salle d’attente."}], "chapter": ["La verrière des signaux", "Gare maritime de Valbrume", "02 h 36", "La lanterne rouge", "Libre · Extrême IV", "Inspecter la lanterne", "À deux heures trente-six, le feu rouge de la gare maritime bascule au vert sans ordre du poste, juste avant le départ du convoi de nuit.", "Hector, chef de manœuvre, est retrouvé inanimé. Huit agents de nuit livrent des dépositions précises mais volontairement incomplètes.", "Grille Extrême 9 × 9 : zéro chance, 100 % déduction. Identifiez les axes réservés et la pièce de la victime.", "La clé du boîtier d’aiguillage a laissé une griffure sur la montre de {n}. Seul avec Hector à 02 h 36, {n} a libéré la voie."], "portraits": {"Ivan": ["hauts", 17], "Sabine": ["tram", 39], "Maxence": ["hauts", 19], "Corinne": ["tram", 41], "Jérôme": ["hauts", 20], "Aline": ["tram", 42], "Gérard": ["hauts", 22], "Noëlle": ["tram", 44], "Hector": ["hauts", 24]}}, {"id": "libre-extreme-05", "version": 1, "mode": "libre", "level": 4, "decor": 9, "soundscape": 9, "chime": 165, "labels": {"A": "Rotonde", "B": "Salle des orgues", "C": "Loge", "D": "Couloir", "E": "Foyer", "F": "Coulisse", "G": "Cave", "H": "Scène", "I": "Balcon"}, "rooms": ["AAAABBBCC", "AAAABBBCC", "DDDBBBBCC", "DDDEEECCC", "DDFFEEEII", "FFFFGEEII", "FFFGGHHII", "FFGGGHHHI", "FFGGGGHHH"], "objects": [{"id": "o0", "kind": "table", "cells": ["I5"], "occupiable": false}, {"id": "o1", "kind": "table", "cells": ["D3"], "occupiable": false}, {"id": "o2", "kind": "coffre", "cells": ["D2"], "occupiable": false}, {"id": "o3", "kind": "coffre", "cells": ["G5"], "occupiable": false}, {"id": "o4", "kind": "étagère", "cells": ["F1"], "occupiable": false}, {"id": "o5", "kind": "étagère", "cells": ["A3"], "occupiable": false}, {"id": "o6", "kind": "caisse", "cells": ["G1"], "occupiable": false}, {"id": "o7", "kind": "caisse", "cells": ["A1"], "occupiable": false}, {"id": "o8", "kind": "valise", "cells": ["E9"], "occupiable": false}, {"id": "o9", "kind": "valise", "cells": ["B6"], "occupiable": false}, {"id": "o10", "kind": "plante", "cells": ["B9"], "occupiable": false}, {"id": "o11", "kind": "plante", "cells": ["I6"], "occupiable": false}, {"id": "o12", "kind": "chaise", "cells": ["G2"], "occupiable": true}, {"id": "o13", "kind": "chaise", "cells": ["C2"], "occupiable": true}, {"id": "o14", "kind": "tapis", "cells": ["B4", "A4"], "occupiable": true}], "victim": "Léopold", "victimId": "p8", "suspects": [{"id": "p0", "name": "Ilan", "job": "Accordeur", "rule": ["on", "tapis"], "text": "Ilan avait pris place sur un tapis.", "lead": "Repérez les cases occupables couvertes par un tapis et croisez avec les axes libres."}, {"id": "p1", "name": "Adélaïde", "job": "Violoniste", "rule": ["notRooms", ["E", "H"]], "text": "On n’a vu Adélaïde ni dans le foyer, ni dans la scène.", "lead": "Écartez ces 2 pièces pour Adélaïde, puis laissez les lignes et colonnes réservées refermer ses cases."}, {"id": "p2", "name": "Fabrice", "job": "Régisseur", "rule": ["and", ["room", "D"], ["notBeside", "tapis"]], "text": "Fabrice se trouvait dans le couloir, loin de tout tapis.", "lead": "Dans le couloir, écartez toute case touchant un tapis (hors diagonale)."}, {"id": "p3", "name": "Chantal", "job": "Cantatrice", "rule": ["and", ["beside", "valise"], ["row", 6]], "text": "Chantal se tenait à côté d’une valise, ligne 6.", "lead": "Sur la ligne 6, repérez les cases libres touchant une valise sans franchir de mur."}, {"id": "p4", "name": "Xavier", "job": "Chef d’orchestre", "rule": ["and", ["room", "I"], ["row", 7]], "text": "Xavier se trouvait dans le balcon, ligne 7.", "lead": "Sur la ligne 7, vérifiez les colonnes accessibles dans le balcon."}, {"id": "p5", "name": "Mélanie", "job": "Souffleuse", "rule": ["inRooms", ["C", "F"]], "text": "Un témoin a aperçu Mélanie dans la loge ou dans la coulisse.", "lead": "Limitez vos hypothèses pour Mélanie à ces deux pièces et suivez les axes déjà verrouillés."}, {"id": "p6", "name": "Quentin", "job": "Machiniste", "rule": ["beside", "étagère"], "text": "Quentin se tenait à côté d’une étagère.", "lead": "Repérez les cases libres touchant une étagère dans la même pièce."}, {"id": "p7", "name": "Brigitte", "job": "Mécène", "rule": ["on", "chaise"], "text": "Brigitte avait pris place sur une chaise.", "lead": "Repérez les cases occupables couvertes par une chaise et croisez avec les axes libres."}], "chapter": ["Le conservatoire englouti", "Digue de l’Ouest", "01 h 09", "Le diapason brisé", "Libre · Extrême V", "Écouter le diapason", "À une heure neuf, une note grave résonne sous la digue de l’Ouest puis s’éteint net alors que la mer frappe les sous-sols du vieux conservatoire.", "Léopold, archiviste musical, est retrouvé sans vie. Les huit musiciens et techniciens livrent des repères croisés sans position donnée d’avance.", "Grille Extrême 9 × 9 : 100 % logique sans devinette. Combinez réservations d’axes, distances et solitude de la victime.", "Le diapason brisé correspond à la trousse de {n}. Seul avec Léopold à 01 h 09, {n} a fait taire le dernier témoin de la partition volée."], "portraits": {"Ilan": ["hauts", 26], "Adélaïde": ["tram", 46], "Fabrice": ["hauts", 27], "Chantal": ["tram", 48], "Xavier": ["hauts", 29], "Mélanie": ["hauts", 0], "Quentin": ["hauts", 31], "Brigitte": ["hauts", 3], "Léopold": ["hauts", 33]}}];

  const ROOM_PALETTE_CH2_19 = ["92c8e8", "e08c5c", "6ec29e", "b48ee6", "e6edf2", "5a82bd", "dec96a", "e082a8", "968a78"];
  const PALETTE_DE_CH2_19 = [[0.0, 71.7, 40.2, 46.7, 25.2, 30.6, 71.3, 54.8, 39.9], [71.7, 0.0, 67.9, 78.2, 57.8, 78.7, 37.0, 45.1, 38.6], [40.2, 67.9, 0.0, 82.4, 40.9, 61.5, 49.8, 76.4, 38.1], [46.7, 78.2, 82.4, 0.0, 56.3, 31.1, 97.3, 36.2, 59.4], [25.2, 57.8, 40.9, 56.3, 0.0, 51.0, 54.4, 50.6, 38.3], [30.6, 78.7, 61.5, 31.1, 51.0, 0.0, 89.4, 50.1, 46.6], [71.3, 37.0, 49.8, 97.3, 54.4, 89.4, 0.0, 72.2, 45.1], [54.8, 45.1, 76.4, 36.2, 50.6, 50.1, 72.2, 0.0, 43.0], [39.9, 38.6, 38.1, 59.4, 38.3, 46.6, 45.1, 43.0, 0.0]];

  function deductions19(domains, room, people) {
    const n = people.length;
    const vIdx = n - 1;
    const ds = domains.map((q) => q.slice());
    const placed = new Set();
    const path = [];
    const who = (i) => people[i].name;
    const text = (xs) => xs.join(', ');
    const collide = (x, y) => x[0] === y[0] || x.slice(1) === y.slice(1);
    let batch = [];

    function cut(i, after, kind, group, axis, why) {
      const before = ds[i];
      const out = before.filter((c) => !after.includes(c));
      if (!out.length) return false;
      if (!after.length) throw Error('Domaine vide');
      batch.push({ i, before, after, out, kind, group, axis, why, choices: group.map((j) => ds[j]) });
      ds[i] = after;
      return true;
    }

    function axes(g, a) {
      return [...new Set(g.flatMap((j) => ds[j].map((c) => (a ? c.slice(1) : c[0]))))].sort();
    }

    function strike(g, a) {
      const u = axes(g, a);
      const word = a ? 'ligne' : 'colonne';
      const nms = text(g.map(who));
      const details = g.map((j) => who(j) + ' (' + text(ds[j]) + ')').join(' · ');
      let changed = false;
      for (let i = 0; i < n; i++) {
        if (!g.includes(i) && !placed.has(i)) {
          const done = cut(
            i,
            ds[i].filter((x) => !u.includes(a ? x.slice(1) : x[0])),
            'axes',
            g,
            a,
            details +
              '. ' +
              (g.length === 1
                ? nms + ' réserve la ' + word + ' '
                : 'Ces deux témoins se partagent exactement deux ' + word + 's et les réservent : ') +
              text(u) +
              '.',
          );
          if (done) changed = true;
        }
      }
      return changed;
    }

    while (placed.size < n) {
      const j = ds.findIndex((q, i) => !placed.has(i) && q.length === 1);
      if (j >= 0) {
        const c = ds[j][0];
        placed.add(j);
        const focus = path.flatMap((q) => q.cuts).concat(batch).filter((s) => s.i === j);
        path.push({
          i: j,
          c,
          cuts: batch,
          focus,
          why: focus.map((s) => s.why + ' ' + who(s.i) + ' perd ' + text(s.out)),
          duo: batch.some((q) => q.kind === 'zone'),
        });
        batch = [];
        for (let i = 0; i < n; i++) {
          if (i !== j) {
            cut(i, ds[i].filter((x) => !collide(x, c)), 'pose', [j], null, who(j) + ' en ' + c + ' occupe sa ligne et sa colonne.');
          }
        }
        continue;
      }

      let change = false;

      for (let i = 0; i < n; i++) {
        if (placed.has(i)) continue;
        for (const a of [0, 1]) {
          if (axes([i], a).length === 1 && strike([i], a)) change = true;
        }
      }
      if (change) continue;

      const vRoomsNow = [...new Set(ds[vIdx].map((v) => room(v)))];
      for (const rm of vRoomsNow) {
        const canReach = [];
        const lockedIn = [];
        for (let h = 0; h < vIdx; h++) {
          if (ds[h].some((x) => room(x) === rm)) canReach.push(h);
          if (ds[h].every((x) => room(x) === rm)) lockedIn.push(h);
        }
        if (canReach.length === 0 || lockedIn.length >= 2) {
          const reasonTxt =
            canReach.length === 0
              ? 'Aucun suspect ne peut se trouver dans cette pièce : la victime ne peut pas y être seule.'
              : 'Deux suspects (' + text(lockedIn.map(who)) + ') sont déjà dans cette pièce : la victime ne peut pas la partager.';
          if (cut(vIdx, ds[vIdx].filter((v) => room(v) !== rm), 'zone', lockedIn, null, reasonTxt)) {
            change = true;
          }
        }
      }
      if (change) continue;

      const vRoomsAfter = [...new Set(ds[vIdx].map((v) => room(v)))];
      if (vRoomsAfter.length === 1) {
        const vr = vRoomsAfter[0];
        const canReach = [];
        const lockedIn = [];
        for (let h = 0; h < vIdx; h++) {
          if (ds[h].some((x) => room(x) === vr)) canReach.push(h);
          if (ds[h].every((x) => room(x) === vr)) lockedIn.push(h);
        }
        if (canReach.length === 0 || lockedIn.length >= 2) throw Error('Contradiction solitude victime');
        if (canReach.length === 1) {
          const h0 = canReach[0];
          if (
            cut(
              h0,
              ds[h0].filter((x) => room(x) === vr),
              'zone',
              [vIdx],
              null,
              who(h0) + ' est le seul suspect pouvant partager la pièce de ' + who(vIdx) + '.',
            )
          ) {
            change = true;
          }
        } else if (lockedIn.length === 1) {
          const h0 = lockedIn[0];
          for (let h = 0; h < vIdx; h++) {
            if (h !== h0 && !placed.has(h)) {
              if (
                cut(
                  h,
                  ds[h].filter((x) => room(x) !== vr),
                  'zone',
                  [h0],
                  null,
                  who(h0) + ' partage déjà la pièce de ' + who(vIdx) + ' : aucun autre suspect ne peut y entrer.',
                )
              ) {
                change = true;
              }
            }
          }
        }
      }
      if (change) continue;

      const unplaced = [];
      for (let i = 0; i < n; i++) if (!placed.has(i)) unplaced.push(i);
      for (const a of [0, 1]) {
        const allAx = [...new Set(unplaced.flatMap((i) => ds[i].map((c) => (a ? c.slice(1) : c[0]))))].sort();
        for (const ax of allAx) {
          const whoCan = unplaced.filter((i) => ds[i].some((c) => (a ? c.slice(1) : c[0]) === ax));
          if (whoCan.length === 1) {
            const i0 = whoCan[0];
            const word = a ? 'ligne ' : 'colonne ';
            if (
              cut(
                i0,
                ds[i0].filter((c) => (a ? c.slice(1) : c[0]) === ax),
                'axes',
                [i0],
                a,
                who(i0) + ' est la seule personne pouvant encore occuper la ' + word + ax + '.',
              )
            ) {
              change = true;
            }
          }
        }
      }
      if (change) continue;

      for (const a of [0, 1]) {
        const small2 = [];
        for (let i = 0; i < vIdx; i++) {
          if (!placed.has(i) && axes([i], a).length === 2) small2.push(i);
        }
        for (let p1 = 0; p1 < small2.length; p1++) {
          for (let p2 = p1 + 1; p2 < small2.length; p2++) {
            const g = [small2[p1], small2[p2]];
            if (axes(g, a).length === 2 && strike(g, a)) change = true;
          }
        }
      }
      if (change) continue;

      if (unplaced.length === 2 && unplaced.includes(vIdx)) {
        const k0 = unplaced[0] === vIdx ? unplaced[1] : unplaced[0];
        const okX = [];
        for (const x of ds[k0]) {
          const vs = ds[vIdx].filter((v) => !collide(x, v));
          if (vs.length === 1) {
            const vr = room(vs[0]);
            let comp = 0;
            for (let h = 0; h < vIdx; h++) {
              if (room(h === k0 ? x : ds[h][0]) === vr) comp++;
            }
            if (comp === 1) okX.push(x);
          }
        }
        if (okX.length === 1) {
          if (
            cut(
              k0,
              okX,
              'zone',
              [vIdx],
              null,
              'Une seule case pour ' + who(k0) + ' laisse exactement un suspect dans la pièce de ' + who(vIdx) + '.',
            )
          ) {
            change = true;
          }
        }
      }
      if (!change) throw Error('Chaîne logique humaine incomplète');
    }
    return path;
  }

  function engine18(d) {
    if (d.rooms.length !== d.suspects.length + 1 || !d.victimId || d.rooms.some((r) => r.length !== d.rooms.length)) {
      throw Error('Plan incohérent');
    }
    const n = d.rooms.length;
    const cols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, n);
    const cells = Array.from({ length: n * n }, (_, i) => cols[i % n] + (1 + Math.floor(i / n)));
    const row = (c) => Number(c.slice(1));
    const room = (c) => d.rooms[row(c) - 1][cols.indexOf(c[0])];
    const obj = (c) => d.objects.find((o) => o.cells.includes(c));
    const open = (c) => cells.includes(c) && obj(c)?.occupiable !== false;
    const near = (a, b) =>
      room(a) == room(b) && Math.abs(row(a) - row(b)) + Math.abs(cols.indexOf(a[0]) - cols.indexOf(b[0])) === 1;

    function match(c, r) {
      if (!r) return true;
      switch (r[0]) {
        case 'and': return match(c, r[1]) && match(c, r[2]);
        case 'or': return match(c, r[1]) || match(c, r[2]);
        case 'not': return !match(c, r[1]);
        case 'room': return room(c) == r[1];
        case 'notRooms': return !r[1].includes(room(c));
        case 'inRooms': return r[1].includes(room(c));
        case 'row': return row(c) == r[1];
        case 'notRows': return !r[1].includes(row(c));
        case 'inRows': return r[1].includes(row(c));
        case 'col': return c[0] === r[1];
        case 'notCols': return !r[1].includes(c[0]);
        case 'inCols': return r[1].includes(c[0]);
        case 'on': return open(c) && obj(c)?.kind == r[1];
        case 'notOn': return open(c) && obj(c)?.kind != r[1];
        case 'beside': return d.objects.some((o) => o.kind == r[1] && !o.cells.includes(c) && o.cells.some((b) => near(b, c)));
        case 'notBeside': return !d.objects.some((o) => o.kind == r[1] && !o.cells.includes(c) && o.cells.some((b) => near(b, c)));
        default: throw Error('Opérateur inconnu');
      }
    }

    const people = [
      ...d.suspects,
      {
        id: d.victimId,
        name: d.victim,
        text: 'Victime. Un seul suspect partageait sa pièce au moment du crime.',
      },
    ];
    const domains = people.map((p) => cells.filter((c) => open(c) && match(c, p.rule)));
    const conflict = (p, i, c) => p.findIndex((b, j) => b && i !== j && (row(c) == row(b) || b[0] == c[0]));
    const legal = (p) => p.length === n && p.every((c, i) => c === null || (open(c) && conflict(p, i, c) < 0));
    const duo = (p) =>
      p.map((c, i) => (c && i < n - 1 && p[n - 1] && room(c) == room(p[n - 1]) ? i : -1)).filter((i) => i >= 0);
    const valid = (p) => legal(p) && p.every((c, i) => domains[i].includes(c)) && duo(p).length === 1;
    const options = (p, i) => domains[i].filter((c) => conflict(p, i, c) < 0);

    function solve(start = people.map(() => null), limit = Infinity) {
      const out = [];
      function walk(p) {
        if (out.length >= limit || !legal(p) || p.some((c, i) => c && !domains[i].includes(c)) || duo(p).length > 1) return;
        if (p.every(Boolean)) {
          if (valid(p)) out.push(p);
          return;
        }
        const i = p
          .map((_, j) => j)
          .filter((j) => !p[j])
          .sort((a, b) => options(p, a).length - options(p, b).length)[0];
        for (const c of options(p, i)) {
          const q = p.slice();
          q[i] = c;
          walk(q);
        }
      }
      walk(start);
      return out;
    }

    let route19 = null;
    function step(p, preferred = -1) {
      if (!solve(p, 1).length) {
        const q = p.map(() => null);
        for (const [i, c] of p.entries()) {
          if (c) {
            q[i] = c;
            if (!solve(q, 1).length) return { bad: i };
          }
        }
      }
      if (d.black) {
        route19 ??= deductions19(domains, room, people);
        return route19.find((q) => !p[q.i]) || {};
      }
      const i = people
        .map((_, j) => j)
        .filter((j) => !p[j] && options(p, j).length === 1)
        .sort((a, b) => Number(b === preferred) - Number(a === preferred))[0];
      if (i !== undefined) {
        const c = options(p, i)[0];
        const why = domains[i]
          .filter((b) => b !== c)
          .map((b) => {
            const j = conflict(p, i, b);
            return b + ' partage la ' + (b[0] == p[j][0] ? 'colonne' : 'ligne') + ' de ' + people[j].name;
          });
        return { i, c, why };
      }
      if (p[n - 1] || p.filter((x) => !x).length > 2) {
        for (let j = 0; j < n - 1; j++) {
          if (!p[j]) {
            const choices = options(p, j);
            for (const axis of [0, 1]) {
              if (choices.length && choices.every((x) => (axis ? x.slice(1) : x[0]) === (axis ? choices[0].slice(1) : choices[0][0]))) {
                const v = axis ? choices[0].slice(1) : choices[0][0];
                for (let h = 0; h < n - 1; h++) {
                  if (!p[h] && h !== j) {
                    const left = options(p, h).filter((x) => (axis ? x.slice(1) : x[0]) !== v);
                    if (left.length === 1) {
                      return {
                        i: h,
                        c: left[0],
                        reserve: { j, axis, v, choices },
                        why: [
                          people[j].name +
                            ' occupe forcément la ' +
                            (axis ? 'ligne ' : 'colonne ') +
                            v +
                            ' (' +
                            choices.join(' ou ') +
                            '). Parmi les cases encore libres de ' +
                            people[h].name +
                            ', une seule évite cet axe',
                        ],
                      };
                    }
                  }
                }
              }
            }
          }
        }
      }
      const remaining = p.map((c, k) => (!c ? k : -1)).filter((k) => k >= 0);
      if (remaining.length === 2 && remaining[1] === n - 1) {
        const k = remaining[0];
        const cases = options(p, k);
        const ok = [];
        const why = [];
        for (const x of cases) {
          const q = p.slice();
          q[k] = x;
          const y = options(q, n - 1)[0];
          if (!y) {
            why.push(x + ' laisserait la victime sur un obstacle');
            continue;
          }
          q[n - 1] = y;
          const companions = duo(q).length;
          if (companions === 1) ok.push(x);
          else
            why.push(
              'En ' +
                x +
                ', ' +
                people[k].name +
                ' laisserait ' +
                d.victim +
                ' en ' +
                y +
                ' (' +
                d.labels[room(y)] +
                '), avec ' +
                companions +
                ' suspect(s). Il en faut exactement un',
            );
        }
        if (ok.length === 1) return { i: k, c: ok[0], why, duo: true };
      }
      try {
        route19 ??= deductions19(domains, room, people);
        const nxt = route19.find((q) => !p[q.i]);
        if (nxt) return nxt;
      } catch (_) {}
      return {};
    }

    return {
      cells, people, room, row, near, obj, open, domains,
      legal, valid, conflict, duo, solve, step, options,
    };
  }

  function computeChapter2Palette19(caseData, offsetSeed) {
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
    const pLen = ROOM_PALETTE_CH2_19.length;
    const offset = Math.abs(Number(offsetSeed) || 0) % pLen;
    const assignedIdx = {};
    const used = new Set();

    for (const r of roomIds) {
      let bestCi = offset;
      let bestScore = -1;
      for (let k = 0; k < pLen; k++) {
        const ci = (k + offset) % pLen;
        if (used.has(ci) && roomIds.length <= pLen) continue;
        const neigh = [];
        for (const nb of adj[r]) if (assignedIdx[nb] !== undefined) neigh.push(assignedIdx[nb]);
        let score;
        if (!neigh.length) {
          score = 100 - k * 0.01;
        } else {
          let minD = 999;
          let sumD = 0;
          for (const ni of neigh) {
            const de = PALETTE_DE_CH2_19[ci][ni];
            if (de < minD) minD = de;
            sumD += de;
          }
          score = minD * 10 + sumD / neigh.length;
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
      colorMap[r] = '#' + ROOM_PALETTE_CH2_19[assignedIdx[r]];
      for (const nb of adj[r]) {
        if (r < nb) {
          const de = PALETTE_DE_CH2_19[assignedIdx[r]][assignedIdx[nb]];
          if (de < minAdjDeltaE) minAdjDeltaE = de;
        }
      }
    }
    return { colorMap, minAdjDeltaE };
  }

  function buildChapter2FloorOverlay19(caseId, L) {
    if (caseId === 'valbrume-c2-01' || caseId === 'valbrume-c2-05' || caseId === 'valbrume-c2-08') {
      return (
        '<svg class="ch2-floor19 ch2-dock19" viewBox="0 0 ' + L + ' ' + L + '" aria-hidden="true">' +
        '<defs><pattern id="ch2Rivets19" width="60" height="60" patternUnits="userSpaceOnUse">' +
        '<path d="M0 30h60M30 0v60" stroke="#0d2336" stroke-opacity=".22" stroke-width="1"/>' +
        '<circle cx="7" cy="7" r="1.4" fill="#0b1d2c" fill-opacity=".30"/>' +
        '<circle cx="53" cy="7" r="1.4" fill="#0b1d2c" fill-opacity=".30"/>' +
        '<circle cx="7" cy="53" r="1.4" fill="#0b1d2c" fill-opacity=".30"/>' +
        '<circle cx="53" cy="53" r="1.4" fill="#0b1d2c" fill-opacity=".30"/>' +
        '</pattern></defs>' +
        '<rect width="' + L + '" height="' + L + '" fill="url(#ch2Rivets19)"/>' +
        '<rect x="6" y="6" width="' + (L - 12) + '" height="' + (L - 12) + '" fill="none" stroke="#d89668" stroke-opacity=".55" stroke-width="2" stroke-dasharray="18 5"/>' +
        '</svg>'
      );
    }
    if (caseId === 'valbrume-c2-02' || caseId === 'valbrume-c2-07') {
      return (
        '<svg class="ch2-floor19 ch2-tide19" viewBox="0 0 ' + L + ' ' + L + '" aria-hidden="true">' +
        '<defs><pattern id="ch2Grid19" width="60" height="60" patternUnits="userSpaceOnUse">' +
        '<path d="M0 15h60M0 45h60M15 0v60M45 0v60" stroke="#0a2540" stroke-opacity=".14" stroke-width=".8"/>' +
        '<path d="M27 30h6M30 27v6" stroke="#0a2540" stroke-opacity=".24" stroke-width="1"/>' +
        '</pattern></defs>' +
        '<rect width="' + L + '" height="' + L + '" fill="url(#ch2Grid19)"/>' +
        '<circle cx="' + (L / 2) + '" cy="' + (L / 2) + '" r="' + Math.round(L * 0.42) + '" fill="none" stroke="#0c2640" stroke-opacity=".16" stroke-width="1.5" stroke-dasharray="8 6"/>' +
        '<circle cx="' + (L / 2) + '" cy="' + (L / 2) + '" r="' + Math.round(L * 0.24) + '" fill="none" stroke="#0c2640" stroke-opacity=".14" stroke-width="1.2"/>' +
        '<rect x="6" y="6" width="' + (L - 12) + '" height="' + (L - 12) + '" fill="none" stroke="#8fd0ec" stroke-opacity=".58" stroke-width="2"/>' +
        '</svg>'
      );
    }
    if (caseId === 'valbrume-c2-04' || caseId === 'valbrume-c2-06') {
      return (
        '<svg class="ch2-floor19 ch2-lock21" viewBox="0 0 ' + L + ' ' + L + '" aria-hidden="true">' +
        '<defs><pattern id="ch2Lock21" width="60" height="60" patternUnits="userSpaceOnUse">' +
        '<path d="M0 20h60M0 40h60M20 0v20M40 20v20M20 40v20" stroke="#0b2234" stroke-opacity=".20" stroke-width="1"/>' +
        '<rect x="3" y="3" width="54" height="54" fill="none" stroke="#d9a468" stroke-opacity=".14" stroke-width=".8"/>' +
        '</pattern></defs>' +
        '<rect width="' + L + '" height="' + L + '" fill="url(#ch2Lock21)"/>' +
        '<rect x="6" y="6" width="' + (L - 12) + '" height="' + (L - 12) + '" fill="none" stroke="#88c7b8" stroke-opacity=".52" stroke-width="2" stroke-dasharray="14 4 4 4"/>' +
        '</svg>'
      );
    }
    if (caseId === 'valbrume-c2-10') {
      return (
        '<svg class="ch2-floor19 ch2-beacon21" viewBox="0 0 ' + L + ' ' + L + '" aria-hidden="true">' +
        '<defs><pattern id="ch2Beacon21" width="60" height="60" patternUnits="userSpaceOnUse">' +
        '<path d="M0 30h60M30 0v60M0 0l60 60M60 0L0 60" stroke="#182038" stroke-opacity=".13" stroke-width=".9"/>' +
        '</pattern></defs>' +
        '<rect width="' + L + '" height="' + L + '" fill="url(#ch2Beacon21)"/>' +
        '<circle cx="' + (L / 2) + '" cy="' + (L / 2) + '" r="' + Math.round(L * 0.44) + '" fill="none" stroke="#e4bf82" stroke-opacity=".26" stroke-width="1.6"/>' +
        '<circle cx="' + (L / 2) + '" cy="' + (L / 2) + '" r="' + Math.round(L * 0.28) + '" fill="none" stroke="#e4bf82" stroke-opacity=".20" stroke-width="1.2" stroke-dasharray="6 5"/>' +
        '<rect x="5" y="5" width="' + (L - 10) + '" height="' + (L - 10) + '" fill="none" stroke="#e4bf82" stroke-opacity=".62" stroke-width="2.2"/>' +
        '</svg>'
      );
    }
    return (
      '<svg class="ch2-floor19 ch2-vault19" viewBox="0 0 ' + L + ' ' + L + '" aria-hidden="true">' +
      '<defs><pattern id="ch2Chevron19" width="60" height="60" patternUnits="userSpaceOnUse">' +
      '<path d="M0 15L30 0L60 15M0 45L30 30L60 45M0 60L30 45L60 60" fill="none" stroke="#1b1429" stroke-opacity=".19" stroke-width="1.1"/>' +
      '</pattern></defs>' +
      '<rect width="' + L + '" height="' + L + '" fill="url(#ch2Chevron19)"/>' +
      '<rect x="5" y="5" width="' + (L - 10) + '" height="' + (L - 10) + '" fill="none" stroke="#c8a8eb" stroke-opacity=".55" stroke-width="2.2"/>' +
      '<rect x="11" y="11" width="' + (L - 22) + '" height="' + (L - 22) + '" fill="none" stroke="#dec96a" stroke-opacity=".42" stroke-width="1"/>' +
      '</svg>'
    );
  }

  // =========================================================================
  // JALON 20 : 8 MEUBLES COMMUNS ILLUSTRÉS POUR LE CHAPITRE II
  // (établi, tonneau, vitrine, statue, lanterne, colonne, fauteuil, caillebotis)
  // =========================================================================
  const CH2_FURNITURE_KINDS20 = [
    'établi',
    'tonneau',
    'vitrine',
    'statue',
    'lanterne',
    'colonne',
    'fauteuil',
    'caillebotis',
  ];

  function spriteCh2_20(o, legend) {
    if (!o || !CH2_FURNITURE_KINDS20.includes(o.kind)) return '';
    const n = typeof N !== 'undefined' && N ? N : 9;
    const ink = '#13202d';
    const brass = '#e7be72';
    let svgBody = '';
    let vb = '0 0 52 52';
    let posStyle = '';
    let extraCls = '';

    if (o.kind === 'caillebotis') {
      const xs = o.cells.map((c) => c.charCodeAt(0) - 65);
      const ys = o.cells.map((c) => Number(c.slice(1)) - 1);
      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const minY = Math.min(...ys);
      const maxY = Math.max(...ys);
      const spanX = maxX - minX + 1;
      const spanY = maxY - minY + 1;
      if (legend) {
        vb = '0 0 52 52';
        svgBody =
          '<rect x="4" y="6" width="44" height="40" rx="5" fill="#233749" stroke="' + ink + '" stroke-width="3"/>' +
          '<rect x="8" y="10" width="36" height="32" rx="2" fill="#3b5163" stroke="' + brass + '" stroke-width="1.4"/>' +
          '<path d="M12 15h28M12 22h28M12 29h28M12 36h28" stroke="#162735" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M12 15h28M12 22h28M12 29h28M12 36h28" stroke="#8ab0c8" stroke-opacity=".55" stroke-width="1" stroke-linecap="round"/>' +
          '<circle cx="11" cy="13" r="1.8" fill="' + brass + '"/><circle cx="41" cy="13" r="1.8" fill="' + brass + '"/>' +
          '<circle cx="11" cy="39" r="1.8" fill="' + brass + '"/><circle cx="41" cy="39" r="1.8" fill="' + brass + '"/>';
      } else {
        const horiz = spanX >= spanY;
        const vw = horiz ? 104 : 52;
        const vh = horiz ? 52 : 104;
        vb = '0 0 ' + vw + ' ' + vh;
        const slats = horiz
          ? '<path d="M10 14h84M10 22h84M10 30h84M10 38h84" stroke="#132332" stroke-width="3.6" stroke-linecap="round"/>' +
            '<path d="M10 14h84M10 22h84M10 30h84M10 38h84" stroke="#9ec4db" stroke-opacity=".5" stroke-width="1.1" stroke-linecap="round"/>' +
            '<path d="M52 7v38" stroke="' + brass + '" stroke-width="2" stroke-opacity=".75"/>'
          : '<path d="M14 10v84M22 10v84M30 10v84M38 10v84" stroke="#132332" stroke-width="3.6" stroke-linecap="round"/>' +
            '<path d="M14 10v84M22 10v84M30 10v84M38 10v84" stroke="#9ec4db" stroke-opacity=".5" stroke-width="1.1" stroke-linecap="round"/>' +
            '<path d="M7 52h38" stroke="' + brass + '" stroke-width="2" stroke-opacity=".75"/>';
        svgBody =
          '<rect x="4" y="4" width="' + (vw - 8) + '" height="' + (vh - 8) + '" rx="6" fill="#213547" fill-opacity=".86" stroke="' + ink + '" stroke-width="3"/>' +
          '<rect x="7" y="7" width="' + (vw - 14) + '" height="' + (vh - 14) + '" rx="3" fill="#395266" fill-opacity=".78" stroke="' + brass + '" stroke-width="1.5"/>' +
          slats +
          '<circle cx="11" cy="11" r="2" fill="' + brass + '"/><circle cx="' + (vw - 11) + '" cy="11" r="2" fill="' + brass + '"/>' +
          '<circle cx="11" cy="' + (vh - 11) + '" r="2" fill="' + brass + '"/><circle cx="' + (vw - 11) + '" cy="' + (vh - 11) + '" r="2" fill="' + brass + '"/>';
        posStyle =
          'left:' + ((minX + 0.05) * 100 / n).toFixed(3) + '%;' +
          'top:' + ((minY + 0.05) * 100 / n).toFixed(3) + '%;' +
          'width:' + ((spanX - 0.1) * 100 / n).toFixed(3) + '%;' +
          'height:' + ((spanY - 0.1) * 100 / n).toFixed(3) + '%;';
        extraCls = ' ch2-grate20';
      }
    } else {
      const c = o.cells[0];
      const x = c.charCodeAt(0) - 65;
      const y = Number(c.slice(1)) - 1;
      if (!legend) {
        posStyle =
          'left:' + ((x + 0.067) * 100 / n).toFixed(3) + '%;' +
          'top:' + ((y + 0.067) * 100 / n).toFixed(3) + '%;' +
          'width:' + (86.6 / n).toFixed(3) + '%;' +
          'height:' + (86.6 / n).toFixed(3) + '%;';
      }
      switch (o.kind) {
        case 'établi':
          svgBody =
            '<rect x="3" y="10" width="46" height="33" rx="4" fill="#2c3e4f" stroke="' + ink + '" stroke-width="3"/>' +
            '<rect x="5" y="8" width="42" height="30" rx="3" fill="#6b4b35" stroke="' + ink + '" stroke-width="2.2"/>' +
            '<rect x="8" y="11" width="36" height="24" rx="2" fill="#8b6245" stroke="#c89a66" stroke-width="1.2"/>' +
            '<rect x="10" y="14" width="18" height="16" rx="1.5" fill="#d9eef9" stroke="#2c5978" stroke-width="1.3"/>' +
            '<path d="M13 18h12M13 22h9M13 26h11" stroke="#2c5978" stroke-width="1.3"/>' +
            '<rect x="33" y="15" width="9" height="14" rx="2" fill="#4e687c" stroke="' + ink + '" stroke-width="1.6"/>' +
            '<path d="M35 22h11" stroke="' + brass + '" stroke-width="2.6" stroke-linecap="round"/>';
          break;
        case 'tonneau':
          svgBody =
            '<ellipse cx="26" cy="29" rx="19" ry="18" fill="#172430" opacity=".32"/>' +
            '<circle cx="26" cy="26" r="19" fill="#7d4f32" stroke="' + ink + '" stroke-width="3"/>' +
            '<circle cx="26" cy="26" r="15.5" fill="#9b6641" stroke="#364a5b" stroke-width="3"/>' +
            '<path d="M15 15v22M21 11v30M27 11v30M33 12v28M38 16v20" stroke="#5c361f" stroke-width="1.4"/>' +
            '<circle cx="26" cy="26" r="11" fill="none" stroke="' + brass + '" stroke-width="1.3" stroke-dasharray="4 3"/>' +
            '<circle cx="31" cy="21" r="3" fill="#2c3e4f" stroke="' + brass + '" stroke-width="1.3"/>';
          break;
        case 'vitrine':
          svgBody =
            '<rect x="4" y="6" width="44" height="40" rx="4" fill="#263848" stroke="' + ink + '" stroke-width="3"/>' +
            '<rect x="8" y="10" width="36" height="32" rx="2" fill="#89c5de" fill-opacity=".82" stroke="' + brass + '" stroke-width="2"/>' +
            '<path d="M11 33L26 13M20 39L39 14" stroke="#ffffff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>' +
            '<ellipse cx="26" cy="26" rx="9" ry="6" fill="#243a4d" fill-opacity=".45"/>' +
            '<path d="M20 26l6-6 6 6-6 6Z" fill="' + brass + '" stroke="' + ink + '" stroke-width="1.5"/>';
          break;
        case 'statue':
          svgBody =
            '<rect x="8" y="34" width="36" height="14" rx="2.5" fill="#465766" stroke="' + ink + '" stroke-width="2.6"/>' +
            '<rect x="12" y="37" width="28" height="8" rx="1.5" fill="#6b7f90" stroke="' + brass + '" stroke-width="1.1"/>' +
            '<path d="M16 35c1-9 5-13 10-13s9 4 10 13Z" fill="#cfd9e0" stroke="' + ink + '" stroke-width="2.4"/>' +
            '<circle cx="26" cy="14" r="7.5" fill="#e5edf2" stroke="' + ink + '" stroke-width="2.4"/>' +
            '<path d="M21 12c2-4 8-4 10 0" fill="none" stroke="#8599a8" stroke-width="1.8" stroke-linecap="round"/>' +
            '<path d="M21 28c3 2 7 2 10 0" fill="none" stroke="#7d90a0" stroke-width="1.6"/>';
          break;
        case 'lanterne':
          svgBody =
            '<circle cx="26" cy="26" r="20" fill="#f7c86a" fill-opacity=".28"/>' +
            '<polygon points="26,5 39,13 42,27 36,41 16,41 10,27 13,13" fill="#233445" stroke="' + ink + '" stroke-width="2.8"/>' +
            '<polygon points="26,10 35,16 37,26 33,36 19,36 15,26 17,16" fill="#f6b94c" stroke="' + brass + '" stroke-width="1.8"/>' +
            '<circle cx="26" cy="24" r="6.5" fill="#fff3c4"/>' +
            '<circle cx="26" cy="24" r="3" fill="#ffffff"/>' +
            '<path d="M26 5v36M11 26h30" stroke="' + ink + '" stroke-width="1.6" stroke-opacity=".65"/>';
          break;
        case 'colonne':
          svgBody =
            '<rect x="7" y="7" width="38" height="38" rx="4" fill="#526473" stroke="' + ink + '" stroke-width="2.6"/>' +
            '<circle cx="26" cy="26" r="16.5" fill="#d8e1e8" stroke="' + ink + '" stroke-width="2.4"/>' +
            '<circle cx="26" cy="26" r="11" fill="#edf3f7" stroke="#7f95a6" stroke-width="1.6"/>' +
            '<path d="M26 10v5M26 37v5M10 26h5M37 26h5M15 15l3.5 3.5M33.5 33.5L37 37M37 15l-3.5 3.5M18.5 33.5L15 37" stroke="#62788a" stroke-width="1.8" stroke-linecap="round"/>';
          break;
        case 'fauteuil':
          svgBody =
            '<rect x="8" y="6" width="36" height="40" rx="9" fill="#2b3d5c" stroke="' + ink + '" stroke-width="2.8"/>' +
            '<rect x="13" y="14" width="26" height="25" rx="6" fill="#4c648f" stroke="' + brass + '" stroke-width="1.6"/>' +
            '<rect x="7" y="5" width="38" height="11" rx="5" fill="#3a4f75" stroke="' + ink + '" stroke-width="2.2"/>' +
            '<rect x="6" y="14" width="8" height="26" rx="4" fill="#3a4f75" stroke="' + ink + '" stroke-width="2"/>' +
            '<rect x="38" y="14" width="8" height="26" rx="4" fill="#3a4f75" stroke="' + ink + '" stroke-width="2"/>' +
            '<path d="M18 25h16" stroke="#d8e5f5" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/>';
          break;
      }
    }

    return (
      '<svg aria-hidden="true" class="craft99 ch2-prop20' +
      extraCls +
      (legend ? ' sample' : '') +
      '" data-ch2-kind="' +
      o.kind +
      '" viewBox="' +
      vb +
      '"' +
      (posStyle ? ' style="' + posStyle + '"' : '') +
      '>' +
      svgBody +
      '</svg>'
    );
  }

  function installChapter2Decor19() {
    if (typeof global.sprite === 'function') {
      const prevSprite = global.sprite;
      global.sprite = function sprite20(o, legend = false) {
        const ch2Markup = spriteCh2_20(o, legend);
        if (ch2Markup) return ch2Markup;
        return prevSprite(o, legend);
      };
    }
    if (typeof global.makePlan === 'function') {
      const prevMakePlan = global.makePlan;
      global.makePlan = function makePlan19() {
        const html = prevMakePlan();
        if (typeof D === 'undefined' || !D || D.chapterNum !== 2 || !D.rooms) return html;
        const L = 60 * D.rooms.length;
        const { colorMap } = computeChapter2Palette19(D, D.decor ?? 0);
        let themed = html.replace(
          /<rect x="(\d+)" y="(\d+)" width="60" height="60" fill="#[0-9a-fA-F]{6}"\/>/g,
          (match, sx, sy) => {
            const col = Math.floor(Number(sx) / 60);
            const row = Math.floor(Number(sy) / 60);
            const r = D.rooms[row]?.[col];
            const nextFill = r && colorMap[r];
            return nextFill ? '<rect x="' + sx + '" y="' + sy + '" width="60" height="60" fill="' + nextFill + '"/>' : match;
          },
        );
        themed = themed
          .replace(/#fff5c7/g, '#c9e3f5')
          .replace(/#fff9dc/g, '#d6e7f2')
          .replace(/#321c10/g, '#081829')
          .replace(/#211917/g, '#091524');
        if (typeof S !== 'undefined' && !S.clear) {
          const overlay = buildChapter2FloorOverlay19(D.id, L);
          if (/<div class="surface[^"]*"[^>]*><\/div>/.test(themed)) {
            themed = themed.replace(/<div class="surface[^"]*"[^>]*><\/div>/, overlay);
          } else {
            themed = themed.replace('<div class="props"', overlay + '<div class="props"');
          }
        }
        return themed;
      };
      if (typeof plans !== 'undefined' && plans && typeof plans.clear === 'function') {
        plans.clear();
      }
    }

    if (typeof global.render === 'function') {
      const prevRender = global.render;
      global.render = function render19() {
        const out = prevRender.apply(this, arguments);
        if (typeof root !== 'undefined' && root && typeof D !== 'undefined' && D) {
          const gameEl = root.querySelector('.game');
          if (gameEl) {
            if (D.chapterNum === 2) gameEl.classList.add('game-ch2-19');
            else gameEl.classList.remove('game-ch2-19');
          }
        }
        return out;
      };
    }
  }

  function installEngineAndTextOverrides18() {
    global.engine = engine18;
    const origTermText = typeof global.termText === 'function' ? global.termText : null;
    if (origTermText) {
      global.termText = function termText18(i) {
        const person = typeof E !== 'undefined' && E && E.people ? E.people[i] : null;
        if (!person) return '';
        const r = typeof termRule === 'function' ? termRule(person.rule) : person.rule;
        if (!r || !['room', 'beside', 'on'].includes(r[0])) {
          return person.text || '';
        }
        return origTermText(i);
      };
    }
  }

  function applyUpgradedDifficulty18() {
    if (typeof CAT === 'undefined' || !Array.isArray(CAT)) return;
    for (let k = 0; k < CAT.length; k++) {
      const d = CAT[k];
      const patch = UPGRADED_CLUES18[d.id];
      if (patch && Array.isArray(patch) && patch.length === d.suspects.length) {
        for (let si = 0; si < d.suspects.length; si++) {
          d.suspects[si].rule = patch[si].rule;
          d.suspects[si].text = patch[si].text;
          if (patch[si].lead) d.suspects[si].lead = patch[si].lead;
        }
      }
      if (typeof engines !== 'undefined' && Array.isArray(engines)) {
        engines[k] = engine18(d);
      }
    }
  }

  function registerNewCases18() {
    if (typeof CAT === 'undefined' || !Array.isArray(CAT)) return;
    const allNew = [...EXTRA_CAMPAIGN_CHAPTER2_18, ...EXTRA_FREE_EXTREME18];
    for (const spec of allNew) {
      if (typeof idIndex !== 'undefined' && idIndex.has(spec.id)) continue;
      const caseObj = {
        id: spec.id, version: spec.version, mode: spec.mode, level: spec.level,
        decor: spec.decor, soundscape: spec.soundscape, chime: spec.chime,
        labels: spec.labels, rooms: spec.rooms, objects: spec.objects,
        victim: spec.victim, victimId: spec.victimId, suspects: spec.suspects,
        chapter: spec.chapter,
      };
      if (spec.chapterNum != null) caseObj.chapterNum = spec.chapterNum;
      if (spec.campaignOrder != null) caseObj.campaignOrder = spec.campaignOrder;
      if (spec.prereq) caseObj.prereq = spec.prereq;

      const newIdx = CAT.length;
      CAT.push(caseObj);
      if (typeof idIndex !== 'undefined') idIndex.set(caseObj.id, newIdx);
      if (typeof chapters !== 'undefined') chapters.push(caseObj.chapter);
      if (typeof variants !== 'undefined') variants.set(caseObj.id + '/' + caseObj.version, caseObj);
      if (typeof rateTable !== 'undefined') rateTable[caseObj.id] = { 1: [null, 12] };
      if (typeof limits !== 'undefined' && typeof rate === 'function') {
        limits[caseObj.id] = rate(caseObj.id, caseObj.version);
      }
      if (typeof portraits99 !== 'undefined' && spec.portraits) {
        for (const [personName, ref] of Object.entries(spec.portraits)) {
          portraits99[caseObj.id + '/' + personName] = ref;
        }
      }
      if (typeof engines !== 'undefined' && Array.isArray(engines)) {
        engines.push(engine18(caseObj));
      }
      if (spec.mode === 'campagne') {
        if (typeof campaignIds !== 'undefined' && !campaignIds.includes(caseObj.id)) {
          campaignIds.push(caseObj.id);
        }
      } else if (spec.mode === 'libre') {
        if (typeof freeKeys !== 'undefined' && Array.isArray(freeKeys) && !freeKeys.includes(newIdx)) {
          freeKeys.push(newIdx);
        }
      }
    }
  }

  function installChapter2Views18() {
    const origModeName = typeof global.modeName === 'function' ? global.modeName : null;
    if (origModeName) {
      global.modeName = function modeName18(k) {
        const d = typeof CAT !== 'undefined' ? CAT[k] : null;
        if (d && d.mode === 'campagne' && d.chapterNum === 2) {
          return d.level === 2 ? 'Chapitre II · Difficile' : 'Chapitre II · Extrême';
        }
        return origModeName(k);
      };
    }

    if (typeof global.library === 'function') {
      const origLibrary = global.library;
      global.library = function library18(garde = false) {
        if (garde) return origLibrary(true);
        const campKeys =
          typeof campaignIds !== 'undefined' && typeof idIndex !== 'undefined'
            ? campaignIds.map((id) => idIndex.get(id)).filter((k) => k != null)
            : [0, 1, 2, 3, 4];
        const ch1Keys = campKeys.filter((k) => CAT[k]?.chapterNum !== 2);
        const ch2Keys = campKeys.filter((k) => CAT[k]?.chapterNum === 2);

        const lvlLabel = (k) => {
          const d = CAT[k];
          if (d && d.mode === 'campagne' && typeof levelNames !== 'undefined') {
            return levelNames[d.level] || 'Difficile';
          }
          return ['Facile', 'Facile', 'Facile', 'Intermédiaire', 'Difficile'][k] || 'Libre';
        };

        const renderEntry = (k) => {
          const g = profile.games[k];
          const status = g?.record
            ? 'Classée'
            : g
              ? g.hist[g.at].p.filter(Boolean).length + '/' + g.ids.length
              : available(k)
                ? lvlLabel(k)
                : 'Verrouillé';
          const num = CAT[k]?.campaignOrder || (campKeys.indexOf(k) + 1);
          const dossierTag = 'Dossier ' + String(num).padStart(2, '0');
          return btn(
            'open:' + k,
            scene(k) +
              '<span><small>' +
              dossierTag +
              ' · ' +
              status +
              ' · ' +
              (g?.ids.length || CAT[k].rooms.length) +
              ' × ' +
              (g?.ids.length || CAT[k].rooms.length) +
              '</small><br>' +
              titleAt(k) +
              '</span>',
            'entry' + (CAT[k]?.chapterNum === 2 ? ' entry-ch2-18' : ''),
            available(k) ? '' : 'disabled',
          );
        };

        const ch1Done = ch1Keys.filter((k) => profile.games[k]?.record).length;
        const ch2Done = ch2Keys.filter((k) => profile.games[k]?.record).length;

        const ch1Block =
          '<div class="campaign-chap18">' +
          '<div class="campaign-chap-head18"><strong>Chapitre I · La minute absente</strong><span>' +
          ch1Done +
          ' / ' +
          ch1Keys.length +
          '</span></div>' +
          '<p class="campaign-chap-desc18">Huit dossiers progressifs, de la prise en main jusqu’aux enquêtes croisées.</p>' +
          ch1Keys.map(renderEntry).join('') +
          '</div>';

        const ch2Block = ch2Keys.length
          ? '<div class="campaign-chap18 is-extreme18">' +
            '<div class="campaign-chap-head18"><strong>Chapitre II · L’heure d’ombre</strong><span>Difficile &amp; Extrême · ' +
            ch2Done +
            ' / ' +
            ch2Keys.length +
            '</span></div>' +
            '<p class="campaign-chap-desc18">Dix dossiers nocturnes (4 Difficile 8 × 8 et 6 Extrême 9 × 9) au mobilier dédié : 100 % logique humaine sans aucun pari.</p>' +
            ch2Keys.map(renderEntry).join('') +
            '</div>'
          : '';

        panel(
          'La campagne',
          ch1Block + ch2Block + wide('archive', 'Pièces à conviction') + wide('watch', 'Les affaires de garde'),
        );
      };
    }
  }

  installEngineAndTextOverrides18();
  applyUpgradedDifficulty18();
  registerNewCases18();
  installChapter2Views18();
  installChapter2Decor19();
  if (typeof bind === 'function' && typeof idx !== 'undefined') {
    bind(idx);
  }

  const api = Object.freeze({
    UPGRADED_IDS18: Object.keys(UPGRADED_CLUES18),
    CHAPTER2_IDS18: EXTRA_CAMPAIGN_CHAPTER2_18.map((c) => c.id),
    EXTRA_FREE_EXTREME_IDS18: EXTRA_FREE_EXTREME18.map((c) => c.id),
    ROOM_PALETTE_CH2_19,
    computeChapter2Palette19,
    engine18,
    CH2_FURNITURE_KINDS20,
    spriteCh2_20,
    deductions18: deductions19,
    deductions19,
  });

  global.NocturneJalon18 = api;
  global.NocturneJalon19 = api;
  global.NocturneJalon21 = api;
  global.deductions18 = deductions19;
  global.deductions19 = deductions19;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
