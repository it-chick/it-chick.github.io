/* The boss of Articulation (Dec 2026): Frost the husky on his open-air stage in the snow, "The big howl".
   He wants to give a talk, and he really, really doesn't want to howl. The prop moon on the backdrop doesn't help.
   order: put the cards of the talk on the big board, the first one first. match: every cue card on the board needs the card that belongs to it.
   Round 1: a howl covers the finished cards with snow (tap one to brush it off).
   Round 2: the wind also mixes the open cards (match: it brings the used answers back, so there is no easy last one).
   Round 3: at the end he asks back: what comes right before this card, right after it (order), or which card did this one belong to (match)?
   Too many cards for the screen: the oldest finished ones lie together under one little snowdrift. */
(function(root){
"use strict";
var K = "#3b2419";
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
/* one howl: up, a long wobbly note, and down again */
function howl(t, m, d, v){ [[1, "triangle", .3], [1.012, "sine", .16], [2, "sine", .05]].forEach(function(q){ var f = q[0] * m; T(270 * f, t, .3, q[1], q[2] * v, 560 * f); T(560 * f, t + .26, d * .5, q[1], q[2] * v, 610 * f); T(610 * f, t + .24 + d * .5, d * .5, q[1], q[2] * v, 575 * f); T(575 * f, t + .22 + d, .45, q[1], q[2] * v * .9, 300 * f); }); }
var snd = {
  slide: function(){ N(0, .14, .18, 5200); T(520, .02, .1, "sine", .05, 760); },
  pin: function(){ T(260, 0, .08, "triangle", .5, 150); N(0, .05, .4, 2200); },
  hold: function(){ [0, .11, .22, .33].forEach(function(t, i){ T(250 + i * 26, t, .09, "triangle", .14, 280 + i * 30); }); },
  howl: function(k){ howl(0, 1, .55 + k * .3, 1); N(.1, .9 + k * .3, .16, 900); N(.3, .7 + k * .3, .1, 2400); if (k) howl(.5, 1.26, .4, .4); if (k > 1){ howl(.8, .8, .6, .5); howl(1.05, 1.5, .4, .3); } },
  pff: function(){ N(0, .16, .22, 1500); T(200, .02, .1, "sine", .14, 110); },
  plop: function(){ N(0, .2, .4, 1100); T(180, 0, .16, "triangle", .4, 80); },
  brush: function(){ N(0, .12, .26, 4200); N(.1, .16, .2, 3000); T(700, .12, .1, "sine", .08, 980); },
  hm: function(){ T(300, 0, .12, "triangle", .2, 290); T(300, .16, .22, "triangle", .22, 420); },
  aww: function(i){ howl(0, 1.3 + (i % 3) * .28, .18, .16); }
};

/* ---------- small pixel letters for signs and bubbles, and the big ones of the howl ---------- */
var F = {P: "##.#.###.#..#..", A: ".#.#.#####.##.#", E: "####..##.#..###", R: "##.#.###.#.##.#", S: ".###...#...###.", L: "#..#..#..#..###", O: "####.##.##.####", N: "#..###.##.###..##..#", K: "#.##.###.#.##.#", W: "#...##...##.#.##.#.#.#.#.", C: ".###..#..#...##", M: "#...###.###.#.##...##...#", D: "##.#.##.##.###.", I: "###.#..#..#.###", T: "###.#..#..#..#.", U: "#.##.##.##.####", H: "#.##.#####.##.#", F: "####..##.#..#..", B: "##.#.###.#.###.", G: ".###..#.##.#.##", Y: "#.##.#.#..#..#.", "!": "###.#", "?": "##...#.#.....#.", ".": "....#", "’": "##...", "0": "####.##.##.####", "1": ".#.##..#..#.###", "2": "##...#.#.#..###", "3": "##...#.#...###.", "4": "#.##.####..#..#", "5": "####..##...###.", "6": ".###..####.####", "7": "###..#.#..#..#.", "8": "####.#####.####", "9": "####.####..###."};
function wid(c){ return c === " " ? 2 : (F[c] || "###############").length / 5; }
function wide(t){ var w = -1, i; for (i = 0; i < t.length; i++) w += wid(t[i]) + 1; return w; }
function write(A, t, x, y, c){ x = Math.round(x); y = Math.round(y); for (var i = 0; i < t.length; i++){ var w = wid(t[i]), G = F[t[i]]; if (G) for (var j = 0; j < G.length; j++) if (G[j] === "#") A.box(x + j % w, y + (j / w | 0), 1, 1, c); x += w + 1; } }
var BIG = {A: ["..##..", ".####.", "##..##", "##..##", "######", "######", "##..##", "##..##"], W: ["##...##", "##...##", "##...##", "##.#.##", "##.#.##", "#######", "###.###", "##...##"], O: [".####.", "######", "##..##", "##..##", "##..##", "##..##", "######", ".####."], "!": ["###", "###", "###", "###", ".#.", "...", "###", "###"]};
function bigWide(t, s){ var w = 0, i; for (i = 0; i < t.length; i++) w += BIG[t[i]][0].length + 1; return (w - 1) * s; }
function big(A, ch, x, y, s){ var G = BIG[ch], h = G.length, w = G[0].length, i, j; x = Math.round(x); y = Math.round(y); function on(i, j){ return j >= 0 && j < h && G[j][i] === "#"; }
  for (j = 0; j < h; j++) for (i = 0; i < w; i++) if (on(i, j)) A.box(x + i * s - 2, y + j * s - 2, s + 4, s + 5, "#28365c");
  for (j = 0; j < h; j++) for (i = 0; i < w; i++) if (on(i, j)){ A.box(x + i * s, y + j * s, s, s, j < 3 ? "#ffffff" : j < 5 ? "#c9e6fb" : "#8cc3ee"); if (!on(i, j + 1)) A.box(x + i * s, y + j * s + s - 1, s, 1, "#5a92cc"); } }

/* where a hat goes: the middle of the head, the top of the head between the ears, in each drawing */
var HEAD = {cat0: [16, 2], cat1: [16, 2], cat2: [16, 2], hen: [9, 1], collie: [19, 2], golden: [10, 0], dachshund: [23, 0], corgi: [18, 3], poodle: [9, 0], shiba: [19, 2], kuroshiba: [19, 2], fox: [22, 3], redpanda: [9, 2], tanuki: [8.5, 2], hedgehog: [13, 1], squirrel: [18, 3], uribo: [19.5, 1], owl: [8.5, 1], shimaenaga: [7.5, 0], stoat: [6, 1], ermine: [6, 1], otter: [8, 0], duck: [15.5, 0], beaver: [8, 0], river: [8, 0], sheep: [10.5, 1], pig: [10.5, 1], goose: [15, 0]};

function roof(A, x, y, w, n, st){ var i, q; for (i = 0; i < n; i++){ q = i * st; A.box(x + q - 1, y - i - 1, w - q * 2 + 2, 2, K); } for (i = 0; i < n; i++){ q = i * st; A.box(x + q, y - i, w - q * 2, 1, i < 2 ? "#c9dcee" : i % 5 === 4 ? "#e6eff8" : "#ffffff"); } }
/* a heap of snow: lumpy on top */
function heap(A, cx, base, w, h, seed){ cx = Math.round(cx); base = Math.round(base); if (h < 2) return; var d, H = []; for (d = -w; d <= w; d++) H[d + w] = Math.max(1, Math.round(h * Math.sqrt(Math.max(0, 1 - d * d / (w * w + 1))) + Math.sin(d * .9 + (seed || 0)) * .8)); for (d = -w; d <= w; d++) A.box(cx + d - 1, base - H[d + w] - 1, 3, H[d + w] + 1, "#5d7898"); for (d = -w; d <= w; d++){ var t = H[d + w]; A.box(cx + d, base - t, 1, t, d > w * .45 ? "#d3e3f2" : "#ffffff"); if (t > 5) A.box(cx + d, base - 2, 1, 2, "#c9dcee"); } }

/* ---------- the same stage, small, at the end of the map ---------- */
function stageMap(A, CP, cx, y){ var i, d = y - 12, e = d - 33; CP.shadow(cx, y, 42, 4);
  A.ob(cx - 36, e, 72, 33, "#33406e"); for (i = 0; i < 9; i++) A.box(cx - 24 + (i * 23) % 47, e + 9 + (i * 7) % 14, 1, 1, "#fff3c4");
  A.box(cx + 12, e, 1, 9, "#c9b27a"); A.disc(cx + 12, e + 12, 5, 5, K); A.disc(cx + 12, e + 12, 4, 4, "#ffe07a"); A.box(cx + 9, e + 10, 2, 2, "#fff6c8");
  [-36, 27].forEach(function(p, k){ A.ob(cx + p, e, 9, 33, "#c0503c"); for (i = 2; i < 9; i += 3) A.box(cx + p + i, e, 1, 33, "#9e3a2a"); A.box(cx + p, e + 20, 9, 2, "#ffd65c"); });
  for (i = 0; i < 9; i++){ A.disc(cx - 32 + i * 8, e + 3, 4, 4, K); A.disc(cx - 32 + i * 8, e + 2, 4, 4, i % 2 ? "#c0503c" : "#d2654e"); }
  A.ob(cx - 5, d - 13, 10, 13, "#a8683f"); A.ob(cx - 7, d - 15, 14, 3, "#d09a66"); A.box(cx - 4, d - 17, 8, 2, "#fffdf4"); A.box(cx - 5, d - 13, 1, 13, "#c98a5a");
  A.ob(cx - 40, d, 80, 12, "#a8683f"); A.box(cx - 40, d, 80, 2, "#d09a66"); for (i = -30; i < 40; i += 10) A.box(cx + i, d + 2, 1, 10, "#8a5230"); [0, 1, 2].forEach(function(k){ A.ob(cx - 9 - k * 2, d + 3 + k * 3, 18 + k * 4, 3, "#c98a5a"); });
  [-41, 37].forEach(function(p){ A.ob(cx + p, e - 2, 4, 36, "#8a5230"); A.box(cx + p, e - 2, 1, 36, "#bd7a4c"); });
  roof(A, cx - 46, e - 3, 92, 17, 2.3); for (i = 0; i < 15; i++) A.box(cx - 44 + i * 6, e - 2, 2, 2 + (i * 5) % 4, "#dcebf8"); A.ob(cx - 14, e - 11, 28, 8, "#a8683f"); A.box(cx - 14, e - 11, 28, 1, "#d09a66"); write(A, "AWOO", cx - wide("AWOO") / 2, e - 9, "#ffe9b0");
  [-46, 45].forEach(function(p){ A.box(cx + p, e - 1, 1, 5, K); A.ob(cx + p - 2, e + 4, 5, 6, "#ffe07a"); A.box(cx + p - 1, e + 5, 2, 2, "#fffcf0"); });
  heap(A, cx - 34, y + 1, 9, 5, 1); }

var LINES = {hello: "“Hi, I’m Frost! I’m giving a talk today, and I promise that I won’t howl this time. Will you help me put my cards in the right place?”", go: "I’ll help!",
  next: ["“I only howled once! In the next round, the wind is stronger, so it will also mix up the cards that are still open.”", "“OK, I howled a little more than I wanted to. In the last round, I’ll ask you a question about the cards at the end.”"],
  lose: "“Oh no, my cards are all over the snow! I’ll give you three new eggs, and we’ll try this round again.”",
  later: "“That’s fine! I’ll practice being quiet until you come back. Aw... aw... no, I can do this!”", bye: "“You helped me finish my talk, and you didn’t even mind the howling. Thank you, my friend!”"};

/* measured in px: all the cards, the head of the board and the smallest stage have to fit above the text */
function fit(x){ var P = root.AdvPick, w = Math.min(root.innerWidth || 390, 600), h = root.innerHeight || 780, sm = w < 360, low = h < 641, m = x.type === "match", n = m ? x.pairs.length : x.items.length, q, s, cw = Math.min(w, 500) - 62;
  function tall(t){ return Math.max(44, P.lines(t, cw * (sm ? .128 : .11)) * (sm ? 20 : 24) + 10) + (sm ? 6 : 8); }
  if (n < 3 || n > 6 || m && n > 5 || low && /^a1u12-l(3-x4|5-x5)$/.test(x.id)) return 9;   /* measured: these two are too tall for the smallest phone */
  q = 1 + P.lines(x.q, (w - (w < 375 && low ? 26 : 130)) / (low ? 8 : 8.8)); q = Math.max(low ? 96 : 112, (low ? 27 : 34) + q * (low ? 21 : 24));
  s = h - 64 - q - 12 - 40 - (m ? 24 + P.sum(x.pairs.map(function(p){ return tall(p[1]); })) + Math.max.apply(null, x.pairs.map(function(p){ return tall(p[0]); })) : P.sum(x.items.map(function(i){ return tall(i.t); }))); return s < 104 ? 9 : s < 140 ? 2 : 1; }

root.AdvBoss.add("husky", {land: {h: 72, draw: stageMap}, title: "The big howl", types: ["order", "match"], fit: fit, lines: LINES, make: function(S, B, H){
  var A = H.A, md = H.md, clamp = H.clamp, G = {}, V = {ys: null, gap: 4, pad: 0, col: 1}, ex = null, R = 0, isOrder = true, its = [], total = 0, n = 0, hand = [], tray = [], form = null, drift = null, seq = [], asks = null, askN = 0, back = false, miss = 0, wrongs = 0, drag = null, sw = 0, top = null, count = 0, howls = [];
  var at = {howl: -9, hold: -9, right: -9, wrong: -9, end: -9}, hk = 0, idle = 0;
  var SEAT = H.cast(6, {wide: 25, tall: 23, not: ["husky", "frog", "wolf"].concat(["cow", "rabbit", "rabbitw", "momonga"])}).sort(function(a, b){ return H.CR.size(a)[0] - H.CR.size(b)[0]; }), FAR = H.cast(4, {wide: 28, tall: 24, not: ["husky", "frog"].concat(SEAT), cameo: true});
  H.css("husky", ".adv-l.fh,.adv-l.fd,.adv-l.fq,.adv-l.ft{max-width:none;margin:0;will-change:auto}.adv button.adv-l.fh,.adv button.adv-l.fd,.adv button.adv-l.ft{animation:none}.adv button.adv-l:focus-visible{outline-offset:2px;z-index:2}"
    + ".adv-l.fh{background:#fffdf4;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #cfdcec,inset 0 3px 0 #fff;touch-action:none;cursor:grab;padding:4px 14px 7px}.adv-l.fh.up{z-index:3;cursor:grabbing;background:#fff3c8}.adv-l.fh.no{background:#f6b4a4;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #d98a78,inset 0 3px 0 #ffdcd2}"
    + ".adv-l.fd{background:#e4f3d0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #b4d49a,inset 0 3px 0 #f6fdec;padding:4px 42px 7px;cursor:pointer}.adv-l.fd>i{position:absolute;left:7px;top:50%;width:24px;height:24px;margin-top:-14px;box-sizing:border-box;border:3px solid #3f7a46;background:#fffdf4;border-radius:50%;color:#2f6338;font:700 15px/18px \"Comic Relief\",sans-serif;font-style:normal;text-align:center}.adv-l.fd.pr{font-size:16px;line-height:1.24}.adv-l.fd.pr em{font-style:normal;color:#2f6338}"
    + ".adv-l.fd.snow,.adv-l.ft{background:#f8fbff;box-shadow:0 0 0 3px #5d7898,inset 0 -6px 0 #cfe0f0;color:#47678a}.adv-l.fd.snow>*{visibility:hidden}.adv-l.fd.snow::after{content:attr(data-n);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding-bottom:3px;font-size:16px}.adv-l.ft{font-size:16px;padding:4px 14px 7px;cursor:pointer}"
    + ".adv-l.fq{background:#e6f1fa;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #b8d0e4,inset 0 3px 0 #fff;padding:5px 14px 9px}.adv-l.fq em{display:block;font:700 15px/1.25 \"Comic Relief\",sans-serif;font-style:normal;color:#2c5583;margin:0 0 3px}.adv-l.fq u{display:block;text-decoration:none;align-self:stretch;height:22px;margin:5px 6px 1px;box-sizing:border-box;border:2px dashed #5a86b0;background:#f8fcff;color:#3f6c98;font:700 14px/18px \"Comic Relief\",sans-serif}.adv-l.fq u.a{margin:1px 6px 5px;order:-1}.adv-l.fq em{order:-2}"
    + ".adv.sm .adv-l.fd{padding:3px 37px 6px}.adv.sm .adv-l.fd>i{left:5px}.adv.sm .adv-l.fd.pr{font-size:14.5px}.adv.sm .adv-l.fh{padding:3px 12px 6px}.adv.sm .adv-l.fq{padding:3px 12px 7px}.adv.sm .adv-l.fq u{height:18px;line-height:14px;margin-top:3px}.adv-bub small.gq{display:block;margin-top:5px;font-weight:700;font-size:.88em;line-height:1.35}.gtop{position:absolute;left:0;top:0;pointer-events:none;z-index:4}");
  S.small(false);
  function plain(t){ return String(t).replace(/\*\*/g, ""); }

  /* ---------- one round ---------- */
  G.start = function(x, round, again){ ex = x; R = round; isOrder = ex.type === "order"; its = isOrder ? ex.items : ex.pairs; total = its.length; n = 0; hand = []; tray = []; form = null; drift = null; asks = null; askN = 0; back = false; miss = 0; drag = null; V.sm = false; at.howl = at.hold = at.right = at.wrong = at.end = -9; if (again) count = Math.max(0, count); layer();
    howls = R === 0 ? [Math.min(2, total - 1)] : R === 1 ? [1, total - 2].filter(function(q, i, L){ return q > 0 && L.indexOf(q) === i; }) : total > 3 ? [2] : [1];
    seq = H.shuffle(its.map(function(q, i){ return i; })); if (isOrder) seq.sort(function(a, b){ return a - b; });
    S.ask("<b>" + md(ex.q) + "</b><br>“" + (isOrder ? "Which card comes first?" : "Which card belongs to this one?") + "”");
    deal(its.map(function(q, i){ return {i: i, t: isOrder ? q.t : q[1]}; })).forEach(card); if (!isOrder) newForm(); sizes();
    var dlg = S.g.canvas.closest(".adv"); if (dlg) dlg.focus({preventScroll: true}); V.fresh = true; };
  /* any order but the right one */
  function deal(P){ var k = 0, s; do { s = H.shuffle(P); } while (k++ < 40 && P.length > 1 && (s.every(function(q, i){ return q === P[i]; }) || isOrder && s.length > 2 && s.every(function(q, i, L){ return !i || L[i - 1].i < q.i; }))); return s; }
  function card(q){ var f = {i: q.i, t: q.t, open: true, x: 0, y: 0, k: 1, r: 0}; f.l = S.lab(H.word(q.t), "fh", function(){ tap(f); }); hands(f); hand.push(f); return f; }
  function newForm(){ var p = its[seq[n]]; form = {i: seq[n], x: 0, y: 0, k: 1, r: 0}; form.l = S.lab("<em>Card " + (n + 1) + "</em>" + H.word(p[0]) + "<u>?</u>", "fq"); size(form); }
  function done(j){ var i = seq[j], p = its[i], f = {j: j, i: i, x: 0, y: 0, k: 1, r: 0, snow: -9}; f.l = S.lab("<i>" + (j + 1) + "</i>" + (isOrder ? H.word(p.t) : "<span><em>" + md(p[0]) + "</em><br>" + md(p[1]) + "</span>"), "fd" + (isOrder ? "" : " pr"), function(){ peek(f); }); f.l.el.setAttribute("data-n", "Card " + (j + 1)); return f; }
  function layer(){ top = document.createElement("canvas"); top.className = "gtop"; top.setAttribute("aria-hidden", "true"); top.setAttribute("data-free", ""); var ui = S.g.canvas.parentNode.querySelector(".adv-ui"); if (ui) ui.appendChild(top); }

  /* ---------- a finished card: brush the snow off, or read about it again ---------- */
  function about(j){ var p = its[seq[j]]; return "<b>Card " + (j + 1) + ": " + md(isOrder ? p.t : p[0]) + (isOrder ? "" : " → " + md(p[1])) + "</b>"; }
  function peek(f){ if (f.snow > -9){ snow(f, false); snd.brush(); S.burst(f.x, f.y, ["#ffffff", "#dbe8f5", "#a9c6e2"], 18); return; } var w = isOrder ? its[f.i].why : its[f.i][2]; H.snd.tap(); if (w) S.say("<b>Card " + (f.j + 1) + ".</b> " + md(w) + under()); }
  function snow(f, on){ f.snow = on ? S.t : -9; f.l.el.classList.toggle("snow", on); if (on) f.l.el.setAttribute("aria-label", "Card " + (f.j + 1) + " is under the snow. Tap it to brush the snow off."); else f.l.el.removeAttribute("aria-label"); }
  function tapDrift(){ var L = [], j; snd.brush(); for (j = 0; j < drift.n; j++) L.push(about(j)); S.say(L.join("<br>")); if (floor0() - least() < LOW()) S.say(about(drift.n - 1)); }
  function bury(f){ f.l.off(); if (!drift){ drift = {n: 0, x: 0, y: 0, k: 1, r: 0}; drift.l = S.lab("Card 1", "ft", tapDrift); drift.x = f.x; drift.y = f.y; } drift.n = f.j + 1; drift.l.el.textContent = drift.n > 1 ? "Cards 1–" + drift.n : "Card 1"; drift.l.el.setAttribute("aria-label", drift.l.el.textContent + ", under the snow. Read again."); size(drift); }

  /* ---------- where everything goes: the stage at the top, then the board, then the open cards in the snow ---------- */
  function floor0(){ return S.floor() - Math.ceil(18 / S.z); }   /* clear of the name board, too */
  function LOW(){ return S.H < 260 ? 46 : 64; }
  function size(f){ var e = f.l.el; e.style.height = ""; f.w = f.open && V.col === 2 ? Math.floor((V.w - 5) / 2) : V.w; e.style.width = Math.round(f.w * S.z) + "px"; f.h0 = Math.max(Math.ceil(44 / S.z), Math.ceil(e.offsetHeight / S.z)); high(f); }
  function high(f){ f.h = f.h0 + V.pad; f.l.el.style.height = f.h * S.z + "px"; f.l.w = Math.round(f.w * S.z); f.l.h = f.h * S.z; }
  function board(){ return (drift ? [drift] : []).concat(tray, form ? [form] : []); }
  function all(){ return hand.concat(board()); }
  function sum(L){ return L.reduce(function(a, f){ return a + f.h + V.gap; }, 0); }
  /* on a low and wide screen the open cards lie side by side */
  function rowH(i){ return Math.max(hand[i].h, V.col === 2 && hand[i + 1] ? hand[i + 1].h : 0); }
  function open(){ var h = 0, i; for (i = 0; i < hand.length; i += V.col) h += rowH(i) + V.gap; return h; }
  function need(){ return 16 + sum(board()) + 7 + open(); }
  function least(){ return 16 + (n && !asks ? 22 + V.gap : 0) + (form ? form.h + V.gap : 0) + 7 + open(); }
  function sizes(){ V.col = 1; V.w = Math.min(S.W - 16, 236); V.pad = 0; V.gap = S.H < 260 ? 4 : 5; S.small(V.sm || S.W < 180 || S.H < 215); all().forEach(size); if (!V.sm && floor0() - least() < LOW()){ V.sm = true; S.small(true); all().forEach(size); } if (S.W >= 240 && floor0() - least() < LOW()){ V.col = 2; V.w = Math.min(S.W - 16, 300); all().forEach(size); }
    var free = floor0() - 96 - need(), c = Math.max(1, all().length); if (free > 0){ V.pad = clamp(Math.floor(free * .4 / c), 0, 6); V.gap += clamp(Math.floor(free * .15 / c), 0, 3); all().forEach(high); } }
  G.lay = function(){ if (top){ top.width = S.W; top.height = S.H; top.style.width = S.W * S.z + "px"; top.style.height = S.H * S.z + "px"; } S.stills = {}; if (ex && all().length){ if (drag) letGo(); V.sm = false; sizes(); if (B.phase === "play" && !V.fresh && !fits()){ S.again(); sizes(); } }
    goals(); if (V.ys == null || S.rm || !V.fresh) snap(); if (V.fresh){ V.fresh = false; if (S.rm) snap(); else enter(); } put(); };
  function goals(){ var fl = floor0(), y; if (!all().length){ V.ty = clamp(Math.round(fl * (B.phase === "hello" ? .62 : .66)), 60, 176); V.tf = S.H + 12; return; }
    while (tray.length && fl - need() < LOW()) bury(tray.shift());
    V.ty = Math.min(fl - need(), 122); y = V.ty + 16; board().forEach(function(f){ f.tx = S.W / 2; f.ty = y + f.h / 2; y += f.h + V.gap; }); V.tb = y - 1; V.tf = y + 1; y += 7; hand.forEach(function(f, i){ var c = V.col === 2, h = rowH(i - i % V.col); f.tx = S.W / 2 + (c && (i % 2 || i < hand.length - 1) ? (i % 2 ? 1 : -1) * (f.w + 5) / 2 : 0); f.ty = y + h / 2; if (!c || i % 2) y += h + V.gap; }); }
  function snap(){ V.ys = V.ty; V.yf = V.tf; all().forEach(function(f){ if (!f.go && !(drag && drag.f === f)){ f.x = f.tx; f.y = f.ty; f.k = 1; f.r = 0; } }); }
  function enter(){ V.yf = V.tf; hand.forEach(function(f, i){ f.x = f.tx; f.y = S.H + 20 + i * 24; }); if (form){ form.x = form.tx; form.y = form.ty; } snd.slide(); }
  function put(){ all().forEach(function(f){ var L = f.l; L.el.style.transform = "translate(" + Math.round(f.x * S.z - L.w / 2) + "px," + Math.round(f.y * S.z - L.h / 2) + "px)" + (f.r ? " rotate(" + f.r.toFixed(1) + "deg)" : "") + (f.k !== 1 ? " scale(" + f.k.toFixed(3) + ")" : ""); }); }

  /* ---------- flying cards. side = how far the wind carries one ---------- */
  function fly(f, d, to, arc, fn, spin, side){ var e = f.l.el; if (S.rm){ f.go = null; f.r = 0; if (to){ var q = to(); f.x = q[0]; f.y = q[1]; } else { f.x = f.tx; f.y = f.ty; } if (fn) fn(); return; } e.setAttribute("data-free", ""); f.go = {t: 0, d: d, x: f.x, y: f.y, r: f.r, k: f.k, to: to, arc: arc, fn: fn, spin: spin || 0, side: side || 0}; }
  function ease(k){ k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }
  function move(f, dt){ var q = f.go, k, e, t; if (q){ q.t += dt; k = Math.min(1, q.t / q.d); e = ease(k); t = q.to ? q.to() : [f.tx, f.ty]; f.x = q.x + (t[0] - q.x) * e + Math.sin(k * Math.PI) * q.side; f.y = q.y + (t[1] - q.y) * e - Math.sin(k * Math.PI) * q.arc; f.k = q.k + (1 - q.k) * e; f.r = q.r * (1 - e) + Math.sin(k * Math.PI * 2) * q.spin; if (k === 1){ f.go = null; f.r = 0; f.l.el.removeAttribute("data-free"); if (q.fn) q.fn(); } }
    else if (!f.held && !(drag && drag.f === f && drag.on)){ e = Math.min(1, dt * 14); f.x += (f.tx - f.x) * e; f.y += (f.ty - f.y) * e; if (Math.abs(f.y - f.ty) < .4) f.y = f.ty; if (Math.abs(f.x - f.tx) < .4) f.x = f.tx; } }

  /* ---------- hands: tap, drag, keys ---------- */
  function tap(f){ if (hand.indexOf(f) < 0 || drag && drag.on) return; give(f); }
  function hands(f){ var e = f.l.el;
    e.addEventListener("pointerdown", function(v){ if (S.busy || S.titled || S.over || drag || v.button || B.phase !== "play") return; drag = {f: f, id: v.pointerId, x: v.clientX, y: v.clientY, fx: f.x, fy: f.y, on: false}; try { e.setPointerCapture(v.pointerId); } catch(x){} });
    e.addEventListener("pointermove", function(v){ if (!drag || drag.f !== f || drag.id !== v.pointerId) return; var dx = v.clientX - drag.x, dy = v.clientY - drag.y; if (!drag.on){ if (Math.abs(dx) + Math.abs(dy) < 8) return; drag.on = true; S.again(); snd.slide(); e.classList.add("up"); e.setAttribute("data-free", ""); } f.x = drag.fx + dx / S.z; f.y = drag.fy + dy / S.z; drag.py = v.clientY; f.r = clamp(dx * .04, -5, 5); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function(k){ e.addEventListener(k, function(v){ if (drag && drag.f === f && drag.id === v.pointerId) letGo(k === "pointerup"); }); });
    e.addEventListener("click", function(v){ if (Date.now() - sw < 300){ v.stopImmediatePropagation(); v.preventDefault(); } }, true); }
  function letGo(ok){ var d = drag, f = d.f, y; drag = null; if (!d.on) return; sw = Date.now(); f.l.el.classList.remove("up"); f.l.el.removeAttribute("data-free"); y = (d.py - S.g.canvas.getBoundingClientRect().top) / S.z; if (ok && !S.busy && y < V.yf + 2){ give(f); return; } f.r = 0; H.snd.back(); if (S.rm){ f.x = f.tx; f.y = f.ty; } }
  /* the buttons keep the order they have in the picture; the focus stays with the player */
  function tabs(){ var me = document.activeElement, ui = S.g.canvas.parentNode.querySelector(".adv-ui"); board().concat(hand).forEach(function(f){ if (f.l.el !== me) ui.appendChild(f.l.el); }); if (top) ui.appendChild(top); }
  function refocus(had){ if (had && hand[0]) hand[0].l.el.focus({preventScroll: true}); }

  /* the explanation with the question under it. Too long for this phone: without the question, and at last only the short one */
  function under(){ return '<small class="gq">' + (asks && form ? md(form.q) : md(ex.q)) + "</small>"; }
  function fits(){ return floor0() - least() >= LOW(); }
  function tell(mood, long, short){ S.say(long + under(), mood); if (!fits()) S.say(long, mood); if (!fits() && short) S.say(short, mood); }

  /* ---------- a card goes up on the board ---------- */
  function right(){ return asks ? its[form.ans] : its[seq[n]]; }
  function goal(){ return asks ? asks.key(form.ans) : isOrder ? right().t : right()[1]; }
  function isRight(f){ return f.t === goal(); }
  function slot(f){ if (form) return [S.W / 2, asks && form.dir < 0 ? form.y - form.h / 2 + 12 + f.h / 2 : form.y + Math.max(0, form.h / 2 - 7)]; return [S.W / 2, V.ys + 16 + sum(board()) + f.h / 2]; }
  function give(f){ S.busy = true; f.had = document.activeElement === f.l.el; f.l.el.classList.add("up"); snd.slide(); var ok = isRight(f); fly(f, .24, function(){ return slot(f); }, 6, function(){ f.held = true; f.l.el.setAttribute("data-free", ""); if (ok) good(f); else bad(f); }); }
  function free(f){ f.held = false; f.l.el.classList.remove("up", "no"); f.l.el.removeAttribute("data-free"); }
  function good(f){ var why, d, had = f.had, w, p; f.had = false; snd.pin(); at.right = S.t; miss = 0; S.burst(f.x, f.y, ["#ffffff", "#ffd65c", "#cfe6fb"], 9);
    if (asks){ why = asks.yes(form); H.snd.good(3 + askN); tell("yay", why, "<b>Yes!</b>"); V.last = why; free(f); hand.forEach(function(q){ if (q !== f) q.l.el.style.opacity = .35; }); S.after(.75, function(){ if (asks.list.length) nextAsk(had); else finish(why); }); return; }
    p = its[seq[n]]; why = isOrder ? p.why : p[2]; H.snd.good(n); n++;
    if (back){ free(f); if (!S.rm) fly(f, .26, null, 6); else { f.x = f.tx; f.y = f.ty; } } else { hand.splice(hand.indexOf(f), 1); f.l.off(); }
    d = done(n - 1); if (form){ d.x = form.x; d.y = form.y; form.l.off(); form = null; } else { d.x = f.x; d.y = f.y; } size(d); tray.push(d);
    var due = howls.indexOf(n) > -1 && n < total, big = R === 2 && n === total; if (!isOrder && n < total){ newForm(); goals(); form.x = form.tx; form.y = form.ty; } else goals();
    w = isOrder ? "<b>Card " + n + ".</b> " + md(why || "That’s right.") : "<b>" + md(p[0]) + " → " + md(p[1]) + "</b>" + (why ? "<br>" + md(why) : ""); if (due) S.q = "<b>" + md(ex.q) + "</b><br>“" + (R === 0 || R === 2 && total < 4 ? "Sorry! Tap a snowy card to brush it off." : isOrder ? "Sorry! The wind has mixed your cards." : R === 1 ? "Sorry! The wind has brought every answer back." : "Sorry! The wind has mixed your cards.") + "”"; else if (!due && n < total) S.q = "<b>" + md(ex.q) + "</b><br>“" + (isOrder ? "Which card comes next?" : "Which card belongs to this one?") + "”";
    tell("yay", w, "<b>Right!</b> " + md(why || "")); V.last = md(why || ""); if (S.rm) snap(); put(); tabs(); refocus(had);
    if (due || big){ at.hold = S.t; snd.hold(); S.after(big ? .7 : .45, function(){ howlNow(had, big); }); } else S.after(.22, function(){ if (n < total) S.busy = false; else finish(V.last); }); }

  /* AWOOOO! Snow on everything that is finished, and from round 2 on the wind plays with the open cards */
  function howlNow(had, last){ var k = last ? 2 : R === 1 ? 1 : 0, mix = R > 0 && !last; hk = k; at.howl = S.t; count++; snd.howl(k); tray.forEach(function(f, i){ S.after(.16 + i * .09, function(){ if (tray.indexOf(f) > -1 && f.snow < 0){ snow(f, true); snd.pff(); } }); });
    if (last){ S.after(1.15, function(){ startAsks(had); }); return; }
    if (mix) S.after(.12, function(){ var me = document.activeElement; if (!isOrder && R === 1 && !back){ var was = hand.length, L = its.map(function(q, i){ return i; }).filter(function(i){ return !hand.some(function(f){ return f.t === its[i][1]; }); }), N = []; L.forEach(function(i){ if (N.some(function(f){ return f.t === its[i][1]; })) return; var f = card({i: i, t: its[i][1]}); size(f); f.x = -S.W; f.y = V.yf + 20; N.push(f); }); if (floor0() - least() < LOW()){ N.forEach(function(f){ f.l.off(); }); hand.length = was; } else back = true; if (!back) S.q = S.q.replace("brought every answer back", "mixed your cards"); }
      var before = hand.slice(); do { hand = deal(hand); } while (hand.length > 1 && hand.every(function(f, i){ return f === before[i]; })); tabs(); goals(); hand.forEach(function(f, i){ fly(f, .5 + i * .03, null, 10 + i * 5 % 14, null, i % 2 ? 9 : -8, S.W * (.3 + (i * 3 % 4) * .09)); }); put(); if (me && me.isConnected && me.focus) me.focus({preventScroll: true}); });
    S.after(.75, function(){ S.busy = false; }); }

  /* ---------- round 3: "What came before this one?" ---------- */
  function startAsks(had){ var L = [], a, b, C; tray.forEach(function(f){ f.l.off(); }); tray = []; if (drift){ drift.l.off(); drift = null; } hand.forEach(function(f){ f.l.off(); }); hand = [];
    if (isOrder){ a = 1 + Math.floor(Math.random() * (total - 1)); L.push({show: a, ans: a - 1, dir: -1}); C = its.map(function(q, i){ return i; }).filter(function(i){ return i < total - 1 && i !== a && i + 1 !== a && i + 1 !== a - 1; }); if (C.length){ b = H.shuffle(C)[0]; L.push({show: b, ans: b + 1, dir: 1}); } }
    else { C = H.shuffle(its.map(function(q, i){ return i; })).filter(function(i){ return its.filter(function(p){ return p[1] === its[i][1]; }).length === 1; }); C.slice(0, 2).forEach(function(i){ L.push({show: i, ans: i, dir: 1}); }); if (!L.length){ finish(V.last); return; } }
    asks = {list: L, key: function(i){ return isOrder ? its[i].t : its[i][0]; }, yes: function(q){ var p = its[q.ans]; return isOrder ? "<b>Yes! First card " + (q.dir < 0 ? q.ans + 1 : q.ans) + ", then card " + (q.dir < 0 ? q.ans + 2 : q.ans + 1) + ".</b> " + md(p.why || "") : "<b>Yes! " + md(p[0]) + " → " + md(p[1]) + "</b>" + (p[2] ? "<br>" + md(p[2]) : ""); }}; nextAsk(had); }
  function nextAsk(had){ var q = asks.list.shift(), O, me; askN++; miss = 0; hand.forEach(function(f){ f.l.off(); }); hand = []; if (form) form.l.off();
    form = {i: q.show, ans: q.ans, dir: q.dir, x: 0, y: 0, k: 1, r: 0, q: isOrder ? q.dir < 0 ? "Which card comes right before this one?" : "Which card comes right after this one?" : "Which card did this one belong to?"};
    form.l = S.lab("<em>" + form.q + "</em>" + H.word(isOrder ? its[q.show].t : its[q.show][1]) + "<u" + (q.dir < 0 ? ' class="a"' : "") + ">?</u>", "fq"); 
    O = H.shuffle(its.map(function(p, i){ return i; }).filter(function(i, j, L){ return i !== q.ans && (!isOrder || i !== q.show && its[i].t !== its[q.show].t) && asks.key(i) !== asks.key(q.ans); })).slice(0, 2);
    H.shuffle([q.ans].concat(O)).forEach(function(i){ card({i: i, t: asks.key(i)}); }); S.ask("<b>" + form.q + "</b><br>“" + (askN === 1 ? "I can’t see it under all this snow!" : "And one more!") + "”"); V.sm = false; sizes();
    while (hand.length > 2 && floor0() - least() < LOW()){ me = hand.filter(function(f){ return !isRight(f); })[0]; hand.splice(hand.indexOf(me), 1); me.l.off(); }
    goals(); snap(); if (!S.rm) hand.forEach(function(f, i){ f.y = S.H + 16 + i * 22; }); put(); tabs(); refocus(had); S.after(.25, function(){ S.busy = false; }); }

  /* the wrong card: everybody is puzzled, and it slides back down */
  function bad(f){ var g = right(), mine = "**" + plain(f.t) + "**", hint = (isOrder ? g.why : g[2]) || "", long, ok, short; miss++; wrongs++; at.wrong = S.t; snd.hm(); f.l.el.classList.add("no");
    if (asks) long = miss > 1 ? "“Hm?” It’s this one: **" + plain(asks.key(form.ans)) + "**. " + hint : "“Hm?” Not this one: " + mine + (hint ? ". A hint for the right card: " + hint : ".");
    else if (miss > 1) long = (isOrder ? "“Hm?” Card " + (n + 1) + " is this one: **" + plain(g.t) : "“Hm?” This one needs: **" + plain(g[1])) + "**. " + hint;
    else long = isOrder ? "“Hm?” Not yet! This one comes later: " + mine + (hint ? ". A hint for card " + (n + 1) + ": " + hint : ".") : "“Hm?” That belongs to another card: " + mine + (hint ? ". A hint for this one: " + hint : ".");
    short = "“Hm?” " + (hint ? "A hint: " + hint : "Not that one."); long = long.replace(/([.!?…]”?)(\*\*)\.( |$)/g, "$1$2$3");
    S.after(.3, function(){ ok = B.miss(long, under()); if (ok){ if (!fits()) S.say(md(long), "oops"); if (!fits()) S.say(md(short), "oops"); snd.plop(); S.after(.35, function(){ var h = f.had; f.had = false; f.held = false; f.l.el.classList.remove("up"); fly(f, .26, null, 0, function(){ S.after(.5, function(){ f.l.el.classList.remove("no"); }); }); S.after(.28, function(){ S.busy = false; if (h) f.l.el.focus({preventScroll: true}); }); }); return; }
      f.held = false; if (S.rm){ wipeAll(); return; } all().forEach(function(q, i){ fly(q, .8 + i * .05, function(){ return [q.tx + S.W * 1.3, q.ty - 30]; }, 20, null, i % 2 ? 14 : -12); }); S.after(.95, wipeAll); }); }
  function wipeAll(){ all().forEach(function(f){ f.l.off(); }); hand = []; tray = []; form = null; drift = null; goals(); if (S.rm) snap(); }

  /* the round is solved: the snow is brushed off, and the whole talk is on the board */
  function finish(why){ S.busy = true; if (R === B.total - 1){ wipeAll(); at.end = S.t; SEAT.concat(0, 0).forEach(function(q, i){ if (i < 6) S.after(.9 + i * .32, function(){ snd.aww(i); }); }); B.clear(why); return; }
    wipeAll(); asks = null; B.clear(why); V.pad = 0; V.gap = 5; tray = its.map(function(q, j){ var f = done(j); size(f); return f; }); goals(); if (S.rm || true) board().forEach(function(f){ f.x = f.tx; f.y = f.ty; }); put(); tabs(); snd.brush(); }
  G.next = function(){ if (!ex || S.busy || drag || !hand.length || !asks && n >= total) return null; var f = hand.filter(isRight)[0]; return f ? f.l.el : null; };
  G.wrong = function(){ if (!ex || S.busy || drag || !asks && n >= total) return null; var f = hand.filter(function(q){ return !isRight(q); })[0]; return f ? f.l.el : null; };
  G.step = function(dt){ if (V.ys == null) return; goals(); if (S.rm) snap(); else { var e = Math.min(1, dt * 9); V.ys += (V.ty - V.ys) * e; V.yf += (V.tf - V.yf) * e; if (Math.abs(V.ys - V.ty) < .4) V.ys = V.ty; if (Math.abs(V.yf - V.tf) < .4) V.yf = V.tf; all().forEach(function(f){ move(f, dt); }); } idle += dt; put(); };

  /* ---------- the picture ---------- */
  var box = A.box, ob = A.ob, disc = A.disc, UP = 220;
  function since(k){ return S.t - at[k]; }
  function hash(a, b){ return A.hash(a, b); }
  /* sky, mountains, firs */
  function sky(){ var W = S.W, i, j, x, g = A.g(); ["#a3d1ef", "#abd5f0", "#b3d9f2", "#bbddf3", "#c3e1f5", "#cbe5f6", "#d3e9f8", "#dbeef9"].forEach(function(c, k){ var y = 20 + k * 20; box(0, k ? y : 0, W, UP, c); if (k) for (i = 0; i < W; i += 4) box(i, y - 2, 2, 2, c); });
    [[.16, 58, "#a9bfd9", "#c3d4e8"], [.86, 70, "#a9bfd9", "#c3d4e8"], [.36, 84, "#98b0cd", "#b4c8e0"]].forEach(function(m, k){ for (j = 0; j < m[1]; j++){ var l = Math.round((m[1] - j) * .95 + hash(j, k) * 2), r = Math.round((m[1] - j) * .95 + hash(k, j) * 2), y = UP - 34 - j; x = Math.round(W * m[0]); box(x - l, y, l, 1, m[3]); box(x, y, r, 1, m[2]); if (j > m[1] * .55){ for (i = -l; i < r; i += 2) if (j > m[1] * .55 + hash(i, k) * 12) box(x + i, y, 2, 1, i < 0 ? "#ffffff" : "#e6eff8"); } } });
    box(0, UP - 36, W, 36, "#e8f0f9"); for (i = 0; i < W; i += 1) box(i, UP - 37 - Math.round(Math.sin(i * .07) * 2 + 2), 1, 5, "#f6fafe"); for (i = 0; i < 9; i++){ var N = root.MapScenery; if (!N) break; x = Math.round((i + .4) * W / 9 + hash(i, 3) * 8); g.drawImage(N.fir(N.FIRS, i, true), x - 13, UP - 64 + (i * 5) % 9); } }
  function snowField(){ var W = S.W, H0 = S.H + 20, i, x, y; box(0, 0, W, H0, "#eef4fb"); for (y = 0; y < H0; y += 4) for (x = 0; x < W; x += 4){ var k = hash(x >> 3, y >> 3); if (k > .86) box(x, y, 4, 4, "#f8fbfe"); else if (k < .13) box(x, y, 4, 4, "#e4edf7"); } for (i = 0; i < W * H0 / 260; i++){ x = hash(i, 41) * W | 0; y = hash(i, 42) * H0 | 0; box(x, y, 3, 1, "#cfdff0"); if (i % 3 === 0) box(x + 1, y - 1, 1, 1, "#ffffff"); } }
  function lantern(x, y, sw){ box(x, y - 5, 1, 4, K); x += sw; ob(x - 3, y, 7, 8, "#ffe07a"); box(x - 2, y + 1, 2, 3, "#fffcf0"); box(x - 4, y - 1, 9, 1, K); ob(x - 2, y - 2, 5, 1, "#8a5230"); }
  function stage(ys){ var W = S.W, sW = Math.min(W - 28, 176), x0 = Math.round((W - sW) / 2), x1 = x0 + sW, d = V.deck, e = V.eave, y0 = Math.max(e, -2), u = since("howl"), rock = !S.rm && u >= 0 && u < 1.8 ? Math.sin(u * 13) * (1.8 - u) * 2.4 : S.rm ? 0 : Math.sin(S.t * 1.1) * .6, i, j, h = d - y0, cx = V.cx;
    ob(x0 + 4, y0, sW - 8, h, "#33406e"); for (i = 0; i < 7; i++) box(x0 + 8 + i * (sW / 7), y0, 2, h, "#2d3963"); for (i = 0; i < 16; i++){ var X = x0 + 18 + hash(i, 5) * (sW - 38), Y = d - 46 + hash(i, 6) * 34; if (Y > 0){ box(X, Y, 1, 1, "#fff3c4"); if (i % 4 === 0){ box(X - 1, Y, 3, 1, "#cfd6f2"); box(X, Y - 1, 1, 3, "#cfd6f2"); box(X, Y, 1, 1, "#fffbe6"); } } }
    /* a painted snow hill on the backdrop, and the prop moon on its string */ for (i = x0 + 4; i < x1 - 4; i++){ var hh = 7 + Math.round(Math.sin(i * .06 + 1) * 4); box(i, d - hh, 1, hh, "#7f93c4"); box(i, d - hh, 1, 1, "#a9b9de"); }
    var m0 = Math.min(cx + 52, x1 - 35), mx = Math.round(m0 + rock * 1.6), my = d - 36; for (j = y0; j < my - 7; j++) box(m0 + rock * 1.6 * (j - e) / Math.max(1, my - 7 - e), j, 1, 1, "#d9c48a"); disc(mx, my, 9, 9, K); disc(mx, my, 8, 8, "#ffe07a"); disc(mx - 1, my - 1, 6, 6, "#fff0ae"); disc(mx + 3, my + 3, 1, 1, "#e8bc50"); disc(mx - 3, my + 2, 1, 1, "#ecc860"); box(mx + 2, my - 4, 2, 1, "#ecc860");
    /* curtains */ [0, 1].forEach(function(s){ for (j = 0; j < h; j++){ var Y = y0 + j, q = (Y - e) / (d - e), w = Math.round(q < .62 ? 20 - q * 14 : 11.4 + (q - .62) * 10), xx = s ? x1 - 4 - w : x0 + 4; box(s ? xx - 1 : xx + w, Y, 1, 1, K); for (i = 0; i < w; i++) box(xx + i, Y, 1, 1, (s ? w - i : i) % 5 === 4 ? "#9e3a2a" : (s ? w - i : i) % 5 === 1 ? "#d2654e" : "#c0503c"); } var ty = Math.round(e + (d - e) * .62); if (ty > 0){ ob(s ? x1 - 16 : x0 + 4, ty, 12, 2, "#ffd65c"); } });
    if (e > -9) for (i = 0; i * 11 < sW - 8; i++){ var ww = Math.min(11, sW - 8 - i * 11); for (j = 0; j < 9; j++){ var a = Math.round(Math.sqrt(Math.max(0, 1 - j * j / 81)) * 5.5); box(x0 + 9 + i * 11 - a, e + j, Math.min(a * 2, ww + 1), 1, j > 7 ? K : i % 2 ? "#c0503c" : "#d2654e"); } box(x0 + 5 + i * 11, e + 6, ww - 2, 1, "#ffd65c"); box(x0 + 3 + i * 11, e, 2, 6, "#9e3a2a"); }
    /* posts and roof */ [x0, x1 - 5].forEach(function(p){ ob(p, Math.max(-2, e - 2), 5, d - Math.max(-2, e - 2), "#a8683f"); box(p, Math.max(-2, e - 2), 1, d - e + 2, "#d09a66"); });
    if (e > 0){ var rn = 27; roof(A, x0 - 7, e - 9, sW + 14, rn, (sW + 14) / 2 / rn * .97); ob(x0 - 5, e - 8, sW + 10, 7, "#a8683f"); box(x0 - 5, e - 8, sW + 10, 1, "#d09a66"); for (i = x0 - 7; i < x1 + 7; i++){ var dr = Math.round(2 + Math.sin(i * .5) + Math.sin(i * .21) * 1.4); box(i, e - 9, 1, dr + 1, "#8aa6c4"); box(i, e - 9, 1, dr, "#ffffff"); }
      /* how many howls today? */ var t = "HOWLS TODAY", w2 = wide(t) + 23, sx = Math.round(cx - w2 / 2), sy = Math.max(1, e - 18); if (e >= 6){ ob(sx, sy, w2, 13, "#fff1d0"); box(sx, sy, w2, 1, "#ffffff"); write(A, t, sx + 4, sy + 4, K); var hop = !S.rm && u >= 0 && u < .3 ? Math.round(Math.sin(u / .3 * Math.PI) * Math.min(4, sy)) : 0, c = String(count % 100); ob(sx + w2 - 14, sy + 2 - hop, 12, 9, "#b03424"); write(A, c, sx + w2 - 8 - wide(c) / 2, sy + 4 - hop, "#fffcf0"); } }
    lantern(x0 - 3, Math.max(e + 4, 12), Math.round(rock * .7)); lantern(x1 + 2, Math.max(e + 4, 12), Math.round(rock * .7));
    /* the floor, and the steps in front of it */ var f = V.front; ob(x0 - 3, d, sW + 6, f, "#a8683f"); box(x0 - 3, d, sW + 6, 3, "#d09a66"); box(x0 - 3, d + 3, sW + 6, 1, "#7a4a2c"); for (i = x0 + 8; i < x1; i += 13) box(i, d + 4, 1, f - 4, "#8a5230"); if (f > 8) for (i = 0; i < 3; i++){ var k = Math.round(f / 3); ob(cx - 18 - i * 2, d + 2 + i * k, 26 + i * 4, k, "#c98a5a"); box(cx - 18 - i * 2, d + 2 + i * k, 26 + i * 4, 1, "#e6b888"); }
    for (i = x0 - 6; i < x1 + 6; i++){ if (Math.abs(i - cx + 5) < 20) continue; var b = Math.round(3 + Math.sin(i * .3) * 1.4 + Math.sin(i * .13)); box(i, d + f - b + 2, 1, 1, "#a9c0da"); box(i, d + f - b + 3, 1, b, "#f4f8fd"); } }
  function lectern(x, d){ ob(x - 5, d - 15, 10, 15, "#a8683f"); box(x - 5, d - 15, 2, 15, "#c98a5a"); ob(x - 7, d - 1, 14, 2, "#8a5230"); ob(x - 8, d - 18, 15, 3, "#d09a66"); box(x - 6, d - 20, 11, 2, "#fffdf4"); box(x - 7, d - 20, 1, 2, K); box(x + 5, d - 20, 1, 2, K); box(x - 6, d - 21, 11, 1, K); box(x - 1, d - 11, 3, 4, "#ffd65c"); box(x - 2, d - 10, 5, 2, "#ffd65c"); }
  /* a bubble whose little tail points left, at the speaker */
  function bubble(t, x, y){ var w = wide(t) + 7; x = Math.round(Math.min(x, S.W - w - 3)); y = Math.round(Math.max(2, y)); ob(x, y, w, 11, "#fffcf0"); box(x - 3, y + 5, 2, 3, K); box(x - 2, y + 6, 2, 1, "#fffcf0"); box(x - 1, y + 5, 1, 2, "#fffcf0"); write(A, t, x + 4, y + 3, K); }
  function say2(t, x, y){ var w = wide(t) + 6; x = Math.round(clamp(x - w / 2, 2, S.W - w - 2)); y = Math.round(Math.max(1, y)); ob(x, y, w, 9, "#fffcf0"); box(x + (w >> 1) - 1, y + 9, 3, 1, K); box(x + (w >> 1), y + 9, 1, 1, "#fffcf0"); box(x + (w >> 1), y + 10, 1, 1, K); write(A, t, x + 3, y + 2, K); }
  /* winter hats. They fly up when he howls, and land again */
  function hat(q, x, base, flip, i){ var h = HEAD[q]; if (!h) return; var z = H.CR.size(q), X = Math.round(x - z[0] / 2) + (flip ? z[0] - 1 - (h[0] + 1) : h[0] + 1), Y = base - z[1] + 2 + h[1], u = since("howl") - .1 - i * .04, air = 0, C = [["#d9644a", "#b84a34"], ["#4a7fb5", "#34608f"], ["#e0a030", "#b87c1c"], ["#8a5a9e", "#6a417c"]][i % 4]; X = Math.round(X); if (!S.rm && u > 0 && u < 1.15){ air = Math.sin(u / 1.15 * Math.PI); X += Math.round(Math.sin(u * 12) * 3); Y -= Math.round(air * (18 + hk * 9)); } Y += 2; if (cheerful() && !(u > 0 && u < 1.15)) Y -= S.rm ? 6 : 3 + Math.round(Math.abs(Math.sin(S.t * 4 + i * 1.3)) * 6);
    if (i % 3 === 2){ ob(X - 3, Y - 7, 7, 6, "#4a4056"); box(X - 3, Y - 7, 2, 6, "#6a5f78"); box(X - 3, Y - 3, 7, 1, "#d9644a"); ob(X - 5, Y - 1, 11, 1, "#4a4056"); return; }
    ob(X - 3, Y - 6, 7, 4, C[0]); box(X - 2, Y - 7, 5, 1, C[0]); box(X - 2, Y - 8, 5, 1, K); box(X + 2, Y - 6, 2, 4, C[1]); ob(X - 4, Y - 3, 9, 2, "#fffcf0"); box(X - 4, Y - 2, 9, 1, "#dbe6f2"); ob(X, Y - 10, 2, 2, "#fffcf0"); }
  function seats(){ var L = [], x = 23, end = V.cx - 30, k = 0, right = S.W - 2, left = V.cx + 20; if (at.end > 0) x = 3; SEAT.forEach(function(q){ var z = H.CR.size(q)[0]; if (x + z <= end){ L.push({w: q, z: z, x: x + z / 2, f: false}); x += z + 2; } else if (right - z >= left){ L.push({w: q, z: z, x: right - z / 2, f: true}); right -= z + 2; } }); V.sit = L; }
  function cheerful(){ return B.phase === "between" || B.phase === "end" || S.over; }
  function crowd(q, i, x, y, flip){ var u = since("howl") - i * .04, r = since("right"), w = since("wrong"), end = at.end > 0 && S.t - at.end > .8, mode = u > 0 && u < .9 ? "oops" : cheerful() ? "happy" : "rest", up = S.rm ? 0 : r > 0 && r < .5 ? Math.abs(Math.round(Math.sin((r + i * .05) / .25 * Math.PI) * 3)) : 0; root.ChickPix.shadow(x, y, 9, 2); A.use(S.g); S.critter(q, mode, x, y - up, {flip: flip, shadow: false, phase: i * .7, fx: false}); hat(q, x, y - up, flip, i);
    var h = y - H.CR.size(q)[1] - 21; if (w > .1 && w < 1.3 && i % 2 === 0) say2("?", x, h); if (hk > 0 && u > 1.4 + (hk > 1 ? i % 2 * .75 : 0) && u < (hk > 1 ? 2.1 + i % 2 * .75 : 2.6) && (hk > 1 || i === 1)) say2(hk > 1 ? "AWOO!" : "AWOO?", x, h - (i % 2) * 6); var all8 = V.sit.length + FAR.length; if (end && i === (S.rm ? 0 : Math.floor(S.t * 1.3) * 5 % all8)) say2(["AWOO!", "AWOOO!", "AWOO"][i % 3], x, h - (i % 2) * 4); }
  function frost(){ var d = V.deck, x = V.cx - 20, u = since("howl"), h = since("hold"), end = at.end > 0 && S.t - at.end > .5, long = hk === 2 ? 1.5 : hk ? 1.2 : .95, loud = u >= 0 && u < long, o = {shadow: false, fx: false}, mode = "rest", z = H.CR.size("husky"), quake = 0, idleT = idle % 6, t = "", bury0 = 0;
    if (cheerful()) mode = "happy"; if (B.phase === "lost") mode = "oops"; if (B.phase === "between" || B.phase === "end" && !end) o.f = S.rm ? 4 : Math.floor(S.t / .08) % 8;
    if (loud){ mode = "happy"; o.f = 8 + Math.min(20, Math.floor(u / .06)); if (S.rm) o.f = 14; } else if (end){ mode = "happy"; o.f = S.rm ? 14 : 8 + Math.floor((S.t - at.end - .5) / .08) % 34; o.fx = true; if (o.f >= 34) o.f = 4; }
    else if (h >= 0 && h < .75 && u > 2 || B.phase === "hello" && idleT > 2.4 && idleT < 3.8){ quake = S.rm ? 0 : Math.round(Math.sin(S.t * 48)); t = B.phase === "hello" ? "AW..." : hk > 1 || R === 2 && n === total ? "OH NO..." : "AW..."; } else if (B.phase === "hello" && idleT >= 3.8 && idleT < 5.2) t = "PHEW!"; else if (since("wrong") > 0 && since("wrong") < 1.4) t = "HM?"; else if (since("right") < .8 && u > 3) t = "YES!";
    if (S.rm && B.phase === "hello") t = "AW...";
    S.critter("husky", mode, x + quake, d, o); A.use(S.g); V.mx = x - z[0] / 2 + 23; V.my = d - z[1] + 10;
    /* the snow from the roof always finds him: a cap, a scarf, and at last a snowman with ears */
    var fall = long + .12, off = hk === 2 ? 3.6 : 2.7; if (u >= fall - .2 && u < fall && !S.rm){ var yy = d - 60 + (u - fall + .2) / .2 * 30; heap(A, x + 7, yy, 8 + hk * 3, 6 + hk * 2, 1); } if (u >= fall && u < off){ if (hk === 0){ heap(A, x + 7, d - z[1] + 5, 8, 6, 2); t = "SORRY!"; } else { heap(A, x + 1, d, 19, hk === 1 ? 15 : z[1] - 5, 2); if (hk === 2){ box(V.mx - 3, d - 14, 2, 2, K); box(V.mx - 9, d - 14, 2, 2, K); ob(V.mx - 5, d - 11, 2, 1, K); } t = hk === 1 ? "OOPS..." : "I’M FINE."; } if (Math.abs(u - fall) < .05 && !V.pl){ V.pl = 1; snd.plop(); S.burst(x + 7, d - 20, ["#ffffff", "#dbe8f5", "#a9c6e2"], 16); } }
    else if (V.pl && u >= off){ V.pl = 0; snd.brush(); S.burst(x + 5, d - 14, ["#ffffff", "#dbe8f5", "#a9c6e2"], 20); }
    var w = since("wrong"); if (w > .45 && w < 1.7 && u > 2) heap(A, x + 7, d - z[1] + 5, 6, 4, 3); return t; }
  /* the board behind the words, with a row of numbers on top */
  function pin(x, y, r, c){ box(x - r, y - r + 2, 2 * r + 1, 2 * r - 3, c); box(x - r + 1, y - r + 1, 2 * r - 1, 2 * r - 1, c); box(x - r + 2, y - r, 2 * r - 3, 2 * r + 1, c); }
  function boardBox(){ if (!ex || !all().length) return; var y = Math.round(V.ys) + 1, L = board(), last = L[L.length - 1], b = Math.round(hand.length ? V.yf : last ? last.ty + last.h / 2 + 5 : y + 15), W = S.W, w = V.w + 12, x = Math.round((W - w) / 2), i; if (b - y < 14) b = y + 14; [x + 9, x + w - 14].forEach(function(p){ ob(p, b, 5, 4, "#8a5230"); }); ob(x, y, w, b - y, "#a8683f"); box(x, y, w, 1, "#d09a66"); box(x + 2, y + 14, w - 4, b - y - 16, "#8f5735"); box(x, b - 1, w, 1, "#7a4a2c");
    for (i = 0; i < total; i++){ var px = Math.round(W / 2 + (i - (total - 1) / 2) * 17), ok = i < n, now = i === n && B.phase === "play"; pin(px, y + 6, 6, K); pin(px, y + 6, 5, ok ? "#c4e8a8" : now ? "#ffd65c" : "#f3dfc2"); write(A, String(i + 1), px - 1, y + 4, K); }
    for (i = x - 1; i <= x + w; i++){ if (Math.abs(i - W / 2) < total * 8.5 + 3) continue; var h = Math.round(2 + Math.sin(i * .4) + Math.sin(i * .17)); box(i, y - h, 1, 1, "#8aa6c4"); box(i, y - h + 1, 1, h + 1, "#ffffff"); } }
  /* snow on top of a card: lumps along its edge, drawn above the words */
  function cover(f){ var k = S.rm ? 1 : clamp((S.t - f.snow) / .22, 0, 1), x0 = Math.round(f.x - V.w / 2) - 2, x1 = Math.round(f.x + V.w / 2) + 2, y = Math.round(f.y - f.h / 2), b = Math.round(f.y + f.h / 2), i, s = (f.j || 0) * 9; for (i = x0; i < x1; i++){ var e = Math.min(i - x0, x1 - 1 - i), h = Math.round((2.6 + Math.sin(i * .33 + s) * 1.2 + Math.sin(i * .13 + s) * 1.2) * k), d = Math.round((1.4 + Math.sin(i * .47 + s * 2) * 1.6) * k); if (e < 2) h = Math.min(h, e); box(i, y - h - 1, 1, 1, "#5d7898"); box(i, y - h, 1, h + 3, "#ffffff"); if (d > 0 && e > 1){ box(i, b - 1, 1, d + 1, "#cfe0f0"); box(i, b + d, 1, 1, "#5d7898"); } } }
  function overlay(){ if (!top || !top.isConnected) return; var g = top.getContext("2d"), u = since("howl"), i; if (top.width !== S.W || top.height !== S.H){ top.width = S.W; top.height = S.H; } g.clearRect(0, 0, S.W, S.H); A.use(g); g.globalAlpha = 1; tray.forEach(function(f){ if (f.snow > -9) cover(f); }); if (drift) cover({x: drift.x, y: drift.y, h: drift.h, j: 1, snow: -9});
    var last = S.rm ? .9 : hk === 2 ? 1.6 : hk ? 1.35 : 1.15; if (u >= 0 && u < last && at.end < 0){ var out = S.rm ? 0 : clamp((u - last + .3) / .3, 0, 1);
      if (!S.rm){ g.globalAlpha = 1 - out; for (i = 0; i < 26 + hk * 14; i++){ var y = hash(i, 3) * S.H, x = ((hash(i, 4) + u * (1.6 + hash(i, 5))) % 1.3 - .15) * S.W, w = 8 + hash(i, 6) * 26; box(x, y, w, 1, i % 3 ? "#9cc4e4" : "#ffffff"); if (i % 2){ box(x + w, y - 1, 3, 3, "#ffffff"); box(x + w + 1, y + 2, 2, 1, "#9cc4e4"); } } }
      var T0 = hk === 2 ? ["AWOO", "OOOO", "OOOO!"] : hk ? ["AWOOOO", "OOOOO!"] : ["AWOOOO!"], y1 = V.ys + 28, room = Math.max(60, floor0() - V.ys - 8), k = 0, each = [], tot = 0; T0.forEach(function(t){ var s = clamp(Math.floor((S.W - 16) / bigWide(t, 1)), 2, hk === 2 ? 5 : 4); s = Math.min(s, Math.max(2, Math.floor(room / T0.length / 10))); each.push(s); tot += s * 8 + 10; }); y1 = hk ? V.ys + Math.max(6, (room - tot) / 2.6) : V.ys + 14;
      T0.forEach(function(t, q){ var s = each[q], x = S.W / 2 - bigWide(t, s) / 2, i; for (i = 0; i < t.length; i++, k++){ var d = S.rm ? 1 : clamp((u - k * .05) / .16, 0, 1), e = ease(d), ty = y1 + (S.rm ? (i % 2 ? 2 : -2) : Math.sin(u * 13 - k * .9) * 4), s1 = Math.max(1, Math.round(s * (.3 + .7 * e))), w = BIG[t[i]][0].length; if (d > 0 && k / T0.join("").length >= out){ g.globalAlpha = 1; big(A, t[i], V.mx + (x - V.mx) * e, V.my + (ty - V.my) * e, d < 1 ? s1 : s); } x += (w + 1) * s; } y1 += s * 8 + 10; }); g.globalAlpha = 1; }
    A.use(S.g); }
  G.draw = function(g){ var W = S.W, ys = Math.round(V.ys), u = since("howl"), i, t, sh = !S.rm && u >= 0 && u < .5 ? Math.round(Math.sin(u * 60) * 2 * (1 - u * 2)) : 0; V.cx = W >> 1; V.front = clamp(ys - 46, 7, 14); V.deck = ys - 8 - V.front; V.eave = V.deck - 54; seats(); g.save(); if (sh) g.translate(sh, 0);
    g.drawImage(A.still(S, "fsky", sky, W, UP), 0, ys - UP); if (sh) g.drawImage(A.still(S, "fsky", sky, W, UP), sh > 0 ? -W : W, ys - UP); if (ys > UP) box(0, 0, W, ys - UP, "#a3d1ef"); if (ys < 0) box(0, 0, W, S.H, "#eef4fb"); g.drawImage(A.still(S, "ffield", snowField, W, S.H + 20), 0, ys - 10); if (sh) g.drawImage(A.still(S, "ffield", snowField, W, S.H + 20), sh > 0 ? -W : W, ys - 10);
    if (!S.rm) for (i = 0; i < 16; i++){ var fy = (hash(i, 8) * ys + S.t * (7 + i % 4 * 3)) % (ys + 6) - 3, fx = (hash(i, 9) * W + Math.sin(S.t * .8 + i) * 6 + W) % W; if (fy < ys - 4) box(fx, fy, i % 3 ? 1 : 2, i % 3 ? 1 : 2, "#ffffff"); }
    root.ChickPix.use(g); stage(ys); lectern(V.cx + 11, V.deck); t = frost();
    if (at.end > 0){ var e = S.t - at.end, hx = V.cx + 38, jump = S.rm ? 0 : e < .5 ? Math.round(Math.sin(e / .5 * Math.PI) * 14) : 0; S.chick(e < .5 ? "happy" : "cheer", hx, V.deck, {dy: jump}); A.use(g); if (e > 1.2 && (S.rm || Math.floor(S.t * .9) % 2 === 0)) say2("PEEP!", hx, V.deck - 38); }
    var hd = B.phase === "hello" || !all().length; V.sit.forEach(function(q, i){ crowd(q.w, i, q.x, ys - 1, q.f); });
    if (at.end < 0){ S.chick(u >= 0 && u < 1 ? "sad" : B.phase === "lost" ? "sad" : cheerful() ? "cheer" : since("right") < .9 ? "happy" : "rest", 12, ys, {dy: !S.rm && since("right") < .4 ? Math.round(Math.sin(since("right") / .4 * Math.PI) * 6) : 0}); A.use(g); }
    if (hd) FAR.forEach(function(q, k){ var y = ys + 33 + (k >> 1) * 36, x = W * (k % 2 ? .7 : .3) + (k > 1 ? (k % 2 ? 24 : -24) : 0); if (y > floor0() - 10) return; ob(x - 18, y - 2, 36, 5, "#a8683f"); box(x - 18, y - 2, 36, 1, "#d09a66"); ob(x - 14, y + 4, 4, 3, "#8a5230"); ob(x + 10, y + 4, 4, 3, "#8a5230"); crowd(q, V.sit.length + k, x, y - 2, k % 2 === 1); });
    if (t) bubble(t, V.cx + 3, V.deck - 39); boardBox(); g.restore(); A.use(g);
    overlay(); };
  return G; }});
})(window);
