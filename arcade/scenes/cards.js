/* Flashcards: the post room in the barn. Every card is a letter on the shelf. A rabbit hops to it and brings it to the chick (show), the letter opens (reveal),
   and the chick posts it (rate): in the red box AGAIN or in the green box GOT IT. A letter that is posted in the red box the first time flies back to the shelf.
   True at any moment: letters i + 1 .. n - 1 are on the shelf, letter i is on its way to the chick or in its wing, and what was rated is in a box.
   A player may be faster than the picture: then whatever was still moving is finished at once (settle). */
(function(L){
var P = L.P, K = P.K, FLOOR = 62, BASE = 79;      /* the rabbits' feet at home; the chick's feet */
var GLYPH = {A: [".##.", "#..#", "####", "#..#", "#..#"], G: [".###", "#...", "#.##", "#..#", ".###"], I: ["#", "#", "#", "#", "#"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"], O: [".##.", "#..#", "#..#", "#..#", ".##."], T: ["###", ".#.", ".#.", ".#.", ".#."], " ": [".", ".", ".", ".", "."]};
var CREAM = "#fff6e0", BLUE = "#cfe7f7", ROSE = "#ffd3cc", ORDER = [0, 4, 1, 3, 2];
/* small pixel words with a dark line around them, their middle at x */
function word(x, y, s){ var w = -1, i, put = function(dx, dy, c){ var X = x - Math.floor(w / 2) + dx; for (i = 0; i < s.length; i++){ var m = GLYPH[s[i]]; m.forEach(function(r, j){ for (var a = 0; a < r.length; a++) if (r[a] === "#") P.box(X + a, y + j + dy, 1, 1, c); }); X += m[0].length + 1; } };
  for (i = 0; i < s.length; i++) w += GLYPH[s[i]][0].length + 1; for (var a = -1; a < 2; a++) for (var b = -1; b < 2; b++) if (a || b) put(a, b, K); put(0, 0, "#fffcf0"); }
/* due cards are blue letters, new ones cream, and the ones that came back are pink */
function color(S, i){ var v = S.v; return i >= v.n0 ? ROSE : i < v.due ? BLUE : CREAM; }
function geo(S){ var W = S.W, cx = Math.round(W / 2), bx = Math.max(19, cx - 78), cols = S.v.cells / 2; return {cx: cx, red: bx, green: W - bx, cols: cols, sx: cx - Math.floor((cols * 14 - 2) / 2)}; }
function cell(S, i){ var v = S.v, G = geo(S), k = i % v.cells, col = Math.floor(k % G.cols), o = G.cols === 5 ? ORDER[col] : col % 2 ? G.cols - 1 - (col >> 1) : col >> 1; return {x: G.sx + o * 14 + 6, y: k < G.cols ? 6 : 18, side: o * 2 + 1 < G.cols ? 0 : o * 2 + 1 > G.cols ? 1 : k < G.cols ? 0 : 1}; }
function letter(x, y, c){ x = Math.round(x); y = Math.round(y); P.envelope(x - 6, y, c); }          /* x: its middle, 15 x 11 with its line */
function postbox(S, x, c, light, dark, name, n, gulp){ var CP = S.CP, d = gulp > 0 ? 1 : 0; CP.shadow(x, 75, 11, 2); P.box(x - 4, 60, 8, 15, K); P.box(x - 3, 60, 6, 14, "#8c5c3e"); P.box(x - 2, 60, 1, 14, "#a8744f");
  CP.blob(x, 36 + d, 16, 12, K); P.box(x - 16, 36 + d, 33, 27 - d, K); CP.blob(x, 36 + d, 15, 11, c); P.box(x - 15, 36 + d, 31, 25 - d, c); P.box(x - 9, 27 + d, 8, 2, light); P.box(x - 12, 29 + d, 3, 2, light); P.box(x - 14, 32 + d, 1, 5, light); P.box(x - 15, 59, 31, 2, dark); P.box(x + 14, 38 + d, 1, 21 - d, dark);
  P.box(x - 10, 38 + d, 21, 4, K); if (n) { P.box(x - 6, 37 + d, 13, 3, CREAM); P.box(x - 6, 37 + d, 13, 1, K); }                                    /* a letter that peeks out: something is in it */
  P.box(x - 11, 42 + d, 23, 1, light); word(x, 48, name); }
function toward(a, b, d){ return Math.abs(b - a) <= d ? b : a + (b > a ? d : -d); }
/* the rabbit for the letter that is coming, and its way: under the letter (q.a), the letter drops (q.b), down to the chick (q.c), into the chick's wing (q.d); each 0..1 */
function hand(G, side, x){ return x + (side ? 16 : -17); }
function home(G, side){ return G.cx + (side ? 29 : -29); }
/* everything that still moves arrives */
function settle(S){ var v = S.v; if (v.job){ v[v.job.r ? "green" : "red"]++; v.job = null; } }

L.add("cards", {
  endTime: 2300,
  init: function(S){ var v = S.v; v.n = v.n0 = S.d.n || 10; v.due = S.demo ? 4 : S.d.due || 0; v.cells = Math.max(6, Math.min(10, v.n0 + v.n0 % 2)); v.i = -1; v.cur = null; v.job = null; v.back = null; v.red = S.demo ? 1 : 0; v.green = S.demo ? 2 : 0;
    v.joy = 0; v.gulp = [0, 0]; v.glad = [9, 9]; v.done = false; v.stars = 0; this.resize(S);
    if (S.demo){ v.i = 3; v.cur = {i: 3, side: 1, a: 1, b: 1, c: 1, d: 1, open: 0}; } },
  resize: function(S){ var v = S.v, G = geo(S); v.x = G.cx; v.rx = [home(G, 0), home(G, 1)]; v.ry = [FLOOR, FLOOR]; v.hop = [false, false]; },
  on: {
    show: function(S, d){ var v = S.v; if (d.n > v.n){ v.back = {i: d.n - 1, k: 0}; v.n = d.n; } v.i = d.i; v.cur = {i: d.i, side: cell(S, d.i).side, a: 0, b: 0, c: 0, d: 0, open: 0}; v.glad[v.cur.side] = 9; },
    reveal: function(S){ if (S.v.cur) S.v.cur.want = 1; },
    rate: function(S, d){ var v = S.v; settle(S); v.job = {r: d.r, i: v.i, k: 0}; v.cur = null; v.joy = d.r === 2 ? 1.5 : d.r ? .9 : 0; if (d.r){ v.glad = [0, 0]; } },
    end: function(S){ S.v.done = true; S.v.back = null; } },
  step: function(S, dt){ var v = S.v, G = geo(S), rm = S.rm, q = v.cur, go = function(a, b, sp){ return rm ? b : toward(a, b, sp * dt); }, fast = q && q.want ? 2.2 : 1, wide = Math.max(1, (G.cx - G.red) / 60), i;
    v.gulp = v.gulp.map(function(k){ return Math.max(0, k - dt); }); v.glad = v.glad.map(function(k){ return k + dt; }); v.joy = Math.max(0, v.joy - dt);
    /* the chick: to the box, the letter goes in, and back to the middle */
    var j = v.job, side = j && j.r ? 1 : 0, box = side ? G.green : G.red, stop = box + (side ? -33 : 33), goal = j ? stop : G.cx; v.walk = !rm && Math.abs(goal - v.x) > .5; v.x = go(v.x, goal, 115 * wide);
    if (j && !v.walk){ j.k = go(j.k, 1, 2.9); if (j.k >= 1){ settle(S); v.gulp[side] = rm ? 0 : .14; v.x = rm ? G.cx : v.x; if (j.r) S.burst(box, 30, j.r === 2 ? ["#ffd65c", "#fffcf0", "#f6968c", "#86c072"] : ["#ffd65c", "#fffcf0"], j.r === 2 ? 14 : 6); } }
    /* a letter flies back from the red box to the shelf */
    if (v.back && !v.job){ v.back.k = go(v.back.k, 1, 1.9); if (v.back.k >= 1) v.back = null; }
    /* the rabbits */
    var tx = [home(G, 0), home(G, 1)], ty = [FLOOR, FLOOR], sp = 95 * fast;
    if (q && !(v.back && v.back.i === q.i)){ var s = q.side, c = cell(S, q.i), h = G.cx + (s ? 33 : -34);
      if (q.a < 1){ tx[s] = c.x; if (rm || Math.abs(v.rx[s] - c.x) < 1) q.a = 1; }
      if (q.a >= 1 && q.b < 1){ tx[s] = c.x; q.b = go(q.b, 1, 5.5 * fast); }
      /* it waits up there, out of the way, while the chick is still at a box */
      if (q.b >= 1 && q.c < 1 && (v.job || Math.abs(v.x - G.cx) > 9)) tx[s] = c.x; else if (q.b >= 1 && q.c < 1){ tx[s] = h; ty[s] = 74; if (rm || (Math.abs(v.rx[s] - h) < 1 && Math.abs(v.ry[s] - 74) < 1)) q.c = 1; }
      if (q.c >= 1 && q.d < 1){ tx[s] = h; ty[s] = 74; if (!v.job && Math.abs(v.x - G.cx) < 1) q.d = go(q.d, 1, 6 * fast); }
      if (q.d >= 1) q.open = go(q.open, q.want ? 1 : 0, 4.5); }
    for (i = 0; i < 2; i++){ var ox = v.rx[i]; v.rx[i] = go(ox, tx[i], sp); v.ry[i] = go(v.ry[i], ty[i], 70 * fast); if (rm){ v.rx[i] = home(G, i); v.ry[i] = FLOOR; } v.hop[i] = !rm && (Math.abs(tx[i] - ox) > .5 || Math.abs(ty[i] - v.ry[i]) > .5); if (Math.abs(tx[i] - ox) > .5) v["l" + i] = tx[i] < ox; }
    if (v.done && !v.job && !v.walk) v.stars = go(v.stars, 1, 1.1); },
  draw: function(S){ var v = S.v, W = S.W, G = geo(S), CP = S.CP, g = S.g, q = v.cur, j = v.job, i, x, y, c;
    P.barn(S, 46);
    /* the light from the window, with a little dust in it */
    g.globalAlpha = .09; for (y = 0; y < 46; y++) P.box(G.cx - 80 + y * 1.2, y, 44 + Math.round(y * .4), 1, "#fff4c4"); g.globalAlpha = .5; for (i = 0; i < 7; i++){ y = (i * 13 + S.t * 3) % 44; P.box(G.cx - 74 + y * 1.2 + (i * 17) % 40 + Math.sin(S.t + i) * 2, y, 1, 1, "#fff4c4"); } g.globalAlpha = 1;
    if (W > 228) [13, W - 13].forEach(function(X){ hay(S, X, 62); });
    /* the shelf; the free places get a star when all the work is done */
    var w = G.cols * 14 - 2; P.ob(G.sx - 3, 3, w + 6, 27, "#8c5c3e"); P.box(G.sx - 3, 3, w + 6, 1, "#c08a5c"); P.box(G.sx - 3, 29, w + 6, 1, "#6e4630");
    for (i = 0; i < v.cells; i++){ x = G.sx + (i % G.cols) * 14; y = i < G.cols ? 5 : 17; P.box(x, y, 12, 11, "#2b1a12"); P.box(x, y + 10, 12, 1, "#5a3826"); if (v.stars * v.cells > i) star(x + 6, y + 5, S.rm ? 0 : (S.t * 1.6 + i * .3) % 3 < .3); }
    for (i = v.i + 1; i < v.n; i++) if (!v.back || v.back.i !== i) mini(S, i);
    if (q && v.back === null && q.b <= 0) mini(S, q.i);
    postbox(S, G.red, "#d9644a", "#e98a70", "#b34a35", "AGAIN", v.red, v.gulp[0]); postbox(S, G.green, "#5e9e58", "#86c072", "#3f7a46", "GOT IT", v.green, v.gulp[1]);
    if (v.back){ c = cell(S, v.back.i); var e = v.job ? 0 : L.ease.inout(v.back.k); if (v.back.k > 0) letter(G.red + (c.x - G.red) * e, 30 + (c.y - 30) * e - L.ease.hop(e, 14), ROSE); }
    /* the mail carriers */
    ["rabbit", "rabbitw"].forEach(function(n, s){ var X = v.rx[s], Y = Math.round(v.ry[s]), gl = v.done && !v.job && !v.walk;
      if (v.hop[s]) P.critter(S, n, "move", X, Y, {flip: v["l" + s]}); else if (gl){ P.critter(S, n, "happy", X, Y, {fx: false}); love(S, X, Y, s, S.t); } else if (v.glad[s] < 1.9 && !S.rm && !(q && q.side === s && q.d < 1)) { P.critter(S, n, "happy", X, Y, {f: Math.floor(v.glad[s] / .08), fx: false}); love(S, X, Y, s, v.glad[s]); } else P.critter(S, n, "rest", X, Y, {phase: s * 1.7, flip: !!s});
      if (q && q.side === s && q.b > 0 && q.d <= 0){ c = cell(S, q.i); letter(X + (v.hop[s] && q.b >= 1 ? v["l" + s] ? -7 : 7 : 0), q.b < 1 ? c.y + (Y - 10 - c.y) * q.b * q.b : Y - 10 - (v.hop[s] ? 1 : 0), color(S, q.i)); } });
    /* the chick and its letter */
    var X = Math.round(v.x), mode = v.done && !j && !v.walk ? "cheer" : v.joy > 1 && !v.walk ? "cheer" : v.walk ? "walk" : v.joy > 0 || S.demo ? "happy" : "rest"; P.chick(S, mode, X, BASE);
    if (j){ var side = j.r ? 1 : 0, bx = side ? G.green : G.red, hx = X + (side ? 16 : -17), hy = BASE - 12 - (v.walk ? Math.floor(S.t * 7) % 2 : 0);
      if (j.k <= 0) letter(hx, hy, color(S, j.i)); else { /* up in a bow, then down into the slot: what is under its edge is not drawn */
        var u = Math.min(1, j.k / .62), z = Math.max(0, (j.k - .62) / .38); g.save(); if (u >= 1){ g.beginPath(); g.rect(0, 0, W, 40); g.clip(); } letter(hx + (bx - hx) * u, hy + (28 - hy) * u - L.ease.hop(u, 9) + z * 13, color(S, j.i)); g.restore(); } }
    if (q && q.d > 0){ var s = q.side, from = v.rx[s], to = hand(G, s, X), LX = from + (to - from) * q.d, LY = 64 + (BASE - 12 - 64) * q.d; open(S, LX, LY, color(S, q.i), q.open); }
  }
});
/* a heart that goes up on the inner side of a happy rabbit, away from the words on the boxes */
function love(S, x, y, s, t){ var u = S.rm ? .3 : t % 1.2; if (u < .9) P.heart(x + (s ? -17 : 13), y - 12 - Math.round(u * 8), s ? "#f6968c" : "#e0503a"); }
function mini(S, i){ var c = cell(S, i), k = color(S, i); P.box(c.x - 5, c.y + 2, 10, 7, k); P.box(c.x - 5, c.y + 8, 10, 1, "#c4a77c"); P.box(c.x - 4, c.y + 3, 2, 1, "#c4a77c"); P.box(c.x + 2, c.y + 3, 2, 1, "#c4a77c"); P.box(c.x - 1, c.y + 4, 2, 2, "#d9644a"); }
function star(x, y, lit){ P.art(["...Y...", "..YYY..", "YYYYYYY", ".YYYYY.", "..YYY..", ".YYYYY.", ".YY.YY."], x - 3, y - 3, {Y: lit ? "#fff6d6" : "#ffd65c"}); }
/* the letter in the wing: when it opens, the flap goes up and the card with the answer comes out */
function open(S, x, y, c, k){ x = Math.round(x); y = Math.round(y); if (k <= 0){ letter(x, y, c); return; } var up = Math.round(9 * L.ease.out(k)), X = x - 6;
  P.art(["......K......", "....KKcKK....", "..KKcccccKK..", "KKcccccccccKK"], X, y - 5, {c: "#e2cfae"});
  P.ob(X + 2, y + 1 - up, 9, up + 2, "#fffcf0"); if (up > 3) P.box(X + 4, y + 3 - up, 5, 1, "#5e9e58"); if (up > 5) P.box(X + 4, y + 5 - up, 5, 1, "#c4a77c"); if (up > 7) P.box(X + 4, y + 7 - up, 3, 1, "#c4a77c");
  P.ob(X, y + 2, 13, 7, c); for (var i = 0; i < 6; i++){ P.box(X + i, y + 2 + Math.round(i * .6), 1, 1, "#c4a77c"); P.box(X + 12 - i, y + 2 + Math.round(i * .6), 1, 1, "#c4a77c"); } P.box(X + 5, y + 6, 3, 1, "#c4a77c"); }
function hay(S, x, base){ S.CP.shadow(x, base, 12, 2); P.ob(x - 11, base - 15, 22, 15, "#e6ca85"); P.box(x - 11, base - 15, 22, 2, "#f6e2b0"); for (var i = 0; i < 12; i++) P.box(x - 10 + (i * 7) % 19, base - 12 + (i * 5) % 11, 3, 1, i % 2 ? "#c9a557" : "#f6e2b0"); P.box(x - 6, base - 15, 2, 15, "#a8744f"); P.box(x + 4, base - 15, 2, 15, "#a8744f"); }
})(window.LessonScenes);
