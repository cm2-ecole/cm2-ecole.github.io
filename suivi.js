/* =========================================================
   SUIVI DES PROGRÈS — Portail CM2
   - Lit la progression enregistrée par chaque activité
     (sur l'appareil de l'élève uniquement).
   - Bouton « 🎒 Mon code » : affiche 3 phrases à recopier.
   - Les phrases ne contiennent ni prénom ni pseudonyme.
   - Rien n'est envoyé sur Internet.
   ========================================================= */
(function () {
  "use strict";

  function lit(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function ecrit(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var CLE_VISITES = "portail-visites-v1";

  /* ---------- Les activités suivies ---------- */
  var PLANETES = ["Planète Horloge", "Planète R", "Planète Finir", "Planète Jumelle", "Planète Radicaux", "Planète Double R", "Planète Métamorphose", "Station CM2", "Planète Rêverie (bonus)", "Mission terminée"];
  var EPOQUES = ["Laboratoire du temps", "Préhistoire", "Égypte ancienne", "Grèce antique", "Moyen Âge", "Renaissance", "Île des Pirates", "Musée du temps", "Atlantide (bonus)", "Voyage terminé"];
  var SEM_CM = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26];
  var GRADES = ["Commis", "Demi-chef de partie", "Chef de partie", "Sous-chef", "Chef pâtissier", "Chef pâtissier étoilé ⭐"];

  function mission(cle, noms) {
    return {
      bits: 4, bloc: true, max: noms.length,
      lire: function () {
        var S = lit(cle); if (!S || !S.placed) return { n: 0, b: 0 };
        var u = S.unlocked || 0, d = (S.defi || {})[u];
        return { n: Math.min(15, u + 1), b: d && !d.ok && d.n >= 3 ? 1 : 0 };
      },
      txt: function (n) { return n ? noms[n - 1] + " (" + n + "/" + noms.length + ")" : "—"; }
    };
  }
  function compte(max, unite) { return function (n) { return n ? n + "/" + max + " " + unite : "—"; }; }

  var ACTS = [
    { id: "mission-futur", nom: "Mission Futur", m: "Français", m2: mission("missionFutur_v1", PLANETES) },
    { id: "mission-passe-compose", nom: "Mission Passé composé", m: "Français", m2: mission("missionPasseCompose_v1", EPOQUES) },
    { id: "ile-aux-mots", nom: "L'île aux mots (O1-O9)", m: "Français", m2: { bits: 4, bloc: true, max: 9,
        lire: function () {
          var D = lit("ile-aux-mots-O1-O9-v1"), u = D && D.u && D.u.invite; if (!u) return { n: 0, b: 0 };
          var n = 0, b = 0;
          Object.keys(u.c || {}).forEach(function (k) { var c = u.c[k]; if (c.passed) n++; else if ((c.h || []).filter(function (x) { return x.t === "E"; }).length >= 3) b = 1; });
          return { n: n, b: b };
        }, txt: compte(9, "îles validées") } },
    { id: "mots-invariables", nom: "Mission mots invariables", m: "Français", m2: { bits: 4, bloc: true, max: 14,
        lire: function () {
          var s = lit("mots-invariables-v1"); if (!s) return { n: 0, b: 0 };
          var n = 0, b = 0;
          Object.keys(s).forEach(function (k) { var a = (s[k] && s[k].attempts) || []; if (!a.length) return; var best = Math.max.apply(null, a.map(function (x) { return x.score; })); if (best === 10) n++; else if (a.length >= 3) b = 1; });
          return { n: Math.min(15, n), b: b };
        }, txt: compte(14, "planètes conquises") } },
    { id: "calcul-mental", nom: "Calcul mental", m: "Maths", m2: { bits: 5, bloc: true, max: 24,
        lire: function () {
          var p = lit("cm2mental-progres-v1"); if (!p) return { n: 0, b: 0 };
          var n = 0, b = 0;
          SEM_CM.forEach(function (w, i) { var x = p[w]; if (x && (x.lecon || x.e1 || x.e2 || x.e3 || x.e4)) { n = i + 1; b = ["e1", "e2", "e3", "e4"].some(function (e) { return x[e] && x[e].n >= 3 && x[e].best < 7; }) ? 1 : 0; } });
          return { n: n, b: b };
        }, txt: function (n) { return n ? "Semaine " + SEM_CM[n - 1] : "—"; } } },
    { id: "atelier-fractions", nom: "L'Atelier des fractions", m: "Maths", m2: { bits: 4, max: 12,
        lire: function () {
          var S = lit("atelier-fractions-v1"); if (!S || !S.sk) return { n: 0 };
          var n = 0; Object.keys(S.sk).forEach(function (k) { Object.keys(S.sk[k]).forEach(function (L) { var sc = S.sk[k][L].scores || []; if (sc.length && Math.max.apply(null, sc) >= 5) n++; }); });
          return { n: Math.min(15, n) };
        }, txt: compte(12, "macarons") } },
    { id: "atelier-fractions-escalier", nom: "Atelier des fractions : escalier", m: "Maths", visite: "atelier-fractions", ancien: true, m2: { bits: 4, max: 10,
        lire: function () { var S = lit("atelier-fractions-v1"); return { n: S && S.stairs ? Math.min(15, (S.stairs.solved || []).length) : 0 }; },
        txt: compte(10, "marches") } },
    { id: "fractions-droites", nom: "Atelier des fractions : droites", m: "Maths", m2: { bits: 4, max: 9,
        lire: function () {
          var D = lit("atelierFractions_v1"); if (!D || !D.ep) return { n: 0 };
          var n = 0; Object.keys(D.ep).forEach(function (e) { Object.keys(D.ep[e]).forEach(function (c) { if (D.ep[e][c].gold) n++; }); });
          return { n: Math.min(15, n) };
        }, txt: compte(9, "toques dorées") } },
    { id: "commis-chef-fractions", nom: "De commis à chef", m: "Maths", m2: { bits: 3, max: 6,
        lire: function () { var S = lit("commisChefFractions_v1"); if (!S) return { n: 0 }; return { n: Math.min(7, (S.grade || 0) + 1 + (S.star ? 1 : 0)) }; },
        txt: function (n) { return n ? GRADES[n - 1] : "—"; } } },
    { id: "cles-du-temps-2", nom: "Les clés du temps", m: "Maths", m2: { bits: 4, max: 8,
        lire: function () { var S = lit("clesDuTemps_v1"); if (!S || !S.keys) return { n: 0 }; var n = 0; Object.keys(S.keys).forEach(function (k) { n += S.keys[k].st || 0; }); return { n: Math.min(15, n) }; },
        txt: compte(8, "points de clés") } },
    { id: "chronos-durees", nom: "Académie Chronos", m: "Maths", m2: { bits: 4, max: 14,
        lire: function () { var s = lit("chronos-stars"); return { n: s ? Math.min(15, Object.keys(s).filter(function (k) { return s[k]; }).length) : 0 }; },
        txt: compte(14, "missions") } },
    { id: "polygonia", nom: "Polygonia", m: "Maths", m2: { bits: 3, bloc: true, max: 5,
        lire: function () {
          var n = 0, b = 0, vu = false;
          for (var t = 0; t < 5; t++) {
            if (lit("polygonia_badge_" + t) === 1) n++;
            else if (!vu) { vu = true; if ((lit("polygonia_self_" + t) || []).length >= 3) b = 1; }
          }
          return { n: n, b: b };
        }, txt: compte(5, "insignes") } },
    { id: "garage-nombres", nom: "Le garage des nombres", m: "Maths", nouveau: true, m2: { bits: 4, max: 15,
        lire: function () { var S = lit("garageNombres_v1"); if (!S || !S.c) return { n: 0 }; return { n: Object.keys(S.c).filter(function (k) { return S.c[k].pret; }).length }; },
        txt: compte(15, "voitures prêtes") } },
    { id: "grimoire-mots", nom: "Le grimoire des mots", m: "Français", ext: true, m2: { bits: 4, bloc: true, max: 14,
        lire: function () {
          var S = lit("grimoireMots_v1"); if (!S || !S.c) return { n: 0, b: 0 };
          var n = 0, b = 0;
          Object.keys(S.c).forEach(function (k) { var c = S.c[k]; if (c.pret) n++; else if ((c.ess || []).length >= 3 && c.ess.slice(-3).every(function (x) { return x < 80; })) b = 1; });
          return { n: n, b: b };
        }, txt: compte(14, "sorts maîtrisés") } },
    { id: "agence-phrase", nom: "L'agence de la phrase", m: "Français", ext2: true, m2: { bits: 7, bloc: true, max: 105,
        lire: function () {
          var S = lit("agencePhrase_v2"); if (!S || !S.c) return { n: 0, b: 0 };
          var n = 0, b = 0;
          Object.keys(S.c).forEach(function (k) { var c = S.c[k], r = c.rates || {}; n += c.niv || 0; if (Object.keys(r).some(function (x) { return r[x] >= 3; })) b = 1; });
          return { n: Math.min(105, n), b: b };
        }, txt: compte(105, "niveaux gagnés") } },
    { id: "calendrier-enigmes-2", nom: "Calendrier des énigmes", m: "Concours", m2: { bits: 5, max: 24,
        lire: function () { var s = lit("avent-enigmes-2026-n2"); return { n: s && s.solved ? Math.min(31, Object.keys(s.solved).length) : 0 }; },
        txt: compte(24, "énigmes") } },
    { id: "addition-entiers", nom: "L'addition des entiers", m: "Maths", m2: null },
    { id: "angles", nom: "Les angles", m: "Maths", m2: null },
    { id: "days-weather", nom: "Days & Weather", m: "Anglais", m2: null }
  ];
  var VISIBLES = ACTS.filter(function (a) { return !a.visite; });

  /* ---------- Visites ---------- */
  function jour(d) { d = d || new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 7, 1)) / 864e5); }
  function dateDe(j) { var d = new Date(Date.UTC(2026, 7, 1) + j * 864e5); return d.toLocaleDateString("fr-FR", { timeZone: "UTC" }); }
  var ici = (location.pathname.match(/\/activites\/([^/]+)\//) || [])[1];
  if (ici) { var v = lit(CLE_VISITES) || {}; v[ici] = jour(); ecrit(CLE_VISITES, v); }

  /* ---------- Bits ---------- */
  var NB_MOTS = 15, BITS = NB_MOTS * 6, PAYLOAD = BITS - 6;
  function etat() {
    var vis = lit(CLE_VISITES) || {}, e = { jour: Math.max(0, jour()), act: {} };
    ACTS.forEach(function (a) {
      var r = a.m2 ? a.m2.lire() : { n: 0, b: 0 };
      e.act[a.id] = { v: (vis[a.visite || a.id] !== undefined || r.n > 0) ? 1 : 0, n: r.n || 0, b: r.b || 0 };
    });
    return e;
  }
  /* Version 0 : codes de novembre-décembre 2026. Version 1 : ajoute le garage des nombres
     (le jour tient sur 9 bits, l'escalier de l'atelier n'est plus transmis). */
  function champs(ver) {
    var garde = function (a) { return !a.ext && !a.ext2 && (ver ? !a.ancien : !a.nouveau); };
    var f = [["version", 1], ["jour", ver ? 9 : 10]];
    VISIBLES.filter(garde).forEach(function (a) { f.push(["v:" + a.id, 1]); });
    ACTS.filter(garde).forEach(function (a) { if (a.m2) { f.push(["n:" + a.id, a.m2.bits]); if (a.m2.bloc) f.push(["b:" + a.id, 1]); } });
    return f;
  }
  var MASQUE = 0x2b7e151628aed2a6abf7158n; // brouille les bits (pour varier les phrases)
  function versBits(e) {
    var x = 0n, pos = 0;
    champs(1).forEach(function (c) {
      var nom = c[0], w = c[1], val = 0;
      if (nom === "version") val = 1;
      else if (nom === "jour") val = e.jour % 512;
      else { var t = nom.split(":"), a = e.act[t[1]]; val = t[0] === "v" ? a.v : t[0] === "n" ? a.n : a.b; }
      val = Math.max(0, Math.min((1 << w) - 1, val));
      x |= BigInt(val) << BigInt(pos); pos += w;
    });
    if (pos > PAYLOAD) throw new Error("code trop long");
    return x;
  }
  function depuisBits(x) {
    var e = { jour: 0, act: {} }, pos = 0, ver = Number(x & 1n);
    ACTS.forEach(function (a) { e.act[a.id] = { v: 0, n: 0, b: 0 }; });
    champs(ver).forEach(function (c) {
      var nom = c[0], w = c[1], val = Number((x >> BigInt(pos)) & BigInt((1 << w) - 1)); pos += w;
      if (nom === "jour") e.jour = val;
      else if (nom !== "version") { var t = nom.split(":"); e.act[t[1]][t[0]] = val; }
    });
    ACTS.forEach(function (a) { if (a.visite) e.act[a.id].v = (ver && a.ancien) ? 0 : e.act[a.visite].v; });
    if (ver) { var auj = jour() + 1; while (e.jour + 512 <= auj) e.jour += 512; }
    return e;
  }
  /* Extension (codes avec un adjectif dans chaque phrase) : 9 bits de plus */
  var EXT_BITS = 9;
  function champsExt() {
    var f = [];
    VISIBLES.forEach(function (a) { if (a.ext) f.push(["v:" + a.id, 1]); });
    ACTS.forEach(function (a) { if (a.ext && a.m2) { f.push(["n:" + a.id, a.m2.bits]); if (a.m2.bloc) f.push(["b:" + a.id, 1]); } });
    return f;
  }
  function versExt(e) {
    var x = 0, pos = 0;
    champsExt().forEach(function (c) { var t = c[0].split(":"), a = e.act[t[1]], w = c[1], val = t[0] === "v" ? a.v : t[0] === "n" ? a.n : a.b; val = Math.max(0, Math.min((1 << w) - 1, val)); x |= val << pos; pos += w; });
    if (pos > EXT_BITS) throw new Error("extension trop longue");
    return x;
  }
  function lireExt(e, x) {
    var pos = 0;
    champsExt().forEach(function (c) { var t = c[0].split(":"), w = c[1]; e.act[t[1]][t[0]] = (x >> pos) & ((1 << w) - 1); pos += w; });
  }
  /* Extension 2 (codes avec un jour à la fin de chaque phrase, depuis le 28 décembre 2026) : 9 bits de plus */
  function champsExt2() {
    var f = [];
    ACTS.forEach(function (a) { if (a.ext2) { f.push(["v:" + a.id, 1]); f.push(["n:" + a.id, a.m2.bits]); f.push(["b:" + a.id, 1]); } });
    return f;
  }
  function versExt2(e) {
    var x = 0, pos = 0;
    champsExt2().forEach(function (c) { var t = c[0].split(":"), w = c[1], val = Math.max(0, Math.min((1 << w) - 1, e.act[t[1]][t[0]])); x |= val << pos; pos += w; });
    if (pos > EXT_BITS) throw new Error("extension 2 trop longue");
    return x;
  }
  function lireExt2(e, x) {
    var pos = 0;
    champsExt2().forEach(function (c) { var t = c[0].split(":"), w = c[1]; e.act[t[1]][t[0]] = (x >> pos) & ((1 << w) - 1); pos += w; });
  }
  function somme3(p, ext, ext2) { return (somme2(p, ext) + 13 + ext2 * 23) % 64; }
  function somme2(p, ext) { return (somme(p) + 7 + ext * 11) % 64; }
  function somme(x) { var h = 11; for (var i = 0; i < PAYLOAD / 6; i++) h = (h * 37 + Number((x >> BigInt(6 * i)) & 63n) + 5) % 64; return h; }

  /* ---------- Les mots ---------- */
  var ANIMAUX = ["le chat", "le chien", "la poule", "le lapin", "le renard", "la tortue", "le hibou", "la girafe", "le lion", "le tigre", "le zèbre", "le panda", "le koala", "le singe", "le cheval", "la vache", "le mouton", "la chèvre", "le cochon", "le canard", "le cygne", "le pingouin", "le phoque", "la baleine", "le dauphin", "le requin", "la pieuvre", "le crabe", "la grenouille", "le crapaud", "le serpent", "le lézard", "le crocodile", "le castor", "le hérisson", "la souris", "le hamster", "la taupe", "le blaireau", "le loup", "le cerf", "la biche", "le sanglier", "le chameau", "le kangourou", "le gorille", "le perroquet", "le corbeau", "le merle", "la mésange", "le moineau", "le pigeon", "le faucon", "la chouette", "le paon", "la cigogne", "le flamant", "la fourmi", "la coccinelle", "le papillon", "la libellule", "le bison", "le lama", "la loutre"];
  var VERBES = ["mange", "dessine", "cherche", "trouve", "compte", "range", "lance", "attrape", "porte", "cache", "colorie", "découpe", "colle", "lave", "peint", "regarde", "garde", "prépare", "transporte", "cueille", "ramasse", "achète", "vend", "donne", "prête", "offre", "emballe", "empile", "aligne", "trie", "mesure", "pèse", "partage", "rapporte", "cuisine", "goûte", "croque", "épluche", "décore", "construit", "répare", "gonfle", "plie", "invente", "renverse", "pousse", "tire", "protège", "réveille", "nourrit", "compare", "choisit", "photographie", "dépose", "installe", "cuit", "jette", "promène", "secoue", "brosse", "ouvre", "ferme", "attache", "soulève"];
  var OBJETS = ["pommes", "poires", "bananes", "cerises", "fraises", "carottes", "tomates", "citrons", "oranges", "prunes", "gâteaux", "crêpes", "bonbons", "biscuits", "ballons", "billes", "crayons", "cahiers", "livres", "gommes", "règles", "stylos", "feutres", "pinceaux", "chapeaux", "bonnets", "gants", "chaussettes", "bottes", "lunettes", "étoiles", "nuages", "coquillages", "cailloux", "plumes", "fleurs", "feuilles", "champignons", "glands", "noisettes", "marrons", "bougies", "cadeaux", "paquets", "boîtes", "bouteilles", "tasses", "assiettes", "cuillères", "fourchettes", "casseroles", "clés", "pièces", "timbres", "cartes", "images", "robots", "voitures", "bateaux", "avions", "trains", "vélos", "tambours", "guitares"];
  var LIEUX = ["au jardin", "sur la plage", "dans la forêt", "à l'école", "au marché", "dans la cuisine", "sur le toit", "au parc", "dans le grenier", "à la piscine", "au cinéma", "à la ferme", "dans le désert", "sur la lune", "à la montagne", "au bord du lac", "dans la cour", "à la boulangerie", "au musée", "dans le train", "dans le bus", "sur le bateau", "à la gare", "au zoo", "dans la grotte", "sous la pluie", "sous la neige", "au soleil", "dans le salon", "dans la chambre", "au château", "dans la cabane", "sur l'île", "au cirque", "à la bibliothèque", "au stade", "sur le pont", "dans la rivière", "au port", "dans le métro", "à la mer", "dans l'espace", "sur la colline", "dans la vallée", "au village", "en ville", "dans la tente", "sur le balcon", "dans la serre", "au restaurant", "à la fête", "au carnaval", "sous l'arbre", "près du puits", "dans le placard", "au sommet", "dans la prairie", "au bord de la route", "dans la jungle", "sur la glace", "dans le volcan", "au fond de la mer", "dans le nuage", "au marché de Noël"];
  var ADJ = ["rouges", "jaunes", "roses", "magiques", "énormes", "minuscules", "étranges", "superbes"];
  var JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche", "demain"];
  var LISTES = [ANIMAUX, VERBES, null, OBJETS, LIEUX];

  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’'`´-]/g, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function encoder(e) {
    var p = versBits(e) ^ (MASQUE & ((1n << BigInt(PAYLOAD)) - 1n)), ext = versExt(e) ^ 0x15a, ext2 = versExt2(e) ^ 0x0b3;
    var x = p | (BigInt(somme3(p, ext, ext2)) << BigInt(PAYLOAD)), mots = [];
    for (var i = 0; i < NB_MOTS; i++) mots.push(Number((x >> BigInt(6 * i)) & 63n));
    var phrases = [];
    for (var s = 0; s < 3; s++) {
      var g = mots.slice(5 * s, 5 * s + 5);
      phrases.push(cap(ANIMAUX[g[0]]) + " " + VERBES[g[1]] + " " + (10 + g[2]) + " " + OBJETS[g[3]] + " " + ADJ[(ext >> (3 * s)) & 7] + " " + LIEUX[g[4]] + " " + JOURS[(ext2 >> (3 * s)) & 7] + ".");
    }
    return phrases;
  }

  function lev(a, b) {
    var m = a.length, n = b.length, d = []; for (var i = 0; i <= m; i++) { d[i] = [i]; }
    for (var j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function proche(t, liste) {
    var nl = liste.map(norm), k = nl.indexOf(t); if (k >= 0) return k;
    var best = -1, bd = 99, second = 99;
    nl.forEach(function (w, i) { var d = lev(t, w); if (d < bd) { second = bd; bd = d; best = i; } else if (d < second) second = d; });
    return bd <= 2 && second > bd ? best : -1;
  }
  /* Lit les 3 phrases tapées par la maîtresse. Renvoie {etat} ou {erreur}. */
  function decoder(texte) {
    var mots = norm(texte).split(" ").filter(Boolean), vals = [], i = 0, ani = ANIMAUX.map(norm), adjs = [], jrs = [];
    var debutsLieux = LIEUX.map(function (l) { return norm(l).split(" ")[0]; });
    for (var s = 0; s < 3; s++) {
      if (i + 4 >= mots.length + 0 && i >= mots.length) return { erreur: "Il manque une phrase (il en faut 3)." };
      var a = proche(mots.slice(i, i + 2).join(" "), ANIMAUX);
      if (a < 0) return { erreur: "Phrase " + (s + 1) + " : l'animal « " + mots.slice(i, i + 2).join(" ") + " » n'est pas reconnu." };
      var b = proche(mots[i + 2] || "", VERBES);
      if (b < 0) return { erreur: "Phrase " + (s + 1) + " : le verbe « " + (mots[i + 2] || "?") + " » n'est pas reconnu." };
      var c = parseInt(mots[i + 3], 10);
      if (!(c >= 10 && c <= 73)) return { erreur: "Phrase " + (s + 1) + " : le nombre « " + (mots[i + 3] || "?") + " » n'est pas bon." };
      var d = proche(mots[i + 4] || "", OBJETS);
      if (d < 0) return { erreur: "Phrase " + (s + 1) + " : le mot « " + (mots[i + 4] || "?") + " » n'est pas reconnu." };
      // un adjectif après l'objet (codes récents)
      var j = i + 5, fin = mots.length;
      if (mots[j] && debutsLieux.indexOf(mots[j]) < 0) { var ad = proche(mots[j], ADJ); if (ad >= 0) { adjs.push(ad); j++; } }
      // le lieu va jusqu'au début de la phrase suivante (le prochain animal)
      if (s < 2) { for (var k = j + 1; k < mots.length - 1; k++) { if ((mots[k] === "le" || mots[k] === "la") && ani.indexOf(mots[k] + " " + mots[k + 1]) >= 0) { fin = k; break; } } }
      // un jour à la fin (codes les plus récents)
      var bout = fin, jr = fin - 1 > j ? proche(mots[fin - 1], JOURS) : -1;
      if (jr >= 0 && proche(mots.slice(j, fin - 1).join(" "), LIEUX) >= 0) { jrs.push(jr); bout = fin - 1; }
      var e = proche(mots.slice(j, bout).join(" "), LIEUX);
      if (e < 0) return { erreur: "Phrase " + (s + 1) + " : le lieu « " + mots.slice(j, fin).join(" ") + " » n'est pas reconnu." };
      vals.push(a, b, c - 10, d, e); i = fin;
    }
    if (adjs.length && adjs.length < 3) return { erreur: "Il manque un mot dans une phrase (chaque phrase a un mot comme « magiques » ou « rouges »)." };
    if (jrs.length && (jrs.length < 3 || adjs.length < 3)) return { erreur: "Il manque un mot dans une phrase (chaque phrase a un mot comme « magiques » et finit par un jour, ou par « demain »)." };
    var x = 0n; vals.forEach(function (v, k) { x |= BigInt(v) << BigInt(6 * k); });
    var p = x & ((1n << BigInt(PAYLOAD)) - 1n), ext = adjs.length ? adjs[0] | (adjs[1] << 3) | (adjs[2] << 6) : null, ext2 = jrs.length ? jrs[0] | (jrs[1] << 3) | (jrs[2] << 6) : null;
    if (Number(x >> BigInt(PAYLOAD)) !== (ext === null ? somme(p) : ext2 === null ? somme2(p, ext) : somme3(p, ext, ext2))) return { erreur: "Le code contient une erreur de recopie : vérifie chaque mot." };
    var et = depuisBits(p ^ (MASQUE & ((1n << BigInt(PAYLOAD)) - 1n)));
    if (ext !== null) lireExt(et, ext ^ 0x15a);
    if (ext2 !== null) lireExt2(et, ext2 ^ 0x0b3);
    return { etat: et };
  }

  window.SUIVI = { ACTS: ACTS, VISIBLES: VISIBLES, etat: etat, encoder: encoder, decoder: decoder, jour: jour, dateDe: dateDe };

  /* ---------- Bouton élève ---------- */
  if (window.SUIVI_SANS_BOUTON) return;
  function bouton() {
    var st = document.createElement("style");
    st.textContent = "#suivi-btn{position:fixed;left:12px;bottom:12px;z-index:9998;border:0;border-radius:999px;padding:10px 16px;font:700 16px system-ui,sans-serif;background:#7c3aed;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;opacity:.92}" +
      "#suivi-btn:hover{opacity:1}" +
      "#suivi-fond{position:fixed;inset:0;z-index:9999;background:rgba(20,16,40,.55);display:flex;align-items:center;justify-content:center;padding:14px}" +
      "#suivi-box{background:#fff;color:#1f2340;border-radius:24px;max-width:620px;width:100%;max-height:92vh;overflow:auto;padding:22px;font:18px/1.5 system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.3)}" +
      "#suivi-box h2{margin:0 0 6px;font-size:24px;color:#7c3aed}" +
      "#suivi-box .ph{background:#f3efff;border-radius:14px;padding:10px 14px;margin:8px 0;font-size:22px;font-weight:700;line-height:1.35}" +
      "#suivi-box .ph b{color:#7c3aed;margin-right:6px}" +
      "#suivi-box .act{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px}" +
      "#suivi-box button{border:0;border-radius:14px;padding:11px 18px;font:700 17px system-ui,sans-serif;cursor:pointer}" +
      "#suivi-box .p{background:#7c3aed;color:#fff}#suivi-box .s{background:#f3f4f6;color:#1f2340}" +
      "#suivi-box small{color:#5d6385}" +
      "@media print{#suivi-btn{display:none}}";
    document.head.appendChild(st);
    var b = document.createElement("button");
    b.id = "suivi-btn"; b.type = "button"; b.textContent = "🎒 Mon code"; b.title = "J'ai fini : mon code pour la maîtresse";
    b.onclick = ouvrir;
    document.body.appendChild(b);
    // espace en bas de page : rien n'est caché sous le bouton quand on descend tout en bas
    var esp = document.createElement("div"); esp.id = "suivi-espace"; esp.style.height = "70px"; esp.setAttribute("aria-hidden", "true");
    document.body.appendChild(esp);
  }
  function ouvrir() {
    var ph = encoder(etat()), f = document.createElement("div");
    f.id = "suivi-fond";
    f.innerHTML = '<div id="suivi-box" role="dialog" aria-modal="true"><h2>🎒 Mon code pour la maîtresse</h2>' +
      '<p>Recopie ces <b>3 phrases</b> dans ton cahier, ou envoie-les à ta maîtresse par la messagerie de l\'ENT.</p>' +
      ph.map(function (p, i) { return '<div class="ph"><b>' + (i + 1) + '.</b>' + p + "</div>"; }).join("") +
      '<p><small>Ces phrases disent seulement où tu en es dans les activités du portail. Elles ne contiennent pas ton prénom.</small></p>' +
      '<div class="act"><button class="p" id="suivi-copier">📋 Copier les phrases</button><button class="s" id="suivi-fermer">Fermer</button></div></div>';
    document.body.appendChild(f);
    f.addEventListener("click", function (e) { if (e.target === f) f.remove(); });
    document.getElementById("suivi-fermer").onclick = function () { f.remove(); };
    document.getElementById("suivi-copier").onclick = function () {
      var t = ph.join(" "), bt = this;
      var ok = function () { bt.textContent = "✅ Copié !"; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () {});
      else { var ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); ok(); } catch (e) {} ta.remove(); }
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bouton); else bouton();
})();
