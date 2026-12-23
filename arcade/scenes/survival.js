/* Survival: a windy night. The three eggs in the nest are the three lives; v.lives is what the game said last, and exactly that many lie there. The lanterns are only lights. The Great Pyrenees guards the chick.
   A right answer: the lanterns glow warmer and fireflies come, more with the streak. A wrong one: a gust blows an egg out of the nest, it rolls away, and the dog comforts the chick.
   The moon travels with the questions (v.q, eased). A round with an end grows light near its end; "won" is a sunrise, "Game over" is the dog curled up round the chick under the stars. */
(function(L){
"use strict";
var P = L.P, K = P.K, GY = 51, BASE = 79, LY = 31, MAX = 14;
/* night, first light, sunrise */
var SKY = [["#1d2347", "#232a52", "#2a3160", "#333b6a", "#3c4678"], ["#2f3a68", "#4a4f80", "#6f6391", "#a87a98", "#dd9c92"], ["#8fb0dc", "#c3b3d6", "#f4b7ac", "#fbcf92", "#fee9b2"]];
var LAND = {far: ["#2c3a5c", "#4c5276", "#a98fa6"], near: ["#27344f", "#404766", "#8d8a94"], grass: ["#34584a", "#46694f", "#7fa658"], edge: ["#436b56", "#5b8060", "#a9c874"], tip: ["#4f7a60", "#6d9068", "#c6dc8c"], dot: ["#2a4a40", "#3a5a46", "#6b9148"]};
var LEAF = ["#d9a640", "#f28434", "#b8794e"];
function mix(a, b, k){ var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), o = 0; [16, 8, 0].forEach(function(s){ var x = A >> s & 255, y = B >> s & 255; o |= Math.round(x + (y - x) * k) << s; }); return "#" + (o + 0x1000000).toString(16).slice(1); }
function at(q, p){ return p < .5 ? mix(q[0], q[1], p * 2) : mix(q[1], q[2], p * 2 - 1); }
function clamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
/* the width that can be seen: on very narrow phones the stage (150 at least) is wider than its frame and the right side is cut off */
function seen(S){ var c = S.g.canvas, w = c.parentNode && c.parentNode.clientWidth, z = parseFloat(c.style.width) / S.W; return w && z ? Math.min(S.W, Math.floor(w / z)) : S.W; }
function lampX(S, i){ return Math.round(seen(S) * (.5 + (i - 1) * .27)); }
function leaf(x, y, c){ P.box(x, y, 3, 2, c); P.box(x + 1, y - 1, 2, 1, c); }
/* the crescent, row by row, so the sky behind it stays as it is */
function moon(x, y, c){ x = Math.round(x); y = Math.round(y); for (var j = -7; j <= 7; j++) for (var i = -7; i <= 7; i++) if (i * i + j * j <= 52 && (i - 4) * (i - 4) + (j + 3) * (j + 3) > 40) P.box(x + i, y + j, 1, 1, c); }

/* the dog lying round the chick: its real head (from its own drawing, eyes closed) on the ground, its back behind the chick and its tail in front */
function curled(S, x){ var g = S.g, w = "#fffcf4", c = "#e6d8c0", up = S.rm ? 0 : Math.sin(S.t * 2) > 0 ? 1 : 0, b = BASE; x = Math.round(x);
  S.CP.shadow(x, b - 1, 33, 3); P.blob(x - 6, b - 12 - up, 25, 12, w, K); P.blob(x - 21, b - 9, 11, 9, w, K); P.blob(x - 15, b - 12, 15, 9, w);
  [[-22, -17], [-14, -21], [-2, -22], [-27, -11], [6, -20]].forEach(function(q){ P.box(x + q[0], b + q[1] - up, 3, 1, c); });
  P.chick(S, "happy", x - 7, b - 1);
  var im = S.CR.frame("pyrenees", "rest", 15).img, top = im.height - 33, cut = 19;   /* only the rows of the head */
  S.CP.use(g); g.drawImage(im, 9, top, 29, cut, x + 3, b - cut, 29, cut); P.box(x + 7, b, 22, 1, K);
  /* the tail comes round from the left, over the chick's toes */
  [[K, 1], [w, 0]].forEach(function(q){ P.blob(x - 22, b - 4, 9 + q[1], 3 + q[1], q[0]); P.blob(x - 11, b - 3, 8 + q[1], 2 + q[1], q[0]); }); P.box(x - 27, b - 5, 4, 1, c); P.box(x - 18, b - 3, 4, 1, c); P.box(x - 9, b - 4, 4, 1, c); }

L.add("survival", {
  endTime: 2200,
  init: function(S){ var v = S.v; v.lives = S.demo ? 3 : S.d.lives == null ? 3 : S.d.lives; v.n = S.d.n || 0; v.q = v.qTo = S.demo ? 15 : 0; v.streak = S.demo ? 6 : 0; v.day = v.dayTo = 0; v.glow = S.demo ? 2 : 0; v.pulse = v.cheer = v.fear = v.gust = 0; v.hug = 0; v.end = ""; v.smoke = 0; v.leaves = []; v.fly = []; for (var i = 0; i < MAX; i++) v.fly.push(S.demo && i < 9 ? 1 : 0); },
  on: {
    question: function(S, d){ var v = S.v; v.n = d.n || 0; v.qTo = d.i; v.dayTo = v.n ? clamp((d.i / v.n - .6) / .4, 0, 1) * .5 : 0; if (S.rm) v.cheer = v.fear = v.hug = v.gust = v.smoke = 0; },
    right: function(S, d){ var v = S.v; if (d.lives != null) v.lives = d.lives; v.streak = d.streak; v.fear = v.hug = 0; v.cheer = 1.5; v.pulse = 1; S.say(seen(S) / 2 - 21, 51, "+" + d.pts, "#fffcf0"); },
    wrong: function(S, d){ var v = S.v, old = v.lives, i; v.lives = d.lives != null ? d.lives : Math.max(0, old - 1); v.streak = 0; v.cheer = v.pulse = 0; v.fear = 1; v.hug = 2.8; v.gust = 1.5; if (v.lives < old){ v.smoke = 1.8; }
      if (!S.rm) for (v.leaves = [], i = 0; i < 12; i++) v.leaves.push({x: -6 - Math.random() * 70, y: 24 + i * 4.3, s: 130 + Math.random() * 70, w: Math.random() * 6, c: LEAF[i % 3]}); },
    end: function(S, d){ var v = S.v; v.fear = v.hug = v.gust = v.smoke = 0; v.leaves = []; if (d.won){ v.end = "won"; v.dayTo = 1; v.cheer = 9; if (v.n) v.qTo = v.n; S.after(.9, function(){ for (var i = 1; i < 4; i++) S.burst(S.W * i / 4, 26, ["#ffd65c", "#f6968c", "#fffcf0"], 9); }); } else { v.end = "cozy"; v.lives = 0; v.streak = 8; v.dayTo = Math.min(v.dayTo, .2); } } },
  step: function(S, dt){ var v = S.v, k = S.rm ? 1 : Math.min(1, dt * 2.5), want = v.end === "won" ? 0 : v.lives > 0 || v.end ? Math.min(MAX, v.streak ? 3 + v.streak : 2) : 2;
    v.q += (v.qTo - v.q) * k; v.day += (v.dayTo - v.day) * k; v.glow += (Math.min(5, v.streak * .7) - v.glow) * k;
    v.fly.forEach(function(a, i){ v.fly[i] = S.rm ? (i < want ? 1 : 0) : clamp(a + (i < want ? 2.5 : -1.5) * dt, 0, 1); });
    if (S.rm) return;
    ["pulse", "cheer", "fear", "hug", "gust", "smoke"].forEach(function(n){ v[n] = Math.max(0, v[n] - dt); });
    v.leaves = v.leaves.filter(function(q){ q.x += q.s * dt; return q.x < S.W + 4; }); },
  draw: function(S){ var v = S.v, W = seen(S), t = S.t, day = v.day, mid = Math.round(W / 2), i, x, y;
    /* sky: stars (they go out one by one in the morning), moon, sun, hills */
    P.sky(S, SKY[0].map(function(c, j){ return at([c, SKY[1][j], SKY[2][j]], day); }), GY);
    for (i = 0; i < 30; i++) if (i / 30 > day * 1.7 - .15) P.box((i * 47 + 13) % W, (i * 31) % 44 + 1, 1, 1, !S.rm && (Math.floor(t * 1.5) + i) % 11 === 0 ? "#6f79b0" : i % 3 ? "#fff6d6" : "#8f9ad0");
    /* with a last question the moon crosses the sky once; in Endless it goes on, and comes back on the left */
    var way = v.n ? v.q / v.n : 0; x = v.n ? 24 + (W - 48) * way : (24 + v.q * W / 20 + 10) % (W + 20) - 10; if (day < .85) moon(x, 9 - Math.sin(clamp(x / W, 0, 1) * Math.PI) * 2, at(["#fff6d6", "#f6e3d0", "#f4d8c8"], day));
    if (day > .5){ y = Math.round(GY + 13 - (day - .5) * 2 * 27); P.blob(W * .365, y, 13, 13, "#fff1b8"); P.blob(W * .365, y, 10, 10, "#ffe07a"); }
    P.hill(-20, GY, Math.round(W * .7), 13, at(LAND.far, day)); P.hill(Math.round(W * .4), GY, Math.round(W * .8), 9, at(LAND.near, day));
    P.fence(S, 39); P.field(S, GY, at(LAND.grass, day), at(LAND.edge, day), at(LAND.tip, day), at(LAND.dot, day));
    [[.13, 74], [.8, 80], [.9, 75]].forEach(function(q, j){ leaf(Math.round(W * q[0]), q[1], LEAF[j]); });
    /* the wind: long lines, only while it blows (a soft one now and then) */
    var wind = v.gust > 0 ? 1 : 0; if (!S.rm) for (i = 0; i < (wind ? 4 : 1); i++){ x = wind ? ((1.5 - v.gust) * 190 + i * 53) % (W + 60) - 40 : (t % 7) * 60 - 40; y = [24, 44, 35, 9][i]; if (x < W){ P.box(x, y, 24, 1, "#8f9ad0"); P.box(x + 24, y - 1, 4, 1, "#8f9ad0"); P.box(x + 28, y - 3, 1, 2, "#8f9ad0"); } }
    /* posts, line and lanterns: always lit; they swing in the wind */
    P.ob(8, 14, 3, 56, "#8c5c3e"); P.ob(W - 11, 14, 3, 56, "#8c5c3e"); P.box(11, LY - 14, W - 22, 1, K);
    for (i = 0; i < 3; i++){ var sway = S.rm ? 0 : Math.round(Math.sin(t * (wind ? 11 : 1.6) + i * 1.3) * (wind ? 2 : .8)); x = lampX(S, i) + sway;
      P.lantern(x, LY, true, Math.round(v.glow + v.pulse * 4 + (S.rm ? 0 : Math.sin(t * 2.2 + i * 2) * .8))); }
    P.box(11, LY - 14, W - 22, 1, K);   /* the line again, over the glow */
    v.leaves.forEach(function(q){ leaf(q.x, q.y + Math.sin(q.x * .06 + q.w) * 4, q.c); });
    /* the friends */
    var nest = mid - (v.end === "cozy" ? 45 : 41);
    if (v.end === "cozy"){ curled(S, mid); if (!S.rm){ var u = t % 3.2 / 3.2; if (u < .75) P.heart(mid - 2 + Math.round(Math.sin(u * 9)), 50 - u * 8, "#f6968c"); } }
    else { var joy = v.cheer > 0, hug = v.hug > 0 && v.hug < 2.4, jump = v.fear > .8 ? 3 : 0;
      P.critter(S, "pyrenees", joy || hug ? "happy" : "rest", mid + 17, BASE, {fx: joy && !hug});
      P.chick(S, v.fear > 0 ? "sad" : joy ? "cheer" : hug ? "happy" : "rest", mid - 14, BASE, {dy: S.rm ? 0 : jump});
      if (hug) P.heart(mid - 2, 54 - (S.rm ? 0 : (2.4 - v.hug) * 5), "#f6968c"); }
    /* fireflies: on both sides, never in front of a face */
    v.fly.forEach(function(a, i){ if (a <= .05) return; var s = i % 2 ? 1 : -1, r = 38 + (i * 17) % Math.max(8, Math.round(W / 2) - 50), X = Math.round(mid + s * r + 4 + Math.sin(t * (.5 + i % 3 * .13) + i) * 5), Y = Math.round(54 + (i * 11) % 23 + Math.sin(t * (.8 + i % 4 * .1) + i * 2) * 3), b = S.rm ? 1 : .55 + .45 * Math.sin(t * 1.7 + i * 1.9); if (b * a < .25) return; [[-2, -1, 5, 3, .16], [-1, -2, 3, 5, .16], [-1, 0, 3, 1, .8], [0, -1, 1, 3, .8]].forEach(function(z){ P.box(X + z[0], Y + z[1], z[2], z[3], "rgba(255,220,100," + (z[4] * a * b).toFixed(2) + ")"); }); P.box(X, Y, 1, 1, b > .5 ? "#fffcf0" : "#ffe89a"); });
    /* the nest, with exactly v.lives eggs, and the egg that rolls away: up out of the nest, then off to the left */
    S.CP.shadow(nest, BASE, 15, 2); P.nest(nest, BASE, Math.max(0, v.lives));
    if (v.smoke > 0 && !S.rm){ var e = 1.8 - v.smoke, ex = nest - 4 - e * 34, ey = e < .45 ? BASE - 6 - Math.sin(e / .45 * Math.PI) * 9 + e * 13 : BASE; if (Math.floor(e * 9) % 2) P.egg(ex, ey); else P.eggSide(ex, ey); } }
});
})(window.LessonScenes);
