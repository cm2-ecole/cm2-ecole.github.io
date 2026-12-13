/* =========================================================
   CALCUL MENTAL CM2 — données communes
   Pour chaque semaine : titre, compétences, leçon, calculs.
   Un calcul : { q: "énoncé", a: réponse, m: "méthode" }
     ou { q, type: "choix", a: "Oui" | "Non", m }
     ou { q, type: "qr", a: [quotient, reste], m }
   temps : [entraînement 2 (réglable), entraînement 3, entraînement 4]
           en secondes, pour 10 calculs.
   ========================================================= */
"use strict";

function alea(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function alea11() { var x; do { x = alea(11, 99); } while (x % 10 === 0); return x; }
function choisir(t) { return t[Math.floor(Math.random() * t.length)]; }
function arrondi(x) { return Math.round(x * 1000000) / 1000000; }
function fmt(x) {
  x = arrondi(x);
  var neg = x < 0; if (neg) x = -x;
  var p = String(x).split(".");
  var e = p[0];
  if (e.length > 4) e = e.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return (neg ? "−" : "") + e + (p[1] ? "," + p[1] : "");
}
function lire(t) {
  if (t === undefined || t === null) return NaN;
  t = String(t).replace(/[\s  ]/g, "").replace(",", ".");
  if (t === "" || !/^-?\d*\.?\d+$/.test(t)) return NaN;
  return Number(t);
}

var PERIODES = [
  { n: 1, titre: "Période 1", sous: "Additionner et soustraire malin", couleur: "#f97316", clair: "#fff1e6", emoji: "🚀" },
  { n: 2, titre: "Période 2", sous: "Multiplier comme un pro", couleur: "#8b5cf6", clair: "#f3efff", emoji: "🧙" },
  { n: 3, titre: "Période 3", sous: "Triples, partages et décimaux", couleur: "#0d9488", clair: "#e6f7f5", emoji: "🐢" },
  { n: 4, titre: "Période 4", sous: "Diviser sans peur", couleur: "#2563eb", clair: "#e8f0ff", emoji: "🦅" },
  { n: 5, titre: "Période 5", sous: "Le grand final", couleur: "#db2777", clair: "#fde8f3", emoji: "🏆" }
];

var T_FACILE = [90, 70, 50], T_MOYEN = [110, 90, 65], T_DUR = [135, 105, 75];

var SEMAINES = {
1: { periode: 1, emoji: "9️⃣", fichier: "semaine-01-cm1-cm6.html", titre: "Ajouter & Soustraire 9",
  comps: ["C-M 1 : Ajouter 9", "C-M 6 : Soustraire 9"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Pour ajouter 9", regle: "J'ajoute 10, puis j'enlève 1.",
        ex: [["24 + 9", "24 + 10 = 34", "34 − 1 = 33", "33"], ["47 + 9", "47 + 10 = 57", "57 − 1 = 56", "56"]],
        pourquoi: "9 = 10 − 1. Ajouter 10 est facile : seule la dizaine change (20 → 30). Comme j'ai ajouté 1 de trop, je l'enlève." },
      { t: "Pour soustraire 9", regle: "Je soustrais 10, puis j'ajoute 1.",
        ex: [["35 − 9", "35 − 10 = 25", "25 + 1 = 26", "26"], ["52 − 9", "52 − 10 = 42", "42 + 1 = 43", "43"]],
        pourquoi: "J'ai enlevé 10 au lieu de 9 : j'ai enlevé 1 de trop, alors je le rajoute." }
    ],
    secret: "9, c'est presque 10 : j'utilise 10, puis je corrige de 1.",
    erreurs: [["Je compte sur mes doigts jusqu'à 9.", "J'utilise l'astuce : c'est bien plus rapide et plus sûr."],
              ["Je ne sais plus si j'enlève ou si j'ajoute 1.", "+ 9 : j'ai ajouté 1 de trop → j'enlève 1. − 9 : j'ai enlevé 1 de trop → j'ajoute 1."]]
  },
  gen: function () {
    var n;
    if (Math.random() < 0.5) { n = alea(15, 989); return { q: n + " + 9", a: n + 9, m: n + " + 10 = " + (n + 10) + ", puis − 1 → " + (n + 9) }; }
    n = alea(19, 989); return { q: n + " − 9", a: n - 9, m: n + " − 10 = " + (n - 10) + ", puis + 1 → " + (n - 9) };
  } },

2: { periode: 1, emoji: "🔟", fichier: "semaine-02-cm2-cm8.html", titre: "Ajouter & Soustraire 11",
  comps: ["C-M 2 : Ajouter 11", "C-M 8 : Soustraire 11"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Pour ajouter 11", regle: "J'ajoute 10, puis j'ajoute 1.",
        ex: [["23 + 11", "23 + 10 = 33", "33 + 1 = 34", "34"], ["45 + 11", "45 + 10 = 55", "55 + 1 = 56", "56"]],
        pourquoi: "11 = 10 + 1. J'ajoute d'abord 10 (seule la dizaine change), puis 1 aux unités." },
      { t: "Pour soustraire 11", regle: "Je soustrais 10, puis je soustrais 1.",
        ex: [["34 − 11", "34 − 10 = 24", "24 − 1 = 23", "23"], ["57 − 11", "57 − 10 = 47", "47 − 1 = 46", "46"]],
        pourquoi: "11 = 10 + 1. J'enlève 10, puis encore 1." }
    ],
    secret: "11, c'est 10 + 1 : deux petites étapes faciles.",
    erreurs: [["Je fais + 10 + 10.", "11 = 10 + 1, pas 10 + 10 !"],
              ["Pour − 11, j'ajoute 1 à la fin.", "Pour − 11, j'enlève 10 ET j'enlève 1."]]
  },
  gen: function () {
    var n;
    if (Math.random() < 0.5) { n = alea(15, 989); return { q: n + " + 11", a: n + 11, m: n + " + 10 = " + (n + 10) + ", puis + 1 → " + (n + 11) }; }
    n = alea(21, 989); return { q: n + " − 11", a: n - 11, m: n + " − 10 = " + (n - 10) + ", puis − 1 → " + (n - 11) };
  } },

