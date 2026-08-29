/* ==========================================================================
   English Boost — application (routeur + moteur d'exercices + progression)
   Aucune dépendance externe. Fonctionne hors ligne.
   ========================================================================== */
(function () {
  "use strict";

  var main = document.getElementById("main");
  var STORE_KEY = "englishboost.v1";

  /* ---------------------------------------------------------------- utils */

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    if (html != null) n.innerHTML = html;
    return n;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* Normalise une réponse pour la comparaison */
  function norm(s) {
    return String(s)
      .toLowerCase()
      .replace(/[‘’ʼ`´]/g, "'")
      .replace(/[“”«»]/g, '"')
      .replace(/[.,!?;:"]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function shuffle(arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function lessonById(id) {
    for (var i = 0; i < window.LECONS.length; i++)
      if (window.LECONS[i].id === id) return window.LECONS[i];
    return null;
  }

  function lessonIndex(id) {
    for (var i = 0; i < window.LECONS.length; i++)
      if (window.LECONS[i].id === id) return i;
    return -1;
  }

  /* ------------------------------------------------------------ stockage */

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : { lecons: {}, verbes: {}, test: null };
    } catch (e) {
      return { lecons: {}, verbes: {}, test: null };
    }
  }

  function saveStore(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function saveLessonScore(id, correct, total) {
    var s = loadStore();
    var pct = Math.round((correct / total) * 100);
    var prev = s.lecons[id] || { best: 0, tries: 0 };
    s.lecons[id] = {
      best: Math.max(prev.best || 0, pct),
      last: pct,
      tries: (prev.tries || 0) + 1,
      date: new Date().toISOString().slice(0, 10)
    };
    saveStore(s);
  }

  function lessonBadge(id) {
    var s = loadStore().lecons[id];
    if (!s) return '<span class="badge">à faire</span>';
    if (s.best >= 80) return '<span class="badge badge-ok">maîtrisé · ' + s.best + "%</span>";
    return '<span class="badge badge-progress">en cours · ' + s.best + "%</span>";
  }

  /* --------------------------------------------- moteur d'exercices */

  /**
   * Affiche une série d'exercices.
   * @param {Array}  liste   questions
   * @param {Object} opts    { titre, onFinish(correct,total), showSource }
   */
  function renderExercices(liste, opts) {
    opts = opts || {};
    var total = liste.length;
    var answered = 0, correct = 0;

    var wrap = el("div");

    var head = el("div", { class: "ex-progress" });
    head.innerHTML =
      '<strong>Question <span class="cur">0</span>/' + total + "</strong>" +
      '<div class="bar"><span style="width:0%"></span></div>' +
      '<div class="ex-score">Score : <span class="sc">0</span>/' + total + "</div>";
    wrap.appendChild(head);

    var barFill = head.querySelector(".bar span");
    var curEl = head.querySelector(".cur");
    var scEl = head.querySelector(".sc");

    var resultHost = el("div");

    function register(ok, q) {
      if (opts.onAnswer) opts.onAnswer(q, ok);
      answered++;
      if (ok) correct++;
      curEl.textContent = answered;
      scEl.textContent = correct;
      barFill.style.width = Math.round((answered / total) * 100) + "%";
      if (answered === total) finish();
    }

    function finish() {
      var pct = Math.round((correct / total) * 100);
      var msg, emoji;
      if (pct >= 90) { emoji = "🏆"; msg = "Excellent ! Cette notion est acquise."; }
      else if (pct >= 70) { emoji = "👍"; msg = "Bon travail. Relis les explications des erreurs, puis refais la série."; }
      else if (pct >= 50) { emoji = "💪"; msg = "C'est en bonne voie. Retourne au cours, puis recommence les exercices."; }
      else { emoji = "📚"; msg = "Pas de panique : relis attentivement la leçon et réessaie. C'est en refaisant qu'on retient."; }

      var panel = el("div", { class: "result-panel" });
      panel.innerHTML =
        '<div class="score-big">' + emoji + " " + correct + "/" + total + "</div>" +
        "<p><strong>" + pct + " %</strong> de bonnes réponses</p><p>" + msg + "</p>";

      var actions = el("div", { class: "btn-row", style: "justify-content:center" });
      var again = el("button", { class: "btn" }, "↻ Refaire la série");
      again.addEventListener("click", function () { route(); window.scrollTo(0, 0); });
      actions.appendChild(again);
      if (opts.backHref) {
        var back = el("a", { class: "btn btn-ghost", href: opts.backHref }, "← Revenir au cours");
        actions.appendChild(back);
      }
      panel.appendChild(actions);
      resultHost.innerHTML = "";
      resultHost.appendChild(panel);
      if (opts.onFinish) opts.onFinish(correct, total, resultHost);
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    liste.forEach(function (q, i) {
      wrap.appendChild(buildQuestion(q, i, register, opts));
    });

    wrap.appendChild(resultHost);
    return wrap;
  }

  function feedbackBox() {
    return el("div", { class: "feedback" });
  }

  function showFeedback(box, ok, solution, exp) {
    box.className = "feedback show " + (ok ? "ok" : "ko");
    box.innerHTML =
      '<span class="verdict">' + (ok ? "✅ Correct !" : "❌ Pas tout à fait.") + "</span>" +
      (ok ? "" : '<div class="sol">Réponse attendue : ' + esc(solution) + "</div>") +
      (exp ? "<p>" + exp + "</p>" : "");
  }

  function buildQuestion(q, i, register, opts) {
    var card = el("div", { class: "exercise" });
    var head = el("div", { class: "q-head" });
    head.appendChild(el("div", { class: "q-num" }, String(i + 1)));

    var label = { qcm: "Choisis la bonne réponse", trou: "Complète la phrase",
      corr: "Corrige la phrase (réécris-la en entier)", trad: "Traduis en anglais",
      ordre: "Remets les mots dans l'ordre" }[q.t] || "";

    var body = el("div");
    body.appendChild(el("p", { class: "q-text" }, q.t === "qcm" ? esc(q.q) : label));
    if (opts && opts.showSource && q.__lesson) {
      body.appendChild(el("p", { class: "q-sub" }, "Leçon : " + esc(q.__lesson)));
    }
    head.appendChild(body);
    card.appendChild(head);

    var fb = feedbackBox();

    if (q.t === "qcm") {
      var opts_ = el("div", { class: "options" });
      q.options.forEach(function (o, k) {
        var b = el("button", { class: "option", type: "button" });
        b.innerHTML = '<span class="letter">' + "ABCD".charAt(k) + "</span><span>" + esc(o) + "</span>";
        b.addEventListener("click", function () {
          var ok = k === q.sol;
          Array.prototype.forEach.call(opts_.children, function (c, ci) {
            c.disabled = true;
            if (ci === q.sol) c.classList.add("correct");
            if (ci === k && !ok) c.classList.add("wrong");
          });
          showFeedback(fb, ok, q.options[q.sol], q.exp);
          register(ok, q);
        });
        opts_.appendChild(b);
      });
      card.appendChild(opts_);

    } else if (q.t === "ordre") {
      var target = el("p", { class: "q-sentence" }, '<span class="built"></span>');
      var built = target.querySelector(".built");
      var chosen = [];
      var bank = el("div", { class: "word-bank" });
      shuffle(q.mots).forEach(function (w) {
        var chip = el("button", { class: "word-chip", type: "button" }, esc(w));
        chip.addEventListener("click", function () {
          chosen.push(w);
          chip.classList.add("used");
          built.textContent = chosen.join(" ");
        });
        bank.appendChild(chip);
      });
      card.appendChild(target);
      card.appendChild(bank);

      var row = el("div", { class: "answer-row" });
      var check = el("button", { class: "btn btn-sm", type: "button" }, "Vérifier");
      var reset = el("button", { class: "btn btn-sm btn-ghost", type: "button" }, "Effacer");
      reset.addEventListener("click", function () {
        chosen = [];
        built.textContent = "";
        Array.prototype.forEach.call(bank.children, function (c) { c.classList.remove("used"); });
      });
      check.addEventListener("click", function () {
        var ok = norm(chosen.join(" ")) === norm(q.sol);
        check.disabled = true; reset.disabled = true;
        Array.prototype.forEach.call(bank.children, function (c) { c.disabled = true; });
        showFeedback(fb, ok, q.sol, q.exp);
        register(ok, q);
      });
      row.appendChild(check); row.appendChild(reset);
      card.appendChild(row);

    } else {
      /* trou / corr / trad : saisie libre */
      if (q.t === "trou") {
        card.appendChild(el("p", { class: "q-sentence" },
          esc(q.phrase).replace("___", '<span class="gap">?</span>')));
        if (q.fr) card.appendChild(el("p", { class: "q-sub" }, "👉 " + esc(q.fr)));
        if (q.indice) card.appendChild(el("p", { class: "q-sub" }, "Indice : " + esc(q.indice)));
      } else if (q.t === "corr") {
        card.appendChild(el("p", { class: "q-sentence" }, "❌ " + esc(q.phrase)));
      } else {
        card.appendChild(el("p", { class: "q-sentence" }, "🇫🇷 " + esc(q.fr)));
      }

      var row2 = el("div", { class: "answer-row" });
      var input = el("input", {
        type: "text", class: "answer-input", autocomplete: "off",
        autocapitalize: "off", spellcheck: "false",
        placeholder: q.t === "trou" ? "ta réponse…" : "écris la phrase complète en anglais…"
      });
      var btn = el("button", { class: "btn btn-sm", type: "button" }, "Vérifier");

      function validate() {
        var v = input.value.trim();
        if (!v) { input.focus(); return; }
        var ok = q.sol.some(function (s) { return norm(s) === norm(v); });
        input.disabled = true; btn.disabled = true;
        input.classList.add(ok ? "correct" : "wrong");
        showFeedback(fb, ok, q.sol[0], q.exp);
        register(ok, q);
      }
      btn.addEventListener("click", validate);
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") validate(); });

      row2.appendChild(input); row2.appendChild(btn);
      card.appendChild(row2);
    }

    card.appendChild(fb);
    return card;
  }

  /* --------------------------------------------------------- vues : home */

  function viewHome() {
    var store = loadStore();
    var done = 0;
    window.LECONS.forEach(function (l) {
      if (store.lecons[l.id] && store.lecons[l.id].best >= 80) done++;
    });

    var nbQ = 0;
    for (var k in window.EXERCICES) nbQ += window.EXERCICES[k].length;

    var h = "";
    h += '<section class="hero">' +
      '<span class="tagline">Objectif seconde</span>' +
      "<h1>Reprends toutes les bases de l'anglais, une règle à la fois.</h1>" +
      '<p class="lead">Tu entres au lycée et l\'anglais te met en difficulté ? Ce site reprend, en français et sans jargon, ' +
      "l'intégralité du socle de grammaire attendu à l'entrée en 2nde. Chaque règle est expliquée simplement, " +
      "illustrée par des exemples, et suivie d'exercices corrigés qui t'expliquent <em>pourquoi</em> tu t'es trompé.</p>" +
      '<div class="btn-row">' +
      '<a class="btn" href="#/test">🎯 Commencer par le test de niveau</a>' +
      '<a class="btn btn-ghost" href="#/cours">📚 Voir les 25 leçons</a>' +
      "</div>" +
      '<div class="hero-stats">' +
      "<div><b>" + window.LECONS.length + "</b><span>leçons de grammaire</span></div>" +
      "<div><b>" + nbQ + "</b><span>exercices corrigés</span></div>" +
      "<div><b>" + window.VERBES.length + "</b><span>verbes irréguliers</span></div>" +
      "<div><b>" + done + "/" + window.LECONS.length + "</b><span>leçons maîtrisées</span></div>" +
      "</div></section>";

    h += '<section><div class="section-head"><h2>Par où commencer ?</h2></div><div class="grid grid-3">' +
      '<a class="lesson-card" href="#/test"><span class="num">ÉTAPE 1</span><strong>🎯 Fais le test de niveau</strong>' +
      "<p>25 questions pour repérer précisément tes points faibles. À la fin, le site te dit quelles leçons travailler en priorité.</p></a>" +
      '<a class="lesson-card" href="#/cours/be-have"><span class="num">ÉTAPE 2</span><strong>🧱 Reprends les fondations</strong>' +
      "<p>BE, HAVE, le présent, les questions, la négation. Sans ces briques, rien d'autre ne tient.</p></a>" +
      '<a class="lesson-card" href="#/verbes"><span class="num">ÉTAPE 3</span><strong>🔁 Apprends 10 verbes par jour</strong>' +
      "<p>Les verbes irréguliers sont le carburant du passé anglais. Un entraînement minuté t'attend.</p></a>" +
      "</div></section>";

    /* Familles */
    window.FAMILLES.forEach(function (f) {
      var lecons = window.LECONS.filter(function (l) { return l.famille === f.id; });
      h += '<section><div class="family-title"><h2>' + f.emoji + " " + esc(f.titre) + "</h2>" +
        '<span class="chip">' + lecons.length + " leçons</span></div>" +
        '<p class="lead">' + esc(f.desc) + "</p><div class=\"grid grid-3\">";
      lecons.forEach(function (l) {
        h += lessonCardHTML(l);
      });
      h += "</div></section>";
    });

    h += '<section class="card"><h2 style="margin-top:0">Comment utiliser ce site ?</h2>' +
      "<ol>" +
      "<li><strong>Lis la leçon</strong> jusqu'au bout, à voix haute si possible. Les encadrés rouges signalent les pièges, les verts les astuces.</li>" +
      "<li><strong>Fais les 10 exercices</strong> qui suivent. Lis toujours l'explication, même quand tu as juste.</li>" +
      "<li><strong>Vise 80 %</strong> : en dessous, relis la leçon et refais la série. Le badge de la carte passera au vert.</li>" +
      "<li><strong>Reviens réviser</strong> avec le mode Révision, qui mélange des questions de toutes les leçons.</li>" +
      "</ol>" +
      '<p class="muted">Compte environ 20 minutes par leçon. En travaillant une leçon par jour, tout le programme est bouclé en un mois.</p></section>';

    main.innerHTML = h;
  }

  function lessonCardHTML(l) {
    var n = lessonIndex(l.id) + 1;
    return '<a class="lesson-card" href="#/cours/' + l.id + '">' +
      '<span class="num">LEÇON ' + (n < 10 ? "0" + n : n) + "</span>" +
      "<strong>" + esc(l.titre) + "</strong>" +
      "<p>" + esc(l.resume) + "</p>" +
      '<span class="card-foot">' + lessonBadge(l.id) +
      '<span class="badge badge-brand">' + (window.EXERCICES[l.id] || []).length + " exercices</span></span></a>";
  }

  /* ------------------------------------------------------ vues : sommaire */

  function viewCours() {
    var h = "<h1>Cours et exercices</h1>" +
      '<p class="lead">Les 25 leçons couvrent l\'ensemble du socle de grammaire du collège, celui sur lequel toute la seconde va s\'appuyer. ' +
      "Elles sont classées dans l'ordre logique d'apprentissage : suis-le si tu ne sais pas par où commencer.</p>";

    window.FAMILLES.forEach(function (f) {
      var lecons = window.LECONS.filter(function (l) { return l.famille === f.id; });
      h += '<section><div class="family-title"><h2>' + f.emoji + " " + esc(f.titre) + "</h2>" +
        '<span class="chip">' + lecons.length + " leçons</span></div><div class=\"grid grid-3\">";
      lecons.forEach(function (l) { h += lessonCardHTML(l); });
      h += "</div></section>";
    });
    main.innerHTML = h;
  }

  /* --------------------------------------------------------- vues : cours */

  function viewLecon(id) {
    var l = lessonById(id);
    if (!l) return viewNotFound();
    var idx = lessonIndex(id);
    var fam = window.FAMILLES.filter(function (f) { return f.id === l.famille; })[0];

    var h = '<p class="breadcrumb"><a href="#/cours">Cours</a> › ' + esc(fam ? fam.titre : "") + "</p>";
    h += '<div class="lesson-layout"><div class="lesson-main">';
    h += "<h1>" + esc(l.titre) + "</h1>";
    h += '<p class="lead">' + esc(l.sousTitre) + " — " + esc(l.resume) + "</p>";

    if (l.objectifs && l.objectifs.length) {
      h += '<div class="callout callout-info"><span class="callout-title">🎯 À la fin de cette leçon, tu sauras</span><ul>';
      l.objectifs.forEach(function (o) { h += "<li>" + esc(o) + "</li>"; });
      h += "</ul></div>";
    }

    l.sections.forEach(function (s, i) {
      var anchor = "s" + i;
      if (s.type === "regle") {
        h += '<h2 id="' + anchor + '">' + esc(s.titre) + "</h2>";
        h += '<div class="rule">' + s.html + "</div>";
      } else if (s.type === "tableau") {
        h += '<div class="table-wrap"><table><caption id="' + anchor + '">' + esc(s.titre) + "</caption><thead><tr>";
        s.entetes.forEach(function (e) { h += "<th>" + e + "</th>"; });
        h += "</tr></thead><tbody>";
        s.lignes.forEach(function (ln) {
          h += "<tr>";
          ln.forEach(function (c) { h += "<td>" + c + "</td>"; });
          h += "</tr>";
        });
        h += "</tbody></table></div>";
      } else if (s.type === "exemples") {
        h += '<h3 id="' + anchor + '">' + esc(s.titre) + "</h3><ul class=\"examples\">";
        s.items.forEach(function (it) {
          h += '<li><span class="ex-en">' + esc(it.en) + "</span>" +
            '<span class="ex-fr">' + esc(it.fr) + "</span>" +
            (it.note ? '<span class="ex-note">→ ' + esc(it.note) + "</span>" : "") + "</li>";
        });
        h += "</ul>";
      } else {
        var cls = { piege: "callout-piege", astuce: "callout-astuce", info: "callout-info", memo: "callout-memo" }[s.type] || "callout-info";
        var ico = { piege: "⚠️ Attention", astuce: "💡 Astuce", info: "ℹ️ À savoir", memo: "📌 Mémo" }[s.type] || "ℹ️";
        h += '<div class="callout ' + cls + '" id="' + anchor + '"><span class="callout-title">' + ico + " — " + esc(s.titre) + "</span>" + s.html + "</div>";
      }
    });

    if (l.aRetenir && l.aRetenir.length) {
      h += '<div class="memo-list"><h3>📌 L\'essentiel à retenir</h3><ul>';
      l.aRetenir.forEach(function (r) { h += "<li>" + esc(r) + "</li>"; });
      h += "</ul></div>";
    }

    h += '<div class="btn-row"><a class="btn" href="#/exercices/' + l.id + '">✏️ Faire les ' +
      (window.EXERCICES[l.id] || []).length + " exercices</a>";
    var prev = window.LECONS[idx - 1], next = window.LECONS[idx + 1];
    if (prev) h += '<a class="btn btn-ghost" href="#/cours/' + prev.id + '">← ' + esc(prev.titre) + "</a>";
    if (next) h += '<a class="btn btn-ghost" href="#/cours/' + next.id + '">' + esc(next.titre) + " →</a>";
    h += "</div>";

    h += "</div>"; /* fin lesson-main */

    /* sommaire */
    h += '<aside class="lesson-aside"><div class="toc"><p>Dans cette leçon</p><ol>';
    l.sections.forEach(function (s, i) {
      h += '<li><a href="#s' + i + '">' + esc(s.titre) + "</a></li>";
    });
    h += "</ol></div>" +
      '<div class="toc" style="margin-top:1rem"><p>Progression</p>' + lessonBadge(l.id) + "</div></aside></div>";

    main.innerHTML = h;
  }

  /* ---------------------------------------------------- vues : exercices */

  function viewExercices(id) {
    var l = lessonById(id);
    var liste = window.EXERCICES[id];
    if (!l || !liste) return viewNotFound();

    main.innerHTML = '<p class="breadcrumb"><a href="#/cours">Cours</a> › <a href="#/cours/' + id + '">' +
      esc(l.titre) + "</a> › Exercices</p><h1>Exercices — " + esc(l.titre) + "</h1>" +
      '<p class="lead">Réponds à chaque question puis lis l\'explication : c\'est elle qui fait progresser. ' +
      'Tu peux <a href="#/cours/' + id + '">relire la leçon</a> à tout moment.</p>';

    main.appendChild(renderExercices(liste, {
      backHref: "#/cours/" + id,
      onFinish: function (c, t) { saveLessonScore(id, c, t); }
    }));
  }

  /* ---------------------------------------------------- vues : révision */

  function viewRevision() {
    var pool = [];
    for (var k in window.EXERCICES) {
      var lec = lessonById(k);
      window.EXERCICES[k].forEach(function (q) {
        var copy = {};
        for (var p in q) copy[p] = q[p];
        copy.__lesson = lec ? lec.titre : k;
        pool.push(copy);
      });
    }
    var liste = shuffle(pool).slice(0, 20);

    main.innerHTML = "<h1>Mode révision</h1>" +
      '<p class="lead">20 questions tirées au hasard dans les 25 leçons. Idéal une fois par semaine, ou la veille d\'un contrôle. ' +
      "Chaque question indique la leçon dont elle vient : si tu te trompes, va la relire.</p>";
    main.appendChild(renderExercices(liste, { showSource: true }));
  }

  /* ------------------------------------------------------- vues : test */

  function viewTest() {
    var liste = [];
    window.LECONS.forEach(function (l) {
      var set = window.EXERCICES[l.id] || [];
      for (var i = 0; i < set.length; i++) {
        if (set[i].t === "qcm") {
          var copy = {};
          for (var p in set[i]) copy[p] = set[i][p];
          copy.__lessonId = l.id;
          copy.__lesson = l.titre;
          liste.push(copy);
          break;
        }
      }
    });

    main.innerHTML = "<h1>Test de positionnement</h1>" +
      '<p class="lead">Une question par leçon, ' + liste.length + " au total, environ 10 minutes. " +
      "Réponds honnêtement, sans chercher les réponses : le but n'est pas d'avoir une bonne note mais de savoir " +
      "exactement quelles leçons travailler en premier.</p>";

    var faux = [];

    main.appendChild(renderExercices(liste, {
      showSource: true,
      onAnswer: function (q, ok) {
        if (!ok && q && q.__lessonId &&
            !faux.some(function (f) { return f.id === q.__lessonId; })) {
          faux.push({ id: q.__lessonId, titre: q.__lesson });
        }
      },
      onFinish: function (c, t, resultHost) {
        var s = loadStore();
        s.test = { score: c, total: t, date: new Date().toISOString().slice(0, 10) };
        saveStore(s);

        var reco = el("div", { class: "card", style: "margin-top:1.2rem" });
        var h = "<h3>Ton programme personnalisé</h3>";
        if (faux.length === 0) {
          h += "<p>Aucune erreur : tes bases sont solides ! Passe directement au mode " +
            '<a href="#/revision">Révision</a> et aux verbes irréguliers pour consolider.</p>';
        } else {
          h += "<p>Commence par ces " + faux.length + " leçon" + (faux.length > 1 ? "s" : "") +
            ", dans cet ordre :</p><ol>";
          faux.forEach(function (f) {
            h += '<li><a href="#/cours/' + f.id + '">' + esc(f.titre) + "</a></li>";
          });
          h += "</ol><p class=\"muted\">Une leçon par jour, exercices compris : tu auras rattrapé l'essentiel en " +
            faux.length + " jour" + (faux.length > 1 ? "s" : "") + ".</p>";
        }
        reco.innerHTML = h;
        resultHost.appendChild(reco);
      }
    }));
  }

  /* ------------------------------------------------------ vues : verbes */

  function viewVerbes() {
    var h = "<h1>Les verbes irréguliers</h1>" +
      '<p class="lead">Sans eux, impossible de raconter quoi que ce soit au passé. Les verbes marqués ' +
      '<span class="badge badge-accent">essentiel</span> sont ceux à connaître absolument en entrant en 2nde. ' +
      "Objectif : 10 nouveaux verbes par jour, révisés le lendemain.</p>";

    h += '<div class="callout callout-info"><span class="callout-title">ℹ️ Comment lire le tableau</span>' +
      "<p><strong>Base verbale</strong> (infinitif, présent) · <strong>Prétérit</strong> (passé simple : I <em>went</em>) · " +
      "<strong>Participe passé</strong> (après have / be : I have <em>gone</em>, it was <em>written</em>).</p></div>";

    h += '<div class="btn-row"><a class="btn" href="#/verbes-quiz">🎮 M\'entraîner sur les verbes</a></div>';

    h += '<div class="toolbar">' +
      '<input type="search" id="vSearch" placeholder="Chercher un verbe ou une traduction…" aria-label="Rechercher un verbe">' +
      '<select id="vFilter" aria-label="Filtrer"><option value="0">Tous les verbes</option>' +
      '<option value="1">Les essentiels seulement</option></select></div>';

    h += '<div class="table-wrap"><table class="verb-table"><thead><tr>' +
      "<th>Base verbale</th><th>Prétérit</th><th>Participe passé</th><th>Traduction</th><th></th>" +
      '</tr></thead><tbody id="vBody"></tbody></table></div>';

    main.innerHTML = h;

    var body = document.getElementById("vBody");
    var search = document.getElementById("vSearch");
    var filter = document.getElementById("vFilter");

    function draw() {
      var q = norm(search.value);
      var onlyTop = filter.value === "1";
      var rows = window.VERBES.filter(function (v) {
        if (onlyTop && v[4] !== 1) return false;
        if (!q) return true;
        return norm(v[0] + " " + v[1] + " " + v[2] + " " + v[3]).indexOf(q) !== -1;
      });
      body.innerHTML = rows.map(function (v) {
        return "<tr><td>" + esc(v[0]) + "</td><td>" + esc(v[1]) + "</td><td>" + esc(v[2]) +
          "</td><td>" + esc(v[3]) + "</td><td>" +
          (v[4] === 1 ? '<span class="badge badge-accent">essentiel</span>' : "") + "</td></tr>";
      }).join("") || '<tr><td colspan="5" class="muted">Aucun verbe ne correspond à ta recherche.</td></tr>';
    }
    search.addEventListener("input", draw);
    filter.addEventListener("change", draw);
    draw();
  }

  function viewVerbesQuiz() {
    var pool = shuffle(window.VERBES.filter(function (v) { return v[4] <= 2; })).slice(0, 15);
    var liste = pool.map(function (v) {
      var champ = Math.random() < 0.5 ? 1 : 2;
      var nom = champ === 1 ? "le prétérit" : "le participe passé";
      var attendues = v[champ].split(" / ").map(function (x) { return x.trim(); });
      return {
        t: "trad",
        fr: "Donne " + nom + " de « " + v[0] + " » (" + v[3] + ")",
        sol: attendues,
        exp: "<strong>" + esc(v[0]) + " – " + esc(v[1]) + " – " + esc(v[2]) + "</strong> : " + esc(v[3]) + "."
      };
    });

    main.innerHTML = '<p class="breadcrumb"><a href="#/verbes">Verbes irréguliers</a> › Entraînement</p>' +
      "<h1>Entraînement aux verbes irréguliers</h1>" +
      '<p class="lead">15 verbes tirés au hasard. On te demande soit le prétérit (2<sup>e</sup> colonne), ' +
      "soit le participe passé (3<sup>e</sup> colonne). Écris uniquement le verbe demandé.</p>";
    main.appendChild(renderExercices(liste, { backHref: "#/verbes" }));
  }

  /* -------------------------------------------------- vues : vocabulaire */

  function viewVocabulaire() {
    var h = "<h1>Vocabulaire de base</h1>" +
      '<p class="lead">Le vocabulaire dont tu as besoin pour comprendre un texte de seconde et t\'exprimer sans blocage. ' +
      "Apprends-le par thème, 10 mots à la fois, et réutilise-les dans des phrases complètes.</p>" +
      '<div class="toolbar"><input type="search" id="voSearch" placeholder="Chercher un mot en anglais ou en français…" aria-label="Rechercher un mot"></div>' +
      '<div id="voBody"></div>';

    h += '<section><h2>🗣️ Six conseils de prononciation</h2><div class="grid grid-2">';
    window.PHONETIQUE.forEach(function (p) {
      h += '<div class="card"><h3 style="margin-top:0">' + esc(p.titre) + "</h3><p>" + p.texte + "</p></div>";
    });
    h += "</div></section>";

    main.innerHTML = h;

    var body = document.getElementById("voBody");
    var search = document.getElementById("voSearch");

    function draw() {
      var q = norm(search.value);
      var out = "";
      window.VOCABULAIRE.forEach(function (g) {
        var mots = g.mots.filter(function (m) {
          return !q || norm(m[0] + " " + m[1]).indexOf(q) !== -1;
        });
        if (!mots.length) return;
        out += '<div class="vocab-group"><h2>' + g.emoji + " " + esc(g.titre) +
          ' <span class="badge">' + mots.length + " mots</span></h2><ul class=\"vocab-list\">";
        mots.forEach(function (m) {
          out += "<li><b>" + esc(m[0]) + "</b><span>" + esc(m[1]) + "</span></li>";
        });
        out += "</ul></div>";
      });
      body.innerHTML = out || '<p class="empty">Aucun mot ne correspond à ta recherche.</p>';
    }
    search.addEventListener("input", draw);
    draw();
  }

  /* -------------------------------------------------- vues : progression */

  function viewProgression() {
    var store = loadStore();
    var total = window.LECONS.length;
    var maitrisees = 0, commencees = 0;
    window.LECONS.forEach(function (l) {
      var s = store.lecons[l.id];
      if (!s) return;
      commencees++;
      if (s.best >= 80) maitrisees++;
    });
    var pct = Math.round((maitrisees / total) * 100);

    var h = "<h1>Ma progression</h1>";
    h += '<div class="progress-hero">' +
      '<div class="ring" style="--pct:' + pct + '"><b>' + pct + "%</b></div>" +
      "<div><h2 style=\"margin-top:0\">" + maitrisees + " leçon" + (maitrisees > 1 ? "s" : "") + " maîtrisée" + (maitrisees > 1 ? "s" : "") + " sur " + total + "</h2>" +
      "<p>" + commencees + " leçon" + (commencees > 1 ? "s" : "") + " commencée" + (commencees > 1 ? "s" : "") + ". " +
      "Une leçon est considérée comme maîtrisée à partir de 80 % de bonnes réponses.</p>" +
      (store.test ? "<p>Dernier test de positionnement : <strong>" + store.test.score + "/" + store.test.total +
        "</strong> (le " + store.test.date + ").</p>" : '<p><a href="#/test">Fais le test de positionnement</a> pour obtenir un programme personnalisé.</p>') +
      "</div></div>";

    h += '<div class="table-wrap" style="margin-top:1.6rem"><table class="progress-table"><thead><tr>' +
      "<th>Leçon</th><th>Meilleur score</th><th>Dernier</th><th>Essais</th><th></th></tr></thead><tbody>";
    window.LECONS.forEach(function (l) {
      var s = store.lecons[l.id];
      h += '<tr><td><a href="#/cours/' + l.id + '">' + esc(l.titre) + "</a></td>";
      if (s) {
        h += '<td><span class="mini-bar"><i style="width:' + s.best + '%"></i></span> ' + s.best + "%</td>" +
          "<td>" + s.last + "%</td><td>" + s.tries + "</td>";
      } else {
        h += '<td class="muted">—</td><td class="muted">—</td><td class="muted">0</td>';
      }
      h += '<td><a class="btn btn-sm btn-ghost" href="#/exercices/' + l.id + '">S\'entraîner</a></td></tr>';
    });
    h += "</tbody></table></div>";

    h += '<div class="btn-row"><button class="btn btn-ghost" id="resetBtn">🗑️ Effacer ma progression</button></div>' +
      '<p class="notice">Ta progression est enregistrée dans ce navigateur uniquement. ' +
      "Elle disparaîtra si tu utilises un autre appareil, un autre navigateur ou la navigation privée.</p>";

    main.innerHTML = h;

    document.getElementById("resetBtn").addEventListener("click", function () {
      if (confirm("Effacer définitivement toute ta progression ?")) {
        try { localStorage.removeItem(STORE_KEY); } catch (e) {}
        route();
      }
    });
  }

  function viewNotFound() {
    main.innerHTML = '<div class="empty"><h1>Page introuvable</h1>' +
      '<p>Cette page n\'existe pas (ou plus). <a href="#/">Retourner à l\'accueil</a>.</p></div>';
  }

  /* ------------------------------------------------------------- routeur */

  function route() {
    var hash = location.hash.replace(/^#/, "") || "/";
    var parts = hash.split("/").filter(Boolean);

    /* ancre interne dans une leçon (#s3) */
    if (/^s\d+$/.test(hash) && parts.length === 1) {
      if (main.innerHTML.trim() !== "") return;   /* simple ancre interne */
      return viewHome();                          /* ancre ouverte directement */
    }

    if (parts.length === 0) viewHome();
    else if (parts[0] === "cours" && parts[1]) viewLecon(parts[1]);
    else if (parts[0] === "cours") viewCours();
    else if (parts[0] === "exercices" && parts[1]) viewExercices(parts[1]);
    else if (parts[0] === "verbes-quiz") viewVerbesQuiz();
    else if (parts[0] === "verbes") viewVerbes();
    else if (parts[0] === "vocabulaire") viewVocabulaire();
    else if (parts[0] === "test") viewTest();
    else if (parts[0] === "revision") viewRevision();
    else if (parts[0] === "progression") viewProgression();
    else viewNotFound();

    /* menu actif */
    var links = document.querySelectorAll(".main-nav a");
    Array.prototype.forEach.call(links, function (a) {
      var target = a.getAttribute("href").replace(/^#/, "");
      a.classList.toggle("active",
        (target === "/" && hash === "/") || (target !== "/" && hash.indexOf(target) === 0));
    });

    document.getElementById("mainNav").classList.remove("open");
    document.getElementById("navToggle").setAttribute("aria-expanded", "false");
  }

  window.addEventListener("hashchange", function () {
    route();
    window.scrollTo({ top: 0, behavior: "auto" });
  });

  document.getElementById("navToggle").addEventListener("click", function () {
    var nav = document.getElementById("mainNav");
    var open = nav.classList.toggle("open");
    this.setAttribute("aria-expanded", open ? "true" : "false");
  });

  route();
})();
