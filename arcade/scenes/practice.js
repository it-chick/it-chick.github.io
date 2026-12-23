/* Practice: a garden bed with a plant for every question. The chick walks along the path with its watering can, the frog keeps it company.
   Right: water, and the plant grows and blooms. Wrong: a small green sprout, which needs more time. Three right in a row: a butterfly comes, five: a shimaenaga.
   Everything on the picture comes from v.pl (the plants), v.i (the question) and v.streak; step() only eases the drawing toward them. */
(function(L){
var P = L.P, REACH = 23, BASE = 41;   /* from the middle of the chick to the water; the chick's feet */
/* the flowers, 11 px wide: P petal, h light, p shade, Y and o the middle */
var SHAPES = {
  daisy: ["...KKKKK...", "..KPPKPPK..", ".KKPPpPPKK.", "KPhpPpPpPPK", "KPPPYYYPPPK", "KKppYoYppKK", "KPPPYYYPPPK", "KPPpPpPpPPK", ".KKPPpPPKK.", "..KPPKPPK..", "...KKKKK..."],
  sun: ["...KKKKK...", ".KKPPhPPKK.", ".KPPoooPPK.", "KPPoBBBoPPK", "KPoBbBbBoPK", "KhoBBBBBoPK", "KPoBbBbBoPK", "KPPoBBBoPPK", ".KPPoooPPK.", ".KKPPPPPKK.", "...KKKKK..."],
  tulip: ["KK...K...KK", "KPK.KPK.KPK", "KPPKPhPKPPK", "KPhPPhPPPpK", "KPhPPPPPPpK", "KPhPPPPPPpK", "KPPPPPPPPpK", ".KPPPPPPpK.", "..KPPPPpK..", "...KKKKK..."],
  pom: ["...KKKKK...", ".KKPhhPPKK.", ".KPhPPPpPK.", "KPhPpppPPpK", "KPPpPhPpPpK", "KPPpPPPpPpK", "KPPPpppPPpK", "KpPPPPPPppK", ".KpPPPPppK.", ".KKppppPKK.", "...KKKKK..."],
  spike: ["....KKK....", "...KPhPK...", "..KhPpPhK..", "..KKpPpKK..", ".KPhKPKhPK.", "KPPpPhPpPPK", ".KpKPPPKpK.", ".KPhKpKhPK.", "KPPpPhPpPPK", "KpppPPPpppK", ".KKKKKKKKK."]};
var PINK = ["#f6968c", "#ffc9c0", "#d9776c"], WHITE = ["#fffcf0", "#ffffff", "#e2cfae"], RED = ["#e0503a", "#ffb8a0", "#b83a2c"], BLUE = ["#86b9e0", "#cfe7f7", "#5b93c6"], LILAC = ["#c0a8cc", "#e6d8ee", "#957bab"], GOLD = ["#ffd65c", "#fff1b8", "#ecaa3e"];
var KINDS = [["daisy", PINK], ["sun", GOLD], ["spike", LILAC], ["tulip", RED], ["daisy", WHITE], ["pom", BLUE], ["tulip", GOLD], ["daisy", LILAC], ["sun", GOLD], ["pom", PINK]];
var CAN = ["....KKKKK......KK", "...K.....K....KDK", "..KKKKKKKKKK.KBDK", "KKKLLLLLLLLKKBBDK", "K.KBBBBBBBBBBBKDK", "K.KBBBBBBBBBBK.KK", "KKKBBBBBBBBBK....", "..KDDDDDDDDDK....", "..KKKKKKKKKKK...."],
    POUR = ["..KKKKK..........", ".K.....K.........", "KKKKKKKKKK.......", "KLLLLLLLLKK......", "KBBBBBBBBBBK.KK..", "KBBBBBBBBBBBKBDK.", "KDBBBBBBBBBBBBDK.", ".KKDDDBBBBBBKBDDK", "...KKKKKKKKK.KKKK"],
    CANPAL = {B: "#86b9e0", L: "#cfe7f7", D: "#5b93c6"};
var STUMP = ["...KKKKKKKKKKK...", ".KKyyyyyyyyyyyKK.", "KyyyyooooooyyyyyK", "KyyyoyyyyyoyyyyyK", "KKyyyoooooyyyyyKK", "KbKKyyyyyyyyyKKdK", "KbhbKKKKKKKKKbddK", ".KhbbbdbbbbdbbdK.", "KbhbbbdbbbbdbbddK", "KKKKbbbKKKbbKKKKK", "...KKKK..KKK....."];
var FLY = [["KK...KK", "KAK.KAK", "KAAKAAK", ".KAKAK.", ".KaKaK.", "..K.K.."], ["..K.K..", ".KKKKK.", ".KAKAK.", ".KAKAK.", ".KaKaK.", "..K.K.."]];
function mirror(rows){ return rows.map(function(r){ return r.split("").reverse().join(""); }); }
var CANL = mirror(CAN), POURL = mirror(POUR);

/* where plant i grows: two rows, one back, one front, so that ten flowers have room on a narrow screen too */
function spot(S, i){ var n = S.v.n, a = 17, b = S.W - 18; return {x: Math.round(n < 2 ? S.W / 2 : a + (b - a) * i / (n - 1)), y: i % 2 ? 78 : 66}; }
/* where the chick stands for plant i, and the side its can points to (left only for the first plants, where there is no room) */
function stand(S, i){ var x = spot(S, i).x, dir = x < REACH + 13 ? -1 : 1; return {x: x - dir * REACH, dir: dir}; }
/* the frog sits behind the chick; near the left edge it sits ahead */
function frogAt(S, s){ var x = s.x - 23; return s.dir < 0 ? s.x + 24 : x >= 13 ? x : s.x + REACH + 22; }

function plant(S, i, p){
  var CP = S.CP, C = CP.C, q = spot(S, i), x = q.x, y = q.y, k = p.k, sway = S.rm ? 0 : Math.round(Math.sin(S.t * 1.7 + i * 1.3) * .8);
  P.box(x - 4, y, 9, 2, "#5f3620"); P.box(x - 3, y - 1, 7, 1, "#8f5a3a");
  if (p.st === "seed" || k <= 0){ P.box(x - 1, y - 1, 3, 1, "#ffd65c"); return; }
  if (p.st === "sprout"){ /* a fresh little plant, two leaves that move a bit: not dead, just not ready */
    var h = Math.max(1, Math.round(6 * k)); P.box(x - 1, y - h, 3, h, P.K); P.box(x, y - h, 1, h, C.bl); if (k > .5){ P.art([".KKK...KKK.", "KsllK.KllsK", "KmlllKlllmK", ".KKmmKmmKK.", "...KKlKK..."], x - 5, y - h - 4 + (sway > 0 ? 1 : 0), {l: C.bl, m: C.bm, s: C.bs}); } return; }
  var st = Math.round(3 + 10 * Math.min(1, k * 1.25)), top = y - st;
  P.box(x - 1, top, 3, st, P.K); P.box(x, top, 1, st, C.bl); 
  if (k > .3){ P.art([".KKK..", "KmllK.", ".KmmlK", "..KKKK"], x - 6, y - 6, {l: C.bl, m: C.bm}); P.art(["..KKK.", ".KllmK", "KlmmK.", "KKKK.."], x + 1, y - 8, {l: C.bs, m: C.bl}); P.box(x, top, 1, st, C.bm); }
  var c = p.c, pal = {P: c[0], h: c[1], p: c[2], Y: "#ffd65c", o: "#c98f2e", B: "#8c5c3e", b: "#5a3826"};
  if (k < .3){ P.blob(x, top, 2, 2, C.bm, P.K); return; }
  if (k < .62){ P.blob(x + sway, top - 1, 2, 3, c[0], P.K); return; }
  if (k < .85){ P.blob(x + sway, top - 1, 4, 4, c[0], P.K); P.box(x + sway - 1, top - 2, 3, 3, c[2]); return; }
  var rows = SHAPES[p.s]; P.art(rows, x - 5 + sway, top - 7 + (11 - rows.length), pal);
}
function butterfly(S, x, y, a, b, ph){ P.art(FLY[S.rm ? 0 : Math.floor(S.t * 6 + ph) % 2], x - 3, y - 3, {A: a, a: b}); }
/* the prize of a round without a miss: a rainbow over the garden, it grows from the left to the right */
function rainbow(S, k){ var cx = S.W / 2, rx = S.W * .37, cols = ["#e0503a", "#f28434", "#ffd65c", "#86c072", "#5b93c6", "#957bab"], g = S.g; g.globalAlpha = .85;
  for (var x = Math.ceil(cx - rx); x <= cx - rx + 2 * rx * k; x++) cols.forEach(function(c, j){ var R = rx - j * 2.4, d = (x - cx) / R; if (Math.abs(d) > 1) return; var y = 24 - Math.round((20 - j * 2) * Math.sqrt(1 - d * d)), d2 = (Math.abs(x - cx) + 1) / R, y2 = d2 >= 1 ? 24 : 24 - Math.round((20 - j * 2) * Math.sqrt(1 - d2 * d2)); P.box(x, y, 1, Math.max(2, y2 - y), c); });
  g.globalAlpha = 1; }
function toward(a, b, d){ return Math.abs(b - a) <= d ? b : a + (b > a ? d : -d); }

L.add("practice", {
  endTime: 1900,
  init: function(S){ var v = S.v, i; v.n = S.d.n || 10; v.pl = []; v.i = v.at = S.demo ? Math.round(v.n * .6) : 0;
    for (i = 0; i < v.n; i++) v.pl.push({st: S.demo ? "bloom" : "seed", k: S.demo ? 1 : 0, s: KINDS[i % 10][0], c: KINDS[i % 10][1]});
    v.streak = S.demo ? 3 : 0; v.mood = "rest"; v.moodT = 0; v.pour = 0; v.frogT = 0; v.frogF = 0; v.fly = S.demo ? 1 : 0; v.bird = 0; v.bow = 0; v.done = v.clean = false;
    this.resize(S); },
  resize: function(S){ var v = S.v, s = stand(S, v.at); v.x = s.x; v.fx = frogAt(S, s); v.walk = v.hop = false; },
  on: {
    question: function(S, d){ var v = S.v; v.i = Math.min(d.i, v.n - 1); v.moodT = 0; v.pour = Math.min(v.pour, .2); if (S.rm) v.frogT = 0; },
    right: function(S, d){ var v = S.v, p = v.pl[v.i]; if (!p) return; p.st = "bloom"; v.streak = d.streak || 1; v.mood = "happy"; v.moodT = 1.9; v.pour = .95; v.frogT = 1.92; v.frogF = 0;
      var x = S.rm ? stand(S, v.i).x : v.x, bx = Math.round(S.W * .4); if (v.streak >= 5 && Math.abs(x - bx) < 24) x = bx + 24; S.say(x, 17, "+1"); },   /* not on top of the bird */
    wrong: function(S){ var v = S.v, p = v.pl[v.i]; if (!p) return; p.st = "sprout"; p.k = 0; v.streak = 0; v.mood = "sad"; v.moodT = 1.1; v.pour = 0; v.frogT = 0; },
    end: function(S, d){ var v = S.v; v.done = true; v.pour = 0; v.clean = !!d.clean && v.pl.every(function(p){ return p.st === "bloom"; });
      for (var i = 0; i < 4; i++) S.burst(S.W * (.2 + i * .2), 34, ["#ffd65c", "#f6968c", "#86b9e0", "#fffcf0"], v.clean ? 12 : 7); } },
  step: function(S, dt){ var v = S.v, rm = S.rm, s, ft, go = function(a, b, sp){ return rm ? b : toward(a, b, sp * dt); };
    if (!(v.pour > 0)) v.at = v.i;                                   /* it finishes watering before it walks on */
    if (S.demo) v.pour = 1;
    s = stand(S, v.at); v.walk = !rm && Math.abs(s.x - v.x) > .5; v.x = go(v.x, s.x, v.pour > 0 ? 130 : 62);
    if (!v.walk && !S.demo) v.pour = rm ? 0 : Math.max(0, v.pour - dt);
    v.moodT = Math.max(0, v.moodT - dt); v.frogT = Math.max(0, v.frogT - dt); v.frogF += dt;
    ft = frogAt(S, s); v.hop = !rm && Math.abs(ft - v.fx) > .5; v.hopL = ft < v.fx; v.fx = go(v.fx, ft, Math.abs(v.fx - v.x) < 22 ? 80 : 56);
    v.pl.forEach(function(p){ if (p.st !== "seed") p.k = go(p.k, 1, 1.7); });
    v.fly = go(v.fly, v.streak >= 3 || v.clean ? 1 : 0, .8); v.bird = go(v.bird, v.streak >= 5 || v.clean ? 1 : 0, .8); v.bow = go(v.bow, v.clean ? 1 : 0, 1.3); },
  draw: function(S){ var v = S.v, W = S.W, CP = S.CP, s = stand(S, v.at), i, q, sx = Math.round(W * .4);
    P.lawn(S); CP.flowers(Math.round(W * .62), 0, 3); if (W > 190) CP.flowers(Math.round(W * .8), 1, 5);
    if (v.bow > 0) rainbow(S, v.bow);
    P.path(S, 24); P.tree(3, 1); P.bush(24, 5); P.tree(W - 24, 2); if (W > 210) P.bush(W - 48, 5);
    /* a stump for the bird */
    CP.shadow(sx, 22, 9, 2); P.art(STUMP, sx - 8, 13, {y: "#e0b075", o: "#c08a5c", b: "#8c5c3e", h: "#a8744f", d: "#6e4630"});
    /* the garden bed */
    P.ob(8, 58, W - 16, 22, "#a87650"); P.box(8, 58, W - 16, 1, "#c98f5c"); P.box(11, 60, W - 22, 19, "#7a4a2e"); for (i = 0; 14 + i * 9 < W - 18; i++) P.box(14 + i * 9, 62 + (i * 7) % 15, 4, 1, "#673c24");
    /* the bird: it flies in from the left and sits on the stump */
    if (v.bird >= 1) P.critter(S, "shimaenaga", v.done && !S.rm ? "happy" : "rest", sx, 17, {shadow: false, phase: 1}); else if (v.bird > 0){ var e = L.ease.out(v.bird); P.critter(S, "shimaenaga", "move", sx - (1 - e) * (sx + 16), 22 - (1 - e) * 10, {flip: v.streak < 5 && !v.clean, shadow: false}); }
    /* the frog; when it has to pass the chick, it plays leapfrog */
    var near = Math.abs(v.fx - v.x) / 20, lift = near < 1 ? Math.round(23 * (1 - near * near)) : 0;
    var frog = function(){ if (v.hop) P.critter(S, "frog", "move", v.fx, BASE - 1 - lift, {flip: v.hopL, shadow: !lift}); else if (v.frogT > 0 || v.done) P.critter(S, "frog", "happy", v.fx, BASE - 1, v.done || S.rm ? {} : {f: Math.floor(v.frogF / .08)}); else P.critter(S, "frog", "rest", v.fx, BASE - 1); };
    if (!lift) frog();
    P.chick(S, v.done && !v.walk ? "cheer" : v.moodT > 0 && v.mood === "sad" ? "sad" : v.walk ? "walk" : v.moodT > 0 || S.demo ? "happy" : "rest", v.x, BASE);
    /* the can: in its wing, or on the ground when the work is done */
    var pour = v.pour > 0 && !v.walk, r = s.dir > 0, X = Math.round(v.x) + (r ? 8 : -25), bob = v.walk ? Math.floor(S.t * 7) % 2 : 0, cy = v.done ? BASE - 9 : 27 + (pour ? 1 : 0) - bob;
    if (v.done) CP.shadow(X + 8, BASE - 1, 7, 2);
    P.art(pour ? (r ? POUR : POURL) : r ? CAN : CANL, X + (v.done ? s.dir * 3 : 0), cy, CANPAL);
    if (lift) frog();
    q = spot(S, v.at);
    if (pour) for (i = 0; i < 9; i++){ var t = (S.t * 1.9 + i * .111) % 1, dy = 37 + t * (q.y - 40); P.box(q.x + (i * 2) % 5 - 2 , dy, 1, 3, i % 3 ? "#5b93c6" : "#86b9e0"); if (t > .85){ P.box(q.x - 5 - i % 2, q.y - 2, 1, 1, "#86b9e0"); P.box(q.x + 5 + i % 2, q.y - 3, 1, 1, "#86b9e0"); } }
    for (i = 0; i < v.n; i += 2) plant(S, i, v.pl[i]); for (i = 1; i < v.n; i += 2) plant(S, i, v.pl[i]);
    /* visitors over the flowers */
    if (v.fly > 0){ var up = (1 - v.fly) * -60, a = S.rm ? 1 : S.t; butterfly(S, W * .3 + Math.sin(a * .5) * W * .16, 48 + Math.sin(a * 1.9) * 4 + up, "#ffd65c", "#f28434", 0);
      if (v.clean || v.streak >= 7) butterfly(S, W * .72 + Math.sin(a * .43 + 2) * W * .15, 49 + Math.sin(a * 1.6 + 1) * 4 + up, "#cfe7f7", "#86b9e0", 1); }
    if (v.bow > 0 && !S.rm) for (i = 0; i < 16; i++) P.box((i * 47 + Math.sin(S.t * 2 + i) * 5 + W) % W, (S.t * (16 + i % 4 * 5) + i * 23) % 90 - 4, 2, i % 2 + 1, ["#f6968c", "#fffcf0", "#ffd65c", "#c0a8cc"][i % 4]);
  }
});
})(window.LessonScenes);
