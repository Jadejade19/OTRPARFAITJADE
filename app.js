"use strict";
// Appli « Kiné ortho » autonome : coquille (stockage, routeur, actions, images regroupées, lien avec l'appli d'anat).
// Le contenu est dans ortho-data.js (cours, fiches, QCM…), ortho.js (affichage), bilan.js (bilan pas à pas).

// ======================== Outils ========================
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const todayKey = (off = 0) => { const d = new Date(); d.setDate(d.getDate() + off); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const plural = (n, a, b) => `${n} ${n > 1 ? b || a + "s" : a}`;
function toast(html, kind = "") { document.querySelectorAll(".toast").forEach(x => x.remove()); const t = document.createElement("div"); t.className = "toast " + kind; t.setAttribute("role", "status"); t.innerHTML = html; document.body.appendChild(t); setTimeout(() => t.classList.add("out"), 2600); setTimeout(() => t.remove(), 3100); }

// ======================== Stockage ========================
// Même site que l'appli d'anat (jadejade19.github.io) : la progression ortho déjà faite dans l'appli d'anat est reprise ici (même clé).
// 13/12 : progression ortho séparée de l'appli d'anat (elle ne reçoit plus rien d'ici) ; reprise une fois de l'ancienne clé.
const K_ORTHO = "kineortho-ortp-v1"; let ORTP = load(K_ORTHO, null) || load("revanat-ortho-v1", {}) || {};
const K_SET = "kineortho-reglages-v1"; let SET = { len: 20, ...load(K_SET, {}) };
window.addEventListener("storage", e => { if (e.key === K_ORTHO) ORTP = load(K_ORTHO, {}); });

// ======================== Fichiers chargés à la demande ========================
const PACKS = {};
function loadPack(p) {
  return PACKS[p] || (PACKS[p] = new Promise((res, rej) => {
    const s = document.createElement("script"); s.src = p + ".js";
    s.onload = res; s.onerror = () => { delete PACKS[p]; rej(new Error(p + ".js introuvable")); };
    document.head.appendChild(s);
  }));
}

// ======================== Images regroupées (img-<cours>.bin) ========================
// Toutes les pages de cours, photos et images des documents sont rangées dans un fichier par cours (img-xxxx.bin) ;
// img-index.js dit où se trouve chaque image dans ce fichier. Ça évite des centaines de fichiers sur GitHub.
const BINS = {}, URLS = {};
const MIME = n => /\.webp$/.test(n) ? "image/webp" : /\.png$/.test(n) ? "image/png" : "image/jpeg";
const bin = id => BINS[id] || (BINS[id] = fetch("img-" + id + ".bin").then(r => { if (!r.ok) throw new Error("img-" + id + ".bin introuvable"); return r.blob(); }).catch(e => { delete BINS[id]; throw e; }));
function imgURL(name) {
  if (URLS[name]) return Promise.resolve(URLS[name]);
  const e = (window.OIMG || {})[name]; if (!e) return Promise.reject(new Error("image inconnue : " + name));
  return bin(e[0]).then(b => URLS[name] = URL.createObjectURL(new Blob([b.slice(e[1], e[1] + e[2])], { type: MIME(name) })));
}
function showImg(el) {
  const n = el.dataset.oc; if (!n || el.src) return;
  el.classList.add("ocwait");
  imgURL(n).then(u => { el.src = u; el.classList.remove("ocwait"); }).catch(err => { el.classList.remove("ocwait"); el.alt = navigator.onLine ? "Image indisponible (" + err.message + ")" : "Image indisponible hors ligne : ouvre ce cours une fois avec internet."; });
}
const IO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { IO.unobserve(e.target); showImg(e.target); } }), { rootMargin: "600px" }) : null;
function hydrateImgs(root = document) {
  root.querySelectorAll("img[data-oc]:not([src])").forEach(el => { if (el.closest("details:not([open])")) return; if (IO) IO.observe(el); else showImg(el); });
}
// les contenus écrivent src="oc-…" : on les redirige vers les fichiers regroupés
const ocFix = html => String(html).replace(/(<img\b[^>]*?)\ssrc="(oc-[^"]+)"/g, (m, a, n) => `${a} data-oc="${n}"`);