3: { periode: 1, emoji: "💯", fichier: "semaine-03-cm3-cm7.html", titre: "Ajouter & Soustraire 99",
  comps: ["C-M 3 : Ajouter 99", "C-M 7 : Soustraire 99"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Pour ajouter 99", regle: "J'ajoute 100, puis j'enlève 1.",
        ex: [["156 + 99", "156 + 100 = 256", "256 − 1 = 255", "255"], ["438 + 99", "438 + 100 = 538", "538 − 1 = 537", "537"]],
        pourquoi: "99 = 100 − 1. Ajouter 100 est facile : seule la centaine change." },
      { t: "Pour soustraire 99", regle: "Je soustrais 100, puis j'ajoute 1.",
        ex: [["245 − 99", "245 − 100 = 145", "145 + 1 = 146", "146"], ["612 − 99", "612 − 100 = 512", "512 + 1 = 513", "513"]],
        pourquoi: "J'ai enlevé 100 au lieu de 99 : j'ai enlevé 1 de trop, je le rajoute." }
    ],
    secret: "99, c'est presque 100 : j'utilise 100, puis je corrige de 1.",
    erreurs: [["J'oublie de corriger de 1.", "Toujours deux étapes : ± 100, puis je corrige de 1."],
              ["Je change aussi les dizaines.", "Avec 100, seule la centaine change : 356 + 100 = 456."]]
  },
  gen: function () {
    var n = alea(120, 899);
    if (Math.random() < 0.5) return { q: n + " + 99", a: n + 99, m: n + " + 100 = " + (n + 100) + ", puis − 1 → " + (n + 99) };
    return { q: n + " − 99", a: n - 99, m: n + " − 100 = " + (n - 100) + ", puis + 1 → " + (n - 99) };
  } },

4: { periode: 1, emoji: "🎯", fichier: "semaine-04-cm4-cm9.html", titre: "Ajouter & Soustraire 101",
  comps: ["C-M 4 : Ajouter 101", "C-M 9 : Soustraire 101"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Pour ajouter 101", regle: "J'ajoute 100, puis j'ajoute 1.",
        ex: [["145 + 101", "145 + 100 = 245", "245 + 1 = 246", "246"], ["362 + 101", "362 + 100 = 462", "462 + 1 = 463", "463"]],
        pourquoi: "101 = 100 + 1 : la centaine augmente de 1, puis les unités de 1." },
      { t: "Pour soustraire 101", regle: "Je soustrais 100, puis je soustrais 1.",
        ex: [["245 − 101", "245 − 100 = 145", "145 − 1 = 144", "144"], ["580 − 101", "580 − 100 = 480", "480 − 1 = 479", "479"]],
        pourquoi: "101 = 100 + 1 : j'enlève 100, puis encore 1." }
    ],
    secret: "101, c'est 100 + 1. Attention à ne pas confondre avec 99 !",
    erreurs: [["Je confonds avec 99 et je fais + 100 − 1.", "101 = 100 + 1 : les deux étapes vont dans le même sens."],
              ["580 − 101 = 489.", "580 − 100 = 480, puis 480 − 1 = 479."]]
  },
  gen: function () {
    var n = alea(120, 899);
    if (Math.random() < 0.5) return { q: n + " + 101", a: n + 101, m: n + " + 100 = " + (n + 100) + ", puis + 1 → " + (n + 101) };
    return { q: n + " − 101", a: n - 101, m: n + " − 100 = " + (n - 100) + ", puis − 1 → " + (n - 101) };
  } },

5: { periode: 1, emoji: "🧩", fichier: "semaine-05-cm5.html", titre: "Compléments à 10, 20, 50, 100",
  comps: ["C-M 5 : Trouver les compléments"], temps: T_FACILE,
  lecon: {
    blocs: [
      { t: "Compléments à 10", regle: "Je connais les paires qui font 10 par cœur.",
        ex: [["6 + … = 10", "6 et 4 font 10", "4"], ["3 + … = 10", "3 et 7 font 10", "7"]],
        pourquoi: "Les paires de 10 : 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5. Elles servent pour tous les autres compléments." },
      { t: "Compléments à 20, 50, 100", regle: "J'avance jusqu'à la dizaine, puis jusqu'au nombre à atteindre.",
        ex: [["76 + … = 100", "76 → 80 : + 4", "80 → 100 : + 20", "24"], ["35 + … = 50", "35 → 40 : + 5", "40 → 50 : + 10", "15"]],
        pourquoi: "Je fais deux petits sauts faciles, puis j'additionne les sauts." }
    ],
    secret: "Pour 100 : les unités font 10, les dizaines font 9. 76 → 4 et 2 → 24.",
    erreurs: [["76 + 34 = 100.", "76 + 24 = 100 : les dizaines font 9 (7 + 2), pas 10, car les unités font déjà une dizaine."],
              ["Je compte de 1 en 1.", "Je saute jusqu'à la dizaine, puis de 10 en 10."]]
  },
  gen: function () {
    var c = choisir([10, 20, 50, 100, 100]), n = alea(1, c - 1);
    var d = Math.ceil(n / 10) * 10, m;
    if (c === 10 || n % 10 === 0 || d === c) m = n + " + " + (c - n) + " = " + c;
    else m = n + " → " + d + " : + " + (d - n) + ", puis " + d + " → " + c + " : + " + (c - d) + " → " + (c - n);
    return { q: n + " + … = " + c, a: c - n, m: m };
  } },

