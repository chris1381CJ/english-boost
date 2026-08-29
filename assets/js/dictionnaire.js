/* ==========================================================================
   English Boost — dictionnaire bilingue et traduction
   --------------------------------------------------------------------------
   Le site est statique : aucune clé d'API ne peut y être cachée, puisqu'elle
   serait lisible dans le code source. On n'utilise donc que des services
   ouverts, sans clé, qui autorisent les appels depuis un navigateur (CORS).

   Trois sources, dans cet ordre de confiance :
     1. le vocabulaire du site (252 mots) — instantané, hors connexion ;
     2. MyMemory (translated.net) — traduction FR ↔ EN, mots et phrases ;
     3. Wiktionary (Wikimedia) — définitions anglaises et nature du mot.
   La prononciation est produite par le navigateur lui-même : aucune requête.

   Chaque réponse est mise en cache : un mot déjà consulté reste disponible
   même sans connexion.
   ========================================================================== */
(function () {
  "use strict";

  var DICO = window.DICO = {};
  var CACHE = "englishboost.dico.v1";
  var DELAI = 8000;        /* on n'attend jamais plus de 8 secondes */

  /* ------------------------------------------------------------- le cache */

  function lireCache() {
    try { return JSON.parse(localStorage.getItem(CACHE) || "{}"); } catch (e) { return {}; }
  }
  function ecrireCache(c) {
    try {
      var cles = Object.keys(c);
      if (cles.length > 300) {              /* on borne la taille du cache */
        var garde = {};
        cles.slice(-250).forEach(function (k) { garde[k] = c[k]; });
        c = garde;
      }
      localStorage.setItem(CACHE, JSON.stringify(c));
    } catch (e) {}
  }
  DICO.viderCache = function () { try { localStorage.removeItem(CACHE); } catch (e) {} };
  DICO.tailleCache = function () { return Object.keys(lireCache()).length; };

  /* ------------------------------------------------------- appel réseau */

  function json(url) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, DELAI);
    return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) {
        clearTimeout(t);
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .catch(function (e) {
        clearTimeout(t);
        /* on traduit les messages techniques en langage compréhensible */
        var m = String(e && e.message || e);
        if (/abort/i.test(m)) throw new Error("délai dépassé");
        if (/Failed to fetch|NetworkError|Load failed/i.test(m)) throw new Error("pas de connexion");
        throw new Error(m);
      });
  }

  /* ------------------------------------------- 1. le vocabulaire du site */

  function normalise(s) {
    s = String(s).toLowerCase().trim();
    if (s.normalize) s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
    return s.replace(/^(to|the|a|an|le|la|les|un|une|des)\s+/, "").trim();
  }

  DICO.local = function (mot) {
    var q = normalise(mot), res = [];
    (window.VOCABULAIRE || []).forEach(function (g) {
      g.mots.forEach(function (m) {
        var en = normalise(m[0]), fr = normalise(m[1]);
        var score = 0;
        if (en === q || fr === q) score = 3;
        else if (en.indexOf(q) === 0 || fr.indexOf(q) === 0) score = 2;
        else if (q.length > 2 && (en.indexOf(q) !== -1 || fr.indexOf(q) !== -1)) score = 1;
        if (score) res.push({ en: m[0], fr: m[1], theme: g.titre, score: score });
      });
    });
    /* les verbes irréguliers sont une source locale précieuse */
    (window.VERBES || []).forEach(function (v) {
      var b = normalise(v[0]), tr = normalise(v[3]);
      if (b === q || tr === q || b.indexOf(q) === 0) {
        res.push({ en: v[0], fr: v[3], theme: "Verbe irrégulier",
          verbe: v[0] + " – " + v[1] + " – " + v[2], score: b === q ? 3 : 2 });
      }
    });
    return res.sort(function (a, b) { return b.score - a.score; }).slice(0, 12);
  };

  /* --------------------------------- 2. traduction (MyMemory, sans clé) */

  DICO.traduire = function (texte, de, vers) {
    var url = "https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(texte) + "&langpair=" + de + "%7C" + vers;
    return json(url).then(function (d) {
      if (!d || !d.responseData || !d.responseData.translatedText) throw new Error("réponse vide");
      var txt = String(d.responseData.translatedText);
      if (/^(MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID)/i.test(txt)) throw new Error(txt);
      var autres = [];
      (d.matches || []).forEach(function (m) {
        var t = String(m.translation || "").trim();
        if (t && t.toLowerCase() !== txt.toLowerCase() &&
            autres.indexOf(t) === -1 && autres.length < 4 && t.length < 60) autres.push(t);
      });
      return { texte: txt, autres: autres };
    });
  };

  /* ------------------------ 3. définitions anglaises (Wiktionary, sans clé) */

  function nettoie(html) {
    var d = document.createElement("div");
    d.innerHTML = String(html || "");
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }

  DICO.definitions = function (mot) {
    var url = "https://en.wiktionary.org/api/rest_v1/page/definition/" +
      encodeURIComponent(mot.toLowerCase().trim());
    return json(url).then(function (d) {
      var en = (d && d.en) || [];
      var out = [];
      en.forEach(function (bloc) {
        var defs = [];
        (bloc.definitions || []).forEach(function (x) {
          var t = nettoie(x.definition);
          if (t && defs.length < 3) defs.push({ texte: t, exemple: x.examples ? nettoie(x.examples[0]) : "" });
        });
        if (defs.length && out.length < 4) out.push({ nature: bloc.partOfSpeech || "", defs: defs });
      });
      if (!out.length) throw new Error("aucune définition");
      return out;
    });
  };

  /* ----------------------------------------- prononciation par le navigateur */

  DICO.prononcerDispo = function () {
    return typeof window.speechSynthesis !== "undefined" &&
      typeof window.SpeechSynthesisUtterance !== "undefined";
  };
  DICO.prononcer = function (texte, langue) {
    if (!DICO.prononcerDispo()) return false;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(texte);
      u.lang = langue || "en-GB";
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  };

  /* ------------------------------------------------- la recherche complète */

  /** Devine si la saisie est du français ou de l'anglais, à partir du
      vocabulaire du site puis de quelques indices orthographiques. */
  DICO.langue = function (mot) {
    var q = normalise(mot);
    var enExact = false, frExact = false;
    (window.VOCABULAIRE || []).forEach(function (g) {
      g.mots.forEach(function (m) {
        if (normalise(m[0]) === q) enExact = true;
        if (normalise(m[1]) === q) frExact = true;
      });
    });
    if (enExact && !frExact) return "en";
    if (frExact && !enExact) return "fr";
    if (/[éèêàçùôûîï]/i.test(mot)) return "fr";
    if (/(tion|ment|eux|euse|aine)$/i.test(mot) && !/ing$/i.test(mot)) return "fr";
    if (/(ing|ed|ly|ness|ough|sh|th)$/i.test(mot)) return "en";
    return "en";
  };

  /**
   * Cherche un mot. Renvoie toujours un résultat, même hors connexion :
   * la partie locale est immédiate, les parties réseau peuvent échouer
   * individuellement sans faire échouer l'ensemble.
   */
  DICO.chercher = function (mot) {
    mot = String(mot || "").trim();
    if (!mot) return Promise.resolve(null);

    var langue = DICO.langue(mot);
    var cle = langue + ":" + mot.toLowerCase();
    var cache = lireCache();
    var res = {
      mot: mot, langue: langue,
      local: DICO.local(mot),
      traduction: null, definitions: null,
      erreurs: [], depuisCache: false
    };

    if (cache[cle]) {
      res.traduction = cache[cle].traduction || null;
      res.definitions = cache[cle].definitions || null;
      res.depuisCache = true;
      return Promise.resolve(res);
    }

    var tTrad = DICO.traduire(mot, langue, langue === "fr" ? "en" : "fr")
      .then(function (t) { res.traduction = t; })
      .catch(function (e) { res.erreurs.push("traduction indisponible (" + e.message + ")"); });

    /* les définitions ne concernent que l'anglais : si l'entrée est
       française, on ira les chercher sur la traduction obtenue */
    var tDef = (langue === "en" ? DICO.definitions(mot) : Promise.resolve(null))
      .then(function (d) { if (d) res.definitions = d; })
      .catch(function (e) { res.erreurs.push("définitions indisponibles (" + e.message + ")"); });

    return Promise.all([tTrad, tDef]).then(function () {
      if (langue === "fr" && res.traduction && !res.definitions) {
        var motEn = res.traduction.texte.split(/[\s,;]/)[0];
        return DICO.definitions(motEn)
          .then(function (d) { res.definitions = d; res.motAnglais = motEn; })
          .catch(function () {});
      }
    }).then(function () {
      if (res.traduction || res.definitions) {
        cache[cle] = { traduction: res.traduction, definitions: res.definitions };
        ecrireCache(cache);
      }
      return res;
    });
  };
})();
