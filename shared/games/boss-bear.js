/* The boss of Writing Craft (Dec 2026): Barnaby the brown bear in front of his den, "The hungry editor".
   A page lies on his table. What doesn't belong on it, he eats.
   spot: he eats the lines the question asks for. sort: he eats only one of the groups ("Today I only eat: ...").
   Round 1: the sign says how many bites there are. Tap a line to feed it to him.
   Round 2: he can't wait. He points his fork at a line and begs: may he have it? His begging is chosen by chance and never tells the answer.
   Round 3: nobody says how many bites there are. The player decides when the page is clean.
   A good line comes back a little wet. The page keeps its order, and eaten lines stay readable. */
(function(root){
"use strict";
var K = "#3b2419", PAPER = "#fffaf0";
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  tear: function(){ for (var i = 0; i < 4; i++) N(i * .035, .05, .26, 3600 + i * 700); },
  nom: function(){ N(0, .06, .4, 1500); T(190, 0, .08, "triangle", .34, 120); N(.05, .04, .16, 4200); },
  gulp: function(){ T(300, 0, .09, "sine", .3, 150); T(170, .09, .1, "sine", .26, 260); },
  mmm: function(){ T(147, 0, .2, "triangle", .3, 175); T(175, .2, .3, "triangle", .3, 131); T(294, .02, .4, "sine", .06, 262); },
  hm: function(){ T(165, 0, .12, "triangle", .3, 156); T(156, .17, .22, "triangle", .28, 208); },
  plop: function(){ T(700, 0, .09, "sine", .2, 240); N(.02, .12, .2, 2400); T(420, .12, .08, "sine", .1, 640); },
  growl: function(){ for (var i = 0; i < 7; i++) T(72 + (i * 5 % 3) * 9, i * .07, .09, "sawtooth", .1, 60); N(0, .4, .1, 300); },
  fork: function(){ T(2093, 0, .12, "sine", .07); T(2637, .03, .16, "sine", .05); N(0, .03, .18, 5200); },
  paper: function(){ N(0, .16, .2, 5000); }
};

/* ---------- small pixel letters for the sign ---------- */
var F = {B: "##.#.###.#.###.", I: "###.#..#..#.###", T: "###.#..#..#..#.", E: "####..##.#..###", S: ".###...#...###.", "1": ".#.##..#..#.###", "2": "##...#.#.#..###", "3": "##...#.#...###.", "4": "#.##.####..#..#", "5": "####..##...###.", "0": "####.##.##.####", "?": "##...#.#.....#."};
function write(A, t, x, y, c, s){ s = s || 1; x = Math.round(x); y = Math.round(y); for (var i = 0; i < t.length; i++){ var G = F[t[i]] || ""; for (var j = 0; j < G.length; j++) if (G[j] === "#") A.box(x + j % 3 * s, y + (j / 3 | 0) * s, s, s, c); x += 4 * s; } }

/* ---------- a round thing without little noses ---------- */
function rd(A, x, y, rx, ry, c){ x = Math.round(x); y = Math.round(y); for (var j = -ry; j <= ry; j++){ var t = j / (ry + .5), w = Math.floor((rx + .5) * Math.sqrt(1 - t * t)); if (rx > 1) w = Math.min(w, j === -ry || j === ry ? Math.max(1, rx - 1) : rx); A.box(x - w, y + j, 2 * w + 1, 1, c); } }
function rnd(a, b){ var h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return h - Math.floor(h); }

/* ---------- the den: the same painter for the round and for the map. y = the ground, o = {rx, h: the mound; ow, oh: the opening} ---------- */
function open(o, j){ var s = o.oh - o.ow; return j < s ? o.ow : Math.floor(Math.sqrt(Math.max(0, (o.ow + .4) * (o.ow + .4) - (j - s) * (j - s)))); }
function den(A, cx, y, o){ var j, x, w, k, i, a; cx = Math.round(cx); y = Math.round(y);
  function half(j){ return Math.floor(o.rx * Math.pow(Math.max(0, 1 - Math.pow(j / o.h, 2.3)), .5) + Math.sin(j * .5) * 1.2); }
  for (j = 0; j <= o.h; j++){ w = half(j); if (w > 0) A.box(cx - w - 1, y - j - 1, 2 * w + 3, 2, K); }
  for (j = 0; j < o.h; j++){ w = half(j); for (x = -w; x <= w; x++){ k = rnd((x + 400) >> 1, j >> 1); var u = x / o.rx + (.5 - j / o.h) * .7, c = u < -.42 ? "#86b56c" : u < .12 ? "#6fa35c" : u < .52 ? "#5e8f52" : "#4d7a47"; if (k > .86) c = u < .12 ? "#96c67e" : "#6fa35c"; else if (k < .1) c = "#558449"; A.box(cx + x, y - j, 1, 1, c); } }
  /* tufts and small flowers on the moss */
  for (i = 0; i < o.rx * o.h / 170; i++){ x = Math.round((rnd(i, 5) * 2 - 1) * o.rx * .92); j = Math.round(rnd(i, 9) * o.h * .92); if (Math.abs(x) > half(j) - 4 || Math.abs(x) < open(o, j) + 8) continue; A.box(cx + x, y - j, 1, 2, "#a9d48c"); A.box(cx + x + 2, y - j - 1, 1, 3, "#a9d48c"); if (i % 3 === 0) A.box(cx + x + 1, y - j - 2, 2, 2, i % 2 ? "#fffcf0" : "#f6c6d8"); }
  /* stones around the opening */
  var r = o.big ? 5 : 3, S = o.oh - o.ow, L = [], ST = ["#b9ad9a", "#a79b8a", "#c6bba8"];
  for (j = r - 1; j < S; j += r * 2) [-1, 1].forEach(function(q){ L.push([q * (o.ow + r - 1), j]); }); var n = Math.round(Math.PI * (o.ow + r) / (r * 2)); for (i = 0; i <= n; i++){ a = Math.PI * i / n; L.push([Math.cos(a) * (o.ow + r - 1), S + Math.sin(a) * (o.ow + r - 1)]); }
  L.forEach(function(p){ rd(A, cx + p[0], y - p[1], r + 1, r + 1, K); }); L.forEach(function(p, i){ rd(A, cx + p[0], y - p[1], r, r, ST[i % 3]); A.box(cx + p[0] - r + 2, y - p[1] - r + 1, r, 1, "#e2d9c8"); if (i % 4 === 1) A.box(cx + p[0] - 1, y - p[1] - r, r, 2, "#7fae66"); });
  /* the warm room */
  for (j = 0; j < o.oh; j++){ w = open(o, j); A.box(cx - w - 1, y - j, 2 * w + 3, 1, K); if (!w) continue; for (x = -w; x <= w; x++){ var d = Math.sqrt(x * x + (j - o.oh * .62) * (j - o.oh * .62) * 1.2) / o.ow, C = d < .45 ? "#f0c07c" : d < .75 ? "#e4ae68" : d < 1.02 ? "#d49a56" : "#bb8145"; k = rnd((x + 300) >> 1, j); if (k > .93) C = "#c98f50"; A.box(cx + x, y - j, 1, 1, C); } }
  /* the honey shelf */
  var sy = y - o.shelf, sw = open(o, o.shelf) - 2; if (o.big){ A.box(cx - sw, sy - 1, sw * 2 + 1, 5, K); A.box(cx - sw, sy, sw * 2 + 1, 3, "#a8683c"); A.box(cx - sw, sy, sw * 2 + 1, 1, "#d99a64"); [-.68, .68].forEach(function(q){ A.ob(cx + sw * q - 1, sy + 4, 3, 3, "#8c5230"); }); [-28, -17, 17, 28].forEach(function(p, i){ jar(A, cx + p, sy - 1, i % 2); }); A.ob(cx - 7, sy - 8, 3, 7, "#5e8fb4"); A.ob(cx - 3, sy - 9, 3, 8, "#c0503c"); A.ob(cx + 1, sy - 7, 3, 6, "#5e9e58"); }
  else { A.box(cx - sw, sy - 1, sw * 2 + 1, 4, K); A.box(cx - sw, sy, sw * 2 + 1, 2, "#c07c48"); [-13, -5, 4, 12].forEach(function(p, i){ pot(A, cx + p, sy - 1, i % 2); }); }
  A.box(cx - o.ow, y, o.ow * 2 + 1, 1, "#a8703e"); }
/* honey: a jar with a cloth lid; y = where it stands */
function jar(A, x, y, k){ x = Math.round(x); y = Math.round(y); A.box(x - 4, y - 7, 9, 8, K); A.box(x - 5, y - 6, 11, 6, K); A.box(x - 4, y - 6, 9, 6, "#f0a830"); A.box(x - 3, y - 7, 7, 1, "#ffcf5c"); A.box(x - 4, y - 1, 9, 1, "#d08420"); A.box(x - 3, y - 5, 1, 3, "#ffe9a0"); A.box(x - 1, y - 5, 4, 3, "#fff6e0"); A.box(x, y - 4, 2, 1, "#c98f3a"); A.box(x - 4, y - 10, 9, 3, K); A.box(x - 3, y - 10, 7, 2, k ? "#5e9e58" : "#e0503a"); A.box(x - 3, y - 10, 7, 1, k ? "#9ccb86" : "#f6968c"); A.box(x - 3, y - 11, 7, 1, K); }
function pot(A, x, y, k){ A.box(x - 3, y - 5, 7, 6, K); A.box(x - 2, y - 5, 5, 5, "#f0a830"); A.box(x - 2, y - 5, 1, 4, "#ffe08a"); A.box(x - 3, y - 7, 7, 3, K); A.box(x - 2, y - 7, 5, 2, k ? "#5e9e58" : "#e0503a"); A.box(x - 2, y - 8, 5, 1, K); }
/* his mailbox: letters from all the writers he has helped */
function mail(A, x, y, up){ x = Math.round(x); y = Math.round(y); root.ChickPix.shadow(x, y, 6, 2); A.ob(x - 1, y - 14, 3, 14, "#8c5c3e"); A.box(x - 1, y - 14, 1, 14, "#b07c54"); A.box(x - 7, y - 25, 15, 12, K); A.box(x - 6, y - 26, 13, 1, K); A.box(x - 6, y - 24, 13, 10, "#4a7fb5"); A.box(x - 5, y - 25, 11, 1, "#7fb0dc"); A.box(x - 6, y - 24, 1, 9, "#7fb0dc"); A.box(x - 4, y - 21, 8, 2, "#2b3f5a"); A.box(x - 3, y - 23, 6, 3, up ? "#fffdf4" : "#4a7fb5"); A.box(x + 8, y - 25, 1, 7, K); A.box(x + 8, y - 28, 4, 4, K); A.box(x + 9, y - 27, 2, 2, "#e0503a"); }
function mush(A, x, y, c){ x = Math.round(x); y = Math.round(y); A.box(x - 2, y - 5, 5, 6, K); A.box(x - 1, y - 5, 3, 5, "#fff1d6"); rd(A, x, y - 6, 5, 4, K); rd(A, x, y - 6, 4, 3, c); A.box(x - 5, y - 3, 11, 1, K); A.box(x - 2, y - 8, 2, 1, "#fff6e0"); A.box(x + 2, y - 6, 1, 1, "#fff6e0"); }
function fern(A, x, y){ [[-1, -1], [1, 1], [-1, 0], [1, 0]].forEach(function(q, n){ for (var i = 0; i < 9; i++){ var X = x + q[0] * i * (n < 2 ? 1 : .55), Y = y - Math.sin(i / 9 * 2.2) * (n < 2 ? 6 : 10); A.box(X - 1, Y - 1, 3, 3, n < 2 ? "#2f6343" : "#3f7a52"); A.box(X, Y - 1, 1, 1, "#8fc07a"); } }); }
function page(A, x, y, w, h, c){ A.ob(x, y, w, h, c || PAPER); A.box(x, y + h - 1, w, 1, "#e2d0ac"); }

/* firs, painted once */
var ST = {};
function fir(v){ if (ST[v]) return ST[v]; var c = ST[v] = document.createElement("canvas"), W = 28, H = 42, q, y, x, i, M = [], P = [["#234e3d", "#2f654c", "#437e5d", "#5c9a72"], ["#2a5a46", "#377156", "#4d8c67", "#6caa7e"]][v % 2]; c.width = W; c.height = H; q = c.getContext("2d"); function on(x, y){ return M[y * W + x]; } function dot(x, y, e){ q.fillStyle = e; q.fillRect(x, y, 1, 1); M[y * W + x] = 1; }
  for (y = 33; y < 40; y++) for (x = 12; x < 16; x++) dot(x, y, x === 12 ? "#a87650" : x === 15 ? "#6b4430" : "#8c5c3e");
  [[23, 12, 12.4], [16, 11, 10], [9, 10, 7.6], [3, 9, 5]].forEach(function(s, n){ for (i = 0; i < s[1]; i++){ var w = s[2] * (i + 1) / s[1] + (n + v) % 2 * .4; for (x = Math.round(13.5 - w); x <= Math.round(13.5 + w); x++){ if (i === s[1] - 1 && (x + n + v) % 4 === 0) continue; var u = (x - 13.5) / (w + 1), r = rnd(x + v * 9, y = s[0] + i); dot(x, y, i > s[1] - 3 ? P[0] : u < -.25 && r > .3 ? P[3] : u < .25 && r > .25 ? P[2] : r > .8 ? P[2] : P[1]); } } });
  q.fillStyle = K; for (y = 0; y < H; y++) for (x = 0; x < W; x++) if (!on(x, y) && (x && on(x - 1, y) || x < W - 1 && on(x + 1, y) || y && on(x, y - 1) || y < H - 1 && on(x, y + 1))) q.fillRect(x, y, 1, 1); return c; }

/* ---------- what is on the page, and what he may eat ---------- */
function room2(I){ return I.filter(function(i){ return i.food; }).length; }
function groups(x){ return x.buckets.map(function(b, i){ return i; }).filter(function(b){ var n = x.items.filter(function(i){ return i.b === b; }).length; return n >= 2 && x.items.length - n >= 2; }); }
function menu(x, b){ if (x.type === "spot"){ var O = root.AdvPick.spotLines(x).map(function(q){ return {t: q.t, why: q.why || "", food: !!q.flag, plain: !!q.plain}; }), k = -1;
    /* a slash between two parts shows where a line of a poem breaks: it stays visible at the end of the line */
    x.parts.forEach(function(p){ if (typeof p !== "string" || /[A-Za-z0-9]/.test(p)) k++; else if (/\//.test(p) && O[k]) O[k].t += " /"; }); return O; }
  return x.items.filter(function(i){ return !(i.also || []).length; }).map(function(i){ return {t: i.t, why: i.why || "", food: i.b === b}; }); }
/* one line too many: the longest one goes, but at least two bites and two good lines stay (only for "sort": a text stays whole) */
function shorter(L, len){ var f = room2(L), g = L.length - f, C = L.filter(function(q){ return q.food ? f > 2 : g > 2; }).sort(function(a, c){ return len(c) - len(a); }); return C.length ? L.filter(function(q){ return q !== C[0]; }) : null; }
/* in px, as the page really is: every line, the buttons and the smallest picture of Barnaby have to fit above the text */
function fit(x){ var P = root.AdvPick, W = Math.min(root.innerWidth || 390, 600), h = root.innerHeight || 780, low = h < 641, L, q, fl, best = 9; if (x.type !== "spot" && x.type !== "sort" || x.mono) return 9;
  if (x.type === "sort" && !groups(x).length) return 9; L = menu(x, x.type === "sort" ? groups(x)[0] : 0); var f = room2(L); if (L.length < 4 || L.length > 8 || !f || L.length - f < 1 || L.filter(function(p){ return p.plain; }).length > 3) return 9;
  q = 1 + P.lines(x.q, (W - (W < 375 && low ? 28 : 130)) / (low ? 8 : 8.6)); q = Math.max(low ? 96 : 112, (low ? 27 : 34) + q * (low ? 21 : 23.5)); fl = h - 64 - q - 14;
  function tall(p){ return p.plain ? 26 : Math.max(44, P.lines(p.t, (Math.min(W - 28, 472) - 48) * .122) * 20 + 12); }
  while (L){ var left = fl - P.sum(L.map(tall)) - 24 - 56; best = Math.min(best, left > 150 ? 1 : left > 84 ? 2 : 9); if (best < 9 || x.type === "spot") break; L = shorter(L, tall); } return best; }

var LINES = {hello: "“Hello! I’m Barnaby. I’m an editor, and I’m always hungry. When a line doesn’t belong on a page, I eat it!”", go: "Let’s eat!",
  next: ["“That was delicious! In the next round, I’ll point at a line and ask if I may eat it. Then you say yes or no.”", "“You’re a very strict editor! In the last round, I won’t tell you how many lines I can eat, so you decide when the page is clean.”"],
  lose: "“Oh dear, I ate the whole page! I’ll give you three new eggs and a new page, and we’ll try this round again.”",
  later: "“That’s fine! I’ll eat a little honey until you come back.”", bye: "“Thank you for the lovely pages! I’m so full that I won’t need dinner today.”"};
var BEG = ["This one? Please?", "Just one bite?", "My tummy says yes!", "It smells so good!", "May I? May I?", "Mmm, this one!", "It looks crunchy!", "I’m so hungry!"], YUM = ["Mmm!", "Yummy!", "So good!", "Delicious!"], AWW = ["Aww. Fair.", "Oh, all right.", "Hmm. You’re right."];
var NUM = ["no bites", "one bite", "two bites", "three bites", "four bites", "five bites", "six bites"];

root.AdvBoss.add("bear", {title: "The hungry editor", types: ["spot", "sort"], fit: fit, lines: LINES,
  /* on the map: his den in the forest, with the honey shelf, the mailbox and his table */
  land: {h: 74, draw: function(A, CP, cx, y){ var q = A.g(); q.drawImage(fir(1), cx - 50, y - 62); q.drawImage(fir(0), cx + 20, y - 66); CP.shadow(cx, y, 42, 4); A.use(q); den(A, cx - 6, y - 1, {rx: 40, h: 58, ow: 21, oh: 40, shelf: 25}); mail(A, cx - 43, y + 3, true); A.use(q);
    /* the log table with a page that he has already tasted */ A.ob(cx - 17, y - 5, 3, 6, "#6b4430"); A.ob(cx + 4, y - 5, 3, 6, "#6b4430"); A.ob(cx - 20, y - 10, 30, 5, "#8c5c3e"); A.box(cx - 20, y - 10, 30, 2, "#d9a66c"); A.box(cx - 19, y - 14, 11, 5, K); A.box(cx - 18, y - 13, 9, 3, PAPER); A.box(cx - 17, y - 12, 5, 1, "#b09a78"); A.box(cx - 10, y - 14, 2, 2, "#e4ae68"); pot(A, cx + 4, y - 11, 0); }},
  make: function(S, B, H){
  var A = H.A, md = H.md, clamp = H.clamp, G = {}, V = {ys: null}, ex = null, R = 0, L = [], food = 0, n = 0, want = 0, asked = [], cur = null, yes = null, no = null, clean = null, head = null, talk = null, top = null, mouth = null, joy = 0, drops = [];
  var at = {feed: -9, yum: -9, bad: -9, right: -9, clean: -9, growl: -9, end: 0, talk: -9, hop: -9};
  H.css("bear", ".adv .adv-stage .adv-l.bl{margin:0;max-width:none;background:none;box-shadow:none;padding:5px 25px 6px;min-height:44px;line-height:1.22;will-change:auto;font-size:17px;animation:none;transition:background .2s;text-wrap:balance}.adv.sm .adv-stage .adv-l.bl{font-size:15.5px;padding:4px 20px 5px;line-height:1.2}" +
    ".adv .adv-stage .adv-l.bl:active{background:#ffeec0;box-shadow:none}@media (hover:hover){.adv .adv-stage button.adv-l.bl:not(:disabled):hover{background:#fff1cc}}.adv .adv-stage .adv-l.bl:disabled{opacity:1;cursor:default;color:#2b1a12}.adv .adv-stage button.adv-l.bl:focus-visible{outline-offset:-5px}" +
    ".adv .adv-stage .adv-l.bl.pl{min-height:0;padding-top:3px;padding-bottom:4px;font-weight:400;color:#5a4030}" +
    ".adv .adv-stage .adv-l.bl.up{z-index:3;transition:none;background:#fffaf0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419}" +
    ".adv .adv-stage .adv-l.bl.ask{background:#ffe48a;box-shadow:inset 0 3px 0 #3b2419,inset 0 -3px 0 #3b2419,inset 3px 0 0 #3b2419,inset -3px 0 0 #3b2419}" +
    ".adv .adv-stage .adv-l.bl.ate,.adv .adv-stage .adv-l.bl.ate:disabled{transition:none;color:#ffeccb;font-weight:400}.adv-l.bl.ate>span{text-decoration:line-through;text-decoration-color:rgba(255,190,120,.6);text-decoration-thickness:1px}" +
    ".adv .adv-stage .adv-l.bl.ok{background:#dcf0c8}.adv .adv-stage .adv-l.bl.wet{background:#d6ebf5}.adv .adv-stage .adv-l.bl.wet.now{background:#f9c6b6}" +
    ".adv-l.bl.ok::before,.adv-l.bl.wet::before{content:\"✓\";position:absolute;left:5px;top:50%;width:18px;margin-top:-11px;font:700 17px/22px \"Comic Relief\",sans-serif;color:#2f6b2a;text-align:center}.adv.sm .adv-l.bl::before{left:1px}.adv-l.bl.wet.now::before{content:none}" +
    ".adv .adv-stage .adv-l.bh{margin:0;max-width:none;min-height:0;padding:3px 12px 5px;background:none;box-shadow:none;font-size:15.5px;line-height:1.2;color:#8a3324}" +
    ".adv .adv-stage .adv-l.bt{margin:0;min-width:0;min-height:0;padding:3px 9px 5px;font-size:15px;line-height:1.15;background:#fffdf6;pointer-events:none;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419}.adv-l.bt::after{content:\"\";position:absolute;right:-6px;top:50%;margin-top:-4px;width:6px;height:8px;background:#fffdf6;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419}" +
    ".adv .adv-stage .adv-l.by{margin:0;max-width:none;padding:4px 8px 8px;font-size:17px;line-height:1.15;animation:none;min-height:45px}.adv-bub small.bq{display:block;margin-top:5px;font-weight:700;font-size:.88em;line-height:1.35}.btop{position:absolute;left:0;top:0;pointer-events:none;z-index:4}" +
    "@media (prefers-reduced-motion:reduce){.adv .adv-stage .adv-l.bl{transition:none}}");
  function floor0(){ return S.floor() - 8; }   /* the name board stands a little above the text */
  function since(k){ return S.t - at[k]; }

  /* ---------- one round ---------- */
  function q1(){ return R === 1 && ex.type === "spot" ? String(ex.q).replace(/\bTap\b/, "Find") : ex.q; }
  function q0(){ return md(q1()); }
  function dish(){ return ex.type === "sort" ? "I only eat: <b>" + md(ex.buckets[want]) + "</b>. " : ""; }
  function under(){ return '<small class="bq">' + q0() + (ex.type === "sort" ? "<br>He eats: " + md(ex.buckets[want]) : "") + "</small>"; }
  G.start = function(x, round, again){ ex = x; R = round; n = 0; asked = []; cur = null; yes = no = clean = head = talk = mouth = null; drops = []; for (var k in at) at[k] = -9; at.end = 0; layer();
    if (x.type === "sort"){ var g = groups(x), g2 = g.filter(function(b){ return b !== want; }); want = again && g2.length ? H.some(g2, 1)[0] : H.some(g, 1)[0]; }
    var M = menu(x, want); if (x.type === "sort"){ M = H.shuffle(M); while (M.filter(function(q){ return q.food; }).length > 3) M.splice(M.indexOf(M.filter(function(q){ return q.food; })[0]), 1); }
    L = M; S.small(false); L.forEach(line);
    if (x.type === "sort") head = S.lab("<span>Barnaby eats: " + md(x.buckets[want]) + "</span>", "bh");
    if (R === 1){ no = S.lab("<span>No, leave it!</span>", "wood by", function(){ answer(false); }); yes = S.lab("<span>Yes, eat it!</span>", "wood by", function(){ answer(true); }); }
    if (R === 2) clean = S.lab("<span>The page is clean!</span>", "wood by", done);
    count(); var how = R === 0 ? "“" + dish() + "There " + (food === 1 ? "is " : "are ") + NUM[food] + " on this page. Tap a line to feed me!”" : R === 1 ? "“" + dish() + "May I have this one?”" : "“" + dish() + "Feed me, and tell me when the page is clean!”";
    S.ask("<b>" + q0() + "</b><br>" + how);
    /* a small phone: smaller letters first, then (only for loose lines) one line less, and at last without the heading */
    sizes(); if (short() < 78) S.small(true); sizes(); while (x.type === "sort" && short() < 46){ var Z = shorter(L, function(q){ return q.h; }); if (!Z) break; L.forEach(function(q){ if (Z.indexOf(q) < 0) q.l.off(); }); L = Z; count(); sizes(); } if (head && short() < 46){ head.off(); head = null; sizes(); }
    if (R === 0) S.ask("<b>" + q0() + "</b><br>" + "“" + dish() + "There " + (food === 1 ? "is " : "are ") + NUM[food] + " on this page. Tap a line to feed me!”");
    if (R === 1){ /* all the bites, and about as many good lines. A line with a wrong answer comes back, so "always no" and "always yes" both lose */ var f = L.filter(function(q){ return q.food; }), g1 = H.shuffle(L.filter(function(q){ return !q.plain && !q.food; })); asked = H.shuffle(f.concat(g1.slice(0, Math.max(3, f.length)))); point(); }
    snd.paper(); V.fresh = true; V.sq = S.W + "x" + S.H; if (R !== 1) says(R ? "I’m still hungry!" : "Feed me!", 2.4); };
  function count(){ food = L.filter(function(q){ return q.food; }).length; }
  function line(q){ q.st = ""; q.x = q.y = q.h = 0; q.k = 1; q.go = null; q.l = S.lab("<span>" + txt(q.t) + "</span>", q.plain ? "bl pl" : "bl", q.plain ? null : function(){ tap(q); }); if (!q.plain && R === 1) q.l.el.disabled = true; }
  function layer(){ top = document.createElement("canvas"); top.className = "btop"; top.setAttribute("aria-hidden", "true"); top.setAttribute("data-free", ""); var ui = S.g.canvas.parentNode.querySelector(".adv-ui"); if (ui) ui.appendChild(top); }
  function cls(q, k){ q.l.cls("bl" + (q.plain ? " pl" : "") + (k ? " " + k : "")); }

  /* ---------- where everything goes: Barnaby at the top, his table with the page below ---------- */
  function sizes(){ V.gut = S.W < 180 ? 7 : 13; V.pw = Math.min(S.W - 2 * V.gut, 236); L.forEach(function(q){ var e = q.l.el; e.style.height = ""; e.style.width = V.pw * S.z - 6 + "px"; q.h0 = Math.ceil(e.offsetHeight / S.z) + 1; q.h = q.h0; }); if (head){ head.el.style.width = V.pw * S.z - 6 + "px"; V.hh = Math.ceil(head.el.offsetHeight / S.z) + 1; } else V.hh = 0; V.pad = 0;
    var bw = Math.floor((V.pw - 8) / 2); [yes, no].forEach(function(b){ if (b){ b.el.style.width = bw * S.z + "px"; b.fit(); } }); if (clean){ clean.el.style.width = Math.min(130, V.pw) * S.z + "px"; clean.fit(); } V.bh = yes || clean ? Math.ceil((yes || clean).el.offsetHeight / S.z) + 8 : 0; }
  function tallPage(){ return 6 + V.hh + L.reduce(function(a, q){ return a + q.h; }, 0); }
  function need(){ return 5 + tallPage() + 5 + (B.phase === "play" ? V.bh : 0); }
  function short(){ return floor0() - need(); }
  G.lay = function(){ if (top){ top.width = S.W; top.height = S.H; top.style.width = S.W * S.z + "px"; top.style.height = S.H * S.z + "px"; } if (ex && L.length){ sizes(); if (B.phase === "play" && !V.fresh) squeeze(); var fr = short() - 104; if (fr > 0){ V.pad = clamp(Math.floor(fr * .6 / L.length), 0, 6); L.forEach(function(q){ q.h = q.h0 + V.pad; }); } L.forEach(function(q){ q.l.el.style.height = (q.h - 1) * S.z + "px"; }); V.base = Math.min(short(), 158); }
    goals(); if (V.ys == null || S.rm) V.ys = V.ty; put(); };
  /* the window got smaller in the middle of a round: smaller letters, the short text, tighter lines, and for loose lines one that is still open less */
  function squeeze(){ if (V.sq === S.W + "x" + S.H) return; V.sq = S.W + "x" + S.H; L.forEach(function(q){ q.l.el.style.minHeight = ""; }); sizes(); if (short() < 78) S.small(true); sizes(); if (short() < 44) S.say("<b>" + q0() + "</b>" + (ex.type === "sort" && !head ? "<br>“" + dish().trim() + "”" : "")); if (short() < 44 && R === 1){ L.forEach(function(q){ q.l.el.style.minHeight = "0"; }); sizes(); } if (short() < 44 && head){ head.off(); head = null; S.say("<b>" + q0() + "</b><br>“" + dish().trim() + "”"); sizes(); }
    while (ex.type === "sort" && short() < 44){ var C = L.filter(function(q){ return !q.food && !q.st && q !== cur && !q.go; }).sort(function(a, b){ return b.h - a.h; }), z = C[0]; if (!z || L.length < 5) break; z.l.off(); L.splice(L.indexOf(z), 1); if (asked.indexOf(z) > -1) asked.splice(asked.indexOf(z), 1); sizes(); } }
  function goals(){ var fl = floor0(); V.bx = Math.round(S.W * (S.W < 180 ? .66 : .63)); V.cx = Math.round(S.W / 2 - Math.min(S.W * .2, 48)); if (B.phase === "hello" || !L.length) V.ty = clamp(Math.round(Math.min(fl * .56, B.phase === "hello" ? 999 : fl - 66)), 46, 150); else V.ty = clamp(short(), B.phase === "play" ? 30 : 44, Math.max(44, B.phase === "play" ? V.base : 158)); }
  function put(){ if (!L.length) return; var y = Math.round(V.ys) + 5 + (V.slide || 0), z = S.z; V.py = y; y += 3; if (head){ at2(head, S.W / 2, y + V.hh / 2); y += V.hh; } L.forEach(function(q){ q.ty = y + q.h / 2; y += q.h; if (!q.go){ q.x = S.W / 2; q.y = q.ty; q.k = 1; } var e = q.l.el; q.l.w = e.offsetWidth; q.l.h = e.offsetHeight; q.l.x = q.x; q.l.y = q.y; e.style.transform = "translate(" + Math.round(q.x * z - q.l.w / 2) + "px," + Math.round(q.y * z - q.l.h / 2) + "px)" + (q.k !== 1 ? " scale(" + q.k.toFixed(3) + ")" : ""); }); y += 3; V.pe = y;
    var b = yes || clean; if (b){ y = Math.max(y + 5, Math.min(floor0() - b.ah() - 4, y + 10)); if (clean) clean.at(S.W / 2, y + clean.ah() / 2); else { var o = V.pw / 4 + 1; no.at(S.W / 2 - o, y + no.ah() / 2); yes.at(S.W / 2 + o, y + yes.ah() / 2); } } }
  /* for the quarter of a second while the page glides to its place, the text below may cover its end */
  function gliding(on){ if (on === V.glide) return; V.glide = on; L.filter(function(q){ return !q.go; }).map(function(q){ return q.l; }).concat([head, yes, no, clean]).forEach(function(l){ if (l) l.el[on ? "setAttribute" : "removeAttribute"]("data-free", ""); }); }
  function at2(l, x, y){ l.w = l.el.offsetWidth; l.h = l.el.offsetHeight; l.at(x, y); }
  /* his words, beside his head */
  function says(t, s){ if (talk) talk.off(); talk = S.lab("<span>" + t + "</span>", "bt"); talk.el.setAttribute("data-free", ""); talk.el.setAttribute("aria-hidden", "true"); talk.fit(V.bx - 30); at.talk = S.t + (s || 1.6); hush(); }
  function hush(){ if (!talk) return; if (S.t > at.talk || B.phase !== "play" && S.t > at.talk - .2){ talk.off(); talk = null; return; } var w = talk.aw(), h = talk.ah(), y = Math.max(3 + h / 2, V.ys - 25 - h / 2); talk.at(V.bx - 24 - w / 2, y); }

  /* the explanation, and the question under it. Too long for this phone: without the question */
  function tell(mood, q, t){ [[1, 2], [1, 1], [0, 1], [0, 0]].some(function(k){ S.say((k[0] ? name(q) : "") + t + (k[1] === 2 ? under() : k[1] ? brief() : ""), mood); return short() >= 44; }); }
  /* the question in one sentence, for a small phone */
  function brief(){ var t = String(q1()), P = t.match(/[^.?!]+[.?!]+[”"*)]*\s*/g) || [t], a = P.filter(function(p){ return /\b(Tap|Find|Which)\b/.test(p); })[0] || P[P.length - 1]; return '<small class="bq">' + (ex.type === "sort" ? "He eats: " + md(ex.buckets[want]) : md(a.trim())) + "</small>"; }
  function plain(q){ var t = q.t.replace(/[*`]/g, "").replace(/ \/$/, ""); if (H.len(t) > 46) t = t.slice(0, 40).replace(/[\s,;:.]*\s\S*$/, "") + "…"; return t; }
  function name(q){ return q ? "<b>" + txt(plain(q)) + "</b><br>" : ""; }
  /* a number stays with its unit, a paragraph sign with its number */
  function txt(t){ return md(t).replace(/(\d) (°|a\.m|p\.m)/g, "$1&nbsp;$2").replace(/(¶\d+) /g, "$1&nbsp;").replace(/ \/$/, "&nbsp;/"); }

  /* ---------- feeding him ---------- */
  function maw(){ return [V.bx, Math.round(V.ys) - 3 - 22]; }
  function fly(q, d, to, k, arc, fn){ if (S.rm){ var p = to(); q.x = p[0]; q.y = p[1]; q.k = k; q.go = {done: true}; if (fn) fn(); return; } q.go = {t: 0, d: d, x: q.x, y: q.y, k0: q.k, k1: k, to: to, arc: arc, fn: fn}; }
  function ease(k){ k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }
  function move(q, dt){ var g = q.go; if (!g || g.done) return; g.t += dt; var k = Math.min(1, g.t / g.d), e = ease(k), p = g.to(); q.x = g.x + (p[0] - g.x) * e; q.y = g.y + (p[1] - g.y) * e - Math.sin(k * Math.PI) * g.arc; q.k = g.k0 + (g.k1 - g.k0) * e; if (k === 1){ g.done = true; if (g.fn) g.fn(); } }
  function tap(q){ if (R === 1 || q.st || B.phase !== "play") return; eat(q); }
  /* the line is torn off and goes into his mouth: nom, nom, nom. A good one he only chews twice, and then he stops */
  function eat(q){ S.busy = true; at.feed = S.t; var had = document.activeElement === q.l.el; q.st = "fly"; cls(q, "up"); q.l.el.setAttribute("data-free", ""); snd.tear(); if (talk){ talk.off(); talk = null; }
    fly(q, .3, maw, .1, 16, function(){ q.l.el.style.visibility = "hidden"; mouth = {t: S.t, bites: q.food ? 3 : 2, stop: !q.food}; });
    [0, 1, 2].slice(0, q.food ? 3 : 2).forEach(function(i){ S.after(.32 + i * .16, function(){ snd.nom(); crumbs(5); }); });
    if (q.food) S.after(.82, function(){ mouth = null; snd.gulp(); swallowed(q); if (had) focus(); });
    else S.after(.92, function(){ snd.hm(); }); if (!q.food) S.after(1.05, function(){ giveBack(q); if (had) focus(); }); }
  function focus(){ var c = L.filter(function(q){ return !q.plain && !q.st; })[0], e = R === 1 ? null : c ? c.l.el : clean && clean.el; if (e) e.focus({preventScroll: true}); }
  function crumbs(k){ var p = maw(); S.burst(p[0], p[1] + 2, ["#fffaf0", "#e6d2a8", "#c9a877"], k); }
  function home(q, st, k){ q.go = null; q.k = 1; q.st = st; q.l.el.style.visibility = ""; q.l.el.removeAttribute("data-free"); q.l.el.disabled = true; cls(q, k); q.l.el.setAttribute("aria-label", q.l.el.textContent + (st === "ate" ? ". Eaten." : ". Stays on the page.")); }
  function swallowed(q){ home(q, "ate", "ate"); n++; at.yum = at.right = S.t; crumbs(12); says(H.some(YUM, 1)[0], 1.5); snd.mmm(); H.snd.good(n - 1); tell("yay", q, "<b>“Mmm!”</b> " + md(q.why || "I should have eaten that line.")); B.face("happy", 1.3); onward(q); }
  function giveBack(q){ var last; mouth = null; at.bad = S.t; snd.plop(); q.l.el.style.visibility = ""; var p = maw(); for (var i = 0; i < 7; i++) drops.push({x: p[0], y: p[1], vx: -40 + i * 13, vy: -30 - (i * 7 % 4) * 9, l: .7});
    var t = ex.type === "sort" ? "**“That’s not on my menu.”** " : "**“Too good to eat!”** ", again = R === 1, ok = B.miss("**" + plain(q) + "**\n" + t + q.why, under()); if (ok) tell("oops", q, md(t + q.why) + (again ? " <b>I’ll ask again.</b>" : "")); if (!ok) return away();
    says(ex.type === "sort" ? "Not for me!" : "Too good to eat!", 1.8); cls(q, "up wet"); fly(q, .32, function(){ return [S.W / 2, q.ty]; }, 1, 12, function(){ home(q, "wet", "wet now"); H.snd.step(); S.after(again ? .8 : 1.6, function(){ if (q.st !== "wet") return; if (again && B.phase === "play") later(q); else cls(q, "wet"); }); onward(q, again); }); }
  /* what comes after a line */
  function onward(q, again){ if (B.phase !== "play") return; if (R === 1){ cur = null; if (again) asked.push(q); if (asked.length) S.after(1, point); else S.after(.5, function(){ finish(); }); return; }
    if (R === 0 && n === food){ S.after(.45, finish); return; } S.after(.12, function(){ S.busy = false; }); }

  /* ---------- round 2: he points, the player decides ---------- */
  function point(){ cur = asked.shift(); cls(cur, "ask"); at.hop = S.t; snd.fork(); var b; do b = H.some(BEG, 1)[0]; while (b === V.beg); V.beg = b; says(b, 60); S.busy = false; }
  function answer(y){ var q = cur; if (!q || S.busy || B.phase !== "play") return; S.busy = true; cur = null; if (y) return eat(q);
    if (!q.food){ home(q, "ok", "ok"); at.right = S.t; H.snd.good(1); says(H.some(AWW, 1)[0], 1.4); tell("yay", q, "<b>Right, it stays.</b> " + md(q.why || "")); onward(q); return; }
    at.growl = S.t; snd.growl(); var t = "**“But that one was for me!”** ", ok = B.miss("**" + plain(q) + "**\n" + t + q.why, under()); if (!ok) return away(); tell("oops", q, md(t + q.why) + " <b>I’ll ask again.</b>"); says("Grrumble!", 1.2); cls(q, "wet now"); S.after(.8, function(){ if (B.phase === "play") later(q); }); onward(q, true); }
  /* a wrong answer: the line is open again, and he asks for it once more, after the others */
  function later(q){ q.st = ""; q.l.el.removeAttribute("aria-label"); cls(q, ""); }

  /* ---------- round 3: is the page clean? ---------- */
  function done(){ if (S.busy || B.phase !== "play") return; var F0 = L.filter(function(q){ return q.food && !q.st; }); if (!F0.length){ S.busy = true; at.clean = S.t; H.snd.glow(); finish("clean"); return; }
    S.busy = true; at.growl = S.t; snd.growl(); H.snd.sniff(); var q = F0[0], t = "**“Not yet! I can still smell a bite.”** " + (q.why ? "Here is a hint: " + q.why : "Read the lines once more."), ok = B.miss(t, under()); if (ok) tell("oops", null, md(t)); if (!ok) return away(); says("Sniff, sniff!", 1.8); S.after(.6, function(){ S.busy = false; }); }

  /* all eggs are gone: he eats the whole page, and is sorry */
  function away(){ mouth = null; if (talk){ talk.off(); talk = null; } S.after(.5, wipeAll); if (S.rm) wipeAll(); }
  function wipeAll(){ L.forEach(function(q){ q.l.off(); }); [yes, no, clean, head].forEach(function(b){ if (b) b.off(); }); yes = no = clean = head = null; L = []; joy = S.t; snd.nom(); goals(); if (S.rm) V.ys = V.ty; }
  function finish(how){ S.busy = true; [yes, no, clean].forEach(function(b){ if (b) b.off(); }); yes = no = clean = null; if (talk){ talk.off(); talk = null; } var ate = L.filter(function(q){ return q.st === "ate"; }), q = ate[ate.length - 1], w = "";
    L.forEach(function(q){ if (!q.plain && !q.st) home(q, "ok", "ok"); else if (q.st === "wet") cls(q, "wet"); var o = q.l, a = o.el.getAttribute("aria-label"); q.l = S.lab(o.el.innerHTML, o.el.className.replace("adv-l ", "")); if (a){ q.l.el.setAttribute("role", "text"); q.l.el.setAttribute("aria-label", a); } o.off(); }); G.lay(); var bub = S.g.canvas.closest(".adv").querySelector(".adv-bub p"), keep = R !== 2 && bub ? bub.cloneNode(true) : null; if (keep){ [].forEach.call(keep.querySelectorAll("small.bq"), function(e){ e.remove(); }); w = keep.innerHTML.replace(/(<br>)+$/, ""); }
    if (how === "clean") w = "<b>Yes, the page is clean!</b>"; B.clear(w); tidy(); if (B.phase === "end"){ at.end = S.t; S.after(.55, tidy); S.after(1.1, function(){ L.forEach(function(q){ q.l.off(); }); if (head){ head.off(); head = null; } L = []; joy = S.t; snd.paper(); [0, .2, .4, .6, .8].forEach(function(t){ S.after(.3 + t, snd.nom); }); S.after(1.3, function(){ H.snd.peeps(); S.burst(S.W / 2, V.ys + 34, ["#e0503a", "#f6968c", "#ffd65c"], 16); }); }); } }
  /* the finished page stays in view. On a small phone it gets tighter, and if even that is too tall, it makes room */
  function tidy(){ if (short() >= 44) return; S.small(true); L.forEach(function(q){ var c = q.l.el.style; c.minHeight = "0"; c.fontSize = "14.5px"; c.paddingTop = "3px"; c.paddingBottom = "4px"; }); sizes(); if (head && short() < 44){ head.off(); head = null; sizes(); } if (short() < 44){ L.forEach(function(q){ q.l.off(); }); if (head) head.off(); head = null; L = []; } G.lay(); }
  function open0(q){ return !q.plain && !q.st; }
  G.next = function(){ if (!ex || S.busy || S.titled) return null; if (R === 1) return cur ? (cur.food ? yes : no).el : null; var q = L.filter(function(q){ return open0(q) && q.food; })[0]; return q ? q.l.el : clean ? clean.el : null; };
  G.wrong = function(){ if (!ex || S.busy || S.titled) return null; if (R === 1) return cur ? (cur.food ? no : yes).el : null; var q = L.filter(function(q){ return open0(q) && !q.food; })[0]; return q ? q.l.el : clean && n < food ? clean.el : G.next(); };   /* round 1 with every good line already given back: there is no wrong move left */
  G.step = function(dt){ if (V.ys == null) return; goals(); if (S.rm) V.ys = V.ty; else { V.ys += (V.ty - V.ys) * Math.min(1, dt * 14); if (Math.abs(V.ys - V.ty) < .5) V.ys = V.ty; } if (V.fresh){ V.fresh = false; V.glide = null; V.slide = S.rm ? 0 : S.H; if (V.slide){ S.busy = true; S.after(.4, function(){ S.busy = false; }); } } if (V.slide){ V.slide *= 1 - Math.min(1, dt * 10); if (V.slide < 1) V.slide = 0; } L.forEach(function(q){ move(q, dt); }); put(); gliding(V.ys !== V.ty || !!V.slide); hush(); drops = drops.filter(function(d){ d.l -= dt; d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 190 * dt; return d.l > 0; }); H.amb(S, dt, "peep", 8); };

  /* ---------- the picture ---------- */
  var box = A.box, UP = 230;
  /* the forest with his den, painted once; y = UP is the back edge of the table */
  function woods(){ var W = S.W, i, x, y, k, q = A.g(), CP = root.ChickPix, M = []; box(0, 0, W, UP, "#3f7050"); for (x = 0; x < W; x += 3) box(x, UP - 34 + Math.round(Math.sin(x * .13) * 2 + rnd(x, 3) * 3), 3, 40, "#79ab66"); box(0, UP - 28, W, 28, "#79ab66");
    for (y = UP - 30; y < UP; y += 4) for (x = 0; x < W; x += 4){ k = rnd(x >> 3, y >> 2); if (k > .76) box(x, y, 4, 4, "#73a460"); else if (k < .18) box(x, y, 4, 4, "#7fb26c"); }
    for (k = 0; k < 10; k++) for (i = -1; i < W / 20 + 1; i++) M.push([i * 20 + (k % 2) * 10 + Math.round(rnd(k, i + 7) * 6), UP - 32 - k * 19 + Math.round(rnd(i, k + 40) * 7), Math.floor(rnd(i + 3, k) * 6)]); M.push([1, UP - 14, 0], [W - 2, UP - 16, 1]); M.sort(function(a, b){ return a[1] - b[1]; });
    M.forEach(function(p){ if (p[2] === 5) CP.bigTree(p[0], p[1] + 2, ["#3a7358", "#4e8d68", "#6caa7e", "#92c89a"]); else { CP.shadow(p[0], p[1], 9, 2); q.drawImage(fir(p[2]), Math.round(p[0] - 14), Math.round(p[1] - 40)); } });
    q.globalAlpha = .1; [[W * .2, 20], [W * .5, 13], [W * .8, 24]].forEach(function(r){ for (y = 0; y < UP; y++) box(r[0] + (UP - y) * .42, y, r[1], 1, "#fff6b8"); }); q.globalAlpha = 1;
    var rx = Math.min(Math.round(W / 2 - 9), 96), cx = Math.round(W / 2); CP.shadow(cx, UP - 5, rx + 4, 4); A.use(q); den(A, cx, UP - 6, {rx: rx, h: 88, ow: Math.min(52, Math.round(W * .27)), oh: 72, shelf: 50, big: true});
    /* trodden earth in front of the door */ for (y = UP - 6; y < UP; y++){ var w = cx * .6 + (y - UP + 6) * 3; box(cx - w, y, w * 2, 1, "#b88a5e"); } for (i = 0; i < 20; i++) box(cx + (rnd(i, 4) * 2 - 1) * cx * .55, UP - 5 + i % 5, 2, 1, i % 2 ? "#a2764e" : "#cda274");
    fern(A, 27, UP - 5); fern(A, W - 34, UP - 4); if (W > 240) mush(A, W - 52, UP - 5, "#f0a848"); mail(A, 12, UP - 3, true); A.use(q); }
  /* his table: thick boards, cut from one log */
  function table(){ var W = S.W, HH = S.H + 20, y, x, r = 0, C = ["#b9804f", "#b0774a", "#c08855"]; box(0, 0, W, 1, K); box(0, 1, W, 5, "#8c5c3e"); box(0, 1, W, 1, "#e0b07c"); box(0, 6, W, 1, "#5a3826"); for (y = 7; y < HH; y += 25, r++){ box(0, y, W, 25, C[r % 3]); box(0, y, W, 1, "#d49c68"); box(0, y + 24, W, 1, "#7a4c30"); for (x = (r * 23) % 19; x < W; x += 31) box(x, y + 5 + (x * 7 % 15), 12, 1, "rgba(107,62,36,.4)"); x = (r * 71 + 20) % W; rd(A, x, y + 12, 4, 2, "#9a6540"); rd(A, x, y + 12, 2, 1, "#7a4c30"); } }
  function sheet(x, y, w, h){ A.g().globalAlpha = .28; box(x + 3, y + 4, w, h, "#2b1410"); A.g().globalAlpha = 1; box(x - 1, y - 1, w + 2, h + 2, K); box(x, y, w, h, PAPER); box(x, y, w, 1, "#ffffff"); box(x, y + h - 2, w, 2, "#e6d6b4"); }
  /* the hole that a line leaves: bitten edges above and below, and the table under it */
  function hole(x, y, w, h){ var i, a, b; x = Math.round(x); y = Math.round(y); h = Math.round(h); function bite(i){ return i < 4 || i > w - 5 ? 0 : Math.round(Math.abs(Math.sin((i - 4) * Math.PI / 8)) * 2); } for (i = 0; i < w; i++){ a = bite(i); b = bite(i + 3 < w - 4 ? i + 3 : i); box(x + i, y + 2 - a, 1, h - 3 + a + b, K); if (i < 1 || i > w - 2) continue; box(x + i, y + 3 - a, 1, h - 5 + a + b, "#7d4f32"); box(x + i, y + 3 - a, 1, 1, "#54321f"); } }
  function pageNow(){ if (!L.length || B.phase === "hello") return; var w = V.pw, x = Math.round(S.W / 2 - w / 2), y = V.py, i; sheet(x, y, w, V.pe - y); if (head) box(x + 5, y + 3 + V.hh - 1, w - 10, 1, "#c4523a"); L.forEach(function(q, i){ var t = q.ty - q.h / 2; if (i && L[i - 1].st !== "ate" && q.st !== "ate") for (var X = x + 5; X < x + w - 6; X += 5) box(X, t - 1, 3, 1, "#cdb68c"); }); L.forEach(function(q){ if (q.st === "ate" || q.st === "fly") hole(x + 3, q.ty - q.h / 2 - 1, w - 6, q.h); }); }
  /* a few drops on the lines that he gave back */
  function wet(){ if (!L.length) return; L.forEach(function(q){ if (q.st !== "wet") return; var x0 = S.W / 2 - V.pw / 2, x1 = S.W / 2 + V.pw / 2, y = Math.round(q.y); [[x1 - 9, -5], [x1 - 6, 3], [x0 + 7, 7 - q.h / 2 - 3]].forEach(function(p, i){ drop(p[0], y + p[1], i < 1); }); }); drops.forEach(function(d){ drop(d.x, d.y, false); }); }
  function drop(x, y, big){ x = Math.round(x); y = Math.round(y); if (big){ box(x, y - 3, 1, 1, "#4a94c4"); box(x - 1, y - 2, 3, 1, "#4a94c4"); box(x - 2, y - 1, 5, 3, "#5aa8d8"); box(x - 1, y + 2, 3, 1, "#4a94c4"); box(x - 1, y - 1, 1, 2, "#e6f6ff"); } else { box(x, y - 2, 1, 1, "#4a94c4"); box(x - 1, y - 1, 3, 2, "#5aa8d8"); box(x, y + 1, 1, 1, "#4a94c4"); box(x - 1, y - 1, 1, 1, "#e6f6ff"); } }
  /* his fork comes from the right and points at the line */
  function fork(q){ var u = since("hop"), k = S.rm ? 1 : ease(u / .25), x = Math.round(S.W / 2 + V.pw / 2 - 5 + (1 - k) * 26 + (S.rm ? 0 : Math.round(Math.sin(S.t * 6) * 1.4))), y = Math.round(q.ty), e = S.W + 2; box(x + 8, y - 2, 4, 5, K); box(x + 11, y - 2, e - x, 5, K); box(x - 1, y - 6, 10, 13, K); box(x, y - 5, 8, 11, "#e6e9f0"); [-3, 1].forEach(function(d){ box(x - 1, y + d - 0, 7, 3, K); }); box(x + 6, y - 5, 2, 11, "#c4cad6"); box(x + 9, y - 1, 5, 3, "#c4cad6"); box(x + 9, y - 1, 5, 1, "#f6f8fc"); box(x + 13, y - 1, e - x, 3, "#e0503a"); box(x + 13, y - 1, e - x, 1, "#f6968c"); }
  /* the sign with the number of bites */
  function sign(x, y){ if (B.phase === "hello" || B.phase === "lost") return; var d = R === 0 ? String(Math.max(0, food - n)) : B.phase === "play" ? "?" : "0"; root.ChickPix.shadow(x, y, 5, 2); A.use(S.g); A.ob(x - 1, y - 9, 3, 9, "#8c5c3e"); A.ob(x - 12, y - 33, 25, 25, "#e6bd86"); box(x - 12, y - 33, 25, 1, "#f8dcae"); box(x - 12, y - 10, 25, 2, "#b8844f"); write(A, "BITES", x - 9, y - 30, K); write(A, d, x - 2, y - 22, d === "0" ? "#2f6b2a" : "#b03424", 2); }
  /* the napkin around his neck */
  function bib(x, y, a){ x = Math.round(x + (a.dx || 0)); y = Math.round(y - (a.dy || 0)) - 20; for (var j = 0; j < 9; j++){ var w = j < 2 ? 9 - j * 0 : 9 - Math.round((j - 1) * 1.15); box(x - w - 1, y + j, 2 * w + 2, 1, K); } box(x - 1, y + 9, 2, 1, K); for (j = 0; j < 8; j++){ w = j < 2 ? 8 : 8 - Math.round((j - 1) * 1.15); for (var i = -w; i < w; i++) box(x + i, y + j, 1, 1, ((i + 40) >> 1) % 2 ^ (j >> 1) % 2 ? "#e0503a" : "#fffaf0"); } }
  function bear(ys){ var g = S.g, x = V.bx, y = ys - 3, p = B.phase, party = p === "between" || p === "end" || S.over, yum = since("yum") < 1.2, mode = party || yum ? "happy" : "rest", o = {shadow: true, fx: party}, dy = 0, ch = mouth ? S.t - mouth.t : -1;
    if (p === "hello" && (S.t % 5) > 3.4) mode = "happy"; if (since("feed") < .32) dy = 0; if (mouth){ mode = "rest"; o.f = 0; if (!S.rm && ch < mouth.bites * .16) dy = Math.floor(ch / .08) % 2 ? 1 : 0; } if (since("growl") < .7 && !S.rm) x += Math.round(Math.sin(S.t * 60)); if (since("bad") < .3) o.f = 0; if (p === "lost"){ mode = "rest"; }
    var a = S.critter("bear", mode, x, y + dy, o) || {}; A.use(g); bib(x, y + dy, a); x = Math.round(x + (a.dx || 0)); var my = Math.round(y + dy - (a.dy || 0)) - 21;
    /* an open mouth while the line comes, and while he chews */
    var op = since("feed") > .08 && since("feed") < .34 && B.phase === "play" && !mouth || mouth && Math.floor(ch / .08) % 2 === 0 && ch < mouth.bites * .16; if (op){ box(x - 3, my - 1, 6, 5, K); box(x - 2, my, 4, 3, "#8c2f2a"); box(x - 1, my + 2, 2, 1, "#f08a80"); }
    if (mouth){ var bit = Math.min(mouth.bites, Math.floor(ch / .16)), w = 13 - bit * (mouth.stop ? 2 : 4); if (w > 0){ box(x + 2, my - 2, w + 2, 7, K); box(x + 3, my - 1, w, 5, PAPER); box(x + 4, my, Math.max(0, w - 2), 1, "#b09a78"); box(x + 4, my + 2, Math.max(0, w - 4), 1, "#b09a78"); } if (mouth.stop && ch > .34){ box(x + 17, my - 21, 2, 4, "#fffcf0"); box(x + 17, my - 15, 2, 2, "#fffcf0"); } }
    if (p === "lost") [[-9, 3], [8, 5], [-6, 7]].forEach(function(q){ box(x + q[0], my + q[1], 2, 1, "#fffaf0"); }); }
  /* while he says hello: a page that he has already tasted, honey and a cup */
  function meal(ys){ var fl = floor0(), h = Math.min(74, fl - ys - 22), w = 92, x = Math.round(S.W / 2 - w / 2), y = Math.round(ys + 7 + (fl - ys - 7 - h) / 2), i, j; if (h < 20) return; sheet(x, y, w, h); for (j = 0; j * 9 + 14 < h; j++){ var X = x + 9; for (i = 0; X < x + w - 14; i++){ var ww = 5 + Math.floor(rnd(i, j) * 11); ww = Math.min(ww, x + w - 10 - X); box(X, y + 9 + j * 9, ww, 2, i === 1 && j % 3 === 1 ? "#d9644a" : "#b8a484"); X += ww + 3; } }
    var g = S.g; g.save(); g.beginPath(); g.rect(x - 1, y - 1, w + 5, h + 6); g.clip(); [[x + w - 3, y + 5, 7], [x + w + 1, y + 14, 6], [x + 4, y + h, 7], [x + 14, y + h + 2, 5]].forEach(function(b){ rd(A, b[0], b[1], b[2] + 1, b[2] + 1, K); }); [[x + w - 3, y + 5, 7], [x + w + 1, y + 14, 6], [x + 4, y + h, 7], [x + 14, y + h + 2, 5]].forEach(function(b){ rd(A, b[0], b[1], b[2], b[2], "#b57d4d"); }); box(x + w + 1, y - 1, 3, h + 6, "#b57d4d"); box(x - 1, y + h + 1, w + 5, 4, "#b57d4d"); g.restore();
    jar(A, x - 13, y + h * .5, 0); if (x > 44) jar(A, x - 27, y + h * .5 + 8, 1); [[x + w + 12, y + h - 8], [x + w + 20, y + h - 16], [x + w + 26, y + h - 4]].forEach(function(c){ box(c[0], c[1], 2, 2, PAPER); }); }
  /* the end: he bites a heart out of a page, for the player */
  var HEART = ["..###...###..", ".#####.#####.", "#############", "#############", "#############", ".###########.", "..#########..", "...#######...", "....#####....", ".....###.....", "......#......"];
  function heart(ys){ var u = S.rm ? 9 : S.t - joy, fl = floor0(), h = clamp(fl - ys - 18, 36, 78), w = h > 70 ? 112 : 92, x = Math.round(S.W / 2 - w / 2), y = Math.round(ys + 9 + Math.max(0, fl - ys - 9 - h - 6) / 2), k = ease(u / .3), s = h > 70 ? 5 : h > 52 ? 4 : 3, i, j; if (fl - ys < 54) return; y += Math.round((1 - k) * 60); sheet(x, y, w, h); [0].forEach(function(q, r){ if (r === 0) for (j = 0; j * 9 + 14 < h; j++){ box(x + 6, y + 9 + j * 9, 10 - j % 2 * 3, 1, "#d8c8a4"); box(x + w - 16 + j % 2 * 3, y + 9 + j * 9, 10 - j % 2 * 3, 1, "#d8c8a4"); } });
    var X = Math.round(S.W / 2 - 13 * s / 2), Y = Math.round(y + h / 2 - 11 * s / 2), part = clamp((u - .35) / 1, 0, 1) * 13; function on(i, j){ return j >= 0 && j < 11 && HEART[j][i] === "#" && i < part; } for (j = 0; j < 11; j++) for (i = 0; i < 13; i++) if (on(i, j)) box(X + i * s - 1, Y + j * s - 1, s + 2, s + 2, K); for (j = 0; j < 11; j++) for (i = 0; i < 13; i++) if (on(i, j)){ box(X + i * s, Y + j * s, s, s, "#e0503a"); if (!on(i, j - 1)) box(X + i * s, Y + j * s, s, 1, "#f6968c"); } jar(A, x - 13, y + h - 6, 0); jar(A, x + w + 12, y + h - 6, 1); if (part > 3) box(X + 2 * s, Y + 2 * s, s, s, "#ffc8bc"); }
  G.draw = function(g){ var W = S.W, ys = Math.round(V.ys), p = B.phase, party = p === "between" || p === "end" || S.over, CP = root.ChickPix; g.drawImage(A.still(S, "bwoods", woods, W, UP), 0, ys - UP); if (ys > 90) H.flies(S, 5, Math.max(4, ys - 120), ys - 60); A.use(g);
    /* the lamp over the shelf */ if (!S.rm){ g.globalAlpha = .1; rd(A, W / 2, ys - 50, 26 + A.flick(S, 1), 18 + A.flick(S, 2), "#fff0b0"); g.globalAlpha = 1; }
    sign(W - 18, ys - 2); A.use(g); g.drawImage(A.still(S, "btable", table, W, S.H + 20), 0, ys); bear(ys); A.use(g);
    var rt = since("right"), bad = Math.min(since("bad"), since("growl")); S.chick(bad < 1.3 ? "sad" : party ? "cheer" : rt < .9 ? "happy" : "rest", V.cx, ys - 2, {dy: !S.rm && rt < .4 ? Math.round(Math.sin(rt / .4 * Math.PI) * 6) : !S.rm && since("feed") < .25 ? Math.round(Math.sin(since("feed") / .25 * Math.PI) * 4) : 0}); A.use(g);
    if (p === "hello" || p === "between" && !L.length) meal(ys); else if (p === "lost" && !L.length) jarTea(ys); else if ((p === "end" || S.over) && !L.length) heart(ys); pageNow();
    if (top && top.isConnected){ if (top.width !== W || top.height !== S.H){ top.width = W; top.height = S.H; } var c = top.getContext("2d"); c.clearRect(0, 0, W, S.H); A.use(c); wet(); if (cur && !V.slide) fork(cur); A.use(g); } };
  /* after a page too much: a cup of tea, honey and crumbs */
  function jarTea(ys){ var g = S.g, fl = floor0(), z = fl - ys > 62 ? 2 : 1, i; if (fl - ys < 30) return; var X = Math.round(S.W / 2), Y = Math.round(ys + (fl - ys) / 2 + 7 * z); g.save(); g.translate(X, Y); g.scale(z, z); g.globalAlpha = .28; rd(A, -11, 1, 15, 2, "#2b1410"); rd(A, 17, 1, 7, 2, "#2b1410"); g.globalAlpha = 1; box(-21, -13, 18, 14, K); box(-22, -13, 20, 11, K); box(-21, -12, 18, 10, "#fffcf4"); box(-20, -2, 16, 2, "#e2d8c6"); box(-21, -12, 18, 3, "#b86a34"); box(-21, -12, 18, 1, "#d98a4a"); box(-2, -10, 5, 7, K); box(-2, -8, 3, 3, "#b9804f"); box(-15, -7, 2, 2, "#e0503a"); box(-12, -7, 2, 2, "#e0503a"); box(-15, -5, 5, 1, "#e0503a"); box(-14, -4, 3, 1, "#e0503a"); jar(A, 17, 0, 0);
    if (!S.rm) for (i = 0; i < 2; i++){ var u = (S.t * .5 + i * .5) % 1; g.globalAlpha = (1 - u) * .7; box(-15 + i * 6 + Math.sin(u * 7) * 2, -15 - u * 9, 1, 3, "#fffcf4"); } g.globalAlpha = 1; g.restore(); for (i = 0; i < 14; i++) box(X + (rnd(i, 2) - .5) * 130, Y + 6 + rnd(i, 8) * 9, 2, 1 + i % 2, PAPER); }
  return G; }});
})(window);