6: { periode: 1, emoji: "➖", fichier: "semaine-06-cm10.html", titre: "Soustraire 2 chiffres",
  comps: ["C-M 10 : Soustraire deux nombres à 2 chiffres"], temps: T_DUR,
  lecon: {
    blocs: [
      { t: "J'enlève les dizaines, puis les unités", regle: "Je découpe le nombre à enlever.",
        ex: [["53 − 26", "53 − 20 = 33", "33 − 6 = 27", "27"], ["72 − 38", "72 − 30 = 42", "42 − 8 = 34", "34"]],
        pourquoi: "26 = 20 + 6 : enlever 26, c'est enlever 20, puis enlever 6." },
      { t: "Je passe par la dizaine", regle: "Pour enlever les unités, je m'arrête d'abord à la dizaine.",
        ex: [["33 − 6", "33 − 3 = 30", "30 − 3 = 27", "27"]],
        pourquoi: "Arriver sur une dizaine ronde rend la suite très facile." },
      { t: "Ou je complète", regle: "Je cherche combien il faut ajouter au petit nombre pour arriver au grand.",
        ex: [["34 − 18", "18 → 20 : + 2", "20 → 34 : + 14", "16"]],
        pourquoi: "La soustraction est l'écart entre les deux nombres." }
    ],
    secret: "Je découpe : d'abord les dizaines, puis les unités.",
    erreurs: [["53 − 26 = 33 (je fais 6 − 3 au lieu de 3 − 6).", "On ne peut pas inverser : 53 − 20 = 33, puis 33 − 6 = 27."],
              ["J'oublie d'enlever les unités.", "Deux étapes : les dizaines, PUIS les unités."]]
  },
  gen: function () {
    var a = alea(40, 99), b = alea(11, a - 10);
    if (b % 10 === 0) b++;
    var d = Math.floor(b / 10) * 10;
    return { q: a + " − " + b, a: a - b, m: a + " − " + d + " = " + (a - d) + ", puis − " + (b - d) + " → " + (a - b) };
  } },

7: { periode: 1, emoji: "👯", fichier: "semaine-07-cm13-cm14.html", titre: "Doubles & Moitiés",
  comps: ["C-M 13 : Doubles", "C-M 14 : Moitiés"], temps: T_FACILE,
  lecon: {
    blocs: [
      { t: "Le double", regle: "Je double les dizaines, puis les unités, et j'additionne.",
        ex: [["Double de 37", "double de 30 = 60", "double de 7 = 14", "60 + 14 = 74"], ["Double de 45", "double de 40 = 80", "double de 5 = 10", "90"]],
        pourquoi: "Doubler, c'est ajouter le nombre à lui-même : 37 + 37." },
      { t: "La moitié", regle: "Je découpe en nombres faciles à partager, puis j'additionne les moitiés.",
        ex: [["Moitié de 74", "74 = 60 + 14", "30 + 7", "37"], ["Moitié de 90", "90 = 80 + 10", "40 + 5", "45"]],
        pourquoi: "La moitié, c'est partager en 2 parts égales. C'est l'inverse du double." }
    ],
    secret: "Double et moitié sont inverses : double de 37 = 74, donc moitié de 74 = 37.",
    erreurs: [["Moitié de 74 = 32 (je partage 7 en 3).", "7 dizaines ne se partagent pas bien : je découpe 74 = 60 + 14."],
              ["Double de 45 = 810.", "Double de 40 = 80, double de 5 = 10, puis j'additionne : 90."]]
  },
  gen: function () {
    if (Math.random() < 0.5) {
      var n = alea(12, 99), d = Math.floor(n / 10) * 10, u = n % 10;
      return { q: "Double de " + n, a: 2 * n, m: "double de " + d + " = " + 2 * d + ", double de " + u + " = " + 2 * u + " → " + 2 * n };
    }
    var m = 2 * alea(6, 99), h = m / 2, dz = Math.floor(m / 20) * 20;
    return { q: "Moitié de " + m, a: h, m: (dz && dz !== m ? m + " = " + dz + " + " + (m - dz) + " → " + dz / 2 + " + " + (m - dz) / 2 + " = " : "") + h };
  } },

8: { periode: 2, emoji: "✌️", fichier: "semaine-08-cm21.html", titre: "Multiplier par 4",
  comps: ["C-M 21 : Multiplier par 4"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Multiplier par 4", regle: "Je double, puis je double encore.",
        ex: [["23 × 4", "double de 23 = 46", "double de 46 = 92", "92"], ["35 × 4", "double de 35 = 70", "double de 70 = 140", "140"]],
        pourquoi: "4 = 2 × 2. Multiplier par 4, c'est multiplier par 2, puis encore par 2." }
    ],
    secret: "× 4 = double du double.",
    erreurs: [["Je double une seule fois.", "Il faut DEUX doubles : 23 → 46 → 92."],
              ["J'ajoute 4 au lieu de multiplier.", "× 4, c'est 4 fois le nombre : 23 + 23 + 23 + 23."]]
  },
  gen: function () { var n = alea(11, 75); return { q: n + " × 4", a: n * 4, m: "double : " + 2 * n + ", double encore : " + 4 * n }; } },

9: { periode: 2, emoji: "🖐️", fichier: "semaine-09-cm22.html", titre: "Multiplier par 5",
  comps: ["C-M 22 : Multiplier par 5"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Multiplier par 5", regle: "Je multiplie par 10, puis je prends la moitié.",
        ex: [["14 × 5", "14 × 10 = 140", "moitié de 140 = 70", "70"], ["23 × 5", "23 × 10 = 230", "moitié de 230 = 115", "115"]],
        pourquoi: "5, c'est la moitié de 10. Donc × 5 = × 10, puis ÷ 2." }
    ],
    secret: "× 5 = × 10, puis la moitié.",
    erreurs: [["J'oublie de prendre la moitié : 14 × 5 = 140.", "140, c'est 14 × 10. La moitié donne 14 × 5 = 70."],
              ["Je confonds avec × 4.", "× 4 : double du double. × 5 : × 10 puis moitié."]]
  },
  gen: function () { var n = alea(11, 99); return { q: n + " × 5", a: n * 5, m: n + " × 10 = " + n * 10 + ", moitié → " + n * 5 }; } },

