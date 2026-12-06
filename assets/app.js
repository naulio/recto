(function () {
  "use strict";

  /* =========================================================
     Bibliothèque (livres et leçons) et chargement à la demande
     ========================================================= */
  const V = "23"; /* version des fichiers (cache) : à changer avec index.html et sw.js */
  const LIB = ((window.RECTO_LIBRARY && window.RECTO_LIBRARY.items) || []).map(m => Object.assign({ type: "livre" }, m));
  /* Deux espaces : la philosophie du tronc commun (par défaut) et la spécialité HLP (space: "hlp") */
  const inTC = m => !!m && (!m.space || m.space === "tc");
  const TCLIB = LIB.filter(inTC);
  const BOOKS = {}, WAIT = {};
  window.Recto = {
    add(id, data) {
      BOOKS[id] = prepareBook(id, data);
      const list = WAIT[id] || []; delete WAIT[id];
      list.forEach(f => f());
    }
  };
  const KIND = {
    livre: { one: "Livre", many: "Livres", the: "le livre", all: "tout le livre", this: "ce livre", in: "dans le livre" },
    lecon: { one: "Leçon", many: "Leçons", the: "la leçon", all: "toute la leçon", this: "cette leçon", in: "dans la leçon" },
    corpus: { one: "Textes", many: "Textes", the: "les textes", all: "tous les textes", this: "ces textes", in: "dans les textes" }
  };
  function loadBook(id, cb) {
    if (BOOKS[id]) return cb();
    const meta = LIB.find(b => b.id === id);
    if (!meta) return cb(new Error("unknown"));
    (WAIT[id] = WAIT[id] || []).push(cb);
    if (WAIT[id].length > 1) return;
    const s = document.createElement("script");
    s.src = meta.file + "?v=" + V;
    s.onerror = () => { const l = WAIT[id] || []; delete WAIT[id]; l.forEach(f => f(new Error("load"))); };
    document.head.appendChild(s);
  }
  function prepareBook(id, d) {
    const meta = LIB.find(b => b.id === id) || { id, title: id };
    const EXm = {};
    d.exercises.forEach(e => {
      if (e.part == null && e.notion) e.part = d.notions[e.notion].part;
      e.nlist = collectNotions(e);
      if (e.cite == null) e.cite = e.type === "part" || (e.type === "fill" && !e.plain);
      EXm[e.id] = e;
    });
    const CHs = d.parts.filter(p => p.n > 0).map(p => p.n).sort((a, b) => a - b);
    const extra = { EX: EXm, NIDS: Object.keys(d.notions), CH: CHs };
    if (d.course) {
      /* Leçon : temps de lecture calculés d'après les pages du cours, et lien notion → page */
      d.course.forEach((pg, i) => { pg.i = i; });
      const words = pg => [pg.title, pg.lead, pg.key].concat(pg.body.flat(), (pg.side || []).map(s => (s.w || "") + " " + (s.t || ""))).join(" ").split(/\s+/).length;
      const reading = Object.assign({}, d.reading);
      CHs.forEach(p => {
        if (reading[p]) return;
        const pages = d.course.filter(x => x.part === p);
        const full = Math.max(4, Math.round(sum(pages.map(words)) / 150));
        reading[p] = {
          full, ess: Math.max(3, Math.round(full * 0.6)), express: Math.max(2, Math.round(full * 0.3)),
          text: {
            full: "Toutes les pages, encadrés compris.",
            ess: "Texte et « À retenir ».",
            express: "Ouverture et « À retenir »."
          },
          look: pages.map(x => x.title)
        };
      });
      extra.reading = reading;
      extra.pageOf = {};
      d.course.forEach(pg => (pg.ns || []).forEach(n => { if (!extra.pageOf[n]) extra.pageOf[n] = pg.id; }));
    }
    extra._rx = { au: readRx(d.authors), wk: readRx(d.works) };
    return Object.assign({ id, meta, unit: { one: "chapitre", many: "chapitres" }, exam: {}, plan: {}, tips: [], overview: null }, d, extra);
  }
  function collectNotions(e) {
    const s = new Set();
    if (e.notion) s.add(e.notion);
    (e.ns || []).forEach(n => s.add(n));
    (e.pairs || []).forEach(p => p.n && s.add(p.n));
    (e.items || []).forEach(i => i && i.n && s.add(i.n));
    (e.rows || []).forEach(r => r.n && s.add(r.n));
    (e.nodes || []).forEach(x => x.n && s.add(x.n));
    return [...s];
  }

  /* Contenu courant, livre ou leçon (le moteur lit ces variables) */
  let B = null, PARTS = [], NOTIONS = {}, READING = {}, EXS = [], NIDS = [], EX = {}, CH = [], U = { one: "chapitre", many: "chapitres" }, W = KIND.livre;

  /* Reconnaissance vocale disponible (Chrome, Edge, Safari) : sinon « À voix haute » passe en auto-évaluation */
  const SPEECH_OK = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  const TYPES = {
    qcm: { label: "QCM", help: "Une seule bonne réponse.", keys: "A-D ou 1-4 · Entrée" },
    vf: { label: "Vrai ou faux", help: "Trancher, puis lire la justification.", keys: "V / F · Entrée" },
    fill: { label: "Texte à trous", help: "Accents et majuscules facultatifs.", keys: "Entrée : champ suivant" },
    part: { label: "Quelle partie ?", help: "Situer la phrase.", keys: "Chiffre de la partie" },
    order: { label: "Remettre dans l'ordre", help: "Glisser ou utiliser les flèches.", keys: "Entrée" },
    match: { label: "Associer", help: "Un élément à gauche, puis à droite.", keys: "Entrée" },
    sort: { label: "Classer", help: "Une étiquette, puis sa colonne.", keys: "Entrée" },
    schema: { label: "Schéma à compléter", help: "Certaines étiquettes sont des pièges.", keys: "Étiquette, puis case · Entrée" },
    grid: { label: "Tableau à compléter", help: "Un clic : ✓ ou ✗.", keys: "Entrée" },
    flash: { label: "Carte mémoire", help: "Répondre de tête, puis retourner.", keys: "Espace · 1, 2, 3" },
    build: { label: "Construire la réponse", help: "Garder seulement ce qui répond au sujet.", keys: "Entrée" },
    words: { label: "Reconstituer la citation", help: "Les mots dans l'ordre.", keys: "Retour arrière : annuler · Entrée" },
    fade: { label: "Effacement", help: "Effacer peu à peu, réciter, puis vérifier.", keys: "Espace · 1, 2, 3" },
    initials: { label: "Initiales", help: "Toucher une initiale pour voir le mot.", keys: "Espace : tout afficher · 1, 2, 3" },
    intrus: { label: "Le mot intrus", help: "Un seul mot a été changé.", keys: "Toucher le mot · ← → puis Espace" },
    dictee: { label: "Dictée de mémoire", help: "Accents, majuscules et ponctuation facultatifs.", keys: "Entrée : valider" },
    voix: { label: "À voix haute", help: SPEECH_OK ? "Les mots reconnus s'allument." : "Réciter, puis vérifier.", keys: SPEECH_OK ? "Entrée : valider" : "Espace · 1, 2, 3" },
    serie: { label: "Série rapide", help: "L'auteur de chaque citation, avant la fin du temps.", keys: "A-D ou 1-4" }
  };
  /* Exercices d'explication de texte : un QCM accompagné d'un passage */
  const TEXT_TYPE = { label: "Explication de texte", help: "Repérer la thèse, puis ce qu'elle refuse.", keys: "A-D ou 1-4 · Entrée" };
  const typeOf = ex => { const t = ex.passage && !ex.kit ? TEXT_TYPE : TYPES[ex.type]; return ex.label ? Object.assign({}, t, { label: ex.label, help: ex.help || t.help }) : t; };
  const PART_HELP = { livre: TYPES.part.help, lecon: "Situer l'idée dans le cours." };
  const QUICK = ["qcm", "vf", "part", "fill"];
  const VISUAL = ["order", "match", "sort", "schema", "grid"];
  const STATUS_LABEL = { new: "Non testé", weak: "À revoir", mid: "Fragile", good: "Acquis" };
  const MODE_LABEL = { express: "Express", ess: "Essentiel", full: "Intégrale" };
  /* Logo Recto : une fiche bristol dont le coin se retourne */
  const LOGO = '<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><path class="logo-card" d="M4.5 5h15A2.5 2.5 0 0 1 22 7.5V13l-6 6H4.5A2.5 2.5 0 0 1 2 16.5v-9A2.5 2.5 0 0 1 4.5 5z"/><path class="logo-fold" d="M22 13h-3.5a2.5 2.5 0 0 0-2.5 2.5V19z"/></svg>';

  /* Icônes réduites au strict nécessaire */
  const ICON = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3.5 10.5L12 3.8l8.5 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-4.2v-5.8H9.2v5.8H5A1.5 1.5 0 0 1 3.5 19z"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h9.5M18.5 7H20M4 17h3.5M12.5 17H20"/><circle cx="16" cy="7" r="2.3"/><circle cx="10" cy="17" r="2.3"/></svg>',
    library: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><rect x="3.5" y="4" width="4.2" height="16" rx="1"/><rect x="9.7" y="4" width="4.2" height="16" rx="1"/><path d="M15.9 5.6l3.9-1 3 14.6-3.9 1z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.25"/><path d="M15.3 15.3L20 20"/></svg>',
    close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
    check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg>',
    cross: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>',
    half: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 8h8"/></svg>',
    ext: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3H3.5v9.5H13V9M9.5 3H13v3.5M13 3L7.5 8.5"/></svg>',
    chev: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8 6 12.5"/></svg>',
    back: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5L5.5 8l4.5 4.5"/></svg>',
    up: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10l4-4 4 4"/></svg>',
    down: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg>',
    grip: '<svg viewBox="0 0 16 16" fill="currentColor"><circle cx="5.5" cy="4" r="1.3"/><circle cx="10.5" cy="4" r="1.3"/><circle cx="5.5" cy="8" r="1.3"/><circle cx="10.5" cy="8" r="1.3"/><circle cx="5.5" cy="12" r="1.3"/><circle cx="10.5" cy="12" r="1.3"/></svg>'
  };
  const PICTO = {
    filter: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M10 18h44L37 37v14l-10 5V37z"/><circle cx="22" cy="9" r="1.8" fill="currentColor"/><circle cx="32" cy="7" r="1.8" fill="currentColor"/><circle cx="42" cy="10" r="1.8" fill="currentColor"/></svg>',
    split: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><rect x="9" y="9" width="20" height="20" rx="3"/><rect x="35" y="9" width="20" height="20" rx="3"/><rect x="9" y="35" width="20" height="20" rx="3"/><rect x="35" y="35" width="20" height="20" rx="3"/></svg>',
    stairs: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M8 56h12V44h12V32h12V20h12"/><path d="M44 8h10v10M54 8L42 20"/></svg>',
    list: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M27 16h28M27 32h28M27 48h28"/><path d="M8 16l4 4 7-8M8 32l4 4 7-8M8 48l4 4 7-8"/></svg>'
  };

  /* =========================================================
     Utilitaires
     ========================================================= */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/'/g, "’")
      .replace(/ ([?!:;»])/g, " $1").replace(/« /g, "« ");
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function norm(s) { return String(s).toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const sum = a => a.reduce((s, x) => s + x, 0);
  const avg = a => a.length ? sum(a) / a.length : 0;
  const clip = (s, n) => { s = String(s == null ? "" : s); n = n || 400; return s.length > n ? s.slice(0, n - 1) + "…" : s; };
  function fmtDur(m) { if (m < 60) return m + " min"; const h = Math.floor(m / 60), r = m % 60; return h + " h" + (r ? " " + String(r).padStart(2, "0") : ""); }
  function clock(ts) { return new Date(ts).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }); }
  function fmtClock(ms) { const neg = ms < 0; let s = Math.round(Math.abs(ms) / 1000); const m = Math.floor(s / 60); s %= 60; return (neg ? "+" : "") + m + ":" + String(s).padStart(2, "0"); }
  function fmtHMS(ms) { let s = Math.max(0, Math.round(ms / 1000)); const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s %= 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0"); }
  function fmtLeft(ms) { const m = Math.max(0, Math.ceil(ms / 60000)); return m < 60 ? m + " min" : Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0"); }
  function nextFive() { const d = new Date(); d.setSeconds(0, 0); d.setMinutes(Math.ceil(d.getMinutes() / 5) * 5); return d.getTime(); }
  const partLabel = p => p ? PARTS[p].name : (PARTS[0] ? PARTS[0].name : "Contexte");
  const ctxLabel = () => PARTS[0] ? PARTS[0].label : "Contexte";
  /* Texte du cours : échappé, avec *gras* */
  const md = s => esc(s).replace(/\*([^*]+)\*/g, "<b>$1</b>");
  /* Texte du cours, avec repères de lecture : *notion* en gras, ==idée clé== surlignée,
     auteurs et œuvres en couleur, citations « … » en italique */
  const rxEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function readRx(list) {
    if (!list || !list.length) return null;
    const alt = list.map(x => esc(x)).sort((a, b) => b.length - a.length).map(rxEsc).join("|");
    return new RegExp("(^|[^\\p{L}\\d])(" + alt + ")(?![\\p{L}\\d])", "gu");
  }
  function mdc(s) {
    let h = esc(s).replace(/\*([^*]+)\*/g, "<b>$1</b>").replace(/==([^=]+?)==/g, '<mark class="hl">$1</mark>')
      .replace(/« ([^«»]+?) »/g, '<span class="cq">« $1 »</span>');
    const R = B && B._rx;
    if (R && (R.au || R.wk)) h = h.split(/(<[^>]+>)/).map(x => {
      if (x.charAt(0) === "<") return x;
      if (R.wk) x = x.replace(R.wk, '$1<i class="wk">$2</i>');
      if (R.au) x = x.replace(R.au, '$1<span class="au">$2</span>');
      return x;
    }).join("");
    return h;
  }
  const yt = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600); }

  /* =========================================================
     Stockage : réglages communs + un état par livre
     ========================================================= */
  const K_SET = "recto.settings", K_LAST = "recto.last", kBook = id => "recto.item." + id, kSum = id => "recto.summary." + id;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  };
  /* =========================================================
     Suivi en direct des chronos : pages du cours lues, exercices faits.
     Un chrono (plan d'une leçon, bac blanc) compare ces traces à son estimation.
     ========================================================= */
  const K_LIVE = "recto.live", K_PRUN = "recto.planrun";
  const LIVE_ST = { ahead: "en avance", ok: "dans les temps", behind: "en retard", fin: "fait" };
  const LIVE = {
    get() { const L = store.get(K_LIVE); return L && typeof L === "object" ? { pages: Array.isArray(L.pages) ? L.pages : [], ex: L.ex || null } : { pages: [], ex: null }; },
    /* Une page lue (cours d'une leçon, texte HLP) */
    page(b, p) {
      const L = LIVE.get(), now = Date.now();
      L.pages = L.pages.filter(x => now - x.t < 864e5 && !(x.b === b && x.p === p)).concat({ b, p, t: now }).slice(-500);
      store.set(K_LIVE, L);
    },
    /* La série d'exercices en cours : début, exercices faits, total */
    ex(o) { const L = LIVE.get(); L.ex = o; store.set(K_LIVE, L); },
    /* Avancement d'un bloc depuis t0 : pages à lire (blk.keys) ou exercices (blk.ex = nombre prévu) */
    of(blk, t0) {
      if (!blk || !t0 || !blk.min) return null;
      const L = LIVE.get();
      let done, total, u;
      if (blk.keys && blk.keys.length) {
        const K = new Set(blk.keys);
        done = L.pages.filter(x => x.t >= t0 && K.has(x.b + "|" + x.p)).length; total = blk.keys.length; u = "p";
      } else if (blk.ex) {
        const e = L.ex && L.ex.start >= t0 ? L.ex : null;
        done = e ? e.done : 0; total = e ? e.total : blk.ex; u = "ex";
      } else return null;
      if (!total) return null;
      const frac = Math.min(1, Math.max(0, (Date.now() - t0) / (blk.min * 60000)));
      const exp = Math.min(total, Math.round(frac * total)), tol = Math.max(1, Math.round(total * 0.1));
      const st = done >= total ? "fin" : done - frac * total > tol ? "ahead" : frac * total - done > tol ? "behind" : "ok";
      return { done: Math.min(done, total), total, exp, st, u, frac };
    }
  };
  const liveTxt = lv => lv.done + "/" + lv.total + (lv.u === "p" ? " p." : " ex.");
  function liveLong(lv) {
    const w = lv.u === "p" ? (lv.done > 1 ? "pages lues" : "page lue") : (lv.done > 1 ? "exercices faits" : "exercice fait");
    return lv.done + " " + w + " sur " + lv.total + (lv.st === "fin" ? "" : " · objectif à cette heure : " + lv.exp) + " · " + LIVE_ST[lv.st];
  }
  /* Barre d'avancement : le réel (rempli) et l'estimation (trait) */
  const liveHTML = lv => lv ? `<div class="live-line ${lv.st}"><div class="live-bar"><i style="width:${Math.round(lv.done / lv.total * 100)}%"></i><b style="left:${Math.round(lv.frac * 100)}%"></b></div><span>${esc(liveLong(lv))}</span></div>` : "";
  (function migrate() {
    /* Reprend la progression des versions précédentes (« Méthode », puis « Ergo ») */
    const D = "discours-de-la-methode";
    if (!store.get(kBook(D))) {
      const ergo = store.get("ergo.book." + D), old = store.get("methode-descartes-v1");
      if (ergo) store.set(kBook(D), ergo);
      else if (old) store.set(kBook(D), { attempts: old.attempts || [], plan: old.plan, run: old.run, checks: old.checks || {} });
    }
    if (!store.get(K_SET)) {
      const s = store.get("ergo.settings") || (store.get("methode-descartes-v1") || {}).settings;
      if (s) store.set(K_SET, s);
    }
    if (!store.get(K_LAST) && store.get("ergo.last")) store.set(K_LAST, store.get("ergo.last"));
  })();
  const G = Object.assign({ recall: true, len: 12, noQuotes: false, noQuotesHlp: false, fx: 2, motion: "auto", days: [], celebrated: "", hl: true, skim: false, kitN: 3 }, store.get(K_SET) || {});
  /* Effets visuels : fx.js s'il est chargé, sinon des fonctions vides */
  const X = window.FX || new Proxy({}, { get: () => () => 0 });
  function applyFx() {
    if (window.FX) { FX.setLevel(G.fx); FX.setMotion(G.motion); }
    document.body.classList.toggle("fx-off", G.fx === 0);
    document.body.classList.toggle("no-hl", G.hl === false);
    document.body.classList.toggle("fx-reduce", !!(window.FX && FX.reduced()));
  }
  applyFx();
  let S = null;
  function bookDefaults() { return { attempts: [], plan: { duration: 60, read: (B.plan.defaultRead || []).slice() }, run: null, checks: {}, ach: {}, best: 0, maxErr: 0, course: { seen: [], last: null } }; }
  function loadState(id) {
    const d = bookDefaults(), o = store.get(kBook(id));
    if (!o || typeof o !== "object") return d;
    return Object.assign(d, o, { plan: Object.assign(d.plan, o.plan || {}), checks: o.checks || {}, ach: o.ach || {}, course: Object.assign(d.course, o.course || {}) });
  }
  function save() {
    store.set(K_SET, G);
    if (!B || !S) return;
    store.set(kBook(B.id), S);
    saveSummary();
    mirrorRun();
  }
  function saveSummary() {
    store.set(kSum(B.id), { pct: Math.round(globalScore() * 100), tested: NIDS.filter(id => mastery(id) != null).length, total: NIDS.length, answered: stats().answered, at: Date.now() });
  }
  function useBook(id) {
    if (B && B.id === id) return;
    B = BOOKS[id];
    PARTS = B.parts; NOTIONS = B.notions; READING = B.reading || {}; EXS = B.exercises; NIDS = B.NIDS; EX = B.EX; CH = B.CH; U = B.unit; W = KIND[B.meta.type] || KIND.livre;
    S = loadState(id); MC = null; P = null; PLAN_SEL = null;
    /* Une séance plus récente que celle recopiée pour tout le site la remplace */
    if (S.run) { const m = store.get(K_PRUN); if (!m || m.book === id || (m.blockStart || 0) < S.run.blockStart) mirrorRun(); }
    TYPES.part.help = B.course ? PART_HELP.lecon : PART_HELP.livre;
    pickState.parts.clear(); pickState.types.clear();
    if (inTC(B.meta)) store.set(K_LAST, id);
    saveSummary();
  }
  /* « Sans citations » : un réglage par espace. En spécialité il reste désactivé par défaut,
     et l'interface conseille de garder les citations (elles comptent à l'épreuve). */
  const nqKey = hlp => (hlp == null ? !!(B && B.meta.space === "hlp") : hlp) ? "noQuotesHlp" : "noQuotes";
  const noQ = hlp => !!G[nqKey(hlp)];
  const nqLabel = hlp => (hlp == null ? !!(B && B.meta.space === "hlp") : hlp) ? `Sans citations<small class="nq-rec">Recommandé : garder les citations</small>` : "Sans citations";
  const avail = e => !(noQ() && e.cite);

  /* =========================================================
     Maîtrise
     ========================================================= */
  let MC = null;
  function masteryMap() {
    if (MC) return MC;
    const by = {};
    S.attempts.forEach(a => (by[a.n] = by[a.n] || []).push(a.r));
    MC = {};
    NIDS.forEach(id => {
      const arr = by[id];
      if (!arr || !arr.length) { MC[id] = null; return; }
      let w = 1, num = 0, den = 0;
      for (let i = arr.length - 1; i >= 0; i--) { num += w * arr[i]; den += w; w *= 0.75; }
      MC[id] = Math.min(1, (num / (den + 0.5)) * 1.125);
    });
    return MC;
  }
  const mastery = id => masteryMap()[id];
  function status(m) { if (m == null) return "new"; if (m < 0.5) return "weak"; if (m < 0.8) return "mid"; return "good"; }
  const pct = m => Math.round((m || 0) * 100);
  function partScore(p) { const ids = NIDS.filter(id => NOTIONS[id].part === p); return avg(ids.map(id => mastery(id) || 0)); }
  const partTested = p => NIDS.some(id => NOTIONS[id].part === p && mastery(id) != null);
  function globalScore() { return avg(NIDS.map(id => mastery(id) || 0)); }
  function lastByEx() {
    const m = {};
    S.attempts.forEach(a => {
      const x = m[a.ex];
      if (!x || a.t > x.t) m[a.ex] = { t: a.t, s: a.r, c: 1 };
      else if (a.t === x.t) { x.s += a.r; x.c++; }
    });
    Object.keys(m).forEach(k => { m[k].r = m[k].s / m[k].c; });
    return m;
  }
  function errorIds() {
    const last = lastByEx();
    return Object.keys(last).filter(id => EX[id] && !EX[id].kit && avail(EX[id]) && last[id].r < 0.99).sort((a, b) => last[b].t - last[a].t);
  }
  function rankWeak() {
    const mm = masteryMap();
    const arr = NIDS.map(id => ({ id, m: mm[id] }));
    return [...arr.filter(x => x.m != null && x.m < 0.8).sort((a, b) => a.m - b.m), ...arr.filter(x => x.m == null)];
  }
  function stats() {
    const byEx = {};
    S.attempts.forEach(a => { const k = a.ex + "@" + a.t; (byEx[k] = byEx[k] || []).push(a.r); });
    const vals = Object.values(byEx).map(avg);
    return { answered: vals.length, acc: vals.length ? Math.round(avg(vals) * 100) : 0 };
  }

  function shortQ(ex) {
    switch (ex.type) {
      case "vf": return "Vrai ou faux : " + ex.s;
      case "fill": return "Compléter : " + ex.text.replace(/\[\[(.+?)\]\]/g, "____");
      case "part": return "D'où vient : « " + ex.quote + " »";
      case "flash": return ex.f;
      case "words": case "fade": case "initials": case "intrus": case "dictee": case "voix": return ex.q || TYPES[ex.type].label + " : « " + clip(ex.t, 160) + " »";
      case "serie": return ex.q || TYPES.serie.label + " : " + (ex.items || []).length + " citations";
      default: return (ex.passage ? "Texte de " + (ex.src || "l'auteur") + " : " : "") + ex.q;
    }
  }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function dayStreak() {
    const set = new Set(G.days); const d = new Date(); let n = 0;
    if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
    while (set.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function record(ex, res) {
    const t = Date.now();
    const dk = dayKey(); if (!G.days.includes(dk)) { G.days.push(dk); G.days = G.days.slice(-120); }
    const per = {}, perG = {}, perE = {};
    (res.items || []).forEach(it => {
      const n = it.n || ex.notion || ex.nlist[0];
      (per[n] = per[n] || []).push(it.r);
      if (it.g != null && it.r < 0.99) { (perG[n] = perG[n] || []).push(it.g); (perE[n] = perE[n] || []).push(it.e); }
    });
    const ns = Object.keys(per).length ? Object.keys(per) : ex.nlist;
    const uniq = a => [...new Set(a)].join(" ; ");
    ns.forEach(n => {
      const r = per[n] ? avg(per[n]) : res.score;
      S.attempts.push({ ex: ex.id, n, r: Math.round(r * 100) / 100, t, g: clip(perG[n] ? uniq(perG[n]) : res.given), e: clip(perE[n] ? uniq(perE[n]) : res.expected), q: clip(shortQ(ex), 260) });
    });
    MC = null;
    save();
  }

  /* =========================================================
     Sélection des exercices
     ========================================================= */
  function pickSmart(n, filter, allowBuild) {
    const last = lastByEx(), now = Date.now();
    const pool = EXS.filter(e => avail(e) && (allowBuild || e.type !== "build") && (!filter || filter(e)));
    const scored = pool.map(e => {
      let pr = 1 - avg(e.nlist.map(id => { const m = mastery(id); return m == null ? 0.35 : m; }));
      const l = last[e.id];
      if (!l) pr += 0.25; else { pr += (1 - l.r) * 0.4; if (now - l.t < 10 * 60e3) pr -= 0.7; }
      return { e, pr: pr + Math.random() * 0.35 };
    }).sort((a, b) => b.pr - a.pr);
    const out = [], tc = {}, nc = {};
    const maxType = Math.max(2, Math.ceil(n / 3));
    for (const { e } of scored) {
      if (out.length >= n) break;
      if ((tc[e.type] || 0) >= maxType) continue;
      if (e.nlist.some(id => (nc[id] || 0) >= 2)) continue;
      out.push(e); tc[e.type] = (tc[e.type] || 0) + 1; e.nlist.forEach(id => nc[id] = (nc[id] || 0) + 1);
    }
    for (const { e } of scored) { if (out.length >= n) break; if (!out.includes(e)) out.push(e); }
    return shuffle(out).map(e => e.id);
  }
  function pickDiag() {
    const total = 10, pri = B.plan.priority || CH;
    const per = { 0: 1 };
    const base = Math.floor((total - 1) / CH.length);
    CH.forEach(p => { per[p] = base; });
    let left = total - 1 - base * CH.length, k = 0;
    while (left > 0) { per[pri[k % pri.length]]++; left--; k++; }
    const out = [];
    Object.keys(per).forEach(p => {
      const used = new Set();
      shuffle(EXS.filter(e => e.part === +p && QUICK.includes(e.type) && !e.passage && avail(e))).forEach(e => {
        if (used.size >= per[p] || used.has(e.notion)) return;
        used.add(e.notion); out.push(e.id);
      });
    });
    return shuffle(out);
  }
  function pickBuild(k) {
    const last = lastByEx(), now = Date.now();
    return EXS.filter(e => e.type === "build" && avail(e)).map(e => {
      const l = last[e.id];
      let pr = l ? (1 - l.r) * 0.6 : 1;
      if (l && now - l.t < 15 * 60e3) pr -= 0.8;
      return { e, pr: pr + Math.random() * 0.5 };
    }).sort((a, b) => b.pr - a.pr).slice(0, k).map(x => x.e.id);
  }

  /* =========================================================
     Routage (#/  ·  #/bibliotheque  ·  #/<contenu>/<vue>?param=…)
     ========================================================= */
  const BOOK_VIEWS = ["cours", "plan", "carte", "train", "reflexion", "citations", "bilan", "lecture", "player"];
  /* Vues hors contenu : accueil (tronc commun ou HLP), bibliothèque, bac blanc, espace HLP */
  const SPACE_VIEWS = ["home", "library", "tcbac", "hlp", "atelier"];
  const SPACE_NAV = {};   /* onglets propres à un espace (fournis par les modules) */
  const isCorpus = () => !!(B && B.meta.type === "corpus");
  const defView = () => isCorpus() ? "train" : B && B.course ? "cours" : "plan";
  let VIEW = "home", PARAMS = {};
  let CLEAN = [];
  const app = $("#app");
  const VIEWS = {};
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, qs] = h.split("?");
    const seg = (path || "").split("/").filter(Boolean);
    const q = {};
    (qs || "").split("&").filter(Boolean).forEach(kv => { const i = kv.indexOf("="); q[decodeURIComponent(i < 0 ? kv : kv.slice(0, i))] = i < 0 ? "1" : decodeURIComponent(kv.slice(i + 1)); });
    if (!seg.length) return { view: "home", q };
    if (seg[0] === "tronc-commun") return seg[1] === "bac-blanc" ? { view: "tcbac", q } : { view: "home", q: Object.assign({}, q, { type: "tc" }) };
    if (seg[0] === "hlp") return { view: "hlp", q: Object.assign({}, q, { sub: seg[1] || "accueil", id: seg[2] || null }) };
    if (seg[0] === "atelier") return { view: "atelier", q: Object.assign({}, q, { sub: seg[1] || "ecrire", id: seg[2] ? decodeURIComponent(seg[2]) : null }) };
    if (seg[0] === "bibliotheque" || seg[0] === "livres") return { view: "library", q };
    return { book: seg[0], view: seg[1] || null, q };
  }
  const qsOf = params => { const q = Object.keys(params || {}).filter(k => params[k] != null && params[k] !== false && typeof params[k] !== "object").map(k => encodeURIComponent(k) + "=" + encodeURIComponent(params[k] === true ? 1 : params[k])); return q.length ? "?" + q.join("&") : ""; };
  function hashFor(view, params) {
    if (view === "home") return "#/";
    if (view === "tcbac") return "#/tronc-commun/bac-blanc" + qsOf(params);
    if (view === "hlp") { const p = Object.assign({}, params), sub = p.sub || "accueil", id = p.id; delete p.sub; delete p.id; return "#/hlp" + (sub !== "accueil" || id ? "/" + sub : "") + (id ? "/" + encodeURIComponent(id) : "") + qsOf(p); }
    if (view === "atelier") { const p = Object.assign({}, params), sub = p.sub || "ecrire", id = p.id; delete p.sub; delete p.id; return "#/atelier" + (sub !== "ecrire" || id ? "/" + sub : "") + (id ? "/" + encodeURIComponent(id) : "") + qsOf(p); }
    if (view === "library") return "#/bibliotheque" + (params && params.type ? "?type=" + params.type : "");
    return "#/" + B.id + "/" + view + qsOf(params);
  }
  function go(view, params) {
    const h = hashFor(view, params);
    if (location.hash === h) route(); else location.hash = h;
  }
  function openBook(id, view, params) {
    loadBook(id, err => {
      if (err) return toast("Impossible de charger ce contenu.");
      useBook(id);
      go(view || defView(), params);
    });
  }
  function route() {
    const r = parseHash();
    if (r.view && !r.book && !VIEWS[r.view]) { location.replace("#/"); return; }
    if (r.view === "home" || r.view === "library") {
      /* Accueil et bibliothèque du tronc commun : on recharge le dernier contenu du tronc commun ouvert */
      const last = store.get(K_LAST);
      const fid = TCLIB.find(b => b.id === last) ? last : (TCLIB[0] && TCLIB[0].id);
      const prm = r.q || {};
      /* L'accueil peut afficher la spécialité : son cours est chargé aussi (sans devenir le contenu courant) */
      const hlpC = r.view === "home" && LIB.find(m => m.space === "hlp" && m.type === "lecon");
      const show = () => { VIEW = r.view; PARAMS = prm; render(); };
      const then = () => hlpC && !BOOKS[hlpC.id] ? loadBook(hlpC.id, show) : show();
      if (!fid) return then();
      return loadBook(fid, () => { if (BOOKS[fid]) useBook(fid); then(); });
    }
    if (r.view && !r.book) { VIEW = r.view; PARAMS = r.q || {}; return render(); }
    if (!LIB.find(b => b.id === r.book)) { location.replace("#/"); return; }
    loadBook(r.book, err => {
      if (err) { toast("Impossible de charger ce contenu."); location.replace("#/"); return; }
      useBook(r.book);
      let view = BOOK_VIEWS.includes(r.view) ? r.view : defView();
      if (view === "player" && !P) view = "train";
      if (isCorpus() && !["carte", "train", "bilan", "player"].includes(view)) view = "train";
      if (view === "cours" && !B.course) view = "plan";
      if (view === "lecture" && B.course) view = "cours";
      const prm = Object.assign({}, r.q);
      if (prm.part != null) prm.part = +prm.part;
      if (prm.fromPlan) prm.fromPlan = true;
      VIEW = view; PARAMS = prm;
      render();
    });
  }
  window.addEventListener("hashchange", route);

  let STILL = false, LAST_HASH = null, KEEP_Y = null;
  /* Changer d'onglet dans une même page : garder la position (sur mobile, ne pas remonter en haut) */
  const keepScroll = () => { KEEP_Y = window.scrollY; };
  function render() {
    closeModal(true);
    CLEAN.forEach(f => { try { f(); } catch (e) { /* */ } });
    CLEAN = [];
    document.body.dataset.view = VIEW;
    /* Sur mobile la page défile : on revient en haut quand on change d'écran */
    const keep = KEEP_Y; KEEP_Y = null;
    if (location.hash !== LAST_HASH || (STILL && VIEW === "player")) { LAST_HASH = location.hash; window.scrollTo(0, keep || 0); }
    renderTopbar();
    VIEWS[VIEW](app, PARAMS);
    if (keep) window.scrollTo(0, keep);
    if (STILL) { const v = $(".view", app); if (v) v.classList.add("still"); }
    STILL = false;
    renderPill();
  }
  function navItems() {
    if (isCorpus()) return [["carte", "Fiches", "Fiches"], ["train", "Entraînement", "Exos"], ["bilan", "Bilan", "Bilan"]];
    const L = !!(B && B.course);
    return [L && ["cours", "Cours", "Cours"], ["plan", "Plan", "Plan"], ["carte", L ? "Fiches" : "Carte", L ? "Fiches" : "Carte"], ["train", "Entraînement", "Exos"], ["reflexion", L ? "Appliquer" : "Réflexion", L ? "Appliquer" : "Réflexion"], ["bilan", "Bilan", "Bilan"]].filter(Boolean);
  }
  const crumbLink = (href, t) => `<span class="sep"></span><a href="${href}">${esc(t)}</a>`;
  function renderTopbar() {
    const inBook = B && !SPACE_VIEWS.includes(VIEW);
    const spaceNav = !inBook && SPACE_NAV[VIEW] ? SPACE_NAV[VIEW](PARAMS || {}) : null;
    document.body.classList.toggle("in-item", !!(inBook || spaceNav));
    const hlpItem = inBook && B.meta.space === "hlp";
    document.body.dataset.space = hlpItem || VIEW === "hlp" || VIEW === "atelier" || (VIEW === "home" && store.get(HOME_TYPE) === "hlp") ? "hlp" : "tc";
    const hlpDisc = hlpItem && B.meta.discipline ? { litterature: "Littérature", philosophie: "Philosophie" }[B.meta.discipline] : "";
    /* Retour au bac blanc : barre « ‹ Bac blanc » gérée par assets/bac.js (oubliée en revenant à l'accueil) */
    if (VIEW === "home") { try { sessionStorage.removeItem("recto.back"); } catch (e) { /* stockage indisponible */ } }
    $("#crumb").innerHTML = (inBook ? crumbLink(hlpItem ? (hlpDisc ? "#/hlp/" + B.meta.discipline : "#/hlp") : "#/tronc-commun", hlpItem ? (hlpDisc ? "HLP · " + hlpDisc : "HLP") : "Tronc commun") + crumbLink("#/" + B.id, B.meta.title)
      : ["library", "tcbac"].includes(VIEW) ? crumbLink("#/tronc-commun", "Philosophie · Tronc commun")
      : VIEW === "hlp" ? crumbLink("#/hlp", "Spécialité HLP")
      : VIEW === "atelier" ? crumbLink("#/hlp", "Spécialité HLP") + crumbLink("#/atelier", "Plan détaillé") : "");
    $("#nav").hidden = !inBook && !spaceNav;
    if (inBook) {
      $("#nav").innerHTML = navItems().map(([v, l, s]) => `<button data-view="${v}"><span class="l">${esc(l)}</span><span class="s">${esc(s)}</span></button>`).join("");
      $$("#nav button").forEach(b => b.onclick = () => go(b.dataset.view, {}));
    } else if (spaceNav) {
      $("#nav").innerHTML = spaceNav.map(n => `<button data-href="${esc(n.href)}" class="${n.on ? "on" : ""}"><span class="l">${esc(n.l)}</span><span class="s">${esc(n.s || n.l)}</span></button>`).join("");
      $$("#nav button").forEach(b => b.onclick = () => { if (location.hash === b.dataset.href) route(); else location.hash = b.dataset.href; });
    }
    $("#topIcons").innerHTML = `<a class="top-icon ${VIEW === "home" ? "on" : ""}" href="#/" title="Accueil" aria-label="Accueil">${ICON.home}</a><a class="top-icon ${VIEW === "library" ? "on" : ""}" href="#/bibliotheque" title="Bibliothèque du tronc commun" aria-label="Bibliothèque du tronc commun">${ICON.library}</a><button class="top-icon" id="openSettings" title="Réglages" aria-label="Réglages">${ICON.gear}</button>`;
    $("#openSettings").onclick = openSettings;
    const br = $(".brand");
    if (br && !br.dataset.fx) { br.dataset.fx = 1; br.addEventListener("pointerenter", flipLogo); }
    renderSearch(inBook);
    const navKey = VIEW === "player" ? (P && (P.from === "reflexion" || P.from === "citations") ? "reflexion" : "train") : VIEW === "lecture" ? "plan" : VIEW === "citations" ? "reflexion" : VIEW;
    if (inBook) $$("#nav button").forEach(b => b.classList.toggle("on", b.dataset.view === navKey));
  }

  /* =========================================================
     Accueil & bibliothèque
     ========================================================= */
  const SOON = {
    livre: { t: "D'autres livres arrivent", s: "" },
    lecon: { t: "D'autres leçons arrivent", s: "" },
    hlp: { t: "Cours de littérature à venir", s: "" }
  };
  function coverHTML(meta, cls) {
    const sm = store.get(kSum(meta.id));
    const k = KIND[meta.type] || KIND.livre;
    /* Deux cours HLP peuvent porter sur le même chapitre : la discipline les distingue */
    const disc = { litterature: "Littérature", philosophie: "Philosophie" }[meta.discipline];
    const top = meta.type === "lecon" ? [meta.subject || "Leçon", disc].filter(Boolean).join(" · ") : [meta.subject, meta.year].filter(Boolean).join(" · ");
    return `<button class="cover ${meta.type === "lecon" ? "lesson" : ""} ${cls || ""}" data-book="${meta.id}" style="--tone:${meta.tone || "#1d1d1f"}">
      <span class="cv-kind">${k.one}</span>
      <span class="cv-top">${esc(top)}</span>
      <span class="cv-title">${esc(meta.title)}</span>
      <span class="cv-author">${esc(meta.author || meta.level || "")}</span>
      <span class="cv-foot"><span class="cv-bar"><i style="width:${sm ? sm.pct : 0}%"></i></span><span>${sm && sm.answered ? sm.pct + " %" : "Nouveau"}</span></span>
    </button>`;
  }
  const soonHTML = type => `<div class="cover soon"><span class="cv-title">${SOON[type].t}</span><span class="cv-author">${SOON[type].s}</span></div>`;
  function bindCovers(root) { $$("[data-book]", root).forEach(b => b.onclick = () => openBook(b.dataset.book)); }
  const ofType = t => TCLIB.filter(m => m.type === t);

  /* Accueil : tronc commun ou spécialité HLP (choix mémorisé) */
  const HOME_TYPE = "recto.home.type";
  let HOME_TAB = "lecon";
  const typeSel = type => `<div class="segmented big home-type" id="homeType" role="tablist" aria-label="Type de révision"><button data-type="tc" class="${type === "tc" ? "on" : ""}">Tronc commun</button><button data-type="hlp" class="${type === "hlp" ? "on" : ""}">Spécialité HLP</button></div>`;
  function bindType(root) {
    $$("#homeType button", root).forEach(b => b.onclick = () => {
      if (b.classList.contains("on")) return;
      store.set(HOME_TYPE, b.dataset.type);
      if (location.hash.replace(/^#\/?/, "") !== "") location.hash = "#/"; else render();
    });
  }
  VIEWS.home = function (root) {
    if (PARAMS.type === "tc" || PARAMS.type === "hlp") store.set(HOME_TYPE, PARAMS.type);
    if (store.get(HOME_TYPE) === "hlp") return homeHlp(root);
    const sm = B ? store.get(kSum(B.id)) : null;
    const started = sm && sm.answered;
    const list = ofType(HOME_TAB);
    const shown = list.slice(0, 5);
    const cells = shown.length + (list.length < 6 ? 1 : 0);
    const pagesSeen = B && B.course ? B.course.filter(p => S.course.seen.includes(p.id)).length : 0;
    const prog = B && started ? `<div class="hero-prog"><div class="hp-top"><span>Préparation · ${esc(B.meta.title)}</span><b>${sm.pct} %</b></div><div class="bar ${sm.pct >= 80 ? "good" : sm.pct >= 50 ? "mid" : "weak"}"><i style="width:${sm.pct}%"></i></div>${S.run ? `<p class="resume-run" id="homeRun">Session en cours · reste ${fmtLeft(runTimes().left)}</p>` : `<p class="muted">${sm.tested} notions testées sur ${sm.total} · ${sm.answered} exercices faits</p>`}</div>`
      : B && pagesSeen ? `<div class="hero-prog"><div class="hp-top"><span>Cours lu · ${esc(B.meta.title)}</span><b>${Math.round(pagesSeen / B.course.length * 100)} %</b></div><div class="bar"><i style="width:${Math.round(pagesSeen / B.course.length * 100)}%"></i></div><p class="muted">${pagesSeen} page${pagesSeen > 1 ? "s" : ""} sur ${B.course.length}</p></div>` : "";
    const cta = !B ? "" : S.run ? "Revenir à la session" : started ? "Reprendre" : pagesSeen ? "Continuer le cours" : B.course ? "Apprendre" : "Commencer";
    const facts = !B ? "" : B.course
      ? `<div><b class="cnt" data-v="${B.course.length}">${B.course.length}</b><span>pages de cours</span></div><div><b class="cnt" data-v="${NIDS.length}">${NIDS.length}</b><span>fiches</span></div><div><b class="cnt" data-v="${EXS.length}">${EXS.length}</b><span>exercices</span></div>`
      : `<div><b class="cnt" data-v="${EXS.length}">${EXS.length}</b><span>exercices</span></div><div><b class="cnt" data-v="${NIDS.length}">${NIDS.length}</b><span>fiches</span></div><div><b class="cnt" data-v="${new Set(EXS.map(e => e.type)).size}">${new Set(EXS.map(e => e.type)).size}</b><span>formats</span></div>`;
    root.innerHTML = `
    <section class="view home">
      <div class="card hero">
        ${typeSel("tc")}
        <h1 class="hero-t">Apprendre.<br><span class="hl">Appliquer.</span></h1>
        <div class="hero-cta">${B ? `<button class="btn primary xl" id="start">${cta} · ${esc(B.meta.title)}</button>` : ""}<a class="btn secondary xl" href="#/tronc-commun/bac-blanc" id="toBac">Bac blanc</a></div>
        ${prog}
        ${B ? `<div class="hero-facts">${daysHTML()}${facts}</div>` : ""}
      </div>
      <div class="card shelf">
        <div class="row-head"><div class="segmented big" id="shelfTab"><button data-t="lecon" class="${HOME_TAB === "lecon" ? "on" : ""}">Leçons <span class="n">${ofType("lecon").length}</span></button><button data-t="livre" class="${HOME_TAB === "livre" ? "on" : ""}">Livres <span class="n">${ofType("livre").length}</span></button></div><a class="link" href="#/bibliotheque?type=${HOME_TAB}">Tout voir</a></div>
        <div class="covers ${cells <= 2 ? "two" : ""}">${shown.map(m => coverHTML(m)).join("")}${list.length < 6 ? soonHTML(HOME_TAB) : ""}</div>
      </div>
    </section>`;
    const s = $("#start"); if (s) s.onclick = () => openBook(B.id, S.run || started || !B.course ? "plan" : "cours");
    $$("#shelfTab button").forEach(b => b.onclick = () => { HOME_TAB = b.dataset.t; render(); });
    bindType(root);
    bindCovers(root);
    homeFx(root);
  };

  /* Accueil, version spécialité HLP : le cours, les textes, le bac blanc HLP */
  let HLP_TAB = "lecon";
  function homeHlp(root) {
    const items = LIB.filter(m => m.space === "hlp");
    const courses = items.filter(m => m.type === "lecon"), corpus = items.filter(m => m.type === "corpus");
    const course = courses[0], cb = course && BOOKS[course.id];
    const sm = course ? store.get(kSum(course.id)) : null;
    const started = sm && sm.answered;
    const list = HLP_TAB === "lecon" ? courses : corpus;
    const prog = started ? `<div class="hero-prog"><div class="hp-top"><span>Préparation · ${esc(course.title)}</span><b>${sm.pct} %</b></div><div class="bar ${sm.pct >= 80 ? "good" : sm.pct >= 50 ? "mid" : "weak"}"><i style="width:${sm.pct}%"></i></div><p class="muted">${sm.tested} notions testées sur ${sm.total} · ${sm.answered} exercices faits</p></div>` : "";
    const facts = cb ? `<div><b class="cnt" data-v="${cb.course.length}">${cb.course.length}</b><span>pages de cours</span></div><div><b class="cnt" data-v="${Object.keys(cb.notions).length}">${Object.keys(cb.notions).length}</b><span>fiches</span></div><div><b class="cnt" data-v="${cb.exercises.length}">${cb.exercises.length}</b><span>exercices</span></div>` : "";
    root.innerHTML = `
    <section class="view home">
      <div class="card hero">
        ${typeSel("hlp")}
        <h1 class="hero-t">Apprendre.<br><span class="hl">Appliquer.</span></h1>
        <div class="hero-cta">${course ? `<button class="btn primary xl" id="start">${started ? "Reprendre" : "Apprendre"} · ${esc(course.title)}</button>` : ""}<a class="btn secondary xl" href="#/atelier">Plan détaillé</a><a class="btn secondary xl" href="#/hlp/bac">Bac blanc</a></div>
        ${prog}
        ${facts ? `<div class="hero-facts">${daysHTML()}${facts}</div>` : ""}
      </div>
      <div class="card shelf">
        <div class="row-head"><div class="segmented big" id="shelfTab"><button data-t="lecon" class="${HLP_TAB === "lecon" ? "on" : ""}">Cours <span class="n">${courses.length}</span></button><button data-t="corpus" class="${HLP_TAB === "corpus" ? "on" : ""}">Textes <span class="n">${corpus.length}</span></button></div><a class="link" href="#/hlp${HLP_TAB === "corpus" ? "/textes" : ""}">Tout voir</a></div>
        <div class="covers two">${list.map(m => coverHTML(m)).join("")}${HLP_TAB === "lecon" ? soonHTML("hlp") : `<a class="cover soon" href="#/hlp/textes"><span class="cv-title">Textes et auteurs</span><span class="cv-author">Fiches, auteurs, citations</span></a>`}</div>
      </div>
    </section>`;
    const s = $("#start"); if (s) s.onclick = () => openBook(course.id, started ? "plan" : "cours");
    $$("#shelfTab button").forEach(b => b.onclick = () => { HLP_TAB = b.dataset.t; render(); });
    bindType(root);
    bindCovers(root);
    homeFx(root);
  }

  let LIB_SUBJ = "Toutes";
  VIEWS.library = function (root, prm) {
    const type = prm.type === "livre" || prm.type === "lecon" ? prm.type : "tout";
    const base = TCLIB.filter(m => type === "tout" || m.type === type);
    const subjects = ["Toutes", ...new Set(base.map(b => b.subject).filter(Boolean))];
    if (!subjects.includes(LIB_SUBJ)) LIB_SUBJ = "Toutes";
    const list = base.filter(b => LIB_SUBJ === "Toutes" || b.subject === LIB_SUBJ);
    const soons = (type === "tout" ? ["lecon", "livre"] : [type]).filter(t => ofType(t).length < 6);
    root.innerHTML = `
    <section class="view library">
      <div class="lib-head">
        <div><div class="eyebrow">Bibliothèque</div><h1 style="margin-top:6px">${type === "lecon" ? "Leçons" : type === "livre" ? "Livres" : "Leçons et livres"}</h1></div>
        <div class="lib-filters">
          <div class="segmented big" id="ltype">${[["tout", "Tout"], ["lecon", "Leçons"], ["livre", "Livres"]].map(([k, l]) => `<button data-t="${k}" class="${k === type ? "on" : ""}">${l}</button>`).join("")}</div>
          ${subjects.length > 2 ? `<div class="chips">${subjects.map(s => `<button class="chip ${s === LIB_SUBJ ? "on" : ""}" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div>` : ""}
        </div>
      </div>
      <div class="lib-grid">${list.map(m => `<div class="lib-item">${coverHTML(m, "big")}<div class="lib-meta"><b>${esc(m.title)}</b><span>${esc([m.author, m.level].filter(Boolean).join(" · "))}</span><p>${esc(m.tagline || "")}</p></div></div>`).join("")}${soons.map(t => `<div class="lib-item">${soonHTML(t)}</div>`).join("")}</div>
    </section>`;
    $$("#ltype button").forEach(b => b.onclick = () => go("library", b.dataset.t === "tout" ? {} : { type: b.dataset.t }));
    $$(".lib-filters .chip").forEach(b => b.onclick = () => { LIB_SUBJ = b.dataset.s; render(); });
    bindCovers(root);
    X.stagger($$(".lib-item", root), { y: 14, step: 70 });
    X.fillBars($$(".cv-bar i", root));
    $$("button.cover", root).forEach(c => { const t = X.tilt(c); if (t) CLEAN.push(() => {}); });
  };

  /* =========================================================
     Plan de révision
     ========================================================= */
  const CAT = { diag: "ex", read: "read", reread: "read", drill: "ex", mixed: "ex", video: "weak", reflect: "refl", weak: "weak", pause: "rest", bilan: "rest" };
  const CAT_LABEL = { read: "Lecture", ex: "Exercices", refl: "Réflexion", weak: "Points faibles", rest: "Pauses et bilan" };
  const CAT_COLOR = { read: "var(--indigo)", ex: "var(--accent)", refl: "var(--teal-mark)", weak: "var(--orange-mark)", rest: "var(--fill-3)" };
  const sumObj = o => sum(Object.values(o));
  const RD = p => READING[p] || { full: 10, ess: 5, express: 3, text: { full: "Tout le " + U.one + ".", ess: "Les passages essentiels.", express: "Le début et la fin." }, look: [] };

  function buildPlan(Dur, readArr) {
    const read = new Set(readArr);
    const ALL = CH.slice();
    const PR = (B.plan.priority || ALL).filter(p => ALL.includes(p));
    const ESS = (B.plan.essOrder || PR.slice(1)).filter(p => ALL.includes(p));
    const FULL = (B.plan.fullOrder || PR).filter(p => ALL.includes(p));
    const unread = ALL.filter(p => !read.has(p));
    const pauses = Dur >= 150 ? 2 : Dur >= 85 ? 1 : 0;
    const budget = Dur - 5 - 3 - pauses * 5;
    const A = { read: {}, mode: {}, drill: {}, reflect: 5, weak: 4, mixed: 0, reread: {}, video: 0 };
    unread.forEach(p => { A.read[p] = RD(p).express; A.mode[p] = "express"; });
    ALL.forEach(p => { A.drill[p] = 2; });
    const used = () => sumObj(A.read) + sumObj(A.drill) + A.reflect + A.weak + A.mixed + sumObj(A.reread) + A.video;
    let compressed = false;

    if (used() > budget) {
      compressed = true;
      ALL.forEach(p => { if (read.has(p)) A.drill[p] = 1; });
      A.reflect = 3; A.weak = 2;
      if (used() > budget) {
        const availMin = budget - (sumObj(A.drill) + A.reflect + A.weak);
        const f = Math.max(0, availMin) / (sumObj(A.read) || 1);
        unread.forEach(p => { A.read[p] = Math.max(2, Math.floor(A.read[p] * f)); });
        if (used() > budget) unread.forEach(p => { A.drill[p] = 1; });
      }
      let left = budget - used();
      const pri = PR.filter(p => !read.has(p));
      let k = 0;
      while (left > 0 && pri.length) { A.read[pri[k % pri.length]]++; left--; k++; }
    } else {
      const ups = [];
      const up = (cost, apply) => ups.push({ cost, apply });
      const ess = p => up(() => RD(p).ess - A.read[p], () => { A.read[p] = RD(p).ess; A.mode[p] = RD(p).ess === RD(p).full ? "full" : "ess"; });
      const full = p => up(() => RD(p).full - A.read[p], () => { A.read[p] = RD(p).full; A.mode[p] = "full"; });
      if (!read.has(PR[0])) ess(PR[0]);
      up(() => 5, () => { A.reflect += 5; });
      up(() => 2, () => { A.drill[PR[0]] += 2; });
      up(() => 2, () => { A.weak += 2; });
      ESS.filter(p => !read.has(p)).forEach(ess);
      PR.slice(1).forEach(p => up(() => 2, () => { A.drill[p] += 2; }));
      up(() => 8, () => { A.mixed += 8; });
      PR.filter(p => read.has(p)).forEach(p => up(() => 3, () => { A.reread[p] = 3; }));
      up(() => 5, () => { A.reflect += 5; });
      FULL.filter(p => !read.has(p)).forEach(full);
      up(() => 4, () => { A.weak += 4; });
      PR.forEach(p => up(() => 2, () => { A.drill[p] += 2; }));
      if (Dur >= 100) up(() => 12, () => { A.video += 12; });
      up(() => 6, () => { A.mixed += 6; });
      up(() => 6, () => { A.reflect += 6; });
      up(() => 4, () => { A.weak += 4; });
      ups.forEach(u => { const c = u.cost(); if (c <= 0 || used() + c <= budget) u.apply(); });
      let left = budget - used();
      const targets = [() => A.mixed < 30 && (A.mixed += 1), () => A.reflect < 33 && (A.reflect += 1)].concat(PR.map(p => () => A.drill[p] < 12 && (A.drill[p] += 1)));
      let guard = 0;
      while (left > 0 && guard < 600) { if (targets[guard % targets.length]()) left--; guard++; }
      if (left > 0) A.weak += left;
    }

    const blocks = [{ type: "diag", min: 5 }];
    let i = 0;
    while (i < ALL.length) {
      const p = ALL[i];
      if (read.has(p)) {
        const ps = [];
        while (i < ALL.length && read.has(ALL[i])) { ps.push(ALL[i]); i++; }
        blocks.push({ type: "drill", parts: ps, min: sum(ps.map(x => A.drill[x])) });
        const rr = ps.filter(x => A.reread[x]);
        if (rr.length) blocks.push({ type: "reread", parts: rr, min: sum(rr.map(x => A.reread[x])) });
      } else {
        blocks.push({ type: "read", part: p, mode: A.mode[p], min: A.read[p] });
        blocks.push({ type: "drill", parts: [p], min: A.drill[p] });
        i++;
      }
    }
    if (A.mixed) blocks.push({ type: "mixed", min: A.mixed });
    blocks.push({ type: "reflect", min: A.reflect });
    blocks.push({ type: "weak", min: A.weak });
    if (A.video) blocks.push({ type: "video", min: A.video });
    blocks.push({ type: "bilan", min: 3 });
    for (let k = 1; k <= pauses; k++) {
      const target = Dur * k / (pauses + 1);
      let acc = 0, best = -1, bd = Infinity;
      for (let j = 0; j < blocks.length - 1; j++) {
        acc += blocks[j].min;
        if (blocks[j].type === "read" || blocks[j].type === "pause" || blocks[j + 1].type === "pause") continue;
        const d = Math.abs(acc - target);
        if (d < bd) { bd = d; best = j + 1; }
      }
      if (best > 0) blocks.splice(best, 0, { type: "pause", min: 5 });
    }
    return { blocks, duration: Dur, compressed, expressParts: unread.filter(x => A.mode[x] === "express") };
  }

  const romanList = ps => ps.length === 1 ? U.one + " " + PARTS[ps[0]].roman : U.many + " " + PARTS[ps[0]].roman + " à " + PARTS[ps[ps.length - 1]].roman;
  const nItems = min => Math.max(4, Math.round(min * 60 / 50));
  const nBuild = min => Math.max(2, Math.round(min / 2.5));
  function describe(b) {
    const ex = B.exam || {};
    switch (b.type) {
      case "diag": return { title: "Diagnostic éclair", desc: "10 questions, sans réviser avant.", act: "Lancer le diagnostic" };
      case "read": return B.course
        ? { title: "Cours · " + U.one + " " + PARTS[b.part].roman, desc: RD(b.part).text[b.mode], why: (B.plan.why || {})[b.part], list: RD(b.part).look, act: "Ouvrir le cours", eyebrow: "Cours · lecture " + MODE_LABEL[b.mode].toLowerCase() }
        : { title: "Lecture · " + U.one + " " + PARTS[b.part].roman, desc: RD(b.part).text[b.mode], why: (B.plan.why || {})[b.part], list: RD(b.part).look, act: "Ouvrir le guide de lecture", eyebrow: "Lecture " + MODE_LABEL[b.mode].toLowerCase() };
      case "reread": return { title: "Relecture ciblée · " + romanList(b.parts), desc: "Les fiches en rouge ou en orange, pas tout le cours.", act: "Ouvrir la carte" };
      case "drill": {
        const n = nItems(b.min);
        const fresh = b.parts.length === 1 && !S.plan.read.includes(b.parts[0]);
        return { title: "Exercices · " + romanList(b.parts), desc: (fresh ? "Juste après la lecture. " : "") + n + " exercices, environ 50 s chacun.", act: "Lancer " + n + " exercices", n };
      }
      case "mixed": { const n = Math.max(3, Math.round(b.min * 60 / 80)); return { title: "Schémas et liens", desc: "Schémas, ordres, associations, tableaux : " + n + " exercices.", act: "Lancer " + n + " exercices", n }; }
      case "reflect": { const k = nBuild(b.min); return B.course
        ? { title: "Sujets de dissertation", desc: k + " sujets : choisir les arguments, comparer au plan modèle.", why: ex.format ? "Épreuve : " + ex.format + "." : "", act: "Lancer " + k + " sujets", n: k }
        : { title: "Questions de réflexion", desc: k + " questions : choisir les arguments, comparer au plan modèle.", why: ex.format ? "Épreuve : " + ex.format + "." : "", act: "Lancer " + k + " questions", n: k }; }
      case "weak": return { title: "Points faibles", desc: "Refaire les exercices ratés.", act: "Refaire les erreurs" };
      case "video": return { title: "Vidéo ciblée", desc: "Une vidéo sur la notion la plus fragile.", act: "Ouvrir le bilan" };
      case "pause": return { title: "Pause", desc: "Cinq minutes, sans écran." };
      case "bilan": return { title: "Bilan et export", desc: "Préparation globale, export PDF ou texte.", act: "Voir le bilan" };
    }
    return { title: "" };
  }

  /* Temps de session : écoulé, restant, fin prévue */
  function runTimes() {
    const r = S.run, now = Date.now();
    const cur = r.blocks[r.idx];
    const curEnd = r.blockStart + cur.min * 60000;
    const rem = curEnd - now;
    const after = sum(r.blocks.slice(r.idx + 1).map(b => b.min)) * 60000;
    const left = Math.max(0, rem) + after;
    const elapsed = now - r.startedAt;
    return { rem, left, elapsed, end: now + left, progress: elapsed + left ? elapsed / (elapsed + left) : 0, curEnd };
  }

  /* Le plan en cours est recopié à part : sa pastille reste visible sur tout le site */
  function runBlk(b) {
    const d = describe(b), o = { t: d.title, min: b.min };
    if (b.type === "read" && B.course) o.keys = B.course.filter(p => p.part === b.part).map(p => B.id + "|" + p.id);
    else if (["diag", "drill", "mixed", "reflect", "weak"].includes(b.type)) o.ex = d.n || (b.type === "diag" ? 10 : 12);
    return o;
  }
  function mirrorRun() {
    if (!B || !S) return;
    const m = store.get(K_PRUN);
    if (S.run && S.run.blocks[S.run.idx]) store.set(K_PRUN, { book: B.id, title: B.meta.title, idx: S.run.idx, blockStart: S.run.blockStart, startedAt: S.run.startedAt, blocks: S.run.blocks.map(runBlk) });
    else if (m && m.book === B.id) { try { localStorage.removeItem(K_PRUN); } catch (e) { /* stockage indisponible */ } }
  }

  let PLAN_SEL = null;
  VIEWS.plan = function (root) {
    const running = !!S.run;
    if (running) PLAN_SEL = S.run.idx;
    root.innerHTML = `
    <section class="view plan">
      <div class="card plan-ctrl">
        <div class="eyebrow" id="durEyebrow">${running ? "Session en cours" : "Ce soir"}</div>
        <div class="display" id="durTxt"></div>
        <div class="sub" id="durSub">de révision avant l'épreuve.</div>
        ${running ? `<div class="run-bar"><i id="runProg"></i></div>` : `<div class="range"><input type="range" id="dur" min="30" max="180" step="5" value="${S.plan.duration}" aria-label="Durée de révision"></div>
        <div class="range-scale"><span style="left:0">30 min</span><span style="left:20%">1 h</span><span style="left:40%">1 h 30</span><span style="left:60%">2 h</span><span style="left:100%">3 h</span></div>`}
        <div class="ctrl-label">${esc(U.many.charAt(0).toUpperCase() + U.many.slice(1))} déjà ${B.course ? (U.fem ? "apprises" : "appris") : (U.fem ? "lues" : "lus")} </div>
        <div class="part-toggles" style="grid-template-columns:repeat(${Math.min(CH.length, 6)},1fr)">${CH.map(p => `<button class="ptog ${S.plan.read.includes(p) ? "on" : ""}" data-p="${p}" ${running ? "disabled" : ""} title="${esc(PARTS[p].title)}">${PARTS[p].roman}</button>`).join("")}</div>
        <div class="mix" id="mix"></div>
        <div class="set-line"><span>${nqLabel()}</span>${switchHTML("nq", noQ())}</div>
        <div class="ctrl-foot" id="ctrlFoot"></div>
      </div>
      <div class="card plan-tl">
        <div class="tl-head"><h3>Programme</h3><span id="tlRange" class="tabnum"></span></div>
        <ol class="tl" id="tl"></ol>
      </div>
      <div class="card plan-detail" id="pd"></div>
    </section>`;
    const slider = $("#dur");
    if (slider) {
      const setP = () => slider.style.setProperty("--p", ((slider.value - 30) / 150 * 100) + "%");
      setP();
      slider.addEventListener("input", () => { S.plan.duration = +slider.value; setP(); save(); refreshPlan(); });
    }
    $$(".ptog").forEach(b => b.addEventListener("click", () => {
      const p = +b.dataset.p, r = S.plan.read;
      S.plan.read = r.includes(p) ? r.filter(x => x !== p) : [...r, p].sort((a, c) => a - c);
      b.classList.toggle("on");
      save(); refreshPlan();
    }));
    bindSwitch("nq", v => { G[nqKey()] = v; save(); toast(v ? "Sans citations" : "Citations réactivées"); });
    refreshPlan();
  };
  function switchHTML(id, on) { return `<span class="switch ${on ? "on" : ""}" id="${id}" role="switch" aria-checked="${on}" tabindex="0"><i></i></span>`; }
  function bindSwitch(id, fn) {
    const el = $("#" + id); if (!el) return;
    const flip = () => { const v = !el.classList.contains("on"); el.classList.toggle("on", v); el.setAttribute("aria-checked", v); fn(v); };
    el.onclick = flip;
    el.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } };
  }
  function currentPlan() {
    if (S.run) return { blocks: S.run.blocks, duration: S.run.duration, compressed: S.run.compressed, expressParts: S.run.expressParts || [] };
    return buildPlan(S.plan.duration, S.plan.read);
  }
  function timesFor(blocks) {
    const out = [];
    if (S.run) {
      const r = S.run, t = runTimes();
      const starts = r.starts || [];
      for (let i = 0; i < r.idx; i++) out[i] = starts[i] != null ? starts[i] : r.startedAt;
      out[r.idx] = r.blockStart;
      let s = Math.max(t.curEnd, Date.now());
      for (let i = r.idx + 1; i < blocks.length; i++) { out[i] = s; s += blocks[i].min * 60000; }
      out.end = t.end;
    } else {
      let s = nextFive();
      blocks.forEach((b, i) => { out[i] = s; s += b.min * 60000; });
      out.end = s;
    }
    return out;
  }
  function refreshPlan() {
    const plan = currentPlan();
    const blocks = plan.blocks;
    const T = timesFor(blocks);
    if (PLAN_SEL == null || PLAN_SEL >= blocks.length) PLAN_SEL = S.run ? S.run.idx : 0;
    updatePlanClock();
    if (!S.run) { $("#durTxt").textContent = fmtDur(plan.duration); $("#tlRange").textContent = clock(T[0]) + " → " + clock(T.end); }
    const cats = {};
    blocks.forEach(b => { const c = CAT[b.type]; cats[c] = (cats[c] || 0) + b.min; });
    const order = ["read", "ex", "refl", "weak", "rest"].filter(c => cats[c]);
    $("#mix").innerHTML = `<div class="mix-bar">${order.map(c => `<i style="flex-grow:${cats[c]};background:${CAT_COLOR[c]}"></i>`).join("")}</div>
      <div class="mix-legend">${order.map(c => `<div><span class="sw" style="background:${CAT_COLOR[c]}"></span>${CAT_LABEL[c]}<b>${cats[c]} min</b></div>`).join("")}</div>`;
    let note = "";
    if (plan.compressed) note = `<p class="note warn">Trop court pour tout couvrir : l'essentiel seulement.</p>`;
    else if (plan.expressParts.length) note = `<p class="note">Lecture express : ${plan.expressParts.map(p => PARTS[p].roman).join(", ")}.</p>`;
    $("#ctrlFoot").innerHTML = note + (S.run
      ? `<button class="btn secondary" id="stopRun">Arrêter la session</button>`
      : `<button class="btn primary lg" id="startRun">Commencer maintenant</button>`);
    const sr = $("#startRun"); if (sr) sr.onclick = () => {
      const now = Date.now();
      S.run = { blocks: plan.blocks, duration: plan.duration, compressed: plan.compressed, expressParts: plan.expressParts, idx: 0, blockStart: now, startedAt: now, starts: [now], startPct: Math.round(globalScore() * 100) };
      PLAN_SEL = 0; save(); render();
    };
    const st = $("#stopRun"); if (st) st.onclick = () => { S.run = null; PLAN_SEL = 0; save(); render(); };

    $("#tl").innerHTML = blocks.map((b, i) => {
      const d = describe(b);
      const cls = ["tl-row", i === PLAN_SEL ? "sel" : "", S.run && i < S.run.idx ? "done" : "", S.run && i === S.run.idx ? "now" : "", b.type === "pause" ? "pause" : ""].join(" ");
      return `<li class="${cls}" data-i="${i}"><span class="tl-time">${clock(T[i])}</span><span class="tl-dot" style="background:${CAT_COLOR[CAT[b.type]]}"></span><span class="tl-title">${esc(d.title)}</span><span class="tl-min">${b.min} min</span></li>`;
    }).join("");
    $$("#tl .tl-row").forEach(li => li.addEventListener("click", () => { PLAN_SEL = +li.dataset.i; refreshPlan(); }));
    renderDetail(blocks, T);
    if (PENDING_STRIKE) {
      const ps = PENDING_STRIKE; PENDING_STRIKE = null;
      requestAnimationFrame(() => {
        const row = $(`#tl .tl-row[data-i="${ps.i}"]`), title = row && $(".tl-title", row);
        if (title) { title.style.textDecoration = "none"; const l = X.strike(title); setTimeout(() => { if (l) l.remove(); title.style.textDecoration = ""; }, 1400); }
        const target = $("#durTxt");
        if (ps.min > 0 && target) X.floatText(target, "− " + ps.min + " min", { color: "#6e6e73" });
      });
    }
  }
  let PENDING_STRIKE = null, PENDING_GAIN = null;
  function updatePlanClock() {
    if (!S || !S.run || VIEW !== "plan") return;
    const t = runTimes();
    const d = $("#durTxt"); if (!d) return;
    d.textContent = fmtHMS(t.left);
    const el = Math.floor(t.elapsed / 60000);
    $("#durSub").textContent = "restantes · " + (el < 60 ? el + " min" : Math.floor(el / 60) + " h " + String(el % 60).padStart(2, "0")) + " écoulée" + (el > 1 ? "s" : "") + " · fin vers " + clock(t.end);
    const pr = $("#runProg"); if (pr) pr.style.transform = `scaleX(${t.progress.toFixed(4)})`;
    $("#tlRange").textContent = "fin prévue " + clock(t.end);
    const T = timesFor(S.run.blocks);
    $$("#tl .tl-time").forEach((el, i) => { const v = clock(T[i]); if (el.textContent !== v) el.textContent = v; });
    const cd = $("#countdown"); if (cd) { cd.textContent = fmtClock(t.rem); cd.classList.toggle("late", t.rem < 0); }
    const pl = $("#pdLive");
    if (pl) { const h = liveHTML(LIVE.of(runBlk(S.run.blocks[S.run.idx]), S.run.blockStart)); if (pl.dataset.k !== h) { pl.innerHTML = h; pl.dataset.k = h; } }
  }
  function renderDetail(blocks, T) {
    const i = PLAN_SEL, b = blocks[i], d = describe(b);
    const isNow = S.run && i === S.run.idx;
    const cat = CAT[b.type];
    $("#pd").innerHTML = `
      <div class="pd-top"><span class="sw" style="background:${CAT_COLOR[cat]};width:10px;height:10px;border-radius:3px"></span><span class="eyebrow">${esc(d.eyebrow || CAT_LABEL[cat])} · étape ${i + 1} sur ${blocks.length}</span></div>
      <h2 class="pd-title">${esc(d.title)}</h2>
      <div class="pd-when">${clock(T[i])} → ${clock(T[i] + b.min * 60000)} · ${b.min} min</div>
      ${isNow ? `<div class="pd-run"><div><div class="small">En cours · temps restant sur ce bloc</div><div class="countdown tabnum" id="countdown">${fmtClock(runTimes().rem)}</div></div><button class="btn primary" id="nextBlock">Bloc suivant</button></div><div id="pdLive">${liveHTML(LIVE.of(runBlk(b), S.run.blockStart))}</div>` : ""}
      <p class="pd-desc">${esc(d.desc)}</p>
      ${d.list && d.list.length ? `<ul class="pd-list">${d.list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${d.why ? `<div class="pd-why">${esc(d.why)}</div>` : ""}
      <div class="pd-foot">${d.act ? `<button class="btn primary" id="act">${esc(d.act)}</button>` : ""}</div>`;
    const a = $("#act"); if (a) a.onclick = () => runAction(b);
    const nb = $("#nextBlock"); if (nb) nb.onclick = advanceRun;
  }
  function stepRun() {
    const now = Date.now();
    S.run.idx++;
    S.run.blockStart = now;
    (S.run.starts = S.run.starts || [])[S.run.idx] = now;
    if (S.run.idx >= S.run.blocks.length) { S.run = null; return true; }
    PLAN_SEL = S.run.idx;
    return false;
  }
  function advanceRun() {
    if (!S.run) return;
    const t = runTimes(), from = S.run.startPct;
    PENDING_STRIKE = { i: S.run.idx, min: Math.max(0, Math.round(t.rem / 60000)) };
    const finished = stepRun();
    save();
    if (finished) {
      PENDING_STRIKE = null; PLAN_SEL = 0;
      unlock("plan", "Plan terminé");
      PENDING_GAIN = from == null ? null : { from, to: Math.round(globalScore() * 100) };
      go("bilan");
      return;
    }
    if (VIEW === "plan") { refreshPlan(); renderPill(); } else go("plan");
  }
  function runAction(b) {
    const d = describe(b);
    const o = { origin: "plan" };
    switch (b.type) {
      case "diag": return startSession(Object.assign({ title: "Diagnostic éclair", ids: pickDiag() }, o));
      case "read": return go(B.course ? "cours" : "lecture", { part: b.part, mode: b.mode, fromPlan: true });
      case "reread": return go("carte", { part: b.parts[0] });
      case "drill": return startSession(Object.assign({ title: "Exercices · " + romanList(b.parts), ids: pickSmart(d.n, e => b.parts.includes(e.part)) }, o));
      case "mixed": return startSession(Object.assign({ title: "Schémas et liens", ids: pickSmart(d.n, e => VISUAL.includes(e.type)) }, o));
      case "reflect": return startSession(Object.assign({ title: B.course ? "Sujets de dissertation" : "Questions de réflexion", ids: pickBuild(d.n), from: "reflexion" }, o));
      case "weak": {
        const ids = errorIds().slice(0, 12);
        if (ids.length) return startSession(Object.assign({ title: "Erreurs à refaire", ids: shuffle(ids) }, o));
        toast("Aucune erreur enregistrée : mix intelligent à la place.");
        return startSession(Object.assign({ title: "Mix intelligent", ids: pickSmart(10) }, o));
      }
      default: return go("bilan");
    }
  }

  /* Pastille de séance (barre du haut, sur tout le site) : bloc en cours, avancement en direct, compte à rebours */
  function pillData() {
    const m = store.get(K_PRUN);
    if (!m || !Array.isArray(m.blocks) || !m.blocks[m.idx]) return null;
    /* Une séance d'un module (atelier…) déclare sa vue (m.view) et son lien de retour (m.href) */
    const here = m.href ? VIEW === m.view : !!(B && B.id === m.book && !SPACE_VIEWS.includes(VIEW));
    /* Hors du contenu, seulement une séance récente */
    if (!here && Date.now() - m.blockStart > 432e5) return null;
    /* Une séance de bac blanc en cours a la priorité hors de ce contenu (barre « ‹ Bac blanc ») */
    if (!here && document.body.classList.contains("has-bacrun")) return null;
    const now = Date.now(), cur = m.blocks[m.idx];
    const rem = m.blockStart + cur.min * 60000 - now, left = Math.max(0, rem) + sum(m.blocks.slice(m.idx + 1).map(b => b.min)) * 60000, el = now - m.startedAt;
    return { m, here, cur, rem, left, progress: el + left ? el / (el + left) : 0, lv: LIVE.of(cur, m.blockStart), k: m.book + "|" + m.idx + "|" + here };
  }
  function renderPill() {
    const slot = $("#pillSlot"); if (!slot) return;
    const d = pillData();
    if (!d) { slot.innerHTML = ""; slot.dataset.k = ""; return; }
    if (slot.dataset.k !== d.k || !$("#pill", slot)) {
      slot.dataset.k = d.k;
      slot.innerHTML = `<button class="pill" id="pill"><span class="pill-dot"></span><span class="pill-txt">${d.here ? "" : esc(d.m.title) + " · "}${esc(d.cur.t)}</span><span class="pill-live" hidden></span><span class="pill-time"></span><span class="pill-left"></span><i class="pill-prog"></i></button>`;
      $("#pill").onclick = () => { if (d.m.href) location.hash = d.m.href; else if (d.here) go("plan"); else location.hash = "#/" + d.m.book + "/plan"; };
    }
    tickPill(d);
  }
  function tickPill(d) {
    const p = $("#pill"); if (!p) return;
    p.classList.toggle("late", d.rem < 0);
    $(".pill-time", p).textContent = fmtClock(d.rem);
    $(".pill-left", p).textContent = "reste " + fmtLeft(d.left);
    $(".pill-prog", p).style.transform = `scaleX(${d.progress.toFixed(4)})`;
    const lv = $(".pill-live", p);
    lv.hidden = !d.lv;
    if (d.lv) { lv.textContent = liveTxt(d.lv); lv.className = "pill-live " + d.lv.st; }
    p.title = (d.m.href ? "Ouvrir · " + d.m.title : d.here ? "Voir le plan" : "Voir le plan · " + d.m.title) + (d.lv ? " · " + liveLong(d.lv) : "");
  }
  setInterval(() => {
    const d = pillData(), slot = $("#pillSlot");
    if (!d || !slot || slot.dataset.k !== d.k || !$("#pill")) { if (d || $("#pill")) renderPill(); } else tickPill(d);
    if (S && S.run) { const hr = $("#homeRun"); if (hr) hr.textContent = "Session en cours · reste " + fmtLeft(runTimes().left); }
    updatePlanClock();
  }, 1000);

  /* =========================================================
     Cours (leçons) : une idée par page, sans défilement
     ========================================================= */
  function coursePage(prm) {
    const C = B.course;
    let pg = prm.page && C.find(x => x.id === prm.page);
    if (!pg && prm.part != null) { const ps = C.filter(x => x.part === prm.part); pg = ps.find(x => !S.course.seen.includes(x.id)) || ps[0]; }
    return pg || C.find(x => x.id === S.course.last) || C[0];
  }
  function sideCardHTML(c) {
    switch (c.k) {
      case "q": return `<figure class="co-card q"><blockquote>« ${md(c.t)} »</blockquote>${c.a ? `<figcaption>${esc(c.a)}</figcaption>` : ""}</figure>`;
      case "def": return `<div class="co-card def"><span class="tg">Définition</span><b>${esc(c.w)}</b><p>${md(c.t)}</p></div>`;
      case "ex": return `<div class="co-card ex"><span class="tg">${esc(c.w || "Exemple")}</span><p>${md(c.t)}</p></div>`;
      case "plus": return `<div class="co-card plus"><span class="tg">${esc(!c.w || c.w === "Complément" ? "Pour aller plus loin" : c.w)}</span><p>${md(c.t)}</p></div>`;
      case "warn": return `<div class="co-card warn"><span class="tg">Attention</span><p>${md(c.t)}</p></div>`;
    }
    return "";
  }
  function swipe(el, fn) {
    if (!el) return;
    let s = null;
    el.addEventListener("touchstart", e => { s = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() } : null; }, { passive: true });
    el.addEventListener("touchend", e => {
      if (!s) return;
      const t = e.changedTouches[0], dx = t.clientX - s.x, dy = t.clientY - s.y, dt = Date.now() - s.t;
      s = null;
      if (Math.abs(dx) > 70 && Math.abs(dy) < 45 && dt < 700 && !String(window.getSelection() || "")) fn(dx < 0 ? 1 : -1);
    }, { passive: true });
  }
  VIEWS.cours = function (root, prm) {
    const C = B.course;
    const pg = coursePage(prm);
    const i = pg.i, prev = C[i - 1], next = C[i + 1];
    const seen = S.course.seen;
    if (!seen.includes(pg.id)) seen.push(pg.id);
    S.course.last = pg.id;
    LIVE.page(B.id, pg.id);
    /* Une partie lue en entier compte comme « apprise » dans le plan */
    if (pg.part && !S.run && C.filter(x => x.part === pg.part).every(x => seen.includes(x.id)) && !S.plan.read.includes(pg.part)) S.plan.read = [...S.plan.read, pg.part].sort((a, b) => a - b);
    save();
    const endOfPart = !next || next.part !== pg.part;
    const cur = S.run && S.run.blocks[S.run.idx];
    const planRead = !!(cur && cur.type === "read" && cur.part === pg.part);
    const pl = pg.part ? U.one + " " + PARTS[pg.part].roman : ctxLabel().toLowerCase();
    const nSeen = C.filter(x => seen.includes(x.id)).length;
    const tocPart = p => {
      const ps = C.filter(x => x.part === p), n = ps.filter(x => seen.includes(x.id)).length, open = p === pg.part;
      let sec = null;
      const items = open ? ps.map(x => { const h = x.sec !== sec && x.sec !== ctxLabel() ? `<div class="co-sec">${esc(x.sec)}</div>` : ""; sec = x.sec; return h + `<button class="co-item ${x === pg ? "on" : ""} ${seen.includes(x.id) ? "seen" : ""}" data-page="${x.id}"><span class="ck">${ICON.check}</span><span class="t">${esc(x.title)}</span></button>`; }).join("") : "";
      return `<div class="co-part ${open ? "open" : ""}"><button class="co-ph" data-ppart="${p}"><span class="r">${p ? PARTS[p].roman : "§"}</span><span class="t">${esc(p ? PARTS[p].label : ctxLabel())}</span><span class="n tabnum">${n}/${ps.length}</span></button>${items}</div>`;
    };
    const body = pg.body.map(b => Array.isArray(b) ? `<ul>${b.map(li => `<li>${mdc(li)}</li>`).join("")}</ul>` : `<p>${mdc(b)}</p>`).join("");
    const side = pg.side || [];
    const fiches = (pg.ns || []).filter(n => NOTIONS[n]).map(n => `<button class="chip co-fiche" data-fiche="${n}" title="Ouvrir la fiche"><span class="dot ${status(mastery(n))}"></span>${esc(NOTIONS[n].title)}</button>`).join("");
    const where = pg.part ? PARTS[pg.part].roman + " · " + PARTS[pg.part].label + (pg.sec ? " · " + pg.sec : "") : ctxLabel();
    root.innerHTML = `
    <section class="view cours">
      <nav class="card co-toc" aria-label="Sommaire du cours">
        <div class="co-prog"><div class="top"><span>Cours lu</span><b class="tabnum">${nSeen} / ${C.length}</b></div><div class="bar"><i style="width:${Math.round(nSeen / C.length * 100)}%"></i></div></div>
        <div class="co-list">${[0].concat(CH).filter(p => C.some(x => x.part === p)).map(tocPart).join("")}</div>
        <div class="co-legend" aria-label="Repères de lecture"><mark class="hl">idée clé</mark><b>notion</b><span class="au">auteur</span><i class="wk">œuvre</i></div>
      </nav>
      <article class="card co-page ${G.skim ? "skim" : ""}" id="coPage">
        <header class="co-head"><span class="eyebrow accent">${esc(where)}</span>${pg.extra ? `<span class="tag ghost">Pour aller plus loin</span>` : ""}<button class="co-skim ${G.skim ? "on" : ""}" id="coSkim" title="Lecture rapide : seules les idées clés restent en avant" aria-pressed="${!!G.skim}"><i></i>Lecture rapide</button><span class="co-count tabnum">${i + 1} / ${C.length}</span></header>
        <h1 class="co-title">${esc(pg.title)}</h1>
        <p class="co-lead">${mdc(pg.lead)}</p>
        <div class="co-grid">
          <div class="co-body">${body}</div>
          <aside class="co-side">${side.map(sideCardHTML).join("")}<div class="co-key"><b>À retenir</b><span>${md(pg.key)}</span></div></aside>
        </div>
        <footer class="co-foot">
          <div class="co-nav">
            <button class="btn secondary" id="coPrev" ${prev ? "" : "disabled"} aria-label="Page précédente">${ICON.back}<span class="hide-sm">Précédente</span></button>
            <div class="co-fiches">${fiches}</div>
            ${endOfPart ? `<button class="btn ${next ? "secondary" : "primary"}" id="coTest">${planRead ? "Exercices" : "S'entraîner · " + esc(pl)}</button>` : ""}
            ${next ? `<button class="btn primary" id="coNext" aria-label="Page suivante"><span>${endOfPart ? "Partie suivante" : "Suivante"}</span>${ICON.chev}</button>` : ""}
          </div>
        </footer>
      </article>
    </section>`;
    const goPage = id => go("cours", { page: id });
    $("#coPrev").onclick = () => { if (prev) goPage(prev.id); };
    const nx = $("#coNext"); if (nx) nx.onclick = () => goPage(next.id);
    const ct = $("#coTest"); if (ct) ct.onclick = () => {
      if (planRead) { stepRun(); save(); }
      startSession({ title: "Exercices · " + pl, ids: pickSmart(planRead ? 6 : G.len, e => e.part === pg.part), origin: planRead || S.run ? "plan" : null });
    };
    $$(".co-item", root).forEach(b => b.onclick = () => goPage(b.dataset.page));
    $$(".co-ph", root).forEach(b => b.onclick = () => { const p = +b.dataset.ppart; if (p !== pg.part) go("cours", { part: p }); });
    const list = $(".co-list", root), on = $(".co-item.on", root);
    if (list && on && list.scrollHeight > list.clientHeight + 4) list.scrollTop = Math.max(0, on.offsetTop - list.clientHeight / 2);
    X.fillBars($$(".co-prog .bar i", root));
    /* Les idées clés se surlignent l'une après l'autre, comme au feutre */
    $$(".co-lead mark.hl, .co-body mark.hl", root).forEach((m, k) => m.style.setProperty("--i", k));
    const page = $("#coPage", root);
    if (G.fx && !(window.FX && FX.reduced())) page.classList.add("draw");
    $("#coSkim", root).onclick = e => { G.skim = !G.skim; save(); page.classList.toggle("skim", G.skim); e.currentTarget.classList.toggle("on", G.skim); e.currentTarget.setAttribute("aria-pressed", G.skim); };
    if (SEARCH_HIT && SEARCH_HIT.page === pg.id) { const toks = SEARCH_HIT.toks; SEARCH_HIT = null; setTimeout(() => markHits(page, toks), 60); }
    swipe($("#coPage", root), d => { if (d > 0 && next) goPage(next.id); if (d < 0 && prev) goPage(prev.id); });
  };

  /* =========================================================
     Recherche : dans le contenu ouvert, et dans toute la bibliothèque
     quand elle comptera assez de leçons
     ========================================================= */
  const SEARCH_GLOBAL_MIN = 6;   /* nombre de leçons à partir duquel la recherche couvre toute la bibliothèque */
  const SEARCH_DELAY = 800;      /* petit temps de recherche, le temps de l'animation */
  const SK = { cours: "Leçon", fiche: "Fiche", exo: "Exo", train: "Entraînement" };
  const SK_ORDER = { cours: 4, fiche: 3, train: 2, exo: 1 };
  const FILTER_WORDS = { exo: "exo", exos: "exo", exercice: "exo", exercices: "exo", fiche: "fiche", fiches: "fiche", lecon: "cours", lecons: "cours", cours: "cours", page: "cours", entrainement: "train", sujet: "train", sujets: "train" };
  let SEARCH = { q: "", f: "all", shown: 4, res: { toks: [], list: [] }, sel: -1, timer: 0 };
  let SEARCH_HIT = null;
  const globalSearch = () => TCLIB.filter(m => m.type === "lecon").length >= SEARCH_GLOBAL_MIN;
  /* minuscules sans accents, en gardant la longueur (pour surligner au bon endroit) */
  function fold(s) { let o = ""; for (const c of String(s == null ? "" : s).toLowerCase()) o += c === "’" ? "'" : [...c.normalize("NFD")][0]; return o; }
  const tokSrc = t => rxEsc(t).replace(/oe/g, "(?:oe|œ)").replace(/ae/g, "(?:ae|æ)");
  const tokRx = toks => new RegExp(toks.map(tokSrc).join("|"), "g");
  const stripMk = s => String(s == null ? "" : s).replace(/\*|==/g, "");
  function exText(e) {
    return [e.q, e.s, e.f, e.b, e.quote, e.passage, e.text && e.text.replace(/\[\[(.+?)\]\]/g, (_, a) => a.split("|")[0]), (e.options || []).join(" "),
      (e.items || []).map(i => typeof i === "string" ? i : i.t).join(" "), (e.pairs || []).map(p => p.l + " " + p.r).join(" "), (e.buckets || []).join(" "),
      (e.rows || []).map(r => r.t).join(" "), (e.nodes || []).map(n => n.t || n.slot || "").join(" "), e.explain].filter(Boolean).join(" · ");
  }
  function buildIndex(bk) {
    if (bk._idx) return bk._idx;
    const D = [], L = !!bk.course;
    const pl = p => !bk.parts[p] ? "" : p ? bk.parts[p].roman + " · " + bk.parts[p].label : bk.parts[0].label;
    (bk.course || []).forEach(pg => D.push({ k: "cours", title: pg.title, sub: pl(pg.part) + (pg.part && pg.sec ? " · " + pg.sec : ""),
      text: stripMk([pg.lead].concat(pg.body.flat(), (pg.side || []).map(c => [c.w, c.t, c.a].filter(Boolean).join(" ")), pg.key).join(" ")), go: { page: pg.id } }));
    Object.keys(bk.notions).forEach(id => { const n = bk.notions[id]; D.push({ k: "fiche", title: n.title, sub: pl(n.part), text: [n.essentiel].concat(n.retenir || [], n.citation ? "« " + n.citation + " »" : [], n.piege || []).join(" "), go: { fiche: id } }); });
    bk.exercises.forEach(e => {
      if (e.type === "build") D.push({ k: "train", title: e.q, sub: L ? "Sujet de dissertation" : "Question de réflexion", text: [e.prob].concat(e.plan || [], e.cit || [], e.els.map(x => x.t)).join(" "), go: { ex: e.id, from: "reflexion" } });
      else if (e.passage) D.push({ k: "train", title: "Texte · " + (e.src || ""), sub: "Explication de texte", text: e.passage + " · " + e.q, go: { ex: e.id, from: "reflexion" } });
      else D.push({ k: "exo", title: clip(shortQ(e), 120), sub: TYPES[e.type].label, text: exText(e), go: { ex: e.id } });
    });
    if (bk.kit) bk.kit.quotes.forEach(q => D.push({ k: "train", title: "Citation clé · " + q.who, sub: "Kit de citations", text: "« " + q.t + " » " + q.sens + " " + q.pivot + " " + q.usages.map(u => u.th + " : " + u.t).join(" "), go: { view: "citations" } }));
    [
      ["Mix intelligent", "Entraînement", "mix intelligent série exercices recommandés notions fragiles", { mode: "smart" }],
      ["Diagnostic éclair", "Entraînement", "diagnostic test rapide angles morts début", { mode: "diag" }],
      ["Erreurs à refaire", "Entraînement", "erreurs refaire corriger rater", { mode: "errs" }],
      ["Simulation d'épreuve", L ? "Appliquer" : "Réflexion", "simulation épreuve examen bac dissertation sujets", { mode: "sim" }],
      ["Plan de révision", "Plan", "plan révision emploi du temps durée minuté soirée", { view: "plan" }],
      ["Bilan et export", "Bilan", "bilan export pdf ia chatgpt claude maîtrise progression", { view: "bilan" }]
    ].concat(L ? [["La méthode de la dissertation", "Appliquer", "méthode dissertation problématique plan argument explication de texte thèse", { mode: "method" }]] : [],
      bk.kit ? [["Kit de citations", "Appliquer", "citations clés apprendre retenir ponts relier sujet répétition espacée", { view: "citations" }]] : [])
      .forEach(([title, sub, text, go]) => D.push({ k: "train", title, sub, text, go, mode: true }));
    D.forEach(d => { d.book = bk.id; d.ft = fold(d.title); d.fx = fold(d.text); });
    return (bk._idx = D);
  }
  function parseFilter(q) {
    const m = q.match(/^\s*([^\s:]+)\s*:\s*/);
    const f = m && FILTER_WORDS[fold(m[1])];
    return f ? { q: q.slice(m[0].length), f } : { q, f: null };
  }
  function runSearch(q, f, books) {
    const toks = fold(q).split(/[\s,;:!?«»"()]+/).map(t => t.replace(/^['-]+|['-]+$/g, "")).filter(t => t.length >= 2);
    if (!toks.length) return { toks, list: [] };
    const rxs = toks.map(t => new RegExp(tokSrc(t))), whole = fold(q).trim(), out = [];
    books.forEach(bk => buildIndex(bk).forEach(d => {
      if (f !== "all" && d.k !== f) return;
      let sc = 0;
      for (const r of rxs) { const inT = r.test(d.ft); if (!inT && !r.test(d.fx)) return; sc += inT ? 5 : 1; }
      if (whole.length > 3) sc += d.ft.includes(whole) ? 6 : d.fx.includes(whole) ? 3 : 0;
      if (d.mode) sc -= 0.5;
      out.push({ d, sc: sc + SK_ORDER[d.k] * 0.01 });
    }));
    out.sort((a, b) => b.sc - a.sc);
    return { toks, list: out.map(x => x.d) };
  }
  function markAll(text, toks) {
    const rx = tokRx(toks), ft = fold(text);
    let out = "", last = 0, m;
    while ((m = rx.exec(ft))) {
      if (!m[0].length) { rx.lastIndex++; continue; }
      out += esc(text.slice(last, m.index)) + "<mark>" + esc(text.slice(m.index, m.index + m[0].length)) + "</mark>";
      last = m.index + m[0].length;
    }
    return out + esc(text.slice(last));
  }
  function snippet(text, toks) {
    const m = tokRx(toks).exec(fold(text));
    let a = 0;
    if (m && m.index > 45) { const sp = text.lastIndexOf(" ", m.index - 40); a = sp < 0 ? m.index - 40 : sp + 1; }
    let b = Math.min(text.length, a + 140);
    if (b < text.length) { const sp = text.lastIndexOf(" ", b); if (sp > a + 50) b = sp; }
    return (a > 0 ? "…" : "") + markAll(text.slice(a, b), toks) + (b < text.length ? "…" : "");
  }
  function searchBooks(cb) {
    if (B && !SPACE_VIEWS.includes(VIEW)) return cb([B]);
    let left = TCLIB.length; const out = [];
    if (!left) return cb(out);
    TCLIB.forEach(m => loadBook(m.id, () => { if (BOOKS[m.id]) out.push(BOOKS[m.id]); if (!--left) cb(out); }));
  }
  function renderSearch(inBook) {
    const slot = $("#searchSlot");
    const on = !!inBook || globalSearch();
    document.body.classList.toggle("has-search", on);
    if (!on) { slot.innerHTML = ""; return; }
    const L = inBook ? !!B.course : true;
    if (!L && SEARCH.f === "cours") SEARCH.f = "all";
    const filters = [["all", "Tout"]].concat(L ? [["cours", "Leçon"]] : [], [["fiche", "Fiches"], ["exo", "Exos"], ["train", "Entraînement"]]);
    slot.innerHTML = `<div class="search" id="search">
      <div class="sbox"><button class="s-ico" id="sIco" aria-label="Rechercher" title="Rechercher (/)">${ICON.search}</button><input id="sq" type="search" enterkeyhint="search" placeholder="Chercher dans ${esc(inBook ? B.meta.title : "la bibliothèque")}" autocomplete="off" spellcheck="false" aria-label="Rechercher"><kbd class="s-k">/</kbd><i class="s-load"></i></div>
      <div class="spop" id="spop" hidden><div class="s-filters" id="sFil">${filters.map(([k, l]) => `<button data-f="${k}" class="${SEARCH.f === k ? "on" : ""}">${l}</button>`).join("")}</div><div class="s-res" id="sres"></div></div>
    </div>`;
    const box = $("#search"), inp = $("#sq"), pop = $("#spop");
    inp.value = SEARCH.q;
    const sb = $(".sbox", box), unscroll = () => { sb.scrollLeft = 0; };
    sb.addEventListener("scroll", unscroll);
    const openIt = () => { if (box.classList.contains("open")) return; box.classList.add("open"); pop.hidden = false; unscroll(); if (SEARCH.res.list.length && SEARCH.q.trim()) showResults(false); else showHint(); };
    inp.addEventListener("focus", openIt);
    $("#sIco").onclick = () => { openIt(); inp.focus({ preventScroll: true }); };
    inp.addEventListener("input", () => { openIt(); SEARCH.q = inp.value; queueSearch(); });
    inp.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.preventDefault(); if (inp.value) { inp.value = ""; SEARCH.q = ""; SEARCH.res = { toks: [], list: [] }; showHint(); } else closeSearch(); return; }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); moveSel(e.key === "ArrowDown" ? 1 : -1); return; }
      if (e.key === "Enter") { e.preventDefault(); const it = $$(".s-item", pop)[Math.max(0, SEARCH.sel)]; if (it) it.click(); }
    });
    $$("#sFil button").forEach(b => b.onclick = () => { const pf = parseFilter(SEARCH.q); if (pf.f) { inp.value = SEARCH.q = pf.q; } setFilter(b.dataset.f); inp.focus({ preventScroll: true }); if (SEARCH.q.trim()) queueSearch(true); else showHint(); });
  }
  function setFilter(f) { SEARCH.f = f; $$("#sFil button").forEach(x => x.classList.toggle("on", x.dataset.f === f)); }
  function closeSearch() {
    const box = $("#search"); if (!box) return;
    box.classList.remove("open", "loading"); $("#spop").hidden = true; clearTimeout(SEARCH.timer);
    const i = $("#sq"); if (i && document.activeElement === i) i.blur();
  }
  document.addEventListener("pointerdown", e => { const box = $("#search"); if (box && box.classList.contains("open") && !box.contains(e.target)) closeSearch(); });
  function moveSel(d) {
    const items = $$("#sres .s-item"); if (!items.length) return;
    SEARCH.sel = (SEARCH.sel + d + items.length) % items.length;
    items.forEach((it, i) => it.classList.toggle("sel", i === SEARCH.sel));
    items[SEARCH.sel].scrollIntoView({ block: "nearest" });
  }
  function showHint() {
    const res = $("#sres"); if (!res) return;
    const sug = B && B.kit ? B.kit.quotes.slice(0, 3).map(q => q.who) : B ? NIDS.slice(1, 4).map(id => clip(NOTIONS[id].title, 28)) : [];
    res.innerHTML = `<div class="s-hint"><p>Notion, auteur, exemple, citation. « exo: » pour les exercices.</p>${sug.length ? `<div class="s-sug">${sug.map(s => `<button class="chip" data-sug="${esc(s)}">${esc(s)}</button>`).join("")}</div>` : ""}</div>`;
    $$("[data-sug]", res).forEach(b => b.onclick = () => { const i = $("#sq"); i.value = b.textContent; SEARCH.q = i.value; i.focus(); queueSearch(true); });
  }
  function queueSearch(now) {
    clearTimeout(SEARCH.timer);
    const box = $("#search"); if (!box) return;
    const pf = parseFilter(SEARCH.q);
    if (pf.f && pf.f !== SEARCH.f) setFilter(pf.f);
    const q = pf.q.trim();
    if (fold(q).replace(/[^a-z0-9œæ]/g, "").length < 2) { box.classList.remove("loading"); SEARCH.res = { toks: [], list: [] }; showHint(); return; }
    SEARCH.timer = setTimeout(() => {
      const key = SEARCH.q + "|" + SEARCH.f, t0 = Date.now(), delay = G.fx ? SEARCH_DELAY : 0;
      box.classList.add("loading");
      $("#sres").innerHTML = `<div class="s-wait"><span>Recherche dans ${esc(B && !SPACE_VIEWS.includes(VIEW) ? B.meta.title : "la bibliothèque")}</span><i></i><i></i><i></i></div><div class="s-skel"><i></i><i></i><i></i></div>`;
      searchBooks(books => {
        const r = runSearch(q, SEARCH.f, books);
        SEARCH.timer = setTimeout(() => {
          if (SEARCH.q + "|" + SEARCH.f !== key || !$("#search")) return;
          $("#search").classList.remove("loading");
          SEARCH.res = r; SEARCH.shown = 4; SEARCH.sel = -1;
          showResults(true);
        }, Math.max(0, delay - (Date.now() - t0)));
      });
    }, now ? 0 : 220);
  }
  function showResults(anim) {
    const res = $("#sres"); if (!res) return;
    const { list, toks } = SEARCH.res;
    if (!list.length) { res.innerHTML = `<div class="s-empty"><b>Rien trouvé.</b><span>${SEARCH.f !== "all" ? "Essayer sans filtre." : "Essayer un auteur ou une notion."}</span></div>`; return; }
    const shown = list.slice(0, SEARCH.shown), multi = new Set(list.map(d => d.book)).size > 1;
    res.innerHTML = `<div class="s-count">${list.length} résultat${list.length > 1 ? "s" : ""}</div>` + shown.map((d, i) => `<button class="s-item" data-i="${i}"><span class="s-pill ${d.k}">${SK[d.k]}</span><span class="s-main"><b>${markAll(d.title, toks)}</b><span class="s-sub">${esc(d.sub)}${multi ? " · " + esc(BOOKS[d.book].meta.title) : ""}</span>${d.mode ? "" : `<span class="s-snip">${snippet(d.text, toks)}</span>`}</span></button>`).join("")
      + (list.length > shown.length ? `<button class="s-more" id="sMore">Afficher plus <span>${list.length - shown.length}</span></button>` : "");
    $$(".s-item", res).forEach(b => b.onclick = () => pickResult(shown[+b.dataset.i]));
    const more = $("#sMore", res);
    if (more) more.onclick = () => { const from = SEARCH.shown; SEARCH.shown += 4; showResults(false); X.stagger($$(".s-item", res).slice(from), { y: 6, step: 50 }); $("#sq").focus({ preventScroll: true }); };
    if (anim) X.stagger($$(".s-item", res), { y: 8, step: 60 });
  }
  function pickResult(d) {
    const toks = SEARCH.res.toks;
    closeSearch();
    const act = () => {
      const g = d.go;
      if (g.page) { SEARCH_HIT = { page: g.page, toks }; P = null; go("cours", { page: g.page }); }
      else if (g.fiche) openFiche(g.fiche);
      else if (g.ex) {
        const e = EX[g.ex]; if (!e) return;
        const solo = e.type === "build" || e.passage;
        const more = solo ? [] : pickSmart(3, x => x.id !== e.id && x.type !== "build" && x.nlist.some(n => e.nlist.includes(n)));
        startSession({ title: solo ? (e.type === "build" ? (B.course ? "Sujet de dissertation" : "Question de réflexion") : "Explication de texte") : "Recherche · " + clip(NOTIONS[e.nlist[0]] ? NOTIONS[e.nlist[0]].title : "exercices", 40), ids: [e.id].concat(more), from: g.from || "train" });
      }
      else if (g.view) { P = null; go(g.view, {}); }
      else if (g.mode) runMode(g.mode);
    };
    if (!B || B.id !== d.book) loadBook(d.book, err => { if (!err) { useBook(d.book); act(); } });
    else act();
  }
  function runMode(m) {
    if (m === "smart") startSession({ title: "Mix intelligent", ids: pickSmart(G.len) });
    else if (m === "diag") startSession({ title: "Diagnostic éclair", ids: pickDiag() });
    else if (m === "errs") { const ids = errorIds(); if (!ids.length) return toast("Aucune erreur à refaire."); startSession({ title: "Erreurs à refaire", ids: shuffle(ids.slice(0, Math.max(G.len, 12))) }); }
    else if (m === "sim") startSession({ title: "Simulation d'épreuve", ids: pickBuild(B.course ? 3 : 4), from: "reflexion" });
    else if (m === "method") openMethod();
  }
  /* Arrivée sur une page du cours depuis la recherche : les mots trouvés s'allument */
  function markHits(root, toks) {
    if (!root || !toks.length) return;
    const rx = tokRx(toks), nodes = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) if (!n.parentElement.closest(".co-nav, .co-head, button")) nodes.push(n);
    const hits = [];
    nodes.forEach(node => {
      const t = node.nodeValue, ft = fold(t), frag = document.createDocumentFragment();
      let m, last = 0, any = false; rx.lastIndex = 0;
      while ((m = rx.exec(ft))) {
        if (!m[0].length) { rx.lastIndex++; continue; }
        any = true;
        frag.appendChild(document.createTextNode(t.slice(last, m.index)));
        const mk = document.createElement("mark"); mk.className = "hit"; mk.textContent = t.slice(m.index, m.index + m[0].length);
        frag.appendChild(mk); hits.push(mk); last = m.index + m[0].length;
      }
      if (any) { frag.appendChild(document.createTextNode(t.slice(last))); node.parentNode.replaceChild(frag, node); }
    });
    if (!hits.length) return;
    hits[0].scrollIntoView({ block: "center", behavior: "smooth" });
    setTimeout(() => hits.forEach(h => h.classList.add("on")), 40);
    setTimeout(() => hits.forEach(h => h.classList.remove("on")), 2800);
  }

  /* =========================================================
     Kit de citations : peu de citations, reliées entre elles,
     adaptables à tous les sujets, apprises par répétition espacée
     ========================================================= */
  const KIT_INT = [0, 10 * 60e3, 864e5, 3 * 864e5, 7 * 864e5, 21 * 864e5]; /* délai de retour selon la boîte (0 à 5) */
  let KIT_TAB = "ponts", KIT_TH = null;
  const kitQuotes = () => B.kit.quotes.slice(0, Math.min(Math.max(2, G.kitN || 3), B.kit.quotes.length));
  const kitState = q => Object.assign({ box: 0, due: 0 }, (S.kit || {})[q.id]);
  const bridgeOf = (i, mask) => B.kit.bridges[i].replace("{B}", mask ? "…" : B.kit.quotes[i + 1].who);
  function relTime(ts) {
    const d = ts - Date.now(); if (d <= 0) return "à revoir";
    const m = Math.round(d / 60000); if (m < 60) return "dans " + Math.max(1, m) + " min";
    const h = Math.round(m / 60); if (h < 24) return "dans " + h + " h";
    return "dans " + Math.round(h / 24) + " j";
  }
  function kitThemes(qs) {
    const c = {}; qs.forEach(q => q.usages.forEach(u => { c[u.th] = (c[u.th] || 0) + 1; }));
    return Object.keys(c).sort((a, b) => c[b] - c[a] || a.localeCompare(b, "fr"));
  }
  VIEWS.citations = function (root) {
    if (!B.kit) return go("reflexion");
    const qs = kitQuotes(), N = qs.length, now = Date.now();
    const due = qs.filter(q => kitState(q).due <= now);
    const themes = kitThemes(qs);
    if (KIT_TH !== "*" && !themes.includes(KIT_TH)) KIT_TH = themes[0];
    const qCard = (q, i) => {
      const st = kitState(q);
      return `<li class="ci-q" title="${esc(q.sens)}"><span class="ci-num">${i + 1}</span><div class="ci-body"><blockquote>« ${esc(q.t)} »</blockquote><div class="ci-a">${esc(q.a)}</div><div class="ci-sens">${esc(q.sens)}</div></div>
        <div class="ci-st" title="Boîte ${st.box} sur 5"><span class="ci-box">${[1, 2, 3, 4, 5].map(k => `<i class="${st.box >= k ? "on" : ""}"></i>`).join("")}</span><span class="ci-due ${st.due <= now ? "now" : ""}">${st.box ? relTime(st.due) : "nouvelle"}</span></div></li>`;
    };
    const sideHTML = () => {
      const chain = qs.map((q, i) => `<div class="ci-node"><span class="ci-num">${i + 1}</span><div><b>${esc(q.who)}</b><span>${esc(q.role)}</span></div></div>${i < N - 1 ? `<div class="ci-bridge"><p>${esc(bridgeOf(i))}</p></div>` : ""}`).join("");
      const adapt = qs.map(q => {
        const u = KIT_TH === "*" ? null : q.usages.find(x => x.th === KIT_TH);
        return `<li><p><span class="ci-who">${esc(q.who)}${u || KIT_TH === "*" ? "" : " · pont général"}</span>${esc(u ? u.t : q.pivot)}</p></li>`;
      }).join("");
      return `<div class="segmented" id="kitTab"><button data-t="ponts" class="${KIT_TAB === "ponts" ? "on" : ""}">Les ponts</button><button data-t="adapt" class="${KIT_TAB === "adapt" ? "on" : ""}">Adapter à un sujet</button></div>
        ${KIT_TAB === "ponts"
          ? `<div class="ci-chain ${N >= 4 ? "tight" : ""}">${chain}</div>`
          : `<div class="ci-themes">${themes.map((t, i) => `<button class="chip ${t === KIT_TH ? "on" : ""}" data-th="${i}">${esc(capFirst(t))}</button>`).join("")}<button class="chip ${KIT_TH === "*" ? "on" : ""}" data-th="*">Autre sujet</button></div>
             <div class="ci-adapt"><h4>${KIT_TH === "*" ? "Pour n'importe quel sujet : le pivot de chaque citation" : "Pour un sujet sur " + esc(KIT_TH) + ", dans l'ordre du fil"}</h4><ol>${adapt}</ol></div>`}`;
    };
    const paintSide = anim => {
      const side = $("#ciSide", root), sl = $(".ci-themes", side), keep = sl ? sl.scrollLeft : 0;
      side.innerHTML = sideHTML();
      const th = $(".ci-themes", side); if (th) th.scrollLeft = keep;
      $$("#kitTab button", side).forEach(b => b.onclick = () => { if (KIT_TAB === b.dataset.t) return; KIT_TAB = b.dataset.t; paintSide(true); });
      $$("[data-th]", side).forEach(b => b.onclick = () => { KIT_TH = b.dataset.th === "*" ? "*" : themes[+b.dataset.th]; paintSide(true); });
      if (anim) X.stagger($$(".ci-node, .ci-bridge, .ci-adapt li", side), { y: 6, step: 45 });
    };
    root.innerHTML = `
    <section class="view citations">
      <div class="ci-head">
        <div><div class="eyebrow accent">Appliquer · Citations clés</div><h1 style="margin-top:6px">Kit de citations</h1>
        <p>Quelques citations reliées, utilisables dans presque tous les sujets.</p></div>
        <div class="ci-acts"><div class="ci-n"><span>Citations</span><div class="segmented" id="kitN">${[2, 3, 4, 5].filter(n => n <= B.kit.quotes.length).map(n => `<button data-n="${n}" class="${n === N ? "on" : ""}">${n}</button>`).join("")}</div></div>
          <button class="btn primary" id="kitGo">${due.length ? "Apprendre · " + due.length + " à revoir" : "Réviser quand même"}</button></div>
      </div>
      <div class="card ci-kit">
        <ol class="ci-list ${N >= 4 ? "compact" : ""}">${qs.map(qCard).join("")}</ol>
        <p class="note ci-how">Initiales, mot à mot, usage, enchaînement. Révision à 10 min, 1, 3, 7 et 21 jours.</p>
      </div>
      <div class="card ci-side" id="ciSide"></div>
    </section>`;
    $$("#kitN button", root).forEach(b => b.onclick = () => { G.kitN = +b.dataset.n; save(); STILL = true; render(); });
    paintSide(true);
    $("#kitGo", root).onclick = () => startKit(due.length ? due : qs.slice().sort((a, b) => kitState(a).box - kitState(b).box));
    X.stagger($$(".ci-q", root), { y: 8, step: 60 });
  };
  function initialsOf(t) { return t.split(/\s+/).map(w => { const m = w.match(/^[«"(]*((?:[\p{L}]['’])?\p{L})/u); return m ? m[1] : w; }).join(" "); }
  function startKit(list) {
    const qs = kitQuotes(), N = qs.length, pick = list.slice(0, 3), ids = [];
    const reg = (ex, step) => {
      const q0 = ex.kit === "*" ? qs[0] : qs.find(x => x.id === ex.kit);
      ex.id = "kit-" + ex.kit + "-" + step; ex.notion = q0.n; ex.nlist = [q0.n];
      ex.part = NOTIONS[q0.n] ? NOTIONS[q0.n].part : 0; ex.cite = false;
      EX[ex.id] = ex; ids.push(ex.id);
    };
    const words = (q, hide) => ({ type: "words", kit: q.id, label: hide >= 1 ? "Citation complète" : "Reconstituer", q: "Reconstituer la citation de " + q.who + ".", t: q.t, a: q.a, hide, explain: q.sens });
    const usage = q => {
      const u = q.usages[Math.floor(Math.random() * q.usages.length)];
      const opts = shuffle([q].concat(shuffle(qs.filter(x => x !== q)).slice(0, 3)));
      return { type: "qcm", kit: q.id, label: "Utiliser dans un sujet", help: "La citation qui porte cet argument.", passage: u.t, src: "Argument, pour un sujet sur " + u.th,
        q: "Quelle citation du kit sert cet argument ?", options: opts.map(x => x.short), answer: opts.indexOf(q), explain: "« " + q.t + " » " + q.sens };
    };
    /* Méthodes de mémorisation, de la plus guidée à la plus libre selon la boîte */
    const method = (type, q, o) => Object.assign({ type, kit: q.id, t: q.t, a: q.a, explain: q.sens }, o);
    pick.forEach(q => {
      const b = kitState(q).box;
      if (b === 0) {
        reg({ type: "flash", kit: q.id, label: "Initiales et image", help: "Réciter à partir des initiales, puis retourner.", prompt: "Réciter la citation à partir de ses initiales.", f: q.who + " · " + initialsOf(q.t), b: "« " + q.t + " »", memo: q.memo }, "init");
        reg(method("fade", q), "fade");
        reg(words(q, 0.45), "w1");
      } else if (b === 1) {
        reg(method("initials", q), "ini");
        const odd = Math.random() < 0.5 ? makeIntrus(q.t) : null;
        if (odd) reg(method("intrus", q, odd), "intr"); else reg(usage(q), "use");
        reg(words(q, 0.7), "w2");
      } else {
        if (SPEECH_OK && Math.random() < 1 / 3) reg(method("voix", q), "voix"); else reg(method("dictee", q), "dict");
        reg(words(q, 1), "w3");
        reg(usage(q), "use");
      }
    });
    /* Série rapide : chaque citation du kit avec son auteur */
    if (N >= 3) {
      const names = [...new Set(qs.map(q => q.who))];
      const pad = [...new Set(B.kit.quotes.map(q => q.who).concat((B.authors || []).filter(a => !/\s/.test(a))))].filter(a => !names.includes(a));
      const items = shuffle(qs).map(q => {
        const others = shuffle(names.filter(n => n !== q.who)).slice(0, 3), more = shuffle(pad);
        while (others.length < 3 && more.length) others.push(more.shift());
        return { t: q.t, ok: q.who, opts: shuffle([q.who].concat(others)) };
      });
      reg({ type: "serie", kit: "*", items, sec: Math.max(15, items.length * 6) }, "serie");
    }
    if (N >= 2) {
      const i = Math.floor(Math.random() * (N - 1));
      const opts = shuffle(qs.filter((_, k) => k !== i)).slice(0, 4);
      if (!opts.includes(qs[i + 1])) opts[0] = qs[i + 1];
      const o2 = shuffle(opts);
      reg({ type: "qcm", kit: "*", label: "Trouver le pont", help: "Le pont, c'est la transition.", passage: bridgeOf(i, true), src: "Le pont qui part de " + qs[i].who,
        q: "Vers quelle citation mène ce pont ?", options: o2.map(x => x.short), answer: o2.indexOf(qs[i + 1]), explain: bridgeOf(i) }, "pont");
    }
    if (N >= 3) reg({ type: "order", kit: "*", label: "Enchaîner le fil", q: "Remettre le fil dans l'ordre.", items: qs.map(q => q.who + " · " + q.role), explain: "Le fil : " + qs.map(q => q.role).join(" → ") + "." }, "fil");
    startSession({ title: "Kit de citations", ids, from: "citations" });
  }
  /* Fin de série : chaque citation monte ou descend d'une boîte */
  function applyKit() {
    if (!P || !P.kitFirst || P.kitApplied) return;
    P.kitApplied = true;
    const by = {};
    Object.keys(P.kitFirst).forEach(id => { const k = EX[id] && EX[id].kit; if (k && k !== "*") (by[k] = by[k] || []).push(P.kitFirst[id]); });
    const now = Date.now(); let up = 0, down = 0;
    S.kit = S.kit || {};
    Object.keys(by).forEach(k => {
      const st = Object.assign({ box: 0, due: 0 }, S.kit[k]);
      if (by[k].every(s => s >= 0.99)) { st.box = Math.min(5, st.box + 1); st.due = now + KIT_INT[st.box]; up++; }
      else { st.box = Math.max(0, st.box - 1); st.due = now + KIT_INT[1]; down++; }
      S.kit[k] = st;
    });
    save();
    const qs = B.kit ? kitQuotes() : [];
    P.kitSummary = { up, down, next: qs.length ? Math.min.apply(null, qs.map(q => kitState(q).due)) : 0 };
  }

  /* =========================================================
     Guide de lecture
     ========================================================= */
  VIEWS.lecture = function (root, prm) {
    const part = prm.part && PARTS[prm.part] ? prm.part : CH[0], r = RD(part), P0 = PARTS[part];
    const mode = prm.mode || "ess";
    const checks = S.checks[part] || [];
    root.innerHTML = `
    <section class="view lecture">
      <div class="card l-main">
        <div class="eyebrow accent">Guide de lecture</div>
        <div class="r">${P0.roman}</div>
        <h1>${esc(P0.title)}</h1>
        <div class="l-modes"><div class="segmented" id="modes">${["express", "ess", "full"].map(m => `<button data-m="${m}" class="${m === mode ? "on" : ""}">${MODE_LABEL[m]} · ${r[m]} min</button>`).join("")}</div></div>
        <p class="l-what">${esc(r.text[mode])}</p>
        <div class="l-actions">
          ${r.link ? `<a class="btn secondary" href="${r.link}" target="_blank" rel="noopener">Texte en ligne ${ICON.ext}</a>` : ""}
          <button class="btn primary" id="done">Exercices</button>
          <button class="btn ghost" id="toCarte">Fiches</button>
        </div>
      </div>
      <div class="card l-look">
        <div class="eyebrow">Lecture active</div>
        <h2 style="margin-top:6px">En lisant, repère</h2>
        <ul class="checks">${r.look.map((t, i) => `<li><label><input type="checkbox" data-i="${i}" ${checks.includes(i) ? "checked" : ""}><span class="box">${ICON.check}</span><span>${esc(t)}</span></label></li>`).join("")}</ul>
        
      </div>
    </section>`;
    $$("#modes button").forEach(b => b.onclick = () => go("lecture", Object.assign({}, prm, { mode: b.dataset.m })));
    $$(".checks input").forEach(c => c.onchange = () => { S.checks[part] = $$(".checks input").filter(x => x.checked).map(x => +x.dataset.i); save(); });
    $("#done").onclick = () => {
      const cur = S.run && S.run.blocks[S.run.idx];
      if (cur && cur.type === "read" && cur.part === part) { stepRun(); save(); }
      startSession({ title: "Exercices · " + U.one + " " + P0.roman, ids: pickSmart(6, e => e.part === part), origin: prm.fromPlan ? "plan" : null });
    };
    $("#toCarte").onclick = () => go("carte", { part });
  };

  /* =========================================================
     Carte & fiches
     ========================================================= */
  VIEWS.carte = function (root, prm) {
    if (prm.notion && !NOTIONS[prm.notion]) prm = {};
    const mode = prm.notion ? "n" : prm.part != null ? "p" : "ov";
    const cur = prm.notion ? NOTIONS[prm.notion].part : prm.part;
    const navItem = p => {
      const sc = partScore(p), st = status(partTested(p) ? sc : null);
      return `<button class="c-nav-item ${mode !== "ov" && cur === p ? "on" : ""}" data-part="${p}"><span class="r">${p ? PARTS[p].roman : "§"}</span><span class="t">${esc(p ? PARTS[p].label : ctxLabel())}</span><div class="bar ${st}"><i style="width:${pct(sc)}%"></i></div></button>`;
    };
    const hasCtx = NIDS.some(id => NOTIONS[id].part === 0);
    root.innerHTML = `
    <section class="view carte">
      <nav class="card c-nav">
        <button class="c-nav-item ${mode === "ov" ? "on" : ""}" data-ov><span class="r">∴</span><span class="t" style="grid-row:span 2">Vue d'ensemble</span></button>
        ${hasCtx ? navItem(0) : ""}
        <div class="c-nav-sep"></div>
        ${CH.map(navItem).join("")}
      </nav>
      <div class="card c-main" id="cmain"></div>
    </section>`;
    $$(".c-nav-item").forEach(b => b.onclick = () => b.hasAttribute("data-ov") ? go("carte", {}) : go("carte", { part: +b.dataset.part }));
    const main = $("#cmain");
    main.classList.toggle("is-ov", mode === "ov");
    if (mode === "ov") main.innerHTML = overviewHTML();
    else if (mode === "p") main.innerHTML = partHTML(prm.part);
    else main.innerHTML = ficheHTML(prm.notion, { back: true });
    $$("[data-part]", main).forEach(b => b.onclick = () => go("carte", { part: +b.dataset.part }));
    $$("[data-notion]", main).forEach(b => b.onclick = () => go("carte", { notion: b.dataset.notion }));
    const bk = $("[data-back]", main); if (bk) bk.onclick = () => go("carte", { part: NOTIONS[prm.notion].part });
    const tp = $("#trainPart", main); if (tp) tp.onclick = () => startSession({ title: "Exercices · " + partLabel(prm.part), ids: pickSmart(G.len, e => e.part === prm.part) });
    const lp = $("#readPart", main); if (lp) lp.onclick = () => go(B.course ? "cours" : "lecture", { part: prm.part, mode: "ess" });
    X.fillBars($$(".bar i", root));
    X.stagger($$(".fr-col, .n-tile", main), { y: 10, step: 55 });
  };
  function overviewHTML() {
    const ov = B.overview || { title: B.meta.title + " en un coup d'œil", intro: B.meta.tagline || "", boxes: [] };
    /* Jusqu'à six parties : une ligne, encadrés en bas. Au-delà : deux lignes de cartes compactes
       (chiffre à côté du titre) et les encadrés montent à côté du titre pour leur laisser la hauteur */
    const many = CH.length > 6, cols = many ? Math.ceil(CH.length / 2) : CH.length;
    const boxes = ov.boxes.map(x => `<div class="ov-box"><b>${esc(x.t)}</b>${esc(x.b)}</div>`).join("");
    return `
      <div class="ov-head${many ? " many" : ""}"><div><div class="eyebrow">Vue d'ensemble</div><h1 style="margin-top:6px">${esc(ov.title)}</h1><p>${esc(ov.intro)}</p></div>${many && boxes ? `<div class="ov-side">${boxes}</div>` : ""}</div>
      <div class="frise${many ? " many" : ""}" style="--cols:${cols}">${CH.map((p, i) => {
        const sc = partScore(p);
        return `<button class="fr-col${(i + 1) % cols ? "" : " eol"}" data-part="${p}"><span class="r">${PARTS[p].roman}</span><span class="m">${esc(PARTS[p].metaphor || "")}</span><span class="t">${esc(PARTS[p].label)}</span><span class="e">${esc(PARTS[p].essence || "")}</span><div class="bar ${status(partTested(p) ? sc : null)}"><i style="width:${pct(sc)}%"></i></div></button>`;
      }).join("")}</div>
      ${!many && boxes ? `<div class="ov-foot">${boxes}</div>` : ""}`;
  }
  function partHTML(p) {
    const ids = NIDS.filter(id => NOTIONS[id].part === p);
    const P0 = PARTS[p];
    return `
      <div class="part-head"><span class="r">${p ? P0.roman : "§"}</span><div><div class="eyebrow">${esc(partLabel(p))}${P0.metaphor ? " · " + esc(P0.metaphor) : ""}</div><h1 style="margin-top:6px">${esc(P0.title)}</h1><p>${esc(P0.essence)}</p></div></div>
      <div class="n-grid">${ids.map(id => { const m = mastery(id), st = status(m); return `<button class="n-tile" data-notion="${id}"><span class="t">${esc(NOTIONS[id].title)}</span><span class="s"><span class="dot ${st}"></span>${STATUS_LABEL[st]}${m != null ? " · " + pct(m) + " %" : ""}</span></button>`; }).join("")}</div>
      <div class="part-actions"><button class="btn primary" id="trainPart">S'entraîner dessus</button>${isCorpus() && P0.href ? `<a class="btn secondary" href="${esc(P0.href)}">Les textes</a>` : ""}${p && !isCorpus() ? `<button class="btn secondary" id="readPart">${B.course ? "Lire le cours" : "Guide de lecture"}</button>${RD(p).link ? `<a class="btn ghost" href="${RD(p).link}" target="_blank" rel="noopener">Texte en ligne ${ICON.ext}</a>` : ""}` : ""}</div>`;
  }
  function ficheHTML(id, o) {
    const n = NOTIONS[id], m = mastery(id), st = status(m);
    return `<div class="fiche">
      <div class="fiche-l">
        ${o.back ? `<button class="btn ghost back" data-back>${ICON.back} ${esc(partLabel(n.part))}</button>` : ""}
        <div class="eyebrow">${esc(partLabel(n.part))}</div>
        <h1 style="margin-top:6px">${esc(n.title)}</h1>
        <p class="lead">${esc(n.essentiel)}</p>
        <ul>${n.retenir.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
      <div class="fiche-r">
        ${n.citation ? `<div class="fiche-quote"><div class="eyebrow">Citation à connaître</div><p class="quote" style="margin-top:8px">« ${esc(n.citation)} »</p><div class="src">${esc(partLabel(n.part))}</div></div>` : ""}
        ${n.piege ? `<div class="fiche-trap"><b>Piège</b>${esc(n.piege)}</div>` : ""}
        <div class="fiche-stat"><span class="dot ${st}"></span><span>${STATUS_LABEL[st]}</span><div class="bar ${st}"><i style="width:${pct(m)}%"></i></div><span class="tabnum">${m == null ? "—" : pct(m) + " %"}</span></div>
        <div class="fiche-links">
          <button class="btn primary sm" data-train-notion="${id}">S'entraîner</button>
          ${n.video ? `<a class="btn secondary sm" href="${yt(n.video)}" target="_blank" rel="noopener">Vidéos ${ICON.ext}</a>` : ""}
          ${B.pageOf && B.pageOf[id] ? `<button class="btn ghost sm" data-goto-page="${B.pageOf[id]}">Relire le cours</button>` : ""}
          ${n.link ? `<a class="btn ghost sm" href="${esc(n.link)}" data-close>${esc(n.linkLabel || "Fiche complète")}</a>` : ""}
          ${n.part && RD(n.part).link ? `<a class="btn ghost sm" href="${RD(n.part).link}" target="_blank" rel="noopener">Texte ${ICON.ext}</a>` : ""}
        </div>
      </div>
    </div>`;
  }
  function openFiche(id) {
    const m = $("#modal");
    m.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-label="Fiche"><div class="modal-head"><span class="eyebrow">Fiche</span><button class="icon-btn" data-close aria-label="Fermer">${ICON.close}</button></div>${ficheHTML(id, {})}</div>`;
    m.hidden = false;
    m.onclick = e => { if (e.target === m || e.target.closest("[data-close]")) closeModal(); };
  }
  let MODAL_CLOSE = null;
  function closeModal(silent) {
    const m = $("#modal");
    if (!m.hidden) { m.hidden = true; m.innerHTML = ""; }
    const cb = MODAL_CLOSE; MODAL_CLOSE = null;
    if (cb && !silent) cb();
  }
  function openModal(html, cls, onClose) {
    const m = $("#modal");
    m.innerHTML = `<div class="modal-card ${cls || ""}" role="dialog" aria-modal="true">${html}</div>`;
    m.hidden = false;
    MODAL_CLOSE = onClose || null;
    m.onclick = e => { if (e.target === m || e.target.closest("[data-close]")) closeModal(); };
    return m.firstElementChild;
  }

  /* =========================================================
     Entraînement
     ========================================================= */
  const pickState = { parts: new Set(), types: new Set() };
  let TRAIN_PICK = "part";
  VIEWS.train = function (root) {
    const mm = masteryMap();
    const untested = NIDS.filter(id => mm[id] == null).length;
    const weak = NIDS.filter(id => mm[id] != null && mm[id] < 0.8).length;
    const errs = errorIds().length;
    const pool = EXS.filter(avail);
    const counts = {}; pool.forEach(e => counts[e.type] = (counts[e.type] || 0) + 1);
    const pc = {}; pool.forEach(e => pc[e.part] = (pc[e.part] || 0) + 1);
    [...pickState.types].forEach(t => { if (!counts[t]) pickState.types.delete(t); });
    const hasCtx = pc[0] > 0;
    root.innerHTML = `
    <section class="view train">
      <div class="card t-smart">
        <div class="eyebrow accent">Recommandé</div>
        <h1>Mix intelligent</h1>
        <p>Notions jamais vues et notions ratées d'abord.</p>
        <div class="t-stats"><div><b class="cnt" data-v="${untested}">${untested}</b><span>notions jamais testées</span></div><div><b class="cnt" data-v="${weak}">${weak}</b><span>notions fragiles</span></div><div><b class="cnt" data-v="${pool.length}">${pool.length}</b><span>exercices disponibles</span></div></div>
        <div class="t-set">
          <div class="t-set-row"><span class="lbl">Longueur des séries</span><span class="segmented" id="len">${[8, 12, 20].map(n => `<button data-n="${n}" class="${n === G.len ? "on" : ""}">${n}</button>`).join("")}</span></div>
          <div class="t-set-row"><span class="lbl">Rappel actif</span>${switchHTML("recall", G.recall)}</div>
          <div class="t-set-row"><span class="lbl">${nqLabel()}</span>${switchHTML("nq", noQ())}</div>
        </div>
        <button class="btn primary lg" id="smart">Commencer · ${G.len} exercices</button>
      </div>
      <div class="card t-mini"><div class="eyebrow">Point de départ</div><h3 style="margin-top:6px">Diagnostic éclair</h3><p>10 questions sur ${W.all}.</p><div class="gap"></div><button class="btn secondary" id="diag">Lancer</button></div>
      <div class="card t-mini"><div class="eyebrow orange">À corriger</div><div class="head"><h3 style="margin-top:6px">Erreurs</h3><span class="big">${errs}</span></div><p>exercice${errs > 1 ? "s" : ""} à refaire.</p><div class="gap"></div><button class="btn secondary" id="errs" ${errs ? "" : "disabled"}>Refaire</button></div>
      <div class="card t-pick">
        <div class="row"><div><div class="eyebrow">À la carte</div><h3 style="margin-top:6px">Sélection</h3></div><div class="segmented" id="pickMode"><button data-m="part" class="${TRAIN_PICK === "part" ? "on" : ""}">Par ${esc(U.one)}</button><button data-m="format" class="${TRAIN_PICK === "format" ? "on" : ""}">Par format</button></div></div>
        ${TRAIN_PICK === "part"
          ? `<div class="chips" id="partChips">${(hasCtx ? [0] : []).concat(CH).map(p => `<button class="chip ${pickState.parts.has(p) ? "on" : ""}" data-p="${p}">${p ? PARTS[p].roman + " · " + esc(PARTS[p].label) : B.course ? esc(ctxLabel()) : "Contexte et transversal"} <span class="n">${pc[p] || 0}</span></button>`).join("")}</div>`
          : `<div class="chips" id="fmtChips">${Object.keys(TYPES).filter(t => EXS.some(e => e.type === t)).map(t => `<button class="chip ${pickState.types.has(t) ? "on" : ""}" data-t="${t}" ${counts[t] ? "" : "disabled"}>${esc(TYPES[t].label)} <span class="n">${counts[t] || 0}</span></button>`).join("")}</div>`}
        <div class="t-pick-foot"><button class="btn primary" id="${TRAIN_PICK === "part" ? "goPart" : "goFmt"}">Lancer la sélection</button></div>
      </div>
    </section>`;
    $("#smart").onclick = () => startSession({ title: "Mix intelligent", ids: pickSmart(G.len) });
    $("#diag").onclick = () => startSession({ title: "Diagnostic éclair", ids: pickDiag() });
    $("#errs").onclick = () => startSession({ title: "Erreurs à refaire", ids: shuffle(errorIds().slice(0, Math.max(G.len, 12))) });
    $$("#partChips .chip").forEach(b => b.onclick = () => { const p = +b.dataset.p; pickState.parts.has(p) ? pickState.parts.delete(p) : pickState.parts.add(p); b.classList.toggle("on"); });
    $$("#fmtChips .chip").forEach(b => b.onclick = () => { const t = b.dataset.t; pickState.types.has(t) ? pickState.types.delete(t) : pickState.types.add(t); b.classList.toggle("on"); });
    $$("#pickMode button").forEach(b => b.onclick = () => { TRAIN_PICK = b.dataset.m; render(); });
    const gp = $("#goPart"); if (gp) gp.onclick = () => {
      if (!pickState.parts.size) return toast("Au moins un " + U.one + ".");
      const ps = [...pickState.parts].sort((a, b) => a - b);
      startSession({ title: (ps.length > 1 ? U.many : U.one).replace(/^./, c => c.toUpperCase()) + " " + ps.map(p => p ? PARTS[p].roman : "contexte").join(", "), ids: pickSmart(G.len, e => pickState.parts.has(e.part)) });
    };
    const gf = $("#goFmt"); if (gf) gf.onclick = () => {
      if (!pickState.types.size) return toast("Au moins un format.");
      const ts = [...pickState.types];
      startSession({ title: ts.map(t => TYPES[t].label).join(", "), ids: pickSmart(G.len, e => pickState.types.has(e.type), true), from: ts.length === 1 && ts[0] === "build" ? "reflexion" : "train" });
    };
    $$("#len button").forEach(b => b.onclick = () => { G.len = +b.dataset.n; save(); render(); });
    bindSwitch("recall", v => { G.recall = v; save(); });
    bindSwitch("nq", v => { G[nqKey()] = v; save(); render(); toast(v ? "Mode sans citations activé." : "Exercices de citation réactivés."); });
    countAll(root);
  };

  /* =========================================================
     Réflexion
     ========================================================= */
  VIEWS.reflexion = function (root) {
    const builds = EXS.filter(e => e.type === "build" && avail(e));
    const texts = EXS.filter(e => e.passage && avail(e));
    const last = lastByEx();
    const ex = B.exam || {};
    const L = !!B.course;
    /* Un cours de spécialité sans sujets de dissertation : on s'applique dans l'atelier « Plan détaillé » */
    const toAtelier = L && !builds.length && B.meta.space === "hlp";
    root.innerHTML = `
    <section class="view reflexion">
      <div class="refl-head">
        ${L
          ? `<div><div class="eyebrow accent">Appliquer le cours</div><h1 style="margin-top:6px">${toAtelier ? "Plans détaillés" : "Sujets de dissertation"}</h1>
        ${ex.format ? "<p>Épreuve : " + esc(ex.format) + ".</p>" : ""}</div>
        <div class="refl-acts"><button class="btn secondary" id="method">La méthode</button>${texts.length ? `<button class="btn secondary" id="texts">Textes à expliquer · ${texts.length}</button>` : ""}${toAtelier ? `<a class="btn primary" href="#/atelier">Ouvrir l'atelier</a>` : `<button class="btn primary" id="sim">Simulation · 3 sujets</button>`}</div>`
          : `<div><div class="eyebrow accent">Format de l'épreuve</div><h1 style="margin-top:6px">Questions de réflexion</h1>
        ${ex.format ? "<p>Épreuve : " + esc(ex.format) + (ex.perQuestion ? ", soit " + esc(ex.perQuestion) : "") + ".</p>" : ""}</div>
        <div class="refl-acts"><button class="btn secondary" id="undone">Questions jamais faites</button><button class="btn primary" id="sim">Simulation · 4 questions</button></div>`}
      </div>
      <div class="refl-grid">${toAtelier ? [["#/atelier", "Atelier", "Victor Hugo : essais et interprétations, avec corrigé"], ["#/atelier/jeux/monter", "Jeu", "Monter un plan : cartes et intrus"], ["#/atelier/jeux/sprint", "Sprint", "Problématique, titres, une sous-partie : chronométré"], ["#/atelier/preparer", "La veille", "Un planning de 30 min à 3 h"]].map(([h, r, t]) => `<a class="q-card" href="${h}"><div class="top"><span class="r">${r}</span></div><span class="t">${t}</span></a>`).join("") : ""}${B.kit ? (() => { const qs = kitQuotes(), nd = qs.filter(q => kitState(q).due <= Date.now()).length; return `<button class="q-card kit" id="kitCard"><div class="top"><span class="r">Kit</span><span class="score-badge ${nd ? "" : "good"}">${nd ? nd + " à revoir" : "À jour"}</span></div><span class="t">Citations clés · ${qs.length}</span></button>`; })() : ""}${builds.map(e => {
        const l = last[e.id], st = l ? status(l.r) : "new";
        return `<button class="q-card" data-id="${e.id}"><div class="top"><span class="r">${e.part ? PARTS[e.part].roman : esc(ctxLabel())}</span><span class="score-badge ${l ? st : ""}">${l ? Math.round(l.r * 100) + " %" : "À faire"}</span></div><span class="t">${esc(e.q)}</span></button>`;
      }).join("")}</div>
    </section>`;
    $$(".q-card").forEach(c => c.onclick = () => startSession({ title: L ? "Sujet de dissertation" : "Question de réflexion", ids: [c.dataset.id], from: "reflexion" }));
    const sim = $("#sim"); if (sim) sim.onclick = () => startSession({ title: "Simulation d'épreuve", ids: pickBuild(L ? 3 : 4), from: "reflexion" });
    const un = $("#undone"); if (un) un.onclick = () => {
      const ids = builds.filter(e => !last[e.id]).map(e => e.id);
      if (!ids.length) return toast("Toutes les questions sont faites.");
      startSession({ title: "Questions jamais faites", ids: shuffle(ids), from: "reflexion" });
    };
    const tx = $("#texts"); if (tx) tx.onclick = () => startSession({ title: "Explications de texte", ids: shuffle(texts.map(e => e.id)), from: "reflexion" });
    const me = $("#method"); if (me) me.onclick = openMethod;
    const kc = $("#kitCard"); if (kc) kc.onclick = () => go("citations");
  };
  /* Méthode de la dissertation et de l'explication de texte (leçons de philosophie) */
  function openMethod() {
    openModal(`
      <div class="modal-head"><h3>La méthode</h3><button class="icon-btn" data-close aria-label="Fermer">${ICON.close}</button></div>
      <div class="method">
        <div><div class="eyebrow accent">La dissertation</div><ol class="m-steps">
          <li><b>Analyser le sujet</b><span>Définir chaque mot, repérer ce que la question suppose.</span></li>
          <li><b>Problématiser</b><span>Une tension, en une question.</span></li>
          <li><b>Construire un plan</b><span>Deux ou trois parties, de la réponse évidente à la plus juste.</span></li>
          <li><b>Argumenter</b><span>Idée, explication, référence, exemple.</span></li>
          <li><b>Conclure</b><span>Répondre nettement, rappeler le chemin.</span></li>
        </ol></div>
        <div><div class="eyebrow accent">L'explication de texte</div><ol class="m-steps">
          <li><b>Trouver la thèse</b><span>Ce que l'auteur affirme, en une phrase.</span></li>
          <li><b>Repérer le problème</b><span>À quelle question le texte répond-il, et contre quelle idée ?</span></li>
          <li><b>Suivre le mouvement</b><span>Découper le texte en étapes, les nommer.</span></li>
          <li><b>Expliquer</b><span>Les mots clés et les exemples, un par un, puis l'enjeu.</span></li>
        </ol></div>
      </div>
`, "method");
  }

  /* =========================================================
     Lecteur d'exercices
     ========================================================= */
  let P = null, CTRL = null, CHECKED = false;
  function startSession(o) {
    if (!o.ids || !o.ids.length) { toast("Rien à proposer ici pour le moment."); return; }
    closeModal();
    P = { title: o.title, ids: o.ids, idx: 0, res: [], origin: o.origin || null, from: o.from || "train", back: o.back || null, done: false, t0: Date.now() };
    go("player");
  }
  /* Où en est la série, pour le suivi en direct des chronos */
  function liveEx() { if (P) LIVE.ex({ start: P.t0 || Date.now(), done: P.res.filter(x => x != null).length, total: P.ids.length }); }
  const segCls = s => s == null ? "" : s >= 0.99 ? "ok" : s > 0 ? "mid" : "ko";
  function promptOf(ex) {
    if (ex.prompt) return ex.prompt;
    switch (ex.type) {
      case "vf": return "Vrai ou faux ?";
      case "fill": return ex.plain ? "Compléter la phrase." : "Compléter la citation.";
      case "part": return "De quel" + (U.fem ? "le " : " ") + U.one + " vient cette phrase ?";
      case "flash": return "Répondre de tête, puis retourner la carte.";
      case "fade": return "Relire, effacer, puis réciter.";
      case "initials": return "Réciter à partir des initiales.";
      case "intrus": return "Quel mot a été changé ?";
      case "dictee": return "Écrire la citation de mémoire.";
      case "voix": return "Réciter la citation à voix haute.";
      case "serie": return "Retrouver l'auteur de chaque citation.";
      default: return ex.q;
    }
  }
  function leaveSession() {
    applyKit();
    /* Série lancée depuis un autre écran (bac blanc, fiche HLP) : on y revient */
    if (P && P.back) { const h = P.back; P = null; location.hash = h; return; }
    const back = P && P.origin === "plan" ? "plan" : P && P.from === "citations" ? "citations" : P && P.from === "reflexion" ? "reflexion" : "train"; P = null; go(back);
  }

  VIEWS.player = function (root) {
    if (!P) return go("train");
    liveEx();
    if (P.done) return renderEnd(root);
    const ex = EX[P.ids[P.idx]];
    CHECKED = false;
    root.innerHTML = `
    <section class="view player">
      <div class="card player-main">
        <div class="player-head">
          <button class="icon-btn" id="quit" title="Quitter la série" aria-label="Quitter">${ICON.close}</button>
          <div class="segs">${P.ids.map((id, i) => `<i class="${i === P.idx ? "cur" : segCls(P.res[i])}"></i>`).join("")}</div>
          <span class="streak ${(P.streak || 0) >= 3 ? "show" : ""} ${P.record ? "gold" : ""}" id="streak">${(P.streak || 0) >= 3 ? (P.record ? "Record : " : "") + P.streak + " d'affilée" : ""}</span>
          ${goalHTML()}
          <span class="count">${P.idx + 1} / ${P.ids.length}</span>
        </div>
        <div class="ex-meta"><span class="tag">${esc(typeOf(ex).label)}</span>${ex.type !== "part" && ex.part ? `<span class="tag ghost">${esc(U.one.charAt(0).toUpperCase() + U.one.slice(1))} ${PARTS[ex.part].roman}</span>` : ""}<span class="sess">${esc(P.title)}</span></div>
        <h2 class="ex-q">${esc(promptOf(ex))}</h2>
        <div class="ex-body" id="exBody"></div>
        <div class="ex-foot">
          <button class="btn ghost gray" id="idk">Voir la réponse</button>
          <button class="btn ghost" id="hint" hidden>Indice</button>
          <button class="foot-verdict" id="footVerdict" hidden></button>
          <span class="grow"></span>
          <button class="btn primary" id="validate" disabled>Valider <kbd>Entrée</kbd></button>
          <button class="btn primary" id="next" hidden>Continuer <kbd>Entrée</kbd></button>
        </div>
      </div>
      <aside class="card player-side dim" id="side">${sideIntro(ex)}</aside>
    </section>`;
    const api = {
      ready: v => { const b = $("#validate"); if (b) b.disabled = !v; },
      check: () => doCheck(false),
      next: () => nextEx(),
      hint: fn => { const h = $("#hint"); h.hidden = false; h.onclick = () => { fn(); h.disabled = true; }; },
      /* Exercice auto-évalué (carte, effacement, initiales, voix sans micro) : ni « Valider » ni « Voir la réponse » */
      selfRated: () => { ["#validate", "#idk"].forEach(s => { const b = $(s); if (b) b.hidden = true; }); const f = $(".ex-foot"); if (f) f.classList.add("empty"); }
    };
    CTRL = R[ex.type](ex, $("#exBody"), api);
    $("#quit").onclick = leaveSession;
    $("#idk").onclick = () => doCheck(true);
    $("#validate").onclick = () => doCheck(false);
    $("#next").onclick = nextEx;
    if (isSelfRated(ex)) api.selfRated();
    if (["vf", "part", "intrus", "serie"].includes(ex.type)) $("#validate").hidden = true;
  };
  function sideIntro(ex) {
    const t = typeOf(ex);
    return `<div class="side-intro"><h4>Consigne</h4><p>${esc(t.help)}</p><div class="side-keys">${esc(t.keys)}</div></div>
      ${ex.type === "build" ? `<div class="side-sep"></div><div class="side-intro"><h4>À l'épreuve</h4><p>${B.course ? "Problématique, plan, une référence et un exemple par argument." : "Problématique, arguments du texte, une citation."}</p></div>` : ""}
      ${ex.type === "part" ? `<div class="side-sep"></div><div class="side-intro"><h4>Repères</h4><p>${CH.map(p => PARTS[p].roman + " " + esc(PARTS[p].label.toLowerCase())).join(" · ")}</p></div>` : ""}`;
  }
  function doCheck(giveUp) {
    if (CHECKED || !CTRL) return;
    const ex = EX[P.ids[P.idx]];
    const res = CTRL.check(giveUp);
    if (giveUp) { res.score = 0; (res.items || []).forEach(i => { i.r = 0; if (i.g != null) i.g = "Sans réponse"; }); res.given = "Sans réponse"; res.gaveUp = true; }
    CHECKED = true;
    $("#exBody").classList.add("locked");
    const before = {}; ex.nlist.forEach(n => { before[n] = mastery(n); });
    record(ex, res);
    P.res[P.idx] = res.score;
    liveEx();
    /* Kit de citations : on garde le premier essai, et une erreur revient en fin de série */
    if (ex.kit) {
      P.kitFirst = P.kitFirst || {}; P.requeued = P.requeued || {};
      if (!(ex.id in P.kitFirst)) P.kitFirst[ex.id] = res.score;
      if (res.score < 0.99 && !P.requeued[ex.id]) { P.requeued[ex.id] = 1; P.ids.push(ex.id); const sg = $(".segs"); if (sg) sg.insertAdjacentHTML("beforeend", "<i></i>"); const ct = $(".count"); if (ct) ct.textContent = (P.idx + 1) + " / " + P.ids.length; }
    }
    const seg = $$(".segs i")[P.idx]; if (seg) seg.className = segCls(res.score);
    ["#validate", "#idk", "#hint"].forEach(s => { const b = $(s); if (b) b.hidden = true; });
    $("#next").hidden = false;
    $("#side").innerHTML = feedbackHTML(ex, res);
    $("#side").scrollTop = 0;
    $("#side").classList.remove("dim");
    /* Sur mobile : le verdict reste sous le pouce, l'explication est un tap plus bas */
    const fv = $("#footVerdict"), vc = res.score >= 0.99 ? "ok" : res.score > 0 ? "mid" : "ko";
    if (fv) { fv.className = "foot-verdict " + vc; fv.innerHTML = (vc === "ok" ? ICON.check : vc === "mid" ? ICON.half : ICON.cross) + "<span>" + (res.gaveUp ? "Réponse" : vc === "ok" ? "Juste" : vc === "mid" ? "Presque" : "À revoir") + "</span><small>Explication</small>"; fv.hidden = false; fv.onclick = () => $("#side").scrollIntoView({ behavior: "smooth", block: "start" }); }
    celebrate(ex, res, before);
  }
  function nextEx() {
    if (!P) return;
    P.idx++;
    if (P.idx >= P.ids.length) P.done = true;
    STILL = !P.done;
    render();
  }
  function feedbackHTML(ex, res) {
    const s = res.score, cls = s >= 0.99 ? "ok" : s > 0 ? "mid" : "ko";
    const title = res.gaveUp ? "Voici la réponse" : cls === "ok" ? (res.typo ? "Juste, à une faute près" : "Juste") : cls === "mid" ? "Presque" : "À revoir";
    const icon = cls === "ok" ? ICON.check : cls === "mid" ? ICON.half : ICON.cross;
    const partial = ["fill", "order", "match", "sort", "schema", "grid", "build", "words", "dictee", "voix", "serie"].includes(ex.type) || (ex.type === "qcm" && Array.isArray(ex.answer));
    const sub = res.gaveUp ? "Elle reviendra dans les erreurs." : partial ? Math.round(s * 100) + " % des points" : cls === "ok" ? "Bonne réponse" : "Mauvaise réponse";
    let body = "";
    if (res.expectedHTML) body += `<div class="side-block"><h4>${esc(res.expectedTitle || "Réponse attendue")}</h4>${res.expectedHTML}</div>`;
    if (ex.explain) body += `<div class="side-block"><h4>Explication</h4><p>${esc(ex.explain)}</p></div>`;
    const links = ex.nlist.map(id => `<button class="fiche-link" data-fiche="${id}"><span class="dot ${status(mastery(id))}"></span><span class="t">${esc(NOTIONS[id].title)}</span>${ICON.chev}</button>`).join("");
    return `<div class="verdict ${cls}"><div class="v-icon">${icon}</div><div><div class="v-title">${title}</div><div class="v-sub">${sub}</div></div></div>${body}
      <div class="side-links ${ex.nlist.length > 2 ? "compact" : ""}"><h4>Fiche${ex.nlist.length > 1 ? "s" : ""} liée${ex.nlist.length > 1 ? "s" : ""}</h4>${links}</div>`;
  }
  function ringHTML(p, st) {
    const r = 52, c = 2 * Math.PI * r;
    return `<div class="ring ${st}"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="${r}"/><circle class="fg" cx="60" cy="60" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - p / 100)).toFixed(1)}"/></svg><div class="lbl"><span class="num">${p}</span><small>%</small></div></div>`;
  }
  function renderEnd(root) {
    applyKit();
    const n = P.ids.length, score = sum(P.res.map(x => x || 0));
    const p = Math.round(score / n * 100), st = p >= 80 ? "good" : p >= 50 ? "mid" : "weak";
    const okN = P.res.filter(x => x >= 0.99).length;
    const touched = {};
    P.ids.forEach((id, i) => EX[id].nlist.forEach(nid => (touched[nid] = touched[nid] || []).push(P.res[i] || 0)));
    const errs = P.ids.filter((id, i) => (P.res[i] || 0) < 0.99);
    const fromPlan = P.origin === "plan" && S.run;
    const weakest = Object.keys(touched).map(id => ({ id, a: avg(touched[id]) })).filter(x => x.a < 0.99).sort((a, b) => a.a - b.a).slice(0, 4);
    root.innerHTML = `
    <section class="view player">
      <div class="card player-main end">
        ${ringHTML(p, st)}
        <h2 class="${p === 100 ? "perfect" : ""}">${p === 100 ? "Parfait." : p >= 80 ? "Très bien." : p >= 50 ? "Pas mal. Encore un effort." : "C'est le bon moment pour corriger."}</h2>
        <p>${okN} réponse${okN > 1 ? "s" : ""} parfaite${okN > 1 ? "s" : ""} sur ${n} · ${esc(P.title)}</p>
        ${P.kitSummary ? `<p class="kit-sum">${P.kitSummary.up} citation${P.kitSummary.up > 1 ? "s" : ""} en progrès${P.kitSummary.down ? " · " + P.kitSummary.down + " à reprendre" : ""} · prochaine révision ${relTime(P.kitSummary.next)}</p>` : ""}
        <div class="end-chips">${Object.keys(touched).map(id => { const a = avg(touched[id]); return `<button class="end-chip" data-fiche="${id}"><span class="dot ${a >= 0.99 ? "good" : a > 0 ? "mid" : "weak"}"></span>${esc(NOTIONS[id].title)}</button>`; }).join("")}</div>
        <div class="end-actions">
          ${errs.length ? `<button class="btn secondary" id="redo">Refaire ${errs.length > 1 ? "les " + errs.length + " erreurs" : "l'erreur"}</button>` : ""}
          ${fromPlan ? `<button class="btn primary" id="nextBlock">Bloc suivant du plan</button>` : `<button class="btn primary" id="back">Continuer</button>`}
          <button class="btn ghost" id="toBilan">Voir le bilan</button>
        </div>
      </div>
      <aside class="card player-side">
        <div class="side-intro"><h4>À revoir maintenant</h4>${weakest.length ? `<p>Fiches à relire avant la suite.</p>` : `<p>Aucune erreur.</p>`}</div>
        ${weakest.length ? `<div class="side-links" style="margin-top:14px">${weakest.map(x => `<button class="fiche-link" data-fiche="${x.id}"><span class="dot ${status(mastery(x.id))}"></span><span class="t">${esc(NOTIONS[x.id].title)}</span>${ICON.chev}</button>`).join("")}</div>` : ""}
      </aside>
    </section>`;
    animateRing($(".ring", root), p);
    X.stagger($$(".end-chip", root), { y: 8, scale: .94, step: 45 });
    const h2 = $(".end h2", root);
    if (p === 100 && n >= 3) setTimeout(() => { X.shimmer(h2); X.pop(h2, 1.08); X.fireworks(); }, 450);
    else if (p >= 80) setTimeout(() => X.confetti(), 350);
    if (p === 100 && n >= 5) unlock("perfect", "Première série parfaite");
    if (P.title === "Diagnostic éclair") unlock("diag", "Diagnostic fait");
    if (P.title === "Simulation d'épreuve" && p >= 75) unlock("sim", "Simulation réussie");
    const rd = $("#redo"); if (rd) rd.onclick = () => startSession({ title: "Correction · " + P.title, ids: shuffle(errs), origin: P.origin, from: P.from, back: P.back });
    const nb = $("#nextBlock"); if (nb) nb.onclick = () => { P = null; advanceRun(); };
    const bk = $("#back"); if (bk) bk.onclick = leaveSession;
    $("#toBilan").onclick = () => { P = null; go("bilan"); };
  }

  /* =========================================================
     Effets visuels validés (voir le livre des effets)
     ========================================================= */
  let LASTPT = null;
  document.addEventListener("pointerdown", e => { LASTPT = { x: e.clientX, y: e.clientY, t: Date.now() }; }, true);
  const ptIn = el => { if (!LASTPT || Date.now() - LASTPT.t > 2000) return null; const r = el.getBoundingClientRect(); return LASTPT.x >= r.left && LASTPT.x <= r.right && LASTPT.y >= r.top && LASTPT.y <= r.bottom ? LASTPT : null; };
  function countAll(root) { $$(".cnt[data-v]", root).forEach(el => X.countUp(el, +el.dataset.v)); }
  function animateRing(ring, p) {
    if (!ring) return;
    const fg = $(".fg", ring), num = $(".num", ring);
    if (fg) X.ringTo(fg, p);
    if (num) X.countUp(num, p);
  }

  /* MC-02 (revu, discret) : petit anneau « encore N » pour finir un bloc du plan */
  function goalHTML() {
    if (!P || P.origin !== "plan" || P.done) return "";
    const n = P.ids.length, done = P.res.filter(x => x != null).length, c = 2 * Math.PI * 7;
    return `<span class="goal" id="goal" title="Exercices restants pour finir le bloc"><svg viewBox="0 0 18 18"><circle class="bg" cx="9" cy="9" r="7"/><circle class="fg" cx="9" cy="9" r="7" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - done / n)).toFixed(2)}"/></svg><span>encore ${n - done}</span></span>`;
  }
  function updateGoal() {
    const g = $("#goal"); if (!g || !P) return;
    const n = P.ids.length, done = P.res.filter(x => x != null).length, c = 2 * Math.PI * 7;
    $(".fg", g).style.strokeDashoffset = (c * (1 - done / n)).toFixed(2);
    $("span", g).textContent = n - done ? "encore " + (n - done) : "bloc fini";
  }

  /* Réponse : éclaboussure, gerbe, secousse, halo, série, maîtrise qui monte */
  function celebrate(ex, res, before) {
    const ok = res.score >= 0.99 && !res.gaveUp;
    const body = $("#exBody");
    const seg = $$(".segs i")[P.idx];
    if (ok) {
      let targets = $$(".opt.correct, .vf-btn.correct, .part-btn.correct, .flash-rate [data-r='1']", body);
      if (!targets.length) targets = [$("#side .v-icon")].filter(Boolean);
      targets.slice(0, 2).forEach((t, i) => {
        const pt = ptIn(t);
        X.ripple(t, pt ? pt.x : null, pt ? pt.y : null);
        X.pop(t);
        if (!i) X.burst(t);
      });
      if (seg) X.sweep(seg);
    } else if (!res.gaveUp) {
      $$(".wrong", body).slice(0, 6).forEach(w => X.shake(w));
      setTimeout(() => $$(".opt.correct, .vf-btn.correct, .part-btn.correct", body).forEach(c => X.glow(c, "inset 0 0 0 1.5px #34c759")), 260);
    }
    /* Série d'affilée, palier, record, fin de série */
    const chip = $("#streak");
    if (ok) {
      P.streak = (P.streak || 0) + 1;
      if (P.streak >= 3 && chip) {
        const isRecord = P.streak >= 5 && P.streak > (S.best || 0);
        if (isRecord) { S.best = P.streak; P.record = true; save(); }
        const milestone = P.streak % 5 === 0;
        chip.classList.add("show");
        chip.classList.toggle("gold", !!P.record);
        X.streak(chip, P.streak, milestone || isRecord);
        chip.textContent = (P.record ? "Record : " : "") + P.streak + " d'affilée";
        chip.style.opacity = 1;
        if (milestone) { X.burst(chip, { count: 22 }); X.confetti({ count: 80, duration: 1700 }); }
        if (P.streak >= 10) unlock("streak10", "Série de 10");
      }
    } else {
      if ((P.streak || 0) >= 3 && chip) { X.breakStreak(chip); setTimeout(() => chip.classList.remove("show", "gold"), 450); }
      P.streak = 0; P.record = false;
    }
    /* FX-04 (revu) : la maîtrise qui monte, en petit */
    let best = null;
    ex.nlist.forEach(n => { const a = mastery(n), b = before[n]; if (a != null && pct(a) > pct(b || 0)) { const d = a - (b || 0); if (!best || d > best.d) best = { n, a, b, d }; } });
    const vs = $("#side .v-sub");
    if (best && vs) { const r = vs.getBoundingClientRect(); X.nudge(vs, clip(NOTIONS[best.n].title, 30) + " · " + (best.b == null ? "0" : pct(best.b)) + " → " + pct(best.a) + " %", { x: r.left + Math.min(r.width, 220) / 2, y: r.top - 4 }); }
    /* FX-15 (revu) : notion acquise */
    ex.nlist.forEach(n => { const a = mastery(n), b = before[n]; if (a != null && a >= 0.8 && (b == null || b < 0.8)) queueToast("Notion acquise", NOTIONS[n].title); });
    checkAch();
    updateGoal();
  }

  /* Bandeaux texte à la suite (notions acquises, succès) */
  const TQ = []; let tqBusy = false;
  function queueToast(title, sub, color) { TQ.push([title, sub, color]); if (!tqBusy) nextToast(); }
  function nextToast() {
    const t = TQ.shift();
    if (!t) { tqBusy = false; return; }
    tqBusy = true;
    const d = X.achievement(t[0], t[1], { color: t[2] });
    if (!d) toast(t[0] + " : " + t[1]);
    setTimeout(nextToast, d ? d - 500 : 2700);
  }

  /* MC-01 : succès discrets (texte seul) */
  const capFirst = s => s.charAt(0).toUpperCase() + s.slice(1);
  function achList() {
    const fem = !!U.fem;
    return [
      { id: "diag", t: "Diagnostic fait" },
      { id: "perfect", t: "Première série parfaite" },
      { id: "streak10", t: "Série de 10" },
      { id: "explorer", t: "Tout exploré" },
      { id: "errors0", t: "Ardoise propre" },
      { id: "plan", t: "Plan terminé" },
      { id: "sim", t: "Simulation réussie" }
    ].concat(CH.map(p => ({ id: "part-" + p, t: capFirst(U.one) + " " + PARTS[p].roman + " maîtrisé" + (fem ? "e" : "") })))
      .concat([{ id: "master", t: W.one + " maîtrisé" + (W === KIND.lecon ? "e" : "") }]);
  }
  function unlock(id, title) {
    if (!S || S.ach[id]) return;
    S.ach[id] = Date.now();
    save();
    queueToast("Succès", title, "#ffd60a");
  }
  function checkAch() {
    const mm = masteryMap();
    if (NIDS.every(id => mm[id] != null)) unlock("explorer", "Tout exploré");
    const errs = errorIds().length;
    S.maxErr = Math.max(S.maxErr || 0, errs);
    if (S.maxErr >= 5 && errs === 0) unlock("errors0", "Ardoise propre");
    CH.forEach(p => {
      const ids = NIDS.filter(id => NOTIONS[id].part === p);
      if (ids.length && ids.every(id => (mm[id] || 0) >= 0.8)) unlock("part-" + p, achList().find(a => a.id === "part-" + p).t);
    });
    if (globalScore() >= 0.8) unlock("master", achList().find(a => a.id === "master").t);
  }
  function achHTML() {
    const L = achList(), n = L.filter(a => S.ach[a.id]).length;
    const on = L.filter(a => S.ach[a.id]), next = L.filter(a => !S.ach[a.id]).map(a => a.t);
    return `<div class="ach"><h4>Succès · ${n} sur ${L.length}</h4><div class="ach-list">${on.map(a => `<span class="ach-chip on">${esc(a.t)}</span>`).join("")}${next.length ? `<span class="ach-chip" title="${esc(next.join(", "))}">${on.length ? "+" : ""}${next.length} à débloquer</span>` : ""}</div></div>`;
  }

  /* MC-05 (revu, plus de dopamine) : jours de suite */
  function daysHTML() {
    if (!G.days.length) return "";
    const n = dayStreak(), set = new Set(G.days), today = dayKey();
    const dots = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dayKey(d); dots.push(`<i class="${set.has(k) ? "on" : ""} ${k === today ? "today" : ""}"></i>`); }
    return `<div class="fact-days"><b id="daysN">${n}</b><span>jour${n > 1 ? "s" : ""} de suite</span><span class="days-dots">${dots.join("")}</span></div>`;
  }
  function flipLogo() {
    const w = $(".brand .logo-flip");
    if (!w || w._busy) return;
    w._busy = true; X.logoFlip(w); setTimeout(() => { w._busy = false; }, 1300);
  }
  let LOGO_DONE = false;
  function homeFx(root) {
    if (!LOGO_DONE) { LOGO_DONE = true; setTimeout(flipLogo, 150); }
    const title = $(".hero-t", root), hl = $(".hero-t .hl", root);
    X.wordsIn(title);
    const t1 = setTimeout(() => { const w = $(".fx-w", hl) || hl; X.shimmer(w); X.underline(hl, "var(--accent)"); }, 750);
    const hero = $(".hero", root);
    if (hero) X.spotlight(hero);
    countAll(root);
    const hp = $(".hero-prog", root);
    if (hp) { X.fillBars($$(".bar i", hp)); const b = $(".hp-top b", hp); if (b) X.countUp(b, parseInt(b.textContent, 10) || 0, { suffix: " %" }); }
    X.stagger($$(".covers > *", root), { y: 16, step: 80, duration: 520 });
    X.fillBars($$(".cv-bar i", root));
    const covers = $$(".covers button.cover", root);
    covers.forEach(c => X.tilt(c));
    if (covers[0]) {
      const c = covers[0]; let fl = null;
      const start = () => { fl = X.float(c, { rotate: 0 }); };
      const t2 = setTimeout(start, 900);
      c.addEventListener("pointerenter", () => { if (fl && fl.cancel) fl.cancel(); fl = null; });
      c.addEventListener("pointerleave", () => { if (!fl) start(); });
      CLEAN.push(() => { clearTimeout(t2); if (fl && fl.cancel) fl.cancel(); });
    }
    const cta = $("#start", root);
    const t3 = cta ? setTimeout(() => X.breathe(cta), 2600) : 0;
    /* Jours de suite : on fête une seule fois par jour */
    const today = dayKey(), dn = $("#daysN", root);
    if (dn && G.days.includes(today) && G.celebrated !== today) {
      G.celebrated = today; save();
      const n = dayStreak();
      setTimeout(() => {
        X.countUp(dn, n, { from: Math.max(0, n - 1), duration: 700 });
        X.pop(dn.parentNode, 1.06);
        X.burst(dn, { count: 14, min: 24, max: 60 });
        X.stagger($$(".days-dots i", root), { y: 0, scale: .4, step: 60 });
      }, 900);
    }
    CLEAN.push(() => { clearTimeout(t1); clearTimeout(t3); });
  }

  /* Mode application (écran d'accueil iOS / Android) */
  const UA = navigator.userAgent || "";
  const IS_IOS = /iP(hone|ad|od)/.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const STANDALONE = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  document.documentElement.classList.toggle("standalone", !!STANDALONE);
  let INSTALL = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); INSTALL = e; });
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { /* hors ligne indisponible */ }));
  }
  function installRowHTML() {
    if (STANDALONE) return "";
    const how = IS_IOS ? "Safari : Partager, « Sur l'écran d'accueil »." : INSTALL ? "Plein écran, hors ligne." : "Menu du navigateur : « Installer l'application ».";
    return `<div class="set-row"><div><b>Installer l'app</b><span>${how}</span></div>${INSTALL ? `<button class="btn secondary sm" id="sInstall">Installer</button>` : ""}</div>`;
  }

  /* IM-01 / IM-02 : petit onglet de réglages */
  function openSettings() {
    let dirty = false;
    const hlpNow = document.body.dataset.space === "hlp";
    const rmSys = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seg = (id, opts, cur) => `<div class="segmented" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(v) === String(cur) ? "on" : ""}">${l}</button>`).join("")}</div>`;
    const card = openModal(`
      <div class="modal-head"><h3>Réglages</h3><button class="icon-btn" data-close aria-label="Fermer">${ICON.close}</button></div>
      <div class="set-row"><div><b>Effets visuels</b><span>Jamais de son.</span></div>${seg("sFx", [[0, "Aucun"], [1, "Doux"], [2, "Complet"]], G.fx)}</div>
      <div class="set-row"><div><b>Animations</b><span>« Auto » : réglage de l'appareil${rmSys ? " (réduites)" : ""}.</span></div>${seg("sMo", [["auto", "Auto"], ["reduce", "Réduites"], ["full", "Complètes"]], G.motion)}</div>
      <div class="set-row"><div><b>Rappel actif</b><span>Propositions masquées avant de répondre.</span></div>${switchHTML("sRecall", G.recall)}</div>
      <div class="set-row"><div><b>Sans citations</b>${hlpNow ? "<span>Spécialité · recommandé : garder les citations.</span>" : ""}</div>${switchHTML("sNq", noQ(hlpNow))}</div>
      <div class="set-row"><div><b>Repères de lecture</b><span>Idées clés, auteurs, œuvres.</span></div>${switchHTML("sHl", G.hl !== false)}</div>
      <div class="set-row"><div><b>Longueur des séries</b></div>${seg("sLen", [[8, "8"], [12, "12"], [20, "20"]], G.len)}</div>
      ${installRowHTML()}
      <div class="set-foot"><span></span><button class="btn secondary sm" id="sTry">Essayer les effets</button></div>`, "settings", () => { if (dirty) render(); });
    const segBind = (id, fn) => $$("#" + id + " button", card).forEach(b => b.onclick = () => { $$("#" + id + " button", card).forEach(x => x.classList.toggle("on", x === b)); fn(b.dataset.v); save(); });
    segBind("sFx", v => { G.fx = +v; applyFx(); });
    segBind("sMo", v => { G.motion = v; applyFx(); });
    segBind("sLen", v => { G.len = +v; dirty = true; });
    bindSwitch("sRecall", v => { G.recall = v; save(); dirty = true; });
    bindSwitch("sNq", v => { G[nqKey(hlpNow)] = v; save(); dirty = true; });
    bindSwitch("sHl", v => { G.hl = v; save(); applyFx(); });
    const si = $("#sInstall", card); if (si) si.onclick = () => { INSTALL.prompt(); INSTALL.userChoice.finally(() => { INSTALL = null; closeModal(); }); };
    $("#sTry", card).onclick = e => { const b = e.currentTarget; X.ripple(b, e.clientX, e.clientY, "rgba(0,113,227,.25)"); X.pop(b); X.burst(b); };
  }

  /* MC-03 : gain de la soirée, à la fin d'une session du plan */
  function showGain(from, to) {
    if (from == null) return;
    const gain = to - from;
    const card = openModal(`
      <div class="eyebrow accent">Session terminée</div>
      <h2 class="gain-t">Ce soir : <span class="gain-n">${gain >= 0 ? "+" : ""}${gain}</span> point${Math.abs(gain) > 1 ? "s" : ""} de préparation</h2>
      <div class="gain-bars">
        <div><span>Avant</span><span class="bar"><i style="width:${from}%;background:var(--fill-3)"></i></span><b>${from} %</b></div>
        <div><span>Après</span><span class="bar good"><i class="after" style="width:${to}%"></i></span><b>${to} %</b></div>
      </div>
      <p class="muted">Session terminée.</p>
      <button class="btn primary lg" data-close>Voir le bilan</button>`, "gain");
    X.fillBars([$(".after", card)]);
    const n = $(".gain-n", card);
    if (gain > 0) { X.countUp(n, gain, { duration: 900 }); setTimeout(() => { n.textContent = "+" + gain; X.pop(n, 1.15); X.burst(n, { count: 18 }); }, 950); }
  }

  /* ---------- Rendus par type ---------- */
  const R = {};
  function recallWrap(inner, t, p, btn) {
    return `<div class="recall-wrap ${G.recall ? "hidden" : ""}" data-rw><div class="recall-target">${inner}</div>
      <div class="recall-cover"><div class="recall-box"><b>${esc(t)}</b>${p ? `<p>${esc(p)}</p>` : ""}<button class="btn primary" data-reveal>${esc(btn || "Afficher les propositions")} <kbd>Espace</kbd></button></div></div></div>`;
  }
  function bindReveal(el) {
    const w = $("[data-rw]", el);
    const reveal = () => { if (w) w.classList.remove("hidden"); };
    const b = $("[data-reveal]", el); if (b) b.onclick = reveal;
    return { reveal, hidden: () => !!(w && w.classList.contains("hidden")) };
  }

  R.qcm = function (ex, el, api) {
    const multi = Array.isArray(ex.answer);
    const ans = multi ? ex.answer : [ex.answer];
    const order = shuffle(ex.options.map((_, i) => i));
    const sel = new Set();
    const inner = (multi ? `<p class="multi-hint">Plusieurs réponses possibles.</p>` : "") +
      recallWrap(`<div class="opts">${order.map((oi, k) => `<button class="opt" data-i="${oi}"><span class="k">${"ABCD"[k]}</span><span>${esc(ex.options[oi])}</span></button>`).join("")}</div>`,
        "Répondre d'abord de tête", "");
    /* Explication de texte : le passage à gauche, les propositions à droite */
    el.innerHTML = ex.passage
      ? `<div class="pass-wrap"><figure class="passage"><blockquote>${esc(ex.passage)}</blockquote>${ex.src ? `<figcaption>${esc(ex.src)}</figcaption>` : ""}</figure><div class="pass-q">${inner}</div></div>`
      : inner;
    const rv = bindReveal(el);
    const btns = $$(".opt", el);
    const toggle = i => {
      if (CHECKED) return;
      if (multi) { sel.has(i) ? sel.delete(i) : sel.add(i); } else { sel.clear(); sel.add(i); }
      btns.forEach(b => b.classList.toggle("sel", sel.has(+b.dataset.i)));
      api.ready(sel.size > 0);
    };
    btns.forEach(b => b.onclick = () => toggle(+b.dataset.i));
    return {
      reveal: rv.reveal,
      key(k) {
        const j = "abcd".indexOf(k.toLowerCase()) >= 0 ? "abcd".indexOf(k.toLowerCase()) : "1234".indexOf(k);
        if (j < 0 || j >= order.length) return false;
        if (rv.hidden()) { rv.reveal(); return true; }
        toggle(order[j]); return true;
      },
      check() {
        rv.reveal();
        const ok = ans.filter(a => sel.has(a)).length, bad = [...sel].filter(a => !ans.includes(a)).length;
        const score = multi ? Math.max(0, (ok - bad) / ans.length) : (ok ? 1 : 0);
        btns.forEach(b => { const i = +b.dataset.i; b.classList.remove("sel"); if (ans.includes(i)) b.classList.add("correct"); else if (sel.has(i)) b.classList.add("wrong"); });
        return { score, given: [...sel].map(i => ex.options[i]).join(" / ") || "—", expected: ans.map(i => ex.options[i]).join(" / "), expectedHTML: `<p>${ans.map(i => esc(ex.options[i])).join("<br>")}</p>` };
      }
    };
  };

  R.vf = function (ex, el, api) {
    el.innerHTML = `<div class="vf"><p class="vf-s">${esc(ex.s)}</p><div class="vf-btns"><button class="vf-btn" data-v="1">Vrai <kbd>V</kbd></button><button class="vf-btn" data-v="0">Faux <kbd>F</kbd></button></div></div>`;
    let given = null;
    const btns = $$(".vf-btn", el);
    btns.forEach(b => b.onclick = () => { if (CHECKED) return; given = b.dataset.v === "1"; api.check(); });
    return {
      key(k) { k = k.toLowerCase(); if (k === "v") { btns[0].click(); return true; } if (k === "f") { btns[1].click(); return true; } return false; },
      check() {
        btns.forEach(b => { const v = b.dataset.v === "1"; if (v === ex.a) b.classList.add("correct"); else if (v === given) b.classList.add("wrong"); });
        return { score: given === ex.a ? 1 : 0, given: given == null ? "—" : given ? "Vrai" : "Faux", expected: ex.a ? "Vrai" : "Faux", expectedHTML: `<p><b>${ex.a ? "Vrai" : "Faux"}</b></p>` };
      }
    };
  };

  R.fill = function (ex, el, api) {
    const bits = ex.text.split(/\[\[(.+?)\]\]/);
    const blanks = [];
    let html = "";
    bits.forEach((b, i) => {
      if (i % 2 === 0) { html += esc(b); return; }
      const alts = b.split("|"), k = blanks.length;
      blanks.push(alts);
      const w = Math.max(5, Math.max.apply(null, alts.map(a => a.length)) + 2);
      html += `<input class="blank" data-k="${k}" style="width:${w}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Mot manquant ${k + 1}">`;
    });
    el.innerHTML = `<p class="fill-text">${html}</p><p class="fill-note">${blanks.length > 1 ? blanks.length + " mots à retrouver." : "Un mot à retrouver."}</p>`;
    const inputs = $$(".blank", el);
    const hinted = new Set();
    inputs.forEach((inp, k) => {
      inp.addEventListener("input", () => api.ready(inputs.some(x => x.value.trim())));
      inp.addEventListener("keydown", e => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        if (CHECKED) { api.next(); return; }
        const nxt = inputs.slice(k + 1).find(x => !x.value.trim());
        if (nxt) nxt.focus(); else if (inputs.some(x => x.value.trim())) api.check();
      });
    });
    setTimeout(() => { if (inputs[0] && !CHECKED) inputs[0].focus({ preventScroll: true }); }, 60);
    api.hint(() => {
      inputs.forEach((inp, k) => {
        if (inp.value.trim()) return;
        const a = blanks[k][0];
        inp.placeholder = a.slice(0, 1) + "·".repeat(Math.max(0, a.length - 1));
        hinted.add(k);
      });
      const f = inputs.find(x => !x.value.trim()); if (f) f.focus();
    });
    return {
      check() {
        let typo = false;
        const items = inputs.map((inp, k) => {
          const v = norm(inp.value), alts = blanks[k].map(norm);
          let ok = alts.includes(v);
          if (!ok && v.length >= 5 && alts.some(a => a.length >= 5 && lev(a, v) <= 1)) { ok = true; typo = true; }
          inp.disabled = true;
          inp.classList.add(ok ? "correct" : "wrong");
          if (!ok) inp.insertAdjacentHTML("afterend", `<span class="fix">${esc(blanks[k][0])}</span>`);
          return { r: ok ? (hinted.has(k) ? 0.5 : 1) : 0 };
        });
        const full = esc(ex.text.replace(/\[\[(.+?)\]\]/g, (_, a) => a.split("|")[0]));
        return {
          score: avg(items.map(i => i.r)), typo,
          given: inputs.map(i => i.value.trim() || "∅").join(" · "), expected: blanks.map(b => b[0]).join(" · "),
          expectedHTML: ex.plain ? `<p>${full}</p>` : `<p class="quote">« ${full} »</p>`
        };
      }
    };
  };

  R.part = function (ex, el, api) {
    const cols = Math.min(CH.length, 6);
    el.innerHTML = `<div class="pq"><p class="quote">${esc(ex.quote)}</p>${recallWrap(`<div class="part-btns" style="grid-template-columns:repeat(${cols},1fr)">${CH.map(p => `<button class="part-btn" data-p="${p}"><span class="r">${PARTS[p].roman}</span><span class="l">${esc(PARTS[p].label)}</span></button>`).join("")}</div>`, "Situer de tête", "", "Afficher les choix")}</div>`;
    const rv = bindReveal(el);
    let given = null;
    const btns = $$(".part-btn", el);
    btns.forEach(b => b.onclick = () => { if (CHECKED) return; given = +b.dataset.p; api.check(); });
    return {
      reveal: rv.reveal,
      key(k) { const n = parseInt(k, 10); if (n >= 1 && n <= btns.length) { if (rv.hidden()) { rv.reveal(); return true; } btns[n - 1].click(); return true; } return false; },
      check() {
        rv.reveal();
        btns.forEach(b => { const p = +b.dataset.p; if (p === ex.a) b.classList.add("correct"); else if (p === given) b.classList.add("wrong"); });
        return { score: given === ex.a ? 1 : 0, given: given ? PARTS[given].name : "—", expected: PARTS[ex.a].name, expectedHTML: `<p><b>${esc(PARTS[ex.a].name)}</b> · ${esc(PARTS[ex.a].title)}</p>` };
      }
    };
  };

  function makeSortable(list) {
    let drag = null;
    const gap = () => parseFloat(getComputedStyle(list).rowGap) || 8;
    const move = e => {
      if (!drag) return;
      const it = drag.item;
      it.style.transform = `translateY(${e.clientY - drag.y0}px)`;
      const r = it.getBoundingClientRect(), mid = r.top + r.height / 2;
      const next = it.nextElementSibling, prev = it.previousElementSibling;
      if (next) { const nr = next.getBoundingClientRect(); if (mid > nr.top + nr.height / 2) { list.insertBefore(next, it); drag.y0 += nr.height + gap(); } }
      if (prev) { const pr = prev.getBoundingClientRect(); if (mid < pr.top + pr.height / 2) { list.insertBefore(prev, it.nextElementSibling); drag.y0 -= pr.height + gap(); } }
      it.style.transform = `translateY(${e.clientY - drag.y0}px)`;
    };
    const end = () => {
      if (!drag) return;
      drag.item.style.transform = ""; drag.item.classList.remove("dragging"); drag = null;
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", end); window.removeEventListener("pointercancel", end);
    };
    list.addEventListener("pointerdown", e => {
      if (CHECKED || e.button !== 0) return;
      const item = e.target.closest(".s-item");
      if (!item || e.target.closest("button")) return;
      e.preventDefault();
      drag = { item, y0: e.clientY };
      item.classList.add("dragging");
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);
    });
    CLEAN.push(end);
  }
  R.order = function (ex, el, api) {
    let idx = ex.items.map((_, i) => i);
    do { idx = shuffle(idx); } while (idx.every((v, i) => v === i));
    el.innerHTML = `<ol class="sortable">${idx.map(i => `<li class="s-item" data-i="${i}"><span class="grip">${ICON.grip}</span><span class="num"></span><span class="txt">${esc(ex.items[i])}</span><span class="arrows"><button data-mv="-1" aria-label="Monter">${ICON.up}</button><button data-mv="1" aria-label="Descendre">${ICON.down}</button></span></li>`).join("")}</ol>`;
    const list = $(".sortable", el);
    makeSortable(list);
    list.addEventListener("click", e => {
      const b = e.target.closest("[data-mv]"); if (!b || CHECKED) return;
      const li = b.closest(".s-item");
      if (+b.dataset.mv < 0 && li.previousElementSibling) list.insertBefore(li, li.previousElementSibling);
      if (+b.dataset.mv > 0 && li.nextElementSibling) list.insertBefore(li.nextElementSibling, li);
    });
    api.ready(true);
    return {
      check() {
        const lis = $$(".s-item", list), cur = lis.map(li => +li.dataset.i);
        let ok = 0;
        lis.forEach((li, pos) => {
          const i = +li.dataset.i, good = i === pos;
          ok += good ? 1 : 0;
          li.classList.add(good ? "correct" : "wrong");
          $(".arrows", li).innerHTML = good ? "" : `<span class="should">place ${i + 1}</span>`;
        });
        return { score: ok / cur.length, given: cur.map(i => ex.items[i]).join(" → "), expected: ex.items.join(" → "), expectedHTML: `<ol>${ex.items.map(t => `<li>${esc(t)}</li>`).join("")}</ol>` };
      }
    };
  };

  function observe(target, fn) {
    if (!window.ResizeObserver) { window.addEventListener("resize", fn); CLEAN.push(() => window.removeEventListener("resize", fn)); return; }
    const ro = new ResizeObserver(() => fn());
    ro.observe(target);
    CLEAN.push(() => ro.disconnect());
  }
  R.match = function (ex, el, api) {
    const n = ex.pairs.length;
    const rOrder = shuffle(ex.pairs.map((_, i) => i));
    const COLORS = ["#0071e3", "#5856d6", "#30b0c7", "#ff9f0a", "#af52de", "#a2845e"];
    el.innerHTML = `<div class="match"><svg class="lines"></svg>
      <div class="col l">${ex.pairs.map((p, i) => `<button class="m-item" data-side="l" data-i="${i}"><span>${esc(p.l)}</span><span class="badge"></span></button>`).join("")}</div>
      <div class="col r">${rOrder.map(i => `<button class="m-item" data-side="r" data-i="${i}"><span>${esc(ex.pairs[i].r)}</span><span class="badge"></span></button>`).join("")}</div></div>`;
    const wrap = $(".match", el), svg = $("svg.lines", el);
    const link = {};
    let sel = null, result = null;
    const leftOf = (side, i) => side === "l" ? (i in link ? i : null) : (() => { for (const k in link) if (link[k] === i) return +k; return null; })();
    const unlink = (side, i) => { const L = leftOf(side, i); if (L != null) delete link[L]; };
    wrap.addEventListener("click", e => {
      const b = e.target.closest(".m-item"); if (!b || CHECKED) return;
      const side = b.dataset.side, i = +b.dataset.i;
      if (!sel || sel.side === side) {
        const same = sel && sel.side === side && sel.i === i;
        unlink(side, i);
        sel = same ? null : { side, i };
      } else {
        const L = side === "l" ? i : sel.i, Rr = side === "r" ? i : sel.i;
        unlink("l", L); unlink("r", Rr);
        link[L] = Rr; sel = null;
      }
      draw(); api.ready(Object.keys(link).length === n);
    });
    function draw() {
      const keys = Object.keys(link).map(Number).sort((a, b) => a - b);
      const num = {}; keys.forEach((L, k) => { num[L] = k; });
      const colorOf = L => result ? (result[L] ? "var(--green-mark)" : "var(--red-mark)") : COLORS[num[L] % COLORS.length];
      $$(".m-item", wrap).forEach(b => {
        const side = b.dataset.side, i = +b.dataset.i, L = leftOf(side, i);
        b.classList.toggle("paired", L != null);
        b.classList.toggle("sel", !!sel && sel.side === side && sel.i === i);
        const badge = $(".badge", b);
        if (L != null) { badge.textContent = num[L] + 1; badge.style.background = colorOf(L); }
      });
      const wr = wrap.getBoundingClientRect();
      svg.innerHTML = keys.map(L => {
        const a = $(`.m-item[data-side="l"][data-i="${L}"]`, wrap).getBoundingClientRect();
        const b = $(`.m-item[data-side="r"][data-i="${link[L]}"]`, wrap).getBoundingClientRect();
        const x1 = a.right - wr.left, y1 = a.top + a.height / 2 - wr.top, x2 = b.left - wr.left, y2 = b.top + b.height / 2 - wr.top, mx = (x1 + x2) / 2;
        return `<path d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" stroke="${colorOf(L)}" ${result && !result[L] ? 'stroke-dasharray="5 5"' : ""}/>`;
      }).join("");
    }
    observe(wrap, draw);
    return {
      check() {
        result = {}; let ok = 0;
        ex.pairs.forEach((p, L) => { result[L] = link[L] === L; if (result[L]) ok++; });
        sel = null;
        $$(".m-item", wrap).forEach(b => {
          const L = leftOf(b.dataset.side, +b.dataset.i);
          if (L != null) b.classList.add(result[L] ? "correct" : "wrong"); else b.classList.add("wrong");
        });
        draw();
        const wrong = ex.pairs.map((p, L) => result[L] ? null : p.l + " → " + (link[L] != null ? ex.pairs[link[L]].r : "∅")).filter(Boolean);
        return {
          score: ok / n, items: ex.pairs.map((p, L) => ({ n: p.n, r: result[L] ? 1 : 0, g: p.l + " → " + (link[L] != null ? ex.pairs[link[L]].r : "∅"), e: p.l + " → " + p.r })),
          given: wrong.length ? wrong.join(" ; ") : "Tout juste", expected: ex.pairs.map(p => p.l + " → " + p.r).join(" ; "),
          expectedHTML: `<ul>${ex.pairs.map(p => `<li><b>${esc(p.l)}</b> : ${esc(p.r)}</li>`).join("")}</ul>`
        };
      }
    };
  };

  function tokenMover(el, onChange) {
    /* Sélection par clic + glisser-déposer pour les étiquettes (classer, schéma) */
    let sel = null;
    const zones = () => $$("[data-zone]", el);
    const setSel = tok => { sel = tok; $$(".token", el).forEach(t => t.classList.toggle("sel", t === sel)); zones().forEach(z => z.classList.toggle("target", !!sel && z.dataset.zone !== "bank")); };
    const moveTo = (tok, zone) => {
      const dest = $(".drop", zone) || zone;
      if (zone.dataset.single != null) { const old = $(".token", dest); if (old && old !== tok) $("[data-zone=bank]", el).appendChild(old); }
      dest.appendChild(tok);
      setSel(null); onChange();
    };
    el.addEventListener("click", e => {
      if (CHECKED) return;
      const tok = e.target.closest(".token");
      const zone = e.target.closest("[data-zone]");
      if (tok) {
        const inZone = tok.closest("[data-zone]");
        if (sel && sel !== tok && inZone && inZone.dataset.zone !== "bank" && inZone.dataset.single != null) { moveTo(sel, inZone); return; }
        if (!sel && inZone && inZone.dataset.single != null && inZone.dataset.zone !== "bank") { $("[data-zone=bank]", el).appendChild(tok); onChange(); return; }
        setSel(sel === tok ? null : tok); return;
      }
      if (zone && sel) moveTo(sel, zone);
    });
    el.addEventListener("dragstart", e => { const t = e.target.closest(".token"); if (!t || CHECKED) return; sel = t; t.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", "x"); } catch (err) { /* */ } });
    el.addEventListener("dragend", e => { const t = e.target.closest(".token"); if (t) t.classList.remove("dragging"); zones().forEach(z => z.classList.remove("over")); });
    el.addEventListener("dragover", e => { const z = e.target.closest("[data-zone]"); if (!z || !sel) return; e.preventDefault(); zones().forEach(x => x.classList.toggle("over", x === z)); });
    el.addEventListener("drop", e => { const z = e.target.closest("[data-zone]"); if (!z || !sel) return; e.preventDefault(); z.classList.remove("over"); const t = sel; moveTo(t, z); t.classList.remove("dragging"); });
  }

  R.sort = function (ex, el, api) {
    const order = shuffle(ex.items.map((_, i) => i));
    el.innerHTML = `<div class="sort-wrap"><div class="pool" data-zone="bank">${order.map(i => `<button class="token" draggable="true" data-i="${i}">${esc(ex.items[i].t)}</button>`).join("")}</div>
      <div class="buckets" style="grid-template-columns:repeat(${ex.buckets.length},minmax(0,1fr))">${ex.buckets.map((b, k) => `<div class="bucket" data-zone="${k}"><h5>${esc(b)}</h5><div class="drop"></div></div>`).join("")}</div></div>`;
    const placeOf = i => { const z = $(`.token[data-i="${i}"]`, el).closest("[data-zone]"); return z.dataset.zone === "bank" ? -1 : +z.dataset.zone; };
    tokenMover(el, () => api.ready(!$(".pool .token", el)));
    return {
      check() {
        let ok = 0;
        const items = ex.items.map((it, i) => {
          const pl = placeOf(i), good = pl === it.b; if (good) ok++;
          const tok = $(`.token[data-i="${i}"]`, el);
          tok.classList.add(good ? "correct" : "wrong"); tok.draggable = false;
          if (!good) tok.insertAdjacentHTML("beforeend", `<span class="should">→ ${esc(ex.buckets[it.b])}</span>`);
          return { n: it.n, r: good ? 1 : 0, g: it.t + " → " + (pl < 0 ? "non classé" : ex.buckets[pl]), e: it.t + " → " + ex.buckets[it.b] };
        });
        const wrong = ex.items.filter((it, i) => placeOf(i) !== it.b).map(it => it.t);
        return {
          score: ok / ex.items.length, items,
          given: wrong.length ? "Mal classés : " + wrong.join(" ; ") : "Tout juste", expected: ex.buckets.map((b, k) => b + " : " + ex.items.filter(x => x.b === k).map(x => x.t).join(", ")).join(" | "),
          expectedHTML: `<ul>${ex.buckets.map((b, k) => `<li><b>${esc(b)}</b> : ${ex.items.filter(x => x.b === k).map(x => esc(x.t)).join(" ; ")}</li>`).join("")}</ul>`
        };
      }
    };
  };

  R.schema = function (ex, el, api) {
    const slots = [];
    const slot = nd => { const k = slots.length; slots.push({ ans: nd.slot, n: nd.n }); return `<div class="slot" data-zone="s${k}" data-single data-s="${k}"></div>`; };
    let canvas = "";
    if (ex.layout === "flow") canvas = `<div class="flow ${ex.nodes.length === 6 ? "n6" : ""}">${ex.nodes.map(nd => `<div class="node ${nd.slot ? "" : "given"}" data-node><span class="cap">${esc(nd.cap)}</span>${nd.slot ? slot(nd) : `<span>${esc(nd.t)}</span>`}</div>`).join("")}</div>`;
    else if (ex.layout === "tree") canvas = `<div class="tree"><div class="tree-root" data-root>${esc(ex.root)}</div><div class="tree-branches">${ex.branches.map(br => `<div class="tree-col">${br.map(nd => `<div class="node ${nd.slot ? "" : "given"}" data-node>${nd.slot ? slot(nd) : `<span>${esc(nd.t)}</span>`}</div>`).join("")}</div>`).join("")}</div></div>`;
    else canvas = `<div class="pictos">${ex.nodes.map(nd => `<div class="picto">${PICTO[nd.icon] || ""}<span class="cap">${esc(nd.cap)}</span>${slot(nd)}</div>`).join("")}</div>`;
    const labels = shuffle(slots.map(s => s.ans).concat(ex.distract || []));
    el.innerHTML = `<div class="schema"><div class="sch-canvas"><svg class="lines"></svg>${canvas}</div><div class="bank" data-zone="bank">${labels.map(t => `<button class="token" draggable="true">${esc(t)}</button>`).join("")}</div></div>`;
    const tokText = new Map();
    $$(".bank .token", el).forEach((t, j) => tokText.set(t, labels[j]));
    tokenMover(el, () => { $$(".slot", el).forEach(s => s.classList.toggle("filled", !!$(".token", s))); api.ready(slots.every((_, k) => $(`.slot[data-s="${k}"] .token`, el))); });
    const canvasEl = $(".sch-canvas", el), svg = $("svg.lines", el);
    function draw() {
      if (ex.layout === "pictos") return;
      const cr = canvasEl.getBoundingClientRect();
      const rel = r => ({ l: r.left - cr.left, r: r.right - cr.left, t: r.top - cr.top, b: r.bottom - cr.top, cx: r.left - cr.left + r.width / 2, cy: r.top - cr.top + r.height / 2 });
      const paths = [];
      const nodes = $$("[data-node]", el).map(n => rel(n.getBoundingClientRect()));
      if (ex.layout === "flow") {
        for (let i = 0; i < nodes.length - 1; i++) {
          const a = nodes[i], b = nodes[i + 1];
          if (Math.abs(a.t - b.t) < 8) paths.push(`M${a.r + 4} ${a.cy} L${b.l - 6} ${b.cy}`);
          else paths.push(`M${a.cx} ${a.b + 4} C${a.cx} ${a.b + 26} ${b.cx} ${b.t - 26} ${b.cx} ${b.t - 6}`);
        }
      } else {
        const root = rel($("[data-root]", el).getBoundingClientRect());
        $$(".tree-col", el).forEach(col => {
          const ns = $$("[data-node]", col).map(n => rel(n.getBoundingClientRect()));
          if (ns[0]) paths.push(`M${root.cx} ${root.b + 4} C${root.cx} ${root.b + 22} ${ns[0].cx} ${ns[0].t - 22} ${ns[0].cx} ${ns[0].t - 6}`);
          for (let i = 0; i < ns.length - 1; i++) paths.push(`M${ns[i].cx} ${ns[i].b + 4} L${ns[i + 1].cx} ${ns[i + 1].t - 6}`);
        });
      }
      svg.innerHTML = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L8 5L1 9" fill="none" stroke="#c7c7cc" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>` + paths.map(d => `<path d="${d}" marker-end="url(#ah)"/>`).join("");
    }
    observe(canvasEl, draw);
    return {
      check() {
        let ok = 0;
        const items = slots.map((s, k) => {
          const sl = $(`.slot[data-s="${k}"]`, el), tok = $(".token", sl);
          const good = !!tok && tokText.get(tok) === s.ans; if (good) ok++;
          sl.classList.add(good ? "correct" : "wrong");
          if (!good) sl.insertAdjacentHTML("beforeend", `<span class="fixline">→ ${esc(s.ans)}</span>`);
          return { n: s.n, r: good ? 1 : 0, g: "case « " + s.ans + " » remplie par : " + (tok ? tokText.get(tok) : "rien"), e: s.ans };
        });
        $$(".token", el).forEach(t => { t.draggable = false; });
        return {
          score: ok / slots.length, items,
          given: slots.map((s, k) => { const t = $(`.slot[data-s="${k}"] .token`, el); return t ? tokText.get(t) : "∅"; }).join(" ; "),
          expected: slots.map(s => s.ans).join(" ; "),
          expectedHTML: `<ul>${slots.map(s => `<li>${esc(s.ans)}</li>`).join("")}</ul>${ex.distract ? `<p style="margin-top:8px" class="small muted">Pièges : ${ex.distract.map(esc).join(", ")}.</p>` : ""}`
        };
      }
    };
  };

  R.grid = function (ex, el, api) {
    const val = ex.rows.map(r => r.a.map(() => null));
    el.innerHTML = `<table class="grid-ex"><thead><tr><th></th>${ex.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${ex.rows.map((r, i) => `<tr><td class="t">${esc(r.t)}</td>${r.a.map((_, j) => `<td class="c"><button class="cell" data-r="${i}" data-c="${j}" aria-label="${esc(r.t)} : ${esc(ex.cols[j])}"></button></td>`).join("")}</tr>`).join("")}</tbody></table>`;
    $$(".cell", el).forEach(c => c.onclick = () => {
      if (CHECKED) return;
      const i = +c.dataset.r, j = +c.dataset.c, v = val[i][j];
      val[i][j] = v == null ? 1 : v === 1 ? 0 : null;
      c.textContent = val[i][j] == null ? "" : val[i][j] ? "✓" : "✗";
      c.className = "cell" + (val[i][j] == null ? "" : val[i][j] ? " yes" : " no");
      api.ready(val.every(row => row.every(x => x != null)));
    });
    return {
      check() {
        let ok = 0, tot = 0;
        const mark = v => v == null ? "?" : v ? "✓" : "✗";
        const items = ex.rows.map((r, i) => {
          let rowOk = 0;
          r.a.forEach((a, j) => {
            tot++;
            const good = val[i][j] === a; if (good) { ok++; rowOk++; }
            const c = $(`.cell[data-r="${i}"][data-c="${j}"]`, el);
            c.classList.add(good ? "correct" : "wrong");
            if (!good) { c.textContent = a ? "✓" : "✗"; c.classList.remove("yes", "no"); c.classList.add(a ? "yes" : "no"); }
          });
          return { n: r.n, r: rowOk / r.a.length, g: r.t + " : " + ex.cols.map((c, j) => c + " " + mark(val[i][j])).join(", "), e: r.t + " : " + ex.cols.map((c, j) => c + " " + mark(r.a[j])).join(", ") };
        });
        return {
          score: ok / tot, items,
          given: ex.rows.map((r, i) => r.t + " : " + val[i].map(mark).join("")).join(" | "),
          expected: ex.rows.map(r => r.t + " : " + r.a.map(mark).join("")).join(" | "),
          expectedHTML: `<p>Corrections en rouge dans le tableau.</p>`
        };
      }
    };
  };

  R.flash = function (ex, el, api) {
    el.innerHTML = `<div class="flash"><div class="flash-card"><div class="f">${esc(ex.f)}</div><div class="b" hidden>${esc(ex.b)}${ex.memo ? `<span class="memo">Image mentale : ${esc(ex.memo)}</span>` : ""}</div></div><div id="flashAct"><button class="btn primary lg" id="flip">Retourner la carte <kbd>Espace</kbd></button></div></div>`;
    let flipped = false, rating = null;
    function flip() {
      if (flipped) return;
      flipped = true;
      $(".b", el).hidden = false;
      $("#flashAct", el).innerHTML = `<div class="flash-rate"><button class="btn rate-0" data-r="0">Non su <kbd>1</kbd></button><button class="btn rate-1" data-r="0.5">À moitié <kbd>2</kbd></button><button class="btn rate-2" data-r="1">Su <kbd>3</kbd></button></div>`;
      $$("[data-r]", el).forEach(b => b.onclick = () => rate(+b.dataset.r));
    }
    function rate(r) { if (CHECKED) return; rating = r; api.check(); api.next(); }
    $("#flip", el).onclick = flip;
    return {
      reveal: flip,
      key(k) { if (!flipped) return false; const m = { 1: 0, 2: 0.5, 3: 1 }; if (k in m) { rate(m[k]); return true; } return false; },
      check() { return { score: rating == null ? 0 : rating, given: rating == null ? "—" : ["Non su", "À moitié", "Su"][rating * 2], expected: ex.b }; }
    };
  };

  /* Reconstituer une citation : toucher les mots dans l'ordre (sans rien écrire) */
  R.words = function (ex, el, api) {
    const toks = ex.t.split(/\s+/).filter(Boolean);
    const len = w => w.replace(/[^\p{L}]/gu, "").length;
    let hidden;
    if (ex.hide >= 1) hidden = toks.map((_, i) => i).filter(i => i > 0);
    else {
      const k = Math.max(2, Math.round(toks.length * ex.hide));
      const big = shuffle(toks.map((w, i) => i).filter(i => i > 0 && len(toks[i]) >= 4));
      const small = shuffle(toks.map((w, i) => i).filter(i => i > 0 && len(toks[i]) < 4 && len(toks[i]) >= 2));
      hidden = big.concat(small).slice(0, Math.min(k, toks.length - 1)).sort((a, b) => a - b);
    }
    const bank = shuffle(hidden.map(i => ({ i, w: toks[i] })));
    const fill = {};
    el.innerHTML = `<div class="words"><p class="w-line">${toks.map((w, i) => hidden.includes(i) ? `<span class="w-slot" data-s="${i}"></span>` : `<span class="w-fix">${esc(w)}</span>`).join(" ")}</p><p class="w-src">${esc(ex.a)}</p>
      <div class="w-bank">${bank.map((b, j) => `<button class="w-tok" data-b="${j}">${esc(b.w)}</button>`).join("")}</div></div>`;
    const slots = () => hidden.map(i => $(`.w-slot[data-s="${i}"]`, el));
    const paint = () => {
      const nextI = hidden.find(i => fill[i] == null);
      slots().forEach((sl, k) => { const i = hidden[k]; sl.textContent = fill[i] != null ? bank[fill[i]].w.replace(/'/g, "’") : ""; sl.classList.toggle("filled", fill[i] != null); sl.classList.toggle("next", i === nextI); });
      $$(".w-tok", el).forEach(t => t.classList.toggle("used", Object.values(fill).includes(+t.dataset.b)));
      api.ready(hidden.every(i => fill[i] != null));
    };
    const place = j => { if (CHECKED) return; const i = hidden.find(x => fill[x] == null); if (i == null) return; fill[i] = j; paint(); };
    const undo = i => { if (CHECKED || fill[i] == null) return; delete fill[i]; paint(); };
    $$(".w-tok", el).forEach(t => t.onclick = () => place(+t.dataset.b));
    slots().forEach((sl, k) => sl.onclick = () => undo(hidden[k]));
    paint();
    return {
      key(k) {
        if (k !== "Backspace") return false;
        const filled = hidden.filter(i => fill[i] != null);
        if (filled.length) undo(filled[filled.length - 1]);
        return true;
      },
      check() {
        let ok = 0;
        slots().forEach((sl, k) => {
          const i = hidden[k], good = fill[i] != null && bank[fill[i]].w === toks[i];
          if (good) ok++;
          sl.classList.remove("next");
          sl.classList.add(good ? "correct" : "wrong");
          if (!good) sl.insertAdjacentHTML("beforeend", `<span class="w-fixw">${esc(toks[i])}</span>`);
        });
        return {
          score: hidden.length ? ok / hidden.length : 1,
          given: toks.map((w, i) => hidden.includes(i) ? (fill[i] != null ? bank[fill[i]].w : "∅") : w).join(" "),
          expected: ex.t, expectedTitle: "La citation",
          expectedHTML: `<p class="quote">« ${esc(ex.t)} »</p><p class="small muted" style="margin-top:6px">${esc(ex.a)}</p>`
        };
      }
    };
  };

  /* =========================================================
     Mémoriser une citation : effacement, initiales, mot intrus,
     dictée, voix haute, série rapide
     ========================================================= */
  const QUOTE_TYPES = ["fade", "initials", "words", "intrus", "dictee", "voix", "serie"];
  const SELF_RATED = ["flash", "fade", "initials"];
  const isSelfRated = ex => SELF_RATED.includes(ex.type) || (ex.type === "voix" && !SPEECH_OK);
  const hasL = w => /[\p{L}\p{N}]/u.test(w);
  /* Mots d'une citation : la ponctuation isolée (« ; », « ? ») reste attachée au mot voisin */
  function qWords(t) {
    const out = [];
    String(t == null ? "" : t).split(/\s+/).filter(Boolean).forEach(w => { if (out.length && !hasL(w)) out[out.length - 1] += " " + w; else out.push(w); });
    if (out.length > 1 && !hasL(out[0])) out.splice(0, 2, out[0] + " " + out[1]);
    return out;
  }
  /* Comparaison sans accents, majuscules ni ponctuation */
  const wKey = w => fold(w).replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/[^\p{L}\p{N}]/gu, "");
  const srcHTML = ex => ex.a ? `<p class="mx-src">${esc(ex.a)}</p>` : "";
  const quoteFb = ex => `<p class="quote">« ${esc(ex.t)} »</p>${ex.a ? `<p class="small muted" style="margin-top:6px">${esc(ex.a)}</p>` : ""}`;
  const hiddenLine = ws => `<p class="mx-line" aria-hidden="true">${ws.map((w, i) => `<span class="mx-w gone" data-i="${i}">${esc(w)}</span>`).join(" ")}</p>`;
  const RATE_KEY = { 1: 0, 2: 0.5, 3: 1 };
  const rateTxt = r => r == null ? "—" : ["Non su", "À moitié", "Su"][r * 2];
  /* Auto-évaluation, comme la carte mémoire */
  function rateBar(box, onRate) {
    box.innerHTML = `<div class="flash-rate mx-rate"><button class="btn rate-0" data-r="0">Non su <kbd>1</kbd></button><button class="btn rate-1" data-r="0.5">À moitié <kbd>2</kbd></button><button class="btn rate-2" data-r="1">Su <kbd>3</kbd></button></div>`;
    const bs = $$("[data-r]", box);
    bs.forEach(b => b.onclick = () => onRate(+b.dataset.r));
    X.stagger(bs, { y: 6, step: 40 });
  }
  const lockRate = (box, r) => { const w = $(".mx-rate", box); if (!w) return; w.classList.add("done"); $$("[data-r]", w).forEach(b => b.classList.toggle("on", +b.dataset.r === r)); };
  /* Un appui ne compte qu'une fois (un clic et la barre d'espace peuvent arriver ensemble) */
  const once = fn => { let t = 0; return () => { const n = Date.now(); if (n - t < 220) return; t = n; fn(); }; };
  const light = (n, bad) => { n.classList.remove("gone", "lit", "lit-bad"); X.lightWord(n, bad); n.classList.add(bad ? "lit-bad" : "lit"); };

  /* Effacement : les mots disparaissent par quarts, on récite de tête, puis on vérifie */
  R.fade = function (ex, el, api) {
    const ws = qWords(ex.t);
    el.innerHTML = `<div class="mx mx-fade"><p class="mx-line">${ws.map((w, i) => `<span class="mx-w" data-i="${i}">${esc(w)}</span>`).join(" ")}</p>${srcHTML(ex)}
      <div class="mx-act"><button class="btn primary lg mx-go">Effacer <kbd>Espace</kbd></button></div></div>`;
    const nodes = $$(".mx-w", el), act = $(".mx-act", el);
    let shown = false, rating = null, presses = 0;
    const left = () => nodes.filter(n => !n.classList.contains("gone"));
    const uncover = () => { if (shown) return; shown = true; nodes.forEach(n => n.classList.remove("gone")); X.stagger(nodes, { y: 4, step: 28 }); };
    const rate = r => { if (CHECKED) return; rating = r; api.check(); api.next(); };
    const step = once(() => {
      if (CHECKED || shown) return;
      const l = left();
      if (!l.length) { uncover(); rateBar(act, rate); return; }
      const out = shuffle(l).slice(0, l.length <= 2 ? l.length : Math.max(1, Math.round(l.length / 4)));
      X.erase(out, { step: 60 });
      out.forEach(n => n.classList.add("gone"));
      presses++;
      if (!left().length) $(".mx-go", el).innerHTML = "Afficher <kbd>Espace</kbd>";
    });
    $(".mx-go", el).onclick = step;
    return {
      reveal: step,
      key(k) { if (!shown || !(k in RATE_KEY)) return false; rate(RATE_KEY[k]); return true; },
      check(giveUp) {
        uncover();
        if (giveUp || rating == null) act.innerHTML = ""; else lockRate(act, rating);
        const r = giveUp ? null : rating;
        return { score: r == null ? 0 : r, given: rateTxt(r) + (r != null && presses ? " · " + presses + " effacement" + (presses > 1 ? "s" : "") : ""), expected: ex.t, expectedTitle: "La citation", expectedHTML: quoteFb(ex) };
      }
    };
  };

  /* Initiales : chaque mot réduit à sa première lettre ; en toucher une révèle le mot (aide comptée) */
  R.initials = function (ex, el, api) {
    const ws = qWords(ex.t);
    const iniOf = w => {
      if (!hasL(w)) return w;
      const lead = w.match(/^[^\p{L}\p{N}]*/u)[0], tail = w.match(/[^\p{L}\p{N}]*$/u)[0];
      return lead + initialsOf(w.slice(lead.length, w.length - tail.length)) + tail;
    };
    el.innerHTML = `<div class="mx mx-ini"><p class="mx-line">${ws.map((w, i) => `<button class="mx-w ini" data-i="${i}">${esc(iniOf(w))}</button>`).join(" ")}</p>${srcHTML(ex)}
      <div class="mx-act"><button class="btn primary lg mx-go">Tout afficher <kbd>Espace</kbd></button></div></div>`;
    const nodes = $$(".mx-w", el), act = $(".mx-act", el), open = new Set();
    let helps = 0, shown = false, rating = null;
    const unfold = (i, anim) => { if (open.has(i)) return; open.add(i); const n = nodes[i]; n.innerHTML = esc(ws[i]); n.classList.remove("ini"); n.classList.add("open"); n.tabIndex = -1; if (anim) X.unfold(n); };
    const rate = r => { if (CHECKED) return; rating = r; api.check(); api.next(); };
    const uncover = () => { if (shown) return; shown = true; const rest = ws.map((_, i) => i).filter(i => !open.has(i)); rest.forEach(i => unfold(i)); X.stagger(rest.map(i => nodes[i]), { y: 4, step: 30 }); };
    const showAll = once(() => { if (CHECKED || shown) return; uncover(); rateBar(act, rate); });
    nodes.forEach((n, i) => n.onclick = () => { if (CHECKED || shown || open.has(i)) return; helps++; unfold(i, true); if (open.size === ws.length) showAll(); });
    $(".mx-go", el).onclick = showAll;
    return {
      reveal: showAll,
      key(k) { if (!shown || !(k in RATE_KEY)) return false; rate(RATE_KEY[k]); return true; },
      check(giveUp) {
        uncover();
        if (giveUp || rating == null) act.innerHTML = ""; else lockRate(act, rating);
        const r = giveUp ? null : rating;
        let score = r == null ? 0 : r;
        if (helps > ws.length / 3) score = Math.min(score, 0.5);
        return { score, given: rateTxt(r) + " · " + (helps ? helps + " mot" + (helps > 1 ? "s" : "") + " affiché" + (helps > 1 ? "s" : "") + " un à un" : "aucun mot affiché"), expected: ex.t, expectedTitle: "La citation", expectedHTML: quoteFb(ex) };
      }
    };
  };

  /* Le mot intrus : un mot remplacé par un voisin de sens ou un contraire (paires dans les deux sens, « a>b » : un seul sens) */
  const INTRUS_PAIRS = [
    "toujours/jamais tout/rien plus/moins pas>plus bien/mal souvent/rarement avant/après avec/sans beaucoup>peu",
    "homme/humain hommes/humains enfant/élève enfants/élèves nature/culture liberté/autonomie vérité/réalité esprit/âme raison/pensée idée/pensée idées/pensées",
    "monde/société vie/existence femme/fille femmes/filles maître/professeur maîtres/professeurs école/classe éducation/instruction art/œuvre arts/œuvres",
    "langage/langue mot/terme mots/termes sens/signification peuple/nation loi/règle lois/règles devoir/droit science/connaissance justice/sagesse",
    "bonheur/plaisir désir/besoin conscience/mémoire passé/avenir livre/texte livres/textes lecture/écriture discours/dialogue instrument/outil chose>réalité choses>réalités",
    "vrai/juste beau/vrai vraie>juste bon/mauvais bonne/mauvaise grand/petit grande/petite premier/dernier première/dernière libre/autonome libres/autonomes",
    "naturel/artificiel naturelle/artificielle universel/commun universelle/commune nouveau/ancien meilleur/pire facile/difficile possible/impossible utile/inutile",
    "public/privé publique/privée supérieur/inférieur obscure/confuse obscur/confus même/autre seul/unique",
    "savoir>connaître sait>connaît penser/croire pense/croit apprendre/enseigner apprend/enseigne peut/doit peuvent/doivent faut>doit voir/regarder",
    "vivre/exister vit/existe éduquer/instruire former/instruire lire/écrire parler/penser créer/inventer comprendre/connaître transmettre/enseigner",
    "autant>plus matin/soir jour/nuit jours/nuits deux/trois quatre/cinq sorte/forme sortes/formes faim/soif brutal/violent",
    "pouvons/devons pourrions/devrions pourrait/devrait faites/dites modèle/exemple modèles/exemples fixer/garder enfance/adolescence"
  ].join(" ");
  /* À défaut : déterminants et conjonctions */
  const INTRUS_SMALL = "le>un la>une les>des un>le une>la ce>le son>le sa>la ses>les et>ou ou>et mais>car car>mais";
  const INTRUS_LAST = "des>les";
  const INTRUS_GENDER = { monde: "m", société: "f", esprit: "m", âme: "f", art: "m", œuvre: "f", langage: "m", langue: "f", sens: "m", signification: "f", peuple: "m", nation: "f", jour: "m", nuit: "f" };
  function intrusTable(s) {
    const T = {};
    s.split(" ").filter(Boolean).forEach(p => { const one = p.includes(">"), [a, b] = p.split(/[\/>]/); (T[a] = T[a] || []).push(b); if (!one) (T[b] = T[b] || []).push(a); });
    return T;
  }
  const INTRUS_T = [intrusTable(INTRUS_PAIRS), intrusTable(INTRUS_SMALL), intrusTable(INTRUS_LAST)];
  const IN_VOW = /^[aeiouyhàâäéèêëîïôöùûüœæ]/i;
  const IN_SET = s => new Set(s.split(" "));
  const IN_NOVOW = IN_SET("le la de du au que ce ne je me se te sa ma ta");   /* devant voyelle, ils s'élident ou changent */
  const IN_CONS = IN_SET("cet bel nouvel vieil");                             /* jamais devant consonne */
  const IN_GEND = IN_SET("le la un une ce cet cette du au son sa mon ma ton ta quel quelle tout toute aucun aucune seul seule nul nulle vrai vraie bon bonne grand grande petit petite premier première dernier dernière beau belle nouveau nouvelle");
  const IN_DET = IN_SET("le la les un une des ces ce cet cette chaque tout tous son sa ses notre nos leur leurs du au aux");
  const IN_PRON = IN_SET("je tu il elle on nous vous ils elles ne");
  const noun = c => !!c.eli || IN_DET.has(c.prev);
  const noNe = c => !c.before.some(h => h === "ne" || h === "n");
  const notPron = c => !IN_PRON.has(c.prev) && c.prev !== "à" && c.prev !== "de";   /* « à les », « de le » : pronoms */
  const notInf = c => !/(er|ir|re)$/.test(c.next);                                    /* « sait avoir » ne devient pas « connaît avoir » */
  const IN_GUARD = {
    tout: c => !!c.tail || c.last || /^(est|était|a|va)$/.test(c.next), rien: c => noNe(c) && c.next !== "de" && c.next !== "d",
    plus: noNe, pas: c => c.next !== "plus" && c.next !== "moins",
    bien: c => c.next !== "que" && c.next !== "qu", faut: c => c.next !== "que" && c.next !== "qu",
    même: c => c.prev === "un" || c.prev === "une",
    humain: noun, humains: noun, passé: noun, devoir: noun, droit: noun,
    savoir: notInf, sait: notInf, existe: c => c.prev !== "il",
    ce: c => !/^(qu|que|qui|dont|est|sont|fut|sera|serait|était|n|c|s)$/.test(c.next),
    le: notPron, les: notPron, la: c => !IN_PRON.has(c.prev),
    des: c => /^(|comme|avec|pour|par|sans|et|ou)$/.test(c.prev)
  };
  /* Un mot : ponctuation de tête, élision (l', qu'…), mot, ponctuation de fin */
  function tokParts(w) {
    const lead = w.match(/^[^\p{L}\p{N}]*/u)[0];
    let rest = w.slice(lead.length);
    const tail = rest.match(/[^\p{L}\p{N}]*$/u)[0];
    rest = rest.slice(0, rest.length - tail.length);
    const m = rest.match(/^((?:jusqu|lorsqu|puisqu|quoiqu|qu|[ldnsjmtc])['’])(.+)$/iu);
    return m ? { lead, eli: m[1], core: m[2], tail } : { lead, eli: "", core: rest, tail };
  }
  /* Renvoie { bad, wrong } : l'indice du mot changé (parmi les mots séparés par des espaces) et le mot qui le remplace */
  function makeIntrus(t) {
    const toks = String(t == null ? "" : t).split(/\s+/).filter(Boolean), P = toks.map(tokParts);
    const head = p => p ? (p.eli ? p.eli.slice(0, -1) : p.core).toLowerCase() : "";
    const tiers = INTRUS_T.map(() => []);
    P.forEach((p, i) => {
      const core = p.core.toLowerCase();
      if (!core) return;
      const nx = P[i + 1] ? P[i + 1].eli + P[i + 1].core : "";
      const c = { eli: p.eli, tail: p.tail, last: i === P.length - 1, prev: i ? P[i - 1].core.toLowerCase() : "", next: head(P[i + 1]), before: P.slice(Math.max(0, i - 3), i).map(head) };
      INTRUS_T.forEach((T, k) => (T[core] || []).forEach(r => {
        if (r === core || (IN_GUARD[core] && !IN_GUARD[core](c))) return;
        if (p.eli ? !IN_VOW.test(r) : (IN_NOVOW.has(c.prev) && IN_VOW.test(r)) || (IN_CONS.has(c.prev) && !IN_VOW.test(r))) return;
        if (/^(le|la|ce|sa|ma|ta|de|que)$/.test(r) && IN_VOW.test(nx)) return;
        if (/^(le|les)$/.test(r) && (c.prev === "à" || c.prev === "de")) return;
        const ga = INTRUS_GENDER[core], gb = INTRUS_GENDER[r];
        if (ga && gb && ga !== gb && IN_GEND.has(c.prev)) return;
        tiers[k].push({ i, r });
      }));
    });
    /* Jamais le premier mot si l'on peut faire autrement ; « des » → « les » en tout dernier recours */
    const late = x => x.i > 0, main = tiers.slice(0, 2), last = tiers[2];
    const pool = main.map(l => l.filter(late)).concat(main, [last.filter(late), last]).find(l => l.length);
    if (!pool) return null;
    const { i, r } = pool[Math.floor(Math.random() * pool.length)], p = P[i];
    const rr = /^\p{Lu}/u.test(p.core) ? r.charAt(0).toUpperCase() + r.slice(1) : r;
    return { bad: i, wrong: p.lead + p.eli + rr + p.tail };
  }
  R.intrus = function (ex, el, api) {
    const toks = String(ex.t || "").split(/\s+/).filter(Boolean);
    let bad = ex.bad, wrong = ex.wrong;
    if (bad == null || wrong == null || !toks[bad]) { const m = makeIntrus(ex.t); if (!m) return R.fade(ex, el, api); bad = m.bad; wrong = m.wrong; }
    const orig = toks[bad], shown = toks.slice();
    shown[bad] = wrong;
    el.innerHTML = `<div class="mx mx-intrus"><p class="mx-line">${shown.map((w, i) => (i ? (hasL(w) ? " " : " ") : "") + (hasL(w) ? `<button class="mx-w" data-i="${i}">${esc(w)}</button>` : `<span class="mx-p">${esc(w)}</span>`)).join("")}</p>${srcHTML(ex)}</div>`;
    const btns = $$("button.mx-w", el), bb = btns.find(b => +b.dataset.i === bad);
    let tapped = null, cur = -1;
    btns.forEach(b => b.onclick = () => { if (CHECKED) return; tapped = +b.dataset.i; api.check(); });
    const fix = () => {
      if (!bb || bb.classList.contains("mx-bad")) return;
      const right = orig.replace(/'/g, "’");
      if (!X.correctWord(bb, right)) { bb.classList.add("mx-bad"); bb.insertAdjacentHTML("afterend", ` <span class="mx-good">${esc(right)}</span>`); }
    };
    return {
      key(k) {
        if ((k !== "ArrowRight" && k !== "ArrowLeft") || !btns.length) return false;
        const d = k === "ArrowRight" ? 1 : -1;
        cur = cur < 0 ? (d > 0 ? 0 : btns.length - 1) : (cur + d + btns.length) % btns.length;
        btns.forEach((b, j) => b.classList.toggle("mx-cur", j === cur));
        return true;
      },
      reveal() { if (cur >= 0 && btns[cur]) btns[cur].click(); },
      check(giveUp) {
        btns.forEach(b => b.classList.remove("mx-cur"));
        const ok = !giveUp && tapped === bad;
        if (ok) { X.pop(bb); fix(); }
        else {
          const tb = !giveUp && btns.find(b => +b.dataset.i === tapped);
          if (tb) { tb.classList.add("mx-miss"); X.shake(tb); setTimeout(fix, 280); } else fix();
        }
        return {
          score: ok ? 1 : 0, given: giveUp || tapped == null ? "—" : "« " + shown[tapped] + " »",
          expected: "« " + wrong + " » au lieu de « " + orig + " »", expectedTitle: "Le mot changé",
          expectedHTML: `<p class="mx-swap"><s>${esc(wrong)}</s> → <b>${esc(orig)}</b></p>` + quoteFb(ex)
        };
      }
    };
  };

  /* Mots retrouvés dans l'ordre (plus longue sous-suite commune) : indices des mots de la citation */
  function lcsHits(a, b) {
    const m = a.length, n = b.length, L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = a[i] && a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const hit = new Set();
    let i = 0, j = 0;
    while (i < m && j < n) { if (a[i] && a[i] === b[j]) { hit.add(j); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    return hit;
  }
  const K_DICT = "recto.dictee";
  /* Dictée de mémoire : chaque mot écrit s'allume s'il est juste, la citation reste cachée sinon */
  R.dictee = function (ex, el, api) {
    const ws = qWords(ex.t), keys = ws.map(wKey), T0 = Date.now();
    el.innerHTML = `<div class="mx mx-dictee">${hiddenLine(ws)}${srcHTML(ex)}
      <textarea class="mx-input" rows="3" placeholder="Écrire de mémoire" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Citation écrite de mémoire"></textarea></div>`;
    const nodes = $$(".mx-w", el), ta = $(".mx-input", el), st = ws.map(() => 0);
    let t0 = null;
    const paint = () => {
      const v = ta.value, typed = qWords(v), done = /\s$/.test(v) ? typed.length : typed.length - 1;
      ws.forEach((w, i) => {
        const s = i < done ? (wKey(typed[i]) === keys[i] ? 1 : -1) : 0;
        if (s === st[i]) return;
        st[i] = s;
        const n = nodes[i];
        if (s) { light(n, s < 0); if (s < 0) n.classList.add("gone"); }
        else { n.classList.remove("lit", "lit-bad"); n.classList.add("gone"); }
      });
      api.ready(!!v.trim());
    };
    ta.addEventListener("input", () => { if (t0 == null) t0 = Date.now(); paint(); });
    ta.addEventListener("keydown", e => {
      if (e.key !== "Enter" || e.isComposing) return;
      e.preventDefault();
      if (CHECKED) { api.next(); return; }
      if (ta.value.trim()) api.check();
    });
    setTimeout(() => { if (!CHECKED && el.isConnected) ta.focus({ preventScroll: true }); }, 60);
    return {
      check(giveUp) {
        const secs = Math.max(1, Math.round((Date.now() - (t0 || T0)) / 1000));
        const typed = giveUp ? [] : qWords(ta.value).slice(0, ws.length * 3);
        const hit = lcsHits(typed.map(wKey), keys);
        ta.disabled = true; ta.blur();
        $(".mx-line", el).removeAttribute("aria-hidden");
        nodes.forEach((n, i) => { n.classList.remove("gone", "lit", "lit-bad"); n.classList.add(hit.has(i) ? "lit" : "lit-bad"); });
        let score = giveUp || !ws.length ? 0 : hit.size / ws.length;
        if (score >= 0.95) score = 1;
        let line;
        if (score === 1) {
          const best = store.get(K_DICT) || {}, k = wKey(ex.t).slice(0, 80), prev = best[k];
          if (hit.size === ws.length && (!prev || secs < prev)) { best[k] = secs; store.set(K_DICT, best); }
          line = "Juste en " + secs + " s" + (prev ? (secs < prev ? " · meilleur temps" : " · meilleur temps " + prev + " s") : "");
        } else line = hit.size + " mot" + (hit.size > 1 ? "s" : "") + " sur " + ws.length + " · " + secs + " s";
        return {
          score, given: giveUp ? "—" : score === 1 ? line : (ta.value.trim() || "—") + " · " + secs + " s",
          expected: ex.t, expectedTitle: "La citation", expectedHTML: quoteFb(ex) + (giveUp ? "" : `<p class="mx-best ${score === 1 ? "" : "mid"}">${esc(line)}</p>`)
        };
      }
    };
  };

  /* À voix haute : les mots reconnus s'allument dans l'ordre ; sans micro, on récite puis on vérifie */
  R.voix = function (ex, el, api) {
    const ws = qWords(ex.t), keys = ws.map(wKey);
    el.innerHTML = `<div class="mx mx-voix">${hiddenLine(ws)}${srcHTML(ex)}<div class="mx-zone"></div></div>`;
    const nodes = $$(".mx-w", el), zone = $(".mx-zone", el), hit = new Set();
    let mode = "", rec = null, on = false, pulse = null, base = 0, reached = 0, idle = 0, failed = false, ending = false, shown = false, rating = null, btn = null, heard = null;
    const near = (a, b) => !!b && (a === b || (b.length >= 5 && lev(a, b) <= 1));
    const match = (from, txt) => {
      let r = from;
      String(txt).split(/\s+/).forEach(w => {
        const k = wKey(w);
        if (!k || r >= ws.length) return;
        if (near(k, keys[r])) { if (!hit.has(r)) { hit.add(r); light(nodes[r]); } r++; }
        else if (r + 1 < ws.length && near(k, keys[r + 1])) { if (!hit.has(r + 1)) { hit.add(r + 1); light(nodes[r + 1]); } r += 2; }
      });
      return r;
    };
    const setBtn = live => { if (!btn) return; btn.textContent = live ? "Terminer" : "Parler"; btn.classList.toggle("on", live); };
    const calm = () => { on = false; if (pulse) { pulse.stop(); pulse = null; } setBtn(false); };
    function stopRec() {
      calm();
      if (!rec) return;
      const r = rec; rec = null;
      r.onresult = r.onerror = r.onend = null;
      try { r.abort(); } catch (e) { /* déjà arrêtée */ }
    }
    function start() {
      if (CHECKED || on || mode !== "mic") return;
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      try { rec = new SR(); } catch (e) { rec = null; selfMode(true); return; }
      rec.lang = "fr-FR"; rec.interimResults = true; rec.continuous = true;
      reached = base; failed = false;
      rec.onresult = e => {
        if (!el.isConnected) return stopRec();
        let txt = "";
        for (let i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript + " ";
        const n0 = hit.size;
        reached = Math.max(reached, match(base, txt));
        if (hit.size > n0) idle = 0;
        if (heard) heard.textContent = txt.trim().split(/\s+/).slice(-10).join(" ");
      };
      rec.onerror = e => { if (e.error !== "no-speech" && e.error !== "aborted") failed = true; };
      rec.onend = () => {
        if (!el.isConnected) return stopRec();
        base = Math.max(base, reached); reached = base;
        if (ending) { rec = null; calm(); if (!CHECKED) api.check(); return; }
        if (failed) { rec = null; selfMode(true); return; }
        /* La reconnaissance s'arrête d'elle-même après un silence : on relance, sans fin si rien n'avance */
        if (on && !CHECKED && ++idle < 4) { try { rec.start(); return; } catch (x) { /* relance impossible */ } }
        rec = null; calm();
      };
      try { rec.start(); } catch (e) { rec = null; selfMode(true); return; }
      on = true; idle = 0;
      pulse = X.listen(btn) || null;
      setBtn(true);
      api.ready(true);
    }
    function finish() {
      if (CHECKED) return;
      if (!rec) { api.check(); return; }
      ending = true; calm();
      try { rec.stop(); } catch (e) { /* */ }
      setTimeout(() => { if (!CHECKED && el.isConnected) api.check(); }, 900);
    }
    function micMode() {
      mode = "mic";
      zone.innerHTML = `<div class="mx-act"><button class="btn primary lg mx-mic">Parler</button></div><p class="mx-heard" aria-live="polite"></p>`;
      btn = $(".mx-mic", zone); heard = $(".mx-heard", zone);
      btn.onclick = once(() => on ? finish() : start());
    }
    function selfMode(fromMic) {
      stopRec();
      if (mode === "self") return;
      mode = "self"; btn = heard = null;
      if (fromMic) { api.selfRated && api.selfRated(); hit.clear(); nodes.forEach(n => { n.classList.remove("lit", "lit-bad"); n.classList.add("gone"); }); }
      zone.innerHTML = `<p class="mx-note">${fromMic ? "Micro indisponible. " : ""}Réciter à voix haute, puis afficher.</p><div class="mx-act"><button class="btn primary lg mx-go">Afficher <kbd>Espace</kbd></button></div>`;
      $(".mx-go", zone).onclick = show;
    }
    const rate = r => { if (CHECKED) return; rating = r; api.check(); api.next(); };
    const uncover = () => { if (shown) return; shown = true; nodes.forEach(n => n.classList.remove("gone")); X.stagger(nodes, { y: 4, step: 28 }); };
    const show = once(() => {
      if (CHECKED || shown || mode !== "self") return;
      uncover();
      const nt = $(".mx-note", zone); if (nt) nt.remove();
      rateBar($(".mx-act", zone), rate);
    });
    if (SPEECH_OK) micMode(); else selfMode(false);
    CLEAN.push(() => { ending = false; stopRec(); });
    return {
      reveal() { if (mode === "self") show(); else if (!on) start(); },
      key(k) { if (mode !== "self" || !shown || !(k in RATE_KEY)) return false; rate(RATE_KEY[k]); return true; },
      check(giveUp) {
        ending = false; stopRec();
        $(".mx-line", el).removeAttribute("aria-hidden");
        if (mode === "self") {
          uncover();
          const act = $(".mx-act", zone);
          if (act) { if (giveUp || rating == null) act.innerHTML = ""; else lockRate(act, rating); }
          const r = giveUp ? null : rating;
          return { score: r == null ? 0 : r, given: rateTxt(r), expected: ex.t, expectedTitle: "La citation", expectedHTML: quoteFb(ex) };
        }
        if (btn) btn.disabled = true;
        nodes.forEach((n, i) => { if (!hit.has(i)) { n.classList.remove("gone"); n.classList.add("lit-bad"); } });
        const n = giveUp ? 0 : hit.size;
        return {
          /* La reconnaissance vocale se trompe parfois sur un mot : 95 % suffit, comme pour la dictée */
          score: ws.length ? (n / ws.length >= 0.95 ? 1 : n / ws.length) : 0, given: giveUp ? "—" : n + " mot" + (n > 1 ? "s" : "") + " reconnu" + (n > 1 ? "s" : "") + " sur " + ws.length,
          expected: ex.t, expectedTitle: "La citation", expectedHTML: quoteFb(ex)
        };
      }
    };
  };

  /* Série rapide : l'auteur de chaque citation, contre la montre */
  R.serie = function (ex, el, api) {
    const items = (ex.items || []).filter(it => it && it.t && it.ok), sec = Math.max(5, +ex.sec || items.length * 6 || 30), T0 = Date.now();
    el.innerHTML = `<div class="mx mx-serie"><div class="mx-stop"><div class="mx-time"><i></i></div><span class="mx-count"></span></div><p class="mx-sq"></p><div class="opts mx-opts"></div></div>`;
    const bar = $(".mx-time i", el), cnt = $(".mx-count", el), qEl = $(".mx-sq", el), box = $(".mx-opts", el), log = [];
    let k = 0, okN = 0, lock = false, over = false, cur = [], tNext = 0;
    function show() {
      const it = items[k];
      cur = it.opts && it.opts.includes(it.ok) ? it.opts : shuffle([it.ok].concat((it.opts || []).filter(o => o !== it.ok)).slice(0, 4));
      cnt.textContent = (k + 1) + " / " + items.length;
      qEl.innerHTML = "« " + esc(it.t) + " »";
      box.innerHTML = cur.map((o, j) => `<button class="opt" data-j="${j}"><span class="k">${"ABCD"[j] || j + 1}</span><span>${esc(o)}</span></button>`).join("");
      $$(".opt", box).forEach(b => b.onclick = () => answer(+b.dataset.j));
      X.stagger([qEl].concat($$(".opt", box)), { y: 6, step: 30, duration: 300 });
      lock = false;
    }
    function end() { if (over) return; over = true; api.check(); }
    function answer(j) {
      if (CHECKED || lock || over || !items[k] || j >= cur.length) return;
      lock = true;
      const it = items[k], bs = $$(".opt", box), good = cur[j] === it.ok;
      if (good) { okN++; bs[j].classList.add("correct"); X.pop(bs[j]); }
      else { bs[j].classList.add("wrong"); X.shake(bs[j]); const r = cur.indexOf(it.ok); if (bs[r]) bs[r].classList.add("correct"); }
      log.push({ t: it.t, ok: it.ok, good });
      tNext = setTimeout(() => { if (!el.isConnected || CHECKED || over) return; k++; if (k >= items.length) end(); else show(); }, good ? 450 : 800);
    }
    const anim = X.timebar(bar, sec * 1000);
    const tEnd = setTimeout(() => { if (el.isConnected && !CHECKED) end(); }, sec * 1000);
    CLEAN.push(() => { clearTimeout(tEnd); clearTimeout(tNext); });
    if (items.length) show(); else setTimeout(() => { if (el.isConnected && !CHECKED) end(); }, 0);
    return {
      key(key) {
        const j = "abcd".indexOf(key.toLowerCase()) >= 0 ? "abcd".indexOf(key.toLowerCase()) : "1234".indexOf(key);
        if (j < 0) return false;
        answer(j); return true;
      },
      check(giveUp) {
        over = true; clearTimeout(tEnd); clearTimeout(tNext);
        if (anim && anim.pause) anim.pause();
        const secs = Math.min(sec, Math.max(1, Math.round((Date.now() - T0) / 1000))), n = log.length;
        const score = giveUp || !n ? 0 : okN / n;
        return {
          score, given: giveUp ? "—" : n ? okN + " juste" + (okN > 1 ? "s" : "") + " sur " + n + " en " + secs + " s" : "Aucune réponse en " + secs + " s",
          expected: items.map(it => it.ok + " : « " + clip(it.t, 60) + " »").join(" · "), expectedTitle: "Les auteurs",
          expectedHTML: `<ul class="mx-sum">${items.map(it => { const l = log.find(x => x.t === it.t); return `<li class="${l ? (l.good ? "ok" : "ko") : ""}"><b>${esc(it.ok)}</b> · ${esc(clip(it.t, 90))}</li>`; }).join("")}</ul>`
        };
      }
    };
  };

  /* Un exercice hors du lecteur (visite d'un texte HLP) : mêmes rendus, fin signalée par hooks.done(res) */
  const SELF_CHECK = ["vf", "part", "fade", "initials", "intrus", "serie", "flash"];
  function exRender(ex, el, hooks) {
    hooks = hooks || {};
    const noop = () => {};
    if (!ex || !R[ex.type]) return null;
    let ctrl = null, done = false;
    CHECKED = false;
    const finish = g => {
      if (done || !ctrl) return null;
      done = true;
      const give = g === true, res = ctrl.check(give) || { score: 0 };
      if (give) { res.score = 0; res.gaveUp = true; }
      CHECKED = true;
      el.classList.add("locked");
      if (hooks.done) hooks.done(res);
      return res;
    };
    const api = { ready: hooks.ready || noop, check: () => finish(), next: noop, hint: noop, selfRated: hooks.selfRated || noop };
    ctrl = R[ex.type](ex, el, api);
    return { check: finish, selfCheck: SELF_CHECK.includes(ex.type) || (ex.type === "voix" && !SPEECH_OK), ctrl };
  }

  R.build = function (ex, el, api) {
    const order = shuffle(ex.els.map((_, i) => i));
    const sel = new Set();
    const nOk = ex.els.filter(x => x.ok).length;
    el.innerHTML = `<p class="build-hint">${nOk} éléments à garder.</p>` +
      recallWrap(`<div class="build-grid">${order.map(i => `<button class="el" data-i="${i}"><span class="ck">${ICON.check}</span><span class="tx">${esc(ex.els[i].t)}</span></button>`).join("")}</div>`,
        "Chercher d'abord de tête", "Trois ou quatre arguments, une citation.", "Afficher les éléments");
    const rv = bindReveal(el);
    const btns = $$(".el", el);
    btns.forEach(b => b.onclick = () => {
      if (CHECKED) return;
      const i = +b.dataset.i;
      sel.has(i) ? sel.delete(i) : sel.add(i);
      b.classList.toggle("sel", sel.has(i));
      api.ready(sel.size > 0);
    });
    return {
      reveal: rv.reveal,
      check() {
        rv.reveal();
        let good = 0, bad = 0;
        btns.forEach(b => {
          const i = +b.dataset.i, it = ex.els[i], s = sel.has(i);
          b.classList.remove("sel");
          if (it.ok && s) { b.classList.add("correct"); good++; }
          else if (it.ok) { b.classList.add("missed"); $(".tx", b).insertAdjacentHTML("beforeend", `<span class="miss">Oublié</span>`); }
          else if (s) { b.classList.add("wrong"); bad++; $(".tx", b).insertAdjacentHTML("beforeend", `<span class="why">${esc(it.why)}</span>`); }
          else b.classList.add("dim");
        });
        return {
          score: Math.max(0, (good - bad) / nOk),
          given: [...sel].map(i => (ex.els[i].ok ? "✓ " : "✗ ") + ex.els[i].t).join(" ; ") || "—",
          expected: ex.els.filter(x => x.ok).map(x => x.t).join(" ; "),
          expectedTitle: "Plan modèle",
          expectedHTML: `<p><b>Problématique.</b> ${esc(ex.prob)}</p><ol style="margin-top:10px">${ex.plan.map(x => `<li>${esc(x)}</li>`).join("")}</ol>${ex.cit ? `<p class="quote" style="margin-top:12px">« ${esc(ex.cit)} »</p>` : ""}`
        };
      }
    };
  };

  /* =========================================================
     Bilan & export universel (n'importe quelle IA)
     ========================================================= */
  VIEWS.bilan = function (root) {
    const mm = masteryMap();
    const g = Math.round(globalScore() * 100);
    const st = g >= 80 ? "good" : g >= 50 ? "mid" : "weak";
    const tested = NIDS.filter(id => mm[id] != null).length;
    const { answered, acc } = stats();
    const caption = !answered ? (isCorpus() ? "Aucun exercice fait." : "Aucun exercice fait : commencer par le diagnostic.") : g < 35 ? "Début de préparation." : g < 60 ? "Bases acquises. Priorité : les notions en rouge." : g < 80 ? "Bonne préparation. Restent quelques notions fragiles." : "Prêt pour l'épreuve.";
    const errsBy = {};
    errorIds().forEach(id => EX[id].nlist.forEach(n => { errsBy[n] = (errsBy[n] || 0) + 1; }));
    const weak = rankWeak();
    const parts = (NIDS.some(id => NOTIONS[id].part === 0) ? [0] : []).concat(CH);
    root.innerHTML = `
    <section class="view bilan">
      <div class="card b-over">
        <div class="eyebrow">Préparation globale</div>
        ${ringHTML(g, answered ? st : "")}
        <p class="caption">${esc(caption)}</p>
        <div class="b-stats"><div><b><span class="cnt" data-v="${tested}">${tested}</span>/${NIDS.length}</b><span>notions testées</span></div><div><b class="cnt" data-v="${answered}">${answered}</b><span>exercices faits</span></div><div><b><span class="cnt" data-v="${acc}">${acc}</span> %</b><span>de réussite</span></div></div>
        <div class="b-actions">
          <button class="btn primary" id="copy">Copier le bilan pour une IA</button>
          <button class="btn secondary" id="pdf">Exporter le PDF</button>
          <div style="display:flex;gap:4px;justify-content:center"><button class="btn ghost sm" id="txt">Télécharger en .txt</button><button class="btn ghost gray sm" id="reset">Réinitialiser</button></div>
        </div>
      </div>
      <div class="card b-parts"><h3>Par ${esc(U.one)}</h3>
        <div class="bp-list">${parts.map(p => { const sc = partScore(p); const has = partTested(p); const s = status(has ? sc : null); const nb = NIDS.filter(id => NOTIONS[id].part === p).length;
          return `<button class="bp-row" data-part="${p}"><span class="r">${p ? PARTS[p].roman : "§"}</span><div><div class="t">${esc(p ? PARTS[p].label : ctxLabel())}<span>${nb} notion${nb > 1 ? "s" : ""}</span></div><div class="bar ${s}"><i style="width:${pct(sc)}%"></i></div></div><span class="p">${has ? pct(sc) + " %" : "—"}</span></button>`; }).join("")}</div>
        ${achHTML()}
      </div>
      <div class="card b-weak">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px"><h3>À retravailler en priorité</h3></div>
        ${weak.length ? `<ul class="bw-list">${weak.map(x => { const s = status(x.m), e = errsBy[x.id] || 0;
          return `<li class="bw-row"><span class="dot ${s}"></span><div style="min-width:0"><div class="t">${esc(NOTIONS[x.id].title)}</div><div class="s">${esc(partLabel(NOTIONS[x.id].part))} · ${x.m == null ? "non testé" : pct(x.m) + " %"}${e ? " · " + e + " erreur" + (e > 1 ? "s" : "") : ""}</div></div>
            <div class="acts"><button class="btn ghost sm" data-fiche="${x.id}">Fiche</button>${NOTIONS[x.id].video ? `<a class="btn ghost sm" href="${yt(NOTIONS[x.id].video)}" target="_blank" rel="noopener">Vidéos</a>` : ""}<button class="btn ghost sm" data-train-notion="${x.id}">S'entraîner</button></div></li>`; }).join("")}</ul>`
          : `<div class="empty"><div><b style="color:var(--text);font-size:17px">Tout est acquis.</b><span>Toutes les notions sont au vert.</span><button class="btn primary" id="toSim">Simulation</button></div></div>`}
      </div>
    </section>`;
    $$(".bp-row").forEach(b => b.onclick = () => go("carte", { part: +b.dataset.part }));
    $("#pdf").onclick = exportPDF;
    $("#copy").onclick = () => copyText(buildReport().text);
    $("#txt").onclick = () => downloadText(buildReport().text);
    $("#reset").onclick = () => { if (confirm("Effacer la progression sur " + W.this + " ?")) { S = bookDefaults(); MC = null; save(); P = null; toast("Progression effacée."); render(); } };
    const ts = $("#toSim"); if (ts) ts.onclick = () => startSession({ title: "Simulation d'épreuve", ids: pickBuild(4), from: "reflexion" });
    animateRing($(".b-over .ring", root), g);
    countAll(root);
    X.fillBars($$(".bp-row .bar i", root));
    X.stagger($$(".ach-chip.on", root), { y: 6, scale: .94, step: 40 });
    if (PENDING_GAIN) { const g2 = PENDING_GAIN; PENDING_GAIN = null; setTimeout(() => showGain(g2.from, g2.to), 350); }
  };

  function computedTips(weak, errs) {
    const out = [];
    const { answered } = stats();
    if (!answered) { out.push("Commencer par le diagnostic éclair (5 min)."); return out; }
    const worst = CH.filter(partTested).map(p => ({ p, s: partScore(p), n: NIDS.filter(id => NOTIONS[id].part === p && (mastery(id) == null || mastery(id) < 0.8)).length })).sort((a, b) => a.s - b.s)[0];
    if (worst && worst.s < 0.6 && worst.n) out.push(`À relire en priorité : ${U.one} ${PARTS[worst.p].roman} (${PARTS[worst.p].label.toLowerCase()}), ${worst.n} notion${worst.n > 1 ? "s fragiles" : " fragile"}.`);
    const untested = NIDS.filter(id => mastery(id) == null).length;
    if (untested) out.push(`${untested} notion${untested > 1 ? "s" : ""} jamais testée${untested > 1 ? "s" : ""} : « Mix intelligent ».`);
    const byType = {};
    const last = lastByEx();
    Object.keys(last).forEach(id => { const t = EX[id] && EX[id].type; if (t) (byType[t] = byType[t] || []).push(last[id].r); });
    const tAvg = t => byType[t] && byType[t].length >= 2 ? avg(byType[t]) : null;
    if (tAvg("build") != null && tAvg("build") < 0.6) out.push("Arguments hors sujet : reformuler la question avant de choisir.");
    if (!noQ() && tAvg("part") != null && tAvg("part") < 0.6) out.push("Citations mal situées : refaire « Quelle partie ? » avec la Carte.");
    if (!noQ() && tAvg("fill") != null && tAvg("fill") < 0.6) out.push("Formules exactes à fixer : refaire les textes à trous.");
    if (tAvg("vf") != null && tAvg("vf") < 0.6) out.push("Pièges des vrai/faux : relire chaque justification.");
    if (errs.length > 8) out.push(`${errs.length} erreurs non corrigées : les refaire avant d'avancer.`);
    return out;
  }
  function buildReport() {
    const meta = B.meta, exam = B.exam || {};
    const mm = masteryMap();
    const date = new Date().toLocaleString("fr-FR", { dateStyle: "full", timeStyle: "short" });
    const g = Math.round(globalScore() * 100);
    const tested = NIDS.filter(id => mm[id] != null).length;
    const { answered, acc } = stats();
    const latest = {};
    S.attempts.forEach(a => { latest[a.ex + "|" + a.n] = a; });
    const errs = {};
    const errList = Object.values(latest).filter(a => a.r < 0.99);
    errList.forEach(a => (errs[a.n] = errs[a.n] || []).push(a));
    const ranked = NIDS.map(id => ({ id, m: mm[id] })).sort((a, b) => (a.m == null ? 2 : a.m) - (b.m == null ? 2 : b.m));
    const weak = ranked.filter(x => x.m != null && x.m < 0.8);
    const untested = ranked.filter(x => x.m == null);
    const tips = computedTips(weak, errList).concat(B.tips || []);
    const work = B.course
      ? "la leçon « " + meta.title + " »" + (meta.subject ? " (" + meta.subject.toLowerCase() + ")" : "")
      : "« " + meta.title + " »" + (meta.author ? " de " + meta.author : "") + (meta.year ? " (" + meta.year + ")" : "");
    const art = exam.kind && /^[éèêaeiouh]/i.test(exam.kind) ? "une " : "un ";
    const prompt = [
      `Agis comme un professeur bienveillant et exigeant. Je prépare ${exam.kind ? (B.course ? "une " : art) + exam.kind : "une évaluation"} sur ${work}${exam.format ? ", au format : " + exam.format : ""}.`,
      "Voici le bilan de mon entraînement : ma maîtrise par notion, mes erreurs non corrigées et les notions que je n'ai pas encore travaillées.",
      B.course ? "Reste fidèle à mon cours : ses auteurs, ses exemples et ses citations sont ceux à utiliser." : "",
      "1. Fais le bilan de mes connaissances manquantes, classées par priorité, en t'appuyant sur mes erreurs.",
      B.course
        ? "2. Pour chaque notion fragile : explique l'idée simplement, déroule l'argument étape par étape, donne la référence du cours à retenir (auteur, exemple, citation), et signale le piège à éviter."
        : "2. Pour chaque notion fragile : explique l'idée simplement, déroule l'argument étape par étape, donne une image ou une formule du texte à retenir, et signale le piège à éviter.",
      "3. Donne-moi des conseils concrets de méthode pour réussir cette épreuve.",
      "4. Pose-moi 5 questions de vérification, sans les réponses. Je te répondrai, puis tu me corrigeras."
    ].filter(Boolean).join("\n");
    const noteBlock = (x, pad) => {
      const n = NOTIONS[x.id], L = [];
      L.push(pad + "L'essentiel : " + n.essentiel);
      if (n.retenir && n.retenir.length) { L.push(pad + "À retenir :"); n.retenir.forEach(r => L.push(pad + "  • " + r)); }
      if (n.piege) L.push(pad + "Piège : " + n.piege);
      if (n.citation && !noQ()) L.push(pad + "Citation : « " + n.citation + " »");
      return L;
    };

    const L = [];
    L.push("CONSIGNE POUR L'IA (ChatGPT, Claude, Gemini, Mistral, Copilot…)");
    L.push(prompt);
    L.push("");
    L.push("────────────────────────────────────────");
    L.push("BILAN DE CONNAISSANCES · " + work);
    L.push("Recto · généré le " + date);
    L.push(`Préparation globale : ${g} % · notions testées : ${tested}/${NIDS.length} · exercices faits : ${answered} · réussite : ${acc} %`);
    L.push("");
    L.push("1. CE QUI TE MANQUE (par priorité)");
    if (!weak.length && !untested.length) L.push("Rien : toutes les notions testées sont acquises.");
    weak.forEach((x, i) => {
      L.push(`\n${i + 1}. ${NOTIONS[x.id].title} · ${partLabel(NOTIONS[x.id].part)} · maîtrise ${pct(x.m)} %`);
      noteBlock(x, "   ").forEach(l => L.push(l));
      (errs[x.id] || []).forEach(a => { L.push("   Erreur · " + a.q); L.push("     Ma réponse : " + a.g); L.push("     Attendu : " + a.e); });
    });
    if (untested.length) {
      L.push("\nJamais testées (à découvrir) :");
      untested.forEach(x => L.push(`- ${NOTIONS[x.id].title} (${partLabel(NOTIONS[x.id].part)}) : ${NOTIONS[x.id].essentiel}`));
    }
    const otherErr = Object.keys(errs).filter(id => !weak.some(w => w.id === id));
    if (otherErr.length) {
      L.push("\nAutres erreurs non corrigées (notions par ailleurs acquises) :");
      otherErr.forEach(id => errs[id].forEach(a => { L.push(`- ${NOTIONS[id].title} · ${a.q}`); L.push("  Ma réponse : " + a.g + " · Attendu : " + a.e); }));
    }
    L.push("");
    L.push("2. TIPS");
    tips.forEach(t => L.push("- " + t));
    L.push("");
    L.push("3. MAÎTRISE PAR NOTION");
    ranked.forEach(x => L.push(`- [${STATUS_LABEL[status(x.m)]}] ${NOTIONS[x.id].title} (${partLabel(NOTIONS[x.id].part)}) : ${x.m == null ? "non testé" : pct(x.m) + " %"}`));
    const text = L.join("\n");

    const h = [];
    h.push(`<div class="pr-head"><div class="pr-brand">recto</div><h1>Bilan de connaissances</h1><p>${esc(work)} · ${esc(date)}</p></div>`);
    h.push(`<div class="pr-stats"><div><b>${g} %</b><span>préparation globale</span></div><div><b>${tested}/${NIDS.length}</b><span>notions testées</span></div><div><b>${answered}</b><span>exercices faits</span></div><div><b>${acc} %</b><span>de réussite</span></div></div>`);
    h.push(`<h2>1. Ce qui manque</h2>`);
    if (!weak.length) h.push(`<p>Aucune notion fragile parmi celles testées.</p>`);
    weak.forEach((x, i) => {
      const n = NOTIONS[x.id];
      h.push(`<div class="pr-notion"><h3><span>${i + 1}. ${esc(n.title)} · ${esc(partLabel(n.part))}</span><span>${pct(x.m)} %</span></h3><p>${esc(n.essentiel)}</p>${n.retenir ? `<ul>${n.retenir.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}${n.piege ? `<p class="pr-trap"><b>Piège :</b> ${esc(n.piege)}</p>` : ""}${n.citation && !noQ() ? `<p class="pr-cit">« ${esc(n.citation)} »</p>` : ""}${(errs[x.id] || []).map(a => `<div class="pr-err"><div class="q">${esc(a.q)}</div><div class="g">Ma réponse : ${esc(a.g)}</div><div class="e">Attendu : ${esc(a.e)}</div></div>`).join("")}</div>`);
    });
    if (untested.length) h.push(`<p><b>Jamais testées :</b> ${untested.map(x => esc(NOTIONS[x.id].title)).join(", ")}.</p>`);
    h.push(`<h2>2. Tips</h2><ul class="pr-tips">${tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`);
    h.push(`<h2>3. Maîtrise par notion</h2><table><thead><tr><th>Notion</th><th>${esc(U.one)}</th><th>Statut</th><th>Maîtrise</th></tr></thead><tbody>${ranked.map(x => `<tr><td>${esc(NOTIONS[x.id].title)}</td><td>${esc(partLabel(NOTIONS[x.id].part))}</td><td>${STATUS_LABEL[status(x.m)]}</td><td>${x.m == null ? "—" : pct(x.m) + " %"}</td></tr>`).join("")}</tbody></table>`);
    h.push(`<h2>4. À donner à une IA</h2><p class="pr-small">Avec cette consigne :</p><div class="pr-prompt">${esc(prompt)}</div>`);
    return { text, html: h.join("") };
  }
  function exportPDF() {
    if (!S.attempts.length) { toast("Aucun exercice fait."); return; }
    $("#print").innerHTML = buildReport().html;
    toast("Imprimante : « Enregistrer au format PDF ».");
    setTimeout(() => window.print(), 350);
  }
  function copyText(text) {
    const done = () => toast("Bilan copié.");
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, () => fallback()); } else fallback();
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("Copie impossible : télécharger le .txt."); }
      ta.remove();
    }
  }
  function downloadText(text) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    a.download = "bilan-" + B.id + ".txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  /* =========================================================
     Écouteurs globaux
     ========================================================= */
  document.addEventListener("click", e => {
    const f = e.target.closest("[data-fiche]");
    if (f) { e.preventDefault(); openFiche(f.dataset.fiche); return; }
    const gp = e.target.closest("[data-goto-page]");
    if (gp) { e.preventDefault(); const id = gp.dataset.gotoPage; closeModal(true); P = null; go("cours", { page: id }); return; }
    const t = e.target.closest("[data-train-notion]");
    if (t) {
      const id = t.dataset.trainNotion;
      startSession({ title: "Notion · " + NOTIONS[id].title, ids: pickSmart(6, x => x.nlist.includes(id)) });
    }
  });
  document.addEventListener("keydown", e => {
    const modalOpen = !$("#modal").hidden;
    const typing = /INPUT|TEXTAREA/.test(e.target.tagName);
    if (!modalOpen && ((e.key === "/" && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"))) { const si = $("#sq"); if (si) { e.preventDefault(); $("#sIco").click(); return; } }
    if (e.key === "Escape" && modalOpen) { closeModal(); return; }
    if (VIEW === "cours" && !modalOpen && !/INPUT|TEXTAREA/.test(e.target.tagName) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const b = e.key === "ArrowRight" ? $("#coNext") : e.key === "ArrowLeft" ? $("#coPrev") : null;
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
      return;
    }
    if (VIEW !== "player" || !P || P.done || modalOpen) return;
    const tag = e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Enter") {
      e.preventDefault();
      if (CHECKED) nextEx();
      else { const v = $("#validate"); if (v && !v.hidden && !v.disabled) doCheck(false); }
      return;
    }
    if (e.key === " ") { e.preventDefault(); if (!CHECKED && CTRL && CTRL.reveal) CTRL.reveal(); return; }
    if (!CHECKED && CTRL && CTRL.key && CTRL.key(e.key)) e.preventDefault();
  }, true);
  window.addEventListener("afterprint", () => { $("#print").innerHTML = ""; });

  /* Accès console, pour tester : Recto.start(["schema-1"]) dans un contenu ouvert */
  Object.assign(window.Recto, { start: ids => startSession({ title: "Test", ids }), report: () => buildReport().text });

  /* =========================================================
     API interne pour les modules (bac blanc, spécialité HLP)
     ========================================================= */
  function withBook(id, fn) {
    loadBook(id, err => { if (err || !BOOKS[id]) return toast("Impossible de charger ce contenu."); useBook(id); fn(BOOKS[id]); });
  }
  window.Recto.core = {
    V, $, $$, esc, md, ICON, toast, store, X, shuffle, clip, sum, avg, fold, dayKey, fmtHMS, kSum,
    G: () => G, noQ, keepScroll, LIB, TCLIB, BOOKS, KIND, VIEWS, SPACE_NAV,
    /* Suivi en direct des chronos */
    live: LIVE, liveHTML, liveTxt, liveLong,
    /* La pastille du haut de page, pour une séance minutée d'un module : { book, view, href, title, idx, blockStart, startedAt, blocks: [{ t, min }] } */
    pill: {
      get: () => store.get(K_PRUN),
      set: m => { store.set(K_PRUN, m); renderPill(); },
      clear: book => { const m = store.get(K_PRUN); if (m && (!book || m.book === book)) { try { localStorage.removeItem(K_PRUN); } catch (e) { /* stockage indisponible */ } } renderPill(); }
    },
    view: () => VIEW, params: () => PARAMS, hash: (v, p) => hashFor(v, p),
    go: (v, p) => { const h = hashFor(v, p); if (location.hash === h) route(); else location.hash = h; },
    rerender: () => render(), onClean: f => CLEAN.push(f),
    loadBook, openBook, withBook, openModal, closeModal, switchHTML, bindSwitch, countAll,
    /* Lance une série d'exercices dans un contenu (leçon, livre, textes HLP) */
    startIn: (id, o) => withBook(id, () => startSession(o)),
    /* Ouvre la fiche d'une notion d'un contenu, sans quitter la page */
    ficheIn: (id, n) => withBook(id, bk => { if (bk.notions[n]) openFiche(n); }),
    notion: (id, n) => BOOKS[id] && BOOKS[id].notions[n],
    /* Méthodes de mémorisation des citations, utilisables hors du lecteur */
    exRender, makeIntrus, initialsOf, QUOTE_TYPES, speechOK: SPEECH_OK, TYPES
  };

  /* Les modules se déclarent après ce fichier : on démarre une fois la page entièrement lue */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", route);
  else setTimeout(route, 0);
})();
