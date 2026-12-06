/* Recto · Atelier « Plan détaillé » (#/atelier) : écrire un plan ou une copie, deux jeux à rejouer,
   la méthode et un planning de révision. Contenu : contenus/atelier/plans.js. */
(function () {
  "use strict";
  const C = window.Recto && window.Recto.core;

  /* =========================================================
     Moteur sans interface (testé par tests/atelier.js)
     ========================================================= */
  /* Texte comparable : casse, apostrophes et ponctuation ignorées ; les accents comptent */
  const norm = s => String(s || "").toLowerCase().replace(/[’‘]/g, "'").replace(/œ/g, "oe").replace(/\[(?:…|\.\.\.)\]/g, " ").replace(/[«»"“”().,;:!?…/—–\-]+/g, " ").replace(/\s+/g, " ").trim();
  const bare = s => norm(s).normalize("NFD").replace(/[̀-ͯ]/g, "");
  const words = s => String(s || "").trim().split(/\s+/).filter(Boolean).length;
  const pad = s => " " + s + " ";

  /* Toutes les sources citables : citations des fiches, vers des poèmes, culture du dossier */
  function corpus(H) {
    const out = [];
    const push = (text, src, set) => { if (text) out.push({ n: pad(norm(text)), b: pad(bare(text)), src, set }); };
    (H.dossiers || []).forEach(D => D.poemes.forEach(p => push(p.vers.join(" "), H.A[D.author].short + ", " + p.titre, p.text)));
    H.texts.forEach(t => {
      t.citations.forEach(c => push(c.t, (c.who || t.a.short) + ", " + t.work, t.id));
    });
    (H.dossiers || []).forEach(D => {
      D.poetes.forEach(x => push(x.cit, x.who + ", " + x.oeuvre, D.id));
      ((D.auteur || {}).oeuvres || []).forEach(o => push(o.d, H.A[D.author].short + ", " + o.t, D.id));
    });
    return out;
  }
  /* Les passages entre guillemets d'une copie, vérifiés mot pour mot */
  function quotesOf(text, CP) {
    const found = String(text || "").match(/«[^«»]{2,}»|"[^"]{2,}"|“[^“”]{2,}”/g) || [];
    return found.map(q => q.slice(1, -1).trim()).filter(q => words(q.replace(/\//g, " ")) >= 2).map(q => {
      const parts = q.split(/\s*\[(?:…|\.\.\.)\]\s*/).map(norm).filter(Boolean);
      const hit = CP.find(c => parts.every(p => c.n.includes(pad(p))));
      if (hit) return { q, ok: true, src: hit.src, set: hit.set };
      const bparts = q.split(/\s*\[(?:…|\.\.\.)\]\s*/).map(bare).filter(Boolean);
      const near = CP.find(c => bparts.every(p => c.b.includes(pad(p))));
      return { q, ok: false, near: near ? near.src : null };
    });
  }

  const AUTHORS = ["Rabelais", "Rousseau", "Tocqueville", "Balzac", "Hugo", "Flaubert", "Mill", "Nietzsche", "Ferry", "Colette", "Péguy", "Camus", "Arendt", "Héritier", "Horace", "La Fontaine", "Gautier", "Rimbaud"];
  const PROCEDES = /m[ée]taphore|antith[èe]se|anaphore|imp[ée]ratif|personnification|comparaison|hyperbole|ironie|opposition|[ée]num[ée]ration|apostrophe|alchimie|registre|futur prophétique|anim(?:alisation)|métonymie|chiasme|parall[ée]lisme|maxime/i;
  const LINKS = /(^|[^\p{L}])(en effet|ainsi|cependant|pourtant|or|donc|mais|toutefois|d'abord|ensuite|enfin|de plus|en outre|par ailleurs|c'est pourquoi|néanmoins|en revanche|car|puisque|dès lors|autrement dit|par exemple)(?!\p{L})/giu;

  const blankPart = () => ({ titre: "", sps: [{ idee: "", ref: "", ana: "" }, { idee: "", ref: "", ana: "" }], transition: "" });
  const blankDraft = () => ({ mots: "", prob: "", accroche: "", annonce: "", parties: [blankPart(), blankPart(), blankPart()], reponse: "", ouverture: "", libre: "", secs: 0 });

  const draftText = (d, mode) => mode === "redac" ? d.libre : [d.mots, d.prob, d.accroche, d.annonce]
    .concat(...d.parties.map(p => [p.titre, p.transition].concat(...p.sps.map(s => [s.idee, s.ref, s.ana]))), [d.reponse, d.ouverture]).filter(Boolean).join("\n");

  /* Ce qui peut être vérifié automatiquement (ce n'est pas une note) */
  function checks(d, mode, subject, CP) {
    const all = draftText(d, mode);
    const quotes = quotesOf(all, CP);
    const authors = AUTHORS.filter(a => new RegExp("(^|[^\\p{L}])" + a + "(?!\\p{L})", "u").test(all));
    const list = [];
    if (mode === "redac") {
      const paras = String(d.libre || "").split(/\n\s*\n/).filter(p => words(p) > 15);
      list.push({ t: "Une problématique sous forme de question", ok: /\?/.test(d.libre) });
      list.push({ t: "Introduction, développement et conclusion en paragraphes (au moins 5)", ok: paras.length >= 5 });
      list.push({ t: "Au moins 450 mots", ok: words(d.libre) >= 450 });
      list.push({ t: "Des liens logiques (au moins 4)", ok: (String(d.libre).match(LINKS) || []).length >= 4 });
    } else {
      const P = d.parties.filter(p => p.titre.trim() || p.sps.some(s => s.idee.trim()));
      const sps = [].concat(...P.map(p => p.sps.filter(s => s.idee.trim())));
      list.push({ t: "Problématique sous forme de question", ok: /\?\s*$/.test(d.prob.trim()) });
      list.push({ t: "Accroche et annonce du plan", ok: words(d.accroche) >= 5 && words(d.annonce) >= 8 });
      list.push({ t: (subject && subject.kind === "interp" ? "Au moins deux axes titrés" : "Au moins deux parties titrées"), ok: P.filter(p => words(p.titre) >= 3).length >= 2 });
      list.push({ t: "Deux sous-parties par partie", ok: P.length >= 2 && P.every(p => p.sps.filter(s => s.idee.trim()).length >= 2) });
      list.push({ t: "Chaque idée a sa référence", ok: sps.length > 0 && sps.every(s => s.ref.trim()) });
      list.push({ t: "Chaque référence est expliquée", ok: sps.length > 0 && sps.every(s => words(s.ana) >= 5) });
      list.push({ t: "Transitions entre les parties", ok: P.length >= 2 && P.slice(0, -1).every(p => words(p.transition) >= 5) });
      list.push({ t: "Une réponse en conclusion", ok: words(d.reponse) >= 10 });
    }
    const nOk = quotes.filter(q => q.ok).length, bad = quotes.filter(q => !q.ok).length;
    list.push({ t: "Au moins deux citations exactes", ok: nOk >= 2 });
    if (bad) list.push({ t: bad + (bad > 1 ? " passages entre guillemets à vérifier" : " passage entre guillemets à vérifier"), ok: false });
    if (subject && subject.kind === "essai") list.push({ t: "Au moins deux auteurs mobilisés", ok: authors.length >= 2 });
    return { list, quotes, authors, words: words(all), done: list.filter(x => x.ok).length, total: list.length };
  }

  /* Grille d'auto-évaluation sur 20 */
  const GRID = [["sujet", "Sujet compris, mots définis", 3], ["prob", "Problématique : une vraie tension", 3], ["plan", "Plan qui progresse, titres porteurs d'une idée", 5], ["refs", "Références précises et exactes", 5], ["ana", "Analyses rattachées à la question", 4]];

  /* Les sujets, regroupés par ensemble (Hugo, autres textes, philosophie) */
  function catalog(P, H, K, books, pool) {
    const S = {}, sets = [];
    const add = s => { S[s.id] = s; return s; };
    const chs = H.active.map(c => c.id);
    const POOL = ["litterature", "philosophie"].map(disc => pool(H, books, { disc, chs, texts: [] }));
    /* Chaque texte se lit sous les deux angles : une même question ne donne qu'un sujet */
    const allInterp = [].concat(...POOL.map(p => p.interp)).filter((x, i, l) => l.findIndex(y => y.id === x.id) === i);
    P.ensembles.forEach(e => {
      const dos = H.DOS[e.dossier], list = [];
      (dos ? dos.essais : []).forEach(es => {
        const x = (P.essais || {})[es.id] || {};
        list.push(add({ id: es.id, set: e.id, kind: "essai", q: es.q, prob: es.prob, plan: es.plan, modele: K[es.id], mots: x.mots, pieges: x.pieges, cartes: x.cartes, faux: x.faux, textes: es.tx || e.textes, conseils: es.pieges }));
      });
      P.interpretations.filter(i => i.ensemble === e.id).forEach(i => list.push(add({ id: i.id, set: e.id, kind: "interp", q: i.q, prob: i.prob, modele: i.modele, mots: i.mots, pieges: i.pieges, cartes: i.cartes, faux: i.faux, textes: [i.texte] })));
      /* Les questions du bac blanc sur ces textes, quand elles ont un corrigé */
      allInterp.filter(x => e.textes.includes(x.t) && K[x.id]).forEach(x => list.push(add({ id: x.id, set: e.id, kind: "interp", q: x.q, modele: K[x.id], textes: [x.t] })));
      sets.push({ id: e.id, label: e.label, list });
    });
    const covered = new Set([].concat(...P.ensembles.map(e => e.textes)));
    const interp = [], essais = [];
    /* Un sujet par texte ; un second quand l'autre angle a sa propre question (celle du manuel) */
    allInterp.filter(x => !covered.has(x.t)).sort((a, b) => H.texts.indexOf(H.T[a.t]) - H.texts.indexOf(H.T[b.t])).forEach(x => {
      const t = H.T[x.t], alt = x.id !== "I-" + x.t;
      interp.push(add({ id: x.id, set: "textes", kind: "interp", q: x.q, modele: K[x.id] || ((P.modeles || {})[x.id] || {}).modele, mots: ((P.modeles || {})[x.id] || {}).mots, textes: [x.t], group: t.a.short + " · " + t.title,
        angle: alt ? (x.disc === "litterature" ? "lecture littéraire" : "lecture philosophique") : "" }));
    });
    POOL[1].essai.filter(x => !S[x.id]).forEach(x => essais.push(add({ id: x.id, set: "philo", kind: "essai", q: x.q, prob: x.prob, plan: x.plan, modele: K[x.id], textes: x.tx, conseils: x.pieges })));
    sets.push({ id: "textes", label: "Autres textes", list: interp });
    if (essais.length) sets.push({ id: "philo", label: "Essais philo", list: essais });
    return { S, sets };
  }

  const clip = (s, n) => { s = String(s || ""); if (s.length <= n) return s; const cut = s.slice(0, n), i = cut.lastIndexOf(" "); return cut.slice(0, i > 40 ? i : n).replace(/[\s,;:«]+$/, "") + "…"; };
  const noRoman = s => String(s || "").replace(/^\s*[IVX]+\.\s*/, "").replace(/\.$/, "");
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* La partie « Monter le plan » d'un sujet : titres, arguments, intrus, problématiques */
  function puzzleOf(s, S) {
    if (!s.modele) return null;
    const titres = (s.plan && s.plan.length === s.modele.parties.length ? s.plan : s.modele.parties.map(p => p.titre)).map(noRoman);
    const parts = titres.map((t, i) => ({ t, args: s.cartes && s.cartes[i] ? s.cartes[i] : shuffle(s.modele.parties[i].args).slice(0, 2).map(a => clip(a.idee, 120)) }));
    let faux = s.faux;
    if (!faux) {
      const others = Object.values(S).filter(o => o.id !== s.id && o.modele && !(o.textes || []).some(t => (s.textes || []).includes(t)));
      faux = shuffle(others).slice(0, 2).map(o => [clip(o.modele.parties[0].args[0].idee, 120), "Cet argument répond à un autre sujet : « " + o.q + " »"]);
    }
    const probs = s.prob && s.pieges ? shuffle([{ t: s.prob, ok: true }].concat(s.pieges.map(p => ({ t: p[0], why: p[1] })))) : null;
    return { parts, faux: faux.slice(0, 3), probs };
  }

  /* Planning de révision : les blocs qui tiennent dans la durée, le temps restant allant à l'écriture */
  function schedule(total) {
    const B = [
      ["poemes", 8, 1], ["plan", total >= 75 ? 35 : total >= 45 ? 25 : 15, 2], ["compare", total >= 45 ? 7 : 4, 3], ["citations", total >= 45 ? 6 : 4, 4],
      ["monter", 6, 5], ["methode", 6, 6], ["sprint", 10, 7], ["redac", 15, 8], ["sprint2", 10, 9], ["plan2", 35, 10], ["compare2", 7, 11], ["monter2", 6, 12]
    ];
    const pauses = total >= 150 ? 2 : total >= 75 ? 1 : 0;
    let left = total - pauses * 5;
    const keep = {};
    B.slice().sort((a, b) => a[2] - b[2]).forEach(([k, m]) => { if (m <= left) { keep[k] = m; left -= m; } });
    const grow = ["plan", "redac", "plan2"].filter(k => keep[k]);
    for (let i = 0; left > 0 && grow.length; i++, left--) keep[grow[i % grow.length]]++;
    if (left > 0) keep.poemes = (keep.poemes || 0) + left;
    const order = ["methode", "poemes", "monter", "plan", "compare", "sprint", "redac", "plan2", "compare2", "sprint2", "monter2", "citations"];
    const blocks = order.filter(k => keep[k]).map(k => ({ k, min: keep[k] }));
    for (let n = 1; n <= pauses; n++) {
      const target = total * n / (pauses + 1);
      let acc = 0, best = 1, dist = Infinity;
      blocks.forEach((b, i) => { acc += b.min; const d = Math.abs(acc - target); if (i < blocks.length - 1 && b.k !== "pause" && d < dist) { dist = d; best = i + 1; } });
      blocks.splice(best, 0, { k: "pause", min: 5 });
    }
    return blocks;
  }

  window.Recto = window.Recto || {};
  window.Recto.atelierData = { norm, corpus, quotesOf, checks, catalog, puzzleOf, schedule, blankDraft, GRID };
  if (!C) return;

  /* =========================================================
     Interface
     ========================================================= */
  const { $, $$, esc, toast, store, X, ICON } = C;
  const UI = () => window.Recto.bacUI;
  const K = "recto.plans";
  const ST = Object.assign({ set: null, drafts: {}, essais: [], jeux: { monter: {}, sprint: {} }, perso: [], prep: { min: 90, run: null } }, store.get(K) || {});
  const save = () => store.set(K, ST);
  let D = null, QUIET = false;
  const rerender = () => { QUIET = true; C.keepScroll(); C.rerender(); };
  const goto = h => { if (location.hash === h) C.rerender(); else location.hash = h; };
  const FILES = ["contenus/atelier/plans.js", "contenus/bac/methode.js", "contenus/bac/corriges-hlp-essais.js", "contenus/bac/corriges-hlp-sensibilite.js", "contenus/bac/corriges-hlp-interpretations.js", "contenus/bac/corriges-hlp-essais-litterature.js", "contenus/bac/corriges-hlp-interpretations-litterature.js"];

  function ensure(cb) {
    if (D) return cb();
    C.loadBook("hlp-textes", err => {
      if (err) return toast("Impossible de charger l'atelier.");
      C.loadBook("hlp-ch1-education", () => UI().loadScripts(FILES, () => {
        if (D) return cb();
        const P = window.RECTO_PLANS, H = window.Recto.hlpData.prepare(window.RECTO_HLP, C.LIB), corr = window.RECTO_CORRIGES || {};
        if (!P) return toast("Impossible de charger l'atelier.");
        const books = {}; if (C.BOOKS["hlp-ch1-education"]) books["hlp-ch1-education"] = C.BOOKS["hlp-ch1-education"];
        const cat = catalog(P, H, corr, books, window.Recto.hlpData.bacPool);
        D = { P, H, S: cat.S, sets: cat.sets, CP: corpus(H) };
        cb();
      }));
    });
  }

  const perso = () => ({ id: "perso", label: "Mon sujet", list: ST.perso.map(p => ({ id: p.id, set: "perso", kind: p.kind, q: p.q, textes: [] })) });
  const sets = () => D.sets.concat([perso()]);
  const curSet = () => sets().find(s => s.id === (ST.set || D.P.defaut)) || sets()[0];
  const subject = id => D.S[id] || perso().list.find(s => s.id === id) || null;
  const KL = k => k === "essai" ? "Essai" : "Interprétation";
  const best = id => { const n = ST.essais.filter(a => a.sid === id && a.note != null).map(a => a.note); return n.length ? Math.max(...n) : null; };
  const done = id => ST.essais.some(a => a.sid === id);
  const draftKey = (id, mode) => id + "|" + mode;
  const hasDraft = id => ["plan", "redac"].some(m => { const d = ST.drafts[draftKey(id, m)]; return d && draftText(d, m).trim(); });
  const nextSubject = () => { const l = curSet().list.length ? curSet().list : D.sets[0].list; return l.find(s => !done(s.id)) || l[Math.floor(Math.random() * l.length)]; };
  const randomSubject = (not, filter) => { let l = curSet().list.filter(filter || (() => true)); if (!l.length) l = D.sets[0].list.filter(filter || (() => true)); const o = l.filter(s => s.id !== not); return shuffle(o.length ? o : l)[0]; };
  const fmtT = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

  /* Séance « La veille » en cours : elle s'affiche dans la pastille du haut de page, sur tout le site */
  const VEILLE = "#/atelier/preparer";
  const veilleActive = () => { const r = ST.prep.run; return !!(r && r.blocks && r.blocks[r.idx]); };
  function veillePill() {
    const r = ST.prep.run, m = C.pill.get();
    if (!veilleActive()) { if (m && m.book === "atelier" && m.href === VEILLE) C.pill.clear("atelier"); return; }
    if (m && m.href === VEILLE && m.idx === r.idx && m.blockStart === r.at) return;
    C.pill.set({ book: "atelier", view: "atelier", href: VEILLE, title: "La veille", idx: r.idx, blockStart: r.at, startedAt: r.t0 || r.at,
      blocks: r.blocks.map(b => ({ t: BLK[b.k][0], min: b.min })) });
  }

  C.SPACE_NAV.atelier = prm => [["ecrire", "Écrire", "Écrire"], ["jeux", "Jeux", "Jeux"], ["methode", "Méthode", "Méthode"], ["preparer", "La veille", "La veille"]]
    .map(([k, l, s]) => ({ href: k === "ecrire" ? "#/atelier" : "#/atelier/" + k, l, s, on: (prm.sub || "ecrire") === k }));

  C.VIEWS.atelier = function (root, prm) {
    if (!D) root.innerHTML = `<section class="view hlp-wait"><div class="card"><div class="eyebrow hlp">Atelier · Plan détaillé</div><div class="sk-lines"><i></i><i></i><i></i></div></div></section>`;
    const want = location.hash;
    ensure(() => {
      if (location.hash !== want) return;
      veillePill();
      const sub = prm.sub || "ecrire";
      if (sub === "jeux") prm.id === "monter" ? monter(root, prm) : prm.id === "sprint" ? sprint(root, prm) : jeux(root);
      else if (sub === "methode") methode(root, prm);
      else if (sub === "preparer") preparer(root);
      else if (prm.id) editor(root, prm);
      else home(root);
      QUIET = false;
    });
  };

  /* ---------- Accueil de l'atelier : arriver sur Victor Hugo, choisir un autre ensemble au besoin ---------- */
  function home(root) {
    const set = curSet(), list = set.list;
    const total = ST.essais.length, top = ST.essais.filter(a => a.note != null).map(a => a.note);
    const mon = ST.jeux.monter.best || 0;
    let groups = "";
    if (set.id === "perso") {
      groups = `<form class="at-perso" id="atPerso"><textarea id="atPersoQ" rows="2" placeholder="Écrire ici la question donnée en classe…" maxlength="240"></textarea>
        <div class="at-perso-r"><div class="segmented" id="atPersoK"><button type="button" data-k="essai" class="on">Essai</button><button type="button" data-k="interp">Interprétation</button></div><button class="btn primary sm">Ajouter et écrire</button></div></form>`;
    }
    let last = null;
    const rows = list.map(s => {
      const head = s.group && s.group !== last ? `<li class="at-group">${esc(s.group)}</li>` : "";
      last = s.group || last;
      const n = best(s.id);
      return head + `<li class="at-row"><a href="#/atelier/ecrire/${encodeURIComponent(s.id)}">
        <span class="tag ${s.kind === "essai" ? "at-essai" : "at-interp"}">${KL(s.kind)}</span><span class="at-q">${esc(s.q)}${s.angle ? ` <small class="at-ang">${esc(s.angle)}</small>` : ""}</span>
        <span class="at-st">${n != null ? `<b class="tabnum">${n}/20</b>` : done(s.id) ? "Fait" : hasDraft(s.id) ? "Brouillon" : s.modele ? "Corrigé" : ""}</span></a>
        ${set.id === "perso" ? `<button class="at-del" data-del="${s.id}" aria-label="Supprimer ce sujet">${ICON.close}</button>` : ""}</li>`;
    }).join("");
    const nx = list.length ? nextSubject() : null;
    root.innerHTML = `
    <section class="view at-home">
      <div class="card at-hero">
        <div class="eyebrow hlp">Atelier · Plan détaillé</div>
        <h1 class="at-t">${set.id === "perso" ? "Mon sujet" : esc(set.label)}</h1>
        <p class="at-p">Construire un plan, l'écrire, le comparer au corrigé. Puis recommencer.</p>
        <div class="segmented at-sets" id="atSets">${sets().map(s => `<button data-s="${s.id}" class="${s.id === set.id ? "on" : ""}">${esc(s.label)}</button>`).join("")}</div>
        <div class="at-acts">${nx ? `<a class="btn primary lg" href="#/atelier/ecrire/${encodeURIComponent(nx.id)}">Écrire un plan</a>` : ""}<a class="btn secondary lg" href="#/atelier/jeux/monter">Monter un plan</a><a class="btn secondary lg" href="#/atelier/jeux/sprint">Sprint</a></div>
        <div class="at-facts"><div><b class="tabnum">${total}</b><span>copies enregistrées</span></div><div><b class="tabnum">${top.length ? Math.max(...top) + "/20" : "–"}</b><span>meilleure auto-note</span></div><div><b class="tabnum">${mon || "–"}</b><span>record au jeu</span></div></div>
        <div class="at-links"><a href="#/atelier/methode">La méthode</a><a href="#/atelier/preparer">Préparer la veille</a>${set.id === "hugo" ? `<a href="#/hlp/dossier/hugo-poesie">Le dossier Hugo</a>` : ""}</div>
      </div>
      <div class="card at-list scroll">
        ${groups}
        <ul>${rows || (set.id === "perso" ? `<li class="at-empty">Aucun sujet ajouté.</li>` : "")}</ul>
        ${ST.essais.length ? `<details class="at-hist"><summary>Mes copies (${ST.essais.length})</summary><ul>${ST.essais.map((a, i) => `<li><button data-h="${i}"><span class="tabnum">${new Date(a.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" })}</span><span>${esc(a.q)}</span><b class="tabnum">${a.note != null ? a.note + "/20" : "–"}</b></button></li>`).join("")}</ul></details>` : ""}
      </div>
    </section>`;
    $$("#atSets button", root).forEach(b => b.onclick = () => { ST.set = b.dataset.s; save(); rerender(); });
    let kind = "essai";
    $$("#atPersoK button", root).forEach(b => b.onclick = () => { kind = b.dataset.k; $$("#atPersoK button", root).forEach(x => x.classList.toggle("on", x === b)); });
    const f = $("#atPerso", root);
    if (f) f.onsubmit = e => {
      e.preventDefault();
      const q = $("#atPersoQ", root).value.trim();
      if (q.length < 8) return toast("Écrire la question en entier.");
      const id = "perso-" + Date.now();
      ST.perso.unshift({ id, q, kind }); save(); goto("#/atelier/ecrire/" + id);
    };
    $$("[data-del]", root).forEach(b => b.onclick = () => { ST.perso = ST.perso.filter(p => p.id !== b.dataset.del); save(); rerender(); });
    $$("[data-h]", root).forEach(b => b.onclick = () => showCopy(ST.essais[+b.dataset.h]));
    if (!QUIET) X.stagger($$(".at-row", root), { y: 8, step: 35 });
  }

  function showCopy(a) {
    C.openModal(`<div class="modal-head"><h3>${esc(a.q)}</h3><button class="icon-btn" data-close aria-label="Fermer">${ICON.close}</button></div>
      <div class="at-modal"><p class="small muted">${new Date(a.date).toLocaleString("fr-FR")} · ${a.mode === "redac" ? "Rédaction" : "Plan détaillé"} · ${fmtT(a.secs || 0)} · ${a.mots} mots${a.note != null ? " · " + a.note + "/20" : ""}</p>
      ${copyHTML(a.d, a.mode, a.kind)}<div class="at-perso-r"><button class="btn secondary sm" id="atCopyH">Copier le texte</button></div></div>`, "chapter");
    const b = $("#atCopyH"); if (b) b.onclick = () => copyText(plain(a.q, a.d, a.mode, a.kind));
  }

  /* ---------- Rendu d'une copie (lecture et export) ---------- */
  const ROMAN = ["I", "II", "III"];
  const usedParts = d => d.parties.filter(p => p.titre.trim() || p.sps.some(s => s.idee.trim() || s.ref.trim()));
  function copyHTML(d, mode, kind) {
    if (mode === "redac") return `<div class="at-read">${String(d.libre || "").split(/\n+/).map(p => `<p>${esc(p)}</p>`).join("") || "<p class='muted'>Copie vide.</p>"}</div>`;
    const line = (l, v) => v && v.trim() ? `<p><b>${l}</b> ${esc(v)}</p>` : "";
    return `<div class="at-read">${line("Mots du sujet :", d.mots)}${line("Problématique :", d.prob)}${line("Accroche :", d.accroche)}${line("Annonce :", d.annonce)}
      ${usedParts(d).map((p, i) => `<h5>${ROMAN[i]}. ${esc(p.titre || "(sans titre)")}</h5><ul>${p.sps.filter(s => s.idee.trim() || s.ref.trim()).map(s => `<li>${esc(s.idee)}${s.ref.trim() ? `<small>${esc(s.ref)}</small>` : ""}${s.ana.trim() ? `<em>${esc(s.ana)}</em>` : ""}</li>`).join("")}</ul>${p.transition.trim() ? `<p class="at-tr">${esc(p.transition)}</p>` : ""}`).join("")}
      ${line("Réponse :", d.reponse)}${line("Ouverture :", d.ouverture)}</div>`;
  }
  function plain(q, d, mode, kind) {
    const head = KL(kind) + " — " + q + "\n\n";
    if (mode === "redac") return head + (d.libre || "");
    const line = (l, v) => v && v.trim() ? l + " : " + v.trim() + "\n" : "";
    return head + line("Mots du sujet", d.mots) + line("Problématique", d.prob) + line("Accroche", d.accroche) + line("Annonce", d.annonce)
      + usedParts(d).map((p, i) => "\n" + ROMAN[i] + ". " + p.titre + "\n" + p.sps.filter(s => s.idee.trim() || s.ref.trim()).map((s, k) => "  " + "abc"[k] + ") " + s.idee + (s.ref.trim() ? "\n     Référence : " + s.ref : "") + (s.ana.trim() ? "\n     Analyse : " + s.ana : "")).join("\n") + (p.transition.trim() ? "\n  Transition : " + p.transition : "") + "\n").join("")
      + "\n" + line("Réponse", d.reponse) + line("Ouverture", d.ouverture);
  }
  function copyText(t) {
    const fallback = () => { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e) { /* */ } a.remove(); toast(ok ? "Texte copié." : "Copie impossible sur cet appareil."); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast("Texte copié."), fallback); else fallback();
  }

  /* ---------- Aide à côté de la feuille : mots du sujet, texte, repères ---------- */
  function helpHTML(s, tab) {
    const H = D.H;
    if (tab === "texte") {
      const dos = (H.dossiers || [])[0];
      return (s.textes || []).filter(id => H.T[id]).map(id => {
        const t = H.T[id], poem = dos && dos.poemes.find(p => p.text === id);
        return `<details class="at-src" ${s.textes.length < 3 ? "open" : ""}><summary><b>${esc(t.a.short)}</b> ${esc(poem ? poem.titre : "« " + t.title + " »")}</summary>
          ${poem ? `<ol class="at-vers">${poem.vers.map(v => `<li>${esc(v)}</li>`).join("")}</ol>` : `<p>${esc(t.these)}</p><ul>${t.citations.map(c => `<li>« ${esc(c.t)} »</li>`).join("")}</ul>`}
          <a href="#/hlp/texte/${t.id}">Fiche du texte</a></details>`;
      }).join("") || `<p class="muted">Aucun texte rattaché à ce sujet.</p>`;
    }
    if (tab === "methode") {
      const ids = ["sujet", "problematique", "plan", "souspartie", "transition", "citer"];
      return ids.map(id => D.P.methode.find(m => m.id === id)).filter(Boolean).map(m => `<details class="at-src"><summary><b>${esc(m.t)}</b></summary><p>${esc(m.lead)}</p><p class="at-ret">${esc(m.retenir)}</p></details>`).join("");
    }
    return `${s.mots ? `<ul class="at-mots">${s.mots.map(m => `<li><b>${esc(m[0])}</b><span>${esc(m[1])}</span></li>`).join("")}</ul>` : `<p class="muted">Définir chaque mot important, y compris le verbe de la question.</p>`}
      ${s.conseils && s.conseils.length ? `<div class="eyebrow">À éviter</div><ul class="at-avoid">${s.conseils.map(c => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}`;
  }

  /* ---------- La feuille : plan détaillé guidé ou rédaction complète ---------- */
  const TARGET = { plan: { essai: 40, interp: 45 }, redac: { essai: 105, interp: 105 } };
  function editor(root, prm) {
    const s = subject(prm.id);
    if (!s) { location.replace("#/atelier"); return; }
    const mode = prm.m === "redac" ? "redac" : "plan";
    const key = draftKey(s.id, mode);
    const d = ST.drafts[key] = Object.assign(blankDraft(), ST.drafts[key] || {});
    const interp = s.kind === "interp", part = interp ? "Axe" : "Partie";
    const target = TARGET[mode][s.kind] * 60;
    const field = (id, label, value, rows, ph) => `<label class="at-f"><span>${label}</span><textarea data-f="${id}" rows="${rows}" placeholder="${esc(ph || "")}">${esc(value)}</textarea></label>`;
    const sheet = mode === "redac"
      ? `<label class="at-f at-libre"><span>La copie</span><textarea data-f="libre" placeholder="Introduction, puis un paragraphe par argument, des transitions, une conclusion. Sauter une ligne entre les paragraphes.">${esc(d.libre)}</textarea></label>`
      : `${field("mots", "Les mots du sujet", d.mots, 2, "Définir les termes, repérer la tension.")}
        ${field("prob", "Problématique", d.prob, 2, "Une question qui oppose deux réponses.")}
        ${field("accroche", interp ? "Présentation du texte" : "Accroche", d.accroche, 2, interp ? "Auteur, titre, recueil, date, idée du passage." : "Une citation ou un exemple qui fait voir le problème.")}
        ${field("annonce", "Annonce du plan", d.annonce, 2, "Une phrase par partie.")}
        ${d.parties.map((p, i) => `<fieldset class="at-part"><legend>${part} ${ROMAN[i]}${i === 2 ? " <small>(facultatif)</small>" : ""}</legend>
          <input class="at-titre" data-p="${i}" data-f="titre" value="${esc(p.titre)}" placeholder="Titre : une idée, avec un verbe">
          ${p.sps.map((x, k) => `<div class="at-sp"><span class="at-l">${"abc"[k]}</span><div>
              <textarea data-p="${i}" data-s="${k}" data-f="idee" rows="1" placeholder="Idée">${esc(x.idee)}</textarea>
              <textarea data-p="${i}" data-s="${k}" data-f="ref" rows="1" placeholder="Référence : citation exacte ou exemple précis">${esc(x.ref)}</textarea>
              <textarea data-p="${i}" data-s="${k}" data-f="ana" rows="1" placeholder="Analyse et retour à la question">${esc(x.ana)}</textarea></div></div>`).join("")}
          ${p.sps.length < 3 ? `<button class="btn ghost sm" data-add="${i}">Ajouter une sous-partie</button>` : ""}
          ${i < 2 ? `<textarea class="at-trans" data-p="${i}" data-f="transition" rows="1" placeholder="Transition : bilan, limite, question suivante">${esc(p.transition)}</textarea>` : ""}
        </fieldset>`).join("")}
        ${field("reponse", "Conclusion : la réponse", d.reponse, 3, "Répondre nettement à la problématique.")}
        ${field("ouverture", "Ouverture (facultative)", d.ouverture, 1, "")}`;
    let helpTab = "mots";
    root.innerHTML = `
    <section class="view at-edit">
      <div class="card at-sheet">
        <header class="at-head"><a class="btn ghost sm" href="#/atelier">${ICON.back} Sujets</a>
          <div class="segmented" id="atMode"><button data-m="plan" class="${mode === "plan" ? "on" : ""}">Plan détaillé</button><button data-m="redac" class="${mode === "redac" ? "on" : ""}">Rédaction complète</button></div><b class="at-mclock tabnum" id="atClock2">${fmtT(d.secs)}</b></header>
        <div class="at-subj"><span class="tag ${interp ? "at-interp" : "at-essai"}">${KL(s.kind)}</span><h2>${esc(s.q)}</h2></div>
        <div class="at-body scroll" id="atBody">${sheet}</div>
      </div>
      <aside class="card at-side">
        <div class="at-clock"><b class="tabnum" id="atClock">${fmtT(d.secs)}</b><span>repère : ${UI().fmtMin(target / 60)}</span><button class="btn ghost sm" id="atPause">Pause</button></div>
        <div class="at-bar"><i id="atBar"></i></div>
        <div class="segmented at-help-tabs" id="atHelpTabs"><button data-h="mots" class="on">Sujet</button><button data-h="texte">Texte</button><button data-h="methode">Méthode</button><button data-h="check">Contrôle</button></div>
        <div class="at-help scroll" id="atHelp"></div>
        <div class="at-foot"><button class="btn primary" id="atDone">Terminer et comparer</button><button class="btn ghost sm" id="atCopy">Copier</button></div>
      </aside>
    </section>`;
    const help = $("#atHelp", root);
    const liveCheck = () => {
      const c = checks(d, mode, s, D.CP);
      help.innerHTML = `<p class="at-count"><b class="tabnum">${c.words}</b> mots · <b class="tabnum">${c.done}/${c.total}</b> repères</p>
        <ul class="at-checks">${c.list.map(x => `<li class="${x.ok ? "ok" : ""}">${esc(x.t)}</li>`).join("")}</ul>
        ${c.quotes.length ? `<ul class="at-quotes">${c.quotes.map(q => `<li class="${q.ok ? "ok" : "ko"}">« ${esc(clip(q.q, 90))} »<small>${q.ok ? "Exacte · " + esc(q.src) : q.near ? "Accents ou orthographe à revoir · " + esc(q.near) : "Pas retrouvée mot pour mot"}</small></li>`).join("")}</ul>` : ""}
        <p class="small muted">Contrôle automatique de la forme et des citations. Il ne juge pas les idées et ne donne pas de note.</p>`;
    };
    const paintHelp = () => { if (helpTab === "check") liveCheck(); else help.innerHTML = helpHTML(s, helpTab); };
    $$("#atHelpTabs button", root).forEach(b => b.onclick = () => { helpTab = b.dataset.h; $$("#atHelpTabs button", root).forEach(x => x.classList.toggle("on", x === b)); paintHelp(); });
    paintHelp();

    /* Chrono : démarre à la première frappe et suit l'horloge ; il continue si l'on va lire un texte (comme à l'épreuve),
       seuls Pause et Terminer l'arrêtent. Il s'affiche dans la pastille du haut de page, sauf pendant une séance « La veille ». */
    const elapsed = () => d.secs + (d.t0 ? (Date.now() - d.t0) / 1000 : 0);
    const href = "#/atelier/ecrire/" + encodeURIComponent(s.id) + (mode === "redac" ? "?m=redac" : "");
    const pillOn = () => {
      if (veilleActive()) return;
      const m = C.pill.get();
      if (m && m.book !== "atelier" && Date.now() - (m.blockStart || 0) < 432e5) return;
      const st = Date.now() - elapsed() * 1000;
      C.pill.set({ book: "atelier", view: "atelier", href, title: "Atelier", idx: 0, blockStart: st, startedAt: st,
        blocks: [{ t: (mode === "redac" ? "Rédaction" : "Plan détaillé") + " · " + clip(s.q, 38), min: target / 60 }] });
    };
    const pillOff = () => { const m = C.pill.get(); if (m && m.book === "atelier" && m.href === href) C.pill.clear("atelier"); };
    let timer = 0;
    const paintClock = () => {
      const e = elapsed(), c1 = $("#atClock", root);
      if (!c1) return;
      c1.textContent = $("#atClock2", root).textContent = fmtT(e);
      const bar = $("#atBar", root); bar.style.width = Math.min(100, e / target * 100) + "%"; bar.classList.toggle("over", e > target);
    };
    const btnTxt = () => { const b = $("#atPause", root); if (b) b.textContent = d.t0 ? "Pause" : elapsed() ? "Reprendre" : "Démarrer"; };
    const tickOn = () => { if (!timer) timer = setInterval(paintClock, 1000); btnTxt(); };
    const stop = () => { if (d.t0) { d.secs = elapsed(); d.t0 = null; } clearInterval(timer); timer = 0; pillOff(); btnTxt(); save(); };
    const start = () => {
      if (d.t0) return;
      /* Une seule copie chronométrée à la fois */
      Object.keys(ST.drafts).forEach(k => { const o = ST.drafts[k]; if (k !== key && o && o.t0) { o.secs += (Date.now() - o.t0) / 1000; o.t0 = null; } });
      d.t0 = Date.now(); save(); pillOn(); tickOn();
    };
    paintClock();
    if (d.t0) { tickOn(); pillOn(); } else btnTxt();
    $("#atPause", root).onclick = () => d.t0 ? stop() : start();
    C.onClean(() => { clearInterval(timer); save(); });

    const grow = t => { if (t.closest(".at-libre")) return; t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; };
    let soon = 0;
    const onInput = e => {
      const el = e.target, f = el.dataset.f;
      if (!f) return;
      if (el.dataset.s != null) d.parties[+el.dataset.p].sps[+el.dataset.s][f] = el.value;
      else if (el.dataset.p != null) d.parties[+el.dataset.p][f] = el.value;
      else d[f] = el.value;
      if (el.tagName === "TEXTAREA") grow(el);
      start();
      clearTimeout(soon);
      soon = setTimeout(() => { save(); if (helpTab === "check") liveCheck(); }, 500);
    };
    $("#atBody", root).addEventListener("input", onInput);
    $$("#atBody textarea", root).forEach(grow);
    $$("[data-add]", root).forEach(b => b.onclick = () => { d.parties[+b.dataset.add].sps.push({ idee: "", ref: "", ana: "" }); save(); rerender(); });
    $$("#atMode button", root).forEach(b => b.onclick = () => goto("#/atelier/ecrire/" + encodeURIComponent(s.id) + (b.dataset.m === "redac" ? "?m=redac" : "")));
    $("#atCopy", root).onclick = () => copyText(plain(s.q, d, mode, s.kind));
    $("#atDone", root).onclick = () => {
      if (words(draftText(d, mode)) < 20) return toast("La feuille est encore presque vide.");
      stop(); clearTimeout(soon); save();
      review(root, s, d, mode);
    };
  }

  /* ---------- Après la copie : contrôle, corrigé, auto-évaluation sur 20 ---------- */
  function review(root, s, d, mode) {
    const c = checks(d, mode, s, D.CP);
    const marks = {};
    const nx = (() => { const l = (sets().find(x => x.id === s.set) || curSet()).list; return l.find(o => o.id !== s.id && !done(o.id)) || l.filter(o => o.id !== s.id)[0]; })();
    root.innerHTML = `
    <section class="view at-review">
      <div class="card at-mine scroll">
        <header class="at-head"><button class="btn ghost sm" id="atBack">${ICON.back} Revenir à la feuille</button><span class="small muted tabnum">${fmtT(d.secs)} · ${c.words} mots</span></header>
        <div class="at-subj"><h2>${esc(s.q)}</h2></div>
        <div class="eyebrow">Contrôle automatique · ${c.done}/${c.total}</div>
        <ul class="at-checks">${c.list.map(x => `<li class="${x.ok ? "ok" : ""}">${esc(x.t)}</li>`).join("")}</ul>
        ${c.quotes.length ? `<ul class="at-quotes">${c.quotes.map(q => `<li class="${q.ok ? "ok" : "ko"}">« ${esc(clip(q.q, 90))} »<small>${q.ok ? "Exacte · " + esc(q.src) : q.near ? "Accents ou orthographe à revoir · " + esc(q.near) : "Pas retrouvée mot pour mot"}</small></li>`).join("")}</ul>` : ""}
        <div class="eyebrow">Ma copie</div>${copyHTML(d, mode, s.kind)}
      </div>
      <div class="card at-model scroll">
        <div class="eyebrow">Corrigé</div>
        ${s.prob ? `<p class="at-mprob">${esc(s.prob)}</p>` : ""}
        ${s.modele ? UI().corrigeHTML(s.modele, true) : `<p class="note">Pas de corrigé rédigé pour ce sujet.${s.plan && s.plan.length ? "" : " Comparer avec la méthode."}</p>${s.plan && s.plan.length ? `<ul>${s.plan.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}`}
      </div>
      <div class="card at-grade">
        <div class="at-g-head"><b>Auto-évaluation</b><span class="tabnum"><b id="atNote">0</b>/20</span></div>
        <p class="small muted">Comparer avec le corrigé et noter honnêtement chaque critère.</p>
        ${GRID.map(([k, l, m]) => `<div class="at-g"><span>${l}</span><div class="segmented" data-g="${k}">${Array.from({ length: m + 1 }, (_, i) => `<button data-v="${i}">${i}</button>`).join("")}</div></div>`).join("")}
        <div class="at-foot"><button class="btn primary" id="atSave">Enregistrer</button><button class="btn secondary" id="atAgain">Refaire à blanc</button>${nx ? `<button class="btn ghost" id="atNext">Sujet suivant</button>` : ""}<button class="btn ghost sm" id="atCopy2">Copier</button></div>
      </div>
    </section>`;
    UI().bindSteps(root);
    let saved = false;
    const total = () => GRID.reduce((n, [k]) => n + (marks[k] || 0), 0);
    $$("[data-g] button", root).forEach(b => b.onclick = () => {
      const g = b.parentElement.dataset.g; marks[g] = +b.dataset.v;
      $$("button", b.parentElement).forEach(x => x.classList.toggle("on", x === b));
      $("#atNote", root).textContent = total();
    });
    const record = () => {
      if (saved) return;
      saved = true;
      const graded = Object.keys(marks).length === GRID.length;
      ST.essais.unshift({ sid: s.id, q: s.q, kind: s.kind, mode, date: Date.now(), secs: d.secs, mots: c.words, note: graded ? total() : null, d: JSON.parse(JSON.stringify(d)) });
      ST.essais = ST.essais.slice(0, 30);
      save();
    };
    $("#atSave", root).onclick = () => {
      const graded = Object.keys(marks).length === GRID.length, prev = best(s.id);
      if (saved) return toast("Déjà enregistrée.");
      record();
      toast(graded ? "Copie enregistrée : " + total() + "/20" : "Copie enregistrée sans note.");
      if (graded && (total() >= 16 || (prev != null && total() > prev))) X.confetti();
    };
    $("#atBack", root).onclick = () => C.rerender();
    $("#atAgain", root).onclick = () => { record(); delete ST.drafts[draftKey(s.id, mode)]; save(); C.rerender(); };
    const n = $("#atNext", root); if (n) n.onclick = () => { record(); goto("#/atelier/ecrire/" + encodeURIComponent(nx.id)); };
    $("#atCopy2", root).onclick = () => copyText(plain(s.q, d, mode, s.kind));
    window.scrollTo(0, 0);
    X.stagger($$(".at-review > .card", root), { y: 10, step: 70 });
  }

  /* ---------- Jeux ---------- */
  function jeux(root) {
    const M = ST.jeux.monter, S = ST.jeux.sprint;
    root.innerHTML = `
    <section class="view at-games">
      <a class="card at-game" href="#/atelier/jeux/monter"><div class="eyebrow">2 à 3 minutes</div><h2>Monter le plan</h2><p>Les cartes sont mélangées, avec des intrus. Choisir la problématique, placer les titres et les arguments.</p>
        <div class="at-facts"><div><b class="tabnum">${M.best || "–"}</b><span>record</span></div><div><b class="tabnum">${M.played || 0}</b><span>parties</span></div><div><b class="tabnum">${M.streak || 0}</b><span>sans faute d'affilée</span></div></div><span class="btn primary lg">Jouer</span></a>
      <a class="card at-game" href="#/atelier/jeux/sprint"><div class="eyebrow">10 minutes · on écrit</div><h2>Sprint</h2><p>Un sujet tiré au sort, une contrainte, trois manches chronométrées : problématique, titres, une sous-partie entière.</p>
        <div class="at-facts"><div><b class="tabnum">${S.best || "–"}</b><span>record</span></div><div><b class="tabnum">${S.played || 0}</b><span>sprints</span></div><div><b class="tabnum">${S.xp || 0}</b><span>points cumulés</span></div></div><span class="btn primary lg">Lancer</span></a>
      <div class="card at-gameset"><span class="eyebrow">Sujets tirés de</span><div class="segmented" id="atSets">${D.sets.map(x => `<button data-s="${x.id}" class="${x.id === (curSet().id === "perso" ? D.P.defaut : curSet().id) ? "on" : ""}">${esc(x.label)}</button>`).join("")}</div></div>
    </section>`;
    $$("#atSets button", root).forEach(b => b.onclick = () => { ST.set = b.dataset.s; save(); rerender(); });
  }

  function monter(root, prm) {
    const has = s => !!s.modele;
    const s = (prm.s && subject(prm.s) && has(subject(prm.s)) ? subject(prm.s) : randomSubject(null, has));
    const Z = puzzleOf(s, D.S);
    const cards = shuffle([].concat(
      Z.parts.map((p, i) => ({ type: "titre", t: p.t, part: i })),
      ...Z.parts.map((p, i) => p.args.map(a => ({ type: "arg", t: a, part: i }))),
      Z.faux.map(f => ({ type: "arg", t: f[0], why: f[1], part: -1 }))
    )).map((c, id) => Object.assign(c, { id }));
    const slots = [];
    Z.parts.forEach((p, i) => { slots.push({ id: "t" + i, part: i, type: "titre", card: null }); p.args.forEach((_, k) => slots.push({ id: "a" + i + "-" + k, part: i, type: "arg", card: null })); });
    let sel = null, probPick = null, over = false;
    const t0 = Date.now();
    root.innerHTML = `
    <section class="view at-monter">
      <div class="card at-mz-head"><a class="btn ghost sm" href="#/atelier/jeux">${ICON.back} Jeux</a><div><span class="tag ${s.kind === "essai" ? "at-essai" : "at-interp"}">${KL(s.kind)}</span><h2>${esc(s.q)}</h2></div><b class="tabnum at-mz-clock" id="mzClock">0:00</b></div>
      <div class="card at-board scroll">
        ${Z.probs ? `<div class="eyebrow">1 · La problématique</div><div class="at-probs" id="mzProbs">${Z.probs.map((p, i) => `<button data-i="${i}">${esc(p.t)}</button>`).join("")}</div>` : ""}
        <div class="eyebrow">${Z.probs ? "2 · " : ""}Le plan</div>
        <div class="at-cols">${Z.parts.map((p, i) => `<div class="at-col"><b>${ROMAN[i]}</b><button class="at-slot titre" data-slot="t${i}"></button>${p.args.map((_, k) => `<button class="at-slot" data-slot="a${i}-${k}"></button>`).join("")}</div>`).join("")}</div>
      </div>
      <div class="card at-pool"><div class="eyebrow">Cartes · toucher une carte puis une case</div><div class="at-cards scroll" id="mzPool"></div>
        <div class="at-foot"><button class="btn primary" id="mzCheck">Vérifier</button><button class="btn ghost" id="mzOther">Autre sujet</button></div></div>
    </section>`;
    const paint = () => {
      const used = new Set(slots.map(x => x.card).filter(x => x != null));
      $("#mzPool", root).innerHTML = cards.filter(c => !used.has(c.id)).map(c => `<button class="at-card ${c.type} ${sel === c.id ? "sel" : ""}" data-c="${c.id}">${c.type === "titre" ? "<small>Titre</small>" : ""}${esc(c.t)}</button>`).join("") || `<p class="muted">Toutes les cartes utiles sont placées.</p>`;
      $$(".at-slot", root).forEach(el => {
        const sl = slots.find(x => x.id === el.dataset.slot), c = sl.card != null ? cards[sl.card] : null;
        el.innerHTML = c ? esc(c.t) : `<span>${sl.type === "titre" ? "Titre de la partie" : "Argument"}</span>`;
        el.classList.toggle("full", !!c);
        el.classList.toggle("aim", sel != null && cards[sel].type === sl.type && !c);
      });
      $$("#mzPool .at-card", root).forEach(b => b.onclick = () => { if (over) return; sel = sel === +b.dataset.c ? null : +b.dataset.c; paint(); });
    };
    $$(".at-slot", root).forEach(el => el.onclick = () => {
      if (over) return;
      const sl = slots.find(x => x.id === el.dataset.slot);
      if (sel != null) {
        if (cards[sel].type !== sl.type) return toast(sl.type === "titre" ? "Cette case attend un titre." : "Cette case attend un argument.");
        sl.card = sel; sel = null; X.pop(el);
      } else sl.card = null;
      paint();
    });
    $$("#mzProbs button", root).forEach(b => b.onclick = () => { if (over) return; probPick = +b.dataset.i; $$("#mzProbs button", root).forEach(x => x.classList.toggle("on", x === b)); });
    const timer = setInterval(() => { const el = $("#mzClock", root); if (el && !over) el.textContent = fmtT((Date.now() - t0) / 1000); }, 500);
    C.onClean(() => clearInterval(timer));
    paint();
    $("#mzOther", root).onclick = () => { const o = randomSubject(s.id, has); goto("#/atelier/jeux/monter?s=" + encodeURIComponent(o.id)); };
    $("#mzCheck", root).onclick = () => {
      if (over) return goto("#/atelier/jeux/monter?s=" + encodeURIComponent(randomSubject(s.id, has).id));
      if (slots.some(x => x.card == null)) return toast("Il reste des cases vides.");
      if (Z.probs && probPick == null) return toast("Choisir une problématique.");
      over = true;
      const secs = (Date.now() - t0) / 1000;
      let good = 0, n = slots.length;
      const notes = [];
      slots.forEach(sl => {
        const c = cards[sl.card], el = $(`[data-slot="${sl.id}"]`, root);
        const ok = c.part === sl.part;
        if (ok) good++; else if (c.why) notes.push([c.t, c.why]);
        el.classList.add(ok ? "ok" : "ko");
        if (!ok) { X.shake(el); el.insertAdjacentHTML("beforeend", `<small>${c.part < 0 ? "Intrus" : "Va en partie " + ROMAN[c.part]}</small>`); }
      });
      if (Z.probs) {
        n++;
        const p = Z.probs[probPick];
        $$("#mzProbs button", root).forEach((b, i) => b.classList.add(Z.probs[i].ok ? "ok" : i === probPick ? "ko" : "dim"));
        if (p.ok) good++; else notes.push([p.t, p.why]);
      }
      const perfect = good === n;
      const score = Math.round(good / n * 100) + (perfect ? Math.max(0, Math.round((150 - secs) / 3)) : 0);
      const M = ST.jeux.monter, record = score > (M.best || 0);
      M.played = (M.played || 0) + 1; M.streak = perfect ? (M.streak || 0) + 1 : 0; if (record) M.best = score; save();
      $(".at-pool", root).innerHTML = `<div class="at-result"><b class="tabnum">${score}</b><span>${perfect ? "Sans faute" + (M.streak > 1 ? " · " + M.streak + " d'affilée" : "") : good + " sur " + n + " bien placés"}${record ? " · record" : ""}</span></div>
        <div class="at-cards scroll">${notes.map(x => `<p class="at-why"><b>${esc(x[0])}</b>${esc(x[1])}</p>`).join("") || `<p class="muted">Lire les titres à la suite : ils forment le raisonnement.</p>`}</div>
        <div class="at-foot"><button class="btn primary" id="mzNext">Encore un</button><a class="btn secondary" href="#/atelier/ecrire/${encodeURIComponent(s.id)}">L'écrire en entier</a></div>`;
      $("#mzNext", root).onclick = () => goto("#/atelier/jeux/monter?s=" + encodeURIComponent(randomSubject(s.id, has).id));
      if (perfect) M.streak > 2 ? X.fireworks() : X.confetti();
    };
  }

  /* ---------- Sprint : trois manches chronométrées, on écrit vraiment ---------- */
  const ROUNDS = [
    { k: "prob", t: "La problématique", min: 2, help: "Une question qui oppose deux réponses. Terminer par un point d'interrogation." },
    { k: "titres", t: "Les titres du plan", min: 3, help: "Trois titres, un par ligne, chacun avec une idée et un verbe." },
    { k: "sp", t: "Une sous-partie entière", min: 5, help: "Idée, référence exacte, explication, retour à la question. Rédigée." }
  ];
  function sprint(root, prm) {
    const s = (prm.s && subject(prm.s)) || randomSubject(null);
    const pool = D.P.contraintes.filter(c => !c.essai || s.kind === "essai");
    const cons = pool[Math.floor(Math.random() * pool.length)];
    const ans = { prob: "", titres: "", sp: "" };
    let step = -1, left = 0, timer = 0, spent = 0;
    const view = html => { root.innerHTML = `<section class="view at-sprint"><div class="card at-sp-card">${html}</div></section>`; };
    C.onClean(() => clearInterval(timer));
    const intro = () => {
      view(`<header class="at-head"><a class="btn ghost sm" href="#/atelier/jeux">${ICON.back} Jeux</a><button class="btn ghost sm" id="spOther">Autre sujet</button></header>
        <div class="at-subj center"><span class="tag ${s.kind === "essai" ? "at-essai" : "at-interp"}">${KL(s.kind)}</span><h2>${esc(s.q)}</h2></div>
        <div class="at-cons"><span class="eyebrow">Contrainte du sprint</span><b>${esc(cons.t)}</b></div>
        <ol class="at-rounds">${ROUNDS.map(r => `<li><b>${r.t}</b><span class="tabnum">${r.min} min</span></li>`).join("")}</ol>
        <button class="btn primary xl" id="spGo">C'est parti</button>`);
      $("#spGo", root).onclick = () => play(0);
      $("#spOther", root).onclick = () => goto("#/atelier/jeux/sprint?s=" + encodeURIComponent(randomSubject(s.id).id));
      X.pop($(".at-cons", root));
    };
    const play = i => {
      step = i;
      const r = ROUNDS[i];
      left = r.min * 60;
      view(`<header class="at-head"><span class="at-steps">${ROUNDS.map((_, k) => `<i class="${k < i ? "done" : k === i ? "on" : ""}"></i>`).join("")}</span><b class="tabnum at-left" id="spLeft">${fmtT(left)}</b></header>
        <div class="at-subj"><h2>${esc(s.q)}</h2></div>
        <label class="at-f grow"><span>${r.t} <small>· ${esc(cons.t)}</small></span><textarea id="spText" placeholder="${esc(r.help)}"></textarea></label>
        <div class="at-foot"><button class="btn primary lg" id="spNext">${i < ROUNDS.length - 1 ? "Valider" : "Terminer le sprint"}</button><span class="small muted">${esc(r.help)}</span></div>`);
      const ta = $("#spText", root);
      ta.value = ans[r.k];
      ta.oninput = () => { ans[r.k] = ta.value; };
      setTimeout(() => ta.focus(), 50);
      const next = () => { clearInterval(timer); spent += r.min * 60 - Math.max(0, left); i < ROUNDS.length - 1 ? play(i + 1) : finish(); };
      $("#spNext", root).onclick = () => { if (!ans[r.k].trim()) return toast("Écrire au moins une ligne."); next(); };
      clearInterval(timer);
      timer = setInterval(() => {
        left--;
        const el = $("#spLeft", root);
        if (!el) return clearInterval(timer);
        el.textContent = fmtT(Math.max(0, left));
        el.classList.toggle("hot", left <= 20);
        if (left <= 0) { toast("Temps écoulé."); next(); }
      }, 1000);
    };
    const finish = () => {
      clearInterval(timer);
      const all = ans.prob + "\n" + ans.titres + "\n" + ans.sp;
      const q = quotesOf(all, D.CP), titres = ans.titres.split(/\n+/).filter(l => words(l) >= 3);
      const own = new Set(s.textes || []);
      const pts = [
        ["Problématique en forme de question", /\?/.test(ans.prob) && words(ans.prob) >= 8, 15],
        ["Au moins deux titres complets", titres.length >= 2, 15],
        ["Trois titres", titres.length >= 3, 5],
        ["Sous-partie développée (45 mots au moins)", words(ans.sp) >= 45, 20],
        ["Une citation exacte", q.some(x => x.ok), 20],
        ["Des liens logiques", (ans.sp.match(LINKS) || []).length >= 1, 5]
      ];
      const verbe = t => /\b\p{L}+(?:e|es|ent|ait|ont|a|nt|it|ut|eut|aut|d)\b/u.test(t) && words(t) >= 4;
      const C2 = {
        citation: () => q.some(x => x.ok && (!own.size || own.has(x.set))),
        procede: () => PROCEDES.test(ans.sp),
        connecteurs: () => (all.match(LINKS) || []).length >= 2,
        auteur: () => AUTHORS.filter(a => a !== "Hugo" && all.includes(a)).length >= 1,
        verbe: () => titres.length >= 2 && titres.every(verbe),
        definir: () => /c'est-à-dire|c’est-à-dire|signifie|désigne|au sens/i.test(ans.sp)
      };
      pts.push(["Contrainte : " + cons.t, !!C2[cons.check](), 20]);
      const base = pts.reduce((n, p) => n + (p[1] ? p[2] : 0), 0);
      /* Bonus de vitesse, seulement si la forme est là : une seconde gagnée sur dix minutes = un point sur six */
      const bonus = base >= 70 ? Math.round(Math.max(0, 600 - spent) / 6) : 0;
      if (bonus) pts.push(["Bonus de vitesse", true, bonus]);
      const score = base + bonus;
      const S = ST.jeux.sprint, record = score > (S.best || 0);
      S.played = (S.played || 0) + 1; S.xp = (S.xp || 0) + score; if (record) S.best = score; save();
      view(`<header class="at-head"><a class="btn ghost sm" href="#/atelier/jeux">${ICON.back} Jeux</a><span class="small muted tabnum">${fmtT(spent)}</span></header>
        <div class="at-result"><b class="tabnum" id="spScore">${score}</b><span>points${bonus ? " dont " + bonus + " de vitesse" : " sur 100"}${record ? " · record" : ""}</span></div>
        <div class="at-sp-two scroll">
          <div><ul class="at-checks">${pts.map(p => `<li class="${p[1] ? "ok" : ""}">${esc(p[0])} <small class="tabnum">${p[1] ? "+" + p[2] : "0"}</small></li>`).join("")}</ul>
            ${q.length ? `<ul class="at-quotes">${q.map(x => `<li class="${x.ok ? "ok" : "ko"}">« ${esc(clip(x.q, 80))} »<small>${x.ok ? "Exacte · " + esc(x.src) : "Pas retrouvée mot pour mot"}</small></li>`).join("")}</ul>` : ""}
            <p class="small muted">Les points mesurent la forme et la vitesse, pas la qualité des idées : comparer avec le modèle.</p></div>
          <div class="at-compare"><div class="eyebrow">Écrit</div><p>${esc(ans.prob)}</p><p class="pre">${esc(ans.titres)}</p><p class="pre">${esc(ans.sp)}</p>
            ${s.modele ? `<div class="eyebrow">Le modèle</div>${s.prob ? `<p><b>${esc(s.prob)}</b></p>` : ""}<ul>${s.modele.parties.map(p => `<li>${esc(p.titre)}</li>`).join("")}</ul><p>${esc(s.modele.parties[0].args[0].idee)} <small>${esc(s.modele.parties[0].args[0].ref || "")}</small></p>` : ""}</div>
        </div>
        <div class="at-foot"><button class="btn primary lg" id="spAgain">Rejouer</button><button class="btn secondary" id="spSame">Même sujet</button><a class="btn ghost" href="#/atelier/ecrire/${encodeURIComponent(s.id)}">Écrire le plan entier</a></div>`);
      $("#spAgain", root).onclick = () => goto("#/atelier/jeux/sprint?s=" + encodeURIComponent(randomSubject(s.id).id));
      $("#spSame", root).onclick = () => C.rerender();
      X.countUp($("#spScore", root), score);
      if (record && S.played > 1) X.fireworks(); else if (score >= 80) X.confetti();
    };
    intro();
  }

  /* ---------- La méthode ---------- */
  function methode(root, prm) {
    const L = D.P.methode, i = Math.max(0, L.findIndex(m => m.id === prm.p)), m = L[i];
    root.innerHTML = `
    <section class="view at-meth">
      <nav class="card at-toc scroll">${L.map((x, k) => `<a href="#/atelier/methode?p=${x.id}" class="${k === i ? "on" : ""}"><span class="tabnum">${k + 1}</span>${esc(x.t)}</a>`).join("")}</nav>
      <article class="card at-page scroll">
        <div class="eyebrow">Méthode · ${i + 1} sur ${L.length}</div><h1>${esc(m.t)}</h1><p class="at-lead">${esc(m.lead)}</p>
        <div class="at-blocs">${m.blocs.map(b => `<section><h4>${esc(b.h)}</h4><ul>${b.ul.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>`).join("")}</div>
        ${m.exemple ? `<blockquote>${esc(m.exemple)}</blockquote>` : ""}
        <p class="at-ret">${esc(m.retenir)}</p>
        <div class="at-foot">${i ? `<a class="btn secondary" href="#/atelier/methode?p=${L[i - 1].id}">Précédent</a>` : ""}${i < L.length - 1 ? `<a class="btn primary" href="#/atelier/methode?p=${L[i + 1].id}">Suivant</a>` : `<a class="btn primary" href="#/atelier">Écrire un plan</a>`}</div>
      </article>
    </section>`;
    const on = $(".at-toc a.on", root); if (on && on.scrollIntoView && window.innerWidth > 1080) on.scrollIntoView({ block: "nearest" });
  }

  /* ---------- La veille : planning à la durée voulue, chronométré ---------- */
  const BLK = {
    methode: ["La méthode", "Relire : lire le sujet, problématique, sous-partie, transitions.", () => "#/atelier/methode?p=sujet"],
    poemes: ["Les textes", "Relire les poèmes et leurs mouvements.", () => curSet().id === "hugo" ? "#/hlp/dossier/hugo-poesie" : "#/hlp/textes"],
    monter: ["Monter le plan", "Deux ou trois parties du jeu, sur des sujets différents.", () => "#/atelier/jeux/monter"],
    plan: ["Un plan détaillé complet", "Feuille guidée, chrono, sans aide si possible.", () => "#/atelier/ecrire/" + encodeURIComponent(nextSubject().id)],
    compare: ["Comparer au corrigé", "Terminer la copie, se noter, noter ce qui manque.", () => "#/atelier"],
    sprint: ["Sprint", "Problématique, titres, une sous-partie : à toute vitesse.", () => "#/atelier/jeux/sprint"],
    redac: ["Rédiger", "Une introduction et une sous-partie entièrement rédigées.", () => "#/atelier/ecrire/" + encodeURIComponent(nextSubject().id) + "?m=redac"],
    plan2: ["Un second plan détaillé", "Un autre type de sujet que le premier.", () => "#/atelier/ecrire/" + encodeURIComponent(randomSubject(null).id)],
    compare2: ["Comparer au corrigé", "Mêmes critères qu'au premier.", () => "#/atelier"],
    sprint2: ["Second sprint", "Un autre sujet, une autre contrainte.", () => "#/atelier/jeux/sprint"],
    monter2: ["Dernier jeu", "Viser le sans-faute.", () => "#/atelier/jeux/monter"],
    citations: ["Les citations", "Les réciter à voix haute, puis vérifier.", () => curSet().id === "hugo" ? "#/hlp/texte/hugo-chaque-enfant?tab=citations" : "#/hlp/textes"],
    pause: ["Pause", "Cinq minutes, sans écran.", null]
  };
  function preparer(root) {
    const P = ST.prep, run = P.run;
    const blocks = run ? run.blocks : schedule(P.min);
    const total = blocks.reduce((n, b) => n + b.min, 0);
    const idx = run ? run.idx : -1;
    const cur = run && blocks[idx];
    root.innerHTML = `
    <section class="view at-prep">
      <div class="card at-prep-side">
        <div class="eyebrow">La veille</div><h1>${run ? (cur ? esc(BLK[cur.k][0]) : "Terminé") : "Combien de temps ?"}</h1>
        ${run ? (cur ? `<p>${esc(BLK[cur.k][1])}</p><div class="at-big tabnum" id="prLeft">–</div><div class="at-bar"><i id="prBar"></i></div>
              <div class="at-foot">${BLK[cur.k][2] ? `<button class="btn primary lg" id="prOpen">Ouvrir</button>` : ""}<button class="btn secondary lg" id="prNext">Fait, suivant</button></div>`
            : `<p>Le planning est terminé. Dormir aide à retenir.</p>`) + `<button class="btn ghost sm" id="prStop">Arrêter le planning</button>`
          : `<div class="at-big tabnum" id="prMin">${UI().fmtMin(P.min)}</div><input type="range" id="prRange" min="30" max="180" step="15" value="${P.min}" aria-label="Durée de révision">
             <div class="at-range-l"><span>30 min</span><span>3 h</span></div>
             <p class="small muted">Le temps disponible va d'abord à l'écriture d'un plan complet.</p>
             <button class="btn primary xl" id="prStart">Commencer</button>`}
      </div>
      <ol class="card at-timeline scroll" id="prList">${blocks.map((b, i) => `<li class="${i < idx ? "done" : i === idx ? "on" : ""} ${b.k}"><span class="tabnum">${b.min} min</span><div><b>${esc(BLK[b.k][0])}</b><small>${esc(BLK[b.k][1])}</small></div></li>`).join("")}<li class="sum"><span class="tabnum">${UI().fmtMin(total)}</span><div><b>Au total</b></div></li></ol>
    </section>`;
    const range = $("#prRange", root);
    if (range) {
      range.oninput = () => {
        P.min = +range.value; save();
        $("#prMin", root).textContent = UI().fmtMin(P.min);
        const bl = schedule(P.min);
        $("#prList", root).innerHTML = bl.map(b => `<li class="${b.k}"><span class="tabnum">${b.min} min</span><div><b>${esc(BLK[b.k][0])}</b><small>${esc(BLK[b.k][1])}</small></div></li>`).join("") + `<li class="sum"><span class="tabnum">${UI().fmtMin(P.min)}</span><div><b>Au total</b></div></li>`;
      };
      $("#prStart", root).onclick = () => { const now = Date.now(); P.run = { blocks: schedule(P.min), idx: 0, at: now, t0: now }; save(); veillePill(); rerender(); };
      return;
    }
    const stopBtn = $("#prStop", root); if (stopBtn) stopBtn.onclick = () => { P.run = null; save(); veillePill(); rerender(); };
    if (!cur) return;
    const end = run.at + cur.min * 60000;
    const paint = () => {
      const left = Math.round((end - Date.now()) / 1000), el = $("#prLeft", root);
      if (!el) return;
      el.textContent = (left < 0 ? "+" : "") + fmtT(Math.abs(left));
      el.classList.toggle("hot", left < 0);
      $("#prBar", root).style.width = Math.min(100, (1 - left / (cur.min * 60)) * 100) + "%";
    };
    paint();
    const timer = setInterval(paint, 1000);
    C.onClean(() => clearInterval(timer));
    $("#prNext", root).onclick = () => { run.idx++; run.at = Date.now(); save(); veillePill(); if (run.idx >= run.blocks.length) X.confetti(); rerender(); };
    const o = $("#prOpen", root); if (o) o.onclick = () => goto(BLK[cur.k][2]());
  }
})();