10: { periode: 2, emoji: "0️⃣", fichier: "semaine-10-cm23.html", titre: "Multiplier les dizaines",
  comps: ["C-M 23 : Multiplier des dizaines entières"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Un nombre × une dizaine", regle: "Je multiplie sans le 0, puis j'ajoute un 0.",
        ex: [["3 × 40", "3 × 4 = 12", "12 × 10 = 120", "120"], ["60 × 7", "6 × 7 = 42", "42 × 10 = 420", "420"]],
        pourquoi: "40 = 4 × 10. Donc 3 × 40 = 3 × 4 × 10." },
      { t: "Une dizaine × une dizaine", regle: "Je multiplie les chiffres des dizaines, puis j'ajoute deux 0.",
        ex: [["30 × 60", "3 × 6 = 18", "18 × 100 = 1 800", "1 800"], ["20 × 80", "2 × 8 = 16", "16 × 100 = 1 600", "1 600"]],
        pourquoi: "30 × 60 = 3 × 10 × 6 × 10 = 18 × 100. Une dizaine × une dizaine = une centaine." }
    ],
    secret: "Je compte les 0 des deux nombres et je les remets à la fin.",
    erreurs: [["30 × 60 = 180.", "Il y a deux 0 en tout (30 et 60) : 18 → 1 800."],
              ["J'oublie le 0 : 3 × 40 = 12.", "Je calcule 3 × 4 = 12, puis je remets le 0 : 120."]]
  },
  gen: function () {
    var a = alea(2, 9), b = alea(2, 9), f = Math.random();
    if (f < 0.25) return { q: a + " × " + (b * 10), a: a * b * 10, m: a + " × " + b + " = " + a * b + ", + un 0 → " + fmt(a * b * 10) };
    if (f < 0.5) return { q: (a * 10) + " × " + b, a: a * b * 10, m: a + " × " + b + " = " + a * b + ", + un 0 → " + fmt(a * b * 10) };
    return { q: (a * 10) + " × " + (b * 10), a: a * b * 100, m: a + " × " + b + " = " + a * b + ", + deux 0 → " + fmt(a * b * 100) };
  } },

11: { periode: 2, emoji: "🪙", fichier: "semaine-11-cm24.html", titre: "Multiplier par 25",
  comps: ["C-M 24 : Multiplier par 25"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Multiplier par 25", regle: "Je multiplie par 100, puis je prends le quart (la moitié de la moitié).",
        ex: [["8 × 25", "8 × 100 = 800", "quart de 800 = 200", "200"], ["6 × 25", "6 × 100 = 600", "600 → 300 → 150", "150"]],
        pourquoi: "25 = 100 ÷ 4. Comme les pièces : 4 pièces de 25 centimes = 1 euro (100 centimes)." },
      { t: "Avec les paquets de 4", regle: "Je fais des paquets de 4 × 25 = 100.",
        ex: [["12 × 25", "12 = 3 paquets de 4", "3 × 100", "300"]],
        pourquoi: "Chaque paquet de 4 fois 25 vaut 100." }
    ],
    secret: "4 × 25 = 100. Tout part de là !",
    erreurs: [["Je prends seulement la moitié : 8 × 25 = 400.", "Le quart, c'est DEUX moitiés : 800 → 400 → 200."],
              ["Je confonds avec × 20.", "25, ce n'est pas 20 : 8 × 25 = 200, mais 8 × 20 = 160."]]
  },
  gen: function () { var n = alea(2, 24); return { q: n + " × 25", a: n * 25, m: n + " × 100 = " + fmt(n * 100) + ", ÷ 2 = " + fmt(n * 50) + ", ÷ 2 = " + fmt(n * 25) }; } },

12: { periode: 2, emoji: "🔍", fichier: "semaine-12-cm25-cm29.html", titre: "Reconnaître les multiples",
  comps: ["C-M 25 : Multiples de 2", "C-M 26 : Multiples de 5", "C-M 27 : Multiples de 10", "C-M 28 : Multiples de 25", "C-M 29 : Multiples de 50"], temps: T_FACILE,
  lecon: {
    blocs: [
      { t: "Je regarde le dernier chiffre", regle: "Pour 2, 5 et 10, le chiffre des unités suffit.",
        ex: [["Multiple de 2 ?", "le nombre est pair : il finit par 0, 2, 4, 6 ou 8", "348 : oui"], ["Multiple de 5 ?", "il finit par 0 ou 5", "235 : oui"], ["Multiple de 10 ?", "il finit par 0", "470 : oui"]],
        pourquoi: "Dans les tables de 2, 5 et 10, les unités se répètent toujours de la même façon." },
      { t: "Je regarde les deux derniers chiffres", regle: "Pour 25 et 50, je regarde la fin du nombre.",
        ex: [["Multiple de 25 ?", "il finit par 00, 25, 50 ou 75", "675 : oui"], ["Multiple de 50 ?", "il finit par 00 ou 50", "350 : oui"]],
        pourquoi: "Comme les pièces : 25, 50, 75 centimes, puis 1 euro (100)." }
    ],
    secret: "Je n'ai pas besoin de calculer : je regarde la fin du nombre !",
    erreurs: [["75 est un multiple de 50.", "Multiples de 50 : 50, 100, 150… 75 n'y est pas."],
              ["Je regarde le premier chiffre.", "C'est la FIN du nombre qui compte."]]
  },
  gen: function () {
    var k = choisir([2, 5, 10, 25, 50]), n, oui = Math.random() < 0.5;
    if (oui) n = k * alea(Math.ceil(30 / k), Math.floor(999 / k));
    else { do { n = alea(21, 999); } while (n % k === 0); }
    var r = { 2: "il est pair si son dernier chiffre est 0, 2, 4, 6 ou 8", 5: "il doit finir par 0 ou 5", 10: "il doit finir par 0", 25: "il doit finir par 00, 25, 50 ou 75", 50: "il doit finir par 00 ou 50" }[k];
    return { q: fmt(n) + " est-il un multiple de " + k + " ?", type: "choix", a: oui ? "Oui" : "Non", m: "Pour " + k + ", " + r + " → " + (oui ? "oui" : "non") };
  } },