// ======================== Lien avec l'appli d'anat ========================
// Clé partagée « kine_shared_progress » : { ortho: { bonnes, total, parJour: { "AAAA-MM-JJ": { bonnes, total } }, maj }, msp: {…} }.
// L'appli d'anat la lit et transforme les nouvelles bonnes réponses en XP, croquettes, animaux et enfants (sans compter deux fois).
{ const o = load("kineortho-progress-v1", null), a = (load("kine_shared_progress", {}) || {}).ortho; if (!o && a) save("kineortho-progress-v1", { ortho: a }); }
const SHARED = window.SHARED = {
  K: "kineortho-progress-v1", // 13/12 : clé propre à l'appli ortho (l'appli d'anat lisait « kine_shared_progress »)
  record(app, good) {
    const S = load(this.K, {}) || {}, a = S[app] = { bonnes: 0, total: 0, parJour: {}, ...(S[app] || {}) }, d = todayKey();
    const j = a.parJour[d] = typeof a.parJour[d] === "object" && a.parJour[d] ? a.parJour[d] : { bonnes: 0, total: 0 }; a.total++; j.total++; if (good) { a.bonnes++; j.bonnes++; } a.maj = Date.now();
    save(this.K, S);
  },
  get(app) { const S = load(this.K, {}) || {}; return { bonnes: 0, total: 0, parJour: {}, ...(S[app] || {}) }; },
  pending(app) { const s = this.get(app), L = (load("revanat-liaison-v1", {}) || {})[app]; return Math.max(0, s.bonnes - (L && L.vu !== undefined ? L.vu : 0)); },
  day(app, d = todayKey()) { const v = this.get(app).parJour[d]; return v ? (typeof v === "object" ? v.bonnes || 0 : +v || 0) : 0; },
  streak(app) { let n = 0; for (let i = this.day(app) ? 0 : 1; this.day(app, todayKey(-i)); i++) n++; return n; },
  card() {
    const s = this.get("ortho"), today = this.day("ortho"), p = this.pending("ortho"), st = this.streak("ortho");
    return `<section class="card linkcard"><div class="lrow"><span>🦴 <b>${today}</b> bonne${today > 1 ? "s" : ""} réponse${today > 1 ? "s" : ""} aujourd'hui</span><span>🔥 ${plural(st, "jour")} d'affilée</span><span>✅ ${s.bonnes} au total</span></div>
      <p class="small">Chaque bonne réponse fait grandir les enfants de ta <a href="#/ortho/garderie">garderie ortho</a>, et chaque pathologie parfaitement sue installe un jeu dans <a href="#/ortho/parc">son parc</a>.</p></section>`;
  }
};
const ANAT_URL = "../ANATPARFAITJADE/";

