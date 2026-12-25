/* Boss round "Snowed under" with Powder the long-tailed tit (Dec 2026). A snowy branch, a birdhouse, and little hills of snow. One exercise becomes a few short questions with cards.
   Every answer the player finds goes under the snow: Powder covers it, and she is very small. Later the hills ask again. An answer that comes back out of the memory turns its hill into a snowman.
   Round 1: three questions, three hills. Round 2: new questions, and two old hills come back in between. Round 3: the cards are under the snow, too: think first, then tap "I know it!", and there may be more of them. The other hills come back.
   A question that was missed comes back after another question, with the cards in a new order and other wrong cards if the exercise has them. */
(function(root){
"use strict";
var K = "#3b2419", PK = root.AdvPick, ZM = 29;   /* ZM = the lowest strip of snow with the hills and the chick, in art px */

/* ---------- one exercise -> short questions {x: the exercise, ask, on: what it is about (or ""), R: the right card {t, why}, W: all wrong cards, ord: the cards keep their order}. why = markdown ---------- */
function norm(t){ return String(t).toLowerCase().replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[^a-z0-9\u00c0-\u024f%+\-−.]+/g, " ").trim(); }
/* two texts that a careful reader could take for the same answer */
function same(a, b){ a = norm(a); b = norm(b); return a === b || a.length > 3 && b.length > 3 && ((" " + a + " ").indexOf(" " + b + " ") > -1 || (" " + b + " ").indexOf(" " + a + " ") > -1); }
function mix(a){ return root.Adventure ? root.Adventure.shuffle(a) : a.slice(); }
var MONTH = /^(January|February|March|April|May|June|July|August|September|October|November|December)$/;
function num(v, u){ if (MONTH.test(u)) return u + " " + v; if (u === "chunk" && v !== 1) u = "chunks";  var s = String(Math.abs(v)); if (/e/.test(s)) s = Math.abs(v).toFixed(8).replace(/0+$/, ""); if (Math.abs(v) >= 1000 && !/^(CE|BCE|\(?year\)?)$/.test(u)) s = s.replace(/^\d+/, function(d){ return d.replace(/\B(?=(\d{3})+$)/g, ","); }); u = u.replace(/\s*\(.*\)\s*/, "").trim(); return (v < 0 ? "−" : "") + s + (!u ? "" : u === "%" ? "%" : " " + u); }
/* the question for cards: nobody types here */
function qOf(x){ return String(x.q).replace(/\s*(Type|Write|Enter) (only )?[^.?!]*\.(?=\s|$)/g, "").trim(); }
/* the short form of a number question for the sign: its sentence with the question mark */
function ask1(x){ var m = qOf(x).match(/[^.?!:]*(?:[.:](?=\S)[^.?!:]*)*\?/g); return m ? m[m.length - 1].replace(/^[\s*”"]+/, "").trim() : ""; }
function plain(t){ return String(t).replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1").replace(/\{\{(?:[^|}]*\|)?([^}]+)\}\}/g, "$1").replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[*`]/g, ""); }
function side(x){ function m(k){ return Math.max.apply(null, x.pairs.map(function(p){ return PK.len(p[k]); })); } return m(0) < m(1) ? 0 : 1; }   /* match: the shorter side goes on the cards */
function short(t){ t = plain(t).replace(/[.]$/, "").replace(/^[“"]([^“”"]*?)[.]?[”"]$/, "$1"); return "“" + (t.length > 38 ? t.slice(0, 34).replace(/[\s,;:.]+\S*$/, "") + "…" : t) + "”"; }
function join(a, b){ return a + (b ? " " + b : ""); }
function stop(t){ t = plain(t); return "**" + t + "**" + (/[.?!…][”"’)]*$/.test(t) ? "" : "."); }   /* never two end marks */
function belongs(i, B){ return join(short(i.t) + " belongs to " + stop(B[i.b]), i.why); }
function goes(q, s){ return PK.len(q[1 - s]) > 60 && q[2] ? short(q[s]) + " goes somewhere else. " + q[2] : join(short(q[s]) + " goes with " + stop(q[1 - s]), q[2]); }
var COUNT = /^(farmers|people|pairs|questions|travelers|coins|links|pixels|lunches|batches|deliveries|chairs|exchange rates|votes|seats|parties|chunks?|cards?|words?|pages?|sessions?|days?)\b(?! per km)/;   /* things that nobody can cut in pieces */
function clean(R, W, on){ var out = []; W.forEach(function(w){ if (same(w.t, R.t) || on && same(w.t, on) || out.some(function(o){ return same(o.t, w.t); })) return; w.n = 0; out.push(w); }); return out; }
var MAKE = {
  sort: function(x){ var I = x.items, B = x.buckets, L = [];
    function fits(i, b){ return i.b === b || (i.also || []).indexOf(b) > -1; }
    if (B.length > 2){ /* a group can be right again and again, so its card tells nothing */
      return mix(I).map(function(i){ return {rep: true, ask: "Where does this belong?", on: i.t, ord: true, R: {t: B[i.b], why: i.why, k: i.b}, W: B.map(function(b, j){ return fits(i, j) ? null : {t: b, why: i.why, k: j}; }).filter(Boolean)}; }); }
    /* two groups: the group is on the sign, and exactly one of the cards belongs there */
    var P = [0, 1].map(function(b){ return mix(I.filter(function(i){ return i.b === b && !fits(i, 1 - b); })); }), t = Math.random() < .5 ? 0 : 1;
    for (var k = 0; k < 12; k++){ var b = (t + k) % 2, r = P[b].pop(); if (r) L.push({two: true, ask: "Which one belongs here?", on: B[b], R: {t: r.t, why: r.why}, W: I.filter(function(i){ return !fits(i, b); }).map(function(i){ return {t: i.t, why: belongs(i, B)}; })}); }
    return L; },
  match: function(x){ var s = side(x); return mix(x.pairs).map(function(p){ return {ask: "Which card goes with this?", on: p[1 - s], R: {t: p[s], why: p[2] || ""}, W: x.pairs.filter(function(q){ return q !== p && !same(q[1 - s], p[1 - s]); }).map(function(q){ return {t: q[s], why: goes(q, s)}; })}; }); },
  order: function(x){ var I = x.items, n = I.length, L = [], end = Math.random() < .5;
    function q(ask, on, r, word){ var why = join("**" + String(I[r].t).replace(/\*/g, "").replace(/[.]([”"]?)$/, "$1") + "** " + word + ".", I[r].why); L.push({ask: ask, on: on == null ? "" : I[on].t, R: {t: I[r].t, why: why}, W: I.map(function(i, j){ return j === r || j === on ? null : {t: i.t, why: why}; }).filter(Boolean)}); }
    if (end) q("Which of these comes last?", null, n - 1, "comes last"); else q("Which of these comes first?", null, 0, "comes first");
    for (var k = 0; k < n - 1; k++) if (!(end && k === n - 2)) q("What comes next after this?", k, k + 1, "comes next"); return mix(L); },
  number: function(x){ var u = String(x.unit || ""), a = +x.answer, W = []; if (!isFinite(a)) return []; (x.wrongs || []).forEach(function(w){ var v = +w.v; if (!isFinite(v) || v % 1 && !(a % 1) && COUNT.test(u) || Math.abs(v - a) <= (+x.tol || 0) + 1e-9 || num(v, u) === num(a, u) || W.some(function(q){ return q.t === num(v, u); })) return; W.push({t: num(v, u), why: w.why, k: v, n: 0}); });
    return [{ask: "Which number is right?", on: ask1(x), num: true, R: {t: num(a, u), why: x.why, k: a}, W: W}]; }
};
function quest(x){ var f = MAKE[x.type]; return !f ? [] : f(x).filter(function(q){ q.x = x; if (!q.num) q.W = clean(q.R, q.W, q.on); return q.W.length > 1; }); }

/* ---------- does it fit? The words are measured with the real letters, in CSS px ---------- */
var ctx = null, WC = {};
function wide(t, fs){ var k = fs + t; if (WC[k]) return WC[k]; if (!ctx && root.document) ctx = root.document.createElement("canvas").getContext("2d"); if (!ctx) return t.length * fs * .56; ctx.font = "700 " + fs + "px 'Comic Relief','Atkinson Hyperlegible',sans-serif"; var n = Math.max(ctx.measureText(t).width * 1.02, t.length * fs * .47); if (root.document.fonts && !root.document.fonts.check(ctx.font)){ root.document.fonts.load(ctx.font); return Math.max(n, t.length * fs * .51); } return WC[k] = n; }
function rows(t, fs, w){ var n = 1, x = 0, sp = fs * .27; plain(t).split(/\n/).forEach(function(line, j){ if (j){ n++; x = 0; } line.split(/\s+/).forEach(function(q){ var z = wide(q, fs); if (x && x + sp + z > w){ n++; x = z; } else x += (x ? sp : 0) + z; while (x > w){ n++; x -= w; } }); }); return n; }
function tiny(){ return (root.innerHeight || 780) < 641; }
function longText(x){ var a = x.type === "sort" ? x.buckets.concat(x.items.map(function(i){ return i.t; })) : x.type === "match" ? [].concat.apply([], x.pairs.map(function(p){ return [p[0], p[1]]; })) : x.type === "order" ? x.items.map(function(i){ return i.t; }) : []; return Math.max.apply(null, [0].concat(a.map(PK.len))) > 40; }
function cardW(px, z){ return Math.min(px - 13 * z, 440); }
function fit(x){ if (!MAKE[x.type] || x.type === "order" && (x.items.length < 4 || x.items.length > 7) || x.type === "sort" && x.buckets.length < 2) return 9;
  var Q = quest(x); if (Q.length < (x.type === "number" ? 1 : 3)) return 9;
  var w = root.innerWidth || 390, h = root.innerHeight || 780, W = Math.min(w, 600), low = tiny(), say = low ? 96 : 112, st = h - 64 - say, z = W < 560 || st / 3 < 215 ? 2 : 3, sm = low || longText(x), fs = sm ? 15.5 : 18, lh = fs * (sm ? 1.28 : 1.3), cw = cardW(W, z) - 26, tw = W - 28 - (low ? w < 375 ? 0 : 69 : 86), bf = low ? 15.5 : sm ? 16 : 17, bl = bf * (low ? 1.35 : 1.4), pad = low ? 29 : 36, worst = 0;
  function bub(t, more){ return pad + (rows(t, bf, tw - 8) + more) * bl; }
  Q.forEach(function(q){ var c = [q.R].concat(q.W).map(function(o){ return rows(o.t, fs, cw) * lh + 17; }), C = c.slice(1).sort(function(a, b){ return b - a; }), sg = (q.on ? rows(q.on, fs, cw - 4) * lh : 0) + 18 * (q.on ? 1 : 1.3) + 16, ask = st - 7 * z - Math.max(0, bub(qOf(x), 1) - say);
    var pick = sg + c[0] + C[0] + C[1] + (5 + 3 + 15 + ZM) * z, end = Math.max(bub("Yes! " + q.R.why + " " + (x.type === "number" ? "" : x.why || ""), 2), Math.max.apply(null, q.W.map(function(o){ return bub("Not this one. " + (o.why || ""), 2); }))) + 57, left = h - 64 - end - 7 * z, res = c[0] + C[0] + 34 + (5 + 10 + ZM) * z;
    worst = Math.max(worst, pick / ask, res / left, end / (h * .55), c[0] > lh * 4 + 20 ? 2 : 0, C[0] > lh * 4 + 20 ? 2 : 0); });
  return PK.full(worst); }

/* ---------- art: snow, firs, the tree, the birdhouse, the hills ---------- */
function hash(a, b){ var h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return h - Math.floor(h); }
function oval(A, x, y, rx, ry, c){ x = Math.round(x); y = Math.round(y); rx = Math.round(rx); ry = Math.round(ry); for (var j = -ry; j <= ry; j++){ var w = Math.min(rx, Math.round(rx * Math.sqrt(Math.max(0, 1 - j * j / ((ry + .6) * (ry + .6)))) + .2)); A.box(x - w, y + j, 2 * w + 1, 1, c); } }
var FIRS = {};
function fir(v, far){ var key = v + (far ? "f" : ""); if (FIRS[key]) return FIRS[key]; var W = 28, H = 40, c = document.createElement("canvas"), q, P = far ? ["#8fb0b8", "#9dbcc2", "#abc8cc", "#bcd5d8"] : ["#33604f", "#437a62", "#5c9479", "#80b39a"], ink = far ? "#7d9fae" : K, x, y, k, j; c.width = W; c.height = H; q = c.getContext("2d");
  function px(a, b, col){ q.fillStyle = col; q.fillRect(a, b, 1, 1); }
  for (y = 32; y < 38; y++) for (x = 12; x < 16; x++) px(x, y, far ? "#93a3b0" : x < 13 ? "#a87650" : x > 14 ? "#6b4430" : "#8c5c3e");
  var tall = [0, 3, 1][v % 3], top = 3 + tall; for (k = 3; k >= 0; k--){ var y0 = top + k * (7 - tall * .5), hh = 11 - tall * .4, w1 = 4.2 + k * 2.2; for (j = 0; j < hh; j++) for (x = 1; x < W - 1; x++){ var dx = x - 13.5, w = 1 + (w1 - .4) * j / hh + (k ? 1.3 : 0); if (Math.abs(dx) > w || j > hh - 4 && hash((x + k) >> 1, k + v) < (j - hh + 4) * .3) continue; var e = dx / (w + .5), t = -e * .55 - (j / hh - .45) * .9 + (hash(x, j + k * 13) - .5) * .4, wh = j < 4.5 + hash(x >> 1, k * 5 + v) * 3 && t > -.3; px(x, Math.round(y0 + j), wh ? t > .05 ? "#ffffff" : "#dbe8f5" : t > .5 ? P[3] : t > .12 ? P[2] : t > -.42 ? P[1] : P[0]); } }
  var d = q.getImageData(0, 0, W, H).data, L = []; function on(a, b){ return a >= 0 && b >= 0 && a < W && b < H && d[(b * W + a) * 4 + 3] > 0; } for (y = 0; y < H; y++) for (x = 0; x < W; x++) if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) L.push([x, y]); L.forEach(function(p){ px(p[0], p[1], ink); }); return FIRS[key] = c; }
function pine(A, x, y, v, far){ if (!far) oval(A, x, y - 1, 9, 2, "#c6d6e8"); A.g().drawImage(fir(v, far), Math.round(x) - 14, Math.round(y) - 38); }
/* snow on the crown of the tree: L = [[x, y, rx, ry], ...], one outline around all of them */
function crown(A, L){ L.forEach(function(q){ oval(A, q[0], q[1], q[2] + 1, q[3] + 1, K); }); L.forEach(function(q){ oval(A, q[0], q[1], q[2], q[3], "#c3d6ea"); }); L.forEach(function(q){ oval(A, q[0] - 1, q[1] - 1, q[2] - 1, q[3] - 2, "#e3edf8"); }); L.forEach(function(q){ oval(A, q[0] - 2, q[1] - 2, q[2] - 4, q[3] - 4, "#ffffff"); }); }
/* a birdhouse, its floor at y. 15 wide, 25 high */
function house(A, x, y, c, d, hang){ x = Math.round(x); y = Math.round(y); var i; if (hang){ A.box(x, y - 24 - hang, 1, hang + 3, K); } A.ob(x - 6, y - 14, 13, 14, c); A.box(x + 4, y - 14, 3, 14, d); A.box(x - 6, y - 14, 13, 2, d); A.box(x - 6, y - 2, 13, 2, d);
  for (i = 0; i < 8; i++){ A.box(x - 9 + i, y - 14 - i, 19 - 2 * i, 1, K); } for (i = 0; i < 7; i++){ A.box(x - 8 + i, y - 15 - i, 17 - 2 * i, 1, i > 1 ? "#ffffff" : "#d5e3f2"); } for (i = 0; i < 9; i++){ A.box(x - 9 + i, y - 15 - i, 1, 1, K); A.box(x + 9 - i, y - 15 - i, 1, 1, K); } A.box(x - 9, y - 14, 19, 1, K);
  oval(A, x, y - 9, 3, 3, K); oval(A, x, y - 9, 2, 2, "#ffe07a"); A.box(x - 1, y - 10, 1, 1, "#fff6d0"); A.box(x - 2, y - 4, 5, 1, K); }
/* a hill of snow: hw = half of its width, h = height */
function hill(A, x, y, hw, h, s){ x = Math.round(x); y = Math.round(y); h = Math.round(h); if (h < 1) return; var j, w; oval(A, x, y, hw + 3, 2, "#c6d6e8"); for (j = 0; j <= h; j++){ w = Math.round((hw + 1) * Math.sqrt(1 - Math.pow(j / (h + 1.2), 2.4))); A.box(x - w, y - j, 2 * w + 1, 1, K); }
  for (j = 1; j < h; j++){ w = Math.round((hw + 1) * Math.sqrt(1 - Math.pow((j + .5) / (h + 1.2), 2.4))) - 1; if (w < 1) continue; A.box(x - w, y - j, 2 * w + 1, 1, "#ffffff"); var d = Math.max(1, Math.round(w * (.5 - j / h * .22))); A.box(x + w - d + 1, y - j, d, 1, "#d3e2f1"); if (j < 3) A.box(x - w, y - j, 2 * w + 1, 1, j < 2 ? "#bdd1e7" : "#d3e2f1"); }
  if (h > 8){ A.box(x - hw + 5 + s % 3, y - 5, 2, 1, "#d3e2f1"); A.box(x - 2 + s % 2, y - 7, 2, 1, "#e3edf8"); } }
var SC = ["#e0503a", "#4a7fb5", "#5e9e58", "#e0a030", "#8a5a9e", "#d9688a", "#3f8f9c"];
/* a snowman: 15 wide, 21 high (with a hat 26) */
function man(A, x, y, i, hat){ x = Math.round(x); y = Math.round(y); var c = SC[i % 7]; oval(A, x, y, 10, 2, "#c6d6e8"); A.box(x - 10, y - 10, 4, 1, K); A.box(x - 10, y - 12, 1, 2, K); A.box(x + 7, y - 10, 4, 1, K); A.box(x + 10, y - 12, 1, 2, K); oval(A, x, y - 5, 7, 6, K); oval(A, x, y - 5, 6, 5, "#ffffff"); A.box(x + 3, y - 8, 3, 6, "#d3e2f1"); A.box(x - 4, y - 1, 8, 1, "#d3e2f1"); oval(A, x, y - 15, 6, 5, K); oval(A, x, y - 15, 5, 4, "#ffffff"); A.box(x + 3, y - 17, 2, 4, "#d3e2f1");
  A.box(x - 6, y - 11, 13, 3, K); A.box(x - 5, y - 11, 11, 2, c); A.box(x + 2, y - 9, 4, 5, K); A.box(x + 3, y - 9, 2, 4, c); A.box(x - 3, y - 17, 1, 2, K); A.box(x + 2, y - 17, 1, 2, K); A.box(x - 1, y - 15, 3, 1, "#f28434"); A.box(x - 1, y - 14, 1, 1, "#d86a24"); A.box(x - 4, y - 14, 1, 1, "#f6968c"); A.box(x + 3, y - 14, 1, 1, "#f6968c"); A.box(x - 2, y - 5, 1, 1, K); A.box(x - 2, y - 3, 1, 1, K);
  if (hat){ A.box(x - 6, y - 20, 13, 2, K); A.box(x - 4, y - 26, 9, 7, K); A.box(x - 3, y - 25, 7, 4, "#5b4a8a"); A.box(x - 3, y - 21, 7, 1, "#ffd65c"); } }
/* a little card with a check mark */
function small(A, x, y){ x = Math.round(x); y = Math.round(y); A.ob(x - 6, y - 9, 12, 8, "#d3edbb"); A.box(x - 3, y - 5, 1, 2, "#3f8a36"); A.box(x - 2, y - 4, 1, 2, "#3f8a36"); A.box(x - 1, y - 5, 1, 2, "#3f8a36"); A.box(x, y - 6, 1, 2, "#3f8a36"); A.box(x + 1, y - 7, 1, 2, "#3f8a36"); }
/* the feeder: a little roof with seeds under it, hanging from x, y */
function feeder(A, x, y, sw){ var i; A.box(x, y, 1, 5, K); x = Math.round(x + (sw || 0)); y = Math.round(y) + 5; for (i = 0; i < 6; i++){ A.box(x - 2 - i * 2, y + i, 5 + i * 4, 1, K); A.box(x - 1 - i * 2, y + i, 3 + i * 4, 1, i < 4 ? "#ffffff" : "#d5e3f2"); } A.box(x - 13, y + 6, 27, 1, K); A.ob(x - 6, y + 7, 13, 9, "#fff1c7"); for (i = 0; i < 14; i++) A.box(x - 6 + i * 5 % 13, y + 11 + i * 3 % 5, 1, 1, i % 2 ? "#a87650" : "#e0a030"); A.box(x - 6, y + 7, 1, 9, "#ffffff"); A.ob(x - 11, y + 17, 23, 3, "#c08a5c"); A.box(x - 11, y + 17, 23, 1, "#e0b884"); for (i = 0; i < 6; i++) A.box(x - 9 + i * 4, y + 16, 1, 1, "#e0a030"); }

/* ---------- sounds ---------- */
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  chirp: function(){ T(2300, 0, .05, "sine", .1, 2900); T(2700, .08, .05, "sine", .1, 3200); T(2500, .16, .08, "sine", .09, 3000); },
  deal: function(i){ N(0, .07, .2, 2400); T(480 + i * 70, .01, .07, "triangle", .2, 620 + i * 70); },
  snow: function(i){ N(0, .12, .26, 1500 + i * 300); T(260 - i * 30, 0, .09, "triangle", .2, 150); },
  man: function(){ N(0, .1, .24, 2200); T(392, .02, .1, "triangle", .26, 523); T(659, .11, .14, "triangle", .22, 784); T(1568, .2, .22, "sine", .08); },
  blow: function(){ N(0, .22, .26, 3200); N(.1, .2, .16, 5200); T(620, .04, .14, "triangle", .18, 930); }
};

root.AdvBoss.add("shimaenaga", {
  /* on the map: the snowy tree with the birdhouses at the end of the path */
  land: {h: 84, draw: function(A, CP, cx, y){ var i; oval(A, cx - 2, y, 30, 4, "#c6d6e8"); hill(A, cx - 34, y + 1, 11, 9, 1);
    for (i = 0; i < 44; i++){ var w = 6 + (i < 7 ? (7 - i) * .8 : 0); A.box(cx - w - 1, y - i, w * 2 + 2, 1, K); A.box(cx - w, y - i, w * 2, 1, "#8c5c3e"); A.box(cx - w + 2, y - i, 2, 1, "#a87650"); A.box(cx + w - 3, y - i, 3, 1, "#6b4430"); } A.box(cx - 2, y - 20, 1, 6, "#6b4430"); A.box(cx + 1, y - 34, 1, 7, "#6b4430");
    [[-1, 30, 27], [1, 33, 22]].forEach(function(q){ for (i = 0; i < q[2]; i++){ var X = cx + q[0] * (5 + i), Y = y - q[1] - i * .45; A.box(X, Y - 1, 1, 6, K); A.box(X, Y, 1, 4, i % 7 < 2 ? "#a87650" : "#8c5c3e"); A.box(X, Y - 2, 1, 2, "#ffffff"); A.box(X, Y - 3, 1, 1, K); } });
    crown(A, [[cx - 30, y - 50, 16, 10], [cx + 28, y - 50, 16, 10], [cx - 15, y - 60, 17, 12], [cx + 15, y - 61, 17, 12], [cx, y - 70, 16, 11], [cx, y - 52, 20, 9]]);
    [[-40, -46], [-10, -52], [14, -64], [32, -47], [-22, -66], [4, -46]].forEach(function(p){ A.box(cx + p[0], y + p[1], 4, 1, "#b5cbe2"); A.box(cx + p[0] + 1, y + p[1] + 1, 2, 1, "#b5cbe2"); });
    house(A, cx - 24, y - 15, "#d9644a", "#b0483a", 6); house(A, cx + 22, y - 20, "#5aa5ae", "#3a7f8c", 5); house(A, cx - 1, y - 42, "#e8b84a", "#c08a2c"); }},
  title: "Snowed under", types: ["match", "sort", "order", "number"], fit: fit,
  good: function(X){ return X[0].type !== "number"; },   /* a number is one question: too little for the three hills of round 1 */
  lines: {hello: "“Hi! I’m tiny, but I can hide everything under the snow. When you find an answer, I’ll cover it up.<br><b>Later, I’ll ask you if you still remember it!</b>”", go: "Try me!", next: ["“Phew, my wings are tired! In the next round, I’ll also ask you about answers that are already under the snow.”", "“In the last round, all the cards are under the snow. Think of the answer first, and then you can look at them.”"],
    lose: "“You have no eggs left, so here are three new ones. Warm up a little, and then we’ll try this round again.”", later: "“That’s fine! There will still be plenty of snow when you come back.”", bye: "“I hid my lunch under the snow, and now I can’t find it. You remember everything, so can you help me look?”"},
  make: function(S, B, H){
  var A = H.A, md = H.md, clamp = H.clamp, G = {}, V = {}, ph = "hello", round = 0, Q = [], cur = null, cards = [], res = [], sign = null, bK = null, live = null, mem = [], bury = null, cover = -1, Po = {x: null}, last = null, mood = "rest", moodTo = 0, was = [];
  H.css("shimaenaga", ".adv .adv-l.pzc{animation:none;transition:none;padding:6px 12px 11px;max-width:none;background:#fffefb;color:#2b1a12;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -5px 0 #cbdced,inset 0 0 0 2px #e6eff8}.adv-l.pzc:disabled{cursor:default}.adv .adv-l.pzc.big{font-size:21px}" +
    ".adv .adv-l.pzc.ok{background:#d9f0c4;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -5px 0 #a6d089,inset 0 0 0 2px #eef9e2}.adv .adv-l.pzc.no{background:#f9d0c3;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -5px 0 #e8a390,inset 0 0 0 2px #ffece4}.adv .adv-l.pzc.hd{padding-top:23px}" +
    ".pzc .pzh{position:absolute;left:0;right:0;top:0;height:18px;font-size:13px;line-height:17px;color:#fff;box-shadow:0 2px 0 #3b2419}.pzc.ok .pzh{background:#3c7a30}.pzc.no .pzh{background:#a63c2a}.adv .adv-l.pzq{padding:6px 14px 10px;z-index:1}.adv-l.pzq small{order:-1;font-size:14.5px;line-height:1.25;color:#4a2c18}.adv-bub small.pzs{display:block;margin-top:5px;font-weight:700;font-size:.86em;line-height:1.35}" +
    ".adv .adv-stage .adv-l.pzk{padding:5px 20px 9px;font-size:20px;min-height:48px;z-index:2}@media (prefers-reduced-motion:reduce){.adv-l.pzc{animation:none}}");
  function speech(t){ return "“" + t + "”"; }
  function tell(t){ if (live) live.textContent = t; }
  var box = document.querySelector(".adv"), keys = false; box.addEventListener("keydown", function(){ keys = true; }, true); box.addEventListener("pointerdown", function(){ keys = false; }, true);
  function focus(e){ (keys && e ? e : box).focus({preventScroll: true}); }   /* only somebody who plays with the keyboard gets a frame around a card */

  /* ---------- the plan of the stage. V.br = the top of the branch (-16 = out of the picture), V.sy = the top of the sign, V.gy = where the snow begins, V.by = the feet of the hills ---------- */
  function low(){ return S.floor() - 7; }
  function home(){ var fl = low(), z; cover = S.cover(); V.t = {fl: fl, br: clamp(Math.round(fl * .38), 30, 120), sy: -40}; z = Math.round((fl - V.t.br) * .52); V.t.gy = fl - z; V.t.by = V.t.gy + Math.max(14, Math.round(z * .32)); V.front = z > 50; }
  function snap(){ for (var k in V.t) V[k] = V.t[k]; }
  function slotX(i){ var W = Math.min(S.W, 230), x0 = Math.round((S.W - W) / 2), a = W < 180 ? 31 : 38, b = W < 180 ? W - 31 : W - 34; return x0 + Math.round(a + (b - a) * i / 6); }
  /* before, between and after the rounds the hills stand in the middle */
  function hillX(m){ return Math.round(m.px == null ? slotX(m.slot) : m.px); }
  function hillTo(m){ if (!V.front) return slotX(m.slot); var d = S.W < 180 ? 19 : 23; return S.W / 2 + (mem.indexOf(m) - (mem.length - 1) / 2) * d; }
  function hw(){ return S.W < 180 ? 7 : 9; }
  function edge(d){ var W = Math.min(S.W, 230); return Math.round(S.W / 2 + d * (W / 2 - 13)); }
  function list(){ return ph === "res" ? res : cards; }
  function sizes(){ var px = S.W * S.z, cw = cardW(px, S.z), L = list(), w = 0; sign.el.style.width = "auto"; sign.el.style.maxWidth = cw + 4 + "px"; var rg = document.createRange(), sw = 0; [].forEach.call(sign.el.children, function(e){ rg.selectNodeContents(e); sw = Math.max(sw, rg.getBoundingClientRect().width); }); sign.el.style.width = Math.min(cw + 4, Math.ceil(sw) + 32) + "px"; sign.fit(); L.forEach(function(c){ c.l.el.style.width = "auto"; c.l.el.style.maxWidth = cw + "px"; c.l.fit(); w = Math.max(w, c.l.w); }); w = Math.min(cw, Math.max(w + 2, 150)); L.forEach(function(c){ c.l.el.style.width = w + "px"; c.l.fit(); }); if (bK) bK.fit(); }
  function need(){ return Math.ceil(sign.ah()) + 8 + ZM + list().reduce(function(a, c){ return a + Math.ceil(c.l.ah()) + 5; }, 0); }
  function place(go){ var fl = low(), L = list(), n = L.length, sum = 0, free, br, z, g, y; cover = S.cover(); while (ph !== "res" && cards.length > 3 && need() > fl) drop(); L = list(); n = L.length;
    L.forEach(function(c){ sum += Math.ceil(c.l.ah()) + 3; }); V.sign = need() <= fl; var sh = V.sign ? Math.ceil(sign.ah()) + 3 : 0; free = fl - 5 - sh - sum - ZM - 2 * n; br = free >= 32; if (br) free -= 32; free = Math.max(0, free); z = ZM + Math.round(Math.min(free * .4, 46)); g = 2 + clamp(Math.floor(free * .3 / (n + 1)), 0, 9); free -= z - ZM + (g - 2) * n; var up = Math.round(clamp(free * .45, 0, 26));
    V.t = {fl: fl, br: br ? 27 + up : -16, sy: br ? 36 + up + Math.min(6, up >> 1) : 4 + Math.min(up, 8), gy: fl - z, by: fl - 4 - Math.round((z - ZM) * .3)}; V.front = false; y = V.t.sy + sh; free = fl - z - y - sum - g * n; y += Math.max(0, Math.floor(free / 2)); V.top = y;
    L.forEach(function(c){ var h = Math.ceil(c.l.ah()) + 3; put(c, S.W / 2, y + g + h / 2, go); y += h + g; }); V.bot = y; }
  function lay(){ if (!sign){ home(); snap(); return; } S.small(tiny() || longText(cur.x)); sizes(); place(false); snap(); }
  function put(c, x, y, go, o){ o = o || {}; c.tx = Math.round(x); c.ty = Math.round(y); if (c.m && !go){ c.m.x1 = c.tx; c.m.y1 = c.ty; return; } if (!go || S.rm){ c.x = c.tx; c.y = c.ty; c.s = 1; c.m = null; return; } if (c.x === c.tx && c.y === c.ty && c.s === 1 && !o.d) return; c.m = {x0: c.x, y0: c.y, x1: c.tx, y1: c.ty, s0: c.s, s1: o.s1 == null ? 1 : o.s1, t: S.t + (o.wait || 0), d: o.d || .26, arc: o.arc || 0}; }
  function ease(k){ return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function move(c){ var m = c.m, el = c.l.el; if (m){ var k = clamp((S.t - m.t) / m.d, 0, 1), e = ease(k); c.x = m.x0 + (m.x1 - m.x0) * e; c.y = m.y0 + (m.y1 - m.y0) * e - Math.sin(k * Math.PI) * m.arc; c.s = m.s0 + (m.s1 - m.s0) * e; if (k >= 1) c.m = null; } c.l.at(c.x, c.y); if (c.s !== 1) el.style.transform += " scale(" + c.s.toFixed(3) + ")"; var f = !!c.m || c.s < 1; if (c.fly !== f){ c.fly = f; el.toggleAttribute("data-free", f); } el.style.opacity = c.s < .3 ? clamp((c.s - .12) * 8, 0, 1) : ""; }

  /* ---------- the rounds. mem = the hills: {q, slot, lvl: 1 hill, 2 snowman, 3 with a hat, r: from which round, t: when it was covered} ---------- */
  function fresh(q){ return {q: q}; }
  function back(m){ return {q: m.q, m: m}; }
  /* won = the right cards that were found, for each exercise: they are no wrong cards for a new question, so nobody can win by leaving them out. seen = every card that was shown */
  var won = {}, seen = {}, asked = {}, X = B.exs, keep = null;
  function copy(o){ return JSON.parse(JSON.stringify(o)); }
  function has(o, x, t){ return (o[x.id] || []).indexOf(t) > -1; }
  function put1(o, x, t){ if (!has(o, x, t)) (o[x.id] = o[x.id] || []).push(t); }
  function freeW(q, plan){ return q.rep || q.num ? q.W : q.W.filter(function(w){ return !has(won, q.x, w.t) && !plan.some(function(p){ return p.x === q.x && p.R.t === w.t; }); }); }
  /* one more new question from this exercise, or null */
  function one(x, plan, strict){ var L = quest(x).filter(function(q){ if ((asked[x.id] || []).indexOf(q.ask + q.on) > -1 || plan.some(function(p){ return p.x === x && p.ask === q.ask && p.on === q.on && (!q.two || p.R.t === q.R.t); }) || q.two && has(won, x, q.R.t)) return false; return !strict || freeW(q, plan).length > 1; });
    return mix(L).sort(function(a, b){ function p(q){ return (q.two && has(seen, x, q.R.t) ? 1 : 0) + (q.two && plan.concat(mem.map(function(m){ return m.q; })).some(function(z){ return z.x === x && z.on === q.on; }) ? 2 : 0); } return p(a) - p(b); })[0] || null; }
  /* the exercises of all three rounds are mixed: at most two or three questions from each */
  function fill(r){ var P = [], W = [[0, 1, 0], [1, 2], [2, 0]][r]; W.forEach(function(i){ var o = [i, 2, 1, 0], q = null, k; for (k = 0; !q && k < 4; k++) if (X[o[k]]) q = one(X[o[k]], P, true); if (!q && (!r || !P.length)) for (k = 0; !q && k < 3; k++) if (X[k]) q = one(X[k], P, false); if (q) P.push(q); }); return P; }
  G.start = function(x, r, again){ round = r; settle(); sweep(); bury = null; last = null;
    if (again){ mem = was.map(function(m){ return {q: m.q, slot: m.slot, lvl: m.lvl, r: m.r, t: -9}; }); won = copy(keep.won); seen = copy(keep.seen); asked = copy(keep.asked); } else { was = mem.map(function(m){ return {q: m.q, slot: m.slot, lvl: m.lvl, r: m.r}; }); keep = {won: copy(won), seen: copy(seen), asked: copy(asked)}; }
    var nw = fill(r).map(fresh), old = mix(mem).sort(function(a, b){ return a.lvl - b.lvl || a.r - b.r; }), i;
    if (!r) Q = nw; else { old = old.filter(function(m, j){ return j < 2 || r > 1 && m.lvl < 2; }).slice(0, r > 1 ? 3 : 2).map(back); Q = []; if (r > 1 && old.length > 1) Q.push(old.shift()); for (i = 0; i < 4; i++){ if (nw.length) Q.push(nw.shift()); if (old.length) Q.push(old.shift()); } }
    ask(); };
  function sweep(){ S.clearUI(); cards = []; res = []; sign = bK = live = null; }
  function now(t){ S.ask("<b>" + md(qOf(cur.x)) + "</b><br>" + speech(t)); }
  function drop(){ var c = mix(cards.filter(function(c){ return !c.o.ok; }))[0]; c.l.off(); cards.splice(cards.indexOf(c), 1); }
  /* the wrong cards. A new question: none that was right before. An old one: first those that were right, too. A missed one: first those that were not shown with it */
  function wrongs(q, old, n){ var W = mix(q.W); if (q.num){ var lo = W.filter(function(w){ return w.k < q.R.k; }), hi = W.filter(function(w){ return w.k > q.R.k; }), one2 = lo.length > 1 ? lo : hi.length > 1 ? hi : null; if (one2 && !(lo.length && hi.length && Math.random() < .42)) return one2.slice(0, 2); return lo.length && hi.length ? [lo[0], hi[0]] : W.slice(0, 2); }   /* the right number is the lowest, the middle or the highest about equally often */
    if (old) W.sort(function(a, b){ return (has(won, q.x, b.t) ? 1 : 0) - (has(won, q.x, a.t) ? 1 : 0); }); else { var F = freeW(q, []); if (F.length > 1) W = W.filter(function(w){ return F.indexOf(w) > -1; }); } return W.sort(function(a, b){ return old ? 0 : a.n - b.n; }).slice(0, n); }
  function ask(){ var it = Q[0], q = it.q; sweep(); cur = {x: q.x, q: q, m: it.m, it: it}; S.small(tiny() || longText(q.x)); live = document.createElement("div"); live.className = "sr-only"; live.setAttribute("role", "status"); document.querySelector(".adv-ui").appendChild(live);
    var think = round === 2; now(think ? it.m ? "What was under this hill? Think of the answer first!" : "This question is new. Think of the answer first!" : it.m ? "You’ve had this one before. Do you still know it?" : "Find the right card!");
    sign = S.lab("<span>" + (q.on ? md(q.on) : q.ask) + "</span>" + (q.on ? "<small>" + q.ask + "</small>" : ""), "wood pzq");
    var W = wrongs(q, it.m, think ? 3 : 2), O = [{t: q.R.t, why: q.R.why, k: q.R.k, ok: true}].concat(W.map(function(w){ w.n++; return {t: w.t, why: w.why, k: w.k}; })), big = S.W * S.z > 350 && !tiny() && O.every(function(o){ return PK.len(o.t) < 21; });
    O = q.ord ? O.sort(function(a, b){ return a.k - b.k; }) : mix(O); cards = O.map(function(o){ var c = {o: o, x: 0, y: 0, s: 1}; c.big = big; c.l = S.lab(H.word(o.t), "pzc" + (big ? " big" : ""), function(){ if (ph === "pick") choose(c); }); return c; });
    O.forEach(function(o){ put1(seen, q.x, o.t); }); (asked[q.x.id] = asked[q.x.id] || []).push(q.ask + q.on);
    ph = "deal"; S.busy = true; if (think) cards.forEach(function(c){ c.l.el.style.visibility = "hidden"; c.l.el.disabled = true; });
    if (think) bK = S.lab("<span>I know it!</span>", "go pzk", function(){ if (ph === "think") open(); });
    sizes(); place(false); if (!S.rm) V.sy = -sign.ah() - 6; if (it.m) it.m.shake = S.t;
    snd.chirp(); tell(q.ask + (q.on ? " " + sign.el.querySelector("span").textContent : ""));
    if (think){ S.after(.3, function(){ ph = "think"; S.busy = false; focus(bK.el); }); return; }
    cards.forEach(function(c, i){ rise(c, .1 + i * .1); }); S.after(.36 + cards.length * .1, ready); }
  function rise(c, wait){ if (S.rm) return; var x = c.tx, y = c.ty; c.x = x; c.y = V.t.gy + 6; c.s = .12; put(c, x, y, true, {d: .32, wait: wait, arc: 8}); S.after(wait, function(){ snd.deal(cards.indexOf(c)); }); }
  function ready(){ ph = "pick"; S.busy = false; focus(cards[0].l.el); }
  /* round 3: Powder blows the snow away, and the cards are there */
  function open(){ ph = "deal"; S.busy = true; snd.blow(); bK.off(); bK = null; now(cur.m ? "Which one was it?" : "Which one is right?"); for (var i = 0; i < 6; i++) S.burst(S.W / 2 + (i % 3 - 1) * 46, V.gy - (i < 3 ? 50 : 18), ["#ffffff", "#d3e2f1", "#bdd1e7"], 9); cards.forEach(function(c){ c.l.el.style.visibility = ""; c.l.el.disabled = false; }); sizes(); place(false); S.after(.22, ready); }
  function strip(c, t){ var b = document.createElement("b"); b.className = "pzh"; b.textContent = t; c.l.el.appendChild(b); }
  function dress(c, k, t){ c.l.el.className = "adv-l pzc " + (c.big ? "big " : "") + k + (t ? " hd" : ""); c.l.el.disabled = true; if (t) strip(c, t); }
  function choose(c){ var ok = !!c.o.ok, R = cards.filter(function(q){ return q.o.ok; })[0], q = cur.q, x = cur.x, m = cur.m; S.busy = true; ph = "res"; cards.forEach(function(z){ if (z !== c && z !== R) z.l.off(); }); res = cards.filter(function(z){ return z === c || z === R; }); cards = [];
    Q.shift(); put1(won, x, q.R.t); var html, end = false, rs = S.res(), had = rs.missed.slice();
    if (ok){ dress(R, "ok"); V.glad = S.t + 1.6; mood = "happy"; moodTo = S.t + 1; H.snd.good(Math.min(6, mem.length)); S.burst(S.W / 2, c.y - 6, ["#ffd65c", "#ffffff", "#86c072"], 14); end = !Q.length;
      if (m) m.up = true; else { m = {q: q, slot: freeSlot(), lvl: 0, r: round, t: -9}; mem.push(m); }
      html = "<b>" + (cur.m ? ["You still know it!", "It was still there!", "You found it again!"][Math.floor(Math.random() * 3)] : "Yes!") + "</b> " + md(q.R.why || "") + (end && x.why && x.type !== "number" ? " " + md(x.why) : "");
      last = {c: R, m: m}; tell(cur.m ? "Right. The hill becomes a snowman." : "Right. This answer goes under the snow.");
      if (end){ B.clear(html); if (!S.rm) S.after(1.5, function(){ if (last) cover1(); }); } else S.say(html + again(x), "yay", "shimaenaga", "Next", function(){ if (cover1()) S.after(.62, ask); else ask(); }); }
    else { dress(c, "no", "Your card"); dress(R, "ok", "The right card"); V.sad = S.t + 1.6; mood = "oops"; moodTo = S.t + 1; c.l.shake();
      /* it comes back after another question; if there is none, a hill asks in between */
      if (Q.length) Q.splice(1, 0, cur.it); else { var o = mix(mem.filter(function(z){ return z !== m; })).sort(function(a, b){ return a.lvl - b.lvl; })[0]; if (o) Q.push(back(o)); Q.push(cur.it); }
      if (B.miss("**Not this one.** " + (c.o.why || ""))) S.say("<b>Not this one.</b> " + md(c.o.why || "") + '<span class="pzr"><br>' + speech("I’ll ask you again a little later.") + "</span>" + again(x), "oops", "shimaenaga", "Go on", ask);
      rs.missed.length = 0; had.concat([x.id]).forEach(function(d){ if (rs.missed.indexOf(d) < 0) rs.missed.push(d); }); }   /* the exercise that was really missed */
    trim(); sizes(); place(true); if (!V.sign && B.phase === "play" && !document.querySelector(".adv-bub .pzs")){ var bt = document.querySelector(".adv-bub .adv-next"), pr = document.querySelector(".adv-bub .pzr"), sm = document.createElement("small"); if (pr) pr.remove(); sm.className = "pzs"; sm.innerHTML = q.ask + (q.on ? "<br>" + md(q.on) : ""); if (bt) bt.parentNode.insertBefore(sm, bt); place(true); } }
  function again(x){ return '<small class="pzs">' + md(qOf(x)) + "</small>"; }
  /* a long text on a small screen: the sign on the stage still has the question, so the small line may go */
  function trim(){ var b = document.querySelector(".adv-bub"), s = b && b.querySelector(".pzs"); if (s && (b.offsetHeight > (root.innerHeight || 780) * .42)) s.remove(); }
  function freeSlot(){ for (var i = 0; i < 7; i++) if (!mem.some(function(m){ return m.slot === i; })) return i; return 6; }
  /* the card flies to its place, and Powder covers it. A hill that gave its answer back becomes a snowman */
  function cover1(){ var c = last && last.c, m = last && last.m; if (!m) return false; last = null; if (S.rm){ grow(m, -9); return false; } if (sign) sign.off(); sign = null; S.busy = true; ph = "bury"; var up = m.lvl > 0; m.up = false; bury = {c: c, m: m, t: S.t, up: up}; put(c, hillX(m), V.by - 5, true, {d: .36, s1: .12, arc: 14}); H.snd.hop();
    S.after(.34, function(){ c.l.off(); if (bury && bury.c === c) bury.c = null; grow(m, S.t); if (up){ snd.man(); S.burst(hillX(m), V.by - 10, ["#ffffff", "#bdd1e7", "#ffd65c"], 16); } });
    if (!up) [0, 1, 2].forEach(function(i){ S.after(.38 + i * .24, function(){ snd.snow(i); S.burst(hillX(m), V.by - 12, ["#ffffff", "#bdd1e7", "#d3e2f1"], 7); }); });
    S.after(1.25, function(){ if (bury && bury.m === m) bury = null; }); if (B.phase !== "play") S.after(.36, function(){ res = []; ph = "rest"; home(); }); else { res = [c]; } return true; }
  function grow(m, t){ m.lvl = Math.min(3, m.lvl + 1); m.t = t; }
  function settle(){ if (last) grow(last.m, -9); last = null; }

  /* ---------- the picture ---------- */
  function sky(){ var W = S.W, h = S.H, C = ["#a5d3f0", "#b4dbf3", "#c4e3f5", "#d5ebf7", "#e6f1f9", "#f3f3f8"]; C.forEach(function(c, i){ A.box(0, Math.round(h * .85 / 6 * i), W, Math.ceil(h / 6) + 2, c); }); H.P.cloud(10, 34); H.P.cloud(W * .5, 20); if (h > 240) H.P.cloud(W * .28, 70); }
  var BH = 130;
  function far(){ var W = S.W, y = BH, k; [[W * .16, 58, 3], [W * .86, 66, 7], [W * .5, 92, 5]].forEach(function(m){ for (var j = 0; j < m[1]; j++){ var w = (m[1] - j) * .95, l = Math.round(w + hash(j, m[2]) * 2), r = Math.round(w + hash(m[2], j) * 2), X = Math.round(m[0]), Y = y - j; A.box(X - l, Y, l + r, 1, "#a8bcd6"); for (var a = -l; a < r; a++){ var cap = j > m[1] * .5 + hash(a >> 1, m[1]) * 9 - 3, lit = a < Math.sin(j * .4 + m[1]) * 3 - (m[1] - j) * .05; if (cap || lit) A.box(X + a, Y, 1, 1, cap ? lit ? "#ffffff" : "#d6e4f2" : "#bccce2"); } } });
    for (k = 0; k < W + 14; k += 13) pine(A, k + hash(k, 2) * 5, y + 2 - hash(k, 4) * 4, k, true); }
  function ground(){ var W = S.W, h = S.H + 40, x, i; for (x = 0; x < W; x++){ var d = Math.round(Math.sin(x * .045 + 1) * 2 + Math.sin(x * .11) * 1.2); A.box(x, 6 + d, 1, h, "#f3f8fd"); A.box(x, 6 + d, 1, 1, "#ffffff"); }
    for (i = 0; i < W * h / 170; i++){ x = hash(i, 41) * W | 0; var y = 13 + hash(i, 42) * h | 0; A.box(x, y, 3 + i % 3, 1, "#dbe7f4"); if (i % 3 === 0) A.box(x + 1, y - 1, 2, 1, "#ffffff"); } }
  function treeR(){ var W = S.W, h = S.H + 160, x = W - 12, y; for (y = 0; y < h; y++){ var w = Math.round(Math.sin(y * .06) * .8); A.box(x - 1 + w, y, 14, 1, K); A.box(x + w, y, 13, 1, "#8c5c3e"); A.box(x + 1 + w, y, 2, 1, "#a87650"); A.box(x + 9 + w, y, 4, 1, "#74492f"); if (y % 23 < 9) A.box(x + 5 + w, y, 1, 1, "#6b4430"); if ((y + 11) % 31 < 7) A.box(x + 7 + w, y, 1, 1, "#a87650"); } }
  /* the branch, 34 px above its top line: the crown of snow, the limb, the birdhouse */
  var BT = 92;
  function limb(x){ return Math.round(Math.sin(x * .05) * 1.4); }
  function branch(){ var W = S.W, x, y = BT, i; crown(A, [[W - 26, y - 62, 18, 13], [W + 2, y - 50, 20, 14], [W - 8, y - 74, 20, 13], [W - 48, y - 72, 14, 9]]); for (x = 9; x < W - 10; x++){ var th = 3 + Math.round((x - 9) / W * 5), d = limb(x); A.box(x, y + d, 1, th + 3, K); A.box(x, y + d + 2, 1, th, x * 7 % 19 < 6 ? "#a87650" : "#8c5c3e"); A.box(x, y + d + 1 + th, 1, 1, "#6b4430"); }
    for (x = 7; x < W - 10; x++){ d = limb(x); i = 3 + Math.round(Math.sin(x * .31) * .8 + hash(x >> 2, 3)); A.box(x, y + d - 1, 1, 1, K); A.box(x, y + d, 1, i, "#ffffff"); A.box(x, y + d + i - 1, 1, 1, "#cfdff0"); } A.box(6, y + limb(7), 1, 4, K); A.box(7, y + limb(7) + 4, 3, 1, K);
    for (i = 0; i < 7; i++){ x = Math.round(20 + i * (W - 50) / 6.5); var l = 3 + i * 5 % 4, t = y + limb(x) + 5 + Math.round((x - 9) / W * 5); A.box(x, t, 2, l - 1, "#d9ecf9"); A.box(x, t + l - 1, 1, 2, "#a9cbe6"); }
    house(A, W - 34, y + limb(W - 34), "#d9644a", "#b0483a"); }
  /* round 3: a big drift on the snow, and corners of the cards look out of it */
  function dTop(){ return Math.max(V.top, V.gy + 5 - (S.W < 180 ? 62 : 74)); }
  function drift(){ var y1 = Math.round(V.gy) + 5, y0 = Math.round(dTop()) + 6, w = Math.min(S.W - 22, 172), x = Math.round(S.W / 2 - w / 2), h = y1 - y0, i, t, a, L = []; oval(A, S.W / 2, y1, w / 2 + 5, 3, "#c6d6e8");
    for (i = 0; i < w; i++){ var u = i / (w - 1) * 2 - 1; L.push(Math.min(y1 - 3, Math.round(y0 + Math.pow(Math.abs(u), 3) * (h - 4) + Math.sin(i * .13) * 1.6 + Math.sin(i * .06 + 1) * 1.6))); }
    [.24, .53, .79].forEach(function(q){ i = Math.round(w * q); t = L[i]; A.ob(x + i - 9, t - 6, 18, 16, "#fffefb"); A.box(x + i - 6, t - 4, 12, 1, "#9db4cc"); A.box(x + i - 6, t - 2, 8, 1, "#9db4cc"); });
    for (i = 0; i < w; i++) A.box(x + i, L[i] - 1, 1, y1 - L[i] + 2, K); A.box(x - 1, L[0], 1, y1 - L[0], K); A.box(x + w, L[w - 1], 1, y1 - L[w - 1], K);
    for (i = 0; i < w; i++){ t = Math.max(L[i], i ? L[i - 1] - 1 : 0, i < w - 1 ? L[i + 1] - 1 : 0); A.box(x + i, t, 1, y1 - t, "#ffffff"); a = Math.max(t + 1, y1 - 5 - Math.round(Math.sin(i * .17) * 1.5)); A.box(x + i, a, 1, y1 - a, "#d3e2f1"); if (i > w * .62){ a = t + Math.max(1, Math.round(Math.pow((w - i) / (w * .38), 1.4) * h)); if (a < y1) A.box(x + i, a, 1, y1 - a, "#d3e2f1"); } }
    for (i = 0; i < 16; i++){ var X = Math.round(w * (.12 + hash(i, 5) * .62)), Y = L[X] + 7 + Math.round(hash(i, 6) * (y1 - L[X] - 18)); if (Y < y1 - 7) A.box(x + X, Y, 4, 1, "#dfeaf6"); } }
  function flakes(){ for (var i = 0; i < S.W * S.H / 2100; i++){ var y = (hash(i, 3) * (S.H + 12) + (S.rm ? 0 : S.t * (8 + i % 5 * 3))) % (S.H + 12) - 6, x = (hash(i, 8) * S.W + (S.rm ? 0 : Math.sin(S.t * .7 + i) * 6) + S.W) % S.W, s = i % 3 ? 1 : 2; A.box(x, y, s, s, "#ffffff"); if (y > V.gy) A.box(x, y + s, s, 1, "#cfdeee"); } }
  function cap(){ var w = Math.round(sign.aw() / 2) - 1, cx = Math.round(S.W / 2), y = Math.round(V.sy), i, d; for (i = -w; i <= w; i++){ d = Math.round(1.6 + Math.sin(i * .23) * .9 + hash(i >> 2, 9) * .6) * (Math.abs(i) > w - 2 ? .5 : 1); A.box(cx + i, y - d - 1, 1, 1, K); A.box(cx + i, y - d, 1, d + 1, "#ffffff"); } }

  G.step = function(dt){ if (!V.t) return; if (S.over && ph !== "end"){ settle(); sweep(); ph = "end"; bury = null; home(); S.burst(S.W / 2, V.t.gy, ["#ffd65c", "#f6968c", "#8fc4e8", "#86c072"], 26); }
    if (Math.abs(S.cover() - cover) > .1){ if (!sign) home(); else if (ph !== "deal") place(true); else place(false); }
    var k = S.rm ? 1 : 1 - Math.exp(-dt * 10); mem.forEach(function(m){ var to = hillTo(m); m.px = m.px == null || !m.lvl ? to : m.px + (to - m.px) * k; }); for (var q in V.t){ V[q] += (V.t[q] - V[q]) * k; if (Math.abs(V.t[q] - V[q]) < .4) V[q] = V.t[q]; }
    var p = spot(); if (Po.x == null || S.rm){ Po.x = p.x; Po.y = p.y; } var dx = p.x - Po.x, dy = p.y - Po.y; Po.fly = Math.abs(dx) + Math.abs(dy) > 5; if (Math.abs(dx) > 2) Po.flip = dx < 0; else if (!Po.fly) Po.flip = p.flip; k = 1 - Math.exp(-dt * (p.f || 8)); Po.x += dx * k; Po.y += dy * k; };
  function high(m){ return m.lvl > 2 ? 26 : m.lvl > 1 ? 20 : 11; }
  /* where Powder wants to be */
  function spot(){ if (ph === "end") return {x: S.W / 2 + 16, y: V.fl - 9, flip: true}; if (bury) return {x: hillX(bury.m), y: V.by - 15 - (bury.up ? 9 : 0) - (S.rm ? 0 : Math.abs(Math.sin((S.t - bury.t) * 13)) * 7), f: 14, flip: true};
    if (cur && cur.m && sign && (ph === "deal" || ph === "think" || ph === "pick") && V.t.by - high(cur.m) - 21 > V.bot) return {x: hillX(cur.m), y: V.by - high(cur.m) + 1, flip: true}; if (V.t.br > 0) return {x: Math.round(S.W * .3), y: V.br + 1 + limb(Math.round(S.W * .3)), flip: false}; return {x: edge(1), y: V.by + 1, flip: true}; }
  /* a card that looks out of a hill */
  function peek(x, y){ A.ob(x - 5, y - 9, 11, 12, "#fffefb"); A.box(x - 3, y - 7, 7, 1, "#9db4cc"); A.box(x - 3, y - 5, 5, 1, "#9db4cc"); }
  function flagQ(x, y, n){ x = Math.round(x); A.box(x, y - n, 1, n, K); y -= n; A.ob(x - 3, y - 8, 7, 8, "#ffd65c"); A.box(x - 1, y - 7, 3, 1, K); A.box(x + 1, y - 6, 1, 2, K); A.box(x, y - 4, 1, 1, K); A.box(x, y - 2, 1, 1, K); }
  G.draw = function(g){ if (V.gy == null){ home(); snap(); } var W = S.W, cx = Math.round(W / 2), gy = Math.round(V.gy), br = Math.round(V.br), by = Math.round(V.by), fl = Math.round(V.fl), up = br > -14, x, y;
    g.drawImage(A.still(S, "pzsky", sky), 0, 0); g.drawImage(A.still(S, "pzfar", far, W, BH + 6), 0, gy - BH + 4); A.use(g);
    if (up || !sign) g.drawImage(A.still(S, "pztree", treeR, W, S.H + 160), 0, gy + 12 - S.H - 160 + 40); g.drawImage(A.still(S, "pzgr", ground, W, S.H + 46), 0, gy - 6); A.use(g);
    if (up || !sign){ oval(A, W - 6, gy + 6, 14, 4, "#f3f8fd"); }
    if (V.front){ pine(A, 13, gy + 9, 0); pine(A, 33, gy + 5, 2); }
    if (up){ g.drawImage(A.still(S, "pzbr", branch, W, 120), 0, br - BT); A.use(g); if (!sign && ph !== "bury" && V.gy - V.br > 40) feeder(A, Math.round(W * .52), br + limb(Math.round(W * .52)) + 7, S.rm ? 0 : Math.sin(S.t * 1.2) * 1.2); }
    if (bK) { drift(); bK.at(cx, (dTop() + 9 + V.gy + 3) / 2); }
    if (ph === "hello"){ var hy = Math.round((by + fl) / 2) - 4; [[-1, 42], [1, 34]].forEach(function(q, i){ var X = cx + q[0] * q[1]; peek(X, hy - 9 + i * 3); hill(A, X, hy + i * 3, 12, 11, i); }); man(A, edge(1) - 4, hy - 7, 0, true); }
    /* the hills */
    mem.forEach(function(m){ var x = hillX(m), y = by + (m.slot % 2 ? 2 : 0), k = S.rm ? 1 : clamp((S.t - m.t) / .72, 0, 1), sh = !S.rm && m.shake && S.t - m.shake < .7 ? Math.round(Math.sin((S.t - m.shake) * 38) * 1.4) : 0; if (!m.lvl) return; if (m.lvl === 1){ if (k < .75) small(A, x, y); hill(A, x, y, k < 1 ? hw() - 2 + Math.floor(k * 3) : hw(), 11 * Math.ceil(k * 3) / 3 * (k ? 1 : 0), m.slot); if (sh) hill(A, x + sh, y, hw(), 11, m.slot); } else man(A, x + sh, y - Math.round(Math.sin(clamp((S.t - m.t) / .35, 0, 1) * Math.PI) * 6), m.slot, m.lvl > 2); });
    if (cur && cur.m && sign && ph !== "res" && Po.y > V.br + 4 && spot().x !== hillX(cur.m)) flagQ(hillX(cur.m), by - high(cur.m) + 3, clamp(Math.floor(by - high(cur.m) + 3 - V.bot - 11), 1, 10));
    if (sign){ sign.el.style.visibility = V.sign ? "" : "hidden"; var sh = sign.ah(); sign.at(cx, V.sy + sh / 2 + 1); if (V.sign){ [-1, 1].forEach(function(s){ var X = cx + s * Math.round(sign.aw() / 2 - 12), t = up ? br + limb(X) + 7 : -2; A.box(X - 1, t, 3, V.sy - t, K); A.box(X, t, 1, V.sy - t, "#dcae7c"); }); cap(); } }
    var end = ph === "end", chx = end ? cx - 16 : V.front ? cx : edge(-1), chy = end || V.front ? fl - 8 : by + 1; S.chick(end || V.glad > S.t && ph !== "pick" ? "cheer" : V.sad > S.t && ph === "res" ? "sad" : "rest", chx, chy); A.use(g);
    var m = moodTo > S.t && ph === "res" ? mood : bury || Po.fly ? "move" : B.mood(); x = Math.round(Po.x); y = Math.round(Po.y); S.critter("shimaenaga", m, x, y, {flip: m === "move" ? Po.flip : !Po.flip, shadow: !Po.fly && !bury && (end || V.t.br < 0) ? undefined : false, fx: ph === "hello" || end || m !== "move"}); A.use(g);
    flakes();
    cards.concat(res).forEach(function(c){ move(c); if (c.s > .9 && c.l.el.isConnected && c.l.el.style.visibility !== "hidden"){ var w = c.l.aw(), h = c.l.ah(); A.box(c.x - w / 2 + 1, c.y + h / 2 + 1, w + 1, 3, "rgba(70,96,130,.35)"); } }); };
  G.lay = lay;
  G.next = function(){ if (S.busy) return null; if (ph === "think") return bK.el; return ph === "pick" ? cards.filter(function(c){ return c.o.ok; })[0].l.el : null; };
  G.wrong = function(){ if (S.busy) return null; if (ph === "think") return bK.el; return ph === "pick" ? cards.filter(function(c){ return !c.o.ok; })[0].l.el : null; };
  G.peek = function(){ return {ph: ph, Q: Q, mem: mem, V: V, cards: cards, cur: cur}; };
  return G; }});
root.AdvBoss.DEF.shimaenaga.quest = quest;
})(window);