13: { periode: 2, emoji: "🎲", fichier: "semaine-13-cm30.html", titre: "Multiples de 3 et de 9",
  comps: ["C-M 30 : Multiples de 3 et de 9"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Reconnaître un multiple de 3 ou de 9", regle: "J'additionne les chiffres du nombre.",
        ex: [["252 ?", "2 + 5 + 2 = 9", "multiple de 3 et de 9"], ["174 ?", "1 + 7 + 4 = 12", "multiple de 3, pas de 9"]],
        pourquoi: "Si la somme des chiffres est dans la table de 3, le nombre est un multiple de 3. Si elle est dans la table de 9, c'est un multiple de 9." },
      { t: "Multiplier par 9", regle: "Je multiplie par 10, puis j'enlève le nombre une fois.",
        ex: [["23 × 9", "23 × 10 = 230", "230 − 23 = 207", "207"]],
        pourquoi: "9 = 10 − 1, comme pour ajouter 9 !" },
      { t: "Multiplier par 3", regle: "Je multiplie les dizaines, puis les unités, et j'additionne.",
        ex: [["24 × 3", "20 × 3 = 60", "4 × 3 = 12", "72"]],
        pourquoi: "24 = 20 + 4 : je multiplie chaque morceau." }
    ],
    secret: "Somme des chiffres pour reconnaître ; × 10 − 1 fois pour multiplier par 9.",
    erreurs: [["Je regarde le dernier chiffre, comme pour 2 ou 5.", "Pour 3 et 9, il faut additionner TOUS les chiffres."],
              ["23 × 9 = 230 − 9.", "On enlève le nombre (23), pas 9 : 230 − 23 = 207."]]
  },
  gen: function () {
    var k = choisir([3, 9]);
    if (Math.random() < 0.5) {
      var n = alea(11, 30), d = Math.floor(n / 10) * 10;
      var m = k === 9 ? n + " × 10 = " + n * 10 + ", − " + n + " → " + n * 9 : d + " × 3 = " + d * 3 + ", " + (n - d) + " × 3 = " + (n - d) * 3 + " → " + n * 3;
      return { q: n + " × " + k, a: n * k, m: m };
    }
    var oui = Math.random() < 0.5, x;
    if (oui) x = k * alea(Math.ceil(100 / k), Math.floor(999 / k));
    else { do { x = alea(100, 999); } while (x % k === 0); }
    var s = String(x).split("").map(Number), som = s.reduce(function (p, c) { return p + c; }, 0);
    return { q: x + " est-il un multiple de " + k + " ?", type: "choix", a: oui ? "Oui" : "Non",
      m: s.join(" + ") + " = " + som + (som % k === 0 ? " : dans la table de " + k + " → oui" : " : pas dans la table de " + k + " → non") };
  } },

15: { periode: 3, emoji: "🍀", fichier: "semaine-15-cm15.html", titre: "Les triples",
  comps: ["C-M 15 : Triples (multiplier par 3)"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Le triple", regle: "Je triple les dizaines, puis les unités, et j'additionne.",
        ex: [["Triple de 37", "30 × 3 = 90", "7 × 3 = 21", "111"], ["Triple de 24", "20 × 3 = 60", "4 × 3 = 12", "72"]],
        pourquoi: "Le triple, c'est 3 fois le nombre : 37 + 37 + 37." },
      { t: "Autre astuce", regle: "Triple = double + le nombre.",
        ex: [["Triple de 16", "double de 16 = 32", "32 + 16 = 48", "48"]],
        pourquoi: "3 fois = 2 fois + 1 fois." }
    ],
    secret: "Je découpe le nombre en dizaines et unités.",
    erreurs: [["Triple de 15 = 18 (j'ajoute 3).", "Triple, c'est × 3 : 15 × 3 = 45."],
              ["J'oublie la retenue : triple de 37 = 91.", "90 + 21 = 111 : j'additionne bien les deux morceaux."]]
  },
  gen: function () { var n = alea(11, 50), d = Math.floor(n / 10) * 10; return { q: "Triple de " + n, a: 3 * n, m: d + " × 3 = " + 3 * d + ", " + (n - d) + " × 3 = " + 3 * (n - d) + " → " + 3 * n }; } },

16: { periode: 3, emoji: "🍕", fichier: "semaine-16-cm16-cm17.html", titre: "Tiers & Quarts",
  comps: ["C-M 16 : Tiers", "C-M 17 : Quart"], temps: T_MOYEN,
  lecon: {
    blocs: [
      { t: "Le tiers", regle: "Je partage en 3 parts égales : je cherche dans la table de 3.",
        ex: [["Tiers de 27", "3 × 9 = 27", "9"], ["Tiers de 72", "72 = 60 + 12", "20 + 4 = 24", "24"]],
        pourquoi: "Le tiers, c'est diviser par 3. Pour les grands nombres, je découpe en morceaux faciles à partager." },
      { t: "Le quart", regle: "Je prends la moitié de la moitié.",
        ex: [["Quart de 48", "moitié de 48 = 24", "moitié de 24 = 12", "12"], ["Quart de 100", "100 → 50", "50 → 25", "25"]],
        pourquoi: "Le quart, c'est diviser par 4, et 4 = 2 × 2." }
    ],
    secret: "Tiers = ÷ 3. Quart = moitié de la moitié.",
    erreurs: [["Tiers de 27 = 24 (j'enlève 3).", "Le tiers, c'est partager en 3 : 27 ÷ 3 = 9."],
              ["Quart de 48 = 24.", "24, c'est la moitié. Le quart, c'est encore la moitié : 12."]]
  },
  gen: function () {
    if (Math.random() < 0.5) { var t = alea(4, 33), n = 3 * t; return { q: "Tiers de " + n, a: t, m: "3 × " + t + " = " + n + " → " + t }; }
    var u = alea(4, 25), q = 4 * u; return { q: "Quart de " + q, a: u, m: "moitié de " + q + " = " + 2 * u + ", moitié de " + 2 * u + " = " + u };
  } },

