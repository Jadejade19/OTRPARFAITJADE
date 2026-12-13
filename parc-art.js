// Parc de la garderie ortho : dessins des jeux (copiés de l'appli d'anat : parc.js + parc2.js). Chargé seulement à l'ouverture du parc.
;
"use strict";
// ============================================================================
//  LE PARC DE LA GARDERIE : ce qu'on peut y ajouter (payé en XP à dépenser).
//  Chaque dessin est posé sur le sol en (0,0), w de large et h de haut.
// ============================================================================
(function () {
  const L = [], C = (x, y, r, f, s = "", w = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`, E = (x, y, rx, ry, f, s = "", w = 2) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`, R = (x, y, w, h, r, f, s = "", k = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${k}"` : ""}/>`, P = (d, f, s = "", w = 2) => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""}/>`, N = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const sh = w => E(0, 2, w, w * .16, "#2f5a2a").replace("/>", ' opacity=".22"/>'), star = (x, y, r, f) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += (i ? "L" : "M") + (x + q * Math.cos(a)).toFixed(1) + "," + (y + q * Math.sin(a)).toFixed(1); } return P(d + "Z", f); }, fl = (x, y, r, c) => [0, 72, 144, 216, 288].map(a => C(x + r * Math.cos(a / 57.3), y + r * Math.sin(a / 57.3), r * .85, c)).join("") + C(x, y, r * .6, "#ffd84d");
  const add = (c, id, n, p, w, h, s, flat) => L.push({ id, c, n, p, w, h, s, flat: !!flat });
  const tr = "#9a6b45", crown = (y, f, hi) => P(`M0,${y - 118} C42,${y - 118} 66,${y - 86} 54,${y - 58} C76,${y - 32} 46,${y} 0,${y - 2} C-46,${y} -76,${y - 32} -54,${y - 58} C-66,${y - 86} -42,${y - 118} 0,${y - 118}Z`, f) + N(`M-26,${y - 92} Q-8,${y - 108} 14,${y - 102}`, hi || "#ffffff88", 7);
  // --- arbres et fleurs
  add("arbres", "pommier", "Pommier", 60, 150, 170, sh(48) + R(-9, -48, 18, 50, 7, tr) + crown(-38, "#7fc46c") + [[-30, -90], [8, -70], [34, -104], [-8, -126], [26, -60]].map(([x, y]) => C(x, y, 8, "#e5485a", "#a8283a", 1.5)).join(""));
  add("arbres", "cerisier", "Cerisier en fleurs", 80, 150, 170, sh(48) + R(-9, -48, 18, 50, 7, "#8a5a48") + crown(-38, "#ffb9d0") + [[-34, -84], [-6, -116], [24, -92], [40, -62], [-18, -58], [6, -76]].map(([x, y]) => fl(x, y, 5, "#fff")).join(""));
  add("arbres", "sapin", "Sapin", 60, 130, 180, sh(42) + R(-8, -26, 16, 28, 5, tr) + P("M0,-176 L40,-112 H22 L52,-66 H28 L62,-20 H-62 L-28,-66 H-52 L-22,-112 H-40Z", "#4f9a5c", "#2f6b3c", 3) + [[-14, -96], [20, -76], [-26, -44], [30, -36], [2, -54]].map(([x, y], i) => C(x, y, 6, ["#ffd84d", "#e5485a", "#5fb5f0"][i % 3])).join(""));
  add("arbres", "palmier", "Palmier", 80, 170, 180, sh(40) + N("M0,0 C-6,-50 12,-90 2,-130", "#b5824c", 15) + [[-70, -120], [-56, -160], [0, -176], [60, -158], [72, -116]].map(([x, y]) => P(`M2,-132 Q${x * .5},${y - 26} ${x},${y} Q${x * .4},${y + 6} 2,-126Z`, "#6fbf5c", "#3f8a3c", 2)).join("") + C(-6, -122, 8, "#8a5a30") + C(10, -120, 8, "#8a5a30"));
  add("arbres", "automne", "Érable doré", 70, 150, 170, sh(48) + R(-9, -48, 18, 50, 7, tr) + crown(-38, "#f2a04c") + [[-30, -82], [10, -110], [34, -70], [-8, -60]].map(([x, y], i) => star(x, y, 9, ["#e5643c", "#ffd15c"][i % 2])).join(""));
  add("arbres", "tulipes", "Massif de tulipes", 40, 130, 60, sh(54) + E(0, -4, 58, 15, "#8a5a3a") + [-46, -28, -10, 8, 26, 44].map((x, i) => N(`M${x},-6 V-30`, "#5fa05a", 4) + P(`M${x - 8},-34 L${x - 8},-46 L${x - 3},-40 L${x},-48 L${x + 3},-40 L${x + 8},-46 L${x + 8},-34 Q${x},-26 ${x - 8},-34Z`, ["#ff6f8f", "#ffd15c", "#b48cf2", "#ff9f5c"][i % 4])).join(""));
  add("arbres", "tournesols", "Tournesols", 45, 120, 110, sh(46) + [-34, 0, 34].map((x, i) => N(`M${x},0 V${-66 - i % 2 * 18}`, "#5fa05a", 6) + P(`M${x},-30 q18,-10 24,2 q-14,10 -24,-2Z`, "#7fc46c") + [0, 45, 90, 135].map(a => `<ellipse cx="${x}" cy="${-72 - i % 2 * 18}" rx="24" ry="8" fill="#fbc62a" transform="rotate(${a} ${x} ${-72 - i % 2 * 18})"/>`).join("") + C(x, -72 - i % 2 * 18, 11, "#7a4a1c")).join(""));
  add("arbres", "champis", "Ronde de champignons", 40, 130, 60, sh(54) + [[-40, 0, 1], [0, 4, 1.3], [40, 0, .9]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})">${R(-7, -20, 14, 20, 5, "#fff3e0", "#c9a57a", 1.5)}${P("M-20,-18 Q0,-46 20,-18Z", "#e5485a", "#a8283a", 1.8)}${C(-7, -25, 3, "#fff") + C(5, -28, 3.500, "#fff") + C(11, -21, 2.400, "#fff")}</g>`).join(""));
  add("arbres", "potager", "Potager", 60, 170, 60, E(0, -6, 80, 22, "#8a5a3a") + E(0, -9, 74, 18, "#a56f48") + [-54, -26, 0, 28, 54].map((x, i) => i % 2 ? P(`M${x - 5},-10 L${x},6 L${x + 5},-10Z`, "#f58a3c") + N(`M${x},-10 V-24 M${x},-10 l-7,-12 M${x},-10 l7,-12`, "#5fa05a", 3) : C(x, -18, 11, "#8fd06a", "#5fa05a", 2) + N(`M${x - 6},-18 q6,6 12,0`, "#5fa05a", 1.800)).join(""), 1);
  add("arbres", "rosier", "Arche de roses", 90, 150, 150, sh(60) + N("M-56,0 V-84 A56,56 0 0 1 56,-84 V0", "#5fa05a", 14) + [[-56, -20], [-58, -60], [-46, -104], [-16, -134], [18, -134], [48, -102], [58, -58], [56, -18]].map(([x, y], i) => fl(x, y, 8, ["#ff8fa8", "#fff", "#ff5f7f"][i % 3])).join(""));
  // --- jeux
  add("jeux", "trampo", "Trampoline", 120, 190, 60, sh(84) + [-70, 70].map(x => N(`M${x},-26 V2`, "#6b7490", 7)).join("") + E(0, -28, 90, 24, "#5fa8f0", "#2f6fb0", 3) + E(0, -30, 70, 17, "#37405f") + star(0, -30, 13, "#ffd84d"));
  add("jeux", "tourniquet", "Tourniquet", 110, 180, 80, sh(78) + E(0, -10, 82, 22, "#ff8f5c", "#b5562c", 3) + P("M0,-10 L-82,-10 A82,22 0 0 1 0,-32Z M0,-10 L82,-10 A82,22 0 0 1 0,12Z", "#ffd15c") + N("M0,-12 V-60 M-58,-14 V-48 H58 V-14", "#8f7bea", 7) + C(0, -62, 9, "#ff6f9c"));
  add("jeux", "ressort", "Cheval à ressort", 90, 110, 110, sh(40) + N("M-10,0 h20 M-9,-8 h18 M-9,-15 h18 M-8,-22 h16", "#8a94a8", 5) + P("M-46,-34 C-48,-60 -20,-64 4,-60 C14,-86 40,-96 50,-84 C58,-72 48,-58 40,-54 C38,-34 20,-26 -20,-26 C-38,-24 -46,-28 -46,-34Z", "#f5b5d0", "#b5607f", 3) + P("M20,-84 C10,-76 6,-64 4,-58", "none", "#8f7bea", 8) + C(44, -76, 3.500, "#3a2430") + N("M16,-60 V-72 H32", "#ffd15c", 6));
  add("jeux", "tipi", "Tipi", 110, 160, 150, sh(70) + P("M-66,0 L0,-124 L66,0Z", "#fff0d9", "#c98f52", 4) + P("M-20,0 L0,-62 L20,0Z", "#c98f52") + N("M0,-124 L-12,-146 M0,-124 L12,-146", "#8a5a30", 6) + N("M-44,-40 L-30,-32 L-16,-40 M16,-40 L30,-32 L44,-40", "#ff8f5c", 5) + star(0, -88, 10, "#5fb5d9"));
  add("jeux", "gonflable", "Château gonflable", 260, 260, 190, sh(118) + R(-110, -60, 220, 62, 22, "#ff8fb5", "#b5476f", 4) + [-92, 92].map(x => R(x - 26, -150, 52, 150, 22, "#8fc4f5", "#3f7ab0", 4) + P(`M${x - 34},-140 L${x},-186 L${x + 34},-140Z`, "#ffd15c", "#b5862c", 4)).join("") + R(-66, -112, 132, 60, 18, "#c9a9f2", "#7f5fc0", 4) + P("M-30,-52 V-76 a30,30 0 0 1 60,0 V-52Z", "#fff6e0", "#c9a53c", 3) + star(0, -92, 10, "#fff"));
  add("jeux", "marelle", "Marelle", 50, 110, 150, [[0, -6], [0, -32], [-18, -58], [18, -58], [0, -84], [-18, -110], [18, -110]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${P("M-17,-11 L17,-11 L19,11 L-19,11Z", ["#ff9fb8", "#ffd98a", "#a5dfa0", "#8fd0f5", "#c9a9f2"][i % 5], "#fff", 2.500)}<text y="7" text-anchor="middle" font-size="18" font-weight="900" fill="#fff" font-family="sans-serif">${i + 1}</text></g>`).join("") + E(0, -136, 24, 12, "#ffd84d", "#fff", 2.500), 1);
  add("jeux", "basket", "Panier de basket", 80, 100, 170, sh(30) + N("M0,0 V-112", "#6b7490", 9) + R(-38, -164, 76, 56, 6, "#fff", "#e5646f", 5) + R(-14, -142, 28, 22, 2, "none", "#e5646f", 3) + E(0, -110, 18, 5, "none", "#f5873c", 5) + N("M-16,-108 L-10,-84 M16,-108 L10,-84 M-6,-106 L-4,-84 M6,-106 L4,-84", "#d9d5e0", 2.500) + C(34, -12, 13, "#f5873c", "#a8501c", 2) + N("M21,-12 H47 M34,-25 V1", "#a8501c", 1.600));
  add("jeux", "foot", "But de foot", 80, 190, 110, sh(86) + N("M-82,0 V-92 H82 V0", "#fff", 9) + N([-60, -40, -20, 0, 20, 40, 60].map(x => `M${x},-88 V-2`).join(" ") + " M-80,-66 H80 M-80,-44 H80 M-80,-22 H80", "#ffffffaa", 2) + C(50, -11, 12, "#fff", "#4a4558", 2) + star(50, -11, 6, "#4a4558"));
  add("jeux", "balles", "Piscine à balles", 150, 210, 90, sh(96) + E(0, -30, 98, 26, "#5fa8f0") + Array.from({ length: 34 }, (_, i) => C(-78 + (i * 37) % 157, -40 + (i * 13) % 20, 11, ["#ff6f8f", "#ffd15c", "#7fd68c", "#b48cf2", "#ff9f5c", "#8fe0f5"][i % 6], "#ffffff88", 1.500)).join("") + P("M-98,-30 C-98,0 98,0 98,-30 C98,-10 60,0 0,0 C-60,0 -98,-10 -98,-30Z", "#3f86d9", "#2a62a8", 3));
  add("jeux", "arceau", "Cage arc-en-ciel", 140, 200, 120, sh(88) + ["#ff7a95", "#ffb45c", "#ffe26b", "#74dd92", "#63b8f7", "#b491f5"].map((c, i) => N(`M${-84 + i * 8},0 A${84 - i * 8},${104 - i * 9} 0 0 1 ${84 - i * 8},0`, c, 7)).join("") + N("M-62,-56 H62 M-76,-28 H76", "#fff", 5));
  add("jeux", "train", "Petit train", 200, 280, 110, sh(126) + N("M-136,-2 H136", "#8a7a6a", 6) + [[-84, "#e5646f"], [0, "#5fa8f0"], [80, "#6fbf8a"]].map(([x, c], i) => (i ? R(x - 34, -54, 68, 40, 8, c, "#4a4558", 3) : R(x - 36, -56, 72, 42, 10, c, "#4a4558", 3) + R(x - 34, -88, 32, 36, 6, c, "#4a4558", 3) + R(x - 28, -82, 20, 18, 3, "#dff3ff") + R(x + 14, -78, 14, 24, 3, "#4a4558") + C(x + 21, -92, 9, "#fff") + C(x + 34, -104, 7, "#fff")) + C(x - 20, -10, 11, "#ffd15c", "#4a4558", 3) + C(x + 20, -10, 11, "#ffd15c", "#4a4558", 3) + (i ? star(x, -34, 11, "#fff") : "")).join(""));
  add("jeux", "manege", "Manège", 400, 260, 240, sh(112) + E(0, -14, 112, 26, "#ffd9a5", "#c98f52", 4) + [-76, -26, 28, 78].map((x, i) => N(`M${x},-18 V-150`, "#e8b54c", 5) + `<g transform="translate(${x} ${-62 - (i % 2) * 22}) scale(.62)">${P("M-46,-4 C-48,-30 -20,-34 4,-30 C14,-56 40,-66 50,-54 C58,-42 48,-28 40,-24 C38,-4 20,4 -20,4 C-38,6 -46,2 -46,-4Z", ["#fff", "#f5b5d0", "#c9a9f2", "#a5dfe0"][i], "#8a6a7a", 3)}${N("M-26,4 V26 M24,0 V24", "#8a6a7a", 5)}${C(44, -46, 3.500, "#3a2430")}</g>`).join("") + P("M-128,-142 L0,-226 L128,-142 Q96,-122 64,-142 Q32,-122 0,-142 Q-32,-122 -64,-142 Q-96,-122 -128,-142Z", "#ff8fb5", "#b5476f", 4) + P("M-64,-142 L0,-226 L0,-142 Q-32,-122 -64,-142Z M64,-142 L0,-226 L128,-142 Q96,-122 64,-142Z", "#fff") + C(0, -230, 9, "#ffd84d", "#b5862c", 2));
  // --- activités
  add("activites", "peinture", "Coin peinture", 90, 130, 130, sh(50) + N("M-36,0 L-8,-116 M36,0 L8,-116 M0,-100 V-8", tr, 7) + R(-44, -104, 88, 66, 5, "#fff", tr, 4) + C(-20, -78, 10, "#ffd84d") + P("M-36,-44 Q-14,-74 6,-52 Q20,-70 38,-46Z", "#7fc46c") + P("M14,-88 q10,-8 18,2 q-8,8 -18,-2Z", "#8fd0f5") + [["#ff6f8f", 46], ["#5fa8f0", 60]].map(([c, x]) => R(x - 6, -16, 12, 16, 3, c, "#4a4558", 1.500)).join(""));
  add("activites", "picnic", "Pique-nique", 80, 190, 60, P("M-84,-4 L-60,-44 H60 L84,-4Z", "#ff8f8f", "#fff", 3) + N("M-74,-16 H74 M-66,-30 H66 M-40,-44 L-54,-4 M0,-44 V-4 M40,-44 L54,-4", "#fff", 3) + C(-22, -28, 13, "#fff3d9", "#c9a57a", 1.500) + star(-22, -28, 7, "#e5485a") + R(14, -40, 34, 22, 5, "#c98f52", "#8a5a30", 2) + N("M18,-40 Q31,-58 44,-40", "#8a5a30", 3), 1);
  add("activites", "glaces", "Marchand de glaces", 150, 160, 170, sh(66) + R(-56, -76, 112, 66, 10, "#fff0f5", "#d97a9c", 4) + P("M-56,-46 q14,14 28,0 q14,14 28,0 q14,14 28,0 q14,14 28,0 V-28 H-56Z", "#ffb3cf") + C(-32, -8, 14, "#8f7bea", "#4f3aa0", 3) + C(32, -8, 14, "#8f7bea", "#4f3aa0", 3) + N("M-50,-76 V-128 M50,-76 V-128", "#b5a8b5", 5) + P("M-70,-124 L-56,-152 H56 L70,-124 Q52,-112 35,-124 Q17,-112 0,-124 Q-17,-112 -35,-124 Q-52,-112 -70,-124Z", "#ff8fa8", "#b5476f", 3) + [-20, 4, 26].map((x, i) => P(`M${x - 7},-84 L${x},-64 L${x + 7},-84Z`, "#e8b46a") + C(x, -90, 10, ["#ffc9dd", "#c9f2d5", "#8a5a3a"][i])).join(""));
  add("activites", "scene", "Petite scène", 180, 240, 160, sh(108) + R(-100, -26, 200, 28, 6, "#b57a45", "#7a4a20", 4) + P("M-96,-26 V-128 Q0,-164 96,-128 V-26Z", "#5f4a8f") + P("M-96,-26 V-128 Q-60,-146 -44,-146 Q-50,-80 -76,-26Z M96,-26 V-128 Q60,-146 44,-146 Q50,-80 76,-26Z", "#e5485a", "#a8283a", 3) + star(0, -112, 13, "#ffd84d") + N("M0,-26 V-62", "#b9b3c9", 4) + C(0, -68, 8, "#4a4558") + [-60, -20, 20, 60].map(x => C(x, -8, 5, "#ffe27a")).join(""));
  add("activites", "bulles", "Machine à bulles", 70, 120, 150, sh(34) + R(-30, -48, 60, 48, 10, "#8fe0f5", "#3f86b0", 4) + R(-20, -60, 40, 14, 6, "#ffd15c", "#b5862c", 3) + [[-30, -84, 13], [8, -78, 9], [30, -104, 15], [-12, -116, 11], [12, -138, 9], [-40, -132, 8]].map(([x, y, q]) => C(x, y, q, "#e5f8ff99", "#8fc9ec", 2) + C(x - q * .3, y - q * .3, q * .25, "#fff")).join(""));
  add("activites", "telescope", "Télescope", 110, 110, 130, sh(38) + N("M0,-58 L-30,0 M0,-58 L30,0 M0,-58 V0", "#8a94a8", 6) + `<g transform="rotate(-32 0 -64)">${R(-42, -78, 84, 26, 9, "#5f6fc0", "#2f3a7a", 4)}${R(36, -83, 16, 36, 5, "#ffd15c", "#b5862c", 3)}</g>` + star(44, -118, 9, "#ffd84d") + star(-30, -112, 6, "#ffd84d"));
  add("activites", "fontaine", "Fontaine", 180, 200, 130, sh(88) + E(0, -14, 92, 24, "#d5dbe8", "#8a94a8", 4) + E(0, -20, 78, 17, "#8fd5f5") + R(-9, -76, 18, 58, 6, "#d5dbe8", "#8a94a8", 3) + E(0, -76, 40, 11, "#d5dbe8", "#8a94a8", 3) + N("M0,-80 C-4,-112 -34,-112 -38,-80 M0,-80 C4,-112 34,-112 38,-80 M0,-80 V-116 M-36,-70 C-50,-60 -56,-40 -56,-26 M36,-70 C50,-60 56,-40 56,-26", "#bfeaff", 5));
  add("activites", "lampions", "Guirlande de lampions", 60, 220, 130, N("M-98,0 V-104 M98,0 V-104", tr, 8) + N("M-98,-100 Q0,-60 98,-100", "#4a4558", 2.500) + [-66, -33, 0, 33, 66].map((x, i) => `<g transform="translate(${x} ${-68 - Math.abs(x) * .22})">${E(0, 0, 13, 15, ["#ff8fa8", "#ffd15c", "#8fd0f5", "#a5dfa0", "#c9a9f2"][i], "#ffffffaa", 2)}${R(-6, -18, 12, 5, 2, "#4a4558")}${R(-6, 13, 12, 4, 2, "#4a4558")}</g>`).join(""));
  add("activites", "banc", "Banc", 35, 120, 60, sh(52) + N("M-46,0 V-24 M46,0 V-24", "#6b7490", 7) + R(-56, -30, 112, 10, 4, "#c98f52", "#8a5a30", 2.500) + R(-56, -54, 112, 9, 4, "#c98f52", "#8a5a30", 2.500) + N("M-42,-30 V-52 M42,-30 V-52", "#6b7490", 5));
  add("activites", "niche", "Niche de Mia", 90, 120, 110, sh(50) + R(-44, -58, 88, 58, 6, "#ffd9a5", "#c98f52", 4) + P("M-56,-54 L0,-100 L56,-54Z", "#8f7bea", "#5f4ab5", 4) + P("M-20,0 V-24 a20,20 0 0 1 40,0 V0Z", "#5a3a2a") + P("M0,-66 l-6,-6 a5,5 0 0 1 6,-6 a5,5 0 0 1 6,6Z", "#fff") + E(58, -4, 14, 5, "#ff8fa8", "#b5476f", 2));
  add("activites", "squelette", "Squelette rigolo", 120, 110, 170, sh(30) + N("M0,0 V-20 M-22,0 H22", "#6b7490", 6) + N("M0,-112 V-58 M-18,-100 H18 M-15,-90 H15 M-12,-80 H12 M-20,-106 L-34,-76 L-26,-50 M20,-106 L36,-92 L44,-122 M-12,-56 H12 M-8,-56 L-14,-34 L-10,-12 M8,-56 L14,-34 L10,-12", "#8a7a5c", 8) + N("M0,-112 V-58 M-18,-100 H18 M-15,-90 H15 M-12,-80 H12 M-20,-106 L-34,-76 L-26,-50 M20,-106 L36,-92 L44,-122 M-12,-56 H12 M-8,-56 L-14,-34 L-10,-12 M8,-56 L14,-34 L10,-12", "#fffaf0", 5) + P("M-22,-140 C-22,-164 22,-164 22,-140 C22,-128 14,-126 12,-118 H-12 C-14,-126 -22,-128 -22,-140Z", "#fffaf0", "#8a7a5c", 3) + C(-9, -140, 5.500, "#3a3040") + C(9, -140, 5.500, "#3a3040") + N("M-8,-124 Q0,-118 8,-124", "#3a3040", 2.500) + P("M-14,-160 L0,-178 L14,-160Z", "#ff6f9c"));
  add("activites", "ballon", "Montgolfière", 350, 200, 260, sh(40) + P("M0,-250 C64,-250 92,-196 78,-148 C66,-112 34,-84 20,-66 H-20 C-34,-84 -66,-112 -78,-148 C-92,-196 -64,-250 0,-250Z", "#ff8fa8", "#b5476f", 4) + P("M0,-250 C22,-250 32,-196 28,-148 C24,-112 12,-84 8,-66 H-8 C-12,-84 -24,-112 -28,-148 C-32,-196 -22,-250 0,-250Z", "#ffd15c") + P("M-44,-224 C-70,-190 -62,-150 -44,-118 C-50,-150 -54,-190 -44,-224Z M44,-224 C70,-190 62,-150 44,-118 C50,-150 54,-190 44,-224Z", "#8fd0f5") + N("M-18,-66 L-18,-40 M18,-66 L18,-40", "#8a5a30", 3) + R(-24, -42, 48, 34, 8, "#c98f52", "#8a5a30", 4));
  // --- couleurs du parc : ciel haut, ciel bas, colline, herbe haut, herbe bas, reflets, chemin
  const T = [["prairie", "Prairie", 0, ["#bfe8ff", "#f3fbff", "#a5d98a", "#b5e08f", "#8fcc74", "#9ad67f", "#f3dcae"]], ["printemps", "Printemps rose", 150, ["#ffd5e8", "#fff5fa", "#f7c0d5", "#d5ecb0", "#b5dd95", "#f9d5e2", "#fff0d5"]], ["automne", "Automne doré", 150, ["#ffdfb5", "#fff6e5", "#e8a55c", "#ecc878", "#d9ab58", "#f0d28f", "#e8c08f"]], ["neige", "Neige", 180, ["#cfe3f7", "#f7fbff", "#e5eff9", "#f4f9ff", "#dbe9f7", "#ffffff", "#d5dfec"]], ["plage", "Plage", 180, ["#8fd9f5", "#e5faff", "#7fcbe8", "#fbe8bd", "#f2d99c", "#fff2d0", "#e8cf95"]], ["couchant", "Coucher de soleil", 200, ["#ff9f8a", "#ffe0a5", "#c98aa5", "#c5c97a", "#9aaa62", "#d9d28a", "#f0c08a"]], ["nuit", "Nuit étoilée", 250, ["#1f2a63", "#5f5fae", "#2f4f6b", "#3f7a6b", "#2f5f5a", "#4a8a78", "#8f86ae"]], ["bonbon", "Pays des bonbons", 300, ["#e5d0ff", "#fff0fb", "#ffb3d9", "#c9f2e0", "#a5e5d0", "#ffd9ec", "#fff0c9"]]].map(([id, n, p, c]) => ({ id, n, p, c }));
  window.PARC = { list: L, byId: Object.fromEntries(L.map(x => [x.id, x])), themes: T, CATS: { arbres: "Arbres et fleurs", jeux: "Jeux", activites: "Activités", themes: "Couleurs" }, svg: (x, cls = "") => `<svg xmlns="http://www.w3.org/2000/svg" ${cls ? `class="${cls}" ` : ""}viewBox="${-x.w / 2} ${-x.h} ${x.w} ${x.h + 14}">${x.s}</svg>` };
})();

;
"use strict";
// ============================================================================
//  LE PARC, SUITE : environ 150 jeux et coins de garderie à acheter avec les XP.
//  Rien n'est installé au départ. Chaque élément a son animation : on découvre
//  à quoi il sert en regardant un enfant l'utiliser (d = ce que fait l'enfant).
//  À charger juste après parc.js. app.js lit PARC.acts(U) et PARC.live(U).
// ============================================================================
(function () {
  const PQ = window.PARC; if (!PQ) return;
  const L = PQ.list;
  // ---------- dessins SVG (posés sur le sol en 0,0) ----------
  const C = (x, y, r, f, s = "", w = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
  const E = (x, y, rx, ry, f, s = "", w = 2) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
  const R = (x, y, w, h, r, f, s = "", k = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${k}"` : ""}/>`;
  const P = (d, f, s = "", w = 2) => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""}/>`;
  const N = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const T = (x, y, s, z, c, extra = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" font-weight="900" fill="${c}" font-family="Nunito,sans-serif"${extra}>${s}</text>`;
  const sh = w => E(0, 2, w, w * .16, "#2f5a2a").replace("/>", ' opacity=".22"/>');
  const star = (x, y, r, f) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += (i ? "L" : "M") + (x + q * Math.cos(a)).toFixed(1) + "," + (y + q * Math.sin(a)).toFixed(1); } return P(d + "Z", f); };
  const heart = (x, y, r, f) => P(`M${x},${y + r * .9} C${x - r * 1.6},${y - r * .1} ${x - r * .9},${y - r * 1.3} ${x},${y - r * .45} C${x + r * .9},${y - r * 1.3} ${x + r * 1.6},${y - r * .1} ${x},${y + r * .9}Z`, f);
  const WOOD = "#c98f52", WD = "#8a5a30", MET = "#8a94a8", MD = "#5a6478", INK = "#4a4558";
  const RB = ["#ff6f8f", "#ffb45c", "#ffd84d", "#74d68c", "#5fb5f0", "#b48cf2"];
  const table = (w, h, top, leg = WD) => N(`M${-w / 2 + 8},${-h} V0 M${w / 2 - 8},${-h} V0`, leg, 6) + R(-w / 2, -h - 8, w, 10, 4, top, leg, 2);
  const post = (x, h, c = WOOD) => N(`M${x},0 V${-h}`, c, 9);

  // ---------- catalogue ----------
  const ACT = {}, LIVE = {};
  const add = (c, id, n, p, w, h, s, o = {}, act, live) => { if (PQ.byId[id]) return; const x = { id, c, n, p, w, h, s, flat: !!o.flat, d: o.d || "", seats: o.seats || 1, bb: !!o.bb, big: !!o.big, hide: !!o.hide }; L.push(x); PQ.byId[id] = x; if (act) ACT[id] = act; if (live) LIVE[id] = live; };
  // les anciens éléments : nouveaux rayons, et ce que les enfants en font
  const OLD = { trampo: ["exterieur", "saute sur place en levant les bras, de plus en plus haut !"], tourniquet: ["exterieur", "s'accroche à la barre et tourne, tourne, tourne…"], ressort: ["exterieur", "se balance d'avant en arrière sur le cheval à ressort."], gonflable: ["exterieur", "rebondit dans tous les sens en tombant sur les fesses."], marelle: ["exterieur", "saute à cloche-pied de case en case, jusqu'au ciel."], balles: ["exterieur", "plonge dedans : seule sa tête dépasse au milieu des balles !"], arceau: ["exterieur", "se suspend sous les arceaux et se balance."], train: ["exterieur", "monte dans le petit train et fait tchou-tchou."], manege: ["exterieur", "fait des tours de manège en montant et en descendant sur son cheval."],
    basket: ["sport", "lance le ballon… et panier !"], foot: ["sport", "tire au but pendant qu'un copain plonge pour arrêter la balle."], tipi: ["imitation", "s'assoit à l'intérieur avec une lampe de poche."], peinture: ["arts", "peint sur une grande feuille avec un gros pinceau."], scene: ["arts", "chante à tue-tête devant un public imaginaire."], bulles: ["arts", "sautille au milieu des bulles pour les faire éclater."],
    picnic: ["vie", "s'assoit sur la nappe et grignote son goûter."], glaces: ["vie", "choisit une glace et la lèche avec gourmandise."], banc: ["vie", "s'assoit sur le banc pour se reposer un peu."], telescope: ["calme", "colle son œil au télescope pour regarder le ciel."], fontaine: ["deco", "trempe ses mains dans la fontaine et s'éclabousse."], lampions: ["deco", ""], niche: ["deco", "vient faire un gros câlin à Mia, la chatte de la garderie."], squelette: ["deco", "compte les os du squelette en les montrant du doigt."], ballon: ["deco", ""], potager: ["arbres", "arrose les légumes du potager."] };
  for (const x of L) { const o = OLD[x.id]; if (o) { x.c = o[0]; x.d = o[1]; } if (x.c === "jeux") x.c = "exterieur"; if (x.c === "activites") x.c = "deco"; }
  PQ.byId.foot.seats = 2; PQ.byId.tipi.seats = 2; PQ.byId.gonflable.seats = 3; PQ.byId.balles.bb = true; PQ.byId.balles.seats = 2; PQ.byId.picnic.seats = 2; PQ.byId.banc.seats = 2; PQ.byId.manege.seats = 3; PQ.byId.train.seats = 2;
  PQ.CATS = { exterieur: "Jeux d'extérieur", sport: "Ballons et sport", arts: "Arts et musique", imitation: "Imitation", calme: "Coins calmes", nature: "Nature et météo", vie: "Vie de garderie", arbres: "Arbres et fleurs", deco: "Décorations", themes: "Couleurs" };

  // ---------- outils d'animation (coordonnées de l'élément, sol en 0,0) ----------
  let U = null;
  const MEM = new WeakMap(), mem = i => { let o = MEM.get(i); if (!o) MEM.set(i, o = {}); return o; };
  const cl = v => Math.max(0, Math.min(1, v)), lerp = (a, b, p) => a + (b - a) * cl(p), ease = p => p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p), sin = Math.sin, cos = Math.cos, abs = Math.abs, PI = Math.PI;
  // images clés : [p, x, y, {r, sy, sx, hop, air, back, cut, piv}]
  const kf = (K, p) => { let n = 0; while (n < K.length - 2 && p > K[n + 1][0]) n++; const a = K[n], b = K[n + 1] || a, u = ease(cl((p - a[0]) / ((b[0] - a[0]) || 1))), ea = a[3] || {}, eb = b[3] || {};
    const o = { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u) }; for (const q of ["r", "sy", "sx", "hop"]) { const d = q === "sy" || q === "sx" ? 1 : 0, va = ea[q] ?? d, vb = eb[q] ?? d; if (va !== d || vb !== d) o[q] = lerp(va, vb, u); } for (const q of ["air", "back", "cut", "piv", "z"]) if (ea[q] != null) o[q] = ea[q]; return o; };
  // une activité, transformée pour le parc (miroir, échelle, profondeur)
  const mk = (i, k, o) => { const fx = i.f ? -1 : 1, X = d => i.x + fx * d * k, Y = d => i.y + d * k;
    return { at: [X(o.at[0]), Y(o.at[1])], end: o.end ? [X(o.end[0]), Y(o.end[1])] : null, dur: o.dur || 10, big: o.big,
      f: (t, p, H) => { const q = o.f(t, p, H / k) || {}; return { x: X(q.x || 0), y: Y(q.y || 0), z: q.back ? i.y - 1 : q.z != null ? Y(q.z) : Math.max(i.y + 1, Y(q.y || 0) + 1), r: (q.r || 0) * fx, sy: q.sy, sx: q.sx, hop: (q.hop || 0) * k, air: q.air, cut: q.cut != null ? Y(q.cut) : null, piv: (q.piv || 0) * k }; },
      post: o.post ? (g, s, H, t, p, sp) => { g.save(); g.translate(i.x, i.y); g.scale(fx * k, k); try { o.post(g, { x: (s.x - i.x) / (fx * k), y: (s.y - i.y) / k, hop: (s.hop || 0) / k, r: (s.r || 0) * fx }, H / k, t, p, sp, fx); } catch (e) { } g.restore(); } : null };
  };
  const A = (id, fn) => { ACT[id] = fn; };
  // archétypes
  const stand = (x, y, o = {}) => ({ at: o.at || [x, y], end: o.end, dur: o.dur || 9, big: o.big, post: o.post, f: (t, p, H) => ({ x: x + (o.wx ? sin(t * (o.ws || 2)) * o.wx : 0), y, r: (o.r ? sin(t * (o.rs || 3)) * o.r : 0) + (o.r0 || 0), hop: o.hop ? abs(sin(t * (o.hs || 5))) * o.hop : 0, sy: o.sy, sx: o.sx, back: o.back, cut: o.cut, air: o.air }) });
  const seq = (K, o = {}) => ({ at: o.at || [K[0][1], K[0][2]], end: o.end || [K[K.length - 1][1], K[K.length - 1][2]], dur: o.dur || 10, big: o.big, post: o.post, f: (t, p, H) => { const q = kf(K, p); if (o.fx) Object.assign(q, o.fx(t, p, H, q) || {}); return q; } });
  const loop = (pts, o = {}) => { const seg = pts.map((a, n) => { const b = pts[(n + 1) % pts.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); }), tot = seg.reduce((a, b) => a + b, 0);
    const at = d => { d = ((d % tot) + tot) % tot; let n = 0; while (d > seg[n]) { d -= seg[n]; n++; } const a = pts[n], b = pts[(n + 1) % pts.length], u = d / seg[n]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, b[0] - a[0]]; };
    return { at: o.at || pts[0], end: o.end || pts[0], dur: o.dur || 12, post: o.post, f: (t, p, H) => { const [x, y, dx] = at(t * (o.v || 60) + (o.off || 0)); return { x, y, dir: dx, sy: o.sy, hop: o.hop ? abs(sin(t * (o.hs || 8))) * o.hop : 0, r: o.r ? sin(t * 8) * o.r : 0, sx: o.turn ? (dx < 0 ? -1 : 1) : 1 }; }, pos: at };
  };
  // dessin sur la toile (coordonnées locales)
  const cc = (g, x, y, r, f, s, w) => { g.beginPath(); g.arc(x, y, Math.max(.1, r), 0, 7); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = w || 2; g.stroke(); } };
  const el = (g, x, y, rx, ry, f, s, w, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, 7); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = w || 2; g.stroke(); } };
  const rr = (g, x, y, w, h, r, f, s, lw) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw || 2; g.stroke(); } };
  const ln = (g, pts, s, w, f) => { g.beginPath(); pts.forEach(([x, y], n) => n ? g.lineTo(x, y) : g.moveTo(x, y)); if (f) { g.closePath(); g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = w || 2; g.lineCap = "round"; g.lineJoin = "round"; g.stroke(); } };
  const qd = (g, x0, y0, cx, cy, x1, y1, s, w) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.strokeStyle = s; g.lineWidth = w || 2; g.lineCap = "round"; g.stroke(); };
  const tx = (g, s, x, y, z, c, fx = 1, stroke = true) => { g.save(); g.translate(x, y); g.scale(fx, 1); g.font = `900 ${z}px Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; if (stroke) { g.lineWidth = z / 4; g.strokeStyle = "rgba(255,255,255,.95)"; g.lineJoin = "round"; g.strokeText(s, 0, 0); } g.fillStyle = c || "#3a2a55"; g.fillText(s, 0, 0); g.restore(); };
  const em = (g, s, x, y, z, fx = 1, a = 1) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(fx, 1); g.font = `${z}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 0, 0); g.restore(); };
  const rise = (g, glyphs, x, y, t, fx, o = {}) => { const n = o.n || 3; for (let m = 0; m < n; m++) { const u = (t * (o.sp || .55) + m / n) % 1; em(g, glyphs[m % glyphs.length], x + sin(u * 6 + m) * (o.wx || 12) + (m - (n - 1) / 2) * (o.dx || 14), y - u * (o.h || 60), (o.z || 18) * (1 - u * .3), fx, 1 - u); } };
  const head = (s, H) => [s.x, s.y - (s.hop || 0) - H * .84];
  const hand = (s, H, side = 1) => [s.x + side * H * .2, s.y - (s.hop || 0) - H * .48];
  const ball = (g, x, y, r, c) => cc(g, x, y, r, c || "#fff", "#4a4558", Math.max(1, r * .18));
  const bubble = (g, s, x, y, z, fx) => { g.save(); g.translate(x, y); g.font = `900 ${z}px Nunito, sans-serif`; const w = g.measureText(s).width + z; rr(g, -w / 2, -z * .9, w, z * 1.7, z * .8, "#fff", "#c9b8e8", 2); ln(g, [[-z * .3, z * .78], [-z * .1, z * 1.3], [z * .25, z * .78]], null, 0, "#fff"); g.restore(); tx(g, s, x, y - z * .05, z, "#3a2a55", fx, false); };
  // la toile de l'enfant lui-même (pour les miroirs, reflets…)
  const sprite = (g, sp, x, y, H, sx = 1, sy = 1) => { if (!sp) return; const im = sp.mip[0], w = sp.w * H, h = sp.h * H; g.save(); g.translate(x, y); g.scale(sx, sy); g.drawImage(im, -w * sp.cx, -h * sp.by, w, h); g.restore(); };
  const users = (us, i, k) => us.map(q => ({ q, j: q.act.seat || 0, x: (q.s.x - i.x) / ((i.f ? -1 : 1) * k), y: (q.s.y - i.y) / k, t: q.act.t, p: q.act.t / q.act.dur }));
  const H0 = { add, A, LIVE, stand, seq, loop, kf, mk, mem, cl, lerp, ease, cc, el, rr, ln, qd, tx, em, rise, head, hand, ball, bubble, sprite, users, C, E, R, P, N, T, sh, star, heart, table, post, WOOD, WD, MET, MD, INK, RB, U: () => U };
  PQ._h = H0;
  PQ.acts = u => { U = u; const out = {}; for (const id in ACT) out[id] = (i, k, j) => mk(i, k, ACT[id](i, k, j || 0)); return out; };
  PQ.live = u => { U = u; return LIVE; };
})();
// ======================== 1. JEUX D'EXTÉRIEUR ET STRUCTURES ========================
(function () {
  const PQ = window.PARC, H = PQ && PQ._h; if (!H) return;
  const { add, A, stand, seq, loop, mem, cl, lerp, cc, el, rr, ln, qd, tx, em, rise, head, hand, ball, bubble, users, C, E, R, P, N, T, sh, star, heart, table, post, WOOD, WD, MET, MD, INK, RB } = H;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs, PI = Math.PI;
  const X = "exterieur";

  // le toboggan droit
  add(X, "toboggan", "Toboggan", 140, 280, 200, sh(120) + N("M-112,0 V-150 M-72,0 V-150", "#8f7bea", 9) + N("M-112,-30 H-72 M-112,-62 H-72 M-112,-94 H-72 M-112,-126 H-72", "#ffd15c", 6) + R(-122, -160, 84, 14, 6, "#ff9fc0", "#c9608a", 2) + P("M-124,-160 L-80,-196 L-36,-160Z", "#5fa8f0", "#3a78c0", 2) + P("M-42,-156 C10,-150 40,-40 128,-14 L128,0 C40,-20 0,-110 -42,-128Z", "#ff8f5c", "#c9602c", 2) + N("M-40,-156 C12,-148 42,-40 126,-14", "#fff", 5),
    { d: "monte à l'échelle et glisse jusqu'en bas, les bras en l'air !" },
    () => seq([[0, -92, 6], [.32, -92, -150, { r: .04 }], [.42, -60, -152, { sy: .86 }], [.72, 118, -8, { r: .42, sy: .84, air: 1 }], [.8, 140, 8], [1, 146, 10, { hop: 8 }]], { dur: 7, fx: (t, p) => p < .32 ? { r: sin(t * 9) * .06 } : p > .8 ? { hop: abs(sin(t * 7)) * 10 } : {} }));

  // le toboggan en spirale
  add(X, "spirale", "Toboggan en spirale", 220, 220, 240, sh(100) + R(-14, -210, 28, 210, 8, "#8fd0f5", "#3a78c0", 3) + R(-40, -220, 80, 16, 6, "#ffd15c", "#b5862c", 2) + P("M-40,-220 L0,-252 L40,-220Z", "#e5485a", "#a8283a", 2) + [0, 1, 2].map(n => P(`M${n % 2 ? 80 : -80},${-170 + n * 60} C${n % 2 ? 100 : -100},${-140 + n * 60} ${n % 2 ? -100 : 100},${-140 + n * 60} ${n % 2 ? -80 : 80},${-110 + n * 60}`, "none", "#ff8f5c", 14)).join("") + N("M-80,-170 C-100,-140 100,-140 80,-110 C100,-80 -100,-80 -80,-50 C-100,-20 100,-20 96,-4", "#fff", 4),
    { d: "tourne, tourne en glissant… et ressort un peu étourdi !" },
    () => seq([[0, -30, 10], [.25, -10, -220, { back: 1 }], [.3, 0, -222, { back: 1 }], [.82, 96, -4, { sy: .84, air: 1 }], [.86, 110, 12], [1, 116, 14]], { dur: 9, fx: (t, p, H, q) => p > .3 && p < .82 ? (u => ({ x: cos(u * PI * 6) * 86 * (u < .95 ? 1 : 1.1), y: -220 + u * 214 + sin(u * PI * 6) * 14, r: sin(u * PI * 6) * .25, z: sin(u * PI * 6) > 0 ? 2 : -2, back: sin(u * PI * 6) <= 0 ? 1 : 0 }))((p - .3) / .52) : p > .86 ? { r: sin(t * 5) * .14 } : {}, post: (g, s, H, t, p, sp, fx) => { if (p > .86) rise(g, ["💫", "⭐"], s.x, s.y - H * 1.02, t, fx, { n: 2, sp: 1.2, h: 16, wx: 22, z: 16 }); } }));

  // la bascule (tape-cul) : deux places
  const tilt = () => sin((window.PK ? PK.T : 0) * 1.9) * .3;
  add(X, "bascule", "Bascule (tape-cul)", 120, 260, 90, sh(110) + P("M-20,0 L0,-30 L20,0Z", "#8f7bea", "#5f4ab5", 2) + E(0, 2, 30, 6, "#7a6b9a"),
    { d: "monte et descend à tour de rôle avec un copain.", seats: 2 },
    (i, k, j) => ({ at: [j ? 118 : -118, 14], dur: 12, f: (t, p, H) => { const a = tilt(), q = j ? 1 : -1; return { x: q * 102 * cos(a), y: -34 + q * 102 * sin(a) + 8, sy: .78, r: a * .6, air: 1, z: 4 }; } }),
    (g, T, us) => { if (!us.length && !g) return; const a = us.length ? sin(T * 1.9) * .3 : .3 * .6; g.save(); g.translate(0, -30); g.rotate(a); rr(g, -128, -6, 256, 12, 6, "#ffb45c", "#b5762c", 2); [-110, 110].forEach((x, n) => { ln(g, [[x, -6], [x, -26]], "#5fa8f0", 5); ln(g, [[x - 8, -26], [x + 8, -26]], "#5fa8f0", 5); rr(g, x + (n ? -22 : 2), -10, 20, 6, 3, "#e5485a"); }); g.restore(); });

  // le tunnel chenille
  add(X, "tunnel", "Tunnel chenille", 110, 260, 90, sh(120) + [-90, -45, 0, 45, 90].map((x, n) => E(x, -36, 30, 38, RB[n], "#ffffff", 3)).join("") + E(-118, -36, 18, 34, "#3a2a40") + C(124, -64, 24, "#74d68c", "#3f9a5a", 3) + C(116, -70, 5, "#fff") + C(132, -70, 5, "#fff") + C(116, -70, 2.4, "#2a1a14") + C(132, -70, 2.4, "#2a1a14") + N("M114,-54 Q124,-46 134,-54", "#2a1a14", 2) + N("M114,-88 l-6,-16 M134,-88 l6,-16", "#3f9a5a", 3) + C(108, -104, 4, "#ff6f8f") + C(140, -104, 4, "#ff6f8f"),
    { d: "rampe à quatre pattes d'un bout à l'autre du tunnel.", bb: true },
    () => seq([[0, -150, 10, { sy: .62 }], [.12, -118, 4, { sy: .6 }], [.2, -100, 4, { sy: .6, back: 1 }], [.85, 100, 4, { sy: .6, back: 1 }], [.9, 130, 10, { sy: .62 }], [1, 150, 12, { hop: 10 }]], { dur: 10, fx: (t, p) => ({ r: sin(t * 8) * .05 }) }));

  // la cabane en bois
  add(X, "cabane", "Cabane en bois", 200, 190, 200, sh(90) + R(-80, -130, 160, 130, 6, "#e8b47a", WD, 4) + N("M-80,-100 H80 M-80,-70 H80 M-80,-40 H80", "#c98f52", 2) + P("M-96,-124 L0,-196 L96,-124Z", "#c0504a", "#7a2a2a", 4) + P("M-62,0 V-62 a20,20 0 0 1 40,0 V0Z", "#8a5a30", WD, 3) + C(-30, -32, 3, "#ffd15c") + R(14, -110, 46, 40, 3, "#bfe6fb", WD, 3) + R(14, -72, 46, 5, 2, WD),
    { d: "entre dans la cabane, ouvre les volets et fait coucou par la fenêtre !" },
    i => seq([[0, -42, 14], [.15, -42, 4, { back: 1 }], [.25, 37, -72, { back: 0, cut: -72 }], [.75, 37, -72, { cut: -72 }], [.85, -42, 4, { back: 1 }], [1, -42, 16]], { dur: 11, fx: (t, p, H, q) => { mem(i).open = p > .22 && p < .8; return p > .25 && p < .75 ? { y: -74 + H * .55, cut: -72, r: sin(t * 4) * .1 } : p > .15 && p < .25 ? { back: 1, y: 4, x: -42 } : p >= .75 && p < .85 ? { back: 1 } : {}; }, post: (g, s, H, t, p, sp, fx) => { if (p > .3 && p < .72) tx(g, "Coucou !", 70, -150 + sin(t * 3) * 3, 15, "#e5485a", fx); } }),
    (g, T, us, i) => { const o = mem(i).open && us.length; [[14, -1], [60, 1]].forEach(([x, q]) => { if (o) rr(g, x + (q < 0 ? -22 : 0), -110, 22, 40, 2, "#7fc46c", "#3f8a3c", 2); else rr(g, x + (q < 0 ? 0 : -23), -110, 23, 40, 2, "#7fc46c", "#3f8a3c", 2); }); });

  // le pont suspendu
  add(X, "pont", "Pont suspendu", 170, 320, 150, sh(150) + [-150, 150].map(x => N(`M${x},0 V-110`, WOOD, 10) + C(x, -112, 7, WD)).join(""),
    { d: "traverse le pont en équilibre : il bouge à chaque pas !" },
    () => ({ at: [-160, 10], end: [160, 12], dur: 10, f: (t, p, H) => { const u = cl((p - .08) / .84), x = -150 + u * 300; return { x, y: -40 + 24 * sin(u * PI) + sin(t * 5) * 2, r: sin(t * 4) * .14, air: 1, z: 3 }; } }),
    (g, T, us) => { const u = us[0], ux = u ? (u.s.x - 0) : 0, sw = us.length ? sin(T * 5) * 3 : 0; const sag = x => -40 + 24 * cos(x / 300 * PI) * 1 + sw * cos(x / 300 * PI); ln(g, Array.from({ length: 11 }, (_, n) => { const x = -150 + n * 30; return [x, -104 + 22 * cos(x / 300 * PI) + sw]; }), "#c98f52", 3); for (let n = 0; n < 15; n++) { const x = -140 + n * 20; rr(g, x - 8, sag(x) - 4, 16, 7, 2, "#d9a56a", WD, 1.5); ln(g, [[x, sag(x) - 4], [x, -100 + 22 * cos(x / 300 * PI) + sw]], "#c98f5288", 1.5); } });

  // la toile d'araignée en cordes
  add(X, "toile", "Toile d'araignée en cordes", 160, 220, 210, sh(100) + N("M-100,0 V-190 M100,0 V-190 M-100,-190 H100", "#e5485a", 9) + [20, 45, 70].map(r => P(`M0,${-100 - r} L${r},-100 L0,${-100 + r} L${-r},-100Z`, "none", "#ffd15c", 4)).join("") + N("M0,-190 V-4 M-100,-100 H100 M-96,-186 L96,-14 M96,-186 L-96,-14", "#ffd15c", 4) + C(0, -100, 8, "#e5485a"),
    { d: "grimpe jusqu'au milieu de la toile… puis redescend tout doucement." },
    () => seq([[0, -10, 14], [.45, -6, -64, { air: 1, r: -.05 }], [.6, 4, -66, { air: 1, r: .05 }], [1, 10, 14]], { dur: 10, fx: (t, p) => ({ r: sin(t * 5) * .08 }) }));

  // le tourniquet assis (bol)
  add(X, "bol", "Tourniquet bol", 150, 150, 80, sh(66) + E(0, -4, 40, 9, MET, MD, 2),
    { d: "s'assoit dans le bol et tourne sur lui-même." },
    i => ({ at: [0, 12], dur: 9, f: (t, p, H) => { mem(i).a = t * 3; return { x: 0, y: -18 + H * .3, cut: -40, sy: .9, sx: cos(t * 3) > 0 ? 1 : -1, air: 1, z: 4 }; } }),
    (g, T, us, i) => { const a = us.length ? mem(i).a || 0 : 0; el(g, 0, -40, 64, 18, "#5fa8f0", "#2f6fb0", 3); g.save(); g.beginPath(); g.ellipse(0, -40, 62, 17, 0, 0, 7); g.clip(); for (let n = 0; n < 6; n++) { const x = ((n * 40 + a * 30) % 240) - 120; rr(g, x, -60, 18, 40, 0, RB[n]); } g.restore(); el(g, 0, -40, 50, 12, "#2f6fb0"); });

  // la tyrolienne basse
  add(X, "tyrolienne", "Tyrolienne", 220, 340, 180, sh(160) + N("M-160,0 V-170 M160,0 V-140 M-160,-166 L160,-136", WOOD, 9).replace('stroke-width="9"', 'stroke-width="9"') + N("M-160,-166 L160,-136", "#5a5468", 3) + E(160, -4, 30, 8, "#7fc46c"),
    { d: "s'accroche à la poignée et glisse d'un poteau à l'autre !" },
    i => ({ at: [-150, 14], end: [170, 14], dur: 8, f: (t, p, H) => { const u = cl((p - .12) / .7) ** 1.4, x = -150 + u * 300, cy = -166 + (x + 160) / 320 * 30 + 6; mem(i).x = x; return p < .12 ? { x: -150, y: lerp(14, cy + H * 1.02, p / .12) } : p > .85 ? { x: 160, y: lerp(cy + H, 14, (p - .85) / .15), hop: abs(sin(t * 8)) * 6 } : { x, y: cy + H * 1.02, r: sin(t * 3) * .1, piv: H, air: 1, z: 6 }; } }),
    (g, T, us, i) => { const x = us.length ? mem(i).x ?? -150 : -150, y = -166 + (x + 160) / 320 * 30; rr(g, x - 9, y - 4, 18, 12, 4, "#ffd15c", "#b5862c", 2); ln(g, [[x, y + 8], [x, y + 26]], "#5a5468", 3); rr(g, x - 16, y + 24, 32, 6, 3, "#e5485a"); });

  // le mur d'escalade
  add(X, "escalade", "Mur d'escalade", 190, 200, 210, sh(96) + P("M-80,0 L-60,-190 H60 L80,0Z", "#fff0d9", WOOD, 4) + [[-40, -30], [20, -46], [-20, -74], [40, -96], [-34, -118], [10, -140], [-10, -170], [38, -160], [-50, -70], [52, -30]].map(([x, y], n) => E(x, y, 9, 7, RB[n % 6], "#00000033", 1.5)).join("") + R(-66, -198, 132, 10, 4, WD),
    { d: "grimpe tout en haut du mur en s'accrochant aux prises colorées." },
    () => seq([[0, 0, 16], [.15, -10, 6], [.6, 8, -120, { air: 1 }], [.7, 0, -126, { air: 1, hop: 4 }], [.9, 0, 6], [1, -6, 16]], { dur: 11, fx: (t, p) => p > .15 && p < .6 ? { r: sin(t * 6) * .1, x: sin(t * 3) * 14 } : {}, post: (g, s, H, t, p, sp, fx) => { if (p > .6 && p < .72) tx(g, "Tout en haut !", s.x, s.y - H * 1.15 - s.hop, 14, "#e5485a", fx); } }));

  // le parcours d'équilibre (rondins)
  add(X, "rondins", "Parcours de rondins", 110, 320, 70, [-130, -78, -26, 26, 78, 130].map((x, n) => R(x - 18, -24 - (n % 3) * 10, 36, 24 + (n % 3) * 10, 4, "#c98f52", WD, 3) + E(x, -24 - (n % 3) * 10, 18, 6, "#e8c08f", WD, 2)).join(""),
    { d: "marche sur les rondins en écartant les bras pour ne pas tomber." },
    () => ({ at: [-150, 8], end: [150, 10], dur: 10, f: (t, p, H) => { const u = cl((p - .05) / .9), x = -130 + u * 260, n = Math.round((x + 130) / 52), hgt = 24 + (n % 3) * 10, hop = abs(sin(u * PI * 5)) * 10; return { x, y: -hgt + 2, hop, r: sin(t * 5) * .2, z: 4 }; } }));

  // la balançoire nid d'oiseau : deux enfants allongés
  const SWG = (i, a) => { mem(i).a = a; };
  add(X, "nid", "Balançoire nid d'oiseau", 230, 280, 210, sh(130) + N("M-130,0 L-100,-200 L-70,0 M130,0 L100,-200 L70,0 M-104,-196 H104", "#8f7bea", 10),
    { d: "s'allonge avec un copain dans le grand panier rond et se balance.", seats: 2 },
    (i, k, j) => ({ at: [j ? 50 : -50, 20], dur: 14, f: (t, p, H) => { const a = sin((window.PK ? PK.T : t) * 1.6) * .32, L = 150, x = sin(a) * L + (j ? 26 : -26), y = -196 + cos(a) * L - 8; SWG(i, a); return { x, y: y + H * .18, r: (j ? 1.35 : -1.35) + a, piv: H * .45, air: 1, z: 8 }; } }),
    (g, T, us, i) => { const a = us.length ? mem(i).a || 0 : 0, L = 150, x = sin(a) * L, y = -196 + cos(a) * L; [-40, 40].forEach(d => ln(g, [[d * .6, -196], [x + d, y - 6]], "#6b6478", 3)); el(g, x, y, 62, 16, "#ff9f5c", "#c9602c", 4); el(g, x, y - 2, 52, 10, "#ffd15c"); for (let n = -50; n <= 50; n += 14) ln(g, [[x + n, y - 10], [x + n * 1.05, y + 12]], "#c9602c88", 2); });

  // la balançoire pneu
  add(X, "pneu", "Balançoire pneu", 140, 180, 210, sh(80) + N("M-80,0 L-60,-200 M80,0 L60,-200 M-66,-198 H66", WOOD, 9),
    { d: "s'assoit dans le pneu et se balance en tournant doucement." },
    i => ({ at: [0, 20], dur: 12, f: (t, p, H) => { const a = sin(t * 2) * .35 * Math.min(1, t / 2) * Math.min(1, (12 - t) / 2), x = sin(a) * 130, y = -198 + cos(a) * 130 + 34; mem(i).a = a; return { x, y: y + H * .05, r: -a * .7, sx: cos(t * 1.2) > -.2 ? 1 : -1, piv: H * .3, air: 1, z: 6 }; } }),
    (g, T, us, i) => { const a = us.length ? mem(i).a || 0 : 0, x = sin(a) * 130, y = -198 + cos(a) * 130; ln(g, [[0, -198], [x, y]], "#6b6478", 3); ln(g, [[x - 20, y + 22], [x, y], [x + 20, y + 22]], "#6b6478", 2.5); el(g, x, y + 34, 36, 13, "#3a3640", "#1a1820", 3); el(g, x, y + 34, 18, 6, "#6b6478"); });

  // le bac à gravier et sa pelleteuse
  add(X, "pelleteuse", "Bac à gravier et pelleteuse", 190, 260, 150, E(0, -8, 126, 26, "#c9b89a", "#8a7a6a", 4) + Array.from({ length: 30 }, (_, n) => C(-110 + (n * 47) % 220, -12 + (n * 11) % 16, 3, ["#b5a58a", "#9a8a72", "#d9cbb0"][n % 3])).join("") + R(-40, -60, 50, 40, 6, "#ffd15c", "#b5862c", 3) + R(-56, -24, 80, 14, 5, INK) + C(-40, -12, 9, INK) + C(10, -12, 9, INK) + R(-36, -86, 26, 30, 4, "#ffe27a", "#b5862c", 2) + N("M-26,-60 L-30,-74 M-16,-60 L-12,-74", "#e5485a", 3),
    { d: "actionne les deux manettes de la pelleteuse pour creuser le gravier.", big: true },
    i => stand(-14, -54, { dur: 12, sy: .82, r: .06, rs: 4, post: (g, s, H, t) => { mem(i).dig = t; }, at: [-60, 14], end: [-60, 16], z: 0 }),
    (g, T, us, i) => { const t = us.length ? mem(i).dig || 0 : 0, a = -.5 + sin(t * 1.4) * .45, b = .6 + sin(t * 1.4 + 1) * .5; g.save(); g.translate(10, -50); g.rotate(a); rr(g, 0, -6, 70, 12, 5, "#ffb45c", "#b5762c", 2); g.translate(70, 0); g.rotate(b); rr(g, 0, -5, 50, 10, 4, "#ffb45c", "#b5762c", 2); g.translate(50, 0); ln(g, [[-4, 0], [10, 18], [26, 14], [22, -4]], INK, 2, "#8a94a8"); if (sin(t * 1.4) > .6) [0, 1, 2].forEach(n => cc(g, 8 + n * 6, 10, 3, "#b5a58a")); g.restore(); });

  // le morpion géant rotatif
  add(X, "morpion", "Morpion géant rotatif", 140, 180, 190, sh(84) + N("M-80,0 V-180 M80,0 V-180", WOOD, 9) + R(-80, -186, 160, 12, 5, WD) + [-130, -86, -42].map(y => N(`M-80,${y} H80`, WD, 4)).join(""),
    { d: "fait tourner les cylindres pour aligner trois croix ou trois ronds." },
    i => stand(0, 18, { dur: 12, r: .07, rs: 3, hop: 4, hs: 4, post: (g, s, H, t, p, sp, fx) => { mem(i).t = t; if (p > .85) tx(g, "Gagné !", s.x, s.y - H * 1.1, 15, "#e5485a", fx); } }),
    (g, T, us, i) => { const t = us.length ? mem(i).t || 0 : 0; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = -50 + c * 50, y = -152 + r * 44, ph = t * 1.5 + r * 2 + c * 3.1, sp = Math.floor(ph / PI) % 3, ww = abs(cos(ph)); rr(g, x - 20 * ww, y - 18, 40 * ww + .5, 36, 6, ["#ffd9a5", "#c9f0d5", "#d5e4ff"][sp], WD, 2); if (ww > .3) { g.save(); g.translate(x, y); g.scale(ww, 1); if (sp === 1) cc(g, 0, 0, 10, null, "#3f9a5a", 5); else if (sp === 2) { ln(g, [[-9, -9], [9, 9]], "#3f6fd9", 5); ln(g, [[9, -9], [-9, 9]], "#3f6fd9", 5); } g.restore(); } } });

  // la table d'eau à écluses
  add(X, "tableEau", "Table d'eau à écluses", 160, 220, 120, sh(100) + N("M-90,0 V-70 M90,0 V-70 M-70,0 V-70 M70,0 V-70", "#5fa8f0", 7) + R(-106, -92, 212, 26, 10, "#fff", "#5fa8f0", 4) + R(-98, -88, 196, 16, 6, "#8fd5f5") + [-34, 30].map(x => R(x - 4, -96, 8, 24, 2, "#ffd15c", "#b5862c", 2)).join(""),
    { d: "fait flotter un petit bateau en plastique et ouvre les barrages." },
    i => stand(-20, 26, { dur: 12, wx: 24, ws: .6, r: .05, rs: 3, post: (g, s, H, t, p) => { const u = (t * .14) % 1, bx = -90 + u * 180; rr(g, bx - 10, -86, 20, 7, 3, "#e5485a"); ln(g, [[bx, -86], [bx, -102]], INK, 1.5); ln(g, [[bx, -102], [bx + 9, -92], [bx, -92]], null, 0, "#fff"); [0, 1, 2].forEach(n => cc(g, bx - 14 - n * 7, -80 + sin(t * 9 + n) * 1.5, 1.6, "#fff")); } }));

  // la cage à écureuil (dôme)
  add(X, "dome", "Cage à écureuil (dôme)", 200, 240, 160, sh(116) + [0, 1, 2, 3].map(n => P(`M${-110 + n * 18},0 A${110 - n * 18},${140 - n * 26} 0 0 1 ${110 - n * 18},0`, "none", RB[n + 1], 6)).join("") + [-70, -30, 10, 50].map(x => N(`M${x},-4 Q${x * .4},-120 0,-140`, "#5fa8f0", 5)).join("") + N("M-100,-50 Q0,-74 100,-50 M-76,-100 Q0,-122 76,-100", "#ff6f8f", 5),
    { d: "grimpe tout en haut du dôme et s'assoit au sommet, très fier." },
    () => seq([[0, -110, 14], [.1, -96, 2], [.45, -10, -126, { air: 1 }], [.5, 0, -134, { air: 1, sy: .8 }], [.82, 0, -134, { air: 1, sy: .8 }], [.95, 80, 4], [1, 100, 16]], { dur: 12, fx: (t, p) => p > .1 && p < .45 ? { r: sin(t * 6) * .12 } : {}, post: (g, s, H, t, p, sp, fx) => { if (p > .5 && p < .82) rise(g, ["⭐"], s.x, s.y - H, t, fx, { n: 2, h: 30 }); } }));
})();
// ======================== 1 (fin). EXTÉRIEUR · 2. BALLONS, SPORT ET ADRESSE ========================
(function () {
  const PQ = window.PARC, H = PQ && PQ._h; if (!H) return;
  const { add, stand, seq, loop, mem, cl, lerp, cc, el, rr, ln, qd, tx, em, rise, head, hand, ball, bubble, C, E, R, P, N, T, sh, star, heart, table, WOOD, WD, MET, MD, INK, RB } = H;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs, PI = Math.PI;
  const X = "exterieur", S = "sport";
  const throwArc = (g, x0, y0, x1, y1, u, hgt, draw) => { const x = lerp(x0, x1, u), y = lerp(y0, y1, u) - sin(cl(u) * PI) * hgt; draw(x, y); };

  // les quilles en mousse
  const pins = (g, xs, fall, cols) => xs.forEach((x, n) => { g.save(); g.translate(x, 0); if (fall) g.rotate((n % 2 ? 1 : -1) * 1.3); rr(g, -7, -34, 14, 34, 7, cols ? cols[n % cols.length] : "#fff", "#c9b8d0", 2); rr(g, -7, -24, 14, 4, 0, "#e5485a"); g.restore(); });
  add(X, "quilles", "Quilles en mousse", 80, 160, 60, sh(70) + R(-70, -6, 140, 8, 4, "#ffd9a5", WOOD, 2),
    { d: "lance une balle et fait tomber toutes les quilles !" },
    i => stand(-120, 14, { dur: 9, r: .06, rs: 4, post: (g, s, H, t) => { const q = t % 3, u = cl((q - .4) / 1); mem(i).fall = q > 1.35; if (q > .4 && q < 1.4) ball(g, lerp(s.x + 20, 30, u), lerp(s.y - 30, -10, u) - sin(u * PI) * 30, 9, "#5fa8f0"); else if (q <= .4) ball(g, s.x + 18, s.y - H * .5, 9, "#5fa8f0"); } , at: [-120, 14] }),
    (g, T, us, i) => { pins(g, [10, 30, 50, 20, 40], us.length && mem(i).fall, RB); });

  // le mini-golf
  add(X, "golf", "Mini-golf", 110, 260, 110, E(0, -10, 124, 30, "#5fbf6a", "#3f8a3c", 3) + E(80, -10, 9, 4, "#2a3a2a") + N("M80,-10 V-92", "#fff", 3) + P("M80,-92 L108,-82 L80,-72Z", "#e5485a") + N("M-100,-10 Q-60,-30 -20,-14", "#ffffff66", 3),
    { d: "tape dans la balle avec un club en plastique… et vise le trou !" },
    () => stand(-96, 10, { dur: 10, r: .05, rs: 2, post: (g, s, H, t, p, sp, fx) => { const q = t % 5, sw = q < 1 ? sin(q * PI * 2) * .9 : 0, u = cl((q - 1) / 2.4); g.save(); g.translate(s.x + 14, s.y - H * .45); g.rotate(.4 + sw); ln(g, [[0, 0], [10, H * .45]], "#5a6478", 3); rr(g, 6, H * .45 - 2, 16, 6, 2, "#e5485a"); g.restore(); const bx = q < 1 ? s.x + 30 : lerp(s.x + 30, 80, u ** .6), by = -10; if (u < 1) ball(g, bx, by - 3, 4); if (u >= 1 && q < 4.6) tx(g, "Dans le trou !", 60, -120, 14, "#3f8a3c", fx); } }));

  // la piste de tricycles
  const TRK = [[-120, -6], [0, -30], [120, -6], [0, 22]];
  add(X, "tricycle", "Piste de tricycles", 150, 300, 90, E(0, -4, 146, 40, "#e8d5a0", "#c9b88a", 3) + E(0, -4, 104, 20, "#b5e08f") + N("M-146,-4 A146,40 0 0 0 146,-4", "#fff", 2) + R(-10, -46, 20, 8, 2, "#fff") + C(-110, -40, 6, "#e5485a") + R(110, -60, 6, 30, 2, MET) + P("M116,-60 L136,-54 L116,-48Z", "#ffd15c"),
    { d: "enfourche un petit tricycle et fait le tour de la piste.", bb: true, flat: true },
    i => { const o = { v: 1, dur: 14 }; return { at: [-120, 0], end: [-140, 10], dur: 14, f: (t, p, H) => { const a = t * 1.1, x = cos(a) * 120, y = -4 + sin(a) * 26; mem(i).a = a; return { x, y: y - 6, sy: .8, sx: -sin(a) > 0 ? 1 : -1, r: sin(t * 9) * .03, z: y + 4 }; }, post: (g, s, H, t) => { const a = t * 1.1, d = -sin(a) > 0 ? 1 : -1; g.save(); g.translate(s.x, s.y + 4); g.scale(d, 1); cc(g, 16, -6, 9, "#fff", INK, 3); cc(g, -14, -4, 7, "#fff", INK, 3); cc(g, -2, -4, 7, "#fff", INK, 3); ln(g, [[-14, -6], [0, -18], [16, -6]], "#e5485a", 4); ln(g, [[16, -6], [12, -30], [6, -30]], "#e5485a", 4); g.restore(); } }; });

  // ---------- 2. BALLONS ----------
  // le cerceau (hula-hoop)
  add(S, "cerceau", "Cerceaux", 50, 120, 70, sh(50) + [0, 1, 2].map(n => E(-20 + n * 20, -8 - n * 6, 44, 10, "none", RB[n * 2], 5)).join(""),
    { d: "fait tourner un cerceau autour de sa taille, sans le faire tomber !" },
    () => stand(0, 16, { dur: 9, wx: 4, ws: 9, r: .05, rs: 9, post: (g, s, H, t) => { const y = s.y - H * .42, a = t * 9, dx = cos(a) * H * .07; g.save(); el(g, s.x + dx, y + sin(a) * 3, H * .3, H * .07, null, "#ff6f8f", 4); g.restore(); } }));

  // la corde à sauter : deux qui tournent, un qui saute
  const RPH = () => (window.PK ? PK.T : 0) * 5.5;
  add(S, "corde", "Corde à sauter", 60, 240, 40, E(0, -4, 40, 8, "none", "#ffb45c", 3) + E(0, -4, 30, 6, "none", "#ffb45c", 3) + R(-52, -8, 14, 6, 3, "#e5485a") + R(38, -8, 14, 6, 3, "#5fa8f0"),
    { d: "saute au milieu pendant que deux copains font tourner la corde.", seats: 3, flat: true },
    (i, k, j) => ({ at: [j === 0 ? -100 : j === 1 ? 100 : 0, j === 2 ? 4 : 0], dur: 12, f: (t, p, H) => j < 2 ? { x: j ? 100 : -100, y: 0, r: sin(RPH()) * .06 } : { x: 0, y: 4, hop: Math.max(0, cos(RPH())) * 26, z: 4 } }),
    (g, T, us) => { if (us.length < 1) return; const a = T * 5.5, y0 = -40, cy = y0 + 70 * cos(a) - 10; qd(g, -92, y0, 0, cy, 92, y0, "#ff6f8f", 3); });

  // le jeu d'anneaux
  add(S, "anneaux", "Lancer d'anneaux", 50, 100, 90, sh(40) + E(40, -4, 18, 5, WD) + N("M40,-4 V-70", WOOD, 6) + [0, 1].map(n => E(40, -12 - n * 6, 12, 4, "none", RB[n * 3], 3)).join(""),
    { d: "lance des anneaux de corde sur le piquet en bois." },
    () => stand(-70, 14, { dur: 9, r: .05, rs: 3, post: (g, s, H, t) => { const q = t % 2.6, u = cl((q - .3) / 1.1); if (q > .3 && q < 1.4) { const x = lerp(s.x + 14, 40, u), y = lerp(s.y - H * .55, -60, u) - sin(u * PI) * 40; el(g, x, y, 12, 4, null, RB[Math.floor(t / 2.6) % 6], 3); } } }));

  // le chamboule-tout
  add(S, "chamboule", "Chamboule-tout", 80, 140, 100, sh(60) + table(110, 50, "#ffd9a5"),
    { d: "lance un sac de sable… et toute la pyramide de boîtes dégringole !" },
    i => stand(-110, 16, { dur: 9, r: .06, rs: 3, post: (g, s, H, t) => { const q = t % 3.4, u = cl((q - .4) / .9); mem(i).fall = q > 1.25; if (q > .4 && q < 1.3) rr(g, lerp(s.x + 14, 0, u) - 6, lerp(s.y - H * .55, -80, u) - sin(u * PI) * 40 - 5, 12, 10, 3, "#c9a56a", WD, 1.5); } }),
    (g, T, us, i) => { const f = us.length && mem(i).fall, P0 = [[-24, 0], [0, 0], [24, 0], [-12, 1], [12, 1], [0, 2]]; P0.forEach(([x, r], n) => { g.save(); if (f) { g.translate(x * 1.8 + (n - 3) * 8, -60 + r * 4); g.rotate(n * 1.1); } else g.translate(x, -70 - r * 26); rr(g, -10, -24, 20, 24, 3, RB[n], "#ffffff", 2); g.restore(); }); });

  // la cible à scratch
  add(S, "cible", "Cible à scratch", 70, 110, 170, sh(40) + N("M-30,0 L-10,-100 M30,0 L10,-100", WOOD, 6) + [50, 38, 26, 14].map((r, n) => C(0, -120, r, ["#fff", "#e5485a", "#fff", "#e5485a"][n], n ? "" : "#c9c9d0", 2)).join("") + C(0, -120, 5, "#ffd15c"),
    { d: "lance des balles en tissu qui restent collées sur la cible." },
    i => stand(-10, 70, { dur: 10, r: .06, rs: 3, post: (g, s, H, t) => { const q = t % 2.5, u = cl(q / 1), n = Math.floor(t / 2.5); mem(i).n = Math.min(4, n); if (q < 1) ball(g, lerp(s.x + 14, ((n * 37) % 60) - 30, u), lerp(s.y - H * .6, -120 + ((n * 23) % 50) - 25, u) - sin(u * PI) * 20, 7, RB[n % 6]); } }),
    (g, T, us, i) => { if (!us.length) return; for (let n = 0; n < (mem(i).n || 0); n++) ball(g, ((n * 37) % 60) - 30, -120 + ((n * 23) % 50) - 25, 7, RB[n % 6]); });

  // le croquet
  add(S, "croquet", "Croquet", 70, 260, 60, [-90, -30, 30, 90].map((x, n) => N(`M${x - 12},0 V-22 a12,12 0 0 1 24,0 V0`, RB[n], 4)).join("") + N("M120,0 V-40", WOOD, 5) + [0, 1, 2].map(n => C(120, -34 + n * 10, 4, RB[n + 2])).join(""),
    { d: "fait passer la balle sous les arceaux colorés avec son maillet.", flat: true },
    () => ({ at: [-130, 8], end: [130, 10], dur: 12, f: (t, p, H) => ({ x: -130 + cl(p) * 240, y: 8, r: sin(t * 6) * .05 }), post: (g, s, H, t, p) => { const sw = sin(t * 6); g.save(); g.translate(s.x + 10, s.y - H * .45); g.rotate(.3 + sw * .5); ln(g, [[0, 0], [12, H * .42]], WD, 3); rr(g, 2, H * .42 - 4, 22, 9, 3, "#e5485a"); g.restore(); ball(g, s.x + 34 + (sw > .9 ? 6 : 0), -5, 5, "#5fa8f0"); } }));

  // le bowling miniature
  add(S, "bowling", "Bowling miniature", 100, 300, 50, R(-150, -24, 300, 22, 6, "#e8c08f", WD, 2) + N("M-150,-13 H150", "#ffffff66", 2),
    { d: "fait rouler une boule légère jusqu'aux quilles colorées… strike !", flat: true },
    i => stand(-170, 6, { dur: 9, r: .05, rs: 3, post: (g, s, H, t, p, sp, fx) => { const q = t % 4, u = cl((q - .4) / 1.6); mem(i).fall = q > 2; if (q > .4 && q < 2) ball(g, lerp(-140, 120, u), -12, 7, "#8f5fd8"); if (q > 2 && q < 3.4) tx(g, "Strike !", 100, -70, 14, "#8f5fd8", fx); } }),
    (g, T, us, i) => { const f = us.length && mem(i).fall; [[120, -14], [132, -20], [132, -8], [144, -24], [144, -14], [144, -4]].forEach(([x, y], n) => { g.save(); g.translate(x, y); if (f) g.rotate((n % 2 ? 1 : -1) * 1.2); rr(g, -4, -16, 8, 16, 4, RB[n], "#fff", 1); g.restore(); }); });

  // la table de ping-pong : deux joueurs
  add(S, "pingpong", "Ping-pong miniature", 150, 240, 90, sh(110) + N("M-100,0 V-50 M100,0 V-50 M-80,0 V-50 M80,0 V-50", INK, 5) + P("M-112,-58 L112,-58 L100,-50 L-100,-50Z", "#3f8a5a", "#fff", 2) + N("M0,-58 V-74", "#fff", 3) + N("M0,-66 H0", "#fff", 8),
    { d: "s'échange la balle avec un copain… très, très lentement.", seats: 2 },
    (i, k, j) => stand(j ? 134 : -134, 4, { dur: 14, wx: 8, ws: 1.4, r: .05, rs: 2.8, post: j ? null : (g, s, H, t) => { const T0 = window.PK ? PK.T : t, u = (T0 * .45) % 2, v = u < 1 ? u : 2 - u; ball(g, lerp(-114, 114, v), -66 - sin(v * PI) * 30 - (abs(v - .5) < .05 ? -6 : 0), 4, "#fff"); } }),
    (g, T, us) => { us.forEach(u => { const x = u.act.seat ? 120 : -120; rr(g, x - 6, -70, 12, 14, 6, "#e5485a", INK, 1); }); });

  // le slalom
  const CONES = [-120, -60, 0, 60, 120];
  add(S, "slalom", "Slalom de plots", 60, 290, 40, CONES.map(x => P(`M${x - 10},0 L${x},-30 L${x + 10},0Z`, "#ff8f3c", "#c9601c", 2) + R(x - 7, -16, 14, 4, 1, "#fff")).join(""),
    { d: "court en zigzag entre les plots orange, le plus vite possible !", flat: true },
    () => ({ at: [-150, 10], end: [150, 10], dur: 9, f: (t, p, H) => { const u = cl(p), x = -140 + u * 280; return { x, y: 6 + sin(u * PI * 5) * 26, r: cos(u * PI * 5) * .14, hop: abs(sin(t * 9)) * 6 }; } }));

  // le ballon sauteur
  add(S, "sauteur", "Ballon sauteur", 70, 90, 70, sh(36) + C(0, -30, 28, "#ff6f8f", "#c9405f", 3) + N("M-8,-58 q-6,-14 4,-14 M8,-58 q6,-14 -4,-14", "#c9405f", 4) + E(-8, -40, 8, 5, "#ffffff66"),
    { d: "rebondit assis sur un gros ballon en tenant les poignées.", hide: true },
    () => ({ at: [0, 10], dur: 10, f: (t, p, H) => { const h = abs(sin(t * 3)); return { x: sin(t * .7) * 70, y: -46, hop: h * 40, sy: .8, air: 1, z: 4 }; }, post: (g, s, H, t) => { const h = abs(sin(t * 3)), sq = h < .15 ? .85 : 1; el(g, s.x, s.y + 22 - s.hop, 26 / sq, 26 * sq, "#ff6f8f", "#c9405f", 3); el(g, s.x - 8, s.y + 14 - s.hop, 7, 4, "#ffffff66"); } }));

  // le parachute géant
  add(S, "parachute", "Parachute géant", 140, 280, 70, E(0, -16, 130, 36, "#fff", "#c9b8d0", 2),
    { d: "secoue la grande toile colorée avec les copains pour faire voler une balle.", seats: 4, flat: true },
    (i, k, j) => { const a = [PI * .85, PI * .15, PI * .6, PI * .4][j], x = cos(a) * 136, y = -16 + sin(a) * 42; return { at: [x, y], dur: 12, f: (t, p, H) => ({ x, y, hop: abs(sin((window.PK ? PK.T : t) * 3)) * 10, r: sin(t * 3) * .05, z: y > -16 ? y + 2 : -40 }) }; },
    (g, T, us) => { const w = us.length ? sin(T * 3) : 0; for (let n = 0; n < 8; n++) { g.beginPath(); g.moveTo(0, -16 - w * 20); g.ellipse(0, -16, 130 + w * 6, 36, 0, n * PI / 4, (n + 1) * PI / 4); g.closePath(); g.fillStyle = RB[n % 6]; g.fill(); } cc(g, 0, -16 - w * 20, 8, "#fff"); if (us.length) ball(g, 0, -40 - abs(sin(T * 1.5)) * 90, 10, "#ffd15c"); });

  // la poutre basse
  add(S, "poutre", "Poutre de gym", 90, 260, 50, sh(120) + N("M-100,0 V-24 M100,0 V-24", MET, 6) + R(-124, -34, 248, 12, 5, "#e8c08f", WD, 2),
    { d: "marche sur la pointe des pieds et fait une arabesque au milieu de la poutre." },
    () => ({ at: [-130, 8], end: [130, 10], dur: 11, f: (t, p, H) => { const u = cl((p - .08) / .84), mid = abs(u - .5) < .1; return { x: -110 + u * 220, y: -34, r: mid ? -.5 * (1 - abs(u - .5) * 10) : sin(t * 4) * .07, piv: H * .4, hop: mid ? 0 : abs(sin(t * 6)) * 3, air: 1, z: 4 }; } }));

  // le tapis de culbutes
  add(S, "culbute", "Tapis de culbutes", 60, 200, 30, R(-100, -16, 200, 14, 6, "#5fa8f0", "#2f6fb0", 2) + N("M-50,-16 V-2 M0,-16 V-2 M50,-16 V-2", "#2f6fb0", 2),
    { d: "fait une roulade avant… et se relève tout fier !", flat: true },
    () => ({ at: [-90, 0], end: [90, 2], dur: 8, f: (t, p, H) => { const u = cl((p - .1) / .45); return p < .1 ? { x: -80, y: -12 } : p < .55 ? { x: -80 + u * 140, y: -12, r: u * PI * 2, piv: H * .32, sy: .8 } : { x: 60, y: -12, hop: p > .6 && p < .75 ? abs(sin(t * 8)) * 12 : 0 }; }, post: (g, s, H, t, p, sp, fx) => { if (p > .6) rise(g, ["⭐", "✨"], s.x, s.y - H, t, fx, { n: 2, h: 30 }); } }));

  // la pétanque
  add(S, "petanque", "Pétanque en plastique", 50, 220, 40, E(10, -8, 110, 22, "#e8d5a0", "#c9b88a", 2) + C(60, -10, 4, "#e5485a"),
    { d: "lance une boule colorée le plus près possible du cochonnet.", flat: true },
    i => stand(-130, 6, { dur: 12, r: .05, rs: 2, post: (g, s, H, t) => { const q = t % 3, n = Math.floor(t / 3) % 4, u = cl((q - .3) / 1.2); mem(i).n = n; if (q > .3 && q < 1.5) ball(g, lerp(s.x + 14, [44, 76, 52, 66][n], u), lerp(s.y - H * .5, -12, u) - sin(u * PI) * 40, 6, RB[n]); } }),
    (g, T, us, i) => { if (!us.length) return; for (let n = 0; n < (mem(i).n || 0); n++) ball(g, [44, 76, 52, 66][n], -12, 6, RB[n]); });

  // les frisbees
  add(S, "frisbee", "Panier de frisbees", 50, 100, 60, sh(40) + P("M-34,-40 L-28,0 H28 L34,-40Z", "#c98f52", WD, 2) + [0, 1, 2].map(n => E(-8 + n * 8, -42 - n * 4, 20, 5, RB[n * 2], "#00000033", 1)).join(""),
    { d: "lance un disque en mousse qui plane tout doucement." },
    () => stand(-60, 14, { dur: 10, r: .05, rs: 2, post: (g, s, H, t) => { const q = t % 4, u = cl(q / 3); if (q < 3) el(g, s.x + 20 + u * 220, s.y - H * .6 - sin(u * PI) * 50 + u * 30, 16, 4, RB[Math.floor(t / 4) % 6], "#00000044", 1, sin(t * 2) * .1); } }));

  // la marelle lumineuse et musicale
  const ML = [[0, -6], [0, -32], [-18, -58], [18, -58], [0, -84], [-18, -110], [18, -110], [0, -136]];
  add(S, "marelleL", "Marelle lumineuse", 120, 110, 160, ML.map(([x, y], n) => R(x - 17, y - 11, 34, 22, 4, "#4a4558", "#8f7bea", 2)).join(""),
    { d: "saute de case en case : chacune s'allume et joue une note !", flat: true },
    i => ({ at: [0, 12], dur: 9, f: (t, p, H) => { const q = t * 1.7, n = Math.floor(q), u = q - n, w = m => { const c = m % 14; return c < 8 ? c : 14 - c; }, a = ML[w(n)], b = ML[w(n + 1)]; mem(i).c = w(n); return { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u), z: lerp(a[1], b[1], u) + 200, hop: sin(u * PI) * 16 }; }, post: (g, s, H, t, p, sp, fx) => rise(g, ["♪", "♫"], s.x, s.y - H, t, fx, { n: 2, sp: .8, h: 40 }) }),
    (g, T, us, i) => { if (!us.length) return; const n = mem(i).c, [x, y] = ML[n] || ML[0]; g.save(); g.shadowColor = RB[n % 6]; g.shadowBlur = 16; rr(g, x - 16, y - 10, 32, 20, 4, RB[n % 6]); g.restore(); });

  // le culbuto (punching-ball)
  add(S, "culbuto", "Punching-ball culbuto", 60, 90, 130, sh(36) + E(0, -4, 30, 8, "#5a566b"),
    { d: "tape dedans : le culbuto penche… et revient aussitôt !" },
    i => stand(-56, 10, { dur: 9, post: (g, s, H, t) => { mem(i).t = t; const q = t % 1.6; if (q < .2) { em(g, "💥", -26, -70, 18); } }, r: .1, rs: 3.9 }),
    (g, T, us, i) => { const q = us.length ? (mem(i).t || 0) % 1.6 : 9, a = q < 1.6 ? sin(q * 9) * .7 * Math.exp(-q * 2.2) : 0; g.save(); g.translate(0, -8); g.rotate(a); el(g, 0, -30, 30, 32, "#e5485a", "#a8283a", 3); el(g, 0, -80, 22, 22, "#e5485a", "#a8283a", 3); cc(g, -7, -84, 3, "#2a1a14"); cc(g, 7, -84, 3, "#2a1a14"); qd(g, -8, -74, 0, -66, 8, -74, "#2a1a14", 2); el(g, 0, -30, 18, 20, "#fff6"); g.restore(); });

  // le limbo
  add(S, "limbo", "Limbo", 60, 220, 120, sh(100) + N("M-100,0 V-110 M100,0 V-110", "#ffd15c", 7) + [-100, 100].map(x => [0, 1, 2, 3].map(n => C(x, -40 - n * 18, 3, INK)).join("")).join(""),
    { d: "passe sous la barre en se penchant en arrière… sans la toucher !" },
    () => ({ at: [-140, 10], end: [140, 12], dur: 8, f: (t, p, H) => { const u = cl((p - .05) / .9), x = -130 + u * 260, lean = Math.max(0, 1 - abs(x) / 70); return { x, y: 8, r: -lean * 1.05, piv: 0, sy: 1 - lean * .25, hop: abs(sin(t * 6)) * 3 }; } }),
    (g) => { rr(g, -104, -84, 208, 6, 3, "#ff6f8f"); });
})();
// ======================== 3. ARTS, MUSIQUE ET CRÉATIVITÉ ========================
(function () {
  const PQ = window.PARC, H = PQ && PQ._h; if (!H) return;
  const { add, stand, seq, mem, cl, lerp, cc, el, rr, ln, qd, tx, em, rise, ball, bubble, C, E, R, P, N, T, sh, star, heart, table, WOOD, WD, MET, MD, INK, RB } = H;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs, PI = Math.PI;
  const X = "arts";
  const sitAt = (x, y, o = {}) => stand(x, -8, { sy: .92, r: .04, rs: 3, cut: -54, at: [x, 22], end: [x, 24], ...o });
  const desk = (w = 120, top = "#ffd9a5") => sh(w * .45) + table(w, 44, top) + R(-w / 2 + 6, -58, w - 12, 6, 2, "#fff", "#e0d8e8", 1);

  // la table de coloriage
  add(X, "coloriage", "Table de coloriage", 50, 130, 70, desk() + [0, 1, 2, 3].map(n => R(30 + n * 6, -64, 4, 12, 1, RB[n])).join(""),
    { d: "s'assoit et colorie, tout concentré, en tirant un peu la langue." },
    () => sitAt(-20, 22, { dur: 12, post: (g, s, H, t) => { for (let n = 0; n < Math.min(14, t * 1.6); n++) cc(g, -40 + (n * 13) % 50, -56 + (n * 7) % 5, 3, RB[n % 6]); const hx = -20 + sin(t * 9) * 10; ln(g, [[hx, -60], [hx + 4, -72]], RB[Math.floor(t) % 6], 4); } }));

  // le tableau noir
  add(X, "tableauNoir", "Tableau noir géant", 90, 200, 170, sh(90) + N("M-80,0 L-70,-150 M80,0 L70,-150", WOOD, 7) + R(-96, -164, 192, 120, 6, "#2f4f3a", WOOD, 6) + R(-60, -46, 120, 6, 2, WD),
    { d: "dessine un grand soleil à la craie… puis l'efface avec la brosse." },
    () => stand(-10, 18, { dur: 12, wx: 14, ws: 1.5, r: .05, rs: 3, post: (g, s, H, t, p) => { g.save(); g.strokeStyle = "#fffdf0"; g.lineWidth = 3; g.lineCap = "round"; const u = cl(p / .55), e = cl((p - .65) / .3); g.globalAlpha = 1 - e; g.beginPath(); g.arc(0, -104, 22, 0, PI * 2 * cl(u * 2)); g.stroke(); for (let n = 0; n < 8 * cl(u * 2 - 1); n++) { const a = n * PI / 4; ln(g, [[cos(a) * 28, -104 + sin(a) * 28], [cos(a) * 40, -104 + sin(a) * 40]], "#fffdf0", 3); } g.restore(); if (e > 0 && e < 1) rr(g, -40 + sin(t * 8) * 30, -110 + cos(t * 6) * 12, 26, 12, 3, "#c98f52", WD, 1.5); } }));

  // le tableau blanc
  add(X, "tableauBlanc", "Tableau blanc et feutres", 70, 190, 160, sh(86) + N("M-76,0 L-66,-140 M76,0 L66,-140", MET, 6) + R(-90, -154, 180, 110, 6, "#fff", MET, 5) + [0, 1, 2].map(n => R(-30 + n * 22, -42, 16, 5, 2, RB[n * 2])).join(""),
    { d: "gribouille partout avec les feutres… et n'oublie pas de les reboucher !" },
    () => stand(0, 18, { dur: 10, wx: 20, ws: 2, r: .06, rs: 4, post: (g, s, H, t, p, sp, fx) => { g.save(); g.lineWidth = 3; g.lineCap = "round"; for (let n = 0; n < Math.min(6, t); n++) { g.strokeStyle = RB[n % 6]; g.beginPath(); for (let m = 0; m < 12; m++) { const x = -70 + n * 24 + sin(m * 1.7 + n) * 12, y = -130 + m * 6 + cos(m * 2.3) * 4; m ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.restore(); if (p > .85) tx(g, "Clic !", s.x + 30, s.y - H * .7, 13, "#5fa8f0", fx); } }));

  // l'atelier pâte à modeler
  add(X, "pate", "Atelier pâte à modeler", 50, 130, 70, desk(120, "#c9f0d5") + C(30, -66, 8, "#ff6f8f") + C(44, -64, 6, "#ffd15c"),
    { d: "roule de longs boudins et écrase la pâte avec un rouleau." },
    () => sitAt(-10, 22, { dur: 11, post: (g, s, H, t) => { const L = Math.min(60, t * 9); rr(g, -50, -66, L, 8, 4, "#5fa8f0"); const x = -20 + sin(t * 4) * 18; rr(g, x - 18, -72, 36, 8, 4, "#e8c08f", WD, 1.5); } }));

  // le coin instruments
  add(X, "instruments", "Coin des instruments", 70, 140, 80, sh(60) + R(-60, -40, 120, 40, 6, "#c98f52", WD, 3) + E(-30, -46, 18, 6, "#ffd15c", "#b5862c", 2) + P("M10,-44 L22,-70 L34,-44Z", "none", MET, 3) + C(-30, -56, 7, "#e5485a") + N("M-30,-50 V-40", WD, 3),
    { d: "secoue les maracas en rythme et tape sur le tambourin." },
    () => stand(0, 20, { dur: 10, hop: 6, hs: 6, r: .08, rs: 6, post: (g, s, H, t, p, sp, fx) => { [-1, 1].forEach(q => { const y = s.y - s.hop - H * .5 + sin(t * 12 + q) * 6, x = s.x + q * H * .26; cc(g, x, y - 8, 7, q > 0 ? "#e5485a" : "#ffd15c", INK, 1.5); ln(g, [[x, y - 2], [x, y + 8]], WD, 3); }); rise(g, ["♪", "♫"], s.x, s.y - H * 1.05, t, fx, { n: 2 }); } }));

  // le piano au sol
  add(X, "pianoSol", "Piano géant au sol", 110, 260, 60, R(-126, -46, 252, 44, 4, "#fff", INK, 3) + Array.from({ length: 9 }, (_, n) => N(`M${-126 + (n + 1) * 25.2},-46 V-2`, INK, 2)).join("") + [0, 1, 3, 4, 5, 7, 8].map(n => R(-126 + (n + 1) * 25.2 - 7, -46, 14, 22, 2, INK)).join(""),
    { d: "marche sur les touches géantes pour jouer de la musique avec ses pieds !", bb: true, flat: true },
    i => ({ at: [-110, -16], dur: 12, f: (t, p, H) => { const x = -110 + ((t * 30) % 220); mem(i).x = x; return { x, y: -16, hop: abs(sin(t * 4.7)) * 10, r: sin(t * 4.7) * .08 }; }, post: (g, s, H, t, p, sp, fx) => rise(g, ["♪", "♫", "♩"], s.x, s.y - H, t, fx, { n: 3, h: 50 }) }),
    (g, T, us, i) => { if (!us.length) return; const n = Math.floor(((mem(i).x || 0) + 126) / 25.2); rr(g, -126 + n * 25.2 + 2, -44, 21, 40, 2, "#ffd15caa"); });

  // la table à sable cinétique
  add(X, "sableC", "Table à sable magique", 70, 130, 80, desk(124, "#f2d99c") + R(-56, -64, 112, 10, 4, "#f7c8a0"),
    { d: "fait des étoiles, des ronds et des triangles avec les moules dans le sable." },
    () => sitAt(-10, 22, { dur: 12, post: (g, s, H, t) => { const n = Math.min(3, Math.floor(t / 3)); for (let m = 0; m < n; m++) { const x = -40 + m * 34; g.save(); g.translate(x, -66); g.fillStyle = ["#e8a06a", "#d98f5a", "#f0b07a"][m]; g.beginPath(); if (m === 0) for (let q = 0; q < 10; q++) { const a = -PI / 2 + q * PI / 5, r = q % 2 ? 4 : 9; g.lineTo(cos(a) * r, sin(a) * r * .5); } else if (m === 1) g.ellipse(0, 0, 9, 4, 0, 0, 7); else { g.moveTo(-9, 3); g.lineTo(0, -5); g.lineTo(9, 3); } g.closePath(); g.fill(); g.restore(); } } }));

  // les gommettes
  add(X, "gommettes", "Atelier gommettes", 40, 120, 70, desk(116, "#d5e4ff"),
    { d: "colle des étoiles sur sa feuille… et la dernière sur son front !" },
    () => sitAt(-10, 22, { dur: 10, post: (g, s, H, t, p, sp, fx) => { for (let n = 0; n < Math.min(6, t * .8); n++) em(g, "⭐", -40 + (n % 3) * 22, -62 - Math.floor(n / 3) * 4, 11, fx); if (p > .75) em(g, "⭐", s.x, s.y - s.hop - H * .9, 12, fx); } }));

  // le théâtre de marionnettes
  add(X, "marionnettes", "Théâtre de marionnettes", 160, 170, 190, sh(80) + R(-76, -120, 152, 120, 4, "#e5485a", "#a8283a", 3) + R(-60, -170, 120, 56, 4, "#ffd9a5", WOOD, 3) + R(-76, -186, 152, 20, 6, "#ffd15c", "#b5862c", 3) + P("M-60,-170 Q-40,-140 -56,-114 H-60Z M60,-170 Q40,-140 56,-114 H60Z", "#8f5fd8") + star(0, -60, 12, "#ffd84d"),
    { d: "se cache derrière le rideau et fait parler une marionnette chaussette !" },
    i => stand(0, -6, { dur: 12, back: 1, post: (g, s, H, t) => { mem(i).t = t; } }),
    (g, T, us, i) => { if (!us.length) return; const t = mem(i).t || 0, y = -126 + sin(t * 3) * 4, x = sin(t * 1.3) * 30; g.save(); g.translate(x, y); g.rotate(sin(t * 4) * .2); rr(g, -12, -30, 24, 44, 12, "#5fa8f0", "#2f6fb0", 2); cc(g, -5, -20, 4, "#fff"); cc(g, 5, -20, 4, "#fff"); cc(g, -5, -20, 2, INK); cc(g, 5, -20, 2, INK); el(g, 0, -8, 8, abs(sin(t * 7)) * 5 + 1, "#e5485a"); g.restore(); if (sin(t * 1.1) > .3) bubble(g, "Bonjour !", x + 46, y - 44, 13, i.f ? -1 : 1); });

  // les perles à enfiler
  add(X, "perles", "Atelier perles", 50, 120, 70, desk(116, "#ffe0ec") + [0, 1, 2, 3, 4].map(n => C(28 + (n % 3) * 9, -64 - Math.floor(n / 3) * 7, 4, RB[n])).join(""),
    { d: "enfile de grosses perles en bois sur un lacet pour faire un collier." },
    () => sitAt(-10, 22, { dur: 12, post: (g, s, H, t) => { const n = Math.min(10, Math.floor(t * .9)); ln(g, [[-50, -64], [10, -64]], "#e5485a", 2); for (let m = 0; m < n; m++) cc(g, -46 + m * 6, -64, 3.4, RB[m % 6], "#00000033", 1); } }));

  // le mur de briques géantes
  add(X, "lego", "Mur de briques géantes", 100, 200, 120, sh(90) + R(-96, -10, 192, 10, 3, "#7fc46c", "#3f8a3c", 2),
    { d: "encastre les grosses briques une à une pour construire un mur." },
    i => stand(-120, 14, { dur: 14, wx: 30, ws: .7, r: .06, rs: 3, post: (g, s, H, t) => { mem(i).n = Math.min(14, Math.floor(t * 1.1)); } }),
    (g, T, us, i) => { const n = us.length ? mem(i).n || 0 : 6; for (let m = 0; m < n; m++) { const r = Math.floor(m / 5), c = m % 5, x = -90 + c * 36 + (r % 2) * 18; rr(g, x, -40 - r * 30, 34, 28, 3, RB[(m * 2) % 6], "#00000033", 2); [8, 24].forEach(d => rr(g, x + d - 4, -46 - r * 30, 8, 6, 2, RB[(m * 2) % 6])); } });

  // le séchoir à dessins
  add(X, "sechoir", "Séchoir à dessins", 50, 220, 140, sh(100) + N("M-100,0 V-130 M100,0 V-130", WOOD, 7) + N("M-100,-120 Q0,-100 100,-120", INK, 2),
    { d: "accroche son dessin sur le fil avec une pince à linge." },
    i => stand(-40, 16, { dur: 9, r: .05, rs: 3, post: (g, s, H, t) => { mem(i).hung = t > 4; if (t < 4) rr(g, s.x + 8, s.y - H * .7, 26, 30, 2, "#fff", "#c9b8d0", 1.5); } }),
    (g, T, us, i) => { const n = 3 + (us.length && mem(i).hung ? 1 : 0); for (let m = 0; m < n; m++) { const x = -70 + m * 42, y = -114 + abs(x) * -.07, a = sin(T * 2 + m) * .08; g.save(); g.translate(x, y); g.rotate(a); rr(g, -14, 0, 28, 34, 2, "#fff", "#c9b8d0", 1.5); cc(g, 0, 14, 7, RB[m]); rr(g, -3, -6, 6, 10, 1, "#c98f52"); g.restore(); } });

  // les tampons
  add(X, "tampons", "Atelier tampons", 40, 120, 70, desk(116, "#fff3d9") + R(30, -68, 20, 10, 2, "#5f4a8f"),
    { d: "appuie des tampons en forme d'animaux partout sur la feuille." },
    () => sitAt(-10, 22, { dur: 10, hop: 3, hs: 4, post: (g, s, H, t, p, sp, fx) => { for (let n = 0; n < Math.min(8, Math.floor(t * 1.2)); n++) em(g, ["🐾", "🐟", "🦋", "🐞"][n % 4], -48 + (n % 4) * 16, -63 + (n > 3 ? -4 : 0), 9, fx, .85); } }));

  // la table lumineuse
  add(X, "tableLum", "Table lumineuse", 120, 130, 70, sh(56) + table(120, 44, "#fffbe0") + R(-54, -58, 108, 6, 2, "#fffdf0"),
    { d: "pose des formes colorées qui brillent sur la table lumineuse." },
    () => sitAt(-10, 22, { dur: 12, post: (g, s, H, t) => { g.save(); g.shadowColor = "#fff8c0"; g.shadowBlur = 18; rr(g, -56, -60, 112, 8, 3, "#fffbe0"); g.restore(); g.globalAlpha = .7; for (let n = 0; n < Math.min(5, t * .6); n++) el(g, -40 + n * 18, -60, 10, 4, RB[n]); g.globalAlpha = 1; } }));

  // les avions en papier
  add(X, "avions", "Atelier avions en papier", 50, 130, 70, desk(116, "#e5f3ff") + P("M20,-66 L50,-60 L20,-56 L28,-60Z", "#fff", "#8fa0b8", 1),
    { d: "plie une feuille… et la lance très loin dans les airs !" },
    () => stand(-20, 22, { dur: 10, r: .05, rs: 3, post: (g, s, H, t, p) => { const q = t % 5, u = cl((q - 2) / 2.6); if (q < 2) { g.save(); g.translate(s.x + 12, s.y - H * .5); g.rotate(sin(q * 5) * .4); rr(g, -10, -6, 20, 12, 1, "#fff", "#8fa0b8", 1); g.restore(); } else if (u < 1) { g.save(); g.translate(s.x + 20 + u * 220, s.y - H * .7 - sin(u * PI) * 70 + u * 30); g.rotate(-.2 + u * .4); ln(g, [[-14, -4], [14, 0], [-14, 6], [-8, 0]], "#8fa0b8", 1, "#fff"); g.restore(); } } }));

  // la boîte à musique
  add(X, "boiteMusique", "Boîte à musique", 90, 90, 90, sh(40) + table(80, 36, "#ffd9a5") + R(-26, -78, 52, 34, 5, "#c06bff", "#6a2fa8", 2) + star(0, -62, 8, "#ffd84d"),
    { d: "tourne la manivelle et écoute la mélodie en penchant la tête." },
    i => stand(-60, 18, { dur: 12, r0: .12, r: .06, rs: 1.5, post: (g, s, H, t, p, sp, fx) => { mem(i).a = t * 4; rise(g, ["♪", "♫"], 0, -96, t, fx, { n: 2, h: 40, sp: .4 }); } }),
    (g, T, us, i) => { const a = us.length ? mem(i).a || 0 : 0; g.save(); g.translate(28, -62); ln(g, [[0, 0], [cos(a) * 12, sin(a) * 12]], "#ffd15c", 3); cc(g, cos(a) * 12, sin(a) * 12, 3, "#e5485a"); g.restore(); });

  // le djembé
  add(X, "djembe", "Djembé", 60, 70, 90, sh(30) + P("M-26,-84 C-24,-50 -8,-46 -10,0 H10 C8,-46 24,-50 26,-84Z", "#c98f52", WD, 2) + E(0, -84, 27, 7, "#f5e6c8", WD, 2) + N("M-22,-76 L-8,-30 M22,-76 L8,-30 M0,-78 V-10", "#e5485a", 1.5),
    { d: "tape sur le djembé avec ses mains : boum, boum, tchak !" },
    () => stand(0, 24, { dur: 10, hop: 4, hs: 7, r: .06, rs: 7, post: (g, s, H, t, p, sp, fx) => { if (sin(t * 7) > .7) tx(g, ["Boum !", "Tchak !"][Math.floor(t) % 2], 0, -118, 13, "#c9601c", fx); } }));

  // le découpage
  add(X, "decoupage", "Atelier découpage", 40, 120, 70, desk(116, "#fff"),
    { d: "découpe de longues bandes de papier coloré avec ses ciseaux à bouts ronds." },
    () => sitAt(-10, 22, { dur: 11, post: (g, s, H, t) => { for (let n = 0; n < Math.min(7, Math.floor(t * .8)); n++) rr(g, -50 + n * 9, -64, 6, 16, 1, RB[n % 6]); const o = abs(sin(t * 8)) * .4; g.save(); g.translate(s.x + 14, s.y - H * .5); ln(g, [[0, 0], [14, -4]], MET, 2); g.rotate(o); ln(g, [[0, 0], [14, -4]], MET, 2); g.restore(); } }));

  // le mur magnétique
  add(X, "aimants", "Mur magnétique", 70, 180, 160, sh(80) + N("M-70,0 V-140 M70,0 V-140", MET, 6) + R(-86, -150, 172, 110, 6, "#f4f6fb", MET, 4),
    { d: "déplace les lettres et les chiffres aimantés pour écrire des mots." },
    i => stand(0, 18, { dur: 12, wx: 22, ws: 1.2, r: .05, rs: 3, post: (g, s, H, t) => { mem(i).t = t; } }),
    (g, T, us, i) => { const t = us.length ? mem(i).t || 0 : 0, L = "AB3VIC7O"; for (let n = 0; n < 8; n++) { const sh2 = n === Math.floor(t / 1.5) % 8 ? sin(t * 2) * 10 : 0; tx(g, L[n], -60 + (n % 4) * 40 + sh2, -122 + Math.floor(n / 4) * 44, 26, RB[n % 6], 1, false); } });

  // la poterie
  add(X, "poterie", "Tour de potier", 120, 110, 80, sh(50) + table(100, 40, "#c9b8a8") + E(0, -54, 24, 6, "#8a7a6a", "#5a4a3a", 2),
    { d: "façonne un petit bol en argile… tout tordu, mais très joli !" },
    i => sitAt(-50, 20, { dur: 12, post: (g, s, H, t) => { mem(i).t = t; } }),
    (g, T, us, i) => { if (!us.length) return; const t = mem(i).t || 0, h = Math.min(22, t * 2.4); for (let n = 0; n < 6; n++) { const x = sin(T * 6 + n) * 14; ln(g, [[x, -56], [x, -58]], "#5a4a3a", 1); } ln(g, [[-14, -58], [-16 + sin(t) * 2, -58 - h], [16, -58 - h + 4], [14, -58]], "#7a4a2a", 2, "#b5764a"); });

  // l'arbre à souhaits
  add(X, "souhaits", "Arbre à souhaits", 80, 160, 170, sh(70) + R(-8, -60, 16, 62, 6, "#9a6b45") + N("M0,-60 Q-40,-90 -70,-90 M0,-60 Q40,-96 70,-100 M0,-70 Q-10,-120 -30,-140 M0,-70 Q14,-120 30,-146", "#9a6b45", 7) + C(-30, -144, 16, "#8fd07a") + C(30, -150, 18, "#7fc46c") + C(-70, -94, 14, "#8fd07a") + C(70, -104, 15, "#7fc46c"),
    { d: "noue un ruban coloré sur une branche basse en faisant un vœu." },
    i => stand(-56, 14, { dur: 10, r0: -.08, r: .05, rs: 2, post: (g, s, H, t) => { mem(i).n = t > 5 ? 1 : 0; } }),
    (g, T, us, i) => { const n = 5 + (us.length && mem(i).n ? 1 : 0); [[-50, -88], [-20, -82], [20, -86], [50, -96], [-6, -108], [-62, -90]].slice(0, n).forEach(([x, y], m) => { const a = sin(T * 2.4 + m) * .25; g.save(); g.translate(x, y); g.rotate(a); rr(g, -2, 0, 5, 30, 2, RB[m % 6]); g.restore(); }); });

  // le kaléidoscope géant
  add(X, "kaleido", "Kaléidoscope géant", 110, 120, 140, sh(46) + N("M0,-70 L-26,0 M0,-70 L26,0", MET, 6) + `<g transform="rotate(-14 0 -86)">${R(-48, -100, 96, 28, 12, "#c06bff", "#6a2fa8", 3)}${C(48, -86, 16, "#ffd15c", "#b5862c", 3)}</g>`,
    { d: "colle son œil au kaléidoscope et tourne la roue : que de couleurs !" },
    () => stand(-64, 20, { dur: 10, r0: .1, r: .03, rs: 2, post: (g, s, H, t) => { g.save(); g.translate(30, -150); g.rotate(t * .8); for (let n = 0; n < 8; n++) { g.rotate(PI / 4); el(g, 12, 0, 12, 5, RB[n % 6] + "cc"); } cc(g, 0, 0, 5, "#fff"); g.restore(); } }));
})();
// ======================== 4. JEUX D'IMITATION ET D'IMAGINATION ========================
(function () {
  const PQ = window.PARC, H = PQ && PQ._h; if (!H) return;
  const { add, stand, seq, loop, mem, cl, lerp, cc, el, rr, ln, qd, tx, em, rise, ball, bubble, sprite, C, E, R, P, N, T, sh, star, heart, table, WOOD, WD, MET, MD, INK, RB } = H;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs, PI = Math.PI;
  const X = "imitation";
  const behind = (x, cut, o = {}) => stand(x, -8, { cut, at: [x, 22], end: [x, 24], r: .05, rs: 3, ...o });
  const hold = (s, H) => [s.x + H * .18, s.y - (s.hop || 0) - H * .5];
  // un chemin en boucle devant l'élément (pour pousser une poussette, un chariot…)
  const ROUTE = [[-120, 30], [0, 60], [120, 30], [0, 10]];
  const pusher = (i, draw, o = {}) => { const L = loop(o.pts || ROUTE, { v: o.v || 40, dur: o.dur || 14 }); return { ...L, post: (g, s, H, t, p, sp, fx) => { const [, , dx] = L.pos(t * (o.v || 40)); const d = dx >= 0 ? 1 : -1; g.save(); g.translate(s.x + d * H * .32, s.y); g.scale(d, 1); draw(g, H, t); g.restore(); } }; };

  // la dînette
  add(X, "dinette", "Dînette", 90, 150, 120, sh(70) + R(-70, -90, 140, 90, 6, "#fff3e0", "#c98f52", 3) + R(-60, -80, 56, 40, 4, "#4a4558") + C(-32, -60, 13, "#2a2630", "#5a5468", 2) + R(10, -80, 50, 30, 3, "#bfe6fb", "#fff", 3) + R(-70, -100, 140, 12, 4, "#ff8fa8", "#c9608a", 2) + R(-56, -112, 30, 14, 4, MET, MD, 2),
    { d: "remue une grosse cuillère dans sa casserole en plastique." },
    () => behind(-40, -100, { dur: 11, post: (g, s, H, t) => { g.save(); g.translate(-40, -112); ln(g, [[0, 0], [cos(t * 4) * 8, -22]], "#c98f52", 3); g.restore(); rise(g, ["💨"], -40, -130, t, 1, { n: 2, h: 30, z: 12 }); } }));

  // le coin marchand
  add(X, "marchand", "Coin marchand", 120, 180, 130, sh(80) + R(-80, -76, 160, 76, 6, "#ffd9a5", WOOD, 3) + R(20, -100, 46, 26, 4, "#5fa8f0", "#2f6fb0", 2) + R(26, -96, 34, 10, 2, "#dff3ff") + P("M-90,-130 L90,-130 L80,-110 H-80Z", "#e5485a", "#a8283a", 2) + N("M-80,-110 V-76 M80,-110 V-76", WOOD, 5) + C(-50, -84, 8, "#e5485a") + C(-34, -84, 8, "#ffd15c") + C(-42, -96, 8, "#74d68c"),
    { d: "scanne les fruits en plastique pendant qu'un copain paie : bip !", seats: 2 },
    (i, k, j) => j ? stand(30, 30, { dur: 12, r: .05, rs: 2, post: (g, s, H, t, p, sp, fx) => { if (sin(t * 2) > .6) em(g, "🪙", s.x + 16, s.y - H * .55, 12, fx); } }) : behind(30, -76, { dur: 12, post: (g, s, H, t, p, sp, fx) => { if (sin(t * 3) > .5) tx(g, "Bip !", 44, -122, 13, "#2f6fb0", fx); const u = (t * .5) % 1; cc(g, lerp(-50, 40, u), -84 - sin(u * PI) * 14, 7, RB[Math.floor(t * .5) % 6]); } }));

  // le coffre à déguisements
  const HATS = ["pirate", "couronne", "cape", "sorcier"];
  add(X, "deguisement", "Coffre à déguisements", 100, 130, 90, sh(56) + R(-56, -56, 112, 56, 8, "#a8601c", "#5a3014", 3) + P("M-58,-56 Q0,-96 58,-56Z", "#c9802c", "#5a3014", 3) + R(-8, -62, 16, 14, 3, "#ffd15c", "#b5862c", 2) + P("M-40,-60 L-30,-74 L-20,-60Z", "#e5485a") + E(30, -62, 14, 5, "#8f5fd8"),
    { d: "fouille dans le coffre et ressort avec un chapeau de pirate, une couronne ou une cape !" },
    i => stand(-10, 24, { dur: 12, r: .04, rs: 2, post: (g, s, H, t, p, sp, fx) => { if (p < .3) { return; } const n = Math.floor(t / 12 + (i.x + i.y)) % 4, [hx, hy] = [s.x, s.y - (s.hop || 0) - H * .98]; g.save(); g.translate(hx, hy); g.scale(fx, 1);
      if (HATS[n] === "pirate") { ln(g, [[-22, 6], [0, -12], [22, 6]], "#2a2630", 2, "#2a2630"); tx(g, "☠", 0, -1, 9, "#fff", 1, false); }
      else if (HATS[n] === "couronne") ln(g, [[-14, 6], [-14, -8], [-7, 0], [0, -12], [7, 0], [14, -8], [14, 6]], "#b5862c", 2, "#ffd84d");
      else if (HATS[n] === "cape") { ln(g, [[-12, 24], [-26, H * .7], [26, H * .7], [12, 24]], "#8f1f3a", 2, "#e5485a"); }
      else { ln(g, [[-18, 6], [0, -30], [18, 6]], "#3f2a7a", 2, "#5f4ab5"); em(g, "⭐", 2, -8, 9); }
      g.restore(); if (p > .3 && p < .45) rise(g, ["✨"], hx, hy, t, fx, { n: 3, h: 20 }); } }));

  // la mallette de docteur
  add(X, "docteur", "Mallette de docteur", 70, 110, 70, sh(46) + R(-40, -36, 50, 36, 6, "#fff", "#e5485a", 3) + N("M-15,-26 V-10 M-23,-18 H-7", "#e5485a", 4) + E(34, -14, 16, 14, "#c98f5a") + C(34, -36, 12, "#c98f5a") + C(26, -46, 5, "#c98f5a") + C(42, -46, 5, "#c98f5a") + C(30, -38, 1.6, INK) + C(38, -38, 1.6, INK),
    { d: "ausculte une peluche avec son stéthoscope… elle va très bien !" },
    () => stand(-10, 24, { dur: 11, r0: .1, r: .04, rs: 2, post: (g, s, H, t, p, sp, fx) => { qd(g, s.x - 4, s.y - H * .75, s.x + 24, s.y - H * .3, 34, -20, INK, 2); cc(g, 34, -20, 4, MET); if (sin(t * 2) > .3) em(g, "💗", 34, -66 - abs(sin(t * 6)) * 4, 13, fx); } }));

  // l'établi de bricolage
  add(X, "etabli", "Établi de bricolage", 90, 150, 110, sh(66) + table(140, 50, "#e8c08f", WD) + R(-60, -90, 120, 28, 3, "#c98f52", WD, 2) + [-40, -10, 20].map(x => R(x, -92, 6, 10, 1, MET)).join("") + R(40, -78, 22, 10, 2, "#e5485a"),
    { d: "tape sur les clous en bois avec son marteau en plastique : toc, toc !" },
    () => behind(-10, -58, { dur: 10, post: (g, s, H, t, p, sp, fx) => { const a = abs(sin(t * 6)); g.save(); g.translate(-10, -92 - a * 24); g.rotate(-a * .6); ln(g, [[0, 0], [16, 0]], WD, 4); rr(g, 12, -6, 10, 12, 2, "#e5485a"); g.restore(); if (a < .15) tx(g, "Toc !", 30, -122, 12, "#a8601c", fx); } }));

  // le berceau
  add(X, "berceau", "Berceau et poupon", 80, 130, 80, sh(56) + N("M-50,0 Q0,-20 50,0", WOOD, 5),
    { d: "berce le poupon tout doucement et lui donne son biberon." },
    i => stand(-10, 30, { dur: 12, r: .08, rs: 1.6, wx: 4, ws: 1.6, post: (g, s, H, t, p, sp, fx) => { mem(i).t = t; if (p > .5) { g.save(); g.translate(16, -46); g.rotate(-.6); rr(g, -4, -12, 8, 18, 3, "#fff", "#8fa0b8", 1.5); rr(g, -3, -16, 6, 5, 2, "#ffb3cf"); g.restore(); } if (p > .7) em(g, "💤", 30, -70, 12, fx); } }),
    (g, T, us, i) => { const a = us.length ? sin((mem(i).t || 0) * 1.6) * .12 : 0; g.save(); g.translate(0, -18); g.rotate(a); rr(g, -46, -30, 92, 30, 12, "#ffd9e8", "#c9608a", 3); el(g, -20, -30, 12, 9, "#f5d0b5", "#c99a7a", 1.5); rr(g, -12, -36, 50, 12, 6, "#bfe6fb"); g.restore(); });

  // la poussette de poupée
  add(X, "poussetteP", "Poussette de poupée", 60, 90, 90, sh(38) + R(-30, -60, 50, 30, 10, "#ff9fc0", "#c9608a", 2) + P("M-30,-60 A26,26 0 0 1 20,-64Z", "#c06bff") + N("M20,-46 L36,-84", MET, 3) + C(-20, -12, 9, "#fff", INK, 3) + C(10, -12, 9, "#fff", INK, 3) + N("M-20,-12 L-10,-30 M10,-12 L4,-30", MET, 2),
    { d: "promène sa poupée dans toute la garderie.", hide: true },
    i => pusher(i, (g, H) => { rr(g, 0, -40, 34, 22, 8, "#ff9fc0", "#c9608a", 2); ln(g, [[0, -32], [-14, -50]], MET, 3); cc(g, 6, -8, 7, "#fff", INK, 2); cc(g, 28, -8, 7, "#fff", INK, 2); cc(g, 22, -44, 6, "#f5d0b5"); }, { v: 34 }));

  // le garage en spirale
  add(X, "garage", "Garage à petites voitures", 100, 140, 150, sh(66) + R(-60, -24, 120, 24, 4, "#8fa0b8", MD, 2) + R(-10, -140, 20, 120, 4, "#ffd15c", "#b5862c", 2) + [0, 1, 2].map(n => P(`M-56,${-36 - n * 36} Q0,${-54 - n * 36} 56,${-36 - n * 36} V${-30 - n * 36} Q0,${-48 - n * 36} -56,${-30 - n * 36}Z`, "#5fa8f0", "#2f6fb0", 2)).join("") + R(-20, -18, 40, 14, 2, "#fff"),
    { d: "fait descendre les petites voitures sur la rampe en spirale. Vroum !", bb: true },
    i => stand(-70, 20, { dur: 11, r: .05, rs: 3, post: (g, s, H, t) => { mem(i).t = t; } }),
    (g, T, us, i) => { if (!us.length) return; const t = mem(i).t || 0; for (let n = 0; n < 2; n++) { const u = ((t * .35) + n * .5) % 1, lv = Math.floor(u * 3), v = (u * 3) % 1, dir = lv % 2 ? -1 : 1, x = dir * (-50 + v * 100), y = -42 - (2 - lv) * 36 - sin(v * PI) * -4; rr(g, x - 8, y - 7, 16, 8, 3, RB[n * 3]); cc(g, x - 4, y + 1, 2.4, INK); cc(g, x + 4, y + 1, 2.4, INK); } });

  // le circuit de train en bois
  add(X, "trainBois", "Circuit de train en bois", 90, 240, 70, E(0, -18, 110, 30, "none", "#c98f52", 10) + E(0, -18, 110, 30, "none", "#e8c08f", 4),
    { d: "s'agenouille et pousse le petit train sur les rails : tchou-tchou !", bb: true, flat: true },
    i => ({ at: [0, 22], dur: 12, f: (t, p, H) => { const a = t * .7; mem(i).a = a; return { x: cos(a) * 110, y: -18 + sin(a) * 30 + 14, sy: .72, r: sin(t * 6) * .04, z: sin(a) * 30 + 2 }; } }),
    (g, T, us, i) => { const a = us.length ? mem(i).a || 0 : 1.2; [0, -.22, -.44].forEach((d, n) => { const x = cos(a + d) * 110, y = -18 + sin(a + d) * 30; rr(g, x - 10, y - 14, 20, 12, 3, ["#e5485a", "#5fa8f0", "#74d68c"][n], INK, 1.5); cc(g, x - 5, y - 2, 3, INK); cc(g, x + 5, y - 2, 3, INK); }); });

  // la maison de poupée
  add(X, "maisonPoupee", "Maison de poupée", 120, 140, 160, sh(64) + R(-60, -120, 120, 120, 4, "#fff3e0", WOOD, 3) + P("M-70,-118 L0,-164 L70,-118Z", "#ff8fa8", "#c9608a", 3) + N("M-60,-60 H60 M0,-120 V0", WOOD, 3) + R(-52, -112, 44, 44, 2, "#ffe0ec") + R(8, -112, 44, 44, 2, "#e5f3ff") + R(-52, -52, 44, 44, 2, "#e5ffe8") + R(8, -52, 44, 44, 2, "#fff6c9"),
    { d: "déplace les petits meubles et les figurines d'une pièce à l'autre." },
    i => stand(-10, 26, { dur: 12, wx: 20, ws: .8, r: .05, rs: 2, post: (g, s, H, t) => { mem(i).t = t; } }),
    (g, T, us, i) => { const t = us.length ? mem(i).t || 0 : 0, R4 = [[-30, -70], [30, -70], [-30, -10], [30, -10]]; [0, 1].forEach(n => { const a = R4[(Math.floor(t / 3) + n * 2) % 4]; rr(g, a[0] - 6, a[1] - 22, 12, 18, 5, RB[n * 3]); cc(g, a[0], a[1] - 26, 5, "#f5d0b5"); }); rr(g, -46, -76, 20, 8, 2, "#c98f52"); rr(g, 16, -16, 18, 10, 3, "#8f5fd8"); });

  // le tapis circuit de ville
  add(X, "tapisVille", "Tapis circuit de ville", 60, 220, 60, R(-110, -58, 220, 56, 6, "#b5e08f", "#7fc46c", 2) + N("M-100,-30 H100 M-40,-56 V-4 M50,-56 V-4", "#8a94a8", 12) + N("M-100,-30 H100 M-40,-56 V-4 M50,-56 V-4", "#fff", 1.5) + R(-90, -54, 26, 18, 2, "#ffb3cf") + R(66, -54, 26, 18, 2, "#bfe6fb") + R(-24, -24, 20, 16, 2, "#ffe27a"),
    { d: "fait rouler un camion de pompiers sur les routes dessinées au sol. Pin-pon !", bb: true, flat: true },
    () => ({ at: [-90, -20], dur: 12, f: (t, p, H) => ({ x: -90 + ((t * 22) % 180), y: -20, sy: .68, r: sin(t * 5) * .04 }), post: (g, s, H, t, p, sp, fx) => { const x = s.x + 24; rr(g, x - 12, -40, 24, 12, 3, "#e5485a", "#8f1f3a", 1.5); cc(g, x - 6, -28, 3, INK); cc(g, x + 6, -28, 3, INK); cc(g, x + 8, -44, 2.4, sin(t * 10) > 0 ? "#5fa8f0" : "#fff"); if (sin(t * 2) > .5) tx(g, "Pin-pon !", x, -70, 12, "#e5485a", fx); } }));

  // la coiffeuse
  add(X, "coiffeuse", "Coiffeuse miniature", 90, 120, 140, sh(54) + table(100, 44, "#ffe0ec", "#c9608a") + E(0, -100, 34, 40, "#dff3ff", "#c9608a", 5) + P("M-20,-120 L-10,-80", "none", "#ffffffaa", 4),
    { d: "se brosse les cheveux et fait des grimaces devant la glace." },
    () => stand(-4, 28, { dur: 11, r: .08, rs: 2.4, post: (g, s, H, t, p, sp, fx) => { g.save(); g.beginPath(); g.ellipse(0, -100, 31, 37, 0, 0, 7); g.clip(); sprite(g, sp, 0, -64, H * .55, -1 * (1 + sin(t * 2.4) * .08), 1); g.restore(); const a = sin(t * 5); g.save(); g.translate(s.x + H * .16, s.y - H * .92 + a * 6); g.rotate(.4); rr(g, -3, 0, 6, 18, 2, "#c06bff"); rr(g, -7, -10, 14, 10, 3, "#ff9fc0"); g.restore(); if (sin(t * 1.3) > .7) em(g, "😝", s.x - 30, s.y - H, 15, fx); } }));

  // le téléphone jouet
  add(X, "telephone", "Téléphone à fil", 50, 70, 100, sh(30) + N("M0,0 V-60", MET, 5) + R(-24, -84, 48, 30, 8, "#e5485a", "#8f1f3a", 2) + C(0, -70, 9, "#fff") + [0, 1, 2, 3, 4, 5].map(n => C(cos(n) * 6, -70 + sin(n) * 6, 1.4, INK)).join(""),
    { d: "parle dans le combiné en hochant la tête, très sérieusement : « Allô ? »." },
    () => stand(-40, 20, { dur: 10, r: .07, rs: 3, post: (g, s, H, t, p, sp, fx) => { const [hx, hy] = [s.x + H * .12, s.y - H * .82]; rr(g, hx - 4, hy - 8, 8, 22, 4, "#8f1f3a"); qd(g, hx, hy + 14, 10, -20, 0, -60, "#2a2630", 1.5); if (sin(t * 1.5) > 0) bubble(g, ["Allô ?", "Oui, oui…", "D'accord !"][Math.floor(t / 4) % 3], s.x + 20, s.y - H * 1.2, 12, fx); } }));

  // le bateau pirate
  add(X, "pirate", "Bateau pirate en bois", 260, 280, 210, sh(130) + P("M-130,-70 L130,-70 L100,0 H-110Z", "#a8601c", "#5a3014", 4) + N("M-120,-50 H118 M-114,-30 H110", "#5a3014", 2) + [-80, -40, 0, 40, 80].map(x => C(x, -40, 6, "#2a2630", "#ffd15c", 2)).join("") + N("M-20,-70 V-196", "#5a3014", 7) + R(-130, -80, 260, 10, 3, "#c9802c", "#5a3014", 2),
    { d: "tourne la barre du bateau et regarde au loin avec sa longue-vue. Terre en vue !", big: true },
    i => stand(60, -72, { dur: 13, r: .06, rs: 1.5, air: 1, at: [120, 14], end: [130, 16], post: (g, s, H, t, p, sp, fx) => { mem(i).t = t; if (p > .55 && p < .9) { rr(g, s.x - 2, s.y - H * .86, 28, 7, 3, "#ffd15c", "#b5862c", 1.5); tx(g, "Terre en vue !", s.x, s.y - H * 1.25, 14, "#5a3014", fx); } } }),
    (g, T, us, i) => { const t = us.length ? mem(i).t || 0 : 0, a = t * 1.2; g.save(); g.translate(96, -98); g.rotate(a); cc(g, 0, 0, 16, null, "#5a3014", 4); for (let n = 0; n < 8; n++) { g.rotate(PI / 4); ln(g, [[0, 0], [22, 0]], "#5a3014", 3); } g.restore(); const w = sin(T * 3) * 6; ln(g, [[-20, -196], [-20 + 60, -186 + w * .3], [-20 + 56, -160 + w * .5], [-20, -152]], "#1a1a22", 2, "#2a2630"); tx(g, "☠", 4, -172, 16, "#fff", 1, false); P; });

  // la fusée en carton
  add(X, "fusee", "Fusée en carton", 140, 120, 220, sh(56) + P("M-36,0 V-150 Q0,-220 36,-150 V0Z", "#e8c08f", "#a8763c", 3) + C(0, -120, 14, "#bfe6fb", "#a8763c", 3) + P("M-36,-40 L-60,0 H-36Z M36,-40 L60,0 H36Z", "#e5485a", "#a8283a", 2) + R(-20, -66, 40, 64, 4, "#c9a56a", "#a8763c", 2) + T(0, -84, "VIC 1", 11, "#e5485a"),
    { d: "monte dans la fusée et compte sur ses doigts : 3… 2… 1… décollage !" },
    i => stand(0, 12, { dur: 12, back: 1, at: [0, 24], post: (g, s, H, t, p) => { mem(i).p = p; } }),
    (g, T, us, i) => { if (!us.length) return; const p = mem(i).p || 0, n = 3 - Math.floor(p / .2), sx = i.f ? -1 : 1; if (p < .6) tx(g, n > 0 ? n + "…" : "", 0, -230, 20, "#e5485a", sx); else { g.save(); g.translate(sin(T * 40) * 2, 0); [-24, 0, 24].forEach(x => ln(g, [[x - 8, 2], [x, 28 + sin(T * 30 + x) * 8], [x + 8, 2]], null, 0, "#ff8f3c")); g.restore(); tx(g, "Décollage !", 0, -236, 18, "#e5485a", sx); } });

  // le château fort miniature
  add(X, "chateau", "Château fort miniature", 120, 170, 120, sh(76) + R(-70, -70, 140, 70, 2, "#c9c3d5", "#7a7488", 3) + [-70, -40, -10, 20, 50].map(x => R(x, -82, 18, 14, 1, "#c9c3d5", "#7a7488", 2)).join("") + R(-86, -110, 34, 110, 2, "#b5aec5", "#7a7488", 3) + R(52, -110, 34, 110, 2, "#b5aec5", "#7a7488", 3) + P("M-90,-110 L-69,-140 L-48,-110Z M48,-110 L69,-140 L90,-110Z", "#5fa8f0", "#2f6fb0", 2) + P("M-16,0 V-30 a16,16 0 0 1 32,0 V0Z", "#5a3014"),
    { d: "fait combattre deux chevaliers sur les remparts du château. En garde !" },
    () => stand(0, 30, { dur: 11, sy: .78, r: .05, rs: 4, post: (g, s, H, t, p, sp, fx) => { [-1, 1].forEach(q => { const x = q * (16 + sin(t * 6) * 6); g.save(); g.translate(x, -84); rr(g, -5, -16, 10, 16, 3, q > 0 ? "#e5485a" : "#5fa8f0"); cc(g, 0, -20, 5, "#c9c3d5"); ln(g, [[q * -4, -10], [q * -18, -20 + sin(t * 6) * 8]], MET, 2); g.restore(); }); if (sin(t * 6) > .9) em(g, "✨", 0, -112, 14, fx); } }));

  // la ferme
  add(X, "ferme", "Ferme et ses animaux", 90, 220, 90, E(0, -20, 104, 30, "#c9e8a0", "#8ac06a", 2) + [-100, -60, -20, 20, 60, 100].map(x => N(`M${x},${-20 + Math.abs(x) * -.05} V${-44 + Math.abs(x) * -.05}`, WOOD, 5)).join("") + N("M-100,-36 Q0,-60 100,-36 M-100,-26 Q0,-50 100,-26", WOOD, 3) + R(70, -100, 50, 60, 3, "#e5485a", "#8f1f3a", 2) + P("M66,-100 L95,-124 L124,-100Z", "#8f1f3a"),
    { d: "aligne les vaches et les moutons bien sagement dans l'enclos.", bb: true },
    () => stand(-40, 26, { dur: 13, sy: .82, wx: 30, ws: .5, r: .05, rs: 3, post: (g, s, H, t, p, sp, fx) => { const n = Math.min(5, Math.floor(t / 2)); for (let m = 0; m < n; m++) em(g, ["🐄", "🐑", "🐖", "🐐", "🐓"][m], -70 + m * 30, -36, 16, fx); } }));

  // la table à repasser
  add(X, "repassage", "Table à repasser", 50, 130, 80, sh(56) + N("M-40,0 L30,-50 M40,0 L-30,-50", MET, 4) + P("M-60,-54 H50 Q66,-54 66,-50 Q66,-46 50,-46 H-60Z", "#bfe6fb", "#5f8fb5", 2) + R(-30, -62, 50, 8, 2, "#ffb3cf"),
    { d: "passe le fer en bois sur un foulard, bien appliqué." },
    () => behind(-10, -50, { dur: 10, post: (g, s, H, t) => { const x = sin(t * 2.5) * 26; ln(g, [[x - 12, -60], [x + 12, -60], [x + 16, -68], [x - 6, -72]], "#5a6478", 1.5, "#c9c9d0"); rr(g, x - 6, -80, 12, 6, 3, "#e5485a"); } }));

  // le chariot de ménage
  add(X, "menage", "Chariot de ménage", 50, 100, 110, sh(44) + R(-36, -70, 60, 60, 4, "#5fa8f0", "#2f6fb0", 2) + C(-26, -6, 6, INK) + C(16, -6, 6, INK) + N("M30,-4 L46,-104", "#ffd15c", 4) + P("M38,-4 L54,-4 L56,8 L36,8Z", "#e5485a"),
    { d: "passe le petit balai partout… même là où c'est déjà propre !" },
    () => ({ at: [-50, 30], end: [-50, 30], dur: 11, f: (t, p, H) => ({ x: -50 + sin(t * .7) * 70, y: 30, r: sin(t * 7) * .08 }), post: (g, s, H, t, p, sp, fx) => { const a = sin(t * 7) * .4; g.save(); g.translate(s.x + H * .14, s.y - H * .5); g.rotate(-.3 + a); ln(g, [[0, 0], [0, H * .48]], "#ffd15c", 3); ln(g, [[-8, H * .48], [8, H * .48], [10, H * .56], [-10, H * .56]], null, 0, "#e5485a"); g.restore(); rise(g, ["💨"], s.x + 20, s.y, t, fx, { n: 2, h: 20, z: 11 }); } }));

  // la boîte aux lettres
  add(X, "boiteLettres", "Boîte aux lettres", 50, 80, 110, sh(30) + N("M0,0 V-60", WOOD, 7) + R(-30, -94, 60, 36, 14, "#5fa8f0", "#2f6fb0", 3) + R(-16, -84, 32, 4, 2, "#2a2630"),
    { d: "glisse une enveloppe dans la boîte et relève le petit drapeau." },
    i => stand(-50, 20, { dur: 8, r: .05, rs: 3, post: (g, s, H, t, p) => { mem(i).p = p; if (p < .4) { const u = cl(p / .4); rr(g, lerp(s.x + 10, -10, u), lerp(s.y - H * .55, -88, u), 18, 12, 1, "#fff", "#8fa0b8", 1); } } }),
    (g, T, us, i) => { const up = us.length && (mem(i).p || 0) > .45; g.save(); g.translate(30, -76); g.rotate(up ? -PI / 2 : 0); ln(g, [[0, 0], [22, 0]], MET, 3); rr(g, 14, -8, 12, 8, 1, "#e5485a"); g.restore(); });

  // le volant sur poteau
  add(X, "volant", "Volant de voiture", 60, 70, 110, sh(28) + N("M0,0 V-70", MET, 6),
    { d: "tourne le volant dans tous les sens en faisant « vroum vroum » !" },
    i => stand(0, 24, { dur: 10, r: .1, rs: 2.5, hop: 3, hs: 6, post: (g, s, H, t, p, sp, fx) => { mem(i).t = t; if (sin(t * 1.4) > .2) tx(g, "Vroum !", s.x + 34, s.y - H * 1.05, 13, "#e5485a", fx); } }),
    (g, T, us, i) => { const a = us.length ? sin((mem(i).t || 0) * 2.5) * 1.4 : 0; g.save(); g.translate(0, -84); g.rotate(a); cc(g, 0, 0, 20, null, "#2a2630", 6); ln(g, [[-18, 0], [18, 0]], "#2a2630", 4); ln(g, [[0, 0], [0, 18]], "#2a2630", 4); cc(g, 0, 0, 6, "#e5485a"); g.restore(); });

  // le poste de vétérinaire
  add(X, "veto", "Poste de vétérinaire", 80, 140, 80, sh(60) + table(130, 46, "#e5f3ff") + E(10, -66, 26, 10, "#d9a86a") + C(36, -72, 10, "#d9a86a") + E(42, -66, 5, 8, "#8a5a30") + C(38, -74, 1.6, INK) + R(-50, -64, 20, 12, 2, "#fff", "#e5485a", 1.5),
    { d: "met un joli bandage autour de la patte du chien en peluche." },
    () => behind(-14, -56, { dur: 11, post: (g, s, H, t, p, sp, fx) => { const n = Math.min(4, Math.floor(p * 6)); for (let m = 0; m < n; m++) ln(g, [[-8, -60 + m * 2], [6, -64 + m * 2]], "#fff", 3); if (p > .75) em(g, "💗", 30, -92, 13, fx); } }));

  // la table de pique-nique et sa théière
  add(X, "the", "Table de pique-nique et théière", 110, 200, 90, sh(90) + table(150, 46, "#e5485a", WD) + N("M-60,-54 H60", "#fff", 2) + P("M-12,-56 C-14,-76 14,-76 12,-56Z", "#fff", "#8fa0b8", 2) + N("M12,-66 Q22,-68 24,-74", "#8fa0b8", 2) + R(-100, -24, 34, 8, 3, WOOD) + R(66, -24, 34, 8, 3, WOOD),
    { d: "trinque avec un copain avec des tasses… complètement vides : tchin !", seats: 2 },
    (i, k, j) => behind(j ? 50 : -50, -54, { dur: 13, post: (g, s, H, t, p, sp, fx) => { const up = sin(t * 1.6) > .7, x = (j ? 1 : -1) * (up ? 16 : 34); rr(g, x - 6, -64 - (up ? 18 : 0), 12, 10, 3, "#fff", "#8fa0b8", 1.5); if (up && j) tx(g, "Tchin !", 0, -110, 14, "#e5485a", fx); } }));

  // le déguisement en carton (robot)
  add(X, "robot", "Déguisement en carton", 70, 90, 100, sh(36) + R(-30, -60, 60, 60, 4, "#c9a56a", "#8a6a3a", 2) + R(-16, -96, 32, 30, 4, "#c9a56a", "#8a6a3a", 2) + C(-7, -82, 4, "#5fa8f0") + C(7, -82, 4, "#5fa8f0") + N("M0,-96 V-108", MET, 2) + C(0, -110, 3, "#e5485a") + [0, 1, 2].map(n => C(-12 + n * 12, -40, 4, RB[n * 2])).join(""),
    { d: "se déguise en robot avec une grosse boîte en carton et marche tout raide : bip bip !", hide: true },
    () => ({ at: [0, 20], end: [0, 24], dur: 12, f: (t, p, H) => ({ x: sin(t * .6) * 80, y: 20 + cos(t * .6) * 10, r: sin(t * 4) * .1, hop: abs(sin(t * 4)) * 4 }), post: (g, s, H, t, p, sp, fx) => { const y = s.y - (s.hop || 0); rr(g, s.x - H * .26, y - H * .66, H * .52, H * .42, 4, "#c9a56a", "#8a6a3a", 2); [0, 1, 2].forEach(n => cc(g, s.x - H * .12 + n * H * .12, y - H * .45, H * .03, RB[n * 2])); if (sin(t * 2) > .6) tx(g, "Bip bip !", s.x, y - H * 1.15, 12, "#5a6478", fx); } }));
})();
// ======================== 5. COINS CALMES · 6. NATURE ET MÉTÉO ========================
(function () {
  const PQ = window.PARC, H = PQ && PQ._h; if (!H) return;
  const { add, stand, seq, loop, mem, cl, lerp, cc, el, rr, ln, qd, tx, em, rise, ball, bubble, sprite, C, E, R, P, N, T, sh, star, heart, table, WOOD, WD, MET, MD, INK, RB } = H;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs, PI = Math.PI;
  const Q = "calme", V = "nature";
  const behind = (x, cut, o = {}) => stand(x, -8, { cut, at: [x, 22], end: [x, 24], r: .05, rs: 3, ...o });
  const lie = (x, y, o = {}) => ({ at: o.at || [x, y + 20], end: o.end, dur: o.dur || 14, post: o.post, f: (t, p, H) => ({ x, y: y + H * .36, r: (o.side || -1) * 1.45 + sin(t * (o.rs || 1)) * (o.rock || .02), piv: H * .4, air: 1, z: o.z, back: o.back }) });

  // ---------- 5. COINS CALMES ----------
  add(Q, "lecture", "Coin lecture", 90, 170, 110, sh(80) + R(-80, -100, 70, 100, 4, "#c98f52", WD, 3) + [-90, -58, -26].map(y => N(`M-80,${y + 30} H-10`, WD, 3)).join("") + [0, 1, 2, 3, 4, 5, 6, 7].map(n => R(-76 + (n % 4) * 16, -96 + Math.floor(n / 4) * 32, 12, 26, 2, RB[n % 6])).join("") + E(30, -10, 36, 12, "#ff9fc0", "#c9608a", 2) + E(56, -16, 24, 10, "#bfe6fb", "#5f8fb5", 2),
    { d: "prend un livre d'images, s'assoit en tailleur et tourne les pages." },
    () => stand(34, 0, { dur: 14, sy: .72, r: .03, rs: 1.4, at: [34, 20], post: (g, s, H, t) => { const [x, y] = [s.x, s.y - H * .42]; rr(g, x - 16, y - 2, 32, 20, 2, "#fff", "#8fa0b8", 1.5); ln(g, [[x, y - 2], [x, y + 18]], "#8fa0b8", 1); const f = (t * .5) % 1; if (f < .2) { g.save(); g.translate(x, y); g.scale(1 - f * 10 > -1 ? 1 - f * 10 : -1, 1); rr(g, 0, -2, 16, 20, 2, "#fff6e0", "#8fa0b8", 1); g.restore(); } } }));

  add(Q, "pouf", "Fauteuil poire", 60, 100, 70, sh(44) + P("M-44,0 C-54,-40 -20,-66 0,-64 C24,-62 52,-40 44,0Z", "#8f5fd8", "#5f3aa0", 3) + E(-10, -44, 12, 6, "#ffffff44"),
    { d: "s'enfonce tout au fond du pouf et se balance doucement." },
    () => stand(0, -14, { dur: 14, sy: .72, r: .08, rs: 1.2, air: 1, at: [0, 20] }));

  add(Q, "puzzle", "Tapis puzzle géant", 50, 200, 40, Array.from({ length: 8 }, (_, n) => R(-96 + (n % 4) * 48, -38 + Math.floor(n / 4) * 18, 46, 17, 2, RB[n % 6], "#fff", 1.5)).join("") + R(-48, -38, 46, 17, 2, "#e0d8e8", "#fff", 1.5),
    { d: "encastre la dernière pièce du grand puzzle en mousse… parfait !", bb: true, flat: true },
    i => stand(-60, -6, { dur: 9, sy: .7, r: .05, rs: 2, post: (g, s, H, t, p, sp, fx) => { const u = cl(p / .6); rr(g, lerp(s.x + 20, -48, u), lerp(s.y - H * .4, -38, u), 46, 17, 2, RB[2], "#fff", 1.5); if (p > .65) em(g, "✨", -24, -60, 16, fx); } }));

  add(Q, "formes", "Boîte à formes", 40, 80, 70, sh(34) + R(-30, -54, 60, 54, 6, "#5fa8f0", "#2f6fb0", 3) + E(0, -56, 30, 6, "#8fd0f5") + C(-14, -56, 5, INK) + P("M4,-60 L8,-52 H0Z", INK) + R(12, -59, 8, 6, 1, INK),
    { d: "essaie de mettre l'étoile dans le trou rond… avant de trouver le bon trou !", bb: true },
    () => stand(-44, 20, { dur: 9, sy: .76, r: .1, rs: 2, post: (g, s, H, t, p, sp, fx) => { const x = p < .5 ? -14 : 12, y = -66 + (p > .7 ? cl((p - .7) / .1) * 12 : 0); if (p < .9) em(g, "⭐", x, y, 12, fx); tx(g, p < .5 ? "?" : p > .75 ? "!" : "", s.x + 20, s.y - H * 1.05, 18, "#8f5fd8", fx); } }));

  add(Q, "boulier", "Boulier géant", 70, 160, 120, sh(70) + N("M-70,0 V-110 M70,0 V-110", WOOD, 8) + [-96, -76, -56, -36, -16].map(y => N(`M-70,${y} H70`, MET, 2)).join(""),
    { d: "fait glisser les perles colorées le long des tiges en comptant." },
    i => stand(0, 22, { dur: 12, wx: 20, ws: 1, r: .05, rs: 3, post: (g, s, H, t) => { mem(i).t = t; } }),
    (g, T, us, i) => { const t = us.length ? mem(i).t || 0 : 0; [-96, -76, -56, -36, -16].forEach((y, r) => { const m = Math.min(5, Math.floor(t * .7) - r * 2); for (let n = 0; n < 5; n++) cc(g, n < m ? 46 - (4 - n) * 12 + 10 : -60 + n * 12, y, 6, RB[r], "#00000033", 1); }); });

  add(Q, "pyramide", "Tour d'anneaux à empiler", 40, 70, 90, sh(30) + R(-26, -8, 52, 8, 3, "#c98f52", WD, 2) + N("M0,-8 V-80", WD, 4),
    { d: "empile les anneaux du plus grand au plus petit.", bb: true },
    i => stand(-44, 20, { dur: 10, sy: .76, r: .06, rs: 2, post: (g, s, H, t) => { mem(i).n = Math.min(5, Math.floor(t / 1.6)); } }),
    (g, T, us, i) => { const n = us.length ? mem(i).n || 0 : 5; for (let m = 0; m < n; m++) el(g, 0, -14 - m * 12, 24 - m * 4, 6, RB[m], "#00000033", 1); if (n === 5) cc(g, 0, -80, 6, RB[5]); });

  add(Q, "colonne", "Colonne à bulles lumineuse", 120, 70, 200, sh(30) + R(-26, -14, 52, 14, 4, INK) + R(-22, -196, 44, 184, 20, "#bfe6fb88", "#8fc9ec", 3) + R(-26, -204, 52, 12, 4, INK),
    { d: "pose ses mains sur le tube et regarde les bulles monter en changeant de couleur." },
    () => stand(-40, 20, { dur: 14, r0: .1, r: .03, rs: 1, post: (g, s, H, t, p, sp, fx) => { if (sin(t) > .3) em(g, "😮", s.x - 26, s.y - H, 14, fx); } }),
    (g, T) => { const c = RB[Math.floor(T / 2) % 6]; g.save(); g.globalAlpha = .35; rr(g, -20, -194, 40, 180, 18, c); g.restore(); for (let n = 0; n < 8; n++) { const u = (T * .25 + n / 8) % 1; cc(g, sin(n * 2 + u * 6) * 10, -20 - u * 170, 3 + n % 3, "#ffffffcc", c, 1); } });

  add(Q, "sensoriel", "Mur sensoriel", 80, 200, 130, sh(90) + R(-96, -120, 192, 110, 8, "#ffe9c9", WOOD, 4) + E(-60, -84, 24, 20, "#c9a080") + N("M-80,-90 l6,6 M-70,-96 l6,6 M-56,-92 l6,6 M-46,-80 l6,6", "#a8806088", 2) + R(-24, -104, 44, 40, 4, "#dff3ff", "#8fa0b8", 3) + N("M36,-110 V-30", "#5a5468", 3) + [0, 1, 2, 3, 4].map(n => N(`M33,${-104 + n * 16} h6`, MET, 2)).join("") + C(70, -60, 12, "#e5485a", "#8f1f3a", 2) + R(-30, -54, 50, 30, 4, "#8fd07a"),
    { d: "touche la fourrure, le bois, le miroir et ouvre la fermeture éclair." },
    () => stand(-50, 22, { dur: 13, wx: 60, ws: .45, r: .05, rs: 2, post: (g, s, H, t, p, sp, fx) => rise(g, ["✨"], s.x + 20, s.y - H * .6, t, fx, { n: 2, h: 24 }) }));

  add(Q, "tenteSens", "Tente sensorielle étoilée", 110, 180, 140, sh(84) + P("M-86,0 Q-60,-120 0,-136 Q60,-120 86,0Z", "#2f3566", "#1a1f4a", 3) + P("M-30,0 Q-10,-60 0,-80 Q10,-60 30,0Z", "#151935"),
    { d: "s'allonge dans la tente étoilée pour se calmer tout doucement." },
    () => lie(0, -2, { dur: 16, back: 1, at: [0, 22] }),
    (g, T, us) => { for (let n = 0; n < 12; n++) { const a = .5 + .5 * sin(T * 2 + n * 1.7); g.globalAlpha = a; em(g, "✦", -60 + (n * 37) % 120, -110 + (n * 23) % 90, 9); } g.globalAlpha = 1; if (us.length) em(g, "💜", 0, -150 - abs(sin(T)) * 6, 14); });

  add(Q, "dominos", "Dominos en bois", 50, 220, 40, R(-110, -10, 220, 8, 3, "#e8c08f", "#c98f52", 1),
    { d: "aligne les dominos… puis pousse le premier pour tous les faire tomber !", flat: true, bb: true },
    i => stand(-130, 4, { dur: 11, sy: .76, r: .05, rs: 2, post: (g, s, H, t, p) => { mem(i).p = p; } }),
    (g, T, us, i) => { const p = us.length ? mem(i).p || 0 : .5, n = Math.floor(cl(p / .6) * 12), f = cl((p - .65) / .3) * 14; for (let m = 0; m < n; m++) { g.save(); g.translate(-100 + m * 17, -10); g.rotate(m < f ? 1.1 : 0); rr(g, -3, -22, 6, 22, 1, "#fffaf0", INK, 1.2); cc(g, 0, -16, 1.2, INK); cc(g, 0, -6, 1.2, INK); g.restore(); } });

  add(Q, "memory", "Memory géant", 50, 200, 50, Array.from({ length: 10 }, (_, n) => R(-95 + (n % 5) * 38, -44 + Math.floor(n / 5) * 22, 32, 18, 3, "#8f7bea", "#fff", 2)).join(""),
    { d: "retourne deux cartes, secoue la tête… et les repose.", flat: true },
    () => stand(-120, 6, { dur: 12, sy: .76, post: (g, s, H, t, p, sp, fx) => { const q = t % 4, a = Math.floor(t / 4) % 10, b = (a + 3) % 10; if (q < 2.5) [a, b].forEach((n, m) => { rr(g, -95 + (n % 5) * 38, -44 + Math.floor(n / 5) * 22, 32, 18, 3, "#fff", "#8f7bea", 2); em(g, ["🐱", "🌸", "🚗", "🍎", "⭐"][(n + m) % 5], -79 + (n % 5) * 38, -35 + Math.floor(n / 5) * 22, 11, fx); }); }, r: .12, rs: 5 }));

  add(Q, "peluches", "Boîte à doudous", 60, 110, 80, sh(48) + R(-50, -60, 100, 60, 8, "#ff9fc0", "#c9608a", 3) + C(-26, -64, 14, "#c98f5a") + C(-34, -76, 6, "#c98f5a") + C(-18, -76, 6, "#c98f5a") + C(8, -66, 13, "#fff", "#c9c3d5", 1) + C(32, -62, 12, "#74d68c"),
    { d: "fouille dans la boîte, retrouve son doudou préféré et lui fait un gros câlin.", bb: true },
    () => stand(-10, 26, { dur: 11, r: .06, rs: 1.6, post: (g, s, H, t, p, sp, fx) => { if (p > .35) { const [x, y] = [s.x, s.y - (s.hop || 0) - H * .52]; cc(g, x, y, H * .12, "#c98f5a"); cc(g, x - H * .08, y - H * .1, H * .045, "#c98f5a"); cc(g, x + H * .08, y - H * .1, H * .045, "#c98f5a"); rise(g, ["💗"], x, y - H * .4, t, fx, { n: 2, h: 30 }); } } }));

  add(Q, "hamac", "Hamac", 80, 240, 120, sh(110) + N("M-110,0 V-110 M110,0 V-110", WOOD, 9),
    { d: "s'allonge dans le hamac et se balance tout doucement." },
    i => ({ at: [0, 22], dur: 16, f: (t, p, H) => { const a = sin(t * 1.4) * 8; mem(i).a = a; return { x: a, y: -36 + H * .36, r: -1.5, piv: H * .4, air: 1, z: 4 }; } }),
    (g, T, us, i) => { const a = us.length ? mem(i).a || 0 : 0; g.beginPath(); g.moveTo(-110, -96); g.quadraticCurveTo(a, 0, 110, -96); g.quadraticCurveTo(a, -30, -110, -96); g.fillStyle = "#ffb45c"; g.fill(); g.strokeStyle = "#c9762c"; g.lineWidth = 2; g.stroke(); for (let n = -3; n <= 3; n++) ln(g, [[n * 26 + a * .5, -56], [n * 26 + a * .5, -34]], "#e5485a88", 3); });

  add(Q, "echecs", "Échecs géants", 90, 220, 60, Array.from({ length: 16 }, (_, n) => R(-96 + (n % 8) * 24, -48 + Math.floor(n / 8) * 22, 24, 22, 0, (n + Math.floor(n / 8)) % 2 ? "#4a4558" : "#fffaf0")).join(""),
    { d: "déplace les gros pions avec un copain… un peu au hasard !", seats: 2, flat: true },
    (i, k, j) => stand(j ? 130 : -130, -16, { dur: 14, wx: 10, ws: .8, r: .05, rs: 2, post: j ? null : (g, s, H, t) => { for (let n = 0; n < 4; n++) { const x = -84 + ((n * 48 + Math.floor(t / 2) * 24 * (n % 2 ? 1 : -1)) % 192 + 192) % 192; const c = n % 2 ? "#2a2630" : "#fff"; rr(g, x - 7, -62 - (n > 1 ? 22 : 0), 14, 18, 5, c, "#8a8494", 1.5); cc(g, x, -66 - (n > 1 ? 22 : 0), 6, c, "#8a8494", 1.5); } } }));

  add(Q, "sablier", "Sablier géant", 90, 80, 140, sh(34) + R(-32, -132, 64, 10, 4, WOOD, WD, 2) + R(-32, -12, 64, 10, 4, WOOD, WD, 2) + N("M-26,-122 V-12 M26,-122 V-12", WD, 4) + P("M-22,-122 L22,-122 L4,-67 L22,-12 L-22,-12 L-4,-67Z", "#e5f6ff99", "#8fc9ec", 2),
    { d: "retourne le grand sablier et regarde le sable couler, sans bouger." },
    i => stand(-56, 20, { dur: 14, r0: .08, r: .02, rs: 1, post: (g, s, H, t, p) => { mem(i).p = p; } }),
    (g, T, us, i) => { const p = us.length ? mem(i).p || 0 : 1, u = cl(p / .95); ln(g, [[-20 * (1 - u), -120 + u * 50], [20 * (1 - u), -120 + u * 50], [3, -70], [-3, -70]], null, 0, "#f2c86a"); if (u < 1) ln(g, [[0, -68], [0, -14]], "#f2c86a", 2); ln(g, [[-20 * u, -14 - u * 40], [20 * u, -14 - u * 40], [21, -14], [-21, -14]], null, 0, "#f2c86a"); });

  add(Q, "hoberman", "Sphère magique", 70, 70, 60, sh(30) + R(-30, -16, 60, 16, 6, "#c9a9f2", "#7f5fc0", 2) + C(0, -34, 16, "none", "#5fa8f0", 3) + N("M-16,-34 H16 M0,-50 V-18", "#5fa8f0", 2),
    { d: "ouvre et referme la sphère géométrique en respirant tout doucement." },
    () => stand(0, 22, { dur: 14, sy: .78, post: (g, s, H, t, p, sp, fx) => { const r = H * (.16 + .1 * sin(t * 1.2)), [x, y] = [s.x, s.y - H * .52]; cc(g, x, y, r, "#5fa8f022", "#5fa8f0", 2.4); for (let n = 0; n < 4; n++) { const a = n * PI / 4 + t * .2; ln(g, [[x - cos(a) * r, y - sin(a) * r], [x + cos(a) * r, y + sin(a) * r]], RB[n], 2); } tx(g, sin(t * 1.2) > 0 ? "inspire…" : "expire…", x, y - H * .6, 11, "#5f4ab5", fx); } }));

  add(Q, "yoga", "Coussin de yoga", 40, 120, 30, E(0, -8, 56, 14, "#74d68c", "#3f9a5a", 2) + E(0, -12, 40, 8, "#a5e8b5"),
    { d: "essaie de tenir sur un pied, en posture de l'arbre. Concentration !", flat: true },
    () => stand(0, -8, { dur: 13, r: .07, rs: 1.6, wx: 2, ws: 3, post: (g, s, H, t, p, sp, fx) => { rise(g, ["🌳"], s.x, s.y - H * 1.05, t, fx, { n: 1, sp: .3, h: 14 }); } }));

  add(Q, "bdTour", "Présentoir tournant à BD", 80, 90, 160, sh(40) + N("M0,0 V-150", MET, 5) + E(0, -4, 30, 7, MD),
    { d: "fait tourner le présentoir pour choisir sa bande dessinée préférée." },
    i => stand(-56, 22, { dur: 11, r: .05, rs: 2, post: (g, s, H, t, p) => { mem(i).t = t; if (p > .7) rr(g, s.x + 4, s.y - H * .6, 22, 28, 2, "#ffd15c", INK, 1.5); } }),
    (g, T, us, i) => { const t = us.length ? mem(i).t || 0 : 0, a = us.length && (t % 6) < 4 ? t * 2 : 0; for (let r = 0; r < 3; r++) for (let n = 0; n < 4; n++) { const ph = a + n * PI / 2, x = sin(ph) * 30, w = abs(cos(ph)) * 26; if (cos(ph) < 0) continue; rr(g, x - w / 2, -146 + r * 44, w + .5, 36, 2, RB[(n + r) % 6], INK, 1); } });

  add(Q, "globe", "Globe lumineux", 100, 70, 120, sh(30) + N("M-20,0 H20 M0,0 V-30", "#b5862c", 5) + N("M-34,-72 A40,40 0 0 0 30,-36", "#b5862c", 4),
    { d: "fait tourner le globe très vite et pose son doigt dessus au hasard… on part où ?" },
    i => stand(-50, 22, { dur: 10, r: .05, rs: 2, post: (g, s, H, t, p, sp, fx) => { mem(i).t = t; if (p > .6) bubble(g, ["Le Japon !", "Le Brésil !", "L'Égypte !"][Math.floor(i.x) % 3], s.x, s.y - H * 1.25, 12, fx); } }),
    (g, T, us, i) => { const t = us.length ? mem(i).t || 0 : 0, sp = t < 5 ? t * 6 : 30; g.save(); g.shadowColor = "#8fd0f5"; g.shadowBlur = 16; cc(g, 0, -64, 30, "#5fa8f0"); g.restore(); g.save(); g.beginPath(); g.arc(0, -64, 30, 0, 7); g.clip(); for (let n = 0; n < 4; n++) { const x = ((n * 30 + sp * 4) % 120) - 60; el(g, x, -64 + (n % 2 ? 8 : -10), 12, 9, "#74d68c"); } g.restore(); cc(g, 0, -64, 30, null, "#2f6fb0", 2); });

  add(Q, "aquarium", "Aquarium", 150, 160, 120, sh(76) + table(150, 40, WOOD) + R(-70, -120, 140, 70, 6, "#8fd5f5aa", "#5f8fb5", 4) + R(-66, -62, 132, 10, 2, "#f2d99c") + N("M-50,-62 q4,-20 -2,-36 M40,-62 q-6,-18 2,-30", "#3f9a5a", 4),
    { d: "colle son nez contre la vitre et suit un poisson du regard." },
    i => stand(-10, 26, { dur: 13, r0: -.05, wx: 30, ws: .5, post: (g, s, H, t) => { mem(i).x = s.x; } }),
    (g, T, us, i) => { const fx0 = us.length ? Math.max(-56, Math.min(56, mem(i).x || 0)) : null; for (let n = 0; n < 3; n++) { const x = fx0 !== null && !n ? fx0 + sin(T * 2) * 6 : sin(T * .6 + n * 2) * 50, y = -100 + n * 14, d = cos(T * .6 + n * 2) > 0 ? 1 : -1; g.save(); g.translate(x, y); g.scale(d, 1); el(g, 0, 0, 10, 6, ["#ff8f3c", "#ffd15c", "#e5485a"][n]); ln(g, [[-8, 0], [-16, -6], [-16, 6]], null, 0, ["#ff8f3c", "#ffd15c", "#e5485a"][n]); cc(g, 5, -1, 1.4, INK); g.restore(); } for (let n = 0; n < 3; n++) cc(g, 40, -66 - ((T * 30 + n * 20) % 50), 2, "#ffffffaa"); });

  // ---------- 6. NATURE, JARDINAGE ET MÉTÉO ----------
  add(V, "carrePotager", "Carré potager surélevé", 70, 150, 90, sh(66) + R(-66, -50, 132, 50, 4, "#c98f52", WD, 3) + E(0, -50, 62, 8, "#8a5a3a") + [-40, -10, 20, 46].map((x, n) => N(`M${x},-52 v-18`, "#3f9a5a", 3) + C(x, -72, 8, n % 2 ? "#ff6f8f" : "#7fc46c")).join(""),
    { d: "arrose les plantes avec son petit arrosoir en plastique." },
    () => stand(-90, 20, { dur: 11, r0: .12, r: .04, rs: 2, post: (g, s, H, t) => { const [x, y] = [s.x + H * .26, s.y - H * .5]; rr(g, x - 8, y - 6, 18, 14, 3, "#5fa8f0", "#2f6fb0", 1.5); ln(g, [[x + 10, y], [x + 24, y - 8]], "#2f6fb0", 3); for (let n = 0; n < 5; n++) { const u = (t * 1.5 + n / 5) % 1; cc(g, x + 26 + u * 20, y - 6 + u * u * 50, 2, "#8fd0f5"); } } }));

  add(V, "hotelInsectes", "Hôtel à insectes", 80, 90, 140, sh(40) + N("M0,0 V-40", WOOD, 7) + R(-36, -110, 72, 74, 3, "#c98f52", WD, 3) + P("M-44,-108 L0,-136 L44,-108Z", "#8a5a30") + [[-30, -104], [0, -104], [-30, -76], [0, -76]].map(([x, y], n) => R(x, y, 28, 26, 2, ["#e8c08f", "#a5764a", "#d9b080", "#8a5a3a"][n])).join("") + [0, 1, 2].map(n => C(-24 + n * 8, -94, 2.4, "#5a3014")).join(""),
    { d: "observe les abeilles et les coccinelles avec sa grosse loupe." },
    () => stand(-56, 20, { dur: 12, r0: .1, r: .03, rs: 1.5, post: (g, s, H, t) => { const [x, y] = [s.x + H * .2, s.y - H * .7]; cc(g, x, y, 9, "#dff3ff88", "#5a5468", 3); ln(g, [[x - 6, y + 7], [x - 12, y + 18]], WD, 3); } }),
    (g, T) => { [["🐞", 0], ["🐝", 2], ["🦋", 4]].forEach(([e, d]) => em(g, e, sin(T * .8 + d) * 40, -150 + cos(T * 1.1 + d) * 16, 13)); });

  add(V, "moulin", "Moulin à vent", 40, 60, 110, sh(26) + P("M-20,0 L-16,-24 H16 L20,0Z", "#e5485a", "#8f1f3a", 2) + N("M0,-24 V-80", "#7fc46c", 3),
    { d: "souffle très fort sur le moulin pour le faire tourner à toute vitesse !" },
    i => stand(-40, 20, { dur: 9, r0: .08, r: .03, rs: 3, post: (g, s, H, t, p, sp, fx) => { rise(g, ["💨"], s.x + H * .2, s.y - H * .8, t, fx, { n: 2, h: 10, sp: 1.4, z: 13 }); } }),
    (g, T, us) => { const a = T * (us.length ? 9 : 1.2); g.save(); g.translate(0, -84); g.rotate(a); for (let n = 0; n < 4; n++) { g.rotate(PI / 2); ln(g, [[0, 0], [22, -6], [18, 6]], null, 0, RB[n]); } g.restore(); cc(g, 0, -84, 3, "#fff"); });

  add(V, "mancheAir", "Manche à air colorée", 50, 110, 170, sh(30) + N("M-40,0 V-160", MET, 5),
    { d: "lève la tête pour regarder la manche à air danser dans le vent." },
    () => stand(-10, 26, { dur: 10, r0: -.1, r: .04, rs: 1.5 }),
    (g, T) => { for (let n = 0; n < 5; n++) { const x0 = -40 + n * 18, w = sin(T * 3 + n * .8) * 4 * (n + 1) / 3; ln(g, [[x0, -158 + w - (5 - n) * 1.6], [x0 + 18, -158 + w * 1.4 - (4 - n) * 1.6], [x0 + 18, -132 + w * 1.4 + (4 - n) * 1.6], [x0, -132 + w + (5 - n) * 1.6]], null, 0, n % 2 ? "#fff" : "#ff6f3c"); } });

  add(V, "cadran", "Cadran solaire", 70, 140, 40, E(0, -12, 64, 16, "#e8e2d5", "#a8a090", 3) + Array.from({ length: 12 }, (_, n) => { const a = n * PI / 6; return C(cos(a) * 52, -12 + sin(a) * 12, 2, INK); }).join(""),
    { d: "se met au milieu du cadran et regarde où tombe son ombre.", flat: true },
    () => stand(0, -12, { dur: 12, r0: .1, r: .02, rs: 1, post: (g, s, H, t) => { const a = .6 + t * .05; g.save(); g.globalAlpha = .35; g.translate(s.x, s.y); g.rotate(a); el(g, H * .34, 0, H * .36, H * .06, "#2a3a2a"); g.restore(); } }));

  add(V, "meteo", "Station météo", 70, 110, 140, sh(46) + N("M0,0 V-60", WOOD, 6) + C(0, -100, 44, "#fff", "#5fa8f0", 4) + T(-22, -108, "☀", 18, "#f2a020") + T(22, -108, "☁", 18, "#8fa0b8") + T(0, -72, "☂", 16, "#5fa8f0"),
    { d: "tourne l'aiguille de la météo : soleil, nuage ou pluie ?" },
    i => stand(-56, 20, { dur: 10, r: .05, rs: 2, post: (g, s, H, t) => { mem(i).t = t; } }),
    (g, T, us, i) => { const a = us.length ? (mem(i).t || 0) * 1.1 : -2.2; g.save(); g.translate(0, -100); g.rotate(a); ln(g, [[0, 0], [0, -32]], "#e5485a", 4); g.restore(); cc(g, 0, -100, 5, "#e5485a"); });

  add(V, "nichoir", "Nichoir à oiseaux", 50, 70, 160, sh(30) + N("M0,0 V-110", WOOD, 7) + R(-22, -150, 44, 44, 4, "#ffd9a5", WD, 3) + P("M-30,-146 L0,-170 L30,-146Z", "#e5485a", "#8f1f3a", 2) + C(0, -132, 7, "#5a3014") + N("M0,-116 h14", WD, 3),
    { d: "s'arrête sans faire de bruit et regarde un petit oiseau se poser sur le nichoir." },
    i => stand(-46, 20, { dur: 12, r0: -.08, r: .02, rs: 1, post: (g, s, H, t, p, sp, fx) => { mem(i).p = p; if (p > .4 && p < .8) em(g, "😍", s.x - 22, s.y - H * 1.04, 13, fx); } }),
    (g, T, us, i) => { if (!us.length) return; const p = mem(i).p || 0, u = cl(p / .35), x = lerp(120, 14, u), y = lerp(-220, -120, u) + (u < 1 ? sin(T * 18) * 3 : 0); el(g, x, y, 9, 7, "#5fa8f0"); cc(g, x + 7, y - 6, 5, "#5fa8f0"); ln(g, [[x + 11, y - 6], [x + 16, y - 5], [x + 11, y - 3]], null, 0, "#ffb45c"); cc(g, x + 8, y - 7, 1.2, INK); if (u < 1) ln(g, [[x - 4, y - 2], [x - 10, y - 12 + sin(T * 20) * 6]], "#2f6fb0", 3); });

  add(V, "flaque", "Flaque d'eau", 20, 140, 30, E(0, -10, 64, 16, "#9fd0f5", "#5f9fd0", 2) + E(-14, -14, 26, 5, "#cfe9fb"),
    { d: "saute à pieds joints dans la flaque… et éclabousse tout le monde !", flat: true, bb: true },
    () => stand(0, -8, { dur: 9, hop: 30, hs: 3.4, post: (g, s, H, t) => { const q = abs(sin(t * 3.4)); if (q < .3) for (let n = 0; n < 8; n++) { const a = PI + n * PI / 7; cc(g, s.x + cos(a) * (30 + (1 - q) * 20), s.y - 10 + sin(a) * (10 + (.3 - q) * 60), 3, "#8fd0f5"); } } }));

  add(V, "pissenlits", "Pissenlits", 20, 120, 50, [-40, -10, 24, 50].map((x, n) => N(`M${x},0 V${-26 - n % 2 * 10}`, "#5fa05a", 3) + C(x, -30 - n % 2 * 10, 9, "#ffffffdd", "#e0e0e0", 1)).join(""),
    { d: "cueille un pissenlit et souffle sur les graines… qui s'envolent partout !", flat: true },
    () => stand(-70, 16, { dur: 10, r0: .05, post: (g, s, H, t, p, sp, fx) => { const [x, y] = [s.x + H * .16, s.y - H * .78]; ln(g, [[x, y], [x, y + H * .3]], "#5fa05a", 2); if (p < .3) cc(g, x, y, 7, "#fff", "#e0e0e0", 1); else for (let n = 0; n < 9; n++) { const u = ((t - p * 0) * .3 + n / 9) % 1; em(g, "✳", x + 10 + u * 120 + sin(u * 8 + n) * 10, y - u * 60 + n * 3, 8, fx, 1 - u); } } }));

  add(V, "parterre", "Parterre de fleurs", 50, 160, 60, E(0, -8, 76, 16, "#8a5a3a") + Array.from({ length: 12 }, (_, n) => N(`M${-64 + n * 11},-10 V${-28 - n % 3 * 6}`, "#5fa05a", 2.5) + C(-64 + n * 11, -30 - n % 3 * 6, 6, RB[n % 6])).join(""),
    { d: "se penche pour sentir une fleur… et éternue : ATCHOUM !", flat: true },
    () => stand(-90, 14, { dur: 10, post: (g, s, H, t, p, sp, fx) => { if (p > .6 && p < .75) tx(g, "ATCHOUM !", s.x, s.y - H * 1.1, 14, "#e5485a", fx); else if (p > .2 && p < .6) rise(g, ["🌸"], s.x + 24, s.y - H * .8, t, fx, { n: 1, h: 16 }); } }),
    null);
  PQ._h.A("parterre", () => seq([[0, -90, 14], [.2, -60, 12, { r: .35 }], [.6, -60, 12, { r: .4 }], [.66, -60, 12, { r: -.2, hop: 10 }], [1, -80, 14]], { dur: 10, post: (g, s, H, t, p, sp, fx) => { if (p > .6 && p < .78) tx(g, "ATCHOUM !", s.x, s.y - H * 1.1, 14, "#e5485a", fx); else if (p > .2 && p < .6) rise(g, ["🌸"], s.x + 24, s.y - H * .8, t, fx, { n: 1, h: 16 }); } }));

  add(V, "pluvio", "Pluviomètre", 30, 40, 110, sh(16) + N("M0,0 V-50", WOOD, 5) + R(-10, -104, 20, 56, 3, "#dff3ffcc", "#5f8fb5", 2) + R(-8, -70, 16, 20, 2, "#8fd0f5") + [0, 1, 2, 3, 4].map(n => N(`M-10,${-96 + n * 10} h6`, "#5f8fb5", 1.5)).join(""),
    { d: "regarde combien d'eau est tombée dans le pluviomètre. Il a beaucoup plu !" },
    () => stand(-40, 18, { dur: 9, r0: .16, r: .03, rs: 1, post: (g, s, H, t, p, sp, fx) => { if (p > .5) bubble(g, "3 cm !", s.x, s.y - H * 1.25, 12, fx); } }));

  add(V, "brouette", "Brouette miniature", 40, 120, 70, sh(46) + P("M-50,-46 L36,-46 L24,-16 H-40Z", "#5fa8f0", "#2f6fb0", 3) + C(30, -10, 12, INK) + N("M-40,-30 L-70,-40 M-10,-16 L-14,0", MET, 4) + [0, 1, 2].map(n => E(-30 + n * 18, -48, 8, 6, "#8a5a30")).join(""),
    { d: "pousse la brouette pleine de pommes de pin et de feuilles.", hide: true },
    () => { const L = loop([[-120, 30], [0, 60], [120, 30], [0, 10]], { v: 36, dur: 14 }); return { ...L, post: (g, s, H, t, p, sp, fx) => { const d = L.pos(t * 36)[2] >= 0 ? 1 : -1; g.save(); g.translate(s.x + d * H * .4, s.y); g.scale(d * .7, .7); ln(g, [[-50, -46], [36, -46], [24, -16], [-40, -16]], "#2f6fb0", 3, "#5fa8f0"); cc(g, 30, -10, 12, INK); ln(g, [[-40, -30], [-70, -44]], MET, 4); [0, 1, 2].forEach(n => el(g, -30 + n * 18, -48, 8, 6, "#8a5a30")); g.restore(); } }; });

  add(V, "tronc", "Tronc d'arbre creux", 60, 220, 80, sh(100) + R(-100, -70, 200, 66, 30, "#9a6b45", "#5a3014", 3) + E(-100, -37, 18, 33, "#3a2410", "#5a3014", 3) + E(100, -37, 18, 33, "#c98f52", "#5a3014", 3) + E(100, -37, 10, 20, "none", "#8a5a30", 2) + N("M-60,-60 Q0,-70 60,-60 M-50,-20 Q0,-12 50,-24", "#7a4a2a", 2),
    { d: "passe à quatre pattes à l'intérieur du tronc creux.", bb: true },
    () => seq([[0, -140, 6, { sy: .6 }], [.15, -100, 0, { sy: .58 }], [.2, -80, 0, { sy: .58, back: 1 }], [.82, 80, 0, { sy: .58, back: 1 }], [.88, 110, 4, { sy: .6 }], [1, 140, 8, { hop: 10 }]], { dur: 10, fx: (t) => ({ r: sin(t * 8) * .05 }) }));

  add(V, "bassin", "Bassin aux nénuphars", 140, 200, 60, E(0, -16, 96, 26, "#c9b89a", "#8a7a6a", 3) + E(0, -18, 84, 20, "#7fcbee") + [[-40, -20], [20, -12], [50, -24]].map(([x, y]) => E(x, y, 14, 6, "#5fae5a") + C(x + 4, y - 4, 4, "#ff9fc0")).join(""),
    { d: "regarde une petite grenouille sauter de nénuphar en nénuphar.", flat: true },
    i => stand(-120, 0, { dur: 12, r0: .1, r: .03, rs: 1.5, post: (g, s, H, t, p, sp, fx) => { mem(i).t = t; if (sin(t * 1.7) > .8) tx(g, "Croâ !", 20, -70, 12, "#3f9a5a", fx); } }),
    (g, T, us, i) => { const t = us.length ? mem(i).t || 0 : 0, P3 = [[-40, -24], [20, -16], [50, -28]], q = t * .6, n = Math.floor(q) % 3, u = q % 1, a = P3[n], b = P3[(n + 1) % 3], x = lerp(a[0], b[0], u * 2), y = lerp(a[1], b[1], u * 2) - (u < .5 ? sin(u * 2 * PI) * 20 : 0); el(g, x, y - 4, 7, 5, "#3fae5a"); cc(g, x - 3, y - 9, 2.4, "#fff"); cc(g, x + 3, y - 9, 2.4, "#fff"); cc(g, x - 3, y - 9, 1, INK); cc(g, x + 3, y - 9, 1, INK); });
})();
// ======================== 7. VIE DE GARDERIE · LES ANCIENS JEUX · ANIMATIONS DES ÉLÉMENTS DÉJÀ LÀ ========================
(function () {
  const PQ = window.PARC, H = PQ && PQ._h; if (!H) return;
  const { add, A, stand, seq, loop, mem, cl, lerp, cc, el, rr, ln, qd, tx, em, rise, ball, bubble, sprite, C, E, R, P, N, T, sh, star, heart, table, WOOD, WD, MET, MD, INK, RB } = H;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs, PI = Math.PI;
  const VIE = "vie", X = "exterieur";
  const behind = (x, cut, o = {}) => stand(x, -8, { cut, at: [x, 22], end: [x, 24], r: .05, rs: 3, ...o });
  const GT = () => (window.PK ? PK.T : 0);

  // ---------- 7. VIE QUOTIDIENNE ----------
  add(VIE, "fontaineEau", "Fontaine à eau", 60, 70, 110, sh(30) + R(-22, -90, 44, 90, 8, "#d5dbe8", "#8a94a8", 3) + E(0, -90, 24, 7, "#bfc7d8", "#8a94a8", 2) + C(14, -50, 6, "#5fa8f0"),
    { d: "boit un grand coup… et s'essuie la bouche d'un revers de main." },
    () => stand(-34, 18, { dur: 9, post: (g, s, H, t, p, sp, fx) => { if (p < .6) qd(g, 2, -92, 8, -112, s.x + H * .1, s.y - H * .8, "#8fd0f5", 3); else em(g, "😋", s.x - 24, s.y - H, 14, fx); }, r0: .18, r: .02, rs: 2 }));

  add(VIE, "sieste", "Coin sieste", 60, 160, 50, sh(74) + R(-76, -26, 152, 18, 8, "#bfe6fb", "#5f8fb5", 2) + N("M-70,-8 V0 M70,-8 V0", MET, 4) + E(-56, -30, 18, 8, "#fff", "#c9c3d5", 1.5),
    { d: "bâille, s'allonge… et s'endort. Zzz…", bb: true },
    () => ({ at: [0, 24], dur: 16, f: (t, p, H) => p < .12 ? { x: 0, y: 22, r: sin(t * 3) * .05 } : { x: 0, y: -30 + H * .36, r: -1.5, piv: H * .4, air: 1, z: 6 }, post: (g, s, H, t, p, sp, fx) => { if (p < .12) em(g, "🥱", s.x + 22, s.y - H, 15, fx); else rise(g, ["Z", "z", "Z"], 30, -60, t, fx, { n: 3, sp: .4, h: 50, z: 16 }); } }));

  add(VIE, "casiers", "Casiers et porte-manteaux", 50, 180, 140, sh(86) + R(-86, -130, 172, 120, 4, "#ffe9c9", WOOD, 3) + [-60, -20, 20, 60].map((x, n) => R(x - 16, -60, 32, 46, 2, RB[n], WD, 1.5) + C(x, -104, 5, MET) + T(x, -70, "ABCD"[n], 10, "#fff")).join(""),
    { d: "accroche son sac à dos sur son porte-manteau, bien rangé." },
    i => stand(20, 24, { dur: 9, r: .05, rs: 2, post: (g, s, H, t, p) => { mem(i).p = p; if (p < .5) rr(g, s.x - H * .22, s.y - H * .7, H * .2, H * .26, 5, "#e5485a", "#8f1f3a", 1.5); } }),
    (g, T, us, i) => { [-60, -20, 60].forEach((x, n) => rr(g, x - 9, -102, 18, 22, 5, RB[(n + 2) % 6], INK, 1)); if (us.length && (mem(i).p || 0) >= .5) rr(g, 11, -102, 18, 22, 5, "#e5485a", "#8f1f3a", 1); });

  add(VIE, "bancChaussures", "Banc à chaussures", 40, 140, 60, sh(64) + R(-66, -40, 132, 12, 4, "#c98f52", WD, 2) + R(-62, -28, 124, 28, 2, "#e8c08f", WD, 2) + [-44, -14, 16, 46].map((x, n) => E(x, -6, 10, 5, RB[n])).join(""),
    { d: "s'assoit sur le banc pour rattacher son lacet. Double nœud !" },
    () => stand(0, -34, { dur: 10, sy: .82, r0: .22, r: .04, rs: 3, air: 1, at: [0, 18], post: (g, s, H, t, p, sp, fx) => { if (p > .7) tx(g, "Double nœud !", s.x, s.y - H, 12, "#5f4ab5", fx); } }));

  add(VIE, "lavabo", "Lavabo à hauteur d'enfant", 50, 90, 110, sh(40) + R(-34, -60, 68, 60, 4, "#fff", "#c9c3d5", 2) + E(0, -62, 30, 9, "#dff3ff", "#8fa0b8", 2) + N("M-10,-100 V-80 Q-10,-74 0,-74", MET, 4) + R(20, -82, 12, 16, 3, "#ff9fc0"),
    { d: "se lave les mains avec beaucoup, beaucoup de mousse de savon." },
    () => behind(0, -62, { dur: 10, post: (g, s, H, t) => { for (let n = 0; n < 7; n++) { const u = (t * .5 + n / 7) % 1; cc(g, sin(n * 3) * 22, -66 - u * 40, 4 + n % 3 * 2, "#ffffffcc", "#c9e8f8", 1); } } }));

  add(VIE, "bobo", "Coin bobo", 50, 120, 90, sh(56) + R(-50, -40, 100, 20, 6, "#fff", "#e5485a", 2) + R(-46, -20, 92, 20, 3, "#e5485a") + R(20, -80, 30, 26, 4, "#fff", "#e5485a", 2) + N("M35,-74 V-60 M28,-67 H42", "#e5485a", 3),
    { d: "s'assoit après une petite chute et reçoit un pansement tout coloré." },
    () => stand(-14, -36, { dur: 10, sy: .82, air: 1, at: [-14, 20], post: (g, s, H, t, p, sp, fx) => { if (p < .3) em(g, "😢", s.x + 22, s.y - H, 13, fx); else { em(g, "🩹", s.x + 6, s.y - H * .14, 12, fx); if (p > .5) em(g, "😊", s.x + 22, s.y - H, 13, fx); } } }));

  add(VIE, "gouter", "Table à goûter", 90, 210, 80, sh(96) + table(180, 46, "#ffe27a") + [-60, 0, 60].map(x => E(x, -58, 12, 4, "#fff", "#c9c3d5", 1)).join(""),
    { d: "s'assoit avec les copains pour manger une compote et une tranche de brioche.", seats: 3 },
    (i, k, j) => behind([-60, 0, 60][j], -54, { dur: 14, post: (g, s, H, t, p, sp, fx) => { const x = [-60, 0, 60][j]; if (j === 1) { rr(g, x - 8, -72, 16, 14, 3, "#ffb45c"); } else { el(g, x, -66, 9, 6, "#e8b46a"); } if (sin(t * 2 + j) > .8) em(g, "😋", x + 20, -100, 12, fx); } }));

  add(VIE, "tri", "Poubelles de tri", 40, 140, 80, sh(66) + [["#ffd15c", -44], ["#5fa8f0", 0], ["#74d68c", 44]].map(([c, x]) => R(x - 18, -60, 36, 60, 4, c, "#00000044", 2) + R(x - 20, -66, 40, 8, 3, c, "#00000044", 2)).join("") + T(-44, -26, "♻", 16, "#fff"),
    { d: "jette son papier de goûter dans la bonne poubelle. Bravo !" },
    () => stand(-90, 18, { dur: 8, r: .05, rs: 2, post: (g, s, H, t, p, sp, fx) => { const u = cl((p - .2) / .3); if (u < 1) rr(g, lerp(s.x + 12, 0, u) - 5, lerp(s.y - H * .55, -70, u) - sin(u * PI) * 30, 10, 8, 2, "#fff", "#8fa0b8", 1); else if (p < .8) em(g, "✅", 0, -96, 15, fx); } }));

  add(VIE, "chariot", "Chariot à jouets", 50, 110, 90, sh(46) + R(-46, -58, 92, 44, 6, "#e5485a", "#8f1f3a", 3) + [0, 1, 2, 3].map(n => C(-30 + n * 20, -62, 10, RB[n + 1])).join("") + C(-30, -8, 8, INK) + C(30, -8, 8, INK) + N("M46,-50 L70,-80", MET, 4),
    { d: "pousse le chariot rempli de ballons à travers toute la garderie.", hide: true },
    () => { const L = loop([[-120, 30], [0, 70], [120, 30], [0, 0]], { v: 38, dur: 14 }); return { ...L, post: (g, s, H, t) => { const d = L.pos(t * 38)[2] >= 0 ? 1 : -1; g.save(); g.translate(s.x + d * H * .42, s.y); g.scale(d * .7, .7); rr(g, -46, -58, 92, 44, 6, "#e5485a", "#8f1f3a", 3); [0, 1, 2, 3].forEach(n => cc(g, -30 + n * 20, -62, 10, RB[n + 1])); cc(g, -30, -8, 8, INK); cc(g, 30, -8, 8, INK); ln(g, [[-46, -50], [-70, -80]], MET, 4); g.restore(); } }; });

  add(VIE, "mouchoirs", "Boîte à mouchoirs", 30, 70, 90, sh(26) + table(60, 40, "#ffd9a5") + R(-20, -66, 40, 18, 4, "#8fd0f5", "#5f8fb5", 2) + P("M-6,-66 Q0,-82 6,-66Z", "#fff", "#c9c3d5", 1),
    { d: "tire un mouchoir… et se mouche très, très bruyamment : POUET !" },
    () => stand(-44, 20, { dur: 8, post: (g, s, H, t, p, sp, fx) => { if (p > .25) { const [x, y] = [s.x, s.y - H * .74]; rr(g, x - 10, y - 8, 20, 16, 4, "#fff", "#c9c3d5", 1); } if (p > .45 && p < .7) tx(g, "POUET !", s.x + 10, s.y - H * 1.12, 15, "#e5485a", fx); }, r: .1, rs: 6 }));

  add(VIE, "toise", "Toise girafe", 60, 80, 220, sh(30) + R(-14, -200, 28, 200, 10, "#ffd15c", "#b5862c", 2) + [0, 1, 2, 3, 4, 5, 6].map(n => C(-4 + (n % 2) * 8, -30 - n * 24, 5, "#c9802c")).join("") + E(10, -210, 22, 14, "#ffd15c", "#b5862c", 2) + C(20, -214, 2.4, INK) + N("M0,-222 l-4,-12 M10,-222 l2,-12", "#b5862c", 3) + Array.from({ length: 10 }, (_, n) => N(`M14,${-20 - n * 18} h8`, "#8a5a30", 2)).join(""),
    { d: "se met dos à la girafe et regarde au-dessus de sa tête : il a grandi !" },
    () => stand(30, 4, { dur: 10, r0: -.06, r: .02, rs: 1, post: (g, s, H, t, p, sp, fx) => { const y = s.y - H * .98; ln(g, [[s.x - 14, y], [s.x + 18, y]], "#e5485a", 3); if (p > .5) tx(g, "J'ai grandi !", s.x + 10, y - 22, 12, "#e5485a", fx); } }));

  add(VIE, "presences", "Tableau des présences", 50, 170, 150, sh(80) + N("M-70,0 V-120 M70,0 V-120", WOOD, 6) + R(-82, -140, 164, 96, 6, "#fff", WOOD, 4) + N("M0,-136 V-48", "#c9c3d5", 2) + T(-40, -120, "Maison", 11, "#8a8494") + T(40, -120, "Présent", 11, "#3f9a5a") + [0, 1, 2].map(n => R(18 + (n % 2) * 26, -108 + n * 18, 22, 12, 3, RB[n + 2])).join(""),
    { d: "déplace son étiquette prénom du côté « Présent ». Coucou tout le monde !" },
    i => stand(0, 22, { dur: 9, r: .05, rs: 2, post: (g, s, H, t, p) => { mem(i).p = p; } }),
    (g, T, us, i) => { const u = us.length ? cl(((mem(i).p || 0) - .2) / .4) : 0; rr(g, lerp(-52, 30, u), lerp(-104, -62, u), 26, 12, 3, "#e5485a"); });

  add(VIE, "gong", "Gong de rassemblement", 90, 120, 150, sh(56) + N("M-50,0 V-140 M50,0 V-140 M-56,-140 H56", "#8a5a30", 8) + N("M-20,-140 V-118 M20,-140 V-118", INK, 2),
    { d: "frappe le gong : BONG ! Tous les enfants s'arrêtent et se retournent." },
    i => stand(-76, 20, { dur: 9, r: .06, rs: 2, post: (g, s, H, t, p, sp, fx) => { mem(i).t = t; const q = t % 4.5; if (q < 1) { tx(g, "BONG !", 0, -168, 18, "#b5862c", fx); const U = H.U ? null : null; if (window.PK && PK.kids) for (const k of PK.kids.values()) if (!k.act && k.moving !== undefined) { k.tx = k.x; k.ty = k.y; k.wait = Math.max(k.wait || 0, 1.5); } } } }),
    (g, T, us, i) => { const q = us.length ? (mem(i).t || 0) % 4.5 : 9, a = q < 2 ? sin(q * 18) * .08 * (2 - q) : 0; g.save(); g.translate(0, -118); g.rotate(a); cc(g, 0, 40, 40, "#e8b44a", "#a8761c", 3); cc(g, 0, 40, 14, "#f5d27a"); g.restore(); if (q < 1.5) for (let n = 1; n <= 3; n++) cc(g, 0, -78, 40 + n * 12 + q * 30, null, `rgba(232,180,74,${.5 - q * .3})`, 2); });

  add(VIE, "solaire", "Crème solaire", 40, 60, 100, sh(24) + N("M0,0 V-50", MET, 5) + R(-18, -92, 36, 44, 8, "#ffd15c", "#b5862c", 2) + T(0, -64, "☀", 16, "#e5643c") + R(-6, -104, 12, 12, 3, "#e5643c"),
    { d: "se met un gros point de crème solaire blanc sur le nez." },
    () => stand(-40, 18, { dur: 8, post: (g, s, H, t, p) => { if (p > .4) cc(g, s.x + 1, s.y - (s.hop || 0) - H * .8, H * .025 + 1.5, "#fff"); }, r: .05, rs: 2 }));

  add(VIE, "parasol", "Parasol", 70, 220, 190, sh(100) + N("M0,0 V-170", MET, 6) + P("M-110,-150 Q0,-210 110,-150 Q82,-140 55,-150 Q27,-140 0,-150 Q-27,-140 -55,-150 Q-82,-140 -110,-150Z", "#ff8fa8", "#c9608a", 3) + P("M0,-190 L-55,-150 Q-27,-140 0,-150Z M0,-190 L55,-150 Q82,-140 110,-150Z", "#fff"),
    { d: "vient s'asseoir à l'ombre du parasol quand il fait trop chaud.", seats: 3 },
    (i, k, j) => stand([-60, 0, 60][j], 10, { dur: 16, sy: .78, r: .03, rs: 1 + j * .3 }));

  add(VIE, "objetsTrouves", "Panier des objets trouvés", 40, 100, 70, sh(44) + P("M-44,-50 L-36,0 H36 L44,-50Z", "#c98f52", WD, 3) + N("M-40,-30 H40 M-38,-14 H38", WD, 2) + E(-14, -52, 14, 6, "#5fa8f0") + E(18, -54, 10, 5, "#e5485a") + R(-4, -62, 12, 10, 3, "#ffd15c"),
    { d: "fouille dans le panier et retrouve sa casquette. Ouf !" },
    () => stand(-10, 22, { dur: 9, post: (g, s, H, t, p, sp, fx) => { if (p > .45) { g.save(); g.translate(s.x, s.y - (s.hop || 0) - H * .97); g.scale(fx, 1); g.beginPath(); g.arc(0, 4, H * .13, PI, 0); g.fillStyle = "#5fa8f0"; g.fill(); rr(g, 0, 1, H * .2, 5, 2, "#2f6fb0"); g.restore(); if (p < .65) tx(g, "Ouf !", s.x + 24, s.y - H * 1.15, 13, "#3f9a5a", fx); } else { } }, r: .1, rs: 4 }));

  add(VIE, "anniversaires", "Tableau des anniversaires", 50, 180, 160, sh(84) + N("M-70,0 V-120 M70,0 V-120", WOOD, 6) + R(-86, -150, 172, 104, 6, "#ffe0ec", "#c9608a", 4) + T(0, -128, "Joyeux anniversaire !", 12, "#c9608a") + [0, 1, 2, 3].map(n => R(-70 + n * 36, -114, 30, 30, 3, "#fff", "#c9c3d5", 1) + C(-55 + n * 36, -104, 7, ["#d9a074", "#f5d0b5", "#a8704a", "#f0c8a8"][n]) + E(-55 + n * 36, -90, 10, 4, RB[n])).join("") + N("M-80,-150 Q-60,-140 -40,-150 Q-20,-140 0,-150 Q20,-140 40,-150 Q60,-140 80,-150", "#ffd15c", 3),
    { d: "regarde les photos des copains accrochées au tableau des anniversaires." },
    () => stand(0, 22, { dur: 10, wx: 30, ws: .5, r0: -.05, post: (g, s, H, t, p, sp, fx) => { if (sin(t) > .5) em(g, "🎂", s.x + 26, s.y - H, 15, fx); } }));

  // la poussette multiple : un ourson-nounou promène les plus petits
  const P4 = (g, T, n, sw) => { g.save(); g.translate(sw, 0); rr(g, -84, -54, 168, 34, 10, "#5fa8f0", "#2f6fb0", 3); for (let m = 0; m < 4; m++) rr(g, -78 + m * 40, -58, 36, 10, 4, "#8fd0f5"); [-70, -30, 30, 70].forEach(x => cc(g, x, -10, 10, "#fff", INK, 3)); ln(g, [[84, -50], [112, -96]], MET, 4); const bx = 128; el(g, bx, -50, 22, 30, "#c98f5a", "#8a5a30", 2); cc(g, bx, -96, 20, "#c98f5a", "#8a5a30", 2); cc(g, bx - 14, -112, 7, "#c98f5a", "#8a5a30", 2); cc(g, bx + 14, -112, 7, "#c98f5a", "#8a5a30", 2); el(g, bx, -90, 9, 7, "#f5d0b5"); cc(g, bx - 6, -100, 2, INK); cc(g, bx + 6, -100, 2, INK); cc(g, bx, -92, 2.4, INK); ln(g, [[bx - 16, -66], [112, -94]], "#8a5a30", 6); el(g, bx - 8, -18, 8, 6, "#8a5a30"); el(g, bx + 10, -18, 8, 6, "#8a5a30"); g.restore(); };
  add(VIE, "poussette4", "Poussette multiple", 160, 300, 130, sh(140) + R(-84, -54, 168, 34, 10, "#5fa8f0", "#2f6fb0", 3) + [-70, -30, 30, 70].map(x => C(x, -10, 10, "#fff", INK, 3)).join("") + N("M84,-50 L112,-96", MET, 4) + E(128, -50, 22, 30, "#c98f5a", "#8a5a30", 2) + C(128, -96, 20, "#c98f5a", "#8a5a30", 2) + C(114, -112, 7, "#c98f5a") + C(142, -112, 7, "#c98f5a") + E(128, -90, 9, 7, "#f5d0b5") + C(122, -100, 2, INK) + C(134, -100, 2, INK) + C(128, -92, 2.4, INK),
    { d: "s'installe dans la grande poussette : Nounours promène tous les petits !", seats: 4, bb: true, hide: true },
    (i, k, j) => ({ at: [-60 + j * 40, 24], dur: 16, f: (t, p, H) => { const sw = sin(GT() * .7) * 50; return { x: -60 + j * 40 + sw, y: -30 + H * .2, cut: -54, sy: .9, air: 1, z: 2, hop: abs(sin(GT() * 5 + j)) * 2 }; } }),
    (g, T, us) => { if (!us.length) return; P4(g, T, us.length, sin(T * .7) * 50); });

  // le miroir déformant
  add(VIE, "miroir", "Miroir déformant", 120, 130, 190, sh(60) + N("M-52,0 V-30 M52,0 V-30", WOOD, 8) + R(-60, -186, 120, 160, 50, "#c9a9f2", "#7f5fc0", 6) + R(-50, -176, 100, 140, 44, "#e5f3ff") + N("M-30,-160 Q-40,-110 -24,-60", "#ffffffcc", 5),
    { d: "se plante devant le miroir et rigole en voyant son reflet tout étiré !" },
    i => stand(0, 34, { dur: 11, hop: 6, hs: 5, r: .08, rs: 5, post: (g, s, H, t, p, sp, fx) => { g.save(); g.beginPath(); if (g.roundRect) g.roundRect(-50, -176, 100, 140, 44); else g.rect(-50, -176, 100, 140); g.clip(); const w = sin(t * 2.2); sprite(g, sp, 0, -40, H * .62, -(1 + w * .5), 1 - w * .35 + .25); g.restore(); if (sin(t * 5) > 0) tx(g, "Ha ha ha !", s.x + 50, s.y - H * 1.05, 14, "#e5485a", fx); } }));

  add(VIE, "paillasson", "Tapis essuie-pieds", 20, 110, 30, R(-50, -24, 100, 22, 4, "#a8763c", "#5a3014", 2) + T(0, -8, "BIENVENUE", 11, "#fff6e0"),
    { d: "frotte ses chaussures sur le tapis… beaucoup, beaucoup trop longtemps !", flat: true },
    () => stand(0, -10, { dur: 8, wx: 10, ws: 14, r: .08, rs: 14, hop: 4, hs: 14, post: (g, s, H, t) => rise(g, ["💨"], s.x, s.y, t, 1, { n: 2, h: 14, z: 11 }) }));

  // ---------- LES ANCIENS JEUX DU PARC (avant, posés d'office) ----------
  add(X, "bacsable", "Bac à sable", 110, 420, 200, E(0, 0, 205, 92, "#c98f52") + E(0, -8, 186, 78, "#f7e2ac") + P("M-60,-12 l22,-40 h44 l22,40Z", "#f0cf86") + P("M-50,-48 h8 v-12 h8 v12 h8 v-12 h8 v12 h8 v-12 h8 v12 h14 v16 h-62Z", "#e5bd6a") + P("M90,0 l10,-34 h38 l10,34Z", "#f06a6a") + N("M96,-32 q24,-34 46,0", "#c94a4a", 6) + `<rect x="-122" y="-12" width="54" height="11" rx="5" fill="#5fa8f0" transform="rotate(-18 -122 -12)"/>`,
    { d: "construit un beau château de sable avec son seau et sa pelle, et plante un drapeau dessus !", seats: 3, bb: true, flat: true },
    (i, k, j) => { const [x, y] = [[-78, 30], [0, 44], [80, 28]][j]; return { at: [x, y], end: [x, y + 20], dur: 14, f: (t, p, H) => ({ x, y: y + 2, sy: .8 + sin(t * 5) * .03, r: sin(t * 2.5) * .06 }), post: (g, s, H, t, p) => { const kk = Math.min(1, p * 1.5) * .8 + .12; g.save(); g.translate(x + 44, y + 6); g.scale(kk, kk); g.fillStyle = "#e5bd6a"; g.strokeStyle = "#b5873c"; g.lineWidth = 2; g.beginPath(); g.moveTo(-26, 0); g.lineTo(-22, -26); for (const a of [-22, -14, -14, -6, -6, 6, 6, 14, 14, 22]) g.lineTo(a, (a / 8 | 0) % 2 ? -26 : -32); g.lineTo(22, -26); g.lineTo(26, 0); g.closePath(); g.fill(); g.stroke(); if (p > .6) { ln(g, [[0, -30], [0, -50]], "#8a5a30", 2); ln(g, [[0, -50], [16, -45], [0, -39]], null, 0, "#ff6f9c"); } g.restore(); } }; });

  // les balançoires (qui se balancent pour de vrai)
  add(X, "balancoires", "Balançoires", 160, 320, 230, sh(150) + N("M-150,4 L-96,-200 L-42,4 M150,4 L96,-200 L42,4 M-110,-196 H110", "#c98f52", 14),
    { d: "se balance de plus en plus haut, les jambes tendues… jusqu'au ciel !", seats: 2 },
    (i, k, j) => ({ at: [[-26, 48][j], 26], end: [[-26, 48][j], 40], dur: 12, f: (t, p, H) => { const m = mem(i); m.a ||= [0, 0]; const a = sin(t * 2.5) * .55 * Math.min(1, t / 2.5) * Math.min(1, (12 - t) / 2); m.a[j] = a; m.on = m.on || []; m.on[j] = GT(); const x0 = [-26, 48][j]; return { x: x0 + sin(a) * 130, y: -195 + cos(a) * 130 + H * .3, r: -a, piv: H * .3, air: 1 }; } }),
    (g, T, us, i) => { const m = mem(i); m.a ||= [0, 0]; m.on ||= []; for (let n = 0; n < 2; n++) { if (!(m.on[n] && T - m.on[n] < .2)) m.a[n] *= .97; const a = m.a[n], x0 = [-26, 48][n], x = x0 + sin(a) * 130, y = -195 + cos(a) * 130; for (const s of [-24, 24]) ln(g, [[x0 + s, -195], [x + s * cos(a), y - s * sin(a)]], "#8a7a8a", 4); g.save(); g.translate(x, y); g.rotate(-a); rr(g, -34, -4, 68, 14, 7, ["#f06a6a", "#5fa8f0"][n]); g.restore(); } });

  // la mare et sa barque
  add(X, "barque", "Mare et sa barque", 250, 380, 130, E(0, -20, 180, 64, "#e8d5a0") + E(0, -22, 166, 56, "#7fcbee") + E(-30, -34, 100, 26, "#a9e0f7", "", 0).replace("/>", ' opacity=".7"/>') + N("M-90,-10 q18,-10 36,0 t36,0 M40,8 q18,-10 36,0 t36,0", "#fff", 5) + `<g transform="translate(90 -44)"><ellipse rx="26" ry="15" fill="#ffd84d"/><circle cx="20" cy="-14" r="13" fill="#ffd84d"/><path d="M30,-14 l12,4 l-10,5Z" fill="#f5873c"/><circle cx="23" cy="-17" r="2.6" fill="#2a1a14"/></g>` + [[-140, -40], [-100, 16], [130, 0]].map(([x, y]) => E(x, y, 20, 8, "#5fae5a") + C(x + 4, y - 5, 5, "#ff9fc0")).join(""),
    { d: "monte dans la barque et fait le tour de la mare en ramant, en saluant le canard !", flat: true },
    () => ({ at: [0, 48], end: [0, 52], dur: 18, f: (t, p, H) => { const e = p < .06 ? p / .06 : p > .94 ? (1 - p) / .06 : 1, a = PI / 2 + p * 6.283, x = cos(a) * 110, y = -22 + sin(a) * 30; return { x: lerp(0, x, e), y: lerp(48, y, e) + sin(t * 2) * 2, z: lerp(48, y, e) + 30, r: sin(t * 2) * .04, cut: e >= 1 ? y - H * .16 : null, air: 1, sy: .94, boat: e >= 1 ? [x, y, sin(t * 2) * .04] : null }; },
      post: (g, s, H, t, p) => { if (p < .06 || p > .94) return; const a = PI / 2 + p * 6.283, x = cos(a) * 110, y = -22 + sin(a) * 30; g.save(); g.translate(x, y); g.rotate(sin(t * 2) * .04); g.fillStyle = "#e5646f"; g.strokeStyle = "#8f2a34"; g.lineWidth = 3; g.beginPath(); g.moveTo(-46, -18); g.lineTo(46, -18); g.quadraticCurveTo(38, 14, 22, 14); g.lineTo(-22, 14); g.quadraticCurveTo(-38, 14, -46, -18); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.fillRect(-40, -12, 80, 5); const r = sin(t * 3) * .5; ln(g, [[-20, -20], [-50 - cos(r) * 10, 4 + sin(r) * 6]], "#a8763c", 3); ln(g, [[20, -20], [50 + cos(r) * 10, 4 + sin(r) * 6]], "#a8763c", 3); g.restore(); } }));

  // la ronde (cercles peints au sol)
  add(X, "ronde", "Ronde des copains", 60, 300, 110, E(0, -20, 150, 52, "#ff9fb8") + E(0, -20, 118, 40, "#ffd9a5") + E(0, -20, 84, 28, "#a5d8f0") + E(0, -20, 46, 15, "#c9a9f2"),
    { d: "fait la ronde avec les copains en sautillant et en chantant.", seats: 3, flat: true, bb: true },
    (i, k, j) => ({ at: [(j - 1) * 70, 10], end: [(j - 1) * 110, 50], dur: 10, f: (t, p, H) => { const a = GT() * 1.5 + j * 2.09; return { x: cos(a) * 96, y: -20 + sin(a) * 32, z: -20 + sin(a) * 32, hop: abs(sin(t * 6)) * 12, r: sin(t * 6) * .06 }; }, post: j ? null : (g, s, H, t, p, sp, fx) => rise(g, ["♪", "♫"], 0, -60, t, fx, { n: 2, h: 40 }) }));

  // ---------- INVENTÉS EN PLUS ----------
  add(VIE, "lapin", "Clapier et son lapin", 90, 140, 90, sh(64) + R(-66, -76, 132, 70, 4, "#e8c08f", WD, 3) + Array.from({ length: 6 }, (_, n) => N(`M${-50 + n * 20},-72 V-12`, MET, 2)).join("") + P("M-74,-74 L0,-100 L74,-74Z", "#8a5a30"),
    { d: "caresse le lapin tout doux de la garderie et lui donne une carotte.", bb: true },
    () => stand(-70, 18, { dur: 12, r0: .14, r: .04, rs: 2, post: (g, s, H, t, p, sp, fx) => { const x = -30 + sin(t * .8) * 10; em(g, "🐇", x, -24 - abs(sin(t * 3)) * 4, 22, fx); if (p > .4) em(g, "🥕", x - 22, -30, 13, fx); rise(g, ["💗"], x, -50, t, fx, { n: 1, h: 20 }); } }));

  // la maisonnette s'appelle comme avant
  PQ.byId.cabane.n = "Maisonnette en bois";

  // ---------- LES ÉLÉMENTS DÉJÀ VENDUS : plusieurs enfants à la fois, et une animation pour ceux qui n'en avaient pas ----------
  A("manege", (i, k, j) => ({ at: [0, 26], dur: 14, f: (t, p, H) => { const a = GT() * 1.1 + j * 2.09; return { x: cos(a) * 82, y: -34 + sin(a) * 12, z: sin(a) > 0 ? 2 : -2, hop: (1 + sin(t * 3 + j)) * 9, air: 1, sy: .94 }; } }));
  A("train", (i, k, j) => ({ at: [j ? 80 : 0, 24], dur: 11, f: (t, p, H) => ({ x: (j ? 80 : 0) + sin(t * 5) * 1.5, y: -26 + H * .1, cut: -50, hop: abs(sin(t * 6)) * 3, air: 1 }), post: j ? null : (g, s, H, t, p, sp, fx) => { if (sin(t * 1.5) > .5) tx(g, "Tchou-tchou !", -84, -130, 13, "#e5485a", fx); } }));
  A("balles", (i, k, j) => ({ at: [0, 24], dur: 11, f: (t, p, H) => ({ x: sin(t * 1.3 + j * PI) * 46, y: -8 + H * .1, cut: -36, hop: abs(sin(t * 4 + j)) * 9, air: 1 }), post: j ? null : (g, s, H, t) => { RB.slice(0, 3).forEach((c, n) => { const u = (t * .9 + n * .33) % 1; ball(g, s.x + (n - 1) * 46, -40 - sin(u * PI) * 56, 10, c); }); } }));
  A("gonflable", (i, k, j) => ({ at: [(j - 1) * 50, 24], dur: 10, f: t => { const h = abs(sin(t * 2.9 + j * 1.3)); return { x: sin(t * .9 + j * 2) * 60, y: -58, hop: h * 60, r: sin(t * 2 + j) * .14 + (h < .12 ? .2 : 0), sy: h < .15 ? .78 : 1, air: 1 }; } }));
  A("picnic", (i, k, j) => stand(j ? 50 : -30, -2, { dur: 12, sy: .8, r: .05, rs: 1.6, at: [j ? 50 : -30, 16], post: (g, s, H, t, p, sp, fx) => { if (sin(t * 2 + j) > .6) em(g, j ? "🍓" : "🥪", s.x + 18, s.y - H * .55, 12, fx); } }));
  A("banc", (i, k, j) => stand(j ? 30 : -30, -2, { dur: 11, sy: .86, r: .04, rs: 1.5, at: [j ? 30 : -30, 14] }));
  A("tipi", (i, k, j) => stand(j ? 18 : -18, 4, { dur: 14, sy: .74, at: [j ? 18 : -18, 22], post: j ? null : (g, s, H, t, p, sp, fx) => { g.save(); g.globalAlpha = .45; ln(g, [[s.x + 10, s.y - H * .5], [s.x + 90, s.y - H * .9 + sin(t) * 20], [s.x + 90, s.y - H * .2 + sin(t) * 20]], null, 0, "#fff6b0"); g.restore(); rr(g, s.x + 4, s.y - H * .54, 12, 6, 2, "#5a5468"); } }));
  A("foot", (i, k, j) => j ? stand(0, 6, { dur: 11, post: null, at: [0, 18], wx: 50, ws: 1.4, r: .5, rs: 1.4 }) : { at: [-10, 86], dur: 11, f: t => ({ x: -10 + sin(t * 1.4) * 46, y: 86, hop: abs(sin(t * 7)) * 5, r: sin(t * 7) * .05 }), post: (g, s, H, t) => { const q = (t % 2.2) / 2.2, u = Math.min(1, q * 1.6), a = Math.floor(t / 2.2) % 2 ? 46 : -46; ball(g, lerp(s.x + 18, a, u), lerp(s.y - 8, -26, u) - sin(u * PI) * 34, lerp(11, 8, u)); } });
  A("glaces", () => stand(-30, 26, { dur: 11, r: .06, rs: 2, post: (g, s, H, t, p, sp, fx) => { if (p < .3) return; const [x, y] = [s.x + H * .18, s.y - H * .5]; ln(g, [[x - 6, y], [x, y + 16], [x + 6, y]], null, 0, "#e8b46a"); cc(g, x, y - 4, 7, ["#ffc9dd", "#c9f2d5", "#8a5a3a"][Math.floor(t) % 3]); if (sin(t * 3) > .6) em(g, "😋", s.x - 22, s.y - H, 13, fx); } }));
  A("fontaine", () => stand(-80, 14, { dur: 10, r0: .16, r: .04, rs: 3, post: (g, s, H, t) => { for (let n = 0; n < 6; n++) { const u = (t * 1.2 + n / 6) % 1; cc(g, -60 + sin(n * 2) * 14, -24 - sin(u * PI) * 30, 2.4, "#8fd5f5"); } } }));
  A("niche", () => stand(40, 16, { dur: 11, sy: .8, r: .06, rs: 2, post: (g, s, H, t, p, sp, fx) => { em(g, "🐈", 64, -6 - abs(sin(t * 2)) * 3, 22, fx); rise(g, ["💗"], 60, -30, t, fx, { n: 2, h: 30 }); } }));
  A("squelette", () => stand(-60, 14, { dur: 10, r: .05, rs: 2, post: (g, s, H, t, p, sp, fx) => { tx(g, String(1 + Math.floor(t * 1.5) % 206), s.x + 20, s.y - H * 1.12, 13, "#5f4ab5", fx); } }));
  A("potager", () => stand(-100, 12, { dur: 11, r0: .14, r: .04, rs: 2, post: (g, s, H, t) => { const [x, y] = [s.x + H * .26, s.y - H * .5]; rr(g, x - 8, y - 6, 18, 14, 3, "#5fa8f0", "#2f6fb0", 1.5); ln(g, [[x + 10, y], [x + 24, y - 8]], "#2f6fb0", 3); for (let n = 0; n < 5; n++) { const u = (t * 1.5 + n / 5) % 1; cc(g, x + 26 + u * 20, y - 6 + u * u * 40, 2, "#8fd0f5"); } } }));

  // ---------- ORDRE DES RÉCOMPENSES : un élément par chapitre de physique-chimie ----------
  const FIRST = ["toboggan", "balancoires", "bacsable", "barque", "trampo", "cabane", "potager", "ronde", "tourniquet", "pneu", "spirale", "ressort"];
  PQ.rewardOrder = () => { const seen = new Set(FIRST), L = [...FIRST]; for (const c of ["exterieur", "sport", "arts", "imitation", "calme", "nature", "vie", "deco", "arbres"]) for (const x of PQ.list) if (x.c === c && !seen.has(x.id)) { seen.add(x.id); L.push(x.id); } return L.filter(id => PQ.byId[id]); };
})();
// ======================== VIGNETTES DE LA BOUTIQUE : les parties animées, dessinées au repos ========================
(function () {
  const PQ = window.PARC, H = PQ && PQ._h; if (!H) return;
  const { C, E, R, P, N, T, star, INK, MET, WD, RB } = H;
  const EX = {
    bascule: `<g transform="rotate(10 0 -30)">${R(-128, -36, 256, 12, 6, "#ffb45c", "#b5762c", 2)}${N("M-110,-36 V-56 M110,-36 V-56 M-118,-56 H-102 M102,-56 H118", "#5fa8f0", 5)}</g>`,
    quilles: [10, 30, 50, 20, 40].map((x, n) => R(x - 7, -42, 14, 34, 7, RB[n], "#c9b8d0", 2)).join(""),
    chamboule: [[-24, 0], [0, 0], [24, 0], [-12, 1], [12, 1], [0, 2]].map(([x, r], n) => R(x - 10, -94 - r * 26, 20, 24, 3, RB[n], "#fff", 2)).join(""),
    bowling: [[120, -14], [132, -20], [132, -8], [144, -24], [144, -14], [144, -4]].map(([x, y], n) => R(x - 4, y - 16, 8, 16, 4, RB[n], "#fff", 1)).join(""),
    morpion: [0, 1, 2].map(r => [0, 1, 2].map(c => R(-70 + c * 50, -170 + r * 44, 40, 36, 6, ["#ffd9a5", "#c9f0d5", "#d5e4ff"][(r + c) % 3], WD, 2)).join("")).join("") + C(-50, -152, 10, "none", "#3f9a5a", 5) + N("M-9,-117 L9,-99 M9,-117 L-9,-99", "#3f6fd9", 5),
    pont: Array.from({ length: 15 }, (_, n) => { const x = -140 + n * 20, y = -40 + 24 * Math.cos(x / 300 * Math.PI); return R(x - 8, y - 4, 16, 7, 2, "#d9a56a", WD, 1.5); }).join("") + N("M-150,-104 Q0,-60 150,-104", "#c98f52", 3),
    tyrolienne: R(-159, -170, 18, 12, 4, "#ffd15c", "#b5862c", 2) + N("M-150,-158 V-140", "#5a5468", 3) + R(-166, -142, 32, 6, 3, "#e5485a"),
    nid: N("M-24,-196 L-40,-52 M24,-196 L40,-52", "#6b6478", 3) + E(0, -46, 62, 16, "#ff9f5c", "#c9602c", 4) + E(0, -48, 52, 10, "#ffd15c"),
    pneu: N("M0,-198 V-68", "#6b6478", 3) + E(0, -34, 36, 13, "#3a3640", "#1a1820", 3) + E(0, -34, 18, 6, "#6b6478"),
    bol: E(0, -40, 64, 18, "#5fa8f0", "#2f6fb0", 3) + E(0, -40, 50, 12, "#2f6fb0"),
    balancoires: [-26, 48].map((x, n) => N(`M${x - 24},-195 V-65 M${x + 24},-195 V-65`, "#8a7a8a", 4) + R(x - 34, -69, 68, 14, 7, ["#f06a6a", "#5fa8f0"][n])).join(""),
    hamac: P("M-110,-96 Q0,0 110,-96 Q0,-30 -110,-96Z", "#ffb45c", "#c9762c", 2),
    pyramide: [0, 1, 2, 3, 4].map(m => E(0, -14 - m * 12, 24 - m * 4, 6, RB[m], "#00000033", 1)).join(""),
    lego: Array.from({ length: 8 }, (_, m) => { const r = Math.floor(m / 5), c = m % 5, x = -90 + c * 36 + (r % 2) * 18; return R(x, -40 - r * 30, 34, 28, 3, RB[(m * 2) % 6], "#00000033", 2); }).join(""),
    sechoir: [0, 1, 2].map(m => R(-84 + m * 42, -114, 28, 34, 2, "#fff", "#c9b8d0", 1.5) + C(-70 + m * 42, -100, 7, RB[m])).join(""),
    boulier: [-96, -76, -56, -36, -16].map((y, r) => [0, 1, 2, 3, 4].map(n => C(-60 + n * 12, y, 6, RB[r])).join("")).join(""),
    sablier: P("M-20,-120 L20,-120 L3,-72 H-3Z", "#f2c86a"),
    mancheAir: P("M-40,-158 L50,-150 L50,-140 L-40,-132Z", "#ff6f3c") + N("M-22,-156 V-134 M14,-152 V-138", "#fff", 8),
    moulin: [0, 1, 2, 3].map(n => `<g transform="translate(0 -84) rotate(${n * 90})">${P("M0,0 L22,-6 L18,6Z", RB[n])}</g>`).join(""),
    meteo: N("M0,-100 L20,-124", "#e5485a", 4) + C(0, -100, 5, "#e5485a"),
    berceau: R(-46, -48, 92, 30, 12, "#ffd9e8", "#c9608a", 3) + E(-20, -48, 12, 9, "#f5d0b5"),
    volant: C(0, -84, 20, "none", "#2a2630", 6) + N("M-18,-84 H18 M0,-84 V-66", "#2a2630", 4),
    trainBois: R(-10, -6, 20, 12, 3, "#e5485a", INK, 1.5) + R(-36, -14, 20, 12, 3, "#5fa8f0", INK, 1.5),
    presences: R(-52, -104, 26, 12, 3, "#e5485a"),
    gong: C(0, -78, 40, "#e8b44a", "#a8761c", 3) + C(0, -78, 14, "#f5d27a"),
    boiteLettres: N("M30,-76 H52", MET, 3) + R(44, -84, 12, 8, 1, "#e5485a"),
    globe: C(0, -64, 30, "#5fa8f0", "#2f6fb0", 2) + E(-8, -70, 12, 9, "#74d68c") + E(12, -54, 10, 7, "#74d68c"),
    colonne: [0, 1, 2, 3, 4].map(n => C(Math.sin(n * 2) * 10, -40 - n * 32, 4, "#ffffffcc", "#8f7bea", 1)).join(""),
    aquarium: E(-20, -96, 10, 6, "#ff8f3c") + E(24, -84, 9, 5, "#ffd15c"),
    bdTour: [0, 1, 2].map(r => R(-13, -146 + r * 44, 26, 36, 2, RB[r * 2], INK, 1)).join(""),
    souhaits: [[-50, -88], [-20, -82], [20, -86], [50, -96], [-6, -108]].map(([x, y], m) => R(x - 2, y, 5, 30, 2, RB[m])).join(""),
    aimants: "AB3V".split("").map((c, n) => T(-60 + n * 40, -110, c, 26, RB[n])).join(""),
    culbuto: E(0, -38, 30, 32, "#e5485a", "#a8283a", 3) + C(0, -88, 22, "#e5485a", "#a8283a", 3) + C(-7, -92, 3, INK) + C(7, -92, 3, INK),
    limbo: R(-104, -84, 208, 6, 3, "#ff6f8f"),
    parachute: [0, 1, 2, 3, 4, 5].map(n => P(`M0,-16 L${130 * Math.cos(n * Math.PI / 3)},${-16 + 36 * Math.sin(n * Math.PI / 3)} A130,36 0 0 1 ${130 * Math.cos((n + 1) * Math.PI / 3)},${-16 + 36 * Math.sin((n + 1) * Math.PI / 3)}Z`, RB[n])).join(""),
    maisonPoupee: R(-36, -92, 12, 18, 5, RB[0]) + C(-30, -96, 5, "#f5d0b5"),
    poussette4: "", corde: "", tapisVille: ""
  };
  for (const id in EX) if (PQ.byId[id] && EX[id]) PQ.byId[id].ex = EX[id];
  const base = PQ.svg; // dans le parc, ces parties bougent (dessinées à part) ; dans la boutique, on les montre au repos
  PQ.svg = (x, cls = "", park) => base(!park && x.ex ? { ...x, s: x.s + x.ex } : x, cls);
})();

