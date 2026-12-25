/* Boss round "Full cheeks" with Hazel the squirrel (Dec 2026). She lives in a hollow oak full of acorns. She gives an answer, and the player judges it: is she right, or are her cheeks full?
   FAIR: whether she is right is drawn by chance, and her words, her face and her cheeks (always a bit full) are the same for a right and a wrong answer. Only knowing helps.
   Round 1: one answer; if it is wrong, pick the right one from her sacks. Round 2: two answers, one in each cheek; perhaps neither is right. Round 3: like round 1, but she gives a reason that has nothing to do with the question.
   A sort exercise gives several short questions. A number exercise is only one, so a second number question of the same unit joins it (SEEN: the picker shows every exercise of the unit to fit() first). */
(function(root){
"use strict";
var K = "#3b2419", PK = root.AdvPick, SEEN = {}, RIGHT = "She’s right!", FULL = "Full cheeks!";

/* ---------- what Hazel says. None of it depends on whether she is right ---------- */
var LEAD = ["I say:", "Easy! I say:", "Mmf… I say:", "My answer:", "Listen! I say:"];
var WHY = ["My tail never lies!", "I said it three times, so it’s true!", "Every squirrel in this oak agrees!", "I dreamed it last night!", "I wrote it on my best leaf!", "It just sounds so nice!", "My grandma said it, too!", "I’ve been sure since breakfast!", "Look at my face. So sure!", "I’m never wrong before lunch!"];
var TIP = ["She sounds sure, but that doesn’t make her answer right.", "That isn’t a reason. Look at the question again.", "That’s nice, but it doesn’t show that the answer is right.", "A good reason has something to do with the question."];

/* ---------- small helpers (from boss-fox.js) ---------- */
function plain(t){ return String(t).replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1").replace(/\{\{(?:[^|}]*\|)?([^}]+)\}\}/g, "$1").replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[*`]/g, ""); }
function norm(t){ return plain(t).toLowerCase().replace(/[^a-z0-9\u00c0-\u024f%+\-−.]+/g, " ").trim(); }
function mix(a){ return root.Adventure ? root.Adventure.shuffle(a) : a.slice(); }
function any(a){ return a[Math.floor(Math.random() * a.length)]; }
function num(v, u){ var s = String(Math.abs(v)); if (/e/.test(s)) s = Math.abs(v).toFixed(8).replace(/0+$/, ""); if (Math.abs(v) >= 1000 && !/^(CE|BCE|\(?year\)?)$/.test(u)) s = s.replace(/^\d+/, function(d){ return d.replace(/\B(?=(\d{3})+$)/g, ","); }); u = u.replace(/\s*\(.*\)\s*/, "").trim(); if (Math.abs(v) === 1) u = u.replace(/^people\b/, "person").replace(/\b([a-z]+?)(ies|(?:ch|sh|x)es|s)\b/, function(m, a, e){ return a + (e === "ies" ? "y" : e.replace(/e?s$/, "")); }); return (v < 0 ? "−" : "") + s + (!u ? "" : u === "%" ? "%" : " " + u); }
function short(t){ t = plain(t).replace(/[.]$/, "").replace(/“/g, "‘").replace(/”/g, "’").replace(/"([^"]*)"/g, "‘$1’"); if (/^‘[^‘’]*’$/.test(t)) t = t.slice(1, -1); return "“" + (t.length > 46 ? t.slice(0, 42).replace(/[\s,;:.]+\S*$/, "") + "…" : t) + "”"; }
function join(a, b){ return a + (b ? " " + b : ""); }
function belongs(i, B){ return short(i.t) + " goes under **“" + String(B[i.b]).replace(/\*/g, "").replace(/“/g, "‘").replace(/”/g, "’") + "”**."; }
function fits(it, b){ return it.b === b || (it.also || []).indexOf(b) > -1; }
var COUNT = /^(members|people|households|rows|characters|edits|signs|times|waits|studies|results|lines|values|walks|heads|ways|false alarms|days|farmers|pairs|questions|coins|votes|seats)\b/;   /* things that nobody can cut in pieces */
/* the answer and the wrong numbers of an exercise: [{t, ok, why}] or null */
function values(x){ var u = String(x.unit || ""), W = []; if (!isFinite(+x.answer)) return null; (x.wrongs || []).forEach(function(w){ var v = +w.v, t = num(v, u); if (!isFinite(v) || !w.why || v % 1 && !(x.answer % 1) && COUNT.test(u) || Math.abs(v - x.answer) <= (+x.tol || 0) + 1e-9 || W.length > 2 || t === num(+x.answer, u) || W.some(function(q){ return q.t === t; })) return; W.push({t: t, v: v, why: w.why}); });
  return W.length < 2 ? null : [{t: num(+x.answer, u), v: +x.answer, ok: true, why: x.why || ""}].concat(W); }

/* ---------- does it fit? The words are measured with the real letters, in CSS px ---------- */
var ctx = null, WC = {}, EDGE = .56;
function wide(t, fs){ var k = fs + t; if (WC[k]) return WC[k]; if (!ctx && root.document) ctx = root.document.createElement("canvas").getContext("2d"); if (!ctx) return t.length * fs * .56; ctx.font = "700 " + fs + "px 'Comic Relief','Atkinson Hyperlegible',sans-serif"; var n = Math.max(ctx.measureText(t).width * 1.02, t.length * fs * .47); if (root.document.fonts && !root.document.fonts.check(ctx.font)){ root.document.fonts.load(ctx.font); return Math.max(n, t.length * fs * .51); } return WC[k] = n; }
function rows(t, fs, w){ var n = 1, x = 0, sp = fs * .27; plain(t).split(/\n/).forEach(function(line, j){ if (j){ n++; x = 0; } line.split(/\s+/).forEach(function(q){ var z = wide(q, fs); if (x && x + sp + z > w){ n++; x = z; } else x += (x ? sp : 0) + z; while (x > w){ n++; x -= w; } }); }); return n; }
function screen(){ var w = root.innerWidth || 390, h = root.innerHeight || 780, W = Math.min(w, 600), say = h < 641 ? 96 : 112, st = h - 64 - say, z = W < 560 || st / 3 < 215 ? 2 : 3; return {w: w, h: h, W: W, say: say, st: st, z: z, tiny: h < 641}; }
function longText(x){ return x.type === "sort" && Math.max.apply(null, x.buckets.concat(x.items.map(function(i){ return i.t; })).map(PK.len)) > 34; }
function fit(x){ var ok = x.type === "number" ? values(x) : x.type === "sort" && x.buckets.length > 1 && x.buckets.length < 6 && x.items.length > 3 && x.items.every(function(i){ return i.why; }) && x.buckets.every(function(b, k){ return x.items.some(function(i){ return i.b === k; }); }); if (!ok) return 9;
  var s = screen(), sm = s.tiny || longText(x), fs = sm ? 15.5 : 18, lh = fs * 1.3, z = s.z, tw = Math.min(s.W - 52 * z, 330) - 20, sw = Math.min(s.W - 34, 460) - 28, cw = Math.min(s.W - 34, 440) - 26, hw = (s.W - 40) / 2 - 24, N = x.type === "number", bf = s.tiny ? 15.5 : sm ? 16 : 17, bl = bf * (s.tiny ? 1.35 : 1.4), bw = s.W - 28 - (s.tiny ? s.w < 375 ? 0 : 69 : 86);
  function max(L, f){ return Math.max.apply(null, L.map(f)); }
  var T = N ? values(x).map(function(v){ return v.t; }) : x.buckets, I = N ? [] : x.items.map(function(i){ return i.t; }), two = !N && x.buckets.length === 2, room = s.st - 9 * z - Math.max(0, (s.tiny ? 29 : 36) + (rows(x.q, bf, bw - 6) + 2) * bl - s.say);
  function sign(L, more){ return N ? 0 : max(L, function(t){ return rows(t, fs, sw); }) * lh + 16 + 6 * z + (more ? 18 : 0); }
  function cards(L, n, up){ var g = L.every(function(t){ return rows(t, fs, hw) < 3 && plain(t).split(/\s+/).every(function(q){ return wide(q, fs) < hw; }); }); if (g) return Math.ceil(n / 2) * (max(L, function(t){ return rows(t, fs, hw); }) * lh + 20 + up); var H = L.map(function(t){ return rows(t, fs, cw) * lh + 20 + up; }).sort(function(a, b){ return b - a; }); return H.slice(0, n).reduce(function(a, b){ return a + b; }, 0); }
  var judge = sign(I) + max(T, function(t){ return rows(t, fs, tw); }) * lh + 17 * 2.4 + 24 + 34 * z + 54, pick = two ? 0 : sign(I) + 44 * z + cards(T, T.length - 1, 12 * z), cheek = sign(two ? T : I, true) + 44 * z + 54 + cards(two ? I : T, 2, 21),
    whys = N ? values(x).map(function(v){ return v.why; }) : x.items.map(function(i){ return belongs(i, x.buckets) + " " + i.why; }), end = (s.tiny ? 29 : 36) + (max(whys, function(t){ return rows(t, bf, bw); }) + 4) * bl + 57;
  var k = PK.full(Math.max(judge / room, pick / room, cheek / room, end / (s.h * .55))); if (k < 9 && N) SEEN[x.id] = x; return k; }

/* ---------- small pixel pictures: the check mark and the cross ---------- */
var PICS = {};
function pic(name, R, pal){ if (!PICS[name]){ var c = document.createElement("canvas"), g = c.getContext("2d"); c.width = R[0].length; c.height = R.length; R.forEach(function(r, y){ for (var x = 0; x < r.length; x++) if (pal[r[x]]){ g.fillStyle = pal[r[x]]; g.fillRect(x, y, 1, 1); } }); PICS[name] = {u: c.toDataURL(), w: c.width, h: c.height}; } return PICS[name]; }
var OKP = ["....KKKKK....", "..KKgggggKK..", ".KggggggggGK.", ".KgggggggWWK.", "KggggggggWWGK", "KgggggggWWgGK", "KgWWggggWWgGK", "KgWWWggWWggGK", "KggWWWWWWggGK", ".KggWWWWggGK.", ".KgggWWggGGK.", "..KKGGGGGKK..", "....KKKKK...."];
var NOP = ["....KKKKK....", "..KKgggggKK..", ".KggggggggGK.", ".KgWWgggWWGK.", "KggWWWgWWWgGK", "KgggWWWWWggGK", "KggggWWWgggGK", "KgggWWWWWggGK", "KggWWWgWWWgGK", ".KgWWgggWWGK.", ".KggggggGGGK.", "..KKGGGGGKK..", "....KKKKK...."];
var TAIL = pic.bind(null, "tail", ["......KW", "....KKWW", "...KWWWW", "..KWWWWW", ".KWWWWWW", "KWWWWWWW", ".KWWWWWW", "..KKWWWW", "....KKWW", "......KW"], {K: K, W: "#fffefa"});
function mark(ok){ return ok ? pic("ok", OKP, {K: K, g: "#5fae4a", G: "#3f8a36", W: "#ffffff"}) : pic("no", NOP, {K: K, g: "#dc5a44", G: "#b03c2c", W: "#ffffff"}); }

function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  chat: function(){ [0, .07, .14, .23].forEach(function(t, i){ T(980 + (i * 170) % 400, t, .045, "triangle", .15, 1300); }); },
  pop: function(i){ T(420 + (i % 4) * 90, 0, .07, "sine", .4, 1100 + i * 40); N(0, .03, .22, 2600); },
  sack: function(i){ N(0, .09, .32, 900); T(170 + i * 24, 0, .09, "triangle", .3, 110); },
  gold: function(){ [1047, 1319, 1568, 2093].forEach(function(f, i){ T(f, i * .055, .2, "sine", .1); }); },
  crunch: function(){ N(0, .05, .24, 3800); N(.09, .05, .2, 3200); }
};

/* ---------- acorns and the things in the storeroom, for the round and for the map ---------- */
function acorn(A, x, y, gold){ x = Math.round(x); y = Math.round(y); var c = gold ? ["#ffd65c", "#e0a030", "#fff6c4", "#c9822a"] : ["#d99a52", "#b0713a", "#f2c284", "#7a4a2e"]; A.box(x, y - 9, 1, 2, K); A.box(x - 3, y - 8, 7, 4, K); A.box(x - 4, y - 7, 9, 3, K); A.box(x - 3, y - 7, 7, 2, c[3]); A.box(x - 3, y - 7, 2, 1, gold ? "#f0b850" : "#a06a42"); A.box(x - 3, y - 4, 7, 3, K); A.box(x - 2, y - 1, 5, 1, K); A.box(x - 1, y, 3, 1, K); A.box(x - 2, y - 4, 5, 3, c[0]); A.box(x + 1, y - 4, 2, 3, c[1]); A.box(x - 1, y - 1, 3, 1, c[1]); A.box(x - 2, y - 4, 1, 2, c[2]); }
function nut(A, x, y, c){ A.box(x, y - 2, 1, 1, K); A.box(x - 2, y - 1, 5, 4, K); A.box(x - 1, y + 3, 3, 1, K); A.box(x - 1, y - 1, 3, 1, "#8c5634"); A.box(x - 1, y + 1, 3, 1, c || "#e0a45c"); A.box(x, y + 2, 1, 1, "#b0713a"); A.box(x - 1, y + 1, 1, 1, "#f6d09a"); }
function jar(A, x, y, c, l){ A.ob(x, y - 10, 9, 9, c); A.box(x + 1, y - 9, 1, 6, "rgba(255,255,255,.55)"); A.box(x + 7, y - 10, 2, 9, "rgba(59,36,25,.16)"); A.box(x, y - 13, 9, 3, K); A.box(x + 1, y - 12, 7, 1, l || "#fff1d6"); A.box(x + 3, y - 6, 4, 3, "#fff6e0"); }
function basket(A, x, y){ var i; for (i = 0; i < 4; i++) nut(A, x + 3 + i * 5, y - 13 - i % 2, ["#d99a52", "#e8b060"][i % 2]); A.ob(x, y - 9, 22, 9, "#c9955c"); for (i = 0; i < 22; i += 4){ A.box(x + i, y - 7, 2, 2, "#9a6a3e"); A.box(x + i + 2, y - 4, 2, 2, "#9a6a3e"); } A.box(x, y - 9, 22, 1, "#e8bf88"); A.box(x, y - 1, 22, 1, "#8c5c3e"); }
function balance(A, x, y){ A.ob(x - 6, y - 3, 13, 2, "#d9a441"); A.ob(x - 1, y - 20, 3, 17, "#d9a441"); A.box(x - 1, y - 20, 1, 17, "#ffe08a"); A.ob(x - 13, y - 19, 27, 1, "#ffd65c"); A.disc(x, y - 21, 2, 2, K); A.disc(x, y - 21, 1, 1, "#ffe9a0"); [-12, 12].forEach(function(d){ A.box(x + d - 3, y - 17, 1, 6, "#8c5c3e"); A.box(x + d + 3, y - 17, 1, 6, "#8c5c3e"); A.box(x + d - 5, y - 11, 11, 3, K); A.box(x + d - 4, y - 11, 9, 1, "#ffd65c"); A.box(x + d - 3, y - 10, 7, 1, "#d9a441"); nut(A, x + d, y - 15); }); }

root.AdvBoss.add("squirrel", {
  /* on the map: the great oak with her storeroom in the hollow */
  land: {h: 84, draw: function(A, CP, cx, y){ var i, w, t = cx - 8; CP.shadow(t, y, 34, 5);
    for (i = 0; i < 40; i++){ w = 21 + (i < 9 ? (9 - i) * (9 - i) * .13 : 0) + (i > 30 ? (i - 30) * .6 : 0); A.box(t - w - 1, y - i, w * 2 + 2, 1, K); A.box(t - w, y - i, w * 2, 1, "#8c5c3e"); A.box(t - w + 2, y - i, 3, 1, "#a87650"); A.box(t + w - 5, y - i, 5, 1, "#6b4430"); if (i % 9 < 5) A.box(t - w + 7, y - i, 1, 1, "#6b4430"); }
    A.g().drawImage(root.MapScenery.old(), 4, 0, 104, 76, cx - 52, y - 81, 104, 76);
    /* the hollow, with the warm room behind it */
    A.disc(t, y - 17, 15, 15, K); A.box(t - 15, y - 17, 31, 17, K); A.disc(t, y - 17, 14, 14, "#dcae7c"); A.box(t - 14, y - 17, 29, 17, "#dcae7c"); A.disc(t, y - 17, 11, 12, "#b98555"); A.box(t - 11, y - 17, 23, 16, "#b98555"); A.box(t - 14, y - 2, 29, 2, "#8f6240");
    A.box(t - 11, y - 17, 23, 1, K); A.box(t - 11, y - 18, 23, 1, "#e6b984"); [["#e0503a", -9], ["#ffd65c", -4], ["#5e9e58", 1], ["#8a5a9e", 6]].forEach(function(q){ A.ob(t + q[1], y - 23, 3, 4, q[0]); }); A.ob(t - 10, y - 9, 10, 7, "#c9955c"); A.box(t - 10, y - 7, 10, 1, "#8c5c3e"); [0, 6].forEach(function(q){ nut(A, t - 8 + q, y - 13); }); acorn(A, t + 6, y - 3, true);
    /* a small lamp over the door, the ladder and the acorns outside */
    A.box(t, y - 37, 1, 3, K); A.ob(t - 2, y - 34, 5, 4, "#ffe07a"); for (i = 0; i < 34; i++){ A.box(t - 34 + i * .3, y - i, 2, 1, "#dcae7c"); A.box(t - 26 + i * .3, y - i, 2, 1, "#b98555"); } for (i = 4; i < 32; i += 5) A.box(t - 32 + i * .3, y - i, 7, 1, "#8c5c3e"); acorn(A, t - 38, y + 1); acorn(A, t - 18, y + 2); }},
  title: "Full cheeks", types: ["number", "sort"], fit: fit,
  good: function(X){ var n = X.filter(function(x){ return x.type === "number"; }).length; return n > 0 && n < 3; },   /* both kinds: three rounds of numbers are too much arithmetic */
  lines: {hello: "“Mmf! Welcome to my oak! I have an answer for every question, but I’m not always right. When I’m wrong, tap <b style=\"white-space:nowrap\">Full cheeks!</b>”", go: "I’ll listen closely!", next: ["“Mmf! In the next round, I’ll hide an answer in each cheek. One of them may be right, or neither.”", "“In the last round, I’ll also tell you why I’m so sure. My reasons aren’t always good ones!”"],
    lose: "“You have no eggs left, so I’ll give you three new ones. Let’s try this round again.”", later: "“That’s fine! I’ll finish my acorn until you come back.”", bye: "“My cheeks are still full, but now I check my answers before I say them!”"},
  make: function(S, B, H){
  var A = H.A, md = H.md, clamp = H.clamp, V = {}, ph = "hello", ex = null, round = 0, Q = [], q = null, total = 0, won = 0, used = [], spare = [], shown = {}, sign = null, talk = null, bA = null, bB = null, cards = [], nuts = [], cover = -1, live = null, sad = 0, leads = [], whys = [], me = {}, puff = 0, pops = 0, G = {};
  H.css("squirrel", ".adv .adv-l.hzc{animation:none;transition:none;max-width:none;padding:6px 12px 9px}.adv .adv-l.hzc:disabled{cursor:default;color:#2b1a12}.adv .adv-l.hzs{background:none;box-shadow:none;padding:5px 11px 8px;font-size:19px}.adv.sm .adv-l.hzs{font-size:16px}.adv .adv-l.hzk{padding-top:23px;background:#fffefa}.hzk .hzy{position:absolute;left:0;right:0;top:0;height:17px;font-size:13px;line-height:16px;background:#8a4a24;color:#fff6e0;box-shadow:0 2px 0 #3b2419}" +
    ".adv .adv-l.hzc.ok{background:#d3edbb;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #a6d089}.adv .adv-l.hzc.no{background:#f9cbbd;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e8a390}.adv .adv-l.hzs.ok,.adv .adv-l.hzs.no{background:none;box-shadow:none}.hzc.ok .hzy{background:#3c7a30}.hzc.no .hzy{background:#a63c2a}.adv-l .hzi{position:absolute;pointer-events:none;image-rendering:pixelated;background-size:100% 100%;z-index:3}" +
    ".adv-l.hzt{background:#fffefa;max-width:none;padding:6px 11px 9px;z-index:2;animation:advpop .28s backwards;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -3px 0 #e9dcc4}.adv-l.hzt small{font-size:14.5px;line-height:1.25}.adv-l.hzt b{display:block;font-size:1.12em;line-height:1.25}.adv.sm .adv-l.hzt b{font-size:1.04em}.adv-l.hzq{max-width:none;z-index:1;padding:6px 14px 10px}.adv-l.hzq small{order:-1;font-size:14.5px;color:#4a2c18}.adv .adv-stage .adv-l.hzg{padding:5px 10px 9px;font-size:18px;min-height:46px;z-index:2}" +
    ".hzn{display:block;margin:4px 0 0;padding:2px 8px 3px;background:#ffeab4;box-shadow:inset 0 -2px 0 #efcf86;text-wrap:balance}.hzo{display:block;font-weight:700;font-size:14.5px;line-height:1.3;margin:0 0 4px;color:#5a3826}@media (prefers-reduced-motion:reduce){.adv-l.hzt{animation:none}}");
  function tell(t){ if (live) live.textContent = t; }
  function deal(L, from){ if (!L.length) mix(from).forEach(function(t){ L.push(t); }); return L.pop(); }
  /* somebody who plays with the keyboard gets the first button of the new choice; nobody else sees a frame around one of them */
  var box = document.querySelector(".adv"), keys = false; box.addEventListener("keydown", function(){ keys = true; }, true); box.addEventListener("pointerdown", function(){ keys = false; }, true);
  function focus(e){ (keys && e ? e : box).focus({preventScroll: true}); }

  /* ---------- the questions of a round ----------
     a question = {x: exercise, on: the sign or "", o: [{t, ok, why}], it: the item}. claim() then decides by chance what Hazel says. */
  G.start = function(x, r, again){ ex = x; round = r; won = 0; Q = []; spare = []; shown = {}; if (!again) used = used.filter(function(z){ return z !== x.id; }); S.small((root.innerHeight || 780) < 641 || longText(x)); nuts = [];
    if (x.type === "number"){ Q = [numQ(x)]; var c = mate(); if (c) Q.push(numQ(c)); if (Math.random() < .5) Q.reverse(); }
    else if (two()){ if (r === 1){ Q = pairs(mix(x.items)).slice(0, 3); } else { Q = mix(H.some(x.items, r ? 5 : 4)).map(itemQ); } }
    else Q = H.some(x.items, r === 2 ? 4 : 3).map(itemQ);
    if (x.type === "sort" && !(two() && r === 1)) spare = mix(x.items.filter(function(i){ return !Q.some(function(z){ return z.it === i; }); }));
    total = Q.length; ask(); };
  function two(){ return ex.type === "sort" && ex.buckets.length === 2; }
  function numQ(x){ return {x: x, on: "", o: values(x)}; }
  function itemQ(it){ return {x: ex, it: it, on: it.t, o: ex.buckets.map(function(b, i){ return i === it.b ? {t: b, ok: true} : fits(it, i) ? null : {t: b}; }).filter(Boolean)}; }
  /* another number question of the same unit that this boss does not ask in another round */
  function mate(){ var u = ex.id.split("-")[0] + "-", L = Object.keys(SEEN).filter(function(k){ return k.indexOf(u) === 0 && k !== ex.id && !B.exs.some(function(z){ return z.id === k; }); }), F = L.filter(function(k){ return used.indexOf(k) < 0; }); if (!L.length) return null; var k = any(F.length ? F : L); used.push(k); return SEEN[k]; }
  /* two buckets, two cheeks: one group on the sign and one thing in each cheek */
  function pairs(L){ var out = []; while (L.length > 1){ var a = L.shift(), k, p = null; for (k = 0; k < L.length && !p; k++) p = pair(a, L[k]); if (p){ L.splice(k - 1, 1); out.push(p); } } return out; }
  function pair(a, b){ var c = mix([0, 1]).filter(function(g){ return !(fits(a, g) && fits(b, g)); }); if (!c.length || norm(a.t) === norm(b.t)) return null; var g = c[0]; return {x: ex, on: ex.buckets[g], pair: mix([a, b]).map(function(i){ return {t: i.t, ok: fits(i, g), it: i, why: join(belongs(i, ex.buckets), i.why)}; })}; }
  /* after a mistake: something new, so that it can't be solved by elimination. If nothing new is left, the same thing comes back with a new claim, drawn by chance */
  function instead(z){ if (z.x.type === "number"){ var c = mate(); return numQ(c || z.x); } if (z.pair){ for (var k = 0, best = null; k < 60; k++){ var P = pairs(mix(ex.items))[0]; if (!P) break; P.n = P.pair.filter(function(o){ return shown[o.t]; }).length + (P.on === z.on ? .5 : 0); if (!best || P.n < best.n) best = P; } return best || z; } return itemQ(spare.pop() || z.it); }
  function claim(z){ var R = z.o && z.o.filter(function(o){ return o.ok; })[0], W = z.o && mix(z.o.filter(function(o){ return !o.ok; })); if (round === 1) return z.pair || mix(Math.random() < .33 && W.length > 1 ? W.slice(0, 2) : [R, W[0]]); return [Math.random() < (z.o.length === 2 ? .5 : .4) ? R : z.it ? W[0] : off(R, W)]; }
  /* numbers: the right one is mostly a middle one, so she takes a wrong number away in such a way that it is the lowest, a middle or the highest sack about equally often */
  function off(R, W){ var lo = W.filter(function(o){ return o.v < R.v; }), hi = W.filter(function(o){ return o.v > R.v; }); if (!lo.length || !hi.length || W.length < 3) return W[0]; var one = lo.length < hi.length ? lo : hi, two = one === lo ? hi : lo; return Math.random() < EDGE ? one[0] : any(two); }

  function qhtml(z, small){ return small ? '<span class="hzo">' + md(z.x.q) + "</span>" : "<b>" + md(z.x.q) + "</b>"; }
  function now(t){ S.ask(qhtml(q) + "<br>" + t); }
  function ask(){ q = Q[0]; S.clearUI(); S.later = []; talk = bA = bB = null; cards = []; q.c = claim(q); q.pick = null; q.said = null; q.why = round === 2 ? deal(whys, WHY) : ""; live = document.createElement("div"); live.className = "sr-only"; live.setAttribute("role", "status"); document.querySelector(".adv-ui").appendChild(live);
    sign = q.on ? S.lab("<span>" + md(q.on) + "</span>" + (round === 1 ? "<small>" + (q.pair ? "Which one belongs here?" : "Where does this belong?") + "</small>" : ""), "wood hzq") : null; if (q.pair) q.pair.forEach(function(o){ shown[o.t] = 1; });
    S.busy = true; puff = 1; pops = 0; snd.chat(); if (round === 1) cheeks(); else judge(); }
  function judge(){ ph = "judge"; now("Is she right, or are her cheeks just full?"); talk = S.lab(tail() + "<small>" + deal(leads, LEAD) + "</small><b>" + md(q.c[0].t) + "</b><small>" + (q.why || "I’m sure!") + "</small>", "hzt");
    bA = S.lab("<span>" + RIGHT + "</span>", "go hzg", function(){ if (ph === "judge") said(true); }); bB = S.lab("<span>" + FULL + "</span>", "go hzg", function(){ if (ph === "judge") said(false); }); sizes(); place(); if (!V.on) snap(); tell(talk.el.textContent); S.after(.3, function(){ S.busy = false; focus(bA.el); }); }
  function cheeks(){ ph = "cheeks"; now("Which cheek has the right answer? It can also be neither."); talk = S.lab(tail() + "<span>" + any(["I have an answer in each cheek!", "I have two cheeks and two answers!", "Mmf! Left or right?"]) + "</span>", "hzt");
    cards = q.c.map(function(o, i){ var c = {o: o, k: "hzk", i: i, t0: S.t + .1 + i * .16, fly: true}; c.l = S.lab(H.word(o.t) + '<b class="hzy">' + (i ? "Right cheek" : "Left cheek") + "</b>", "hzc hzk", function(){ if (ph === "cheeks") choose(c); }); S.after(.1 + i * .16, function(){ snd.pop(i * 2); }); return c; });
    bB = S.lab("<span>Neither one</span>", "go hzg", function(){ if (ph === "cheeks") choose(null); }); sizes(); place(); if (!V.on) snap(); tell("Left cheek: " + plain(q.c[0].t) + ". Right cheek: " + plain(q.c[1].t)); S.after(.55, function(){ S.busy = false; focus(cards[0].l.el); }); }
  function clean(){ [bA, bB].forEach(function(b){ if (b) b.off(); }); bA = bB = null; }
  function pop(n){ var i; for (i = 0; i < n; i++) (function(i){ S.after(i * .07, function(){ puff = Math.max(0, 1 - (i + 1) / n); snd.pop(i); if (!S.rm) nuts.push({x: V.hx + 8, y: V.C - 11, vx: (i % 2 ? 1 : -1) * (22 + Math.random() * 40), vy: -70 - Math.random() * 50, t: S.t}); }); })(i); }
  /* the verdict: she is right / her cheeks are full */
  function said(yes){ var o = q.c[0], ok = yes === !!o.ok; ph = "swap"; S.busy = true; q.said = yes; H.snd.pick(); clean(); 
    if (o.ok || !ok || two()){ stamp(talk, o.ok); if (!o.ok) pop(6); else snd.crunch(); ph = "show"; place(); S.after(.55, function(){ result(ok, o); }); return; }
    pop(6); stamp(talk, false); B.face("oops", 1); place(); S.after(.6, sacks); }
  /* her answer was wrong: which one is right? */
  function sacks(){ ph = "pick"; now("Good catch! Which is right?"); talk.off(); talk = S.lab(tail() + "<span>Pop! " + any(["Not that one!", "Wrong acorn!", "Oh, that one was old!"]) + "</span>", "hzt"); var L = q.o.filter(function(o){ return o !== q.c[0]; }); L = mix(L);
    cards = L.map(function(o, i){ var c = {o: o, k: "hzs", i: i, t0: S.t + i * .09}; c.l = S.lab(H.word(o.t), "hzc hzs", function(){ if (ph === "pick") choose(c); }); S.after(.2 + i * .09, function(){ snd.sack(i); }); return c; });
    sizes(); place(); tell(cards.map(function(c){ return plain(c.o.t); }).join(", ")); S.after(.3 + L.length * .09, function(){ S.busy = false; focus(cards[0].l.el); }); }
  function stamp(l, ok, side){ var top = "right:" + (side ? "2px;top:" + side * S.z : "max(2px, calc(50% - 88px));top:-6"); var u = mark(ok), i = document.createElement("i"); i.className = "hzi"; i.style.cssText = "width:" + u.w * (side ? S.z : 2) + "px;height:" + u.h * (side ? S.z : 2) + "px;" + top + "px;background-image:url(" + u.u + ")"; l.el.appendChild(i); l.el.insertAdjacentHTML("beforeend", '<em class="sr-only">' + (ok ? " (right)" : " (not right)") + "</em>"); }
  function choose(c){ var cheek = ph === "cheeks", ok = c ? !!c.o.ok : !cards.some(function(k){ return k.o.ok; }), old = !cheek && !ok && q.x.type === "number" && !hasMate(); ph = "swap"; S.busy = true; q.pick = c; H.snd.pick(); clean(); if (cheek && !ok && !c) q.no = true;
    if (cheek) pop(5); else snd.sack(1);
    S.after(.3, function(){ cards.forEach(function(k){ k.l.el.disabled = true; if (!cheek && k !== c && (!k.o.ok || old)){ k.gone = true; k.l.el.style.visibility = "hidden"; k.l.el.setAttribute("data-free", ""); return; } k.st = k.o.ok ? "ok" : "no"; k.l.el.className = "adv-l hzc " + k.k + " " + k.st; stamp(k.l, k.o.ok, cheek ? -6 : -10); }); ph = "show"; if (!cheek && talk){ talk.off(); talk = null; } sizes(); place(); if (c && ok) S.burst(c.x, c.y, ["#ffd65c", "#fffcf0", "#86c072"], 12); });
    S.after(.7, function(){ result(ok, c && c.o); }); }
  function hasMate(){ var u = q.x.id.split("-")[0] + "-"; return Object.keys(SEEN).some(function(k){ return k.indexOf(u) === 0 && k !== q.x.id && !B.exs.some(function(z){ return z.id === k; }); }); }
  function tail(){ var u = TAIL(); return '<i class="hzi" style="width:' + u.w * S.z + "px;height:" + u.h * S.z + "px;left:" + (-u.w * S.z + 2) + "px;top:calc(50% - " + u.h * S.z / 2 + "px);background-image:url(" + u.u + ')"></i>'; }

  /* ---------- the explanation. The question stands above it again, small. When the screen is small, the least important part goes first ---------- */
  function result(ok, o){ var z = q, x = z.x, num = x.type === "number", R = z.o && z.o.filter(function(k){ return k.ok; })[0], head, main, more = "", tip = z.why ? '<span class="hzn">“' + z.why.replace(/!$/, "") + "”? " + any(TIP) + "</span>" : "", last = ok && Q.length === 1, V0;
    if (z.pair){ var P = z.pair.slice().sort(function(a, b){ return (b.ok ? 1 : 0) - (a.ok ? 1 : 0); }); head = ok ? o ? "Yes, that’s the one!" : "Right, neither one belongs here!" : o ? "Not this one." : "One of them does belong here."; main = o && !o.ok ? o.why : P[0].why; more = o && !o.ok && P[0].ok ? P[0].why : P[1].why; }
    else if (num){ var c = z.said === false ? o : z.c[0], know = ok || hasMate(); if (round === 1) c = o || z.c[0];
      head = ok ? round === 1 ? o ? "Yes, " + R.t + "!" : "Right! It’s " + R.t + "." : z.said ? "Yes, " + R.t + " is right!" : "Yes, it’s " + R.t + "!" : z.said === false && z.c[0].ok ? "She was right this time. It’s " + R.t + "." : round === 1 && !o ? "One of them was right: " + R.t + "." : "It’s not " + c.t + "."; 
      if (ok || c.ok || round === 1 && !o){ main = R.why; if (!ok || !z.c[0].ok) c = z.c.filter(function(k){ return !k.ok; })[0]; more = c && !c.ok ? "**" + c.t + "?** " + c.why : ""; } else { main = c.why; more = know ? "**" + R.t + "** is right. " + R.why : ""; } }
    else { var b = belongs(z.it, x.buckets); head = ok ? round === 1 ? o ? "Yes, that’s the right cheek!" : "Right, neither one!" : z.said ? "Yes, she’s right!" : two() ? "Good catch! Her answer was wrong." : "Yes, that’s it!" : z.said && !z.c[0].ok ? "No, her answer was wrong this time." : z.said === false && z.c[0].ok ? "She was right this time." : "Not this one."; if (round === 1 && o && ok) head = "Yes, that’s the one!"; main = join(b, z.it.why); }
    head = head.replace(/\.([.!?])/g, "$1");
    if (ok){ won++; Q.shift(); sad = 0; H.snd.good(round * 3 + won); snd.gold(); B.face("oops", 1.2); fly(); } else { sad = S.t + 1.8; Q.shift(); Q.push(instead(z)); if (B.eggs > 1) B.face("happy", 1.2); }
    var end = ok ? last ? "<br><b>" + (B.round < B.total - 1 ? "“In the last round, I’ll also tell you why I’m so sure. My reasons aren’t always good ones!”" : "You did it!<br>Hazel is your friend now.") + "</b>" : "" : B.eggs < 2 ? "<br><b>“You have no eggs left, so I’ll give you three new ones. Let’s try this round again.”</b>" : "", h0 = "**" + head + "** ", QQ = qhtml(z, true);
    /* [question above, more, tip] */
    V0 = [[1, 1, 1], [1, 1, 0], [1, 0, 1], [1, 0, 0], [0, 1, 0], [0, 0, 0]].filter(function(v, i, L){ return !(v[1] && !more) && !(v[2] && !tip); });
    function text(v){ return [(v[0] ? QQ : ""), h0 + main + (v[1] ? " " + more : ""), v[2] ? tip : ""]; }
    var bub = document.querySelector(".adv-bub"), lim = Math.min((root.innerHeight || 780) * .55 - 3, (root.innerHeight || 780) - 64 - need() * S.z), t; for (var i = 0; i < V0.length; i++){ t = text(V0[i]); S.say(t[0] + md(t[1]) + t[2] + end, ok ? "yay" : "oops", "squirrel", "Next one", function(){}); if (bub.offsetHeight <= (V0[i][1] && ok ? Math.min(lim, (root.innerHeight || 780) * .5) : lim)) break; }
    if (ok && !last) S.say(t[0] + md(t[1]) + t[2], "yay", "squirrel", "Next one", ask);
    else if (ok) B.clear(t[0] + md(t[1]) + t[2]);
    else { var M = S.res().missed, had = M.indexOf(ex.id) > -1; if (B.miss(t[1], t[2])){ S.say(t[0] + md(t[1]) + t[2], "oops", "squirrel", "Go on", ask); } else if (t[0]){ var p = bub.querySelector("p"); p.insertAdjacentHTML("afterbegin", t[0]); }
      if (x.id !== ex.id && !had && M.indexOf(ex.id) > -1) M.splice(M.indexOf(ex.id), 1, x.id); }   /* the second number question was missed, not the one of this round */
    place(); }
  /* art px that the stage needs while the explanation is there */
  function need(){ return 32 + 8 + 12 + (cards.length ? grid().h : 0) + (talk ? Math.max(0, talk.ah() - 26) : 0); }
  function fly(){ V.gold = S.rm ? null : {t: S.t, x: V.hx + 8, y: V.C - 14, i: won - 1}; }

  /* ---------- the plan of the stage, from the bottom up. V.C = the top of the log she stands on; V.s = the shelf ---------- */
  function low(){ return S.floor() - 8; }   /* the board with her name covers a small strip above the text */
  function HX(){ return Math.max(20, Math.round(S.W / 2 - 78)); }
  function sizes(){ var W = S.W * S.z; if (sign){ sign.el.style.width = Math.min(W - 34, 460) + "px"; sign.fit(); }
    if (talk){ talk.el.style.width = "auto"; talk.el.style.minWidth = Math.min(S.W * .5 * S.z, 230) + "px"; talk.el.style.maxWidth = Math.min(W - (HX() + 32) * S.z, 330) + "px"; talk.fit(); }
    [bA, bB].forEach(function(b){ if (b){ b.el.style.width = Math.min(bA ? Math.floor((W - 44) / 2) : 190, 200) + "px"; b.fit(); } }); cardSizes(); }
  function shownCards(){ return cards.filter(function(c){ return !c.gone; }); }
  function cardSizes(){ if (!cards.length) return; var W = S.W * S.z, hw = Math.min(Math.floor((W - 40) / 2), 214), w = 0, h = 0; function set(c, mw, ww, hh){ var e = c.l.el.style; e.width = ww || "auto"; e.maxWidth = mw + "px"; e.minHeight = hh || ""; c.l.fit(); }
    cards.forEach(function(c){ set(c, hw); w = Math.max(w, c.l.w); h = Math.max(h, c.l.h); }); var line = parseFloat(getComputedStyle(cards[0].l.el).lineHeight) || 24; V.side = cards.every(function(c){ return c.l.el.scrollWidth <= c.l.el.clientWidth + 1; }) && h < line * 2.6 + (cards[0].k === "hzk" ? 36 : 18);
    if (V.side){ w = Math.min(hw, Math.max(w + 2, 150)); h = 0; cards.forEach(function(c){ set(c, w, w + "px"); h = Math.max(h, c.l.h); }); cards.forEach(function(c){ set(c, w, w + "px", h + "px"); }); } else { w = 0; cards.forEach(function(c){ set(c, Math.min(W - 34, 440)); w = Math.max(w, c.l.w); }); w = Math.max(w + 2, 200); cards.forEach(function(c){ set(c, w, Math.min(w, W - 34, 440) + "px"); }); } }
  /* where each card goes, measured from the top of the block */
  function grid(){ var L = shownCards(), up = L.length && L[0].k === "hzs" ? 11 : 1, y = 0, out = []; if (V.side && L.length > 1){ var w = L[0].l.aw() + 8, n = L.length === 3 && w * 3 < S.W - 6 ? 3 : 2; for (var i = 0; i < L.length; i += n){ var r = L.slice(i, i + n), h = Math.ceil(r[0].l.ah()); r.forEach(function(c, j){ out.push([c, S.W / 2 + (j - (r.length - 1) / 2) * w, y + up + h / 2]); }); y += up + h + 5; } } else L.forEach(function(c){ var h = Math.ceil(c.l.ah()); out.push([c, S.W / 2, y + up + h / 2]); y += up + h + 5; }); return {h: y, L: out}; }
  function lay(){ if (ph === "hello" || ph === "end" || !q){ home(); snap(); return; } sizes(); place(); snap(); }
  function home(){ var fl = low(); V.fl = fl; V.hx = Math.round(S.W / 2) - 4; V.bh = clamp(Math.round(fl * .13), 14, 36); V.tC = clamp(Math.round(fl * .56), 76, fl - V.bh - 30); V.ts = V.tC - 46; V.tb = V.bh; V.nosign = false; }
  function place(){ if (!q || ph === "hello" || ph === "end") return; var fl = low(), g = cards.length ? grid() : null, sh = sign ? Math.ceil(sign.ah()) + 7 : 0, th = talk ? Math.ceil(talk.ah()) + 4 : 0, zone = Math.max(31, th + 3), btn = bA || bB ? Math.ceil((bA || bB).ah()) + 7 : 0, body = g ? g.h : ph === "show" || ph === "swap" ? 0 : 0, foot = g ? 0 : 23, free, sp, bh; cover = S.cover(); V.fl = fl; V.hx = HX();
    free = fl - 3 - sh - zone - 12 - body - btn - foot; V.nosign = false; if (free < 0 && ph === "show" && sign){ V.nosign = true; free += sh; sh = 0; } if (free < 0 && !g){ foot = Math.max(0, foot + free); free = 0; } V.perch = !!g && free < 34; if (g && !V.perch){ foot = 24; free -= 24; }
    free = Math.max(0, free); bh = 12 + clamp(Math.floor(free * .22), 0, 17); free -= bh - 12; sp = clamp(Math.floor(free * .45), 0, g ? 24 : 46); V.tb = bh; V.tC = fl - btn - foot - body - sp - bh; V.ts = V.tC - zone - sh; V.gap = sp; V.foot = foot; V.btn = btn;
    if (bA){ var w = bA.aw() / 2 + 4; bA.at(S.W / 2 - w, fl - btn / 2 + 1); bB.at(S.W / 2 + w, fl - btn / 2 + 1); } else if (bB) bB.at(S.W / 2, fl - btn / 2 + 1);
    if (g) g.L.forEach(function(p){ p[0].tx = p[1]; p[0].ty = V.tC + bh + Math.round(sp * .5) + p[2]; if (p[0].x == null){ p[0].x = p[0].tx; p[0].y = p[0].ty; } }); V.zone = zone; }
  function snap(){ V.on = true; V.C = V.tC; V.s = V.ts; V.b = V.tb; cards.forEach(function(c){ c.x = c.tx; c.y = c.ty; }); }

  /* ---------- the picture: the inside of the hollow oak ---------- */
  function wall(){ var W = S.W, HH = S.H, x, y, i, cx = W / 2; A.box(0, 0, W, HH, "#b98555");
    for (x = 0; x < W; x += 2){ var d = Math.abs(x - cx) / cx, c = d > .9 ? "#8f6240" : d > .74 ? "#a17048" : d > .5 ? "#ad7a4d" : d > .26 ? "#b98555" : "#c28f5e"; for (y = 0; y < HH; y += 6){ var k = A.hash(x >> 1, y); A.box(x + (k > .7 ? 1 : 0), y, 2, 6, c); } }
    for (i = 0; i < W * HH / 330; i++){ x = A.hash(i, 3) * W | 0; y = A.hash(i, 8) * HH | 0; var l = 7 + (A.hash(i, 5) * 16 | 0); A.box(x, y, 1, l, i % 3 ? "rgba(107,68,48,.34)" : "rgba(255,226,170,.3)"); }
    [[.2, .2], [.83, .55], [.12, .72], [.72, .12]].forEach(function(p){ x = Math.round(W * p[0]); y = Math.round(HH * p[1]); A.disc(x, y, 5, 8, "#9a6a42"); A.disc(x, y, 4, 6, "#b98555"); A.disc(x, y, 2, 4, "#8f6240"); });
    /* the thick bark at both sides */
    for (y = 0; y < HH; y++){ var e = 5 + Math.round(Math.sin(y * .06) * 1.6 + Math.sin(y * .17 + 1) * 1.2); [0, 1].forEach(function(s){ var X = s ? W - e : 0; A.box(X, y, e, 1, "#6b4430"); A.box(s ? W - e + 3 : 0, y, e - 3, 1, "#54321f"); A.box(s ? W - e - 1 : e, y, 1, 1, K); A.box(s ? W - e : e - 1, y, 1, 1, "#8c5c3e"); }); } }
  /* the shelf with jars, and the round window with the forest behind it; the board of the shelf is at y = 66 */
  function top(){ var W = S.W, cx = Math.round(W / 2), y = 66, x0 = 10, w = W - 20, i, wy = 24, r = 21; A.disc(cx, wy, r + 4, r + 4, K); A.disc(cx, wy, r + 3, r + 3, "#dcae7c"); A.disc(cx, wy, r + 1, r + 1, "#a87650"); A.disc(cx, wy, r, r, K); A.disc(cx, wy, r - 1, r - 1, "#bfe6f6");
    var g = A.g(); g.save(); g.beginPath(); for (i = -r + 1; i < r; i++){ var q0 = Math.floor((r - 1) * Math.sqrt(Math.max(0, 1 - i * i / ((r - 1) * (r - 1) + .01)))); g.rect(cx - q0, wy + i, q0 * 2 + 1, 1); } g.clip(); A.disc(cx + 9, wy - 10, 5, 5, "#fff3c4"); A.disc(cx - 14, wy + 13, 18, 14, "#a9d88e"); A.disc(cx + 14, wy + 15, 18, 13, "#8fc77a"); [[-13, 6, 7, "#5e9e58"], [-3, 9, 6, "#74b062"], [9, 5, 8, "#4f8f52"], [18, 9, 6, "#74b062"]].forEach(function(t){ A.box(cx + t[0], wy + t[1], 2, 14, "#7a4e34"); A.disc(cx + t[0], wy + t[1] - 1, t[2], t[2], t[3]); A.disc(cx + t[0] - 2, wy + t[1] - 3, t[2] >> 1, t[2] >> 1, "#98cc7c"); }); g.restore();
    A.box(cx - r - 2, wy + r + 1, r * 2 + 5, 3, K); A.box(cx - r - 1, wy + r + 1, r * 2 + 3, 2, "#e6b984");
    A.ob(x0, y, w, 4, "#c08a5c"); A.box(x0, y, w, 1, "#ecc48e"); A.box(x0, y + 3, w, 1, "#94623e"); [x0 + 8, x0 + w - 12].forEach(function(q){ A.ob(q, y + 5, 3, 4, "#8c5c3e"); });
    jar(A, x0 + 6, y, "#e0503a"); jar(A, x0 + 19, y, "#e8a838"); jar(A, x0 + 32, y, "#7fae5a"); for (i = 0; i < 3; i++) nut(A, x0 + 46 + i * 6, y - 4); jar(A, x0 + w - 16, y, "#8a5a9e"); jar(A, x0 + w - 29, y, "#4a7fb5"); basket(A, x0 + w - 55, y - 1); }
  function floor(){ var W = S.W, HH = S.H + 40, y, x, r = 0; A.box(0, 0, W, HH, "#94633f"); for (y = 0; y < HH; y += 11, r++){ A.box(0, y, W, 11, ["#a06d46", "#996742", "#a5724a"][r % 3]); A.box(0, y, W, 1, "#b58056"); A.box(0, y + 10, W, 1, "#6b4430"); for (x = (r * 37) % 61 - 10; x < W; x += 61){ A.box(x, y, 1, 10, "#6b4430"); A.box(x + 3, y + 5, 1, 1, "#5a3826"); A.box(x - 4, y + 5, 1, 1, "#5a3826"); } for (x = (r * 23) % 19; x < W; x += 29) A.box(x, y + 3 + (x % 5), 9, 1, "rgba(107,68,48,.45)"); }
    A.box(0, 0, W, 4, "rgba(59,36,25,.32)"); }
  function oval(x, y, rx, ry, c){ for (var i = -ry; i <= ry; i++){ var w = Math.round(rx * Math.sqrt(1 - i * i / ((ry + .7) * (ry + .7)))); A.box(x - w, y + i, w * 2 + 1, 1, c); } }
  /* a round rug of moss and leaves */
  function rug(y0, y1){ var cx = Math.round(S.W / 2), h = y1 - y0, rx = Math.min(S.W / 2 - 12, 112), ry = Math.floor(h / 2), cy = y0 + ry; if (ry < 9) return; ry = Math.min(ry, 58); cy = y1 - ry; oval(cx + 1, cy + 2, rx + 1, ry + 1, "rgba(43,20,16,.28)"); oval(cx, cy, rx + 1, ry + 1, K); oval(cx, cy, rx, ry, "#4a7f3e"); oval(cx, cy, rx - 3, ry - 2, "#e8c878"); oval(cx, cy, rx - 5, ry - 3, "#5e9650"); if (ry > 13) oval(cx, cy, Math.round(rx * .62), Math.round(ry * .58), "#6fa85c"); }
  /* half a log is her counter. A golden acorn sits in it for every question that is solved */
  function log(C, b){ var W = S.W, x0 = 4, w = W - 8, i, x; A.ob(x0, C, w, b, "#8c5c3e"); A.box(x0, C, w, 3, "#e0b884"); A.box(x0, C, w, 1, "#f2d2a0"); A.box(x0, C + 3, w, 1, "#5a3826"); A.box(x0, C + b - 2, w, 2, "#6b4430"); for (i = 0; i < w * b / 170; i++){ x = x0 + 4 + A.hash(i, 2) * (w - 22) | 0; A.box(x, C + 6 + (A.hash(i, 6) * Math.max(1, b - 9) | 0), 6 + (i % 4) * 3, 1, i % 2 ? "#a87650" : "#6b4430"); } if (b > 13) for (x = x0 + 2; x < W - 16; x += 23 + (x % 7)){ A.box(x, C + 3, 7, 2, "#6aa85c"); A.box(x + 2, C + 5, 3, 1, "#4a7f3e"); } }
  function slot(i){ return Math.round(S.W / 2) + Math.round((i - (total - 1) / 2) * 13); }
  function slots(C, b){ if (!total) return; var i, y = C + 4 + Math.max(0, (b - 11) >> 1); for (i = 0; i < total; i++){ var X = slot(i), on = i < won && !(V.gold && V.gold.i === i); A.box(X - 4, y - 1, 9, 6, "#4a2c1e"); A.box(X - 3, y - 2, 7, 8, "#4a2c1e"); A.box(X - 3, y + 5, 7, 1, "#b07a50"); if (on){ A.box(X, y - 1, 1, 1, "#ffe9a0"); A.box(X - 2, y, 5, 2, "#c9822a"); A.box(X - 2, y, 2, 1, "#f0b850"); A.box(X - 2, y + 2, 5, 1, "#ffd65c"); A.box(X - 1, y + 3, 3, 1, "#ffd65c"); A.box(X, y + 4, 1, 1, "#e0a030"); A.box(X - 1, y + 2, 1, 1, "#fff6c4"); } } }
  function sack(c){ var x = Math.round(c.x - c.l.aw() / 2), y = Math.round(c.y - c.l.ah() / 2), w = Math.round(c.l.aw()), h = Math.round(c.l.ah()), m = Math.round(c.x), C = c.st === "ok" ? ["#cfe8b2", "#9cc67c", "#ecf8dc"] : c.st === "no" ? ["#f6c0ae", "#dc9480", "#ffe2d8"] : ["#e2c08c", "#bf935c", "#f4dcb0"]; A.box(x + 2, y + h, w - 1, 3, "rgba(43,20,16,.35)");
    A.box(x + 2, y - 2, w - 4, h + 4, K); A.box(x, y, w, h, K); A.box(x - 1, y + 2, w + 2, h - 4, K); A.box(x + 2, y - 1, w - 4, h + 2, C[0]); A.box(x + 1, y + 1, w - 2, h - 2, C[0]); A.box(x, y + 3, w, h - 6, C[0]); A.box(x + 3, y + h - 1, w - 6, 2, C[1]); A.box(x + w - 3, y + 4, 2, h - 8, C[1]); A.box(x + 1, y + 4, 1, h - 9, C[2]);
    /* the neck with its string, and two ears of cloth */
    A.box(m - 10, y - 5, 21, 4, K); A.box(m - 9, y - 4, 19, 3, C[0]); A.box(m - 7, y - 7, 15, 3, K); A.box(m - 6, y - 6, 13, 2, "#c0503c"); A.box(m - 9, y - 11, 19, 5, K); A.box(m - 8, y - 10, 17, 3, C[0]); A.box(m - 8, y - 10, 17, 1, C[2]); A.box(m - 3, y - 11, 7, 1, K); [-5, 0, 5].forEach(function(d){ A.box(m + d, y - 9, 1, 2, C[1]); }); A.box(x + 4, y + 1, 1, 3, C[1]); A.box(x + w - 6, y + 1, 1, 3, C[1]); }

  G.step = function(dt){ if (!V.on) return; if (S.over && ph !== "end"){ ph = "end"; S.clearUI(); cards = []; sign = talk = bA = bB = null; home(); puff = 1; S.burst(S.W / 2, V.tC - 30, ["#ffd65c", "#f6968c", "#8fc4e8", "#86c072"], 26); }
    if (ph === "end" || ph === "hello"){ if (Math.abs(low() - V.fl) > .1) home(); } else if (Math.abs(S.cover() - cover) > .1) place();
    var k = S.rm ? 1 : 1 - Math.exp(-dt * 11); [["C", "tC"], ["s", "ts"], ["b", "tb"]].forEach(function(p){ V[p[0]] += (V[p[1]] - V[p[0]]) * k; if (Math.abs(V[p[1]] - V[p[0]]) < .4) V[p[0]] = V[p[1]]; }); cards.forEach(function(c){ if (c.x == null) return; c.x += (c.tx - c.x) * k; c.y += (c.ty - c.y) * k; if (Math.abs(c.tx - c.x) + Math.abs(c.ty - c.y) < .6){ c.x = c.tx; c.y = c.ty; } });
    nuts = nuts.filter(function(n){ n.x += n.vx * dt; n.y += n.vy * dt; n.vy += 260 * dt; var gy = V.C + V.b + 10 + (n.vx * 7 % 9 + 9) % 9; if (n.y > gy && n.vy > 0){ n.y = gy; n.vy *= -.42; n.vx *= .6; if (n.vy > -14){ n.vy = 0; n.vx *= .9; } } if (n.x < 8 || n.x > S.W - 8) n.vx *= -1; return S.t - n.t < 1.7; });
    if (V.gold && S.t - V.gold.t > .55) V.gold = null; };
  function ease(k){ return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function hazel(x, y, mood){ S.critter("squirrel", mood, x, y, {shadow: false, fx: false}); A.use(S.g); /* her cheeks: always a bit full; they chew */
    var r = puff > .5 ? 10 : puff > .1 ? 9 : 0, c = S.rm || !r ? 0 : Math.floor(S.t * 3) % 3 === 0 ? 1 : 0; if (!r) return; [-1, 1].forEach(function(s){ var Y = y - 14 + (s > 0 ? c : 0), h = s > 0 || !c ? 0 : 1; function col(d, y0, n, k){ A.box(x + 5 + s * d, Y + y0, 1, n, k); } col(r, 2, 4 - h, K); col(r - 1, 1, 6 - h, K); col(r - 1, 2, 4 - h, "#f3dcc0"); [r - 2, r - 3].forEach(function(d){ col(d, 0, 8 - h, K); col(d, 1, 6 - h, "#fff1dc"); col(d, 2, 2, "#f6a08c"); }); col(r - 4, 2, 5 - h, "#fff1dc"); }); }
  G.draw = function(g){ if (!V.on){ home(); snap(); } var W = S.W, cx = Math.round(W / 2), C = Math.round(V.C), sy = Math.round(V.s), b = Math.round(V.b), F = C + b, fl = V.fl, hello = ph === "hello", end = ph === "end", i, k;
    g.drawImage(A.still(S, "hzw", wall), 0, 0); g.drawImage(A.still(S, "hzt", top, W, 80), 0, sy - 70); g.drawImage(A.still(S, "hzf", floor, W, S.H + 40), 0, F); A.use(g);
    var bot = fl - (V.btn && !hello && !end ? V.btn : 0); if (!cards.length || V.side) rug(F + 6, Math.min(bot - 3, F + 6 + 110));
    /* dust in the light of the window */
    if (!S.rm) for (i = 0; i < 7; i++){ var dx = cx - 40 + A.hash(i, 1) * 80 + Math.sin(S.t * .5 + i) * 6, dy = sy - 40 + (A.hash(i, 4) * 90 + S.t * 3) % 90; if (dy < C - 4) A.box(dx, dy, 1, 1, "rgba(255,244,200,.7)"); }
    if (sign){ sign.el.style.visibility = V.nosign ? "hidden" : ""; var hy = sy + 5 + sign.ah() / 2 + 1; sign.at(cx, hy); if (!V.nosign) [-1, 1].forEach(function(s){ var X = cx + s * Math.round(sign.aw() / 2 - 26); A.box(X, sy - 1, 1, 6, K); A.box(X + 1, sy - 1, 1, 6, "#e6cf9c"); }); }
    log(C, b); if (hello || end){ jar(A, 12, C - 1, "#e8a838"); jar(A, 26, C - 1, "#e0503a"); balance(A, W - 26, C); } else slots(C, b);
    var tx = V.hx, hop = 0; if (V.px == null || S.rm) V.px = tx; if (V.px !== tx){ var d = tx - V.px; V.px += clamp(d, -5, 5); hop = Math.abs(Math.sin(V.px * .3)) * 4; } A.box(Math.round(V.px) - 12, C, 25, 1, "rgba(59,36,25,.3)"); hazel(Math.round(V.px), Math.round(C + 1 - hop), B.mood());
    if (talk) talk.at(HX() + 24 + talk.aw() / 2, C - Math.max(V.zone / 2 - 1, talk.ah() / 2 + 4));
    /* the floor: a basket and the chick */
    var foot = hello || end ? Math.min(fl - 6, F + Math.round((fl - F) * .62)) : V.perch ? C + 1 : cards.length ? bot - 3 : F + Math.round(Math.max(20, V.foot + V.gap * .55)), mx = V.perch && !hello && !end ? W - 18 : cx, wide1 = fl - F > 46;
    if (hello || end){ basket(A, 12, Math.min(fl - 4, F + 34)); if (wide1){ acorn(A, W - 36, F + 27); acorn(A, W - 26, F + 31); acorn(A, W - 17, F + 26); } } else if (!cards.length && V.foot + V.gap > 32 && ph !== "show"){ basket(A, 12, foot + 2); acorn(A, W - 32, foot - 4); acorn(A, W - 21, foot + 1); }
    if (end) mx = cx - 4; var key = hello || end ? 0 : V.perch ? 1 : cards.length ? 2 : 3, X = mx, Y = foot, j = 0; if (me.key !== key){ me.hop = me.key == null || S.rm ? null : {x: me.x, y: me.y, t: S.t}; me.key = key; } me.x = X; me.y = Y; if (me.hop){ k = (S.t - me.hop.t) / .34; if (k >= 1) me.hop = null; else { X = me.hop.x + (X - me.hop.x) * k; Y = me.hop.y + (Y - me.hop.y) * k; j = Math.round(Math.sin(k * Math.PI) * 14); } }
    var chick = function(){ S.chick(end || ph === "show" && sad < S.t && won && V.happy ? "cheer" : sad > S.t ? "sad" : "rest", Math.round(X), Math.round(Y), {dy: j}); A.use(g); }; V.happy = ph === "show" && q && !Q.some(function(z){ return z === q; }) && sad < S.t; chick();
    cards.forEach(function(c){ var t = S.rm ? 1 : clamp((S.t - c.t0) / (c.fly ? .34 : .26), 0, 1), e = ease(t), el = c.l.el; if (c.gone || c.x == null) return; var x = c.x, y = c.y, s = 1; if (c.fly && t < 1){ x = V.px + 6 + (c.x - V.px - 6) * e; y = C - 10 + (c.y - C + 10) * e - Math.sin(t * 3.14) * 12; s = .15 + .85 * e; } else if (!c.fly && t < 1) y = c.y - (1 - e) * 30; el.style.opacity = t <= 0 ? 0 : c.fly ? 1 : clamp(t * 3, 0, 1); el.toggleAttribute("data-free", t < 1 || c.x !== c.tx || c.y !== c.ty);
      if (t > 0 && c.k === "hzs"){ var o = c.x, p = c.y; c.y = y; g.globalAlpha = clamp(t * 3, 0, 1); sack(c); g.globalAlpha = 1; c.x = o; c.y = p; } c.l.at(x, y); if (s < 1) el.style.transform += " scale(" + s.toFixed(3) + ")"; if (c.k === "hzk" && t >= 1){ var w = c.l.aw(), h = c.l.ah(); A.box(x - w / 2, y + h / 2 + 1, w + 3, 2, "rgba(43,20,16,.4)"); } });
    nuts.forEach(function(n){ if (S.t - n.t < 1.45 || Math.floor(S.t * 16) % 2) acorn(A, n.x, n.y); });
    if (V.gold){ k = ease(clamp((S.t - V.gold.t) / .5, 0, 1)); acorn(A, V.gold.x + (slot(V.gold.i) - V.gold.x) * k, V.gold.y + (C + 9 - V.gold.y) * k - Math.sin(k * 3.14) * 22, true); } };
  G.lay = lay;
  function rightOne(){ return cards.filter(function(c){ return c.o.ok; })[0]; }
  G.next = function(){ if (S.busy) return null; if (ph === "judge") return (q.c[0].ok ? bA : bB).el; if (ph === "pick") return rightOne().l.el; if (ph === "cheeks") return rightOne() ? rightOne().l.el : bB.el; return null; };
  G.wrong = function(){ if (S.busy) return null; if (ph === "judge") return (q.c[0].ok ? bB : bA).el; if (ph === "pick" || ph === "cheeks") return cards.filter(function(c){ return !c.o.ok; })[0].l.el; return null; };
  G.peek = function(){ return {ph: ph, q: q, Q: Q, cards: cards, V: V}; };
  return G; }});
})(window);