// ======================== Routeur ========================
function route() { return (location.hash || "#/ortho").replace(/^#\/?/, "").split("/").map(x => { try { return decodeURIComponent(x); } catch { return x; } }); }
let LAST = "";
function render() {
  const r = route(), p0 = r[0] || "ortho", y = window.scrollY, same = LAST === location.hash; let title = "Kiné ortho", html = "";
  try {
    if (p0 === "bilan" && window.BILANV) { const v = BILANV.view(r.slice(1)); title = v.title; html = v.html; }
    else if (p0 === "reglages") { title = "Réglages"; html = viewSettings(); }
    else if (window.ORTHOV) { const v = ORTHOV.view(p0 === "ortho" ? r.slice(1) : []); title = v.title || "Kiné ortho"; html = v.html; }
    else html = `<div class="card">Les données n'ont pas pu être chargées : vérifie que ortho-data.js et ortho.js sont bien sur GitHub, à côté d'index.html.</div>`;
  } catch (e) { console.error(e); html = `<div class="card">Erreur : ${esc(e.message)} <a href="#/ortho">Accueil</a></div>`; }
  $("#app").innerHTML = ocFix(html); $("#title").textContent = title;
  const inQuiz = p0 === "ortho" && r[1] === "quiz"; document.body.classList.toggle("inquiz", inQuiz);
  const nav = p0 === "bilan" ? "bilan" : p0 === "reglages" ? "reglages" : r[1] === "qcm" || inQuiz ? "qcm" : r[1] === "docs" || r[1] === "doc" ? "docs" : r[1] === "cherche" ? "cherche" : "ortho";
  document.querySelectorAll(".bottom-nav a").forEach(a => a.classList.toggle("active", a.dataset.n === nav));
  hydrateImgs(); LAST = location.hash;
  if (!/^#\/ortho\/doc\//.test(location.hash)) window.scrollTo(0, same ? y : 0);
}

// ======================== Réglages ========================
function viewSettings() {
  const s = SHARED.get("ortho");
  return `<section class="card"><h2>⚙️ Réglages</h2>
    <label class="small">Questions par série : <b id="lenOut">${SET.len >= 100 ? "Toutes" : SET.len}</b></label>
    <input type="range" min="5" max="100" step="5" value="${SET.len}" data-set="len" style="width:100%"></section>
    <section class="card"><h3>📶 Sans internet</h3><p class="small">Le texte, les fiches et les QCM marchent hors ligne dès la première ouverture. Les pages de cours et les photos (environ 33 Mo) se gardent quand tu les ouvres ; tu peux aussi tout télécharger d'un coup (en Wi-Fi de préférence).</p>
    <div class="actions"><button class="primary" data-act="offAll">⬇️ Tout garder hors ligne</button></div><p class="small" id="offst"></p></section>
    <section class="card"><h3>🔗 Lien avec l'appli d'anat</h3><p class="small">${s.bonnes} bonnes réponses sur ${s.total} enregistrées. Elles sont transformées en XP, croquettes, animaux et enfants quand tu ouvres <a href="${ANAT_URL}">l'appli d'anat</a> (sur le même téléphone et le même navigateur).</p></section>
    <section class="card"><h3>💾 Sauvegarde</h3><p class="small">Ta progression ortho est sur ce téléphone. Exporte-la pour la garder ou la passer sur un autre appareil.</p>
    <div class="actions"><button data-act="exp">Exporter</button><button data-act="imp">Importer</button></div><input type="file" id="impFile" accept="application/json" hidden></section>`;
}
async function offAll() {
  const el = $("#offst"), ids = [...new Set(Object.values(window.OIMG || {}).map(e => e[0]))]; let n = 0;
  for (const id of ids) { if (el) el.textContent = `Téléchargement : ${n}/${ids.length} cours…`; try { await bin(id); n++; } catch {} }
  for (const id of ["0933ee895a", "528d581a5d", "6726f1aeaf", "8721dbf05d"]) await loadPack("oc-" + id + "-doc").catch(() => {});
  if ($("#offst")) $("#offst").textContent = n === ids.length ? "✔ Tout est disponible hors ligne." : `${n}/${ids.length} cours téléchargés : réessaie avec une meilleure connexion.`;
}

// ======================== Actions ========================
const ACT = {
  offAll: () => offAll(),
  exp: () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: "kine-ortho", version: 1, exportedAt: new Date().toISOString(), ortho: ORTP, bilans: load("kineortho-bilans-v1", []), shared: load(SHARED.K, {}) })], { type: "application/json" })); a.download = "kine-ortho-" + todayKey() + ".json"; document.body.appendChild(a); a.click(); a.remove(); },
  imp: () => $("#impFile").click()
};
document.addEventListener("click", e => {
  if (e.target.matches("img[data-oc][src], .mdoc img[src]")) { const z = document.createElement("div"); z.id = "zoom"; z.innerHTML = `<img src="${e.target.src}" alt="">`; z.addEventListener("click", () => z.remove()); document.body.appendChild(z); return; }
  const el = e.target.closest("[data-act]"); if (!el || !ACT[el.dataset.act] || el.disabled) return;
  e.preventDefault(); ACT[el.dataset.act](el);
});
document.addEventListener("input", e => {
  if (e.target.dataset && e.target.dataset.set === "len") { SET.len = Number(e.target.value); save(K_SET, SET); const o = $("#lenOut"); if (o) o.textContent = SET.len >= 100 ? "Toutes" : SET.len; }
});
document.addEventListener("change", async e => {
  if (e.target.id !== "impFile") return; const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try { const d = JSON.parse(await f.text()); if (!d || d.app !== "kine-ortho" || !d.ortho) throw new Error("ce n'est pas un export de Kiné ortho");
    if (!confirm("Remplacer ta progression ortho par celle de ce fichier ?")) return;
    save(K_ORTHO, d.ortho); if (d.bilans) save("kineortho-bilans-v1", d.bilans); location.reload();
  } catch (err) { toast("Import impossible : " + esc(err.message)); }
});
document.addEventListener("toggle", e => { if (e.target.open) hydrateImgs(e.target); }, true);
document.addEventListener("keydown", e => { if (e.key === "Escape") $("#zoom")?.remove(); });
window.addEventListener("hashchange", render);
window.addEventListener("load", () => { render(); });
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch {}
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

// Journal commun (planning) : temps passé sur les cours, chapitres, pathologies, techniques et documents.
if (window.KJ) KJ.track("ortho", h => { const m = /^#\/ortho\/(ch|final|p|t|doc|cas|questions|annales)\/([^/?]+)/.exec(h); return m ? { g: m[1] + "/" + decodeURIComponent(m[2]) } : null; });
