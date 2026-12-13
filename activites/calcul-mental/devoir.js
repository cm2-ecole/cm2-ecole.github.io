/* =========================================================
   CALCUL MENTAL CM2 — page d'une semaine
   Leçon + 4 entraînements :
     1. Je m'entraîne (sans chrono, avec coup de pouce)
     2. À mon rythme (chrono proposé, réglable)
     3. Contre la montre (chrono imposé)
     4. Le grand défi (chrono imposé, plus court)
   ========================================================= */
"use strict";
(function () {
  var S = SEMAINES[NUM];
  var P = PERIODES[S.periode - 1];
  var N = 10;
  var app = document.getElementById("app");
  document.documentElement.style.setProperty("--c", P.couleur);
  document.documentElement.style.setProperty("--cl", P.clair);
  document.title = "Semaine " + NUM + " — " + S.titre;

  var CLE_TEMPS = "cm2mental-temps-e2";
  function tempsE2() { try { var t = JSON.parse(localStorage.getItem(CLE_TEMPS)) || {}; return t[NUM] || S.temps[0]; } catch (e) { return S.temps[0]; } }
  function sauverTempsE2(v) { try { var t = JSON.parse(localStorage.getItem(CLE_TEMPS)) || {}; t[NUM] = v; localStorage.setItem(CLE_TEMPS, JSON.stringify(t)); } catch (e) {} }

  var ETAPES = [
    { id: "lecon", ic: "📖", nom: "Leçon" },
    { id: "e1", ic: "✏️", nom: "Je m'entraîne", chrono: false,
      texte: "10 calculs, sans chronomètre. Prends ton temps ! Si tu te trompes, tu as un deuxième essai, et tu peux demander un coup de pouce." },
    { id: "e2", ic: "⏱️", nom: "À mon rythme", chrono: "reglable",
      texte: "10 calculs avec un chronomètre. Tu peux choisir ton temps : enlève des secondes quand tu te sens prêt(e) !" },
    { id: "e3", ic: "⏰", nom: "Contre la montre", chrono: "impose", ti: 1,
      texte: "10 calculs. Le temps est imposé : va vite, mais reste juste !" },
    { id: "e4", ic: "🔥", nom: "Le grand défi", chrono: "impose", ti: 2,
      texte: "10 calculs avec encore moins de temps. Montre que ton calcul est devenu automatique !" }
  ];
  var courante = "lecon";

  /* ---------- Squelette de la page ---------- */
  function etoilesTxt(n) { var s = ""; for (var i = 0; i < 3; i++) s += i < n ? "⭐" : "<span class='vide'>⭐</span>"; return s; }
  function cadre() {
    var pr = lireProgres()[NUM] || {};
    app.innerHTML =
      '<div class="haut"><a class="retour" href="../index.html#s' + NUM + '">← Toutes les semaines</a></div>' +
      '<div class="entete"><span class="emo">' + S.emoji + '</span><div class="sem">' + P.titre + ' · Semaine ' + NUM + '</div>' +
      '<h1>' + S.titre + '</h1><div class="chips">' + S.comps.map(function (c) { return "<span>" + c + "</span>"; }).join("") + '</div></div>' +
      '<nav class="etapes">' + ETAPES.map(function (e, i) {
        var st = e.id === "lecon" ? (pr.lecon ? "✅" : "") : (pr[e.id] ? "⭐".repeat(etoilesPour(pr[e.id].best)) || "✔️" : "");
        return '<button class="etape' + (e.id === courante ? " on" : "") + '" data-e="' + e.id + '"><span class="ic">' + e.ic + '</span>' + (i ? i + ". " : "") + e.nom + '<span class="st">' + st + '</span></button>';
      }).join("") + '</nav>' +
      '<section class="panneau" id="pan"></section>' +
      '<section class="maitresse" id="mai"></section>';
    app.querySelectorAll(".etape").forEach(function (b) { b.onclick = function () { aller(b.dataset.e); }; });
    maitresse();
  }
  function aller(id) { stop(); courante = id; cadre(); if (id === "lecon") lecon(); else intro(id); window.scrollTo(0, 0); }

  /* ---------- Leçon ---------- */
  function lecon() {
    var L = S.lecon, h = "<h2>📖 Je comprends</h2>";
    L.blocs.forEach(function (b, i) {
      h += '<div class="bloc"><h3><b>' + (i + 1) + "</b>" + b.t + '</h3><div class="regle">💡 ' + b.regle + "</div>";
      b.ex.forEach(function (ex) {
        h += '<div class="ex"><span class="q">' + ex[0] + "</span>";
        for (var k = 1; k < ex.length - 1; k++) h += '<i>→</i><span class="s">' + ex[k] + "</span>";
        h += '<i>→</i><span class="r">' + ex[ex.length - 1] + "</span></div>";
      });
      h += '<div class="pourquoi"><b>🤔 Pourquoi ça marche ?</b> ' + b.pourquoi + "</div></div>";
    });
    h += '<div class="secret"><span class="ic">🗝️</span><span>Le secret : ' + L.secret + "</span></div>";
    h += '<h3 style="margin:6px 0 8px">⚠️ Attention aux pièges</h3><div class="err">' + L.erreurs.map(function (e) { return '<div class="x">❌ ' + e[0] + '</div><div class="v">✅ ' + e[1] + "</div>"; }).join("") + "</div>";
    h += '<div class="actions"><button class="btn" id="go1">J\'ai compris : je m\'entraîne ✏️</button></div>';
    document.getElementById("pan").innerHTML = h;
    document.getElementById("go1").onclick = function () {
      var p = lireProgres(); p[NUM] = p[NUM] || {}; p[NUM].lecon = 1; ecrireProgres(p); aller("e1");
    };
  }

  /* ---------- Avant un entraînement ---------- */
  function tempsDe(E) { return E.chrono === "reglable" ? tempsE2() : E.chrono === "impose" ? S.temps[E.ti] : 0; }
  function intro(id) {
    var E = ETAPES.filter(function (e) { return e.id === id; })[0], i = ETAPES.indexOf(E);
    var pr = (lireProgres()[NUM] || {})[id];
    var h = '<div class="intro"><div class="gros">' + E.ic + "</div><h2>Entraînement " + i + " : " + E.nom + "</h2><p>" + E.texte + "</p>";
    if (E.chrono === "reglable") h += '<div><span class="reglage"><button id="moins" aria-label="moins de temps">−</button><b id="tps">' + tempsE2() + ' s</b><button id="plus" aria-label="plus de temps">+</button></span></div><p class="record">Temps proposé : ' + S.temps[0] + " s pour 10 calculs.</p>";
    if (E.chrono === "impose") h += '<div class="impose">🔒 Temps imposé : ' + S.temps[E.ti] + " s pour 10 calculs</div>";
    if (pr) h += '<p class="record">Ton record : <b>' + pr.best + " / 10</b> " + "⭐".repeat(etoilesPour(pr.best)) + " (le " + pr.date + ")</p>";
    h += '<div class="actions"><button class="btn" id="partir">C\'est parti ! 🚀</button><button class="btn sec" id="relire">📖 Revoir la leçon</button></div></div>';
    document.getElementById("pan").innerHTML = h;
    if (E.chrono === "reglable") {
      var maj = function (d) { var v = Math.min(300, Math.max(20, tempsE2() + d)); sauverTempsE2(v); document.getElementById("tps").textContent = v + " s"; };
      document.getElementById("moins").onclick = function () { maj(-10); };
      document.getElementById("plus").onclick = function () { maj(10); };
    }
    document.getElementById("partir").onclick = function () { jouer(E); };
    document.getElementById("relire").onclick = function () { aller("lecon"); };
  }

  /* ---------- Calculs ---------- */
  function serie() {
    var l = [], vus = {}, g = 0;
    while (l.length < N && g++ < 300) { var c = S.gen(); if (vus[c.q]) continue; vus[c.q] = 1; l.push(c); }
    return l;
  }
  function bonneReponse(c) { return c.type === "qr" ? c.a[0] + " reste " + c.a[1] : c.type === "choix" ? c.a : fmt(c.a); }

  /* ---------- Jeu ---------- */
  var J = null, minuteur = null;
  function stop() { if (minuteur) { clearInterval(minuteur); minuteur = null; } J = null; }
  function jouer(E) {
    stop();
    var T = tempsDe(E);
    J = { E: E, cs: serie(), i: 0, rep: [], saisie: ["", ""], champ: 0, essai: 1, bloque: false, T: T, fin: T ? Date.now() + T * 1000 : 0 };
    ecran();
    if (T) minuteur = setInterval(tic, 200);
  }
  function tic() {
    if (!J) return;
    var reste = Math.max(0, (J.fin - Date.now()) / 1000), el = document.getElementById("chr");
    if (el) {
      el.querySelector(".t").textContent = Math.ceil(reste) + " s";
      el.querySelector(".arc").setAttribute("stroke-dashoffset", (1 - reste / J.T) * 264);
      el.classList.toggle("vite", reste <= Math.min(10, J.T / 4));
    }
    if (reste <= 0) terminer(true);
  }
  function ecran() {
    var c = J.cs[J.i], E = J.E;
    var h = '<div class="jeu-haut"><div><b>' + E.ic + " " + E.nom + '</b><br><span class="record">Calcul ' + (J.i + 1) + " sur " + N + "</span></div>" +
      '<div class="points">' + J.cs.map(function (_, k) { return '<i class="' + (k < J.i ? (J.rep[k] && J.rep[k].ok ? "ok" : "ko") : k === J.i ? "cur" : "") + '"></i>'; }).join("") + "</div>" +
      (J.T ? '<div class="chrono" id="chr"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="' + P.clair + '" stroke-width="10"/><circle class="arc" cx="50" cy="50" r="42" fill="none" stroke="' + P.couleur + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="264" stroke-dashoffset="0"/></svg><span class="t"></span></div>' : "") +
      "</div>";
    if (c.type === "choix") {
      h += '<div class="question">' + c.q + '</div><div class="choix"><button data-v="Oui">👍 Oui</button><button data-v="Non">👎 Non</button></div>';
    } else if (c.type === "qr") {
      h += '<div class="question">' + c.q + ' = ?</div><div class="qr"><div class="case' + (J.champ === 0 ? " on" : "") + '" data-ch="0"><small>quotient</small><span id="v0">' + (J.saisie[0] || "&nbsp;") + '</span></div><div class="case' + (J.champ === 1 ? " on" : "") + '" data-ch="1"><small>reste</small><span id="v1">' + (J.saisie[1] || "&nbsp;") + "</span></div></div>" + pave();
    } else {
      h += '<div class="question">' + c.q + ' = <span class="reponse" id="v0">' + (J.saisie[0] || "&nbsp;") + "</span></div>" + pave();
    }
    h += '<div class="flash" id="flash"></div><div id="aidezone"></div>';
    if (!E.chrono) h += '<div class="actions" style="margin-top:6px"><button class="coup" id="coup">💡 Coup de pouce</button></div>';
    h += '<div class="actions"><button class="btn sec" id="arret">Arrêter</button></div>';
    document.getElementById("pan").innerHTML = h;
    if (J.T) tic();
    var pan = document.getElementById("pan");
    pan.querySelectorAll("[data-k]").forEach(function (b) { b.onclick = function () { touche(b.dataset.k); }; });
    pan.querySelectorAll("[data-ch]").forEach(function (b) { b.onclick = function () { J.champ = +b.dataset.ch; ecran(); }; });
    pan.querySelectorAll(".choix button").forEach(function (b) { b.onclick = function () { valider(b.dataset.v, b); }; });
    var cp = document.getElementById("coup");
    if (cp) cp.onclick = function () { document.getElementById("aidezone").innerHTML = '<div class="aide">💡 ' + S.lecon.blocs.map(function (b) { return "<b>" + b.t + " :</b> " + b.regle; }).join("<br>") + "</div>"; };
    document.getElementById("arret").onclick = function () { aller(E.id); };
  }
  function pave() {
    var k = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ",", "0", "⌫"];
    return '<div class="pave">' + k.map(function (x) { return '<button data-k="' + x + '"' + (x === "⌫" ? ' class="ef" aria-label="effacer"' : "") + ">" + x + "</button>"; }).join("") + '<button class="ok" data-k="OK">OK ✔</button></div>';
  }
  function touche(k) {
    if (!J || J.bloque) return;
    var c = J.cs[J.i];
    if (c.type === "choix") return;
    if (k === "OK") {
      if (c.type === "qr") {
        if (J.champ === 0 && J.saisie[0] !== "") { J.champ = 1; ecran(); return; }
        if (J.saisie[0] === "" || J.saisie[1] === "") return;
        return valider([lire(J.saisie[0]), lire(J.saisie[1])]);
      }
      if (J.saisie[0] === "") return;
      return valider(lire(J.saisie[0]));
    }
    var s = J.saisie[J.champ];
    if (k === "⌫") s = s.slice(0, -1);
    else if (k === ",") { if (c.type !== "qr" && s.indexOf(",") < 0) s = (s || "0") + ","; }
    else if (s.length < 9) s += k;
    J.saisie[J.champ] = s;
    var v = document.getElementById("v" + J.champ); if (v) v.innerHTML = s || "&nbsp;";
  }
  function juste(c, v) {
    if (c.type === "qr") return v[0] === c.a[0] && v[1] === c.a[1];
    if (c.type === "choix") return v === c.a;
    return !isNaN(v) && Math.abs(v - c.a) < 1e-9;
  }
  function valider(v, btn) {
    if (!J || J.bloque) return;
    var c = J.cs[J.i], ok = juste(c, v), E = J.E, fl = document.getElementById("flash");
    var ecrit = c.type === "qr" ? J.saisie[0] + " reste " + J.saisie[1] : c.type === "choix" ? v : J.saisie[0];
    if (!ok && !E.chrono && J.essai === 1) {
      J.essai = 2;
      if (btn) { btn.classList.add("ko"); btn.disabled = true; }
      fl.className = "flash ko"; fl.textContent = "Pas encore ! Relis l'astuce et réessaie 💪";
      document.getElementById("aidezone").innerHTML = '<div class="aide">🗝️ ' + S.lecon.secret + "</div>";
      J.saisie = ["", ""]; J.champ = 0;
      ["v0", "v1"].forEach(function (id) { var e = document.getElementById(id); if (e) e.innerHTML = "&nbsp;"; });
      return;
    }
    J.bloque = true;
    J.rep[J.i] = { ok: ok, ecrit: ecrit, premier: ok && J.essai === 1 };
    var v0 = document.getElementById("v0"); if (v0) v0.classList.add(ok ? "ok" : "ko");
    if (btn) btn.classList.add(ok ? "ok" : "ko");
    fl.className = "flash " + (ok ? "ok" : "ko");
    fl.innerHTML = ok ? choisir(["✅ Bravo !", "✅ Super !", "✅ Exact !", "✅ Bien joué !", "✅ Parfait !"]) : "❌ C'était " + bonneReponse(c) + (E.chrono ? "" : "<br><small>" + c.m + "</small>");
    setTimeout(function () {
      if (!J) return;
      J.i++; J.saisie = ["", ""]; J.champ = 0; J.essai = 1; J.bloque = false;
      if (J.i >= N) terminer(false); else ecran();
    }, ok ? 550 : (E.chrono ? 1100 : 2400));
  }
  document.addEventListener("keydown", function (e) {
    if (!J || J.bloque) return;
    var c = J.cs[J.i];
    if (c.type === "choix") {
      if (/^[oO]$/.test(e.key)) valider("Oui"); else if (/^[nN]$/.test(e.key)) valider("Non");
      return;
    }
    if (/^[0-9]$/.test(e.key)) { e.preventDefault(); touche(e.key); }
    else if (e.key === "," || e.key === ".") { e.preventDefault(); touche(","); }
    else if (e.key === "Backspace") { e.preventDefault(); touche("⌫"); }
    else if (e.key === "Enter") { e.preventDefault(); touche("OK"); }
  });

  /* ---------- Résultat ---------- */
  function terminer(tempsFini) {
    if (!J) return;
    var j = J; stop();
    var score = j.rep.filter(function (r) { return r && r.ok; }).length;
    var p = lireProgres(); p[NUM] = p[NUM] || {};
    var avant = p[NUM][j.E.id], record = !avant || score > avant.best;
    if (record) p[NUM][j.E.id] = { best: score, date: new Date().toLocaleDateString("fr-FR") };
    ecrireProgres(p);
    courante = j.E.id; cadre();
    var et = etoilesPour(score), idx = ETAPES.indexOf(j.E);
    var msg = score === 10 ? "Parfait ! Tu es un(e) champion(ne) ! 🏆" : score >= 7 ? "Très bien ! Encore un effort pour avoir 10 sur 10." : score >= 5 ? "Bien ! Relis l'astuce et recommence pour gagner des étoiles." : "Courage ! Relis la leçon, puis recommence : tu vas progresser.";
    var h = "<h2 style='text-align:center'>" + j.E.ic + " " + j.E.nom + "</h2>" +
      (tempsFini ? "<p class='msg' style='color:var(--ko)'>⏰ Temps écoulé !</p>" : "") +
      "<div class='score'>" + score + "<small> / 10</small></div><div class='stars'>" + etoilesTxt(et) + "</div><p class='msg'>" + msg + "</p>" +
      (record && avant ? "<p class='msg' style='color:var(--ok)'>🎉 Nouveau record !</p>" : "") +
      "<div class='actions'><button class='btn' id='encore'>🔁 Recommencer</button>" +
      (idx < 4 ? "<button class='btn jaune' id='suite'>Entraînement " + (idx + 1) + " : " + ETAPES[idx + 1].nom + " →</button>" : "<a class='btn jaune' href='../index.html#s" + NUM + "' style='text-decoration:none'>🏁 Retour aux semaines</a>") +
      "<button class='btn sec' id='relire2'>📖 Leçon</button></div>" +
      "<h3 style='margin:18px 0 4px'>📋 La correction</h3><ul class='corrige'>" +
      j.cs.map(function (c, k) {
        var r = j.rep[k];
        return "<li class='" + (r ? (r.ok ? "ok" : "ko") : "") + "'><b>" + c.q + " → " + bonneReponse(c) + "</b> " + (r ? (r.ok ? "✅" : "❌ <span>(tu as répondu " + r.ecrit + ")</span>") : "⏰ pas eu le temps") + "<span class='m'>" + c.m + "</span></li>";
      }).join("") + "</ul>";
    document.getElementById("pan").innerHTML = h;
    document.getElementById("encore").onclick = function () { jouer(j.E); };
    var s = document.getElementById("suite"); if (s) s.onclick = function () { aller(ETAPES[idx + 1].id); };
    document.getElementById("relire2").onclick = function () { aller("lecon"); };
    if (score === 10) confettis();
    window.scrollTo(0, 0);
  }
  function confettis() {
    var d = document.createElement("div"); d.className = "confetti";
    for (var i = 0; i < 30; i++) {
      var s = document.createElement("span");
      s.textContent = choisir(["⭐", "🎉", "✨", "🌟", "🎈"]);
      s.style.left = Math.random() * 100 + "%"; s.style.animationDelay = Math.random() * 0.6 + "s";
      d.appendChild(s);
    }
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2800);
  }

  /* ---------- Pour la maîtresse ---------- */
  function maitresse() {
    var pr = lireProgres()[NUM] || {};
    var h = "<h3>📝 Pour ta maîtresse</h3><table>" + ETAPES.slice(1).map(function (e, i) {
      var r = pr[e.id];
      return "<tr><td>" + e.ic + " " + (i + 1) + ". " + e.nom + "</td><td>" + (r ? "✅ meilleur score : <b>" + r.best + " / 10</b> " + "⭐".repeat(etoilesPour(r.best)) + " (" + r.date + ")" : "pas encore fait") + "</td></tr>";
    }).join("") + "</table>";
    document.getElementById("mai").innerHTML = h;
  }

  cadre();
  var h = (location.hash || "").replace("#", "");
  if (ETAPES.some(function (e) { return e.id === h; }) && h !== "lecon") { courante = h; cadre(); intro(h); } else lecon();
})();
