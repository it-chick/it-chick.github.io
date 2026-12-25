/* The boss of International Studies (Dec 2026): Flurry the stoat in her white winter coat, "The round table".
   Every animal at the table is a delegate with a name sign, and every name sign needs its card (match: the two sides of a pair; sort: the sign is a group, the card an item).
   Flurry dives into the snow, only the black tip of her tail looks out, she visits EVERYBODY, and some cards have changed places. So watching her doesn't help, reading does.
   Round 1: give out the cards; she brings the last one and swaps two. Round 2: she comes by while the cards are still being given out, and doesn't say how many she moved.
   Round 3: she gives out all the cards herself and wipes away her trail. A round ends when the player signs the paper: read everything before you agree to it. */
(function(root){
"use strict";
var K = "#3b2419";
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  slide: function(){ N(0, .14, .18, 5200); T(520, .02, .1, "sine", .06, 780); },
  leap: function(){ T(420, 0, .24, "sine", .16, 1100); },
  plop: function(){ N(0, .24, .34, 2400); N(.03, .2, .14, 6000); T(260, 0, .12, "triangle", .22, 120); },
  visit: function(i){ var f = [587, 698, 784, 880][i % 4]; T(f, 0, .09, "triangle", .15, f * 1.25); N(0, .13, .15, 4200); },
  pop: function(){ T(500, 0, .12, "triangle", .3, 1250); N(0, .1, .16, 3600); },
  swap: function(){ N(0, .22, .16, 4200); T(480, 0, .11, "sine", .11, 700); T(700, .11, .11, "sine", .11, 480); },
  scratch: function(i){ N(0, .05, .2, 6200); T(620 + i * 90, .01, .09, "triangle", .22, 700 + i * 90); },
  seal: function(){ T(150, 0, .18, "triangle", .6, 66); N(0, .07, .4, 1400); }
};

/* ---------- the place: a snowy clearing with firs, lanterns and a white tent ---------- */
function hash(a, b){ var h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return h - Math.floor(h); }
/* a round shape without little noses at its ends */
function oval(A, x, y, rx, ry, c){ x = Math.round(x); y = Math.round(y); rx = Math.round(rx); ry = Math.round(ry); for (var j = -ry; j <= ry; j++){ var w = Math.min(rx, Math.round(rx * Math.sqrt(Math.max(0, 1 - j * j / ((ry + .6) * (ry + .6)))) + .2)); A.box(x - w, y + j, 2 * w + 1, 1, c); } }
var FIRS = {};
/* a fir with snow on its four skirts of branches */
function fir(v, far){ var key = v + (far ? "f" : ""); if (FIRS[key]) return FIRS[key]; var W = 28, H = 40, c = document.createElement("canvas"), q, P = far ? ["#8fb0b8", "#9dbcc2", "#abc8cc", "#bcd5d8"] : ["#33604f", "#437a62", "#5c9479", "#80b39a"], ink = far ? "#7d9fae" : K, x, y, k, j; c.width = W; c.height = H; q = c.getContext("2d");
  function px(a, b, col){ q.fillStyle = col; q.fillRect(a, b, 1, 1); }
  for (y = 32; y < 38; y++) for (x = 12; x < 16; x++) px(x, y, far ? "#93a3b0" : x < 13 ? "#a87650" : x > 14 ? "#6b4430" : "#8c5c3e");
  var tall = [0, 3, 1][v % 3], top = 3 + tall; for (k = 3; k >= 0; k--){ var y0 = top + k * (7 - tall * .5), hh = 11 - tall * .4, w1 = 4.2 + k * 2.2; for (j = 0; j < hh; j++) for (x = 1; x < W - 1; x++){ var dx = x - 13.5, w = 1 + (w1 - .4) * j / hh + (k ? 1.3 : 0); if (Math.abs(dx) > w || j > hh - 4 && hash((x + k) >> 1, k + v) < (j - hh + 4) * .3) continue; var e = dx / (w + .5), t = -e * .55 - (j / hh - .45) * .9 + (hash(x, j + k * 13) - .5) * .4, wh = j < 4.5 + hash(x >> 1, k * 5 + v) * 3 && t > -.3; px(x, Math.round(y0 + j), wh ? t > .05 ? "#ffffff" : "#dbe8f5" : t > .5 ? P[3] : t > .12 ? P[2] : t > -.42 ? P[1] : P[0]); } }
  var d = q.getImageData(0, 0, W, H).data, L = []; function on(a, b){ return a >= 0 && b >= 0 && a < W && b < H && d[(b * W + a) * 4 + 3] > 0; } for (y = 0; y < H; y++) for (x = 0; x < W; x++) if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) L.push([x, y]); L.forEach(function(p){ px(p[0], p[1], ink); }); return FIRS[key] = c; }
/* foot at x, y */
function pine(A, x, y, v, far){ var im = fir(v, far); if (!far) oval(A, x, y - 1, 9, 2, "#c6d6e8"); A.g().drawImage(im, Math.round(x) - 14, Math.round(y) - 38); }
/* a small glass lantern, hanging down from x, y */
function lantern(A, x, y, glow){ x = Math.round(x); y = Math.round(y); if (glow){ var g = A.g(); g.globalAlpha = .16; oval(A, x, y + 6, 10, 9, "#ffd65c"); g.globalAlpha = .22; oval(A, x, y + 6, 7, 6, "#ffe07a"); g.globalAlpha = 1; } A.box(x, y, 1, 2, K); A.box(x - 2, y + 2, 5, 1, K); A.ob(x - 2, y + 3, 5, 6, "#ffe07a"); A.box(x - 2, y + 3, 1, 6, "#fff6d0"); A.box(x, y + 5, 1, 3, "#f28434"); A.box(x - 3, y + 9, 7, 2, K); A.box(x - 2, y + 9, 5, 1, "#c4523a"); }
function post(A, x, y, d){ oval(A, x, y, 6, 2, "#c6d6e8"); A.ob(x - 1, y - 30, 3, 30, "#8c5c3e"); A.box(x - 1, y - 30, 1, 30, "#b98a5c"); A.ob(d > 0 ? x : x - 10, y - 31, 11, 2, "#8c5c3e"); A.box(d > 0 ? x - 1 : x - 11, y - 34, 13, 3, "#ffffff"); lantern(A, x + 8 * d + (d > 0 ? 0 : 0), y - 28, true); oval(A, x, y, 4, 1, "#ffffff"); }
/* the white tent. hw = half of its width under the roof; y = the ground */
function tent(A, cx, y, hw, wall, rise){ var i, j, w = hw - 7, top = y - wall, q, C = ["#ffffff", "#f3d9cf"]; cx = Math.round(cx); y = Math.round(y); oval(A, cx, y, hw + 2, 3, "#c6d6e8");
  /* walls, and the warm light inside between two curtains */
  A.ob(cx - w, top, w * 2 + 1, wall, "#f8fbff"); for (i = -w + 4; i < w; i += 7) A.box(cx + i, top, 2, wall, "#dbe6f2"); A.box(cx - w, y - 3, w * 2 + 1, 3, "#dbe6f2");
  var o = Math.round(w * .5); A.ob(cx - o, top, o * 2 + 1, wall, "#ffd98a"); A.box(cx - o + 3, top, o * 2 - 5, wall, "#ffe9b0"); A.box(cx - o, y - 5, o * 2 + 1, 5, "#e8b860"); A.ob(cx - 6, y - 9, 13, 3, "#a8683f"); A.box(cx - 4, y - 5, 2, 4, K); A.box(cx + 3, y - 5, 2, 4, K); A.box(cx - 3, y - 13, 3, 3, "#c4523a"); A.box(cx + 1, y - 12, 4, 2, "#fffdf4");
  for (j = 0; j < wall; j++){ q = Math.max(1, Math.round((1 - Math.sin(Math.min(1, j / (wall * .62)) * 1.5)) * o * .82 + 3 + (j > wall * .62 ? (j - wall * .62) * .22 : 0))); [-1, 1].forEach(function(d){ var x0 = d < 0 ? cx - o : cx + o + 1 - q; A.box(x0, top + j, q, 1, "#e2705a"); A.box(d < 0 ? x0 + q - 1 : x0, top + j, 1, 1, K); if (q > 4) A.box(d < 0 ? x0 + (q >> 1) : x0 + q - (q >> 1) - 1, top + j, 1, 1, "#c4523a"); }); }
  [-1, 1].forEach(function(d){ A.box(cx + d * (o - 2) - 2, top + Math.round(wall * .62), 5, 2, "#ffd65c"); });
  /* the roof: bright and rose cloth, running up to one point */
  function half(j){ return 2 + (hw - 2) * Math.pow(j / rise, 1.55); }
  for (j = 0; j <= rise; j++){ q = Math.round(half(j)); A.box(cx - q - 1, top - rise + j - 1, q * 2 + 3, 2, K); }
  for (j = 0; j <= rise; j++){ q = Math.round(half(j)); for (i = -q; i <= q; i++){ var u = i / (q + .5), s = Math.floor((u + 1) * 4.5), c = C[s % 2]; if (u > .62) c = s % 2 ? "#e2bfb4" : "#dfe9f4"; else if (u < -.7) c = s % 2 ? "#fae6de" : "#ffffff"; A.box(cx + i, top - rise + j, 1, 1, c); } }
  /* the hem with its scallops */
  A.box(cx - hw - 1, top + 1, hw * 2 + 3, 1, K); var n = Math.round(hw * 2 / 9), sw = (hw * 2 + 1) / n; for (i = 0; i < n; i++){ var x = Math.round(cx - hw + i * sw), ww = Math.round(cx - hw + (i + 1) * sw) - x; A.box(x - 1, top + 2, ww + 2, 4, K); A.box(x, top + 6, ww, 1, K); A.box(x + 1, top + 7, ww - 2, 1, K); A.box(x, top + 2, ww, 3, i % 2 ? "#fffcf4" : "#d9583f"); A.box(x, top + 5, ww, 1, i % 2 ? "#e6d8c0" : "#b8402e"); A.box(x + 1, top + 6, ww - 2, 1, i % 2 ? "#e6d8c0" : "#b8402e"); A.box(x + ww - 1, top + 2, 1, 4, K); } A.box(cx - hw - 1, top + 2, 1, 4, K);
  A.box(cx - hw, top, hw * 2 + 1, 1, "#ffd65c");
  /* the ball on top and a little pennant */
  A.box(cx, top - rise - 9, 1, 9, K); for (i = 0; i < 9; i++){ q = Math.max(1, 5 - Math.round(i * .55)); A.box(cx + 1 + i, top - rise - 9 + (i >> 2), 1, q + 1, K); A.box(cx + 1 + i, top - rise - 9 + (i >> 2), 1, q, "#ffd65c"); } A.box(cx - 1, top - rise - 2, 3, 3, K); A.box(cx, top - rise - 1, 1, 1, "#ffd65c"); }
