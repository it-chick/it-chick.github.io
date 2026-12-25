/* The boss of Research Skills (Dec 2026): Juniper the owl in the reading room, in the evening: "Lights out in the library".
   match: books lie on the big desk, and each one has lost its catalog card. Give every book its card: it goes back to its place, and Juniper turns a lamp off.
   spot: the lines of a long page lie on the desk. Tap the ones the question asks for.
   Round 1: everything is lit. Round 2: the cards stay on the desk (so there is no easy last one), and after every pair two things go dark. Round 3: the old wires hold only two lamps at a time.
   A dark card can always be lit again for free. Nobody has to remember anything: only what you know counts. */
(function(root){
"use strict";
var K = "#3b2419", INK = "#10132e", GAP = 5;
var COVER = ["#9e3a2a", "#2f5f8a", "#6a417c", "#3c6a3a", "#80560f", "#1f6468"], EDGE = ["#c96a50", "#5f93c0", "#9a70ac", "#6d9e62", "#c0903a", "#4f9a9c"];
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  flap: function(){ for (var i = 0; i < 4; i++) N(i * .11, .08, .13, 900 + i * 90); },
  off: function(){ N(0, .03, .3, 3800); T(620, 0, .05, "triangle", .2, 300); T(330, .05, .2, "sine", .12, 165); },
  on: function(){ N(0, .03, .3, 4200); T(520, 0, .05, "triangle", .2, 760); T(1040, .05, .22, "sine", .08); },
  plink: function(){ T(1500, 0, .09, "sine", .14, 700); N(.02, .05, .14, 5200); },
  card: function(){ N(0, .13, .2, 5000); },
  book: function(){ T(170, 0, .13, "triangle", .5, 90); N(0, .06, .3, 1300); }
};

/* small pixel letters for the sign and the library's name */
var F = {A: ".#.#.#####.##.#", B: "##.#.###.#.###.", H: "#.##.#####.##.#", I: "###.#..#..#.###", L: "#..#..#..#..###", R: "##.#.###.#.##.#", S: ".###...#...###.", Y: "#.##.#.#..#..#.", "!": "###.#"};
function wide(t){ var w = -1, i; for (i = 0; i < t.length; i++) w += F[t[i]].length / 5 + 1; return w; }
function write(A, t, x, y, c){ x = Math.round(x); for (var i = 0; i < t.length; i++){ var G = F[t[i]], w = G.length / 5; for (var j = 0; j < G.length; j++) if (G[j] === "#") A.box(x + j % w, y + (j / w | 0), 1, 1, c); x += w + 1; } }

/* an arched window: how far the edge is from the side, i rows below the top */
function arch(i, r){ return i >= r ? 0 : Math.round(r - Math.sqrt(Math.max(0, r * r - (r - i) * (r - i)))); }

/* ---------- does an exercise fit on this screen? (in px, as the cards really are) ---------- */
function lines(x){ return root.AdvPick.spotLines(x); }
function fit(x){ var P = root.AdvPick, W = Math.min(root.innerWidth || 390, 600), h = root.innerHeight || 780, low = h < 641, L, best = 1e9, q, fl, k, S;
  function tall(t, w, sm){ return Math.max(44, P.lines(t, (w - 34) * (sm ? W < 340 ? .134 : .125 : .106)) * (sm ? W < 340 ? 18.3 : 20 : 23.5) + 13) + 9; }
  function wordy(i){ return 28 + (W < 340 ? 7.6 : 8.1) * Math.max.apply(null, [].concat.apply([], x.pairs.map(function(p){ return p[i].replace(/[*`]/g, "").split(/[\s\-–—\/]+/); })).map(function(w){ return w.length; })); }   /* the longest word has to fit into its column */
  q = 1 + P.lines(x.q, (W - (W < 375 && low ? 28 : 130)) / (low ? 8 : 8.6)); q = Math.max(low ? 96 : 112, (low ? 27 : 34) + Math.max(q, 4) * (low ? 21 : 23.5)); fl = h - 64 - q - 14 - 2 * 56;
  if (x.type === "match"){ if (x.pairs.length < 3 || x.pairs.length > 6) return 9; k = Math.min(x.pairs.length, h < 700 ? 3 : 4);   /* a small phone plays with three pairs */
    for (S = .3; S < .71; S += .05){ var aw = Math.min(W - 14, 540) - 18; if (aw * S < wordy(0) || aw * (1 - S) < wordy(1)) continue; L = x.pairs.map(function(p){ return [tall(p[0], aw * S, true), tall(p[1], aw * (1 - S), true)]; }).sort(function(a, b){ return Math.max(a[0], a[1]) - Math.max(b[0], b[1]); }).slice(0, k); best = Math.min(best, Math.max(P.sum(L.map(function(p){ return p[0]; })), P.sum(L.map(function(p){ return p[1]; })))); } }
  else { L = lines(x); if (x.mono || L.length < 4 || L.length > 6 || L.filter(function(p){ return p.plain; }).length > 1 || !L.some(function(p){ return p.flag; })) return 9; best = P.sum(L.map(function(p){ return tall(p.t, Math.min(W - 16, 500) - 10, true); })) + 16; }
  /* the picker likes match much more, so now and then a page gets a head start (under 1 = "please take this one") */
  return best > fl ? 9 : x.type === "spot" && Math.random() < .15 ? -3 : best > fl - 60 ? 2 : 1; }

var LINES = {hello: "“Hoo! The library is closing, and this desk is a mess. Will you help me tidy up? I’ll turn off the lamps while we work.”", go: "Let’s tidy up!", next: ["", ""],
  lose: "“That was your last egg, but don’t worry. I’ll turn all the lamps back on, and we’ll start this desk again.”",
  later: "“That’s fine! I’m awake all night, so you can come back whenever you like.”", bye: "“Thank you, the library has never looked better! Come back any evening. I’ll leave a lamp on for you.”"};

/* the library at the end of the map: the same arched windows, books and green lamps as inside */
function library(A, CP, cx, y){ var i, j, w, C = ["#c0503c", "#4a7fb5", "#e0a030", "#5e9e58", "#8a5a9e"]; CP.shadow(cx, y, 44, 4);
  A.ob(cx - 42, y - 3, 84, 3, "#d8c8a8"); A.box(cx - 42, y - 3, 84, 1, "#f3e8d0"); A.ob(cx - 39, y - 7, 78, 3, "#e6dac0"); A.box(cx - 39, y - 7, 78, 1, "#fff6e4");
  A.ob(cx - 36, y - 42, 72, 34, "#a8543a"); for (j = 0; j < 8; j++) for (i = 0; i < 12; i++) A.box(cx - 36 + i * 6 + (j % 2 ? 3 : 0), y - 41 + j * 4, i === 11 && j % 2 ? 3 : 5, 1, (i * 3 + j) % 4 ? "#b86248" : "#c67458");
  /* two windows with a lamp and books inside */
  [-22, 21].forEach(function(p){ var x = cx + p - 6; for (i = -1; i < 25; i++){ w = arch(i + 1, 8); A.box(x - 1 + w, y - 36 + i, 15 - w * 2, 1, K); } for (i = 0; i < 24; i++){ w = arch(i, 6); A.box(x + w, y - 36 + i, 13 - w * 2, 1, i < 12 ? "#ffe07a" : "#ffd05c"); } A.box(x + 6, y - 36, 1, 6, K); A.box(x + 4, y - 30, 5, 1, K); A.box(x + 3, y - 29, 7, 2, "#3f8a5c"); A.box(x + 4, y - 27, 5, 1, "#fffbe6"); for (i = 0; i < 5; i++) A.box(x + 1 + i * 2 + (i > 2 ? 1 : 0), y - 20 + i % 2, 2, 7 - i % 2, C[(i + (p > 0 ? 2 : 0)) % 5]); A.box(x, y - 13, 13, 1, K); A.ob(x - 2, y - 11, 17, 2, "#fff6e4"); });
  /* the door */
  for (i = -1; i < 26; i++){ w = arch(i + 1, 9); A.box(cx - 9 + w, y - 34 + i, 18 - w * 2, 1, K); } for (i = 0; i < 26; i++){ w = arch(i, 8); A.box(cx - 8 + w, y - 34 + i, 16 - w * 2, 1, i < 7 ? "#ffd65c" : "#6e4630"); } A.box(cx - 8, y - 27, 16, 1, K); A.box(cx - 1, y - 34, 1, 26, K); [-6, 2].forEach(function(p){ A.box(cx + p, y - 24, 4, 6, "#8c5c3e"); A.box(cx + p, y - 15, 4, 5, "#8c5c3e"); }); A.box(cx - 3, y - 17, 1, 2, "#ffd65c"); A.box(cx + 1, y - 17, 1, 2, "#ffd65c");
  /* columns */
  [-35, -13, 9, 31].forEach(function(p){ A.ob(cx + p, y - 41, 4, 33, "#fff6e4"); A.box(cx + p + 3, y - 41, 1, 33, "#dccfb0"); A.ob(cx + p - 1, y - 43, 6, 2, "#fff6e4"); A.ob(cx + p - 1, y - 10, 6, 2, "#fff6e4"); });
  A.ob(cx - 40, y - 54, 80, 10, "#fff1d6"); A.box(cx - 40, y - 54, 80, 1, "#fffcf4"); A.box(cx - 40, y - 46, 80, 2, "#dccfb0"); write(A, "LIBRARY", cx - wide("LIBRARY") / 2, y - 52, "#8a3a2a");
  for (i = 0; i < 17; i++){ w = 42 - Math.round(i * 2.35); A.box(cx - w - 1, y - 56 - i - 1, w * 2 + 2, 2, K); } for (i = 0; i < 17; i++){ w = 42 - Math.round(i * 2.35); A.box(cx - w, y - 56 - i, w * 2, 1, i < 2 ? "#fffcf4" : "#f0e2c4"); if (w > 6) { A.box(cx - w, y - 56 - i, 4, 1, "#3f7a5c"); A.box(cx + w - 4, y - 56 - i, 4, 1, "#3f7a5c"); } }
  /* an owl looks down from the gable */
  A.box(cx - 5, y - 67, 10, 10, K); A.box(cx - 5, y - 68, 2, 1, K); A.box(cx + 3, y - 68, 2, 1, K); A.box(cx - 4, y - 66, 8, 8, "#b98a5a"); [-3, 1].forEach(function(p){ A.box(cx + p, y - 65, 2, 3, "#ffd65c"); A.box(cx + (p < 0 ? p + 1 : p), y - 64, 1, 1, K); }); A.box(cx - 1, y - 62, 2, 1, "#f28434"); A.box(cx - 2, y - 60, 4, 2, "#f0e2c4");
  /* an owl lamp at the steps */
  var x = cx - 48; CP.shadow(x + 1, y, 5, 2); A.ob(x, y - 18, 2, 18, "#3f5a50"); A.ob(x - 2, y - 2, 6, 2, "#3f5a50"); A.box(x - 4, y - 29, 10, 11, K); A.box(x - 4, y - 31, 2, 2, K); A.box(x + 4, y - 31, 2, 2, K); A.box(x - 3, y - 28, 8, 9, "#ffe07a"); A.box(x - 3, y - 28, 8, 1, "#fff6d0"); A.box(x - 2, y - 26, 2, 2, K); A.box(x + 2, y - 26, 2, 2, K); A.box(x, y - 23, 2, 1, "#f28434"); }

root.AdvBoss.add("owl", {title: "Lights out in the library", types: ["match", "spot"], fit: fit, lines: LINES, land: {h: 84, draw: library}, make: function(S, B, H){
  var A = H.A, md = H.md, clamp = H.clamp, PI = Math.PI, G = {}, V = {ty: 0, y: null, x: 0}, ex = null, R = 0, isM = true, cards = [], total = 0, n = 0, sel = null, lit = [], shelf = [], fly = [], TW = [], top = null, asks = "", both = true, brief = false, recap = null, seedAt = 0, done = [];
  var owl = {x: 0, y: 0, home: true, path: [], flip: false}, me = {sad: -9, joy: -9}, flick = -9, dk = null, L0 = [], lampN = 5, off = 0, offAt = [];
  H.css("owl", ".adv .adv-stage .adv-l.ob,.adv .adv-stage .adv-l.oc{margin:0;max-width:none;min-width:0;will-change:auto;animation:none}.adv-l.ob{color:#fff8e8;padding:6px 16px 9px;background:var(--c);box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 3px 0 var(--e),inset 0 -4px 0 rgba(20,10,20,.32),inset 7px 0 0 rgba(20,10,20,.24),inset 9px 0 0 var(--e),inset -5px 0 0 #fff1d6,inset -7px 0 0 rgba(20,10,20,.3)}"
    + ".adv-l.oc{padding:7px 13px 8px;background:#fffaf0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 4px 0 #e58a78,inset 0 -3px 0 #e6d8bc}"
    + ".adv-l.ob.sel{box-shadow:0 -3px 0 #ffd65c,0 3px 0 #ffd65c,3px 0 0 #ffd65c,-3px 0 0 #ffd65c,0 -6px 0 #3b2419,0 6px 0 #3b2419,6px 0 0 #3b2419,-6px 0 0 #3b2419,inset 0 3px 0 var(--e),inset 0 -4px 0 rgba(20,10,20,.32),inset 7px 0 0 rgba(20,10,20,.24),inset 9px 0 0 var(--e),inset -5px 0 0 #fff1d6,inset -7px 0 0 rgba(20,10,20,.3);z-index:2}.adv-l.oc.sel{background:#ffe48a;z-index:2}"
    + ".adv.sm .adv-l.ob{padding:5px 14px 8px}.adv.sm .adv-l.oc{padding:6px 11px 7px}" + "@media (max-width:339px){.adv.sm .adv-l.ob,.adv.sm .adv-l.oc{font-size:14.5px;line-height:1.26}}" + ".adv-l.ob code{background:rgba(20,10,20,.3);color:inherit;padding:0 4px;border-radius:0}.adv-l.oc code{background:#efe4c8;color:inherit;padding:0 4px;border-radius:0}.adv-l.oc.good{background:#d6edc2;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 4px 0 #94c078,inset 0 -3px 0 #b4d49a}.adv-l.oc.bad,.adv-l.ob.bad{background:#f6b4a4;color:#2b1a12}"
    + ".adv-l.ob.off,.adv-l.oc.off{color:#cfd6ff;background:#2c3364;box-shadow:0 -3px 0 #10132e,0 3px 0 #10132e,3px 0 0 #10132e,-3px 0 0 #10132e,inset 0 3px 0 #434c88,inset 0 -4px 0 #20264e}.adv-l.off>span{display:flex;align-items:center;justify-content:center;gap:8px;font-size:15px;line-height:1;letter-spacing:.16em}.adv-l.off img{width:26px;height:26px;image-rendering:pixelated;display:block}"
    + ".adv-l.oc.found{background:#ffe0d6;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 4px 0 #c4402e,inset 0 -4px 0 #c4402e}.adv-l.oc.line{padding-left:16px;padding-right:16px}.adv-l.oc.plain{background:#e6e0cc;font-weight:400}"
    + ".adv button.adv-l.ob:focus-visible,.adv button.adv-l.oc:focus-visible{outline:4px solid #8fd0ff;outline-offset:3px;z-index:3}"
    + ".adv .adv-stage .adv-l.orec{margin:0;max-width:none;display:block;padding:8px 12px 10px;background:#fffaf0;font-size:14.5px;line-height:1.28;font-weight:400;animation:none}.adv-l.orec p{margin:0;padding:4px 0;text-wrap:balance}.adv-l.orec p+p{border-top:2px dashed #e0cfa8}.adv-l.orec b{color:#8a3a2a}"
    + ".adv-bub small.oq{display:block;margin-top:5px;font-weight:700;font-size:.88em;line-height:1.32}.otop{position:absolute;left:0;top:0;pointer-events:none;z-index:6}");
  function lineFor(i){ var m = B.exs[i] && B.exs[i].type === "match"; return i === 1 ? m ? "“Well done! At the next desk, the cards stay on the table after you use them, and I’ll turn off some of the lamps. I forget that not everybody can see in the dark!”" : "“Well done! At the next desk, I’ll turn off some of the lamps while you read. I forget that not everybody can see in the dark!”" : "“You did that so well! The wires at the last desk are very old, so only two lamps can be on at the same time.”"; }
  LINES.next[0] = lineFor(1); LINES.next[1] = lineFor(2);
  S.small(false);

  /* ---------- little helpers ---------- */
  function box(x, y, w, h, c){ A.box(x, y, w, h, c); } function ob(x, y, w, h, c){ A.ob(x, y, w, h, c); }
  function ease(k){ k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }
  function tw(d, fn, end, wait){ if (S.rm){ if (fn) fn(1); if (end) end(); return; } TW.push({t: -(wait || 0), d: d, fn: fn, end: end}); }
  function dlg(){ return S.g.canvas.closest(".adv"); }
  function plain(h){ var d = document.createElement("div"); d.innerHTML = h; return d.textContent.replace(/\s+/g, " ").trim(); }
  /* how much of the stage these texts cover, in art pixels, with the name board */
  function covers(L){ var w = dlg(), b = w.querySelector(".adv-bub"), c = b.cloneNode(true), m = 0; c.removeAttribute("aria-live"); c.className = "adv-bub"; c.style.cssText = "position:absolute;left:0;right:0;bottom:0;visibility:hidden"; w.querySelector(".adv-wrap").appendChild(c); L.forEach(function(h){ c.querySelector("p").innerHTML = h; m = Math.max(m, c.offsetHeight); }); c.remove(); return Math.max(0, m - w.querySelector(".adv-say").offsetHeight) / S.z + 9; }
  /* the lamp on a dark card */
  var ICON = ""; (function(){ var c = document.createElement("canvas"), g, was = A.g(); c.width = c.height = 13; g = c.getContext("2d"); A.use(g); box(1, 1, 11, 6, INK); box(3, 0, 7, 1, INK); box(3, 1, 7, 1, "#6f8f86"); box(2, 2, 9, 4, "#4f7368"); box(2, 5, 9, 1, "#3b584f"); box(6, 7, 1, 3, "#aab4e8"); box(3, 10, 7, 3, INK); box(4, 11, 5, 1, "#aab4e8"); box(10, 7, 1, 3, "#aab4e8"); A.use(was || S.g); ICON = '<img alt="" src="' + c.toDataURL() + '">'; })();

  /* ---------- texts ---------- */
  /* t with the end mark m, but never two marks; and a short form of a long text */
  function stop(t, m){ t = String(t).trim(); return /[?!…]["”’)]*$|\.["”’]+$/.test(t) ? t : t.replace(/[.,;:]$/, "") + m; }
  function clip(t){ t = String(t).replace(/[*`]/g, "").trim(); return t.length <= 34 ? t : t.slice(0, 32).replace(/\s+\S*$/, "").replace(/[\s,;:(–-]+$/, "") + "…"; }
  /* "Fine. Reporting ..." after "That’s not one of the lines." sounds as if the answer was fine */
  function bare(t){ t = String(t || "").replace(/^(Correct|Fine|Exactly right)[.:]\s+/, ""); return t.charAt(0).toUpperCase() + t.slice(1); }
  function q2(){ return both ? '<small class="oq">' + md(ex.q) + "</small>" : ""; }
  function yay(c){ if (!isM) return "That’s one! " + md(c.why || "") + q2(); var p = c.p; return "<b>" + (brief ? md(clip(p[0])) + " → " + md(clip(p[1])) : md(p[0]) + " → " + md(p[1])) + "</b><br>" + md(p[2] || "Yes!") + q2(); }
  function oops(l, r){ return isM ? (brief ? "That card doesn’t belong to it. " : "“" + md(r.p[1]) + "” doesn’t go with <b>" + md(stop(l.p[0], ".")) + "</b><br>") + md(l.p[2] || "") + q2() : "That’s not one of the lines. " + md(bare(l.why)) + q2(); }

  /* ---------- a round ---------- */
  G.start = function(x, round, again){ ex = x; R = round; isM = ex.type === "match"; n = 0; sel = null; lit = []; shelf = []; fly = []; TW = []; recap = null; done = []; off = 0; offAt = []; owl.path = []; owl.home = true; me.sad = me.joy = flick = -9; cards = []; V.free = V.late = false; V.hold = 0; V.say = null; layer();
    var P = isM ? H.shuffle(ex.pairs.map(function(p, i){ return {i: i, p: p}; })).slice(0, 5) : lines(ex);
    S.g.canvas.style.cursor = ""; deal(P);
    /* a small screen has no room for all of them: one book less */
    while (isM && V.over > 0 && P.length > 3){ cards.forEach(function(c){ c.l.off(); }); P.sort(function(a, b){ return H.len(a.p[0]) + H.len(a.p[1]) - H.len(b.p[0]) - H.len(b.p[1]); }); P.pop(); deal(P); }
    total = lampN = isM ? P.length : P.filter(function(q){ return q.flag; }).length; S.ask(asks); V.y = V.y == null || S.rm ? V.ty : V.y; next(); if (!S.rm){ cards.forEach(function(c, k){ c.k = 0; tw(.3, function(u){ c.k = u; }, null, .04 * k); }); snd.card(); snd.flap(); } show(); var ff = document.fonts; if (ff && ff.status === "loading") ff.ready.then(function(){ if (ex === x && B.phase === "play" && cards.length && !fly.length && top && top.isConnected){ sizes(); show(); } }); var d = dlg(); if (d) d.focus({preventScroll: true}); };
  function tips(k){ var many = k === 1 ? "There is one to find." : "There are " + k + " to find."; return isM ? ["Find the card that belongs to the gold book. You can also tap another book first.", "If a card is too dark to read, tap it to turn its lamp back on.", "Tap a card once to light it. Tap it again to choose it."][R] : ["Tap a line to choose it. " + many, many + " If a line is too dark to read, tap it to turn its lamp back on.", many + " Tap a line once to light it. Tap it again to choose it."][R]; }
  function deal(P){ var a, b; cards = []; asks = "<b>" + md(ex.q) + "</b><br>" + tips(P.filter(function(q){ return q.flag; }).length);
    if (isM){ a = H.shuffle(P); b = H.shuffle(P); a.forEach(function(q, k){ mk(q, 0, k); }); b.forEach(function(q, k){ mk(q, 1, k); }); }
    else P.forEach(function(q, k){ mk(q, 1, k); }); sizes(); }
  function mk(q, side, k){ var c = {side: side, i: q.i, p: q.p, t: q.t, flag: q.flag, why: q.why, plain: q.plain, k: 1, row: k, x: 0, y: 0, dx: 0, st: "", col: isM ? q.i % 6 : 0, dark: R === 2 && side === 1 && !q.plain}; c.html = H.word(isM ? q.p[side] : q.t); c.l = S.lab(c.html, "", c.plain ? null : function(){ tap(c); }); cards.push(c); face(c); }
  function base(c){ return c.side ? "oc" + (isM ? "" : " line") + (c.plain ? " plain" : "") : "ob"; }
  function face(c, m){ var e = c.l.el, s = m || (c.found ? "found" : c.dark ? "off" : c === sel ? "sel" : ""), name = plain(c.html); if (c.st !== s + c.dark){ c.st = s + c.dark; c.l.el.className = "adv-l " + base(c) + (s ? " " + s : ""); e.innerHTML = c.dark ? "<span>" + ICON + "•••</span>" : c.html; if (!c.side){ e.style.setProperty("--c", COVER[c.col]); e.style.setProperty("--e", EDGE[c.col]); } }
    if (!c.plain){ e.setAttribute("aria-label", c.dark ? "Dark " + (isM ? c.side ? "card " : "book " : "line ") + (c.row + 1) + ". Turn its lamp on." : (isM ? c.side ? "Card: " : "Book: " : c.found ? "Found: " : "Line: ") + name); if (!c.side) e.setAttribute("aria-pressed", c === sel ? "true" : "false"); else if (c.found) e.setAttribute("aria-disabled", "true"); } }
  function show(){ cards.forEach(function(c){ face(c, c.mark); }); put(); }
  function layer(){ if (top) top.remove(); top = document.createElement("canvas"); top.className = "otop"; top.setAttribute("aria-hidden", "true"); top.width = S.W; top.height = S.H; top.style.width = S.W * S.z + "px"; top.style.height = S.H * S.z + "px"; var ui = dlg().querySelector(".adv-ui"); ui.appendChild(top); }

  /* ---------- where everything lies ----------
     Two columns: the books and their cards. The one with the longer texts gets more room. The question and every explanation have to fit under the desk. */
  function sizes(){ var z = S.z, aw = Math.min(S.W - 14, isM ? 270 : 236), tries = [[1, 0, 0], [1, 1, 0], [0, 0, 0], [0, 1, 0], [0, 1, 1]], t, b = null, fl, C = [cards.filter(function(c){ return !c.side; }), cards.filter(function(c){ return c.side; })], r, need, el = cards.map(function(c){ return c.l.el; });
    cards.forEach(function(c){ c.l.el.style.height = ""; c.l.el.className = "adv-l " + base(c); c.l.el.innerHTML = c.html; c.st = "?"; });
    for (t = 0; t < tries.length; t++){ if (S.W < 170 && !tries[t][1]) continue; both = !!tries[t][0]; S.small(!!tries[t][1]); brief = !!tries[t][2]; b = null;
      for (r = isM ? .3 : 1; r < 1.01; r += .04){ if (isM && r > .71) break; var wl = isM ? Math.round((aw - 9) * r) : 0, wr = isM ? aw - 9 - wl : aw; cards.forEach(function(c){ c.l.el.style.width = (c.side ? wr : wl) * z + "px"; }); var hs = cards.map(function(c){ return Math.ceil(Math.max(44, c.l.el.offsetHeight) / z); }), bad = el.some(function(e, i){ var p = e.firstElementChild, sm = tries[t][1]; return isM && p && p.offsetWidth > e.clientWidth - (cards[i].side ? sm ? 22 : 26 : sm ? 28 : 32); })   /* a long word must not touch the edge */, sum = [0, 0]; cards.forEach(function(c, i){ sum[c.side] += hs[i] + GAP; }); var m = Math.max(sum[0], sum[1]) + (bad ? 999 : 0) + Math.abs(r - .46) * 8; if (!b || m < b.m) b = {m: m, wl: wl, wr: wr, hs: hs, sum: sum, h: Math.max(sum[0], sum[1])}; if (!isM) break; }
      var texts = [asks]; if (isM) C[0].forEach(function(c){ texts.push(yay(c)); C[1].forEach(function(d){ if (d.i !== c.i) texts.push(oops(c, d)); }); }); else cards.forEach(function(c){ if (!c.plain) texts.push(c.flag ? yay(c) : oops(c)); });
      fl = S.H - covers(texts); need = b.h + 16 + 38; V.over = need - fl; if (V.over <= 0) break; }
    var free = Math.max(0, fl - need), rows = Math.max(C[0].length, C[1].length), pad = clamp(Math.floor(free * .25 / rows), 0, 5), gap = GAP + clamp(Math.floor(free * .28 / rows), 0, 6); free -= rows * (pad + gap - GAP);
    V.ty = Math.round(38 + Math.min(free, 112) - clamp(V.over, 0, 8)); var area = b.h + rows * (pad + gap - GAP), y0 = V.ty + 15 + Math.max(0, free - 112) * .4, xl = Math.round((S.W - aw) / 2);
    C.forEach(function(L, s){ var h = L.reduce(function(a, c){ return a + b.hs[cards.indexOf(c)] + pad; }, 0), sp = L.length ? (area - gap - h) / Math.max(1, L.length - 1) : 0, y = y0; sp = Math.min(sp, gap + 14); if (L.length) y += (area - gap - h - sp * (L.length - 1)) / 2; L.forEach(function(c){ c.w = s ? b.wr : b.wl; c.h = b.hs[cards.indexOf(c)] + pad; c.x = s ? xl + aw - b.wr / 2 : xl + b.wl / 2; c.y = y + c.h / 2; y += c.h + sp; var e = c.l.el; e.style.width = c.w * z + "px"; e.style.height = Math.round(c.h * z) + "px"; c.l.w = c.w * z; c.l.h = Math.round(c.h * z); }); }); }
  function put(){ cards.forEach(function(c){ var e = c.l.el, k = c.k; e.style.transform = "translate(" + Math.round((c.x + c.dx) * S.z - c.l.w / 2) + "px," + Math.round((c.y + (c.dy || 0)) * S.z - c.l.h / 2 + (1 - ease(k)) * 16) + "px)" + (c.s ? " scale(" + c.s.toFixed(3) + ")" : ""); e.style.opacity = k < 1 ? ease(k) : ""; }); }
  /* no cards on the desk: before the start, between the rounds and at the end. What was solved lies there on one sheet, if there is room */
  function calm(){ var fl = S.floor() - 9, h; if (done.length && !recap && B.phase !== "lost"){ recap = S.lab(done.map(function(c){ return "<p>" + (isM ? "<b>" + md(c.p[0]) + "</b> → " + md(c.p[1]) : "<b>" + md(c.t) + "</b>") + "</p>"; }).join(""), "orec"); }
    if (recap){ recap.el.style.display = ""; recap.el.style.width = Math.min(S.W - 18, 236) * S.z + "px"; recap.w = recap.el.offsetWidth; recap.h = recap.el.offsetHeight; h = recap.ah(); if (fl - h - 22 < 40) recap.el.style.display = "none"; else { V.ty = Math.round(Math.min(150, fl - h - 21)); recap.at(S.W / 2, V.ty + 15 + (fl - V.ty - 17) / 2); return; } }
    V.ty = Math.round(clamp(fl * .6, 40, 160)); if (fl - V.ty < 26) V.ty = Math.round(Math.max(38, fl - 14)); }
  G.lay = function(){ if (top){ top.width = S.W; top.height = S.H; top.style.width = S.W * S.z + "px"; top.style.height = S.H * S.z + "px"; }
    if (B.phase === "play" && cards.length){ if (V.W !== S.W || V.H !== S.H || V.z !== S.z){ if (V.W) refit(); } V.y = V.ty; } else calm();
    V.W = S.W; V.H = S.H; V.z = S.z; if (V.y == null || S.rm || B.phase === "play" || B.phase === "hello") V.y = V.ty; };

  /* the window has changed: everything gets a new place. If it is too small now, some things leave the desk: first the cards that are done, then a book with its card */
  function refit(){ sizes(); if (S.busy) V.late = true; else { while (V.over > 0 && less()) sizes(); S.q = asks; } if (!S.told) S.ask(asks); else if (V.say) V.say(); show(); V.y = V.ty; }
  function less(){ var used = done.map(function(d){ return d.i; }), L, x, k; function big(a, b){ return b.l.el.offsetHeight - a.l.el.offsetHeight; } function drop(f){ cards = cards.filter(function(c){ if (f(c)){ c.l.off(); return false; } return true; }); lit = lit.filter(function(c){ return cards.indexOf(c) > -1; }); return true; }
    if (isM){ x = cards.filter(function(c){ return c.side && used.indexOf(c.i) > -1; }).sort(big)[0]; if (x) return drop(function(c){ return c === x; }); L = cards.filter(function(c){ return !c.side && c !== sel; }); if (!L.length) return false; k = L.map(function(c){ return [c, H.len(c.p[0]) + H.len(c.p[1])]; }).sort(function(a, b){ return b[1] - a[1]; })[0][0].i; total--; lampN = Math.max(total, 1); return drop(function(c){ return c.i === k; }); }
    L = cards.filter(function(c){ return !c.flag && !c.plain; }).sort(big); if (L.length > 1) return drop(function(c){ return c === L[0]; }); x = cards.filter(function(c){ return c.found; })[0]; if (x) return drop(function(c){ return c === x; }); L = cards.filter(function(c){ return c.flag; }).sort(big); if (L.length < 2) return false; total--; lampN = total; asks = "<b>" + md(ex.q) + "</b><br>" + tips(total); return drop(function(c){ return c === L[0]; }); }

  /* ---------- the player's moves ---------- */
  function open(side){ return cards.filter(function(c){ return c.side === side && !c.gone; }); }
  function next(){ if (!isM) return; var L = open(0).filter(function(c){ return !c.dark; }), all = open(0); sel = L[0] || all[0] || null; if (sel && sel.dark) sel.dark = false; }
  function light(c){ c.dark = false; snd.on(); c.on = S.t; if (R === 2){ lit = lit.filter(function(q){ return q !== c && q.dark === false && !q.found; }); lit.push(c); var o; while (lit.length > 2){ o = lit.filter(function(q){ return q !== sel; })[0]; lit.splice(lit.indexOf(o), 1); o.dark = true; T(1500, .12, .09, "sine", .12, 700); } } show(); }
  function tap(c){ if (S.busy || B.phase !== "play" || c.gone || c.found) return; if (c.dark){ light(c); wait(.3); V.free = true; if (!c.side){ sel = c; show(); } return; }
    if (!isM){ judge(c, null); return; }
    if (!c.side){ if (sel !== c){ sel = c; snd.card(); me.hop = S.t; show(); } return; }
    if (sel) judge(c, sel); }
  function judge(c, l){ if (isM ? c.i === l.i : c.flag) right(c, l); else wrong(c, l); }
  /* after every answer the desk takes no taps for a moment: a double tap is one answer */
  function wait(s){ S.busy = true; V.hold = Math.max(V.hold || 0, S.t + s); }
  function wrong(c, l){ me.sad = S.t + 1.4; flick = S.t; S.after(.12, H.snd.hoot); c.mark = "bad"; c.shake = S.t; if (l) l.shake = S.t; show(); var ok = B.miss(isM ? "“" + c.p[1] + "” doesn’t go with **" + stop(l.p[0], ".") + "** " + (l.p[2] || "") : "That’s not one of the lines. " + bare(c.why));
    if (!ok){ off = lampN; sel = null; cards.forEach(function(q){ q.l.el.setAttribute("data-free", ""); }); tw(.4, function(k){ cards.forEach(function(q){ q.k = 1 - k; }); }, function(){ cards.forEach(function(q){ q.l.off(); }); cards = []; calm(); }, .25); return; }   /* no eggs left: all the lamps go out, only the small one on the desk stays on */
    V.say = function(){ S.say(isM ? oops(l, c) : oops(c), "oops", "owl"); }; V.say(); wait(.65); V.free = true; S.after(S.rm ? .05 : .9, function(){ if (c.mark === "bad"){ c.mark = null; show(); } }); }
  function right(c, l){ var last, y = yay(l || c), slot; n++; last = n === total; done.push(l || c); H.snd.good(n - 1); me.joy = S.t; B.face("happy", .9); wait(.65); V.free = false; V.say = function(){ S.say(yay(l || c), "yay", "owl"); }; V.say();
    if (isM){ l.gone = true; c.mark = "good"; sel = null; show(); l.l.el.setAttribute("data-free", ""); slot = shelf.length; shelf.push({col: l.col, on: false});
      if (R === 0){ c.gone = true; c.l.el.setAttribute("data-free", ""); c.l.el.style.zIndex = 1; l.l.el.style.zIndex = 2; var x0 = c.x, y0 = c.y; snd.card(); tw(.26, function(k){ c.dx = (l.x - x0) * ease(k); c.dy = (l.y - y0) * ease(k); c.s = 1 - .35 * ease(k); }, close, .12); }
      else tw(.3, null, close); }
    else { c.found = true; show(); S.burst(c.x, c.y, ["#ffd65c", "#fffcf0"], 10); }
    function close(){ var had = document.activeElement === l.l.el || document.activeElement === c.l.el; cards = cards.filter(function(q){ return q !== l && !(R === 0 && q === c); }); l.l.off(); if (R === 0) c.l.off(); else c.mark = null; var f = {x0: l.x, y0: l.y, w0: Math.min(l.w, 60), h0: Math.min(l.h, 34), col: l.col, slot: slot, t: 0}; if (S.rm){ shelf[slot].on = true; } else { fly.push(f); tw(.5, function(k){ f.t = k; }, function(){ fly.splice(fly.indexOf(f), 1); shelf[slot].on = S.t; snd.book(); }); }
      if (!last){ if (R === 2) dim(open(1)); next(); if (had && sel) sel.l.el.focus({preventScroll: true}); } show(); }
    /* Juniper turns off a lamp, and in round 2 she puts out two of the cards on her way back */
    var lamp = off, P = [], two = []; P.push({x: lampX(lamp), y: lampY() + 33, d: .36, fn: function(){ off++; offAt[lamp] = S.t; snd.off(); }});
    if (R === 1 && !last){ var pool = H.shuffle(open(0).concat(open(1)).filter(function(q){ return !q.dark && !q.plain && !q.found && q !== c; })), used = done.map(function(d){ return d.i; }); if (isM) pool.sort(function(a, b){ return (used.indexOf(a.i) > -1 ? 1 : 0) - (used.indexOf(b.i) > -1 ? 1 : 0); }); two = pool.slice(0, 1).concat(H.shuffle(pool.slice(1)).slice(0, 1)).sort(function(a, b){ return a.y - b.y; }); if (!isM && two.length > 1 && pool.length < 3) two.pop(); two.forEach(function(q){ P.push({x: q.x, y: q.y + 8, d: .24, fn: function(){ q.dark = true; if (q === sel) next(); snd.plink(); show(); }}); }); }
    if (R === 2 && !isM && !last) P[0].fn2 = function(){ dim(cards.filter(function(q){ return !q.plain && !q.found; })); show(); };
    var f0 = P[P.length - 1].fn; P[P.length - 1].fn = function(){ f0(); if (P[0].fn2) P[0].fn2(); if (last){ S.after(.45, function(){ finish(y); }); } else S.after(R === 0 ? .06 : .12, function(){ V.free = true; }); }; send(P); }
  function dim(L){ L.forEach(function(q){ if (!q.dark) q.dark = true; }); lit = []; }
  function finish(y){ cards.forEach(function(c){ c.l.off(); }); cards = []; sel = null; var c = done[done.length - 1]; B.clear(isM ? "<b>" + md(stop(c.p[0], ":")) + "</b> " + md(c.p[2] || c.p[1]) : md(c.why || "")); H.snd.hoot(); calm(); if (B.phase === "between") setTimeout(function(){ if (B.phase === "between") calm(); }, 60); }
  G.next = function(){ if (!ex || S.busy || B.phase !== "play") return null; var c; if (isM){ if (!sel) return null; c = open(1).filter(function(q){ return q.i === sel.i; })[0]; } else c = cards.filter(function(q){ return q.flag && !q.found; })[0]; return c ? c.l.el : null; };
  G.wrong = function(){ if (!ex || S.busy || B.phase !== "play") return null; var L = open(1).filter(function(q){ return isM ? sel && q.i !== sel.i : !q.flag && !q.plain; }); return (L.filter(function(q){ return !q.dark; })[0] || L[0] || {l: {}}).l.el || null; };

  /* ---------- Juniper's way through the air ---------- */
  function perch(){ return [Math.round(S.W / 2 + 27), Math.round(V.y) + 6]; }
  function lampX(i){ return Math.round(S.W * (i + .5) / lampN); }
  function lampY(){ return Math.round(clamp(V.y * .17, 4, 26)); }
  function send(P){ if (S.rm){ P.forEach(function(p){ p.fn(); }); return; } if (owl.home){ var h = perch(); owl.x = h[0]; owl.y = h[1]; owl.home = false; } owl.path = owl.path.filter(function(p){ return !p.back; }).concat(P); owl.path.push({back: true, d: .4}); if (!owl.a || owl.a.back) owl.a = null; snd.flap(); }
  function soar(dt){ var a = owl.a, p, k; if (owl.home) return; if (!a){ p = owl.path.shift(); if (!p){ owl.home = true; return; } a = owl.a = {p: p, back: p.back, x: owl.x, y: owl.y, t: 0}; } a.t += dt; p = a.p; k = Math.min(1, a.t / p.d); var h = p.back ? perch() : [p.x, p.y], e = ease(k); if (Math.abs(h[0] - a.x) > 3) owl.flip = h[0] < a.x; owl.x = a.x + (h[0] - a.x) * e; owl.y = Math.max(24, a.y + (h[1] - a.y) * e - Math.sin(k * PI) * 7); if (k >= 1){ owl.a = null; if (p.back && !owl.path.length){ owl.home = true; owl.flip = false; } if (p.fn) p.fn(); } }
  G.step = function(dt){ if (V.free && S.t >= V.hold){ V.free = false; if (B.phase === "play") S.busy = false; } if (V.late && !S.busy && B.phase === "play"){ V.late = false; refit(); } TW.slice().forEach(function(q){ q.t += dt; if (q.t < 0) return; var k = Math.min(1, q.t / q.d); if (q.fn) q.fn(k); if (k >= 1){ TW.splice(TW.indexOf(q), 1); if (q.end) q.end(); } }); soar(dt); if (V.y !== V.ty){ V.y += (V.ty - V.y) * Math.min(1, dt * 9); if (S.rm || Math.abs(V.y - V.ty) < .5) V.y = V.ty; }
    cards.forEach(function(c){ var u = S.t - (c.shake || -9), t = c === sel ? 1 : 0; c.jx = !S.rm && u < .35 ? Math.sin(u * 45) * 2 * (1 - u / .35) : 0; if (R === 0 && c.gone) return; c.dx = c.jx; }); if (cards.length) put();
    if (B.phase !== "play" && !cards.length && V.fl !== S.floor()){ V.fl = S.floor(); calm(); } };

  /* ---------- pictures ---------- */
  var FALL = [["#a8502a", "#c96a30", "#e08a42"], ["#96362c", "#b84a38", "#d2634a"], ["#a87a22", "#cc9a30", "#e4b848"]];
  var UP = 250, C = ["#a8483a", "#3f6f9e", "#c08a30", "#4f8450", "#7a4f8e", "#c9b08a", "#8c5a3a", "#2f6b74"];
  function wall(){ var W = S.W, i, x, y, r, h, w, c; box(0, 0, W, UP, "#4a2c20");
    /* shelves full of books */
    for (r = 0, y = UP - 4; y > -30; r++, y -= 27){ box(0, y - 26, W, 26, "#3f251b"); box(0, y - 23, W, 3, "#2f1a13"); x = 2 + r % 3; i = 0; while (x < W - 3){ var k = A.hash(i + 5, r + 11), q = A.hash(i + 31, r + 2); if (k > .93){ if (k > .965){ /* a globe */ A.disc(x + 6, y - 9, 5, 5, K); A.disc(x + 6, y - 9, 4, 4, "#5a9ec4"); box(x + 4, y - 12, 3, 3, "#7ab06a"); box(x + 7, y - 9, 2, 3, "#7ab06a"); box(x + 5, y - 4, 3, 2, K); box(x + 3, y - 2, 7, 2, "#c08a30"); x += 14; } else { /* books lying down */ for (w = 0; w < 3; w++) ob(x + w % 2, y - 4 - w * 4, 13, 3, C[(i + w * 3) % 8]); x += 17; } } else { w = 3 + Math.floor(q * 3); h = 13 + Math.floor(k * 7); c = C[Math.floor(q * 97) % 8]; ob(x, y - h, w, h, c); box(x, y - h, 1, h, "rgba(255,255,255,.22)"); box(x, y - h + 3, w, 1, "rgba(255,226,150,.75)"); if (h > 15) box(x, y - 4, w, 1, "rgba(255,226,150,.55)"); x += w + 1; } i++; }
      box(0, y, W, 5, K); box(0, y + 1, W, 3, "#9a6240"); box(0, y + 1, W, 1, "#c98f5c"); }
    for (x = Math.round(W / 2) - 78; x > -8; x -= 60) post(x); for (x = Math.round(W / 2) + 72; x < W; x += 60) post(x);
    function post(x){ box(x - 1, 0, 8, UP, K); box(x, 0, 6, UP, "#9a6240"); box(x, 0, 1, UP, "#c98f5c"); box(x + 4, 0, 2, UP, "#7c4c30"); }
    /* the big window with the moon and the autumn trees outside */
    var cx = Math.round(W / 2), t = UP - 100, ww = 60, wh = 76, g = A.g(), e; for (i = -5; i < wh + 3; i++){ e = arch(i + 5, 35); box(cx - 35 + e, t + i, 70 - e * 2, 1, K); } for (i = -4; i < wh + 2; i++){ e = arch(i + 4, 34); box(cx - 34 + e, t + i, 68 - e * 2, 1, "#a87650"); box(cx - 34 + e, t + i, 2, 1, "#dcae7c"); } for (i = -1; i < wh + 1; i++){ e = arch(i + 1, 31); box(cx - 31 + e, t + i, 62 - e * 2, 1, K); }
    g.save(); g.beginPath(); for (i = 0; i < wh; i++){ e = arch(i, 30); g.rect(cx - 30 + e, t + i, 60 - e * 2, 1); } g.clip(); box(cx - 30, t, 60, 30, "#2a3672"); box(cx - 30, t + 24, 60, 18, "#3a4887"); box(cx - 30, t + 40, 60, 40, "#5a5f9c"); for (i = 0; i < 16; i++) box(cx - 28 + A.hash(i, 3) * 56, t + 4 + A.hash(i, 8) * 36, 1, 1, i % 3 ? "#cfd6ff" : "#fff6d6"); A.moon(cx + 13, t + 17, 8);
    A.disc(cx - 14, t + 84, 34, 22, "#6e5a5a"); A.disc(cx + 24, t + 86, 30, 20, "#7a5e50"); /* the book town is in autumn: orange, red and gold */ [[-19, 60, 11, 0], [20, 61, 10, 1], [1, 64, 9, 2]].forEach(function(q){ var f = FALL[q[3]], X = cx + q[0], Y = t + q[1], r = q[2]; box(X - 2, Y + r - 2, 4, 20, K); box(X - 1, Y + r - 2, 2, 20, "#6b4430"); A.disc(X, Y, r + 1, r, K); A.disc(X, Y, r, r - 1, f[0]); A.disc(X - 1, Y - 1, r - 2, r - 3, f[1]); A.disc(X - 3, Y - 3, r - 6, r - 7, f[2]); [[3, 2], [-5, 3], [5, -3], [0, -6]].forEach(function(p){ box(X + p[0], Y + p[1], 3, 1, f[2]); }); }); g.fillStyle = "rgba(28,30,92,.34)"; g.fillRect(cx - 30, t + 34, 60, 44); g.restore();
    box(cx - 1, t, 2, wh, "#6e4630"); box(cx - 30, t + 30, 60, 2, "#6e4630"); box(cx - 30, t + 53, 60, 1, "#6e4630"); ob(cx - 36, t + wh + 2, 72, 3, "#c98f5c"); box(cx - 36, t + wh + 2, 72, 1, "#ecc48e");
    /* the ladder */
    var lx = Math.max(6, cx - 84); for (i = 0; i < 118; i++){ e = Math.round(i * .07); box(lx + e - 1, UP - 1 - i, 5, 1, K); box(lx + 15 + e - 1, UP - 1 - i, 5, 1, K); } for (i = 6; i < 116; i += 10){ e = Math.round(i * .07); box(lx + e + 2, UP - 2 - i, 15, 4, K); box(lx + e + 2, UP - 1 - i, 15, 2, "#dcae7c"); } for (i = 0; i < 117; i++){ e = Math.round(i * .07); box(lx + e, UP - 1 - i, 3, 1, "#c98f5c"); box(lx + e, UP - 1 - i, 1, 1, "#ecc48e"); box(lx + 15 + e, UP - 1 - i, 3, 1, "#c98f5c"); box(lx + 15 + e, UP - 1 - i, 1, 1, "#ecc48e"); } }
  function desk(){ var W = S.W, h = S.H + 20, i, x, y; box(0, 0, W, h, "#a8643c"); box(0, 0, W, 1, K); box(0, 1, W, 2, "#dc9c6a"); for (i = 0; i < W; i += 19) box(i + (i * 7) % 11, 5 + i % 3, 9, 1, "#985632"); box(4, 10, W - 8, h, K); box(5, 11, W - 10, h, "#2f6e52"); box(5, 11, W - 10, 2, "#245842"); box(7, 13, W - 14, 1, "#c8a24a"); box(7, 13, 1, h, "#c8a24a"); box(W - 8, 13, 1, h, "#c8a24a"); for (y = 18; y < h; y += 6) for (x = 11; x < W - 11; x += 6) if (A.hash(x, y) > .72) box(x, y, 2, 1, A.hash(y, x) > .5 ? "#37795b" : "#29634a"); }
  function hanging(i, y){ var x = lampX(i), on = i >= off, u = S.t - (offAt[i] || -9), sw = S.rm || u > 1.2 || u < 0 ? 0 : Math.round(Math.sin(u * 14) * 3 * (1 - u / 1.2)); box(x, 0, 1, y, K); x += Math.round(sw / 2); ob(x - 2, y, 5, 2, "#c8a24a"); box(x - 6, y + 2, 13, 1, K); box(x - 8, y + 3, 17, 5, K); box(x - 5, y + 3, 11, 1, on ? "#6fb58a" : "#48705f"); box(x - 7, y + 4, 15, 3, on ? "#3f8a5c" : "#33584a"); box(x - 7, y + 6, 15, 1, on ? "#2f6b48" : "#26463a"); box(x - 4, y + 8, 9, 2, on ? "#fff3b0" : "#7a7f9e"); box(x + 4 + sw, y + 8, 1, 7 - (u >= 0 && u < .12 ? -2 : 0), "#c8a24a"); box(x + 3 + sw, y + 15, 3, 2, "#ffd65c"); return on ? [x, y + 10] : null; }
  /* a green desk lamp, the last one that stays on */
  function deskLamp(x, y){ ob(x - 6, y - 2, 13, 2, "#c8a24a"); box(x - 6, y - 2, 13, 1, "#f0d888"); ob(x, y - 13, 1, 10, "#c8a24a"); box(x - 7, y - 19, 15, 1, K); box(x - 9, y - 18, 19, 6, K); box(x - 7, y - 18, 15, 1, "#7cc498"); box(x - 8, y - 17, 17, 4, "#3f8a5c"); box(x - 8, y - 14, 17, 1, "#2f6b48"); box(x - 5, y - 12, 11, 1, "#fff3b0"); box(x + 6, y - 12, 1, 5, "#c8a24a"); }
  /* the books that have their card again */
  function row(y){ var x = 11, i, u; ob(x - 5, y - 2, 4, 2, "#c8a24a"); ob(x - 5, y - 11, 2, 9, "#c8a24a"); for (i = 0; i < shelf.length; i++){ var s = shelf[i]; if (!s.on) continue; u = S.rm ? 1 : S.t - s.on; spine(x + i * 8, y - (u < .16 ? Math.round(Math.sin(u / .16 * PI) * 3) : 0), s.col, i); } }
  function spine(x, y, c, i){ var h = 15 - i * 2 % 5; ob(x, y - h, 6, h, COVER[c]); box(x, y - h, 1, h, EDGE[c]); box(x, y - h + 3, 6, 1, "#ffd65c"); box(x, y - 4, 6, 1, "#ffd65c"); }
  function hush(x, y){ var w = wide("SHHH!") + 7; ob(x - 1, y - 6, 3, 6, "#8c5c3e"); ob(x - (w >> 1), y - 17, w, 11, "#fff1d6"); box(x - (w >> 1), y - 17, w, 1, "#fffcf4"); write(A, "SHHH!", x - (w >> 1) + 4, y - 14, "#8a3a2a"); }
  /* what lies on the empty desk */
  function things(y, fl){ var x = Math.round(S.W / 2), h = fl - y, i, by; if (h < 48) return; by = y + 12 + Math.round((h - 12) / 2) - 18; by = Math.max(by, y + 18);
    box(x - 38, by - 1, 76, 34, K); box(x - 37, by, 74, 32, "#8a3a2a"); [-34, 1].forEach(function(p, k){ box(x + p, by, 33, 28, "#fff6e0"); box(x + p + (k ? 0 : 30), by, 3, 28, "#e6d6b4"); box(x + p, by + 28, 33, 2, "#dcc8a0"); for (i = 0; i < 6; i++) box(x + p + (k ? 6 : 4), by + 5 + i * 4, i === 5 ? 12 : 23, 1, "#b9a680"); }); box(x - 1, by, 2, 30, "#c4ae84"); ob(x + 8, by + 13, 14, 9, "#cfe0f0"); box(x + 10, by + 18, 10, 3, "#7ab06a"); A.disc(x + 18, by + 16, 1, 1, "#ffd65c"); box(x + 26, by - 1, 4, 15, "#c4402e"); box(x + 26, by + 14, 1, 2, "#c4402e"); box(x + 29, by + 14, 1, 2, "#c4402e");
    if (S.W > 170){ [[-72, 5, 0], [-71, 1, 1], [-73, -3, 4]].forEach(function(q){ ob(x + q[0], by + 14 + q[1], 24, 3, COVER[q[2]]); box(x + q[0] + 20, by + 14 + q[1], 4, 3, "#fff1d6"); }); /* a cup of tea */ var tx = x + 58, t = by + 12; A.disc(tx, t + 7, 12, 4, K); A.disc(tx, t + 7, 11, 3, "#fffcf4"); box(tx - 7, t - 3, 14, 10, K); box(tx - 6, t - 2, 12, 8, "#e8f0f4"); box(tx - 6, t - 2, 12, 2, "#a8643c"); box(tx + 7, t - 1, 3, 1, K); box(tx + 9, t, 1, 4, K); box(tx + 7, t + 4, 2, 1, K); if (!S.rm) for (i = 0; i < 5; i++) box(tx - 1 + Math.sin(S.t * 2 + i) * 1.6, t - 6 - i * 2, 1, 2, "rgba(255,255,255," + (.5 - i * .08) + ")"); } }
  function cover(x, y, w, h, c){ x = Math.round(x - w / 2); y = Math.round(y - h / 2); w = Math.round(w); h = Math.round(h); ob(x, y, w, h, COVER[c]); box(x, y, 2, h, EDGE[c]); box(x + w - 2, y + 1, 2, Math.max(1, h - 2), "#fff1d6"); if (w > 14 && h > 9){ box(x + 6, y + 3, w - 12, 1, "#ffd65c"); box(x + 6, y + h - 4, w - 12, 1, "#ffd65c"); } }
  G.draw = function(g){ var W = S.W, y = Math.round(V.y), fl = S.floor(), cx = Math.round(W / 2), L = [], ly = lampY(), i, q, party = B.phase === "between" || B.phase === "end" || S.over, hello = B.phase === "hello", h = perch(), fy = y + 6, lights = lampN, u;
    if (hello){ lampN = 5; off = 0; }
    g.drawImage(A.still(S, "owall", wall, W, UP), 0, y - UP); L.push([cx + 13, y - 83, 24, "#aebcff"], [cx - 8, y - 60, 30, "#aebcff"]);
    for (i = 0; i < lights; i++){ q = hanging(i, ly); if (q) L.push([q[0], q[1] + 4, 40 + A.flick(S, i), "#ffcf70"], [q[0], q[1] + 30, 46, "#ffcf70"]); }
    g.drawImage(A.still(S, "odesk", desk, W, S.H + 20), 0, y); box(0, y - 1, W, 1, K);
    row(fy); hush(W - 21, fy); deskLamp(cx, fy); if (!cards.length && !(recap && recap.el.style.display !== "none") && B.phase !== "play") things(y, fl);
    /* the player and Juniper on the edge of the desk */
    u = S.t - me.joy; var hop = S.rm ? 0 : u < .4 ? Math.round(Math.sin(u / .4 * PI) * 6) : S.t - (me.hop || -9) < .22 ? Math.round(Math.sin((S.t - me.hop) / .22 * PI) * 3) : 0; S.chick(S.t < me.sad || B.phase === "lost" ? "sad" : party ? "cheer" : u < 1 ? "happy" : "rest", cx - 25, fy, {dy: hop}); if (owl.home) S.critter("owl", party ? "happy" : S.t < me.sad ? "oops" : B.phase === "play" && u < 1 ? "happy" : "rest", h[0], fy, {fx: party}); A.use(g);
    L.push([cx, fy - 10, 52 + A.flick(S, 9), "#ffcf70"], [cx, fy + 8, 44, "#ffcf70"], [28, fy - 8, 30, "#ffcf70"], [W - 21, fy - 10, 24, "#ffcf70"]);
    /* the warm light around everything that is lit */
    cards.forEach(function(c){ if (c.dark || c.gone && c.dx) return; var w = c.w / 2 - 6, s = c === sel ? 8 : 0; [-w, 0, w].forEach(function(p){ L.push([c.x + p, c.y, c.h * .62 + 13 + s, c === sel ? "#ffd65c" : "#ffb860"]); }); }); if (!cards.length && fl - y > 30){ L.push([cx, y + (fl - y) * .55, 78, "#ffcf70"], [cx - 46, y + (fl - y) * .55, 50, "#ffcf70"], [cx + 46, y + (fl - y) * .55, 50, "#ffcf70"]); }
    var goal = .3 + .38 * (off / Math.max(1, lampN)) + (B.phase === "lost" ? .1 : 0); if (R === 2 && B.phase === "play") goal += .06; if (dk == null || S.rm) dk = goal; dk += (goal - dk) * .1; u = S.t - flick; A.light(S, clamp(dk + (!S.rm && u < .4 ? Math.sin(u * 30) * .1 : 0), 0, .8), L, "#12163e");
    air(); };
  /* above the words: books on their way to their place, and Juniper in the air */
  function air(){ if (!top || !top.isConnected) return; var g = top.getContext("2d"), y = Math.round(V.y) + 6; g.clearRect(0, 0, top.width, top.height); if (!fly.length && owl.home) return; A.use(g);
    fly.forEach(function(f){ var k = ease(f.t), x1 = 14 + f.slot * 8, y1 = y - 8, w = f.w0 + (7 - f.w0) * k, h = f.h0 + (14 - f.h0) * k; cover(f.x0 + (x1 - f.x0) * k, f.y0 + (y1 - f.y0) * k - Math.sin(f.t * PI) * 16, w, h, f.col); });
    if (!owl.home) H.CR.draw(g, "owl", "move", S.t, owl.x, owl.y, {flip: owl.flip, shadow: false}); A.use(S.g); root.ChickPix.use(S.g); }
  return G; }});
})(window);
