/* Course Mix: a harvest fair with one stall for every question. The chick walks from stall to stall, the border collie trots along,
   and the keeper of each stall gives a stamp for a right answer. The stamp card in the corner is always true: v.card[i] = "ok", "no" or nothing.
   Everything stands at fixed places of a long world; only the chick's place (v.x) moves, and the camera and the collie follow from it. */
(function(L){
var P = L.P, K = P.K, box = P.box, ob = P.ob, GAP = 66, BACK = 42, PATH = 56, FEET = 77;
var CLOTH = [["#d9644a", "#a83f2c"], ["#5b93c6", "#3f6f9e"], ["#5e9e58", "#3f7a46"], ["#ecaa3e", "#b98030"], ["#a688c0", "#7d6398"], ["#f6968c", "#cf6a62"], ["#4f9a94", "#35736e"]];
var PARTY = ["#d9644a", "#ffd65c", "#5b93c6", "#86c072", "#f6968c", "#fffcf0"];
/* keepers for the stalls in between; the big dogs do not fit behind a counter, and the collie walks with us */
var KEEP = ["squirrel", "shimaenaga", "fox", "hen", "otter", "cat1", "redpanda", "frog", "husky", "rabbitw", "owl", "dachshund", "tanuki", "cat0", "hedgehog", "duck", "rabbit", "wolf", "hstoat", "uribo", "cat2", "golden", "corgi", "poodle", "shiba", "kuroshiba", "stoat", "ermine"];
/* rest pictures that look to the right */
var RIGHT = /dachshund|wolf|hedgehog|squirrel|uribo|fox|duck|husky|cat/;
/* happy in the space of a stall: [first frame, frames, back again?, dx to take out] (some happy dances run or jump about) */
var STAY = {uribo: [10, 5, 1, 0], hedgehog: [0, 8, 0, 6], wolf: [0, 8, 0, 0], cat2: [8, 14, 0, 0], cat0: [0, 12, 0, 5], owl: [0, 32, 0, 0], fox: [0, 10, 0, 0]};
var DIGIT = ["###|#.#|#.#|#.#|###", ".#.|##.|.#.|.#.|###", "###|..#|###|#..|###", "###|..#|.##|..#|###", "#.#|#.#|###|..#|..#", "###|#..|###|..#|###", "###|#..|###|#.#|###", "###|..#|..#|.#.|.#.", "###|#.#|###|#.#|###", "###|#.#|###|..#|###"];
function number(n, x, y, c){ var s = String(n); x -= Math.floor((s.length * 4 - 1) / 2); s.split("").forEach(function(d, i){ if (DIGIT[d]) P.art(DIGIT[d].split("|"), x + i * 4, y, {"#": c}); }); }
function loopF(q, f){ if (!q) return f; var m = q[1]; if (q[2]){ var k = f % (2 * m - 2); return q[0] + (k < m ? k : 2 * m - 2 - k); } return q[0] + f % m; }
/* how much of the picture can be seen: on the narrowest phones the canvas (at least 150 wide) is a little wider than its frame */
function seen(S){ var c = S.g.canvas, el = c.parentNode, w = el && el.clientWidth, z = parseFloat(c.style.width) / S.W; return w && z ? Math.min(S.W, Math.floor(w / z)) : S.W; }
function clamp(k){ return Math.max(0, Math.min(1, k)); }
function mod(a, b){ return ((a % b) + b) % b; }
function star(x, y, c){ P.art(["..#..", "#####", ".###.", ".#.#."], x, y, {"#": c}); }
function pumpkin(S, x, y){ S.CP.shadow(x, y, 8, 2); P.blob(x, y - 5, 7, 5, "#f28434", K); box(x, y - 9, 1, 9, "#d06a28"); box(x - 4, y - 8, 1, 6, "#d06a28"); box(x + 4, y - 8, 1, 6, "#d06a28"); box(x - 2, y - 9, 1, 2, "#ffb070"); box(x, y - 13, 2, 3, "#3f7a46"); }
function hay(x, y){ ob(x, y - 10, 18, 10, "#e6ca85"); box(x, y - 10, 18, 1, "#f6e2ac"); [2, 7, 12].forEach(function(o, i){ box(x + o, y - 7 + i, 4, 1, "#c9a557"); box(x + o + 1, y - 3 - i, 3, 1, "#c9a557"); }); box(x + 5, y - 10, 1, 10, "#a87650"); box(x + 12, y - 10, 1, 10, "#a87650"); }

/* what lies on the counters: x, y = the left top of a space 8 wide and 7 high */
var GOODS = [
  function(x, y, i){ ob(x + 1, y + 1, 5, 6, PARTY[i]); box(x + 1, y + 1, 1, 6, "#fffcf0"); },                                                                              /* books */
  function(x, y){ P.acorn(x, y); },
  function(x, y){ P.art([".KKKKKK.", "KwwwwwwK", "KwddddwK", "KwwwwwwK", "KwdddwwK", ".KKKKKK."], x, y + 1, {w: "#fff6e0", d: "#c4a77c"}); },                      /* word cards */
  function(x, y){ P.apple(x + 4, y + 4); },
  function(x, y, i){ P.art(["..KKK..", ".KJJJK.", "KKKKKKK", "KJHJJJK", "KJJJJJK", "KJJJJJK", ".KKKKK."], x, y, {J: ["#d9644a", "#ecaa3e", "#a688c0", "#d9644a"][i], H: "#fffcf0"}); },   /* jam */
  function(x, y){ P.art(["..KKKK..", ".KbbbbK.", "KbBbBbbK", "KbbbbbbK", "KBBBBBBK", ".KKKKKK."], x, y + 1, {b: "#dda15e", B: "#b9753c"}); },                      /* bread */
  function(x, y, i){ box(x + 3, y + 4, 1, 3, "#3f7a46"); P.art([".KKK.", "KcccK", "KcycK", "KcccK", ".KKK."], x + 1, y, {c: ["#f6968c", "#fffcf0", "#c0a8cc", "#f6968c"][i], y: "#ffd65c"}); }, /* flowers */
  function(x, y, i){ P.art([".KKKKK.", "KccLccK", "KcLcccK", "KLcccLK", "KcccLcK", ".KKKKK."], x, y + 1, {c: ["#5b93c6", "#f6968c", "#86c072", "#ffd65c"][i], L: "#fffcf0"}); }   /* yarn */
];
/* one tile strip of grass and path, painted once and pulled along (the grass pattern depends on its place, so it cannot be redrawn while it moves) */
var strip = null;
function ground(S, cam){ var CP = S.CP, i;
  if (!strip){ strip = document.createElement("canvas"); strip.width = 160; strip.height = S.H; CP.use(strip.getContext("2d")); for (i = 0; i < 8; i++){ for (var y = 24; y < S.H; y += 20) CP.grass(i * 20, y, i * 20 + 7); CP.pathTile(i * 20, PATH, i, [false, true, true, true]); CP.pathTile(i * 20, PATH + 20, i + 3, [true, true, true, true]); } CP.use(S.g); }
  for (var x = -mod(cam, 160); x < S.W; x += 160) S.g.drawImage(strip, 0, 30, 160, S.H - 30, x, 30, 160, S.H - 30); }

L.add("mix", {
  endTime: 1900,
  init: function(S){ var v = S.v, d = S.d, h = 0, i; v.n = Math.max(1, d.n || 5); v.units = d.units || [1, 3, 2, 5, 4]; v.boss = d.critter && S.CR.has(d.critter) ? d.critter : "uribo"; String(d.track || "").split("").forEach(function(c){ h = h * 7 + c.charCodeAt(0); });
    /* the course's animal has the first and the last stall; the others come once each, in an order of the course's own */
    var pool = S.demo ? KEEP : KEEP.map(function(k, j){ return [(j * 13 + h * 5) % 31 * 100 + j, k]; }).sort(function(a, b){ return a[0] - b[0]; }).map(function(q){ return q[1]; }); pool = pool.filter(function(k){ return k !== v.boss && S.CR.has(k); });
    v.st = []; for (i = 0; i < v.n; i++) v.st.push({who: i === 0 || (i === v.n - 1 && i > 1) ? v.boss : pool[(i - 1) % pool.length], cloth: CLOTH[(i + h) % 7], goods: GOODS[(i * 3 + h) % 8]});
    if (S.demo){ v.st[0].goods = GOODS[0]; v.st[1].goods = GOODS[1]; v.st[2].goods = GOODS[2]; for (i = 0; i < 3; i++) v.st[i].cloth = CLOTH[i]; }
    v.card = []; v.fly = null; v.i = S.demo ? 1 : 0; if (S.demo) v.card = ["ok"]; v.x = this.at(v.i); v.dog = v.x - 31; v.glad = v.dizzy = v.keep = 0; v.last = ""; v.end = null; if (!S.demo && !S.rm){ v.x -= 40; v.dog -= 46; } },
  at: function(i){ return i * GAP; },
  left: function(S){ return Math.round(Math.max(64, S.W * .4)); },        /* where on the screen the chick stands */
  on: {
    question: function(S, d){ var v = S.v; v.i = Math.max(0, Math.min(v.n - 1, d.i || 0)); v.last = ""; v.glad = v.dizzy = v.keep = 0; },
    right: function(S, d){ var v = S.v, i = d.i == null ? v.i : d.i; v.i = i; v.card[i] = "ok"; v.last = "ok"; v.glad = 1.4; v.keep = 2.4; v.dizzy = 0; v.fly = S.rm ? null : {i: i, k: 0}; },
    wrong: function(S, d){ var v = S.v, i = d.i == null ? v.i : d.i; v.i = i; v.card[i] = "no"; v.last = "no"; v.dizzy = 1; v.keep = 1.1; v.glad = 0; },
    end: function(S, d){ var v = S.v, c = d.clean ? ["#ffd65c", "#fff1b8", "#ecaa3e", "#fffcf0"] : PARTY; v.end = {t: 0, clean: d.clean}; v.i = v.n - 1; v.fly = null; v.dizzy = 0; for (var i = 0; i < 4; i++) S.burst(S.W * (.14 + i * .24), 30, c, 10); } },
  step: function(S, dt){ var v = S.v, to = L.defs.mix.at(v.i), dx = to - v.x, go = Math.max(95, Math.abs(dx) * 1.6) * dt;
    if (S.rm){ v.x = to; v.dog = to - 31; v.walk = v.trot = false; if (!v.last) v.glad = v.dizzy = v.keep = 0; return; }
    v.walk = Math.abs(dx) > .5; v.x = Math.abs(dx) <= go ? to : v.x + (dx > 0 ? go : -go);
    var dd = v.x - 31 - v.dog, gd = Math.max(80, Math.abs(dd) * 3) * dt; v.trot = Math.abs(dd) > 1.5 || v.walk; v.dogL = dd < -1.5; if (Math.abs(dd) > 1.5 || !v.walk) v.dog = Math.abs(dd) <= gd ? v.x - 31 : v.dog + (dd > 0 ? gd : -gd);
    ["glad", "dizzy", "keep"].forEach(function(k){ v[k] = Math.max(0, v[k] - dt); }); if (v.fly){ v.fly.k += dt / .6; if (v.fly.k >= 1){ var q = L.defs.mix.slot(S, v.fly.i); S.burst(q[0] + 3, q[1] + 2, ["#ffd65c", "#fffcf0"], 5); v.fly = null; } } if (v.end) v.end.t += dt; },
  /* the stamp card, bottom right: rows of up to five places */
  cols: function(S){ var n = S.v.n; return Math.ceil(n / Math.ceil(n / 5)); },
  cardBox: function(S){ var n = S.v.n, c = this.cols(S), r = Math.ceil(n / c); return {x: seen(S) - 6 - (c * 7 + 3), y: S.H - 5 - (r * 6 + 2), w: c * 7 + 3, h: r * 6 + 2}; },
  slot: function(S, i){ var b = this.cardBox(S), c = this.cols(S); return [b.x + 2 + i % c * 7, b.y + 2 + Math.floor(i / c) * 6]; },
  stall: function(S, i, x){ var v = S.v, st = v.st[i], here = i === v.i, m = "rest", f = S.rm ? 0 : Math.floor(S.t / .08) + i * 11, X = x - 23, s, q = STAY[st.who], ox = 0, flip = RIGHT.test(st.who) && i % 2 === 1;
    var on = S.rm ? here && v.last : here && v.keep > 0; if (v.end || (on && v.last === "ok")){ m = "happy"; f = S.rm ? (q ? q[0] + 2 : 4) : loopF(q, Math.floor((v.end ? v.end.t + i * .3 : 2.4 - v.keep) / .08)); if (q) ox = flip ? -q[3] : q[3]; } else if (on){ m = "oops"; f = S.rm ? (st.who === "hedgehog" ? 8 : 3) : Math.floor((1.1 - v.keep) / .08); } else if (S.demo && here){ m = "happy"; f = loopF(q, Math.floor(S.t / .08)); if (q) ox = flip ? -q[3] : q[3]; }
    S.CP.shadow(x, PATH + 1, 25, 2); box(X, 14, 46, 31, "#5a3826"); box(X, 14, 46, 6, "#472b1d"); for (s = 0; s < 4; s++) box(X + 9 + s * 10, 20, 1, 24, "#4f3020");
    P.critter(S, st.who, m, x + ox, BACK + 2, {f: f, flip: flip, shadow: false, fx: m !== "rest"});
    ob(X, 14, 2, 30, "#8c5c3e"); ob(X + 44, 14, 2, 30, "#8c5c3e");
    ob(X - 1, BACK + 1, 48, 14, "#a87650"); box(X - 1, BACK + 1, 48, 2, "#c98f5c"); box(X - 1, BACK + 14, 48, 1, "#8c5c3e"); for (s = 0; s < 4; s++) st.goods(X + 4 + s * 11, BACK + 5, s);
    /* the awning, with a round edge */
    box(X - 4, 5, 54, 11, K); for (s = 0; s < 6; s++){ var c = s % 2 ? "#fffcf0" : st.cloth[0], cx = X - 3 + s * 9, w = s < 5 ? 9 : 7; box(cx, 6, w, 10, c); box(cx, 6, w, 1, s % 2 ? "#ffffff" : "rgba(255,252,240,.35)"); box(cx, 13, w, 1, s % 2 ? "#e2cfae" : st.cloth[1]); box(cx, 16, w, 1, K); box(cx + 1, 16, w - 2, 1, c); box(cx + 1, 17, w - 2, 1, K); }
  },
  /* the unit's number on a little board; drawn after the bunting, so that no flag hides it */
  board: function(S, i, x){ var u = S.v.units[i]; if (u != null){ var bw = String(u).length * 4 + 5; ob(x - (bw >> 1), 6, bw, 9, "#fff6e0"); box(x - (bw >> 1), 14, bw, 1, "#e2cfae"); number(u, x, 8, K); } },
  draw: function(S, g){ var v = S.v, W = S.W, self = L.defs.mix, CP = S.CP, lx = self.left(S), cam = Math.round(v.x) - lx, i, x, t = S.rm ? 0 : S.t;
    /* far away: sky, clouds, hills, trees; each layer slower than the next */
    P.sky(S, P.DAY, 34); for (i = -1; i < W / 90 + 1; i++) P.cloud(mod(i * 97 - Math.round(cam * .08 + t * 1.5), 97 * 4) - 40, 7 + mod(i, 3) * 5);
    var h1 = Math.round(cam * .2), h2 = Math.round(cam * .4), h3 = Math.round(cam * .65);
    for (i = Math.floor(h1 / 80) - 1; i * 80 - h1 < W; i++) P.hill(i * 80 - h1, 36, 110, 15 + mod(i, 3) * 3, mod(i, 2) ? "#b5d6a4" : "#a6cc98");
    for (i = Math.floor(h2 / 70) - 1; i * 70 - h2 < W; i++) P.hill(i * 70 - h2, 38, 96, 9 + mod(i, 2) * 3, "#8fbf7c"); box(0, 34, W, 6, "#8fbf7c");
    for (i = Math.floor(h3 / 23) - 1; i * 23 - h3 < W; i++) P.tree(i * 23 - h3, 17 + mod(i, 3) * 2, i);
    ground(S, cam);
    /* before the first stall and after the last one */
    x = -cam; P.tree(x - 62, 34); hay(x - 90, 58); pumpkin(S, x - 40, 60); pumpkin(S, x - 100, 62); P.tree(x - 128, 32); P.bush(x - 150, 40);
    x = (v.n - 1) * GAP - cam; pumpkin(S, x + 37, 60); hay(x + 50, 58); pumpkin(S, x + 78, 62); P.tree(x + 88, 34); P.bush(x + 112, 38); P.tree(x + 136, 33); P.bush(x + 160, 40);
    for (i = 0; i < v.n; i++){ x = i * GAP - cam; if (x > -40 && x < W + 40){ if (i < v.n - 1 && i % 2) pumpkin(S, x + 33, 59); self.stall(S, i, x); } }
    /* the bunting hangs above everything and moves a little faster, being nearer */
    var b = Math.round(cam * 1.15), sag = function(X){ return Math.round(4 * Math.sin(mod(X, 54) / 54 * Math.PI)); }; for (x = 0; x < W; x++) box(x, sag(x + b), 1, 1, K);
    for (i = Math.floor(b / 11) - 1; i * 11 - b < W; i++){ var fx = i * 11 - b, fy = 1 + sag(i * 11 + 3), sw = S.rm ? 0 : Math.round(Math.sin(t * 2 + i) * .6); box(fx, fy, 6, 1, PARTY[mod(i, 4)]); box(fx + 1, fy + 1, 4, 1, PARTY[mod(i, 4)]); box(fx + 2 + sw, fy + 2, 2, 1, PARTY[mod(i, 4)]); }
    for (i = 0; i < v.n; i++){ x = i * GAP - cam; if (x > -40 && x < W + 40) self.board(S, i, x); }
    /* the two friends */
    var party = !!v.end, mood = v.dizzy > 0 ? "sad" : v.walk ? "walk" : party ? (S.rm ? "happy" : "cheer") : v.glad > .8 && v.last === "ok" ? (S.rm ? "happy" : "cheer") : v.last === "ok" || S.demo ? "happy" : "rest";
    var dg = v.trot ? "move" : party || v.glad > 0 || S.demo && Math.floor(S.t / 2) % 2 ? "happy" : "rest"; P.critter(S, "collie", dg, Math.round(v.dog) - cam, FEET + 1, {flip: !!(v.trot && v.dogL)}); P.chick(S, mood, Math.round(v.x) - cam, FEET);
    self.drawCard(S);
    if (v.fly){ var q = self.slot(S, v.fly.i), k = clamp(v.fly.k), u = S.ease.inout(k), sx = v.fly.i * GAP - cam + 16, X = sx + (q[0] - sx) * u, Y = 38 + (q[1] - 38) * u - S.ease.hop(k, 12); ob(X - 1, Y - 1, 7, 6, "#fff6e0"); star(X, Y, "#d9644a"); }
    if (party){ var gold = v.end.clean, cols = gold ? ["#ffd65c", "#fffcf0", "#ecaa3e"] : PARTY; for (i = 0; i < (gold ? 40 : 26); i++){ var yy = S.rm ? (i * 29) % 52 : v.end.t * (26 + i % 4 * 6) - (i * 7) % 30; if (yy < 0 || yy > S.H) continue; box((i * 41 + 9 + Math.round(Math.sin(yy / 6 + i) * 3)) % W, yy, i % 2 ? 2 : 1, i % 3 ? 1 : 2, cols[i % cols.length]); }
      /* no misses: a golden ribbon comes down beside the chick */ if (gold){ var RX = Math.round(v.x) - cam + 23, RY = 74 - (S.rm ? 0 : Math.round(40 * (1 - clamp(v.end.t / .5)))); g.globalAlpha = .3; CP.blob(RX, RY - 9, 11, 11, "#ffd65c"); g.globalAlpha = 1; box(RX - 5, RY - 4, 4, 8, K); box(RX + 2, RY - 4, 4, 8, K); box(RX - 4, RY - 4, 2, 7, "#d9644a"); box(RX + 3, RY - 4, 2, 7, "#d9644a"); CP.blob(RX, RY - 9, 8, 8, "#ffd65c", K); CP.blob(RX, RY - 9, 5, 5, "#fff1b8", "#ecaa3e"); star(RX - 2, RY - 11, "#d9644a"); } } },
  drawCard: function(S){ var v = S.v, b = this.cardBox(S), gold = v.end && v.end.clean; box(b.x + 1, b.y + b.h + 1, b.w + 1, 1, "rgba(59,36,25,.25)"); ob(b.x, b.y, b.w, b.h, gold ? "#ffd65c" : "#fff6e0"); 
    for (var i = 0; i < v.n; i++){ var q = this.slot(S, i), now = i === v.i && !v.card[i]; box(q[0], q[1], 6, 5, gold ? "#fff1b8" : now ? "#f6c96a" : "#e2cfae"); if (!now) box(q[0] + 1, q[1] + 1, 4, 3, gold ? "#fff1b8" : "#f0e2c4"); else box(q[0] + 1, q[1] + 1, 4, 3, "#fffcf0"); if (v.card[i] === "ok" && !(v.fly && v.fly.i === i)) star(q[0] + 1, q[1], "#d9644a"); } }
});
})(window.LessonScenes);
