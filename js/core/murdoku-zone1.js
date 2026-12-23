const CAT=[{"id":"atelier-pluie-001","version":1,"rooms":["AAABBB","AAABBB","CCCDDD","CCCDDD","EEEFFF","EEEFFF"],"labels":{"A":"Bibliothèque","B":"Salon","C":"Vestibule","D":"Chambre","E":"Office","F":"Jardin d’hiver"},"objects":[{"kind":"chaise","cells":["A1"],"occupiable":true,"id":"o0"},{"kind":"étagère","cells":["B2"],"occupiable":false,"id":"o1"},{"kind":"tapis","cells":["B4","C4","C5"],"occupiable":true,"id":"o2"},{"kind":"lit","cells":["F3","F4"],"occupiable":true,"id":"o3"},{"kind":"plante","cells":["E5"],"occupiable":false,"id":"o4"},{"kind":"table","cells":["E1","E2"],"occupiable":false,"id":"o5"},{"kind":"table","cells":["A5"],"occupiable":false,"id":"o6"}],"victim":"Gabriel","suspects":[{"name":"Alma","text":"Alma était assise sur une chaise.","rule":["on","chaise"],"id":"p0"},{"name":"Luc","text":"Luc se tenait à côté de l’étagère.","rule":["beside","étagère"],"id":"p1"},{"name":"Rose","text":"Rose se trouvait sur le tapis.","rule":["on","tapis"],"id":"p2"},{"name":"Idris","text":"Idris était sur le lit.","rule":["on","lit"],"id":"p3"},{"name":"Nina","text":"Nina se trouvait dans le jardin d’hiver, sur la cinquième ligne.","rule":["and",["room","F"],["row",5]],"id":"p4"}],"victimId":"p5"},{"id":"valbrume-002","version":1,"labels":{"A":"Quai nord","B":"Billets","C":"Consigne","D":"Hall","E":"Poste","F":"Quai sud"},"rooms":["AAABBB","AAABBB","CCDDDD","CCDDDD","EEEFFF","EEEFFF"],"objects":[{"id":"o0","kind":"valise","cells":["D3"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["D4"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["B1","C1"],"occupiable":true},{"id":"o4","kind":"plante","cells":["E6"],"occupiable":false},{"id":"extra0","kind":"table","cells":["E1","E2"],"occupiable":false},{"id":"extra1","kind":"caisse","cells":["A3"],"occupiable":false},{"id":"extra2","kind":"caisse","cells":["B4"],"occupiable":false},{"id":"extra3","kind":"table","cells":["A5","A6"],"occupiable":false}],"suspects":[{"id":"p0","name":"Éloi","text":"Éloi attendait sur le quai sud, à la sixième ligne.","rule":["and",["room","F"],["row",6]]},{"id":"p1","name":"Jade","text":"Jade se tenait à côté de la valise.","rule":["beside","valise"]},{"id":"p2","name":"Milo","text":"Milo attendait sur le tapis.","rule":["on","tapis"]},{"id":"p3","name":"Nora","text":"Nora était à côté de la plante.","rule":["beside","plante"]},{"id":"p4","name":"Sami","text":"Sami se tenait à côté de la valise, sur la quatrième ligne.","rule":["and",["beside","valise"],["row",4]],"lead":"Épinglez Jade. Quels côtés de la même valise touchent la quatrième ligne ?"}],"victim":"Iris","victimId":"p5"},{"id":"valbrume-003","version":2,"labels":{"A":"Tribune","B":"Nef","C":"Chœur","D":"Chapelle","E":"Porche","F":"Sacristie"},"rooms":["AAABBCC","AAABBCC","AABBBCC","DDBBBCC","DDBBBFF","EEEFFFF","EEEFFFF"],"objects":[{"id":"o0","kind":"orgue","cells":["A1"],"occupiable":false},{"id":"o1","kind":"étagère","cells":["C1"],"occupiable":false},{"id":"o2","kind":"table","cells":["D1","D2"],"occupiable":false},{"id":"o3","kind":"plante","cells":["F1"],"occupiable":false},{"id":"o4","kind":"table","cells":["G3","G4"],"occupiable":false},{"id":"o5","kind":"tapis","cells":["C4","D4"],"occupiable":true},{"id":"o6","kind":"chaise","cells":["F6"],"occupiable":true},{"id":"o7","kind":"table","cells":["A4","A5"],"occupiable":false},{"id":"o8","kind":"plante","cells":["A7"],"occupiable":false},{"id":"o9","kind":"étagère","cells":["C7"],"occupiable":false},{"id":"o10","kind":"table","cells":["G6","G7"],"occupiable":false}],"suspects":[{"id":"p0","name":"Ada","text":"Ada était dans la nef, sur la première ligne.","rule":["and",["room","B"],["row",1]],"lead":"Suivez le haut de la nef en évitant la table."},{"id":"p1","name":"Félix","text":"Félix était assis sur la chaise.","rule":["on","chaise"],"lead":"Repérez le dossier rouge dans la sacristie."},{"id":"p2","name":"Gaël","text":"Gaël était sur le tapis.","rule":["on","tapis"],"lead":"Les deux losanges partagent une ligne. Comparez leurs colonnes."},{"id":"p3","name":"Lena","text":"Lena était à côté de l’orgue.","rule":["beside","orgue"],"lead":"Regardez les côtés des tuyaux qui donnent sur la tribune."},{"id":"p4","name":"Paul","text":"Paul se tenait à côté d’une plante.","rule":["beside","plante"],"lead":"Comparez les deux pots. Les murs coupent le voisinage, jamais les axes."},{"id":"p5","name":"Inès","text":"Inès restaurait un vitrail à côté d’une table, ligne 3.","rule":["and",["beside","table"],["row",3]],"lead":"Suivez la troisième ligne le long des tables, même celles qui couvrent deux cases."}],"victim":"Maud","victimId":"p6"},{"id":"valbrume-004","version":3,"labels":{"A":"Reliure","B":"Réserve","C":"Atelier","D":"Bureau","E":"Vente","F":"Dépôt"},"rooms":["AAABBBCC","AAABBBCC","AAABBCCC","DDDCCCCC","DDDCCCCC","EEECFFFF","EEEEFFFF","EEEEFFFF"],"objects":[{"id":"o0","kind":"table","cells":["A1","A2"],"occupiable":false},{"id":"o1","kind":"étagère","cells":["B1"],"occupiable":false},{"id":"o2","kind":"plante","cells":["C3"],"occupiable":false},{"id":"o3","kind":"caisse","cells":["D1"],"occupiable":false},{"id":"o4","kind":"caisse","cells":["F2"],"occupiable":false},{"id":"o5","kind":"étagère","cells":["H1"],"occupiable":false},{"id":"o6","kind":"presse","cells":["G4"],"occupiable":false},{"id":"o7","kind":"table","cells":["E4","E5"],"occupiable":false},{"id":"o8","kind":"table","cells":["A4","A5"],"occupiable":false},{"id":"o9","kind":"coffre","cells":["C5"],"occupiable":false},{"id":"o10","kind":"tapis","cells":["B7","C7"],"occupiable":true},{"id":"o11","kind":"plante","cells":["A8"],"occupiable":false},{"id":"o12","kind":"caisse","cells":["F7"],"occupiable":false},{"id":"o13","kind":"étagère","cells":["H8"],"occupiable":false},{"id":"o14","kind":"table","cells":["E7","E8"],"occupiable":false}],"suspects":[{"id":"p0","name":"Berthe","text":"Berthe était sur le tapis.","rule":["on","tapis"],"lead":"Le tapis touche deux colonnes. Laquelle a déjà servi ?"},{"id":"p1","name":"Côme","text":"Côme était à côté d’une étagère, ligne 2.","rule":["and",["beside","étagère"],["row",2]],"lead":"Repérez les rayonnages aux deux bouts de la feuille."},{"id":"p2","name":"Elsa","text":"Elsa faisait son inventaire au dépôt.","rule":["room","F"],"lead":"Les murs délimitent le dépôt mais les croix venues des autres pièces comptent aussi."},{"id":"p3","name":"Jules","text":"Jules était à côté de la presse, ligne 4.","rule":["and",["beside","presse"],["row",4]],"lead":"Suivez la quatrième ligne de part et d’autre de la roue."},{"id":"p4","name":"Yan","text":"Yan travaillait dans la salle de reliure.","rule":["room","A"],"lead":"En reliure, quelles lignes les autres dépositions ferment-elles déjà ?"},{"id":"p5","name":"Irma","text":"Irma relisait les épreuves dans la réserve.","rule":["room","B"],"lead":"Partez des cases sans caisse, puis croisez toutes les lignes et colonnes prises."},{"id":"p6","name":"Léon","text":"Léon conduisait le tirage à côté d’une caisse, ligne 8.","rule":["and",["beside","caisse"],["row",8]],"lead":"Sur la dernière ligne, repérez les côtés des caisses qui restent dans le dépôt."}],"victim":"Otto","victimId":"p7"},{"id":"valbrume-005","version":3,"labels":{"A":"Plans","B":"Fonds","C":"Index","D":"Cabinet","E":"Salle bleue","F":"Greffe"},"rooms":["AAAABBBCC","AAAABBBCC","AABBBBBCC","DDDDBCCCC","DDDDCCCCC","DDDDCCFFF","EEEDDDFFF","EEEEEFFFF","EEEEEFFFF"],"objects":[{"id":"o0","kind":"table","cells":["A1","A2"],"occupiable":false},{"id":"o1","kind":"étagère","cells":["B1"],"occupiable":false},{"id":"o2","kind":"étagère","cells":["D2"],"occupiable":false},{"id":"o3","kind":"plante","cells":["C1"],"occupiable":false},{"id":"o4","kind":"table","cells":["F2","F3"],"occupiable":false},{"id":"o5","kind":"étagère","cells":["G1"],"occupiable":false},{"id":"o6","kind":"étagère","cells":["I1"],"occupiable":false},{"id":"o7","kind":"étagère","cells":["H3"],"occupiable":false},{"id":"o8","kind":"table","cells":["I4","I5"],"occupiable":false},{"id":"o9","kind":"coffre","cells":["B5"],"occupiable":false},{"id":"o10","kind":"étagère","cells":["A6"],"occupiable":false},{"id":"o11","kind":"table","cells":["D4","D5"],"occupiable":false},{"id":"o12","kind":"caisse","cells":["F5"],"occupiable":false},{"id":"o13","kind":"tapis","cells":["B8","C8"],"occupiable":true},{"id":"o14","kind":"plante","cells":["A9"],"occupiable":false},{"id":"o15","kind":"étagère","cells":["E9"],"occupiable":false},{"id":"o16","kind":"table","cells":["G8","G9"],"occupiable":false},{"id":"o17","kind":"étagère","cells":["I6"],"occupiable":false},{"id":"o18","kind":"caisse","cells":["H8"],"occupiable":false}],"suspects":[{"id":"p0","name":"Agathe","text":"Agathe se trouvait sur le tapis.","rule":["on","tapis"],"lead":"Comparez les deux colonnes du tapis avec la position de Zoé."},{"id":"p1","name":"Basile","text":"Basile se trouvait dans les fonds, ligne 3.","rule":["and",["room","B"],["row",3]],"lead":"Dans les fonds, essayez mentalement chaque position restante. Combien de suspects partageraient alors la pièce de Louis ?"},{"id":"p2","name":"Diane","text":"Diane consultait les dossiers de la salle bleue.","rule":["room","E"],"lead":"Au lieu de partir de Diane, cherchez quelles colonnes les autres témoins permettent déjà d’écarter."},{"id":"p3","name":"Hugo","text":"Hugo consultait les plans dans la salle des plans.","rule":["room","A"],"lead":"La salle des plans se rétrécit. Vérifiez aussi son prolongement en dessous."},{"id":"p4","name":"Zoé","text":"Zoé était à côté du coffre, ligne 6.","rule":["and",["beside","coffre"],["row",6]],"lead":"Vérifiez les quatre côtés du coffre puis la ligne annoncée."},{"id":"p5","name":"Awa","text":"Awa classait les registres à côté d’une table, ligne 5.","rule":["and",["beside","table"],["row",5]],"lead":"Comparez les côtés des tables, sans oublier leur deuxième case."},{"id":"p6","name":"Émile","text":"Émile réglait la pendule dans la salle Index, ligne 2.","rule":["and",["room","C"],["row",2]],"lead":"Croisez les colonnes encore disponibles avec la ligne indiquée dans Index."},{"id":"p7","name":"Jun","text":"Jun reliait un acte au greffe, ligne 9.","rule":["and",["room","F"],["row",9]],"lead":"Les rayonnages et la table réduisent la dernière ligne du greffe."}],"victim":"Louis","victimId":"p8"},{"id":"valbrume-006","version":1,"labels":{"A":"Cale","B":"Phare","C":"Dortoir","D":"Digue","E":"Bureau","F":"Soute"},"rooms":["AABBCC","AABBCC","DDBBCC","DDEEFF","DDEEFF","DDEEFF"],"objects":[{"id":"o0","kind":"caisse","cells":["D2"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["A1"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["C5","D5"],"occupiable":true},{"id":"o3","kind":"table","cells":["E4"],"occupiable":false},{"id":"o5","kind":"étagère","cells":["C3"],"occupiable":false},{"id":"extra0","kind":"lit","cells":["A3","A4"],"occupiable":true},{"id":"extra1","kind":"caisse","cells":["E1"],"occupiable":false}],"suspects":[{"id":"p0","name":"Axel","text":"Axel se trouvait à côté de la caisse.","rule":["beside","caisse"]},{"id":"p1","name":"Bill","text":"Bill se trouvait dans la pièce « Cale ».","rule":["room","A"]},{"id":"p2","name":"Elsa","text":"Elsa se trouvait à côté de la table.","rule":["beside","table"]},{"id":"p3","name":"Sam","text":"Sam se trouvait sur le tapis.","rule":["on","tapis"]},{"id":"p4","name":"Yann","text":"Yann se trouvait sur la chaise.","rule":["on","chaise"]}],"victim":"Tom","victimId":"p5"},{"id":"valbrume-007","version":2,"labels":{"A":"Salon","B":"Pont","C":"Cabine","D":"Bar","E":"Cale","F":"Poste"},"rooms":["AAAABB","AAAABB","CCCDBB","CCCDEE","FFFDEE","FFFDEE"],"objects":[{"id":"o0","kind":"valise","cells":["D6"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["F4"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["C1","D1"],"occupiable":true},{"id":"o4","kind":"plante","cells":["E2"],"occupiable":false},{"id":"extra0","kind":"lit","cells":["A5","A6"],"occupiable":true},{"id":"extra1","kind":"caisse","cells":["B1"],"occupiable":false},{"id":"extra2","kind":"caisse","cells":["B6"],"occupiable":false},{"id":"o7","kind":"chaise","cells":["A2"],"occupiable":true}],"suspects":[{"id":"p0","name":"Aude","text":"Aude se trouvait à côté de la valise.","rule":["beside","valise"]},{"id":"p1","name":"Brice","text":"Brice se trouvait à côté de la plante.","rule":["beside","plante"]},{"id":"p2","name":"Fred","text":"Fred était assis sur une chaise.","rule":["on","chaise"],"lead":"Comparez la chaise du salon à celle de la cale. Quelle ligne ou colonne est déjà prise ?"},{"id":"p3","name":"Lisa","text":"Lisa se trouvait sur le tapis.","rule":["on","tapis"]},{"id":"p4","name":"Rémi","text":"Rémi se trouvait dans la pièce « Poste », ligne 6.","rule":["and",["room","F"],["row",6]]}],"victim":"Véra","victimId":"p5"},{"id":"valbrume-008","version":1,"labels":{"A":"Salle","B":"Loge","C":"Scène","D":"Foyer","E":"Balcon","F":"Régie"},"rooms":["AABCCC","AABCCC","AABBDD","EEBBDD","EEFFDD","EEFFDD"],"objects":[{"id":"o0","kind":"piano","cells":["C2"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["A3"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["A2","B2"],"occupiable":true},{"id":"o3","kind":"table","cells":["E6"],"occupiable":false},{"id":"o4","kind":"plante","cells":["C6"],"occupiable":false},{"id":"extra0","kind":"caisse","cells":["A1"],"occupiable":false},{"id":"extra1","kind":"table","cells":["E1","E2"],"occupiable":false}],"suspects":[{"id":"p0","name":"Boris","text":"Boris se trouvait à côté de la table.","rule":["beside","table"]},{"id":"p1","name":"Ève","text":"Ève se trouvait sur le tapis.","rule":["on","tapis"]},{"id":"p2","name":"Guy","text":"Guy se trouvait dans la pièce « Régie », ligne 5.","rule":["and",["room","F"],["row",5]]},{"id":"p3","name":"Jade","text":"Jade se trouvait à côté du piano.","rule":["beside","piano"]},{"id":"p4","name":"Oscar","text":"Oscar se trouvait sur la chaise.","rule":["on","chaise"]}],"victim":"Ruth","victimId":"p5"},{"id":"valbrume-009","version":1,"labels":{"A":"Cour","B":"Atelier","C":"Four","D":"Boutique","E":"Stock","F":"Hall"},"rooms":["AAABBB","AAACCC","DDEECC","DDEECC","DDFFFF","DDFFFF"],"objects":[{"id":"o0","kind":"caisse","cells":["A3"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["E5"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["A1","B1"],"occupiable":true},{"id":"o3","kind":"table","cells":["D2"],"occupiable":false},{"id":"extra0","kind":"table","cells":["C5","C6"],"occupiable":false},{"id":"extra1","kind":"caisse","cells":["E1"],"occupiable":false}],"suspects":[{"id":"p0","name":"Anne","text":"Anne se trouvait dans la pièce « Hall ».","rule":["room","F"]},{"id":"p1","name":"Flo","text":"Flo se trouvait sur le tapis.","rule":["on","tapis"]},{"id":"p2","name":"Ivan","text":"Ivan se trouvait à côté de la caisse.","rule":["beside","caisse"]},{"id":"p3","name":"Lucie","text":"Lucie se trouvait dans la pièce « Four », ligne 4.","rule":["and",["room","C"],["row",4]]},{"id":"p4","name":"Marc","text":"Marc se trouvait sur la chaise.","rule":["on","chaise"]}],"victim":"Noé","victimId":"p5"},{"id":"valbrume-010","version":1,"labels":{"A":"Vestiaire","B":"Salle","C":"Bar","D":"Quai","E":"Pont","F":"Cave"},"rooms":["AABBBC","AABBBC","DDEECC","DDEECC","DDFFFF","DDFFFF"],"objects":[{"id":"o0","kind":"piano","cells":["C4"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["A3"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["E6","F6"],"occupiable":true},{"id":"o3","kind":"table","cells":["A1"],"occupiable":false},{"id":"o4","kind":"plante","cells":["F3"],"occupiable":false},{"id":"extra0","kind":"table","cells":["B3","B4"],"occupiable":false},{"id":"extra1","kind":"table","cells":["A5","A6"],"occupiable":false}],"suspects":[{"id":"p0","name":"Gina","text":"Gina se trouvait à côté du piano.","rule":["beside","piano"]},{"id":"p1","name":"Jo","text":"Jo se trouvait sur le tapis.","rule":["on","tapis"]},{"id":"p2","name":"Kim","text":"Kim se trouvait dans la pièce « Vestiaire ».","rule":["room","A"]},{"id":"p3","name":"Lou","text":"Lou se trouvait sur le quai, à la troisième ligne.","rule":["and",["room","D"],["row",3]],"lead":"Suivez la troisième ligne entre les murs du quai, en écartant les obstacles."},{"id":"p4","name":"Max","text":"Max se trouvait à côté de la plante.","rule":["beside","plante"]}],"victim":"Yves","victimId":"p5"},{"id":"valbrume-011","version":1,"labels":{"A":"Jetée","B":"Café","C":"Quai","D":"Dépôt","E":"Guichet","F":"Digue"},"rooms":["AABBCC","AABBCC","DDBBCC","DDEEEE","DDEEFF","DDEEFF"],"objects":[{"id":"o0","kind":"valise","cells":["B4"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["A1"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["E5","F5"],"occupiable":true},{"id":"o3","kind":"table","cells":["A5"],"occupiable":false},{"id":"o4","kind":"plante","cells":["E1"],"occupiable":false},{"id":"o5","kind":"étagère","cells":["C6"],"occupiable":false},{"id":"extra0","kind":"caisse","cells":["C1"],"occupiable":false},{"id":"extra1","kind":"caisse","cells":["C2"],"occupiable":false}],"suspects":[{"id":"p0","name":"Arno","text":"Arno se trouvait à côté de la valise.","rule":["beside","valise"]},{"id":"p1","name":"Bea","text":"Bea se trouvait à côté de la plante.","rule":["beside","plante"]},{"id":"p2","name":"Chloé","text":"Chloé se trouvait sur la chaise.","rule":["on","chaise"]},{"id":"p3","name":"Éric","text":"Éric se trouvait à côté de l’étagère.","rule":["beside","étagère"]},{"id":"p4","name":"Liv","text":"Liv se trouvait sur le tapis.","rule":["on","tapis"]}],"victim":"Polo","victimId":"p5"},{"id":"valbrume-012","version":1,"labels":{"A":"Musée","B":"Porche","C":"Hall","D":"Salon","E":"Tour","F":"Phare"},"rooms":["AAABBB","AAACCC","DDDCCC","DDDEEE","FFFEEE","FFFEEE"],"objects":[{"id":"o0","kind":"coffre","cells":["C3"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["F3"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["E6","F6"],"occupiable":true},{"id":"o3","kind":"table","cells":["A1"],"occupiable":false},{"id":"o5","kind":"étagère","cells":["C2"],"occupiable":false},{"id":"extra0","kind":"étagère","cells":["A3"],"occupiable":false},{"id":"extra1","kind":"étagère","cells":["A4"],"occupiable":false}],"suspects":[{"id":"p0","name":"Dora","text":"Dora se trouvait sur la chaise.","rule":["on","chaise"]},{"id":"p1","name":"Enzo","text":"Enzo se trouvait dans la pièce « Tour ».","rule":["room","E"]},{"id":"p2","name":"Fanny","text":"Fanny se trouvait sur le tapis.","rule":["on","tapis"]},{"id":"p3","name":"Léon","text":"Léon se trouvait dans la pièce « Musée », ligne 1.","rule":["and",["room","A"],["row",1]]},{"id":"p4","name":"Rita","text":"Rita se trouvait à côté du coffre.","rule":["beside","coffre"]}],"victim":"Vic","victimId":"p5"},{"id":"douane-001","version":1,"rooms":["AAABBBCCC","AAABBBCCC","AAAABBCCC","DDDAABEEE","DDDAAEEEE","DDDFFEEEE","DDDFFFFEE","DDDFFFFFF","DDDFFFFFF"],"labels":{"A":"Pesée","B":"Sas","C":"Coffres","D":"Hangar","E":"Guichet","F":"Scellés"},"objects":[{"id":"o0","kind":"chaise","cells":["B2"],"occupiable":true},{"id":"o1","kind":"chaise","cells":["B6"],"occupiable":true},{"id":"o2","kind":"lit","cells":["G2","G3"],"occupiable":true},{"id":"o3","kind":"table","cells":["A1","A2"],"occupiable":false},{"id":"o4","kind":"étagère","cells":["B1"],"occupiable":false},{"id":"o5","kind":"valise","cells":["D3"],"occupiable":false},{"id":"o6","kind":"coffre","cells":["E1"],"occupiable":false},{"id":"o7","kind":"caisse","cells":["F2"],"occupiable":false},{"id":"o8","kind":"coffre","cells":["G1"],"occupiable":false},{"id":"o9","kind":"coffre","cells":["I1"],"occupiable":false},{"id":"o10","kind":"table","cells":["H2","H3"],"occupiable":false},{"id":"o11","kind":"étagère","cells":["A5"],"occupiable":false},{"id":"o12","kind":"caisse","cells":["C4"],"occupiable":false},{"id":"o13","kind":"caisse","cells":["B7"],"occupiable":false},{"id":"o14","kind":"caisse","cells":["A9"],"occupiable":false},{"id":"o15","kind":"valise","cells":["C9"],"occupiable":false},{"id":"o16","kind":"tapis","cells":["D4","E4"],"occupiable":true},{"id":"o17","kind":"table","cells":["G4","G5"],"occupiable":false},{"id":"o18","kind":"plante","cells":["I5"],"occupiable":false},{"id":"o19","kind":"étagère","cells":["H6"],"occupiable":false},{"id":"o20","kind":"caisse","cells":["D6"],"occupiable":false},{"id":"o21","kind":"table","cells":["F7","F8"],"occupiable":false},{"id":"o22","kind":"valise","cells":["I8"],"occupiable":false},{"id":"o23","kind":"étagère","cells":["E9"],"occupiable":false},{"id":"o24","kind":"plante","cells":["G9"],"occupiable":false}],"victim":"Nils","victimId":"p8","suspects":[{"id":"p0","name":"Flore","rule":["and",["beside","valise"],["row",8]],"text":"Flore contrôlait les bagages à côté d’une valise, ligne 8.","lead":"Repérez les valises au-dessus ou au-dessous de la huitième ligne."},{"id":"p1","name":"Abel","rule":["on","chaise"],"text":"Abel était sur une chaise.","lead":"Comparez la ligne de chaque siège à celle de Nina."},{"id":"p2","name":"Nina","rule":["and",["beside","coffre"],["row",2]],"text":"Nina était à côté d’un coffre, ligne 2.","lead":"Le lit réserve une colonne. Vérifiez aussi les côtés du coffre du sas."},{"id":"p3","name":"Oscar","rule":["room","A"],"text":"Oscar se trouvait à la pesée.","lead":"Suivez la pesée jusqu’au tapis et vérifiez les axes libres."},{"id":"p4","name":"Mei","rule":["and",["beside","caisse"],["row",7]],"text":"Mei était à côté d’une caisse, ligne 7.","lead":"Une caisse peut toucher la septième ligne par un côté ou par le haut."},{"id":"p5","name":"Rudy","rule":["room","C"],"text":"Rudy était dans la salle des coffres.","lead":"Croisez les lignes du lit et du coffre avec la salle des coffres."},{"id":"p6","name":"Tara","rule":["and",["room","D"],["row",4]],"text":"Tara attendait au hangar, ligne 4.","lead":"Les deux chaises sont alignées. Que cela interdit-il à Tara dans le hangar ?"},{"id":"p7","name":"Gus","rule":["on","lit"],"text":"Gus était sur le lit.","lead":"Le lit traverse deux lignes. Laquelle Nina occupe-t-elle forcément ?"}]},{"version":1,"id":"libre-01","rooms":["AAABBB","AACBBB","DDCCCE","DDCCCE","DDFFEE","DDFFEE"],"labels":{"A":"Atelier","B":"Serre","C":"Patio","D":"Galerie","E":"Salon","F":"Loge"},"objects":[{"kind":"chaise","occupiable":true,"cells":["C1"],"id":"o0"},{"kind":"table","occupiable":false,"cells":["E3"],"id":"o1"},{"kind":"étagère","occupiable":false,"cells":["F5"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["A6"],"id":"o3"},{"kind":"coffre","occupiable":false,"cells":["A4"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["C4"],"id":"o5"},{"kind":"tapis","occupiable":true,"cells":["C6","D6"],"id":"o6"}],"victim":"Nora","victimId":"victime","suspects":[{"id":"p1","name":"Félix","rule":["room","E"],"text":"Félix se trouvait dans le salon.","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p2","name":"Iris","rule":["beside","coffre"],"text":"Iris se trouvait à côté du coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p0","name":"Lise","rule":["on","chaise"],"text":"Lise se trouvait sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p3","name":"Luc","rule":["beside","tapis"],"text":"Luc se trouvait à côté du tapis.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p4","name":"Marc","rule":["beside","table"],"text":"Marc se trouvait à côté de la table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"chapter":["Le bleu d’hiver","Maison des verriers","06 h 12","L’éclat cobalt","Lot 31","Lever le verre","À la fonte du givre, une vitre de la serre se colore de bleu. Dans un angle, les initiales de Nora apparaissent à l’envers.","La verrière a été retrouvée morte le jour où elle devait signer son premier grand vitrail.","Reconstituez la scène à l’instant où le four s’est éteint.","Le calque oublié sous la vitre porte deux signatures. {n} avait vendu le dessin de Nora sous son propre nom. Le four éteint, le bleu a refroidi et la gravure originale est redevenue lisible."],"mode":"libre","level":0,"decor":0,"soundscape":0,"chime":329,"prereq":null},{"version":1,"id":"libre-02","rooms":["AABCCC","AABCCC","AABBDD","EEFFDD","EEFFDD","EEEFFD"],"labels":{"A":"Quai","B":"Hall","C":"Buffet","D":"Réserve","E":"Bureau","F":"Poste"},"objects":[{"kind":"chaise","occupiable":true,"cells":["B1"],"id":"o0"},{"kind":"valise","occupiable":false,"cells":["B3"],"id":"o1"},{"kind":"caisse","occupiable":false,"cells":["A6"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["F5"],"id":"o3"},{"kind":"coffre","occupiable":false,"cells":["E6"],"id":"o4"},{"kind":"table","occupiable":false,"cells":["F4"],"id":"o5"},{"kind":"étagère","occupiable":false,"cells":["A5"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["D2","E2"],"id":"o7"}],"victim":"Olga","victimId":"victime","suspects":[{"id":"p1","name":"Maël","rule":["beside","valise"],"text":"Maël se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p2","name":"Sara","rule":["beside","plante"],"text":"Sara se trouvait à côté de la plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Nina","rule":["and",["room","D"],["row",3]],"text":"Nina se trouvait dans la réserve, ligne 3.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p4","name":"Jean","rule":["beside","chaise"],"text":"Jean se trouvait à côté de la chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p0","name":"Hugo","rule":["beside","coffre"],"text":"Hugo se trouvait à côté du coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"chapter":["Le dernier casier","Consigne de l’Est","19 h 46","Le reçu fendu","Casier 19","Déplier le reçu","Deux voyageurs réclament la même malle. Ils présentent chacun une moitié du même reçu.","Olga, la préposée à la consigne, ne répond plus. La clé du casier est encore autour de son cou.","Au dernier coup de sifflet, où se trouvaient les cinq voyageurs et Olga ?","La malle contenait les économies des cheminots. {n} avait déchiré le reçu pour en faire deux titres de retrait. Olga avait reconnu la découpe et refusé de livrer la caisse."],"mode":"libre","level":0,"decor":1,"soundscape":1,"chime":246,"prereq":null},{"version":1,"id":"libre-03","rooms":["AAABBC","AAABBC","DDDBCC","DDEECC","FFECCC","FFEEEE"],"labels":{"A":"Scène","B":"Fosse","C":"Loges","D":"Salon","E":"Entrée","F":"Régie"},"objects":[{"kind":"chaise","occupiable":true,"cells":["C2"],"id":"o0"},{"kind":"piano","occupiable":false,"cells":["E1"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["D3"],"id":"o2"},{"kind":"étagère","occupiable":false,"cells":["A2"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["D2"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["F2"],"id":"o5"},{"kind":"plante","occupiable":false,"cells":["F1"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["D6","E6"],"id":"o7"}],"victim":"Gina","victimId":"victime","suspects":[{"id":"p0","name":"Mina","rule":["on","chaise"],"text":"Mina se trouvait sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p1","name":"Paul","rule":["and",["room","D"],["row",4]],"text":"Paul se trouvait dans le salon, ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"René","rule":["beside","étagère"],"text":"René se trouvait à côté de l’étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Inès","rule":["and",["room","C"],["row",3]],"text":"Inès se trouvait dans les loges, ligne 3.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p4","name":"Léon","rule":["beside","tapis"],"text":"Léon se trouvait à côté du tapis.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"chapter":["Les saluts","Théâtre des Arcades","21 h 05","La doublure","Rang B","Écarter le rideau","Les applaudissements continuent. Dans la salle vide, un disque tourne au pied de la scène.","Gina, directrice de la troupe, devait annoncer la distribution de la saison. Son fauteuil est vide.","Situez chacun au premier applaudissement enregistré.","Une feuille de paie est cousue dans la doublure du rideau. {n} encaissait le salaire de comédiens partis depuis des mois. Gina comptait lire leurs noms à haute voix. Le disque a couvert leur dernière dispute."],"mode":"libre","level":0,"decor":7,"soundscape":7,"chime":440,"prereq":null},{"version":1,"id":"libre-04","rooms":["AAAABBB","AAAABBB","CCAADDD","CCCCDDD","EEECDDD","EEEFFFF","EEEFFFF"],"labels":{"A":"Hangar","B":"Bassin","C":"Digue","D":"Cabane","E":"Dépôt","F":"Vigie"},"objects":[{"kind":"chaise","occupiable":true,"cells":["G3"],"id":"o0"},{"kind":"caisse","occupiable":false,"cells":["E3"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["E5"],"id":"o2"},{"kind":"valise","occupiable":false,"cells":["E2"],"id":"o3"},{"kind":"plante","occupiable":false,"cells":["G5"],"id":"o4"},{"kind":"étagère","occupiable":false,"cells":["A7"],"id":"o5"},{"kind":"table","occupiable":false,"cells":["A6"],"id":"o6"},{"kind":"table","occupiable":false,"cells":["D4"],"id":"o7"},{"kind":"tapis","occupiable":true,"cells":["B5","C5"],"id":"o8"}],"victim":"Tom","victimId":"victime","suspects":[{"id":"p0","name":"Anna","rule":["beside","étagère"],"text":"Anna se trouvait à côté de l’étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Nils","rule":["room","F"],"text":"Nils se trouvait dans la vigie.","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p2","name":"Yara","rule":["beside","plante"],"text":"Yara se trouvait à côté de la plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Éric","rule":["beside","caisse"],"text":"Éric se trouvait à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p4","name":"Rosa","rule":["and",["room","B"],["row",2]],"text":"Rosa se trouvait au bassin, ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p5","name":"Gaël","rule":["and",["room","A"],["row",3]],"text":"Gaël se trouvait dans le hangar, ligne 3.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"chapter":["Le poids du sel","Marais des Aigrettes","05 h 38","La pesée","Écart de 8 kg","Soulever le poids","Chaque sac de sel sorti du marais pèse huit kilos de moins à l’arrivée au port.","Tom, responsable de la pesée, a glissé une page de ses comptes sous une tasse. On le retrouve sans vie à l’aube.","Au passage de la première charrette, six témoins étaient sur le site.","Dans le faux fond du poids étalon, Tom avait retrouvé du plomb. {n} prélevait du sel sur chaque envoi et le vendait aux conserveries. La dernière page consignait une seconde pesée en présence du maire."],"mode":"libre","level":1,"decor":5,"soundscape":5,"chime":196,"prereq":null},{"version":1,"id":"libre-05","rooms":["AABBBCC","AABBBCC","AADDDCC","EEDDDCC","EEDFFFF","EEDFFFF","EEDDFFF"],"labels":{"A":"Presse","B":"Hall","C":"Atelier","D":"Patio","E":"Salon","F":"Séchoir"},"objects":[{"kind":"chaise","occupiable":true,"cells":["E4"],"id":"o0"},{"kind":"presse","occupiable":false,"cells":["B3"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["A7"],"id":"o2"},{"kind":"valise","occupiable":false,"cells":["G3"],"id":"o3"},{"kind":"plante","occupiable":false,"cells":["G5"],"id":"o4"},{"kind":"étagère","occupiable":false,"cells":["B7"],"id":"o5"},{"kind":"table","occupiable":false,"cells":["F3"],"id":"o6"},{"kind":"caisse","occupiable":false,"cells":["E1"],"id":"o7"},{"kind":"tapis","occupiable":true,"cells":["A5","B5"],"id":"o8"}],"victim":"Rose","victimId":"victime","suspects":[{"id":"p1","name":"Ida","rule":["and",["room","A"],["row",1]],"text":"Ida se trouvait dans la salle de la presse, ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p0","name":"Joël","rule":["on","chaise"],"text":"Joël se trouvait sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p2","name":"Jade","rule":["beside","valise"],"text":"Jade se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Zoé","rule":["room","A"],"text":"Zoé se trouvait dans la salle de la presse.","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p4","name":"Malo","rule":["beside","plante"],"text":"Malo se trouvait à côté de la plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p5","name":"Yvan","rule":["and",["room","F"],["row",6]],"text":"Yvan se trouvait au séchoir, ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"chapter":["La page absente","Atelier des relieurs","16 h 20","Le fil rompu","Cahier IV","Ouvrir la reliure","Dans les livres de la bibliothèque, la page quarante et une manque toujours. Même dans les exemplaires neufs.","Rose a découvert une lettre glissée sous une couverture. Le bruit de la presse a étouffé son appel.","Les témoignages portent sur le dernier tour de vis de la presse.","Les feuillets manquants portaient le filigrane de la ville. {n} les utilisait pour fabriquer de fausses quittances. Rose venait de découdre la reliure qui cachait le bon de commande."],"mode":"libre","level":1,"decor":3,"soundscape":3,"chime":293,"prereq":null},{"version":1,"id":"libre-06","rooms":["AAABBBCC","AAABBBCC","AAABBBCC","DDDDBBCC","DDDDEEEE","DDDDEEFF","DDDDEEFF","DDDDEEFF"],"labels":{"A":"Serre","B":"Patio","C":"Salon","D":"Jardin","E":"Galerie","F":"Atelier"},"objects":[{"kind":"chaise","occupiable":true,"cells":["H2"],"id":"o0"},{"kind":"plante","occupiable":false,"cells":["F1"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["D4"],"id":"o2"},{"kind":"valise","occupiable":false,"cells":["D5"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["A8"],"id":"o4"},{"kind":"étagère","occupiable":false,"cells":["E6"],"id":"o5"},{"kind":"piano","occupiable":false,"cells":["E7"],"id":"o6"},{"kind":"caisse","occupiable":false,"cells":["F7"],"id":"o7"},{"kind":"plante","occupiable":false,"cells":["A3"],"id":"o8"},{"kind":"tapis","occupiable":true,"cells":["G1","H1"],"id":"o9"}],"victim":"Denis","victimId":"victime","suspects":[{"id":"p0","name":"Maud","rule":["beside","piano"],"text":"Maud se trouvait à côté du piano.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Hugo","rule":["beside","valise"],"text":"Hugo se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p2","name":"Léo","rule":["beside","table"],"text":"Léo se trouvait à côté de la table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Lucie","rule":["beside","chaise"],"text":"Lucie se trouvait à côté de la chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p4","name":"Jade","rule":["and",["room","B"],["row",2]],"text":"Jade se trouvait dans le patio, ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p5","name":"Sami","rule":["and",["room","F"],["row",6]],"text":"Sami se trouvait dans l’atelier, ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p6","name":"Anna","rule":["and",["room","A"],["row",1]],"text":"Anna se trouvait dans la serre, ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"chapter":["Les fleurs de verre","Orangerie du parc","23 h 16","La fleur creuse","Serre nord","Faire tourner la fleur","Une fleur en verre s’ouvre chaque soir au dernier accord du piano. Cette nuit, son cœur est vide.","Denis, le conservateur, gardait dans ce mécanisme la clé du coffre des donateurs. On le retrouve mort après le concert.","Sept personnes ont vu les pétales s’écarter. Reconstituez cet instant.","Une empreinte de cire, prise sur la clé, est restée collée au pistil. {n} avait remplacé les pierres du collier des donateurs par du verre taillé. Denis venait d’en éprouver une contre la vitre."],"mode":"libre","level":2,"decor":2,"soundscape":2,"chime":370,"prereq":null},{"version":1,"id":"libre-07","rooms":["AAAABBBCC","AAAABBBCC","AAAABBBCC","DDDBBBCCC","DDDDDEEEE","DDDDDEEEE","FFFDEEEEE","FFFDEEEEE","FFFDEEEEE"],"labels":{"A":"Dépôt","B":"Hangar","C":"Quai","D":"Atelier","E":"Galerie","F":"Bureau"},"objects":[{"kind":"chaise","occupiable":true,"cells":["D6"],"id":"o0"},{"kind":"coffre","occupiable":false,"cells":["I1"],"id":"o1"},{"kind":"caisse","occupiable":false,"cells":["G1"],"id":"o2"},{"kind":"valise","occupiable":false,"cells":["H8"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["B5"],"id":"o4"},{"kind":"étagère","occupiable":false,"cells":["D7"],"id":"o5"},{"kind":"presse","occupiable":false,"cells":["A3"],"id":"o6"},{"kind":"plante","occupiable":false,"cells":["I6"],"id":"o7"},{"kind":"caisse","occupiable":false,"cells":["I2"],"id":"o8"},{"kind":"table","occupiable":false,"cells":["A9"],"id":"o9"},{"kind":"tapis","occupiable":true,"cells":["F5","G5"],"id":"o10"}],"victim":"Omer","victimId":"victime","suspects":[{"id":"p0","name":"Théo","rule":["beside","coffre"],"text":"Théo se trouvait à côté du coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Éva","rule":["and",["room","C"],["row",4]],"text":"Éva se trouvait sur le quai, ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"Lila","rule":["and",["room","F"],["row",9]],"text":"Lila se trouvait dans le bureau, ligne 9.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p3","name":"Tom","rule":["on","tapis"],"text":"Tom se trouvait sur le tapis.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p4","name":"Alice","rule":["beside","étagère"],"text":"Alice se trouvait à côté de l’étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p5","name":"Jules","rule":["and",["room","A"],["row",2]],"text":"Jules se trouvait dans le dépôt, ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p6","name":"Paul","rule":["beside","plante"],"text":"Paul se trouvait à côté de la plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p7","name":"Nina","rule":["beside","presse"],"text":"Nina se trouvait à côté de la presse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"chapter":["Le numéro des encres","Entrepôt des affiches","03 h 27","La plaque inversée","Tirage 80","Retourner la plaque","Toutes les affiches du port annoncent une vente le lendemain. Celle qu’Omer tient encore en main porte la date de la veille.","L’affichiste a été tué avant le départ des colleurs. Deux tirages attendent sur le quai.","Localisez les huit témoins à la sonnerie du monte-charge.","À la lumière rasante, la plaque révèle une date retouchée. {n} avait fait imprimer une fausse annonce pour écarter les autres acheteurs. Omer avait gardé le premier tirage, la seule preuve de la fraude."],"mode":"libre","level":2,"decor":4,"soundscape":4,"chime":277,"prereq":null},{"version":1,"id":"marees-01","rooms":["AAABBCC","AAABBCC","AAABCCC","DDDBCCC","DDDBEEE","DDFFEEE","DDFFEEE"],"labels":{"A":"Vigie","B":"Cloche","C":"Quai","D":"Hangar","E":"Loge","F":"Phare"},"objects":[{"kind":"chaise","occupiable":true,"cells":["F7"],"id":"o0"},{"kind":"caisse","occupiable":false,"cells":["E5"],"id":"o1"},{"kind":"valise","occupiable":false,"cells":["E1"],"id":"o2"},{"kind":"coffre","occupiable":false,"cells":["B6"],"id":"o3"},{"kind":"étagère","occupiable":false,"cells":["C3"],"id":"o4"},{"kind":"table","occupiable":false,"cells":["F4"],"id":"o5"},{"kind":"plante","occupiable":false,"cells":["A2"],"id":"o6"},{"kind":"table","occupiable":false,"cells":["D6"],"id":"o7"},{"kind":"tapis","occupiable":true,"cells":["A1","B1"],"id":"o8"}],"victim":"Henri","victimId":"victime","suspects":[{"id":"p1","name":"Abel","rule":["and",["room","D"],["row",4]],"text":"Abel se trouvait dans le hangar, ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"Alma","rule":["beside","valise"],"text":"Alma se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Noé","rule":["beside","table"],"text":"Noé se trouvait à côté d’une table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p0","name":"Alix","rule":["on","chaise"],"text":"Alix se trouvait sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p4","name":"Irène","rule":["beside","étagère"],"text":"Irène se trouvait à côté de l’étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p5","name":"Léon","rule":["and",["room","B"],["row",2]],"text":"Léon se trouvait dans la salle de la cloche, ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"chapter":["La cloche noyée","Poste de brume","05 h 17","Le journal des signaux","Feuillet I","Défaire la corde","Une auréole de sel blanchit l’enveloppe. À l’intérieur, une carte déchirée et un mot du gardien. « Écoutez la cloche à l’aube. »","Henri est mort dans le poste. La cloche a pourtant sonné, son battant déposé pour réparation. Dans le journal, quelqu’un a corrigé une heure.","Le bois suinte. Une corde mouillée sent le laiton. Les six déclarations portent sur le premier coup.","{n} a frappé la cloche de l’extérieur avec une manille pour faire croire à un signal régulier. Henri avait vu entrer une barge pendant une heure rayée du journal. Sous la rature, son crayon a laissé un numéro de cabine."],"mode":"marees","level":1,"decor":6,"soundscape":6,"chime":174,"prereq":"valbrume-005"},{"version":1,"id":"marees-02","rooms":["AAABBBCC","AAABBBCC","DDDBBBCC","DDDDBCCC","DDDDEECC","DDDDEEFF","EEEEEFFF","EEEEEFFF"],"labels":{"A":"Accueil","B":"Bains","C":"Cabines","D":"Galerie","E":"Verrière","F":"Lingerie"},"objects":[{"kind":"chaise","occupiable":true,"cells":["B7"],"id":"o0"},{"kind":"coffre","occupiable":false,"cells":["E6"],"id":"o1"},{"kind":"valise","occupiable":false,"cells":["B8"],"id":"o2"},{"kind":"table","occupiable":false,"cells":["G3"],"id":"o3"},{"kind":"étagère","occupiable":false,"cells":["G4"],"id":"o4"},{"kind":"plante","occupiable":false,"cells":["G8"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["F1"],"id":"o6"},{"kind":"coffre","occupiable":false,"cells":["C2"],"id":"o7"},{"kind":"plante","occupiable":false,"cells":["E1"],"id":"o8"},{"kind":"tapis","occupiable":true,"cells":["C5","D5"],"id":"o9"}],"victim":"Claire","victimId":"victime","suspects":[{"id":"p0","name":"Élie","rule":["beside","caisse"],"text":"Élie se trouvait à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Jean","rule":["beside","tapis"],"text":"Jean se trouvait à côté du tapis.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p2","name":"Mina","rule":["beside","coffre"],"text":"Mina se trouvait à côté d’un coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Luce","rule":["and",["room","E"],["row",8]],"text":"Luce se trouvait sous la verrière, ligne 8.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p4","name":"Idris","rule":["and",["room","C"],["row",5]],"text":"Idris se trouvait dans les cabines, ligne 5.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p5","name":"Olga","rule":["and",["room","D"],["row",4]],"text":"Olga se trouvait dans la galerie, ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p6","name":"Nino","rule":["beside","valise"],"text":"Nino se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"chapter":["Les bains fermés","Bains de la Darse","07 h 32","La clé émaillée","Feuillet II","Essuyer la buée","La cabine 17 des bains est louée depuis ce matin. Les portes sont pourtant condamnées depuis l’hiver. Sous la verrière, une goutte tombe à chaque seconde.","Claire, ancienne lingère, a rouvert le registre et retrouvé le numéro sur un plan du rivage. Elle n’est pas ressortie.","Au premier rayon de soleil sur la faïence, sept personnes se trouvaient dans les bains.","{n} louait la cabine sous des noms empruntés pour y cacher les actes débarqués de la barge. Claire avait remonté le dos d’un casier. Un deuxième fragment était collé dessous. Une ligne y rejoint la base du phare."],"mode":"marees","level":2,"decor":8,"soundscape":8,"chime":523,"prereq":"marees-01"},{"version":1,"id":"marees-03","rooms":["AAAABBCCC","AAAABBCCC","AAAABBCCC","DDDBBBCCC","DDDBBBEEE","DDDFFFFEE","DDDFFFFEE","DDFFFFFEE","DDFFFFFEE"],"labels":{"A":"Lanterne","B":"Palier","C":"Atelier","D":"Galerie","E":"Réserve","F":"Vigie"},"objects":[{"kind":"chaise","occupiable":true,"cells":["B4"],"id":"o0"},{"kind":"chaise","occupiable":true,"cells":["E5"],"id":"o1"},{"kind":"caisse","occupiable":false,"cells":["A6"],"id":"o2"},{"kind":"valise","occupiable":false,"cells":["I6"],"id":"o3"},{"kind":"coffre","occupiable":false,"cells":["I7"],"id":"o4"},{"kind":"étagère","occupiable":false,"cells":["B1"],"id":"o5"},{"kind":"table","occupiable":false,"cells":["A9"],"id":"o6"},{"kind":"plante","occupiable":false,"cells":["I2"],"id":"o7"},{"kind":"caisse","occupiable":false,"cells":["D1"],"id":"o8"},{"kind":"table","occupiable":false,"cells":["C2"],"id":"o9"},{"kind":"tapis","occupiable":true,"cells":["F6","G6"],"id":"o10"}],"victim":"Victor","victimId":"victime","suspects":[{"id":"p0","name":"Berthe","rule":["and",["room","B"],["row",1]],"text":"Berthe se trouvait sur le palier, ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p1","name":"Émile","rule":["and",["room","E"],["row",8]],"text":"Émile se trouvait dans la réserve, ligne 8.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"Salomé","rule":["and",["room","D"],["row",7]],"text":"Salomé se trouvait dans la galerie, ligne 7.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p3","name":"Alain","rule":["beside","caisse"],"text":"Alain se trouvait à côté d’une caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p4","name":"Clara","rule":["on","chaise"],"text":"Clara se trouvait sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p5","name":"Édith","rule":["beside","valise"],"text":"Édith se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p6","name":"Louis","rule":["on","tapis"],"text":"Louis se trouvait sur le tapis.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p7","name":"Léna","rule":["and",["room","C"],["row",3]],"text":"Léna se trouvait dans l’atelier, ligne 3.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"chapter":["Le feu de basse mer","Phare des Trois-Îles","08 h 54","Le calque de la lentille","Feuillet III","Orienter la lentille","Dans le métal peint de la lanterne, le vent devient un souffle. Trois tracés de côte datés du même jour sont épinglés devant la lentille.","Victor, géomètre du port, est mort avant de pouvoir les superposer. À travers le verre rouge, un troisième fragment se dessine.","Reconstituez la position de chacun lorsque le feu s’est éteint à basse mer.","{n} déplaçait la limite du port sur les actes pour revendre la cale commune. Victor avait aligné les trois tracés sur le feu fixe. Le dernier calque donne enfin l’échelle qui manquait à la carte."],"mode":"marees","level":3,"decor":11,"soundscape":11,"chime":146,"prereq":"marees-02"},{"version":1,"id":"pli-comptoir","rooms":["AAABBC","AAABBC","DABCCC","DDEECC","DDEFFF","DDEFFF"],"labels":{"A":"Hall","B":"Quai","C":"Salon","D":"Bureau","E":"Loge","F":"Dépôt"},"objects":[{"kind":"chaise","occupiable":true,"cells":["F6"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["E2"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["D2"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["F1"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["C1"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["A5"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["B2"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["E4","F4"],"id":"o7"}],"victim":"Rose","victimId":"victime","suspects":[{"id":"p1","name":"Eve","rule":["and",["room","F"],["row",5]],"text":"Eve se trouvait dans le dépôt, ligne 5.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Comptable de bord"},{"id":"p2","name":"Malo","rule":["room","E"],"text":"Malo se trouvait dans la loge.","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles.","job":"Matelot"},{"id":"p0","name":"Léon","rule":["on","chaise"],"text":"Léon se trouvait sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles.","job":"Guichetier"},{"id":"p3","name":"Sara","rule":["beside","tapis"],"text":"Sara se trouvait à côté du tapis.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Vendeuse de journaux"},{"id":"p4","name":"Rémi","rule":["beside","table"],"text":"Rémi se trouvait à côté de la table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Chef de quai"}],"chapter":["Le comptoir des départs","Billetterie du Levant","05 h 10","Le double poinçon","Quai 1","Retourner le billet","Le guichetier trouve une enveloppe sur une chaise vide. À l’intérieur, le même billet a été composté deux fois.","Rose, qui tenait les comptes du port, est morte avant le premier départ.","Sa dernière page concerne les recettes des traversées. Les déclarations portent sur le coup de sifflet de cinq heures dix.","En rabattant le billet, les deux trous se superposent. {n} revendait les retours déjà payés et gardait la différence. Rose avait demandé les souches pour le matin même."],"mode":"courrier","day":1,"level":0,"decor":1,"soundscape":1,"chime":311},{"version":1,"id":"pli-verriere","rooms":["AAABBBB","AAABCCC","DDABCCC","DDEEECC","DDEEEFF","DGGEFFF","DGGGFFF"],"labels":{"A":"Serre","B":"Hall","C":"Réserve","D":"Galerie","E":"Patio","F":"Entrée","G":"Atelier"},"objects":[{"kind":"chaise","occupiable":true,"cells":["D2"],"id":"o0"},{"kind":"caisse","occupiable":false,"cells":["A3"],"id":"o1"},{"kind":"plante","occupiable":false,"cells":["E2"],"id":"o2"},{"kind":"valise","occupiable":false,"cells":["B4"],"id":"o3"},{"kind":"coffre","occupiable":false,"cells":["B7"],"id":"o4"},{"kind":"table","occupiable":false,"cells":["G1"],"id":"o5"},{"kind":"étagère","occupiable":false,"cells":["E1"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["D5","E5"],"id":"o7"}],"victim":"Hugo","victimId":"victime","suspects":[{"id":"p1","name":"Réda","rule":["and",["room","E"],["row",4]],"text":"Réda se trouvait dans le patio, ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Livreur"},{"id":"p2","name":"Jean","rule":["beside","caisse"],"text":"Jean se trouvait à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Maraîcher"},{"id":"p3","name":"Lina","rule":["room","B"],"text":"Lina se trouvait dans le hall.","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles.","job":"Verrière"},{"id":"p4","name":"Paul","rule":["on","tapis"],"text":"Paul se trouvait sur le tapis.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles.","job":"Gardien"},{"id":"p0","name":"Ada","rule":["beside","table"],"text":"Ada se trouvait à côté de la table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Fleuriste"},{"id":"p5","name":"Iris","rule":["and",["room","F"],["row",6]],"text":"Iris se trouvait dans l’entrée, ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Herboriste"}],"chapter":["La verrière du marché","Marché au verre bleu","06 h 25","Le plan des étals","Halle 2","Soulever le papier","La fleuriste reçoit le plan des étals plié en quatre. Dans la nuit, un comptoir a changé de côté sous la verrière.","Hugo, le placier, est retrouvé mort à l’ouverture.","Le plan affiché représente bien le marché au moment du crime. Pour déterminer les voisinages, suivez les cloisons.","Le carbone sous le plan porte une deuxième quittance. {n} louait deux fois le même emplacement en déplaçant le comptoir avant chaque relève. Hugo allait rendre leur argent aux marchands."],"mode":"courrier","day":2,"level":1,"decor":8,"soundscape":8,"chime":415},{"version":1,"id":"pli-cabine","rooms":["AABBBB","AABBCC","AADDCC","EEEDDC","EEFFFC","EEFFFF"],"labels":{"A":"Quai","B":"Cabane","C":"Vigie","D":"Salon","E":"Loge","F":"Réserve"},"objects":[{"kind":"chaise","occupiable":true,"cells":["E3"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["F3"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["B3"],"id":"o2"},{"kind":"table","occupiable":false,"cells":["F2"],"id":"o3"},{"kind":"plante","occupiable":false,"cells":["C6"],"id":"o4"},{"kind":"caisse","occupiable":false,"cells":["C3"],"id":"o5"},{"kind":"valise","occupiable":false,"cells":["B1"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["D6","E6"],"id":"o7"}],"victim":"Abel","victimId":"victime","suspects":[{"id":"p0","name":"Nour","rule":["beside","caisse"],"text":"Nour se trouvait à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Pilote du bac"},{"id":"p1","name":"Joël","rule":["and",["room","D"],["row",4]],"text":"Joël se trouvait dans le salon, ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Pêcheur"},{"id":"p2","name":"Élise","rule":["beside","tapis"],"text":"Élise se trouvait à côté du tapis.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Voyageuse"},{"id":"p3","name":"Marc","rule":["beside","coffre"],"text":"Marc se trouvait à côté du coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Charpentier"},{"id":"p4","name":"Tess","rule":["beside","plante"],"text":"Tess se trouvait à côté de la plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Cartographe"}],"chapter":["La cabine du passeur","Bac de la Traverse","23 h 40","La mèche courte","Bac 3","Ouvrir le registre","Le passeur reçoit une lettre tachée d’huile. Sa lampe brûle encore alors que le bac est amarré depuis deux heures.","Abel, le mécanicien, ne répond plus aux appels du quai.","Il tenait un registre des réparations. Tous les témoins décrivent le moment où la corne du dernier navire a retenti.","À la lumière de la lampe, un prix gratté reparaît sur le registre. {n} facturait des pièces neuves et montait les anciennes. Abel avait gardé la dernière pièce dans du papier huilé."],"mode":"courrier","day":3,"level":0,"decor":6,"soundscape":6,"chime":185},{"version":1,"id":"pli-casiers","rooms":["AABBCCC","AABBBCC","AAABBCC","DDEEEFC","DDEEEFF","DGGGFFF","DGGGFFF"],"labels":{"A":"Hall","B":"Digue","C":"Quai","D":"Bureau","E":"Dépôt","F":"Hangar","G":"Entrée"},"objects":[{"kind":"chaise","occupiable":true,"cells":["G6"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["B4"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["G2"],"id":"o2"},{"kind":"table","occupiable":false,"cells":["E3"],"id":"o3"},{"kind":"plante","occupiable":false,"cells":["A2"],"id":"o4"},{"kind":"caisse","occupiable":false,"cells":["D4"],"id":"o5"},{"kind":"valise","occupiable":false,"cells":["B1"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["B7","C7"],"id":"o7"}],"victim":"Maud","victimId":"victime","suspects":[{"id":"p1","name":"Zoé","rule":["beside","caisse"],"text":"Zoé se trouvait à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Mareyeuse"},{"id":"p2","name":"Sami","rule":["and",["room","E"],["row",4]],"text":"Sami se trouvait dans le dépôt, ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Glacier"},{"id":"p3","name":"Anna","rule":["and",["room","C"],["row",1]],"text":"Anna se trouvait sur le quai, ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Capitaine"},{"id":"p0","name":"Léo","rule":["on","chaise"],"text":"Léo se trouvait sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles.","job":"Crieur"},{"id":"p4","name":"Éric","rule":["room","G"],"text":"Éric se trouvait dans l’entrée.","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles.","job":"Peseur"},{"id":"p5","name":"Lia","rule":["beside","valise"],"text":"Lia se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Photographe"}],"chapter":["Les casiers de la criée","Criée des Trois Ponts","04 h 35","La plaque réversible","Lot 4","Retourner la plaque","La mareyeuse reçoit deux numéros pour un seul casier. Les deux plaques portent la même entaille.","Maud, la contrôleuse des pesées, vient de mourir.","La vente est suspendue. La sirène de quatre heures trente-cinq fixe l’instant des dépositions.","Une vis permet de retourner la plaque en un geste. {n} faisait peser le même lot sous deux numéros pour toucher deux primes. Maud avait fait venir les deux acheteurs ensemble."],"mode":"courrier","day":4,"level":1,"decor":9,"soundscape":9,"chime":247},{"version":1,"id":"pli-voiles","rooms":["AABBCCCC","AABBCCCC","AABDDDEE","FFBDDDEE","FFFDDDEE","FGGGHHHE","FGGGHHHE","FGGGHHHH"],"labels":{"A":"Atelier","B":"Réserve","C":"Salon","D":"Bureau","E":"Quai","F":"Hangar","G":"Loge","H":"Entrée"},"objects":[{"kind":"chaise","occupiable":true,"cells":["C7"],"id":"o0"},{"kind":"chaise","occupiable":true,"cells":["F4"],"id":"o1"},{"kind":"étagère","occupiable":false,"cells":["H8"],"id":"o2"},{"kind":"coffre","occupiable":false,"cells":["D7"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["E7"],"id":"o4"},{"kind":"plante","occupiable":false,"cells":["H6"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["A7"],"id":"o6"},{"kind":"valise","occupiable":false,"cells":["B6"],"id":"o7"},{"kind":"piano","occupiable":false,"cells":["G1"],"id":"o8"},{"kind":"tapis","occupiable":true,"cells":["B5","C5"],"id":"o9"}],"victim":"Félix","victimId":"victime","suspects":[{"id":"p1","name":"Luis","rule":["beside","caisse"],"text":"Luis se trouvait à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Voilier"},{"id":"p2","name":"Côme","rule":["room","B"],"text":"Côme se trouvait dans la réserve.","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles.","job":"Gréeur"},{"id":"p3","name":"Inès","rule":["and",["room","F"],["row",5]],"text":"Inès se trouvait dans le hangar, ligne 5.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Brodeuse"},{"id":"p4","name":"Axel","rule":["on","chaise"],"text":"Axel se trouvait sur une chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles.","job":"Apprenti"},{"id":"p5","name":"Nina","rule":["beside","valise"],"text":"Nina se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Conservatrice"},{"id":"p0","name":"Édith","rule":["beside","étagère"],"text":"Édith se trouvait à côté de l’étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Patronnière"},{"id":"p6","name":"Joël","rule":["and",["room","C"],["row",1]],"text":"Joël se trouvait dans le salon, ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Tisserand"}],"chapter":["L’atelier des voiles","Voilerie des Dunes","17 h 15","Le patron de coton","Coupe 5","Réunir les pans","Le maître voilier déplie un patron découpé dans une toile ancienne. La lisière porte les initiales de son premier apprenti.","Félix, restaurateur de gréements, est mort avant la fermeture.","Un musée devait venir retirer la voile le lendemain. Retrouvez la position de chacun au dernier coup de marteau.","Deux coutures ne se rejoignent plus. {n} avait vendu l’original à un collectionneur et utilisait la chute pour fabriquer une copie. Félix avait reconnu son premier point de reprise."],"mode":"courrier","day":5,"level":2,"decor":3,"soundscape":3,"chime":330},{"version":1,"id":"pli-cafe","rooms":["AAABBB","AACBBB","AACDDD","EECFFD","EECFFD","EECCDD"],"labels":{"A":"Salon","B":"Buffet","C":"Hall","D":"Quai","E":"Loge","F":"Réserve"},"objects":[{"kind":"chaise","occupiable":true,"cells":["D6"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["E1"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["A6"],"id":"o2"},{"kind":"table","occupiable":false,"cells":["B5"],"id":"o3"},{"kind":"plante","occupiable":false,"cells":["F4"],"id":"o4"},{"kind":"caisse","occupiable":false,"cells":["C4"],"id":"o5"},{"kind":"valise","occupiable":false,"cells":["F3"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["D4","E4"],"id":"o7"}],"victim":"Cléo","victimId":"victime","suspects":[{"id":"p1","name":"Léa","rule":["and",["room","B"],["row",2]],"text":"Léa se trouvait au buffet, ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Serveuse"},{"id":"p0","name":"Emil","rule":["on","chaise"],"text":"Emil se trouvait sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles.","job":"Torréfacteur"},{"id":"p2","name":"Romy","rule":["beside","table"],"text":"Romy se trouvait à côté de la table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Musicienne"},{"id":"p3","name":"Tao","rule":["beside","tapis"],"text":"Tao se trouvait à côté du tapis.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Cuisinier"},{"id":"p4","name":"Lise","rule":["and",["room","A"],["row",3]],"text":"Lise se trouvait dans le salon, ligne 3.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Batelière"}],"chapter":["Le café du dernier bac","Café du Môle","00 h 20","Le rond de tasse","Table 6","Lire la commande","La serveuse trouve une enveloppe sous une soucoupe. Quelqu’un a dressé un service après la fermeture.","Cléo, propriétaire du café, est morte pendant la nuit.","Un rendez-vous figurait au dos du carnet de commandes. Les déclarations décrivent l’instant où le dernier bac a quitté la rive.","La chaleur d’une tasse fait ressortir les chiffres du papier thermique. {n} effaçait les ventes du soir pour détourner la caisse. Cléo avait préparé deux cafés pour une dernière explication."],"mode":"courrier","day":6,"level":0,"decor":7,"soundscape":7,"chime":466},{"version":1,"id":"pli-poste","rooms":["AAABBBCCC","AAABBBCCC","DDAABBEEC","DDDFFFEEE","DDDFFFEEE","GGGGFFHHH","GGIIIFHHH","GGIIIIHHH","GGIIIIHHH"],"labels":{"A":"Quai","B":"Bureau","C":"Dépôt","D":"Salle","E":"Galerie","F":"Hall","G":"Atelier","H":"Réserve","I":"Entrée"},"objects":[{"kind":"chaise","occupiable":true,"cells":["B1"],"id":"o0"},{"kind":"chaise","occupiable":true,"cells":["C6"],"id":"o1"},{"kind":"étagère","occupiable":false,"cells":["C8"],"id":"o2"},{"kind":"coffre","occupiable":false,"cells":["E4"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["I7"],"id":"o4"},{"kind":"plante","occupiable":false,"cells":["A9"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["C7"],"id":"o6"},{"kind":"valise","occupiable":false,"cells":["D5"],"id":"o7"},{"kind":"piano","occupiable":false,"cells":["B8"],"id":"o8"},{"kind":"coffre","occupiable":false,"cells":["D1"],"id":"o9"},{"kind":"étagère","occupiable":false,"cells":["A2"],"id":"o10"},{"kind":"tapis","occupiable":true,"cells":["G9","H9"],"id":"o11"}],"victim":"Oscar","victimId":"victime","suspects":[{"id":"p0","name":"Luc","rule":["and",["room","C"],["row",2]],"text":"Luc se trouvait dans le dépôt, ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Facteur"},{"id":"p1","name":"Jade","rule":["beside","table"],"text":"Jade se trouvait à côté de la table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Télégraphiste"},{"id":"p2","name":"Pierre","rule":["beside","plante"],"text":"Pierre se trouvait à côté de la plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Coursier"},{"id":"p3","name":"Alba","rule":["beside","valise"],"text":"Alba se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Guichetière"},{"id":"p4","name":"Denis","rule":["and",["room","F"],["row",4]],"text":"Denis se trouvait dans le hall, ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Imprimeur"},{"id":"p5","name":"Mona","rule":["and",["room","B"],["row",1]],"text":"Mona se trouvait dans le bureau, ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Archiviste"},{"id":"p6","name":"Idris","rule":["beside","étagère"],"text":"Idris se trouvait à côté d’une étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Trieur"},{"id":"p7","name":"Léna","rule":["and",["room","G"],["row",6]],"text":"Léna se trouvait dans l’atelier, ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Relieuse"}],"chapter":["La poste du large","Annexe des Courants","00 h 01","Le cachet rayé","Pli 7","Ouvrir le dernier pli","Le facteur reçoit une dernière lettre sans adresse. Une rayure traverse le cachet, fine comme un fil de pêche.","Oscar, le receveur, est mort une minute après minuit.","Son inventaire signale des mandats manquants. Les sept courriers peuvent être classés dans n’importe quel ordre.","Le même défaut marque les reçus de mandats détournés. {n} empruntait le cachet la nuit pour remplacer les vrais reçus. Oscar avait gardé une empreinte sur le rabat de son dernier pli."],"mode":"courrier","day":7,"level":2,"decor":10,"soundscape":10,"chime":220},{"version":1,"id":"hauts-depart","rooms":["AABBCC","AABBCC","ADBBCC","DDEEFF","DDEEFF","DDEEFF"],"labels":{"A":"Hall","B":"Quai","C":"Salon","D":"Bureau","E":"Loge","F":"Dépôt"},"objects":[{"kind":"chaise","occupiable":true,"cells":["D1"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["A5"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["C4"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["B4"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["F4"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["C1"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["B6"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["E3","F3"],"id":"o7"}],"victim":"Paul","victimId":"victime","suspects":[{"id":"p0","name":"Aglaé","rule":["beside","chaise"],"text":"Aglaé se trouvait à côté de la chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Comptable"},{"id":"p1","name":"Clovis","rule":["and",["room","F"],["row",6]],"text":"Clovis se trouvait dans le dépôt, ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Conducteur"},{"id":"p2","name":"Jonas","rule":["beside","coffre"],"text":"Jonas se trouvait à côté du coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Mécanicien"},{"id":"p3","name":"Lila","rule":["beside","table"],"text":"Lila se trouvait à côté de la table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Voyageuse"},{"id":"p4","name":"Henri","rule":["and",["room","A"],["row",1]],"text":"Henri se trouvait dans le hall, ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Horloger"}],"mode":"libre","hill":1,"level":0,"decor":3,"soundscape":3,"chime":784,"chapter":["Le dernier départ","Gare haute","17 h 40","Le billet sans voyageur","Voie montante","Lire le compostage","« J’avais déjà coupé le courant », assure Clovis. À la gare haute, le receveur Paul est mort. Un billet porte pourtant l’heure d’un départ après l’arrêt des machines.","Du dernier wagon monte une odeur de vernis. Sur le cadran du guichet, une petite plaque indique « Heure du dépôt ».","La comptabilité de Paul mentionne des voyages sans passagers. Replacez les six personnes à la fermeture. L’heure imprimée ne donne aucune position.","Le dépôt avançait de sept minutes. Paul avait composté le billet lui-même avant la coupure pour prouver qu’on vendait des trajets fictifs. L’horloger {n} l’a tué pour garder la recette des faux départs. La chaise ne laisse qu’une place voisine dans sa pièce à Aglaé. Le billet, lui, n’a jamais pris le train."]},{"version":1,"id":"hauts-jardin","rooms":["AAABCCC","AAABCCC","ADDBBBC","EDDDBBF","EGGGBFF","EGGGFFF","EEGGFFF"],"labels":{"A":"Serre","B":"Hall","C":"Galerie","D":"Réserve","E":"Patio","F":"Entrée","G":"Atelier"},"objects":[{"kind":"chaise","occupiable":true,"cells":["G5"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["A5"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["E6"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["G4"],"id":"o3"},{"kind":"plante","occupiable":false,"cells":["B7"],"id":"o4"},{"kind":"table","occupiable":false,"cells":["G6"],"id":"o5"},{"kind":"valise","occupiable":false,"cells":["C4"],"id":"o6"},{"kind":"caisse","occupiable":false,"cells":["E1"],"id":"o7"},{"kind":"tapis","occupiable":true,"cells":["D3","E3"],"id":"o8"}],"victim":"Agnès","victimId":"victime","suspects":[{"id":"p0","name":"Sofia","rule":["beside","chaise"],"text":"Sofia se trouvait à côté de la chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Jardinière"},{"id":"p1","name":"Gaëtan","rule":["beside","étagère"],"text":"Gaëtan se trouvait à côté de l’étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Pépiniériste"},{"id":"p2","name":"Anouk","rule":["and",["room","B"],["row",4]],"text":"Anouk se trouvait dans le hall, ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Botaniste"},{"id":"p3","name":"Nabil","rule":["beside","table"],"text":"Nabil se trouvait à côté de la table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Négociant"},{"id":"p4","name":"Flora","rule":["beside","valise"],"text":"Flora se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Illustratrice"},{"id":"p5","name":"Oscar","rule":["and",["room","A"],["row",1]],"text":"Oscar se trouvait dans la serre, ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Apprenti"}],"mode":"libre","hill":2,"level":1,"decor":0,"soundscape":0,"chime":659,"chapter":["Le jardin sous verre","Jardin d’hiver","08 h 15","Deux étiquettes","Collection vivante","Comparer les étiquettes","Dans le jardin d’hiver, deux fiches portent le même dessin de racine. Agnès, la conservatrice, a été retrouvée morte entre les portes embuées.","« Une erreur de latin ? » demande Flora. Sur les reçus, ce sont deux prix bien différents qui apparaissent.","La verrière laisse voir les objets d’une salle à l’autre. Pour les témoignages, un voisin doit rester du même côté du mur.","La même orchidée avait été facturée deux fois sous deux noms. Agnès avait rapproché les dessins et réclamé les quittances. {n} l’a tuée pour cacher le second versement détourné. Le mur sous la valise écarte la case située juste en dessous pour Flora. La transparence du verre ne change rien à cette séparation."]},{"version":1,"id":"hauts-negatif","rooms":["AABBBCC","AABBBCC","DDBEEEC","DDFEEEC","DFFEEGG","DFFGGGG","DFFGGGG"],"labels":{"A":"Atelier","B":"Hall","C":"Galerie","D":"Bureau","E":"Réserve","F":"Salon","G":"Entrée"},"objects":[{"kind":"chaise","occupiable":true,"cells":["D3"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["A5"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["E1"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["G1"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["E2"],"id":"o4"},{"kind":"table","occupiable":false,"cells":["E3"],"id":"o5"},{"kind":"valise","occupiable":false,"cells":["F3"],"id":"o6"},{"kind":"caisse","occupiable":false,"cells":["A1"],"id":"o7"},{"kind":"tapis","occupiable":true,"cells":["F7","G7"],"id":"o8"}],"victim":"André","victimId":"victime","suspects":[{"id":"p0","name":"Marcel","rule":["on","chaise"],"text":"Marcel se trouvait sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles.","job":"Architecte"},{"id":"p1","name":"Nina","rule":["beside","étagère"],"text":"Nina se trouvait à côté de l’étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Retoucheuse"},{"id":"p2","name":"Idris","rule":["and",["room","G"],["row",5]],"text":"Idris se trouvait dans l’entrée, ligne 5.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Reporter"},{"id":"p3","name":"Jeanne","rule":["beside","caisse"],"text":"Jeanne se trouvait à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Propriétaire"},{"id":"p4","name":"Jules","rule":["room","B"],"text":"Jules se trouvait dans le hall.","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles.","job":"Tireur"},{"id":"p5","name":"Faye","rule":["room","C"],"text":"Faye se trouvait dans la galerie.","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles.","job":"Galeriste"}],"mode":"libre","hill":3,"level":1,"decor":4,"soundscape":4,"chime":311,"chapter":["Le négatif oublié","Atelier de la côte","19 h 12","La date en marge","Plaque au gélatinobromure","Soulever la plaque","« Ne touchez pas au dernier bain. » Le mot d’André pend encore près de la cuve. On retrouve le photographe mort dans son atelier.","Un tirage révèle une façade condamnée et une date gravée dans le linteau, absente des photos publiées.","Le plan fixe les positions au moment où le rideau de l’atelier s’est refermé. Aucun savoir photographique n’est nécessaire.","Le cliché prouvait que l’immeuble était protégé avant la vente. {n} avait retouché les images du journal contre une part du chantier et a tué André pour détruire la plaque. Les deux positions de Nina réservent la même colonne. Jeanne doit donc occuper l’autre côté de la caisse. Le négatif attendait dans le fond du châssis."]},{"version":2,"id":"hauts-loge","rooms":["AAABBCCC","AAABBCCC","DABBEEEC","DDDBEEEF","DDGGEEFF","HHGGGFFF","HHHGGFFF","HHHGGFFF"],"labels":{"A":"Loge","B":"Hall","C":"Salon","D":"Bureau","E":"Galerie","F":"Entrée","G":"Atelier","H":"Réserve"},"objects":[{"kind":"chaise","occupiable":true,"cells":["A3"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["H4"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["C4"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["D8"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["F4"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["A7"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["D1"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["F6"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["A8"],"id":"o8"},{"kind":"plante","occupiable":false,"cells":["A2"],"id":"o9"},{"kind":"coffre","occupiable":false,"cells":["E2"],"id":"o10"},{"kind":"tapis","occupiable":true,"cells":["A4","B4"],"id":"o11"}],"victim":"Léon","victimId":"victime","suspects":[{"id":"p0","name":"Albert","rule":["and",["room","F"],["row",7]],"job":"Machiniste","text":"Albert était dans la zone « Entrée », ligne 7.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p1","name":"Agata","rule":["beside","plante"],"job":"Vedette","text":"Agata était à côté d’une plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p2","name":"Louis","rule":["and",["room","H"],["row",6]],"job":"Comédien","text":"Louis était dans la zone « Réserve », ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p3","name":"Nora","rule":["beside","coffre"],"job":"Doublure","text":"Nora était à côté d’un coffre-fort.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p4","name":"Victor","rule":["room","C"],"job":"Juriste","text":"Victor était dans la zone « Salon ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p5","name":"Mina","rule":["beside","caisse"],"job":"Costumière","text":"Mina était à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p6","name":"Yves","rule":["and",["room","A"],["row",1]],"job":"Directeur","text":"Yves était dans la zone « Loge », ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"mode":"libre","hill":4,"level":2,"decor":2,"soundscape":2,"chime":440,"chapter":["La loge numéro huit","Théâtre du belvédère","21 h 08","Le double contrat","Distribution du soir","Déplier le contrat","Léon, régisseur du théâtre, est mort avant le rappel. À la porte de la loge huit, deux distributions du même soir portent des signatures incompatibles.","« J’ai signé, oui. On m’a dit que c’était pour la paie », murmure Nora, la doublure. Agata n’a jamais vu ce contrat.","Les identités du plan sont celles de la troupe hors scène. Les rôles inscrits sur les affiches ne modifient aucune règle.","Léon avait gardé les deux versions de la distribution. {n} avait fait signer Nora au nom d’Agata pour encaisser le cachet de la vedette. Le régisseur a payé de sa vie la découverte de la fraude. La seconde affiche est restée punaisée derrière le rideau."]},{"version":1,"id":"hauts-etoile","rooms":["AAABBBCCC","AAABBBCCC","DAABBECCC","DDDDEEEFF","DDGGEEEFF","HHGGGEFFF","HHHGGIIFF","HHHGGIIII","HHHGGIIII"],"labels":{"A":"Galerie","B":"Hall","C":"Salon","D":"Bureau","E":"Atelier","F":"Entrée","G":"Loge","H":"Réserve","I":"Dépôt"},"objects":[{"kind":"chaise","occupiable":true,"cells":["F6"],"id":"o0"},{"kind":"chaise","occupiable":true,"cells":["A3"],"id":"o1"},{"kind":"étagère","occupiable":false,"cells":["G8"],"id":"o2"},{"kind":"étagère","occupiable":false,"cells":["A2"],"id":"o3"},{"kind":"coffre","occupiable":false,"cells":["H8"],"id":"o4"},{"kind":"plante","occupiable":false,"cells":["I5"],"id":"o5"},{"kind":"table","occupiable":false,"cells":["A5"],"id":"o6"},{"kind":"table","occupiable":false,"cells":["E6"],"id":"o7"},{"kind":"piano","occupiable":false,"cells":["C8"],"id":"o8"},{"kind":"valise","occupiable":false,"cells":["G5"],"id":"o9"},{"kind":"caisse","occupiable":false,"cells":["E8"],"id":"o10"},{"kind":"caisse","occupiable":false,"cells":["A1"],"id":"o11"},{"kind":"tapis","occupiable":true,"cells":["C4","D4"],"id":"o12"}],"victim":"Roland","victimId":"victime","suspects":[{"id":"p0","name":"Irène","rule":["room","B"],"text":"Irène se trouvait dans le hall.","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles.","job":"Astronome"},{"id":"p1","name":"Simon","rule":["and",["room","E"],["row",5]],"text":"Simon se trouvait dans l’atelier, ligne 5.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Doctorant"},{"id":"p2","name":"Marie","rule":["and",["room","H"],["row",9]],"text":"Marie se trouvait dans la réserve, ligne 9.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Chercheuse"},{"id":"p3","name":"Malik","rule":["beside","valise"],"text":"Malik se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Opticien"},{"id":"p4","name":"Alice","rule":["beside","coffre"],"text":"Alice se trouvait à côté du coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Astronome"},{"id":"p5","name":"Anton","rule":["and",["room","C"],["row",2]],"text":"Anton se trouvait dans le salon, ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Professeur"},{"id":"p6","name":"Kaori","rule":["and",["room","I"],["row",7]],"text":"Kaori se trouvait dans le dépôt, ligne 7.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Photographe"},{"id":"p7","name":"Eli","rule":["beside","caisse"],"text":"Eli se trouvait à côté d’une caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Ingénieur"}],"mode":"libre","hill":5,"level":2,"decor":1,"soundscape":1,"chime":523,"chapter":["L’étoile immobile","Observatoire des crêtes","00 h 32","Une nuit empruntée","Archives du dôme","Ouvrir la chemise","Roland, responsable des archives, est retrouvé mort à l’observatoire. Une plaque ancienne manque dans la série des nuits d’hiver.","« Même poussière, même défaut de verre », constate Kaori. La photographie annoncée comme une découverte reproduit une rayure du cliché disparu.","Aucun calcul d’astronomie ne départage les témoignages. Comparez les axes que chacun doit forcément occuper.","Le tirage primé venait d’une observation vieille de vingt ans. Roland avait retrouvé la rayure et le numéro de série. {n} l’a tué pour conserver le prix et la direction du futur laboratoire. Les deux places de Simon réservent une ligne entière et réduisent les choix de Malik. La pièce de Roland termine la démonstration."]},{"version":1,"id":"tram-halles","rooms":["AAABBB","AACBBB","DDCCCE","DDFCEE","DFFEEE","FFFFEE"],"labels":{"A":"Pesée","B":"Étal","C":"Allée","D":"Réserve","E":"Caisse","F":"Halle"},"objects":[{"kind":"chaise","occupiable":true,"cells":["A5"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["D4"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["F5"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["F3"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["C2"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["F4"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["D2"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["B1","C1"],"id":"o7"}],"victim":"Abel","victimId":"victime","suspects":[{"id":"p1","name":"Oscar","rule":["and",["room","B"],["row",2]],"job":"Livreur","text":"Oscar se trouvait dans la zone « Étal », ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"Odette","rule":["beside","coffre"],"job":"Caissière","text":"Odette se trouvait à côté du coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p0","name":"Zélie","rule":["on","chaise"],"job":"Maraîchère","text":"Zélie se trouvait sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p3","name":"Léon","rule":["room","B"],"job":"Crieur","text":"Léon se trouvait dans la zone « Étal ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p4","name":"Margot","rule":["room","C"],"job":"Comptable","text":"Margot se trouvait dans la zone « Allée ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."}],"chapter":["Les halles de l’aube","Halles Saint-Omer","05 h 35","Deux poids","Halte 1","Peser les reçus","Le rideau de fer remonte. Deux reçus de la même pesée dépassent du sabot de la balance. Une vieille correspondance de tram les relie par une épingle.","Abel, le peseur municipal, vient d’être tué. Les reçus portent le même numéro et quinze kilos d’écart.","La pesée de cinq heures trente-cinq est la dernière à avoir sonné. Sur le billet, Rose a souligné le tarif des porteurs.","Le double carbone garde la trace des vrais poids. {n} facturait aux cantines des cageots qui restaient aux Halles pour être revendus. Abel allait faire repeser le convoi."],"mode":"courrier","series":"valbrume-tram-I","day":1,"level":0,"decor":2,"soundscape":2,"chime":277},{"version":1,"id":"tram-kiosque","rooms":["AAABCCC","AABBBCC","ADBBEEC","DDDFEEC","DDFFFEE","GGGFFFE","GGGGFFE"],"labels":{"A":"Kiosque","B":"Rue","C":"Galerie","D":"Dépôt","E":"Presse","F":"Porche","G":"Square"},"objects":[{"kind":"chaise","occupiable":true,"cells":["D3"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["E7"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["E2"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["D7"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["C6"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["E1"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["B3"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["C5"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["E5"],"id":"o8"},{"kind":"tapis","occupiable":true,"cells":["B4","C4"],"id":"o9"}],"victim":"Irma","victimId":"victime","suspects":[{"id":"p1","name":"Marius","rule":["beside","chaise"],"job":"Typographe","text":"Marius se trouvait à côté d’une chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p2","name":"Édith","rule":["and",["room","E"],["row",3]],"job":"Photographe","text":"Édith se trouvait dans la zone « Presse », ligne 3.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p3","name":"Hector","rule":["beside","table"],"job":"Buraliste","text":"Hector se trouvait à côté d’une table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p4","name":"Simone","rule":["and",["room","C"],["row",1]],"job":"Correctrice","text":"Simone se trouvait dans la zone « Galerie », ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p0","name":"Alma","rule":["beside","plante"],"job":"Kiosquière","text":"Alma se trouvait à côté de la plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p5","name":"Jules","rule":["on","tapis"],"job":"Coursier","text":"Jules se trouvait sur le tapis.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."}],"chapter":["Le kiosque fermé","Square des Échos","06 h 50","À la plume","Halte 2","Déplier le journal","Un seul journal sous le volet baissé. À la rubrique des adjudications, un nom a été corrigé à la main. Le billet de tram marque la page.","Irma, la rédactrice de nuit, a été tuée avant la distribution.","Les témoins ont entendu tomber le volet à six heures cinquante. La réclame au dos du billet promet le journal gratuit aux voyageurs du matin.","La correction rend la vente à une coopérative. {n} avait remplacé son nom par celui d’une société écran pour acheter le square à vil prix. Irma préparait un rectificatif."],"mode":"courrier","series":"valbrume-tram-I","day":2,"level":1,"decor":3,"soundscape":3,"chime":349},{"version":1,"id":"tram-bains","rooms":["ABBCCC","AABCCC","AABBDE","FFBDDE","FFDDDE","FFFDEE"],"labels":{"A":"Accueil","B":"Bassin","C":"Cabines","D":"Douches","E":"Lingerie","F":"Vestiaire"},"objects":[{"kind":"chaise","occupiable":true,"cells":["E4"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["D6"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["C2"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["C4"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["F2"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["C3"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["B5"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["D2","E2"],"id":"o7"}],"victim":"Aline","victimId":"victime","suspects":[{"id":"p0","name":"Agnès","rule":["beside","valise"],"job":"Baigneuse","text":"Agnès se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Luc","rule":["on","tapis"],"job":"Plombier","text":"Luc se trouvait sur le tapis.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p2","name":"Agathe","rule":["beside","caisse"],"job":"Brodeuse","text":"Agathe se trouvait à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Jeanne","rule":["and",["room","D"],["row",5]],"job":"Masseuse","text":"Jeanne se trouvait dans la zone « Douches », ligne 5.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p4","name":"Marcel","rule":["and",["room","F"],["row",6]],"job":"Garçon de bain","text":"Marcel se trouvait dans la zone « Vestiaire », ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"chapter":["La maison des bains","Bains du Canal","09 h 15","Le fil bleu","Halte 3","Examiner le linge","Une serviette brodée du numéro 18 sèche dans le casier 41. Dans son ourlet, le même billet révèle une ancienne réduction pour les bains.","Aline, la lingère, a été tuée ce matin. Elle notait chaque échange sur un petit carnet ciré.","À neuf heures quinze, le bassin a été vidé. Dans la vapeur, une cloison de faïence peut masquer le côté d’un meuble.","Les fils bleus formaient la marque du linge municipal. {n} effaçait les numéros pour revendre les lots aux hôtels. En déplaçant cette serviette, Aline avait sauvé un échantillon."],"mode":"courrier","series":"valbrume-tram-I","day":3,"level":0,"decor":8,"soundscape":8,"chime":415},{"version":1,"id":"tram-miroirs","rooms":["AAABCCC","AABBBBC","AADDBEC","FFDDDEE","FFGDDEE","FGGGDEE","FGGGGEE"],"labels":{"A":"Galerie","B":"Passage","C":"Hall","D":"Atelier","E":"Vitrine","F":"Réserve","G":"Salon"},"objects":[{"kind":"chaise","occupiable":true,"cells":["C4"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["E1"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["B2"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["E7"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["G1"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["F1"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["G2"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["F5"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["B1"],"id":"o8"},{"kind":"tapis","occupiable":true,"cells":["B6","C6"],"id":"o9"}],"victim":"Pauline","victimId":"victime","suspects":[{"id":"p1","name":"Elsa","rule":["and",["room","G"],["row",6]],"job":"Doreuse","text":"Elsa se trouvait dans la zone « Salon », ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"Blaise","rule":["beside","table"],"job":"Vitrier","text":"Blaise se trouvait à côté d’une table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Ida","rule":["and",["room","E"],["row",7]],"job":"Décoratrice","text":"Ida se trouvait dans la zone « Vitrine », ligne 7.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p0","name":"André","rule":["room","C"],"job":"Miroitier","text":"André se trouvait dans la zone « Hall ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p4","name":"Raoul","rule":["beside","coffre"],"job":"Syndic","text":"Raoul se trouvait à côté du coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p5","name":"Suzanne","rule":["beside","chaise"],"job":"Graveuse","text":"Suzanne se trouvait à côté d’une chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"chapter":["Le passage des miroirs","Galerie Vasseur","11 h 40","La seconde vitre","Halte 4","Comparer les devis","Deux artisans réclament le prix de la même devanture. Un ticket glissé derrière le tain date son installation du jour où le passage a ouvert.","Pauline, la gérante, a été tuée avant de réunir les commerçants.","Les déclarations portent sur la fermeture de la galerie à onze heures quarante. Un filet d’argent entoure encore les vitrines.","Le deuxième devis reproduit jusqu’à la tache du premier. {n} encaissait la seconde facture au nom d’un atelier disparu. Pauline avait retrouvé la quittance originale."],"mode":"courrier","series":"valbrume-tram-I","day":4,"level":1,"decor":1,"soundscape":1,"chime":370},{"version":1,"id":"tram-cadrans","rooms":["AAAABBCC","AAADBBCC","EADDBBBC","EEDDFBCC","EEDFFFGG","EHHFFFGG","HHHHFGGG","HHHHGGGG"],"labels":{"A":"Dessin","B":"Montage","C":"Stock","D":"Polissage","E":"Réserve","F":"Atelier","G":"Contrôle","H":"Archives"},"objects":[{"kind":"chaise","occupiable":true,"cells":["H4"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["E4"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["G4"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["F8"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["B6"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["C8"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["C1"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["B2"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["F5"],"id":"o8"},{"kind":"plante","occupiable":false,"cells":["H5"],"id":"o9"},{"kind":"caisse","occupiable":false,"cells":["B7"],"id":"o10"},{"kind":"tapis","occupiable":true,"cells":["G2","H2"],"id":"o11"}],"victim":"Yvonne","victimId":"victime","suspects":[{"id":"p1","name":"Armand","rule":["beside","valise"],"job":"Polisseur","text":"Armand se trouvait à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p2","name":"Ninon","rule":["on","chaise"],"job":"Émailleuse","text":"Ninon se trouvait sur une chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p3","name":"Émile","rule":["and",["room","C"],["row",1]],"job":"Contremaître","text":"Émile se trouvait dans la zone « Stock », ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p4","name":"Cléo","rule":["and",["room","B"],["row",2]],"job":"Dessinatrice","text":"Cléo se trouvait dans la zone « Montage », ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p5","name":"Charles","rule":["and",["room","F"],["row",6]],"job":"Fondeur","text":"Charles se trouvait dans la zone « Atelier », ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p0","name":"Lucie","rule":["beside","étagère"],"job":"Régleuse","text":"Lucie se trouvait à côté de l’étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p6","name":"Gina","rule":["beside","chaise"],"job":"Visseuse","text":"Gina se trouvait à côté d’une chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"chapter":["La manufacture de cadrans","Ateliers Lenoir","15 h 20","En avance","Halte 5","Lire le poinçon","Une horloge livrée mardi porte le poinçon de jeudi. Sur le billet ancien, les départs se lisaient jadis sur un cadran de cette fabrique.","Yvonne, responsable des livraisons, a été tuée avant le contrôle des séries.","Le ressort du banc d’essai s’est rompu à quinze heures vingt. Les témoins situent leur déposition à ce bref claquement.","Le numéro appartenait à une horloge déjà livrée. {n} utilisait deux fois chaque numéro pour écouler les pièces refusées sous garantie. Yvonne avait rapproché les bons."],"mode":"courrier","series":"valbrume-tram-I","day":5,"level":2,"decor":4,"soundscape":4,"chime":294},{"version":1,"id":"tram-cinema","rooms":["AABBBB","AABBCC","DAAECC","DDEEEC","DDFFFC","FFFFFC"],"labels":{"A":"Hall","B":"Salle","C":"Foyer","D":"Cabine","E":"Loge","F":"Coulisse"},"objects":[{"kind":"chaise","occupiable":true,"cells":["E4"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["D2"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["F2"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["B2"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["C4"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["D4"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["B3"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["C5","D5"],"id":"o7"}],"victim":"Rémi","victimId":"victime","suspects":[{"id":"p1","name":"Henri","rule":["on","tapis"],"job":"Projectionniste","text":"Henri se trouvait sur le tapis.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p0","name":"Inès","rule":["beside","caisse"],"job":"Ouvreuse","text":"Inès se trouvait à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p2","name":"Mina","rule":["beside","plante"],"job":"Pianiste","text":"Mina se trouvait à côté de la plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Alphonse","rule":["beside","coffre"],"job":"Affichiste","text":"Alphonse se trouvait à côté du coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p4","name":"Adèle","rule":["and",["room","D"],["row",4]],"job":"Directrice","text":"Adèle se trouvait dans la zone « Cabine », ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"chapter":["Le cinéma du boulevard","Palace Lumière","20 h 45","La coupe","Halte 6","Ouvrir la boîte","La séance privée s’interrompt avant le dernier acte. Dans la boîte vide, le billet du tram tient lieu de contremarque pour la séance du soir.","Rémi, opérateur du Palace, vient d’être tué. La bobine absente contenait aussi les actualités locales.","La lumière s’est rallumée à vingt heures quarante-cinq. La cabine et la salle sont séparées par une paroi épaisse.","En amorce, Rémi avait gardé trois images du vieux pont. On y voit les poutres de rebut que {n} revendait à la ville comme neuves. La bobine devait disparaître avant la première publique."],"mode":"courrier","series":"valbrume-tram-I","day":6,"level":0,"decor":7,"soundscape":7,"chime":392},{"version":1,"id":"tram-depot","rooms":["AAABBBCCC","AAABBDCCC","EABBBDDDC","EEFBBDDDC","EFFFGGDHH","EFFFGGHHH","EIIIGGGHH","IIIIGGGHH","IIIIGGGGH"],"labels":{"A":"Remise","B":"Atelier","C":"Quai","D":"Guichet","E":"Cour","F":"Hangar","G":"Dépôt","H":"Garage","I":"Régie"},"objects":[{"kind":"chaise","occupiable":true,"cells":["C1"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["G5"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["F3"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["C6"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["E9"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["C9"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["G9"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["F8"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["A2"],"id":"o8"},{"kind":"plante","occupiable":false,"cells":["H5"],"id":"o9"},{"kind":"caisse","occupiable":false,"cells":["C5"],"id":"o10"},{"kind":"étagère","occupiable":false,"cells":["A3"],"id":"o11"},{"kind":"coffre","occupiable":false,"cells":["E3"],"id":"o12"},{"kind":"tapis","occupiable":true,"cells":["H8","I8"],"id":"o13"}],"victim":"Violette","victimId":"victime","suspects":[{"id":"p0","name":"Anna","rule":["beside","table"],"job":"Aiguilleuse","text":"Anna se trouvait à côté d’une table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Victor","rule":["and",["room","C"],["row",2]],"job":"Conducteur","text":"Victor se trouvait dans la zone « Quai », ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"Blanche","rule":["beside","plante"],"job":"Receveuse","text":"Blanche se trouvait à côté d’une plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Félix","rule":["on","tapis"],"job":"Mécanicien","text":"Félix se trouvait sur le tapis.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p4","name":"Alice","rule":["and",["room","A"],["row",1]],"job":"Dessinatrice","text":"Alice se trouvait dans la zone « Remise », ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p5","name":"Fernand","rule":["room","A"],"job":"Chef de ligne","text":"Fernand se trouvait dans la zone « Remise ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p6","name":"Berthe","rule":["and",["room","F"],["row",6]],"job":"Pointeuse","text":"Berthe se trouvait dans la zone « Hangar », ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p7","name":"Côme","rule":["room","E"],"job":"Électricien","text":"Côme se trouvait dans la zone « Cour ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."}],"chapter":["Le dépôt de minuit","Dépôt des Forges","23 h 58","La voiture fantôme","Halte 7","Lire le compostage","Le numéro 17 a été rayé du registre des voitures. Pourtant le billet de Rose porte son poinçon et la date de ce soir.","Violette, inspectrice du réseau, a été tuée juste avant la fermeture du dépôt.","À vingt-trois heures cinquante-huit, un frein a sifflé sous la verrière. Les huit dépositions se rapportent à cet instant.","La voiture réformée roulait à vide sur le papier. {n} vendait en secret des trajets de nuit et empochait la recette. Violette avait demandé à Rose une preuve du dernier départ. Il aura suffi d’un billet."],"mode":"courrier","series":"valbrume-tram-I","day":7,"level":2,"decor":6,"soundscape":6,"chime":220},{"version":1,"id":"rives-casier","rooms":["AAABBC","AABBCC","ADDECC","DDDEEC","FDDEEE","FFFFEE"],"labels":{"A":"Consigne","B":"Quai","C":"Cabine","D":"Hall","E":"Bureau","F":"Réserve"},"objects":[{"kind":"chaise","occupiable":true,"cells":["A5"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["C1"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["D2"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["B3"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["F6"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["E3"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["A4"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["A1","B1"],"id":"o7"}],"victim":"Basile","victimId":"victime","suspects":[{"id":"p0","name":"Anna","rule":["on","chaise"],"job":"Consignataire","text":"Anna était sur la chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p1","name":"René","rule":["and",["room","C"],["row",2]],"job":"Receveur","text":"René était dans la zone « Cabine », ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"Suzie","rule":["beside","table"],"job":"Couturière","text":"Suzie était à côté de la table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Gaston","rule":["room","A"],"job":"Portefaix","text":"Gaston était dans la zone « Consigne ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p4","name":"Célia","rule":["beside","plante"],"job":"Voyageuse","text":"Célia était à côté de la plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"mode":"libre","bank14":1,"level":0,"decor":0,"soundscape":0,"chime":220,"chapter":["Le casier 17","Le funiculaire des Neiges","06 h 17","Le gant humide","Le funiculaire des Neiges","Lire la suite","La clé du 17 a été rendue avant l’arrivée de la première cabine. Au pied de la consigne, Basile ne respire plus.","Dans un gant trempé, Anna trouve un billet de bagages encore sec. Quelqu’un vient de le glisser là.","Sur une chaise signifie sur sa case. À côté exige un bord commun sans mur entre les deux cases.","Basile gardait les bagages des familles expulsées. Le billet sec devait faire croire à un retrait régulier. {n} a tué Basile pour emporter l’argenterie et rendu la clé un voyage trop tôt. Rose a retrouvé les propriétaires grâce aux initiales du gant."]},{"version":1,"id":"rives-givre","rooms":["AABBBCC","AABBECC","ADDBEEC","DDDDEEC","FFDGGEE","FFGGGEE","FFFGGGE"],"labels":{"A":"Serre","B":"Semis","C":"Verrière","D":"Patio","E":"Atelier","F":"Loge","G":"Bassin"},"objects":[{"kind":"chaise","occupiable":true,"cells":["G4"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["D3"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["C4"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["E5"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["G2"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["C6"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["D1"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["C2"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["B5"],"id":"o8"},{"kind":"tapis","occupiable":true,"cells":["B3","C3"],"id":"o9"}],"victim":"Sacha","victimId":"victime","suspects":[{"id":"p0","name":"Léonie","rule":["beside","valise"],"job":"Botaniste","text":"Léonie était à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Rémi","rule":["on","chaise"],"job":"Verrier","text":"Rémi était sur une chaise.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p2","name":"Flore","rule":["beside","table"],"job":"Pépiniériste","text":"Flore était à côté d’une table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Achille","rule":["beside","caisse"],"job":"Intendant","text":"Achille était à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p4","name":"Doria","rule":["and",["room","E"],["row",3]],"job":"Graveuse","text":"Doria était dans la zone « Atelier », ligne 3.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p5","name":"Marc","rule":["and",["room","B"],["row",2]],"job":"Jardinier","text":"Marc était dans la zone « Semis », ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"mode":"libre","bank14":2,"level":1,"decor":8,"soundscape":8,"chime":330,"chapter":["La serre sous le givre","Le funiculaire des Neiges","07 h 40","La vitre claire","Le funiculaire des Neiges","Lire la suite","Tous les carreaux sont couverts de givre, sauf un. Sous la verrière, Sacha gît au milieu des étiquettes de semis.","« Hier, cette vitre portait encore le nom du donateur. » Léonie désigne le mastic frais.","Deux cases peuvent se toucher de part et d’autre d’une cloison. Vérifiez le tracé du mur avant de retenir un voisin.","Le nom gravé était celui de Sacha. {n} avait remplacé la vitre de nuit pour s’attribuer la création de la rose d’hiver. Sacha est revenu pendant les travaux. Sur les éclats, Rose a pu recomposer la signature."]},{"version":1,"id":"rives-poids","rooms":["AAABCCCD","AAABBCCD","EABBBCCD","EEFBGGDD","EEFFGGGD","HFFFGGGD","HHFFGGDD","HHHFFDDD"],"labels":{"A":"Cabine","B":"Frein","C":"Treuil","D":"Atelier","E":"Bureau","F":"Hall","G":"Poulie","H":"Accès"},"objects":[{"kind":"chaise","occupiable":true,"cells":["H1"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["C6"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["C3"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["E1"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["D2"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["G4"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["A1"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["A6"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["D8"],"id":"o8"},{"kind":"plante","occupiable":false,"cells":["F4"],"id":"o9"},{"kind":"caisse","occupiable":false,"cells":["D5"],"id":"o10"},{"kind":"tapis","occupiable":true,"cells":["F2","G2"],"id":"o11"}],"victim":"Luc","victimId":"victime","suspects":[{"id":"p0","name":"Noémie","rule":["beside","coffre"],"job":"Mécanicienne","text":"Noémie était à côté du coffre-fort.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Paul","rule":["beside","table"],"job":"Contrôleur","text":"Paul était à côté d’une table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p2","name":"Berthe","rule":["room","E"],"job":"Comptable","text":"Berthe était dans la zone « Bureau ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p3","name":"Éric","rule":["and",["room","A"],["row",1]],"job":"Monteur","text":"Éric était dans la zone « Cabine », ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p4","name":"Alice","rule":["beside","chaise"],"job":"Ingénieure","text":"Alice était à côté d’une chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p5","name":"Sami","rule":["room","H"],"job":"Apprenti","text":"Sami était dans la zone « Accès ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p6","name":"Nina","rule":["and",["room","G"],["row",7]],"job":"Conductrice","text":"Nina était dans la zone « Poulie », ligne 7.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"mode":"libre","bank14":3,"level":2,"decor":4,"soundscape":4,"chime":147,"chapter":["Le dernier contrepoids","Le funiculaire des Neiges","22 h 11","Le fil de cuivre","Le funiculaire des Neiges","Lire la suite","Luc est mort près du mécanisme. On parle déjà d’un accident. Un mince fil de cuivre relie encore le treuil au bâti.","« Le fil casse au premier tour. » Noémie tend la main mais n’ose pas y toucher.","Comparez les lignes et les colonnes que plusieurs personnes se disputent. Le fonctionnement du treuil ne détermine aucune position.","Le fil intact exclut l’accident. Luc venait de refuser la remise en service d’un câble usé. {n} a maquillé le meurtre pour éviter un mois de fermeture. À l’aube, les ouvriers ont gravi la pente à pied pour remplacer le câble."]},{"version":1,"id":"rives-lanterne","rooms":["AAABBC","ADABCC","ADDBCC","EDDCCF","EECCFF","EEEFFF"],"labels":{"A":"Phare","B":"Vigie","C":"Quai","D":"Cour","E":"Bureau","F":"Abri"},"objects":[{"kind":"chaise","occupiable":true,"cells":["C2"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["A1"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["E2"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["A4"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["C1"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["A5"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["E1"],"id":"o6"},{"kind":"tapis","occupiable":true,"cells":["B3","C3"],"id":"o7"}],"victim":"Denis","victimId":"victime","suspects":[{"id":"p0","name":"Clara","rule":["beside","caisse"],"job":"Batelière","text":"Clara était à côté de la caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Éloi","rule":["and",["room","C"],["row",3]],"job":"Gardien","text":"Éloi était dans la zone « Quai », ligne 3.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"Yvette","rule":["and",["room","C"],["row",4]],"job":"Logeuse","text":"Yvette était dans la zone « Quai », ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p3","name":"Joël","rule":["beside","étagère"],"job":"Passeur","text":"Joël était à côté de l’étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p4","name":"Brune","rule":["beside","valise"],"job":"Épicière","text":"Brune était à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"mode":"libre","bank14":4,"level":0,"decor":11,"soundscape":11,"chime":247,"chapter":["La lanterne éteinte","Les canaux de Verre","00 h 15","La mèche blanche","Les canaux de Verre","Lire la suite","Au pied du phare, Denis est mort. Le gardien ouvre la lanterne et découvre une mèche neuve, intacte.","Sur le quai, une barque a attendu toute la nuit un signal qui n’est jamais venu.","Après la première pose, suivez les deux axes. Une case barrée par la ligne ou la colonne ne peut plus recevoir personne.","Denis devait donner le signal du départ d’une barque de contrebande. {n} a voulu empêcher son frère de monter à bord. La dispute a coûté la vie à Denis avant même qu’il puisse craquer une allumette. La barque est repartie vide."]},{"version":1,"id":"rives-reflets","rooms":["ABBCCCD","AABCCDD","AABBCDD","EEBBFFD","EEGFFFD","EGGGFFD","GGGGGFD"],"labels":{"A":"Salon","B":"Vitrine","C":"Réserve","D":"Galerie","E":"Caisse","F":"Atelier","G":"Entrée"},"objects":[{"kind":"chaise","occupiable":true,"cells":["B4"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["D7"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["A1"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["B3"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["C5"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["E5"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["G2"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["E7"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["B2"],"id":"o8"},{"kind":"tapis","occupiable":true,"cells":["F3","G3"],"id":"o9"}],"victim":"Olga","victimId":"victime","suspects":[{"id":"p0","name":"Isis","rule":["beside","coffre"],"job":"Antiquaire","text":"Isis était à côté du coffre-fort.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Bruno","rule":["beside","chaise"],"job":"Livreur","text":"Bruno était à côté d’une chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p2","name":"Flavie","rule":["and",["room","B"],["row",1]],"job":"Doreuse","text":"Flavie était dans la zone « Vitrine », ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p3","name":"André","rule":["and",["room","G"],["row",6]],"job":"Restaurateur","text":"André était dans la zone « Entrée », ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p4","name":"Gina","rule":["on","tapis"],"job":"Encadreuse","text":"Gina était sur le tapis.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles."},{"id":"p5","name":"Yan","rule":["beside","tapis"],"job":"Clerc","text":"Yan était à côté du tapis.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"mode":"libre","bank14":5,"level":1,"decor":9,"soundscape":9,"chime":370,"chapter":["La boutique des reflets","Les canaux de Verre","08 h 05","Livraison de nuit","Les canaux de Verre","Lire la suite","Un miroir est arrivé avant l’ouverture. Olga, la propriétaire, est étendue près d’un rouleau de papier de soie.","Le bon de livraison porte deux fois le même numéro. Une inscription au dos du cadre a été grattée.","Plusieurs meubles se ressemblent. Vérifiez chacun dans sa pièce. Les reflets ne changent rien aux positions.","Le double numéro couvrait une substitution. {n} avait vendu le miroir de famille d’Olga et fait livrer une copie. Olga a reconnu la marque effacée du menuisier. Sous le papier de soie, Rose a retrouvé l’adresse du véritable acheteur."]},{"version":1,"id":"rives-ecluse","rooms":["AAABBBCCD","AAABBBCCD","EAAFBCCDD","EEFFFGGDD","EFFFGGGHD","EEFFGHHHD","EIIGGHHHD","IIIIGHHDD","IIIGGGDDD"],"labels":{"A":"Écluse","B":"Quai","C":"Loge","D":"Bassin","E":"Cour","F":"Hangar","G":"Régie","H":"Atelier","I":"Berge"},"objects":[{"kind":"chaise","occupiable":true,"cells":["D6"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["B7"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["H5"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["B8"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["B5"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["H7"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["C7"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["D7"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["I2"],"id":"o8"},{"kind":"plante","occupiable":false,"cells":["G3"],"id":"o9"},{"kind":"caisse","occupiable":false,"cells":["D1"],"id":"o10"},{"kind":"étagère","occupiable":false,"cells":["G8"],"id":"o11"},{"kind":"coffre","occupiable":false,"cells":["A2"],"id":"o12"},{"kind":"tapis","occupiable":true,"cells":["A6","B6"],"id":"o13"}],"victim":"Marie","victimId":"victime","suspects":[{"id":"p0","name":"Anaïs","rule":["and",["room","D"],["row",3]],"job":"Éclusière","text":"Anaïs était dans la zone « Bassin », ligne 3.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p1","name":"Alban","rule":["beside","caisse"],"job":"Veilleur","text":"Alban était à côté d’une caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p2","name":"Mireille","rule":["beside","plante"],"job":"Archiviste","text":"Mireille était à côté d’une plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Daniel","rule":["beside","valise"],"job":"Marin","text":"Daniel était à côté de la valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p4","name":"Inès","rule":["and",["room","F"],["row",4]],"job":"Infirmière","text":"Inès était dans la zone « Hangar », ligne 4.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p5","name":"Rémy","rule":["and",["room","A"],["row",1]],"job":"Inspecteur","text":"Rémy était dans la zone « Écluse », ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p6","name":"Elsa","rule":["room","C"],"job":"Secrétaire","text":"Elsa était dans la zone « Loge ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p7","name":"Léo","rule":["and",["room","H"],["row",7]],"job":"Pilote","text":"Léo était dans la zone « Atelier », ligne 7.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"mode":"libre","bank14":6,"level":2,"decor":10,"soundscape":10,"chime":196,"chapter":["L’écluse de trois heures","Les canaux de Verre","03 h 00","La ligne manquante","Les canaux de Verre","Lire la suite","Le registre donne la tournée du veilleur pour terminée. Sa barque est toujours amarrée. Marie, qui tenait le registre, a été tuée.","Entre deux pages, Rose ramasse un buvard. L’encre y a gardé la trace d’une ligne rayée.","Réservez des axes avant de poser. Dans la pièce de Marie, une seule autre personne devra rester possible.","La ligne rayée consignait le passage d’une péniche de nuit. {n} avait inscrit la tournée fictive pour protéger la fuite de sa fille. Marie a refusé de signer. Le buvard a rendu au veilleur son innocence et à Rose le nom de la péniche."]},{"version":1,"id":"noir-ormes","rooms":["AAABBBCCC","AAABBCCCC","DAAEBBFCC","DDAEEEFFC","DDEEEEFFF","GDEEHHHFF","GGGHHHIII","GGGGHHIII","GGGGHHIII"],"labels":{"A":"Salon","B":"Hall","C":"Serre","D":"Étude","E":"Galerie","F":"Loge","G":"Office","H":"Salle","I":"Fumoir"},"objects":[{"kind":"chaise","occupiable":true,"cells":["F9"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["I7"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["G5"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["B6"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["H6"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["B1"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["C5"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["F4"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["C4"],"id":"o8"},{"kind":"plante","occupiable":false,"cells":["C9"],"id":"o9"},{"kind":"caisse","occupiable":false,"cells":["D5"],"id":"o10"},{"kind":"étagère","occupiable":false,"cells":["E3"],"id":"o11"},{"kind":"coffre","occupiable":false,"cells":["F6"],"id":"o12"},{"kind":"valise","occupiable":false,"cells":["B9"],"id":"o13"},{"kind":"tapis","occupiable":true,"cells":["G8","H8"],"id":"o14"}],"victim":"Anatole","victimId":"victime","suspects":[{"id":"p0","name":"Véra","rule":["beside","chaise"],"job":"Pianiste","text":"Véra était à côté d’une chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Armand","rule":["and",["room","E"],["row",5]],"job":"Notaire","text":"Armand était dans la zone « Galerie », ligne 5.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"Jeanne","rule":["and",["room","A"],["row",1]],"job":"Horlogère","text":"Jeanne était dans la zone « Salon », ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p3","name":"Émile","rule":["room","D"],"job":"Médecin","text":"Émile était dans la zone « Étude ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p4","name":"Diane","rule":["beside","tapis"],"job":"Femme de chambre","text":"Diane était à côté du tapis.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p5","name":"Léandre","rule":["beside","coffre"],"job":"Intendant","text":"Léandre était à côté d’un coffre-fort.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p6","name":"Inès","rule":["beside","table"],"job":"Nièce","text":"Inès était à côté d’une table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p7","name":"Paule","rule":["and",["room","G"],["row",9]],"job":"Cochère","text":"Paule était dans la zone « Office », ligne 9.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."}],"black":1,"level":4,"mode":"libre","decor":0,"soundscape":0,"chime":220,"chapter":["Le treizième coup de minuit","Hôtel particulier des Ormes","00 h 13","Le ressort neuf","Dossier noir I","Décacheter","Treize coups ont fait trembler la verrière. Dans la neige, les derniers invités ont levé les yeux. Anatole, maître des Ormes, ne viendra plus leur dire adieu.","Sur le plateau du notaire, une lettre est restée sous le buvard. L’horlogère reconnaît un ressort neuf dans le boîtier de la pendule.","Le parquet garde les traces de la réception. Le nombre de coups n’indique aucune position. Seuls les témoignages et le plan comptent.","La lettre retenue rendait la maison au personnel. {n} comptait sur l’ancien testament et a fait remplacer le ressort pour déclencher un coup de trop. Les invités ont couru à la verrière. Anatole est mort durant cette diversion. Au matin, le notaire a brisé le cachet devant les domestiques."]},{"version":1,"id":"noir-cercle","rooms":["AAABBCCCC","AABBBDCCC","EABBDDCCC","EEEBBDFFF","EEEGGDFFF","EEGGGGHHH","IGGGGGHHH","IIIGGHHHH","IIIIHHHHH"],"labels":{"A":"Club","B":"Entrée","C":"Salle","D":"Dépôt","E":"Bar","F":"Bureau","G":"Salon","H":"Vestiaire","I":"Loge"},"objects":[{"kind":"chaise","occupiable":true,"cells":["A9"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["C5"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["D8"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["H7"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["I7"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["B1"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["H9"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["D3"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["A6"],"id":"o8"},{"kind":"plante","occupiable":false,"cells":["F1"],"id":"o9"},{"kind":"caisse","occupiable":false,"cells":["F4"],"id":"o10"},{"kind":"étagère","occupiable":false,"cells":["G5"],"id":"o11"},{"kind":"coffre","occupiable":false,"cells":["B9"],"id":"o12"},{"kind":"valise","occupiable":false,"cells":["G3"],"id":"o13"},{"kind":"tapis","occupiable":true,"cells":["A5","B5"],"id":"o14"}],"victim":"Octave","victimId":"victime","suspects":[{"id":"p0","name":"Hugo","rule":["beside","étagère"],"job":"Finaliste","text":"Hugo était à côté d’une étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"Alice","rule":["room","F"],"job":"Arbitre","text":"Alice était dans la zone « Bureau ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p2","name":"Simon","rule":["beside","plante"],"job":"Secrétaire","text":"Simon était à côté d’une plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p3","name":"Élise","rule":["and",["room","B"],["row",3]],"job":"Chroniqueuse","text":"Élise était dans la zone « Entrée », ligne 3.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p4","name":"Marc","rule":["beside","caisse"],"job":"Mécène","text":"Marc était à côté d’une caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p5","name":"Adèle","rule":["room","A"],"job":"Archiviste","text":"Adèle était dans la zone « Club ».","lead":"Repérez les murs de la pièce et vérifiez les lignes et colonnes disponibles."},{"id":"p6","name":"Yanis","rule":["beside","table"],"job":"Officier","text":"Yanis était à côté d’une table.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p7","name":"Zoé","rule":["beside","coffre"],"job":"Graveuse","text":"Zoé était à côté d’un coffre-fort.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"black":2,"level":4,"mode":"libre","decor":10,"soundscape":10,"chime":165,"chapter":["Le dernier mouvement","Cercle d’échecs de la rue Haute","22 h 47","La feuille bleue","Dossier noir II","Décacheter","La coupe roule sur le feutre vert. Octave, directeur du tournoi, est mort avant la remise des prix. Deux feuilles de match datées de la même nuit donnent deux vainqueurs.","Au dos de la feuille bleue, un enfant a dessiné sa mère avec la coupe. Le registre officiel ne porte même plus son nom.","La salle de jeu est un lieu comme un autre. Aucun déplacement de pièce d’échecs ne s’applique.","Octave avait fait récrire la feuille pour garder son mécène. {n} cherchait dans les archives la preuve du premier titre de sa mère. Octave a voulu brûler l’original. La lutte lui a coûté la vie. La feuille bleue est désormais sous verre, à côté de la coupe."]},{"version":1,"id":"noir-bal","rooms":["AAABBBCCC","AABBBBCCC","ADDEBBFCC","DDDEEEFFC","DGDEEFFFH","GGGEEFHHH","GGGIIFFHH","GGIIIIIHH","GGIIIIIHH"],"labels":{"A":"Bal","B":"Cour","C":"Atelier","D":"Salon","E":"Atrium","F":"Hall","G":"Galerie","H":"Balcon","I":"Scène"},"objects":[{"kind":"chaise","occupiable":true,"cells":["C6"],"id":"o0"},{"kind":"étagère","occupiable":false,"cells":["A7"],"id":"o1"},{"kind":"coffre","occupiable":false,"cells":["G9"],"id":"o2"},{"kind":"plante","occupiable":false,"cells":["F1"],"id":"o3"},{"kind":"table","occupiable":false,"cells":["H4"],"id":"o4"},{"kind":"valise","occupiable":false,"cells":["I4"],"id":"o5"},{"kind":"caisse","occupiable":false,"cells":["B3"],"id":"o6"},{"kind":"chaise","occupiable":true,"cells":["D7"],"id":"o7"},{"kind":"table","occupiable":false,"cells":["B7"],"id":"o8"},{"kind":"plante","occupiable":false,"cells":["E8"],"id":"o9"},{"kind":"caisse","occupiable":false,"cells":["H7"],"id":"o10"},{"kind":"étagère","occupiable":false,"cells":["B8"],"id":"o11"},{"kind":"coffre","occupiable":false,"cells":["H1"],"id":"o12"},{"kind":"valise","occupiable":false,"cells":["D4"],"id":"o13"},{"kind":"tapis","occupiable":true,"cells":["E2","F2"],"id":"o14"}],"victim":"Hélène","victimId":"victime","suspects":[{"id":"p0","name":"Iris","rule":["beside","étagère"],"job":"Restauratrice","text":"Iris était à côté d’une étagère.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p1","name":"René","rule":["and",["room","A"],["row",2]],"job":"Préfet","text":"René était dans la zone « Bal », ligne 2.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p2","name":"Anaïs","rule":["and",["room","H"],["row",6]],"job":"Costumière","text":"Anaïs était dans la zone « Balcon », ligne 6.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p3","name":"Jules","rule":["and",["room","C"],["row",1]],"job":"Violonniste","text":"Jules était dans la zone « Atelier », ligne 1.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce."},{"id":"p4","name":"Agnès","rule":["beside","chaise"],"job":"Mécène","text":"Agnès était à côté d’une chaise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p5","name":"Maxime","rule":["beside","caisse"],"job":"Architecte","text":"Maxime était à côté d’une caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p6","name":"Léa","rule":["beside","valise"],"job":"Danseuse","text":"Léa était à côté d’une valise.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."},{"id":"p7","name":"Alba","rule":["beside","coffre"],"job":"Cuisinière","text":"Alba était à côté d’un coffre-fort.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage."}],"black":3,"level":4,"mode":"libre","decor":2,"soundscape":2,"chime":294,"chapter":["Le bal des masques","Palais des Arcades","01 h 26","Le double vestiaire","Dossier noir III","Décacheter","Iris, restauratrice du palais, rapporte son masque au vestiaire. Un second masque y porte déjà son numéro. Dans le grand salon, Hélène, la conservatrice, vient d’être tuée.","Au mur, un rectangle de velours violet est plus clair que le reste. Le portrait des fondateurs a disparu avec son cadre.","Le vestiaire a rendu ses habits à chacun. Les identités du plan sont certaines. Les masques ne changent aucune règle.","Le numéro copié permettait de retirer la housse d’Iris. {n} y avait caché le portrait. Sous la toile, Hélène avait retrouvé les quittances de travaux payés deux fois. Elle est morte en tentant de reprendre le cadre. Iris a recousu les quittances dans le registre du palais."]}],PRIOR=[{"id":"valbrume-004","version":2,"labels":{"A":"Reliure","B":"Réserve","C":"Atelier","D":"Bureau","E":"Vente","F":"Dépôt"},"rooms":["AAABBBCC","AAABBBCC","AAABBCCC","DDDCCCCC","DDDCCCCC","EEECFFFF","EEEEFFFF","EEEEFFFF"],"objects":[{"id":"o0","kind":"table","cells":["A1","A2"],"occupiable":false},{"id":"o1","kind":"étagère","cells":["B1"],"occupiable":false},{"id":"o2","kind":"plante","cells":["C3"],"occupiable":false},{"id":"o3","kind":"caisse","cells":["D1"],"occupiable":false},{"id":"o4","kind":"caisse","cells":["F2"],"occupiable":false},{"id":"o5","kind":"étagère","cells":["H1"],"occupiable":false},{"id":"o6","kind":"presse","cells":["G4"],"occupiable":false},{"id":"o7","kind":"table","cells":["E4","E5"],"occupiable":false},{"id":"o8","kind":"table","cells":["A4","A5"],"occupiable":false},{"id":"o9","kind":"coffre","cells":["C5"],"occupiable":false},{"id":"o10","kind":"tapis","cells":["B7","C7"],"occupiable":true},{"id":"o11","kind":"plante","cells":["A8"],"occupiable":false},{"id":"o12","kind":"caisse","cells":["F7"],"occupiable":false},{"id":"o13","kind":"étagère","cells":["H8"],"occupiable":false},{"id":"o14","kind":"table","cells":["E7","E8"],"occupiable":false}],"suspects":[{"id":"p0","name":"Berthe","text":"Berthe était sur le tapis.","rule":["on","tapis"],"lead":"Le tapis touche deux colonnes. Laquelle a déjà servi ?"},{"id":"p1","name":"Côme","text":"Côme était à côté d’une étagère, ligne 2.","rule":["and",["beside","étagère"],["row",2]],"lead":"Repérez les rayonnages aux deux bouts de la feuille."},{"id":"p2","name":"Elsa","text":"Elsa faisait son inventaire au dépôt.","rule":["room","F"],"lead":"Les murs délimitent le dépôt mais les croix venues des autres pièces comptent aussi."},{"id":"p3","name":"Jules","text":"Jules était à côté de la presse, ligne 4.","rule":["and",["beside","presse"],["row",4]],"lead":"Suivez la quatrième ligne de part et d’autre de la roue."},{"id":"p4","name":"Yan","text":"Yan était dans la reliure, ligne 3.","rule":["and",["room","A"],["row",3]],"lead":"La plante prend une place en reliure. Comparez les autres colonnes."},{"id":"p5","name":"Irma","text":"Irma relisait les épreuves dans la réserve.","rule":["room","B"],"lead":"Partez des cases sans caisse, puis croisez toutes les lignes et colonnes prises."},{"id":"p6","name":"Léon","text":"Léon conduisait le tirage à côté d’une caisse, ligne 8.","rule":["and",["beside","caisse"],["row",8]],"lead":"Sur la dernière ligne, repérez les côtés des caisses qui restent dans le dépôt."}],"victim":"Otto","victimId":"p7"},{"id":"valbrume-005","version":2,"labels":{"A":"Plans","B":"Fonds","C":"Index","D":"Cabinet","E":"Salle bleue","F":"Greffe"},"rooms":["AAAABBBCC","AAAABBBCC","AABBBBBCC","DDDDBCCCC","DDDDCCCCC","DDDDCCFFF","EEEDDDFFF","EEEEEFFFF","EEEEEFFFF"],"objects":[{"id":"o0","kind":"table","cells":["A1","A2"],"occupiable":false},{"id":"o1","kind":"étagère","cells":["B1"],"occupiable":false},{"id":"o2","kind":"étagère","cells":["D2"],"occupiable":false},{"id":"o3","kind":"plante","cells":["C1"],"occupiable":false},{"id":"o4","kind":"table","cells":["F2","F3"],"occupiable":false},{"id":"o5","kind":"étagère","cells":["G1"],"occupiable":false},{"id":"o6","kind":"étagère","cells":["I1"],"occupiable":false},{"id":"o7","kind":"étagère","cells":["H3"],"occupiable":false},{"id":"o8","kind":"table","cells":["I4","I5"],"occupiable":false},{"id":"o9","kind":"coffre","cells":["B5"],"occupiable":false},{"id":"o10","kind":"étagère","cells":["A6"],"occupiable":false},{"id":"o11","kind":"table","cells":["D4","D5"],"occupiable":false},{"id":"o12","kind":"caisse","cells":["F5"],"occupiable":false},{"id":"o13","kind":"tapis","cells":["B8","C8"],"occupiable":true},{"id":"o14","kind":"plante","cells":["A9"],"occupiable":false},{"id":"o15","kind":"étagère","cells":["E9"],"occupiable":false},{"id":"o16","kind":"table","cells":["G8","G9"],"occupiable":false},{"id":"o17","kind":"étagère","cells":["I6"],"occupiable":false},{"id":"o18","kind":"caisse","cells":["H8"],"occupiable":false}],"suspects":[{"id":"p0","name":"Agathe","text":"Agathe se trouvait sur le tapis.","rule":["on","tapis"],"lead":"Comparez les deux colonnes du tapis avec la position de Zoé."},{"id":"p1","name":"Basile","text":"Basile se trouvait dans les fonds, ligne 3.","rule":["and",["room","B"],["row",3]],"lead":"Dans les fonds, essayez mentalement chaque position restante. Combien de suspects partageraient alors la pièce de Louis ?"},{"id":"p2","name":"Diane","text":"Diane était dans la salle bleue, ligne 7.","rule":["and",["room","E"],["row",7]],"lead":"Sur la septième ligne, arrêtez-vous à la cloison du cabinet."},{"id":"p3","name":"Hugo","text":"Hugo consultait les plans dans la salle des plans.","rule":["room","A"],"lead":"La salle des plans se rétrécit. Vérifiez aussi son prolongement en dessous."},{"id":"p4","name":"Zoé","text":"Zoé était à côté du coffre, ligne 6.","rule":["and",["beside","coffre"],["row",6]],"lead":"Vérifiez les quatre côtés du coffre puis la ligne annoncée."},{"id":"p5","name":"Awa","text":"Awa classait les registres à côté d’une table, ligne 5.","rule":["and",["beside","table"],["row",5]],"lead":"Comparez les côtés des tables, sans oublier leur deuxième case."},{"id":"p6","name":"Émile","text":"Émile réglait la pendule dans la salle Index, ligne 2.","rule":["and",["room","C"],["row",2]],"lead":"Croisez les colonnes encore disponibles avec la ligne indiquée dans Index."},{"id":"p7","name":"Jun","text":"Jun reliait un acte au greffe, ligne 9.","rule":["and",["room","F"],["row",9]],"lead":"Les rayonnages et la table réduisent la dernière ligne du greffe."}],"victim":"Louis","victimId":"p8"},{"id":"valbrume-007","version":1,"labels":{"A":"Salon","B":"Pont","C":"Cabine","D":"Bar","E":"Cale","F":"Poste"},"rooms":["AAAABB","AAAABB","CCCDBB","CCCDEE","FFFDEE","FFFDEE"],"objects":[{"id":"o0","kind":"valise","cells":["D6"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["F4"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["C1","D1"],"occupiable":true},{"id":"o4","kind":"plante","cells":["E2"],"occupiable":false},{"id":"extra0","kind":"lit","cells":["A5","A6"],"occupiable":true},{"id":"extra1","kind":"caisse","cells":["B1"],"occupiable":false},{"id":"extra2","kind":"caisse","cells":["B6"],"occupiable":false}],"suspects":[{"id":"p0","name":"Aude","text":"Aude se trouvait à côté de la valise.","rule":["beside","valise"]},{"id":"p1","name":"Brice","text":"Brice se trouvait à côté de la plante.","rule":["beside","plante"]},{"id":"p2","name":"Fred","text":"Fred se trouvait sur la chaise.","rule":["on","chaise"]},{"id":"p3","name":"Lisa","text":"Lisa se trouvait sur le tapis.","rule":["on","tapis"]},{"id":"p4","name":"Rémi","text":"Rémi se trouvait dans la pièce « Poste », ligne 6.","rule":["and",["room","F"],["row",6]]}],"victim":"Véra","victimId":"p5"},{"version":1,"id":"hauts-loge","rooms":["AAABBCCC","AAABBCCC","DABBEEEC","DDDBEEEF","DDGGEEFF","HHGGGFFF","HHHGGFFF","HHHGGFFF"],"labels":{"A":"Loge","B":"Hall","C":"Salon","D":"Bureau","E":"Galerie","F":"Entrée","G":"Atelier","H":"Réserve"},"objects":[{"kind":"chaise","occupiable":true,"cells":["E8"],"id":"o0"},{"kind":"chaise","occupiable":true,"cells":["H6"],"id":"o1"},{"kind":"étagère","occupiable":false,"cells":["C4"],"id":"o2"},{"kind":"coffre","occupiable":false,"cells":["B8"],"id":"o3"},{"kind":"plante","occupiable":false,"cells":["C3"],"id":"o4"},{"kind":"table","occupiable":false,"cells":["C8"],"id":"o5"},{"kind":"piano","occupiable":false,"cells":["B2"],"id":"o6"},{"kind":"valise","occupiable":false,"cells":["D4"],"id":"o7"},{"kind":"caisse","occupiable":false,"cells":["H5"],"id":"o8"},{"kind":"caisse","occupiable":false,"cells":["H8"],"id":"o9"},{"kind":"tapis","occupiable":true,"cells":["G2","H2"],"id":"o10"}],"victim":"Léon","victimId":"victime","suspects":[{"id":"p0","name":"Albert","rule":["beside","plante"],"text":"Albert se trouvait à côté de la plante.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Machiniste"},{"id":"p1","name":"Agata","rule":["on","tapis"],"text":"Agata se trouvait sur le tapis.","lead":"Cherchez le support indiqué. Seules les cases qu’il couvre sont possibles.","job":"Vedette"},{"id":"p2","name":"Louis","rule":["and",["room","G"],["row",7]],"text":"Louis se trouvait dans l’atelier, ligne 7.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Comédien"},{"id":"p3","name":"Nora","rule":["beside","coffre"],"text":"Nora se trouvait à côté du coffre.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Doublure"},{"id":"p4","name":"Victor","rule":["beside","piano"],"text":"Victor se trouvait à côté du piano.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Juriste"},{"id":"p5","name":"Mina","rule":["beside","caisse"],"text":"Mina se trouvait à côté d’une caisse.","lead":"Vérifiez les quatre côtés du meuble. Une cloison empêche tout voisinage.","job":"Costumière"},{"id":"p6","name":"Yves","rule":["and",["room","E"],["row",5]],"text":"Yves se trouvait dans la galerie, ligne 5.","lead":"Suivez la ligne indiquée uniquement à l’intérieur de cette pièce.","job":"Directeur"}],"mode":"libre","hill":4,"level":2,"decor":2,"soundscape":2,"chime":440,"chapter":["La loge numéro huit","Théâtre du belvédère","21 h 08","Le double contrat","Distribution du soir","Déplier le contrat","Léon, régisseur du théâtre, est mort avant le rappel. À la porte de la loge huit, deux distributions du même soir portent des signatures incompatibles.","« J’ai signé, oui. On m’a dit que c’était pour la paie », murmure Nora, la doublure. Agata n’a jamais vu ce contrat.","Les identités du plan sont celles de la troupe hors scène. Les rôles inscrits sur les affiches ne modifient aucune règle.","Léon avait gardé les deux versions de la distribution. {n} avait fait signer Nora au nom d’Agata pour encaisser le cachet de la vedette. Il a tué le régisseur venu réclamer le contrat. La zone de la victime permet de trancher entre les dernières positions de Mina. La seconde affiche est restée punaisée derrière le rideau."]}],CLASSIC=[{"id":"valbrume-003","version":1,"labels":{"A":"Tribune","B":"Nef","C":"Chœur","D":"Chapelle","E":"Porche","F":"Sacristie"},"rooms":["AABBCC","AABBCC","AADDCC","EEDDDD","EEFFFF","EEFFFF"],"objects":[{"id":"o0","kind":"orgue","cells":["C1"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["F5"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["A2","B2"],"occupiable":true},{"id":"o3","kind":"table","cells":["D2"],"occupiable":false},{"id":"o4","kind":"plante","cells":["F4"],"occupiable":false},{"id":"o5","kind":"étagère","cells":["A4"],"occupiable":false},{"id":"extra0","kind":"table","cells":["E1","E2"],"occupiable":false},{"id":"extra1","kind":"table","cells":["F1","F2"],"occupiable":false},{"id":"extra2","kind":"plante","cells":["E4"],"occupiable":false}],"suspects":[{"id":"p0","name":"Ada","text":"Ada priait dans la chapelle, sur la troisième ligne.","rule":["and",["room","D"],["row",3]]},{"id":"p1","name":"Félix","text":"Félix était assis sur la chaise.","rule":["on","chaise"]},{"id":"p2","name":"Gaël","text":"Gaël était sur le tapis.","rule":["on","tapis"]},{"id":"p3","name":"Lena","text":"Lena se tenait à côté de l’orgue.","rule":["beside","orgue"]},{"id":"p4","name":"Paul","text":"Paul était à côté de l’étagère.","rule":["beside","étagère"]}],"victim":"Maud","victimId":"p5"},{"id":"valbrume-004","version":1,"labels":{"A":"Reliure","B":"Réserve","C":"Atelier","D":"Bureau","E":"Vente","F":"Dépôt"},"rooms":["AABBBB","AABBCC","AADDCC","EEDDCC","EEDFFF","EEDFFF"],"objects":[{"id":"o0","kind":"presse","cells":["E4"],"occupiable":false},{"id":"o1","kind":"chaise","cells":["F2"],"occupiable":true},{"id":"o2","kind":"tapis","cells":["C1","D1"],"occupiable":true},{"id":"o3","kind":"table","cells":["F1"],"occupiable":false},{"id":"o4","kind":"plante","cells":["B6"],"occupiable":false},{"id":"o5","kind":"étagère","cells":["D5"],"occupiable":false},{"id":"extra0","kind":"étagère","cells":["A1"],"occupiable":false},{"id":"extra1","kind":"étagère","cells":["A2"],"occupiable":false},{"id":"extra2","kind":"caisse","cells":["E5"],"occupiable":false},{"id":"extra3","kind":"caisse","cells":["F6"],"occupiable":false}],"suspects":[{"id":"p0","name":"Berthe","text":"Berthe était sur le tapis.","rule":["on","tapis"]},{"id":"p1","name":"Côme","text":"Côme travaillait à côté de la presse.","rule":["beside","presse"]},{"id":"p2","name":"Elsa","text":"Elsa faisait son inventaire au dépôt.","rule":["room","F"]},{"id":"p3","name":"Jules","text":"Jules se tenait à côté de la plante.","rule":["beside","plante"]},{"id":"p4","name":"Yan","text":"Yan était assis sur la chaise.","rule":["on","chaise"]}],"victim":"Otto","victimId":"p5"},{"id":"valbrume-005","version":1,"labels":{"A":"Plans","B":"Fonds","C":"Index","D":"Cabinet","E":"Salle bleue","F":"Greffe"},"rooms":["AAABBB","AAABBB","AACCDD","EECCDD","EEEFFD","EEEFFD"],"objects":[{"id":"o0","kind":"coffre","cells":["B4"],"occupiable":false},{"id":"o2","kind":"tapis","cells":["A1","B1"],"occupiable":true},{"id":"o3","kind":"table","cells":["B2"],"occupiable":false},{"id":"o5","kind":"étagère","cells":["A4"],"occupiable":false},{"id":"extra0","kind":"étagère","cells":["A3"],"occupiable":false},{"id":"extra1","kind":"étagère","cells":["B3"],"occupiable":false},{"id":"extra2","kind":"étagère","cells":["D1"],"occupiable":false},{"id":"extra3","kind":"étagère","cells":["C1"],"occupiable":false},{"id":"extra4","kind":"table","cells":["A5","A6"],"occupiable":false}],"suspects":[{"id":"p0","name":"Agathe","text":"Agathe se trouvait sur le tapis.","rule":["on","tapis"]},{"id":"p1","name":"Basile","text":"Basile était dans le cabinet, ligne 4.","rule":["and",["room","D"],["row",4]]},{"id":"p2","name":"Diane","text":"Diane était dans la salle Index, ligne 3.","rule":["and",["room","C"],["row",3]]},{"id":"p3","name":"Hugo","text":"Hugo était dans la salle des plans, ligne 2.","rule":["and",["room","A"],["row",2]]},{"id":"p4","name":"Zoé","text":"Zoé se tenait à côté du coffre.","rule":["beside","coffre"]}],"victim":"Louis","victimId":"p5"}];
                                   
           
                    
                             
                   
                        
function engine(d) {
  if(d.rooms.length!==d.suspects.length+1||!d.victimId||d.rooms.some(r=>r.length!==d.rooms.length))throw Error("Plan incohérent");
  const n = d.rooms.length,
    cols = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".slice(0, n),
    cells = Array.from(
      { length: n * n },
      (_, i) => cols[i % n] + (1 + Math.floor(i / n)),
    );
  const row = (c) => Number(c.slice(1)),
    room = (c) => d.rooms[row(c) - 1][cols.indexOf(c[0])],
    obj = (c) => d.objects.find((o) => o.cells.includes(c));
  const open = (c) => cells.includes(c) && obj(c)?.occupiable !== false;
  const near = (a, b) =>
    room(a) == room(b) &&
    Math.abs(row(a) - row(b)) +
      Math.abs(cols.indexOf(a[0]) - cols.indexOf(b[0])) ===
      1;
  function match(c        , r      )          {
    if (!r) return true;
    switch (r[0]) {
      case "and":
        return match(c, r[1]) && match(c, r[2]);
      case "room":
        return room(c) == r[1];
      case "row":
        return row(c) == r[1];
      case "on":
        return open(c) && obj(c)?.kind == r[1];
      case "beside":
        return d.objects.some(
          (o) =>
            o.kind == r[1] &&
            !o.cells.includes(c) &&
            o.cells.some((b) => near(b, c)),
        );
      default:
        throw Error("Opérateur inconnu");
    }
  }
  const people = [
    ...d.suspects,
    {
      id: d.victimId,
      name: d.victim,
      text: "Victime. Un seul suspect partageait sa pièce au moment du crime.",
    },
  ];
  const domains = people.map((p) =>
    cells.filter((c) => open(c) && match(c, p.rule)),
  );
  const conflict = (p           , i, c) =>
    p.findIndex((b, j) => b && i !== j && (row(c) == row(b) || b[0] == c[0]));
  const legal = (p           ) =>
    p.length === n &&
    p.every((c, i) => c === null || (open(c) && conflict(p, i, c) < 0));
  const duo = (p           ) =>
    p
      .map((c, i) =>
        c && i < n - 1 && p[n - 1] && room(c) == room(p[n - 1]) ? i : -1,
      )
      .filter((i) => i >= 0);
  const valid = (p           ) =>
    legal(p) &&
    p.every((c, i) => domains[i].includes(c)) &&
    duo(p).length === 1;
  const options = (p, i) => domains[i].filter((c) => conflict(p, i, c) < 0);
  function solve(start            = people.map(() => null), limit = Infinity) {
    let out              = [];
    function walk(p           ) {
      if (
        out.length >= limit ||
        !legal(p) ||
        p.some((c, i) => c && !domains[i].includes(c)) ||
        duo(p).length > 1
      )
        return;
      if (p.every(Boolean)) {
        if (valid(p)) out.push(p);
        return;
      }
      let i = p
        .map((_, j) => j)
        .filter((j) => !p[j])
        .sort((a, b) => options(p, a).length - options(p, b).length)[0];
      for (let c of options(p, i)) {
        let q = p.slice();
        q[i] = c;
        walk(q);
      }
    }
    walk(start);
    return out;
  }
  let route15;
  function step(p           , preferred = -1) {
    if (!solve(p, 1).length) {
      let q = p.map(() => null);
      for (let [i, c] of p.entries())
        if (c) {
          q[i] = c;
          if (!solve(q, 1).length) return { bad: i };
        }
    }
    if(d.black){
      route15??=deductions15(domains,room,people);
      return route15.find(q=>!p[q.i])||{}
    }
    let i = people
      .map((_, j) => j)
      .filter((j) => !p[j] && options(p, j).length === 1)
      .sort((a, b) => Number(b === preferred) - Number(a === preferred))[0];
    if (i === undefined) {
      // A testimony may reserve an axis even before its owner is placed.
      if(p[n-1]||p.filter(x=>!x).length>2){
        for(let j=0;j<n-1;j++) if(!p[j]){
          const choices=options(p,j);
          for(const axis of [0,1]) if(choices.length&&choices.every(x=>x[axis]===choices[0][axis])){
            const v=choices[0][axis];
            for(let h=0;h<n-1;h++) if(!p[h]&&h!==j){
              const left=options(p,h).filter(x=>x[axis]!==v);
              if(left.length===1)return {i:h,c:left[0],reserve:{j,axis,v,choices},why:[people[j].name+" occupe forcément la "+(axis?"ligne ":"colonne ")+v+" ("+choices.join(" ou ")+"). Parmi les cases encore libres de "+people[h].name+", une seule évite cet axe"]};
            }
          }
        }
      }
      const remaining = p.map((c, k) => (!c ? k : -1)).filter((k) => k >= 0);
      if (remaining.length !== 2 || remaining[1] !== n - 1) return {};
      const k = remaining[0],
        cases = options(p, k),
        ok = [],
        why = [];
      for (const x of cases) {
        const q = p.slice();
        q[k] = x;
        const y = options(q, n - 1)[0];
        if (!y) {
          why.push(x + " laisserait la victime sur un obstacle");
          continue;
        }
        q[n - 1] = y;
        const companions = duo(q).length;
        if (companions === 1) ok.push(x);
        else
          why.push(
            "En " +
              x +
              ", " +
              people[k].name +
              " laisserait " +
              d.victim +
              " en " +
              y +
              " (" +
              d.labels[room(y)] +
              "), avec " +
              companions +
              " suspect(s). Il en faut exactement un",
          );
      }
      if (ok.length === 1) return { i: k, c: ok[0], why, duo: true };
      return {};
    }
    let c = options(p, i)[0],
      why = domains[i]
        .filter((b) => b !== c)
        .map((b) => {
          let j = conflict(p, i, b);
          return (
            b +
            " partage la " +
            (b[0] == p[j][0] ? "colonne" : "ligne") +
            " de " +
            people[j].name
          );
        });
    return { i, c, why };
  }
  return {
    cells,
    people,
    room,
    row,
    near,
    obj,
    open,
    domains,
    legal,
    valid,
    conflict,
    duo,
    solve,
    step,
    options,
  };
}
// Propagation locale, sans appel au solveur. Un lot contient les retraits qui justifient une pose.
function deductions15(domains,room,people){
 const ds=domains.map(q=>q.slice()), placed=new Set(), path=[], who=i=>people[i].name;
 const text=xs=>xs.join(', '),collide=(x,y)=>x[0]===y[0]||x[1]===y[1];
 let batch=[];
 function cut(i,after,kind,group,axis,why){
  const before=ds[i],out=before.filter(c=>!after.includes(c));
  if(!out.length)return false;
  if(!after.length)throw Error('Domaine vide');
  batch.push({i,before,after,out,kind,group,axis,why,choices:group.map(j=>ds[j])});
  ds[i]=after;return true
 }
 function* groups(xs,m,h=[]){
  if(!m){yield h;return}
  for(let j=0;j<=xs.length-m;j++)yield*groups(xs.slice(j+1),m-1,h.concat(xs[j]))
 }
 function axes(g,a){return [...new Set(g.flatMap(j=>ds[j].map(c=>c[a])))].sort()}
 function strike(g,a){
  const u=axes(g,a),word=a?'ligne':'colonne',names=text(g.map(who)),details=g.map(j=>who(j)+' ('+text(ds[j])+')').join(' · ');
  let changed=false;
  for(let i=0;i<9;i++)if(!g.includes(i)&&!placed.has(i)){
   let done=cut(i,ds[i].filter(x=>!u.includes(x[a])),'axes',g,a,details+'. '+(g.length===1?names+' réserve la '+word+' ':g.length+' personnes se partagent exactement '+g.length+' '+word+'s, donc elles les réservent toutes. Axes concernés — ')+text(u)+'.');
   if(done&&i!==8)changed=true
  }
  return changed
 }
 function invalid(v,j=-1,c=''){
  const group=[],locked=[];
  for(let h=0;h<8;h++){
   const choices=h===j?[c]:ds[h].filter(x=>!collide(x,v)&&(!c||!collide(x,c)));
   if(!choices.length)return 'aucune case pour '+who(h);
   if(choices.some(x=>room(x)===room(v)))group.push(h);
   if(choices.every(x=>room(x)===room(v)))locked.push(h)
  }
  return !group.length?'victime isolée':locked.length>1?'au moins deux suspects dans sa pièce':''
 }
 // Début éditorial validé uniquement si la paire est déjà présente.
 for(const a of [0,1])if(axes([0],a).length===2&&axes([1],a).length===2&&axes([0,1],a).length===2)strike([0,1],a);
 while(placed.size<9){
  let j=ds.findIndex((q,i)=>!placed.has(i)&&q.length===1);
  if(j>=0){
   const c=ds[j][0];placed.add(j);
   const focus=path.flatMap(q=>q.cuts).concat(batch).filter(s=>s.i===j);
   path.push({i:j,c,cuts:batch,focus,why:focus.map(s=>s.why+' '+who(s.i)+' perd '+text(s.out)),duo:batch.some(q=>q.kind==='zone')});
   batch=[];
   for(let i=0;i<9;i++)if(i!==j)cut(i,ds[i].filter(x=>!collide(x,c)),'pose',[j],null,who(j)+' en '+c+' occupe sa ligne et sa colonne.')
   continue
  }
  let change=false;
  for(let size=1;size<=3&&!change;size++)for(let a of [0,1]){
   const small=ds.map((_,i)=>i).filter(i=>i<8&&!placed.has(i)&&axes([i],a).length<=size);
   for(const g of groups(small,size)){
    if(axes(g,a).length!==size||size>1&&g.some(j=>axes(g.filter(h=>h!==j),a).length<size))continue;
    if(strike(g,a))change=true
   }
  }
  if(change)continue;
  for(const v of ds[8]){
   let fail=invalid(v);
   if(fail){cut(8,ds[8].filter(x=>x!==v),'zone',[],null,'En '+v+', après retrait des deux axes — '+fail+'. Il faut exactement un suspect avec la victime.');change=true}
  }
  if(change)continue;
  for(let a of [0,1])if(axes([8],a).length===1&&strike([8],a))change=true;
  if(change)continue;
  for(let h=0;h<8;h++)if(!placed.has(h))for(const x of ds[h]){
   const vs=ds[8].filter(v=>!collide(v,x)),fails=vs.map(v=>invalid(v,h,x));
   if(fails.every(Boolean)){
    cut(h,ds[h].filter(b=>b!==x),'zone',[],null,'Avec '+who(h)+' en '+x+', '+(vs.length?'positions restantes de la victime — '+vs.map((v,l)=>v+' ('+fails[l]+')').join(', '):'aucune case pour la victime')+'.');change=true
   }
  }
  if(!change)throw Error('Chaîne incomplète')
 }
 return path
}

function seal15(){
 return '<i class="seal15" aria-hidden="true"><svg viewBox="0 0 52 52"><path fill="#442451" stroke="#ad7cbe" d="M25 2L33 5 41 6 46 14 49 24 48 34 41 43 31 48 21 49 11 45 4 38 3 28 4 18 10 8Z"/><circle cx="26" cy="26" r="18" stroke="#daa7e3" stroke-width="1.5" fill="#301536"/><path d="M11 26Q26 10 41 26Q26 42 11 26Z" fill="none" stroke="#ffdc97" stroke-width="2"/><circle cx="26" cy="26" r="5" fill="#ffdc97"/></svg></i>'
}
function prize15(i,lock){
 let art=['<circle cx="36" cy="30" r="20" fill="#385761" stroke-width="6"/><path d="M51 46L70 63" stroke-width="9"/><path d="M24 29Q27 18 37 18" fill="none"/>',
 '<rect x="19" y="12" width="52" height="52" rx="3" fill="#211c24"/>'+rep(16,j=>'<rect x="'+(21+12*(j%4))+'" y="'+(14+12*Math.floor(j/4))+'" width="12" height="12" fill="'+((j+Math.floor(j/4))%2?'#eec37e':'#241826')+'" stroke="none"/>'),
 '<circle cx="45" cy="11" r="7" fill="none"/><circle cx="45" cy="42" r="25" fill="#f3e8c2" stroke-width="5"/><circle cx="45" cy="42" r="21" fill="none" stroke="#694220" stroke-dasharray="1 4"/><path d="M45 24V42L57 49" stroke="#261b2b" stroke-width="3" fill="none"/>',
 '<path d="M39 31L10 9 16 32 30 43 38 46 30 64 58 64 52 46 70 35 81 9 51 30Q54 15 38 18L32 25 40 24Z" fill="#b4723d"/><path d="M19 22L37 39M71 23L51 39M40 43L46 55 51 43" fill="none"/>'][i-19];
 return '<i class="prize mapIcon '+(lock?'locked':'')+'"><svg viewBox="0 0 90 76" aria-hidden="true"><g stroke="#ffda8d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+art+'</g></svg></i>'
}
function remember15(){
 if(home||S?.phase!=='play'||S.id!==D.id)return;
 const box=root.querySelector('.viewport');if(!box)return;
 if(zoomed)S.zoom15=[box.scrollLeft,box.scrollTop].map(x=>Math.max(0,Math.round(x)));
 else delete S.zoom15
}
function restoreZoom15(){
 const xy=S.zoom15;
 zoomed=Array.isArray(xy)&&xy.length===2&&xy.every(n=>Number.isInteger(n)&&n>=0&&n<1000);
 if(zoomed){
  const session=S;
  requestAnimationFrame(()=>{if(!home&&zoomed&&S===session)root.querySelector('.viewport')?.scrollTo(...xy)})
 }
}
let timer15;
function spot15(r){
 if(!Object.hasOwn(D.labels,r))return;
 let nodes=[...root.querySelectorAll('.grid .cell')];
 const clear=()=>nodes.forEach(n=>n.classList.remove('spot15','edgeL','edgeR','edgeT','edgeB'));
 clearTimeout(timer15);clear();
 const cells=E.cells.filter(c=>E.room(c)===r);
 for(const c of cells){
  let j=E.cells.indexOf(c),el=nodes[j];el.classList.add('spot15');
  const x=c.charCodeAt(0)-65,y=+c[1]-1;
  for(let [a,b,t] of [[x-1,y,'L'],[x+1,y,'R'],[x,y-1,'T'],[x,y+1,'B']])
   if(D.rooms[b]?.[a]!==r)el.classList.add('edge'+t)
 }
 if(zoomed){
  const box=root.querySelector('.viewport'),rect=box.getBoundingClientRect(),to=nodes[E.cells.indexOf(cells[0])].getBoundingClientRect();
  box.scrollBy(to.left-rect.left-35,to.top-rect.top-35)
 }
 const label=document.getElementById('at96');
 if(label)label.textContent=D.labels[r]+' · '+cells.join(', ');
 timer15=setTimeout(()=>{clear();if(label&&label.isConnected)updateInfo()},3000)
}
let explanation15={};
function hint15(level,index){
 const p=current().p,q=E.step(p);
 if(q.i==null)return;
 const key=S.run+'|'+p.join('/'),list=q.cuts.filter(s=>!p[s.i]&&(s.i!==8||s.kind==='zone'||q.i===8)&&(s.kind!=='pose'||s.i===q.i));
 if(!list.length)list.push(...q.focus);
 let j=index??(explanation15.key===key?explanation15.j:0);
 j=Math.min(list.length,Math.max(0,j));explanation15={key,j};
 const s=list[j],i=s?s.i:q.i, id='noir-'+p.join('/')+'-'+j+'-'+level;
 if(!S.hints.includes(id)){S.hints.push(id);reveal(['','orientation','reason','cell'][level])}
 let body='<p><small>Étape '+(j+1)+' sur '+(list.length+1)+' · '+(s?'Élimination':'Placement')+'</small></p>';
 if(s){
  const group=s.group.map(h=>names[h]),which=s.kind==='zone'?'Vérifiez qui peut encore partager la pièce de la victime.':s.kind==='pose'?'Suivez la croix de '+group[0]+'.':'Comparez les '+(s.axis?'lignes':'colonnes')+' possibles pour '+group.join(' et ')+'.';
  body+='<p>'+which+' Relisez la déposition de '+names[i]+'.</p>';
  if(level>1){
   const flags=new Set([...s.before,...s.choices.flat()]);
   body+='<div class="scheme15" role="img" aria-label="Cases à comparer, '+[...flags].join(', ')+'">'+E.cells.map(c=>'<span class="'+(s.before.includes(c)?'consider':flags.has(c)?'source':'')+'">'+(flags.has(c)?c:'')+'</span>').join('')+'</div>';
   body+=s.group.map((g,h)=>'<p>'+names[g]+' · '+s.choices[h].join(', ')+'</p>').join('')+'<p>'+names[i]+' · '+s.before.join(', ')+'</p>'
  }
  if(level===3)body+='<p>'+s.why+'</p><p><b>'+names[i]+'</b> · Écartez '+s.out.join(', ')+'.<br>Reste · '+s.after.join(', ')+'.</p>'+primary('review15:'+(j+1),'Déduction suivante')
 }else{
  body+='<p>Recoupez les exclusions pour '+names[i]+'. Une seule case reste admissible.</p>';
  if(level>1)body+='<p>Cases de départ · '+E.domains[i].join(', ')+'.</p>'+q.focus.map(z=>'<p>'+z.why+' Retrait · '+z.out.join(', ')+'</p>').join('');
  if(level===3)body+='<p>'+names[i]+' peut être placé en '+q.c+'.</p>'+wide('show:'+i,'Montrer la case')+primary('apply:'+i,'Placer '+names[i])
 }
 if(level<3)body+=primary('hint:'+(level+1),level===1?'Comparer les cases':'Expliquer');
 if(j)body+=wide('review15:'+(j-1),'Étape précédente');
 panel('Aide '+level+' / 3',body+wide('close','Retour au plan')+'<small>Les notes personnelles restent intactes et ne servent pas de preuve.</small>')
}

function lex14(s){
 return s.replace(/\bcoffres?\b(?!-fort)/gi,(v,i)=>/salle des $/i.test(s.slice(0,i))?v:v+(/s$/i.test(v)?'-forts':'-fort'))
}
for(const d of [...CAT,...CLASSIC,...PRIOR]){
 for(const p of d.suspects)for(const k of ['text','lead'])if(p[k])p[k]=lex14(p[k]);
 if(d.chapter)d.chapter=d.chapter.map(lex14)
}
function codes14(list){
 const fold=x=>x.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase(),a=list.map(n=>[...n.replace(/[^\p{L}]/gu,'')]),used=new Set();
 return a.map((n,i)=>{
  const group=a.filter(q=>fold(q[0])===fold(n[0]));
  let v=n[0];
  if(group.length>1){
   const key=n.find((c,j)=>j&&group.every(q=>q===n||fold(q[j]||'')!==fold(c))&&!used.has(fold(v+c)));
   v+=key||String(i+1)
  }
  while(used.has(fold(v)))v+='·';
  used.add(fold(v));return v
 })
}
function showNotes14(){
 panel('Annotations',E.cells.filter(c=>current().notes[c]).sort((a,b)=>(b===lastCell)-(a===lastCell)).map(c=>'<p>'+describe(c)+'</p>').join('')||'<p>Utilisez Crayon ou Exclure sur le plan.</p>')
}
function safe14(o,legend){
 const c=o.cells[0],x=c.charCodeAt(0)-65,y=+c[1]-1;
 return '<span class="prop safe14 '+(legend?'sample':'')+'" aria-hidden="true" style="background:none;'+(legend?'':'left:'+((x+.067)*100/N)+'%;top:'+((y+.067)*100/N)+'%;height:'+86.6/N+'%;')+'"><svg viewBox="0 0 52 52" width="100%" height="100%"><rect x="3" y="4" width="46" height="45" rx="6" fill="#435762" stroke="#101f2a" stroke-width="4"/><rect x="8" y="9" width="36" height="34" rx="3" fill="#233544" stroke="#bed2ce" stroke-width="2"/><path d="M7 13v8m0 11v8M40 20v12" stroke="#fdce7c" stroke-width="5"/><circle cx="23" cy="26" r="11" fill="#0b1c29" stroke="#e8b964" stroke-width="4"/><path d="M23 16v20M13 26h20" stroke="#f8dfa2" stroke-width="3"/><circle cx="23" cy="26" r="4" fill="#fff5cf"/></svg></span>'
}
function prize14(i,lock){
 return '<i class="prize mapIcon '+(lock?'locked':'')+'"><svg viewBox="0 0 90 76" aria-hidden="true"><circle cx="45" cy="38" r="34" fill="#12323b" stroke="#c69455" stroke-width="2"/><g stroke="#ffe0a2" stroke-linejoin="round" stroke-width="2" fill="#a55329">'+(i===17?'<g transform="rotate(-32 45 38)"><path d="M21 21h41l5 8H31l-4 18h37v9H21Z"/><path d="M49 29h9v12h-9zM22 51h42" fill="#dc9560"/><circle cx="25" cy="26" r="5" fill="#113543"/></g>':'<circle cx="45" cy="16" r="8" fill="none"/><path d="M26 27l19-11 19 11-6 28 5 6H27l5-6Z" fill="#295d57"/><path d="M32 30h26l-4 23H36Z" fill="#dc843a"/><path d="M45 31q-15 20 0 20t0-20" fill="#ffef9d"/>')+'</g></svg></i>'
}
const anchors14=new WeakMap();
function plaques14(p,notes,axes,still){
 const L=N*60,rail=[],taken=new Set(p),cache=still?{}:anchors14.get(D)||{};
 if(!still)anchors14.set(D,cache);
 let svg='';
 for(const [r,name] of Object.entries(D.labels)){
  const w=Math.min(170,Math.max(46,name.length*(N>=8?10:9)+9)),valid=x=>x&&x.cells.every(c=>!taken.has(c)&&!notes[c]&&!E.obj(c)&&(still||!crossed(axes,c)));
  let spot=cache[r];
  if(!valid(spot)){
   spot=null;
   for(const c of E.cells){
    if(E.room(c)!==r)continue;
    let a=c.charCodeAt(0)-65,y=+c[1]-1,len=Math.ceil((w+7)/60);
    if(a+len>N)continue;
    let cells=Array.from({length:len},(_,j)=>String.fromCharCode(65+a+j)+c[1]);
    if(cells.every(t=>E.room(t)===r)&&valid({cells})){spot={x:60*a+30*len,y:60*y+29,cells};break}
   }
   cache[r]=spot
  }
  if(!spot){rail.push([r,E.cells.find(c=>E.room(c)===r)+' · '+name]);continue}
  svg+='<g class="nameplate" transform="translate('+spot.x+' '+spot.y+')"><rect x="'+(-w/2)+'" y="-13" width="'+w+'" height="26" rx="5" fill="#112735" stroke="#ffe3a3" stroke-width="1.5"/><text y="6" text-anchor="middle" fill="#fff2d6" font-family="Georgia,serif" font-size="'+(N>=8?22:18)+'" font-weight="bold" textLength="'+(w-8)+'" lengthAdjust="spacingAndGlyphs">'+name+'</text></g>'
 }
 return ['<svg class="plaques14" viewBox="0 0 '+L+' '+L+'" aria-hidden="true">'+svg+'</svg>',rail.length?'<div class="rail14">'+rail.map(([r,s])=>still?'<span>'+s+'</span>':btn('spot15:'+r,s,'locator15','aria-label="Localiser '+s+'"')).join('')+'</div>':'']
}

const portraits99={
 "atelier-pluie-001/Alma": [
  "base",
  0
 ],
 "atelier-pluie-001/Luc": [
  "base",
  1
 ],
 "atelier-pluie-001/Rose": [
  "base",
  2
 ],
 "atelier-pluie-001/Idris": [
  "base",
  3
 ],
 "atelier-pluie-001/Nina": [
  "base",
  4
 ],
 "atelier-pluie-001/Gabriel": [
  "base",
  5
 ],
 "valbrume-002/Éloi": [
  "base",
  6
 ],
 "valbrume-002/Jade": [
  "base",
  7
 ],
 "valbrume-002/Milo": [
  "base",
  8
 ],
 "valbrume-002/Nora": [
  "base",
  9
 ],
 "valbrume-002/Sami": [
  "base",
  10
 ],
 "valbrume-002/Iris": [
  "base",
  11
 ],
 "valbrume-003/Ada": [
  "base",
  12
 ],
 "valbrume-003/Félix": [
  "base",
  13
 ],
 "valbrume-003/Gaël": [
  "base",
  14
 ],
 "valbrume-003/Lena": [
  "base",
  15
 ],
 "valbrume-003/Paul": [
  "base",
  16
 ],
 "valbrume-003/Inès": [
  "extra",
  0
 ],
 "valbrume-003/Maud": [
  "base",
  17
 ],
 "valbrume-004/Berthe": [
  "base",
  18
 ],
 "valbrume-004/Côme": [
  "base",
  19
 ],
 "valbrume-004/Elsa": [
  "base",
  20
 ],
 "valbrume-004/Jules": [
  "base",
  21
 ],
 "valbrume-004/Yan": [
  "base",
  22
 ],
 "valbrume-004/Irma": [
  "extra",
  1
 ],
 "valbrume-004/Léon": [
  "extra",
  2
 ],
 "valbrume-004/Otto": [
  "base",
  23
 ],
 "valbrume-005/Agathe": [
  "base",
  24
 ],
 "valbrume-005/Basile": [
  "base",
  25
 ],
 "valbrume-005/Diane": [
  "base",
  26
 ],
 "valbrume-005/Hugo": [
  "base",
  27
 ],
 "valbrume-005/Zoé": [
  "base",
  28
 ],
 "valbrume-005/Awa": [
  "extra",
  3
 ],
 "valbrume-005/Émile": [
  "extra",
  4
 ],
 "valbrume-005/Jun": [
  "extra",
  5
 ],
 "valbrume-005/Louis": [
  "base",
  29
 ],
 "valbrume-006/Axel": [
  "locals",
  0
 ],
 "valbrume-006/Bill": [
  "locals",
  1
 ],
 "valbrume-006/Elsa": [
  "locals",
  2
 ],
 "valbrume-006/Sam": [
  "locals",
  3
 ],
 "valbrume-006/Yann": [
  "locals",
  4
 ],
 "valbrume-006/Tom": [
  "locals",
  5
 ],
 "valbrume-007/Aude": [
  "locals",
  6
 ],
 "valbrume-007/Brice": [
  "locals",
  7
 ],
 "valbrume-007/Fred": [
  "locals",
  8
 ],
 "valbrume-007/Lisa": [
  "locals",
  9
 ],
 "valbrume-007/Rémi": [
  "locals",
  10
 ],
 "valbrume-007/Véra": [
  "locals",
  11
 ],
 "valbrume-008/Boris": [
  "locals",
  12
 ],
 "valbrume-008/Ève": [
  "locals",
  13
 ],
 "valbrume-008/Guy": [
  "locals",
  14
 ],
 "valbrume-008/Jade": [
  "locals",
  15
 ],
 "valbrume-008/Oscar": [
  "locals",
  16
 ],
 "valbrume-008/Ruth": [
  "locals",
  17
 ],
 "valbrume-009/Anne": [
  "locals",
  18
 ],
 "valbrume-009/Flo": [
  "locals",
  19
 ],
 "valbrume-009/Ivan": [
  "locals",
  20
 ],
 "valbrume-009/Lucie": [
  "locals",
  21
 ],
 "valbrume-009/Marc": [
  "locals",
  22
 ],
 "valbrume-009/Noé": [
  "locals",
  23
 ],
 "valbrume-010/Gina": [
  "locals",
  24
 ],
 "valbrume-010/Jo": [
  "locals",
  25
 ],
 "valbrume-010/Kim": [
  "locals",
  26
 ],
 "valbrume-010/Lou": [
  "locals",
  27
 ],
 "valbrume-010/Max": [
  "locals",
  28
 ],
 "valbrume-010/Yves": [
  "locals",
  29
 ],
 "valbrume-011/Arno": [
  "locals",
  30
 ],
 "valbrume-011/Bea": [
  "locals",
  31
 ],
 "valbrume-011/Chloé": [
  "locals",
  32
 ],
 "valbrume-011/Éric": [
  "locals",
  33
 ],
 "valbrume-011/Liv": [
  "locals",
  34
 ],
 "valbrume-011/Polo": [
  "locals",
  35
 ],
 "valbrume-012/Dora": [
  "locals",
  36
 ],
 "valbrume-012/Enzo": [
  "locals",
  37
 ],
 "valbrume-012/Fanny": [
  "locals",
  38
 ],
 "valbrume-012/Léon": [
  "locals",
  39
 ],
 "valbrume-012/Rita": [
  "locals",
  40
 ],
 "valbrume-012/Vic": [
  "locals",
  41
 ],
 "douane-001/Flore": [
  "port",
  0
 ],
 "douane-001/Abel": [
  "port",
  1
 ],
 "douane-001/Nina": [
  "port",
  2
 ],
 "douane-001/Oscar": [
  "port",
  3
 ],
 "douane-001/Mei": [
  "port",
  4
 ],
 "douane-001/Rudy": [
  "port",
  5
 ],
 "douane-001/Tara": [
  "port",
  6
 ],
 "douane-001/Gus": [
  "port",
  7
 ],
 "douane-001/Nils": [
  "port",
  8
 ],
 "libre-01/Félix": [
  "libre",
  0
 ],
 "libre-01/Iris": [
  "libre",
  1
 ],
 "libre-01/Lise": [
  "libre",
  2
 ],
 "libre-01/Luc": [
  "libre",
  3
 ],
 "libre-01/Marc": [
  "libre",
  4
 ],
 "libre-01/Nora": [
  "libre",
  5
 ],
 "libre-02/Maël": [
  "libre",
  6
 ],
 "libre-02/Sara": [
  "libre",
  7
 ],
 "libre-02/Nina": [
  "libre",
  8
 ],
 "libre-02/Jean": [
  "libre",
  9
 ],
 "libre-02/Hugo": [
  "libre",
  10
 ],
 "libre-02/Olga": [
  "libre",
  11
 ],
 "libre-03/Mina": [
  "libre",
  12
 ],
 "libre-03/Paul": [
  "libre",
  13
 ],
 "libre-03/René": [
  "libre",
  14
 ],
 "libre-03/Inès": [
  "libre",
  15
 ],
 "libre-03/Léon": [
  "libre",
  16
 ],
 "libre-03/Gina": [
  "libre",
  17
 ],
 "libre-04/Anna": [
  "libre",
  18
 ],
 "libre-04/Nils": [
  "libre",
  19
 ],
 "libre-04/Yara": [
  "libre",
  20
 ],
 "libre-04/Éric": [
  "libre",
  21
 ],
 "libre-04/Rosa": [
  "libre",
  22
 ],
 "libre-04/Gaël": [
  "libre",
  23
 ],
 "libre-04/Tom": [
  "libre",
  24
 ],
 "libre-05/Ida": [
  "libre",
  25
 ],
 "libre-05/Joël": [
  "libre",
  26
 ],
 "libre-05/Jade": [
  "libre",
  27
 ],
 "libre-05/Zoé": [
  "libre",
  28
 ],
 "libre-05/Malo": [
  "libre",
  29
 ],
 "libre-05/Yvan": [
  "libre",
  30
 ],
 "libre-05/Rose": [
  "libre",
  31
 ],
 "libre-06/Maud": [
  "libre",
  32
 ],
 "libre-06/Hugo": [
  "libre",
  33
 ],
 "libre-06/Léo": [
  "libre",
  34
 ],
 "libre-06/Lucie": [
  "libre",
  35
 ],
 "libre-06/Jade": [
  "libre",
  36
 ],
 "libre-06/Sami": [
  "libre",
  37
 ],
 "libre-06/Anna": [
  "libre",
  38
 ],
 "libre-06/Denis": [
  "libre",
  39
 ],
 "libre-07/Théo": [
  "libre",
  40
 ],
 "libre-07/Éva": [
  "libre",
  41
 ],
 "libre-07/Lila": [
  "libre",
  42
 ],
 "libre-07/Tom": [
  "libre",
  43
 ],
 "libre-07/Alice": [
  "libre",
  44
 ],
 "libre-07/Jules": [
  "libre",
  45
 ],
 "libre-07/Paul": [
  "libre",
  46
 ],
 "libre-07/Nina": [
  "libre",
  47
 ],
 "libre-07/Omer": [
  "libre",
  48
 ],
 "marees-01/Abel": [
  "marees",
  0
 ],
 "marees-01/Alma": [
  "marees",
  1
 ],
 "marees-01/Noé": [
  "marees",
  2
 ],
 "marees-01/Alix": [
  "marees",
  3
 ],
 "marees-01/Irène": [
  "marees",
  4
 ],
 "marees-01/Léon": [
  "marees",
  5
 ],
 "marees-01/Henri": [
  "marees",
  6
 ],
 "marees-02/Élie": [
  "marees",
  7
 ],
 "marees-02/Jean": [
  "marees",
  8
 ],
 "marees-02/Mina": [
  "marees",
  9
 ],
 "marees-02/Luce": [
  "marees",
  10
 ],
 "marees-02/Idris": [
  "marees",
  11
 ],
 "marees-02/Olga": [
  "marees",
  12
 ],
 "marees-02/Nino": [
  "marees",
  13
 ],
 "marees-02/Claire": [
  "marees",
  14
 ],
 "marees-03/Berthe": [
  "marees",
  15
 ],
 "marees-03/Émile": [
  "marees",
  16
 ],
 "marees-03/Salomé": [
  "marees",
  17
 ],
 "marees-03/Alain": [
  "marees",
  18
 ],
 "marees-03/Clara": [
  "marees",
  19
 ],
 "marees-03/Édith": [
  "marees",
  20
 ],
 "marees-03/Louis": [
  "marees",
  21
 ],
 "marees-03/Léna": [
  "marees",
  22
 ],
 "marees-03/Victor": [
  "marees",
  23
 ],
 "pli-comptoir/Eve": [
  "pli",
  0
 ],
 "pli-comptoir/Malo": [
  "pli",
  1
 ],
 "pli-comptoir/Léon": [
  "pli",
  2
 ],
 "pli-comptoir/Sara": [
  "pli",
  3
 ],
 "pli-comptoir/Rémi": [
  "pli",
  4
 ],
 "pli-comptoir/Rose": [
  "pli",
  5
 ],
 "pli-verriere/Réda": [
  "pli",
  6
 ],
 "pli-verriere/Jean": [
  "pli",
  7
 ],
 "pli-verriere/Lina": [
  "pli",
  8
 ],
 "pli-verriere/Paul": [
  "pli",
  9
 ],
 "pli-verriere/Ada": [
  "pli",
  10
 ],
 "pli-verriere/Iris": [
  "pli",
  11
 ],
 "pli-verriere/Hugo": [
  "pli",
  12
 ],
 "pli-cabine/Nour": [
  "pli",
  13
 ],
 "pli-cabine/Joël": [
  "pli",
  14
 ],
 "pli-cabine/Élise": [
  "pli",
  15
 ],
 "pli-cabine/Marc": [
  "pli",
  16
 ],
 "pli-cabine/Tess": [
  "pli",
  17
 ],
 "pli-cabine/Abel": [
  "pli",
  18
 ],
 "pli-casiers/Zoé": [
  "pli",
  19
 ],
 "pli-casiers/Sami": [
  "pli",
  20
 ],
 "pli-casiers/Anna": [
  "pli",
  21
 ],
 "pli-casiers/Léo": [
  "pli",
  22
 ],
 "pli-casiers/Éric": [
  "pli",
  23
 ],
 "pli-casiers/Lia": [
  "pli",
  24
 ],
 "pli-casiers/Maud": [
  "pli",
  25
 ],
 "pli-voiles/Luis": [
  "pli",
  26
 ],
 "pli-voiles/Côme": [
  "pli",
  27
 ],
 "pli-voiles/Inès": [
  "pli",
  28
 ],
 "pli-voiles/Axel": [
  "pli",
  29
 ],
 "pli-voiles/Nina": [
  "pli",
  30
 ],
 "pli-voiles/Édith": [
  "pli",
  31
 ],
 "pli-voiles/Joël": [
  "pli",
  32
 ],
 "pli-voiles/Félix": [
  "pli",
  33
 ],
 "pli-cafe/Léa": [
  "pli",
  34
 ],
 "pli-cafe/Emil": [
  "pli",
  35
 ],
 "pli-cafe/Romy": [
  "pli",
  36
 ],
 "pli-cafe/Tao": [
  "pli",
  37
 ],
 "pli-cafe/Lise": [
  "pli",
  38
 ],
 "pli-cafe/Cléo": [
  "pli",
  39
 ],
 "pli-poste/Luc": [
  "pli",
  40
 ],
 "pli-poste/Jade": [
  "pli",
  41
 ],
 "pli-poste/Pierre": [
  "pli",
  42
 ],
 "pli-poste/Alba": [
  "pli",
  43
 ],
 "pli-poste/Denis": [
  "pli",
  44
 ],
 "pli-poste/Mona": [
  "pli",
  45
 ],
 "pli-poste/Idris": [
  "pli",
  46
 ],
 "pli-poste/Léna": [
  "pli",
  47
 ],
 "pli-poste/Oscar": [
  "pli",
  48
 ],
 "hauts-depart/Aglaé": [
  "hauts",
  0
 ],
 "hauts-depart/Clovis": [
  "hauts",
  1
 ],
 "hauts-depart/Jonas": [
  "hauts",
  2
 ],
 "hauts-depart/Lila": [
  "hauts",
  3
 ],
 "hauts-depart/Henri": [
  "hauts",
  4
 ],
 "hauts-depart/Paul": [
  "hauts",
  5
 ],
 "hauts-jardin/Sofia": [
  "hauts",
  6
 ],
 "hauts-jardin/Gaëtan": [
  "hauts",
  7
 ],
 "hauts-jardin/Anouk": [
  "hauts",
  8
 ],
 "hauts-jardin/Nabil": [
  "hauts",
  9
 ],
 "hauts-jardin/Flora": [
  "hauts",
  10
 ],
 "hauts-jardin/Oscar": [
  "hauts",
  11
 ],
 "hauts-jardin/Agnès": [
  "hauts",
  12
 ],
 "hauts-negatif/Marcel": [
  "hauts",
  13
 ],
 "hauts-negatif/Nina": [
  "hauts",
  14
 ],
 "hauts-negatif/Idris": [
  "hauts",
  15
 ],
 "hauts-negatif/Jeanne": [
  "hauts",
  16
 ],
 "hauts-negatif/Jules": [
  "hauts",
  17
 ],
 "hauts-negatif/Faye": [
  "hauts",
  18
 ],
 "hauts-negatif/André": [
  "hauts",
  19
 ],
 "hauts-loge/Albert": [
  "hauts",
  20
 ],
 "hauts-loge/Agata": [
  "hauts",
  21
 ],
 "hauts-loge/Louis": [
  "hauts",
  22
 ],
 "hauts-loge/Nora": [
  "hauts",
  23
 ],
 "hauts-loge/Victor": [
  "hauts",
  24
 ],
 "hauts-loge/Mina": [
  "hauts",
  25
 ],
 "hauts-loge/Yves": [
  "hauts",
  26
 ],
 "hauts-loge/Léon": [
  "hauts",
  27
 ],
 "hauts-etoile/Irène": [
  "hauts",
  28
 ],
 "hauts-etoile/Simon": [
  "hauts",
  29
 ],
 "hauts-etoile/Marie": [
  "hauts",
  30
 ],
 "hauts-etoile/Malik": [
  "hauts",
  31
 ],
 "hauts-etoile/Alice": [
  "hauts",
  32
 ],
 "hauts-etoile/Anton": [
  "hauts",
  33
 ],
 "hauts-etoile/Kaori": [
  "hauts",
  34
 ],
 "hauts-etoile/Eli": [
  "hauts",
  35
 ],
 "hauts-etoile/Roland": [
  "hauts",
  36
 ],
 "tram-halles/Zélie": [
  "tram",
  0
 ],
 "tram-halles/Oscar": [
  "tram",
  1
 ],
 "tram-halles/Odette": [
  "tram",
  2
 ],
 "tram-halles/Léon": [
  "tram",
  3
 ],
 "tram-halles/Margot": [
  "tram",
  4
 ],
 "tram-halles/Abel": [
  "tram",
  5
 ],
 "tram-kiosque/Alma": [
  "tram",
  7
 ],
 "tram-kiosque/Marius": [
  "tram",
  8
 ],
 "tram-kiosque/Édith": [
  "tram",
  9
 ],
 "tram-kiosque/Hector": [
  "tram",
  10
 ],
 "tram-kiosque/Simone": [
  "tram",
  11
 ],
 "tram-kiosque/Jules": [
  "tram",
  12
 ],
 "tram-kiosque/Irma": [
  "tram",
  13
 ],
 "tram-bains/Agnès": [
  "tram",
  14
 ],
 "tram-bains/Luc": [
  "tram",
  15
 ],
 "tram-bains/Agathe": [
  "tram",
  16
 ],
 "tram-bains/Jeanne": [
  "tram",
  18
 ],
 "tram-bains/Marcel": [
  "tram",
  17
 ],
 "tram-bains/Aline": [
  "tram",
  20
 ],
 "tram-miroirs/André": [
  "tram",
  19
 ],
 "tram-miroirs/Elsa": [
  "tram",
  21
 ],
 "tram-miroirs/Blaise": [
  "tram",
  22
 ],
 "tram-miroirs/Ida": [
  "tram",
  23
 ],
 "tram-miroirs/Raoul": [
  "tram",
  24
 ],
 "tram-miroirs/Suzanne": [
  "tram",
  25
 ],
 "tram-miroirs/Pauline": [
  "tram",
  27
 ],
 "tram-cadrans/Lucie": [
  "tram",
  28
 ],
 "tram-cadrans/Armand": [
  "tram",
  29
 ],
 "tram-cadrans/Ninon": [
  "tram",
  30
 ],
 "tram-cadrans/Émile": [
  "tram",
  31
 ],
 "tram-cadrans/Cléo": [
  "tram",
  32
 ],
 "tram-cadrans/Charles": [
  "tram",
  33
 ],
 "tram-cadrans/Gina": [
  "tram",
  34
 ],
 "tram-cadrans/Yvonne": [
  "tram",
  6
 ],
 "tram-cinema/Inès": [
  "tram",
  35
 ],
 "tram-cinema/Henri": [
  "tram",
  36
 ],
 "tram-cinema/Mina": [
  "tram",
  37
 ],
 "tram-cinema/Alphonse": [
  "tram",
  38
 ],
 "tram-cinema/Adèle": [
  "tram",
  39
 ],
 "tram-cinema/Rémi": [
  "tram",
  40
 ],
 "tram-depot/Anna": [
  "tram",
  42
 ],
 "tram-depot/Victor": [
  "tram",
  43
 ],
 "tram-depot/Blanche": [
  "tram",
  44
 ],
 "tram-depot/Félix": [
  "tram",
  45
 ],
 "tram-depot/Alice": [
  "tram",
  46
 ],
 "tram-depot/Fernand": [
  "tram",
  47
 ],
 "tram-depot/Berthe": [
  "tram",
  48
 ],
 "tram-depot/Côme": [
  "tram",
  26
 ],
 "tram-depot/Violette": [
  "tram",
  41
 ],
 "rives-casier/Anna": [
  "visages",
  0
 ],
 "rives-casier/René": [
  "visages",
  1
 ],
 "rives-casier/Suzie": [
  "visages",
  2
 ],
 "rives-casier/Gaston": [
  "visages",
  3
 ],
 "rives-casier/Célia": [
  "visages",
  4
 ],
 "rives-casier/Basile": [
  "visages",
  5
 ],
 "rives-givre/Léonie": [
  "visages",
  7
 ],
 "rives-givre/Rémi": [
  "visages",
  8
 ],
 "rives-givre/Flore": [
  "visages",
  9
 ],
 "rives-givre/Achille": [
  "visages",
  10
 ],
 "rives-givre/Doria": [
  "visages",
  11
 ],
 "rives-givre/Marc": [
  "visages",
  12
 ],
 "rives-givre/Sacha": [
  "visages",
  13
 ],
 "rives-poids/Noémie": [
  "visages",
  16
 ],
 "rives-poids/Paul": [
  "visages",
  15
 ],
 "rives-poids/Berthe": [
  "visages",
  14
 ],
 "rives-poids/Éric": [
  "visages",
  17
 ],
 "rives-poids/Alice": [
  "visages",
  18
 ],
 "rives-poids/Sami": [
  "visages",
  19
 ],
 "rives-poids/Nina": [
  "visages",
  20
 ],
 "rives-poids/Luc": [
  "visages",
  22
 ],
 "rives-lanterne/Clara": [
  "visages",
  21
 ],
 "rives-lanterne/Éloi": [
  "visages",
  24
 ],
 "rives-lanterne/Yvette": [
  "visages",
  23
 ],
 "rives-lanterne/Joël": [
  "visages",
  26
 ],
 "rives-lanterne/Brune": [
  "visages",
  25
 ],
 "rives-lanterne/Denis": [
  "visages",
  29
 ],
 "rives-reflets/Isis": [
  "visages",
  28
 ],
 "rives-reflets/Bruno": [
  "visages",
  31
 ],
 "rives-reflets/Flavie": [
  "visages",
  30
 ],
 "rives-reflets/André": [
  "visages",
  33
 ],
 "rives-reflets/Gina": [
  "visages",
  32
 ],
 "rives-reflets/Yan": [
  "visages",
  38
 ],
 "rives-reflets/Olga": [
  "visages",
  34
 ],
 "rives-ecluse/Anaïs": [
  "visages",
  35
 ],
 "rives-ecluse/Alban": [
  "visages",
  36
 ],
 "rives-ecluse/Mireille": [
  "visages",
  37
 ],
 "rives-ecluse/Daniel": [
  "visages",
  40
 ],
 "rives-ecluse/Inès": [
  "visages",
  39
 ],
 "rives-ecluse/Rémy": [
  "visages",
  43
 ],
 "rives-ecluse/Elsa": [
  "visages",
  41
 ],
 "rives-ecluse/Léo": [
  "visages",
  45
 ],
 "rives-ecluse/Marie": [
  "visages",
  46
 ],
 "noir-ormes/Véra": [
  "medaillons",
  0
 ],
 "noir-ormes/Armand": [
  "medaillons",
  1
 ],
 "noir-ormes/Jeanne": [
  "medaillons",
  2
 ],
 "noir-ormes/Émile": [
  "medaillons",
  3
 ],
 "noir-ormes/Diane": [
  "medaillons",
  4
 ],
 "noir-ormes/Léandre": [
  "medaillons",
  7
 ],
 "noir-ormes/Inès": [
  "medaillons",
  6
 ],
 "noir-ormes/Paule": [
  "medaillons",
  8
 ],
 "noir-ormes/Anatole": [
  "medaillons",
  9
 ],
 "noir-cercle/Hugo": [
  "medaillons",
  5
 ],
 "noir-cercle/Alice": [
  "medaillons",
  10
 ],
 "noir-cercle/Simon": [
  "medaillons",
  11
 ],
 "noir-cercle/Élise": [
  "medaillons",
  12
 ],
 "noir-cercle/Marc": [
  "medaillons",
  13
 ],
 "noir-cercle/Adèle": [
  "medaillons",
  14
 ],
 "noir-cercle/Yanis": [
  "medaillons",
  15
 ],
 "noir-cercle/Zoé": [
  "medaillons",
  16
 ],
 "noir-cercle/Octave": [
  "medaillons",
  19
 ],
 "noir-bal/Iris": [
  "medaillons",
  18
 ],
 "noir-bal/René": [
  "medaillons",
  17
 ],
 "noir-bal/Anaïs": [
  "medaillons",
  20
 ],
 "noir-bal/Jules": [
  "medaillons",
  22
 ],
 "noir-bal/Agnès": [
  "medaillons",
  21
 ],
 "noir-bal/Maxime": [
  "medaillons",
  25
 ],
 "noir-bal/Léa": [
  "medaillons",
  23
 ],
 "noir-bal/Alba": [
  "medaillons",
  24
 ],
 "noir-bal/Hélène": [
  "medaillons",
  26
 ]
};

// Stable chapter membership is independent of the order or length of the live catalogue.
const chapterIds=['atelier-pluie-001','valbrume-002','valbrume-003','valbrume-004','valbrume-005','valbrume-006','valbrume-007','valbrume-008','valbrume-009','valbrume-010','valbrume-011','valbrume-012'];
const levelNames=['Facile','Moyen','Difficile','Expert','Extrême'];
const freeLevels=[0,1,2,4];
const idIndex=new Map(CAT.map((d,k)=>[d.id,k]));
const freeKeys=CAT.flatMap((d,i)=>d.mode==='libre'?[i]:[]),tideKeys=CAT.flatMap((d,i)=>d.mode==='marees'?[i]:[]);
const customKey=idIndex.get('douane-001');
const mailSeries='valbrume-quais-I';
const tramSeries='valbrume-tram-I';
const routes13=[
 {id:mailSeries,title:'Les quais',order:0,calendar:'mail',art:'quai',prize:'harbour',ids:["pli-comptoir", "pli-verriere", "pli-cabine", "pli-casiers", "pli-voiles", "pli-cafe", "pli-poste"]},
 {id:tramSeries,title:'Le dernier tram',order:1,calendar:'tram',art:'ligne',prize:'terminus',ids:["tram-halles", "tram-kiosque", "tram-bains", "tram-miroirs", "tram-cadrans", "tram-cinema", "tram-depot"]}
];
for(const r of routes13){
 r.keys=r.ids.map(id=>idIndex.get(id));
 if(r.keys.length!==7||r.keys.some((k,i)=>CAT[k]?.mode!=='courrier'||CAT[k].day!==i+1||(CAT[k].series??mailSeries)!==r.id))throw Error('Série incomplète')
}
const [port13,tram13]=routes13.map(r=>r.keys),letters98=[...port13,...tram13];
if(new Set(letters98).size!==14||CAT.filter(d=>d.mode==='courrier').length!==14||idIndex.size!==CAT.length)throw Error('Courrier en double');
const route13=k=>routes13[+tram13.includes(k)];

function civil98(dt=new Date()){
 return [dt.getFullYear(),String(dt.getMonth()+1).padStart(2,'0'),String(dt.getDate()).padStart(2,'0')].join('-')
}
function plus98(key,n){
 const [y,m,d]=key.split('-').map(Number);
 return new Date(Date.UTC(y,m-1,d+n)).toISOString().slice(0,10)
}
function day98(mail,key){
 let n=1;
 while(n<7&&plus98(mail.start,n)<=key)n++;
 return Math.max(n,mail.open)
}
function canPlay(x,k){
 const d=CAT[k];if(!d)return false;
 if(d.mode==='courrier'){const r=route13(k),m=x[r.calendar];return m?.id===r.id&&d.day<=m.open}
 const j=chapterIds.indexOf(d.id);
 const needed=d.prereq||(d.id==='douane-001'?chapterIds[4]:j>0&&j<5?chapterIds[j-1]:null);
 return !needed||!!x.games[idIndex.get(needed)]?.record
}
function modeName(k){
 if(!CAT[k])return '';
 const d=CAT[k],j=chapterIds.indexOf(d.id);
 return (d.mode==='courrier'?(d.series?'Tram':'Port')+' J'+d.day:d.mode==='libre'?'Jeu libre':d.mode==='marees'?'Marées':j<0?'Hors série':j<5?'Campagne':'Garde')+' · '+levelNames[d.level??(j<0?3:j<3?0:j===3?1:j===4?2:0)]
}
const ranks=[
 [0,'Recrue de Valbrume','Clé du bureau','La dernière patrouille a glissé la clé sous votre porte. Le bureau de nuit est à vous. — Rose'],
 [1,'Détective','Plaque nominative','Le graveur est passé à l’aube. Il a laissé votre nom dans le laiton. — Rose'],
 [3,'Limier','Lampe en laiton','J’ai fait réparer la lampe. Du quai, on voyait votre fenêtre noire et on croyait que vous aviez quitté la ville. Gardez une lumière pour nous. — Rose'],
 [5,'Inspecteur','Sceau et cadre doré','Le cachet de la ville accepte désormais votre marque. Choisissez-la sur votre carte. — Rose'],
 [8,'Enquêteur principal','Coffret d’archives','Ce coffret voyageait sur le dernier bac. Il contient les doubles de vos rapports. À présent, les jeunes de la brigade apprennent avec vos mots. — Rose'],
 [12,'Maître de Valbrume','Blason et signature','Douze dossiers portent maintenant votre signature. J’ai fait graver votre blason. Vous le trouverez sous la lampe. — Rose'],
 [18,'Commissaire des quais','Carte murale du port','Sur cette gravure, les quais ont encore leurs anciens noms. J’ai marqué le petit escalier où nous venions attendre le premier bateau. — Rose'],
 [25,'Gardien des archives','Reliure de cuir','Le relieur m’a demandé quelle page méritait un signet. J’ai choisi la première. Il faut se rappeler le courage qu’elle a demandé. — Rose'],
 [35,'Légende de Valbrume','Valbrume de nuit','J’ai compté les fenêtres allumées depuis la colline, sans jamais trouver la vôtre. Ce soir, fermez le bureau. Je vous attends au café du port, à notre table. — Rose']
];
const rankOf=n=>ranks.findLastIndex(r=>r[0]<=n);
// Scale 1 historically used the 0.9.3 catalogue width even for a resumed 6×6.
// Scale 2 uses the actual plan. Never infer a historical threshold from the current plan.
const rateTable={
 'atelier-pluie-001':{1:[4,4]},'valbrume-002':{1:[4,4]},
 'valbrume-003':{1:[6,4],2:[6,6]},'valbrume-004':{1:[9,4],2:[9,9],3:[9,9]},
 'valbrume-005':{1:[12,4],2:[12,12],3:[12,12]},
 'valbrume-006':{1:[4,4]},'valbrume-007':{1:[4,4],2:[null,4]},
 'valbrume-008':{1:[4,4]},'valbrume-009':{1:[4,4]},'valbrume-010':{1:[4,4]},
 'valbrume-011':{1:[4,4]},'valbrume-012':{1:[4,4]},'douane-001':{1:[12,12]}
};
for(const d of CAT)if(d.mode)rateTable[d.id]={1:[null,({6:4,7:6,8:9,9:12})[d.rooms.length]]};
rateTable['hauts-loge'][2]=[null,9];
function rate(id,v,s=2){return (rateTable[id]?.[v]?.[s-1]||0)*60000}
function rateOK(id,r){return [1,2].includes(r.scale)&&r.protocol===r.scale&&r.limit>0&&r.limit===rate(id,r.variant,r.scale)}
const limits=Object.fromEntries(CAT.map(d=>[d.id,rate(d.id,d.version)]));
const awards=[
 ['first','Premier dossier','Tampon encreur','Classer une affaire du chapitre.',1,'count'],
 ['thread','De fil en aiguille','Bobine de fil rouge','Classer trois affaires distinctes du chapitre.',3,'count'],
 ['circle','Le cercle des cinq','Horloge de 22 h 14','Terminer les cinq affaires de campagne.',5,'campaign'],
 ['night','Veilleur de nuit','Lanterne','Terminer trois gardes distinctes.',3,'watch'],
 ['coast','Les sept quais','Carte du littoral','Classer les sept gardes.',7,'watch'],
 ['all','Archives complètes','Reliure n° 12','Classer les douze affaires du chapitre.',12,'count'],
 ['one','Du premier coup','Plume d’argent','Une seule accusation à la première résolution d’une affaire.',1,'one'],
 ['lynx','Œil de lynx','Loupe en laiton','Résoudre sans assistance logique, rejeu admis.',1,'clean'],
 ['calm','Sang-froid','Encrier de cristal','Trois affaires distinctes, chacune sans aide et en une accusation sur la même tentative. Rejeu admis.',3,'perfect'],
 ['speed','Contre la montre','Montre à gousset','Première découverte, sans aide ni reprise à zéro, une accusation et temps certifié strictement sous le seuil.',1,'speed'],
 ['detail','Sens du détail','Compas','Réussir un plan de 8 × 8 ou plus sans aide, rejeu admis.',1,'detail'],
 ['second','La seconde lecture','Chronomètre de poche','Améliorer de 10 % ou plus son précédent record sur la même variante. Deux temps certifiés, sans aide, une accusation chacun.',1,'faster']
].map(([id,name,item,text,target,key],art)=>({id,name,item,text,target,key,art,version:1,category:art<6?'Parcours':'Maîtrise',legacy:art<6}));
if(freeKeys.length)awards.push({id:'freedom',name:'Libre enquêteur',item:'Boussole',text:'Classer trois dossiers libres différents. Toutes les difficultés et toutes les aides comptent.',target:3,key:'free',art:12,version:1,category:'Parcours'});
if(tideKeys.length)awards.push({id:'atlas',name:'Cartographe',item:'Carte marine',text:'Réunir les trois fragments de La chambre des marées, avec ou sans aide.',target:3,key:'tides',art:13,version:1,category:'Parcours'});
if(letters98.length)awards.push({id:'harbour',name:'Le courrier de minuit',item:'Panorama du port',text:'Classer les sept courriers du port, dans l’ordre de votre choix, avec ou sans aide.',target:7,key:'harbour',art:14,version:1,category:'Parcours'});
const hillKeys=freeKeys.filter(k=>CAT[k].hill);
if(hillKeys.length)awards.push({id:'summit',name:'Les hauteurs',item:'Plaque du funiculaire',text:'Classer les cinq affaires étoilées du Jeu libre, avec ou sans aide.',target:5,key:'hills',art:15,version:1,category:'Parcours'});
awards.push({id:'terminus',name:'Terminus de minuit',item:'Plaque du dernier tram',text:'Classer les sept haltes du tram, dans l’ordre de votre choix.',target:7,key:'tram',art:16,version:1,category:'Parcours'});
const banks14=['Neiges','Canaux'].map((_,i)=>CAT.flatMap((d,k)=>d.bank14&&Math.floor((d.bank14-1)/3)===i?[k]:[]));
for(const [i,id] of ['neiges','canaux'].entries())awards.push({id,key:id,name:['Au sommet','Feu de rive'][i],item:['Poinçon de cuivre','Lanterne de verre'][i],text:'Classer les trois dossiers '+['du funiculaire des Neiges','des canaux de Verre'][i]+'.',target:3,art:17+i,version:1,category:'Parcours'});
const black15=freeKeys.filter(k=>CAT[k].level===4);
for(const [i,[id,name,item,text,target]] of [
 ['oeil','L’Œil de minuit','Loupe en or','Classer un dossier noir, avec ou sans aide.',1],
 ['ebene','Esprit supérieur','Échiquier en ébène','Classer les trois dossiers noirs, avec ou sans aide.',3],
 ['infaillible','L’Infaillible','Montre à gousset','Résoudre un dossier noir sans aide, même en rejouant.',1],
 ['faucon','Déduction parfaite','Faucon en bronze','Classer un dossier noir sans aide en une accusation, même en rejouant.',1]
].entries())awards.push({id,key:id,name,item,text,target,art:19+i,version:1,category:'Parcours'});
const visible=s=>typeof s==='string'&&s===s.trim()&&s.length<=160&&/^[\p{L}\p{M}0-9 ’'\-]+$/u.test(s)&&/[\p{L}0-9]/u.test(s)&&[...new Intl.Segmenter('fr').segment(s)].length<=20;
const demand=b=>{if(!b)throw Error('Carrière incohérente')};
const newCard=()=>({version:4,name:'Minuit',face:-1,badge:0,title:-1,seal:0,shelf:[null,null,null],seen:[],pin:null,list:false,hide:false,joined:false});
function historyOf(x){
 return Object.entries(x.games).flatMap(([k,g])=>g.results.map((r,j)=>({k:+k,id:g.id,r,j}))).sort((a,b)=>(a.r.order||0)-(b.r.order||0));
}
function summary(x,events=historyOf(x)){
 const noirs=new Set(),banks=banks14.map(()=>new Set()),credits=new Set(),port=new Set(),tram=new Set();
 const hills=new Set(),letters=new Set(),free=new Set(),tides=new Set(),tally={},won={},best={},distinct=new Set(),campaign=new Set(),watch=new Set(),perfect=new Set();
 for(const event of events){
  const dark=!!CAT[event.k].black;if(dark)noirs.add(event.id);credits.add(event.id);banks14.forEach((ks,i)=>{if(ks.includes(event.k))banks[i].add(event.id)});
  const {id,r,j}=event,pos=chapterIds.indexOf(id),v=id+'/'+r.variant;
  if(CAT[event.k].mode==='courrier'){letters.add(id);(tram13.includes(event.k)?tram:port).add(id)}
  if(CAT[event.k].hill)hills.add(id);
  if(CAT[event.k].mode==='libre')free.add(id);
  if(CAT[event.k].mode==='marees')tides.add(id);
  if(pos>=0){distinct.add(id);(pos<5?campaign:watch).add(id)}
  const clean=rateOK(id,r)&&!r.assisted&&!r.hints,exact=clean&&r.tries===1,valid=exact&&r.reliable&&r.ms>0;
  if(exact)perfect.add(id);
  const old=best[v],facts={oeil:+!!noirs.size,ebene:noirs.size,infaillible:+(dark&&clean),faucon:+(dark&&exact),neiges:banks[0].size,canaux:banks[1].size,hills:hills.size,harbour:port.size,tram:tram.size,free:free.size,tides:tides.size,count:distinct.size,campaign:campaign.size,watch:watch.size,one:+(!j&&rateOK(id,r)&&r.tries===1),clean:+clean,perfect:perfect.size,speed:+(!dark&&valid&&!j&&r.discovery&&r.ms<rate(id,r.variant,r.scale)),detail:+(clean&&r.width>=8),faster:+(!dark&&valid&&!!old&&10*r.ms<=9*old.ms)};
  for(let a of awards){
   tally[a.id]=Math.max(tally[a.id]||0,facts[a.key]);
   if(!won[a.id]&&tally[a.id]>=a.target)won[a.id]={...event,old,version:a.version,legacy:!r.protocol};
  }
  if(valid&&(!old||r.ms<old.ms))best[v]=r;
 }
 return {port,tram,campaign,watch,credits,total:credits.size,hills,letters,free,tides,n:distinct.size,grade:rankOf(credits.size),won,best,tally};
}
const noticeError='Bilan incohérent',knownImportErrors=[noticeError,'Campagne incomplète','Premier résultat incohérent','Tentative incohérente','Variante de dossier inconnue','Carrière incohérente','Carte absente ou format ambigu','Barème de temps incohérent','Deux dossiers partagent la même tentative','Détail des aides incohérent'];
const supportLabels={diagnostic:'Pose vérifiée',verification:'Vérification',orientation:'Orientation',reason:'Explication',cell:'Case révélée',highlight:'Repérage',placement:'Placement conseillé',unknown:'Assistance antérieure'};
function supportOK(a,used){
 if(!Array.isArray(a)||a.some(k=>typeof k!=='string'||!Object.hasOwn(supportLabels,k))||new Set(a).size!==a.length||!!a.length!==used)throw Error('Détail des aides incohérent')
}
const basicResult=r=>!r||Object.keys(r).every(k=>['run','hints','tries','ms'].includes(k));
function careerCheck(x){
 const legacy=x.schema===2&&!Object.hasOwn(x,'card');
 if(legacy){
  if(Object.values(x.games).some(g=>'clock' in g||'touch' in g||!basicResult(g.record)||!g.results.every(basicResult)||g.id==='douane-001'||(g.id==='valbrume-007'&&g.version!==1)||g.version>2))throw Error('Carte absente ou format ambigu');
  x.card={...newCard(),joined:true,migrated:true};
  for(let g of Object.values(x.games))g.clock={version:1,assisted:true,unknown:true,reliable:false,open:false,first:g.run,legacy:true,support:['unknown']};
 }else if(!x.card||x.card.version!==(x.schema-1))throw Error('Carte absente ou format ambigu');
 const c=x.card;
 if(x.schema===2){
  if(!legacy){
   c.version=2;
   for(const g of Object.values(x.games)){
    if(!g.clock||'support' in g.clock||g.results.some(r=>r.protocol>1))throw Error('Carte absente ou format ambigu');
    g.clock.support=g.clock.assisted?['unknown']:[];
   }
   if(c.summary){
    const g=Object.values(x.games).find(g=>g.run===c.summary.run);
    c.summary.presented=!g||g.page===4;
    c.summary.returned=true;
   }
  }
  x.schema=3;c.version=2;
 }
 demand(visible(c.name)&&Number.isInteger(c.face)&&integer(c.face+1,6)&&integer(c.badge,2)&&integer(c.seal,2)&&typeof c.joined==='boolean'&&typeof c.list==='boolean'&&typeof c.hide==='boolean');
 const runs=new Map(),orders=new Set();
 for(const [k,g] of Object.entries(x.games)){
  const m=g.clock;
  if(CAT[k].mode&&(!canPlay(x,+k)||m?.legacy||g.results.some(r=>r.protocol!==2)))throw Error("Campagne incomplète");
  demand(integer(g.touch??0)&&m?.version===1&&[m.open,m.assisted,m.reliable].every(v=>typeof v==='boolean')&&(m.first===null||typeof m.first==='string'&&/^\d+-\d+$/.test(m.first))&&(!g.hints.length||m.assisted));
  supportOK(m.support,m.assisted);
  for(const key of [m.first,g.run,...g.results.map(r=>r.run)].filter(Boolean)){
   if(runs.has(key)&&runs.get(key)!==k)throw Error('Deux dossiers partagent la même tentative');
   runs.set(key,k)
  }
  let prev=0;
  for(const [j,r] of g.results.entries()){
   if(!j){
    const h=g.record;
    if(!h||Object.keys({...h,...r}).some(key=>JSON.stringify(h[key])!==JSON.stringify(r[key])))throw Error('Premier résultat incohérent');
   }
   if(!('protocol' in r)){demand(basicResult(r)&&m.legacy===true&&!prev);continue}
   const d=layout(+k,{version:r.variant});
   if(!rateOK(g.id,r))throw Error('Barème de temps incohérent');
   demand([1,2].includes(r.protocol)&&d.version===r.variant&&d.rooms.length===r.width&&integer(r.date,8640000000000000)&&integer(r.order,Number.MAX_SAFE_INTEGER-1000000)&&r.order>prev&&!orders.has(r.order)&&[r.reliable,r.assisted,r.discovery].every(v=>typeof v==='boolean')&&(!r.hints||r.assisted)&&r.discovery===(!j&&m.first===r.run&&!m.legacy));
   if(r.protocol===2)supportOK(r.support,r.assisted);
   if(r.run===g.run&&(m.open||m.assisted!==r.assisted||m.reliable!==r.reliable||g.version!==r.variant||g.noteWidth!==r.width||g.hints.length!==r.hints||(r.protocol===2&&JSON.stringify(m.support)!==JSON.stringify(r.support))))throw Error('Tentative incohérente');
   prev=r.order;orders.add(prev)
  }
 }
 const old=x.schema===3,events=historyOf(x),z=summary(x,events),keys=Object.keys(z.won);
 const proof=new Map(),classified=new Set();
 for(const {id,r} of events){
  const from=classified.size,before=rankOf(from);
  if(!old||chapterIds.includes(id))classified.add(id);
  const rank=rankOf(classified.size);
  if(r.protocol)proof.set(r.run,{from,to:classified.size,rank:rank>before?rank:null,earned:keys.filter(k=>z.won[k].r.run===r.run)})
 }
 function verify(u,run,card=false){
  const p=proof.get(run);
  if(!p||(!old&&(u?.from!==p.from||u?.to!==p.to))||u?.run!==run||typeof u.presented!=='boolean'||card&&typeof u.returned!=='boolean'||u.rank!==p.rank||!Array.isArray(u.earned)||new Set(u.earned).size!==u.earned.length||u.earned.length!==p.earned.length||!p.earned.every(k=>u.earned.includes(k)))throw Error(noticeError)
 }
 for(const g of Object.values(x.games))if(g.notice!==undefined)verify(g.notice,g.run);
 if(c.summary){
  verify(c.summary,events.at(-1)?.r.run,true);
  const g=x.games[events.at(-1).k];
  if(g.notice&&g.notice.presented!==c.summary.presented)throw Error(noticeError)
 }
 if(legacy){c.seen=keys;c.shelf[0]=keys[0]||null}
 demand(Number.isInteger(c.title)&&integer(c.title+1,(old?rankOf(z.n):z.grade)+1)&&Array.isArray(c.shelf)&&c.shelf.length===3&&c.shelf.every(a=>a===null||keys.includes(a))&&new Set(c.shelf.filter(Boolean)).size===c.shelf.filter(Boolean).length&&Array.isArray(c.seen)&&c.seen.every(a=>keys.includes(a))&&(c.pin===null||awards.some(a=>a.id===c.pin)));
 if(old){
  // Validate notices against the old chapter first. Rebuild only authenticated runs.
  demand(!('update11' in c));
  const seen=new Set(),mapped=new Map();
  for(const {id,r} of events){
   const from=seen.size;seen.add(id);
   if(r.protocol)mapped.set(r.run,{from,to:seen.size,rank:rankOf(seen.size)>rankOf(from)?rankOf(seen.size):null})
  }
  for(const u of [c.summary,...Object.values(x.games).map(g=>g.notice)])if(u)Object.assign(u,mapped.get(u.run));
  if(z.grade>rankOf(z.n))c.update11=[rankOf(z.n),z.grade];
  x.schema=4;c.version=3;
  return careerCheck(x)
 }
 if('update11' in c)demand(Array.isArray(c.update11)&&c.update11.length===2&&c.update11.every(i=>integer(i,z.grade))&&c.update11[0]<c.update11[1]);
 return x;
}
function compactIfNeeded(x,events){
 const known=events.filter(e=>e.r.protocol);
 if((known.at(-1)?.r.order||0)<Number.MAX_SAFE_INTEGER-1000001)return;
 // Validate the full ordering before synchronously changing both result representations.
 let last=0;
 for(const {k,j,r} of known){
  if(!integer(r.order,Number.MAX_SAFE_INTEGER-1000000)||r.order<=last||(!j&&x.games[k].record.order!==r.order))throw Error("Carrière incohérente");
  last=r.order
 }
 known.forEach(({k,j,r},i)=>{r.order=i+1;if(!j)x.games[k].record.order=i+1})
}
function finalise(x,g,date){
 if(g.results.some(r=>r.run===g.run))return;
 const events=historyOf(x);compactIfNeeded(x,events);
 const prev=summary(x,events),m=g.clock;
 const r={run:g.run,ms:g.ms,hints:g.hints.length,tries:g.tries,protocol:2,support:[...m.support],variant:g.version,width:g.ids.length,scale:2,limit:rate(g.id,g.version),date,assisted:m.assisted||!!g.hints.length,reliable:m.reliable,discovery:m.first===g.run&&!m.legacy,order:events.reduce((last,e)=>Math.max(last,e.r.order||0),events.length)+1};
 g.record??={...r};g.results.push(r);
 const z=summary(x,[...events,{id:g.id,k:idIndex.get(g.id),j:g.results.length-1,r}]),earned=Object.keys(z.won).filter(id=>!prev.won[id]);
 if(!CAT[x.active].black&&earned.length&&!earned.includes('terminus')&&!earned.includes('summit')&&!earned.includes('atlas')&&!earned.includes('harbour')&&!Object.keys(prev.won).length){let i=x.card.shelf.indexOf(null);if(i>=0)x.card.shelf[i]=earned[0]}
 if(earned.includes(x.card.pin))x.card.pin=null;
 x.card.summary={from:prev.total,to:z.total,presented:false,returned:false,run:g.run,rank:z.grade>prev.grade?z.grade:null,earned};g.notice=structuredClone(x.card.summary);
}

// Discard untrusted presentation state only. No new celebration for a restored result.
function recoverNotices(raw){
 const a=structuredClone(raw);
 if(!a?.card||![3,4,5].includes(a.schema))return null;
 try{checked(structuredClone(a));return null}catch(e){if(e.message!==noticeError)return null}
 delete a.card.summary;for(const g of Object.values(a.games))delete g.notice;
 try{
  const x=checked(a),z=summary(x),seen=new Set();
  for(const {k,id,r} of historyOf(x)){
   const from=seen.size,prev=rankOf(from);
   seen.add(id);
   if(!r.protocol)continue;
   const rank=rankOf(seen.size),u={from,to:seen.size,run:r.run,rank:rank>prev?rank:null,earned:Object.keys(z.won).filter(i=>z.won[i].r.run===r.run),presented:true,returned:true};
   if(x.games[k].run===r.run)x.games[k].notice={...u};
   x.card.summary=u
  }
  return checked(x)
 }catch{return null}
}

let moving=-1,zoomed=false;
function occupied(p,skip=-1){
 const rows={},cols={};
 p.forEach((c,i)=>{if(c&&i!==skip){rows[c.slice(1)]=i;cols[c[0]]=i}});
 return {rows,cols}
}
function owners(a,c){return [a.rows[c.slice(1)],a.cols[c[0]]]}
function crossed(a,c){return a.rows[c.slice(1)]!==undefined||a.cols[c[0]]!==undefined}
function reason(c,a=occupied(current().p,moving)){
 let [r,k]=owners(a,c);
 return [r!=null?"Ligne "+c.slice(1)+" occupée par "+names[r]:"",k!=null?"Colonne "+c[0]+" occupée par "+names[k]:""].filter(Boolean).join(" · ")
}
const crossInk='<span aria-hidden="true" class="ink"></span>';
function spread(before,c){
 if(S.prefs.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const old=occupied(before);
 for(let el of root.querySelectorAll('.axis .ink')){
  let pos=el.parentElement.dataset.a.slice(5);
  if(crossed(old,pos))continue;
  
  el.animate([{opacity:.75,transform:'scale(.92)'},{opacity:1,transform:'scale(1.11)',offset:.63},{opacity:1,transform:'scale(1)'}],{duration:120,delay:0,fill:'backwards',easing:'ease-out'})
 }
}
function stopMove(){
 if(moving<0)return;
 moving=-1;
 if(!home&&S.phase==='play')render()
}
function seat(c,kind){
 if(S.prefs.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const el=root.querySelector('[data-a="cell:'+c+'"]'),target=el?.querySelector('.portrait,strong')||el;
 if(!target?.animate)return;
 target.getAnimations?.().forEach(a=>a.cancel());
 target.animate(kind==='wood'?[{transform:'scale(1.09)'},{transform:'scale(.96)',offset:.34},{transform:'scale(1)'}]:kind==='erase'?[{opacity:.74},{opacity:1}]:[{opacity:.5},{opacity:1}],{duration:120,easing:'ease-out',composite:'add'})
}

const chapters = [
  [
    "La dernière pluie",
    "Manoir de Valbrume",
    "22 h 14",
    "La ligne découpée",
    "17 · Serres",
    "Soulever la page",
    "La pluie tambourine sur la verrière. À Valbrume, on remonte l’horloge du hall chaque soir. Ce jeudi, elle s’arrête à 22 h 14.",
    "Au matin, on retrouve Gabriel mort. Sur le registre de la maison, une ligne a été découpée au ras des chiffres.",
    "Dans la doublure du registre, le plan du manoir. Cinq personnes racontent où elles se trouvaient quand le mécanisme s’est tu.",
    "Sous le bac de la plante, le papier a bu la pluie. On lit encore deux fois la même signature. {n} avait vendu les serres deux fois. Gabriel devait porter le registre au notaire. Au dos du feuillet, un numéro de consigne. Le 17.",
  ],
  [
    "Le quai des brumes",
    "Gare des Salines",
    "06 h 32",
    "Le billet perforé",
    "17 · Aller simple",
    "Déplier le billet",
    "Le train de six heures trente-deux repart avec une place vide. Dans la buée de la vitre, quelqu’un a tracé un 17.",
    "Iris, la cheffe de gare, est morte. Dans le casier 17 de la gare, vous trouvez un billet dont la pince a traversé deux épaisseurs de papier.",
    "Le tampon donne l’heure du dernier sifflet. À cet instant précis, les cinq témoins se souviennent de leur place.",
    "Les trous coïncident avec ceux du billet de {n}. Pour échanger deux valises de titres de propriété, il a laissé partir son train. Iris avait vu la manœuvre. Un reçu cousu dans la doublure porte le sceau de la paroisse.",
  ],
  [
    "L’orgue muet",
    "Église Sainte-Marine",
    "12 h 05",
    "Le rouleau de musique",
    "17 · Mesure blanche",
    "Dérouler la portée",
    "À midi cinq, le dernier accord s’étrangle. Un ruban de papier pend du mécanisme de l’orgue.",
    "Maud, l’organiste, gît au sol. Sur la partition, une mesure entière manque. Le bord d’un reçu dépasse entre deux tuyaux.",
    "Suivez le plan du facteur d’orgues. Les déclarations décrivent la seconde où la musique a cessé.",
    "En replaçant la bande, vous lisez le registre des dons à travers les perforations. {n} y avait dissimulé des versements liés aux serres. Maud l’avait surpris. Une minuscule coquille revient sur tous les reçus.",
  ],
  [
    "Le tirage fantôme",
    "Imprimerie du Canal",
    "18 h 20",
    "Le plomb fendu",
    "17 · Second tirage",
    "Retourner l’épreuve",
    "Deux jours après la cérémonie, le chiffre 7 de votre reçu laisse encore une trace noire sur votre gant. Le reste de la page est sec.",
    "Otto est mort au dernier tour de presse. Le compteur affiche un exemplaire de plus que le bon de commande.",
    "Une épreuve porte le plan inversé des ateliers. Retournez-la. Où se trouvait chacun à l’arrêt de la presse ?",
    "Un caractère de plomb fendu imprime le même défaut sur les deux actes de vente. {n} tirait de faux titres après la fermeture. Otto en avait conservé un. En filigrane apparaît le cachet du cabinet des archives.",
  ],
  [
    "La minute blanche",
    "Archives de la ville",
    "22 h 14",
    "La clef du cabinet",
    "17 · Registre original",
    "Tourner la clef",
    "La neige assourdit les pas. Sur le bureau des archives, une pendule marque la même heure que celle de Valbrume.",
    "Louis vous avait promis l’original du registre. Vous le retrouvez mort. Une clef porte le numéro qui vous suit depuis le manoir.",
    "Les dépositions sont exactes. Si deux places vous paraissent encore possibles, revenez à la question essentielle. Qui pouvait être seul avec Louis ?",
    "La clef ouvre un tiroir de fiches de paie. {n} rémunérait chaque maillon de la chaîne. Louis avait découvert que le registre original désignait un tout autre propriétaire.",
  ],
];
const patrols = [
  [
    "La caisse de sel",
    "Digue ouest",
    "Le gardien a laissé sa lampe allumée. Tom ne répond plus au signal de la relève.",
    "Une fausse cloison cachait le sel volé. Tom avait reconnu les marques de {n} sur les caisses.",
  ],
  [
    "Marée basse",
    "Bac de nuit",
    "Le bac touche le sable. La valise de Véra glisse du pont, mais personne ne vient la réclamer.",
    "{n} avait glissé les économies des passagers dans la doublure. Véra avait exigé leur restitution.",
  ],
  [
    "Le rappel",
    "Théâtre des Dunes",
    "Le rideau se relève sans Ruth. Un unique accord de piano traverse le foyer.",
    "Ruth avait retrouvé la partition originale. Le succès de {n} reposait sur une chanson volée.",
  ],
  [
    "Les mains bleues",
    "Faïencerie",
    "À la sortie du four, Noé a laissé une empreinte bleue sur un carreau blanc.",
    "Le bleu provenait d’un lot clandestin. Noé avait surpris {n} en train de maquiller les marques de fabrique.",
  ],
  [
    "La note grave",
    "Café du Port",
    "Un verre tremble à chaque note basse. Ce soir, Yves ne ferme pas la porte après le dernier client.",
    "Sous une touche du piano, Yves avait caché les véritables comptes du café. {n} en détournait les recettes.",
  ],
  [
    "La traversée",
    "Embarcadère",
    "Le dernier bateau est encore à quai. Polo tient un billet pour une traversée supprimée.",
    "Les traversées fictives servaient à encaisser des remboursements. Polo menaçait de dénoncer {n}.",
  ],
  [
    "La lentille",
    "Musée du Phare",
    "Le faisceau balaie une vitrine brisée. Vic tient encore dans sa main la fiche d’inventaire.",
    "Une loupe révèle une copie en verre. Vic avait identifié la personne qui revendait les lentilles anciennes. Son carnet porte le nom de {n}.",
  ],
];
patrols.forEach(([title, where, opening, ending], k) =>
  chapters.push([
    title,
    where,
    [
      "20 h 16",
      "23 h 30",
      "21 h 07",
      "17 h 40",
      "00 h 10",
      "19 h 45",
      "05 h 38",
    ][k],
    "Main courante",
    "Garde · 0" + (k + 1),
    "Ouvrir le relevé",
    opening,
    "La patrouille relève les positions au moment du décès de " +
      CAT[k + 5].victim +
      ".",
    "Cinq déclarations et le plan des lieux sont joints au relevé.",
    ending,
  ]),
);
chapters.push(["La salle des scellés","Douane du vieux port","04 h 08","La clé de cuivre","Quai franc · 08","Briser la cire","Sous votre porte, une enveloppe mouillée. À l’intérieur, une clé de cuivre enveloppée dans un reçu de la douane.","La sirène du premier remorqueur couvre un bruit de verre. Nils, le commis de nuit, est retrouvé mort entre les murs du dépôt.","Le sel a rongé les chiffres du registre. Seules huit voix demeurent. Chacune décrit le premier coup de sirène.","Le cuivre tache le papier en vert. Cette même trace sur le double du reçu trahit {n}. Nils avait découvert que les objets saisis repartaient en mer sous de faux numéros. La douane vous rend la clé, désormais sans serrure."]);
const epilogueText =
  "La ligne du manoir donne le numéro du billet. Ses trous ouvrent la mesure muette, qui révèle le faux reçu. Le plomb fendu relie ce reçu au registre retrouvé sous clef. Sur la page intacte, datée de 22 h 14, une phrase rend les serres à la ville. Au printemps, les enfants du quartier y sèment des pois de senteur. Dans le hall, on laisse désormais l’horloge prendre une minute de retard.";
for(const d of CAT)if(d.chapter)chapters.push(d.chapter);
const titleAt = (k) => chapters[k][0],
  tag = (k) => CAT[k]?.mode?modeName(k):k===12?"Hors série · Expert":(k < 5 ? "Dossier 0" + (k + 1) : "Garde 0" + (k - 4));
const sheet = (k) => CAT[k]?.mode?sheet(CAT[k].decor):k===12?4:Math.min(k, 5);
function scene(k, extra = "") {
  const title=chapters[k]?.[1];
  if(CAT[k]?.black)return '<div class="scene nuit15 '+extra+'" role="img" aria-label="'+title+'" style="--y:'+((CAT[k].black-1)*50)+'%"></div>';
  if(CAT[k]?.bank14){const t=CAT[k].bank14-1;
   return '<div class="scene rives14 '+extra+'" role="img" aria-label="'+title+' · '+titleAt(k)+'" style="--x:'+t%2*100+'%;--y:'+Math.floor(t/2)*50+'%"></div>'}
  if(CAT[k]?.series===tramSeries){
   const t=CAT[k].day-1;
   return '<div class="scene ligne13 '+extra+'" role="img" aria-label="'+title+'" style="--x:'+t%2*100+'%;--y:'+Math.floor(t/2)*100/3+'%"></div>'
  }
  k=CAT[k]?.decor??k;
  if(k===12&&extra!=="epilogue")return '<div class="scene dockscene '+extra+'" role="img" aria-label="Le port sous la pluie"></div>';
  let n = k >= 5 ? k - 5 : k;
  return (
    '<div class="scene ' +
    (k >= 5 ? "coast " : "") +
    extra +
    '" role="img" aria-label="' +
    (title || "Les serres") +
    '" style="--x:' +
    (n % 2) * 100 +
    "%;--y:" +
    Math.floor(n / 2) * (k >= 5 ? 100 / 3 : 50) +
    '%">' +
    (k === 0 ? '<div class="drizzle"></div>' : "") +
    "</div>"
  );
}
function evidence(k) {if(CAT[k]?.bank14||CAT[k]?.black)return scene(k,"epilogue");
  let ch = chapters[k];
  return (
    '<div class="exhibit item' +
    sheet(k) +
    '">' +
    etching(k) +
    "<span>" +
    ch[3] +
    "</span><b>" +
    ch[4] +
    "</b><i>" +
    ch[1] +
    " · " +
    ch[2] +
    "</i></div>"
  );
}
function today() {
  let t = new Date();
  return (
    5 +
    (((Math.floor(
      Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 86400000,
    ) %
      7) +
      7) %
      7)
  );
}
function available(k) {
  return canPlay(profile,k);
}
function library(garde = false) {
  const chosen = today(),
    order = garde
      ? [chosen, ...[5, 6, 7, 8, 9, 10, 11].filter((n) => n !== chosen)]
      : [0, 1, 2, 3, 4];
  panel(
    garde ? "Affaires de garde" : "La minute absente",
    "<p>" +
      (garde
        ? "Sept gardes courtes. La sélection change à minuit et revient tous les sept jours. Vos parties restent en place."
        : "Valbrume · Cinq affaires liées par un registre disparu.") +
      "</p>" +
      order
        .map((k) => {
          let g = profile.games[k],
            status = g?.record
              ? "Classée"
              : g
                ? g.hist[g.at].p.filter(Boolean).length + "/"+g.ids.length
                : available(k)
                  ? [
                      "Facile",
                      "Facile",
                      "Facile",
                      "Intermédiaire",
                      "Difficile",
                    ][k] || "Libre"
                  : "Verrouillé";
          return btn(
            "open:" + k,
            scene(k) +
              "<span><small>" +
              (k === chosen ? "Aujourd’hui" : tag(k)) +
              " · " +
              status + " · "+(g?.ids.length||CAT[k].rooms.length)+" × "+(g?.ids.length||CAT[k].rooms.length)+
              "</small><br>" +
              titleAt(k) +
              "</span>",
            "entry",
            available(k) ? "" : "disabled",
          );
        })
        .join("") +
      wide("archive", "Pièces à conviction") +
      wide(
        garde ? "campaign" : "watch",
        garde ? "La campagne" : "Les affaires de garde",
      ),
  );
}
function archive() {
  panel(
    "Les pièces à conviction",
    chapters
      .slice(0, 5)
      .map((ch, k) =>
        profile.games[k]?.record
          ? wide("exhibit:" + k, tag(k) + " · " + ch[3])
          : "<p>" + tag(k) + " · Sous scellés</p>",
      )
      .join("") +
      (complete() ? primary("epilogue", "Épilogue") : "") +
      CAT.map((d,i)=>i>=5&&profile.games[i]?.record?wide('exhibit:'+i,modeName(i)+' · '+titleAt(i)):'').join('')+
      (complete()?wide('tides','La chambre des marées'):'')+
      wide("credits", "Générique"),
  );
}
function complete() {
  return chapters.slice(0, 5).every((_, k) => profile.games[k]?.record);
}
function openCase(k) {
  if(origine16?.k!==k)origine16=null;
  if (!available(k)) return;
  tick();profile.card.joined=true;
  const prefs = S.prefs;
  fold=false; brief=false; focusObject="";
  bind(k);
  S = profile.games[k] || fresh();
  S.prefs = prefs;restoreZoom15();lastCell='';contextOpen=false;
  if(['libre','courrier'].includes(D.mode)&&S.phase==='intro'&&!S.returnTo)S.phase='play';
  home = false;
  mark = "";
  exam = "";
  answer = [];
  nudged = false;
  last = performance.now();
  sound();
  motif();
  if(["libre","courrier"].includes(D.mode))openingSound();
  update();
}
function landing() {
  let k = idx,
    n = chapters.slice(0, 5).filter((_, j) => profile.games[j]?.record).length;
  return `<section class="screen landing"><div class="mast"><small>Chroniques de Valbrume</small><h1>NOCTURNE</h1><div class="fleck">─────　◆　─────</div></div>${scene(k, "hero")}<div class="case"><small>${tag(k)} · ${["Facile", "Facile", "Facile", "Intermédiaire", "Difficile"][k] || "Hors série"}</small><h2>${titleAt(k)}</h2><div>${chapters[k][1]} · ${chapters[k][2]}</div>${primary("start", S.phase === "end" ? "Revoir le dossier" : started ? "Reprendre" + (S.phase === "play" ? " · " + count() + "/"+N : "") : "Ouvrir le dossier")}</div>
 <div class="row gateway">${btn("campaign", "Campagne <b>" + n + "/5</b>")}${btn("watch", "Affaires de garde")}</div>
 <nav>${btn("archive", "Archives") + btn("rules", "Règles") + btn("settings", "Réglages")}</nav><div class="tiny" id="offline">${offline}</div></section>`;
}

function etching(k) {
  let clock =
    '<circle cx="130" cy="50" r="44" fill="#cfa465"/><circle cx="130" cy="50" r="40" fill="#fff3d4"/>' +
    rep(
      60,
      (j) =>
        '<path transform="rotate(' +
        j * 6 +
        ' 130 50)" d="M130 14v' +
        (j % 5 ? 2 : 6) +
        '" stroke-width="' +
        (j % 5 ? 1 : 2.5) +
        '"/>',
    ) +
    '<path d="M110 35L130 50L162 47" fill="none" stroke-width="3"/><circle cx="130" cy="50" r="3" fill="#7f3928"/>';
  let icon = [
    '<path d="M15 88V32Q130 -12 245 32V88M15 32H245M15 71H245M50 24V88M210 24V88M90 15V88M170 15V88" opacity=".55"/>' +
      clock,
    '<path d="M8 83H252M8 90H252M10 80V52H30V46H53V27H102L111 41H155V33H144V21H177V33H169V43Q195 44 195 63H210L221 79Z" fill="#425157"/><path fill="#f3d9a6" d="M61 35H78V55H61ZM84 35H96V55H84Z"/>' +
      rep(
        4,
        (j) =>
          '<circle cx="' +
          (55 + 40 * j) +
          '" cy="72" r="13" fill="#e0c296"/><circle cx="' +
          (55 + 40 * j) +
          '" cy="72" r="6" fill="#374b4c"/>',
      ) +
      '<path d="M160 16Q180 2 216 10T251 5M187 19Q218 12 242 18" stroke-width="3" opacity=".35"/>',
    rep(5, (j) => '<path d="M8 ' + (35 + j * 8) + 'H252"/>') +
      rep(
        9,
        (j) =>
          '<g transform="translate(' +
          (20 + 26 * j) +
          " " +
          [67, 59, 47, 51, 43, 59, 51, 39, 47][j] +
          ')"><ellipse rx="6" ry="4" transform="rotate(-25)" fill="#523b2b"/><path d="M5 0V-26"/></g>',
      ) +
      '<rect x="113" y="12" width="32" height="73" fill="#f3dfaf" stroke-dasharray="3 4"/>',
    '<path d="M12 84H248M80 80V18H180V80M70 18H190M130 18V58M104 58H156M90 71H170M98 39L162 25" stroke-width="6"/><path d="M190 65H238L244 81H196ZM15 65H64L70 81H22Z" fill="#dbb47c"/>' +
      rep(
        4,
        (j) =>
          '<path d="M' + (21 + j * 6) + " 40v20M" + (207 + j * 6) + ' 40v20"/>',
      ),
    '<g transform="rotate(-14 130 50)"><circle cx="72" cy="50" r="27" stroke-width="9"/><circle cx="72" cy="50" r="18" stroke-width="2"/><path d="M100 50H216M180 50V70H189V60H206V72H216V50" stroke-width="9"/><path d="M112 40V60M122 40V60M165 40V60" stroke-width="4"/></g>',
    '<path d="M8 87Q42 69 70 84T136 84T196 82T252 86M95 80L110 30H144L157 80M108 30V17L127 5L146 17V30ZM100 30H155M117 30V17H137V30M108 46H147M103 60H151" stroke-width="3"/><path d="M144 21L252 5V48Z" fill="#c59b59" opacity=".45"/>',
  ][sheet(k)];
  return (
    '<svg class="etching" aria-hidden="true" viewBox="0 0 260 100" fill="none" stroke="#573f2e" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">' +
    icon +
    "</svg>"
  );
}
function recapLine(i) {
  const p = current().p;
  if (i === 1)
    return (
      "Une fois les témoins placés, la ligne " +
      p[N-1][1] +
      " et la colonne " +
      p[N-1][0] +
      " restent libres. " +
      D.victim +
      " était en " +
      p[N-1] +
      "."
    );
  if (i === 2) {
    let j = E.duo(p)[0];
    return (
      "<strong>" +
      names[j] +
      "</strong>, en " +
      p[j] +
      ", partageait la pièce de " +
      D.victim +
      ". Les autres suspects se trouvaient ailleurs."
    );
  }
  const t = trace(),
    q = t[idx === 4 ? N-2 : 1];
  return q.duo
    ? "Deux positions restaient possibles pour " +
        names[q.i] +
        ". Une seule respecte la règle du duo."
    : E.people[q.i].text +
        " " +
        (q.why.length ? language(q.why[0]) + ". " : "") +
        "La seule position possible était " +
        q.c +
        ".";
}
function language(text) {
  return text
    .replace(/ de ([AÉÈEIOU])/g, " d’$1")
    .replace("avec 0 suspect(s)", "sans aucun suspect")
    .replace("avec 2 suspect(s)", "avec deux suspects");
}
function explainMap(i) {
  let p = current().p;
  if (i === 0) {
    let q = trace()[idx === 4 ? N-2 : 1];
    p = q.p;
    explain = [q.c];
  } else if (i === 1) explain = [p[N-1]];
  let r = '<div class="mini">' + map(true, p) + "</div>";
  explain = [];
  return r;
}

// Adapt only existing one-cell objects. Same drawing in the plan and the legend.
function fitting99(o,sample){
 if((!D.hill&&D.mode!=='courrier')||S.clear||o.cells.length!==1)return '';
 const n=D.day||[1,2,4,6,7][D.hill-1],c=o.cells[0],x=c.charCodeAt(0)-65,y=+c[1]-1;
 const [wood,metal,felt]=[['#854321','#ffdc78','#136054'],['#355353','#c1dcda','#39786e'],['#66391e','#d1b573','#366c87'],['#1f4454','#bfd5da','#336589'],['#89502d','#f7ddb3','#cbad73'],['#6d2c19','#e6ac50','#9f2926'],['#452219','#e19652','#3b5055']][n-1];
 const rect=(x,y,w,h,r,f,s='#291b18',sw=1.5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
 const bar=(d,col=metal,width=1)=>'<path d="'+d+'" stroke="'+col+'" fill="none" stroke-width="'+width+'"/>';
 let v='';
 if(o.kind==='chaise'){
  v=rect(9,8,32,35,6,wood)+rect(12,13,26,26,5,felt,metal)+rect(6,5,38,10,4,wood)+bar('M10 8H40M15 36V17H35',metal,1.3)+bar('M9 18V38M41 18V38',wood,4);
  v+=bar('M9 10Q25 5 41 10M14 31V17H36','#fff6bd',.85)+bar('M11 41H39M11 14H39','#190f0c',2);
  if(n!==6)v+=bar('M18 20V32M23 20V32M28 20V32M33 20V32','#fff3bd55',1);
  if(n===6)v+=bar('M14 24H36M14 30H36M21 16V38M29 16V38','#5f1714',1.2)
 }else if(o.kind==='étagère'){
  v=rect(6,3,38,44,2,wood)+rect(9,6,32,38,1,'#291d19',metal);
  for(let j=0;j<4;j++)for(let i=0;i<3;i++){
   let l=10+i*10,h=7+j*9;
   if(n!==4&&n!==7){
     v+=rect(l,h,9,8,0,'#2c1a14',wood,.6)+rect(l+1,h+1,3,7,0,['#ce9842','#426259','#913b28'][(i+j)%3],wood,.2)+rect(l+5,h+2,3,6,0,['#aed8be','#bd6728','#daae68'][j%3],wood,.2)+bar('M'+l+' '+(h+8)+'h10',metal,.9);continue
   }
   v+=rect(l,h,9,8,0,n===4?felt:wood,metal,.7)+bar('M'+(l+2)+' '+(h+3)+'h5',n===7?'#ffebc1':metal,2)
  }
 }else if(o.kind==='table'){
  v=rect(3,10,44,32,3,wood)+rect(5,9,40,29,2,n===5?'#ceab74':wood,metal,2)+bar('M8 14H42M8 32H42',metal,.8);
  v+=bar('M7 16h33M8 20h15m3 0h17M8 25h34M7 29h32','#f3db994f',1)+bar('M8 38H42','#3c2314',2.2);
  if(n===5)v+=bar('M9 17v4m4-4v2m4-2v4m4-4v2m4-2v4m4-4v2m4-2v4m4-4v2','#694319');
  if(n===1)v+=bar('M9 28V18H41V28',metal,3)
 }
 if(!v)return '';
 return '<svg viewBox="0 0 50 50" aria-hidden="true" class="craft99 '+(sample?'sample':'')+'" style="'+(sample?'':'left:'+100*x/N+'%;top:'+100*y/N+'%;width:'+100/N+'%;height:'+100/N+'%')+'">'+v+'<path d="M5 4H45L5 27Z" opacity=".12" fill="#fff3c6"/></svg>'
}
function meuble17(o,sample){
 if(o.cells.length!==1)return ''
 const c=o.cells[0],x=c.charCodeAt(0)-65,y=+c[1]-1
 const bois='#794428',or='#f1c47b',nuit='#342115'
 const cadre=(x,y,w,h,r,fill,stroke=nuit)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>'
 const trait=(d,col=or,w=2)=>'<path d="'+d+'" stroke="'+col+'" fill="none" stroke-width="'+w+'"/>'
 let v=''
 switch(o.kind){
 case 'chaise':v=cadre(10,9,30,33,6,bois)+cadre(13,13,24,25,5,D.black?'#662640':'#126258',or)+cadre(6,5,38,10,4,bois)+trait('M10 8H40M10 17v18M40 17v18')+trait('M20 24h2m6 0h2','#fff6b8',3);break
 case 'caisse':v=cadre(4,4,42,42,2,'#ac6638')+cadre(9,9,32,32,1,'#794022')+trait('M17 10v30M25 10v30M33 10v30','#492518',1.7)+trait('M8 8L42 42M8 42L42 8',nuit,8)+trait('M8 8L42 42M8 42L42 8','#efb361',4.4);break
 case 'table':v=cadre(3,10,44,32,6,'#492419')+cadre(3,7,44,32,6,'#854322')+cadre(6,10,38,26,4,'#ad6232',or)+trait('M9 15h32M10 30h30M8 26l13 -2 21 1','#6b3422',1.1);break
 case 'étagère':v=cadre(4,3,42,44,3,'#472d22')+trait('M7 6H43M7 24H43M7 43H43',or,3)
 for(let j of [9,28])for(let n=0;n<6;n++)v+=trait('M'+(10+n*6)+' '+(j+n%3)+'v'+(12-n%3),['#b75538','#cda871','#49857e','#eabc64','#9d4840','#5690a7'][n],4.7)
 break
 default:return ''
 }
 return '<svg aria-hidden="true" class="craft99 objet17 '+(sample?'sample':'')+'" viewBox="0 0 50 50" style="'+(sample?'':'left:'+100*x/N+'%;top:'+100*y/N+'%;width:'+100/N+'%;height:'+100/N+'%')+'">'+v+'<path d="M4 4H46L5 22Z" fill="#fff5be" opacity=".14"/></svg>'
}

// The art layer never supplies collision or deduction data.
const materials=[
 ["dbad75 a5c5b8 e4cfac c5afa1 d6be93 b5cfc4","462c23","efbf72","wood"],
 ["9ac2c6 dcc49e b5c5d2 b2c2ac d9ad8a 92b1bf","133945","ffc457","slate"],
 ["beb8d0 e5cea2 a9bccc dabbad b2c3ad d6c0a3","352d48","f4cf89","stone"],
 ["e5d7b6 9eb5b4 d8ac94 b4c3ce c7b489 cec7af","263642","fcad79","paper"],
 ["cfad80 98b6ac d6bf9e b5a597 e3ce97 a6babe","442f27","e2bb70","wood"],
 ["8ab4ba e1d2b2 bbc7cc c7b090 92a9ad d7c4a4","203e48","ffecba","stone"],
 ["9faebd c89b77 a4c1bc d0b990 9cb7ca d4b9ac","172f49","fcad69","deck"],
 ["e0ba8a c19497 d8c5a5 99b6ab d4a484 baa5b4","551e32","f9c770","wood"],
 ["9fc7d6 e8dab9 b5d2c1 a7bcdf d6bca2 c3d4dc","193f77","fbecd2","tile"],
 ["d1a26f b5b991 e5c693 a6bab1 d3a495 c5b9a2","3a281f","edb56f","tile"],
 ["aab5ac d7bda0 95b7c0 b8aa96 a2c1b6 dcc494","1e414a","f4dd9d","deck"],
 ["c2bda5 91b5c3 dbc597 b4c4bf d5ac88 a5b7cd","143e49","ffd775","slate"],
 ["d5ae8c a9c5c6 b3b4cf dbbf91 96bfb2 dca499","2b3944","ffcb76","tile"]
];
function sprite(o,legend=false){
 if(o.kind==='coffre')return safe14(o,legend);
 const craft=meuble17(o,legend)||fitting99(o,legend);if(craft)return craft;
 let k=["chaise","étagère","plante","table","valise","caisse","coffre","presse","orgue","piano","lit"].indexOf(o.kind);
 if(k===3&&o.cells.length===2)k=11;
 if(k<0)return legend?'<span class="rugIcon"></span>':"";
 let x=o.cells[0].charCodeAt(0)-65,y=+o.cells[0][1]-1;
 return '<span aria-hidden="true" class="prop '+(k>=10?"long ":"")+ (legend?'sample':'')+'" style="background-position:'+((k%4)*100/3)+'% '+(Math.floor(k/4)*50)+'%;'+(legend?'':'left:'+((x+.067)*100/N)+'%;top:'+((y+.067)*100/N)+'%;height:'+((o.cells.length-.134)*100/N)+'%;')+'"></span>'
}
function rug(o){const idx=D.decor??idIndex.get(D.id);
 const elbow=o.cells.length===3;
 const path=elbow?'M0 0H120V120H60V60H0Z':'M0 0H120V60H0Z';
 let color=['882e32','884132','48437a','833637','305953','40576f','874230','97384b','205f97','873d32','295c69','84402b','854334'][idx];
 return '<g stroke-linejoin="round"><path d="'+path+'" stroke="#422821" stroke-width="3" fill="#'+color+'"/><path d="'+path+'" fill="none" stroke="#f8cb82" stroke-width="8"/><path d="'+path+'" stroke="#602d26" fill="none" stroke-width="4"/><path d="'+path+'" stroke="#f4dc9e" stroke-dasharray="2 4" fill="none" stroke-width="2"/>'+
 rep(o.cells.length,j=>'<g transform="translate('+(j?90:30)+' '+(j===2?90:30)+')"><path d="M0 -21L9 -10L21 0L10 10L0 21L-10 10L-21 0L-10 -10Z" fill="#e1ae61" stroke="#fff1ba"/><path d="M0 -14L5 -5L14 0L5 5L0 14L-5 5L-14 0L-5 -5Z" fill="#'+color+'"/><circle r="3" fill="#ffdb88"/></g>')+'</g>'
}
function makePlan(){
 const idx=D.decor??idIndex.get(D.id);
 const L=60*N;
 const clear=S.clear, variant=idx===1&&document.documentElement.dataset.study==='dark';
 let [colors,wall,trim,kind]=materials[idx];colors=colors.split(' ').concat(['a6c2d1','dcb48b','a4b99e']);wall='#'+wall;trim='#'+trim;
 if(D.series&&!clear){
 colors=['eadac0 c8b09a ded3b5 b2c7b2 e0bc88 b4c6cf','efe4cc a6bbc7 d6c2a2 e1c7bb b3beb0 ebd5a9 a6b5c2','8ac3ac cde1bd b0d5d4 e1d2b9 a9bda0 e6c790','bbc5dc c8dad6 bfaac3 f3dfbd e1c3ba a3c0c6 c2b69a','ceac76 b9c6a9 e5c889 abb7bf d0a594 cabcad d9bb8a a6bfbd','ce9d90 cba974 e5d4af aebcca cfaebb b0c1a8','9fb3bb bdc3b0 d2af8d aec6be d8c7a6 a3b1b8 d4bba6 a5bec4 bda99f'][D.day-1].split(' ');
 kind=['stone','paper','tile','slate','wood','wood','deck'][D.day-1]
 }
 let out='',walls='',labels='',edges='',decor=D.hill?'':D.mode?border96(D,L):'',sprites='',rugs='';
 const pos=c=>[60*(c.charCodeAt(0)-65),60*(+c[1]-1)];
 const box=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>';
 const line=(d,s,w=1)=>'<path fill="none" stroke="'+s+'" stroke-width="'+w+'" d="'+d+'"/>';
 let defs=
 '<linearGradient id="wash" x1="0" x2="1" y1="0" y2=".6"><stop stop-color="#fff5c7" stop-opacity=".47"/><stop offset=".34" stop-color="#fff9dc" stop-opacity=".05"/><stop offset="1" stop-color="#122235" stop-opacity=".19"/></linearGradient>'+
 '<linearGradient id="edge" x2="0" y2="1"><stop stop-color="#321c10" stop-opacity=".28"/><stop offset="1" stop-opacity="0"/></linearGradient>';
 const motif17=[
 'M0 12h60M0 24h60M0 36h60M0 48h60M16 0v12M39 12v12M24 24v12M9 36v12M43 48v12',
 'M0 30h60M15 0v30M45 30v30',
 'M0 20h60M0 40h60M20 0v60M40 0v60M17 20l3 -3 3 3 -3 3Z M37 40l3 -3 3 3 -3 3Z']
 if(!clear)defs+=motif17.map((d,i)=>'<pattern id="grain'+i+'" width="60" height="60" patternUnits="userSpaceOnUse"><path d="'+d+'" stroke="#2b2118" stroke-opacity=".16" stroke-width="1.25" fill="none"/></pattern>').join('')
 for(let c of E.cells){
  let [x,y]=pos(c),r=E.room(c),n=r.charCodeAt(0)-65;
  out+=box(x,y,60,60,'#'+colors[n])
  if(!clear)out+=box(x,y,60,60,'url(#grain'+(/bain|cuisine|serre/i.test(D.labels[r])?2:/cour|quai|hall/i.test(D.labels[r])?1:n%3)+')');

  if(x&&E.room(String.fromCharCode(c.charCodeAt(0)-1)+c[1])!==r)walls+='M'+x+' '+y+'v60';
  if(!y||E.room(c[0]+(+c[1]-1))!==r){
    if(y)walls+='M'+x+' '+y+'h60';
    if(!clear)edges+=box(x,y,60,12,'url(#edge)');
  }
 }
 if(!clear){
  out+=box(0,0,L,L,'url(#wash)')+edges;
  if(variant)out+=box(0,0,L,L,'#0e304980');
  let glow=['#fcffdb','#d7faff','#fff1bb','#f9ebce','#ffdd8e','#fffdea','#bddbfc','#ffcc7c','#dbffff','#ffe69c','#d2f6ef','#fffaaf','#ffdfb4'][idx];
  if([0,7,11].includes(idx))out+='<g opacity=".26">'+rep(4,j=>line('M'+(335-j*32)+' 360l'+(idx===11?-230:-108)+' -'+(idx===0?120:360),idx===2?['#ffe495','#93eaff','#f8a5ae','#ffffdc'][j]:glow,26))+'</g>';
  if(variant)out+='<g opacity="'+(variant?.7:.4)+'">'+rep(75,j=>line('M'+(j*87%353)+' '+(j*j*17%354)+'l'+(6+j%15)+' -1',glow,j%3+.5))+'</g>';
  if(idx===3)out+='<g opacity=".16">'+rep(90,j=>'<circle cx="'+j*137%359+'" cy="'+j*j*41%359+'" r="'+(j%3+.4)+'" fill="#233756"/>')+'</g>';
  if(idx===4||!idx)out+=rep(24,j=>box(5+j*7,4,6,6+j%4,['#623524','#8b5630','#294a47','#9f4f3e'][j%4]));
  if(!D.mode&&idx===1)decor+=rep(30,j=>box(j*12+1,353,9,4,trim))+line('M3 5H357',trim,2);
  if(idx===2)decor+=rep(3,j=>line('M4 '+(2+j*2)+'h'+(L-8)+'',trim,.6))+rep(N*2-1,j=>'<circle cx="'+(15+j*32)+'" cy="'+(3+j%3)+'" r="2" fill="'+trim+'"/>');
  if(idx===3)decor+=rep(4,j=>line('M'+(j%2?L-17:7)+' '+(j<2?9:L-9)+'h10m-5 -5v10',trim,2));
  if(!D.mode&&idx===4)decor+=rep(N,j=>box(L-29,14+j*60,26,6,['#bc633a','#35655e','#ad8139'][j%3]));
  if(!D.mode&&idx===0)decor+=line('M182 355h174M182 350h174'+rep(8,j=>'M'+(184+24*j)+' 350v5'),'#508186',1.5);
  if(!D.mode&&idx>=5&&idx<12)decor+=rep(18,j=>line('M'+(10+20*j)+' 355'+['l4 -2 4 2 4 -2','h8','l5 -3 5 3','l4 -3 4 3 -4 3Z','v-3m4 3v-4m4 4v-3','h3m3 0h6','l5 -3 5 3 -5 2Z'][idx-5],trim,1.7));
 }
 for(let o of D.objects){
  let [x,y]=pos(o.cells[0]);
  if(o.kind==='tapis')rugs+='<g transform="translate('+(x+6)+' '+(y+6)+') scale(.9 '+(o.cells.length===2?.8:.9)+')">'+rug(o)+'</g>';
  else sprites+=sprite(o);
 }
 if(D.black&&!clear){wall=['#482820','#103f33','#402b47'][D.black-1];trim=['#f3d9a1','#ffd17a','#f7d8ad'][D.black-1]}
 if(D.bank14&&!clear){wall=D.bank14<4?'#44291f':'#143c3b';trim=D.bank14<4?'#ffc989':'#ffe6ac'}
 const tile=[0,1,2,3,4,7,5,0,6,4,5,2,6][idx],depth=[.32,.36,.46,.54,.27,.39,.33,.27,.23,.27,.44,.28,.36][idx];
 const surface=clear?'':'<div class="surface '+(tile>=4?'coastal':'')+'" style="background-position:'+((tile%2)*100)+'% '+(tile%4>1?100:0)+'%;opacity:'+(depth*.62)+'"></div>';
 const start='<svg viewBox="0 0 '+L+' '+L+'" aria-hidden="true">';
 if(D.hill&&!clear){decor=trim10(D.hill,L);wall=['#482b20','#163a34','#202634','#502424','#142436'][D.hill-1];trim='#ffdfa8'}
 if(D.mode==='courrier'&&!clear){
   const palette=D.series?["#67432a","#343446","#155344","#465974","#6a401b","#622134","#253f46"]:['#683a26','#24444b','#193645','#193c5b','#73441e','#582924','#261e2b'];
   wall=palette[D.day-1];trim=['#efc378','#c0d8cf','#80cdda','#f7eed0','#ffedac','#ffb768','#e0a578'][D.day-1];
   decor='<rect x="3" y="3" width="'+(L-6)+'" height="'+(L-6)+'" fill="none" stroke="'+trim+'" stroke-width="2.8" stroke-dasharray="'+['40 2','3 12','80 5','9 3 2 3','4 3','28 3','14 2 3 2'][D.day-1]+'"/>';
  }
 return start+'<defs>'+defs+'</defs>'+out+'</svg>'+(D.hill&&!clear?'<div class="floor99 hill'+D.hill+'"></div>':D.mode==='courrier'&&!clear&&!D.series?'<div class="floor99 floor'+D.day+'"></div>':surface)+'<svg viewBox="0 0 '+L+' '+L+'" aria-hidden="true">'+rugs+line(walls,'#211917',5.5)+line(walls,trim,1.15)+'<rect width="'+L+'" height="'+L+'" fill="none" stroke="'+wall+'" stroke-width="13"/>'+decor+labels+'</svg><div class="props" aria-hidden="true">'+sprites+'</div>';
}

const plans = new Map();
function plan() {
  const key = idx + "-" + D.version+"-"+N+"-"+ S.clear;
  if (!plans.has(key)) plans.set(key, makePlan());
  return plans.get(key);
}
let brief = false,
  exam = "",
  focusObject = "",
  explain = [],
  offline = "",
  fold = false;
function termRule(r){return r?.[0]==="and"?r[1]:r}
function termText(i){
 let text=E.people[i].text,r=termRule(E.people[i].rule);
 if(!r)return text;
 let word=r[0]==="room"?D.labels[r[1]]:lex14(r[1]);
 if(r[0]==="room"&&word==="Plans")word="salle des plans";
 return text.replace(new RegExp(word,"i"),v=>btn("locate:"+i,v,"term"))
}
function clue(i, pin = false) {
  let text=termText(i);
  return (
    '<div class="statement ' +
    (pin ? "pinned" : "") +
    '"><span>' +
    text +
    "</span>" +
    btn(
      pin ? "fold" : "pin",
      pin ? "Réduire" : S.pin === i ? "Détacher" : "Épingler",
      "pin",
    ) +
    "</div>"
  );
}
function inspect(c) {
  let r = E.room(c),
    objs = [
      ...new Set(
        D.objects
          .filter((o) => o.cells.some((x) => E.room(x) === r))
          .map((o) => lex14(o.kind)),
      ),
    ].join(", ");
  return (
    (current().p.includes(c)?face(current().p.indexOf(c)):'')+'<span class="inspection">' +
    describe(c) +
    "<br>Dans cette pièce · " +
    (objs || "sol libre") +
    "</span>" +
    btn("resume", "Retour")
  );
}
function shortStatement(i) {
  let text=termText(i);
  return text;
}
function notebook() {
  if(moving>=0)return '<span>Déplacer '+names[moving]+' · Touchez une case libre.</span>'+btn('cancelMove','Annuler');
  let i = S.sel,
    other = S.pin >= 0 && S.pin !== i;
  if (S.mode === 3)
    return exam
      ? inspect(exam)
      : "<span>Touchez une case pour examiner sa pièce et ses objets.</span>" +
          btn("resume", "Retour");
  if (i < 0)
    return N>6?"<span>Touchez un portrait. Agrandir permet de parcourir le plan avec les quatre flèches.</span>":"<span>Touchez un portrait pour lire sa déclaration, puis une case pour le placer.</span>";
  return '<div class="paper"><div class="statement"><span>'+termText(i)+'</span>'+
    btn("read97",other?"Lire +":"Lire","read97",'aria-label="Lire la déclaration de '+names[i]+(other?' et celle de '+names[S.pin]+' épinglée':'')+'"')+
    btn("pin",S.pin===i?"Détacher":"Épingler","pin",pressed(S.pin===i)+' aria-label="'+(S.pin===i?'Détacher ':other?'Remplacer le témoignage épinglé par celui de ':'Épingler ')+names[i]+'"')+'</div></div>';
}
function historyText() {
  let p = current().p,
    old = S.hist[S.at - 1];
  if (!old) return "";
  let k = p.findIndex((c, j) => c !== old.p[j]);
  if (k >= 0) return names[k] + " · " + (p[k] || "pion retiré");
  let c = E.cells.find(
    (x) => (old.notes[x] || 0) !== (current().notes[x] || 0),
  );
  return c ? "Note modifiée en " + c : "";
}
function trace() {
  let p = Array(N).fill(null),
    out = [];
  for (let n = 0; n < N; n++) {
    let q = E.step(p);
    if (!q.c) break;
    p[q.i] = q.c;
    out.push({ ...q, p: p.slice() });
  }
  return out;
}
function proof(k) {
  let steps = trace(),
    q = steps[k];
  if (!idx&&k === 6) {
    explain = E.cells.filter((c) => E.room(c) === "A");
    panel(
      "Deux témoins, une pièce",
      '<div class="mini">' +
        map(true) +
        "</div><p>" +
        names[0] +
        " et " +
        names[1] +
        " occupent déjà la bibliothèque. C’est permis. Si " +
        D.victim +
        " y était aussi, deux suspects partageraient sa pièce. Il en faut exactement un.</p>" +
        primary("why:1", "Revoir le placement de " + names[1]),
    );
  } else {
    explain = [q.c];
    let why =
      q.i === N-1&&!D.black
        ? "Il ne reste que la ligne " +
          q.c[1] +
          " et la colonne " +
          q.c[0] +
          "."
        : q.why.length
          ? q.why.join(". ") + "."
          : "Le témoignage ne désigne qu’une case accessible.";
    panel(
      "Pourquoi ? · " + (k + 1) + "/"+N,
      '<div class="mini">' +
        map(true, q.p) +
        "</div><p>" +
        E.people[q.i].text +
        "</p><p>" +
        language(why) +
        "</p><h3>" +
        names[q.i] +
        " · " +
        q.c +
        '</h3><div class="row">' +
        (k ? btn("why:" + (k - 1), "Précédent") : "") +
        (k < N-1 ? btn("why:" + (k + 1), "Suivant") : btn("close", "Terminé")) +
        "</div>" +
        (!idx ? wide("why:6", "La bibliothèque à deux") : ""),
    );
  }
  explain = [];
}
function ending(i) {
  if(i===4)return bilan();
  let p = current().p,
    n = names[E.duo(p)[0]],
    r = D.labels[E.room(p[N-1])],
    ch = D.chapter||chapters[idx];
  return (
    "<small>" +
    tag(idx) +
    " · " +
    (i + 1) +
    " / 5</small><h2>" +
    ["Le plan à " + ch[2], "La dernière case", r, ch[3], "Affaire classée"][i] +
    "</h2>" +
    (i < 3 ? explainMap(i) : i === 3 ? evidence(idx) : scene(idx, "recap")) +
    "<p>" +
    [
      recapLine(0),
      recapLine(1),
      recapLine(2),
      ch[9].replace("{n}", n),
      fmt(S.ms) +
        " · " +
        S.hints.length +
        " aide(s) · " +
        S.tries +
        " tentative(s)",
    ][i] +
    "</p>" +
    (i < 3
      ? wide(
          "why:" + (!idx && i === 2 ? 6 : [idx===4?N-2:1,N-1,N-2][i]),
          "Pourquoi ?",
        )
      : "") +
    (i === 4
      ? (idx < 4
          ? primary("open:" + (idx + 1), "Suite · " + titleAt(idx + 1))
          : idx === 4 && complete()
            ? primary("epilogue", "Lire l’épilogue")
            : primary("watch", "Affaires de garde")) +
        wide("replay", "Revoir la conclusion") +
        wide("reset", "Rejouer ce dossier")
      : primary("next", "Suite") + btn("finish", "Passer au bilan", "plain"))
  );
}
// One orientation per testimony, without coordinates or solution lookup.
const orientations=[
 ["Combien de chaises voyez-vous au manoir ?","Repérez l’étagère. Quels côtés donnent sur la bibliothèque ?","Suivez tout le contour du tapis, y compris son retour.","Le lit couvre deux lignes. Laquelle est encore libre ?","Comparez la verrière et la ligne indiquée."],
 ["Suivez la ligne du quai sud en vérifiant les obstacles.","Écartez les diagonales autour de la valise et vérifiez la cloison.","Les deux losanges appartiennent au même tapis. Comparez leurs colonnes.","Depuis la plante, suivez les côtés du pot sans traverser de mur.","Examinez la valise depuis la quatrième ligne."],
 ["Isolez la partie de la chapelle qui croise la ligne indiquée.","Distinguez le siège à dossier des tuyaux de l’orgue.","Sur le tapis, quelle colonne est déjà prise ?","Comparez les côtés des tuyaux de l’orgue avec les murs de la tribune.","Cherchez les voisins directs de l’étagère dans sa pièce."],
 ["Le tapis traverse deux colonnes. Vérifiez les deux.","Distinguez la presse à roue de la caisse. Examinez les côtés de la presse.","Dans le dépôt, quelles colonnes restent libres entre les obstacles ?","Ne gardez que les côtés de la plante dans sa pièce.","Repérez le dossier rouge de la chaise dans l’imprimerie."],
 ["Examinez chaque extrémité du tapis au regard des colonnes prises.","Pour chaque possibilité du cabinet, combien de suspects resteraient auprès de la victime ?","Dans la salle Index, écartez les rayonnages de la ligne indiquée.","Comparez la ligne citée et les obstacles de la salle des plans.","Le coffre-fort a une roue dorée. Vérifiez ses voisins du même côté des murs."],
 ["Comparez les côtés de chaque caisse en bois de la digue.","Dans la cale, écartez les obstacles avant de comparer les axes.","Examinez les côtés libres de la table, sans compter les coins.","Les deux moitiés du tapis de la digue ont-elles une colonne libre ?","Distinguez la chaise du couchage dans le dortoir."],
 ["La valise a une poignée. Écartez les caisses avant de chercher ses voisins.","Vérifiez la limite de la pièce autour de la plante du bac.","Quel meuble du bac possède un dossier rouge ?","Sur le tapis du bac, comparez les colonnes aux poses précédentes.","Croisez le poste et la ligne citée, même si les murs interrompent le dessin."],
 ["Comparez les contours des tables du théâtre, y compris la plus longue.","Suivez la frange du tapis et comparez ses deux colonnes.","Dans la régie, suivez la ligne annoncée entre les cloisons.","Seuls les côtés du piano comptent, même si son couvercle est oblique.","Repérez le siège rembourré du théâtre."],
 ["Commencez par les cases praticables du hall de la faïencerie.","Les carreaux décorés du sol ne font pas partie du tapis à franges.","Examinez toutes les caisses à croisillons, chacune dans sa pièce.","Isolez la ligne citée à l’intérieur du four.","Cherchez la chaise rouge parmi les tables des artisans."],
 ["Pour le piano du café, comparez les bords aux murs de la salle.","Suivez le tapis du café d’un losange à l’autre.","Le vestiaire suffit à limiter la recherche. Quels axes y sont libres ?","Suivez la troisième ligne du quai.","Comptez les côtés de la plante qui restent dans la même pièce."],
 ["Repérez la poignée de la valise du quai, puis ses côtés libres.","La plante de l’embarcadère est un obstacle. Examinez ses voisins directs.","Sur le quai, cherchez le siège à dossier, sans le confondre avec une caisse.","Examinez les bords de la bibliothèque de l’embarcadère.","Quelle moitié du tapis du quai garde une colonne libre ?"],
 ["Repérez le dossier capitonné du siège du musée.","Délimitez la tour avant de vérifier les axes.","Le tapis du phare couvre deux colonnes. Comparez-les.","Dans le musée, isolez la ligne annoncée et écartez les rayonnages.","Trouvez le coffre-fort à volant du phare, puis contrôlez les murs autour de lui."]
];
function firstLead(i,duo){
 if(E.people[i].lead)return E.people[i].lead;
 if(i===N-1)return "Pour "+D.victim+", croisez la ligne et la colonne encore libres.";
 return orientations[idx][i]+(duo&&idx!==4?" Vérifiez aussi qui resterait avec la victime.":"");
}

const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const portraits17=new Map()
function face(i){
 if(S.phase==='guide')return drawFace17(i)
 const key=D.id+'/'+D.version+'/'+names[i]
 if(!portraits17.has(key))portraits17.set(key,drawFace17(i))
 return portraits17.get(key)
}
function drawFace17(i) {
  if(S.phase!=='guide'){
   const [sheet,slot]=portraits99[D.id+'/'+names[i]]||portraits99[CAT[idx].id+'/'+names[i]];
   const [w,h]=({medaillons:[3,9],base:[6,5],extra:[3,2],locals:[6,7],port:[3,3],marees:[7,4],hauts:[7,6]})[sheet]||[7,7];
   return '<span class="portrait '+sheet+'" aria-hidden="true" data-face="'+sheet+'-'+slot+'" style="background-position:'+slot%w*100/(w-1)+'% '+Math.floor(slot/w)*100/(h-1)+'%"></span>'
  }
  let skin = ["#edc39a", "#d7a47e", "#f4cba3", "#995f41", "#e0ab86", "#cea17f"][
      i
    ],
    hair = ["#3c2531", "#392f2a", "#923f2c", "#201f25", "#1c252e", "#d1c5ae"][
      i
    ],
    coat = ["#284e55", "#483643", "#823e34", "#293b52", "#235552", "#44464b"][
      i
    ];
  return `<svg viewBox="0 0 60 60" aria-hidden="true" style="border-radius:50%;background:#dfcaa7"><g fill="${hair}">${['<circle cx="23" cy="13" r="12"/><ellipse cx="30" cy="24" rx="18" ry="19"/>', '<path d="M15 27Q8 0 34 6Q50 3 45 29"/>', '<path d="M8 44Q6 -4 35 5Q53 5 51 46Z"/>', '<ellipse cx="30" cy="19" rx="16" ry="14"/>', '<path d="M10 41Q5 3 29 4Q51 2 50 40Z"/>', '<ellipse cx="30" cy="21" rx="17" ry="16"/>'][i]}</g><path fill="${coat}" d="M0 60Q3 42 23 41H37Q57 43 60 60"/><path fill="#fff3d4" d="M17 43L30 59L43 43L35 39H24Z"/><path fill="${skin}" d="M24 33H36V42L30 48L24 42Z"/><path fill="${skin}" d="M16 19Q28 3 44 18L42 31Q39 40 30 41Q20 39 18 31Z"/><path fill="#70361f" opacity=".2" d="M30 14L30 25L27 31H31V40Q45 37 44 17Z"/><path d="M20 22l7 1M33 23l7 -1M27 35h6" stroke="#522e27" fill="none" stroke-width="1.5"/><path d="M22 26h4M34 26h4" stroke="#20252a" stroke-width="2.4"/><path fill="${hair}" d="${["M14 24Q22 23 33 11L46 23Q43 1 24 9Z", "M14 21L44 14Q38 1 13 13Z M22 34Q30 27 38 34L30 33Z", "M14 23Q29 19 29 10Q38 21 45 20Q30 -6 14 18Z", "M16 19Q29 13 44 19L40 12H20Z M17 26L26 35H34L43 26Q42 43 30 43Q19 42 17 26", "M14 21H46Q31 -6 14 19Z", "M12 21L25 11L42 16Q27 0 12 14Z M20 36L29 31L40 36L30 34Z"][i]}"/>${i === 5 || i === 0 ? '<g fill="none" stroke="#392c29"><circle cx="24" cy="26" r="5"/><circle cx="36" cy="26" r="5"/><path d="M29 26h2"/></g>' : ""}</svg>`;
}

const variants=new Map([...typeof CLASSIC==="undefined"?[]:CLASSIC,...typeof PRIOR==="undefined"?[]:PRIOR,...CAT].map(d=>[d.id+"/"+d.version,d]));
function layout(k,s){
 const current=CAT[k];
 if(s==null)return current;
 const data=variants.get(current.id+"/"+s.version);
 if(!data)throw Error("Variante de dossier inconnue");
 return data
}
const fresh = (D = CAT[idx], E = engines[idx]) => ({
  schema: 1,
  clock:{version:1,assisted:false,reliable:true,open:false,first:null,support:[]},
  noteWidth:D.rooms.length,
  pin: -1,
  clear: false,
  before: 0,
  results: [],
  id: D.id,
  version: D.version,
  ids: E.people.map((p) => p.id),
  run: crypto.getRandomValues(new Uint32Array(2)).join("-"),
  phase: "intro",
  page: 0,
  sel: -1,
  mode: 0,
  all: false,
  hist: [{ p: Array(D.rooms.length).fill(null), notes: {} }],
  at: 0,
  ms: 0,
  hints: [],
  tries: 0,
  record: null,
  prefs: {
    sound: false,
    drag: false,
    motion: false,
    contrast: false,
    large: false,
    vibe: false,
    music: 20,
    rain: 35,
    fx: 55,
  },
});
const integer = (n, max = 1e12) => Number.isInteger(n) && n >= 0 && n <= max;
const templates99 = new WeakMap();
function checkGame(s, k) {
  let D=layout(k,s),E=D===CAT[k]?engines[k]:engine(D),width=D.rooms.length;
  if(!templates99.has(D))templates99.set(D,fresh(D,E));
  let f = templates99.get(D),
    assert = (x) => {
      if (!x) throw Error("Données invalides");
    };
  assert(
    s.schema === 1 && (s.noteWidth??6)===width &&
      s.id === D.id &&
      s.version === D.version &&
      JSON.stringify(f.ids) === JSON.stringify(s.ids) &&
      /^\d+-\d+$/.test(s.run) &&
      typeof s.run === "string",
  );
  assert(
    integer(s.sel + 1, width) &&
      typeof s.sel === "number" &&
      integer(s.mode, 3) &&
      typeof s.all === "boolean" &&
      integer(s.ms) &&
      integer(s.tries) &&
      Array.isArray(s.hints) &&
      s.hints.every((x) => typeof x === "string" && x.length < 120),
  );
  assert(
    Object.keys(f.prefs).every((k) =>
      typeof f.prefs[k] === "boolean"
        ? typeof s.prefs[k] === "boolean"
        : integer(s.prefs[k], 100),
    ),
  );
  assert(
    Array.isArray(s.hist) &&
      s.hist.length <= 61 &&
      integer(s.at, s.hist.length - 1),
  );
  for (let a of s.hist) {
    assert(
      Array.isArray(a.p) &&
        E.legal(a.p) &&
        a.notes &&
        typeof a.notes === "object" &&
        !Array.isArray(a.notes),
    );
    for (let [c, m] of Object.entries(a.notes))
      assert(E.open(c) && integer(m, 2**(2*width+1)-1));
  }
  assert(
    ["intro", "guide", "choice", "play", "end"].includes(s.phase) &&
      integer(s.page, { intro: 2, guide: 5, end: 4 }[s.phase] ?? 0),
  );
  let r = s.record;
  if (r !== null)
    assert(
      typeof r.run === "string" &&
        /^\d+-\d+$/.test(r.run) &&
        integer(r.ms) &&
        integer(r.hints) &&
        integer(r.tries) &&
        r.tries > 0,
    );
  if (s.phase === "end") assert(r && s.tries > 0 && E.valid(s.hist[s.at].p));
  if (s.returnTo !== undefined || s.returnPage !== undefined)
    assert(
      s.phase === "guide" &&
        ["play", "intro", "choice", "end"].includes(s.returnTo) &&
        integer(s.returnPage, {intro:2,end:4,play:0,choice:0}[s.returnTo]) &&
        (s.returnTo !== "end" || (E.valid(s.hist[s.at].p) && r)),
    );
  assert(
    integer(s.pin + 1, width) &&
      typeof s.pin === "number" &&
      typeof s.clear === "boolean" &&
      integer(s.before, 2),
  );
  assert(
    Array.isArray(s.results) &&
      s.results.every(
        (z) =>
          typeof z.run === "string" &&
          /^\d+-\d+$/.test(z.run) &&
          integer(z.ms) &&
          integer(z.hints) &&
          integer(z.tries) &&
          z.tries > 0,
      ),
  );
  assert(new Set(s.results.map((z) => z.run)).size === s.results.length);
  const same = (x,y) => y && ["run","ms","hints","tries"].every(k => x[k]===y[k]);
  if (r ? !same(r,s.results[0]) : s.results.length)
    throw Error("Premier résultat incohérent");
  const ending = s.phase==="end" || s.returnTo==="end";
  const result = s.results.find(z => z.run===s.run);
  if (ending ? (!same({...s,hints:s.hints.length}, result) || s.results.at(-1)!==result) : result)
    throw Error("Tentative incohérente");
  // Legacy six-bit lanes are identical at width 6. Never reinterpret them at another width.
  s.noteWidth=width;
  return s;
}
function checked(x) {
  if(x.schema!==5){
    x=structuredClone(x);
    if('tram' in x||x.card?.pin==='terminus'||Object.keys(x.games||{}).some(k=>tram13.includes(+k)||tram13.includes(idIndex.get(x.games[k]?.id))))throw Error('Ancienne carte incohérente')
  }
  if('tramReady' in x&&(x.schema!==5||x.tramReady!==true||x.mail?.open!==7))throw Error('Invitation invalide');
  if(x.tram!==undefined){
   const t=x.tram;
   if(!x.mail||x.mail.open!==7||!t||t.id!==tramSeries||typeof t.start!=='string'||!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(t.start)||t.start>'9999-12-24'||plus98(t.start,0)!==t.start||(!x.tramReady&&t.start<plus98(x.mail.start,7))||!Number.isInteger(t.open)||t.open<1||t.open>7)throw Error('Calendrier du tram invalide')
  }
  if(x.mail!==undefined){
    const m=x.mail;
    if(![3,4,5].includes(x.schema)||!m||m.id!==mailSeries||typeof m.start!=='string'||!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(m.start)||m.start>'9999-12-24'||plus98(m.start,0)!==m.start||!Number.isInteger(m.open)||m.open<1||m.open>7)throw Error('Calendrier invalide');
    // Match persisted letters by immutable id, irrespective of future catalogue ordering.
    const moves=Object.entries(x.games||{}).filter(([k,g])=>letters98.includes(+k)&&letters98.includes(idIndex.get(g?.id)));
    if(moves.some(([k,g])=>+k!==idIndex.get(g.id))){
      const next={...x.games};let active=x.active;
      for(const [k] of moves)delete next[k];
      for(const [k,g] of moves){let i=idIndex.get(g.id);if(next[i])throw Error('Doublon');next[i]=g;if(+k===x.active)active=i}
      x={...x,active,games:next}
    }
  }
  
  if (x.schema === 1 && x.id === CAT[0].id) {
    let a = {
      ...x,
      pin: -1,
      clear: false,
      before: 0,
      results: x.record ? [x.record] : [],
    };
    if (x.phase === "end" && x.record && x.record.run !== x.run)
      a.results.push({
        run: x.run,
        ms: x.ms,
        hints: x.hints.length,
        tries: x.tries,
      });
    x = { schema: 2, active: 0, games: { 0: a } };
  }
  if (
    ![2,3,4,5].includes(x.schema) ||
    !integer(x.active, CAT.length-1) ||
    !x.games?.[x.active] ||
    Array.isArray(x.games)
  )
    throw Error("Profil invalide");
  for (let [k, g] of Object.entries(x.games)) {
    if (String(+k) !== k || !integer(+k, CAT.length-1)) throw Error("Dossier inconnu");
    if (!canPlay(x,+k))
      throw Error("Campagne incomplète");

    if(CAT[k].mode&&x.schema<3)throw Error("Profil invalide");
    checkGame(g, +k);
  }
  const verified=careerCheck(x);
  if(verified.schema===4){
    verified.schema=5;verified.card.version=4;
    return checked(verified)
  }
  return verified;
}
function snapshot() {
  if(typeof remember15==="function"&&!home&&root.querySelector(".game"))remember15();
  profile.active = idx;
  profile.games[idx] = S;
  return profile;
}
function loadProfile(x) {
  if(typeof ferme16==="function"){ferme16();origine16=null}
  profile = checked(x);
  for(let g of Object.values(profile.games))if(g.clock.open){g.clock.reliable=false;g.clock.open=false}

  bind(profile.active);
  S = profile.games[idx];
  mark = "";
  focusObject = "";
  exam = "";
  answer = [];
  fold = false;
}