/* the table: rx, ry of the top, th = how thick */
function table(A, cx, cy, rx, ry, th, foot){ cx = Math.round(cx); cy = Math.round(cy); rx = Math.round(rx); ry = Math.round(ry); var i, g = A.g(), f = foot || 0; g.globalAlpha = .5; oval(A, cx, cy + th + 2 + f, rx + (f ? -4 : 3), Math.max(3, ry * (f ? .75 : 1)), "#a9c0da"); g.globalAlpha = 1;
  if (f){ var w = Math.max(3, Math.round(rx * .12)); A.ob(cx - w, cy + ry, w * 2 + 1, th + f - 2, "#7a4a2e"); A.box(cx - w, cy + ry, 2, th + f - 2, "#a8683f"); A.ob(cx - w * 2 - 2, cy + ry + th + f - 3, w * 4 + 5, 3, "#8a5230"); }
  for (i = th; i >= 1; i--) oval(A, cx, cy + i, rx + 1, ry + 1, K); for (i = th - 1; i >= 1; i--) oval(A, cx, cy + i, rx, ry, i > th - 2 ? "#7a4a2e" : "#9a5f38"); oval(A, cx, cy, rx + 1, ry + 1, K); oval(A, cx, cy, rx, ry, "#c98f5c"); oval(A, cx, cy - 1, rx - 1, ry - 1, "#ecc48e"); oval(A, cx, cy, rx - 2, ry - 2, "#c98f5c"); oval(A, cx, cy, rx - 5, ry - 3, "#dfb27c");
  /* boards and grain */ for (i = -ry + 5; i < ry - 3; i += 6){ var q = Math.floor((rx - 6) * Math.sqrt(Math.max(0, 1 - i * i / ((ry - 3) * (ry - 3))))) - 1; if (q > 3){ A.box(cx - q, cy + i, q * 2 + 1, 1, "#cd9c66"); for (var k = 0; k < rx / 9; k++){ var x = Math.round((hash(k, i + 40) * 2 - 1) * (q - 8)); A.box(cx + x, cy + i + 3, 5 + k % 4, 1, k % 2 ? "#d4a56e" : "#ecc698"); } } } }
function ground(A, w, h){ var C = ["#eef4fb", "#e8f0f9", "#f4f8fd"], x, y, i; A.box(0, 0, w, h, C[0]); for (y = 0; y < h; y += 4) for (x = 0; x < w; x += 4){ var k = hash(x >> 4, y >> 4) * .6 + hash(x + 3, y + 9) * .5; if (k > .74) A.box(x, y, 4, 4, C[1]); else if (k < .2) A.box(x, y, 4, 4, C[2]); } for (i = 0; i < w * h / 230; i++){ x = hash(i, 41) * w | 0; y = hash(i, 42) * h | 0; A.box(x, y, 3, 1, "#d3e1f0"); if (i % 3 === 0) A.box(x + 1, y - 1, 1, 1, "#ffffff"); } }
var BH = 150;   /* the picture behind the clearing; its last line is where the snow of the clearing begins */
function behind(A, P, W){ var i, j, a, y = BH - 16; A.box(0, 0, W, BH, "#b4dcf2"); A.box(0, 44, W, BH, "#c4e4f5"); A.box(0, 74, W, BH, "#d5edf8"); A.box(0, 98, W, BH, "#e4f3fa"); for (i = 0; i < W; i += 4){ A.box(i, 43, 2, 1, "#c4e4f5"); A.box(i, 73, 2, 1, "#d5edf8"); A.box(i, 97, 2, 1, "#e4f3fa"); } P.cloud(W * .16, 26); P.cloud(W * .8, 38);
  [[.12, 62], [.92, 70], [.5, 88]].forEach(function(m){ var X = Math.round(W * m[0]), n = m[1]; for (j = 0; j < n; j++){ var l = Math.round((n - j) * .9 + hash(j, n) * 2), r = Math.round((n - j) * .9 + hash(n, j) * 2), Y = y - j; A.box(X - l - 1, Y, l + r + 2, 1, "#8fa3bd"); for (a = -l; a < r; a++){ var cap = j > n * .55 + hash(a >> 1, n) * 9 - 3, lit = a < Math.sin(j * .45 + n) * 3 - (n - j) * .06; A.box(X + a, Y, 1, 1, cap ? lit ? "#ffffff" : "#dfeaf5" : lit ? "#bccadc" : "#a6b6cc"); } } });
  A.box(0, y - 2, W, 40, "#dfeaf5"); for (i = 0; i < W + 12; i += 11) pine(A, i + hash(i, 1) * 4, y + 2 + hash(i, 5) * 4, i % 3, true); A.box(0, y + 6, W, 20, "#eaf2fa"); for (i = 0; i < W; i += 9) oval(A, i, y + 7, 7, 2, "#eaf2fa");
  var c = W / 2, L = W < 240 ? [-.5, -.43, .43, .5] : [-.5, -.45, -.3, .3, .45, .5]; L.forEach(function(q, k){ if (Math.abs(q * W) > 50) pine(A, c + q * W, BH - 4 + (k % 2 ? 2 : -3), k + 1); }); tent(A, c, BH - 5, W < 180 ? 40 : 44, 27, 30); for (i = 0; i < W + 20; i += 16) oval(A, i, BH + 1, 11, 3 + (i % 3), "#eef4fb"); }

/* ---------- which cards? ----------
   A deal is {s: the text on the sign, k: its key, c: the card, w: why, say: "a → b"}. All of an exercise; then 4 of them, or 3 where the screen is low. */
function deals(x){ var P = root.AdvPick, L = [], seen = {}; if (x.type === "match"){ var a = Math.max.apply(null, x.pairs.map(function(p){ return P.len(p[0]); })), b = Math.max.apply(null, x.pairs.map(function(p){ return P.len(p[1]); })), s = b < a ? 1 : 0; L = x.pairs.map(function(p){ return {s: p[s], k: p[s], c: p[1 - s], w: p[2], a: p[0], b: p[1]}; }); }
  else L = x.items.filter(function(i){ return !i.also || !i.also.length; }).map(function(i){ return {s: x.buckets[i.b], k: "b" + i.b, c: i.t, w: i.why, a: i.t, b: x.buckets[i.b]}; });
  return L.filter(function(d){ if (seen[d.c]) return false; return seen[d.c] = 1; }); }
