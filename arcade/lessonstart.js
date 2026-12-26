/* The start screen of the lesson games (Dec 2026, owner: every game opens like Coop Corners). One screen for all of them, on the retro shell (retro.js):
   the name in two lines, the game itself in a small moving picture, one short line that says what to do, and the START menu (Retro.StartCard).
   No Mugi here: she is not part of these games (owner, 25 Dec).
   A game needs one entry in GAMES: {name: [cream line, gold line], line: [what to do, in two short lines], scene: function(S)}.
   A scene draws PW x PH art pixels; S = {W, H, t: seconds, rm: reduced motion (then S.t never moves: it is S.still), g, P, CP, A, cr(name, mode, x, base, o)}.
   LessonStart.mount(game, title, {card: options for Retro.StartCard, result: fn -> {big, say} or null, trouble: fn -> two lines or null}) -> {refresh, result, options, focus}. */
(function(root){
"use strict";
var R = root.Retro, W = 160, H = 240, PX = 14, PY = 68, PW = 132, PH = 120, K = "#3b2419", GAMES = {};

/* ---------- helpers for the scenes ---------- */
function lerp(a, b, k){ k = k < 0 ? 0 : k > 1 ? 1 : k; return a + (b - a) * k; }
function clamp(k){ return k < 0 ? 0 : k > 1 ? 1 : k; }
function ease(k){ k = clamp(k); return k * k * (3 - 2 * k); }
/* where a point is on a path of legs, k = 0 to 1 over the whole length */
function along(L, k){ var d = [], sum = 0, i; for (i = 1; i < L.length; i++){ d.push(Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); sum += d[i - 1]; } k = clamp(k) * sum; for (i = 0; i < d.length - 1 && k > d[i]; i++) k -= d[i]; var u = d[i] ? k / d[i] : 1; return {x: lerp(L[i][0], L[i + 1][0], u), y: lerp(L[i][1], L[i + 1][1], u), dir: L[i + 1][0] - L[i][0]}; }
/* things that stand on the ground: the ones further down are drawn last */
function byY(L){ L.sort(function(a, b){ return a.y - b.y; }).forEach(function(q){ q.f(); }); }
function chick(S, mode, x, y, o){ S.P.chick(S, S.rm && mode === "walk" ? "rest" : mode, x, y, o); S.A.use(S.g); }
function txt(S, s, x, y, c, sc){ R.text(S.g, s, x, y, c, {align: "center", scale: sc || 1}); }
function parcel(A, x, y, c){ x = Math.round(x); y = Math.round(y); A.ob(x - 5, y - 9, 10, 9, "#dcb07c"); A.box(x - 5, y - 9, 10, 1, "#f0cfa0"); A.box(x - 1, y - 9, 2, 9, c); A.box(x - 5, y - 5, 10, 1, c); A.box(x - 3, y - 11, 2, 2, c); A.box(x + 1, y - 11, 2, 2, c); }

/* ---------- Runaway chicks: two pens, four loose chicks. Scout brings them home one by one (gold to the gold sign, pale to the blue one); then the gates open and off they go again ---------- */
GAMES.chicks = {name: ["RUNAWAY", "CHICKS"], line: ["Send each chick", "to the right pen!"], still: 5.05, scene: (function(){
  var PEN = [{x: 5, w: 54, c: "#ffd65c", d: "#ecaa3e"}, {x: 73, w: 54, c: "#8fc4e8", d: "#5a8fc0"}], PT = 15, PB = 48, STEP = 2.3, OUT = 1 + 4 * STEP + 1.6, LOOP = OUT + 2.4;
  var KID = [{n: "baby0", p: 0, x: 92, y: 74, s: 0}, {n: "baby1", p: 1, x: 66, y: 84, s: 0}, {n: "baby2", p: 0, x: 88, y: 104, s: 1}, {n: "baby3", p: 1, x: 26, y: 108, s: 1}];
  function gate(q){ return PEN[q.p].x + PEN[q.p].w / 2; }
  function home(q){ return [PEN[q.p].x + (q.s ? 39 : 15), PB - 5]; }
  function legs(q){ var h = home(q); return [[q.x, q.y], [gate(q), PB + 13], [gate(q), PB - 3], h]; }
  function kid(q, i, t){ var from = 1 + i * STEP, L = legs(q), p;
    if (t < from) return {x: q.x, y: q.y, dir: 0, st: "loose"};
    if (t < from + 1.7){ p = along(L, (t - from) / 1.7); p.st = "run"; return p; }
    if (t < OUT + i * .16) return {x: L[3][0], y: L[3][1], dir: 0, st: "home"};
    p = along(L.slice().reverse(), (t - OUT - i * .16) / 1.5); p.st = p.x === q.x && p.y === q.y ? "loose" : "run"; return p; }
  function pen(S, p, i){ var A = S.A, j; A.box(p.x, PT, p.w, PB - PT, "#d2aa62"); for (j = 0; j < 14; j++) A.box(p.x + 2 + (j * 29) % (p.w - 7), PT + 4 + (j * 17) % (PB - PT - 6), 5, 1, j % 2 ? "#f0d070" : "#b88c4a");
    A.ob(p.x, PT - 2, p.w, 3, "#a87650"); A.box(p.x, PT - 2, p.w, 1, "#dcae7c"); for (j = 0; j <= p.w; j += 9) A.ob(p.x + j - 1, PT - 5, 3, 9, "#c08a5c"); A.box(p.x - 1, PT, 1, PB - PT, K); A.box(p.x + p.w, PT, 1, PB - PT, K);
    A.ob(p.x + p.w / 2 - 13, PT - 8, 26, 10, p.c); A.box(p.x + p.w / 2 - 13, PT, 26, 2, p.d); var x = p.x + p.w / 2, y = PT - 3, f = i ? "#fffcf0" : "#fff0a0"; A.box(x - 4, y - 3, 8, 7, f); A.box(x - 5, y - 2, 10, 5, f); A.box(x - 3, y - 1, 1, 2, K); A.box(x + 2, y - 1, 1, 2, K); A.box(x - 1, y + 1, 2, 2, "#f28434");   /* a chick's face: who lives here */ }
  function front(S, p, open){ var A = S.A, a = 16, j, x0 = p.x, x1 = p.x + p.w - a; [x0, x1].forEach(function(x){ A.ob(x, PB - 3, a, 3, "#a87650"); A.box(x, PB - 3, a, 1, "#dcae7c"); for (j = 0; j <= a; j += 8) A.ob(x + j - 1, PB - 6, 3, 10, "#c08a5c"); });
    if (!open){ A.ob(x0 + a + 2, PB - 2, p.w - 2 * a - 4, 2, "#dcae7c"); } }
  return function(S){ var t = S.t % LOOP, A = S.A, P = S.P, L = [], busy = -1, dog, i;
    P.lawn(S); A.use(S.g); A.box(0, PB + 4, S.W, 9, "#dcc188"); for (i = 0; i < S.W; i += 4){ A.box(i, PB + 3 + i * 7 % 3, 3, 2, "#a9d18e"); A.box(i, PB + 11 + i * 5 % 3, 3, 2, "#a9d18e"); }
    PEN.forEach(function(p, i){ pen(S, p, i); });
    var pos = KID.map(function(q, i){ var p = kid(q, i, t); if (p.st === "run" && t < OUT) busy = i; p.q = q; p.i = i; return p; });
    function draw(p){ var hop = p.st === "run" && !S.rm ? Math.abs(Math.sin(S.t * 14 + p.i)) * 3 : 0; S.cr(p.q.n, p.st === "home" ? "happy" : "rest", p.x, p.y - hop, {phase: p.i * 1.3, fx: false, flip: p.dir < 0}); }
    pos.filter(function(p){ return p.y <= PB; }).sort(function(a, b){ return a.y - b.y; }).forEach(draw); A.use(S.g);
    PEN.forEach(function(p, k){ front(S, p, t > OUT || pos.some(function(q){ return q.st === "run" && q.q.p === k; })); });
    /* Scout runs behind the chick that is on its way, and waits in the middle in between */
    function spot(i){ var q = KID[i], s = q.x < gate(q) ? -1 : 1; return [q.x + s * 24, q.y + 3]; }
    var REST = [114, 112]; function goal(i){ var q = KID[i]; return [gate(q) + (q.x < gate(q) ? -18 : 18), PB + 20]; }
    if (t >= OUT) dog = along([goal(3), REST], (t - OUT) / 1.4);
    else { i = Math.floor((t - 1) / STEP); var u = (t - 1) - i * STEP; if (i < 0) dog = along([REST, spot(0)], t); else if (i > 3) dog = {x: goal(3)[0], y: goal(3)[1], dir: 0, stay: true}; else if (u < 1.7) dog = along([spot(i), goal(i)], u / 1.3); else dog = i < 3 ? along([goal(i), spot(i + 1)], (u - 1.7) / .6) : {x: goal(3)[0], y: goal(3)[1], dir: 0, stay: true}; }
    var all = t > 1 + 3 * STEP + 1.7 && t < OUT;
    L = pos.filter(function(p){ return p.y > PB; }).map(function(p){ return {y: p.y, f: function(){ draw(p); }}; });
    L.push({y: dog.y, f: function(){ S.cr("collie", all ? "happy" : dog.stay ? "rest" : "move", dog.x, dog.y, {flip: dog.dir < 0, fx: false, way: "dog"}); }});
    L.push({y: 114, f: function(){ P.chick(S, all ? "cheer" : t >= OUT && t < OUT + 1.6 ? "sad" : "happy", 56, 114); }});
    L.sort(function(a, b){ return a.y - b.y; }).forEach(function(q){ q.f(); }); };
})()};

/* ---------- Swing gate: the chick rides the gate; each animal walks up the lane and into the field that is open ---------- */
GAMES.swing = {name: ["SWING", "GATE"], line: ["Swing the gate to", "the right field!"], still: 1.75, scene: (function(){
  var F = 62, CX = 66, L = 30, WHO = [["rabbit", -1, 30, 42], ["duck", 1, 113, 40], ["hen", -1, 11, 36], ["frog", 1, 88, 44]], STEP = 2.6, OUT = 4 * STEP + 1.4, LOOP = OUT + 1;
  return function(S){ var A = S.A, P = S.P, CP = S.CP, t = S.t % LOOP, i, y, k = Math.min(3, Math.floor(t / STEP)), u = t - k * STEP, all = t > 4 * STEP, side, was = WHO[(k + 3) % 4][1], open;
    side = WHO[k][1]; open = t > OUT ? WHO[3][1] : lerp(was, side, ease(u / .45));   /* -1: the left field is open, 1: the right one */
    P.lawn(S); A.use(S.g); A.box(0, 0, S.W, F, "#bfe292"); for (i = 0; i < S.W; i += 14) A.box(i, 0, 7, F, "#b2d985"); for (i = 0; i < 9; i++){ A.box(8 + (i * 47) % 118, 8 + (i * 11) % 44, 1, 3, "#8cbf68"); A.box(10 + (i * 47) % 118, 7 + (i * 11) % 44, 1, 4, "#8cbf68"); }
    for (y = F; y < S.H; y += 2){ var w = Math.max(17, Math.round((L + 5 - (y - F) * .7) / 2) * 2); A.box(CX - w - 1, y, 2 * w + 2, 2, "#8fc074"); A.ground(S, CX - w, y, 2 * w, 2); }
    A.ob(CX - 1, 0, 3, F, "#a87650"); A.box(CX - 1, 0, 1, F, "#dcae7c");
    A.ob(16, 3, 32, 11, "#ffd65c"); A.ob(84, 3, 32, 11, "#8fc4e8"); [[32, "#8c5c3e"], [100, "#3c6a98"]].forEach(function(q){ A.box(q[0] - 10, 6, 20, 2, q[1]); A.box(q[0] - 6, 10, 12, 1, q[1]); });
    function fence(x, w){ [F - 9, F - 4].forEach(function(y){ A.ob(x, y, w, 2, "#a87650"); A.box(x, y, w, 1, "#dcae7c"); }); for (var i = 2; i < w; i += 11){ A.ob(x + i, F - 12, 3, 13, "#c08a5c"); A.box(x + i, F - 12, 1, 13, "#dcae7c"); } }
    function one(q, i){ var a = i * STEP + .2, v = t - a, p; if (t > OUT && i < 4){ p = {x: q[2], y: q[3], dir: 0}; p.x += q[1] * (t - OUT) * 130; return {x: p.x, y: p.y, mv: true, dir: q[1], up: true}; } if (v < 0) return null; p = along([[CX - q[1] * 4, S.H + 24], [CX + q[1] * 3, F + 28], [CX + q[1] * 17, F + 2], [q[2], q[3]]], v / 2.1); return {x: p.x, y: p.y, dir: p.dir, mv: v < 2.1, up: p.y < F - 1}; }
    var AN = WHO.map(function(q, i){ var p = one(q, i); if (p) p.n = q[0]; return p; }).filter(Boolean);
    function draw(p){ S.cr(p.n, p.mv ? "move" : all ? "happy" : "rest", p.x, p.y, {flip: p.dir < 0, fx: false, way: p.n}); }
    AN.filter(function(p){ return p.up; }).sort(function(a, b){ return a.y - b.y; }).forEach(draw);
    fence(0, CX - L - 2); fence(CX + L + 3, S.W); [CX - L - 2, CX + L + 2].forEach(function(x){ A.ob(x - 2, F - 15, 5, 17, "#8c5c3e"); A.box(x - 2, F - 15, 2, 17, "#b5835a"); });
    /* the gate stands across the closed side */
    var ex = -open * (L - 4), n = Math.round(Math.abs(ex)), d = ex < 0 ? -1 : 1, lift = Math.round((1 - Math.abs(open)) * 12); function bar(y0, h, c, c2){ for (var i = 0; i <= n; i++){ var q = Math.round(lift * i / Math.max(1, n)); A.box(CX + d * (3 + i), F - y0 + q - 1, 1, h + 2, K); A.box(CX + d * (3 + i), F - y0 + q, 1, h, c); A.box(CX + d * (3 + i), F - y0 + q, 1, 1, c2); } }
    [18, 11, 4].forEach(function(y){ bar(y, 3, "#cf5a40", "#f08a6c"); }); A.ob(CX + d * (3 + n) - 1, F - 19 + lift, 3, 20, "#cf5a40");
    A.ob(CX - 3, F - 25, 7, 27, "#8c5c3e"); A.box(CX - 3, F - 25, 2, 27, "#b5835a"); A.ob(CX - 4, F - 27, 9, 2, "#dcae7c"); A.flag(CX, F - 28, d, "#ffd65c", S, 9);
    chick(S, all ? "cheer" : "happy", CX + d * Math.max(8, n * .62), F - 18 + Math.round(lift * .6)); 
    AN.filter(function(p){ return !p.up; }).sort(function(a, b){ return a.y - b.y; }).forEach(draw); A.hay(4, S.H - 16); A.pumpkin(120, S.H - 9); };
})()};

/* ---------- Parcel post: the chick carries each parcel to the house with the same color; Drew has the next one ready ---------- */
GAMES.post = {name: ["PARCEL", "POST"], line: ["Bring each parcel", "to the right house!"], still: 1.25, scene: (function(){
  var RUN = [{x: 33, c: "#4a7fb5"}, {x: 99, c: "#c84a38"}], STEP = 4.2, LOOP = 2 * STEP, HOME = [66, 106];
  function roof(A, X, Y, w, hh, c){ var n; for (var j = 0; j < hh; j++){ n = Math.round((hh - 1 - j) * .6); var t = j % 6; A.box(X - 5 + n, Y + j, w + 10 - n * 2, 1, K); A.box(X - 4 + n, Y + j, w + 8 - n * 2, 1, t === 0 ? c[2] : t === 5 ? c[1] : c[0]); } n = Math.round((hh - 1) * .6); A.box(X - 5 + n, Y - 1, w + 10 - n * 2, 1, K); A.box(X - 5, Y + hh, w + 10, 1, K); }
  function house(A, X, Y, w, h, c, sign, lit){ var i, m = X + w / 2; A.ob(X, Y + 14, w, h - 14, "#f8edd8"); for (i = Y + 20; i < Y + h; i += 6) A.box(X, i, w, 1, "#ead8b8"); roof(A, X, Y, w, 16, c); A.ob(m - 14, Y + 20, 28, 9, "#d09a66"); A.box(m - 14, Y + 20, 28, 1, "#ecc48e"); A.box(m - 10, Y + 23, sign, 1, "#5a3826"); A.box(m - 10, Y + 26, sign - 5, 1, "#5a3826");
    A.ob(m - 6, Y + h - 17, 12, 17, lit ? "#ffdf94" : c[1]); if (!lit) A.box(m + 3, Y + h - 9, 2, 2, "#ffd65c"); [X + 4, X + w - 11].forEach(function(q){ A.ob(q, Y + h - 16, 7, 8, lit ? "#ffe48c" : "#9cc0d8"); A.box(q + 3, Y + h - 16, 1, 8, "#fffcf0"); }); }
  return function(S){ var A = S.A, P = S.P, k = Math.floor((S.t % LOOP) / STEP), t = S.t % STEP, q = RUN[k], x, i, carry = t < 1.7, back = t > 2.7, p = t < 1.7 ? along([HOME, [q.x, 86], [q.x, 72]], (t - .2) / 1.5) : along([[q.x, 72], [q.x, 86], HOME], (t - 2.7) / 1.4), lit = t > 1.6 && t < 3.4;
    P.lawn(S); A.use(S.g); P.tree(-8, 2); P.tree(56, 0); P.tree(120, 4); A.use(S.g);
    A.ground(S, 0, 78, S.W, 14); A.ground(S, 58, 92, 16, 28); RUN.forEach(function(r){ A.ground(S, r.x - 6, 62, 12, 16); }); for (x = 0; x < S.W; x += 4){ A.box(x, 77 + x * 7 % 3, 3, 2, "#a9d18e"); if (x < 55 || x > 74) A.box(x, 90 + x * 5 % 3, 3, 2, "#a9d18e"); }
    house(A, 11, 12, 44, 52, ["#5a8fc0", "#3c6a98", "#8fc4e8"], 17, lit && k === 0); house(A, 77, 12, 44, 52, ["#d9644a", "#a8432e", "#f08a6a"], 20, lit && k === 1);
    A.sunflower(6, 74); A.sunflower(126, 74);
    /* somebody opens the door */
    if (lit){ S.cr(k ? "rabbit" : "cat0", "happy", q.x + 17, 77, {flip: true, fx: false}); parcel(A, q.x - 9, 76, q.c); }
    S.cr("duck", t < .4 || t > 3.6 ? "happy" : "rest", 34, 113, {fx: false}); parcel(A, 88, 113, RUN[1 - k].c); parcel(A, 101, 113, "#5e9e58"); parcel(A, 95, 103, q.c === RUN[0].c ? "#e0a030" : "#8a5a9e");
    chick(S, lit && !back ? "cheer" : t < .2 || t > 4.1 ? "happy" : "walk", p.x, p.y); if (carry) parcel(A, p.x + 12, p.y - 2, q.c); };
})()};

/* ---------- Dark cave: the chick's light finds two stones with the same picture ---------- */
GAMES.cave = {name: ["DARK", "CAVE"], line: ["Find the pairs", "with your light!"], still: 3.6, scene: (function(){
  var ST = [[24, 22, 0], [108, 24, 1], [66, 46, 2], [22, 72, 1], [110, 76, 0], [66, 100, 2]], ORD = [0, 4, 3, 1, 2, 5], STEP = 1.7, OUT = 6 * STEP + 1.6, LOOP = OUT + .8;
  function sign(A, P, k, x, y){ if (k === 0) P.apple(x, y); else if (k === 1){ A.disc(x, y, 4, 4, K); A.disc(x, y, 3, 3, "#ffd65c"); A.disc(x + 2, y - 1, 2, 2, "#fff3d6"); } else { A.box(x - 4, y - 3, 3, 3, "#e0503a"); A.box(x + 1, y - 3, 3, 3, "#e0503a"); A.box(x - 4, y - 1, 8, 2, "#e0503a"); A.box(x - 3, y + 1, 6, 1, "#e0503a"); A.box(x - 2, y + 2, 4, 1, "#e0503a"); A.box(x - 1, y + 3, 2, 1, "#e0503a"); } }
  function spot(i){ var s = ST[ORD[i]]; return [s[0] + (s[0] < 60 || ORD[i] === 5 ? 22 : -22), s[1] + 12]; }
  return function(S){ var A = S.A, P = S.P, t = S.t % LOOP, i, k = Math.min(5, Math.floor(t / STEP)), u = t - k * STEP, from = k ? spot(k - 1) : [44, 62], p = along([from, spot(k)], u / 1), end = t > 6 * STEP, seen = {}, L;
    if (t > OUT) k = -1; else for (i = 0; i <= k; i++) if (i < k || u > .95) seen[ORD[i]] = i;
    A.box(0, 0, S.W, S.H, "#34345c"); for (i = 0; i < 60; i++) A.box((i * 47) % (S.W - 4), (i * 31) % (S.H - 4), 5, 4, i % 2 ? "#3d3d68" : "#2c2c50");
    A.crystal(8, 50, ["#8fe0e8", "#4a9ab8"]); A.crystal(124, 52, ["#d0a0f0", "#8a5ab8"]); A.crystal(44, 116, ["#8fe0e8", "#4a9ab8"]); A.crystal(92, 14, ["#d0a0f0", "#8a5ab8"]); A.shroom(118, 112, "#f28434"); A.shroom(42, 12, "#f6968c");
    S.cr("owl", end ? "happy" : "rest", 24, 116, {fx: false});
    L = [[p.x, p.y - 9, 38 + A.flick(S, 1)], [8, 46, 9], [124, 48, 9], [24, 106, 17]]; ST.forEach(function(s, i){ if (seen[i] != null) L.push([s[0], s[1], 20]); }); A.light(S, .72, L); A.use(S.g);
    ST.forEach(function(s, i){ var on = seen[i] != null, pair = on && (seen[i] % 2 ? 1 : seen[i] < k || false); if (on && !pair) ST.forEach(function(q, j){ if (j !== i && q[2] === s[2] && seen[j] != null) pair = true; }); if (on && seen[i] % 2) pair = true; A.ob(s[0] - 11, s[1] - 9, 22, 18, pair ? "#c8e6b0" : on ? "#fff3d6" : "#4a5088"); A.box(s[0] - 11, s[1] + 7, 22, 2, pair ? "#94c078" : on ? "#e6d2a8" : "#363b6c"); if (on) sign(A, P, s[2], s[0], s[1] - 1); else txt(S, "?", s[0], s[1] - 5, "#dfe3fb"); });
    chick(S, end ? "cheer" : u < 1 ? "walk" : "happy", p.x, p.y); };
})()};

/* ---------- Plank bridge: 1, 2, 3, and the way across is there ---------- */
GAMES.bridge = {name: ["PLANK", "BRIDGE"], line: ["Lay the planks", "in the right order!"], still: 4.1, scene: (function(){
  var TOP = 32, BOT = 83, PWD = 40, STEP = 1.9, SY = [73, 57, 41], WAIT = [[26, 94], [106, 95], [106, 111]], GO = .6 + 3 * STEP, LOOP = GO + 5.4;
  function plank(S, x, y, n, tilt){ var A = S.A; x = Math.round(x - PWD / 2); y = Math.round(y - 6) + (tilt || 0); A.ob(x, y, PWD, 12, "#c08a5c"); A.box(x, y, PWD, 2, "#dcae7c"); A.box(x, y + 10, PWD, 2, "#8c5c3e"); A.box(x + 2, y + 5, 1, 1, K); A.box(x + PWD - 3, y + 5, 1, 1, K); txt(S, String(n), x + PWD / 2, y + 3, K); }
  return function(S){ var A = S.A, P = S.P, t = S.t % LOOP, i, x, off = S.rm ? 0 : S.t * 9, gone = t - GO - 3.4, L = [];
    P.lawn(S); A.use(S.g); A.ground(S, 50, 0, 32, TOP); A.ground(S, 50, BOT, 32, S.H - BOT);
    A.box(0, TOP - 2, S.W, 2, K); A.box(0, TOP, S.W, BOT - TOP, "#4f9ec4"); A.box(0, TOP, S.W, 3, "#3c84a8"); for (i = 0; i < 20; i++) A.box(((i * 47 + off * (1 + i % 3 * .3)) % (S.W + 12)) - 10, TOP + 6 + (i * 13) % (BOT - TOP - 9), 9, 1, i % 2 ? "#8fd0f0" : "#6ab4d8"); A.box(0, BOT, S.W, 2, K);
    A.reeds(4, TOP + 4); A.reeds(112, BOT + 3); A.lily(16, 62, 1); A.lily(116, 46, 0);
    [42, 88].forEach(function(x){ A.ob(x, TOP - 8, 3, 12, "#8c5c3e"); A.ob(x, BOT - 5, 3, 12, "#8c5c3e"); }); A.box(43, TOP + 4, 1, BOT - TOP - 9, "#6e4630"); A.box(89, TOP + 4, 1, BOT - TOP - 9, "#6e4630");
    for (i = 0; i < 3; i++){ var a = .3 + i * STEP, v = t - a, q; if (gone > 0){ q = [66 + ease(gone / 1.6) * 0, SY[i]]; if (gone < 1.4) plank(S, 66 + gone * gone * 90 * (i % 2 ? -1 : 1), SY[i], i + 1); else { var b = ease((gone - 1.4) / .5); plank(S, WAIT[i][0], WAIT[i][1] + (1 - b) * 40, i + 1); } continue; }
      q = along([WAIT[i], [66, SY[i]]], ease(v / .8)); plank(S, q.x, q.y - (v > 0 && v < .8 && !S.rm ? Math.sin(v / .8 * Math.PI) * 10 : 0), i + 1); }
    /* the chick steps onto each plank as soon as it is there; the little ones run after her */
    var n = Math.max(0, Math.min(3, Math.floor((t - 1.3 - .3) / STEP + 1))), y, hop = 0, z; if (t < 1.3) n = 0; else { n = Math.min(3, Math.floor((t - 1.3) / STEP) + 1); z = clamp((t - 1.3 - (n - 1) * STEP) / .4); } y = n ? lerp(n === 1 ? 96 : SY[n - 2] + 5, SY[n - 1] + 5, z) : 96; if (n && z < 1) hop = Math.round(Math.sin(z * Math.PI) * 5);
    var mode = "happy", w = t - GO - .6; if (w > 0){ y = lerp(SY[2] + 5, 22, clamp(w / .7)); mode = w < .7 ? "walk" : "cheer"; } if (w > 2.9){ y = 22 - (w - 2.9) * 40; mode = "walk"; } if (t < .3) y = 96;
    if (gone > 1.3){ y = 140 - (gone - 1.3) * 63; if (y < 96) y = 96; mode = "walk"; }
    L.push({y: y, f: function(){ chick(S, mode, 66, y, {dy: hop}); }});
    [0, 1, 2].forEach(function(j){ var v = t - GO - .5 - j * .35, X = 20 + j * 15, q = v < 0 ? {x: X - 4, y: 118 - (j === 1 ? 1 : 0), dir: 1} : along([[X - 4, 118], [66, 90], [66, 30], [66 + [-30, 26, 44][j], 24]], v / 2), h = v > 0 && v < 2 && !S.rm ? Math.abs(Math.sin(S.t * 14 + j)) * 3 : 0; if (gone > 0){ if (gone < 1.3) q.x += gone * gone * (j ? 80 : -80); else q = {x: X - 4 - Math.max(0, 1.9 - gone) * 90, y: 118, dir: 1}; } L.push({y: q.y, f: function(){ S.cr("baby" + (j + 1), "rest", q.x, q.y - h, {fx: false, flip: q.dir < 0, phase: j}); }}); });
    byY(L); };
})()};

/* ---------- Farm train: the wagons roll up in order, the whistle blows, and off it goes ---------- */
GAMES.train = {name: ["FARM", "TRAIN"], line: ["Put the wagons in order,", "then pull the whistle!"], still: 5.6, scene: (function(){
  var Y = 40, C = [["#e0a030", "#f6c866", "#b07818"], ["#4a7fb5", "#7fb0dc", "#335f8c"], ["#8a5a9e", "#b588c8", "#66407a"]], STEP = 1.5, OUT = 1 + 3 * STEP + 1.2, LOOP = OUT + 3;
  function wheel(S, x, y, r, a){ var A = S.A, i; A.disc(x, y, r + 1, r + 1, K); A.disc(x, y, r, r, "#d9644a"); A.disc(x, y, r - 2, r - 2, "#f0907a"); for (i = -r + 1; i < r; i++) A.box(x + Math.cos(a) * i, y + Math.sin(a) * i, 1, 1, K); }
  function wagon(S, x, c, who, n, a){ var A = S.A, w = 19; x = Math.round(x); A.box(x - 4, Y + 50, 5, 2, K); S.cr("baby" + who, "rest", x + w / 2, Y + 41, {fx: false, shadow: false, phase: n}); A.ob(x, Y + 38, w, 15, c[0]); A.box(x, Y + 38, w, 2, c[1]); A.box(x, Y + 51, w, 2, c[2]); A.ob(x + 5, Y + 41, 9, 9, "#f8dcb0"); txt(S, String(n), x + w / 2, Y + 42, K); wheel(S, x + 5, Y + 56, 3, a); wheel(S, x + w - 5, Y + 56, 3, a); }
  return function(S){ var A = S.A, P = S.P, g = S.g, t = S.t % LOOP, i, go = Math.max(0, t - OUT), run = go * go * 38, x0 = -run + (t < .9 ? (1 - ease(t / .9)) * 150 : 0), a = -(x0) * .3, puff = S.t * 1.1;
    A.box(0, 0, S.W, 62, "#a6daf3"); P.cloud(12, 14); P.cloud(94, 9); P.hill(-24, 62, 100, 26, "#9ad080"); P.hill(50, 62, 120, 20, "#86c072"); P.lawn(S, 60); A.use(g); P.tree(108, 48); P.tree(-4, 50); A.use(g);
    A.ground(S, 0, Y + 56, S.W, 10); for (i = 2; i < S.W; i += 9) A.box(i, Y + 61, 6, 3, "#8c5c3e"); A.box(0, Y + 60, S.W, 2, K); A.box(0, Y + 60, S.W, 1, "#dfe3ee");
    /* steam: a little while it waits, a lot when the whistle blows */
    var blow = t > OUT - .9 && t < OUT + 1.2; for (i = 0; i < (blow ? 6 : 3); i++){ var k = S.rm ? (i + .5) / 3 : (puff * (blow ? 1.6 : .8) + i / (blow ? 6 : 3)) % 1, r = 2 + Math.round(k * (blow ? 7 : 4)); A.disc(x0 + 13 + k * (10 + go * 10), Y + 17 - k * 34, r + 1, r + 1, "#c8c0b4"); A.disc(x0 + 12 + k * (10 + go * 10), Y + 16 - k * 34, r, r, "#fffcf4"); }
    for (i = 2; i >= 0; i--){ var at = 66 + i * 22, v = (t - 1 - i * STEP) / 1.1, x = v < 0 ? 200 : lerp(at + 90, at, ease(v)) - run; wagon(S, x, C[i], [0, 3, 2][i], i + 1, -x * .3); }
    g.save(); g.translate(Math.round(x0) - 43, Y);   /* the engine looks left; Ginger stands in the cab */
    A.ob(51, 34, 30, 17, "#2f7f6e"); A.box(51, 34, 30, 3, "#5fb09a"); A.box(51, 47, 30, 4, "#205a4e"); [58, 72].forEach(function(x){ A.box(x, 34, 2, 17, "#ffd65c"); }); A.ob(47, 37, 4, 11, "#e8b84a"); A.ob(54, 23, 6, 10, "#3b3f4e"); A.ob(51, 20, 12, 4, "#d9644a"); A.disc(67, 32, 4, 3, K); A.disc(67, 32, 3, 2, "#e8b84a");
    A.box(82, 25, 24, 27, "#4a2e20"); S.cr("redpanda", blow ? "happy" : "rest", 94, 47, {flip: true, fx: false, shadow: false}); A.box(81, 21, 1, 30, K); A.box(106, 21, 1, 30, K); A.ob(82, 41, 24, 12, "#2f7f6e"); A.box(82, 41, 24, 2, "#5fb09a"); A.ob(79, 17, 31, 5, "#d9644a"); A.box(79, 17, 31, 1, "#f0907a"); A.ob(48, 51, 60, 3, "#d9644a"); wheel(S, 56, 56, 4, a); wheel(S, 68, 56, 4, a); wheel(S, 94, 55, 6, a); A.ob(43, 53, 5, 6, "#8a8f9e"); g.restore();
    A.sunflower(12, 118); A.hay(104, 105); chick(S, t > OUT - .9 ? "cheer" : "happy", 66, 119); };
})()};

/* ---------- Paw prints: Noodle sniffs every sign, and the right ones get a paw print ---------- */
GAMES.paws = {name: ["PAW", "PRINTS"], line: ["Use your nose,", "find the wrong signs!"], still: 8.2, scene: (function(){
  var SG = [{x: 24, r: 0}, {x: 66, r: 0, ok: 1}, {x: 108, r: 0}, {x: 108, r: 1, ok: 1}, {x: 66, r: 1}, {x: 24, r: 1, ok: 1}], STEP = 1.5, ROW = [54, 112], LOOP = 6 * STEP + 4.4, IN = 1;
  function pos(k){ return SG[k].r ? [SG[k].x + 6, ROW[1]] : [SG[k].x - 6, ROW[0]]; }
  /* where she is after t seconds: along the first path to the right, then along the second one to the left */
  function dog(t){ var u, k; if (t < IN) return {x: lerp(-60, pos(0)[0], t / IN), y: ROW[0], d: 1, mv: 1}; t -= IN; if (t < 3 * STEP - .1){ k = Math.min(2, Math.floor(t / STEP)); u = t - k * STEP; if (k === 2) return u < .7 ? {x: pos(2)[0], y: ROW[0], d: 1, k: 2} : {x: pos(2)[0] + (u - .7) * 120, y: ROW[0], d: 1, mv: 1}; return u < .8 ? {x: pos(k)[0], y: ROW[0], d: 1, k: k} : {x: lerp(pos(k)[0], pos(k + 1)[0], (u - .8) / .7), y: ROW[0], d: 1, mv: 1}; }
    t -= 3 * STEP - .1; if (t < 1) return {x: lerp(200, pos(3)[0], t), y: ROW[1], d: -1, mv: 1}; t -= 1; k = Math.floor(t / STEP); u = t - k * STEP; if (k > 2 || k === 2 && u > 1.3) return {x: pos(5)[0] - (t - 2 * STEP - 1.3) * 75, y: ROW[1], d: -1, mv: 1}; if (k === 2) return {x: pos(5)[0], y: ROW[1], d: -1, k: 5}; return u < .8 ? {x: pos(3 + k)[0], y: ROW[1], d: -1, k: 3 + k} : {x: lerp(pos(3 + k)[0], pos(4 + k)[0], (u - .8) / .7), y: ROW[1], d: -1, mv: 1}; }
  function when(k){ return k < 3 ? IN + k * STEP + .35 : IN + 3 * STEP + .9 + (k - 3) * STEP + .35; }
  function print(A, x, y, c){ A.box(x - 1, y, 3, 2, c); A.box(x - 2, y - 2, 1, 1, c); A.box(x, y - 3, 1, 1, c); A.box(x + 2, y - 2, 1, 1, c); }
  return function(S){ var A = S.A, P = S.P, t = S.t % LOOP, p = dog(t), q, i, x, L = [];
    P.lawn(S); A.use(S.g); ROW.forEach(function(y){ A.ground(S, 0, y - 8, S.W, 12); for (x = 0; x < S.W; x += 4){ A.box(x, y - 9 + x * 7 % 3, 3, 2, "#a9d18e"); A.box(x, y + 3 + x * 5 % 3, 3, 2, "#a9d18e"); } });
    for (x = 4, i = 0; x < S.W; x += 10, i++){ if (t < IN + 3 * STEP ? p.y === ROW[0] && x < p.x - 16 : true) print(A, x, ROW[0] - 4 + (i % 2) * 4, "#a07c4a"); if (p.y === ROW[1] && x > p.x + 16) print(A, x, ROW[1] - 4 + (i % 2) * 4, "#a07c4a"); }
    SG.forEach(function(s, k){ var y = ROW[s.r] - 32, on = s.ok && t > when(k) && t < LOOP - .4, sh = p.k === k && !s.ok && !S.rm ? Math.round(Math.sin(S.t * 22)) : 0; A.ob(s.x - 1, y + 10, 3, 17, "#8c5c3e"); A.ob(s.x - 17 + sh, y, 34, 15, on ? "#c8e6b0" : "#c98f5c"); A.box(s.x - 17 + sh, y + 13, 34, 2, on ? "#94c078" : "#a8744a"); [10, 14, 8].forEach(function(w, j){ A.box(s.x - 12 + sh, y + 3 + j * 4, w + (k * 3 + j) % 5, 1, "#5a3826"); }); if (on){ print(A, s.x + 10, y + 7, "#3d7a3e"); A.box(s.x + 9, y + 9, 3, 1, "#3d7a3e"); } });
    q = p.x - p.d * 34; var hap = p.k != null && SG[p.k].ok && t > when(p.k); S.cr("dachshund", p.mv ? "move" : hap ? "happy" : "rest", p.x, p.y, {flip: p.d < 0, fx: false}); chick(S, hap ? "cheer" : p.mv ? "walk" : "rest", q, p.y); };
})()};

/* ---------- Apple scale: crates of ten and single apples until the plate shows 23, then the bell ---------- */
GAMES.scale = {name: ["APPLE", "SCALE"], line: ["Load the scale until", "it shows your answer!"], still: 4.2, scene: (function(){
  var LD = [[46, 10], [62, 10], [77, 1], [86, 1], [81, 1]], STEP = 1.05, FULL = .7 + 5 * STEP, OUT = FULL + 2.4, LOOP = OUT + 1.2;
  function crate(S, x, y){ var A = S.A; x = Math.round(x); y = Math.round(y); [3, 7, 10].forEach(function(q){ A.disc(x + q, y + 3, 2, 2, K); A.disc(x + q, y + 3, 1, 1, "#e0503a"); }); A.box(x, y + 4, 14, 11, K); A.box(x + 1, y + 5, 12, 9, "#f6deae"); A.box(x + 1, y + 5, 12, 1, "#ecc48e"); txt(S, "10", x + 7, y + 6, K); }
  return function(S){ var A = S.A, P = S.P, t = S.t % LOOP, i, a, sum = 0, sink; 
    P.sky(S, ["#8fd0f0", "#a6daf3", "#bde3f6", "#d1ecf8"], 78); P.cloud(2, 26); P.cloud(108, 18); P.hill(-20, 80, 90, 18, "#9ad080"); P.hill(50, 80, 110, 14, "#86c072"); P.lawn(S, 78, S.H); A.use(S.g);
    A.ob(22, 3, 88, 5, "#b07a50"); A.box(22, 3, 88, 1, "#dcae7c"); [24, 104].forEach(function(x){ A.ob(x, 8, 4, 98, "#b07a50"); A.box(x, 8, 1, 98, "#dcae7c"); });
    LD.forEach(function(q, i){ if (t > .7 + i * STEP + .4 && t < OUT) sum += q[1]; }); sink = Math.round(sum / 23 * 5);
    var last = t < OUT ? ((t - .7 - .4) % STEP) : 9, bob = S.rm || last < 0 || last > .5 || sum === 0 || t > FULL ? 0 : Math.round(Math.sin(last * 25) * (1 - last * 2) * 2), y = 84 + sink + bob;
    [-1, 1].forEach(function(s){ for (i = 0; i <= 9; i++) A.box(66 + s * (13 + i * 2) - 1, 48 + i * (y - 48) / 9.5, i % 2 ? 1 : 3, 3, i % 2 ? K : "#6a7088"); });
    A.box(64, 8, 5, 4, "#8a8f9e"); A.disc(66, 27, 17, 17, K); A.disc(66, 27, 16, 16, "#d9523c"); A.disc(66, 27, 13, 13, K); A.disc(66, 27, 12, 12, "#fffdf6"); for (i = 0; i < 12; i++){ a = i * Math.PI / 6; A.box(66 + Math.sin(a) * 10, 27 - Math.cos(a) * 10, 1, 1, i % 3 ? "#b89a78" : K); }
    a = sum / 50 * Math.PI * 2 + bob * .04; for (i = 0; i < 9; i++) A.box(66 + Math.sin(a) * i - .5, 27 - Math.cos(a) * i - .5, 2, 2, "#d9412c"); A.disc(66, 27, 1, 1, K);
    A.ob(51, 44, 30, 12, "#d9523c"); A.ob(54, 45, 24, 10, "#2b1a12"); txt(S, String(sum), 66, 46, sum === 23 ? "#ffd65c" : "#fff6e0");
    A.ob(38, y, 56, 3, "#c8ccd8"); A.box(38, y, 56, 1, "#f0f2f8"); A.ob(41, y + 4, 50, 4, "#7a4e34");
    LD.forEach(function(q, i){ var v = (t - .7 - i * STEP) / .4, up; if (v < 0) return; up = v < 1 ? (1 - v * v) * 40 : 0; if (t > OUT) up = -200; if (up < -100) return; if (q[1] === 10) crate(S, q[0] - 7, y - 16 - up); else P.apple(q[0], y - 4 - (i === 4 ? 7 : 0) - up); });
    var ring = t > FULL && t < OUT, sw = ring && !S.rm ? Math.round(Math.sin(S.t * 18) * 2) : 0; A.box(94, 14, 14, 2, K); A.box(97, 16, 1, 3, K); A.disc(97 + sw, 23, 4, 4, K); A.disc(97 + sw, 23, 3, 3, "#f0b23c"); A.box(92 + sw, 25, 11, 3, K); A.box(93 + sw, 25, 9, 2, "#f0b23c"); A.box(96 + sw * 1.5, 28, 3, 2, K);
    S.cr("uribo", ring ? "happy" : "rest", 114, 115, {flip: true, fx: false}); chick(S, ring ? "cheer" : t > OUT ? "rest" : "happy", 18, 116); A.crate(40, 107, "#e0503a"); A.crate(57, 107, "#e0503a"); P.apple(80, 113); P.apple(89, 113); };
})()};

/* ---------- Locked gate: 3, 6, 5, OPEN; the doors slide away, and Lacey is behind them ---------- */
GAMES.gate = {name: ["LOCKED", "GATE"], line: ["Type the answer", "to open the gate!"], still: 2.6, scene: (function(){
  var KEY = ["1", "2", "3", "4", "5", "6", "7", "8", "9"], TYPE = ["3", "6", "5"], OPEN = 4.2, SHUT = 7.6, LOOP = 8.6, X0 = 22, X1 = 110, Y0 = 16, Y1 = 98;
  return function(S){ var A = S.A, P = S.P, g = S.g, t = S.t % LOOP, i, x, n = t < .9 ? 0 : t < SHUT ? Math.min(3, Math.floor((t - .9) / .9) + 1) : 0, now = t > .9 && t < 3.6 && (t - .9) % .9 < .3 ? TYPE[n - 1] : "", o = t < OPEN ? 0 : t < SHUT ? ease((t - OPEN) / .8) : 1 - ease((t - SHUT) / .7), d = Math.round(o * 40), m = 66;
    A.box(0, 0, S.W, S.H, "#c84a38"); for (i = 0; i < S.H; i += 6) A.box(0, i, S.W, 1, "#a8382a"); P.lawn(S, 100); A.use(g); A.ground(S, 14, 98, 104, 12);
    /* what is behind the doors: a sunny meadow */
    A.box(X0, Y0, X1 - X0, Y1 - Y0, "#a6daf3"); g.save(); g.beginPath(); g.rect(X0, Y0, X1 - X0, Y1 - Y0); g.clip(); P.cloud(40, 28); P.cloud(80, 40); P.hill(0, 76, 80, 18, "#9ad080"); P.hill(60, 76, 90, 14, "#86c072"); P.lawn(S, 74, 120); A.use(g); A.sunflower(32, 90); A.sunflower(101, 90); if (o > 0) S.cr("sheep", t < SHUT ? "happy" : "rest", 66, 97, {fx: false});
    /* the two doors and the keys, which belong to them */
    [-1, 1].forEach(function(s){ var a = s < 0 ? X0 - d : m + d, w = 44; A.box(a, Y0, w, Y1 - Y0, "#8c5c3e"); for (i = 0; i < w; i += 9) A.box(a + i, Y0, 1, Y1 - Y0, "#6e4630"); A.box(a, Y0 + 3, w, 3, "#4a5070"); A.box(a, Y1 - 7, w, 3, "#4a5070"); A.box(s < 0 ? a + w - 1 : a, Y0, 1, Y1 - Y0, K); });
    if (o < .02){ A.ob(41, 28, 50, 13, "#2b1a12"); for (i = 0; i < 3; i++){ x = 54 + i * 12; if (i < n) txt(S, TYPE[i], x, 31, n === 3 && t > 3.3 ? "#9fe08a" : "#ffd65c"); else A.box(x - 3, 37, 6, 1, "#8c6a4a"); } KEY.forEach(function(q, i){ x = 47 + (i % 3) * 14; var y = 46 + Math.floor(i / 3) * 15, on = q === now; A.ob(x, y + (on ? 1 : 0), 10, on ? 10 : 11, on ? "#ffd65c" : "#fff3d6"); if (!on) A.box(x, y + 9, 10, 2, "#e0cda0"); txt(S, q, x + 5, y + (on ? 3 : 2), K); }); }
    g.restore(); [[X0 - 4, Y0 - 4, 4, Y1 - Y0 + 5], [X1, Y0 - 4, 4, Y1 - Y0 + 5]].forEach(function(q){ A.ob(q[0], q[1], q[2], q[3], "#f6ead2"); }); A.ob(X0 - 8, 5, X1 - X0 + 16, 8, "#6e4630"); A.box(X0 - 8, 5, X1 - X0 + 16, 2, "#a87650"); A.horseshoe(66, 9);
    A.sunflower(7, 117); A.sunflower(125, 117); chick(S, t > OPEN && t < SHUT ? "cheer" : now ? "happy" : "rest", 40, 115); S.cr("shiba", t > OPEN && t < SHUT ? "happy" : "rest", 92, 115, {flip: true, fx: false}); };
})()};

/* ---------- Surprise me: a big "?" on the board, and everybody waits to see what comes (owner, 25 Dec: the ? belongs on the screen, so it never shows a game) ---------- */
GAMES.any = {name: ["SURPRISE", "ME!"], line: ["A little of everything.", "What comes next?"], still: 0, scene: (function(){
  var X = 18, Y = 10, BW = 96, BH = 62, COL = [["#ffd65c", "#ecaa3e"], ["#8fc4e8", "#5a8fc0"], ["#f6968c", "#d56a6a"], ["#a3d38a", "#6fae5c"]], STEP = 2.4;
  return function(S){ var A = S.A, P = S.P, k = S.rm ? 0 : Math.floor(S.t / STEP), u = S.rm ? 1.2 : S.t % STEP, c = COL[k % 4], was = COL[(k + 3) % 4], i, w = Math.round(BW * ease(u / .45)), hop = u < .7 && !S.rm ? Math.round(Math.sin(clamp(u / .7) * Math.PI) * 6) : 0, yay = !S.rm && u < 1.3 ? "happy" : "rest";
    A.box(0, 0, S.W, 60, "#a6daf3"); P.cloud(-6 + (S.rm ? 0 : S.t * 2 % 150), 8); P.hill(-14, 66, 90, 20, "#9ad080"); P.hill(60, 66, 100, 16, "#86c072"); P.lawn(S, 62); A.use(S.g);
    [X + 14, X + BW - 18].forEach(function(x){ A.ob(x, Y + 40, 4, 48, "#8c5c3e"); }); A.ob(X - 5, Y - 5, BW + 10, BH + 10, "#c08a5c"); A.box(X - 5, Y - 5, BW + 10, 2, "#dcae7c"); A.box(X - 1, Y - 1, BW + 2, BH + 2, K); A.box(X, Y, BW, BH, was[0]); A.box(X, Y, S.rm ? BW : w, BH, c[0]);
    for (i = 0; i < 18; i++){ var x = 5 + (i * 41) % 86, y = 5 + (i * 23) % 52; if (x < 28 || x > 64) A.box(X + x, Y + y + (S.rm ? 0 : Math.round(Math.sin(S.t * 2 + i))), 3, 3, (S.rm || x < w ? c : was)[1]); }
    txt(S, "?", X + BW / 2 + 1, Y + 12 - hop, (S.rm || w > 55 ? c : was)[1], 6); txt(S, "?", X + BW / 2 - 1, Y + 10 - hop, K, 6);
    [["collie", 19, 0], ["owl", 46, 0], ["otter", 93, 1], ["cat0", 116, 1]].forEach(function(q, j){ S.cr(q[0], yay, q[1], 114 - (j === 1 || j === 2 ? 2 : 0), {fx: false, flip: !!q[2], phase: j * .7}); }); chick(S, yay === "happy" ? "cheer" : "happy", 69, 117); };
})()};

/* ================= the seven language games (arcade/langgames.js draws the places) ================= */
/* MAKE[game](words) = the same picture with other words (the English games, langen.js) */
var MAKE = {};
function D(){ return root.LangGames.DRAW; }
function plate(S, s, x, y, w){ S.A.ob(x - w / 2, y - 7, w, 14, "#c98f5c"); S.A.box(x - w / 2 + 1, y - 6, w - 2, 12, "#2b1a12"); S.jp(s, x, y, 10, "#ffe9b0"); }
function board(S, s, x, y, w, h, c, px, ink){ S.A.ob(x - w / 2, y - h / 2, w, h, c || "#fff6e0"); S.A.box(x - w / 2, y + h / 2 - 2, w, 2, "rgba(59,36,25,.18)"); S.jp(s, x, y, px || 11, ink || K); }
MAKE.rain = function(N, N2){
  var RO = N || [["ra", 0], ["ne", 3], ["ki", 1], ["mo", 2]], KA = N2 || [["ら", "る", "り", "ろ"], ["わ", "れ", "ぬ", "ね"], ["さ", "き", "ち", "け"], ["し", "ま", "も", "ほ"]], STEP = 2.6;
  return function(S){ var A = S.A, k = Math.floor(S.t / STEP) % 4, u = S.t % STEP, ok = RO[k][1], from = RO[(k + 3) % 4][1], X = function(i){ return 17 + i * 32.6; }, got = u > 1.75, i, x = lerp(X(from), X(ok), (u - .9) / .5); D().rainBg(S, A, S.P, S.W, S.H, 84); A.use(S.g); D().streaks(S, A, S.W, 96, 16);
    S.cr("frog", got ? "happy" : "rest", 118, 102, {flip: true, fx: false}); D().umbrella(A, 118, 78);
    for (i = 0; i < 4; i++){ var y = 32 + u * 13 + (i * 37 % 4) * 3; if (u > 1.4 && i !== ok) continue; if (i === ok && u > 1.4) y = Math.min(88, y + (u - 1.4) * 150); if (i === ok && u > 2.3) continue; D().dropArt(A, X(i), y, i === ok && got ? ["#c8f0b0", "#f4fff0", "#86c072"] : D().BLUE, .86); S.jp(KA[k][i], X(i), y + 1, N ? 9 : 13, "#123a5c"); }
    plate(S, RO[k][0], 66, 12, N ? 48 : 34); chick(S, got ? "cheer" : u > .9 && u < 1.4 ? "walk" : "rest", x, 114); }; };
GAMES.rain = {name: ["KANA", "RAIN"], line: ["Catch the drop", "with the right kana!"], still: 1.3, scene: MAKE.rain()};
MAKE.sprint = function(N, N2){
  var WD = N || [["ねこ", ["dog", "cat", "bird"], 1], ["みず", ["water", "tea", "rice"], 0], ["やま", ["river", "sea", "mountain"], 2], ["本", ["book", "tree", "rest"], 0]], STEP = 2.8;
  return function(S){ var A = S.A, k = Math.floor(S.t / STEP) % 4, u = S.t % STEP, w = WD[k], y0 = WD[(k + 3) % 4][2], i, x, top = 42, lh = 26, go = u > 1.2; A.box(0, 0, S.W, 30, "#a6daf3"); S.P.hill(-10, 26, 70, 11, "#9ad080"); S.P.hill(60, 26, 90, 9, "#86c072"); A.box(0, 22, S.W, 8, "#dcc188"); A.box(0, 30, S.W, S.H, "#7fae66");
    A.box(122, 4, 2, 20, K); for (i = 0; i < 6; i++) A.box(124 + i % 3 * 2, 4 + (i >> 1) * 3, 2, 3, i % 2 ? K : "#fffcf0"); S.cr("stoat", "move", 52 + Math.sin(S.t * .9) * 10, 27, {fx: false}); S.P.chick(S, "walk", 78 + Math.sin(S.t * .7 + 1) * 14, 28, {dir: "right"}); A.use(S.g);
    for (i = 0; i < 3; i++){ A.box(0, top + i * lh + 1, S.W, lh - 3, i % 2 ? "#d8ba84" : "#dcc188"); for (x = 0; x < 6; x++) A.box(((x * 29 + i * 13 - S.t * (go ? 120 : 40)) % 146 + 146) % 146 - 8, top + i * lh + 5 + x * 7 % 14, 6, 1, "#c0a068"); board(S, w[1][i], 84, top + i * lh + 12, 74, 17, go && i === w[2] ? "#c8e6b0" : "#fff6e0", N ? 8.5 : 9); }
    plate(S, w[0], 66, 34, 40); chick(S, "walk", go && u > 1.6 ? 18 + (u - 1.6) * 150 : 18, lerp(top + y0 * lh + 21, top + w[2] * lh + 21, (u - .8) / .4), {dir: "right"}); }; };
GAMES.sprint = {name: ["WORD", "SPRINT"], line: ["Run down the path with", "the right meaning!"], still: 1.1, scene: MAKE.sprint()};
GAMES.match = {name: ["KANJI", "MATCH"], line: ["One kanji is real.", "The rest are Poko!"], still: 1.2, scene: (function(){
  var Q = [["もつ", ["待", "持", "特", "時"], 1], ["うみ", ["毎", "梅", "海", "悔"], 2], ["ひと", ["人", "入", "八", "大"], 0], ["とり", ["馬", "島", "黒", "鳥"], 3]], STEP = 3.2;
  return function(S){ var A = S.A, k = Math.floor(S.t / STEP) % 4, u = S.t % STEP, q = Q[k], i, x, y, got = u > 1.7, tx = q[2] % 2 ? 98 : 34, ty = 46 + (q[2] >> 1) * 38; S.P.lawn(S); for (i = 0; i < 5; i++) S.P.tree(i * 31 - 12, -10 + i % 2 * 4); A.use(S.g); for (i = 0; i < 12; i++) A.leaf((i * 47) % 130, 34 + (i * 29) % 80, i % 2);
    for (i = 0; i < 4; i++){ x = i % 2 ? 98 : 34; y = 46 + (i >> 1) * 38; if (got && i !== q[2]){ if (i === (q[2] + 1) % 4 && u > 1.85) S.cr("tanuki", "oops", x, y + 12, {fx: false}); A.use(S.g); A.puff(x, y, (u - 1.7) / .6); } else { S.CP.shadow(x, y + 16, 15, 2); A.use(S.g); board(S, q[1][i], x, y, 32, 28, got ? "#c8e6b0" : "#fff6e0", 21); } }
    plate(S, q[0], 66, 12, 40); chick(S, got ? "cheer" : u > .9 ? "walk" : "rest", lerp(66, tx + (tx < 66 ? 24 : -24), (u - .9) / .6), lerp(116, ty + 14, (u - .9) / .6)); }; })()};
MAKE.build = function(N, N2){
  var T = N || [["ねこが", 26], ["ミルクを", 67], ["のむ。", 108]], FROM = [[92, 82], [26, 90], [58, 74]], STEP = 1.15, OUT = 4.4, LOOP = 8.2;
  return function(S){ var A = S.A, t = S.t % LOOP, i, L = [], bx = 20, by = 30; D().nightBg(S, A, S.P, S.W, S.H, 92); A.use(S.g); for (i = 0; i < S.W; i += 2) A.box(i, 20 + Math.sin(i / S.W * Math.PI) * 7, 2, 1, "#c98f5c"); A.box(1, 14, 3, 80, "#6e4630"); A.box(128, 14, 3, 80, "#6e4630");
    T.forEach(function(q, i){ var a = .5 + i * STEP, v = ease((t - a) / .7), on = t > OUT + i * .25 && t < LOOP - .5, x = lerp(FROM[i][0], q[1], v), y = lerp(FROM[i][1], 40, v), w = N ? q[0].length * 5 + 9 : q[0].length * 9 + 5; if (t > LOOP - .5){ v = ease((t - LOOP + .5) / .5); x = lerp(q[1], FROM[i][0], v); y = lerp(40, FROM[i][1], v); } if (v > .95 && t < LOOP - .5) A.box(x, 28, 1, 6, "#c98f5c"); q.d = [x, y, w, on]; if (on) L.push([x, y, 26]); if (t > a && t < a + .75){ bx = x; by = y - 9; } });
    L.push([66, 104, 34]); A.light(S, .3, L); A.use(S.g); T.forEach(function(q){ var d = q.d; board(S, q[0], d[0], d[1], d[2], 15, d[3] ? "#ffe08a" : d[1] < 50 ? "#7b80a8" : "#fff6e0", 9); }); S.cr("momonga", t > OUT ? "happy" : "rest", bx + 2, by, {fx: false, shadow: false}); chick(S, t > OUT ? "cheer" : "rest", 66, 114); S.cr("owl", "rest", 112, 114, {fx: false}); }; };
GAMES.build = {name: ["SENTENCE", "BUILDER"], line: ["Hang the words in order", "and light the lanterns!"], still: 5.2, scene: MAKE.build()};
MAKE.listen = function(N, N2){
  var A3 = N || [["はい、どうぞ。", "はい、そうです。"], ["またあした。", "またあとで。"], ["おはよう！", "ありがとう！"]], STEP = 4;
  return function(S){ var A = S.A, k = Math.floor(S.t / STEP) % 3, u = S.t % STEP, on = u < 1.9, ok = k % 2, i; D().barnBg(S, A, S.P, S.W, S.H, 62); A.use(S.g); D().radio(S, A, 66, 22, on); S.cr("hen", on ? "rest" : "happy", 16, 68, {fx: false}); chick(S, on ? "happy" : "cheer", 116, 69); for (i = 0; i < 2; i++) board(S, A3[k][i], 66, 82 + i * 20, 92, 15, !on && i === ok ? "#c8e6b0" : "#fff6e0", 9); S.cr("cat0", "rest", 14, 117, {fx: false}); S.cr("baby0", "rest", 122, 117, {fx: false}); }; };
GAMES.listen = {name: ["LISTENING", "BOOTH"], line: ["Listen to the radio,", "find what it said!"], still: 1, scene: MAKE.listen()};
MAKE.echo = function(N, dog){
  var W = N || ["おーい！", "げんき？", "やっほー！"], STEP = 4.4;
  return function(S){ var A = S.A, k = Math.floor(S.t / STEP) % 3, u = S.t % STEP, a = u < 1.8, i, q; D().valley(S, A, S.P, S.W, S.H, 88); A.use(S.g); S.cr(dog || "shiba", a ? "happy" : "rest", 108, 110, {flip: true, fx: false}); chick(S, a ? "rest" : u < 3.4 ? "happy" : "cheer", 22, 111);
    for (i = 0; i < 3; i++){ var v = S.rm ? .25 + i * .28 : (u * .9 + i / 3) % 1, x = a ? 92 - v * 52 : 36 + v * 52, h = 5 + v * 10; S.g.globalAlpha = 1 - v * .7; for (q = -h; q <= h; q += 2) A.box(x + (a ? -1 : 1) * Math.sqrt(1 - q * q / (h * h + 1)) * 5, 100 + q, 2, 2, a ? "#fff" : "#ffd65c"); S.g.globalAlpha = 1; } board(S, W[k], a ? 92 : 42, 40, 62, 18, a ? "#fff6e0" : "#ffe9a8", 11); A.box(a ? 98 : 34, 50, 4, 4, a ? "#fff6e0" : "#ffe9a8"); }; };
GAMES.echo = {name: ["ECHO", "BOOTH"], line: ["Listen, then call it", "across the valley!"], still: .8, scene: MAKE.echo()};
MAKE.beat = function(N, N2){
  var W = N || [["ねこ", "cat0"], ["いぬ", "corgi"], ["とり", "shimaenaga"], ["くま", "bear"]];
  return function(S){ var A = S.A, b = Math.floor(S.t * 2.2) % 6, lit = b < 4 ? b : -1, i; D().stageBg(S, A, S.P, S.W, S.H, 78); A.use(S.g); for (i = 0; i < 4; i++){ var x = 18 + i * 32, on = i <= lit; A.ob(x - 14, 12, 28, 46, on ? "#ffd65c" : "#f3e4c4"); S.g.save(); S.g.beginPath(); S.g.rect(x - 14, 12, 28, 32); S.g.clip(); S.cr(W[i][1], "rest", x, 42, {f: 0, shadow: false, fx: false}); S.g.restore(); A.use(S.g); S.jp(W[i][0], x, 51, 9, K); } S.cr2 = S.cr; D().band(S, A, S.W, 102, lit); chick(S, "happy", 66, 119); }; };
GAMES.beat = {name: ["BEAT", "CHALLENGE"], line: ["Say each word", "right on the beat!"], still: 1.55, scene: MAKE.beat()};

/* ---------- Practice and Flashcards: their living scenes (lesson-scenes.js), playing by themselves; under them the answers, or the cards ---------- */
function live(name, d, play){ var ctl = null, box, last = 0, k = 0; return function(S){ if (!ctl){ box = document.createElement("div"); box.style.cssText = "position:absolute;left:-9999px;top:0;width:276px;height:168px;overflow:hidden"; box.setAttribute("aria-hidden", "true"); document.body.appendChild(box); ctl = root.LessonScenes.mount(box, name, d()); play(ctl, 0); k = 1; last = S.t; }
    if (S.t - last > 1.5){ last = S.t; if (play(ctl, k++) === false){ ctl.stop(); box.remove(); ctl = null; } } if (ctl){ var c = box.querySelector("canvas"); if (c && c.width) S.g.drawImage(c, Math.round((c.width - 132) / 2), 0, 132, 84, 0, 0, 132, 84); S.CP.use(S.g); S.P.use(S.g, S.CP); S.A.use(S.g); } }; }
GAMES.practice = {name: ["PRACTICE", "GARDEN"], line: ["Every right answer", "makes a flower bloom!"], still: 0, scene: (function(){
  var sc = live("practice", function(){ return {n: 6}; }, function(c, k){ if (k > 12) return false; var i = k >> 1; if (i > 5) c.tell("end", {won: true, clean: true}); else if (k % 2) c.tell("right", {streak: i + 1, pts: 1, i: i, n: 6}); else c.tell("question", {i: i, n: 6}); });
  return function(S){ sc(S); var A = S.A, on = Math.floor(S.t / 1.5) % 2, k = Math.floor(S.t / 3) % 3, i; A.box(0, 84, S.W, 36, "#5a3826"); A.box(0, 84, S.W, 1, K); for (i = 0; i < 3; i++) board(S, ["A", "B", "C"][i], 24 + i * 42, 102, 36, 20, on && i === k ? "#fffcf0" : ["#ffe08a", "#a8d6f2", "#f9b8ac"][i], 12); }; })()};
GAMES.today = {name: ["TODAY’S", "CHALLENGE"], line: ["Ten new questions", "every day!"], still: 0, scene: (function(){
  var sc = live("today", function(){ return {n: 10}; }, function(c, k){ if (k > 22) return false; var i = k >> 1; if (i > 9) c.tell("end", {won: true, clean: true}); else if (k % 2) c.tell("right", {streak: i + 1, pts: 100 + 25 * Math.min(i, 8), i: i, n: 10}); else c.tell("question", {i: i, n: 10}); });
  return function(S){ sc(S); var A = S.A, k = Math.floor(S.t / 2) % 4, on = Math.floor(S.t) % 2, C = ["#ffe08a", "#a8d6f2", "#f9b8ac", "#bfe2a4"], i; A.box(0, 84, S.W, 36, "#6b4730"); A.box(0, 84, S.W, 1, K); for (i = 0; i < 4; i++) board(S, "ABCD"[i], 20 + i * 31, 102, 26, 20, on && i === k ? "#fffcf0" : C[i], 12); }; })()};
GAMES.cards = {name: ["FLASH", "CARDS"], line: ["The rabbits bring your", "cards when it’s time!"], still: 0, scene: (function(){
  var sc = live("cards", function(){ return {n: 6, due: 4}; }, function(c, k){ if (k > 18) return false; var i = Math.floor(k / 3); if (i > 5) c.tell("end", {won: true, clean: true}); else if (k % 3 === 0) c.tell("show", {i: i, n: 6}); else if (k % 3 === 1) c.tell("reveal", {i: i}); else c.tell("rate", {r: 1 + i % 2, i: i, n: 6}); });
  var L = [["ねこ", "cat", "#fff1bd", "#d9982e"], ["hello", "やあ", "#d8edfa", "#4f93bd"], ["7 × 8", "56", "#ffdcd8", "#cf6a5c"]];
  return function(S){ sc(S); var A = S.A, i; A.box(0, 84, S.W, 36, "#7a4e34"); A.box(0, 84, S.W, 1, K); for (i = 0; i < S.W; i += 22) A.box(i, 85, 1, 35, "#66402a"); for (i = 0; i < 3; i++){ var u = S.rm ? 1 : (S.t / 1.5 + i * .7) % 4, w = u < .16 ? Math.abs(1 - u / .08) : 1, b = u > .08 && u < 2.1, x = 24 + i * 42, W2 = Math.max(1, Math.round(18 * w)); A.ob(x - W2, 91, W2 * 2, 22, L[i][2]); if (w > .7){ A.box(x - W2 + 2, 93, W2 * 2 - 4, 1, L[i][3]); A.box(x - W2 + 2, 110, W2 * 2 - 4, 1, L[i][3]); A.box(x - W2 + 2, 93, 1, 18, L[i][3]); A.box(x + W2 - 3, 93, 1, 18, L[i][3]); S.jp(L[i][b ? 1 : 0], x, 102, 11, K); } } }; })()};

/* ---------- how each game works: [under the start screen, more help on the pause screen] (owner, 25 Dec 2026: every game explains itself, as Kana Keys does) ---------- */
var ABOUT = {
  today: ["Ten questions from your recent lessons, and some that you got wrong. <b>Tap the answer you think is right</b>, and the chick hops up the hay bales to the golden bell.", "Answer while the SPEED bar is still there for 50 extra points. Right answers in a row are worth more and more. The set is the same all day, so you can come back and beat your score. The first game each day is free, and after that a game costs 1 token."],
  practice: ["Questions from the lessons you choose, in the garden. <b>Tap the answer you think is right</b>, then read why. In Normal, every right answer makes a flower bloom.", "Three eggs has 20 questions, and every mistake costs an egg. Endless goes on until your eggs are gone. After the game, you can save the questions you missed as flashcards."],
  cards: ["The rabbits bring your cards as letters. <b>Think of the answer, then look at the back</b>, and say how well you knew it. Cards you know well stay away longer: 3 days, a week, a month. That’s how you remember them for a long time.", "Tap Again if you didn’t know it: it comes once more today, and again tomorrow. Everything is saved after each card, so you can stop any time."],
  chicks: ["The chicks got out! Each one carries a word. <b>Tap a chick, then tap the pen it belongs to</b>, and the dog helps you bring it home. If it was the wrong pen, the chick runs back, and you find out why.", "Take your time: the chicks never run away from you. Changed your mind? Tap the chick again to let it go, or tap another one."],
  swing: ["The animals come down the path one by one, each with a word. <b>Tap the left or the right field to swing the gate</b>, then tap the animal to send it through. After each one, you read why it was right or wrong.", "Nothing goes through until you tap the animal, so you can swing the gate as often as you like first."],
  post: ["It’s your day at the post office! <b>Read the label on the parcel, then walk to the house where it belongs.</b> Tap the place you want to walk to. If it’s the wrong house, the neighbor tells you what doesn’t fit.", "On a computer, the arrow keys work too. After two wrong houses, the right one gets a star."],
  cave: ["It’s dark in there, and every word has a partner. <b>Walk around with your light, tap a word, then tap its partner.</b> When two belong together, they stay lit.", "The light goes where you tap. You can look at everything first: there’s no timer."],
  bridge: ["The river took the bridge. <b>Tap the planks in the right order</b>, from the first step to the last, and the bridge grows until everybody can cross. A wrong plank falls in the water, and you can try again.", "Not sure? Read all the planks first, then look for the one that has to come before the others."],
  train: ["The wagons are mixed up! <b>Drag them into the right order, with the first one at the top.</b> Then pull the whistle to test your train. If a wagon is in the wrong place, the train shows you which one comes first.", "You can also tap a wagon, then tap the wagon whose place it should take."],
  paws: ["Something is wrong on some of these signs. <b>Tap a sign to sniff at it.</b> The game tells you how many you have to find, and explains each one.", "Read each sign slowly. The mistake is often just one word or one number."],
  scale: ["Work out the answer, then <b>load the scale until it shows your number</b>. Tap “That’s it!” to ring the bell and check it. If it isn’t right, you learn if it’s too much or too little.", "The plus buttons load the scale, and the minus buttons take things off again."],
  gate: ["The gate only opens for the right answer. <b>Tap the letters or numbers to spell it</b>, then open the gate. When you’re stuck, you get hints: first an idea, then the start of the answer.", "You can erase and try as often as you like."],
  any: ["Every round is a different game: chicks, parcels, planks, trains and more. <b>You never know what comes next</b>, but each game tells you what to do when it starts.", ""],
  rain: ["A sound hangs on the sign, and four drops fall. <b>Tap the drop with the right kana</b>, and the chick runs to catch it. Every kana you get right in a row makes the rain faster and wilder. A mistake calms it down a little.", "In Normal, the drops wait above the grass until you choose. In Time Attack and Endless, a drop that lands is a miss. The number keys 1 to 4 work, too."],
  sprint: ["A Japanese word hangs on the sign, and there are four paths. <b>Run down the one with the right meaning</b> and try to beat Dash the stoat!", "Words you miss go to the Kanji Lab, so you can learn them later. The number keys 1 to 4 work, too."],
  match: ["You see a reading, and four cards. <b>Tap the kanji that has this reading.</b> The other three are Poko the tanuki, who loves to turn into kanji that look almost the same.", "Look at the small parts of each kanji: that’s where Poko’s copies are different. Kanji you miss go to the Kanji Lab."],
  build: ["The words of a sentence fell off the string. <b>Tap them in the right order</b> to hang them up again, and the lanterns light up. When the sentence is right, everything shines!", "Tap a word on the string to take it down again. You get two tries for each sentence. Some sentences have more than one right order, and the game knows them."],
  listen: ["The old radio reads a line out loud. <b>Listen, then tap the line you heard.</b> You can hear it again as often as you like, or slowly.", "You get the most points if you know it after the first time. Read the four lines first, then you know what to listen for."],
  echo: ["Kinako the shiba calls a line across the valley. <b>Listen, then say it back as clearly as you can.</b> The echo shows how close you were.", "Your recordings stay on your device. If the microphone doesn’t work, you can say the line and mark it yourself."],
  beat: ["Cocoa’s barn band plays, and eight pictures hang on the stage. <b>When a card lights up, say its word out loud, right on the beat.</b> There’s no score here, only your mouth and the music.", "Too fast? Choose a slower speed before you start. With Recall it, the Japanese is hidden, and you say it from memory. You can also make your own word sets."]
};
/* the switches: retro screen lines for all; English and readings where a game shows them before the answer. [id, name, small text, on?, set] */
function switches(L){ var X = {en: ["English meanings", {beat: "The English word on each card.", build: "Off: you see the sentence’s meaning after your answer.", match: "Off: only the reading helps you.", echo: "The meaning under the line."}, "en", R.en], furi: ["Readings over kanji", {}, "furi", R.furi], crt: ["Retro screen lines", {}, "crt", R.crt]}; return (L || []).concat("crt").map(function(q){ var k = q.split(":"), x = X[k[0]]; return [x[0], k[0] === "crt" ? "Adds thin lines, like an old TV." : k[0] === "furi" ? "The small kana (furigana)." : x[1][k[1]] || "", x[3], function(on){ R.set(x[2], on); }, k[0]]; }); }
/* for Adventure.play({pause: …, lines: …}) */
function pausing(sw){ return {home: "index.html", html: function(st){ var a = ABOUT[st.kind]; if (!a) return ""; return "<p>" + a[0] + "</p>" + (a[1] ? "<p>" + a[1] + "</p>" : ""); }, sw: function(){ return switches(sw()); }}; }

/* ---------- the screen ---------- */
function mount(kind, title, o){
  var GM = GAMES[kind], AFX = root.ArcadeFX, CP = root.ChickPix, rm = R.reduced(), app = document.createElement("main"), cv, scr, live, screen, card, g, HS = 1, t = 0, pic, S, loop;
  document.documentElement.classList.add("ls"); document.title = title + " · Arcade · IT CHICK Academy"; R.bindSettings();
  ICA.topbar(title); if (ICA.applySettings) ICA.applySettings();
  /* the game's own tune (shared/advmusic.js), from the first tap on this screen */
  var MU = root.AdvMusic; function tune(){ if (MU) MU.play(MU.home(kind), "map"); }
  function mus(){ var on = AFX.musicOn(); return '<button class="iconbtn' + (on ? "" : " off") + '" id="mus" aria-pressed="' + on + '" aria-label="Music" title="Music ' + (on ? "on" : "off") + '"><span aria-hidden="true">♪</span></button>'; }
  function snd(){ var on = AFX.soundOn(); return '<button class="iconbtn" id="snd" aria-pressed="' + on + '" aria-label="Sound effects" title="Sound ' + (on ? "on" : "off") + '"><span aria-hidden="true">' + (on ? "🔊" : "🔇") + "</span></button>" + (MU ? mus() : ""); }
  app.className = "wrap rg lsw"; app.id = "app";
  app.innerHTML = '<h1 class="sr-only">' + title + '</h1><div class="rg-bar"><a class="btn small bk" href="index.html" id="back"><span aria-hidden="true">‹ </span>Arcade</a><span class="gt' + (title.length > 11 ? " lt" : "") + '" aria-hidden="true">' + title.toUpperCase() + '</span><span id="sndw" style="display:contents">' + snd() + "</span></div>" +
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr" style="cursor:default"><canvas id="cv" role="img" aria-label="' + title + ". " + GM.line.join(" ") + '"></canvas></div></div><p class="sr-only" id="res" role="status"></p>';
  document.getElementById("lg").insertAdjacentElement("beforebegin", app);
  cv = app.querySelector("#cv"); scr = app.querySelector("#scr"); live = app.querySelector("#res");
  pic = document.createElement("canvas"); pic.width = PW; pic.height = PH;
  S = {W: PW, H: PH, t: GM.still || 0, rm: rm, g: pic.getContext("2d"), CP: CP, CR: root.Critters, P: root.LessonScenes.P, A: root.AdvArt, v: {}};
  S.cr = function(n, m, x, y, q){ S.P.critter(S, n, m, x, y, q); CP.use(S.g); S.A.use(S.g); };
  S.g.imageSmoothingEnabled = false; CP.use(S.g); CP.sprites();
  /* real letters (Japanese, English words) in a scene: kept in a list and written over the picture in the screen's own pixels, so they stay sharp */
  S.jp = function(s, x, y, px, c){ T.push([s, x, y, px, c]); }; var T = [];
  function paint(){ T.length = 0; CP.use(S.g); S.P.use(S.g, CP); S.A.use(S.g); GM.scene(S); }
  function letters(){ g.save(); g.beginPath(); g.rect(PX, PY, PW, PH); g.clip(); g.textAlign = "center"; g.textBaseline = "middle"; T.forEach(function(q){ g.font = "700 " + q[3] + "px 'Comic Relief','Hiragino Sans','Noto Sans JP','Noto Sans CJK JP',sans-serif"; g.fillStyle = q[4]; g.fillText(q[0], PX + q[1], PY + q[2] + .5); }); g.restore(); }
  /* the visible canvas has the screen's own pixels: HS of them for each of the 160 x 240 */
  function hi(){ var dpr = root.devicePixelRatio || 1, w = Math.max(W, Math.round((parseFloat(cv.style.width) || W) * dpr)), h = Math.round(w * H / W); if (cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; } HS = w / W; g = cv.getContext("2d"); g.setTransform(HS, 0, 0, HS, 0, 0); g.imageSmoothingEnabled = false; }
  function mid(s, y, c, sc){ R.text(g, s, W / 2, y, c, {align: "center", scale: sc || 1, shadow: sc ? R.PAL.ink : null}); }
  function draw(){ if (!g) return; var C = R.PAL, x, y, res = o.result(), bad = o.trouble(), L;
    g.fillStyle = C.night; g.fillRect(0, 0, W, H); g.fillStyle = C.dot; for (y = 3; y < H; y += 9) for (x = 3 + ((y / 9) % 2) * 5; x < W; x += 10) g.fillRect(x, y, 1, 1);
    mid(GM.name[0], 13, C.cream, 3); mid(GM.name[1], 40, C.gold, 2);
    paint(); g.fillStyle = C.ink; g.fillRect(PX - 2, PY - 2, PW + 4, PH + 4); g.fillStyle = "#ecaa3e"; g.fillRect(PX - 1, PY - 1, PW + 2, PH + 2); g.drawImage(pic, PX, PY, PW, PH); if (T.length) letters();
    if (bad){ mid(bad[0], 203, C.pink); mid(bad[1], 215, C.cream); }
    else if (res){ mid(res.big, 196, C.gold, 2); L = res.lines || R.wrap(res.say, 100); L.forEach(function(s, i){ mid(s, 216 + i * 11, C.cream); }); }
    else { mid(GM.line[0], 203, C.cream); mid(GM.line[1], 215, C.cream); }
  }
  screen = R.Screen(cv, W, H, {box: scr, onFit: function(){ hi(); draw(); }, maxH: function(){ return Math.max(320, root.innerHeight - (app.querySelector("#cab").getBoundingClientRect().top + root.scrollY) - 28); }});
  screen.present = function(){}; hi();
  card = R.StartCard(scr, cv, o.card);
  /* under the screen: the same choices as in OPTIONS, how the game works, and the switches */
  var crt = document.createElement("div"), set = document.createElement("section"), kind2 = o.about || kind; crt.className = "crt"; crt.setAttribute("aria-hidden", "true"); scr.appendChild(crt); set.className = "rg-panel ls-set"; set.setAttribute("aria-label", "Settings and how to play"); app.appendChild(set);
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[c]; }); }
  function panel(){ var gs = o.card.groups() || [], h = "", sw = switches(o.sw ? o.sw() : []), hint = o.card.hint ? o.card.hint() : ""; set._g = gs; set._s = sw;
    gs.forEach(function(gr, i){ h += '<div><h2 id="lsp-' + i + '">' + esc(gr.label) + "</h2>" + (gr.select ? '<select data-g="' + i + '" aria-labelledby="lsp-' + i + '">' + gr.opts.map(function(x){ return '<option value="' + esc(x[0]) + '"' + (x[0] === gr.cur ? " selected" : "") + ">" + esc(x[1]) + "</option>"; }).join("") + "</select>" : '<div class="segs" role="group" aria-labelledby="lsp-' + i + '">' + gr.opts.map(function(x){ return '<button type="button" data-g="' + i + '" data-v="' + esc(x[0]) + '" aria-pressed="' + (x[0] === gr.cur) + '">' + esc(x[1]) + "</button>"; }).join("") + "</div>") + "</div>"; });
    h += (hint ? '<p class="rg-hint" aria-live="polite">' + esc(hint) + "</p>" : "") + '<p class="intro">' + ABOUT[kind2][0] + "</p>" + (ABOUT[kind2][1] ? '<p class="rg-keys">' + ABOUT[kind2][1] + "</p>" : "") + '<div class="rg-opts">' + sw.map(function(w, i){ return '<label><input type="checkbox" data-w="' + i + '"' + (w[2]() ? " checked" : "") + "><span>" + w[0] + (w[1] ? '<span class="rg-sub">' + w[1] + "</span>" : "") + "</span></label>"; }).join("") + "</div>";
    if (set._h === h) return; var f = document.activeElement, q = f && set.contains(f) ? f.dataset.v != null ? '[data-g="' + f.dataset.g + '"][data-v="' + f.dataset.v + '"]' : f.dataset.w != null ? '[data-w="' + f.dataset.w + '"]' : f.classList.contains("rg-drop") ? "#" + f.id : "" : "", n = q && f._n != null ? f._n : -1;
    if (f && f.classList && f.classList.contains("rg-drop") && set.contains(f)) n = [].indexOf.call(set.querySelectorAll(".rg-drop"), f); set._h = h; set.innerHTML = h; R.dropify(set); if (n > -1) f = set.querySelectorAll(".rg-drop")[n]; else f = q ? set.querySelector(q) : null; if (f) f.focus({preventScroll: true}); }
  set.addEventListener("click", function(e){ var b = e.target.closest(".segs button"); if (!b) return; R.sfx("tick"); set._g[+b.dataset.g].set(b.dataset.v); card.refresh(); panel(); });
  set.addEventListener("change", function(e){ var t = e.target; if (t.dataset.w != null){ set._s[+t.dataset.w][3](t.checked); set._h = ""; lines(); panel(); } else if (t.tagName === "SELECT"){ set._g[+t.dataset.g].set(t.value); card.refresh(); panel(); } });
  function lines(){ scr.classList.toggle("crt-on", R.crt()); var a = cv.getBoundingClientRect(), b = scr.getBoundingClientRect(); crt.style.left = a.left - b.left + "px"; crt.style.top = a.top - b.top + "px"; crt.style.width = a.width + "px"; crt.style.height = a.height + "px"; }
  loop = R.Loop(function(dt){ if (!rm) S.t += dt; }, function(){ if (document.querySelector(".adv")) return; draw(); card.frame(true); if (++fr % 20 === 1) lines(); }); var fr = 0; loop.start();
  document.addEventListener("visibilitychange", function(){ if (document.hidden) loop.stop(); else loop.start(); });
  if (MU) MU.bind();
  function sounds(id){ app.querySelector("#sndw").innerHTML = snd(); if (id) app.querySelector(id).focus(); if (MU) MU.sync(); }
  app.addEventListener("click", function(e){ if (e.target.closest("#snd")){ R.setSound(!AFX.soundOn()); sounds("#snd"); R.sfx("tick"); } else if (e.target.closest("#mus")){ R.setMusic(!AFX.musicOn()); sounds("#mus"); } if (!e.target.closest("#go, a")) tune(); });
  scr.addEventListener("click", function(e){ if (!e.target.closest("#go")) tune(); }, true);   /* the menu keeps its taps to itself, so this listens first */
  ICA.onSettings = function(k){ if (k === "sound" || k === "vol"){ sounds(); if (AFX.applyVolume) AFX.applyVolume(); } };
  return {panel: set, refresh: function(){ card.refresh(); panel(); lines(); if (!o.result()) live.textContent = ""; }, options: function(){ card.open(); }, focus: function(){ card.focus(); tune(); },
    result: function(r){ live.textContent = (r.big ? r.big + " " : r.first ? "Perfect! " : "Well done! ") + r.say + (r.tickets ? " " + r.tickets + "." : ""); card.refresh(); panel(); lines(); root.scrollTo(0, 0); tune(); },
    _t: function(v){ S.t = v; draw(); }};
}
root.LessonStart = {GAMES: GAMES, MAKE: MAKE, ABOUT: ABOUT, pausing: pausing, has: function(k){ return !!GAMES[k]; }, mount: function(){ return (root.LessonStart.ui = mount.apply(null, arguments)); }, ui: null};
})(window);
