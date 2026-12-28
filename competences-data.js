/* =========================================================
   MES COMPÉTENCES — données (livrets 2026-2027)
   Chaque compétence : [code, "Je sais…", "exemple", niveau]
     niveau : "" | "pre" (prérequis CE1/CE2) | "cm2" | "6e"
   ========================================================= */
"use strict";
var DOMAINES = [
 { id: "maths", nom: "Mathématiques", emoji: "🔢", couleur: "#2563eb", clair: "#e8f0ff", enfants: [
  { id: "numeration", nom: "Numération", emoji: "🧮", couleur: "#2563eb", clair: "#e8f0ff", enfants: [
   { id: "entiers", nom: "Les nombres entiers", emoji: "🔟", note: "Objectif CM2 : jusqu'aux milliards. Dans les activités, tu verras ton niveau (CE1, CE2, CM1, CM2).", groupes: [
    { titre: "Étape 1 : Lire, écrire et représenter", c: [
     ["N1", "Je distingue chiffre et nombre.", "Dans 4 523, le chiffre des centaines est 5, mais le nombre de centaines est 45."],
     ["N2", "Je sais associer un nombre à différentes représentations.", "4 520 ; 4 000 + 500 + 20 ; (4 × 1 000) + (5 × 100) + (2 × 10)"],
     ["N3", "Je sais lire à voix haute les nombres."],
     ["N4", "Je sais écrire sous la dictée les nombres."],
     ["N5", "Je sais écrire en lettres les nombres."]] },
    { titre: "Étape 2 : Comprendre la construction", c: [
     ["N6", "Je connais la valeur des chiffres en fonction de leur position dans un nombre.", "Dans 789, le 8 vaut 80."],
     ["N7", "Je sais décomposer un nombre entier.", "4 500 = 4 000 + 500 ou (4 × 1 000) + (5 × 100)"]] },
    { titre: "Étape 3 : Repérer et placer sur une ligne graduée", c: [
     ["N8", "Je sais lire / repérer un nombre placé sur une demi-droite graduée."],
     ["N9", "Je sais placer un nombre sur une demi-droite graduée."]] },
    { titre: "Étape 4 : Comparer et ranger", c: [
     ["N10", "Je sais comparer deux nombres en utilisant les signes <, >, =."],
     ["N11", "Je sais ranger une liste de nombres du plus petit au plus grand (croissant) ou l'inverse (décroissant)."]] },
    { titre: "Étape 5 : Manipuler, encadrer et intercaler", c: [
     ["N12", "Je sais encadrer un nombre à l'unité près.", "4 567 < 4 568 < 4 569"],
     ["N13", "Je sais encadrer un nombre à la dizaine près.", "4 560 < 4 568 < 4 570"],
     ["N14", "Je sais encadrer un nombre à la centaine près.", "4 500 < 4 568 < 4 600"],
     ["N15", "Je sais intercaler un nombre entier entre deux autres.", "Trouver un nombre qui va entre 1 200 et 1 300."]] }] },
   { id: "fractions", nom: "Les fractions simples", emoji: "🍕", groupes: [
    { titre: "Étape 1 : Lire, écrire et représenter", c: [
     ["N16", "Je sais lire et nommer des fractions simples.", "3/4 se dit « trois quarts »."],
     ["N17", "Je sais représenter une fraction simple sur un dessin.", "Colorier 1 part sur un gâteau coupé en 4 pour faire 1/4."],
     ["N18", "Je sais écrire la fraction qui correspond à un dessin déjà colorié."]] },
    { titre: "Étape 2 : Comprendre la construction", c: [
     ["N19", "Je sais décomposer une fraction (entier + fraction restante).", "5/4 = 1 + 1/4"],
     ["N20", "Je sais faire l'inverse : transformer un entier + une fraction en une seule fraction.", "2 + 1/3 = 7/3"],
     ["N21", "Je sais trouver et produire des fractions égales.", "1/2, c'est la même chose que 2/4 ou 5/10."]] },
    { titre: "Étape 3 : Repérer et placer sur une ligne graduée", c: [
     ["N22", "Je sais lire / repérer une fraction simple sur une ligne graduée."],
     ["N23", "Je sais placer une fraction simple sur une ligne graduée."]] },
    { titre: "Étape 4 : Comparer et ranger", c: [
     ["N24", "Je sais dire si une fraction est plus petite, égale ou plus grande que 1.", "3/4 < 1, mais 5/4 > 1."],
     ["N25", "Je sais comparer deux fractions simples entre elles.", "1/4 < 3/4"],
     ["N26", "Je sais ranger une liste de fractions simples dans l'ordre."]] },
    { titre: "Étape 5 : Manipuler, encadrer et intercaler", c: [
     ["N27", "Je sais encadrer une fraction simple entre deux nombres entiers qui se suivent.", "1 < 5/4 < 2"]] }] },
   { id: "fractions-decimales", nom: "Les fractions décimales", emoji: "💯", groupes: [
    { titre: "Étape 1 : Lire, écrire et représenter", c: [
     ["N28", "Je sais lire et nommer des fractions décimales.", "45/100 se dit « quarante-cinq centièmes »."],
     ["N29", "Je sais représenter une fraction décimale sur un dessin.", "Colorier 3 bandes sur un carré divisé en 10 pour montrer 3/10."],
     ["N30", "Je sais écrire la fraction décimale qui correspond à un dessin.", "Une grille de 100 cases dont 25 sont grisées : 25/100."]] },
    { titre: "Étape 2 : Comprendre la construction", c: [
     ["N31", "Je sais décomposer une fraction décimale (entier + fraction de ce qui reste).", "234/100 = 2 + 34/100"],
     ["N32", "Je connais les équivalences entre les dixièmes, centièmes, etc.", "3/10, c'est pareil que 30/100."]] },
    { titre: "Étape 3 : Repérer et placer sur une ligne graduée", c: [
     ["N33", "Je sais lire / repérer une fraction décimale sur une ligne graduée."],
     ["N34", "Je sais placer une fraction décimale sur une ligne graduée."]] },
    { titre: "Étape 4 : Comparer et ranger", c: [
     ["N35", "Je sais comparer des fractions décimales avec les signes <, >, =.", "3/10 > 25/100"],
     ["N36", "Je sais ranger une liste de fractions décimales dans l'ordre."]] },
    { titre: "Étape 5 : Manipuler, encadrer et intercaler", c: [
     ["N37", "Je sais encadrer une fraction décimale entre deux nombres entiers."],
     ["N38", "Je sais intercaler une fraction décimale entre deux autres.", "15/100 est entre 1/10 et 2/10."],
     ["N39", "Je sais passer d'une fraction décimale à un nombre à virgule.", "25/100 = 0,25"],
     ["N40", "Je sais passer d'un nombre à virgule à une fraction décimale.", "1,5 = 15/10"]] }] },
   { id: "decimaux", nom: "Les nombres décimaux", emoji: "🔸", groupes: [
    { titre: "Étape 1 : Lire, écrire et représenter", c: [
     ["N41", "Je sais lire et écrire des nombres décimaux à virgule."]] },
    { titre: "Étape 2 : Comprendre la construction", c: [
     ["N42", "Je connais la valeur de chaque chiffre après la virgule (dixièmes, centièmes, millièmes).", "Dans 4,56, le 6 est le chiffre des centièmes."],
     ["N43", "Je connais les liens entre les unités : 1 unité = 10 dixièmes, 1 dixième = 10 centièmes."]] },
    { titre: "Étape 3 : Repérer et placer sur une ligne graduée", c: [
     ["N44", "Je sais lire / repérer un nombre à virgule sur une ligne graduée."],
     ["N45", "Je sais placer un nombre à virgule sur une ligne graduée."]] },
    { titre: "Étape 4 : Comparer et ranger", c: [
     ["N46", "Je sais comparer deux nombres décimaux.", "3,2 > 3,15"],
     ["N47", "Je sais ranger une liste de nombres décimaux dans l'ordre."]] },
    { titre: "Étape 5 : Manipuler, encadrer et intercaler", c: [
     ["N48", "Je sais encadrer un nombre décimal entre deux entiers.", "4 < 4,7 < 5"],
     ["N49", "Je sais intercaler un nombre décimal entre deux autres.", "1,25 se glisse entre 1,2 et 1,3."],
     ["N50", "Je sais trouver la partie entière et arrondir à l'entier le plus proche.", "4,8 est plus proche de 5 que de 4."],
     ["N51", "Je sais arrondir un nombre décimal au dixième près.", "4,82 s'arrondit à 4,8."]] }] }] },
  { id: "calcul-mental", nom: "Calcul mental", emoji: "🧠", couleur: "#7c3aed", clair: "#f3efff", groupes: [
   { titre: "A. Les calculs astucieux (additions et soustractions)", c: [
    ["C-M 1", "Je sais ajouter 9.", "", "pre"], ["C-M 2", "Je sais ajouter 11.", "", "pre"], ["C-M 3", "Je sais ajouter 99."], ["C-M 4", "Je sais ajouter 101."],
    ["C-M 5", "Je connais les compléments à 10, 20, 50 ou 100."], ["C-M 6", "Je sais soustraire 9.", "", "pre"], ["C-M 7", "Je sais soustraire 99."], ["C-M 8", "Je sais soustraire 11.", "", "pre"],
    ["C-M 9", "Je sais soustraire 101."], ["C-M 10", "Je sais soustraire un nombre à 2 chiffres."], ["C-M 11", "Je sais additionner des nombres décimaux."], ["C-M 12", "Je sais soustraire des nombres décimaux."]] },
   { titre: "B. Les relations entre les nombres", c: [
    ["C-M 13", "Je connais les doubles.", "", "pre"], ["C-M 14", "Je connais les moitiés.", "", "pre"], ["C-M 15", "Je connais les triples."], ["C-M 16", "Je sais trouver le tiers."],
    ["C-M 17", "Je sais trouver le quart."], ["C-M 18", "Je connais les doubles et moitiés de nombres décimaux."]] },
   { titre: "C. Tables, multiples et petites opérations", c: [
    ["C-M 19", "Je connais les tables de 2, 4 et 8.", "", "pre"], ["C-M 20", "Je connais les tables de 3, 6 et 9.", "", "pre"], ["C-M 21", "Je sais multiplier par 4."], ["C-M 22", "Je sais multiplier par 5."],
    ["C-M 23", "Je sais multiplier des dizaines entières.", "3 × 40 = 120"], ["C-M 24", "Je sais multiplier par 25."], ["C-M 25", "Je reconnais visuellement les multiples de 2."], ["C-M 26", "Je reconnais visuellement les multiples de 5."],
    ["C-M 27", "Je reconnais visuellement les multiples de 10."], ["C-M 28", "Je reconnais visuellement les multiples de 25."], ["C-M 29", "Je reconnais visuellement les multiples de 50."], ["C-M 30", "Je reconnais par le calcul les multiples de 3 et 9."],
    ["C-M 31", "Je sais diviser un nombre entier par 2."], ["C-M 32", "Je sais diviser un nombre entier par 5."], ["C-M 33", "Je sais diviser mentalement un nombre décimal par 5."], ["C-M 34", "Je sais calculer mentalement des petites divisions avec ou sans reste."]] },
   { titre: "D. La multiplication et la division par 10, 100, 1 000", c: [
    ["C-M 35", "Je sais multiplier un nombre entier par 10, 100, 1 000."], ["C-M 36", "Je sais diviser un nombre entier (terminé par des zéros) par 10, 100, 1 000."],
    ["C-M 37", "Je sais multiplier un nombre décimal par 10, 100, 1 000."], ["C-M 38", "Je sais diviser un nombre décimal par 10, 100, 1 000."]] }] },
  { id: "calcul", nom: "Calcul en ligne et calcul posé", emoji: "✍️", couleur: "#0d9488", clair: "#e6f7f5", enfants: [
   { id: "en-ligne", nom: "Calcul en ligne et estimation", emoji: "💭", groupes: [{ titre: "Le calcul en ligne", c: [
    ["OP1", "J'estime le résultat d'une opération."], ["OP2", "Je sais effectuer un calcul contenant des parenthèses."], ["OP3", "Je sais additionner et soustraire des fractions simples.", "1/4 + 2/4 = 3/4"], ["CALC 1", "Je sais utiliser la calculatrice pour vérifier un résultat ou enchaîner des calculs complexes."]] }] },
   { id: "addition", nom: "L'addition", emoji: "➕", note: "Dans les activités, tu verras ton niveau (CE1, CE2, CM1/CM2).", groupes: [{ titre: "Additions posées", c: [
    ["A1", "Je sais calculer une addition sans retenue."], ["A2", "Je sais calculer une addition avec retenues."], ["AD", "Je sais calculer une addition décimale."]] }] },
   { id: "soustraction", nom: "La soustraction", emoji: "➖", note: "Dans les activités, tu verras ton niveau (CE1, CE2, CM1/CM2).", groupes: [{ titre: "Soustractions posées", c: [
    ["S1", "Je sais calculer une soustraction simple."], ["S2", "Je sais calculer une soustraction avec retenues."], ["SD", "Je sais calculer une soustraction décimale."]] }] },
   { id: "multiplication", nom: "La multiplication", emoji: "✖️", groupes: [{ titre: "Multiplications posées", c: [
    ["M1", "Je sais calculer une multiplication posée (× 1 chiffre)."], ["M2", "Je sais calculer une multiplication posée (× 2 chiffres)."], ["M3", "Je sais calculer une multiplication posée (× 3 chiffres)."],
    ["MD1", "Je sais poser une multiplication d'un nombre décimal par un nombre entier inférieur à 10."], ["MD2", "Je sais poser une multiplication d'un nombre décimal par un nombre entier.", "", "cm2"]] }] },
   { id: "division", nom: "La division", emoji: "➗", groupes: [{ titre: "Divisions posées", c: [
    ["D1", "Je sais calculer une division posée avec un diviseur à 1 chiffre."], ["D2", "Je sais calculer une division posée avec un diviseur à 2 chiffres.", "", "cm2"],
    ["DD1", "Je sais poser une division décimale avec un dividende entier et un diviseur à un chiffre.", "", "cm2"], ["DD2", "Je sais poser une division décimale avec un dividende décimal et un diviseur à un chiffre.", "", "cm2"]] }] }] },
  { id: "geometrie", nom: "Géométrie", emoji: "📐", couleur: "#db2777", clair: "#fde8f3", groupes: [
   { titre: "A. Les connaissances de base et les lignes", c: [
    ["GM1", "Je connais les notations et les codes usuels utilisés en géométrie.", "Les petits traits pour dire que deux côtés sont de même longueur."],
    ["GM2", "Je connais le vocabulaire pour décrire un cercle ou un disque.", "Centre, rayon, diamètre, corde."],
    ["GM3", "Je reconnais des droites perpendiculaires.", "", "pre"], ["GM4", "Je trace des droites perpendiculaires.", "", "pre"],
    ["GM5", "Je reconnais des droites parallèles."], ["GM6", "Je trace des droites parallèles."]] },
   { titre: "B. Les polygones (reconnaître, nommer et décrire)", c: [
    ["GM7", "Je sais reconnaître et nommer les triangles particuliers.", "Triangle rectangle, isocèle, équilatéral."],
    ["GM8", "Je sais reconnaître et nommer les quadrilatères particuliers.", "Carré, rectangle, losange, trapèze."],
    ["GM9", "Je connais les propriétés des angles des polygones usuels.", "Un rectangle a 4 angles droits."],
    ["GM10", "Je connais les propriétés d'égalité de longueurs des polygones usuels.", "Le losange a 4 côtés égaux."],
    ["GM11", "Je connais les propriétés de parallélisme des polygones usuels.", "Les côtés opposés d'un carré sont parallèles."]] },
   { titre: "C. Les tracés et constructions de figures planes", c: [
    ["GM 12", "Je sais reproduire ou construire un carré ou un rectangle (papier quadrillé)."], ["GM 13", "Je sais reproduire ou construire un carré ou un rectangle (papier blanc)."],
    ["GM 14", "Je sais reproduire ou construire un triangle ou un triangle rectangle (papier quadrillé)."], ["GM 15", "Je sais reproduire ou construire un triangle ou un triangle rectangle (papier blanc)."],
    ["GM 16", "Je sais reproduire ou construire un cercle (papier quadrillé)."], ["GM 17", "Je sais reproduire ou construire un cercle (papier blanc)."],
    ["GM 18", "Je sais construire un assemblage complexe de figures (papier quadrillé)."], ["GM 19", "Je sais construire un assemblage complexe de figures (papier blanc)."],
    ["GM 20", "Je sais construire une figure en lisant un programme de construction."], ["GM 21", "Je sais écrire moi-même un programme de construction.", "", "cm2"]] },
   { titre: "D. La symétrie axiale", c: [
    ["GM 22", "Je reconnais un ou plusieurs axes de symétrie dans une figure."], ["GM 23", "Je sais compléter une figure par symétrie sur un axe horizontal ou vertical."],
    ["GM 24", "Je sais construire la figure symétrique par rapport à un axe en diagonale.", "", "cm2"]] },
   { titre: "E. Géométrie dans l'espace (solides et repérage)", c: [
    ["GM 25", "Je sais reconnaître et nommer les 7 solides usuels.", "Cube, boule, pavé, cône, pyramide, cylindre, prisme droit."],
    ["GM 26", "Je sais décrire un solide avec le vocabulaire précis.", "Faces, arêtes, sommets."], ["GM 27", "Je sais reconnaître le patron d'un cube ou d'un pavé droit."],
    ["GM 28", "Je sais construire le patron d'un cube ou d'un pavé droit."], ["GM 29", "Je connais et j'utilise le vocabulaire lié aux déplacements dans l'espace."],
    ["GM 30", "Je sais résoudre des problèmes de vision dans l'espace portant sur des assemblages de cubes."]] }] },
  { id: "mesures", nom: "Grandeurs et mesures", emoji: "📏", couleur: "#ea580c", clair: "#fff1e6", groupes: [
   { titre: "A. Longueurs, masses et contenances", c: [
    ["MES 1", "Je sais estimer une grandeur et choisir l'unité la plus appropriée.", "Choisir entre le mètre ou le kilomètre, le gramme ou la tonne."],
    ["MES 2", "Je sais utiliser le tableau de conversion pour comparer des mesures simples."],
    ["MES 3", "Je sais convertir des mesures complexes en utilisant des nombres décimaux.", "1 500 m = 1,5 km ; 45 cm = 0,45 m", "cm2"]] },
   { titre: "B. Le temps et les durées", c: [
    ["MES 4", "Je maîtrise la lecture de l'heure (aiguilles et affichage digital).", "", "pre"],
    ["MES 5", "Je sais convertir des unités de temps simples.", "1 h = 60 min ; 1 h 30 = 90 min ; 2 min = 120 s"],
    ["MES 6", "Je sais calculer une durée écoulée entre deux instants."],
    ["MES 7", "Je sais calculer une heure d'arrivée connaissant l'heure de départ et le temps de trajet.", "", "cm2"]] },
   { titre: "C. Les angles, les périmètres, les aires et le volume", c: [
    ["MES 8", "Je sais distinguer un angle droit, aigu (plus petit) ou obtus (plus grand)."], ["MES 9", "Je sais calculer le périmètre d'un polygone."],
    ["MES 10", "Je sais déterminer l'aire d'une surface par pavage."], ["MES 11", "Je connais et j'applique la formule de l'aire du rectangle et du carré.", "Aire = Longueur × largeur", "cm2"],
    ["MES 12", "Je sais estimer le volume d'un pavé droit en dénombrant des petits cubes.", "", "cm2"]] }] },
  { id: "donnees", nom: "Données et proportionnalité", emoji: "📊", couleur: "#16a34a", clair: "#e7f8ec", groupes: [
   { titre: "A. Lire et organiser des données", c: [
    ["ORD 1", "Je sais extraire les informations utiles d'un tableau à double entrée."], ["ORD 2", "Je sais lire et comprendre un diagramme en barres ou une courbe."],
    ["ORD 3", "Je sais lire et comprendre un diagramme circulaire (camembert)."]] },
   { titre: "B. La proportionnalité", c: [
    ["Pé 1", "Je sais reconnaître une situation de proportionnalité.", "Et rejeter celles qui n'en sont pas : la taille en fonction de l'âge."],
    ["Pé 2", "Je sais utiliser la propriété de multiplication.", "2 cahiers coûtent 4 € ; 6 cahiers, c'est 3 fois plus : 12 €."],
    ["Pé 3", "Je sais utiliser la technique du « passage à l'unité ».", "5 kg coûtent 10 € : 1 kg coûte 2 €, donc 7 kg coûtent 14 €."],
    ["Pé 4", "Je sais appliquer un pourcentage simple.", "Une réduction de 10 %, ou la moitié pour 50 %.", "cm2"],
    ["Pé 5", "Je sais utiliser une échelle simple sur un plan ou une carte.", "1 cm sur la carte = 100 m en vrai.", "cm2"]] }] },
  { id: "informatique", nom: "Pensée informatique", emoji: "🤖", couleur: "#475569", clair: "#eef1f5", groupes: [
   { titre: "Apprendre à programmer et résoudre des problèmes logiques", c: [
    ["Pi1", "Je sais lire et comprendre un algorithme ou un code simple.", "Dessiner le chemin suivi par un robot à partir d'une suite de flèches."],
    ["Pi2", "Je sais utiliser des instructions qui se répètent (boucles) pour raccourcir un code.", "Répéter 4 fois [Avancer ; Tourner] pour dessiner un carré."],
    ["Pi3", "Je sais découper un problème compliqué en plusieurs étapes simples."],
    ["Pi4", "Je sais utiliser des coordonnées pour placer ou déplacer un objet sur un écran.", "Placer un personnage sur la case (B ; 4)."]] }] }] },

 { id: "francais", nom: "Français", emoji: "📖", couleur: "#c2410c", clair: "#fff1e6", enfants: [
  { id: "grammaire", nom: "Grammaire", emoji: "🧩", couleur: "#0891b2", clair: "#e0f6fb", groupes: [
   { titre: "La phrase", c: [
    ["G1", "Je sais reconnaître une phrase.", "", "pre"], ["G2", "Je sais compter le nombre de phrases.", "", "pre"], ["G3", "Je connais les différentes formes de phrases."],
    ["G4 a", "Je sais transformer à l'oral des phrases d'une forme à une autre."], ["G4 b", "Je sais transformer à l'écrit des phrases d'une forme à une autre."],
    ["G5", "Je connais les différents types de phrases (déclaratives, interrogatives…)."], ["G6 a", "Je sais transformer à l'oral des phrases d'un type à un autre."],
    ["G6 b", "Je sais transformer à l'écrit des phrases d'un type à un autre."], ["G7", "Je distingue phrase simple et phrase complexe (repérage des verbes).", "", "cm2"]] },
   { titre: "La nature des mots", c: [
    ["G8", "Je sais identifier un déterminant."], ["G9", "Je sais identifier les articles définis et indéfinis."], ["G10", "Je sais identifier les déterminants possessifs et démonstratifs."],
    ["G11", "Je sais faire la différence entre un nom commun et un nom propre.", "", "pre"], ["G12", "Je sais identifier le verbe."], ["G13", "Je sais identifier un adjectif épithète."],
    ["G14", "Je sais identifier un adverbe."], ["G15", "Je sais identifier une conjonction de coordination."], ["G16", "Je nomme la classe grammaticale de chaque mot d'une phrase simple."],
    ["G17", "Je distingue les fonctions grammaticales dans une phrase simple."], ["G18", "Je sais identifier un verbe d'état.", "", "cm2"], ["G19", "Je sais identifier un attribut du sujet.", "", "cm2"],
    ["G20", "Je sais identifier une préposition.", "", "cm2"], ["G21", "Je sais identifier une conjonction de subordination.", "", "6e"], ["G22", "Je distingue les pronoms personnels des pronoms compléments."],
    ["G23", "J'identifie les pronoms personnels compléments d'objets (PPC).", "", "cm2"]] },
   { titre: "Le groupe nominal", c: [
    ["G24", "Je sais reconnaître un groupe nominal dans une phrase simple."], ["G25", "Dans un GN, je repère le nom noyau.", "Dét + nom + adjectif"],
    ["G26", "Je sais nommer les différents éléments d'un GN.", "Dét + nom + adjectif"], ["G27", "Dans un GN, je repère le complément du nom.", "", "cm2"],
    ["G28", "Dans un GN, je repère les expansions du nom (adjectif, complément du nom).", "", "cm2"]] },
   { titre: "Les fonctions", c: [
    ["G29", "Je sais identifier et distinguer : verbe à l'infinitif / verbe conjugué."], ["G30", "Je sais identifier un pronom personnel sujet.", "", "pre"], ["G31", "Je sais identifier un sujet."],
    ["G32", "J'identifie les différents types de sujets (PP, GN, plusieurs noms)."], ["G33", "J'identifie le sujet même quand il est inversé.", "", "cm2"], ["G34", "Je distingue les COD et COI."],
    ["G35", "Je distingue un CO d'un CC."], ["G36", "Je sais identifier les compléments circonstanciels (CC)."], ["G37", "Je sais distinguer les différents compléments circonstanciels."],
    ["G38", "Je distingue attribut du sujet et complément d'objet.", "", "cm2"]] }] },
  { id: "conjugaison", nom: "Conjugaison", emoji: "⏳", couleur: "#7c3aed", clair: "#f3efff", enfants: [
   tps("present", "Le présent", "📍", "P", "P"),
   tps("futur", "Le futur", "🚀", "F", "F"),
   tps("imparfait", "L'imparfait", "🕰️", "Imp.", "i"),
   tps("passe-compose", "Le passé composé", "⏪", "PC", "PC "),
   tps("passe-simple", "Le passé simple", "📜", "PS", "PS ", "cm2"),
   tps("plus-que-parfait", "Le plus-que-parfait", "🔱", "PQP", "PQP ", "cm2"),
   { id: "autres", nom: "Comprendre les verbes", emoji: "🔧", groupes: [{ titre: "Les temps composés, l'infinitif et la négation", c: [
    ["C1", "Je connais la composition du passé composé en deux parties (auxiliaire + participe passé)."],
    ["C2", "Je connais la composition des temps composés en deux parties (passé composé et plus-que-parfait).", "", "cm2"],
    ["C3", "Je sais retrouver la forme infinitive du verbe.", "", "pre"],
    ["C4", "Je sais transformer un verbe au passé composé à la forme négative en plaçant les adverbes de négation."],
    ["C5", "Je sais transformer un verbe aux temps composés à la forme négative.", "", "cm2"],
    ["C6", "Je sais conjuguer des verbes au conditionnel présent.", "", "6e"],
    ["C7", "Je sais conjuguer des verbes à l'impératif présent.", "", "6e"]] }] }] },
  { id: "accords", nom: "Les accords", emoji: "🔗", couleur: "#0d9488", clair: "#e6f7f5", groupes: [
   { titre: "Accorder", c: [
    ["ACC 1", "Je sais accorder le verbe et son sujet dans une phrase simple.", "", "pre"], ["ACC 2", "Je sais accorder le verbe et son sujet dans une phrase complexe."],
    ["ACC 3", "Je sais accorder le déterminant et le nom.", "", "pre"], ["ACC 4", "Je sais accorder le nom et l'adjectif épithète."],
    ["ACC 5", "Je sais accorder le participe passé employé avec « être ».", "Elles sont allées."],
    ["ACC 6", "Je sais accorder le participe passé avec les verbes conjugués avec « être » ou « avoir ».", "", "cm2"], ["ACC 7", "Je sais accorder l'attribut du sujet.", "", "cm2"]] },
   { titre: "Transformer", c: [
    ["ACC 8", "Je transforme le genre et le nombre de groupes nominaux simples isolés."], ["ACC 9", "Je transforme le genre et le nombre de groupes nominaux simples inscrits dans des phrases."],
    ["ACC 10", "Je transforme à l'écrit des phrases en faisant varier le temps."], ["ACC 11", "Je transforme à l'écrit des phrases en faisant varier le sujet."]] }] },
  { id: "orthographe", nom: "Orthographe", emoji: "✏️", couleur: "#db2777", clair: "#fde8f3", groupes: [
   { titre: "L'orthographe grammaticale", c: [
    ["O1", "Je sais orthographier les verbes en -ger / -guer au présent."], ["O2", "Je sais orthographier les verbes en -yer / -eter / -eler au présent."],
    ["O3", "Je sais écrire sans erreur les homophones : a/à, on/ont, et/est, sont/son.", "", "pre"], ["O4", "Je sais écrire sans erreur les homophones : ou/où."],
    ["O5", "Je sais écrire sans erreur les homophones : ce/se."], ["O6", "Je sais écrire sans erreur les homophones : ces/ses."],
    ["O7", "Je sais écrire sans erreur les homophones : c'est / s'est / sais / sait.", "", "cm2"], ["O8", "Je sais écrire sans erreur les homophones : la / l'a / l'as / là.", "", "cm2"],
    ["O9", "Je sais écrire le pluriel des noms et des adjectifs (cas particuliers : -ou, -al, -eau, -eu).", "", "cm2"], ["O10", "Je sais écrire les mots invariables."]] }] },
  { id: "vocabulaire", nom: "Lexique et vocabulaire", emoji: "📚", couleur: "#2563eb", clair: "#e8f0ff", groupes: [
   { titre: "L'utilisation du dictionnaire", c: [
    ["VOC 1", "Je sais ranger des mots dans l'ordre alphabétique.", "", "pre"], ["VOC 2", "Je sais chercher un mot dans le dictionnaire.", "", "pre"],
    ["VOC 3", "Je sais lire et comprendre les informations d'un article de dictionnaire."], ["VOC 4", "Je sais choisir la bonne définition d'un mot en fonction du contexte."]] },
   { titre: "La formation des mots", c: [
    ["VOC 5", "Je sais regrouper des mots d'une même famille."], ["VOC 6", "Je connais et j'utilise le vocabulaire précis : radical, préfixe, suffixe."],
    ["VOC 7", "Je sais former des mots dérivés en utilisant des préfixes."], ["VOC 8", "Je sais former des mots dérivés en utilisant des suffixes."]] },
   { titre: "Le sens des mots", c: [
    ["VOC 9", "Je sais utiliser des synonymes pour éviter les répétitions."], ["VOC 10", "Je sais trouver le contraire d'un mot (antonyme).", "lisible / illisible"],
    ["VOC 11", "Je comprends qu'un mot peut avoir plusieurs sens selon le contexte."], ["VOC 12", "Je différencie le sens propre et le sens figuré."]] },
   { titre: "Les nuances et l'origine des mots", c: [
    ["VOC 13", "Je sais identifier les différents registres de langue (familier, courant, soutenu).", "", "cm2"], ["VOC 14", "Je sais identifier l'origine d'un mot (étymologie).", "", "6e"]] }] }] }
];

