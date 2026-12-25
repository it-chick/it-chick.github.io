/* The boss of Visual Design (Dec 2026): Inky the black and white cat in the poster studio, "Paws on the poster" (match, sort).
   Inky walks along the easel, and the poster loses its colors. A note lies on the table: tap the card that belongs to it, and one area gets its color back.
   Every card stays on the table for the whole round, so nothing can be solved by what is left over. match: note = one side of a pair, cards = the other sides. sort: note = a thing, cards = the groups.
   Round 1: like this. Round 2: he lies down on one of the cards; tap him, and he moves to another one.
   Round 3: at the end he walks over it again: two areas go out, and those questions come back the other way around.
   A mistake: he looks you in the eyes and pushes a paint pot off the shelf (three pots = three eggs). The question comes back later, never alone: then another one comes first.
   The colors of the poster say nothing about the answers: an area that waits is gray. */
(function(root){
"use strict";
var K = "#3b2419";
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var song = {
  meow: function(){ T(520, 0, .12, "triangle", .16, 780); T(780, .11, .26, "triangle", .16, 430); T(1040, .02, .3, "sine", .04, 900); },
  mrrp: function(){ for (var i = 0; i < 4; i++) T(300 + i * 45, i * .035, .04, "triangle", .16, 340 + i * 50); T(480, .14, .1, "triangle", .15, 640); },
  purr: function(){ for (var i = 0; i < 12; i++) T(i % 6 < 3 ? 62 : 54, i * .045, .035, "triangle", .3, 50); },
  pad: function(i){ N(0, .04, .16, 900 + i % 2 * 300); T(260 - i * 12, 0, .05, "triangle", .1, 180); },
  fade: function(){ T(500, 0, .22, "sine", .09, 260); N(0, .14, .06, 3000); },
  fling: function(){ N(0, .18, .16, 3200); T(420, 0, .2, "sine", .1, 900); },
  paint: function(k){ N(0, .16, .3, 1500); T([523, 659, 784, 880, 1047, 1319][Math.min(k, 5)], .05, .3, "triangle", .2); T(1568, .12, .3, "sine", .06); },
  scrape: function(){ N(0, .3, .13, 2400); T(170, 0, .28, "sawtooth", .03, 190); },
  splat: function(){ N(0, .22, .6, 1100); T(210, 0, .16, "triangle", .5, 60); N(.09, .16, .2, 3600); T(900, .03, .07, "sine", .07, 400); }
};

/* ---------- the three posters, made of flat areas ----------
   at(x, y) with x 0..100 and y 0..75 gives [area, shade]: shade 1 lighter, 2 darker. Area 9 = a dark line that is always there (eyes). */
function el(x, y, cx, cy, rx, ry){ var a = (x - cx) / rx, b = (y - cy) / ry; return a * a + b * b < 1; }
var ART = [
  /* hills, a lake and a big sun */
  {c: [["#fbdca6", "#fdebc8", "#f3c888"], ["#e8553c", "#f4806a", "#c93f2c"], ["#8a66b0", "#f6eef8", "#6f4e94"], ["#3f8fcb", "#a8dcf2", "#2f74ab"], ["#2f9a86", "#58b8a2", "#217a6a"], ["#f0b030", "#ffd368", "#d18f1c"]],
    at: function(x, y){ var a = 40 + .0072 * x * x, b = 43 + .0075 * (100 - x) * (100 - x); if (y > b) return [5, (y - b) % 11 < 1.6 && y - b > 6 ? 2 : 0]; if (y > a) return [4, (y - a) % 11 < 1.6 && y - a > 6 ? 2 : 0]; if (y > 47) return [3, Math.abs(x - 60) < (y - 45) * .7 && Math.floor(y / 2.4) % 2 ? 1 : 0];
      var m = 13 + Math.abs(x - 36) * 1.02; if (y > m) return [2, y < 23 + Math.sin(x * .9) * 2.4 ? 1 : x > 36 + (y - 13) * .2 ? 2 : 0]; if (el(x, y, 68, 25, 15, 15)) return [1, 0]; return [0, el(x, y, 68, 25, 22, 22) ? 1 : 0]; }},
  /* a chick with a painter's cap */
  {c: [["#7cc8e4", "#a4dcf0", "#5cb0d0"], ["#ee8a78", "#f8ab9c", "#d86e5c"], ["#ffd65c", "#ffeb9c", "#eebc3c"], ["#f4a832", "#ffc460", "#d88a1c"], ["#e4602c", "#f58450", "#c04818"], ["#6f56b4", "#9a82d8", "#573f98"]],
    at: function(x, y){ if (el(x, y, 43.5, 31, 2.3, 2.8) || el(x, y, 58.5, 31, 2.3, 2.8)) return [9, 0]; if (el(x, y, 45, 17, 19, 6.8) || Math.abs(x - 47) < 1.8 && y > 6 && y < 12) return [5, el(x, y, 39, 14.6, 8, 2) ? 1 : 0]; if (Math.abs(y - 36) + Math.abs(x - 51) * .72 < 4.4) return [4, y < 35 ? 1 : 0]; if ((Math.abs(x - 43) < 2 && y > 60 || Math.abs(x - 59) < 2 && y > 60 || (Math.abs(x - 42) < 5 || Math.abs(x - 60) < 5) && y > 67) && y < 70.5) return [4, 0];
      if (el(x, y, 33, 50, 9, 8) && x + y * .35 < 58 || el(x, y, 69, 50, 9, 8) && x - y * .35 > 44) return [3, 0]; if (el(x, y, 51, 30, 17.5, 16) || el(x, y, 51, 49, 22, 16)) return [2, el(x, y, 51, 53, 13, 10) ? 1 : 0]; if (y > 60) return [1, el(x, y, 51, 68.5, 24, 3) ? 2 : 0]; var g = Math.floor((Math.atan2(y - 40, x - 51) / 6.2832 + 1) * 16) % 2; return [0, g ? 1 : 0]; }},
  /* a cup of something warm */
  {c: [["#2f8f8c", "#48a8a2", "#237472"], ["#f0b43c", "#fccc6c", "#d6961e"], ["#a8d8f0", "#d4eefa", "#80bcdc"], ["#e4503c", "#f07c68", "#c23a2a"], ["#6e4028", "#935c3c", "#54301c"], ["#ffeedd", "#ffffff", "#f0d4bc"]],
    at: function(x, y){ var w = 24 - (y - 30) * (y - 30) * .012, s = Math.sin(y * .36) * 2.4; if (y > 6 && y < 23 && (Math.abs(x - 40 - s) < 1.9 || Math.abs(x - 57 - s) < 1.9)) return [5, 0]; if (el(x, y, 48, 31, 20.5, 3.4)) return [4, el(x, y, 42, 30.4, 9, 1.2) ? 1 : 0]; if (el(x, y, 48, 31, 24, 5.2)) return [3, 1];
      var hx = (x - 48) / 7.5, hy = (47 - y) / 7.5, h = hx * hx + hy * hy - 1; if (h * h * h - hx * hx * hy * hy * hy < 0) return [5, 0]; if (y > 30 && y < 61 && Math.abs(x - 48) < w) return [3, x > 48 + w * .62 ? 2 : 0]; if (el(x, y, 73, 42, 10.5, 9.5) && !el(x, y, 73, 42, 5.5, 5)) return [3, 0]; if (el(x, y, 48, 62.5, 35, 6.4)) return [2, el(x, y, 48, 60.6, 24, 3.4) ? 2 : 0]; if (y > 55) return [1, Math.floor((x + y) / 9) % 2 ? 1 : 0]; var i = Math.floor(x / 12.5), j = Math.floor(y / 11); return [0, (i + j) % 2 && el(x, y, i * 12.5 + 6.2, j * 11 + 5.5, 2.4, 2.4) ? 1 : 0]; }}
];
function rgb(h){ return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
function fadeOf(c){ var l = 206 + (c[0] * .3 + c[1] * .59 + c[2] * .11 - 150) * .34; return [l, l - 1, l - 5]; }
ART.forEach(function(p){ p.k = p.c.map(function(L){ return L.map(rgb); }); p.f = p.k.map(function(L){ return L.map(fadeOf); }); });
var MAPS = {}, mapN = 0;
/* the picture in this size: area, shade and lines of every pixel, and the middle of every area */
function mapOf(k, w, h){ var id = k + "/" + w + "x" + h, m = MAPS[id], x, y, i, q; if (m) return m; if (mapN++ > 60){ MAPS = {}; mapN = 0; } m = MAPS[id] = {w: w, h: h, a: new Uint8Array(w * h), s: new Uint8Array(w * h), l: new Uint8Array(w * h), mid: []}; var sum = [];
  for (y = 0; y < h; y++) for (x = 0; x < w; x++){ q = ART[k].at((x + .5) * 100 / w, (y + .5) * 75 / h); i = y * w + x; m.a[i] = q[0]; m.s[i] = q[1]; }
  for (y = 0; y < h; y++) for (x = 0; x < w; x++){ i = y * w + x; var a = m.a[i]; if (a === 9) continue; if (x + 1 < w && m.a[i + 1] < a || y + 1 < h && m.a[i + w] < a || x && m.a[i - 1] < a || y && m.a[i - w] < a) m.l[i] = 1; else { q = sum[a] = sum[a] || [0, 0, 0]; q[0] += x; q[1] += y; q[2]++; } }
  for (i = 0; i < 6; i++){ q = sum[i] || [w / 2, h / 2, 1]; var cx = q[0] / q[2], cy = q[1] / q[2], best = 1e9, M = [Math.round(cx), Math.round(cy)]; for (y = 3; y < h - 3; y++) for (x = 3; x < w - 3; x++) if (m.a[y * w + x] === i && !m.l[y * w + x]){ var ok = m.a[y * w + x - 3] === i && m.a[y * w + x + 3] === i && m.a[(y - 2) * w + x] === i && m.a[(y + 2) * w + x] === i, d = (x - cx) * (x - cx) + (y - cy) * (y - cy) + (ok ? 0 : 4000); if (d < best){ best = d; M = [x, y]; } } m.mid[i] = M; }
  return m; }

/* small pixel letters for the signs */
var F = {A: ".#.#.#####.##.#", E: "####..##.#..###", S: ".###...#...###.", L: "#..#..#..#..###", O: "####.##.##.####", N: "#..###.##.###..##..#", K: "#.##.###.#.##.#", W: "#...##...##.#.##.#.#.#.#.", D: "##.#.##.##.###.", I: "###.#..#..#.###", T: "###.#..#..#..#.", U: "#.##.##.##.####", G: ".####...#.###..#.###", Y: "#.##.#.#..#..#.", R: "##.#.###.#.##.#", H: "#.##.#####.##.#", "'": "##..."};
function wid(c){ return c === " " ? 2 : F[c].length / 5; }
function wide(t){ var w = -1, i; for (i = 0; i < t.length; i++) w += wid(t[i]) + 1; return w; }
function write(A, t, x, y, c){ x = Math.round(x); for (var i = 0; i < t.length; i++){ var w = wid(t[i]), G = F[t[i]]; if (G) for (var j = 0; j < G.length; j++) if (G[j] === "#") A.box(x + j % w, y + (j / w | 0), 1, 1, c); x += w + 1; } }

/* how high a text gets, in px (a little more than it really is) */
function guess(P, t, w, sm){ return Math.max(44, P.lines(t, (w - 24) * (sm ? .128 : .11)) * (sm ? 20 : 24) + 13); }
function cardsHigh(P, L, w, sm){ var one = P.sum(L.map(function(t){ return guess(P, t, w, sm) + 10; })), two = Math.ceil(L.length / 2) * (Math.max.apply(null, L.map(function(t){ return guess(P, t, w / 2 - 6, sm); })) + 10); return Math.min(one, two); }
function longestOf(L, n){ return L.slice().sort(function(a, b){ return b.length - a.length; }).slice(0, n); }

root.AdvBoss.add("cat2", {
  /* on the map: the little poster studio in the book town */
  land: {h: 74, draw: function(A, CP, cx, y){ var i, j, q; CP.shadow(cx, y, 42, 4); A.ob(cx - 36, y - 38, 66, 38, "#f1e2c8"); for (j = 0; j < 38; j += 5) for (i = (j / 5 % 2) * 5; i < 66; i += 10) A.box(cx - 36 + i, y - 38 + j, Math.min(6, 66 - i), 1, "#e0cca8");
      /* the slanted roof with its window to the sky */
      for (i = 0; i < 20; i++){ q = Math.round(i * .5); A.box(cx - 41 + q - 1, y - 39 - i - 1, 76 - q * 2 + 2, 2, K); } for (i = 0; i < 20; i++){ q = Math.round(i * .5); A.box(cx - 41 + q, y - 39 - i, 76 - q * 2, 1, i % 4 === 3 ? "#45407a" : "#5a549a"); } A.box(cx - 31, y - 59, 56, 1, "#8a84c8");
      A.ob(cx - 27, y - 54, 30, 11, "#a6daf3"); A.box(cx - 27, y - 49, 30, 6, "#d1ecf8"); A.box(cx - 17, y - 54, 1, 11, K); A.box(cx - 7, y - 54, 1, 11, K); A.ob(cx + 12, y - 67, 7, 13, "#c47a5c"); A.box(cx + 11, y - 69, 9, 2, K);
      /* the big window, and the poster behind it */
      A.ob(cx - 31, y - 31, 32, 22, "#8c5c3e"); A.ob(cx - 29, y - 29, 28, 18, "#fff1cf"); poster(A, 1, cx - 25, y - 28, 20, 15); A.ob(cx - 33, y - 8, 36, 2, "#c98f5c");
      A.ob(cx + 10, y - 22, 13, 22, "#2f8f8c"); A.box(cx + 10, y - 22, 13, 1, "#58b8a2"); A.ob(cx + 13, y - 18, 7, 7, "#a6daf3"); A.box(cx + 20, y - 8, 1, 2, "#ffd65c");
      /* the sign: a palette */ A.box(cx + 16, y - 33, 1, 3, K); A.disc(cx + 16, y - 30, 7, 4, K); A.disc(cx + 16, y - 30, 6, 3, "#e8b884"); A.box(cx + 12, y - 31, 2, 2, "#e4503c"); A.box(cx + 15, y - 32, 2, 2, "#f0b030"); A.box(cx + 18, y - 31, 2, 2, "#3f8fcb");
      /* the easel in front */
      [[-47, -1], [-30, 1]].forEach(function(p){ for (i = 0; i < 27; i++){ A.box(cx + p[0] - p[1] * i * .17 - 1, y + 1 - i, 4, 1, K); } for (i = 0; i < 27; i++) A.box(cx + p[0] - p[1] * i * .17, y + 1 - i, 2, 1, "#c98f5c"); }); A.ob(cx - 50, y - 24, 24, 18, "#fffdf6"); poster(A, 0, cx - 49, y - 23, 22, 16); A.ob(cx - 51, y - 5, 26, 2, "#a8744a");
      [["#e4503c", 0], ["#3f8fcb", 7]].forEach(function(p){ A.ob(cx - 22 + p[1], y - 4, 5, 5, "#cfd6de"); A.box(cx - 22 + p[1], y - 4, 5, 2, p[0]); }); }},
  title: "Paws on the poster", types: ["match", "sort"],
  fit: function(x){ var P = root.AdvPick, w = Math.min(root.innerWidth || 390, 600), h = root.innerHeight || 780, low = h < 641, m = x.type === "match", A, C, d, s, why, n, tw; if (m ? x.pairs.length < 3 || x.pairs.length > 5 : x.type !== "sort" || x.items.length < 4 || x.buckets.length > 4 || x.items.some(function(i){ return i.b == null; })) return 9;
    A = m ? x.pairs.map(function(p){ return p[0]; }) : x.items.map(function(i){ return i.t; }); C = m ? x.pairs.map(function(p){ return p[1]; }) : x.buckets; why = Math.max.apply(null, (m ? x.pairs.map(function(p){ return p[2] || p[0] + p[1]; }) : x.items.map(function(i){ return i.why || i.t; })).map(P.len));
    n = Math.min(w, 500) - 16; d = Math.max(guess(P, longestOf(A, 1)[0], n, true) + cardsHigh(P, C, n, true), guess(P, longestOf(C, 1)[0], n, true) + cardsHigh(P, longestOf(A, m ? 5 : 3), n, true)) + 30; tw = w - (w < 375 && low ? 26 : 130);
    s = Math.max(low ? 96 : 112, (low ? 27 : 34) + 22 * Math.max(Math.ceil((why + 18) / (tw / 8)), 1 + P.lines(x.q, tw / 8.6)));
    s = h - 64 - s - 16 - d; return s < (low ? 142 : 126) || low && w < 360 && x.id === "d1u12-l4-x2" ? 9 : s < 190 ? 2 : 1; },
  lines: {hello: "“Mrrow. I’m Inky, and I like your poster very much.<br><b>That’s why I’m going to walk all over it.</b>”", go: "Not the poster!",
    next: ["“Hm, you put all the colors back. In the next round, I’ll lie down on one of your cards, because they look warm.”", "“Purrr, that looks good. In the last round, I may walk over the poster again just when you think you’re done.”"],
    lose: "“All the paint is on the floor. I don’t know how that happened. I’ll bring you three new eggs, and we’ll try this round again.”", later: "“That’s fine. I’ll sleep on the poster until you come back.”", bye: "“We made a beautiful poster together, so I signed it with all four paws.”"},
  make: function(S, B, H){
  var A = H.A, P = H.P, md = H.md, clamp = H.clamp, box = A.box, ob = A.ob, disc = A.disc, PI = Math.PI, G = {};
  var ex = null, R = 0, match = true, base = [], queue = [], solved = [], cur = null, rev = false, opts = [], note = null, board = null, cover = null, TW = [], n = 0, V = {ys: null, cov: 0, lev: 2, gone: true}, top = null, told = false, drop = null;
  var cat = {x: 0, y: 0, at: "shelf", flip: true, job: false, love: -9}, me = {joy: -9, sad: -9}, pots = 3, push = 0, fall = null, spots = [], area = [], END = -9, VIS = H.cast(2, {wide: 27, tall: 24, not: ["cat0", "cat1", "cat2"], cameo: true});
  H.css("cat2", ".adv-l.ckn,.adv-l.cko,.adv-l.cks{max-width:none;margin:0;will-change:auto;box-sizing:border-box}.adv-l.ckn{background:#fff1a8;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #ecd070,inset 0 3px 0 #fffbd8;padding:8px 13px 10px;animation:advpop .28s backwards}.adv-l.ckn::before{content:\"\";position:absolute;left:50%;top:-9px;width:46px;height:12px;margin-left:-23px;background:#f6968c;box-shadow:0 -2px 0 #3b2419,0 2px 0 #3b2419,2px 0 0 #3b2419,-2px 0 0 #3b2419,inset 0 3px 0 #ffc4bc}" +
    ".adv-l.ckn em{display:block;font-style:normal;font-weight:400;font-size:.88em;line-height:1.2;color:#7a4a10;margin-bottom:2px}.adv.sm .adv-l.ckn{padding:7px 11px 8px}" +
    ".adv .adv-l.cko{padding:5px 10px 12px;background:#fffdf6;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -7px 0 #d9d2c4,inset 0 3px 0 #fff;transition:background .15s}.adv.sm .adv-l.cko{padding:4px 8px 10px}.adv .adv-l.cko.good{background:#e6f6d8;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -7px 0 var(--c),inset 0 3px 0 #fff}.adv .adv-l.cko.bad{background:#f9c0b2;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -7px 0 #d9705c,inset 0 3px 0 #ffe2da}.adv .adv-l.cko.cov>span,.adv .adv-l.cko.cov>small{visibility:hidden}.adv .adv-l.cko.cov{background:#efe8da}.adv button.cko:focus-visible{outline-offset:1px;z-index:2}" +
    ".adv-l.cks{display:block;padding:8px 10px 10px;font-size:15.5px;line-height:1.28;font-weight:400;background:#fffdf6}.adv-l.cks.tiny{font-size:14px;line-height:1.24;padding:5px 9px 7px}.adv-l.cks>span{position:relative;padding:4px 20px 5px}.adv-l.cks>span+span{border-top:2px dotted #c4a77c}.adv-l.cks.tiny>span{padding:2px 18px 3px}.adv-l.cks i{position:absolute;left:0;top:50%;width:10px;height:10px;margin-top:-7px;border:2px solid #3b2419}.adv-l.cks q{quotes:none}.adv-l.cks b::before{content:\"→ \"}" +
    ".adv-bub small.ckt{display:block;margin-top:5px;font-weight:700;font-size:.9em;line-height:1.35}.cktop{position:absolute;left:0;top:0;pointer-events:none;z-index:4}@media (prefers-reduced-motion:reduce){.adv-l.ckn{animation:none}.adv .adv-l.cko{transition:none}}");

  /* something that takes d seconds: fn gets 0..1. With reduced motion it is done at once */
  function tw(d, fn, end){ if (S.rm || !(d > 0)){ if (fn) fn(1); if (end) end(); return; } TW.push({t: S.t, d: d, fn: fn, end: end}); }
  function run(){ TW.slice().forEach(function(q){ if (TW.indexOf(q) < 0) return; var k = clamp((S.t - q.t) / q.d, 0, 1); if (q.fn) q.fn(k); if (k >= 1 && TW.indexOf(q) > -1){ TW.splice(TW.indexOf(q), 1); if (q.end) q.end(); } }); }
  function soft(k){ return k * k * (3 - 2 * k); }

  /* ---------- the questions ---------- */
  function noteOf(q, r){ return !r ? H.word(q.a) : match ? H.word(q.b) : "<em>Which one belongs here?</em>" + H.word(q.b); }
  function rightFor(q, o, r){ return match ? r ? o.p[1] === q.b : o.t === q.b : r ? o.i === q.i : o.g === q.g || (q.also || []).indexOf(o.g) > -1; }
  function cardsFor(q, r){ if (match) return ex.pairs.map(function(p){ return {t: p[r ? 0 : 1], p: p}; }).filter(function(o, i, L){ return L.every(function(z, j){ return j >= i || z.t !== o.t; }); }); if (!r) return ex.buckets.map(function(t, g){ return {t: t, g: g}; });
    return [{t: q.a, i: q.i}].concat(H.shuffle(ex.items.map(function(it, i){ return {t: it.t, i: i, it: it}; }).filter(function(o){ return o.it.b !== q.g && (o.it.also || []).indexOf(q.g) < 0; })).slice(0, 2)); }
  function line(){ return rev ? match ? "“Now I’m asking the other way around! Which card belongs to the note?”" : "“Now I’m asking the other way around!”" : R === 1 ? "“I’m lying on a card. If you need it, tap me and I’ll move.”" : "Which card belongs to the note?"; }
  function asks(){ return "<b>" + md(ex.q) + "</b><br>" + line(); }
  function under(){ return '<small class="ckt">' + md(ex.q) + "</small>"; }
  function yayT(q, l){ var p = "<b>" + md(q.a) + " → " + md(q.b) + "</b>"; return (l > 1 || !q.why ? p + (q.why ? "<br>" : "") : "<b>" + md(q.a) + ":</b> ") + md(q.why || "") + (l > 0 ? under() : ""); }
  function oopsT(q, o, l){ var a = "<b>" + md(rev ? q.b : q.a) + "</b>", x = l > 1 ? a + "<br>Not “" + md(o.t) + "”. " : l > 0 ? a + ": not “" + md(o.t) + "”. " : a + ": not this one. "; return x + md(q.why || (rev ? "" : "It’s “" + q.b + "”.")) + (l > 1 ? under() : ""); }

  G.start = function(x, round, again){ ex = x; R = round; match = ex.type === "match"; TW = []; rev = false; n = 0; solved = []; told = false; fall = null; push = 0; pots = B.eggs; cover = null; opts = []; note = null; board = null; END = -9; drop = null; V.gone = false; me.joy = me.sad = -9; V.key = ""; cat.job = cat.loaf = cat.stare = false;
    spots = spots.slice(0, 3 - pots); while (spots.length < 3 - pots) spots.push(spots.length);
    base = match ? ex.pairs.map(function(p, i){ return {a: p[0], b: p[1], why: p[2], i: i}; }) : H.some(ex.items.map(function(it, i){ return {t: it, b: it.b, i: i}; }), 5).map(function(o){ return {a: o.t.t, b: ex.buckets[o.b], g: o.b, also: o.t.also, why: o.t.why, i: o.i}; });
    base = H.shuffle(base).slice(0, R === 2 ? 4 : 5); var m = base.length; area = []; for (var i = 0; i < 6; i++) area.push({on: true, t: -9, x: .5, y: .5}); base.forEach(function(q, j){ q.ar = [0, 1, 2, 3, 4, 5].filter(function(id){ return Math.floor(id * m / 6) === j; }); }); queue = H.shuffle(base);
    layer(); S.ask(asks()); S.busy = true; cur = queue[0]; note = S.lab("", "ckn"); note.el.setAttribute("aria-live", "polite"); note.el.style.touchAction = "none"; grab(note.el); show(); lay(); cat.at = "shelf"; seat(); song.meow();
    stroll([0, 1, 2, 3, 4, 5], function(){ if (R === 1) settle(first(), function(){ S.busy = false; }); else S.busy = false; }); };
  function layer(){ top = document.createElement("canvas"); top.className = "cktop"; top.setAttribute("aria-hidden", "true"); top.setAttribute("data-free", ""); var ui = S.g.canvas.parentNode.querySelector(".adv-ui"); if (ui) ui.appendChild(top); }
  /* the note, and new cards where they change */
  function show(){ note.el.innerHTML = noteOf(cur, rev); if (!S.rm){ note.el.style.animation = "none"; void note.el.offsetWidth; note.el.style.animation = ""; } if (!opts.length || rev && !match) deal(); }
  function deal(){ var had = opts.some(function(o){ return o.l.el === document.activeElement; }), ui; opts.forEach(function(o){ o.l.off(); }); opts = H.shuffle(cardsFor(cur, rev)); if (!rev && !match) opts.sort(function(a, b){ return a.g - b.g; }); opts.forEach(function(o){ o.l = S.lab(H.word(o.t), "cko", function(){ tap(o); }); o.l.el.style.touchAction = "none"; grab(o.l.el); }); if (top && (ui = top.parentNode)) ui.appendChild(top); if (had) opts[0].l.el.focus({preventScroll: true}); V.key = ""; }

  /* ---------- where everything goes: the studio above, the table with the note and the cards below ---------- */
  function covers(L){ var w = S.g.canvas.closest(".adv"), b = w.querySelector(".adv-bub"), c = b.cloneNode(true), m = 0; c.removeAttribute("aria-live"); c.className = "adv-bub"; c.style.cssText = "position:absolute;left:0;right:0;bottom:0;visibility:hidden"; w.querySelector(".adv-wrap").appendChild(c); L.forEach(function(h){ c.querySelector("p").innerHTML = h; m = Math.max(m, c.offsetHeight); }); c.remove(); return Math.max(0, m - w.querySelector(".adv-say").offsetHeight); }
  var LOW = 62;   /* the lowest the studio may get, in art px: the shelf with Inky, and the chick under it */
  function plan(L, w){ var q = S.lab("", "cko"), one = [], two = [], c2 = Math.floor((w - 12) / 2), spill = false; q.el.style.width = w + "px"; L.forEach(function(t){ q.el.innerHTML = H.word(t); one.push(q.el.offsetHeight); }); q.el.style.width = c2 + "px"; L.forEach(function(t){ q.el.innerHTML = H.word(t); two.push(q.el.offsetHeight); if (q.el.scrollWidth > c2 + 1) spill = true; }); q.off(); var s1 = one.reduce(function(a, b){ return a + b; }, 0) + (one.length - 1) * V.gp, m2 = Math.max.apply(null, two), rows = Math.ceil(L.length / 2), s2 = rows * m2 + (rows - 1) * V.gp;
    return !spill && (L.length === 2 || s2 < s1 - 20) && s2 <= s1 + 6 ? {cols: 2, h: m2, sum: s2, rows: rows, w: c2} : {cols: 1, sum: s1, rows: L.length, w: w}; }
  function lay(){ var z = S.z, W = S.W; V.x0 = Math.round(W - 65 - Math.max(0, (W - 210) * .16)); if (top){ top.width = W; top.height = S.H; top.style.width = W * z + "px"; top.style.height = S.H * z + "px"; }
    if (B.phase === "play" && ex && !V.gone){ var w = Math.min(W * z - 16, 520), tries = [[0, 2], [0, 1], [1, 2], [1, 1], [0, 0], [1, 0], [1, 0, 1]], modes = R === 2 ? [false, true] : [false], t, need, fl, r0 = rev;
      for (t = 0; t < tries.length; t++){ S.small(!!tries[t][0]); V.lev = tries[t][1]; V.gp = tries[t][2] ? 8 : 12; V.top = tries[t][2] ? 12 : 16; V.mid = tries[t][2] ? 9 : 14; need = 0; V.plan = [];
        var T0 = [], q = S.lab("", "ckn"); q.el.style.width = w + "px"; modes.forEach(function(r){ rev = r; T0.push(asks()); var hn = 0; base.forEach(function(b){ q.el.innerHTML = noteOf(b, r); hn = Math.max(hn, q.el.offsetHeight); T0.push(yayT(b, V.lev)); var C = cardsFor(b, r).filter(function(o){ return !rightFor(b, o, r); }).sort(function(a, c){ return c.t.length - a.t.length; })[0]; T0.push(oopsT(b, C, V.lev)); });
          var L = !r || match ? cardsFor(base[0], r).map(function(o){ return o.t; }) : longestOf(ex.items.map(function(i){ return i.t; }), 3), p = plan(L, w); p.note = hn; p.deck = V.top + hn + V.mid + p.sum + (V.gp < 12 ? 7 : 11); V.plan.push(p); need = Math.max(need, p.deck); }); q.off(); rev = r0;
        V.cov = covers(T0); fl = S.H * z - V.cov - 17; V.over = LOW * z - (fl - need); if (V.over <= 0) break; }
      V.fl = fl; V.w = w; V.key = ""; }
    goals(); put(); if (V.ys == null || V.W !== W || V.H !== S.H || S.rm){ V.ys = V.ty; V.feet = V.tf; V.W = W; V.H = S.H; } shape(); at(); seat(); }
  /* the note and the cards of this moment: distances from the edge of the table, in px */
  function put(){ if (V.gone || !note || !V.plan) return; var p = V.plan[rev ? 1 : 0], key = rev + "|" + V.w + "|" + (cur && cur.i) + "|" + (opts[0] && opts[0].t); if (!p || !opts.length || key === V.key) return; V.key = key; V.scr = 0; S.g.canvas.style.touchAction = "none"; var room = V.fl - V.ty * S.z, y, hs, extra, gap = V.gp, pad;
    note.el.style.width = V.w + "px"; note.el.style.height = p.note + "px"; note.w = V.w; note.h = p.note; extra = Math.max(0, room - p.deck); pad = Math.min(14, extra / (p.rows + 2) * .55); gap += Math.min(8, extra / (p.rows + 2) * .35);
    opts.forEach(function(o){ o.l.el.style.height = ""; o.l.el.style.width = p.w + "px"; }); hs = opts.map(function(o){ return Math.floor((p.cols === 2 ? p.h : o.l.el.offsetHeight) + pad); }); if (p.cols === 1){ var mx = Math.max.apply(null, hs), sum = hs.reduce(function(a, b){ return a + b; }, 0); if (mx * hs.length <= sum + Math.max(0, extra - (pad + 8) * p.rows)) hs = hs.map(function(){ return mx; }); }
    var used = V.top + p.note + V.mid + hs.reduce(function(a, h, i){ return p.cols === 2 && i % 2 ? a : a + h + gap; }, 0); y = V.top + clamp((room - used) * .35, 0, 10); note.dy = y + p.note / 2; y += p.note + V.mid + clamp((room - used) * .2, 0, 8);
    opts.forEach(function(o, i){ var h = hs[i], lone = p.cols === 2 && i === opts.length - 1 && i % 2 === 0; o.l.el.style.height = h + "px"; o.l.w = p.w; o.l.h = h; o.dx = p.cols === 1 || lone ? 0 : (i % 2 ? 1 : -1) * (p.w / 2 + 6); o.dy = y + h / 2; if (p.cols === 1 || i % 2) y += h + gap; }); }
  /* a screen that is much too low (a phone turned on its side in the middle of a round): drag the cards, use the wheel or the keys */
  function most(){ return V.gone || !V.plan ? 0 : Math.max(0, Math.ceil(V.ty + (V.plan[rev ? 1 : 0].deck - V.fl) / S.z)); }
  function pull(v){ V.scr = clamp(v, 0, most()); }
  function grab(e){ var d = null; e.onpointerdown = function(v){ if (!most() || v.button) return; d = {y: v.clientY, s: V.scr, id: v.pointerId}; }; e.onpointermove = function(v){ if (!d || d.id !== v.pointerId) return; var k = d.y - v.clientY; if (!d.on && Math.abs(k) > 7){ d.on = true; try { e.setPointerCapture(d.id); } catch(x){} } if (d.on){ pull(d.s + k / S.z); V.pulled = Date.now(); } }; e.onpointerup = e.onpointercancel = function(){ d = null; }; e.onwheel = function(v){ if (most()) pull(V.scr + v.deltaY / S.z / 2); };
    e.onfocus = function(){ var o = opts.filter(function(z){ return z.l.el === e; })[0]; if (o && most()){ var h = o.l.h / S.z / 2 + 4, y = V.ys + o.dy / S.z; pull(clamp(V.scr, y + h - V.fl / S.z, y - h)); } }; }
  function at(){ var up = V.scr = Math.min(V.scr || 0, most()); if (note && note.dy != null) note.at(S.W / 2, V.ys - up + note.dy / S.z); opts.forEach(function(o){ if (o.dy != null) o.l.at(S.W / 2 + o.dx / S.z, V.ys - up + o.dy / S.z); }); if (board) board.at(S.W / 2, V.ys + 6 + board.h / S.z / 2); }
  function goals(){ var fl = S.floor() - 9; if (!V.gone && V.plan){ var p = V.plan[rev ? 1 : 0]; V.ty = Math.round(clamp((V.fl - p.deck) / S.z, V.over > 24 ? 5 : 40, 168)); V.tf = V.ty - 4; }
    else if (board){ V.ty = Math.round(fl - board.h / S.z - 11); V.tf = V.ty - 4; } else { V.ty = S.H + 16; V.tf = Math.round(fl - 9); } }
  function jumpTo(){ V.ys = V.ty; V.feet = V.tf; shape(); at(); }
  function shape(){ V.pw = Math.max(20, Math.min(V.x0 - 28, Math.floor((V.feet - 24) * 4 / 3), 124)); V.ph = Math.round(V.pw * .75); V.px = Math.round((V.x0 - 10) / 2 - V.pw / 2); V.py = Math.round(V.feet - 14 - V.ph); V.sy = Math.round(V.feet - clamp(V.feet - 24, 27, 34)); }

  /* ---------- Inky ---------- */
  function home(){ return [V.x0 + 11 * (pots - push) + 15, V.sy]; }
  function onCard(o){ return [o.l.x, o.l.y + 6]; }
  function seat(){ if (cat.job) return; var p = cat.at === "card" && cover ? onCard(cover) : home(); cat.x = p[0]; cat.y = p[1]; }
  /* a jump to a place that may move */
  function hop(to, d, arc, end){ var x0 = cat.x, y0 = cat.y; cat.job = true; cat.loaf = false; cat.flip = to()[0] < x0; song.mrrp(); tw(d, function(k){ var p = to(), e = soft(k); cat.x = x0 + (p[0] - x0) * e; cat.y = y0 + (p[1] - y0) * e - Math.sin(k * PI) * arc; }, function(){ cat.job = false; H.snd.step(); if (end) end(); }); }
  function toShelf(end, d){ hop(home, d || .3, 16, function(){ cat.at = "shelf"; cat.flip = true; if (end) end(); }); }
  /* he walks along the easel, and the areas behind him lose their colors */
  function stroll(ids, end){ var y = function(){ return V.feet - 14; }, todo = ids.slice(), last = -1; cat.at = "poster"; hop(function(){ return [V.px + V.pw - 8, y()]; }, .26, 12, function(){ cat.job = true; cat.flip = true; tw(.8, function(k){ var m = mapOf(R, V.pw, V.ph), x1 = V.px + V.pw - 8, x2 = V.px + 12, s = Math.floor(k * 7); cat.x = x1 + (x2 - x1) * k; cat.y = y(); if (s !== last && !S.rm){ last = s; song.pad(s); }
      todo.slice().forEach(function(id){ if (k >= 1 || V.px + m.mid[id][0] >= cat.x - 2){ todo.splice(todo.indexOf(id), 1); turn(id, false); if (!S.rm) song.fade(); } }); }, function(){ cat.job = false; toShelf(end, .34); }); }); }
  function turn(id, on, x, y){ var a = area[id], m = mapOf(R, V.pw, V.ph); a.on = on; a.t = S.rm ? -9 : S.t; a.x = x == null ? m.mid[id][0] / V.pw : x; a.y = y == null ? m.mid[id][1] / V.ph : y; }
  /* round 2: he lies down on a card. Pure chance: where he lies and where he goes must say nothing about the answer */
  function first(){ return H.shuffle(opts.filter(function(o){ return o !== cover; }))[0]; }
  function settle(o, end){ if (!o){ if (end) end(); return; } lift(); hop(function(){ return onCard(o); }, .36, 20, function(){ lie(o); if (end) end(); }); }
  function lift(){ if (cover){ cover.l.el.classList.remove("cov"); cover.l.el.removeAttribute("aria-label"); cover = null; } cat.at = "air"; }
  function lie(o){ cover = o; cat.at = "card"; cat.loaf = true; o.l.el.classList.add("cov"); o.l.el.setAttribute("aria-label", "Inky is lying on this card. Tap, and he moves."); song.purr(); }

  /* ---------- a tap on a card ---------- */
  function live(){ return B.phase === "play" && !S.busy && !S.titled && !S.over && cur && !V.gone; }
  function tap(o){ if (!live() || Date.now() - (V.pulled || 0) < 250) return; S.busy = true; if (cover === o) return shoo(o); if (rightFor(cur, o, rev)) paint(o, cur); else spill(o, cur); }
  function shoo(o){ cat.love = S.t; song.purr(); var to = first(); if (!told){ told = true; tell(["“Mrrp? Fine. That one looks warm, too.”" + under(), "“Mrrp? Fine. That one looks warm, too.”"], ""); } tw(.16, null, function(){ settle(to, function(){ S.busy = false; }); }); }
  /* the longest version that leaves the cards free */
  function tell(L, mood, say){ for (var i = 0; i < L.length; i++) if (i === L.length - 1 || covers([L[i]]) <= V.cov + 1){ say ? say(L[i]) : S.say(L[i], mood); return; } }
  function levels(fn){ return [2, 1, 0].filter(function(l){ return l <= V.lev; }).map(fn); }
  function paint(o, q){ var id = q.ar[0], c = ART[R].c[id][0], x0 = o.l.x, y0 = o.l.y; o.l.el.style.setProperty("--c", c); o.l.el.classList.add("good"); song.fling();
    drop = {c: c, x: x0, y: y0, k: 0}; tw(.34, function(k){ var m = mapOf(R, V.pw, V.ph), tx = V.px + m.mid[id][0], ty = V.py + m.mid[id][1]; drop.k = k; drop.x = x0 + (tx - x0) * k; drop.y = y0 + (ty - y0) * k - Math.sin(k * PI) * 22; }, function(){ var m = mapOf(R, V.pw, V.ph); drop = null; q.ar.forEach(function(i){ turn(i, true); var c2 = ART[R].c[i]; S.burst(V.px + m.mid[i][0], V.py + m.mid[i][1], [c2[0], c2[1], "#fffdf6"], 9); }); song.paint(n); n++; me.joy = S.t; me.c = c; queue.shift(); solved.push(q); tell(levels(function(l){ return yayT(q, l); }), "yay");
      tw(.36, null, function(){ o.l.el.classList.remove("good"); if (queue.length) next(); else if (R === 2 && !rev) twist(q); else finish(q); }); }); }
  function next(){ cur = queue[0]; show(); put(); at(); var o = R === 1 && Math.random() < .8 ? first() : null; if (o && o !== cover) settle(o, function(){ S.busy = false; }); else S.busy = false; }
  /* round 3: once more over the poster. The two questions come back from the other side; what went wrong before comes first */
  function twist(last){ var L = solved.slice(), ids; L.forEach(function(q){ q.w = (q.bad || 0) * 2 - (q === last ? 1 : 0) + Math.random(); }); L = L.sort(function(a, b){ return b.w - a.w; }).slice(0, 2); ids = [].concat.apply([], L.map(function(q){ return q.ar; })); solved = solved.filter(function(q){ return L.indexOf(q) < 0; }); queue = L; me.joy = -9; me.sad = S.t;
    /* what he says comes with the last explanation. Too long for the cards? Then the new question takes its place when they arrive */
    var text = yayT(last, 0) + "<br><b>“Oh, is it dry already?”</b> Two parts of the poster are gray again! You’ll get those two questions once more, but the other way around."; S.say(text, "yay"); song.meow(); note.el.innerHTML = "<span>“Just one more little walk.”</span>"; opts.forEach(function(o){ o.l.off(); }); opts = [];
    stroll(ids, function(){ rev = true; cur = queue[0]; V.key = ""; S.q = asks(); if (covers([text]) > V.cov + 1) S.say(S.q); show(); goals(); put(); if (S.rm) jumpTo(); at(); var w = S.g.canvas.closest(".adv"); if (w && (!document.activeElement || document.activeElement === document.body)) w.focus({preventScroll: true}); S.busy = false; }); }

  /* ---------- a mistake: he looks at you, and a pot goes over the edge ---------- */
  function spill(o, q){ var more, back = R === 1 && cover ? cover : null, again = null; q.bad = (q.bad || 0) + 1; o.l.el.classList.add("bad"); o.l.shake(); song.meow(); me.sad = S.t; queue.shift(); queue.push(q);
    /* never the same question at once: a finished one comes in between, and its area gets splashed */
    if (queue.length === 1 && solved.length){ again = H.shuffle(solved)[0]; solved.splice(solved.indexOf(again), 1); queue.unshift(again); }
    var L = levels(function(l){ return oopsT(q, o, l); });
    tell((again ? L.map(function(t){ return t.replace(/(<small class="ckt">|$)/, "<br>Splash! One more area is gray.$1"); }) : []).concat(L), "oops", function(h){ more = B.miss("", h); if (more) S.say(h, "oops"); else { var b = S.g.canvas.closest(".adv").querySelector(".adv-next"), f = b && b.onclick; S.say(h.replace(under(), "") + "<br><b>" + root.AdvBoss.DEF.cat2.lines.lose + "</b>", "oops", null, "Try again", function(){ if (f) f(); }); } });
    if (!more) opts.forEach(function(z){ if (z.l.y + z.l.ah() / 2 > S.floor() - 7) z.l.el.style.visibility = "hidden"; });
    function go(){ cat.at = "shelf"; cat.flip = true; cat.stare = true; tw(.24, null, function(){ song.scrape(); tw(.34, function(k){ push = k < .4 ? k * .8 : k < .6 ? .32 : .32 + (k - .6) * 1.7; }, function(){ push = 0; pots--; fall = {c: 2 - pots, k: 0}; tw(.24, function(k){ fall.k = k * k; }, function(){ fall = null; spots.push(spots.length); song.splat(); var c = POT[(spots.length - 1) % 3]; S.burst(V.x0 - 7, V.feet - 2, [c, "#fffdf6", c], 18); cat.stare = false; cat.love = S.t; if (again) again.ar.forEach(function(i){ turn(i, false, .98, .95); }); end(); }); }); }); }
    function end(){ if (!more){ tw(.45, null, clearTable); return; } tw(.1, null, function(){ o.l.el.classList.remove("bad"); cur = queue[0]; show(); put(); at(); if (R === 1) settle(first() || back, function(){ S.busy = false; }); else S.busy = false; }); }
    if (cover){ lift(); toShelf(go, .24); } else go(); }
  function clearTable(){ V.gone = true; opts.forEach(function(o){ o.l.off(); }); opts = []; if (note) note.off(); note = null; cover = null; goals(); if (S.rm) jumpTo(); }

  /* ---------- the round is solved ---------- */
  function finish(q){ function out(){ clearTable(); me.joy = S.t; area.forEach(function(a){ a.on = true; }); B.clear(yayT(q, 0)); if (R < B.total - 1) list(); else { END = S.t; [0, 1, 2].forEach(function(i){ tw(.25 + i * .28, null, function(){ H.snd.wood(); }); }); tw(1, null, H.snd.peeps); } goals(); if (S.rm){ jumpTo(); seat(); } }
    if (cat.at === "card"){ lift(); toShelf(out); } else out(); }
  /* everything that belongs together, with the color it brought back */
  function list(){ var w = Math.min(S.W * S.z - 16, 520), room; S.small(false); board = S.lab(base.map(function(q){ return '<span><i style="background:' + ART[R].c[q.ar[0]][0] + '"></i><q>' + md(q.a) + "</q> <b>" + md(q.b) + "</b></span>"; }).join(""), "cks"); board.el.style.width = w + "px"; board.fit(); room = (S.floor() - 9 - 11 - LOW) * S.z; if (board.h > room){ board.cls("cks tiny"); board.el.style.width = w + "px"; board.fit(); } if (board.h > room){ board.off(); board = null; } }

  G.next = function(){ if (!live()) return null; var o = opts.filter(function(z){ return rightFor(cur, z, rev); })[0]; return o ? o.l.el : null; };
  G.wrong = function(){ if (!live()) return null; var L = opts.filter(function(z){ return !rightFor(cur, z, rev); }), o = L.filter(function(z){ return z !== cover; })[0] || L[0]; return o ? o.l.el : null; };
  grab(S.g.canvas); G.V = V; G.lay = function(){ if (B.phase === "between" && ex && V.gone && (V.W !== S.W || V.H !== S.H)){ if (board) board.off(); board = null; list(); } lay(); };
  G.step = function(dt){ run(); goals(); put(); var e = S.rm ? 1 : 1 - Math.pow(.0009, dt); V.ys += (V.ty - V.ys) * e; V.feet += (V.tf - V.feet) * e; if (Math.abs(V.ty - V.ys) < .5) V.ys = V.ty; if (Math.abs(V.tf - V.feet) < .5) V.feet = V.tf; shape(); at(); seat(); };
  H.stagetap(S, function(x, y){ if (S.titled || S.busy || cat.job) return; if (Math.abs(x - cat.x) < 14 && y < cat.y + 3 && y > cat.y - 22){ cat.love = S.t; song.purr(); } });

  /* ---------- the picture ---------- */
  var POT = ["#e4503c", "#f0b030", "#3f8fcb"], POTL = ["#f58a78", "#ffd670", "#7cbce8"];
  function dark(v){ return v * .62; }
  /* k = which poster, at x, y, w x h, with the colors that are there. Painted once, and again only while an area changes */
  function postered(g, k, x, y, w, h, full){ var m = mapOf(k, w, h), mov = !full && area.some(function(a){ return S.t - a.t < .5; }), key = "p" + k + (full ? "f" : area.map(function(a){ return +a.on; }).join("")) + "w" + w, c = V.pc && V.pc[key]; V.pc = V.pc || {};
    if (mov || !c){ c = document.createElement("canvas"); c.width = w; c.height = h; var q = c.getContext("2d"), d = q.createImageData(w, h), p = d.data, a = ART[k], i, j, n = 0, X, Y; for (j = 0; j < h; j++) for (i = 0; i < w; i++, n++){ var id = m.a[n], C, on = true, st = full ? null : area[id]; if (id === 9) C = [59, 36, 25]; else { if (st){ on = st.on; if (S.t - st.t < .5){ X = i - st.x * w; Y = j - st.y * h; if (Math.sqrt(X * X + Y * Y) + Math.sin(Math.atan2(Y, X) * 5) * 3 > (S.t - st.t) / .5 * w * 1.05) on = !on; } } C = m.l[n] ? on ? a.k[id][2].map(dark) : [138, 134, 130] : (on ? a.k : a.f)[id][m.s[n]]; } p[n * 4] = C[0]; p[n * 4 + 1] = C[1]; p[n * 4 + 2] = C[2]; p[n * 4 + 3] = 255; } q.putImageData(d, 0, 0); if (!mov){ if (Object.keys(V.pc).length > 24) V.pc = {}; V.pc[key] = c; } }
    g.drawImage(c, x, y); }
  function paw(x, y, c){ box(x - 1, y, 4, 3, c); box(x, y - 1, 2, 1, c); box(x - 3, y - 2, 1, 2, c); box(x - 1, y - 4, 1, 2, c); box(x + 2, y - 4, 1, 2, c); box(x + 4, y - 2, 1, 2, c); }
  function wall(){ var W = S.W, h = S.H + 20, i, j, r = 0; box(0, 0, W, h, "#f4e6cd"); for (j = 0; j < h; j += 7, r++) for (i = r % 2 ? -8 : 0; i < W; i += 16){ var k = A.hash(i + 3, j); box(i, j, 15, 6, k < .16 ? "#f8eedb" : k > .86 ? "#eddcbd" : "#f4e6cd"); box(i, j + 6, 16, 1, "#e6d3b2"); box(i + 15, j, 1, 7, "#e6d3b2"); } }
  function floor(){ var W = S.W, h = S.H + 20, i, j; box(0, 0, W, h, "#c48f5e"); for (j = 0; j < h; j += 9){ box(0, j, W, 8, ["#cb9765", "#c28c5a", "#d09d6b"][(j / 9) % 3]); box(0, j + 8, W, 1, "#9c6a42"); box(0, j, W, 1, "#dcae7e"); for (i = (j * 7) % 41; i < W; i += 47) box(i, j, 1, 8, "#9c6a42"); } [["#e4503c", .1, 30], ["#3f8fcb", .86, 26], ["#f0b030", .22, 47], ["#2f9a86", .7, 52], ["#8a66b0", .45, 38]].forEach(function(q){ var x = Math.round(W * q[1]); disc(x, q[2], 3, 1, q[0]); box(x + 5, q[2] + 1, 1, 1, q[0]); box(x - 5, q[2] - 1, 2, 1, q[0]); }); box(0, 0, W, 1, K); box(0, 1, W, 3, "rgba(59,36,25,.2)"); }
  function tableTop(){ var W = S.W, h = S.H + 20, i, j; box(0, 0, W, h, K); box(0, 1, W, h, "#b8794a"); box(0, 1, W, 2, "#e0a873"); box(3, 4, W - 6, h, K); box(4, 5, W - 8, h, "#3c7d6c"); for (j = 5; j < h; j += 9) box(4, j + 8, W - 8, 1, j % 45 === 5 ? "#5d9c8a" : "#478a78"); for (i = 4 + (W - 8) % 9 / 2; i < W - 5; i += 9) box(i, 5, 1, h, "#478a78"); box(4, 5, W - 8, 1, "#68a896"); }
  /* the town behind the window. It is autumn there (owner, 25 Dec 2026): orange, red and gold trees, as MapScenery.FALL */
  function windowBox(x, y, w, h){ var g = A.g(), i; ob(x - 3, y - 3, w + 6, h + 6, "#8c5c3e"); box(x - 3, y - 3, w + 6, 1, "#c08a5c"); ob(x, y, w, h, "#a6daf3"); box(x, y + Math.round(h * .45), w, h - Math.round(h * .45), "#d1ecf8"); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); P.cloud(x + 3 + (S.rm ? 6 : (S.t * 1.4) % (w + 26) - 18), y + 7); A.use(g);
    P.hill(x - 8, y + h, Math.round(w * .8), 13, "#e0a860"); P.hill(x + Math.round(w * .4), y + h, Math.round(w * .8), 10, "#d08c50"); A.use(g);
    [[.12, 13, "#c47a5c", "#7a5a9e"], [.56, 15, "#fff1d6", "#4a7fb5"]].forEach(function(q, k){ var X = Math.round(x + w * q[0]), t = y + h - q[1]; ob(X, t, 11, q[1] + 2, q[2]); for (i = 0; i < 6; i++) box(X - 3 + i * 1.3, t - 1 - i, 17 - i * 2.6, 1, K); for (i = 0; i < 5; i++) box(X - 2 + i * 1.3, t - 1 - i, 15 - i * 2.6, 1, q[3]); box(X + 4, t + 4, 3, 4, k ? "#a6daf3" : "#ffe07a"); });
    [[.02, 6, "#a8502a", "#c96a30", "#e08a42"], [.46, 6, "#96362c", "#b84a38", "#d2634a"], [.94, 7, "#a87a22", "#cc9a30", "#e4b848"]].forEach(function(q){ var X = Math.round(x + w * q[0]), r = q[1], Y = y + h - 5 - r; ob(X, Y + r - 2, 1, 8, "#8c5c3e"); disc(X, Y, r + 1, r + 1, K); disc(X, Y, r, r, q[2]); disc(X - 1, Y - 1, r - 1, r - 1, q[3]); disc(X - 2, Y - 2, r - 4, r - 4, q[4]); });
    if (!S.rm) [0, 1].forEach(function(i){ var k = (S.t * .16 + i * .5) % 1; box(x + w * (.25 + i * .4) + Math.sin(k * 9 + i) * 3, y + 6 + k * (h - 8), 2, 1, i ? "#e4b848" : "#d2634a"); });
    g.restore(); box(x + (w >> 1), y, 1, h, "#8c5c3e"); box(x, y + Math.round(h * .42), w, 1, "#8c5c3e"); ob(x - 5, y + h + 4, w + 10, 2, "#c08a5c"); }
  /* paper rolls, books and brushes, on a shelf high on the wall */
  function shelf(x, y){ var w = S.W - x - 7; ob(x, y, w, 3, "#c98f5c"); box(x, y, w, 1, "#ecc48e"); [["#fff1d6", 0], ["#d6ecc0", 7]].forEach(function(q){ ob(x + 4 + q[1], y - 17, 4, 16, q[0]); box(x + 4 + q[1], y - 10, 4, 2, "#e4503c"); }); [["#4a7fb5", 14, 4], ["#e0a030", 11, 5], ["#2f9a86", 13, 4]].reduce(function(X, q){ ob(X, y - q[1] - 1, q[2], q[1], q[0]); box(X + 1, y - q[1] + 1, q[2] - 2, 2, "#fff6e0"); return X + q[2] + 1; }, x + 20); brushJar(x + w - 10, y - 1); }
  function lamp(x, y, w){ ob(x - 1, y - 5, 2, 4, "#8a8f9e"); ob(x - (w >> 1), y - 1, w, 3, "#e0a030"); box(x - (w >> 1), y - 1, w, 1, "#ffe08a"); }
  function pot(x, y, i, tilt){ x = Math.round(x); y = Math.round(y); ob(x - 4, y - 8, 8, 8, "#d5dbe3"); box(x - 4, y - 8, 2, 8, "#f2f6fa"); box(x + 3, y - 8, 1, 8, "#aab4c0"); ob(x - 4, y - 9, 8, 2, POT[i]); box(x - 3, y - 9, 3, 1, POTL[i]); box(x - 4, y - 5, 8, 3, POT[i]); if (tilt) box(x + 1, y - 7, 2, 3 + tilt, POT[i]); }
  function puddle(i, x, y){ var c = POT[i % 3], q = [[0, 0], [-4, 3], [3, 4]][i % 3]; x += q[0]; y += q[1]; disc(x, y, 9, 3, K); disc(x, y, 8, 2, c); box(x - 5, y - 1, 5, 1, POTL[i % 3]); box(x + 10, y, 2, 1, c); box(x - 12, y - 1, 2, 1, c); }
  function brushJar(x, y){ [[-2, -14, "#e4503c"], [1, -17, "#3f8fcb"], [4, -13, "#f0b030"]].forEach(function(q){ box(x + q[0] - 1, y + q[1] - 1, 4, 6, K); box(x + q[0], y + q[1], 2, 4, q[2]); box(x + q[0], y + q[1] + 4, 2, 2, "#cfd6de"); box(x + q[0], y + q[1] + 6, 2, 6, "#c98f5c"); }); ob(x - 4, y - 8, 10, 8, "#8fc4e8"); box(x - 4, y - 8, 2, 8, "#c8e6f8"); }
  function easel(){ var w = V.pw, f = V.feet, c = V.px + w / 2, i, t = Math.max(-2, V.py - 8), n = f - t; H.CP.shadow(Math.round(c), Math.round(f), Math.round(w * .42), 3); A.use(S.g); [-1, 1].forEach(function(d){ for (i = 0; i < n; i++) box(c + d * (5 + (w * .4 - 5) * i / n) - 2, t + i, 5, 1, K); for (i = 0; i < n; i++) box(c + d * (5 + (w * .4 - 5) * i / n) - 1, t + i, 3, 1, d < 0 ? "#c98f5c" : "#b57c4a"); }); ob(c - 6, t, 12, 6, "#a8744a"); }
  function picture(x, y, w, h, k, full){ box(x - 4, y - 4, w + 8, h + 8, K); box(x - 3, y - 3, w + 6, h + 6, "#fffdf6"); postered(S.g, k, x, y, w, h, full); A.use(S.g); }
  function framed(x, y, w, h, k){ ob(x - 4, y - 4, w + 8, h + 8, "#e0a030"); box(x - 4, y - 4, w + 8, 1, "#ffe08a"); box(x - 4, y + h + 3, w + 8, 1, "#a8741c"); box(x - 1, y - 1, w + 2, h + 2, K); postered(S.g, k, x, y, w, h, true); A.use(S.g); }
  function sign(t, cx, y, c, ink){ var w = wide(t) + 12, x = Math.round(cx - w / 2); ob(x, y, w, 11, c); box(x, y, w, 1, "rgba(255,255,255,.45)"); write(A, t, x + 6, y + 3, ink); }
  function flags(y){ var W = S.W, k = Math.round(W / 17), i, j, C = ["#e4503c", "#f0b030", "#3f8fcb", "#2f9a86", "#8a66b0"]; for (i = 0; i < W; i++) box(i, y + Math.sin(i / W * PI) * 6, 1, 1, K); for (i = 0; i < k; i++){ var x = Math.round((i + .5) * W / k), Y = Math.round(y + Math.sin(x / W * PI) * 6) + 1; for (j = 0; j < 7; j++) box(x - 5 + j * .7, Y + j, 11 - j * 1.4, 1, K); for (j = 0; j < 6; j++) box(x - 4 + j * .7, Y + j, 9 - j * 1.4, 1, C[i % 5]); } }

  /* Inky, on the canvas g. A loaf: he has put his feet under him */
  function inky(g){ var love = S.t - cat.love < 1.1, end = B.phase === "between" || B.phase === "end" || S.over, m = cat.job ? "move" : cat.stare ? "rest" : B.phase === "lost" || end || love ? "happy" : "rest", x = Math.round(cat.x), y = Math.round(cat.y); A.use(g);
    if (cat.loaf && !cat.job && !love){ var im = H.CR.pose("cat2", !S.rm && S.t % 4 > 2.7 ? "blink" : "idle"), br = S.rm ? 0 : Math.sin(S.t * 1.8) > .3 ? 1 : 0, h = im.height - 4, w = im.width; g.imageSmoothingEnabled = false; g.drawImage(im, 0, 0, w, h - br, x - (w >> 1), y - h + br, w, h - br); box(x - (w >> 1) + 2, y, w - 5, 1, K); }
    else { var o = {flip: cat.flip, shadow: false, fx: !cat.job && m === "happy"}; if (cat.stare) o.f = 0; P.use(g, H.CP); S.critter("cat2", m, x, y, o); P.use(S.g, H.CP); }
    A.use(S.g); }
  function over(){ var g = top.getContext("2d"); if (top.width !== S.W || top.height !== S.H){ top.width = S.W; top.height = S.H; } g.clearRect(0, 0, S.W, S.H); A.use(g);
    if (cover && cat.at === "card"){ var w = cover.l.aw() / 2, k, s; for (k = -1; k < 2; k += 2) for (s = 24; s < w - 6; s += 17) paw(Math.round(cover.l.x + k * s - 1), Math.round(cover.l.y + ((s / 17 | 0) % 2 ? 3 : -2)), "#c9bda8"); }
    if (drop){ var X = Math.round(drop.x), Y = Math.round(drop.y); [3, 2, 1].forEach(function(i){ if (drop.k > i * .08) disc(X + (S.W / 2 - X) * .04 * i, Y + 7 * i, 4 - i, 4 - i, drop.c); }); disc(X, Y, 6, 6, K); disc(X, Y, 5, 5, drop.c); box(X - 3, Y - 3, 2, 2, "#fffdf6"); }
    /* more below, more above */ var mo = most(), i, yy; if (mo){ if (V.scr < mo - 1){ yy = Math.round(V.fl / S.z) - 5; ob(S.W - 17, yy - 5, 13, 9, "#ffd65c"); for (i = 0; i < 4; i++) box(S.W - 14 + i, yy - 2 + i, 7 - i * 2, 1, K); } if (V.scr > 1){ ob(S.W - 17, 3, 13, 9, "#ffd65c"); for (i = 0; i < 4; i++) box(S.W - 11 - i, 5 + i, 1 + i * 2, 1, K); } }
    inky(g); }

  G.draw = function(g){ V.feet = Math.max(V.feet, 20); var W = S.W, f = Math.round(V.feet), yb = f - 11, i, end = END > 0 && (B.phase === "end" || S.over), hello = B.phase === "hello", sx = V.x0, sy = V.sy, t, party = B.phase === "between" || end, up = top && top.isConnected;
    g.drawImage(A.still(S, "ckwall", wall, W, S.H + 20), 0, yb - S.H - 20); box(0, yb - 5, W, 5, "#a8744a"); box(0, yb - 5, W, 1, "#d9a878"); box(0, yb - 6, W, 1, K); g.drawImage(A.still(S, "ckfloor", floor, W, S.H + 20), 0, yb);
    if (end) return gallery(g, f);
    /* on the wall, whatever fits in whole */
    var room = sy - 24, mid = V.px + V.pw / 2; if (room >= 40){ var wh = Math.min(46, room - 16), ww = Math.min(50, W - sx - 12); windowBox(Math.round(sx + (W - sx) / 2 - ww / 2) - 1, room - wh - 6, ww, wh); }
    t = V.py - 8; if (t >= 16) sign("INKY'S STUDIO", mid, t >= 30 ? t - 18 : t - 13, "#5a549a", "#fff1cf");
    if (t >= 74 && V.pw >= 80){ var fw = Math.min(30, Math.floor((V.pw - 20) / 3)), fy = t - 58, fh = Math.round(fw * .9); ["#fff1d6", "#d6ecc0", "#ffd9d0"].forEach(function(c, j){ var x = Math.round(mid - fw * 1.5 - 9 + j * (fw + 9)); box(x + (fw >> 1), fy - 4, 1, 4, K); ob(x, fy, fw, fh, "#c98f5c"); ob(x + 3, fy + 3, fw - 6, fh - 6, c); if (j === 0){ disc(x + (fw >> 1), fy + (fh >> 1), 6, 6, "#e4503c"); box(x + 3, fy + (fh >> 1) + 3, fw - 6, fh - 6 - (fh >> 1), "#3f8fcb"); } else if (j === 1) paw(x + (fw >> 1) - 1, fy + (fh >> 1) + 1, K); else [0, 1, 2].forEach(function(b){ box(x + (fw >> 1) - 8 + b * 6, fy + fh - 7 - b * 4, 4, 4 + b * 4, ["#f0b030", "#2f9a86", "#8a66b0"][b]); }); }); }
    if (t >= 150){ var ly = t - 88; box(Math.round(mid), 0, 1, ly - 9, K); ob(mid - 3, ly - 9, 7, 3, "#8a8f9e"); for (i = 0; i < 9; i++){ box(mid - 6 - i, ly - 6 + i, 13 + i * 2, 1, K); box(mid - 5 - i, ly - 6 + i, 11 + i * 2, 1, i < 2 ? "#f58a78" : "#e4503c"); } box(mid - 15, ly + 3, 31, 1, K); disc(Math.round(mid), ly + 4, 5, 3, "#fff3b0"); shelf(sx + 1, room - 72); }
    if (t >= 98) flags(Math.min(14, t - 92));
    easel(); picture(V.px, V.py, V.pw, V.ph, ex ? R : 0, !ex);
    /* the area that waits for its color: soft stripes; the others have paw prints */
    if (ex && !V.gone && !hello){ var m = mapOf(R, V.pw, V.ph); area.forEach(function(a, id){ if (a.on || S.t - a.t < .5) return; if (cur && cur.ar.indexOf(id) > -1){ var o = S.rm ? 0 : Math.floor(S.t * 7), x, y, z; g.fillStyle = "rgba(255,255,255,.72)"; for (y = 0; y < V.ph; y++) for (x = ((o - y) % 8 + 8) % 8; x < V.pw; x += 8) for (z = 0; z < 2; z++) if (x + z < V.pw && m.a[y * V.pw + x + z] === id && !m.l[y * V.pw + x + z]) g.fillRect(V.px + x + z, V.py + y, 1, 1); } else if (V.pw > 50) paw(V.px + m.mid[id][0] - 1, V.py + m.mid[id][1] + 1, "#8a8682"); }); }
    ob(V.px - 5, f - 11, V.pw + 10, 3, "#c98f5c"); box(V.px - 5, f - 11, V.pw + 10, 1, "#ecc48e");
    /* the shelf with the pots */
    [sx + 6, W - 9].forEach(function(x){ ob(x, sy + 4, 2, 6, "#8c5c3e"); }); ob(sx - 2, sy + 1, W - sx + 6, 3, "#c98f5c"); box(sx - 2, sy + 1, W - sx + 6, 1, "#ecc48e");
    spots.forEach(function(q){ puddle(q, sx - 8, f - 1); }); for (i = 0; i < pots; i++) pot(sx + 4 + 11 * (i - push), sy, 3 - pots + i); if (fall) pot(sx - 7, sy + (f - sy) * fall.k, fall.c, 1 + Math.round(fall.k * 6));
    if (!up) inky(g);
    /* the player with a brush */
    var cx = Math.round(sx + (W - sx) * .56), j = S.t - me.joy, hp = S.rm || j > .4 ? 0 : Math.round(Math.sin(j / .4 * PI) * 5), sad = S.t - me.sad < 1.3 || B.phase === "lost"; if (W - sx > 76) brushJar(W - 12, f - 2);
    S.chick(party ? "cheer" : sad ? "sad" : j < 1 ? "happy" : "rest", cx, f, {dy: hp}); A.use(g); var bx = cx + 10, by = f - 6 - hp - (j < .6 ? 3 : 0); box(bx - 1, by - 8, 4, 14, K); box(bx, by - 2, 2, 7, "#c98f5c"); box(bx, by - 4, 2, 2, "#cfd6de"); box(bx, by - 7, 2, 3, me.c || "#e4503c");
    /* the table */
    if (V.ys < S.H + 2) g.drawImage(A.still(S, "cktable", tableTop, W, S.H + 20), 0, Math.round(V.ys)); if (up) over(); };
  /* the end: all three posters hang in the show */
  function gallery(g, f){ var W = S.W, u = S.rm ? 9 : S.t - END, w, h, L, y0; if (f >= 176){ w = Math.min(96, Math.floor((W - 36) / 2)); h = Math.round(w * .75); y0 = Math.round((f - 34 - (h * 2 + 24)) * .55) + 6; if (y0 < 27){ h = Math.floor((f - 34 - 24 - 30) / 2); w = Math.round(h / .75); y0 = 27; } L = [[W / 2 - w - 7, y0], [W / 2 + 7, y0], [W / 2 - w / 2, y0 + h + 21]]; }
    else { w = Math.min(70, Math.floor((W - 44) / 3)); h = Math.round(w * .75); y0 = Math.max(6, Math.round((f - 30 - h) * .6)); L = [0, 1, 2].map(function(i){ return [W / 2 - w * 1.5 - 14 + i * (w + 14), y0]; }); }
    if (y0 >= 27) sign("OUR GREAT SHOW", W / 2, y0 - 25 - Math.min(9, y0 - 27), "#5a549a", "#fff1cf");
    L.forEach(function(p, i){ var k = clamp((u - i * .28) / .25, 0, 1); if (k <= 0) return; var y = Math.round(p[1] - (1 - soft(k)) * 40), x = Math.round(p[0]); if (p[1] >= 14) lamp(Math.round(x + w / 2), y - 7, Math.round(w * .4)); framed(x, y, w, h, i); });
    [1, -1].forEach(function(d, i){ if (VIS[i]) S.critter(VIS[i], "happy", W / 2 + d * -(W / 2 - 6 - Math.ceil(H.CR.size(VIS[i])[0] / 2)), f, {flip: i === 1, phase: i, fx: false}); A.use(g); }); cat.x = W / 2 + 17; cat.y = f; cat.flip = true; H.CP.shadow(Math.round(cat.x), f, 11, 2); if (top && top.isConnected) top.getContext("2d").clearRect(0, 0, W, S.H); inky(g); S.chick("cheer", Math.round(W / 2 - 15), f, {}); A.use(g); }
  return G; }});

/* a small finished poster for the map, painted once */
var minis = {};
function poster(A, k, x, y, w, h){ var id = k + "x" + w, c = minis[id]; if (!c){ c = minis[id] = document.createElement("canvas"); c.width = w; c.height = h; var q = c.getContext("2d"), i, j, r; for (j = 0; j < h; j++) for (i = 0; i < w; i++){ r = ART[k].at((i + .5) * 100 / w, (j + .5) * 75 / h); q.fillStyle = r[0] === 9 ? K : ART[k].c[r[0]][r[1]]; q.fillRect(i, j, 1, 1); } } A.g().drawImage(c, x, y); }
})(window);