17: { periode: 3, emoji: "🧪", fichier: "semaine-17-cm11.html", titre: "Additionner les décimaux",
  comps: ["C-M 11 : Additionner des décimaux (dixièmes)"], temps: T_DUR,
  lecon: {
    blocs: [
      { t: "Unités avec unités, dixièmes avec dixièmes", regle: "J'additionne les unités, puis les dixièmes.",
        ex: [["2,4 + 3,5", "2 + 3 = 5", "4 dixièmes + 5 dixièmes = 9 dixièmes", "5,9"]],
        pourquoi: "Chaque chiffre a sa place : les unités avant la virgule, les dixièmes après." },
      { t: "Quand les dixièmes dépassent 10", regle: "10 dixièmes = 1 unité.",
        ex: [["4,7 + 3,6", "4 + 3 = 7", "7 + 6 = 13 dixièmes = 1,3", "7 + 1,3 = 8,3"]],
        pourquoi: "Comme 10 unités font 1 dizaine, 10 dixièmes font 1 unité." }
    ],
    secret: "Les unités ensemble, les dixièmes ensemble. 10 dixièmes = 1 unité !",
    erreurs: [["4,7 + 3,6 = 7,13.", "13 dixièmes = 1 unité et 3 dixièmes : 8,3."],
              ["J'oublie la virgule.", "La réponse a des dixièmes : je n'oublie pas la virgule."]]
  },
  gen: function () {
    var a = alea11(), b = alea11(), u = Math.floor(a / 10) + Math.floor(b / 10), d = a % 10 + b % 10;
    return { q: fmt(a / 10) + " + " + fmt(b / 10), a: (a + b) / 10, m: "unités : " + u + ", dixièmes : " + d + (d >= 10 ? " = " + fmt(d / 10) : "") + " → " + fmt((a + b) / 10) };
  } },

18: { periode: 3, emoji: "🧮", fichier: "semaine-18-cm12.html", titre: "Additionner les décimaux (2)",
  comps: ["C-M 12 : Additionner des décimaux (centièmes)"], temps: T_DUR,
  lecon: {
    blocs: [
      { t: "J'aligne les rangs", regle: "Si besoin, j'ajoute un 0 pour avoir autant de chiffres après la virgule.",
        ex: [["4,57 + 2,3", "2,3 = 2,30", "4,57 + 2,30", "6,87"]],
        pourquoi: "2,3 = 2 unités et 3 dixièmes = 2,30. Les dixièmes vont avec les dixièmes, les centièmes avec les centièmes." },
      { t: "J'additionne rang par rang", regle: "Unités, dixièmes, centièmes… sans oublier les retenues.",
        ex: [["3,48 + 1,25", "3 + 1 = 4", "0,48 + 0,25 = 0,73", "4,73"]],
        pourquoi: "48 centièmes + 25 centièmes = 73 centièmes." }
    ],
    secret: "Même nombre de chiffres après la virgule, puis rang par rang.",
    erreurs: [["4,57 + 2,3 = 4,80 (j'ajoute 3 aux centièmes).", "Le 3 de 2,3 est un dixième : 2,3 = 2,30."],
              ["Je mets la virgule n'importe où.", "La virgule reste sous la virgule."]]
  },
  gen: function () {
    var a, b;
    do { a = alea(101, 999); } while (a % 10 === 0);
    do { b = Math.random() < 0.5 ? alea(11, 99) * 10 : alea(101, 599); } while (b % 100 === 0);
    return { q: fmt(a / 100) + " + " + fmt(b / 100), a: (a + b) / 100,
      m: (b % 10 === 0 ? fmt(b / 100) + " = " + (fmt(b / 100) + "0") + ", puis " : "") + fmt(a / 100) + " + " + (b % 10 === 0 ? fmt(b / 100) + "0" : fmt(b / 100)) + " = " + fmt((a + b) / 100) };
  } },

20: { periode: 4, emoji: "✂️", fichier: "semaine-20-cm31.html", titre: "Diviser par 2",
  comps: ["C-M 31 : Diviser par 2"], temps: T_FACILE,
  lecon: {
    blocs: [
      { t: "Diviser par 2, c'est prendre la moitié", regle: "Je découpe le nombre en morceaux faciles à partager.",
        ex: [["236 ÷ 2", "236 = 200 + 36", "100 + 18", "118"], ["74 ÷ 2", "74 = 60 + 14", "30 + 7", "37"]],
        pourquoi: "Partager en 2, c'est partager chaque morceau en 2, puis rassembler." }
    ],
    secret: "÷ 2 = la moitié. Je choisis des morceaux pairs !",
    erreurs: [["74 ÷ 2 = 32.", "7 dizaines ne se partagent pas bien : 74 = 60 + 14 → 30 + 7 = 37."],
              ["J'enlève 2 au lieu de diviser.", "Diviser par 2, c'est partager en 2 parts égales."]]
  },
  gen: function () {
    var n = 2 * alea(10, 199), c = Math.floor(n / 100) * 100, r = n - c, p = r % 20 === 0 ? r : Math.floor(r / 20) * 20;
    var m = c ? n + " = " + c + " + " + r + " → " + c / 2 + " + " + r / 2 + " = " + n / 2 : (p && p !== r ? n + " = " + p + " + " + (r - p) + " → " + p / 2 + " + " + (r - p) / 2 + " = " + n / 2 : "moitié de " + n + " = " + n / 2);
    return { q: n + " ÷ 2", a: n / 2, m: m };
  } },

