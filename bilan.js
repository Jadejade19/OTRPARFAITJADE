"use strict";
// « Bilan pas à pas » : examen d'un patient hanche ou sacro-iliaque, dans l'ordre du cours de M. Papalia.
// Chaque étape affiche le passage du cours et les fiches techniques correspondantes ; chaque règle d'interprétation
// de la synthèse cite sa diapo (TM Hanche.pdf = 2359c18c94, TM sacro-iliaque.pdf = 333dc6e14e). Rien n'est ajouté au cours.
(function () {
  const O = window.ORTHO, K = "kineortho-bilans-v1", H = "2359c18c94", SI = "333dc6e14e";
  let B = load(K, []); const sv = () => save(K, B);
  window.addEventListener("storage", e => { if (e.key === K) B = load(K, []); });
  const CH = id => O.chapitres.find(c => c.id === id), TE = id => O.techniques.find(t => t.id === id), PA = id => O.pathos.find(p => p.id === id);
  const dia = (doc, p) => `<a class="dia" href="#/ortho/doc/${doc}/${p}">diapo p. ${p}</a>`;
  const PN = [["p", "＋ Positif"], ["n", "− Négatif"]], GDN = [["g", "Gauche"], ["d", "Droite"], ["n", "Négatif"]];

  // ---------- Déroulé des examens (ordre et contenu = cours) ----------
  const EX = {
    hanche: {
      nom: "Hanche", ico: "🦵", doc: H,
      intro: `L'examen clinique de la hanche suit 5 étapes : observation, palpation, mobilités articulaires, testing manuel, examen musculo-tendineux (${dia(H, 31)}), après l'anamnèse (${dia(H, 6)}).`,
      etapes: [
        { id: "anam", titre: "1. Anamnèse et origine des plaintes", ch: ["hanche-ch-anamnese"], items: [
          { id: "loc", label: "Où est la douleur ? (plusieurs choix possibles)", multi: true, opts: [["aine", "Aine"], ["antcuisse", "Face antérieure de la cuisse (jusqu'au genou)"], ["troch", "Trochanter"], ["fesse", "Fesse"], ["posttroch", "Face postérieure du grand trochanter"], ["sousgenou", "Irradiation sous le genou"], ["crete", "Crête iliaque"]] },
          { id: "signeC", label: "Le patient montre sa douleur avec la main en « C » (signe en C)", opts: [["p", "Oui"], ["n", "Non"]] },
          { id: "type", label: "Type de douleur", opts: [["meca", "Mécanique"], ["inflam", "Inflammatoire"], ["mixte", "Mixte"]] },
          { id: "assoc", label: "Symptômes associés : fièvre, perte de poids, rachialgies…", opts: [["p", "Oui"], ["n", "Non"]] },
          { id: "enfant", label: "Le patient est un enfant", opts: [["p", "Oui"], ["n", "Non"]] }] },
        { id: "obs", titre: "2. Observation : marche, boiteries, debout, sur la table", ch: ["hanche-ch-observation"], items: [
          { id: "accroup", label: "Accroupissement douloureux ou limité (conflit antérieur, déficit de flexion ?)", opts: PN },
          { id: "boiterie", label: "Boiterie observée", opts: [["aucune", "Aucune"], ["duchenne", "Duchenne de Boulogne (tronc penché du côté algique)"], ["trend", "Trendelenburg (bassin qui chute)"], ["steppage", "Steppage"], ["nonalg", "Non algique (flessum ?)"]] },
          { id: "trend", tech: "hanche-t-trendelenburg", opts: PN },
          { id: "ilmi", tech: "hanche-t-ilmi", label: "Test complémentaire d'inégalité de longueur : genoux à la même hauteur ?", opts: [["meme", "Même hauteur (origine tibiale)"], ["diff", "Hauteur différente"]] }] },
        { id: "palp", titre: "3. Palpation : localiser la douleur", ch: ["hanche-ch-palpation"], items: [
          { id: "zones", label: "Zones douloureuses à la palpation", multi: true, opts: [["aine", "Pli de l'aine"], ["eias", "EIAS"], ["suptroch", "Face supérieure du grand trochanter"], ["posttroch", "Face postérieure du grand trochanter"], ["gachette", "Zone gâchette"]] }] },
        { id: "mob", titre: "4. Mobilités articulaires (comparatif !) et bilan qualitatif", ch: ["hanche-ch-mobilites"], items: [
          { id: "flex", tech: "hanche-t-mob-flex", opts: [["ok", "Normale"], ["lim", "Limitée"], ["dl", "Douloureuse"]] },
          { id: "ext", tech: "hanche-t-mob-ext", opts: [["ok", "Normale"], ["lim", "Limitée"], ["dl", "Douloureuse"]] },
          { id: "abd", tech: "hanche-t-mob-abd", opts: [["ok", "Normale"], ["lim", "Limitée"], ["dl", "Douloureuse"]] },
          { id: "add", tech: "hanche-t-mob-add", opts: [["ok", "Normale"], ["lim", "Limitée"], ["dl", "Douloureuse"]] },
          { id: "re", tech: "hanche-t-mob-rot", label: "Rotation latérale (RE)", opts: [["ok", "Normale"], ["lim", "Limitée"], ["dl", "Douloureuse"]] },
          { id: "ri", tech: "hanche-t-mob-rot", label: "Rotation médiale (RI)", opts: [["ok", "Normale"], ["lim", "Limitée"], ["dl", "Douloureuse"]] },
          { id: "sfc", tech: "hanche-t-qualite", label: "Sensation de fin de course", opts: [["dur", "Arrêt dur"], ["ferme", "Ferme et élastique"], ["mou", "Mou"], ["dl", "Douleur"]] },
          { id: "beighton", tech: "hanche-t-beighton", label: "Score de Beighton", opts: [["bas", "0 à 2"], ["3", "3"], ["4", "4 ou plus"]] }] },
        { id: "red", titre: "5. Testing manuel : red flags et schéma capsulaire", ch: ["hanche-ch-redflags"], items: [
          { id: "clino", tech: "hanche-t-clino", opts: PN },
          { id: "logroll", tech: "hanche-t-logroll", opts: PN },
          { id: "flexcr", tech: "hanche-t-flexcroisee", opts: PN },
          { id: "appui", label: "Douleur à l'appui et limitation sur 2 ou 3 plans (≠ schéma capsulaire), surtout après un traumatisme", opts: PN }] },
        { id: "diff", titre: "6. Diagnostic différentiel et tests spécifiques", ch: ["hanche-ch-diffdiag", "hanche-ch-tableaux"], items: [
          { id: "cox", tech: "hanche-t-coxtest", opts: PN },
          { id: "faber", tech: "hanche-t-faber", opts: [["post", "D+ postérieure"], ["aine", "D+ à l'aine"], ["n", "Négatif"]] },
          { id: "fadir", tech: "hanche-t-fadir", opts: [["ant", "D+ antérieure (aine)"], ["post", "D+ postérieure"], ["n", "Négatif"]] },
          { id: "ober", tech: "hanche-t-ober", opts: [["hypo", "MI reste en abduction"], ["dl", "D+ à l'abaissement"], ["n", "Négatif"]] },
          { id: "noble", tech: "hanche-t-noble", opts: PN },
          { id: "rennes", tech: "hanche-t-rennes", opts: PN },
          { id: "thomas", tech: "hanche-t-thomas", opts: PN },
          { id: "thomasmod", tech: "hanche-t-thomasmod", opts: PN },
          { id: "hile", tech: "hanche-t-hilereese", opts: PN },
          { id: "musc", tech: "hanche-t-musc", label: "Testing musculaire contre résistance : faiblesse ou douleur", opts: PN },
          { id: "conflit", tech: "hanche-t-conflit", opts: PN },
          { id: "ressauts", tech: "hanche-t-ressauts", opts: PN }] }
      ],
      synth: synthHanche
    },
    si: {
      nom: "Sacro-iliaque", ico: "🦴", doc: SI,
      intro: `Plan de l'examen : provocation de la douleur, tests fonctionnels, repères anatomiques, palpation musculaire (${dia(SI, 48)}). On teste l'instabilité avant toute prise en charge de l'iliaque (${dia(SI, 96)}).`,
      etapes: [
        { id: "anam", titre: "1. Anamnèse et raisonnement global", ch: ["si-ch-examen"], items: [
          { id: "unilat", label: "Douleur unilatérale", opts: [["p", "Oui"], ["n", "Non"]] },
          { id: "sousL5", label: "Douleur sous l'épineuse de L5", opts: [["p", "Oui"], ["n", "Non"]] },
          { id: "finger", tech: "si-t-finger", opts: PN },
          { id: "aigu", label: "Douleur aiguë connue (hernie discale, prolapsus, fracture…)", opts: [["p", "Oui"], ["n", "Non"]] }] },
        { id: "prov", titre: "2. Tests de provocation (cluster de Laslett)", ch: ["si-ch-provocation"], items: [
          { id: "distraction", tech: "si-t-distraction", opts: PN },
          { id: "thigh", tech: "si-t-thigh", opts: PN },
          { id: "compression", tech: "si-t-compression", opts: PN },
          { id: "sacral", tech: "si-t-sacral", opts: PN },
          { id: "gaenslen", tech: "si-t-gaenslen", opts: PN },
          { id: "patrick", tech: "si-t-patrick", opts: PN },
          { id: "p4", tech: "si-t-4p", label: "4P test : où est la douleur ?", opts: [["post", "Postérieure"], ["ant", "Antérieure"], ["int", "Interne"], ["ext", "Externe"], ["n", "Négatif"]] },
          { id: "aine", label: "Douleur dans l'aine pendant la provocation", opts: [["p", "Oui"], ["n", "Non"]] }] },
        { id: "instab", titre: "3. Tests d'instabilité (avant tout traitement de l'iliaque)", ch: ["si-ch-instab"], items: [
          { id: "aslr", tech: "si-t-aslr", opts: PN },
          { id: "belt", tech: "si-t-belt", label: "Pelvic belt test : l'ASLR s'améliore avec la ceinture", opts: PN },
          { id: "stork", tech: "si-t-stork", opts: PN },
          { id: "prone", tech: "si-t-prone", opts: PN },
          { id: "p4abd", tech: "si-t-4pabd", opts: PN },
          { id: "addcr", tech: "si-t-addcr", opts: PN }] },
        { id: "fonc", titre: "4. Tests fonctionnels : quel iliaque, quel côté ?", ch: ["si-ch-fonctionnels", "si-ch-biomeca"], items: [
          { id: "tfd", tech: "si-t-tfd", label: "TFD : côté où l'EIPS monte le plus", opts: GDN },
          { id: "tfa", tech: "si-t-tfa", label: "TFA : côté où l'EIPS monte le plus", opts: GDN },
          { id: "gillet", tech: "si-t-gillet", label: "Gillet-Rucklaüft (côté du TFD)", opts: [["gillet", "Gillet + (l'EIPS ne descend pas)"], ["ruck", "Rucklaüft + (l'EIPS ne remonte pas)"], ["n", "Normal"]] },
          { id: "longueur", tech: "si-t-longueur", label: "Longueur de jambe, côté du TFD", opts: [["longue", "Jambe longue"], ["courte", "Jambe courte"], ["egale", "Égale"]] },
          { id: "downing", tech: "si-t-downing", label: "Downing, côté du TFD", opts: [["allong", "Allongement nul ou réduit"], ["racc", "Raccourcissement nul ou réduit"], ["n", "Normal (15 à 20 mm)"]] },
          { id: "balance", tech: "si-t-balance", label: "Balance, côté dysfonctionnel", opts: [["enf", "Enfoncement (« fuite »)"], ["butee", "Butée précoce"], ["n", "Normal"]] }] },
        { id: "rep", titre: "5. Repères anatomiques et palpation musculaire", ch: ["si-ch-reperes"], items: [
          { id: "reperes", tech: "si-t-reperes", label: "Repères (crêtes, EIPS, EIAS, pubis, ischions) asymétriques", opts: PN },
          { id: "compas", tech: "si-t-compas", label: "Test du compas : distance ombilic-EIAS asymétrique", opts: PN },
          { id: "trigger", tech: "si-t-trigger-pir", label: "Trigger point du piriforme / carré des lombes", opts: PN }] }
      ],
      synth: synthSI
    }
  };

  // ---------- Synthèses : règles du cours, avec leur source ----------
  const R = b => b.res || {}, has = (v, x) => Array.isArray(v) ? v.includes(x) : v === x;
  const fl = (ico, txt, src, links) => `<div class="bsyn"><span class="bico">${ico}</span><div>${txt}${src ? ` <span class="small">(${src})</span>` : ""}${links ? `<div class="blinks">${links}</div>` : ""}</div></div>`;
  const pl = id => PA(id) ? `<a class="btn sm" href="#/ortho/p/${id}">🩻 ${esc(PA(id).court && PA(id).court.length < 40 ? PA(id).court : PA(id).titre)}</a>` : "";
  const tl = id => TE(id) ? `<a class="btn sm" href="#/ortho/t/${id}">🤲 ${esc(TE(id).titre)}</a>` : "";
  function synthHanche(b) {
    const r = R(b), out = [];
    const ia = ["aine", "antcuisse", "troch"].filter(x => has(r.loc, x)), ea = ["fesse", "posttroch", "sousgenou"].filter(x => has(r.loc, x));
    if (ia.length || r.signeC === "p") out.push(fl("📍", `Localisation compatible avec une <b>douleur intra-articulaire</b> : aine, face antérieure de la cuisse jusqu'au genou (pas en dessous), trochanter ; signe en « C ».`, dia(H, 8)));
    if (ea.length) out.push(fl("📍", `Localisation compatible avec une <b>douleur extra-articulaire</b> : fesse, face postérieure du grand trochanter ; l'irradiation peut descendre sous le genou (tendinopathie glutéale, ITB, TFL).`, dia(H, 9), pl("hanche-p-extra")));
    if (has(r.loc, "crete")) out.push(fl("⚠️", `Une douleur intra-articulaire de hanche ne va <b>jamais</b> vers la crête iliaque : pense à une autre origine (rachis lombaire Th12-L3, SIJ, pubis, douleur référée).`, dia(H, 8) + ", " + dia(H, 6)));
    // red flags
    const rf = ["clino", "logroll", "flexcr"].filter(x => r[x] === "p").length, kid = r.enfant === "p";
    if (rf >= (kid ? 1 : 2)) out.push(fl("🚩", `<b>${rf} signe${rf > 1 ? "s" : ""} positif${rf > 1 ? "s" : ""}</b> parmi élévation active, test de la clé, flexion croisée : <b>consultation médicale</b> (2 signes chez l'adulte, 1 chez l'enfant).`, dia(H, 69), pl("hanche-p-redflags")));
    else if (rf) out.push(fl("🔎", `${rf} signe de red flag positif chez l'adulte : en dessous du seuil de consultation (2 signes), à surveiller.`, dia(H, 69)));
    if (r.type === "inflam" || r.assoc === "p") out.push(fl("🚩", `Douleur inflammatoire, non mécanique, ou symptômes associés : penser coxite, ostéonécrose, fissure (diagnostic d'exclusion médicale).`, dia(H, 68), pl("hanche-p-redflags")));
    if (r.appui === "p") out.push(fl("🚩", `Douleur à l'appui avec limitation sur 2 ou 3 plans (≠ schéma capsulaire) : surtout après un traumatisme, craindre une fracture.`, dia(H, 68)));
    // schéma capsulaire / coxarthrose
    const lim = m => r[m] === "lim" || r[m] === "dl";
    if (lim("ext") && lim("add") && lim("ri")) out.push(fl("🦴", `Perte d'extension, d'adduction et de rotation médiale : <b>schéma capsulaire de Cyriax</b>. Selon la TM complète, les premiers signes de la coxarthrose = schéma capsulaire.`, dia(H, 68) + ", " + dia(H, 75), pl("hanche-p-coxarthrose")));
    if (r.cox === "p") out.push(fl("🦴", `Douleur à 90° de flexion + ABD 45° ou au 4P test + ABD 45° : la compression réveille la douleur, en faveur d'une <b>coxarthrose</b> (premier signe : diminution de la rotation médiale).`, dia(H, 75), pl("hanche-p-coxarthrose")));
    if (r.boiterie === "duchenne") out.push(fl("🚶", `Boiterie de <b>Duchenne de Boulogne</b> : la boiterie algique la plus fréquente, celle de la coxarthrose, rechercher un enraidissement.`, dia(H, 34) + ", " + dia(H, 37), pl("hanche-p-coxarthrose") + pl("hanche-p-boiterie")));
    if (r.boiterie === "trend" || r.trend === "p") out.push(fl("🚶", `<b>Trendelenburg</b> : insuffisance du moyen et du petit fessier (et TFL) du côté de l'appui. TM complète : un patient qui fait un Trendelenburg ne sera jamais un arthrosique.`, dia(H, 33) + ", " + dia(H, 35), pl("hanche-p-boiterie") + tl("hanche-t-mf")));
    if (r.boiterie === "steppage") out.push(fl("🚶", `Steppage : atteinte neurologique des releveurs du pied (racine L5).`, dia(H, 34)));
    if (r.boiterie === "nonalg") out.push(fl("🚶", `Boiterie non algique : peut venir d'un flessum de hanche ; s'il est secondaire, rechercher un flessum de genou (gonarthrose).`, dia(H, 34)));
    if (r.ilmi === "meme") out.push(fl("📏", `Genoux à la même hauteur hanches fléchies à 45-60° : la différence de longueur a une origine tibiale.`, dia(H, 39)));
    // dysfonctions (tableau diapo p. 88-91)
    const D = [["flex", "hanche-p-dysf-ant", "Flexion limitée → <b>dysfonction antérieure</b> (la plus fréquente) : décompression du pôle supérieur, postériorisation de la tête fémorale.", ["hanche-t-decomp1", "hanche-t-post1"]],
      ["ext", "hanche-p-dysf-post", "Extension limitée → <b>dysfonction postérieure</b> (rare, limitation surtout capsulo-ligamentaire) : antériorisation (compression du pôle supérieur selon la diapo, voir Remarques).", ["hanche-t-ant1"]],
      ["abd", "hanche-p-dysf-lat", "Abduction limitée, adduction libre → <b>dysfonction externe (latérale)</b> : glissement médial.", ["hanche-t-glissmed1"]],
      ["add", "hanche-p-dysf-med", "Adduction limitée, abduction libre → <b>dysfonction interne (médiale)</b> : décompression latérale.", ["hanche-t-decomplat1"]],
      ["ri", "hanche-p-dysf-re", "Rotation médiale limitée, RE libre → <b>dysfonction en rotation latérale</b> (la plus fréquente) : technique en rotation médiale. Déficit de RI : articulaire ou piriforme ?", ["hanche-t-rotmed"]],
      ["re", "hanche-p-dysf-ri", "Rotation latérale limitée, RI libre → <b>dysfonction en rotation médiale</b> (plus rare).", ["hanche-t-rotlat1"]]];
    D.forEach(([m, p, t, T]) => { if (r[m] === "lim") out.push(fl("🧭", t, dia(H, 88) + ", " + dia(H, 91), pl(p) + T.map(tl).join(""))); });
    if (r.accroup === "p") out.push(fl("🧭", `Accroupissement douloureux ou limité : conflit antérieur, déficit de flexion ?`, dia(H, 32), pl("hanche-p-cfa") + pl("hanche-p-dysf-ant")));
    // fin de course
    const SFC = { dur: "arrêt dur = contact osseux", ferme: "ferme et élastique = capsulo-ligamentaire", mou: "mou = musculaire", dl: "douleur = inflammation ?" };
    if (SFC[r.sfc]) out.push(fl("✋", `Sensation de fin de course : ${SFC[r.sfc]}.`, dia(H, 44)));
    if (r.beighton === "4") out.push(fl("🤸", `Score de Beighton ≥ 4 : hypermobilité (seuil 4-5 selon l'âge sur la diapo, ≥ 3 selon la TM complète).`, dia(H, 67)));
    else if (r.beighton === "3") out.push(fl("🤸", `Score de Beighton à 3 : hypermobilité selon la TM complète, pas selon la diapo (≥ 4-5). Voir Remarques.`, dia(H, 67)));
    // tests spécifiques
    if (r.faber === "post") out.push(fl("🔬", `FABER : douleur postérieure → dysfonction sacro-iliaque / ilio-sacrée. Spécificité très faible (16 %) : complète par un bilan SI.`, dia(H, 77), `<a class="btn sm" href="javascript:void 0" data-act="bNew" data-t="si">🦴 Faire un bilan sacro-iliaque</a>`));
    if (r.faber === "aine") out.push(fl("🔬", `FABER : douleur à l'aine → atteinte coxo-fémorale.`, dia(H, 77)));
    if (r.fadir === "ant") out.push(fl("🔬", `FADIR : douleur antérieure → <b>conflit fémoro-acétabulaire ou lésion labrale</b> (mauvaise spécificité pour le CFA : 9 %).`, dia(H, 78) + "–" + dia(H, 80), pl("hanche-p-cfa") + tl("hanche-t-conflit")));
    if (r.fadir === "post") out.push(fl("🔬", `FADIR : douleur postérieure → nerf sciatique / <b>syndrome du piriforme</b>.`, dia(H, 78) + "–" + dia(H, 80), pl("hanche-p-piriforme")));
    if (r.ober === "hypo") out.push(fl("🔬", `Ober : membre qui reste en abduction → hypoextensibilité du TFL.`, dia(H, 81), pl("hanche-p-extra")));
    if (r.ober === "dl") out.push(fl("🔬", `Ober : douleur à l'abaissement → tendinopathie ou faiblesse du TFL.`, dia(H, 81), pl("hanche-p-extra")));
    if (r.noble === "p" || r.rennes === "p") out.push(fl("🔬", `Noble ou Rennes positif : atteinte du TFL / de la bandelette ilio-tibiale (douleur extra-articulaire).`, dia(H, 9), pl("hanche-p-extra")));
    if (r.thomas === "p" || r.thomasmod === "p") out.push(fl("🔬", `Thomas positif : ilio-psoas, TFL ou rétraction capsulo-ligamentaire.`, dia(H, 84) + "–" + dia(H, 87), pl("hanche-p-periart")));
    if (r.hile === "p" || r.musc === "p") out.push(fl("💪", `Faiblesse ou douleur au testing musculaire : voir les tableaux de testing (synthèse TM complète).`, "tableau 13", pl("hanche-p-boiterie") + `<a class="btn sm" href="#/ortho/ch/hanche-ch-tableaux">📖 Tableaux</a>`));
    if (r.conflit === "p") out.push(fl("🔬", `Tests de conflit / labrum positifs.`, "TM complète, tableau 14", pl("hanche-p-cfa")));
    if (r.ressauts === "p") out.push(fl("🔬", `Tests des ressauts, du psoas ou de la trochantérite positifs.`, "TM complète, tableau 15", pl("hanche-p-periart")));
    return out;
  }
  function synthSI(b) {
    const r = R(b), out = [];
    if (r.unilat === "p" && r.sousL5 === "p") out.push(fl("📍", `Unilatérale et sous l'épineuse de L5 : les deux éléments constants d'une douleur SI à l'anamnèse.`, dia(SI, 13)));
    if (r.finger === "p") out.push(fl("☝️", `Finger test de Fortin positif (Se 0,71, Sp 0,46).`, dia(SI, 13)));
    if (r.aigu === "p") out.push(fl("⚠️", `Douleur aiguë connue : elle risque d'apparaître aux différents tests, qui deviennent <b>non interprétables</b>.`, dia(SI, 24)));
    // Laslett
    const PV = ["distraction", "thigh", "compression", "sacral", "gaenslen", "patrick"], np = PV.filter(x => r[x] === "p").length + (r.p4 === "post" ? 1 : 0), done = PV.some(x => r[x]);
    if (done) {
      const lvl = np === 0 ? "aucun test positif : on peut raisonnablement <b>éliminer la SIJ</b>" : np === 1 ? "1 test positif : <b>suspicion</b>" : np === 2 ? "2 tests positifs : <b>assez bonne assurance</b> (algorithme de Laslett : dès 2 tests positifs, douleur SIJ)" : `${np} tests positifs : <b>atteinte de la SIJ confirmée</b>`;
      out.push(fl("🎯", `Provocation : ${lvl}.`, dia(SI, 24) + ", " + dia(SI, 25) + ", " + dia(SI, 90)));
      if (r.distraction && r.thigh) { const two = r.distraction === "p" && r.thigh === "p", one = (r.distraction === "p") !== (r.thigh === "p");
        if (two) out.push(fl("🧮", `Thigh thrust (le plus sensible) et distraction (le plus spécifique) tous deux positifs → atteinte SIJ.`, dia(SI, 24)));
        else if (one) out.push(fl("🧮", `Un seul des deux premiers tests positif → compression : ${r.compression === "p" ? "positive → la SIJ semble impliquée" : r.compression === "n" ? `négative → sacral thrust : ${r.sacral === "p" ? "positif → SIJ impliquée" : r.sacral === "n" ? "négatif → SIJ non impliquée" : "à faire"}` : "à faire"}.`, dia(SI, 24))); }
    }
    if (r.p4 === "ant") out.push(fl("🔬", `4P test : douleur antérieure → coxo-fémorale.`, dia(SI, 16), `<a class="btn sm" href="javascript:void 0" data-act="bNew" data-t="hanche">🦵 Faire un bilan de hanche</a>`));
    if (r.p4 === "int") out.push(fl("🔬", `4P test : douleur interne → tendinopathie des adducteurs.`, dia(SI, 16)));
    if (r.p4 === "ext") out.push(fl("🔬", `4P test : douleur externe → tendinopathie glutéale (TFL) → test de Rennes.`, dia(SI, 16), tl("hanche-t-rennes")));
    // instabilité
    let instab = false;
    if (r.aslr === "p" && r.belt === "p") { instab = true; out.push(fl("🧱", `ASLR positif et amélioré par la ceinture : <b>instabilité de la SIJ</b> → ceinture et surtout contrôle moteur. Ne pas réharmoniser une SIJ instable.`, dia(SI, 92) + ", " + dia(SI, 96), pl("si-p-instab-sij") + `<a class="btn sm" href="#/ortho/ch/si-ch-traitement-instab">📖 Traitement</a>`)); }
    else if (r.aslr === "p") out.push(fl("🧱", `ASLR positif : refaire le test avec la ceinture (pelvic belt test) pour confirmer l'instabilité.`, dia(SI, 92), tl("si-t-belt")));
    else if (r.aslr === "n") out.push(fl("🧱", `ASLR négatif → pas d'instabilité de la SIJ (test le plus discriminant : Se 90 %, Sp 94 %).`, dia(SI, 80) + ", " + dia(SI, 92)));
    if (r.stork === "p") { instab = true; out.push(fl("🧱", `Stork test positif : l'EIPS en charge bascule vers l'avant = manque d'activation = instabilité de la SIJ.`, dia(SI, 84), pl("si-p-instab-sij"))); }
    if (r.prone === "p") { instab = true; out.push(fl("🧱", `Prone instability test positif : <b>instabilité lombaire</b>.`, dia(SI, 86), pl("si-p-instab-lomb"))); }
    if ((r.aine === "p" || r.p4abd === "p" || r.addcr === "p") && (r.p4abd === "p" || r.addcr === "p")) { instab = true; out.push(fl("🧱", `Douleur dans l'aine avec 4P + ABD 45° ou ADD contre résistance positif : <b>instabilité de la symphyse pubienne</b> → contrôle moteur.`, dia(SI, 88) + ", " + dia(SI, 93), pl("si-p-instab-sp") + tl("si-t-pubis"))); }
    else if (r.aine === "p") out.push(fl("🧱", `Douleur dans l'aine pendant la provocation : faire le 4P + ABD 45° (symphyse).`, dia(SI, 93), tl("si-t-4pabd")));
    // TFD / TFA
    const side = x => x === "g" ? "gauche" : x === "d" ? "droite" : "";
    let dysf = false;
    if (r.tfd && r.tfa) {
      const d = r.tfd !== "n", a = r.tfa !== "n";
      const c = d && !a ? `Traiter l'<b>ilium</b> (côté ${side(r.tfd)}).` : !d && a ? "Traiter le <b>sacrum</b>." : d && a ? "Traiter le <b>sacrum en priorité</b>." : "Aucun : investiguer autre chose (lombaire…).";
      out.push(fl("📐", `TFD ${d ? "positif à " + side(r.tfd) : "négatif"}, TFA ${a ? "positif à " + side(r.tfa) : "négatif"} : ${c}`, dia(SI, 49) + "–" + dia(SI, 55)));
      if (a) out.push(fl("📐", `TFA positif = dysfonction sacrée : selon la TM complète, « on ne sait pas faire », on arrête.`, "TM complète", pl("si-p-sacrum")));
      dysf = d || a;
    } else if (r.tfd && r.tfd !== "n") out.push(fl("📐", `TFD positif à ${side(r.tfd)} : il localise le côté, pas le type (antérieur / postérieur).`, dia(SI, 53)));
    // iliaque antérieur ou postérieur : les indices des tests fonctionnels
    const ant = [], post = [];
    if (r.gillet === "gillet") ant.push("Gillet +"); if (r.gillet === "ruck") post.push("Rucklaüft +");
    if (r.longueur === "longue") ant.push("jambe longue"); if (r.longueur === "courte") post.push("jambe courte");
    if (r.downing === "racc") ant.push("raccourcissement nul ou réduit (Downing)"); if (r.downing === "allong") post.push("allongement nul ou réduit (Downing)");
    if (r.balance === "butee") ant.push("butée précoce (balance)"); if (r.balance === "enf") post.push("enfoncement (balance)");
    if (ant.length || post.length) {
      dysf = true; const win = ant.length > post.length ? "ant" : post.length > ant.length ? "post" : "";
      out.push(fl("🧭", `Indices d'<b>iliaque antérieur</b> : ${ant.join(", ") || "aucun"} · indices d'<b>iliaque postérieur</b> : ${post.join(", ") || "aucun"}. ${win ? `Les tests vont plutôt vers un <b>iliaque ${win === "ant" ? "antérieur" : "postérieur"}</b>${r.tfd && r.tfd !== "n" ? " " + side(r.tfd) : ""}. TM complète : à la fin des tests fonctionnels, on doit avoir un iliaque antérieur ou postérieur.` : "Les indices se contredisent : refais les tests (la « transparence » d'un test sur l'autre est attendue)."}`,
        dia(SI, 56) + "–" + dia(SI, 67), win === "ant" ? pl("si-p-ilant") + tl("si-t-mitchell-ant") + tl("si-t-directe-ant") : win === "post" ? pl("si-p-ilpost") + tl("si-t-mitchell-post") + tl("si-t-directe-post") : pl("si-p-ilant") + pl("si-p-ilpost")));
      if (instab) out.push(fl("⛔", `Instabilité ET dysfonction : traiter les deux, peu importe l'ordre (TM complète). Mais réharmoniser une SIJ instable augmente son instabilité : teste toujours l'instabilité avant.`, dia(SI, 96)));
    }
    if (done && np > 0 && !instab && !dysf && (r.aslr || r.tfd)) out.push(fl("🩸", `Provocation positive, sans instabilité ni dysfonction : penser à une <b>sacro-iliite</b> (type SPA) : demander au médecin une prise de sang ; on y pense en dernier.`, dia(SI, 91) + ", TM complète", pl("si-p-sacroilite")));
    if (r.reperes === "p" || r.compas === "p") out.push(fl("📏", `Repères anatomiques asymétriques : à comparer avec les tests fonctionnels.`, dia(SI, 68)));
    if (r.trigger === "p") out.push(fl("📍", `Trigger point du piriforme ou du carré des lombes.`, "", tl("si-t-trigger-pir") + pl("hanche-p-piriforme")));
    return out;
  }

  // ---------- Vues ----------
  const cur = id => B.find(b => b.id === id);
  const answered = (ex, b) => ex.etapes.reduce((n, e) => n + e.items.filter(i => b.res[i.id] !== undefined && b.res[i.id] !== "" && !(Array.isArray(b.res[i.id]) && !b.res[i.id].length)).length, 0);
  const total = ex => ex.etapes.reduce((n, e) => n + e.items.length, 0);
  const fmtD = t => new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  function home() {
    return `<section class="card mhero"><h2>🩺 Bilan pas à pas</h2><p class="small">Fais le bilan d'un patient (réel, de stage, ou imaginaire pour t'entraîner) étape par étape, dans l'ordre du cours de M. Papalia. Pour chaque test : le geste, l'interprétation et la diapo. À la fin, une synthèse applique les règles du cours à tes résultats.</p></section>
      <div class="mgrid4">${Object.entries(EX).map(([k, e]) => `<a class="card mtile" href="javascript:void 0" data-act="bNew" data-t="${k}"><span>${e.ico}</span><b>Nouveau bilan : ${e.nom}</b><span class="small">${e.etapes.length} étapes · ${total(e)} tests et questions</span></a>`).join("")}
      <a class="card mtile" href="#/bilan/fiche/hanche"><span>📋</span><b>Fiche de bilan hanche</b><span class="small">Toutes les étapes sur une page, pour réviser</span></a>
      <a class="card mtile" href="#/bilan/fiche/si"><span>📋</span><b>Fiche de bilan SI</b><span class="small">Toutes les étapes sur une page, pour réviser</span></a></div>
      ${B.length ? `<section class="card"><h3>Mes bilans</h3>${B.slice().reverse().map(b => { const e = EX[b.t]; return `<div class="mrow"><a href="#/bilan/${b.id}/0" style="flex:1">${e.ico} <b>${esc(b.nom || "Patient sans nom")}</b> <span class="small">· ${e.nom} · ${fmtD(b.d)} · ${answered(e, b)}/${total(e)}</span></a><a class="small" href="#/bilan/${b.id}/fin">Synthèse ›</a> <button class="sm" data-act="bDel" data-id="${b.id}" title="Supprimer">🗑️</button></div>`; }).join("")}</section>` : ""}`;
  }
  const chBlock = ids => ids.map(CH).filter(Boolean).map(c => `<details class="card fold mpro"><summary>📖 Le cours : ${esc(c.titre)}</summary><div class="mtxt">${c.html}</div><p class="small"><a href="#/ortho/ch/${c.id}">Ouvrir le chapitre</a></p></details>`).join("");
  function item(b, it) {
    const t = it.tech && TE(it.tech), v = b.res[it.id], lab = it.label || (t ? t.titre : it.id), sel = x => it.multi ? has(v, x) : v === x;
    return `<div class="bitem ${v !== undefined && !(Array.isArray(v) && !v.length) ? "done" : ""}"><p class="bq"><b>${esc(lab)}</b></p>
      ${t ? `<details class="fold sub"><summary>🤲 Comment faire et interpréter</summary><div class="mtxt">${t.html}</div><p class="small"><a href="#/ortho/t/${t.id}">Fiche complète</a></p></details>` : ""}
      <div class="chips bopts">${it.opts.map(([k, l]) => `<button class="${sel(k) ? "on" : ""}" data-act="bSet" data-id="${b.id}" data-i="${it.id}" data-v="${k}" data-m="${it.multi ? 1 : ""}">${esc(l)}</button>`).join("")}</div></div>`;
  }
  function step(b, n) {
    const ex = EX[b.t], e = ex.etapes[n];
    if (!e) return synth(b);
    return `<a class="mback" href="#/bilan">‹ Mes bilans</a><section class="card"><h2>${ex.ico} ${esc(b.nom || "Bilan " + ex.nom)}</h2>
      <div class="chips">${ex.etapes.map((s, k) => `<a class="btn sm ${k === n ? "on" : ""}" href="#/bilan/${b.id}/${k}">${k + 1}</a>`).join("")}<a class="btn sm" href="#/bilan/${b.id}/fin">Synthèse</a></div>
      ${n === 0 ? `<p class="small">${ex.intro}</p><input id="bNom" data-id="${b.id}" placeholder="Nom ou initiales du patient (facultatif)" value="${esc(b.nom || "")}" style="width:100%">` : ""}</section>
      <section class="card"><h3>${esc(e.titre)}</h3></section>${chBlock(e.ch)}
      <section class="card">${e.items.map(it => item(b, it)).join("")}
      <label class="small">Notes de l'étape</label><textarea id="bNote" data-id="${b.id}" data-s="${e.id}" rows="3" style="width:100%">${esc((b.notes || {})[e.id] || "")}</textarea></section>
      <div class="actions">${n > 0 ? `<a class="btn" href="#/bilan/${b.id}/${n - 1}">‹ Étape précédente</a>` : ""}<a class="btn primary grow" href="#/bilan/${b.id}/${n + 1 < ex.etapes.length ? n + 1 : "fin"}">${n + 1 < ex.etapes.length ? "Étape suivante ›" : "Voir la synthèse ›"}</a></div>`;
  }
  function synth(b) {
    const ex = EX[b.t], L = ex.synth(b), res = ex.etapes.map(e => { const R2 = e.items.filter(it => b.res[it.id] !== undefined && !(Array.isArray(b.res[it.id]) && !b.res[it.id].length)).map(it => { const t = it.tech && TE(it.tech), v = [].concat(b.res[it.id]).map(k => (it.opts.find(o => o[0] === k) || [k, k])[1]); return `<li>${esc(it.label || (t ? t.titre : it.id))} : <b>${esc(v.join(", "))}</b></li>`; }), note = (b.notes || {})[e.id];
      return R2.length || note ? `<h4>${esc(e.titre)}</h4><ul>${R2.join("")}</ul>${note ? `<p class="small">📝 ${esc(note)}</p>` : ""}` : ""; }).join("");
    return `<a class="mback" href="#/bilan/${b.id}/${ex.etapes.length - 1}">‹ Dernière étape</a><section class="card"><h2>${ex.ico} Synthèse : ${esc(b.nom || "Bilan " + ex.nom)}</h2><p class="small">${answered(ex, b)} réponses sur ${total(ex)}. Les conclusions ci-dessous appliquent uniquement les règles des diapos et de la synthèse TM complète, avec leur source : c'est une aide pour réviser le raisonnement, pas un diagnostic.</p></section>
      <section class="card"><h3>🧠 Ce que dit le cours sur ces résultats</h3>${L.length ? L.join("") : "<p>Renseigne des tests pour voir l'interprétation.</p>"}</section>
      ${b.t === "si" ? `<details class="card fold mpro"><summary>📖 Raisonnement clinique SI (arbres décisionnels)</summary><div class="mtxt">${(CH("si-ch-raisonnement") || {}).html || ""}</div></details>` : `<details class="card fold mpro"><summary>📖 Les dysfonctions articulaires de hanche (tableau)</summary><div class="mtxt">${(CH("hanche-ch-dysfonctions") || {}).html || ""}</div></details>`}
      <section class="card"><h3>📋 Résultats notés</h3>${res || "<p>Rien de noté.</p>"}</section>
      <div class="actions"><button data-act="bPrint">🖨️ Imprimer / PDF</button><a class="btn primary" href="#/bilan">Terminer</a></div>`;
  }
  function fiche(t) {
    const ex = EX[t]; if (!ex) return home();
    return `<a class="mback" href="#/bilan">‹ Bilan pas à pas</a><section class="card"><h2>📋 Fiche de bilan : ${ex.nom}</h2><p class="small">${ex.intro}</p></section>
      ${ex.etapes.map(e => `<section class="card"><h3>${esc(e.titre)}</h3><ul>${e.items.map(it => { const tt = it.tech && TE(it.tech); return `<li>${tt ? `<a href="#/ortho/t/${tt.id}">${esc(it.label || tt.titre)}</a>` : esc(it.label)}</li>`; }).join("")}</ul>${e.ch.map(CH).filter(Boolean).map(c => `<a class="btn sm" href="#/ortho/ch/${c.id}">📖 ${esc(c.titre)}</a>`).join(" ")}</section>`).join("")}`;
  }
  function view(r) {
    const [a, b] = r;
    if (!a) return { title: "Bilan pas à pas", html: home() };
    if (a === "fiche") return { title: "Fiche de bilan", html: fiche(b) };
    const x = cur(a); if (!x) return { title: "Bilan pas à pas", html: home() };
    return { title: "Bilan " + EX[x.t].nom, html: b === "fin" ? synth(x) : step(x, +b || 0) };
  }
  Object.assign(ACT, {
    bNew: el => { const b = { id: "b" + Date.now().toString(36), t: el.dataset.t, d: Date.now(), nom: "", res: {}, notes: {} }; B.push(b); sv(); location.hash = "#/bilan/" + b.id + "/0"; },
    bSet: el => { const b = cur(el.dataset.id); if (!b) return; const k = el.dataset.i, v = el.dataset.v;
      if (el.dataset.m) { const L = [].concat(b.res[k] || []); b.res[k] = L.includes(v) ? L.filter(x => x !== v) : [...L, v]; } else b.res[k] = b.res[k] === v ? undefined : v;
      if (b.res[k] === undefined) delete b.res[k]; sv(); render(); },
    bDel: el => { if (!confirm("Supprimer ce bilan ?")) return; B = B.filter(b => b.id !== el.dataset.id); sv(); render(); },
    bPrint: () => window.print()
  });
  document.addEventListener("input", e => {
    const t = e.target; if (!t || !t.dataset) return;
    if (t.id === "bNom") { const b = cur(t.dataset.id); if (b) { b.nom = t.value; sv(); } }
    if (t.id === "bNote") { const b = cur(t.dataset.id); if (b) { (b.notes ||= {})[t.dataset.s] = t.value; sv(); } }
  });
  window.BILANV = { view, EX };
})();
