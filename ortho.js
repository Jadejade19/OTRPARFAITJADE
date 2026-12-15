"use strict";
// Section « Kiné ortho » (cours de Mme Desmet 2024-25 + thérapie manuelle de M. Papalia) : cours, pathologies, techniques, QCM par zone, questions d'examen, annales, cas, recherche, cours d'origine.
// Packs complémentaires facultatifs (chargés ici, ignorés s'ils sont absents) : ORTHO_EXTRA ci-dessous. Aucun changement d'app.js nécessaire.
// Progression propre (ORTP, clé « kineortho-ortp-v1 », séparée de l'appli d'anat depuis le 13/12).
(function () {
  const O = window.ORTHO = window.ORTHO || { zones: [], src: {}, chapitres: [], pathos: [], qcm: [], questions: [], cas: [], remarques: [] };
  ["zones", "chapitres", "pathos", "qcm", "questions", "cas", "remarques", "techniques", "annales"].forEach(k => { O[k] = O[k] || []; }); O.src = O.src || {};
  if (!O.zones.length) O.zones.push({ id: "gen", nom: "Généralités", ico: "📘" }, { id: "cerv", nom: "Rachis cervical", ico: "🦒" }, { id: "lomb", nom: "Rachis lombaire", ico: "🧍" });
  // Zones : recalculées à chaque affichage (les packs complémentaires en ajoutent). prof : « Desmet » par défaut.
  let ZN = {}, ZONES = [];
  const PROFS = [["Desmet", "Mme Desmet – rachis"], ["Papalia", "M. Papalia – thérapie manuelle"]];
  // ---------- Deux cours séparés : Mme Desmet / M. Papalia (choix gardé dans « kineortho-prof-v1 ») ----------
  const FULL = {}; ["zones", "chapitres", "pathos", "qcm", "questions", "cas", "remarques", "techniques", "annales"].forEach(k => { FULL[k] = O[k]; });
  let PROF = load("kineortho-prof-v1", "") || "";
  const zProf = id => ((FULL.zones.find(z => z.id === id) || {}).prof) || "Desmet";
  const inProf = x => !PROF || zProf(x.zone) === PROF;
  const PROF_LAB = { Desmet: "Mme Desmet", Papalia: "M. Papalia" };
  function applyProf() {
    ["zones", "chapitres", "pathos", "qcm", "questions", "cas", "remarques", "techniques", "annales"].forEach(k => { if (O[k] !== FULL[k] && O[k].length > FULL[k].length) FULL[k] = O[k]; }); // packs ajoutés entre-temps
    ["chapitres", "pathos", "qcm", "questions", "cas", "techniques", "annales"].forEach(k => { O[k] = PROF ? FULL[k].filter(inProf) : FULL[k]; });
    O.zones = PROF ? FULL.zones.filter(z => (z.prof || "Desmet") === PROF) : FULL.zones;
    O.remarques = PROF ? FULL.remarques.filter(r => /^Papalia/.test(r.g || "") === (PROF === "Papalia")) : FULL.remarques;
  }
  const profChips = () => `<div class="chips oprof"><span class="small">👩‍🏫 Cours :</span>${[["", "Les deux"], ["Desmet", "Mme Desmet (rachis)"], ["Papalia", "M. Papalia (thérapie manuelle)"]].map(([k, l]) => `<button class="sm ${PROF === k ? "on primary" : ""}" data-act="orProf" data-v="${k}">${l}</button>`).join("")}</div>`;
  const zsync = () => { FULL.zones.forEach(z => { z.prof = z.prof || "Desmet"; }); ZN = Object.fromEntries(FULL.zones.map(z => [z.id, z])); ZONES = O.zones.slice(); };
  zsync();
  const zlab = id => ZN[id] ? ZN[id].ico + " " + esc(ZN[id].nom) : "";
  const zchips = (base, cur, count) => `<div class="chips"><a class="btn sm ${!cur ? "on" : ""}" href="${base}">Tout${count ? " (" + count("") + ")" : ""}</a>${ZONES.filter(x => !count || count(x.id)).map(x => `<a class="btn sm ${cur === x.id ? "on" : ""}" href="${base}/${x.id}">${x.ico} ${esc(x.nom)}${count ? " (" + count(x.id) + ")" : ""}</a>`).join("")}</div>`;
  // ---------- Packs complémentaires (thérapie manuelle, annales…) ----------
  const ORTHO_EXTRA = []; // appli autonome : toutes les données sont déjà dans ortho-data.js
  let extraReady = false;
  Promise.all(ORTHO_EXTRA.map(n => loadPack(n).catch(() => null))).then(() => { extraReady = true; zsync(); if (/^#\/ortho/.test(location.hash)) render(); });
  const PA = id => FULL.pathos.find(p => p.id === id);
  const back = (h, l) => `<a class="mback" href="${h}">‹ ${esc(l)}</a>`;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sv = () => save(K_ORTHO, ORTP);
  const qst = id => { const r = ORTP["q:" + id]; return !r ? "todo" : r.r ? "ok" : "ko"; };
  const srcLine = k => { const s = O.src[k]; return s ? `<li>${esc(s.t)}${s.doc ? ` · <a href="#/ortho/doc/${s.doc}${s.p ? "/" + s.p : ""}">voir le cours${s.p ? " p. " + s.p : ""}</a>` : ""}</li>` : ""; };
  const srcList = ks => { const L = [...new Set([].concat(ks || []))]; return L.length ? `<details class="msrc"><summary>📚 Sources</summary><ul>${L.map(srcLine).join("")}</ul></details>` : ""; };
  // ---------- Statut d'apprentissage (fiches et chapitres) ----------
  const ST = [["○", "Non ouverte"], ["👀", "Lue"], ["📗", "Apprise"], ["🏆", "Maîtrisée"]];
  const stOf = k => ORTP["s:" + k] || 0;
  const seen = k => { if (!stOf(k)) { ORTP["s:" + k] = 1; sv(); } };
  const stBadge = k => { const s = stOf(k); return `<span class="mst s${s}" title="${ST[s][1]}">${ST[s][0]} ${ST[s][1]}</span>`; };
  const stPick = k => `<div class="chips mstp">${ST.map(([i, l], n) => `<button data-act="orSt" data-k="${k}" data-v="${n}" class="${stOf(k) === n ? "on" : ""}">${i} ${l}</button>`).join("")}</div>`;
  const bar = L => { const s = { ok: 0, ko: 0, todo: 0 }; L.forEach(q => s[qst(q.id)]++); const t = L.length || 1; return `<div class="mbar"><i class="ok" style="width:${s.ok / t * 100}%"></i><i class="ko" style="width:${s.ko / t * 100}%"></i></div><p class="small">${s.ok} réussis · ${s.ko} à revoir · ${s.todo} jamais faits (sur ${L.length})</p>`; };

  // ---------- Un jeu pour le PARC de la garderie ortho, pour chaque pathologie parfaitement sue (parc-jeux.js) ----------
  const CAD = {}; Object.entries(window.ORTHO_JEUX || {}).forEach(([id, [it, n]]) => { CAD[id] = { id, it, n }; });
  const cadQ = c => c._q || (c._q = FULL.qcm.filter(q => q.patho === c.id).map(q => q.id));
  const cadOk = c => cadQ(c).filter(id => qst(id) === "ok").length, cadDone = c => cadQ(c).length ? cadOk(c) === cadQ(c).length : stOf("p:" + c.id) === 3;
  const cadBadge = id => { const c = CAD[id]; return c ? `<span class="small" title="${esc(c.n)}">${cadDone(c) ? "🏆" : "🎁"}</span>` : ""; };
  const cadCard = id => { const c = CAD[id]; if (!c) return ""; const done = cadDone(c), q = cadQ(c); return `<div class="mgift" style="margin:10px 0;padding:10px 12px;border-radius:14px;background:${done ? "#e9f8ee" : "#f6f0ff"}"><span class="small">${done ? `🏆 <b>Pathologie parfaitement sue !</b> Tu as gagné <b>${esc(c.n)}</b> : il est installé dans <a href="#/ortho/parc">le parc de ta garderie ortho</a>.` : `🎁 Réussis toutes ses questions${q.length ? ` (${cadOk(c)}/${q.length} justes à ta dernière réponse)` : " (ou classe la fiche « maîtrisée »)"} et tu gagnes <b>${esc(c.n)}</b> pour <a href="#/ortho/parc">le parc de ta garderie ortho</a>.`}</span></div>`; };
  const cadToast = (id, was) => { const c = CAD[id]; if (c && !was && cadDone(c)) setTimeout(() => toast(`🏆 <b>Pathologie parfaitement sue : ${esc((PA(id) || {}).titre || "")} !</b><br>🎁 ${esc(c.n)} est installé dans <a href="#/ortho/parc">le parc de ta garderie ortho</a>.`, "ok"), 300); };
  const cadN = () => Object.values(CAD).filter(cadDone).length;

  // ---------- Accueil ----------
  function home() {
    const st = n => O.pathos.filter(p => stOf("p:" + p.id) === n).length;
    return `<section class="card mhero"><h2>🦴 Kiné ortho${PROF ? " · " + PROF_LAB[PROF] : ""}</h2>${profChips()}<p class="small">${PROF === "Papalia" ? "Thérapie manuelle de M. Papalia : bases, hanche, sacro-iliaque (cours, techniques, tests, annales)" : PROF === "Desmet" ? "Cours de Mme Desmet (2024-25) : généralités, cervicalgies, lombalgies, radiculalgies" : "Cours de Mme Desmet (2024-25) : cervicalgies, lombalgies, radiculalgies ; thérapie manuelle de M. Papalia : hanche, sacro-iliaque"}. Tout vient de tes documents ; les incohérences sont dans « Remarques ».${extraReady ? "" : " <i>(chargement des compléments…)</i>"}</p>
      ${bar(O.qcm)}<p class="small">Fiches : ${ST.map(([i, l], n) => `${i} ${st(n)} ${l.toLowerCase()}`).join(" · ")}</p>${Object.keys(CAD).length ? `<p class="small">🎁 Jeux gagnés pour le parc de ta garderie ortho : <b>${cadN()} / ${Object.keys(CAD).length}</b> (un par pathologie parfaitement sue)</p>` : ""}</section>
      ${window.SHARED ? SHARED.card() : ""}
      <div class="mgrid4">
        <a class="card mtile" href="#/bilan"><span>🩺</span><b>Bilan pas à pas</b><span class="small">Hanche et sacro-iliaque, test par test, avec interprétation du cours</span></a>
        <a class="card mtile" href="javascript:void 0" data-act="orRev"><span>🔁</span><b>Révision du jour</b><span class="small">Tes erreurs d'abord, puis des questions jamais vues</span></a>
        <a class="card mtile" href="javascript:void 0" data-act="orExam"><span>⏱️</span><b>Examen blanc</b><span class="small">40 questions de tout le cours, correction à la fin</span></a>
        <a class="card mtile" href="#/ortho/cours"><span>📖</span><b>Cours</b><span class="small">${O.chapitres.length} chapitres, par zone</span></a>
        <a class="card mtile" href="#/ortho/pathos"><span>🩻</span><b>Pathologies</b><span class="small">${O.pathos.length} fiches</span></a>
        ${window.KINE_SCHEMAS ? `<a class="card mtile" href="#/ortho/cabinet"><span>🎨</span><b>Cabinet du kiné</b><span class="small">${O.techniques.filter(t => KS(t.id)).length} tests dessinés, à interpréter</span></a>` : ""}
        ${O.techniques.length ? `<a class="card mtile" href="#/ortho/techniques"><span>🤲</span><b>Techniques et tests</b><span class="small">${O.techniques.length} fiches pratiques</span></a>` : ""}
        <a class="card mtile" href="#/ortho/qcm"><span>✅</span><b>QCM par zone</b><span class="small">${ZONES.map(z => `${z.ico} ${O.qcm.filter(q => q.zone === z.id).length}`).join(" · ")}</span></a>
        <a class="card mtile" href="#/ortho/garderie"><span>🧸</span><b>Garderie ortho</b><span class="small">Un enfant par pathologie, qui grandit avec toi</span></a>
        <a class="card mtile" href="#/ortho/final"><span>📚</span><b>Cours final Desmet</b><span class="small">2026-27 + 2024-25 + synthèse, à la suite</span></a>
        <a class="card mtile" href="javascript:void 0" data-act="orQ" data-z="" data-pool="all"><span>🎲</span><b>QCM tout le cours</b><span class="small">${O.qcm.length} questions mélangées</span></a>
        <a class="card mtile" href="#/ortho/questions"><span>🎤</span><b>Questions d'examen</b><span class="small">${O.questions.length} questions de l'oral</span></a>
        ${O.annales.length ? `<a class="card mtile" href="#/ortho/annales"><span>🗂️</span><b>Annales</b><span class="small">${O.annales.length} questions d'anciens examens</span></a>` : ""}
        <a class="card mtile" href="#/ortho/cas"><span>🩺</span><b>Cas cliniques</b><span class="small">${O.cas.length} cas</span></a>
        <a class="card mtile" href="#/ortho/docs"><span>📚</span><b>Cours d'origine</b><span class="small">Diapos et documents, page par page</span></a>
        <a class="card mtile" href="#/ortho/remarques"><span>⚠️</span><b>Remarques</b><span class="small">${O.remarques.length} incohérences signalées</span></a>
        <a class="card mtile" href="#/ortho/az"><span>🔤</span><b>De A à Z</b><span class="small">Fiches, techniques et chapitres par ordre alphabétique</span></a>
        <a class="card mtile" href="#/ortho/cherche"><span>🔎</span><b>Rechercher</b><span class="small">Dans tout le contenu ortho</span></a>
      </div>`;
  }
  // ---------- Cours ----------
  function cours(z) {
    const L = O.chapitres.filter(c => !z || c.zone === z);
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>📖 Cours${z && ZN[z] ? " : " + esc(ZN[z].nom) : ""}</h2>${zchips("#/ortho/cours", z, k => O.chapitres.filter(c => !k || c.zone === k).length)}</section>
      ${L.map(c => `<details class="card fold mpro" id="ch-${c.id}" data-seen="c:${c.id}" ${L.length === 1 ? "open" : ""}><summary>${esc(c.titre)} ${stBadge("c:" + c.id)}</summary><div class="mtxt">${c.html}</div>${srcList(c.src)}${stPick("c:" + c.id)}<div class="actions"><button class="sm" data-act="orQ" data-c="${c.id}" data-pool="all">✅ QCM de ce chapitre (${O.qcm.filter(q => q.chap === c.id).length})</button></div></details>`).join("") || `<section class="card"><p>Rien pour le moment.</p></section>`}`;
  }
  // ---------- Pathologies ----------
  function pathos(mode) {
    const az = mode === "az", head = `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>🩻 Pathologies</h2><p class="small">Classe chaque fiche : ○ non ouverte · 👀 lue · 📗 apprise · 🏆 maîtrisée.</p><p class="small">🎁 Chaque pathologie parfaitement sue (toutes ses questions réussies) te fait gagner un jeu pour le parc de ta garderie ortho.</p><div class="chips"><a class="btn sm ${!az ? "on" : ""}" href="#/ortho/pathos">Par zone</a><a class="btn sm ${az ? "on" : ""}" href="#/ortho/pathos/az">A → Z</a>${ST.map(([i, l], n) => `<a class="btn sm ${mode === "s" + n ? "on" : ""}" href="#/ortho/pathos/s${n}">${i} ${l}</a>`).join("")}</div></section>`;
    if (az || /^s\d$/.test(mode || "")) { const L = O.pathos.filter(p => az || stOf("p:" + p.id) === +mode.slice(1)).sort((a, b) => a.titre.localeCompare(b.titre, "fr"));
      return head + `<section class="card">${L.map(p => `<a class="mrow" href="#/ortho/p/${p.id}">${esc(p.titre)} ${cadBadge(p.id)} <span class="small">${zlab(p.zone)}</span> ${stBadge("p:" + p.id)}<span class="go">›</span></a>`).join("") || "<p>Aucune fiche ici.</p>"}</section>`; }
    return head + `${ZONES.map(z => { const L = O.pathos.filter(p => p.zone === z.id); return L.length ? `<section class="card"><h3>${z.ico} ${esc(z.nom)} <span class="small">· ${esc(z.prof)}</span></h3>${L.map(p => `<a class="mrow" href="#/ortho/p/${p.id}">${esc(p.titre)} ${cadBadge(p.id)} ${stBadge("p:" + p.id)}<span class="go">›</span></a>`).join("")}</section>` : ""; }).join("")}`;
  }
  function patho(p) {
    seen("p:" + p.id); const Q = O.qcm.filter(q => q.patho === p.id);
    return `${back("#/ortho/pathos", "Pathologies")}<section class="card"><h2>${esc(p.titre)}</h2><p class="small">${ZN[p.zone] ? ZN[p.zone].ico + " " + esc(ZN[p.zone].nom) : ""}</p>${stPick("p:" + p.id)}${kidLine(p)}${cadCard(p.id)}${Q.length ? bar(Q) + `<div class="actions"><button class="primary" data-act="orQ" data-p="${p.id}" data-pool="all">✅ QCM de cette pathologie (${Q.length})</button><button data-act="orQ" data-p="${p.id}" data-pool="ko">Mes échecs</button></div>` : ""}</section>
      <section class="card"><h3>⚡ L'essentiel</h3><ul class="mres">${p.resume.map(x => `<li>${x}</li>`).join("")}</ul></section>
      ${p.sections.map(s => `<details class="card fold mpro"><summary>${esc(s.titre)}</summary><div class="mtxt">${s.html}</div></details>`).join("")}
      ${links(p.id)}<section class="card">${srcList(p.src)}</section>`;
  }
  // Liens croisés : techniques, cas, questions et annales qui citent la fiche (champ « pathos » : liste d'id de fiches).
  function links(pid) {
    const has = x => [].concat(x.pathos || x.patho || []).includes(pid);
    const T = O.techniques.filter(has), K = O.cas.filter(has), E = O.questions.filter(has), A = O.annales.filter(has);
    if (!T.length && !K.length && !E.length && !A.length) return "";
    return `<section class="card"><h3>🔗 Liés à cette fiche</h3>${T.map(t => `<a class="mrow" href="#/ortho/t/${t.id}">🤲 ${esc(t.titre)}<span class="go">›</span></a>`).join("")}${K.map(c => `<a class="mrow" href="#/ortho/cas/${c.id}">🩺 ${esc(c.titre)}<span class="go">›</span></a>`).join("")}${E.map(q => `<a class="mrow" href="#/ortho/questions/${q.zone}">🎤 ${esc(q.q)}<span class="go">›</span></a>`).join("")}${A.map(q => `<a class="mrow" href="#/ortho/annales/${q.zone}">🗂️ ${esc(q.q)}<span class="go">›</span></a>`).join("")}</section>`;
  }
  const pLinks = x => { const L = [].concat(x.pathos || x.patho || []).map(PA).filter(Boolean); return L.length ? `<p class="small">🩻 ${L.map(p => `<a href="#/ortho/p/${p.id}">${esc(p.court && p.court.length < 40 ? p.court : p.titre)}</a>`).join(" · ")}</p>` : ""; };
  // ---------- Techniques et tests (thérapie manuelle) ----------
  function techniques(z, cat) {
    const L0 = O.techniques.filter(t => !z || t.zone === z), cats = [...new Set(L0.map(t => t.cat || "Autres"))], L = L0.filter(t => !cat || (t.cat || "Autres") === cat);
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>🤲 Techniques et tests</h2><p class="small">Position du patient, du thérapeute, exécution, indications : tel que dans le cours.</p>${zchips("#/ortho/techniques", z, k => O.techniques.filter(t => !k || t.zone === k).length)}
      ${cats.length > 1 ? `<div class="chips">${cats.map(c => `<a class="btn sm ${cat === c ? "on" : ""}" href="#/ortho/techniques/${z || "-"}/${encodeURIComponent(c)}">${esc(c)} (${L0.filter(t => (t.cat || "Autres") === c).length})</a>`).join("")}</div>` : ""}</section>
      <section class="card">${L.map(t => `<a class="mrow" href="#/ortho/t/${t.id}">${KS(t.id) ? "🎨 " : ""}${esc(t.titre)} <span class="small">${esc(t.cat || "")}</span> ${stBadge("t:" + t.id)}<span class="go">›</span></a>`).join("") || "<p>Rien pour le moment.</p>"}</section>`;
  }
  function technique(t) {
    seen("t:" + t.id); const Qs = O.qcm.filter(q => q.tech === t.id);
    return `${back("#/ortho/techniques/" + t.zone, "Techniques")}<section class="card"><h2>${esc(t.titre)}</h2><p class="small">${zlab(t.zone)}${t.cat ? " · " + esc(t.cat) : ""}</p>${pLinks(t)}${stPick("t:" + t.id)}${Qs.length ? `<div class="actions"><button class="primary" data-act="orQ" data-t="${t.id}" data-pool="all">✅ QCM (${Qs.length})</button></div>` : ""}</section>
      ${cabinet(t)}<section class="card"><div class="mtxt">${t.html}</div></section>${pagesCours(t)}<section class="card">${srcList(t.src)}</section>`;
  }
  // ---------- Cabinet du kiné : schémas (plusieurs vues), résultats possibles, interprétation ----------
  const KS = id => (window.KINE_SCHEMAS || {})[id];
  let KQ = {};
  function cabinet(t) {
    const S = KS(t.id); if (!S) return "";
    const st = KQ[t.id] || { sel: [], done: false };
    const fig = ([svg, cap]) => `<figure class="kfig">${svg}<figcaption>${esc(cap)}</figcaption></figure>`;
    return `<section class="card kcab"><h3>🎨 Au cabinet : comment on le fait</h3><div class="kgrid">${S.views.map(fig).join("")}</div>
      ${S.res && S.res.length ? `<h3>🔍 Ce que tu peux observer</h3><div class="kgrid">${S.res.map(([l, svg]) => fig([svg, "Résultat " + l])).join("")}</div>` : ""}
      ${S.q ? `<h3>🤔 ${esc(S.q.t)}</h3><p class="small">Plusieurs réponses possibles : coche, puis vérifie.</p><div class="kq">${S.q.o.map((o, j) => { const on = st.sel.includes(j), ok = S.q.ok.includes(j); return `<button class="kopt ${on ? "on" : ""} ${st.done ? (ok ? "good" : on ? "bad" : "") : ""}" data-act="kSel" data-t="${t.id}" data-j="${j}">${st.done ? (ok ? "✅ " : on ? "❌ " : "") : on ? "☑️ " : "⬜ "}${esc(o)}</button>`; }).join("")}</div>
        <div class="actions">${st.done ? `<button class="sm" data-act="kReset" data-t="${t.id}">Recommencer</button>` : `<button class="primary" data-act="kOk" data-t="${t.id}" ${st.sel.length ? "" : "disabled"}>Vérifier</button>`}</div>` : ""}
      ${S.tip ? `<p class="ktip">💡 ${esc(S.tip)}</p>` : ""}${(() => { const dv = window.KINE_VIDEO && KINE_VIDEO(t.id); return dv ? `<p><a href="${dv}" target="_blank" rel="noopener">▶ Voir la vidéo du test (Physiotutors, en anglais)</a></p>` : ""; })()}<p class="small">Dessins faits d'après les photos des diapos ; textes repris de la fiche et des diapos citées.</p></section>`;
  }
  // ---------- Pages du cours qui parlent de ce test (images des diapos) ----------
  const PG = (d, p) => `oc-${d}-p${String(p).padStart(3, "0")}.webp`;
  function pagesCours(t) {
    const S = KS(t.id), seenP = new Set(), L = [];
    const add = (d, p) => { const k = d + ":" + p; if (d && p && !seenP.has(k) && (window.OIMG || {})[PG(d, p)]) { seenP.add(k); L.push([d, p]); } };
    (S && S.pages || []).forEach(([d, p]) => add(d, p));
    [].concat(t.src || []).forEach(k => { const s = O.src[k]; if (s) add(s.doc, s.p); });
    if (!L.length) return "";
    return `<section class="card"><h3>📑 Les pages du cours sur ce test (${L.length})</h3><p class="small">Touche une page pour l'ouvrir dans le cours complet.</p><div class="kpages">${L.map(([d, p]) => `<a href="#/ortho/doc/${d}/${p}" class="kpg"><img loading="lazy" src="${PG(d, p)}" alt="Page ${p}"><span>${esc(dT(d))} · p. ${p}</span></a>`).join("")}</div></section>`;
  }
  function cabinetListe() {
    const L = O.techniques.filter(t => KS(t.id));
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>🎨 Le cabinet du kiné</h2><p class="small">Les tests dessinés sous plusieurs angles, avec les repères de palpation, les résultats possibles et « Que conclus-tu ? ». Les autres tests arrivent au fur et à mesure.</p></section>
      <section class="card">${L.map(t => `<a class="mrow" href="#/ortho/t/${t.id}">🎨 ${esc(t.titre)} <span class="small">${zlab(t.zone)}</span><span class="go">›</span></a>`).join("") || "<p>Rien pour le moment.</p>"}</section>`;
  }
  // ---------- Chapitre seul (liens depuis la recherche et A → Z) ----------
  function chapitre(c) {
    return `${back("#/ortho/cours/" + c.zone, "Cours")}<section class="card"><h2>${esc(c.titre)}</h2><p class="small">${zlab(c.zone)}</p>${stBadge("c:" + c.id)}</section><section class="card"><div class="mtxt">${c.html}</div>${srcList(c.src)}${stPick("c:" + c.id)}<div class="actions"><button class="sm" data-act="orQ" data-c="${c.id}" data-pool="all">✅ QCM de ce chapitre (${O.qcm.filter(q => q.chap === c.id).length})</button></div></section>`;
  }
  // ---------- De A à Z ----------
  function az() {
    const L = [...O.pathos.map(p => ({ t: p.titre, h: "#/ortho/p/" + p.id, i: "🩻", z: p.zone })), ...O.techniques.map(t => ({ t: t.titre, h: "#/ortho/t/" + t.id, i: "🤲", z: t.zone })), ...O.chapitres.map(c => ({ t: c.titre, h: "#/ortho/ch/" + c.id, i: "📖", z: c.zone }))].sort((a, b) => a.t.localeCompare(b.t, "fr"));
    const by = {}; L.forEach(x => { const l = x.t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").charAt(0).toUpperCase(); (by[l] ||= []).push(x); });
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>🔤 De A à Z</h2><p class="small">🩻 fiche pathologie · 🤲 technique ou test · 📖 chapitre de cours</p><div class="chips">${Object.keys(by).map(l => `<a class="btn sm" href="javascript:void 0" data-act="orJump" data-l="${l}">${l}</a>`).join("")}</div></section>
      ${Object.entries(by).map(([l, X]) => `<section class="card" id="az-${l}"><h3>${l}</h3>${X.map(x => `<a class="mrow" href="${x.h}">${x.i} ${esc(x.t)} <span class="small">${zlab(x.z)}</span><span class="go">›</span></a>`).join("")}</section>`).join("")}`;
  }
  // ---------- Recherche plein texte ----------
  let QS = "";
  const plain = h => String(h || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ");
  const fold = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  let IDX = null;
  const dT = d => ((window.ORTHOCOURS && ORTHOCOURS.docs[d]) || {}).t || "Cours";
  const idxN = () => [O.chapitres, O.pathos, O.techniques, O.questions, O.annales, O.cas, window.ORTHOSEARCH || []].map(L => L.length).join() + "|" + Object.keys(window.MSPDOCHTML || {}).join();
  const idx = () => IDX && IDX.n === idxN() ? IDX.L : (IDX = { n: idxN(), L: [
    ...O.chapitres.map(c => ({ i: "📖", t: c.titre, h: "#/ortho/ch/" + c.id, x: plain(c.html) })),
    ...O.pathos.map(p => ({ i: "🩻", t: p.titre, h: "#/ortho/p/" + p.id, x: plain([p.court, ...(p.resume || []), ...p.sections.map(s => s.titre + " " + s.html)].join(" ")) })),
    ...O.techniques.map(t => ({ i: "🤲", t: t.titre, h: "#/ortho/t/" + t.id, x: plain(t.html) })),
    ...O.questions.map(q => ({ i: "🎤", t: q.q, h: "#/ortho/questions/" + q.zone, x: plain(q.r) })),
    ...O.annales.map(q => ({ i: "🗂️", t: q.q, h: "#/ortho/annales/" + q.zone, x: plain(q.r) })),
    ...O.cas.map(c => ({ i: "🩺", t: c.titre, h: "#/ortho/cas/" + c.id, x: plain(c.enonce + " " + c.questions.map(k => k.q + " " + k.r).join(" ")) })),
    ...(window.ORTHOSEARCH || []).map(([d, p, x]) => ({ i: "📄", t: dT(d) + " – page " + p, h: "#/ortho/doc/" + d + "/" + p, x: String(x) })),
    ...Object.entries(window.MSPDOCHTML || {}).flatMap(([d, H]) => secs(H).map((s, k) => ({ i: "📝", t: dT(d) + (s.h ? " – " + s.h : ""), h: "#/ortho/doc/" + d + "/s" + k, x: plain(s.html) })))
  ].map(e => Object.assign(e, { f: fold(e.t + " " + e.x) })) }).L;
  // Documents Word : découpés en sections (un titre = une section) pour la recherche et les liens directs
  function secs(H) { const P = String(H).split(/(?=<h[1-4][ >])/); return P.map(html => { const m = html.match(/^<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/); return { h: m ? plain(m[1]).trim().slice(0, 90) : "", html }; }); }
  const DOCS_HTML = ["0933ee895a", "528d581a5d", "6726f1aeaf", "8721dbf05d"];
  let docsAll = null;
  const loadDocs = () => docsAll || (docsAll = Promise.all(DOCS_HTML.map(id => loadPack("oc-" + id + "-doc").catch(() => null))).then(() => { IDX = null; if (/^#\/ortho\/cherche/.test(location.hash)) render(); }));
  function cherche() {
    loadDocs();
    const w = fold(QS.trim()).split(/\s+/).filter(x => x.length > 1);
    const R = w.length ? idx().filter(e => w.every(x => e.f.includes(x))).slice(0, 80) : [];
    const snip = e => { const f = fold(e.x), k = f.indexOf(w[0]); if (k < 0) return ""; const a = Math.max(0, k - 60); return "…" + esc(e.x.slice(a, a + 180)) + "…"; };
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>🔎 Rechercher dans le cours ortho</h2><input id="orQs" type="search" placeholder="ex. Lasègue, FABER, nutation…" value="${esc(QS)}" style="width:100%" autocomplete="off"><p class="small">${w.length ? R.length + (R.length === 80 ? "+ résultats (affine)" : " résultat(s)") : "Tous les mots doivent être présents ; accents ignorés."}</p></section>
      ${R.length ? `<section class="card">${R.map(e => `<a class="mrow" href="${e.h}"><span>${e.i} <b>${esc(e.t)}</b><br><span class="small">${snip(e)}</span></span><span class="go">›</span></a>`).join("")}</section>` : ""}`;
  }
  document.addEventListener("input", e => { if (e.target && e.target.id === "orQs") { QS = e.target.value; clearTimeout(cherche.t); cherche.t = setTimeout(() => { render(); const el = document.getElementById("orQs"); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 250); } });
  // ---------- Filtre « un seul cours » pour les QCM ----------
  let COURS = load("kineortho-cours-v1", "") || "";
  const qDoc = q => { const s = O.src[q.src] || {}; return s.d26 ? "d26-" + s.d26 : s.doc || (String(q.id).startsWith("plus-") ? "atlas" : "autre"); };
  const docLab = d => d.startsWith("d26-") ? "Desmet 26-27 (nouveaux QCM) : " + ((Object.values(O.src).find(s => s.d26 === d.slice(4)) || {}).lab || d) : d === "atlas" ? "Atlas des pathologies (tous tes cours)" : d === "autre" ? "Autres sources" : ((Object.values(O.src).find(s => s.doc === d) || {}).t || d).replace(/\s+–\s+(p\.\s*\d+|Avant-propos.*)$/, "");
  const coursChips = () => { const C = {}; FULL.qcm.forEach(q => { const d = qDoc(q); C[d] = (C[d] || 0) + 1; });
    return `<p class="small"><b>Ne m'interroger que sur un cours :</b></p><div class="chips">${[["", "Tous les cours", FULL.qcm.length], ...Object.entries(C).sort((a, b) => docLab(a[0]).localeCompare(docLab(b[0]), "fr")).map(([d, n]) => [d, docLab(d), n])].map(([d, l, n]) => `<button class="chip ${COURS === d ? "on primary" : ""}" data-act="orCours" data-v="${esc(d)}">${esc(l)} (${n})</button>`).join(" ")}</div>`; };
  // ---------- QCM signalés (erreurs possibles) ----------
  const SIGO = load("kineortho-signal-v1", {}) || {};
  function sigView() {
    const L = Object.entries(SIGO).sort((a, b) => b[1].t - a[1].t);
    const out = L.map(([id, x]) => `QCM ${id}\nQuestion : ${x.q}\nRéponse donnée comme juste : ${x.a.join(" / ")}\nAutres choix : ${x.d.join(" / ")}${x.src ? "\nSource : " + x.src : ""}${x.note ? "\nMa remarque : " + x.note : ""}`).join("\n\n");
    return `${back("#/ortho/qcm", "QCM")}<section class="card"><h2>🚩 QCM signalés (${L.length})</h2><p class="small">Ils ne te sont plus proposés tant qu'ils sont signalés. Copie la liste et envoie-la pour qu'ils soient corrigés.</p><div class="actions"><button data-act="orSigCopy">📋 Copier la liste</button></div><textarea id="sigtxt" readonly style="width:100%;min-height:160px">${esc(out)}</textarea></section>
      ${L.map(([id, x]) => `<section class="card"><p><b>${esc(x.q)}</b></p><p class="small">✔ ${esc(x.a.join(" / "))}${x.note ? "<br>📝 " + esc(x.note) : ""}</p><div class="actions"><button class="sm" data-act="orSigDel" data-id="${esc(id)}">Retirer le signalement</button></div></section>`).join("")}`;
  }
  // ---------- Cours final de Mme Desmet : 2026-27 + 2024-25 + synthèse, à la suite, avec la provenance ----------
  const DSL = {};
  const dsLoad = f => DSL[f] || (DSL[f] = new Promise((ok, ko) => { const s = document.createElement("script"); s.src = f; s.onload = ok; s.onerror = () => { delete DSL[f]; ko(); }; document.head.appendChild(s); }));
  function finalView(id) {
    if (!window.DSMF) { dsLoad("desmet-final.js").then(render, () => {}); return `<section class="card">⏳ Chargement…</section>`; }
    if (!id) return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>📚 Cours final de Mme Desmet</h2><p class="small">Pour chaque cours : les diapos 2026-27 (les plus récentes), avec, sous chaque groupe de diapos, la page de la synthèse qui en parle, puis les diapos de 2024-25. Chaque page indique sa provenance. En lombalgie, chaque diapo 2026-27 est suivie de la diapo 2024-25 qui lui correspond, pour comparer d'un coup d'œil.</p></section>${DSMF.map(c => `<a class="card mtile" href="#/ortho/final/${c.id}"><span>📚</span><b>${esc(c.titre)}</b><span class="small">${c.blocs.map(b => esc(b.lab.split(" · ")[0])).filter((x, i, L) => L.indexOf(x) === i).join(" + ")}</span></a>`).join("")}`;
    const c = DSMF.find(x => x.id === id); if (!c) return `<div class="card">Cours introuvable.</div>`;
    if (need()) return `<section class="card">⏳ Chargement…</section>`;
    const packs = [...c.blocs.flatMap(b => [b.pack, b.twin]).filter(Boolean), "syn1", "syn2"].map(k => `desmet-img-${k}.js`);
    if (packs.some(f => !DSL[f] || !DSL[f].done)) { Promise.all(packs.map(f => dsLoad(f).then(() => { DSL[f].done = 1; }))).then(render, () => { DSL.err = 1; render(); }); if (!DSL.err) return `<section class="card">⏳ Chargement des diapos…</section>`; }
    const I = window.DSMI || {}, oc = (d, p) => `oc-${d}-p${String(p).padStart(3, "0")}.webp`;
    const fig = (src, cap, cls) => `<figure class="mfig ${cls || ""}"><img loading="lazy" src="${src}" alt="${esc(cap)}"><figcaption>${cap}</figcaption></figure>`;
    const used = new Set(); let h = `${back("#/ortho/final", "Cours final")}<section class="card"><h2>📚 ${esc(c.titre)}</h2><p class="small">🟣 = 2026-27 · 🟠 = 2024-25 · 📝 = synthèse. Touche une diapo 2024-25 pour l'ouvrir dans son cours.</p></section>`;
    for (const b of c.blocs) {
      if (b.k === "n") { h += `<details class="card fold" open><summary>🟣 ${esc(b.lab)} (${b.n} diapos)</summary>`;
        for (let i = 1; i <= b.n; i++) { const k = `${b.pack}-p${String(i).padStart(3, "0")}`; h += fig(I[k] || "", `🟣 ${esc(b.lab)} · diapo ${i}`);
          if (b.twin && I[`${b.twin}-p${String(i).padStart(3, "0")}`]) h += `<details class="sub"><summary>✏️ ${esc(b.twinLab)} · diapo ${i}</summary>${fig(I[`${b.twin}-p${String(i).padStart(3, "0")}`], esc(b.twinLab) + " · diapo " + i)}</details>`;
          const sp = b.syn && b.syn[i - 1]; if (sp && (i === b.n || b.syn[i] !== sp)) { let a0 = i; while (a0 > 1 && b.syn[a0 - 2] === sp) a0--; h += fig(I[`syn-p${String(sp).padStart(3, "0")}`] || "", `📝 Synthèse de kiné orthopédique Desmet · page ${sp} · correspond ${a0 === i ? "à la diapo " + i : `aux diapos ${a0} à ${i}`}`, "syn"); }
          const j = b.align && b.align[i - 1]; if (j) { used.add(b.alignDoc + ":" + j); h += `<a href="#/ortho/doc/${b.alignDoc}/${j}">${fig(oc(b.alignDoc, j), `🟠 même diapo en 2024-25 · page ${j}`, "old")}</a>`; } }
        h += `</details>`; }
      else if (b.k === "o") { const D = (window.ORTHOCOURS && ORTHOCOURS.docs || {})[b.doc] || {}, n = D.n || 0, rest = Array.from({ length: n }, (_, i) => i + 1).filter(p => !used.has(b.doc + ":" + p));
        h += `<details class="card fold" ${used.size ? "" : "open"}><summary>🟠 ${esc(b.lab)} (${used.size ? `${rest.length} diapos sans équivalent 2026-27` : n + " diapos"})</summary>${used.size ? `<p class="small">Les autres diapos 2024-25 sont déjà affichées sous leur équivalent 2026-27.</p>` : ""}${rest.map(p => `<a href="#/ortho/doc/${b.doc}/${p}">${fig(oc(b.doc, p), `🟠 ${esc(b.lab)} · page ${p}`, "old")}</a>`).join("")}</details>`; }
      else if (b.k === "si" && b.rest.length) h += `<details class="card fold"><summary>📝 ${esc(b.lab)} : ${b.rest.length} autres pages sur ce cours</summary><p class="small">Pages de la synthèse qui parlent de ce cours sans correspondre à une diapo précise (${b.used} autres pages sont déjà placées sous leurs diapos).</p>${b.rest.map(p => fig(I[`syn-p${String(p).padStart(3, "0")}`] || "", `📝 Synthèse · page ${p}`, "syn")).join("")}</details>`;
      else if (b.k === "s" && b.pages.length) h += `<details class="card fold"><summary>📝 ${esc(b.lab)} : ${b.pages.length} pages qui en parlent</summary>${b.pages.map(([p, t]) => `<div class="mtxt"><p class="small"><b>📝 Synthèse · page ${p}</b></p><p>${esc(t)}</p></div>`).join("")}</details>`;
    }
    return h;
  }

  // ---------- Garderie de l'appli ortho : un enfant par pathologie de l'appli, qui grandit avec ta maîtrise ----------
  const KN = ["Léa","Hugo","Inès","Noé","Jade","Malo","Zoé","Éli","Lina","Sacha","Rose","Timéo","Alba","Nino","Iris","Gabin","Mia","Liam","Nina","Tom","Elsa","Raphaël","Lou","Adam","Romy","Jules","Ava","Léon","Chloé","Marius","Anna","Paul","Margaux","Côme","Lisa","Basile","Emma","Oscar","Clara","Victor","Louise","Arthur","Alice","Hector","Camille","Sasha","Maé","Robin"];
  const hsh = t => { let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const KLAB = ["6 mois", "9 mois", "2 ans", "4 ans", "6 ans", "9 ans", "Diplômé·e"], KTO = ["", "🏻", "🏼", "🏽", "🏾", "🏿"];
  const KEM = g => ["👶", "👶", "🧒", "🧒", ["👧", "👦", "🧒"][g], ["👧", "👦", "🧒"][g], ["👩‍🎓", "👨‍🎓", "🧑‍🎓"][g]];
  // Étapes : 6 mois (fiche ouverte ou 1 bonne réponse) · 9 mois (25 % de ses QCM réussis) · 2 ans (50 %) · 4 ans (100 % réussis au moins 1 fois)
  // · 6 ans (100 % réussis 2 fois) · 9 ans (100 % réussis 3 fois) · diplômé (100 % réussis 4 fois, et juste la dernière fois)
  function kidOfP(p) {
    const h = hsh(p.id), Q = FULL.qcm.filter(q => q.patho === p.id), st = stOf("p:" + p.id), R = Q.map(q => ORTP["q:" + q.id] || { ok: 0, r: 0 }), n = Q.length || 1;
    const fr = k => R.filter(r => (r.ok || 0) >= k).length / n, ok = R.filter(r => r.ok).length;
    let stage = -1;
    if (st >= 1 || ok) stage = 0;
    if (Q.length) { if (fr(1) >= .25) stage = 1; if (fr(1) >= .5) stage = 2; if (fr(1) === 1) stage = 3; if (fr(2) === 1) stage = 4; if (fr(3) === 1) stage = 5; if (fr(4) === 1 && R.every(r => r.r)) stage = 6; }
    const g = h % 3, e = stage < 0 ? "🥚" : KEM(g)[stage].replace(/^(\p{Extended_Pictographic})/u, "$1" + KTO[(h >>> 3) % 6]);
    const nxt = stage < 0 ? "ouvre sa fiche ou réussis une de ses questions" : stage === 0 ? `réussis ${Math.ceil(.25 * n)} de ses ${n} questions` : stage === 1 ? `réussis la moitié de ses ${n} questions` : stage === 2 ? `réussis toutes ses ${n} questions au moins une fois` : stage < 6 ? `réussis chacune de ses ${n} questions ${stage - 1} fois` : "";
    const a = window.GARDERIE_ART_OK && kidArt(p);
    return { name: a ? a.name : KN[h % KN.length], ico: a && a.patho.ico || "", e, stage, ok, nq: Q.length, st, pct: fr(1) + fr(2) + fr(3) + fr(4), nxt };
  }
  // Dessins des enfants (copiés de l'appli pathologies), chargés à la demande
  const KCSS = `<style>.pscene{position:relative;border-radius:18px;overflow:hidden;aspect-ratio:16/10;max-height:440px;margin:6px 0 10px;background:#eef3ff}.pscene .pdecor{position:absolute;inset:0;width:100%;height:100%}.pscene .pkid{position:absolute;left:28%;bottom:3%;height:72%;transform:translateX(-50%);display:flex;align-items:flex-end}.pscene .pkid svg{height:100%;width:auto}.pscene .pegg{position:absolute;left:28%;bottom:8%;transform:translateX(-50%);font-size:64px}.pscene .pgrad{position:absolute;left:44%;top:8%;font-size:40px}.kmini{display:block;height:96px}.kmini svg{height:96px;width:auto}</style>`;
  const artOk = () => { if (window.GARDERIE_ART_OK) return true; if (!DSL.artTry) { DSL.artTry = 1; dsLoad("garderie-art.js").then(render, () => {}); } return false; };
  const kidArt = p => { const A = window.ANIMALS_ART; return A && A.PATHO_BY ? A.PATHO_BY[p.id.startsWith("at-") ? "atlas:" + p.id.slice(3) : "ortho:" + p.id] : null; };
  const kidSvg = (p, k, big) => { const a = artOk() && kidArt(p);
    if (!a) return big ? "" : `<span style="font-size:44px;line-height:96px">${k.e}</span>`;
    if (big) return `<div class="pscene">${window.ANIMALS_ART.PATHO_DECOR(a.patho.decor)}${k.stage < 0 ? `<div class="pegg">🥚</div>` : `<div class="pkid">${window.ANIMALS_ART.renderSvg(a, "x", { stg: Math.min(k.stage, 5) })}</div>`}${k.stage === 6 ? `<div class="pgrad">🎓</div>` : ""}</div>`;
    return k.stage < 0 ? `<span style="font-size:44px;line-height:96px">🥚</span>` : `<span class="kmini">${window.ANIMALS_ART.renderSvg(a, "x", { stg: Math.min(k.stage, 5) })}</span>${k.stage === 6 ? "🎓" : ""}`; };
  function garderie(z) {
    const P = FULL.pathos.filter(p => !z || p.zone === z).map(p => [p, kidOfP(p)]).sort((a, b) => b[1].stage - a[1].stage || b[1].pct - a[1].pct || a[0].titre.localeCompare(b[0].titre, "fr"));
    const n = s => P.filter(([, k]) => k.stage === s).length, won = P.filter(([, k]) => k.stage >= 0).length;
    const how = "Chaque pathologie de l'appli a son enfant. Il éclot dès que tu ouvres sa fiche ou que tu réussis une de ses questions (6 mois), puis il grandit : 9 mois (25 % de ses QCM réussis), 2 ans (50 %), 4 ans (toutes ses questions réussies au moins une fois), 6 ans (chacune réussie 2 fois), 9 ans (3 fois), diplômé·e (chacune réussie 4 fois, et juste la dernière fois). Les révisions espacées (révision du jour) le font grandir.";
    artOk(); return `${KCSS}${back("#/ortho", "Kiné ortho")}<section class="card"><h2>🧸 Garderie ortho</h2><p class="big">${won} / ${P.length} enfants</p><p><a class="btn primary" href="#/ortho/parc">🎠 Voir le parc</a></p><p class="small">${[6, 5, 4, 3, 2, 1, 0].map(i => `${KLAB[i]} : <b>${n(i)}</b>`).join(" · ")} · œufs : <b>${n(-1)}</b></p><p class="small">${how}</p>
      <div class="chips"><a class="chip ${!z ? "on primary" : ""}" href="#/ortho/garderie">Toutes</a>${FULL.zones.map(x => `<a class="chip ${z === x.id ? "on primary" : ""}" href="#/ortho/garderie/${x.id}">${x.ico} ${esc(x.nom)}</a>`).join("")}</div></section>
      <section class="card"><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px">${P.map(([p, k]) => `<a href="#/ortho/p/${p.id}" style="display:block;text-align:center;padding:8px 4px;border-radius:14px;text-decoration:none;color:inherit;background:rgba(127,127,127,.08);${k.stage < 0 ? "opacity:.55" : ""}"><div style="height:96px;display:flex;align-items:flex-end;justify-content:center">${kidSvg(p, k)}</div><b class="small">${k.stage < 0 ? "?" : esc(k.name)}</b><div class="small" style="font-size:11px;line-height:1.2">${esc(p.court && p.court.length < 40 ? p.court : p.titre.replace(/\s*\(.*$/, ""))}</div><div class="small" style="font-size:10px">${k.stage < 0 ? "œuf" : KLAB[k.stage]}${k.nq ? ` · ${k.ok}/${k.nq}` : ""}</div></a>`).join("")}</div></section>`;
  }
  const kidLine = p => { const k = kidOfP(p); return `${KCSS}${kidSvg(p, k, true)}<p class="small" style="margin:8px 0">${k.ico} ${k.stage < 0 ? "Un œuf t'attend dans ta <a href=\"#/ortho/garderie\">garderie ortho</a> : " + k.nxt + " pour le faire éclore." : `<b>${esc(k.name)}</b> (${KLAB[k.stage]}) est l'enfant de cette pathologie dans ta <a href="#/ortho/garderie">garderie ortho</a>.${k.nxt ? ` Pour qu'il grandisse : ${k.nxt}.` : " 🎉"}`}</p>`; };

  // ---------- Le parc de la garderie ortho : les enfants nés s'y promènent, les jeux gagnés y sont installés ----------
  const parcOk = () => { if (window.PARC && window.PARC.rewardOrder) return true; if (!DSL.parcTry) { DSL.parcTry = 1; dsLoad("parc-art.js").then(render, () => {}); } return false; };
  const PCSS = `<style>.parc{position:relative;height:68vh;min-height:380px;border-radius:18px;overflow:hidden;margin:4px 0 10px}.parc .pit,.parc .pkd{position:absolute;transform:translate(-50%,-100%)}.parc .pit svg{width:100%;height:auto;display:block}.parc .pkd svg{height:100%;width:auto;display:block}.parc .pkd{display:block;animation:pwalk var(--d) ease-in-out infinite alternate}.parc .pkd>span{display:block;height:100%;animation:pbob .5s ease-in-out infinite alternate}.parc .pkd.hop>span{animation:phop .7s ease-in-out infinite alternate}@keyframes pwalk{from{margin-left:0}to{margin-left:var(--dx)}}@keyframes pbob{from{transform:translateY(0)}to{transform:translateY(-3px)}}@keyframes phop{from{transform:translateY(0)}to{transform:translateY(-14%)}}.parc .pnm{position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);font-size:10px;font-weight:800;white-space:nowrap;background:#ffffffcc;border-radius:8px;padding:0 4px;color:#3a3550}</style>`;
  let PE = null, STG = {};
  const parcEng = () => { if (PE) return PE; if (!(artOk() & parcOk())) return null; if (!window.ORTHO_PARK_INIT) { if (!DSL.motTry) { DSL.motTry = 1; dsLoad("parc-moteur.js").then(render, () => {}); } return null; }
    const BY = {}, P2A = {}; FULL.pathos.forEach(p => { const a = kidArt(p); if (a) { BY[a.id] = a; P2A[p.id] = a.id; } });
    const stg = () => { STG = {}; FULL.pathos.forEach(p => { const k = kidOfP(p); if (P2A[p.id]) STG[P2A[p.id]] = k.stage; }); };
    stg();
    PE = window.ORTHO_PARK_INIT({ load, save, esc, toast, render, plural, ANIMAL_BY_ID: BY,
      stgOf: id => Math.max(0, Math.min(5, STG[id] ?? 0)), stageName: (id, st) => KLAB[STG[id]] || KLAB[st] || "",
      petSvg: (a, cls) => window.ANIMALS_ART.renderSvg(a, cls || "x", { stg: Math.max(0, Math.min(5, STG[a.id] ?? 0)) }),
      kids: () => { stg(); return Object.keys(STG).filter(id => STG[id] >= 0); },
      xp: () => (window.SHARED ? SHARED.get("ortho").bonnes : 0) * 10,
      wonGames: () => FULL.pathos.filter(p => CAD[p.id] && cadDone(CAD[p.id])).map(p => [p.id, CAD[p.id].it]) });
    Object.assign(ACT, PE.ACT); return PE; };
  function parcView() {
    const E = parcEng(), head = `${back("#/ortho/garderie", "Garderie ortho")}<section class="card"><h2>🎠 Le parc de la garderie</h2><p class="small">Tes enfants nés s'y promènent et jouent avec ce que tu installes. Chaque pathologie parfaitement sue (toutes ses questions justes à ta dernière réponse) t'offre son jeu, qui arrive dans ta réserve. Tu peux aussi acheter des aménagements avec tes XP : 10 XP par bonne réponse dans l'appli ortho. Touche 🔨 pour aménager.</p></section>`;
    if (!E) return head + `<section class="card">⏳ Chargement du parc…</section>`;
    E.refresh(); const g = E.gifts(); if (g.length) setTimeout(() => toast(`🎁 ${g.map(it => esc((window.PARC.byId[it] || {}).n || it)).join(", ")} : dans ta réserve, à poser dans le parc (🔨).`, "ok"), 400);
    setTimeout(() => { if (document.getElementById("park")) E.parkStart(); }, 0);
    return `<style>${E.CSS}</style>${head}<section class="card">${E.parkView()}</section>${E.parkShop()}`;
  }
  // ---------- QCM ----------
  let Q = null;
  function qcmMenu() {
    const pool = (L, k) => L.filter(q => k === "all" || qst(q.id) === k).length;
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>✅ QCM par zone</h2>${coursChips()}<p class="small"><a href="#/ortho/signal">🚩 QCM signalés (${Object.keys(SIGO).length})</a></p></section>
      ${[{ id: "", nom: "Tout le cours", ico: "🎲" }, ...ZONES].map(z => { const L = O.qcm.filter(q => !z.id || q.zone === z.id); return `<section class="card"><h3>${z.ico} ${esc(z.nom)}</h3>${bar(L)}<div class="pools">${[["ko", "Échecs"], ["todo", "Jamais faites"], ["ok", "Déjà eu bon"], ["all", "Tout"]].map(([k, l]) => `<button class="pool ${k === "all" ? "todo" : k}" data-act="orQ" data-z="${z.id}" data-pool="${k}" ${pool(L, k) ? "" : "disabled"}><span class="n">${pool(L, k)}</span><span class="t"><b>${l}</b></span><span class="go">›</span></button>`).join("")}</div></section>`; }).join("")}`;
  }
  function startQ(f, pool, label) {
    const L = O.qcm.filter(f).filter(q => !SIGO[q.id] && (!COURS || qDoc(q) === COURS)).filter(q => pool === "all" || qst(q.id) === pool);
    if (!L.length) return toast("Aucune question ici pour le moment.");
    Q = { ids: shuf(L.map(q => q.id)).slice(0, SET.len < 100 ? SET.len : 9999), pos: 0, ok: 0, ko: 0, xp: 0, won: [], label, back: location.hash || "#/ortho" };
    nextQ(); location.hash = "#/ortho/quiz"; render();
  }
  // Révision du jour : d'abord les questions ratées (les plus anciennes), puis des questions jamais faites
  function startRev() {
    const ko = O.qcm.filter(q => qst(q.id) === "ko").sort((a, b) => (ORTP["q:" + a.id].t || 0) - (ORTP["q:" + b.id].t || 0)), todo = shuf(O.qcm.filter(q => qst(q.id) === "todo"));
    const n = SET.len < 100 ? SET.len : 40, L = [...ko.slice(0, Math.ceil(n * .6)), ...todo].slice(0, n);
    if (L.length < n) L.push(...shuf(O.qcm.filter(q => !L.includes(q))).slice(0, n - L.length));
    if (!L.length) return toast("Aucune question ici pour le moment.");
    Q = { ids: shuf(L.map(q => q.id)), pos: 0, ok: 0, ko: 0, xp: 0, won: [], label: "Révision du jour", back: "#/ortho" }; nextQ(); location.hash = "#/ortho/quiz"; render();
  }
  function startExam() {
    Q = { ids: shuf(O.qcm.map(q => q.id)).slice(0, 40), pos: 0, ok: 0, ko: 0, xp: 0, won: [], label: "Examen blanc", back: "#/ortho", exam: true, rep: {} }; nextQ(); location.hash = "#/ortho/quiz"; render();
  }
  function examReview() {
    const L = Q.ids.map(id => [FULL.qcm.find(q => q.id === id), Q.rep[id]]).filter(([q, r]) => q && r && !r.good);
    return `<p>Note : <b>${Math.round(Q.ok / Math.max(1, Q.ids.length) * 20 * 10) / 10} / 20</b></p>${L.length ? `<h3>Corrections</h3>${L.map(([q, r]) => `<details class="fold sub"><summary>✗ ${esc(q.q)}</summary><p class="small">Ta réponse : ${r.sel.map(esc).join(" ; ") || "—"}</p><p><b>Réponse :</b> ${q.a.map(esc).join(" ; ")}</p>${q.expl ? `<p>${esc(q.expl)}</p>` : ""}${O.src[q.src] ? `<p class="small">📚 ${esc(O.src[q.src].t)}${O.src[q.src].doc ? ` · <a href="#/ortho/doc/${O.src[q.src].doc}${O.src[q.src].p ? "/" + O.src[q.src].p : ""}">voir le cours</a>` : ""}</p>` : ""}</details>`).join("")}` : "<p>Sans faute !</p>"}`;
  }
  const curQ = () => FULL.qcm.find(q => q.id === Q.ids[Q.pos]);
  function nextQ() { const q = curQ(); if (!q) return; Q.opts = shuf([...q.a, ...q.d]); Q.sel = []; Q.done = false; Q.dia = 0; }
  const diaKey = (q, n) => `${q.pack}-p${String(n).padStart(3, "0")}`;
  function diaHtml(q) {
    if (!Q.dia) return "";
    const I = window.DSMI || {};
    if (!q.dia.every(n => I[diaKey(q, n)])) return `<p class="small">${DSL.err ? "Diapos indisponibles hors connexion." : "⏳ Chargement des diapos…"}</p>`;
    return q.dia.map(n => `<figure class="dia"><img src="${I[diaKey(q, n)]}" alt="Diapo ${n}" style="width:100%;height:auto;border-radius:8px"><figcaption class="small">${esc(((O.src[q.src] || {}).lab) || "")} · diapo ${n}</figcaption></figure>`).join("");
  }
  function quiz() {
    if (!Q) return `<div class="card">Aucune série en cours. <a href="#/ortho">Retour</a></div>`;
    if (Q.pos >= Q.ids.length) return `<section class="card bilan"><h2>Série terminée</h2><p class="big">${Q.ok} / ${Q.ok + Q.ko} bonnes réponses</p>${Q.xp ? `<p class="big">✨ +${Q.xp} XP</p><p class="small">Tes bonnes réponses font grandir les enfants de ta <a href="#/ortho/garderie">garderie ortho</a>.</p>` : ""}${Q.exam ? examReview() : ""}${Q.won.length ? `<p>${Q.won.map(esc).join("<br>")}</p>` : ""}<div class="actions"><a class="btn primary" href="${Q.back}">Retour</a></div></section>`;
    const q = curQ(), libre = String(q.id).startsWith("d26m-"), multi = libre || q.a.length > 1, s = O.src[q.src];
    const cls = (o, j) => !Q.done ? (Q.sel.includes(j) ? "sel" : "") : q.a.includes(o) ? "good" : Q.sel.includes(j) ? "bad" : "";
    return `<section class="card quiz"><div class="qtop"><span class="tag">${zlab(q.zone)}${q.patho && PA(q.patho) ? " · " + esc(PA(q.patho).court || PA(q.patho).titre) : ""}</span><span class="small">${Q.exam ? "⏱️ Examen blanc · " : ""}${Q.pos + 1} / ${Q.ids.length}</span></div>
      <p class="qtext">${esc(q.q)}</p>${multi ? `<p class="multi-hint">${libre ? "Une ou plusieurs bonnes réponses : coche tout ce qui est juste" : "Plusieurs réponses possibles"}</p>` : ""}
      <div class="opts">${Q.opts.map((o, j) => `<button class="opt ${multi ? "multi" : ""} ${cls(o, j)}" data-act="orAns" data-j="${j}" ${Q.done ? "disabled" : ""}><span class="k">${String.fromCharCode(65 + j)}</span><span>${esc(o)}</span></button>`).join("")}</div>
      <div class="actions">${Q.done && q.dia ? `<button class="sm" data-act="orDia">🖼️ ${Q.dia ? "Masquer" : "Voir"} ${q.dia.length > 1 ? "les diapos " : "la diapo "}${q.dia.join(", ")}</button>` : ""}${Q.done && q.patho && PA(q.patho) ? `<a class="btn sm" href="#/ortho/p/${q.patho}">👶 Fiche + enfant</a>` : ""}<button class="sm" data-act="orSig">${SIGO[q.id] ? "🚩 Signalé (toucher pour retirer)" : "🚩 Signaler une erreur"}</button></div>
      ${Q.done && q.dia ? diaHtml(q) : ""}${multi && !Q.done ? `<div class="actions sticky"><button class="primary grow" data-act="orValid" ${Q.sel.length ? "" : "disabled"}>Valider (${Q.sel.length})</button></div>` : ""}
      ${Q.done ? `<div class="mfb ${Q.good ? "ok" : "ko"}"><b>${Q.good ? "Bonne réponse !" : "Pas tout à fait."}</b> Réponse : ${q.a.map(esc).join(" ; ")}${q.expl ? `<p>${esc(q.expl)}</p>` : ""}${s ? `<p class="small">📚 ${esc(s.t)}${s.doc ? ` · <a href="#/ortho/doc/${s.doc}${s.p ? "/" + s.p : ""}">voir le cours${s.p ? " p. " + s.p : ""}</a>` : ""}</p>` : ""}</div>
        <div class="actions sticky"><button class="primary grow" data-act="orNext">${Q.pos + 1 < Q.ids.length ? "Suivante" : "Terminer"}</button></div>` : ""}</section>`;
  }
  function answer() {
    const q = curQ(), sel = Q.sel.map(j => Q.opts[j]), good = Q.good = q.a.length === sel.length && q.a.every(x => sel.includes(x)); Q.done = true; if (Q.exam) Q.rep[q.id] = { good, sel };
    const was = q.patho && CAD[q.patho] ? cadDone(CAD[q.patho]) : true, k = "q:" + q.id, r = ORTP[k] || { n: 0, ok: 0 }; r.n++; r.ok += good ? 1 : 0; r.r = good ? 1 : 0; r.t = Date.now(); ORTP[k] = r; sv();
    if (good) { Q.ok++; Q.xp += 10; } else Q.ko++;
    if (window.SHARED) SHARED.record("ortho", good); if (window.KJ) KJ.qcm("ortho", Q.label || "ortho", Q.label || "QCM d'ortho", good); /* journal commun (planning) */ if (q.patho) cadToast(q.patho, was);
    if (Q.exam) { Q.pos++; if (Q.pos < Q.ids.length) nextQ(); render(); window.scrollTo(0, 0); return; }
    render();
  }
  // ---------- Questions d'examen ----------
  function questions(z, an) {
    const A = an ? O.annales : O.questions, base = an ? "#/ortho/annales" : "#/ortho/questions";
    const L = A.filter(q => !z || q.zone === z), st = id => ORTP["e:" + id];
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>${an ? "🗂️ Annales" : "🎤 Questions d'examen"}</h2><p class="small">${an ? "Questions d'anciens examens (document « Annales de kiné ortho »). Les réponses viennent du cours ; ce que le document ne précise pas est signalé." : "Réponds à voix haute, puis ouvre la réponse modèle et note-toi."}</p>${zchips(base, z, k => A.filter(q => !k || q.zone === k).length)}
      <p class="small">✔ ${L.filter(q => st(q.id) === 2).length} sues · ✗ ${L.filter(q => st(q.id) === 1).length} à revoir · ${L.filter(q => !st(q.id)).length} jamais faites</p></section>
      ${L.map(q => `<details class="card fold"><summary>${st(q.id) === 2 ? "✔" : st(q.id) === 1 ? "✗" : "○"} ${esc(q.q)}${q.annee ? ` <span class="small">(${esc(q.annee)})</span>` : ""}</summary><div class="mtxt">${q.r}</div>${pLinks(q)}${srcList(q.src)}<div class="actions"><button class="sm" data-act="orE" data-id="${q.id}" data-v="2">✔ Je savais</button><button class="sm" data-act="orE" data-id="${q.id}" data-v="1">✗ À revoir</button></div></details>`).join("")}`;
  }
  // ---------- Cas cliniques ----------
  function casList() { return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>🩺 Cas cliniques</h2></section>${ZONES.map(z => { const L = O.cas.filter(c => c.zone === z.id); return L.length ? `<section class="card"><h3>${z.ico} ${esc(z.nom)}</h3>${L.map(c => `<a class="mrow" href="#/ortho/cas/${c.id}">${esc(c.titre)} ${stBadge("k:" + c.id)}<span class="go">›</span></a>`).join("")}</section>` : ""; }).join("") || `<section class="card"><p>Aucun cas pour le moment.</p></section>`}`; }
  function casView(c) {
    seen("k:" + c.id);
    return `${back("#/ortho/cas", "Cas cliniques")}<section class="card"><h2>${esc(c.titre)}</h2><div class="mtxt">${c.enonce}</div>${pLinks(c)}${stPick("k:" + c.id)}</section>
      ${c.questions.map((x, i) => `<details class="card fold"><summary>${i + 1}. ${esc(x.q)}</summary><div class="mtxt">${x.r}</div></details>`).join("")}<section class="card">${srcList(c.src)}</section>`;
  }
  // ---------- Cours d'origine (ortho/cours) ----------
  const need = () => { if (window.ORTHOCOURS) return false; loadPack("ortho-cours-index").then(render).catch(() => { window.ORTHOCOURS = { docs: {} }; render(); }); return true; };
  function docs() {
    if (need()) return `<section class="card">⏳ Chargement…</section>`;
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>📚 Cours d'origine</h2></section>${profChips()}</section><section class="card" style="display:none"></section>${[...new Set(Object.values(ORTHOCOURS.docs).map(d => d.g || "Kiné ortho Desmet"))].filter(g => !PROF || g.includes(PROF)).map(g => `<section class="card"><h3>${esc(g)}</h3>${Object.entries(ORTHOCOURS.docs).filter(([, d]) => (d.g || "Kiné ortho Desmet") === g).map(([id, d]) => `<a class="mrow" href="#/ortho/doc/${id}">${d.type === "pdf" ? "📄" : d.type === "photos" ? "🖼️" : "📝"} ${esc(d.t)} <span class="small">${d.type === "pdf" ? d.n + " p." : d.type === "photos" ? d.files.length + " photos" : ""}</span><span class="go">›</span></a>`).join("")}</section>`).join("")}`;
  }
  function doc(id, page) {
    if (need()) return `<section class="card">⏳ Chargement…</section>`;
    const d = ORTHOCOURS.docs[id]; if (!d) return `<div class="card">Document introuvable.</div>`;
    const head = `<a class="mback" href="javascript:history.back()">‹ Retour</a><section class="card"><h2>${esc(d.t)}</h2></section>`;
    if (d.type === "pdf") { if (page) setTimeout(() => { const el = document.getElementById("pg" + page); if (el) el.scrollIntoView(); }, 80);
      return head + `<section class="card mdoc">${Array.from({ length: d.n }, (_, i) => `<figure class="mfig" id="pg${i + 1}"><img loading="lazy" src="oc-${id}-p${String(i + 1).padStart(3, "0")}.webp" alt="Page ${i + 1}"><figcaption>Page ${i + 1} / ${d.n}</figcaption></figure>`).join("")}</section>`; }
    if (d.type === "photos") return head + `<section class="card mdoc">${d.files.map((f, i) => `<figure class="mfig"><img loading="lazy" src="${esc(f)}" alt="Photo ${i + 1}"><figcaption>${esc(d.cap && d.cap[i] || "Photo " + (i + 1))}</figcaption></figure>`).join("")}</section>`;
    const H = (window.MSPDOCHTML || {})[id];
    if (H === undefined) { loadPack(`oc-${id}-doc`).then(render).catch(() => { (window.MSPDOCHTML ||= {})[id] = "<p>Document introuvable.</p>"; render(); }); return head + `<section class="card">⏳ Chargement…</section>`; }
    if (/^s\d+$/.test(String(page))) setTimeout(() => { const el = document.getElementById("sec" + String(page).slice(1)); if (el) el.scrollIntoView(); }, 80);
    return head + `<section class="card mdoc mtxt">${secs(H).map((s, k) => `<div id="sec${k}">${s.html}</div>`).join("")}</section>`;
  }
  const remarques = () => { const by = {}; O.remarques.forEach(r => (by[r.g] ||= []).push(r));
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>⚠️ Remarques</h2><p class="small">Incohérences entre les diapos, la synthèse et les réponses d'étudiants. En cas de doute : les diapos de Mme Desmet font foi, et vérifie avec elle.</p></section>${Object.entries(by).map(([g, L]) => `<section class="card"><h3>${esc(g)}</h3>${L.map(r => `<details class="fold sub"><summary>${esc(r.t)}</summary><p>${esc(r.txt)}</p>${r.s ? `<ul class="small">${srcLine(r.s)}</ul>` : ""}</details>`).join("")}</section>`).join("")}`; };

  // ---------- Routeur ----------
  function view(r) { const res = view0(r);
    if (["cours", "pathos", "techniques", "qcm", "questions", "annales", "cas", "remarques", "az", "cherche"].includes(r[0]) && !(r[0] === "cas" && r[1])) res.html = res.html.replace(/(<a class="mback"[^>]*>[^<]*<\/a>)/, `$1<section class="card oprofbar">${profChips()}</section>`);
    return res; }
  function view0(r) {
    applyProf(); zsync(); const [a, b, c] = r;
    if (!a) return { title: "Kiné ortho", html: home() };
    if (a === "cours") return { title: "Cours", html: cours(b || "") };
    if (a === "pathos") return { title: "Pathologies", html: pathos(b || "") };
    if (a === "techniques") return { title: "Techniques", html: techniques(b && b !== "-" ? b : "", c ? decodeURIComponent(c) : "") };
    if (a === "cabinet") return { title: "Cabinet du kiné", html: cabinetListe() };
    if (a === "t") { const t = FULL.techniques.find(x => x.id === b); if (t) return { title: "Technique", html: technique(t) }; }
    if (a === "ch") { const x = FULL.chapitres.find(k => k.id === b); if (x) return { title: "Cours", html: chapitre(x) }; }
    if (a === "annales") return { title: "Annales", html: questions(b || "", true) };
    if (a === "az") return { title: "De A à Z", html: az() };
    if (a === "cherche") return { title: "Rechercher", html: cherche() };
    if (a === "p" && PA(b)) return { title: PA(b).court || "Pathologie", html: patho(PA(b)) };
    if (a === "parc") return { title: "Parc de la garderie", html: parcView() };
    if (a === "garderie") return { title: "Garderie ortho", html: garderie(b || "") };
    if (a === "final") return { title: "Cours final Desmet", html: finalView(b) };
    if (a === "signal") return { title: "QCM signalés", html: sigView() };
    if (a === "qcm") return { title: "QCM", html: qcmMenu() };
    if (a === "quiz") return { title: "QCM ortho", html: quiz() };
    if (a === "questions") return { title: "Questions d'examen", html: questions(b || "") };
    if (a === "cas" && b) { const x = FULL.cas.find(k => k.id === b); if (x) return { title: "Cas", html: casView(x) }; }
    if (a === "cas") return { title: "Cas cliniques", html: casList() };
    if (a === "docs") return { title: "Cours d'origine", html: docs() };
    if (a === "doc") return { title: "Cours", html: doc(b, /^s\d+$/.test(c || "") ? c : +c || 0) };
    if (a === "remarques") return { title: "Remarques", html: remarques() };
    return { title: "Kiné ortho", html: home() };
  }
  Object.assign(ACT, {
    orQ: el => { const d = el.dataset; if (d.t) return startQ(q => q.tech === d.t, d.pool, "Technique"); if (d.p) return startQ(q => q.patho === d.p, d.pool, "Pathologie"); if (d.c) return startQ(q => q.chap === d.c, d.pool, "Chapitre"); startQ(q => !d.z || q.zone === d.z, d.pool || "all", d.z && ZN[d.z] ? ZN[d.z].nom : "Tout le cours"); },
    orProf: el => { PROF = el.dataset.v || ""; save("kineortho-prof-v1", PROF); applyProf(); zsync(); render(); },
    orRev: () => startRev(),
    orExam: () => startExam(),
    orJump: el => { const x = document.getElementById("az-" + el.dataset.l); if (x) x.scrollIntoView(); },
    orAns: el => { if (!Q || Q.done) return; const j = +el.dataset.j, q = curQ(); if (q.a.length > 1 || String(q.id).startsWith("d26m-")) { Q.sel = Q.sel.includes(j) ? Q.sel.filter(x => x !== j) : [...Q.sel, j]; render(); } else { Q.sel = [j]; answer(); } },
    orValid: () => { if (Q && !Q.done && Q.sel.length) answer(); },
    orSig: () => { const q = curQ(); if (!q) return; if (SIGO[q.id]) delete SIGO[q.id]; else { const n = window.prompt("Qu'est-ce qui te semble faux ? (facultatif)", ""); if (n === null) return; SIGO[q.id] = { q: q.q, a: q.a, d: q.d, src: (O.src[q.src] || {}).t || "", note: n, t: Date.now() }; } save("kineortho-signal-v1", SIGO); render(); },
    orCours: el => { COURS = el.dataset.v || ""; save("kineortho-cours-v1", COURS); render(); },
    orSigDel: el => { delete SIGO[el.dataset.id]; save("kineortho-signal-v1", SIGO); render(); },
    orSigCopy: el => { const t = document.getElementById("sigtxt"); t.select(); try { navigator.clipboard.writeText(t.value); } catch (e) { document.execCommand("copy"); } el.textContent = "✔ Liste copiée"; },
    orDia: () => { const q = curQ(); if (!q || !q.dia) return; Q.dia = Q.dia ? 0 : 1; if (Q.dia) dsLoad(`desmet-img-${q.pack}.js`).then(render, () => { DSL.err = 1; render(); }); render(); },
    orNext: () => { if (!Q) return; Q.pos++; if (Q.pos < Q.ids.length) nextQ(); render(); window.scrollTo(0, 0); },
    orSt: el => { ORTP["s:" + el.dataset.k] = +el.dataset.v; sv(); render(); },
    kSel: el => { const id = el.dataset.t, st = KQ[id] ||= { sel: [], done: false }; if (st.done) return; const j = +el.dataset.j; st.sel = st.sel.includes(j) ? st.sel.filter(x => x !== j) : [...st.sel, j]; render(); },
    kOk: el => { const st = KQ[el.dataset.t]; if (st && st.sel.length) { st.done = true; render(); } },
    kReset: el => { KQ[el.dataset.t] = { sel: [], done: false }; render(); },
    orE: el => { ORTP["e:" + el.dataset.id] = +el.dataset.v; sv(); render(); }
  });
  // un chapitre déplié = « lu »
  document.addEventListener("toggle", e => { const d = e.target; if (d.open && d.dataset && d.dataset.seen && stOf(d.dataset.seen) === 0) { ORTP["s:" + d.dataset.seen] = 1; sv(); } }, true);
  window.ORTHOV = { view };
})();