21: { periode: 4, emoji: "🖐️", fichier: "semaine-21-cm32.html", titre: "Diviser par 5",
  comps: ["C-M 32 : Diviser par 5"], temps: T_FACILE,
  lecon: {
    blocs: [
      { t: "Diviser par 5", regle: "Je multiplie par 2, puis je divise par 10.",
        ex: [["85 ÷ 5", "85 × 2 = 170", "170 ÷ 10 = 17", "17"], ["45 ÷ 5", "45 × 2 = 90", "90 ÷ 10 = 9", "9"]],
        pourquoi: "5 = 10 ÷ 2. Diviser par 5, c'est comme diviser par 10 et doubler." },
      { t: "Avec la table de 5", regle: "Je cherche : 5 × ? = le nombre.",
        ex: [["35 ÷ 5", "5 × 7 = 35", "7"]],
        pourquoi: "La division est l'inverse de la multiplication." }
    ],
    secret: "÷ 5 = × 2, puis ÷ 10.",
    erreurs: [["Je confonds avec ÷ 4.", "Pour ÷ 5 : × 2 puis ÷ 10."],
              ["85 ÷ 5 = 170.", "170, c'est 85 × 2. Il faut encore diviser par 10 : 17."]]
  },
  gen: function () { var m = alea(3, 60), n = 5 * m; return { q: n + " ÷ 5", a: m, m: n + " × 2 = " + 2 * n + ", ÷ 10 → " + m }; } },

22: { periode: 4, emoji: "🔬", fichier: "semaine-22-cm33.html", titre: "Diviser par 5 (décimaux)",
  comps: ["C-M 33 : Diviser par 5 avec des décimaux"], temps: T_DUR,
  lecon: {
    blocs: [
      { t: "La même astuce !", regle: "Je multiplie par 2, puis je divise par 10.",
        ex: [["13 ÷ 5", "13 × 2 = 26", "26 ÷ 10 = 2,6", "2,6"], ["3,5 ÷ 5", "3,5 × 2 = 7", "7 ÷ 10 = 0,7", "0,7"]],
        pourquoi: "Diviser par 10 fait apparaître une virgule : 26 ÷ 10 = 2,6." }
    ],
    secret: "× 2, puis ÷ 10 : ça marche aussi avec les décimaux.",
    erreurs: [["13 ÷ 5 = 2 (je ne sais pas finir).", "13 × 2 = 26, puis 26 ÷ 10 = 2,6."],
              ["7 ÷ 10 = 7,0.", "7 ÷ 10 = 0,7 : le chiffre glisse vers les dixièmes."]]
  },
  gen: function () {
    if (Math.random() < 0.6) { var n; do { n = alea(6, 49); } while (n % 5 === 0); return { q: n + " ÷ 5", a: n * 2 / 10, m: n + " × 2 = " + 2 * n + ", ÷ 10 → " + fmt(n * 2 / 10) }; }
    var k; do { k = alea(2, 19); } while (k % 2 === 0);
    return { q: fmt(k * 5 / 10) + " ÷ 5", a: k / 10, m: fmt(k * 5 / 10) + " × 2 = " + k + ", ÷ 10 → " + fmt(k / 10) };
  } },

23: { periode: 4, emoji: "🍬", fichier: "semaine-23-cm34.html", titre: "Divisions avec reste",
  comps: ["C-M 34 : Divisions mentales avec ou sans reste"], temps: T_DUR,
  lecon: {
    blocs: [
      { t: "Je cherche dans la table", regle: "Je prends le plus grand résultat de la table qui ne dépasse pas le nombre.",
        ex: [["23 ÷ 5", "5 × 4 = 20 (5 × 5 = 25, trop grand)", "23 − 20 = 3", "4 reste 3"], ["38 ÷ 6", "6 × 6 = 36", "38 − 36 = 2", "6 reste 2"]],
        pourquoi: "Diviser, c'est partager. Le reste, c'est ce qu'on ne peut pas partager." }
    ],
    secret: "Le reste est toujours plus petit que le diviseur.",
    erreurs: [["23 ÷ 5 = 3 reste 8.", "Le reste (8) est plus grand que 5 : on peut encore partager ! 4 reste 3."],
              ["J'oublie le reste.", "Vérification : 5 × 4 + 3 = 23."]]
  },
  gen: function () {
    var d = alea(3, 9), q = alea(3, 9), r = Math.random() < 0.3 ? 0 : alea(1, d - 1), n = d * q + r;
    return { q: n + " ÷ " + d, type: "qr", a: [q, r], m: d + " × " + q + " = " + d * q + (r ? ", " + n + " − " + d * q + " = " + r : "") + " → " + q + " reste " + r };
  } },

