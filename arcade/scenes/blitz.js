/* Blitz: an apple orchard before sunset. A right answer: an apple falls and the chick dashes under it with the basket; the pile grows (after ten apples they turn to gold one by one).
   A streak: golden apples, and extra ones that land on the hedgehog's back; it carries them to the basket. A wrong answer: an apple rolls away in the grass, or only a leaf falls.
   The sun is the clock: v.p goes from 0 (afternoon) to 1 (dusk), with the time left in Time Attack and with the questions in the normal game.
   Answers can come every half second, so nothing waits for anything else: every apple knows its own time and always ends in the basket, wherever that is by then. */
(function(L){
"use strict";
var P = L.P, K = P.K, GY = 50, TB = 61, BASE = 79, TOP = 61, FULL = 10, FALL = .42;
/* the sky and the land at three moments: afternoon, golden hour, dusk */
var SKY = [["#7cc4ea", "#97d2ef", "#b3dff3", "#cfeaf5", "#e6f3ec"], ["#8d7bb5", "#c78fae", "#f0a58c", "#f9c48a", "#fde0a4"], ["#39396f", "#5a4a86", "#8a5c93", "#c07590", "#e79a80"]];
var LAND = {far: ["#8fb8a0", "#b98a86", "#6a5580"], near: ["#7fa98a", "#a88a72", "#574a70"], grass: ["#7fae54", "#7f9a4c", "#64824e"], edge: ["#a5cc74", "#a3b566", "#7f9a58"], tip: ["#bfe08c", "#c3cc82", "#7f9660"], dot: ["#6b9a46", "#6b8544", "#475f42"], sun: ["#fff3b0", "#ffe07a", "#ff9d5c"], halo: ["#fdf8d8", "#fff1b8", "#f7b27a"]};
var SPOTS = [[-14, -34], [-4, -45], [13, -38], [6, -31], [-6, -28]];   /* the apples of a tree, from the foot of its trunk */
var RED = {G: "#5e9e58", R: "#e0503a", r: "#b83a2c", H: "#ffb8a0"}, GOLD = {G: "#5e9e58", R: "#ffcb45", r: "#d99a2c", H: "#fffcf0"};
var APPLE = ["....KG..", ".KKKKKK.", "KRHRRRRK", "KHRRRRRK", "KRRRRRrK", "KRRRRrrK", ".KRRrrK.", "..KKKK.."], TURN = ["........", ".KKKKKK.", "KrrRRRRK", "KrRRRRRK", "KRRRRHRK", "KRRRRRHK", "GKRRRRK.", ".KKKKK.."];

function mix(a, b, k){ var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), o = 0; [16, 8, 0].forEach(function(s){ var x = A >> s & 255, y = B >> s & 255; o |= Math.round(x + (y - x) * k) << s; }); return "#" + (o + 0x1000000).toString(16).slice(1); }
function at(q, p){ return p < .7 ? mix(q[0], q[1], p / .7) : mix(q[1], q[2], (p - .7) / .3); }
function clamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
function apple(x, y, gold, turned){ P.art(turned ? TURN : APPLE, x - 4, y - 5, gold ? GOLD : RED); }

/* the width that can be seen: on very narrow phones the stage (150 at least) is wider than its frame and the right side is cut off */
function seen(S){ var c = S.g.canvas, w = c.parentNode && c.parentNode.clientWidth, z = parseFloat(c.style.width) / S.W; return w && z ? Math.min(S.W, Math.floor(w / z)) : S.W; }
/* places, all from the width: two trees, the hedgehog's home, and how far the middle of the basket may go */
function trees(S){ return [Math.round(seen(S) * .24), Math.round(seen(S) * .61)]; }
function home(S){ return Math.min(seen(S) - 17, trees(S)[1] + 42); }
function spotX(S, s){ return trees(S)[s[0]] + SPOTS[s[1]][0]; }
function reach(S, x){ return clamp(x, 40, home(S) - 28); }
function goal(S){ var v = S.v; return reach(S, v.spot ? spotX(S, v.spot) : seen(S) * .5); }
/* where apple i lies in the basket: rows of 4, 3, 2 and 1 */
function slot(S, i){ var r = 0, n = 4; while (i >= n && n > 1){ i -= n; n--; r++; } return [Math.round(S.v.x) + [-10, -6, -3, 0][r] + i * 7, TOP - 3 - r * 5]; }
function free(v){ if (v.pile.length < FULL) return v.pile.length; var i = v.pile.indexOf(0); return i < 0 ? FULL - 1 : i; }
function put(v, gold){ if (v.pile.length < FULL) v.pile.push(gold ? 1 : 0); else v.pile[free(v)] = 1; }
/* a ripe apple the basket can reach: near the chick when answers come fast, anywhere when there is time to run */
function pick(S, quick){ var v = S.v, best = null, top = -1; for (var t = 0; t < 2; t++) for (var i = 0; i < SPOTS.length; i++){ var x = spotX(S, [t, i]); if (Math.abs(reach(S, x) - x) > 1) continue;
    var q = v.ripe[t][i] * 3 + Math.random() + (quick ? 1 : -1) * (v.spot && v.spot[0] === t ? 1 : 0); if (q > top){ top = q; best = [t, i]; } } return best || [1, 0]; }
function leaves(S, x, y, n){ if (S.rm) return; for (var i = 0; i < n; i++) S.v.leaf.push({x: x + (Math.random() - .5) * 20, y: y + Math.random() * 6, t: -Math.random() * .1, w: Math.random() * 6, end: 57 + Math.random() * 9, c: i % 2 ? "#5e9e58" : "#86c072"}); if (S.v.leaf.length > 14) S.v.leaf.splice(0, S.v.leaf.length - 14); }

L.add("blitz", {
  endTime: 2000,
  init: function(S){ var v = S.v, d = S.demo; v.p = v.to = d ? .55 : 0; v.pile = d ? [0, 0, 1, 0, 0, 0, 0, 0] : []; v.ripe = [[1, 1, 1, 1, 1], [1, 1, 1, 1, 1]]; v.fly = []; v.leaf = []; v.roll = []; v.spot = [0, 2]; v.x = goal(S);
    v.happy = v.sad = v.bump = v.dash = v.shake = 0; v.since = 9; v.miss = 0; v.said = 0; v.done = 0; v.hog = {x: home(S), load: d ? 1 : 0, mv: 0, right: false, love: 0, hop: 0}; },
  resize: function(S){ var v = S.v; v.x = goal(S); v.hog.x = home(S); },
  on: {
    question: function(S, d){ var v = S.v; if (d.n) v.to = d.i / d.n; if (S.rm){ v.happy = v.sad = 0; v.roll = []; v.hog.load = 0; } },
    time: function(S, d){ S.v.to = 1 - clamp(d.left / (d.total || 60), 0, 1); },
    right: function(S, d){ var v = S.v, s = pick(S, v.since < 1.6), gold = d.streak % 3 === 0 || v.pile.length >= FULL, x, y; v.spot = s; v.sad = 0; v.happy = 1.1; v.since = 0;
      x = spotX(S, s); y = TB + SPOTS[s[1]][1]; v.said ^= 1; S.say(clamp(goal(S) - 25, 18, seen(S) - 18), v.said ? 47 : 27, "+" + d.pts, gold ? "#ffd65c" : "#fffcf0");
      var extra = d.streak > 3 && !gold && !v.hog.load && !v.fly.some(function(f){ return f.hog; });
      if (S.rm){ put(v, gold); if (extra) v.hog.load = 1; return; }
      v.ripe[s[0]][s[1]] = 0; v.shake = .16; v.shook = s[0]; leaves(S, x, y, 3); v.fly.push({x: x, y: y, t: 0, d: FALL, gold: gold}); if (v.hog.hop <= 0) v.hog.hop = .3;
      if (extra){ v.ripe[1][2] = 0; v.fly.push({x: spotX(S, [1, 2]), y: TB + SPOTS[2][1], t: -.1, d: .5, hog: true}); } },
    wrong: function(S){ var v = S.v, s; v.happy = 0; v.sad = .9; v.since = 0; v.miss++; if (v.miss % 2){ s = v.miss % 4 === 1 ? [1, 2] : [0, 0]; v.roll = v.roll.slice(-1); v.roll.push({x: spotX(S, s), y: TB + SPOTS[s[1]][1], t: 0, way: s[0] ? 1 : -1}); v.ripe[s[0]][s[1]] = S.rm ? 1 : 0; leaves(S, spotX(S, s), TB + SPOTS[s[1]][1], 1); }
      else { leaves(S, v.x - 8, 34, 2); } },
    /* the last apples of the evening come down, so the basket is full for everybody */
    end: function(S){ var v = S.v, n = FULL - v.pile.length - v.fly.length, t = trees(S); v.done = S.t || .01; v.to = 1; v.sad = 0; v.happy = 9; v.spot = null; v.roll = [];
      if (S.rm){ while (v.pile.length < FULL) v.pile.push(0); v.x = goal(S); return; }
      for (var i = 0; i < n; i++){ var k = i % 2, q = SPOTS[(i * 3 + 1) % 5]; v.fly.push({x: t[k] + q[0], y: TB + q[1], t: -.1 - i * .09, d: .5, last: true}); }
      if (v.hog.load){ v.hog.load = 0; v.fly.push({x: v.hog.x + 3, y: BASE - 15, t: 0, d: .35, up: 12}); }
      S.after(1.1, function(){ S.burst(v.x, 40, ["#ffd65c", "#e0503a", "#86c072", "#fffcf0"], 18); }); } },
  step: function(S, dt){ var v = S.v, h = v.hog, i, f, next = null, dx, to;
    if (S.rm){ v.p = v.to; v.x = goal(S); h.x = home(S); return; }
    dx = v.to - v.p; v.p += Math.abs(dx) < .004 ? dx : dx * Math.min(1, dt * 3);
    ["happy", "sad", "bump", "shake"].forEach(function(k){ v[k] = Math.max(0, v[k] - dt); }); h.love = Math.max(0, h.love - dt); h.hop = Math.max(0, h.hop - dt); v.since += dt;
    v.ripe.forEach(function(r){ for (var j = 0; j < r.length; j++) r[j] = Math.min(1, r[j] + dt * .7); });
    /* apples in the air; the first one for the basket sets the chick's pace, so the basket is there in time */
    for (i = 0; i < v.fly.length; i++){ f = v.fly[i]; f.t += dt; if (!f.hog && !f.up && !next && f.t < f.d) next = f; }
    dx = goal(S) - v.x; v.dash = 0; if (Math.abs(dx) > .5){ to = next && !next.last ? dx * Math.min(1, dt / Math.max(dt, next.d - next.t - .04)) : (dx > 0 ? 1 : -1) * Math.min(Math.abs(dx), 110 * dt); v.x += to; v.dash = to > 0 ? 1 : -1; } else v.x += dx;
    v.fly = v.fly.filter(function(q){ if (q.t < q.d) return true; if (q.hog) h.load = 1; else { put(v, q.gold); v.bump = .12; if (q.gold) S.burst(v.x, TOP - 8, ["#ffd65c", "#fffcf0"], 7); } return false; });
    /* the hedgehog: with an apple on its back to the basket, then home; it never stands in the basket's way */
    var near = v.x + 28; to = h.load && !v.done ? near : Math.max(near, home(S)); dx = to - h.x; h.mv = 0; if (Math.abs(dx) > .6){ var go = Math.min(Math.abs(dx), 46 * dt); h.right = dx > 0; h.x += h.right ? go : -go; h.mv = 1; } else { h.x = to; h.right = false; }
    if (h.x < near){ h.x = near; h.mv = 1; h.right = true; }
    if (h.load && !v.done && !h.mv && !v.dash){ h.load = 0; h.love = 1; v.fly.push({x: h.x + 3, y: BASE - 15, t: 0, d: .35, up: 12}); }
    v.roll = v.roll.filter(function(q){ q.t += dt; return q.t < 3 && rollX(q) > -8 && rollX(q) < S.W + 8; });
    v.leaf = v.leaf.filter(function(q){ q.t += dt; return q.t < 3.2; }); },
  draw: function(S){ var v = S.v, W = S.W, p = v.p, T = trees(S), t = S.t, i;
    /* sky, sun, clouds and hills */
    P.sky(S, SKY[0].map(function(c, j){ return at([c, SKY[1][j], SKY[2][j]], p); }), GY);
    if (p > .8) for (i = 0; i < 16; i++) if (i / 16 < (p - .8) * 5) P.box((i * 67 + 13) % W, (i * i * 7 + i * 5) % 24 + 1, 1, 1, "#fff6d6");
    var sx = Math.round(seen(S) * .885), sy = Math.round(p < .85 ? 12 + 40 * p / .85 : 52 + 11 * (p - .85) / .15); P.blob(sx, sy, 12, 12, at(LAND.halo, p)); P.blob(sx, sy, 9, 9, at(LAND.sun, p));
    cloud(S, (W * .02 + t * 1.2) % (W + 60) - 30, 9, p); cloud(S, (W * .62 + t * .8) % (W + 60) - 30, 17, p);
    P.hill(-20, GY, Math.round(W * .7), 13, at(LAND.far, p)); P.hill(Math.round(W * .38), GY, Math.round(W * .8), 9, at(LAND.near, p));
    P.fence(S, 38); P.field(S, GY, at(LAND.grass, p), at(LAND.edge, p), at(LAND.tip, p), at(LAND.dot, p));
    /* an apple that got away: it rolls through the far grass, behind everybody */
    function rolling(ground){ v.roll.forEach(function(q){ if ((S.rm || q.t >= .4) !== ground) return; var y = S.rm ? 57 : rollY(q), x = S.rm ? clamp(q.x + 16 * q.way, 10, W - 10) : rollX(q); if (ground) S.CP.shadow(Math.round(x), 59, 4, 1); apple(x, y - 1, 0, !S.rm && Math.floor(rollX(q) / 7) % 2); }); }
    rolling(true);
    /* the trees; a new apple grows where one fell */
    T.forEach(function(x, k){ var X = x + (v.shake > 0 && v.shook === k ? (Math.floor(v.shake * 25) % 2 ? 1 : -1) : 0); P.bigTree(X, TB); SPOTS.forEach(function(q, j){ var r = v.ripe[k][j], ax = X + q[0], ay = TB + q[1]; if (r >= 1) apple(ax, ay); else if (r > .55){ P.box(ax - 2, ay - 3, 4, 4, K); P.box(ax - 1, ay - 2, 2, 2, "#e0503a"); } else if (r > .3) P.box(ax - 1, ay - 2, 2, 2, "#c3cc82"); }); });
    if (p > .5) P.box(0, 0, W, S.H, "rgba(58,34,92," + ((p - .5) * .26).toFixed(3) + ")");   /* the evening falls on the land, not on the friends */
    rolling(false);
    v.leaf.forEach(function(q){ if (q.t < 0) return; var y = Math.min(q.end, q.y + q.t * 22), x = q.x + (y < q.end ? Math.sin(q.t * 5 + q.w) * 4 : Math.sin((q.end - q.y) / 22 * 5 + q.w) * 4); P.box(x, y, 3, 1, q.c); P.box(x + 1, y - 1, 2, 1, q.c); });
    /* the hedgehog */
    var h = v.hog, hx = Math.round(h.x), hop = Math.round(L.ease.hop(1 - h.hop / .3, 3)), side = h.right ? -3 : 3;
    if (v.done) P.critter(S, "hedgehog", "happy", hx - 10, BASE, S.rm ? {f: 4} : {f: 4 + Math.floor((t - v.done) / .06)}); else { if (h.mv) hop = 0; P.critter(S, "hedgehog", h.mv ? "move" : "rest", hx, BASE - hop, {flip: !h.right, fx: false}); if (h.load) apple(hx + side, BASE - 15 - hop); if (h.love > 0) P.heart(hx - 2, BASE - 24 - (1 - h.love) * 6, "#e0503a"); }
    /* the basket and its pile */
    var bx = Math.round(v.x), dip = v.bump > 0 ? 1 : 0; S.CP.shadow(bx, BASE - 1, 15, 2); for (i = 0; i < v.pile.length; i++){ var s = slot(S, i); apple(s[0], s[1] + dip, v.pile[i]); } P.basket(bx - 14, TOP + dip, 28, BASE - TOP - dip);
    /* the chick; little lines behind it when it dashes */
    var cx = bx - 25; if (v.dash > 0) [[-19, 6], [-22, 10], [-18, 14]].forEach(function(q, j){ P.box(cx + q[0] + Math.floor(t * 20 + j) % 2, BASE - q[1], 6, 1, "#fff6e0"); });
    P.chick(S, v.dash ? "walk" : v.done ? "cheer" : v.sad > 0 ? "sad" : v.happy > 0 ? "cheer" : "rest", cx, BASE);
    v.fly.forEach(function(f){ var k = clamp(f.t / f.d, 0, 1), e, x, y; if (f.t < 0) return; if (f.hog){ e = [h.x + side, BASE - 15]; x = f.x + (e[0] - f.x) * k; y = f.y + (e[1] - f.y) * k * k - L.ease.hop(k, 9); } else { e = slot(S, free(v)); x = f.x + (e[0] - f.x) * (f.up ? k : k * k); y = f.y + (e[1] - f.y) * (f.up ? k : k * k) - (f.up ? L.ease.hop(k, f.up) : 0); } apple(x, y, f.gold); });
    if (!S.rm){ var a = t % 6 / 4, lx = T[1] - 16 - a * 14; if (a < 1) P.box(lx + Math.sin(a * 14) * 4, 34 + a * 32, 2, 1, "#ecaa3e"); } }   /* now and then a yellow leaf */
});
function rollY(q){ var k = q.t / .4; return k < 1 ? q.y + (57 - q.y) * k * k : 57 - Math.abs(Math.sin(Math.min(1, (q.t - .4) / .5) * Math.PI)) * 4; }
function rollX(q){ return q.x + q.way * Math.max(0, q.t - .35) * 44; }
function cloud(S, x, y, p){ var c = at(["#ffffff", "#ffe3cc", "#a77fa6"], p); P.box(x, y, 22, 3, c); P.box(x + 4, y - 2, 10, 2, c); P.box(x + 12, y - 3, 6, 3, c); P.box(x + 3, y + 3, 15, 1, at(["#d2e8f5", "#f3bfae", "#8a6a9a"], p)); }
})(window.LessonScenes);