function combos(L, n){ var out = []; (function go(i, got){ if (got.length === n){ var c = {}, m = 0; got.forEach(function(d){ c[d.k] = (c[d.k] || 0) + 1; m = Math.max(m, c[d.k]); }); if (Object.keys(c).length > 1 && m <= 2) out.push(got); return; } for (; i < L.length; i++) go(i + 1, got.concat([L[i]])); })(0, []); return out; }
function screenOf(){ var w = Math.min(root.innerWidth || 390, 600), h = root.innerHeight || 780, low = h < 641, st = h - 64 - (low ? 96 : 112), z = w < 560 || st / 3 < 215 ? 2 : 3; return {w: w, h: h, low: low, st: st, z: z, W: Math.ceil(w / z), H: Math.ceil(st / z)}; }
/* the width of the places, in art px */
function wide(W, n, i){ return n === 3 && i === 2 ? Math.min(W - 14, 176) : Math.min(Math.floor((W - 13) / 2), 134); }
function tableW(W){ return Math.min(W - 26, 146); }
/* how big must the letters be so that this set fits? 0 = it never does */
var SIZES = [17, 16, 15, 14, 13], MW = {}, MC = null;
/* how many lines will this text have? Measured with the real letters, because on a small phone every line counts */
function rows(t, w, f, bold){ if (!MC) MC = document.createElement("canvas").getContext("2d"); var L = String(t).replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[*`]/g, "").split(/\s+/), n = 1, x = 0; function wd(q){ var k = (bold ? "b" : "r") + q; if (MW[k] == null){ MC.font = (bold ? "700" : "400") + " 100px \"Comic Relief\",\"Atkinson Hyperlegible\",sans-serif"; MW[k] = MC.measureText(q).width / 100; } return MW[k] * f; } var sp = wd(" "); L.forEach(function(q){ var a = wd(q); if (x && x + sp + a > w){ n++; x = a; } else x += (x ? sp : 0) + a; }); return n; }
function talls(low){ return low ? 21 : 24; }
function size(x, set){ var q = screenOf(), n = set.length, z = q.z, low = q.low, tw = q.w - 26 - (low && q.w < 375 ? 0 : low ? 72 : 88), ask = rows(x.q, tw, low ? 15.5 : 17, true) + 1, cover = Math.max(0, ask * (low ? 21 : 24) + (low ? 29 : 36) - (low ? 96 : 112)), room = q.st - cover - 20 - z * (12 + 2 * talls(low)), i, f;
  function most(key, w, f, pad, bold){ return Math.max.apply(null, set.map(function(d){ return Math.ceil(rows(d[key], w * z - pad, f, bold) * f * 1.22); })); }
  for (i = 0; i < SIZES.length; i++){ f = SIZES[i]; if (f < 14 && !low) break; var a = wide(q.W, n, 0), b = wide(q.W, n, 2), need = 58 + most("s", a, f, 26, true) + most("c", a, f, 30) + most("s", b, f, 26, true) + most("c", b, f, 30) + Math.max(27 * z, most("c", tableW(q.W), f, 22) + 11 + 3 * z); if (need <= room) return f; } return 0; }
function best(x, n){ var C = combos(deals(x), n), top = 0, L = []; C.forEach(function(s){ var f = size(x, s); if (f > top){ top = f; L = []; } if (f && f === top) L.push(s); }); return {f: top, L: L}; }
/* four delegates if there is room for them, else three */
function choose(x){ var low = screenOf().H < 236, a = low ? {f: 0} : best(x, 4), b = a.f ? null : best(x, 3); if (a.f) return a; if (b.f) return b; b = combos(deals(x), 3); return {f: 0, L: b}; }

var LINES = {hello: "“Hi! I’m Flurry. Everybody at this table needs the right card before we can sign our paper. Will you give out the cards? I’ll help you, but I sometimes mix them up.”", go: "Let’s start!",
  next: ["“You found them all! In the next round, I won’t tell you how many cards I moved.”", "“I can’t fool you! In the last round, I’ll give out all the cards myself, and you won’t see my footprints in the snow.”"],
  lose: "“That was your last egg, but I have three new ones. Let’s set the table and try this round again.”", later: "“That’s fine! I’ll play in the snow until you come back.”", bye: "“Everybody at the table is happy, and that’s because of you. You can sit next to me any time!”"};

root.AdvBoss.add("ermine", {
  land: {h: 78, draw: function(A, CP, cx, y){ pine(A, cx - 37, y - 13, 1); pine(A, cx + 44, y - 12, 2); tent(A, cx, y - 4, 36, 25, 27); post(A, cx - 41, y + 2, -1); table(A, cx - 12, y - 6, 17, 5, 3, 5); A.ob(cx - 21, y - 9, 6, 3, "#fffdf4"); A.ob(cx - 9, y - 7, 6, 3, "#fffdf4"); A.box(cx - 19, y - 8, 3, 1, "#c4a77c"); A.box(cx - 7, y - 6, 3, 1, "#c4a77c"); }},
  title: "The round table", types: ["match", "sort"],
  fit: function(x){ if (x.type !== "match" && x.type !== "sort" || x.type === "sort" && (x.buckets.length < 2 || x.items.length < 3)) return 9; var f = choose(x).f; return !f ? 9 : f < 15 ? 2 : 1; },
  lines: LINES,
  make: function(S, B, H){
  var A = H.A, md = H.md, clamp = H.clamp, box = A.box, G = {}, ex = null, R = 0, seats = [], cards = [], pile = [], Tc = null, sign = null, mode = "", dived = false, sel = -1, swap = null, dv = null, drag = null, top = null, sw = 0, trail = [], last = "", hT = 24, font = 16, signed = -9, missT = -9, hop = -9, V = null, fresh = false, tries = {}, cut = "", qs = [], cur = null, shrunk = false;
  var WHO = H.cast(4, {wide: 25, tall: talls(screenOf().low), not: ["ermine", "stoat", "hstoat", "hstoatw"]}), D = WHO.map(function(w, i){ return {w: w, h: H.CR.size(w)[1], x: 0, y: 0, tx: 0, ty: 0, mood: "", to: -9, hop: -9, i: i}; }), F = {x: 0, y: 0, tx: 0, ty: 0}, C = {x: 0, y: 0, tx: 0, ty: 0};
  H.css("ermine", ".adv .adv-stage .adv-l.fs{margin:0;padding:3px;background:none;box-shadow:none;max-width:none;min-height:0;min-width:0;justify-content:flex-start;line-height:1.22;animation:none;will-change:auto;color:#2b1a12;touch-action:none}.adv .adv-stage .adv-l.fs:focus-visible{outline-offset:-1px}"
    + ".adv .adv-l.fs>.fn{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:62%;max-width:calc(100% - 8px);background:#d9a86c;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -3px 0 #b8844a,inset 0 3px 0 #efc88e;padding:3px 6px 6px;font-weight:700}"
    + ".adv .adv-l.fs>.fc{position:relative;display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:calc(100% - 6px);margin-top:3px;font-weight:400;padding:4px 8px 7px;background:#fffdf4;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e2d6bc}.adv .adv-l.fs>.fc>span{display:block;min-width:0;overflow-wrap:break-word}.adv .adv-l.fs>.fn>span{display:block;min-width:0}"
    + ".adv .adv-l.fs>.fc.no{background:#dbe7f3;box-shadow:0 -3px 0 #3b2419,inset 0 4px 0 #c3d5e8;outline:3px dashed #8fabc8;outline-offset:0;color:#6483a3;font-weight:700}.adv .adv-l.fs>.fc.no::before{content:\"\";position:absolute;left:-3px;right:-3px;top:-3px;height:3px;background:#dbe7f3}.adv .adv-l.fs>.fc.sel{background:#ffd65c;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e0a030}.adv .adv-l.fs>.fc.ok{background:#d9efc6;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #a9cf8e}.adv .adv-l.fs>.fc.up{z-index:5}"
    + ".adv .adv-stage .adv-l.ft{margin:0;max-width:none;min-width:0;min-height:0;font-weight:400;line-height:1.22;padding:4px 10px 7px;background:#fffdf4;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e2d6bc;touch-action:none;cursor:grab;z-index:3}"
    + ".adv .adv-stage .adv-l.fp{margin:0;min-height:44px;background:#fffdf4;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e2d6bc;padding:4px 16px 8px;font-size:16px;line-height:1.2;max-width:none}.adv .adv-l.fp>u{display:block;text-decoration:none;font-weight:400;font-size:14px;border-bottom:2px solid #a08a6c;padding:0 14px 1px;margin-top:1px}"
    + ".adv-bub small.gq{display:block;margin-top:5px;font-weight:700;font-size:.88em;line-height:1.35}.gtop{position:absolute;left:0;top:0;pointer-events:none;z-index:6}");
  S.small(false);
  function since(t){ return S.t - t; }

  /* ---------- one round ---------- */
  G.start = function(x, round, again){ ex = x; R = round; var pick = choose(ex), n; cards = H.shuffle(pick.L[Math.floor(Math.random() * pick.L.length)]); n = cards.length; mode = "deal"; cut = ""; cur = null; shrunk = false; dived = false; sel = -1; swap = dv = drag = null; trail = []; last = ""; Tc = sign = null; tries = {}; signed = missT = -9; layer(); S.small(false);
    seats = H.shuffle(cards).map(function(d, i){ var s = {i: i, s: d.s, k: d.k, card: null, puff: -9, x: 0, h: 30, dx: 0, dy: 0}; s.l = S.lab('<b class="fn">' + H.word(d.s) + '</b><span class="fc no"><span>?</span></span>', "fs", function(){ tapSeat(s.i); }); s.fn = s.l.el.querySelector(".fn"); s.fc = s.l.el.querySelector(".fc"); name(s); hands(s); return s; });
    pile = H.shuffle(cards); ask(R === 2 ? S.W < 180 ? "I give out the cards!" : "I’m giving out every card for you! One moment ..." : R === 1 && n > 3 ? "Who gets this card? I may mix them up more than once!" : "Who gets this card?"); fresh = true;
    if (R === 2){ S.busy = true; S.after(.55, function(){ dive(arrange(cards, seats, n), true, check); }); } else deal(); };
  function ask(t){ setQ(t); S.ask(S.q); cur = null; }
  /* the question with an instruction; where there is no room, a shorter one, and at last the question alone (see guard) */
  function setQ(t, short){ var q = "<b>" + md(ex.q) + "</b>"; qs = [q + "<br>“" + t + "”"]; if (short) qs.push(q + "<br>“" + short + "”"); qs.push(q); S.q = qs[0]; }
  function clip(t){ var p = plain(t), k; if (p.length > 38){ k = p.lastIndexOf(" ", 34); p = p.slice(0, k > 12 ? k : 34).replace(/[\s,;:.–—-]+$/, "") + " ..."; } return p.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function name(s){ var t = s.card ? "has the card: " + plain(s.card.c) : "has no card yet"; s.l.el.setAttribute("aria-label", plain(s.s) + ", " + t); s.l.el.setAttribute("aria-pressed", sel === s.i ? "true" : "false"); }
  function plain(t){ var e = document.createElement("i"); e.innerHTML = md(t); [].forEach.call(e.querySelectorAll("rt"), function(r){ r.remove(); }); return e.textContent; }
  function layer(){ top = document.createElement("canvas"); top.className = "gtop"; top.setAttribute("aria-hidden", "true"); top.setAttribute("data-free", ""); top.width = S.W; top.height = S.H; top.style.width = S.W * S.z + "px"; top.style.height = S.H * S.z + "px"; S.g.canvas.parentNode.querySelector(".adv-ui").appendChild(top); }
  function put(i, c){ var s = seats[i]; s.card = c; s.fc.className = "fc" + (c ? "" : " no"); s.fc.innerHTML = c ? H.word(c.c) : "<span>?</span>"; name(s); }
  function right(s, c){ c = c || s.card; return !!c && c.k === s.k; }
  function bad(){ return seats.filter(function(s){ return s.card && !right(s); }); }
  function quote(c){ return "<b>" + md(c.a) + " → " + md(c.b) + "</b>"; }
  /* a new order of the cards with exactly this many in the wrong place (or as near as this set allows) */
  function arrange(L, P, want){ var by = {}, keys; (function go(i, left, got, w){ if (i === P.length){ (by[w] = by[w] || []).push(got); return; } left.forEach(function(c, k){ go(i + 1, left.filter(function(q, m){ return m !== k; }), got.concat([c]), w + (right(P[i], c) ? 0 : 1)); }); })(0, L, [], 0);
    keys = Object.keys(by).map(Number).filter(function(k){ return want ? k > 0 : true; }).sort(function(a, b){ return Math.abs(a - want) - Math.abs(b - want) || b - a; }); if (!keys.length) keys = [0]; L = by[keys[0]]; L = L[Math.floor(Math.random() * L.length)]; var out = {}; P.forEach(function(s, i){ out[s.i] = L[i]; }); return out; }

  /* ---------- where everything is ---------- */
  function floor0(){ return S.floor() - 9; }
  function rowH(a, b){ return Math.max.apply(null, seats.slice(a, b).map(function(s){ return s.h; })); }
  function tall(a, b){ return Math.max.apply(null, D.slice(a, b).map(function(d){ return d.h; })); }
  function need(){ return !seats.length ? 0 : tall(0, 2) + rowH(0, 2) + hT + 12 + mates() + rowH(2, 4); }
  function mates(){ return Math.max(20, tall(2, seats.length)); }
  function sizes(){ var n = seats.length, k = 0, base = S.H - Math.max(0, S.told ? 0 : S.cover()) - 9; if (!n) return; seats.forEach(function(s){ s.w = wide(S.W, n, s.i); s.l.el.style.width = s.w * S.z + "px"; s.x = n === 3 && s.i === 2 ? S.W / 2 : s.i % 2 ? S.W - 5 - s.w / 2 : 5 + s.w / 2; if (S.W > 230 && !(n === 3 && s.i === 2)) s.x = S.W / 2 + (s.i % 2 ? 1 : -1) * (s.w / 2 + 6); });
    var probe = S.lab("", "ft"); probe.el.setAttribute("data-free", ""); probe.el.style.visibility = "hidden"; probe.el.style.width = tableW(S.W) * S.z + "px";
    function measure(f){ font = f; seats.forEach(function(s){ var m = 0, e = s.l.el, was = s.fc.innerHTML; e.style.fontSize = f + "px"; e.style.height = ""; s.fn.style.minHeight = s.fc.style.height = ""; for (var z = f, sp = s.fn.firstChild; z > 10 && (s.fn.style.fontSize = z + "px", sp.scrollWidth > s.fn.clientWidth - 11); ) z--; cards.forEach(function(c){ s.fc.innerHTML = H.word(c.c); m = Math.max(m, s.fc.offsetHeight); }); s.fc.innerHTML = was; s.ch = Math.max(m, 30); s.nh = s.fn.offsetHeight; });
      [[0, 2], [2, n]].forEach(function(q){ var L = seats.slice(q[0], q[1]), a = Math.max.apply(null, L.map(function(s){ return s.nh; })), b = Math.max.apply(null, L.map(function(s){ return s.ch; })); L.forEach(function(s){ s.fn.style.minHeight = a + "px"; s.fc.style.height = b + "px"; s.l.el.style.height = a + b + 9 + "px"; s.l.w = s.l.el.offsetWidth; s.l.h = a + b + 9; s.h = Math.ceil(s.l.h / S.z); s.cy = (3 + a + 3 + b / 2) / S.z; s.cw = s.w; }); });
      probe.el.style.fontSize = f + "px"; hT = 0; cards.forEach(function(c){ probe.el.innerHTML = H.word(c.c); hT = Math.max(hT, probe.el.offsetHeight); }); V.tp = hT; hT = Math.max(27, Math.ceil(hT / S.z) + 3); }
    /* some room is kept for the explanations: they are longer than the question */ var TRY = [[17, 44], [16, 40], [15, 36], [15, 20], [14, 12], [14, 0], [13, 0], [12, 0]]; do { if (!k || TRY[k][0] !== TRY[k - 1][0]) measure(TRY[k][0]); } while (need() + TRY[k][1] > base - 1 && ++k < TRY.length); probe.off(); if (Tc) dressT(); }
  /* the window has become too low for four places (a turned phone): one delegate goes home with a card, and everything else stays as it is */
  function fewer(){ if (seats.length !== 4 || S.H >= 236 || S.busy || drag || swap || B.phase !== "play") return false; var c, s, t; unselect();
    if (mode === "deal"){ if (pile.length < 2) return false; c = pile.pop(); s = seats.filter(function(q){ return !q.card && q.k === c.k; })[0]; }
    else { s = seats.filter(function(q){ return right(q); })[0]; if (s) c = s.card; else { s = seats[3]; t = seats.filter(function(q){ return q.card.k === s.k; })[0]; c = t.card; put(t.i, s.card); } }
    var i = s.i; s.l.off(); seats.splice(i, 1); D.push(D.splice(i, 1)[0]); D.forEach(function(d, k){ d.i = k; }); seats.forEach(function(q, k){ q.i = k; name(q); }); cards = cards.filter(function(q){ return q !== c; }); shrunk = false; sizes(); goals(); snap(); place(); return true; }
  G.lay = function(){ if (!V) V = {}; if (drag) letGo(false); if (top){ top.width = S.W; top.height = S.H; top.style.width = S.W * S.z + "px"; top.style.height = S.H * S.z + "px"; } if (seats.length && !fewer()) sizes(); if (sign) sign.fit(); shrunk = false; guard(); goals(); if (V.sky == null || S.rm || !fresh) snap(); fresh = false; place(); };
  function goals(){ var W = S.W, fl = floor0(), n = seats.length, g = V.g = V.g || {};
    if (n){ var a = tall(0, 2), free = Math.max(0, fl - need() - 1), up = Math.min(free * .6, 74), mid = Math.min(free - up, 30); if (free - up - mid > 0) up += free - up - mid; g.f1 = 1 + up + a; g.s1 = g.f1 + 1; var y = g.s1 + rowH(0, 2) + 4; g.mid = y + (hT + mid * .7) / 2; g.f2 = y + hT + mid + 3 + mates(); g.s2 = g.f2 + 1; g.ry = (g.f2 + 1 - y + 3) / 2; g.cy = y - 3 + g.ry; g.rx = Math.min(W / 2 - 7, 122); g.sky = g.f1 - 9; g.foot = 0;
      D.forEach(function(d, i){ var s = seats[i]; if (!s){ d.tx = i === 3 ? W + 24 : -24; d.ty = g.f2; } else { d.tx = s.x; d.ty = i < 2 ? g.f1 : g.f2; } }); F.tx = W / 2 + (n === 3 ? -Math.min(46, W * .27) : -13); C.tx = W / 2 + (n === 3 ? Math.min(46, W * .27) : 13); F.ty = C.ty = g.f2 - 1; }
    else { g.sky = clamp(fl * .43, 24, 124); var h = fl - g.sky; g.ry = clamp(h * .19, 12, 30); g.rx = Math.min(W * .32, 82); g.cy = g.sky + h * .4; g.mid = g.cy; g.foot = 7; g.f1 = g.cy - g.ry * .5; g.f2 = Math.min(g.cy + g.ry + 15, fl - 3); g.s1 = g.f1; g.s2 = g.f2;
      [[-.7, -.86], [.7, -.86], [-1.02, .92], [1.02, .92]].forEach(function(q, i){ D[i].tx = W / 2 + q[0] * g.rx; D[i].ty = g.cy + q[1] * g.ry + (i > 1 ? 5 : 0); }); var end = B.phase !== "hello" && B.phase !== "lost"; F.tx = W / 2 - (end ? g.rx * .66 : 13); C.tx = W / 2 + (end ? g.rx * .66 : 13); F.ty = C.ty = g.cy + g.ry * (end ? .3 : .45); } }
  var KEYS = ["sky", "f1", "f2", "s1", "s2", "mid", "ry", "rx", "cy", "foot"];
  function snap(){ KEYS.forEach(function(k){ V[k] = V.g[k]; }); D.concat([F, C]).forEach(function(d){ d.x = d.tx; d.y = d.ty; }); if (Tc && !Tc.go && !(drag && drag.t)){ Tc.x = S.W / 2; Tc.y = V.mid; } }
  function place(){ seats.forEach(function(s){ s.l.at(s.x, (s.i < 2 ? V.s1 : V.s2) + s.l.h / S.z / 2); s.fc.style.transform = s.dx || s.dy ? "translate(" + Math.round(s.dx * S.z) + "px," + Math.round(s.dy * S.z) + "px)" : ""; }); if (sign) sign.at(S.W / 2, V.mid); if (Tc){ var L = Tc.l; L.el.style.transform = "translate(" + Math.round(Tc.x * S.z - L.w / 2) + "px," + Math.round(Tc.y * S.z - L.h / 2) + "px)" + (Tc.k !== 1 ? " scale(" + Tc.k.toFixed(3) + ")" : ""); } }
  function fits(){ return need() <= floor0(); }
  function under(t){ return '<small class="gq">' + md(ex.q) + (t ? "<br>“" + t + "”" : "") + "</small>"; }
  /* the explanation with the question under it; on a small phone less and less of it, until everything stays in view */
  function tell(m, L, whole){ cur = {m: m, L: L, i: 0, whole: whole}; S.say(L[0], m); if (whole) cut = ""; guard(); settle(); }
  /* whatever stands in the text (a tap can bring the question back, the window can change): nothing on the board may get under it or under her name */
  function guard(){ if (B.phase !== "play" || !seats.length || !ex) return; for (var k = 0; k < 14 && !fits(); k++){ if (S.told && cur && cur.i < cur.L.length - 1){ cur.i++; S.say(cur.L[cur.i], cur.m); if (cur.whole && cur.i >= cur.whole[0]) cut = cur.whole[1]; } else if (S.told){ cur = null; S.say(S.q); } else if (qs.length > 1){ qs.shift(); S.q = qs[0]; S.say(S.q); } else if (!shrunk){ shrunk = true; sizes(); } else break; } }
  function settle(){ if (!S.rm || !V) return; goals(); snap(); place(); }   /* without movement the board is at its new place at once */

  /* ---------- the card on the table ---------- */
  function deal(){ if (!pile.length) return; var c = pile[0]; Tc = {c: c, x: S.W / 2, y: V && V.mid || S.H / 2, k: 1, go: null, t: S.t}; Tc.l = S.lab(H.word(c.c), "ft"); dressT(); handsT(Tc); H.snd.pick(); place(); }
  function dressT(){ var e = Tc.l.el; e.style.fontSize = font + "px"; e.style.width = tableW(S.W) * S.z + "px"; e.style.height = (V && V.tp ? V.tp : 44) + "px"; Tc.l.w = e.offsetWidth; Tc.l.h = e.offsetHeight; if (!Tc.go){ Tc.x = S.W / 2; Tc.y = V && V.mid || S.H / 2; } }
  function fly(to, k, d, fn){ var t = Tc; if (S.rm){ var p = to(); t.x = p[0]; t.y = p[1]; t.k = k; fn(); return; } t.l.el.setAttribute("data-free", ""); t.go = {t: 0, d: d, x: t.x, y: t.y, k0: t.k, k1: k, to: to, fn: fn}; }
  function cardAt(s){ return function(){ return [s.x, (s.i < 2 ? V.s1 : V.s2) + s.cy]; }; }
  function home(){ return [S.W / 2, V.mid]; }
  function react(i, m, s){ D[i].mood = m; D[i].to = S.t + s; if (m === "happy") D[i].hop = S.t; }
  function give(i){ var s = seats[i], c = Tc.c; unselect(); S.busy = true; hop = S.t; snd.slide(); fly(cardAt(s), Math.min(1, s.w / tableW(S.W)), .24, function(){ if (right(s, c)) took(i); else refuse(i); }); }
  function took(i){ var c = Tc.c, n = seats.length; Tc.l.off(); Tc = null; pile.shift(); put(i, c); react(i, "happy", 1.1); H.snd.good(n - pile.length); last = quote(c) + (c.w ? "<br>" + md(c.w) : ""); var placed = n - pile.length, stop = R === 1 && n > 3 && placed === 2, end = pile.length < 2;
    if (R === 1 && dived) setQ("Who gets this card? Check the old ones, too, because I may have moved them.", "Check the old cards, too."); var sh = "<b>" + clip(c.c) + " → " + md(c.s) + "</b>" + (c.w ? "<br>" + md(c.w) : ""); tell("yay", [last + under(), sh + under(), last, sh, "<b>" + md(c.s) + " has the right card.</b>"], [4, last]);
    if (!stop && !end){ S.after(.2, function(){ deal(); S.busy = false; }); return; }
    if (stop){ deal(); S.after(.5, function(){ var P = seats.filter(function(s){ return s.card; }); dive(arrange(P.map(function(s){ return s.card; }), P, 2), false, function(){ dived = true; S.busy = false; talk("I was just here, and I may have moved something. Are these two cards still right?"); }); }); return; }
    S.after(.5, function(){ var W = bad(), all = {}, c2 = pile.shift(), hole = seats.filter(function(s){ return !s.card; })[0], want = 2; if (R === 1){ var q = Math.random(); want = n < 4 ? q < .5 ? 2 : 3 : q < .22 ? 0 : q < .65 ? 2 : 3; }
      if (W.length){ seats.forEach(function(s){ all[s.i] = s.card; }); if (hole) all[hole.i] = c2; } else all = arrange(cards, seats, want); dive(all, false, check); }); }
  /* Flurry says something, and the last explanation stays */
  function talk(t, short){ setQ(t, short); var q = "<b>“" + t + "”</b>"; if (last) tell("", [last + "<br>" + q + under(), q + under(), "<b>“" + (short || t) + "”</b>" + under()]); else { cur = null; S.say(S.q); guard(); settle(); } S.told = true; }
  /* a mistake: which card, whose it really is, and why. Shorter where there is no room, but the pair always stays */
  function missed(why, note, more){ var ok = B.miss(why, under(note)), w = md(why); if (ok){ cur = {m: "oops", i: 0, L: [w + under(note), w + under(), more[0] + under(), w].concat(more)}; guard(); } return ok; }
  function wrongCard(s, c, note, pre){ var to = "</b> goes with <b>" + md(c.s) + "</b>, not with <b>" + md(s.s) + "</b>. "; pre = pre || ""; return missed(pre + "**" + c.c + "** goes with **" + c.s + "**, not with **" + s.s + "**. " + (c.w || ""), note, [pre + "<b>" + clip(c.c) + to + md(c.w || ""), pre + "<b>" + clip(c.c) + to]); }
  /* the wrong place: the card comes back and goes under the pile */
  function refuse(i){ var s = seats[i], c = Tc.c, ok, why; tries[c.c] = (tries[c.c] || 0) + 1; react(i, "oops", 1); missT = S.t; ok = wrongCard(s, c, "I’ve put that card under the pile, so you’ll see it again later."); settle(); if (!ok){ over(); return; }
    fly(home, 1, .26, function(){ pile.push(pile.shift()); S.after(.12, function(){ Tc.l.off(); Tc = null; deal(); S.busy = false; }); }); }
  function over(){ if (S.rm){ clearBoard(); return; } S.after(.3, function(){ clearBoard(); H.snd.poof(); }); }
  function clearBoard(){ seats.forEach(function(s){ s.l.off(); }); seats = []; if (Tc) Tc.l.off(); if (sign) sign.off(); Tc = sign = null; trail = []; mode = ""; goals(); if (S.rm) snap(); }

  /* ---------- everything is on the table: read it, swap, sign ---------- */
  function check(){ mode = "check"; dived = true; S.busy = false; sign = S.lab("<span>Everything is right</span><u>Sign here</u>", "fp", trySign, "Everything is right: sign the paper"); sign.at(S.W / 2, V.mid);
    talk(R === 0 ? "I gave out the last card for you, and I also made two cards change places. Which two are they?" : R === 1 ? "I gave out the last card, and I may have moved some others. Check every card and fix the wrong ones. Then sign the paper." : "I’ve given out all the cards, but some are wrong. Check every card and fix the wrong ones. Then sign the paper.", R === 0 ? "Two cards have changed places. Which two?" : R === 1 ? "Is everything right now?" : "Fix the wrong cards, and then sign the paper.");  }
  function unselect(){ if (sel > -1 && seats[sel]){ var s = seats[sel]; sel = -1; s.fc.classList.remove("sel"); name(s); } sel = -1; }
  function tapSeat(i){ if (sw && Date.now() - sw < 350 || drag && drag.on || B.phase !== "play") return; var s = seats[i]; if (!s.card){ if (Tc) give(i); return; }
    if (!dived){ H.snd.tap(); tell("", ["<b>" + md(s.s) + "</b> already has the right card. Who gets the one on the table?" + under(), "This one already has a card. Who gets the one on the table?"]); return; }
    if (sel === i){ unselect(); H.snd.back(); return; } if (sel < 0){ sel = i; s.fc.classList.add("sel"); name(s); H.snd.pick(); return; } var j = sel; unselect(); exchange(j, i); }
  /* a swap is good when both cards were wrong and at least one of them is right afterwards */
  function exchange(i, j){ var a = seats[i], b = seats[j], ra = right(a), rb = right(b), same = a.k === b.k, na = right(a, b.card), nb = right(b, a.card), good = !same && !ra && !rb && (na || nb); S.busy = true; hop = S.t; snd.swap(); a.l.el.style.zIndex = b.l.el.style.zIndex = 4; [a, b].forEach(function(s){ s.l.el.setAttribute("data-free", ""); });
    slide(i, j, false, function(){ if (good){ var x = a.card; flat(a, b); put(i, b.card); put(j, x); }
      if (!good){ if (same || !ra && !rb){ S.after(.12, function(){ slide(i, j, true, function(){ done(); H.snd.back(); var t = same ? "Both names are the same, so nothing would change." : "<b>Good eye!</b> Both of those cards are in the wrong place, but they shouldn’t change places with each other."; tell("", [t + under(), t, same ? t : "Both are wrong, but they shouldn’t change places with each other."]); }); }); return; }
        var w = ra ? a : b, c = w.card, why = "**" + c.c + "** was right with **" + w.s + "**. " + (c.w || ""); react(ra ? i : j, "oops", 1); missT = S.t; var ok = missed(why, "I’ve put both cards back.", ["<b>" + clip(c.c) + "</b> was right with <b>" + md(w.s) + "</b>. " + md(c.w || ""), "The card of <b>" + md(w.s) + "</b> was right."]); settle(); if (!ok){ over(); return; } S.after(.15, function(){ slide(i, j, true, done); }); return; }
      var L = [na && a, nb && b].filter(Boolean); H.snd.good(4 - bad().length); L.forEach(function(s){ react(s.i, "happy", 1.1); }); last = L.map(function(s){ return quote(s.card) + (s.card.w ? "<br>" + md(s.card.w) : ""); }).join("<br>"); var one = quote(L[0].card) + (L[0].card.w ? "<br>" + md(L[0].card.w) : "");
      if (mode === "deal") setQ("Who gets this card?"); else setQ("If every card is right now, sign the paper.", "If every card is right, sign the paper."); var brief = L.map(function(s){ return "<b>" + clip(s.card.c) + " → " + md(s.s) + "</b>" + (s.card.w ? "<br>" + md(s.card.w) : ""); }).join("<br>"), names = L.map(function(s){ return "<b>" + md(s.s) + "</b>"; }).join(" and ") + (L.length > 1 ? " have the right cards now." : " has the right card now."); var whys = L.map(function(s){ return "<b>" + md(s.s) + ":</b> " + md(s.card.w || "That’s right."); }).join("<br>"); tell("yay", [last + under(), brief + under(), whys + under(), last, brief, whys, names + under(), names], [6, one]); done(); });
    function done(){ flat(a, b); [a, b].forEach(function(s){ s.l.el.removeAttribute("data-free"); }); a.l.el.style.zIndex = b.l.el.style.zIndex = ""; S.busy = false; } }
  /* two cards change places in the air; back = they return to where they were */
  function slide(i, j, back, fn){ if (S.rm){ fn(); return; } var a = seats[i], b = seats[j]; swap = {a: a, b: b, back: back, t: 0, d: .3, fn: fn, ax: a.dx, ay: a.dy, bx: b.dx, by: b.dy}; }
  function stepSwap(dt){ var q = swap; if (!q) return; q.t += dt; var a = q.a, b = q.b, k = clamp(q.t / q.d, 0, 1), e = k * k * (3 - 2 * k), pa = cardAt(a)(), pb = cardAt(b)(), arc = Math.sin(k * Math.PI) * 9, X = q.back ? 0 : pb[0] - pa[0], Y = q.back ? 0 : pb[1] - pa[1];
    a.dx = q.ax + (X - q.ax) * e; a.dy = q.ay + (Y - q.ay) * e - arc; b.dx = q.bx + (-X - q.bx) * e; b.dy = q.by + (-Y - q.by) * e + arc; if (k === 1){ swap = null; q.fn(); } }
  function flat(a, b){ a.dx = a.dy = b.dx = b.dy = 0; }
  function trySign(){ if (mode !== "check") return; unselect(); var W = bad(), ok; if (!W.length){ agree(); return; }
    var s = W[Math.floor(Math.random() * W.length)], c = s.card; S.busy = true; react(s.i, "oops", 1.2); missT = S.t; sign.shake(); ok = wrongCard(s, c, "", "Wait! "); settle(); if (!ok){ over(); return; } s.nudge = S.t; S.after(.5, function(){ S.busy = false; }); }
  function agree(){ S.busy = true; mode = "signed"; sign.off(); sign = null; signed = S.t; seats.forEach(function(s, i){ s.fc.classList.add("ok"); S.after(.1 + i * .13, function(){ snd.scratch(i); D[i].hop = S.t; }); s.l.el.disabled = true; }); S.after(.72, function(){ snd.seal(); S.burst(S.W / 2 + 26, V.mid + 4, ["#e0503a", "#f6968c", "#ffffff"], 10); });
    S.after(.95, function(){ /* the last explanation was there before the player signed, and now the finished table stays in view; only where a small phone had no room for it, it comes here */ B.clear(R === B.total - 1 ? "“Good! Now we can all sign the paper.”" : cut); if (R === B.total - 1 || !fits()) clearBoard(); if (R === B.total - 1) H.snd.peeps(); }); }

  /* ---------- Flurry under the snow ----------
     She visits everybody, and a cloud of snow covers every place for a moment: nobody can see where something has changed. */
  function dive(to, wipe, fn){ S.busy = true; unselect(); var n = seats.length, order = n === 3 ? [0, 1, 2] : [0, 1, 3, 2]; if (S.rm){ for (var k in to) put(+k, to[k]); fn(); return; }
    trail = []; dv = {t: S.t, n: n, order: order, wipe: wipe, leap: .28, seg: .22, x: F.x, y: F.y}; dv.end = dv.leap + n * dv.seg; dv.all = dv.end + .26; snd.leap(); S.after(dv.leap, function(){ snd.plop(); var p = stop(0); S.burst(p[0], p[1], ["#ffffff", "#d6e3f1", "#b9cfe4"], 14); });
    order.forEach(function(i, k){ S.after(dv.leap + k * dv.seg + .02, function(){ var s = seats[i]; if (!s) return; s.puff = S.t; snd.visit(k); D[i].hop = S.t; S.after(.17, function(){ if (seats[i] && i in to) put(i, to[i]); }); }); });
    S.after(dv.end, function(){ snd.pop(); var p = stop(n - 1); S.burst(p[0], p[1], ["#ffffff", "#d6e3f1"], 12); }); S.after(dv.all + .06, function(){ dv = null; if (wipe) trail = []; hop = S.t; fn(); }); }
  function stop(k){ var i = dv.order[clamp(k, 0, dv.n - 1)], s = seats[i] || {x: S.W / 2, i: 0}; return [s.x + (s.i % 2 ? -1 : 1) * 2, (i < 2 ? V.f1 : V.f2)]; }
  function under0(){ var u = since(dv.t) - dv.leap, k = clamp(u / dv.seg, 0, dv.n - 1), a = Math.floor(k), b = Math.min(dv.n - 1, a + 1), e = k - a, p = stop(a), q = stop(b); e = e * e * (3 - 2 * e); var sd = dv.order[a] % 2 ? 1 : -1, bow = dv.order[a] < 2 !== dv.order[b] < 2 ? Math.sin(e * Math.PI) * sd * Math.max(0, Math.min(S.W - 9, seats[dv.order[a]].x + 60) - p[0]) : 0; return [p[0] + (q[0] - p[0]) * e + bow, p[1] + (q[1] - p[1]) * e, q[0] < p[0] ? -1 : 1]; }

  /* ---------- hands: dragging works too ---------- */
  function at(v){ var r = S.g.canvas.getBoundingClientRect(); return [(v.clientX - r.left) / S.z, (v.clientY - r.top) / S.z]; }
  function seatAt(p){ var f = null; seats.forEach(function(s){ var y = s.i < 2 ? V.s1 : V.s2; if (Math.abs(p[0] - s.x) < s.w / 2 + 3 && p[1] > y - 24 && p[1] < y + s.h + 3) f = s; }); return f; }
  function hand(e, o, ok){ e.addEventListener("pointerdown", function(v){ if (S.busy || S.titled || S.over || drag || v.button || B.phase !== "play" || !ok()) return; drag = {o: o, t: o === Tc, id: v.pointerId, x: v.clientX, y: v.clientY, on: false}; try { e.setPointerCapture(v.pointerId); } catch(x){} });
    e.addEventListener("pointermove", function(v){ if (!drag || drag.o !== o || drag.id !== v.pointerId) return; var dx = v.clientX - drag.x, dy = v.clientY - drag.y; if (!drag.on){ if (Math.abs(dx) + Math.abs(dy) < 9) return; drag.on = true; S.again(); snd.slide(); unselect(); if (o.fc){ o.fc.classList.add("up"); o.l.el.style.zIndex = 5; } else o.l.el.setAttribute("data-free", ""); } drag.p = at(v); if (drag.t){ o.x = S.W / 2 + dx / S.z; o.y = V.mid + dy / S.z; } else { o.dx = dx / S.z; o.dy = dy / S.z; } place(); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function(k){ e.addEventListener(k, function(v){ if (drag && drag.o === o && drag.id === v.pointerId) letGo(k === "pointerup"); }); }); }
  function handsT(t){ hand(t.l.el, t, function(){ return Tc === t && !t.go; }); }
  function hands(s){ hand(s.l.el, s, function(){ return dived && !!s.card; }); }
  function letGo(ok){ var d = drag, o = d.o, q; drag = null; if (!d.on) return; sw = Date.now(); if (o.fc) o.fc.classList.remove("up"); q = ok && !S.busy && seatAt(d.p);
    if (d.t){ if (q && !q.card){ give(q.i); return; } H.snd.back(); if (S.rm){ o.x = S.W / 2; o.y = V.mid; } else fly(home, 1, .16, function(){}); return; }
    o.l.el.style.zIndex = ""; if (q && q !== o && q.card){ exchange(o.i, q.i); return; } H.snd.back(); o.dx = o.dy = 0; }
  /* a tap on an animal is a tap on its place */
  S.g.canvas.addEventListener("click", function(v){ if (S.busy || S.titled || S.over || B.phase !== "play" || !seats.length || !seats[0].l.el.isConnected) return; var s = seatAt(at(v)); if (s){ S.again(); tapSeat(s.i); } });

  G.next = function(){ if (!seats.length || S.busy || drag) return null; var W = dived ? bad() : [], a, b; if (W.length){ if (sel > -1 && right(seats[sel])) return seats[sel].l.el; a = sel > -1 ? seats[sel] : W[0]; if (sel < 0) return a.l.el; b = W.filter(function(s){ return s !== a && right(s, a.card); })[0]; return b ? b.l.el : null; } if (sel > -1) return seats[sel].l.el; if (mode === "check") return sign.el; if (!Tc) return null; a = seats.filter(function(s){ return !s.card && right(s, Tc.c); })[0]; return a ? a.l.el : null; };
  G.wrong = function(){ if (!seats.length || S.busy || drag) return null; var a; if (mode === "check"){ if (bad().length) return sign.el; if (sel < 0) return seats[0].l.el; a = seats.filter(function(s){ return s.k !== seats[sel].k; })[0]; return a && a.l.el; } a = Tc && seats.filter(function(s){ return !s.card && !right(s, Tc.c); })[0]; return a ? a.l.el : null; };
  G.step = function(dt){ if (!V || V.sky == null) return; var e; fewer(); guard(); goals(); if (S.rm) snap(); else { e = Math.min(1, dt * 13); KEYS.forEach(function(k){ V[k] += (V.g[k] - V[k]) * e; if (Math.abs(V[k] - V.g[k]) < .3) V[k] = V.g[k]; }); D.concat([F, C]).forEach(function(d){ d.x += (d.tx - d.x) * e; d.y += (d.ty - d.y) * e; if (Math.abs(d.x - d.tx) < .4) d.x = d.tx; if (Math.abs(d.y - d.ty) < .4) d.y = d.ty; });
      if (Tc){ var q = Tc.go, t = Tc; if (q){ q.t += dt; var k = clamp(q.t / q.d, 0, 1), s = k * k * (3 - 2 * k), p = q.to(); t.x = q.x + (p[0] - q.x) * s; t.y = q.y + (p[1] - q.y) * s - Math.sin(k * Math.PI) * 8; t.k = q.k0 + (q.k1 - q.k0) * s; if (k === 1){ t.go = null; t.l.el.removeAttribute("data-free"); q.fn(); } } else if (!(drag && drag.t && drag.on)){ t.x = S.W / 2; t.y = V.mid; } }
      stepSwap(dt); seats.forEach(function(s){ if (s.nudge && !swap){ var u = since(s.nudge); s.dx = u < .5 ? Math.round(Math.sin(u * 34) * 2 * (1 - u * 2)) : 0; if (u >= .5) s.nudge = 0; } });
      if (dv && !dv.wipe){ var u = since(dv.t); if (u > dv.leap && u < dv.end - .04){ p = under0(); var l = trail[trail.length - 1]; if (!l || Math.abs(l[0] - p[0]) + Math.abs(l[1] - p[1]) > 7) trail.push([Math.round(p[0]), Math.round(p[1]), S.t]); } } trail = trail.filter(function(q){ return since(q[2]) < 5; }); }
    place(); };

  /* ---------- the picture ---------- */
  function flakes(){ for (var i = 0; i < S.W * S.H / 1900; i++){ var y = (hash(i, 3) * (S.H + 12) + (S.rm ? 0 : S.t * (8 + i % 5 * 3))) % (S.H + 12) - 6, x = (hash(i, 8) * S.W + (S.rm ? 0 : Math.sin(S.t * .7 + i) * 6) + S.W) % S.W, s = i % 3 ? 1 : 2; if (y < V.sky) box(x, y, s, s, "#ffffff"); else { box(x, y, s, s, "#ffffff"); box(x, y + s, s, 1, "#cfdeee"); } } }
  function jump(t, h){ var u = since(t) / .34; return S.rm || u < 0 || u > 1 ? 0 : Math.round(Math.sin(u * Math.PI) * h); }
  function animal(d){ if (d.x < -20 || d.x > S.W + 20) return; var party = B.phase === "between" || B.phase === "end" || S.over, m = S.t < d.to ? d.mood : party ? "happy" : "rest", y = d.y - jump(d.hop, 6); oval(A, d.x, d.y, 10, 2, "#c3d3e6"); S.critter(d.w, m, d.x, y, {shadow: false, flip: d.i % 2 === 1, phase: d.i * .8, fx: party}); A.use(S.g); }
  /* the end of a tail in the snow: a mound that runs along, black on top */
  function tail(x, y, d){ x = Math.round(x); y = Math.round(y); var w = S.rm ? 0 : Math.round(Math.sin(S.t * 22)), i; oval(A, x, y - 1, 10, 4, "#9db8d2"); oval(A, x, y - 2, 9, 3, "#ffffff"); box(x - d * 13, y - 1, 4, 2, "#ffffff"); box(x - d * 13, y + 1, 4, 1, "#b9cfe4");
    A.box(x - 3 + (d < 0 ? 0 : 0), y - 9, 7, 7, K); box(x - 2, y - 9, 5, 7, "#f4eee2"); box(x - 2, y - 9, 1, 7, "#ffffff"); box(x + 2, y - 9, 1, 7, "#d9cfbf"); box(x - 3 + w, y - 17, 7, 9, "#1f1716"); box(x - 2 + w, y - 19, 5, 2, "#1f1716"); box(x - 1 + w, y - 20, 3, 1, "#1f1716"); box(x - 2 + w, y - 17, 1, 6, "#5a4a48"); oval(A, x, y, 8, 1, "#ffffff"); for (i = 0; i < 4; i++){ var u = (S.t * 5 + i * .25) % 1; box(x - d * (6 + u * 9) + i, y - 4 - Math.sin(u * 3.1) * 7, 2, 2, "#ffffff"); box(x - d * (6 + u * 9) + i, y - 2 - Math.sin(u * 3.1) * 7, 2, 1, "#c3d5e8"); } }
  /* a cloud of snow over a whole card */
  function cloud(s){ var u = since(s.puff) / .44; if (u < 0 || u > 1) return; var k = u < .2 ? .62 + u * 1.9 : u < .62 ? 1 : 1 - (u - .62) / .38 * .75, p = cardAt(s)(), w = s.w / 2 - 6, h = s.fc.offsetHeight / S.z / 2 - 5, L = [], x, y, nx = Math.max(2, Math.round(w * 2 / 13)), ny = Math.max(1, Math.round(h * 2 / 11)), i, j, out = u > .62; A.g().globalAlpha = out ? clamp((1 - u) * 3.4, 0, 1) : 1;
    for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++){ x = -w + w * 2 * i / nx + (j % 2 ? 2 : -2); y = -h + h * 2 * j / ny; var e = !i || i === nx || !j || j === ny; L.push([p[0] + x * (out ? 1 + (1 - k) * .16 : 1), p[1] + y - (out ? (1 - k) * 9 : 0), (e ? 9 : 10) * k + hash(i + s.i, j) * 3 * k, (i + j) % 2]); }
    L.forEach(function(q){ oval(A, q[0], q[1], q[2] + 1, q[2] + 1, "#8fabc8"); }); L.forEach(function(q){ oval(A, q[0], q[1], q[2], q[2], "#d9e6f3"); }); L.forEach(function(q){ oval(A, q[0], q[1] - 1, q[2] - 1, q[2] - 2, "#ffffff"); }); L.forEach(function(q){ if (q[3] && q[2] > 6){ oval(A, q[0], q[1] + 1, q[2] - 3, q[2] - 4, "#e3edf7"); oval(A, q[0], q[1] - 1, q[2] - 3, q[2] - 4, "#ffffff"); } }); A.g().globalAlpha = 1; }
  var PAW = [".#.#.", "#...#", ".###.", ".###."];
  function paw(x, y, c){ PAW.forEach(function(r, j){ for (var i = 0; i < 5; i++) if (r[i] === "#") box(x + i, y + j, 1, 1, c); }); }
  /* the signed paper: one paw for everybody, and a seal with a heart */
  function paper(x, y, w, h){ var u = S.rm ? 9 : since(signed), n = D.length, i; x = Math.round(x - w / 2); y = Math.round(y - h / 2); A.g().globalAlpha = .3; box(x + 2, y + 3, w, h, K); A.g().globalAlpha = 1; A.ob(x, y, w, h, "#fffdf4"); box(x, y + h - 2, w, 2, "#e2d6bc"); box(x + 5, y + 3, w - 24, 1, "#c4a77c"); box(x + 5, y + 6, w - 30, 1, "#c4a77c"); var c = ["#4a7fb5", "#c4523a", "#4f8a5c", "#8a5a9e"]; for (i = 0; i < n; i++) if (u > .1 + i * .13) paw(x + 4 + Math.round(i * Math.min(9, (w - 23) / n)), y + 10 + i % 2 * 3, c[i]); box(x + 4, y + h - 4, w - 24, 1, "#d8c8a4");
    if (u > .72){ var sx = x + w - 11, sy = y + (h >> 1); box(sx - 4, sy + 3, 3, 8, "#b8402e"); box(sx + 2, sy + 3, 3, 8, "#d9583f"); oval(A, sx, sy, 7, 7, K); oval(A, sx, sy, 6, 6, "#e0503a"); oval(A, sx - 1, sy - 1, 4, 4, "#ee7a62"); [".#.#.", "#####", "#####", ".###.", "..#.."].forEach(function(r, j){ for (var k = 0; k < 5; k++) if (r[k] === "#") box(sx - 2 + k, sy - 2 + j, 1, 1, "#fff3e6"); }); } }
  function flurry(){ var W = S.W, x = F.x, y = F.y, m = B.mood(), party = B.phase === "between" || B.phase === "end" || S.over, u, k, p; if (party || B.phase === "lost") m = "happy"; else if (B.phase === "play") m = since(missT) < .9 ? "happy" : "rest";
    if (dv){ u = since(dv.t); if (u < dv.leap){ k = u / dv.leap; p = stop(0); x += (p[0] - x) * k; y += (p[1] - y) * k - Math.sin(k * Math.PI) * 26; S.critter("ermine", "happy", x, y, {shadow: false, fx: false, flip: p[0] < F.x, f: 4}); return true; } if (u < dv.end) return false; k = clamp((u - dv.end) / (dv.all - dv.end), 0, 1); p = stop(dv.n - 1); x = p[0] + (F.x - p[0]) * k; y = p[1] + (F.y - p[1]) * k - Math.sin(k * Math.PI) * 22; S.critter("ermine", "happy", x, y, {shadow: false, fx: false, f: 4}); return true; }
    var d = B.phase === "hello" && !S.rm ? Math.max(0, Math.round(Math.sin(S.t * 2.2) * 6 - 3)) : jump(missT, 6); S.g.globalAlpha = .28; oval(A, x, y, 9, 2, "#7a4a2e"); S.g.globalAlpha = 1; S.critter("ermine", m, x, y - d, {shadow: false, fx: party}); }
  G.draw = function(g){ var W = S.W, sky = Math.round(V.sky), i, party = B.phase === "between" || B.phase === "end" || S.over, board = seats.length > 0;
    g.drawImage(A.still(S, "eground", function(){ ground(A, W, S.H + 40); }, W, S.H + 40), 0, 0); g.drawImage(A.still(S, "eback", function(){ behind(A, H.P, W); }, W, BH + 4), 0, sky - BH); if (sky > BH) box(0, 0, W, sky - BH, "#b4dcf2"); A.use(g);
    /* two lantern posts, and lights on a string */
    if (sky > 20){ var a = 22, y0 = sky - 27, t = sky - 31, c; for (i = -1; i < 2; i += 2) for (var x = 0; x < W / 2 - a - 46; x += 1){ var k = x / (W / 2 - a - 46); c = i < 0 ? a + x : W - a - x; box(c, t + 4 + Math.sin(k * Math.PI) * 5 - k * 2, 1, 1, K); } post(A, a, sky + 5, 1); post(A, W - a, sky + 5, -1); }
    trail.forEach(function(q, i){ g.globalAlpha = clamp((5 - since(q[2])) * 1.2, 0, 1); box(q[0] - 3, q[1] + (i % 2 ? 1 : -1), 6, 2, "#b4c9df"); box(q[0] - 3, q[1] + (i % 2 ? 3 : 1), 6, 1, "#ffffff"); g.globalAlpha = 1; });
    animal(D[0]); animal(D[1]); table(A, W / 2, V.cy, V.rx, V.ry, 5, Math.round(V.foot)); A.use(g);
    if (signed > 0 && (B.phase !== "play" || mode === "signed")){ if (board) paper(W / 2, V.mid, 68, 23); else paper(W / 2, V.cy, Math.min(60, Math.round(V.rx * 1.3) - 20), 21); }
    else if (!board && B.phase !== "end"){ /* before the start: the cards wait on the table */ [[-.62, .1, "#fffdf4"], [.5, -.42, "#fffdf4"], [.62, .3, "#fffdf4"]].forEach(function(q, k){ var x = Math.round(W / 2 + (q[0] < 0 ? -1 : 1) * Math.max(Math.abs(q[0]) * V.rx, k === 1 ? 33 : 35)) - 8, y = Math.round(V.cy + q[1] * V.ry) - 5; A.ob(x, y, 17, 9, q[2]); box(x, y + 8, 17, 1, "#e2d6bc"); box(x + 3, y + 2, 11, 1, "#c4a77c"); box(x + 4, y + 4, 9, 1, "#c4a77c"); }); }
    /* the cards that are still under this one */ if (Tc && !Tc.go && pile.length > 1 && !(drag && drag.t && drag.on)){ var w2 = Tc.l.w / S.z / 2, h2 = Tc.l.h / S.z / 2; for (i = Math.min(2, pile.length - 1); i > 0; i--) A.ob(W / 2 - w2 + i * 3 - 1, V.mid - h2 + i * 2, w2 * 2, h2 * 2, i % 2 ? "#efe4cc" : "#e2d6bc"); }
    flurry(); A.use(g); var cm = since(missT) < 1 ? "sad" : party ? "cheer" : seats.some(function(s){ return D[s.i].mood === "happy" && S.t < D[s.i].to; }) ? "happy" : "rest"; g.globalAlpha = .28; oval(A, C.x, C.y, 9, 2, "#7a4a2e"); g.globalAlpha = 1; S.chick(cm, C.x, C.y, {dy: jump(hop, 5)}); A.use(g); animal(D[2]); animal(D[3]); A.use(g); flakes();
    if (top && top.isConnected){ var q = top.getContext("2d"); q.clearRect(0, 0, top.width, top.height); A.use(q); seats.forEach(cloud); if (dv && since(dv.t) >= dv.leap && since(dv.t) < dv.end){ var p = under0(); tail(p[0], p[1], p[2]); } A.use(g); } };
  return G; }});
})(window);
