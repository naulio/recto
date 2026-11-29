/* Recto · contrôle de l'atelier « Plan détaillé » (contenus/atelier/plans.js, assets/atelier.js).
   Usage : node tests/atelier.js
   Vérifie : citations « … » recopiées mot pour mot, aucune adresse au lecteur, plans modèles complets,
   sujets et corrigés présents, cartes du jeu, planning de la veille, contrôle automatique des citations. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const win = { BOOKS: {} }; win.window = win; win.Recto = { add(id, d) { win.BOOKS[id] = d; } };
vm.createContext(win);
const load = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), win, { filename: f });
const SOURCES = ["contenus/bibliotheque.js", "contenus/hlp/hlp.js", "contenus/lecons/hlp-ch1-education.js"];
SOURCES.concat(["assets/bac.js", "assets/hlp.js", "contenus/atelier/plans.js"]).forEach(load);
win.RECTO_CORRIGES = {};
fs.readdirSync(path.join(ROOT, "contenus/bac")).filter(f => /^corriges-hlp-.*\.js$/.test(f)).forEach(f => load("contenus/bac/" + f));
load("assets/atelier.js");
const A = win.Recto.atelierData, P = win.RECTO_PLANS, K = win.RECTO_CORRIGES;

let fails = 0, oks = 0;
const ok = (c, m) => { if (c) oks++; else { fails++; console.log("  ÉCHEC · " + m); } };
const words = s => String(s || "").trim().split(/\s+/).filter(Boolean).length;
const norm = s => String(s).replace(/[’‘]/g, "'").replace(/\s+/g, " ").toLowerCase();
const corpus = norm(SOURCES.map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n").replace(/\\"/g, "\""));
const YOU = /(^|[^\p{L}])(tu|toi|ton|ta|tes|te|vous|votre|vos)(?!\p{L})|(^|[^\p{L}])t['’]/iu;
const quotes = s => (String(s).match(/«\s*([^«»]+?)\s*»/g) || []).map(q => q.replace(/^«\s*|\s*»$/g, "").replace(/…$/g, "").trim());
const exact = (s, where) => quotes(s).forEach(q => q.split(/\s*\[(?:…|\.\.\.)\]\s*|\s+\/\s+/).filter(p => words(p) >= 2).forEach(p => ok(corpus.includes(norm(p)), `${where} : citation introuvable : « ${p.slice(0, 70)} »`)));
const noYou = (s, where) => { const t = String(s).replace(/«[^«»]*»/g, ""); ok(!YOU.test(t), `${where} : adresse au lecteur (${(t.match(YOU) || [""])[0].trim()})`); };

console.log("1. Données et sujets");
const H = win.Recto.hlpData.prepare(win.RECTO_HLP, win.RECTO_LIBRARY.items);
const cat = A.catalog(P, H, K, { "hlp-ch1-education": win.BOOKS["hlp-ch1-education"] }, win.Recto.hlpData.bacPool);
ok(cat.sets[0].id === P.defaut, "l'atelier s'ouvre sur l'ensemble par défaut (" + P.defaut + ")");
P.ensembles.forEach(e => {
  ok(H.DOS[e.dossier], `${e.id} : dossier ${e.dossier} existant`);
  e.textes.forEach(t => ok(H.T[t], `${e.id} : texte ${t} existant`));
});
const hugo = cat.sets.find(s => s.id === "hugo");
ok(hugo && hugo.list.filter(s => s.kind === "essai").length >= 5, "Hugo : au moins 5 essais");
ok(hugo && hugo.list.filter(s => s.kind === "interp").length >= 4, "Hugo : au moins 4 interprétations");
hugo.list.forEach(s => ok(s.modele, `${s.id} : plan modèle ou corrigé`));
Object.keys(P.essais).forEach(id => ok(cat.S[id], `essai ${id} rattaché à un sujet du dossier`));
const textes = cat.sets.find(s => s.id === "textes");
const covered = new Set([].concat(...P.ensembles.map(e => e.textes)));
const expected = new Set([].concat(...H.texts.filter(t => !covered.has(t.id)).map(t => ["litterature", "philosophie"].map(d => win.Recto.hlpData.interpId(t, d))))).size;
ok(textes && textes.list.length === expected, `un sujet par autre texte, et un de plus quand l'autre angle a sa propre question (${textes.list.length}/${expected})`);
ok(textes.list.filter(s => s.angle).every(s => /^lecture (littéraire|philosophique)$/.test(s.angle)), "les sujets propres à un angle le disent");
ok(cat.sets.some(s => s.id === "philo" && s.list.length >= 5), "essais de philosophie repris du cours");
const ids = Object.keys(cat.S);
ok(new Set(ids).size === ids.length, "identifiants de sujets uniques");
console.log("  " + cat.sets.map(s => s.label + " : " + s.list.length + " sujets (" + s.list.filter(x => x.modele).length + " corrigés)").join(" · "));

console.log("2. Plans modèles de l'atelier");
const models = P.interpretations.map(i => [i.id, i.modele, i]).concat(Object.keys(P.modeles || {}).map(id => [id, P.modeles[id].modele, P.modeles[id]]));
models.forEach(([id, m, src]) => {
  ok(m && typeof m.intro === "string" && Array.isArray(m.parties) && typeof m.conclusion === "string", `${id} : intro, parties, conclusion`);
  if (!m) return;
  ok(words(m.intro) >= 45 && words(m.intro) <= 140, `${id} intro : ${words(m.intro)} mots`);
  ok(words(m.conclusion) >= 30 && words(m.conclusion) <= 100, `${id} conclusion : ${words(m.conclusion)} mots`);
  ok(m.parties.length >= 2 && m.parties.length <= 3, `${id} : 2 ou 3 parties`);
  m.parties.forEach((p, i) => {
    ok(words(p.titre) <= 14, `${id} partie ${i + 1} : titre court`);
    ok(p.args.length >= 2 && p.args.length <= 4, `${id} partie ${i + 1} : 2 à 4 arguments`);
    p.args.forEach((a, j) => { ok(words(a.idee) <= 48, `${id} ${i + 1}.${j + 1} : idée courte`); ok(a.ref && words(a.ref) <= 12, `${id} ${i + 1}.${j + 1} : référence courte`); });
    if (p.transition) ok(words(p.transition) <= 30, `${id} partie ${i + 1} : transition courte`);
  });
  const all = [m.intro, m.conclusion, src.q, src.prob || ""].concat(...m.parties.map(p => [p.titre, p.transition || "", ...p.args.map(a => a.idee + " " + a.ref)])).join("\n");
  exact(all, id); noYou(all, id);
  ok(!/"/.test(all), `${id} : guillemets français seulement`);
  ok(src.texte ? !!H.T[src.texte] : true, `${id} : texte existant`);
});

console.log("3. Cartes, mots du sujet, méthode");
Object.keys(P.essais).forEach(id => {
  const x = P.essais[id];
  ok(x.cartes.length === 3 && x.cartes.every(c => c.length === 2), `${id} : 3 × 2 cartes`);
  ok(x.faux.length >= 2 && x.faux.every(f => f[1]), `${id} : intrus expliqués`);
  ok(x.pieges.length === 2 && x.mots.length >= 2, `${id} : problématiques pièges et mots du sujet`);
  /* Les intrus peuvent contenir une citation volontairement mal attribuée : seules les cartes justes sont vérifiées */
  exact([].concat(...x.cartes).join("\n"), id + " cartes");
  noYou([].concat(...x.cartes, ...x.faux.map(f => f.join(" ")), ...x.pieges.map(f => f.join(" ")), ...x.mots.map(m => m.join(" "))).join("\n"), id + " cartes");
});
P.interpretations.forEach(i => { if (i.cartes) { ok(i.cartes.length === i.modele.parties.length, `${i.id} : une paire de cartes par partie`); exact([].concat(...i.cartes).join("\n"), i.id + " cartes"); } ok(i.pieges && i.pieges.length === 2 && i.prob, `${i.id} : problématique et pièges`); noYou(i.mots.map(m => m.join(" ")).concat(i.pieges.map(p => p.join(" "))).join("\n"), i.id + " mots"); });
P.methode.forEach(m => {
  const all = [m.t, m.lead, m.exemple || "", m.retenir].concat(...m.blocs.map(b => [b.h, ...b.ul])).join("\n");
  noYou(all, "méthode " + m.id);
  exact(all.replace(/« Ouvrir une école, c'est fermer une prison »/g, ""), "méthode " + m.id);
});
ok(P.methode.length >= 10 && new Set(P.methode.map(m => m.id)).size === P.methode.length, "méthode : 10 pages au moins, identifiants uniques");
P.contraintes.forEach(c => ok(["citation", "procede", "connecteurs", "auteur", "verbe", "definir"].includes(c.check), `contrainte ${c.id} vérifiable`));

console.log("4. Jeu « Monter le plan »");
let nz = 0;
Object.values(cat.S).filter(s => s.modele).forEach(s => {
  const z = A.puzzleOf(s, cat.S);
  ok(z && z.parts.length === s.modele.parties.length && z.parts.every(p => p.t && p.args.length >= 2), `${s.id} : plateau complet`);
  ok(z.faux.length >= 2, `${s.id} : au moins deux intrus`);
  if (s.pieges) ok(z.probs && z.probs.filter(p => p.ok).length === 1, `${s.id} : une seule bonne problématique`);
  const all = z.parts.map(p => p.t).concat(...z.parts.map(p => p.args));
  ok(new Set(all).size === all.length, `${s.id} : cartes toutes différentes`);
  nz++;
});
console.log("  " + nz + " sujets jouables");

console.log("5. Contrôle automatique des citations");
const CP = A.corpus(H);
const q = A.quotesOf("Hugo écrit : « L'ignorance est la nuit qui commence l'abîme. » Puis « qui ne pense pas / Ne vit pas ». Et « Ouvrir une école, c'est fermer une prison ». Enfin « l'ecole est sanctuaire autant que la chapelle ».", CP);
ok(q.length === 4, "quatre passages repérés");
ok(q[0].ok && /Hugo/.test(q[0].src), "citation exacte reconnue, avec sa source");
ok(q[1].ok, "citation sur deux vers (barre) reconnue");
ok(!q[2].ok, "fausse citation signalée");
ok(!q[3].ok && q[3].near, "faute d'accent signalée comme « presque »");
ok(A.quotesOf("« Chaque enfant qu'on enseigne […] qu'on gagne »", CP)[0].ok, "coupure […] acceptée");
const d = A.blankDraft();
d.prob = "L'école suffit-elle à rendre meilleur ?"; d.accroche = "« Chaque enfant qu'on enseigne est un homme qu'on gagne. »"; d.annonce = "On verra d'abord, puis ensuite, enfin.";
const c = A.checks(d, "plan", hugo.list[0], CP);
ok(c.list[0].ok && !c.list[2].ok, "repères de forme : problématique oui, parties non");

console.log("6. Planning de la veille");
for (let m = 30; m <= 180; m += 15) {
  const b = A.schedule(m), tot = b.reduce((n, x) => n + x.min, 0);
  ok(tot === m, `${m} min : total ${tot}`);
  ok(b.some(x => /^plan/.test(x.k)), `${m} min : au moins un plan détaillé complet`);
  ok(b.every(x => x.min > 0), `${m} min : blocs non vides`);
  if (m >= 75) ok(b.some(x => x.k === "pause"), `${m} min : une pause`);
}

console.log(`\n${fails ? "ÉCHECS : " + fails : "Tout est bon"} · ${oks} vérifications`);
process.exit(fails ? 1 : 0);