/* Un temps de conjugaison : 13 compétences (verbes fréquents + 12 verbes) */
function tps(id, nom, emoji, gen, pref, niv) {
  var v = ["un verbe en -er", "un verbe en -ir", "le verbe être", "le verbe avoir", "le verbe aller", "le verbe faire", "le verbe dire", "le verbe venir", "le verbe vouloir", "le verbe voir", "le verbe prendre", "le verbe pouvoir"];
  var t = nom.replace(/^(Le |L')/, "").toLowerCase(), au = /^[aeiouyéèh]/.test(t) ? "à l'" + t : "au " + t;
  return { id: id, nom: nom, emoji: emoji, groupes: [{ titre: "Je sais conjuguer " + au, c: [[gen, "Je sais conjuguer les verbes fréquents " + au + ".", "", niv || ""]].concat(v.map(function (x, i) { return [pref + (i + 1), "Je sais conjuguer " + x + " " + au + ".", "", niv || ""]; })) }] };
}

/* =========================================================
   ACTIVITÉS LIÉES AUX COMPÉTENCES
   lien : chemin depuis la racine du site (avec #exercice si possible)
   ========================================================= */
var A_ = {
  atelier: { nom: "L'Atelier des fractions", lien: "activites/atelier-fractions/" },
  droites: { nom: "L'atelier des fractions — Droites graduées", lien: "activites/fractions-droites/" },
  commis: { nom: "De commis à chef : les fractions", lien: "activites/commis-chef-fractions/" },
  chronos: { nom: "Académie Chronos — Mission Durées", lien: "activites/chronos-durees/" },
  cles: { nom: "Les clés du temps", lien: "activites/cles-du-temps-2/" },
  poly: { nom: "Polygonia — Les polygones", lien: "activites/polygonia/" },
  angles: { nom: "Les angles — Entraînement", lien: "activites/angles/" },
  addition: { nom: "L'addition des entiers — Entraînement", lien: "activites/addition-entiers/" },
  ile: { nom: "L'île aux mots (O1 à O9)", lien: "activites/ile-aux-mots/" },
  mots: { nom: "Mission mots invariables", lien: "activites/mots-invariables/" },
  futur: { nom: "Mission Futur", lien: "activites/mission-futur/" },
  passe: { nom: "Mission Passé composé", lien: "activites/mission-passe-compose/" },
  garage: { nom: "Le garage des nombres", lien: "activites/garage-nombres/" },
  grimoire: { nom: "Le grimoire des mots", lien: "activites/grimoire-mots/" },
  agence: { nom: "L'agence de la phrase", lien: "activites/agence-phrase/" }
};
var SEM_CM = { "C-M 1": 1, "C-M 6": 1, "C-M 2": 2, "C-M 8": 2, "C-M 3": 3, "C-M 7": 3, "C-M 4": 4, "C-M 9": 4, "C-M 5": 5, "C-M 10": 6, "C-M 13": 7, "C-M 14": 7, "C-M 21": 8, "C-M 22": 9, "C-M 23": 10, "C-M 24": 11, "C-M 25": 12, "C-M 26": 12, "C-M 27": 12, "C-M 28": 12, "C-M 29": 12, "C-M 30": 13, "C-M 15": 15, "C-M 16": 16, "C-M 17": 16, "C-M 11": 17, "C-M 18": 26, "C-M 31": 20, "C-M 32": 21, "C-M 33": 22, "C-M 34": 23, "C-M 35": 24, "C-M 36": 24, "C-M 37": 24, "C-M 38": 25 };
var FICH_CM = { 1: "semaine-01-cm1-cm6", 2: "semaine-02-cm2-cm8", 3: "semaine-03-cm3-cm7", 4: "semaine-04-cm4-cm9", 5: "semaine-05-cm5", 6: "semaine-06-cm10", 7: "semaine-07-cm13-cm14", 8: "semaine-08-cm21", 9: "semaine-09-cm22", 10: "semaine-10-cm23", 11: "semaine-11-cm24", 12: "semaine-12-cm25-cm29", 13: "semaine-13-cm30", 15: "semaine-15-cm15", 16: "semaine-16-cm16-cm17", 17: "semaine-17-cm11", 18: "semaine-18-cm12", 20: "semaine-20-cm31", 21: "semaine-21-cm32", 22: "semaine-22-cm33", 23: "semaine-23-cm34", 24: "semaine-24-cm35-cm37", 25: "semaine-25-cm38", 26: "semaine-26-cm18" };

/* Planètes / époques où chaque code est évalué (défi) */
var FUTUR_EV = [[], ["F1"], ["F2", "F1"], ["F3", "F4"], ["F5", "F6", "F7", "F11"], ["F8", "F9", "F10", "F12"], ["F1"], ["F", "ACC 10", "ACC 2"], ["C6"]];
var PASSE_EV = [[], ["PC 1"], ["PC 2"], ["PC 3", "PC 4"], ["PC 6", "PC 7", "PC 9", "PC 10", "PC 11", "PC 12"], ["PC 5", "PC 8", "ACC 5"], ["C4"], ["PC", "ACC 6", "ACC 10", "C5"], ["PQP", "C2"]];
var CHRONOS_M = { "1-0": ["MES 4"], "1-1": ["MES 5", "N17"], "1-2": ["MES 1"], "1-3": ["MES 4"], "2-0": ["MES 5"], "2-1": ["MES 5"], "2-2": ["MES 7"], "2-3": ["MES 5", "MES 6"], "2-4": ["MES 7"], "3-0": ["MES 5"], "3-1": ["MES 5"], "3-2": ["MES 7"], "3-3": ["MES 6"], "3-4": ["MES 6", "MES 7"] };

function lien(code) {
  var L = [], add = function (a, hash, txt) { L.push({ nom: A_[a].nom, lien: A_[a].lien + (hash ? "#" + hash : ""), txt: txt || "" }); };
  var fr = { N16: ["defi"], N17: ["defi"], N18: ["defi"], N19: ["defi"], N22: ["trouver", "ecrire"], N23: ["placer"], N24: ["comparer"], N25: ["comparer"] };
  if (/^G\d+( [ab])?$/.test(code)) add("agence", code.replace(" ", ""), "leçon, diagnostic, puis enquêtes " + (code === "G21" ? "de niveau 6e" : "à ton niveau"));
  if (["N19", "N20", "N24", "N27"].indexOf(code) >= 0) add("atelier", code, "l'onglet " + code);
  if (fr[code]) fr[code].forEach(function (h) { add("droites", h, { defi: "« Défi vitrine »", placer: "« Je place »", trouver: "« Je trouve »", ecrire: "« J'écris »", comparer: "« Je compare »" }[h]); });
  if (["N16", "N17", "N18", "N19", "N20", "N22", "N23", "N24", "N25", "N27"].indexOf(code) >= 0) add("commis", "", "passe les grades");
  if (SEM_CM[code]) L.push({ nom: "Calcul mental — semaine " + SEM_CM[code], lien: "activites/calcul-mental/devoirs/" + FICH_CM[SEM_CM[code]] + ".html", txt: "leçon + 4 entraînements" });
  if (["GM7", "GM8", "GM9", "GM10", "GM11"].indexOf(code) >= 0) add("poly", code);
  if (code === "GM1") { add("poly", "GM7", "leçon sur le codage"); add("angles"); }
  if (code === "MES 8") add("angles");
  if (["MES 1", "MES 4", "MES 5", "MES 6", "MES 7", "N17"].indexOf(code) >= 0) { var ms = Object.keys(CHRONOS_M).filter(function (k) { return CHRONOS_M[k].indexOf(code) >= 0; }); if (ms.length) add("chronos", "", ms.length + " mission" + (ms.length > 1 ? "s" : "")); }
  if (code === "MES 5") add("cles", "hm", "onglets 1 à 3");
  if (code === "MES 6" || code === "MES 7") add("cles", "schema", "le schéma et les problèmes");
  if (["A1", "A2", "OP1"].indexOf(code) >= 0) add("addition");
  if (/^N([1-9]|1[0-5])$/.test(code)) add("garage", code, "diagnostic puis niveaux CE1 → CM2");
  if (/^VOC \d+$/.test(code)) add("grimoire", code.replace(" ", ""), "3 cristaux à gagner");
  if (/^O[1-9]$/.test(code)) add("ile", code);
  if (code === "O10") add("mots");
  var fp = FUTUR_EV.findIndex(function (l) { return l.indexOf(code) >= 0; });
  if (fp >= 0 || ["C3", "ACC 1", "G29"].indexOf(code) >= 0) add("futur", "", fp >= 0 ? "planète " + (fp + 1) : "s'entraîne dans toutes les planètes");
  var pp = PASSE_EV.findIndex(function (l) { return l.indexOf(code) >= 0; });
  if (pp >= 0 || ["C1", "C3", "G31", "G32", "G33"].indexOf(code) >= 0) add("passe", "", pp >= 0 ? "époque " + (pp + 1) : "s'entraîne dans toutes les époques");
  if (["G31", "G32", "G33", "ACC 1"].indexOf(code) >= 0 && fp < 0) add("futur", "", "Station CM2");
  return L;
}

/* =========================================================
   ÉTAT AUTOMATIQUE : 0 rien · 1 en cours · 2 prêt pour l'évaluation
   (lu sur l'appareil de l'élève, dans les activités)
   ========================================================= */
function lit_(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function etatAuto(code) {
  var e = 0, up = function (v) { if (v > e) e = v; };
  // Atelier des fractions (macarons par niveau)
  var at = lit_("atelier-fractions-v1");
  if (at && at.sk && at.sk[code]) { var lv = at.sk[code], any = false, l3 = false; Object.keys(lv).forEach(function (L) { var s = lv[L].scores || []; if (s.length) any = true; if (L === "3" && s.length && Math.max.apply(null, s) >= 5) l3 = true; }); up(l3 ? 2 : any ? 1 : 0); }
  // Atelier n°2 : toques par code
  var dr = lit_("atelierFractions_v1");
  if (dr && dr.ep) Object.keys(dr.ep).forEach(function (ep) { var r = dr.ep[ep][code]; if (r) up(r.gold ? 2 : 1); });
  // De commis à chef : 8 dernières réponses par code
  var cc = lit_("commisChefFractions_v1");
  if (cc && cc.codes && cc.codes[code]) { var a = cc.codes[code], ok = a.reduce(function (x, y) { return x + y; }, 0); up(a.length >= 4 && ok / a.length >= 0.75 ? 2 : 1); }
  // Calcul mental : semaines
  if (SEM_CM[code]) { var p = (lit_("cm2mental-progres-v1") || {})[SEM_CM[code]]; if (p) { up(p.e3 && p.e4 && p.e3.best >= 7 && p.e4.best >= 7 ? 2 : (p.lecon || p.e1 || p.e2 || p.e3 || p.e4) ? 1 : 0); } }
  // Polygonia : territoires
  var gi = ["GM7", "GM8", "GM9", "GM10", "GM11"].indexOf(code);
  if (gi >= 0) { if (lit_("polygonia_badge_" + gi) === 1) up(2); else if ((lit_("polygonia_train_" + gi) || []).length || (lit_("polygonia_self_" + gi) || []).length) up(1); }
  // L'île aux mots
  if (/^O[1-9]$/.test(code)) { var D = lit_("ile-aux-mots-O1-O9-v1"), c = D && D.u && D.u.invite && D.u.invite.c && D.u.invite.c[code]; if (c) up(c.passed ? 2 : (c.h || []).length ? 1 : 0); }
  // Mots invariables : au moins 10 planètes conquises sur 14
  if (code === "O10") { var mi = lit_("mots-invariables-v1"); if (mi) { var n = 0, t = 0; Object.keys(mi).forEach(function (k) { var at2 = (mi[k] && mi[k].attempts) || []; if (at2.length) t++; if (at2.some(function (x) { return x.score === 10; })) n++; }); up(n >= 10 ? 2 : t ? 1 : 0); } }
  // Le garage des nombres (N1 à N15)
  if (/^N([1-9]|1[0-5])$/.test(code)) { var G = lit_("garageNombres_v1"), gc = G && G.c && G.c[code]; if (gc) up(gc.pret ? 2 : 1); }
  // Le grimoire des mots (VOC 1 à VOC 14)
  if (/^VOC \d+$/.test(code)) { var GM = lit_("grimoireMots_v1"), gm = GM && GM.c && GM.c[code.replace(" ", "")]; if (gm) up(gm.pret ? 2 : (gm.cr || (gm.ess || []).length) ? 1 : 0); }
  // L'agence de la phrase (G1 à G38)
  if (/^G\d+( [ab])?$/.test(code)) { var AP = lit_("agencePhrase_v2"), ap = AP && AP.c && AP.c[code.replace(" ", "")]; if (ap) up(ap.pret ? 2 : (ap.diag || ap.niv || ap.lecon) ? 1 : 0); }
  // Missions Futur / Passé composé : planète validée = prêt
  [["missionFutur_v1", FUTUR_EV], ["missionPasseCompose_v1", PASSE_EV]].forEach(function (m) {
    var S = lit_(m[0]); if (!S || !S.placed) return;
    m[1].forEach(function (l, pl) { if (l.indexOf(code) < 0) return; if ((S.unlocked || 0) > pl) up(2); else if ((S.unlocked || 0) === pl && (S.tabs && S.tabs[pl] || (S.defi || {})[pl])) up(1); });
  });
  // Académie Chronos : étoiles par mission
  var st = lit_("chronos-stars");
  if (st) Object.keys(CHRONOS_M).forEach(function (k) { if (CHRONOS_M[k].indexOf(code) >= 0 && st[k]) up(st[k] >= 2 ? 2 : 1); });
  // Les clés du temps
  var cl = lit_("clesDuTemps_v1");
  if (cl && cl.keys) {
    if (code === "MES 5") ["h", "s", "q"].forEach(function (k) { var x = cl.keys[k]; if (x && x.st) up(x.st === 2 ? 2 : 1); });
    if (code === "MES 6" || code === "MES 7") { var x = cl.keys.sc; if (x && x.st) up(x.st === 2 ? 2 : 1); }
  }
  return e;
}

/* Compétences validées en classe (cochées par l'élève) */
var CLE_VALIDES = "competences-valides-v1";
function valides() { return lit_(CLE_VALIDES) || {}; }
function setValide(code, oui) { var v = valides(); if (oui) v[code] = new Date().toLocaleDateString("fr-FR"); else delete v[code]; try { localStorage.setItem(CLE_VALIDES, JSON.stringify(v)); } catch (e) {} }
function etat(code) { return valides()[code] ? 3 : etatAuto(code); }