24: { periode: 4, emoji: "🚀", fichier: "semaine-24-cm35-cm37.html", titre: "× et ÷ par 10, 100, 1 000",
  comps: ["C-M 35 : Multiplier par 10, 100, 1 000", "C-M 36 : Diviser un entier par 10, 100, 1 000", "C-M 37 : Multiplier un décimal par 10, 100, 1 000"], temps: T_FACILE,
  lecon: {
    blocs: [
      { t: "Multiplier", regle: "Chaque chiffre glisse vers la gauche : d'un rang pour 10, de deux pour 100, de trois pour 1 000.",
        ex: [["45 × 100", "les chiffres glissent de 2 rangs", "4 500"], ["3,7 × 10", "3 unités → 3 dizaines, 7 dixièmes → 7 unités", "37"]],
        pourquoi: "× 10 rend chaque chiffre 10 fois plus grand : il passe au rang du dessus." },
      { t: "Diviser un entier", regle: "Chaque chiffre glisse vers la droite.",
        ex: [["4 500 ÷ 100", "les chiffres glissent de 2 rangs vers la droite", "45"]],
        pourquoi: "Diviser, c'est l'inverse de multiplier." }
    ],
    secret: "On ne « rajoute pas un 0 » : ce sont les chiffres qui changent de rang.",
    erreurs: [["3,7 × 10 = 3,70.", "3,70 = 3,7 : rien n'a changé ! Les chiffres glissent : 37."],
              ["Je me trompe de nombre de rangs.", "10 : 1 rang, 100 : 2 rangs, 1 000 : 3 rangs."]]
  },
  gen: function () {
    var p = choisir([10, 100, 1000]), f = alea(1, 3), r = { 10: "1 rang", 100: "2 rangs", 1000: "3 rangs" }[p];
    if (f === 1) { var n = alea(2, 99); return { q: n + " × " + fmt(p), a: n * p, m: "les chiffres glissent de " + r + " vers la gauche → " + fmt(n * p) }; }
    if (f === 2) { var m = alea(2, 99); return { q: fmt(m * p) + " ÷ " + fmt(p), a: m, m: "les chiffres glissent de " + r + " vers la droite → " + m }; }
    var x = alea11(); return { q: fmt(x / 10) + " × " + fmt(p), a: x * p / 10, m: "les chiffres glissent de " + r + " vers la gauche → " + fmt(x * p / 10) };
  } },

25: { periode: 4, emoji: "🪂", fichier: "semaine-25-cm38.html", titre: "Diviser par 10, 100, 1 000 (décimaux)",
  comps: ["C-M 38 : Diviser par 10, 100, 1 000 avec des décimaux"], temps: T_DUR,
  lecon: {
    blocs: [
      { t: "Les chiffres glissent vers la droite", regle: "D'un rang pour 10, de deux pour 100, de trois pour 1 000.",
        ex: [["45,6 ÷ 10", "4 dizaines → 4 unités…", "4,56"], ["7 ÷ 100", "7 unités → 7 centièmes", "0,07"]],
        pourquoi: "Chaque chiffre devient 10 fois plus petit à chaque rang." }
    ],
    secret: "Quand il n'y a plus de chiffre, j'écris des 0 : 7 ÷ 100 = 0,07.",
    erreurs: [["7 ÷ 100 = 0,7.", "0,7 = 7 ÷ 10. Pour 100, deux rangs : 0,07."],
              ["J'oublie le 0 devant la virgule : ,07.", "On écrit toujours 0 unité : 0,07."]]
  },
  gen: function () {
    var p = choisir([10, 100, 1000]), r = { 10: "1 rang", 100: "2 rangs", 1000: "3 rangs" }[p];
    if (Math.random() < 0.5) { var n = alea(1, 999); return { q: n + " ÷ " + fmt(p), a: n / p, m: "les chiffres glissent de " + r + " vers la droite → " + fmt(n / p) }; }
    var x; do { x = alea(11, 999); } while (x % 10 === 0);
    return { q: fmt(x / 10) + " ÷ " + fmt(p), a: x / 10 / p, m: "les chiffres glissent de " + r + " vers la droite → " + fmt(x / 10 / p) };
  } },

26: { periode: 5, emoji: "🌟", fichier: "semaine-26-cm18.html", titre: "Doubles & Moitiés (décimaux)",
  comps: ["C-M 18 : Doubles et moitiés de nombres décimaux"], temps: T_DUR,
  lecon: {
    blocs: [
      { t: "Le double d'un décimal", regle: "Je double les unités, puis les dixièmes, et j'additionne.",
        ex: [["Double de 3,7", "double de 3 = 6", "double de 0,7 = 1,4", "7,4"]],
        pourquoi: "Comme avec les entiers, je découpe le nombre en morceaux." },
      { t: "La moitié d'un décimal", regle: "Je pense en dixièmes.",
        ex: [["Moitié de 5,4", "5,4 = 54 dixièmes", "moitié : 27 dixièmes", "2,7"], ["Moitié de 7", "7 = 70 dixièmes", "moitié : 35 dixièmes", "3,5"]],
        pourquoi: "54 dixièmes se partagent facilement : 27 dixièmes chacun." }
    ],
    secret: "Je découpe, ou je pense en dixièmes.",
    erreurs: [["Double de 3,7 = 6,14.", "14 dixièmes = 1,4 : 6 + 1,4 = 7,4."],
              ["Moitié de 7 = 3.", "Il reste 1 à partager : 0,5 chacun → 3,5."]]
  },
  gen: function () {
    if (Math.random() < 0.5) { var x = alea11(), u = Math.floor(x / 10), d = x % 10; return { q: "Double de " + fmt(x / 10), a: 2 * x / 10, m: "double de " + u + " = " + 2 * u + ", double de " + fmt(d / 10) + " = " + fmt(2 * d / 10) + " → " + fmt(2 * x / 10) }; }
    if (Math.random() < 0.6) { var y; do { y = 2 * alea(6, 49); } while (y % 10 === 0); return { q: "Moitié de " + fmt(y / 10), a: y / 20, m: fmt(y / 10) + " = " + y + " dixièmes, moitié : " + y / 2 + " dixièmes → " + fmt(y / 20) }; }
    var z; do { z = alea(3, 49); } while (z % 2 === 0);
    return { q: "Moitié de " + z, a: z / 2, m: z + " = " + z * 10 + " dixièmes, moitié : " + z * 5 + " dixièmes → " + fmt(z / 2) };
  } }
};

/* ---------- Progression enregistrée sur l'appareil ---------- */
var CLE_PROGRES = "cm2mental-progres-v1";
function lireProgres() { try { return JSON.parse(localStorage.getItem(CLE_PROGRES)) || {}; } catch (e) { return {}; } }
function ecrireProgres(p) { try { localStorage.setItem(CLE_PROGRES, JSON.stringify(p)); } catch (e) {} }
function etoilesPour(score) { return score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0; }
