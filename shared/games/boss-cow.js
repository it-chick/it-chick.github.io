/* The boss of World Englishes (Dec 2026): Daisy the cow, "Bells across the hills" (match, then sort).
   A call comes over the hills on a cloth banner. Every hill has a bell with a sign; ring the bell that answers the call.
   Round 1: like this. Round 2: Daisy moos, and her MOOO blows the signs to other bells (and with pairs one call comes twice, so there is no easy last one).
   Round 3: one or two calls got lost: they belong to no hill at all. For those the player rings Daisy's own bell.
   A mistake: the call drifts away over the hills and comes back later, never at once when there are only two bells left to think about. */
(function(root){
"use strict";
var K = "#3b2419";

/* ---------- calls that belong to no hill (round 3) ----------
   Read and chosen by hand (Dec 2026): for each unit some texts from other exercises (the start is enough), and for each question the ones that surely don't belong to it.
   A question without a list, or with a text that has changed, is not used for round 3. */
var LOST = {
  e6u1: {src: {a: "l1-x3 Using more than one language", b: "l2-x3 Sound only", c: "l2-x3 Changes with the situation", d: "l4-x3 Five phases that new", e: "l5-x3 Adjusting speech toward", f: "l5-x2 Repeating the question louder", g: "l3-x2 Brazil", h: "l1-x2 A baby in Dallas"},
    to: {"l1-x2": "def", "l1-x3": "bde", "l2-x2": "dfg", "l2-x3": "ad", "l3-x2": "bef", "l3-x3": "abe", "l4-x2": "fh", "l4-x3": "abe", "l5-x2": "bdgh", "l5-x3": "ad"}},
  e6u2: {src: {a: "l1-x4 Pronouns such as", b: "l1-x4 Law and government words", d: "l2-x1 The Treaty of Waitangi", f: "l5-x3 A language that few children", g: "l5-x3 An area of life", h: "l5-x2 Memes in English", i: "l2-x2 boomerang", k: "l2-x2 raccoon", j: "l1-x1 candle", o: "l1-x1 judge", m: "l5-x2 The United Nations", n: "l5-x2 Hollywood films"},
    to: {"l1-x1": "ik", "l1-x4": "dfg", "l2-x1": "hn", "l2-x2": "jo", "l4-x2": "fg", "l4-x3": "afg", "l5-x2": "abfg", "l5-x3": "adm"}},
  e6u3: {src: {a: "l1-x4 The /h/ at the start", b: "l2-x3 A narrow passage", c: "l2-x3 Sulky", d: "l3-x5 To know", e: "l3-x5 Outside of", f: "l4-x3 A cupboard", g: "l4-x3 The police in", w: "l3-x5 wee", x: "l3-x5 ken"},
    to: {"l1-x2": "wx", "l2-x2": "wx", "l1-x4": "bcg", "l2-x3": "defg", "l3-x2": "bg", "l3-x5": "bcfg", "l4-x2": "abc", "l4-x3": "bcde", "l5-x2": "bc"}},
  e6u4: {src: {a: "l1-x4 A pronoun used mainly", b: "l2-x4 Moving between two", c: "l3-x4 The name of the letter", d: "l3-x4 A French word for", e: "l4-x4 A rise in pitch", f: "l4-x4 An Australian shortened", g: "l5-x4 A barbecue", h: "l5-x4 A traffic light"},
    to: {"l1-x2": "be", "l1-x4": "bde", "l2-x4": "cde", "l3-x2": "abg", "l3-x4": "fgh", "l4-x4": "cgh", "l5-x2": "bgh", "l5-x4": "cdf"}},
  e6u5: {src: {a: "l1-x4 100,000", b: "l1-x4 A sound made with", c: "l1-x4 To move to an earlier", d: "l2-x4 The protests of 1952", e: "l2-x4 Small snacks", f: "l3-x4 A short word at the end", g: "l4-x4 About 500 American", h: "l5-x4 The main point of", j: "l4-x4 The colloquial English of Malaysia"},
    to: {"l1-x2": "dgh", "l1-x4": "defg", "l2-x2": "gj", "l2-x4": "abgj", "l3-x2": "ceg", "l3-x4": "ceg", "l4-x2": "bd", "l4-x4": "cde", "l5-x2": "ceg", "l5-x4": "cdeg"}},
  e6u6: {src: {a: "l1-x4 A traffic jam", b: "l1-x4 The day after", c: "l1-x4 A small local", d: "l2-x4 Second-hand", e: "l2-x4 “Pulling together", g: "l3-x4 A World Bank", h: "l4-x4 Work under a contract", i: "l4-x4 The wide middle", j: "l2-x2 Tanganyika and Zanzibar", l: "l2-x2 Kiswahili became", k: "l1-x2 The Gold Coast", m: "l1-x2 Britain took Lagos"},
    to: {"l1-x2": "jl", "l1-x4": "degi", "l2-x2": "km", "l2-x4": "abci", "l3-x2": "gh", "l3-x4": "abdh", "l4-x2": "ad", "l4-x4": "acde", "l5-x2": "adh"}},
  e6u7: {src: {b: "l2-x3 “You and I”", c: "l2-x3 A word after the verb", f: "l4-x4 A language that a government", g: "l4-x4 The language that teachers", h: "l5-x4 When the person began", i: "l5-x2 How one speaker says"},
    to: {"l1-x2": "gh", "l1-x4": "cfgh", "l2-x2": "hi", "l2-x3": "gh", "l2-x4": "hi", "l3-x4": "bcgh", "l4-x4": "bch", "l5-x4": "bcg"}},
  e6u8: {src: {a: "l1-x4 A listener does not stop", b: "l1-x4 A corpus of about", c: "l3-x4 Keeping the same way", d: "l3-x4 Adjusting more than", f: "l5-x4 A beat of Japanese", g: "l5-x4 English-looking words", h: "l5-x4 The national document", i: "l4-x2 The Charter was signed"},
    to: {"l1-x4": "cfgh", "l2-x2": "hi", "l3-x2": "fhi", "l3-x4": "bfgh", "l4-x2": "fgh", "l4-x4": "cfg", "l5-x2": "cdi", "l5-x4": "bcd"}},
  e6u9: {src: {a: "l1-x4 Hidden value", b: "l1-x4 Repeated complaints", c: "l2-x2 How different a voice", d: "l2-x2 How much of the", e: "l4-x2 Inheritance, expertise", f: "l4-x2 The native-speaker fallacy"},
    to: {"l1-x3": "bd", "l1-x4": "de", "l2-x2": "bef", "l4-x2": "bd", "l5-x3": "cd"}},
  e6u10: {src: {a: "l1-x4 The variety that learners", b: "l1-x4 A short study", c: "l2-x4 Made ranked lists", d: "l2-x4 The Lingua Franca Core", f: "l3-x4 Each file has", g: "l4-x4 An atlas of", h: "l4-x4 A table of criteria", i: "l4-x4 Understanding a word"},
    to: {"l1-x2": "fh", "l1-x4": "cfgh", "l2-x4": "bfh", "l3-x2": "cg", "l3-x4": "abh", "l4-x2": "bh", "l4-x4": "bdf"}}
};
function bare(t){ return String(t).replace(/^[*\s]+/, ""); }
/* the lost calls that fit under this question: first the ones from questions that are not in this game */
function strays(ex, all){ var id = String(ex.id).split("-"), L = LOST[id[0]], k = L && L.to[id.slice(1).join("-")], U = root.ICA && root.ICA.unitById && root.ICA.unitById[id[0]], X = {}, near = [], far = []; if (!k) return [];
  function put(x){ if (x && x.id) X[x.id] = x; } try { (U && U.lessons || []).forEach(function(l){ (l.try || []).forEach(put); }); if (root.UNITS) root.UNITS.forEach(function(u){ if (u.id === id[0]) u.lessons.forEach(function(l){ l.try.forEach(put); }); }); } catch(e){} all.forEach(put);
  k.split("").forEach(function(q){ var s = L.src[q], i = s.indexOf(" "), x = X[id[0] + "-" + s.slice(0, i)], p = s.slice(i + 1), c = null; if (!x || x.id === ex.id) return;
    if (x.pairs) x.pairs.forEach(function(r){ [1, 0].forEach(function(j){ if (!c && bare(r[j]).indexOf(p) === 0) c = {t: r[j], a: r[0], b: r[1], why: r[2] || ""}; }); }); else x.items.forEach(function(r){ if (!c && bare(r.t).indexOf(p) === 0) c = {t: r.t, a: r.t, why: r.why || ""}; });
    if (c){ c.lost = true; c.k = -1; (all.some(function(e){ return e.id === x.id; }) ? near : far).push(c); } });
  return root.Adventure.shuffle(far).concat(root.Adventure.shuffle(near)); }
function two(x){ return x.type === "sort" && x.buckets.length < 3; }
/* the shorter side of the pairs goes on the signs, the longer one is the call */
function longest(L){ return Math.max.apply(null, L.map(root.AdvPick.len)); }
function side(x){ return longest(x.pairs.map(function(p){ return p[1]; })) < longest(x.pairs.map(function(p){ return p[0]; })) ? 1 : 0; }

/* ---------- a bell, a bell frame, the bell tower: the same parts in the round and on the map ---------- */
var BIG = [1, 3, 4, 5, 5, 5, 6, 6, 6, 7, 8, 8], SML = [1, 3, 3, 4, 4, 4, 5, 6, 6];
function bell(A, x, y, small, a){ var W = small ? SML : BIG, n = W.length, j, sx; x = Math.round(x); y = Math.round(y); sx = Math.round(a * (n + 1) * .72); A.box(x + sx - 1, y + n, 4, 3, K); A.box(x + sx, y + n, 2, 2, "#8c5c3e");
  A.box(x - 1, y - 2, 3, 2, K); for (j = 0; j < n; j++){ sx = Math.round(a * j); A.box(x + sx - W[j] - 1, y + j, W[j] * 2 + 3, 1, K); } A.box(x + Math.round(a * n) - W[n - 1], y + n, W[n - 1] * 2 + 1, 1, K); A.box(x - 1, y - 1, 3, 1, K);
  for (j = 0; j < n; j++){ sx = x + Math.round(a * j); var w = W[j], rim = j > n - 3; A.box(sx - w, y + j, w * 2 + 1, 1, rim ? "#ffd65c" : "#f0b83c"); if (w > 2){ A.box(sx - w + 1, y + j, small ? 1 : 2, 1, "#ffeaa0"); A.box(sx + w - (small ? 1 : 2), y + j, small ? 2 : 3, 1, "#cc8a2c"); } } }
var ROOF = [["#d9644a", "#b84a34", "#f08a6c"], ["#4a7fb5", "#34608f", "#7fb0dc"], ["#e0a030", "#b87c1c", "#ffd070"], ["#8a5a9e", "#6a417c", "#b48ac4"], ["#4f8f7a", "#3a7060", "#80bca8"]];
function roof(A, x, y, w, h, C){ var j; for (j = 0; j < h; j++){ var q = Math.round((h - 1 - j) * (w / 2 - 4) / h); A.box(x - w / 2 + q - 1, y + j - 1, w - q * 2 + 2, 3, K); } for (j = 0; j < h; j++){ q = Math.round((h - 1 - j) * (w / 2 - 4) / h); A.box(x - w / 2 + q, y + j, w - q * 2, 1, j === 0 ? C[2] : j === h - 1 ? C[1] : j % 3 === 2 ? C[1] : C[0]); } }
/* a frame with one bell; x = its middle, y = its feet */
function frame(A, x, y, h, C, a){ x = Math.round(x); y = Math.round(y); var small = h < 30; [-11, 9].forEach(function(d){ A.ob(x + d, y - h + 5, 3, h - 5, "#a87650"); A.box(x + d, y - h + 5, 1, h - 5, "#dcae7c"); }); A.ob(x - 9, y - h + 6, 19, 2, "#8c5c3e"); bell(A, x, y - h + 10, small, a); roof(A, x, y - h, 30, small ? 5 : 6, C); }
/* the wooden bell tower on its hill */
function tower(A, x, y, a, low){ var i, j, L = low ? 24 : 40, d0 = L - 40; x = Math.round(x); y = Math.round(y); [-1, 1].forEach(function(s){ for (j = 0; j < L; j++){ var q = x + s * Math.round(18 - j * .15); A.box(q - 2, y - j, 5, 1, K); } }); 
  (low ? [[-4, -21]] : [[-4, -20], [-22, -38]]).forEach(function(r){ for (i = 0; i <= 30; i++){ var Y = y + r[0] + (r[1] - r[0]) * i / 30; [i - 15, 15 - i].forEach(function(d){ A.box(x + d, Math.round(Y) - 1, 1, 4, K); }); } for (i = 0; i <= 30; i++){ Y = y + r[0] + (r[1] - r[0]) * i / 30; [i - 15, 15 - i].forEach(function(d){ A.box(x + d, Math.round(Y), 1, 2, "#b8835a"); }); } });
  [-1, 1].forEach(function(s){ for (j = 0; j < L; j++){ var q = x + s * Math.round(18 - j * .15); A.box(q - 1, y - j, 3, 1, "#a87650"); A.box(q - 1, y - j, 1, 1, "#dcae7c"); } }); if (!low){ A.ob(x - 17, y - 22, 35, 3, "#a87650"); A.box(x - 17, y - 22, 35, 1, "#dcae7c"); } y -= d0;
  A.ob(x - 18, y - 42, 37, 4, "#8c5c3e"); A.box(x - 18, y - 42, 37, 1, "#c08a5c"); [-15, 13].forEach(function(d){ A.ob(x + d, y - 64, 3, 21, "#a87650"); A.box(x + d, y - 64, 1, 21, "#dcae7c"); }); A.ob(x - 12, y - 63, 25, 2, "#8c5c3e"); bell(A, x, y - 59, false, a); roof(A, x, y - 74, 44, 11, ROOF[0]); A.ob(x - 1, y - 79, 3, 4, "#ffd65c"); }
function posy(A, x, y, c){ x = Math.round(x); y = Math.round(y); A.box(x, y - 2, 1, 3, "#3f7a46"); A.box(x - 1, y - 5, 3, 3, c); A.box(x, y - 4, 1, 1, c === "#ffd65c" ? "#e8843a" : "#ffd65c"); }
function fence(A, x0, x1, y){ var x; for (x = x0; x < x1; x += 2) A.box(x, y - 7, 2, 4, K); for (x = x0; x < x1; x += 14){ A.ob(x, y - 9, 3, 9, "#fff6e0"); A.box(x + 2, y - 9, 1, 9, "#dcc59c"); } for (x = x0; x < x1; x++) if ((x - x0) % 14 > 3 || (x - x0) % 14 < 0) A.box(x, y - 6, 1, 2, "#fff6e0"); }
function appleTree(A, x, y){ x = Math.round(x); y = Math.round(y); A.ob(x - 1, y - 9, 3, 9, "#8c5c3e"); [[-5, -13, 5], [5, -13, 5], [0, -17, 6]].forEach(function(q){ A.disc(x + q[0], y + q[1], q[2] + 1, q[2] + 1, K); }); [[-5, -13, 5], [5, -13, 5], [0, -17, 6]].forEach(function(q){ A.disc(x + q[0], y + q[1], q[2], q[2], "#5e9e58"); }); A.disc(x - 1, y - 18, 4, 3, "#7ab868"); [[-6, -13], [2, -15], [6, -11], [-1, -20]].forEach(function(q){ A.box(x + q[0], y + q[1], 2, 2, "#e0503a"); }); }

/* the big letters of her MOOO */
var ABC = {M: ["##...##", "###.###", "#######", "#######", "##.#.##", "##...##", "##...##", "##...##"], O: [".####.", "######", "##..##", "##..##", "##..##", "##..##", "######", ".####."], "!": ["###", "###", "###", "###", ".#.", "...", "###", "###"]};
function big(A, ch, x, y, s){ var G = ABC[ch], h = 8, w = G[0].length, i, j; x = Math.round(x); y = Math.round(y); for (j = 0; j < h; j++) for (i = 0; i < w; i++) if (G[j][i] === "#") A.box(x + i * s - 2, y + j * s - 2, s + 4, s + 5, K);
  for (j = 0; j < h; j++) for (i = 0; i < w; i++) if (G[j][i] === "#"){ A.box(x + i * s, y + j * s, s, s, j < 3 ? "#fffcf0" : j < 6 ? "#ffe3dc" : "#f9c4ba"); if (!(j + 1 < h && G[j + 1][i] === "#")) A.box(x + i * s, y + j * s + s - 1, s, 1, "#e08f86"); } }

var CHANGED = "<br><b>“Mooo!” The signs have changed places.</b>";
var LOSTLINE = "“That was lovely! In the last round, some calls don’t belong to any of these hills. When you hear one of those, ring <u>my</u> bell instead.”";
var LINES = {hello: "“Mooo-rning! I’m Daisy. All day long, I hear calls from the hills.<br><b>Can you ring the bell that answers each one?</b>”", go: "I’ll try!",
  next: ["", LOSTLINE],
  lose: "“That was your last egg, but I have three new ones. Take a deep breath of fresh air, and we’ll start this round again.”", later: "“That’s fine! I’ll be here on the hill when you come back.”",
  bye: "“Now I can tell all the bells apart, even with my eyes closed. Come and listen with me any time!”"};

root.AdvBoss.add("cow", {
  land: {h: 80, draw: function(A, CP, cx, y){ var i; CP.shadow(cx, y + 1, 50, 5); for (i = -50; i <= 50; i++){ var h = Math.round(11 * Math.sqrt(1 - i * i / 2601)); A.box(cx + i, y - h - 1, 1, h + 3, K); } for (i = -49; i <= 49; i++){ h = Math.round(11 * Math.sqrt(1 - i * i / 2501)); A.box(cx + i, y - h, 1, h + 1, "#8cc66e"); A.box(cx + i, y - h, 1, Math.min(2, h), "#b4e08e"); A.box(cx + i, y - 1, 1, 2, "#6aa858"); }
    appleTree(A, cx - 37, y - 5); tower(A, cx, y - 6, 0, true); [[-24, -2, "#f6968c"], [-19, 0, "#fffcf0"], [-29, 0, "#ffd65c"], [24, -3, "#fffcf0"], [-7, 0, "#f6968c"], [8, -1, "#ffd65c"]].forEach(function(q){ posy(A, cx + q[0], y + q[1], q[2]); }); }},
  title: "Bells across the hills", types: ["match", "sort"],
  /* the banner, a hill for every sign, and the meadow in front have to fit above the text */
  fit: function(x){ var P = root.AdvPick, w = Math.min(root.innerWidth || 390, 600), h = root.innerHeight || 780, m = x.type === "match", z = w < 560 || h < 820 ? 2 : 3, S, C, n, sg, c, q, s; if (m ? x.pairs.length < 3 || x.pairs.length > 5 : x.type !== "sort" || x.buckets.length < 2 || x.buckets.length > 4 || x.items.length < 5 || x.items.some(function(i){ return i.b == null; })) return 9;
    if (m){ s = side(x); S = x.pairs.map(function(p){ return p[s]; }); C = x.pairs.map(function(p){ return p[1 - s]; }); } else { S = x.buckets; C = x.items.map(function(i){ return i.t; }); }
    n = S.length; sg = Math.max.apply(null, S.map(function(t){ return Math.max(44, P.tall(t, w - 40 * z)); })); c = Math.max.apply(null, C.map(function(t){ return P.tall(t, Math.min(w - 26 * z, 460)); }));
    q = Math.max.apply(null, m ? x.pairs.map(function(p){ return P.len(p[1 - s]) + P.len(p[2] || "") + 14; }) : x.items.map(function(i){ return P.len(i.t) + P.len(i.why || "") + 8; }));
    q = 36 + 22 * Math.max(3, Math.ceil(q / ((w - (w < 375 || h < 641 ? 40 : 130)) / 8)) + 1); s = P.full((c + n * (sg + 6 * z) + 40 * z) / (h - 64 - q) * .86 + (h < 641 ? .03 * (P.lines(x.q, (w - 40) / 8.4) - 1) : 0)); return s === 1 && two(x) ? 2 : s; },
  /* round 3 needs a lost call; and two bells are half a guess, so take them only when the unit has nothing better on this screen */
  good: function(X){ var u = String(X[0].id).split("-")[0], U = root.ICA && root.ICA.unitById && root.ICA.unitById[u] || (root.UNITS || []).filter(function(q){ return q.id === u; })[0], more = 3; try { if (U) more = root.AdvBoss.pool(U, "cow").filter(function(q){ return !two(q.x); }).length; } catch(e){} return strays(X[2], X).length > 0 && X.filter(two).length <= Math.max(0, 3 - more); },
  lines: LINES,
  make: function(S, B, H){
  var A = H.A, md = H.md, clamp = H.clamp, snd = H.snd, PI = Math.PI, G = {}, V = {W: 0, n: 3, sh: 0, lw: 0, bh: 0, top: 10, may: 0, foot: 0}, TW = [];
  var ex = null, R = 0, HL = [], SG = [], queue = [], spare = [], cur = null, n = 0, total = 0, done = [], none = null, top = null, lv = 0, tune = [], asks = "", note = null, extra = [];
  var cow = {x: 0, tx: 0, hop: -9, moo: -9, ring: -9, glad: -9}, me = {x: 0, tx: 0, hop: -9, joy: -9, sad: -9}, wind = -9, idle = 1;
  var CAST = H.cast(5, {wide: 25, tall: 23, not: ["cow", "goose", "cat2", "hstoat", "squirrel"], cameo: true});
  LINES.next[0] = "“You have good ears! In the next round, I’ll sing along.<br>" + (B.exs[1].type === "match" ? "My moo is so loud that it blows the signs to other bells, and you may hear the same call twice!”" : "My moo is so loud that it blows the signs to other bells!”"); if (!strays(B.exs[2], B.exs).length) LINES.next[1] = "“That was lovely! In the last round, I’ll sing even more, so hold on to your hat!”"; else LINES.next[1] = LOSTLINE;

  H.css("cow", ".adv .adv-l.cs,.adv .adv-l.cc,.adv .adv-l.cn{margin:0;max-width:none;will-change:auto}.adv .adv-l.cs{min-height:44px;padding:4px 10px 8px;overflow-wrap:break-word}.adv button.adv-l.cs,.adv button.adv-l.cn{animation:none}.adv button.adv-l.cs:focus-visible,.adv button.adv-l.cn:focus-visible{outline-offset:2px;z-index:2}" +
    ".adv-l.cs .cx{display:block;font-style:normal;font-weight:400;font-size:.86em;line-height:1.25;border-top:2px dotted #8c5c3e;margin-top:4px;padding-top:3px;align-self:stretch}" +
    ".adv .adv-l.cc{min-height:40px;padding:8px 14px 11px;pointer-events:none;background:#fffaf0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 4px 0 #e8786a,inset 0 -4px 0 #e8786a}.adv-l.cc em{display:block;font:700 13px/1.1 \"Silkscreen\",\"Comic Relief\",sans-serif;font-style:normal;color:#a8443a;margin:1px 0 2px}.adv.sm .adv-l.cc{padding:7px 12px 9px}.adv.sm .adv-l.cc em{display:none}" +
    ".adv .adv-l.cn{min-height:46px;padding:3px 9px 7px;line-height:1.15;background:#fff0b0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e6c468,inset 0 3px 0 #fffadc}.ctop{position:absolute;left:0;top:0;pointer-events:none;z-index:9}");

  /* ---------- little helpers ---------- */
  function mute(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
  function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !mute()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
  function Z(t, d, v, f){ if (root.ArcadeFX && !mute()) root.ArcadeFX.noise(t, d, v, f); }
  var NOTE = [1047, 880, 784, 659, 523], song = {
    ding: function(i, v){ var f = NOTE[i % 5]; v = v || 1; T(f, 0, .95, "sine", .24 * v); T(f * 2, 0, .5, "sine", .08 * v); T(f * 2.76, 0, .22, "sine", .06 * v); T(f / 2, 0, .6, "triangle", .07 * v); Z(0, .02, .12 * v, 5200); },
    clonk: function(i){ var f = NOTE[i % 5]; T(f * .5, 0, .16, "triangle", .28, f * .46); T(f * .74, 0, .1, "sine", .1); Z(0, .05, .24, 1400); },
    cowbell: function(){ [0, .13].forEach(function(t){ T(562, t, .2, "square", .05); T(845, t, .16, "square", .04); T(562, t, .24, "triangle", .2); Z(t, .02, .14, 3800); }); },
    moo: function(k){ k = k || 1; T(118, 0, .22, "sawtooth", .13 * k, 176); T(176, .2, .62, "sawtooth", .15 * k, 128); T(236, 0, .22, "triangle", .16 * k, 352); T(352, .2, .6, "triangle", .16 * k, 256); if (k === 1){ Z(.2, .7, .2, 900); Z(.35, .6, .14, 2600); } },
    toss: function(){ T(620, 0, .16, "sine", .13, 980); }
  };
  /* something that takes d seconds: fn gets 0..1. With reduced motion it is done at once */
  function tw(d, fn, end){ if (S.rm || !(d > 0)){ if (fn) fn(1); if (end) end(); return; } TW.push({t: S.t, d: d, fn: fn, end: end}); }
  function run(){ TW.slice().forEach(function(q){ if (TW.indexOf(q) < 0) return; var k = clamp((S.t - q.t) / q.d, 0, 1); if (q.fn) q.fn(k); if (k >= 1){ TW.splice(TW.indexOf(q), 1); if (q.end) q.end(); } }); }
  function soft(k){ return k < .5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2; }
  function plain(h){ var d = document.createElement("div"); d.innerHTML = h; [].forEach.call(d.querySelectorAll("rt"), function(r){ r.remove(); }); return d.textContent; }
  /* a label with its middle at x, y; k = size, r = tilt */
  function put(l, x, y, k, r){ l.x = x; l.y = y; l.el.style.transform = "translate(" + Math.round(x * S.z - l.w / 2) + "px," + Math.round(y * S.z - l.h / 2) + "px)" + (r ? " rotate(" + r.toFixed(1) + "deg)" : "") + (k != null && k !== 1 ? " scale(" + Math.max(.01, k).toFixed(3) + ")" : ""); }
  /* two lines of text leave empty cloth at both sides: as narrow as the lines allow */
  function snug(l, max){ l.fit(max); var h = l.h, lo = Math.max(60, l.w * .5), hi = l.w; if (h < 56) return; while (hi - lo > 5){ var m = (lo + hi) / 2; l.el.style.maxWidth = m + "px"; if (l.el.offsetHeight > h || l.el.scrollWidth > l.el.offsetWidth) lo = m; else hi = m; } l.fit(Math.ceil(hi + 1) / S.z + .01); }
  /* how much of the stage these texts would cover, in art pixels */
  function covers(L){ var w = S.g.canvas.closest(".adv"), b = w.querySelector(".adv-bub"), c = b.cloneNode(true), m = 0; c.removeAttribute("aria-live"); c.className = "adv-bub"; c.style.cssText = "position:absolute;left:0;right:0;bottom:0;visibility:hidden"; w.querySelector(".adv-wrap").appendChild(c); L.forEach(function(h){ c.querySelector("p").innerHTML = h; m = Math.max(m, c.offsetHeight); }); c.remove(); return Math.max(0, m - w.querySelector(".adv-say").offsetHeight) / S.z; }

  /* ---------- what she says ---------- */
  function name(k){ return isMatch() ? ex.pairs[k][side(ex)] : ex.buckets[k]; }
  function isMatch(){ return ex.type === "match"; }
  function q(l){ return (l == null ? lv : l) === 0 ? "<br><b>" + md(ex.q) + "</b>" : ""; }
  function yay(c, l){ l = l == null ? lv : l; var w = c.why ? " " + md(c.why) : ""; if (c.lost) return l > 1 ? "No hill for this one! " + full(c) : "“Right, that’s not for my hills!” " + full(c) + (/[.!?”]\*?$/.test(c.b || c.a) ? "" : ".") + (l ? "" : w); return (l > 1 ? isMatch() ? "<b>" + md(name(c.k)) + ":</b>" + w : w || "Yes!" : full(c) + (isMatch() ? "." : "<br>") + w).replace(/([.!?”])\.( |$)/, "$1$2") + q(l); }
  function full(c){ return "<b>" + md(c.a) + (c.b ? ":" : "") + "</b>" + (c.b ? " " + md(c.b) : ""); }
  /* [the course's md text, more html]: the referee runs the first one through md() */
  function oops(c, k, l){ l = l == null ? lv : l; if (c.lost) return ["**No hill has the answer to this call" + (l > 1 ? "." : ":") + "** " + (l > 1 ? "" : "“" + c.t + (/[.!?”]\*?$/.test(c.t) ? "" : ".") + "” ") + "It’s a lost call, so you should ring **Daisy’s own bell**.", q(l).slice(4)]; return [(k < 0 ? "**This one has a hill:** " : "**Not the bell** for “" + name(k) + "”" + (l > 1 ? ". " : ": ")) + (l > 1 && k >= 0 ? "" : "“" + c.t + (/[.!?”]\*?$/.test(c.t) ? "" : ".") + "” ") + (c.why && !c.lost ? c.why : ""), q(l).slice(4)]; }
  function tip(){ return R === 2 && none ? "“Does this call belong to a hill, or should you ring my bell?”" : R === 1 ? "“Which bell is it now?”" : "“Which bell answers the call?”"; }

  /* ---------- where everything is ---------- */
  function hill(i){ return HL[i] || (HL[i] = {i: i, y: S.H + 60, ty: S.H + 60, ring: -9, hop: -9, bloom: [], x: 0, who: CAST[i % CAST.length]}); }
  /* rows = the feet of the bells */
  function set(num, y0, step, may, foot){ var W = S.W, i, wide = V.lw + 38, free = W - wide, m = Math.round(clamp((free - 32) * .3, 1, 34)); V.n = num; V.may = may; V.foot = foot; V.bell = clamp(Math.floor(step - 1), 24, 34); if (V.bell < 30 && V.bell > 26) V.bell = 26;
    for (i = 0; i < Math.max(num, HL.length); i++){ var h = hill(i), l = i % 2 === 0, on = i < num; h.ty = on ? Math.round(y0 + i * step) : S.H + 70; h.x = l ? 16 + m : W - 17 - m; h.sx = l ? h.x + 20 + V.lw / 2 : h.x - 20 - V.lw / 2; var a = l ? h.x + 20 + V.lw : 0, b = l ? W : h.x - 20 - V.lw; h.free = b - a; h.ax = h.free >= 27 ? l ? a + Math.min(h.free / 2, 22) : b - Math.min(h.free / 2, 22) : 0; h.tr = h.free >= 62 ? l ? W - 14 : 14 : 0; if (!V.lw){ h.ax = l ? W - 42 : 42; h.tr = l ? W - 14 : 14; } }
    SG.forEach(function(s){ var h = hill(s.h); s.tx = h.sx; }); }
  function people(){ var W = S.W, p = B.phase; if (p === "hello"){ me.tx = W / 2 - 40; cow.tx = W / 2 + 44; } else if (none || V.flat && p === "play"){ me.tx = 14; cow.tx = W - 22; } else { me.tx = W * .5 - 34; cow.tx = W * .5 + 24; } }
  function still(){ people(); HL.forEach(function(h){ h.y = h.ty; }); V.my = V.may; V.fy = V.foot; me.x = me.tx; cow.x = cow.tx; SG.forEach(function(s){ if (!s.go){ s.x = s.tx; } }); }
  G.lay = function(){ var W = S.W; if (top){ top.width = W; top.height = S.H; top.style.width = W * S.z + "px"; top.style.height = S.H * S.z + "px"; }
    var first = !V.W || S.rm || V.W !== W || V.H !== S.H; V.W = W; V.H = S.H; if (!ex || B.phase === "hello") hello(); else if (B.phase === "play") plan(); else finale(); if (first) still(); drawn(); };
  function hello(){ var fl = S.floor(), H0 = fl - 10; V.lw = 0; V.sh = 0; V.top = 8; var y0 = Math.max(44, H0 * .36), last = H0 - 40, step = clamp((last - y0) / 2, 18, 46); set(3, last - step * 2, step, last + 8, H0 - 4); }
  function plan(){ V.flat = false; V.cap = 0; var W = S.W, z = S.z, t, need, rowH, sh, bh, fl, FG, free, num = SG.length, calls = queue.concat(cur ? [cur.c] : [], done, extra, spare), maxW = Math.min(W - 28, 210), txt = [], probe;
    for (t = 0; t < 5; t++){ S.small(t > 1); lv = [0, 1, 1, 2, 2][t]; asks = "<b>" + md(ex.q) + "</b>" + (t < 4 ? "<br>" + tip() : ""); signs(false); sh = V.sh; probe = S.lab("", "cc"); bh = 0; calls.forEach(function(c){ probe.el.innerHTML = cloth(c); snug(probe, maxW); bh = Math.max(bh, probe.ah()); }); probe.off(); bh = Math.ceil(bh); if (none){ none.el.style.width = ""; none.fit(W - 66); }
      txt = [asks]; calls.forEach(function(c){ txt.push(yay(c)); if (S.rm && R > 0) txt.push(yay(c, Math.max(lv, 1)) + CHANGED); var w = SG.reduce(function(a, s){ return H.len(name(s.b)) > H.len(name(a)) ? s.b : a; }, SG[0].b); var o = oops(c, w); txt.push(md(o[0]) + "<br>" + o[1]); }); fl = Math.floor(S.H - covers(txt) - 9); FG = Math.max(26, none ? none.ah() + 4 : 0); rowH = Math.max(sh + (t < 4 ? 6 : 4), 25); need = 5 + bh + 3 + num * rowH + FG; if (need + num * [3, 3, 2, 0, 0][t] <= fl) break; }
    if (need > fl && S.H < 170) return flat(num, calls); V.t = Math.min(t, 4); if (asks !== S.q){ if (S.told) S.q = asks; else S.ask(asks); } V.over = need - fl; free = Math.max(0, fl - need); var up = Math.min(free * .5 / num, rowH < 32 ? 13 : 9), fg = Math.min(free * .28, 24), sky = Math.min(free - up * num - fg, 34); if (sky < 10 && free >= 12){ sky = Math.min(12, free); up = Math.max(0, free - sky - fg) / num; if (up < 0) up = 0; } var rest = free - up * num - fg - sky; rowH += up + rest * .7 / num; V.top = 5 + sky; V.bh = bh; V.maxW = maxW; V.sky = sky;
    set(num, V.top + bh + 3 + rowH, rowH, fl - FG - fg - rest * .3 + 6, fl - 2); if (cur){ dress(cur); if (cur.home){ cur.x = W / 2; cur.y = V.top + bh / 2; } } board(); }
  /* a phone on its side has no room for hills behind each other: the banner between the chick and Daisy, and the signs side by side under it */
  function flat(num, calls){ var W = S.W, cells = num + (none ? 1 : 0), cols = cells < 4 ? cells : cells === 4 ? 2 : 3, rows = Math.ceil(cells / cols), cw = W / cols, bh = 0, probe, fl, txt, i, rowH; V.flat = true; V.cap = cw - 8; V.maxW = W - 96; V.sky = 0; S.small(true); lv = 2; asks = "<b>" + md(ex.q) + "</b>"; if (asks !== S.q){ if (S.told) S.q = asks; else S.ask(asks); } signs(false);
    probe = S.lab("", "cc"); calls.forEach(function(c){ probe.el.innerHTML = cloth(c); snug(probe, V.maxW); bh = Math.max(bh, probe.ah()); }); probe.off(); if (none){ none.el.style.width = ""; none.fit(V.cap); } txt = [asks]; calls.forEach(function(c){ var o = oops(c, SG[0].b); txt.push(yay(c), md(o[0])); }); fl = S.H - covers(txt) - 8; V.bh = Math.max(26, Math.ceil(bh)); V.top = 3; rowH = Math.max(V.sh + 5, none ? none.ah() + 5 : 0, Math.min(40, (fl - V.bh - 4) / rows)); V.t = 5; V.over = V.bh + 4 + rows * rowH - fl; V.n = num; V.bell = 24; V.may = S.H + 30; V.foot = 30;
    for (i = 0; i < Math.max(cells, HL.length); i++){ var h = hill(i), rw = Math.floor(i / cols), k = Math.min(cols, cells - rw * cols); h.ax = h.tr = 0; h.x = h.sx = W / 2 + (i % cols - (k - 1) / 2) * cw; h.ty = i < cells ? Math.round(V.top + V.bh + 3 + (rw + 1) * rowH) : S.H + 70; } if (none) V.nx = hill(num);
    SG.forEach(function(s){ s.tx = hill(s.h).sx; }); if (cur){ dress(cur); if (cur.home){ cur.x = W / 2; cur.y = V.top + V.bh / 2; } } }
  /* the signs: one width for all, as tall as the tallest */
  function signs(end, room){ var z = S.z, w = 0, h = 0, max = Math.floor((S.W - 46) * z); max = Math.floor(V.cap ? V.cap * z : Math.min(max, 150 * z)); SG.forEach(function(s){ s.l.el.innerHTML = H.word(name(s.b)) + (end ? extraOf(s) : ""); s.l.el.style.cssText = "width:max-content;max-width:" + max + "px"; w = Math.max(w, s.l.el.offsetWidth); }); w = Math.max(w + 1, 56 * z); SG.forEach(function(s){ s.l.el.style.width = w + "px"; s.l.el.style.maxWidth = "none"; s.l.el.style.height = ""; h = Math.max(h, s.l.el.offsetHeight); }); if (!end) SG.forEach(function(s){ s.l.el.style.height = h + "px"; }); SG.forEach(function(s){ s.l.w = w; s.l.h = s.l.el.offsetHeight; }); V.lw = w / z; V.sh = Math.ceil(h / z); }
  /* after the round every sign also shows what belongs to it, if there is room */
  function extraOf(s){ var L = done.filter(function(c, i){ return !c.lost && c.k === s.b && done.map(function(d){ return d.t; }).indexOf(c.t) === i; }); if (isMatch()){ var p = ex.pairs[s.b]; return "<div class=\"cx\">" + md(p[1 - side(ex)]) + "</div>"; } return L.length ? "<div class=\"cx\">" + L.map(function(c){ return md(c.t); }).join("<br>") + "</div>" : ""; }
  function finale(){ var fl = Math.floor(S.floor() - 9), num = SG.length, t, need, FG = 26, rowH, hs; if (!num) return; V.now = S.floor(); V.flat = false; V.cap = 0; V.top = 6; for (t = B.phase === "lost" ? 2 : 0; t < 4; t++){ S.small(t % 2 === 1); signs(t < 2); need = 6 + num * Math.max(V.sh + 6, 25) + FG; if (need <= fl) break; }
    SG.forEach(function(s){ s.l.el.style.visibility = need > fl + 2 ? "hidden" : ""; }); if (need > fl + 2){ V.sh = 0; V.flat = S.H < 170; } rowH = Math.max(V.sh + 6, 25); var free = Math.max(0, fl - 6 - num * rowH - FG), up = Math.min(free * .5 / num, 12), fg = Math.min(free * .3, 22); rowH += up; if (need > fl + 2) rowH = Math.max(12, (fl - FG - 20) / num); set(num, fl - FG - fg - (num - 1) * rowH - 2, rowH, fl - FG - fg + 6, fl - 2); }
  function board(){ if (none){ none.fit(S.W - 66); } }
  /* put every label where the picture has it now */
  function drawn(){ SG.forEach(function(s){ var h = hill(s.h); if (!s.go){ s.x = s.tx; s.y = h.y - 2 - s.l.h / S.z / 2; } put(s.l, s.x, s.y, 1, s.r || 0); }); if (cur) put(cur.l, cur.x, cur.y + (cur.home && !S.rm ? Math.round(Math.sin(S.t * 1.8)) : 0), cur.k, cur.r); if (none && V.flat && V.nx) put(none, V.nx.sx, V.nx.y - 2 - none.ah() / 2); else if (none) put(none, Math.round(S.W - 47 - none.aw() / 2), V.fy - none.ah() / 2 - 1); }
  /* the keyboard goes from the far hill to the near one, also after the wind. The sign with the focus stays where it is in the page */
  function order(){ var L = SG.slice().sort(function(a, b){ return a.h - b.h; }).map(function(s){ return s.l.el; }); if (none) L.push(none.el); var f = L.indexOf(document.activeElement); if (f < 0){ L.forEach(function(e){ e.parentNode.appendChild(e); }); } else { var F = L[f]; L.forEach(function(e, i){ if (i < f) F.parentNode.insertBefore(e, F); }); L.slice(f + 1).forEach(function(e){ F.parentNode.appendChild(e); }); } if (top) top.parentNode.appendChild(top);
    SG.forEach(function(s){ s.l.el.setAttribute("aria-label", "Bell " + (s.h + 1) + ": " + plain(md(name(s.b)))); }); }

  /* ---------- one round ---------- */
  G.start = function(x, round, again){ var m, s, L, N; ex = x; R = round; TW = []; n = 0; cur = null; done = []; tune = []; none = null; note = null; spare = []; extra = []; lv = 0; wind = cow.moo = -9; me.sad = me.joy = -9; m = isMatch(); s = m && side(ex);
    top = document.createElement("canvas"); top.className = "ctop"; top.setAttribute("aria-hidden", "true"); S.g.canvas.parentNode.querySelector(".adv-ui").appendChild(top);
    L = m ? H.shuffle(ex.pairs.map(function(p, i){ return {t: p[1 - s], k: i, why: p[2] || "", a: p[0], b: p[1]}; })) : H.shuffle(ex.items).map(item); if (!m){ var pickd = H.some(ex.items, 6); L = pickd.map(item); extra = ex.items.filter(function(i){ return pickd.indexOf(i) < 0; }).map(item); }
    if (R === 1 && m){ var c = L[Math.floor(Math.random() * (L.length - 2))]; L.splice(Math.min(L.length, L.indexOf(c) + 2 + Math.floor(Math.random() * 3)), 0, c); }   /* one call comes twice, never right after itself */
    if (R === 2){ var Q = strays(ex, B.exs), two = Q.length > 1 && Math.random() < .6 ? 2 : 1; two = Math.min(two, Q.length); spare = Q.slice(two); L = L.slice(0, 6 - two); Q.slice(0, two).forEach(function(c){ L.splice(1 + Math.floor(Math.random() * L.length), 0, c); }); }
    queue = L; total = L.length; N = m ? ex.pairs.length : ex.buckets.length; var P = H.shuffle(HL.length ? new Array(N + 1).join("0").split("").map(function(q, i){ return i; }) : [0, 1, 2, 3, 4].slice(0, N));
    HL.forEach(function(h){ h.bloom = []; h.ring = h.hop = -9; }); SG = P.map(function(h, i){ var q = {b: i, h: h, r: 0}; q.l = S.lab("", "cs wood", function(){ ring(q); }); return q; });
    if (R === 2 && L.some(function(c){ return c.lost; })) none = S.lab("<span>Not for<br>these hills</span>", "cn", function(){ ring(null); }, "Not for these hills. Ring Daisy’s bell.");
    S.busy = true; S.told = false; S.q = ""; G.lay(); order(); if (S.rm) still(); fresh(.3); };
  function item(i){ return {t: i.t, k: i.b, also: i.also, why: i.why || "", a: i.t}; }
  function cloth(c){ return "<em>Call " + (n + 1) + " of " + total + "</em>" + H.word(c.t); }
  function dress(b){ b.l.el.innerHTML = cloth(b.c); snug(b.l, V.maxW); }
  /* the next call comes over the hills on the wind */
  function fresh(wait){ tw(wait, null, function(){ var c = queue.shift(); cur = {c: c, k: 1, r: 0, t: S.t}; cur.l = S.lab("", "cc"); cur.l.el.setAttribute("data-free", ""); cur.l.el.setAttribute("aria-live", "polite"); dress(cur); var b = cur, x1 = S.W / 2, y1 = V.top + V.bh / 2, x0 = S.W + cur.l.aw() / 2 + 14; b.x = x0; b.y = y1; Z(0, .35, .1, 2200);
      tw(.5, function(k){ var e = 1 - Math.pow(1 - k, 2.4); b.x = x0 + (S.W / 2 - x0) * e; b.y = V.top + V.bh / 2 + Math.sin(k * PI) * 7; b.r = (1 - e) * 5; }, function(){ b.x = S.W / 2; b.y = V.top + V.bh / 2; b.r = 0; b.home = true; b.l.el.removeAttribute("data-free"); S.busy = false; }); }); }
  function fits(c, s){ return !c.lost && s && (c.k === s.b || (c.also || []).indexOf(s.b) > -1); }

  /* ---------- the chick sends a note up to the bell ---------- */
  function ring(s){ if (S.busy || !cur || !cur.home || B.phase !== "play") return; S.busy = true; cur.home = false; me.hop = S.t; song.toss(); var h = s && hill(s.h), x0 = me.x + 5, y0 = V.fy - 15, x1 = h ? h.x : cow.x - 5, y1 = h ? h.y - V.bell + 14 : V.fy - 10, up = h ? 14 : 20; note = {x: x0, y: y0};
    tw(.22, function(k){ if (note){ note.x = x0 + (x1 - x0) * k; note.y = y0 + (y1 - y0) * k - Math.sin(k * PI) * up; } }, function(){ note = null; if (h){ h.ring = S.t; h.hard = 1; } else { cow.ring = S.t; } if (s ? fits(cur.c, s) : cur.c.lost) right(s, h); else wrong(s, h); }); }
  function right(s, h){ var b = cur, c = b.c, x0 = b.x, y0 = b.y, x1 = h ? h.x : cow.x, y1 = h ? h.y - 14 : V.fy - 12; done.push(c); tune.push(h ? h.i : -1); n++; if (h) song.ding(h.i); else song.cowbell(); snd.good(n - 1); me.joy = S.t; B.face("happy", 1); cow.glad = S.t;
    if (h){ h.hop = S.t; h.bloom.push({t: S.t, s: n * 7 + h.i}); s.l.cls("cs good"); tw(.8, null, function(){ if (B.phase === "play") s.l.cls("cs wood"); }); } S.burst(x1, y1 - 6, ["#ffd65c", "#fffcf0", "#f6968c"], 11); b.l.el.setAttribute("data-free", "");
    S.say(yay(c), "yay");   /* before the flight: with reduced motion the end of the round comes at once */
    tw(.34, function(k){ var e = k * k; b.x = x0 + (x1 - x0) * e; b.y = y0 + (y1 - y0) * e; b.k = 1 - .92 * k; b.r = k * (x1 < x0 ? -14 : 14); }, function(){ b.l.off(); if (cur === b) cur = null; if (n === total) over(c); });
    if (n === total) return; if ((R === 1 || R === 2 && !none) && n % 2 === 1) tw(.3, null, function(){ moo(function(){ fresh(0); }); }); else fresh(.45); }
  /* the signs that were right become a little tune */
  function over(c){ var d = .15; tune.forEach(function(i, j){ tw(d * j + .1, null, function(){ if (i < 0){ cow.ring = S.t; if (!S.rm) song.cowbell(); } else { var h = hill(i); h.ring = S.t; h.hop = S.t; if (!S.rm) song.ding(i, .8); } }); });
    tw(d * tune.length + .3, null, function(){ if (none){ none.off(); none = null; } var l = lv; lv = Math.max(lv, 1); var t = yay(c); lv = l; B.clear(t); finale(); people(); order(); HL.slice(0, V.n).forEach(function(h, i){ h.hop = S.t + i * .12; }); }); }
  function wrong(s, h){ var b = cur, c = b.c, x0 = b.x, y0 = b.y, more; if (h) song.clonk(h.i); else song.cowbell(); me.sad = S.t + 1.4; if (s){ s.l.cls("cs bad"); s.l.shake(); tw(1, null, function(){ if (s.l.el.classList.contains("bad")) s.l.cls("cs wood"); }); } var o = oops(c, s ? s.b : -1); more = B.miss(o[0], o[1]); if (!more){ if (none){ none.off(); none = null; } finale(); } b.l.el.setAttribute("data-free", "");
    tw(.7, function(k){ if (k < .35){ b.x = x0 + Math.sin(k / .35 * PI * 4) * 3; return; } var e = (k - .35) / .65; e *= e; b.x = x0 + e * (S.W + 20); b.y = y0 - Math.sin(e * PI) * 10; b.r = e * 8; }, function(){ b.l.off(); if (cur === b) cur = null; if (more){ later(c); fresh(.05); } }); }
  /* a missed call comes back, but not at once: first something else */
  function later(c){ var f; if (c.lost && spare.length){ f = spare.shift(); spare.push(c); c = f; } if (!queue.length){ f = extra.shift() || H.shuffle(done.filter(function(d){ return d !== c; }))[0]; if (f){ queue.push(f); total++; } } queue.splice(Math.min(queue.length, 1 + Math.floor(Math.random() * 2)), 0, c); }

  /* ---------- MOOO! ---------- */
  function moo(end){ cow.moo = wind = S.t; song.moo(); var N = SG.length, P, k = 0, old = SG.map(function(s){ return s.h; }); do { P = H.shuffle(old); } while (k++ < 60 && P.some(function(h, i){ return h === old[i]; }));
    if (S.rm){ SG.forEach(function(s, i){ s.h = P[i]; }); re(); S.say(yay(done[done.length - 1], Math.max(lv, 1)) + CHANGED, "yay"); end(); return; }
    SG.forEach(function(s, i){ var h0 = hill(s.h), h1 = hill(P[i]), x0 = h0.sx, y0 = h0.ty - 2 - s.l.h / S.z / 2, x1 = h1.sx, y1 = h1.ty - 2 - s.l.h / S.z / 2, d = i % 2 ? 1 : -1; s.go = true; s.l.el.setAttribute("data-free", ""); s.l.el.style.zIndex = i + 1; s.h = P[i];
      tw(.24 + i * .03, function(q){ s.r = Math.sin(q * 14) * 4; s.x = x0; s.y = y0; }, function(){ tw(.6, function(q){ var e = soft(q), u = Math.sin(e * PI); s.x = x0 + (x1 - x0) * e + u * d * 20; s.y = y0 + (y1 - y0) * e - u * 16; s.r = u * d * 15; }, function(){ s.go = false; s.r = 0; s.l.el.style.zIndex = ""; s.l.el.removeAttribute("data-free"); h1.ring = S.t; h1.hard = .4; S.burst(x1, h1.ty - 1, ["#cfe8a8", "#fffcf0"], 4); if (!SG.some(function(o){ return o.go; })){ snd.wood(); re(); end(); } }); }); });
    function re(){ SG.forEach(function(s){ s.tx = hill(s.h).sx; }); order(); drawn(); } }

  /* taps on the picture: the bells themselves, Daisy, and everybody else */
  H.stagetap(S, function(x, y){ if (S.titled) return; if (Math.abs(x - cow.x) < 19 && y > V.fy - 27 && y < V.fy + 4){ if (none && !S.busy && B.phase === "play"){ S.again(); return ring(null); } if (S.t - cow.ring > .6 && !S.busy){ cow.ring = cow.hop = S.t; song.moo(.5); } return; }
    var f = null; HL.slice(0, V.n).forEach(function(h){ if (Math.abs(x - h.x) < 15 && y > h.y - V.bell - 2 && y < h.y + 3) f = h; }); if (B.phase !== "play"){ if (f && S.t - f.ring > .3){ f.ring = S.t; f.hard = 1; song.ding(f.i, .7); } return; }
    if (S.busy) return; S.again(); if (f){ var s = SG.filter(function(q){ return q.h === f.i; })[0]; if (s) ring(s); return; } HL.slice(0, V.n).forEach(function(h){ if (h.ax && Math.abs(x - h.ax) < 13 && y > h.y - 24 && y < h.y + 2){ h.hop = S.t; snd.peep(); } }); if (cur && y < V.top + V.bh + 4) S.say("Read the call. Then ring the bell that answers it."); });
  G.next = function(){ if (B.phase !== "play" || S.busy || !cur || !cur.home) return null; if (cur.c.lost) return none && none.el; var s = SG.filter(function(q){ return fits(cur.c, q); })[0]; return s ? s.l.el : null; };
  G.wrong = function(){ if (B.phase !== "play" || S.busy || !cur || !cur.home) return null; var s = SG.filter(function(q){ return !fits(cur.c, q); })[0]; return s ? s.l.el : null; };
  G.V = V;

  G.step = function(dt){ H.amb(S, dt, "peep", 8); run(); var k = S.rm ? 1 : Math.min(1, dt * 8); people(); if (B.phase !== "play" && B.phase !== "hello" && ex && V.now !== S.floor()){ if (none){ none.off(); none = null; } finale(); }
    HL.forEach(function(h){ h.y += (h.ty - h.y) * k; if (Math.abs(h.ty - h.y) < .4) h.y = h.ty; }); V.my += (V.may - V.my) * k; V.fy += (V.foot - V.fy) * k; if (Math.abs(V.foot - V.fy) < .4) V.fy = V.foot; if (Math.abs(V.may - V.my) < .4) V.my = V.may;
    [cow, me].forEach(function(e){ var d = e.tx - e.x, m = 90 * dt; e.mv = !S.rm && Math.abs(d) > m; e.x = e.mv ? e.x + (d > 0 ? m : -m) : e.tx; });
    if (B.phase === "hello" && !S.rm && !S.titled && (idle -= dt) < 0){ idle = 1.5; var h = hill(Math.floor(Math.random() * 3)); h.ring = S.t; h.hard = .55; if (Math.random() < .5) h.hop = S.t; }
    drawn(); };

  /* ---------- the picture ---------- */
  var box = A.box, SHADE = [["#b6dfa6", "#cdecbc", "#8fbf86"], ["#a4d492", "#c0e6ac", "#7eb274"], ["#93c97e", "#b2de98", "#6da464"], ["#84be6c", "#a4d488", "#609a56"], ["#78b461", "#98cc7c", "#568e4c"]];
  function wave(i, x){ return Math.round(Math.sin(x / S.W * PI * 1.5 + i * 2.3) * 3 + Math.sin(x / S.W * PI * 3.1 + i) * 1.2); }
  function body(i){ return function(){ var W = S.W, x, y, C = SHADE[i % 5], k; for (x = 0; x < W; x++){ y = 6 + wave(i, x); box(x, y - 1, 1, 1, "#4a7c46"); box(x, y, 1, S.H, C[0]); box(x, y, 1, 2, C[1]); }
    for (k = 0; k < W * 1.1; k++){ x = Math.floor(A.hash(k, i + 3) * W); y = 12 + Math.floor(A.hash(k, i + 31) * 80); if (A.hash(k, 77) < .6){ box(x, y, 1, 2, C[2]); box(x + 2, y + 1, 1, 1, C[2]); } else box(x, y, 2, 1, C[1]); } }; }
  function sky(){ var W = S.W, h = S.H, C = ["#8fd0f0", "#9cd7f3", "#aadef5", "#bae5f7", "#cbecf8", "#dcf3f6"], i; for (i = 0; i < 6; i++) box(0, i * h * .1, W, h, C[i]); A.disc(W - 21, 17, 12, 12, "#ffeeb0"); A.disc(W - 21, 17, 9, 9, "#ffd65c"); A.disc(W - 23, 15, 5, 5, "#ffeaa0"); }
  function ridge(){ var W = S.W, x; for (x = 0; x < W; x++){ var a = Math.round(14 + Math.sin(x / W * 9) * 5 + Math.sin(x / W * 21 + 1) * 2), b = Math.round(20 + Math.sin(x / W * 6 + 2) * 5); box(x, a, 1, S.H, "#a8d3d8"); box(x, a, 1, 1, "#c4e4e4"); box(x, b, 1, S.H, "#a6d6bc"); box(x, b, 1, 1, "#c2e6cc"); } }
  function meadow(){ var W = S.W, x, y, k; for (x = 0; x < W; x++){ y = 6 + Math.round(Math.sin(x / W * PI) * -3); box(x, y - 1, 1, 1, "#4a7c46"); box(x, y, 1, S.H, "#a2d47c"); box(x, y, 1, 2, "#c4ea9c"); } for (k = 0; k < W * 2; k++){ x = Math.floor(A.hash(k, 13) * W); y = 12 + Math.floor(A.hash(k, 17) * 110); if (A.hash(k, 5) < .5){ box(x, y, 1, 2, "#7cb45e"); box(x + 2, y + 1, 1, 1, "#7cb45e"); } else box(x, y, 2, 1, "#bce494"); if (k % 11 === 0) posy(A, x, y + 6, ["#fffcf0", "#f6968c", "#ffd65c"][k % 3]); } }
  function swing(t, hard){ var u = S.t - t; return S.rm || u < 0 || u > 1.5 ? 0 : Math.sin(u * 11) * .5 * (hard || 1) * Math.pow(1 - u / 1.5, 1.4); }
  function jump(t, h){ var u = S.t - t; return S.rm || u < 0 || u > .62 ? 0 : Math.round(Math.abs(Math.sin(u / .31 * PI)) * h * (u > .31 ? .55 : 1)); }
  function glyph(x, y, c){ x = Math.round(x); y = Math.round(y); box(x - 1, y - 8, 8, 4, K); box(x - 1, y - 8, 3, 10, K); box(x + 4, y - 8, 3, 9, K); A.disc(x - 1, y + 1, 3, 2, K); A.disc(x + 4, y, 3, 2, K); box(x, y - 7, 6, 2, c); box(x, y - 7, 1, 8, c); box(x + 5, y - 7, 1, 7, c); A.disc(x - 1, y + 1, 2, 1, c); A.disc(x + 4, y, 2, 1, c); }
  function balloon(x, y, c, l){ x = Math.round(x); y = Math.round(y); A.disc(x, y, 5, 6, K); A.disc(x, y, 4, 5, c); box(x - 2, y - 3, 2, 2, l); box(x - 1, y + 6, 3, 2, K); }
  /* the ends of the cloth, and the balloons that carry it */
  function tails(){ var b = cur, w, h, x, y, s, i; if (!b || b.k < 1 || !b.l) return; w = b.l.aw() / 2; h = Math.round(b.l.ah()); y = Math.round(b.y - h / 2) + (b.home && !S.rm ? Math.round(Math.sin(S.t * 1.8)) : 0); var th = Math.min(h - 4, 22), y0 = y + Math.round((h - th) / 2);
    /* a swallowtail: every column is an upper and a lower part, with the notch between them */
    [-1, 1].forEach(function(s){ [0, 1].forEach(function(ink){ for (i = 0; i < 11; i++){ var f = S.rm ? 0 : Math.round(Math.sin(S.t * 5 - i * .6) * 1.1 * i / 10), X = Math.round(b.x + s * (w + 1 + i)) - (s < 0 ? 1 : 0), m = th >> 1, cut = i > 4 ? Math.min(m, Math.round((i - 4) * m / 7)) : 0; if (!ink){ if (cut){ box(X, y0 + f - 1, 1, m - cut + 2, K); box(X, y0 + f + m + cut - 1, 1, th - m - cut + 2, K); } else box(X, y0 + f - 1, 1, th + 2, K); if (i === 10){ box(X + s, y0 + f - 1, 1, m - cut + 2, K); box(X + s, y0 + f + m + cut - 1, 1, th - m - cut + 2, K); } } else { var C = i < 2 ? "#b8483c" : "#e8786a"; if (cut){ box(X, y0 + f, 1, m - cut, C); box(X, y0 + f + m + cut, 1, th - m - cut, C); } else box(X, y0 + f, 1, th, C); } } }); });
    if (V.sky >= 10) [-1, 1].forEach(function(s, i){ var bx = b.x + s * (w - 9), by = y - 11 + (S.rm ? 0 : Math.round(Math.sin(S.t * 2 + i * 2) * .8)); box(Math.round(bx), by + 7, 1, y - by - 7, K); balloon(bx, by, i ? "#5b93c6" : "#e0503a", i ? "#b4d8f0" : "#ffb8a0"); if (V.sky >= 14){ box(Math.round(bx + s * -9), by + 9, 1, y - by - 9, K); balloon(bx + s * -9, by + 1, i ? "#ffd65c" : "#fffcf0", i ? "#fff6d0" : "#ffffff"); } }); }
  function gusts(){ var u = S.t - wind, i, j; if (S.rm || u < .1 || u > 1.3) return; for (i = 0; i < 9; i++){ var x = (A.hash(i, 3) * S.W + u * 260) % (S.W + 60) - 40, y = S.H * (.08 + A.hash(i, 8) * .66); S.g.globalAlpha = .75 * Math.min(1, (1.3 - u) * 3); for (j = 0; j < 26; j++) box(x + j, y + Math.round(Math.sin(j / 5 + i) * 1.5), 1, 1, "#fffcf0"); } S.g.globalAlpha = 1; for (i = 0; i < 8; i++){ x = (A.hash(i, 5) * S.W + u * 190) % (S.W + 20) - 10; y = S.H * (.15 + A.hash(i, 6) * .6) + Math.sin(u * 9 + i) * 6; box(x, y, 2, 1, i % 2 ? "#5e9e58" : "#f6968c"); } }
  function shout(){ if (!top || !top.isConnected) return; var g = top.getContext("2d"), u = S.t - cow.moo, w = "MOOO!", i; if (top.width !== S.W || top.height !== S.H){ top.width = S.W; top.height = S.H; } g.clearRect(0, 0, S.W, S.H); if (S.rm || u < 0 || u > 1.25) return; A.use(g); var s = S.W > 185 ? 4 : 3, tw0 = 38 * s, x = (S.W - tw0) / 2, y = HL[0] ? (hill(0).y + hill(V.n - 1).y) / 2 - s * 5 : 90, out = clamp((u - 1) / .25, 0, 1);
    for (i = 0; i < 5; i++){ var d = clamp((u - i * .07) / .2, 0, 1), e = 1 - Math.pow(1 - d, 2), X = cow.x + (x - cow.x) * e, Y = V.fy - 20 + (y - V.fy + 20) * e + Math.sin(u * 11 + i) * 3 - out * 24 - Math.sin(d * PI) * 10; g.globalAlpha = 1 - out; if (d > 0) big(A, w[i], X, Y, d < .5 ? Math.max(1, s - 2) : s); x += (ABC[w[i]][0].length + 1) * s; } g.globalAlpha = 1; A.use(S.g); }
  G.draw = function(g){ var W = S.W, i, p = B.phase, party = p === "between" || p === "end" || S.over, first = hill(0); g.drawImage(A.still(S, "csky", sky), 0, 0); A.use(g);
    var gust = !S.rm && S.t - wind < 1.4 ? (S.t - wind) * 30 : 0; [[.12, 14, 3], [.55, 30, 2], [.86, 50, 2.6]].forEach(function(c, i){ var x = (c[0] * W + (S.rm ? 0 : S.t * c[2]) + gust) % (W + 40) - 30; if (c[1] < first.y - 30) H.P.cloud(Math.round(x), c[1]); }); A.use(g);
    g.drawImage(A.still(S, "cridge", ridge), 0, Math.round(first.y) - 40); 
    if (V.flat) g.drawImage(A.still(S, "chill1", body(1)), 0, 8); A.use(g);
    for (i = 0; i < HL.length; i++){ var h = HL[i], y = Math.round(h.y); if (y > S.H + 40 && h.ty > S.H) continue; g.drawImage(A.still(S, "chill" + i, body(i)), 0, y - 14); A.use(g);
      if (V.flat) continue;
      if (h.tr) appleTree(A, h.tr, y - 1); h.bloom.forEach(function(f, j){ var k = S.rm ? 1 : clamp((S.t - f.t) / .3, 0, 1), a = i % 2 ? -1 : 1; [0, 1, 2].forEach(function(o){ if (k > o * .3) posy(A, h.x - a * 13 + a * (j * 9 + o * 4) % 34 - 2, y + 4 + (o + j) % 2 * 2, ["#f6968c", "#fffcf0", "#ffd65c", "#c0a8e0"][(j + o + i) % 4]); }); });
      if (h.ax) S.critter(h.who, S.t - h.hop > -1 && S.t - h.hop < 1.2 || party ? "happy" : "rest", h.ax, y + 1 - jump(h.hop, 7), {flip: i % 2 === 0, phase: i * .7, fx: S.t - h.hop > 0 && S.t - h.hop < 1.2}); A.use(g);
      H.CP.shadow(Math.round(h.x), y + 1, 14, 2); A.use(g); frame(A, h.x, y, V.bell, ROOF[i % 5], swing(h.ring, h.hard)); var u = S.t - h.ring; if (!S.rm && u > 0 && u < .5 && h.hard === 1) [-1, 1].forEach(function(s){ [0, 1].forEach(function(j){ box(h.x + s * (14 + u * 12 + j * 3), y - V.bell + 15 - j * 3, 2, 1, "#fffcf0"); box(h.x + s * (14 + u * 12 + j * 3), y - V.bell + 19 + j * 3, 2, 1, "#fffcf0"); }); });
      SG.forEach(function(s){ if (s.h !== i || s.go || s.l.el.style.visibility === "hidden") return; [-1, 1].forEach(function(d){ var px = Math.round(s.x + d * (V.lw / 2 - 9)); A.ob(px - 1, y - 5, 3, 7, "#8c5c3e"); }); }); }
    g.drawImage(A.still(S, "cmeadow", meadow), 0, Math.round(V.my) - 6); A.use(g); var fy = Math.round(V.fy);
    if (fy - V.my > 31 && p !== "hello") fence(A, -4, W + 4, Math.round(V.my) + 11);
    if (p === "hello"){ H.CP.shadow(Math.round(W / 2), fy - 9, 24, 3); A.use(g); tower(A, W / 2, fy - 9, S.rm ? 0 : Math.sin(S.t * 1.6) * .16); }
    var mu = S.t - cow.moo, mm = mu >= 0 && mu < 1.1, glad = S.t - cow.glad < 1.2 || S.t - cow.ring < 1; if (mm && !S.rm) g.save(); S.critter("cow", mm || party || glad ? "happy" : cow.mv ? "move" : B.mood(), cow.x + (mm && !S.rm && mu > .1 && mu < .8 ? Math.round(Math.sin(mu * 50)) : 0), fy - jump(cow.hop, 5) - (mm ? jump(cow.moo, 6) : 0), {flip: true, fx: !mm && (party || glad)}); if (mm && !S.rm) g.restore(); A.use(g);
    S.chick(party ? "cheer" : me.sad > S.t || p === "lost" ? "sad" : S.t - me.joy < 1 ? "cheer" : me.mv ? "walk" : "rest", me.x, fy, {dy: jump(me.hop, 7)}); A.use(g);
    if (none && !V.flat){ var ay = Math.round(none.y); for (i = 0; i < 7; i++) box(W - 45 + i, ay - 6 + i, 1, 13 - i * 2, K); for (i = 0; i < 6; i++) box(W - 46 + i, ay - 5 + i, 1, 11 - i * 2, "#fff0b0"); }
    A.butterflies(S, 3, S.H * .35, V.my); tails(); if (note) glyph(note.x, note.y, "#ffd65c"); gusts(); shout(); A.use(g); };
  return G; }});
})(window);
