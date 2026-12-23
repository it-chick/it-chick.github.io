/* Boss Battle: an animal has run off with ten lesson pages and sits on its favorite thing, the pages floating around it.
   A right answer: the chick sends a sparkle, the boss is startled for a moment and drops a page or more, which fly to the chick's pile. A wrong one: the boss giggles.
   Won: it brings itself along as a friend. Lost: it trots off with the pages it still has.
   The pages always follow hp (10 hp = one page), whatever happened before: v.want is the truth, everything else eases toward it. */
(function(L){
var P = L.P, K = P.K, box = P.box, ob = P.ob, art = P.art, N = 10, GY = 61, FEET = 77;
var ACC = ["#d9644a", "#5b93c6", "#ecaa3e", "#5e9e58", "#a688c0", "#f6968c"];
/* rest pictures that look to the right and have to be turned; the others look at us */
var TURN = /dachshund|wolf|hedgehog|squirrel|uribo|fox|duck|husky|cat/;
/* giggling in one place: [first frame, how many frames, back again?, dx to take out]. Some happy dances run or jump about, which has no room on a prop */
var GIG = {uribo: [10, 5, 1, 0], hedgehog: [0, 8, 0, 6], wolf: [0, 8, 0, 0], cat2: [8, 14, 0, 0], cat0: [0, 12, 0, 5], owl: [0, 16, 0, 0], fox: [0, 10, 0, 0], frog: [0, 13, 0, 0]};
/* the friend at the end: where its dance starts, and how much more room it needs beside the chick */
var DANCE = {fox: [8, 0], wolf: [6, 0], husky: [6, 0], owl: [28, 6], uribo: [10, 12], hedgehog: [42, 10], cat0: [4, 4], frog: [2, 0], duck: [0, 2], hen: [0, 5], cat2: [8, 3]};
var SEASON = [
  {d: "#c9728a", m: "#f0a3b4", l: "#fbc9d2", s: "#fff0f2", bit: "#fbc9d2"},   /* spring: blossom */
  {d: "#3f7a46", m: "#5e9e58", l: "#86c072", s: "#b9e19c", bit: "#fff6e0"},   /* summer */
  {d: "#b0552c", m: "#dd8238", l: "#f2b04e", s: "#ffdd8a", bit: "#f2a040"},   /* fall */
  {d: "#4d7f78", m: "#8fb9b4", l: "#dcecec", s: "#ffffff", bit: "#ffffff"}];  /* winter: frost */
function bits(rows, x, y, c){ art(rows, x, y, {"#": c}); }
function blobs(list, x, y, c){ list.forEach(function(q){ P.blob(x + q[0], y + q[1], q[2] + 1, q[3] + 1, K); }); list.forEach(function(q){ P.blob(x + q[0], y + q[1], q[2], q[3], c); }); }
function on(S, n, every){ return S.rm ? n % 2 : Math.floor(S.t * every + n * 1.7) % 3 > 0; }
function tree(S, x, y, c){ var CP = S.CP; CP.shadow(x + 10, y + 18, 7, 2); box(x + 8, y + 12, 4, 7, "#8c5c3e"); box(x + 8, y + 12, 1, 7, K); box(x + 11, y + 12, 1, 7, K); box(x + 9, y + 13, 1, 4, "#a8744f");
  CP.blob(x + 10, y + 8, 9, 7, c.d, K); CP.blob(x + 9, y + 7, 7, 5, c.m); CP.blob(x + 7, y + 5, 4, 3, c.l); box(x + 5, y + 4, 2, 1, c.s); box(x + 13, y + 9, 1, 1, c.l); box(x + 12, y + 5, 2, 1, c.l); }
function water(S, x, y, rx, ry){ P.blob(x, y, rx, ry, "#86b9e0", K); P.blob(x, y + 1, rx - 3, ry - 2, "#5b93c6"); [[-.6, -3], [.3, -2], [-.15, 3]].forEach(function(q, i){ var s = on(S, i, 1.5) ? 1 : 0; box(x + q[0] * rx + s, y + q[1], 5, 1, "#cfe7f7"); }); }
function book(x, y, w, h, c, dark){ ob(x, y, w, h, c); box(x + w - 3, y + 1, 3, h - 2, "#fff6e0"); box(x + w - 3, y + (h >> 1), 3, 1, "#c4a77c"); box(x + 3, y, 2, h, dark || "#ffd65c"); box(x, y + h - 1, w - 3, 1, "rgba(43,26,18,.22)"); }
function block(x, y, w, h, c){ ob(x, y, w, h, c); box(x, y, w, 1, "rgba(255,252,240,.55)"); box(x, y + h - 1, w, 1, "rgba(43,26,18,.22)"); }

/* ---------- what each boss sits on. h: its feet above the ground; draw(S, x, ac, n): x = the middle, ac = the unit's color; front: drawn over the boss ---------- */
var PROPS = {
  dachshund: {h: 15, draw: function(S, x, ac){ var B = [[-21, -5, 9, 5], [21, -5, 9, 5], [-9, -7, 14, 7], [10, -7, 14, 7], [0, -10, 16, 6]]; blobs(B, x, GY, "#8c5c3e");
    [[-22, -8], [-12, -12], [6, -14], [16, -10], [-4, -8], [22, -6]].forEach(function(q){ box(x + q[0], GY + q[1], 4, 1, "#b58359"); box(x + q[0] + 1, GY + q[1] - 1, 2, 1, "#b58359"); }); [[-17, -4], [8, -9], [-7, -5]].forEach(function(q){ box(x + q[0], GY + q[1], 3, 2, "#6e4630"); });
    [ac, "#ffd65c", ac === "#5b93c6" ? "#d9644a" : "#5b93c6"].forEach(function(c, k){ var X, at = function(X){ return GY - 5 + k * 3 + Math.round(2 * Math.sin(X / 5 + k * 2)); }; for (X = 0; X < 50; X++) box(x - 27 + X, at(X) - 1, 1, 4, K); for (X = 0; X < 50; X++) box(x - 27 + X, at(X), 1, 2, c); ob(x + 23, at(49) - 1, 4, 4, "#fffcf0"); box(x + 27, at(49), 2, 1, K); box(x + 27, at(49) + 2, 2, 1, K); }); }},
  redpanda: {h: 13, draw: function(S, x, ac){ var sw = S.rm ? 0 : Math.round(Math.sin(S.t * 1.3));
    [[17, 27], [23, 34], [29, 20]].forEach(function(q, i){ var X = x + q[0]; for (var y = 0; y < q[1]; y += 7){ ob(X, GY - y - 6, 3, 6, i % 2 ? "#5e9e58" : "#86c072"); box(X, GY - y - 6, 1, 6, "#b9e19c"); } [[-6, 6], [4, 11], [-5, 17]].forEach(function(l, j){ var lx = X + l[0] + sw, ly = GY - q[1] + l[1]; if (i !== 1 && j === 2) return; box(lx - 1, ly - 1, 7, 4, K); box(lx, ly, 5, 2, j % 2 ? "#5e9e58" : "#86c072"); }); });
    [[-17, -5, 5], [-7, -5, 5], [3, -5, 5], [13, -5, 5], [-12, -11, 5], [-2, -11, 5], [8, -11, 5]].forEach(function(q){ P.blob(x + q[0], GY + q[1] + 1, 5, 4, "#86c072", K); P.blob(x + q[0], GY + q[1] + 1, 2, 2, "#dcefc0", "#5e9e58"); }); box(x - 16, GY - 14, 28, 1, K);
    /* a little robot that watches */ var X = x - 31, up = on(S, 2, 1) ? 1 : 0; ob(X + 1, GY - 5, 7, 5, ac); ob(X, GY - 13 - up, 9, 7, "#cfe7f7"); box(X + 2, GY - 11 - up, 2, 2, K); box(X + 6, GY - 11 - up, 2, 2, K); box(X + 3, GY - 8 - up, 4, 1, "#d9644a"); box(X + 4, GY - 17 - up, 1, 3, K); box(X + 3, GY - 18 - up, 3, 2, on(S, 1, 3) ? "#ffd65c" : "#ecaa3e"); }},
  wolf: {h: 16, draw: function(S, x, ac){ [-26, 1].forEach(function(o, k){ ob(x + o, GY - 15, 25, 15, "#4a4f6e"); box(x + o, GY - 15, 25, 1, "#7d84ab"); for (var r = 0; r < 3; r++){ var y = GY - 13 + r * 4; box(x + o + 2, y, 21, 3, "#2b2f47"); box(x + o + 3, y + 1, 7, 1, "#6d749b"); for (var i = 0; i < 3; i++) box(x + o + 13 + i * 3, y + 1, 2, 1, on(S, r * 3 + i + k * 5, 2.4) ? ["#86c072", ac, "#ffd65c"][i] : "#454b6e"); } }); box(x - 24, GY, 3, 1, K); box(x + 21, GY, 3, 1, K); }},
  hedgehog: {h: 15, draw: function(S, x, ac){ [["#5b93c6", ["..#", ".#.", ".#.", "#..", ".#.", ".#.", "..#"]], [ac, [".#.", ".#.", "...", ".#.", ".#.", "#..", "..."]], ["#a688c0", ["#..", ".#.", ".#.", "..#", ".#.", ".#.", "#.."]]].forEach(function(q, i){ var X = x - 25 + i * 17; block(X, GY - 14, 16, 14, q[0]); box(X + 3, GY - 12, 10, 10, "#fffcf0"); bits(q[1], X + 6, GY - 11, K); });
    ob(x + 27, GY - 7, 8, 7, "#86c072"); bits(["#..", ".#.", "#.."], x + 29, GY - 5, "#fffcf0"); }},
  squirrel: {h: 12, draw: function(S, x, ac){ box(x - 34, GY, 68, 1, K); ob(x - 13, GY - 11, 27, 11, "#8c5c3e"); box(x - 13, GY - 11, 27, 3, "#e0b075"); box(x - 7, GY - 10, 15, 1, "#c08a5c"); [-10, -3, 4, 10].forEach(function(o, i){ box(x + o, GY - 6 + i % 2 * 2, 1, 4, "#6e4630"); });
    [[-32, 1], [-23, 2], [17, 3], [26, 4]].forEach(function(q){ for (var i = 0; i < q[1]; i++) P.acorn(x + q[0], GY - 7 - i * 6); }); }},
  owl: {h: 16, draw: function(S, x, ac){ book(x - 20, GY - 5, 42, 5, "#5b93c6"); book(x - 17, GY - 10, 36, 4, ac, "#fff6e0"); book(x - 19, GY - 15, 34, 4, "#5e9e58"); /* an open book in front */ var X = x - 32; ob(X, GY - 5, 5, 6, "#fff6e0"); ob(X + 6, GY - 5, 5, 6, "#fff6e0"); [0, 2, 4].forEach(function(j){ box(X + 1, GY - 4 + j, 3, 1, "#c4a77c"); box(X + 7, GY - 4 + j, 3, 1, "#c4a77c"); }); ob(x + 25, GY - 7, 5, 7, "#fff6e0"); var fl = on(S, 0, 5) ? 0 : 1; box(x + 26, GY - 12 + fl, 3, 4 - fl, "#f28434"); box(x + 27, GY - 11 + fl, 1, 2, "#ffe89a"); }},
  otter: {h: 9, draw: function(S, x, ac){ water(S, x, GY - 2, 34, 7); P.blob(x + 1, GY - 5, 14, 5, "#a5a8c0", K); P.blob(x - 1, GY - 6, 10, 3, "#c9ccd6"); box(x - 6, GY - 8, 6, 1, "#eceef4"); /* the phone, dry on its own stone */ P.blob(x + 25, GY - 3, 6, 3, "#a5a8c0", K); ob(x + 22, GY - 16, 7, 12, "#3f3740"); box(x + 23, GY - 15, 5, 9, on(S, 1, .8) ? "#cfe7f7" : "#e3f4fb"); box(x + 24, GY - 13, 3, 2, ac); box(x + 24, GY - 10, 3, 1, "#5b93c6"); box(x + 25, GY - 5, 1, 1, "#fffcf0"); box(x - 27, GY - 4, 2, 5, "#5e9e58"); box(x - 24, GY - 7, 2, 7, "#5e9e58"); box(x - 24, GY - 11, 2, 4, "#8c5c3e"); }},
  uribo: {h: 15, draw: function(S, x, ac){ book(x - 22, GY - 7, 42, 7, ac === "#5b93c6" ? "#d9644a" : "#5b93c6"); book(x - 19, GY - 14, 36, 6, ac); ob(x - 6, GY - 13, 14, 4, "#fff6e0"); box(x - 4, GY - 12, 10, 1, "#8c5c3e"); box(x - 2, GY - 10, 6, 1, "#c4a77c");
    [[-34, 0, "#ffd65c", [".#.", "#.#", "###", "#.#", "#.#"]], [23, 0, "#86c072", ["##.", "#.#", "##.", "#.#", "##."]], [24, 10, "#f6968c", [".##", "#..", "#..", "#..", ".##"]]].forEach(function(q){ block(x + q[0], GY - 9 - q[1], 9, 9, q[2]); bits(q[3], x + q[0] + 3, GY - 7 - q[1], K); }); }},
  fox: {h: 13, draw: function(S, x, ac){ ob(x - 22, GY - 12, 40, 12, "#a87650"); box(x - 22, GY - 12, 40, 1, "#c98f5c"); box(x - 22, GY - 6, 40, 1, "#7a4e34"); [-18, 11].forEach(function(o){ box(x + o, GY - 12, 3, 12, "#7a4e34"); }); ob(x - 5, GY - 8, 7, 5, ac); box(x - 2, GY - 6, 1, 2, K);
    /* the globe: made-up land that turns slowly */ var X = x + 28, Y = GY - 14, r = S.rm ? 0 : Math.floor(S.t * 2) % 16; box(X - 4, GY - 2, 9, 2, K); box(X - 1, GY - 6, 3, 5, K); box(X, GY - 6, 1, 4, "#c08a5c"); P.blob(X, Y, 8, 8, "#86b9e0", K); S.g.save(); for (var i = 0; i < 2; i++) [[0, -5, 5, 4], [2, -1, 4, 5], [8, -3, 4, 3], [9, 2, 5, 3]].forEach(function(q){ for (var a = 0; a < q[2]; a++) for (var b = 0; b < q[3]; b++){ var px = (q[0] + a + r) % 16 - 8 + i * 16, py = q[1] + b; if (px * px + py * py < 45) box(X + px, Y + py, 1, 1, "#5e9e58"); } }); S.g.restore(); box(X - 4, Y - 5, 2, 1, "#fffcf0"); box(X - 5, Y - 4, 1, 1, "#fffcf0"); box(X + 7, Y - 7, 2, 2, K); }},
  tanuki: {h: 14, draw: function(S, x, ac){ [["#fff6e0", ["#....", "#....", "#....", "#....", "#...#", ".###."]], [ac, ["...#.", "..#..", ".#...", ".#...", "..#..", "...#."]], ["#fff6e0", [".###.", "#...#", "....#", "....#", "...#.", ".##.."]]].forEach(function(q, i){ var X = x - 20 + i * 14; block(X, GY - 13, 13, 13, q[0]); bits(q[1], X + 4, GY - 10, K); });
    /* the sign */ box(x + 27, GY - 12, 4, 12, K); box(x + 28, GY - 12, 2, 12, "#8c5c3e"); ob(x + 21, GY - 27, 15, 16, "#fffcf0"); box(x + 19, GY - 29, 19, 3, K); box(x + 20, GY - 29, 17, 2, "#5e9e58"); bits([".....#.....", ".########..", ".....#.....", "....##.....", "...######..", "..#..#..##.", ".#...#.#..#", ".#...##...#", ".#..##....#", "..##....##."], x + 23, GY - 24, K); }},
  duck: {h: 15, draw: function(S, x, ac){ water(S, x + 14, GY - 2, 22, 6); ob(x - 17, GY - 13, 31, 14, "#a86f3a"); box(x - 17, GY - 13, 31, 2, "#c98f52"); [-14, 8].forEach(function(o){ box(x + o, GY - 13, 3, 14, "#7a4e34"); }); box(x - 17, GY - 7, 31, 1, K); ob(x - 3, GY - 8, 4, 3, "#ffd65c"); [[-10, -4, ac], [3, -11, "#86b9e0"], [2, -3, "#f6968c"]].forEach(function(q){ box(x + q[0], GY + q[1], 4, 3, q[2]); }); ob(x + 15, GY - 9, 3, 4, "#7a4e34"); [[30, -5], [33, -8]].forEach(function(q){ box(x + q[0], GY + q[1], 2, 6, "#5e9e58"); box(x + q[0], GY + q[1] - 4, 2, 4, "#8c5c3e"); }); }},
  shimaenaga: {h: 20, draw: function(S, x, ac){ ob(x + 20, GY - 27, 9, 28, "#8c5c3e"); box(x + 21, GY - 26, 2, 25, "#a8744f"); box(x + 25, GY - 18, 1, 5, "#6e4630"); box(x + 27, GY - 9, 1, 5, "#6e4630"); P.blob(x + 24, GY - 27, 5, 2, "#e0b075", K); box(x + 16, GY, 17, 1, K);
    ob(x - 24, GY - 19, 44, 4, "#8c5c3e"); box(x - 24, GY - 19, 45, 1, "#a8744f"); ob(x - 29, GY - 21, 5, 3, "#86c072"); ob(x - 27, GY - 16, 4, 2, "#5e9e58"); box(x + 19, GY - 18, 2, 3, "#8c5c3e");
    [[-19, ac, 8], [-5, "#fff6e0", 6], [8, "#ffd65c", 7]].forEach(function(q, i){ var s = S.rm ? 0 : Math.round(Math.sin(S.t * 1.6 + i * 2)); box(x + q[0] + 4, GY - 14, 1, 4, K); ob(x + q[0] + s, GY - 10, 9, 5, q[1]); box(x + q[0] + 2 + s, GY - 8, q[2] - 3, 1, K); }); }},
  husky: {h: 13, draw: function(S, x, ac){ ob(x - 23, GY - 12, 43, 3, "#c98f52"); box(x - 23, GY - 12, 43, 1, "#e0b075"); [-17, -4, 9].forEach(function(o){ ob(x + o, GY - 8, 2, 5, "#8c5c3e"); }); ob(x - 28, GY - 2, 54, 2, ac); box(x - 30, GY - 4, 3, 3, K); box(x - 31, GY - 7, 2, 4, K); box(x - 30, GY - 6, 1, 4, ac); ob(x + 22, GY - 25, 2, 22, "#8c5c3e");
    /* flags of no country: plain colors, dots and a star */ [[-25, "#5b93c6", 0], [-17, "#ffd65c", 1], [-9, "#86c072", 2]].forEach(function(q, i){ var w = S.rm ? 0 : Math.round(Math.sin(S.t * 5 + i)) > 0 ? 1 : 0; ob(x + 25, GY + q[1 - 1], 9, 5, q[1]); box(x + 25 + w, GY + q[0] + 2, 3, 1, "#fffcf0"); box(x + 30, GY + q[0] + 1 + w, 2, 2, "#fffcf0"); }); }},
  frog: {h: 9, draw: function(S, x, ac){ water(S, x, GY - 2, 34, 7); P.blob(x, GY - 5, 15, 4, "#3f7a46", K); P.blob(x, GY - 6, 13, 3, "#5e9e58"); box(x - 8, GY - 8, 9, 1, "#86c072"); box(x + 6, GY - 5, 5, 1, "#3f7a46"); P.blob(x + 24, GY - 1, 7, 2, "#5e9e58", K); P.blob(x - 25, GY - 3, 5, 2, "#5e9e58", K); ob(x - 27, GY - 7, 4, 2, ac); box(x - 26, GY - 8, 2, 1, "#fffcf0");
    /* the microphone */ box(x - 17, GY - 5, 7, 2, K); box(x - 14, GY - 17, 1, 12, K); box(x - 13, GY - 18, 2, 1, K); ob(x - 17, GY - 23, 5, 5, "#c9ccd6"); box(x - 16, GY - 22, 1, 1, "#fffcf0"); box(x - 15, GY - 20, 1, 1, "#8a8fa8"); box(x - 13, GY - 22, 1, 1, "#8a8fa8"); box(x - 17, GY - 18, 5, 1, "#d9644a"); }},
  cat2: {h: 16, draw: function(S, x, ac){ [[-25, "#d9644a"], [-8, ac === "#d9644a" ? "#5e9e58" : ac], [9, "#5b93c6"]].forEach(function(q, i){ var X = x + q[0]; ob(X, GY - 11, 15, 11, "#c9ccd6"); box(X + 1, GY - 11, 2, 11, "#eceef4"); box(X, GY - 7, 15, 4, q[1]); ob(X, GY - 13, 15, 2, q[1]); [[2, 4], [6, 2], [11, 5]].forEach(function(d){ box(X + d[0] + i % 2, GY - 11, 2, d[1], q[1]); }); }); ob(x - 26, GY - 15, 51, 1, "#c98f52");
    /* a brush and what it did */ box(x + 27, GY - 3, 8, 3, K); box(x + 28, GY - 2, 6, 2, "#ffd65c"); box(x + 29, GY - 14, 3, 11, K); box(x + 30, GY - 13, 1, 7, "#c98f52"); ob(x + 29, GY - 18, 3, 4, "#ffd65c"); box(x - 34, GY - 1, 7, 2, "#d9644a"); box(x - 32, GY - 2, 3, 1, "#d9644a"); }},
  hen: {h: 16, draw: function(S, x, ac){ ob(x - 26, GY - 15, 52, 3, "#c98f52"); box(x - 26, GY - 15, 52, 1, "#e0b075"); ob(x - 23, GY - 11, 12, 11, "#a87650"); ob(x - 21, GY - 10, 8, 3, "#c98f5c"); ob(x - 21, GY - 5, 8, 3, "#c98f5c"); box(x - 18, GY - 9, 2, 1, K); box(x - 18, GY - 4, 2, 1, K); ob(x + 20, GY - 11, 3, 11, "#a87650"); ob(x - 8, GY - 11, 27, 2, "#a87650");
    /* ink and feather on one side, paper on the other */ ob(x + 15, GY - 20, 7, 4, ac); box(x + 17, GY - 22, 3, 2, K); var w = S.rm ? 0 : Math.round(Math.sin(S.t * 1.8) * .6); [[0, 0], [1, 2], [2, 4], [3, 6]].forEach(function(q){ box(x + 18 + q[0] + (q[0] > 1 ? w : 0), GY - 24 - q[1], 3, 3, K); }); [[0, 0], [1, 2], [2, 4], [3, 6]].forEach(function(q){ box(x + 19 + q[0] + (q[0] > 1 ? w : 0), GY - 24 - q[1], 1, 2, "#fffcf0"); }); ob(x - 24, GY - 17, 10, 1, "#fff6e0"); ob(x - 23, GY - 19, 10, 1, "#fff6e0"); }},
  cat0: {h: 7, draw: function(S, x, ac){ P.blob(x, GY - 9, 21, 4, "#7a4e34", K); P.blob(x, GY - 8, 19, 3, "#f6968c"); S.g.drawImage(S.CP.yarn(ac, 12), x + 26, GY - 11); S.g.drawImage(S.CP.yarn("#ffd65c", 10), x - 35, GY - 8); },
    front: function(S, x, ac){ for (var j = 0; j < 9; j++){ var w = 42 - (j > 5 ? (j - 5) * 2 : 0), X = x - (w >> 1), y = GY - 8 + j; box(X - 1, y, w + 2, 1, K); box(X, y, w, 1, "#a86f3a"); if (j < 8) for (var i = 0; i < w - 3; i++) if ((Math.floor(i / 4) + (j >> 1)) % 2) box(X + i, y, 1, 1, j % 2 ? "#c98f52" : "#e0b075"); } box(x - 19, GY + 1, 38, 1, K); ob(x - 22, GY - 9, 44, 2, "#c98f52"); box(x - 22, GY - 9, 44, 1, "#e0b075"); ob(x - 15, GY - 7, 5, 4, ac); }}
};
/* ---------- something small beside the prop, different from unit to unit ---------- */
var EXTRA = [
  function(S, x, ac){ [[0, 0, 3], [6, 1, 2]].forEach(function(q){ box(x + q[0] - 1, GY - 4 + q[1], 3, 4, "#fff6e0"); P.blob(x + q[0], GY - 5 + q[1], q[2] + 1, q[2], ac, K); box(x + q[0] - 1, GY - 6 + q[1], 1, 1, "#fffcf0"); box(x + q[0] + 1, GY - 5 + q[1], 1, 1, "#fffcf0"); }); },
  function(S, x, ac){ var s = S.rm ? 0 : Math.round(Math.sin(S.t * 1.4) * 1.4); for (var i = 0; i < 12; i++) box(x + 2 + Math.round(s * i / 12), GY - i, 1, 1, K); P.blob(x + 2 + s, GY - 17, 5, 6, ac, K); box(x + s, GY - 20, 2, 2, "#fffcf0"); },
  function(S, x, ac){ box(x + 2, GY - 11, 1, 12, K); var a = !S.rm && Math.floor(S.t * 3) % 2; (a ? [[-3, -2, 5, 4], [2, -1, 5, 4], [0, -5, 4, 5], [1, 1, 4, 5]] : [[-3, -4, 5, 4], [3, 0, 5, 4], [2, -5, 4, 5], [-1, 1, 4, 5]]).forEach(function(q){ box(x + q[0], GY - 13 + q[1], q[2], q[3], K); box(x + q[0] + 1, GY - 12 + q[1], q[2] - 2, q[3] - 2, q[2] > 4 ? ac : "#ffd65c"); }); box(x + 1, GY - 12, 2, 2, "#fffcf0"); },
  function(S, x, ac){ ob(x - 1, GY - 5, 7, 5, "#c7734c"); box(x - 2, GY - 7, 9, 2, K); box(x - 1, GY - 6, 7, 1, "#e0956c"); box(x + 2, GY - 12, 1, 5, "#3f7a46"); box(x, GY - 10, 2, 1, "#5e9e58"); box(x - 1, GY - 17, 7, 6, K); box(x, GY - 16, 5, 4, ac); box(x, GY - 16, 1, 1, "#fffcf0"); box(x + 2, GY - 16, 1, 1, "#ffd65c"); },
  function(S, x){ P.blob(x + 2, GY - 4, 6, 5, "#f28434", K); box(x + 2, GY - 7, 1, 7, "#d06a28"); box(x - 1, GY - 6, 1, 5, "#d06a28"); box(x + 5, GY - 6, 1, 5, "#d06a28"); box(x + 2, GY - 11, 2, 3, "#3f7a46"); },
  function(S, x, ac){ box(x + 2, GY - 10, 2, 11, K); ob(x - 2, GY - 15, 11, 6, "#c98f52"); box(x - 1, GY - 13, 6, 1, ac); box(x + 5, GY - 14, 1, 3, ac); box(x + 6, GY - 13, 1, 1, ac); }
];

/* one stolen page, a little smaller than P.page so that ten of them have room */
function page(x, y){ x = Math.round(x); y = Math.round(y); ob(x - 3, y - 4, 6, 7, "#fff6e0"); box(x - 2, y - 3, 4, 1, "#c4a77c"); box(x - 2, y - 1, 4, 1, "#c4a77c"); box(x - 2, y + 1, 2, 1, "#c4a77c"); }
function loopF(q, f){ if (!q) return f; var m = q[1]; if (q[2]){ var p = 2 * m - 2, k = f % p; return q[0] + (k < m ? k : p - k); } return q[0] + f % m; }
/* how much of the picture can be seen: on the narrowest phones the canvas (at least 150 wide) is a little wider than its frame */
function seen(S){ var c = S.g.canvas, el = c.parentNode, w = el && el.clientWidth, z = parseFloat(c.style.width) / S.W; return w && z ? Math.min(S.W, Math.floor(w / z)) : S.W; }
function clamp(k){ return Math.max(0, Math.min(1, k)); }
function meet(S){ var v = S.v, w = S.CR.size(v.cr)[0], q = DANCE[v.cr] || [0, 0], c = Math.max(42, Math.round(S.W * .36)); return {c: c, b: c + 13 + Math.round(w / 2) + q[1]}; }

L.add("boss", {
  endTime: 2200,
  init: function(S){ var v = S.v, d = S.d, look = d.look || 0, n = d.n || 1, h = 0; v.cr = PROPS[d.critter] && S.CR.has(d.critter) ? d.critter : "dachshund"; String(d.track || "").split("").forEach(function(c){ h += c.charCodeAt(0); });
    v.ac = ACC[(n + (look >> 4) % 2 * 3) % 6]; v.sea = SEASON[S.demo ? 1 : (n + h) % 4]; v.extra = EXTRA[(n * 5 + (look >> 6)) % 6]; v.snow = v.sea === SEASON[3];
    v.want = S.demo ? 4 : 0; v.got = v.want; v.shots = []; v.oops = v.gig = v.dizzy = v.cast = v.glad = 0; v.end = null; v.pg = []; for (var i = 0; i < N; i++) v.pg.push({k: i < v.got ? 1 : 0, a: null}); this.step(S, 0); },
  bx: function(S){ return Math.min(seen(S) - 46, Math.round(S.W * .72)); }, cx: function(S){ return Math.max(34, Math.round(S.W * .2)); },
  on: {
    question: function(S){ if (S.rm){ var v = S.v; v.oops = v.gig = v.dizzy = v.glad = 0; } },
    right: function(S, d){ var v = S.v; v.want = Math.max(v.want, Math.min(N, N - Math.ceil(Math.max(0, d.hp == null ? 100 : d.hp) / N))); v.gig = v.dizzy = 0; v.cast = .45; v.glad = 1.1; if (S.rm) v.oops = 1; else v.shots.push({k: 0}); var self = L.defs.boss; S.say(self.cx(S) + 11, 50, "+" + (d.pts || 0) * 10); },
    wrong: function(S){ var v = S.v; v.gig = v.dizzy = 1; v.glad = v.oops = 0; v.shots = []; },
    hp: function(S, d){ S.v.want = N - Math.ceil(Math.max(0, d.hp) / N); },
    end: function(S, d){ var v = S.v; v.end = {won: d.won, clean: d.clean, t: S.rm ? 9 : 0}; v.shots = []; v.gig = v.oops = 0; if (d.won){ v.want = N; v.dizzy = 0; } if (S.rm) v.dizzy = 0; } },
  step: function(S, dt){ var v = S.v, held;
    if (S.rm) v.shots = []; v.shots = v.shots.filter(function(s){ s.k += dt / .22; if (s.k < 1) return true; v.oops = .8; S.burst(L.defs.boss.bx(S) - 8, GY - PROPS[v.cr].h - 9, ["#ffd65c", "#fffcf0"], 6); return false; });
    if (!v.shots.length) v.got = v.want;
    if (!S.rm) ["oops", "gig", "dizzy", "cast", "glad"].forEach(function(k){ v[k] = Math.max(0, v[k] - dt); });
    held = N - v.got; v.pg.forEach(function(p, i){ var mine = i >= v.got, to = (i - v.got - (held - 1) / 2) * 16;
      if (mine){ p.k = 0; p.a = p.a == null || S.rm ? to : p.a + (to - p.a) * Math.min(1, dt * 7); } else if (p.a == null) p.a = 0;
      if (!mine) p.k = S.rm ? 1 : Math.min(1, p.k + dt / (.42 + (v.got - 1 - i) * .06)); });
    if (v.end) v.end.t += dt; },
  /* where the boss is and what it does: a pure function of the state, so a jump in time cannot break it */
  boss: function(S){ var v = S.v, e = v.end, x = this.bx(S), y = GY + 1 - PROPS[v.cr].h, b = {x: x, y: y, m: "rest", f: S.rm ? 0 : Math.floor(S.t / .08), flip: TURN.test(v.cr), home: true}, k;
    if (e && e.won){ var M = meet(S).b, t = e.t; if (t < .25){ b.m = "rest"; return b; } b.flip = true; b.home = false;
      if (t < .5){ k = (t - .25) / .25; b.m = "move"; b.x = x - 20 * k; b.y = y + (FEET - y) * k - S.ease.hop(k, 9); } else if (t < 1.2){ k = (t - .5) / .7; b.m = "move"; b.x = x - 20 + (M - x + 20) * k; b.y = FEET; } else { b.m = "happy"; b.x = M; b.y = FEET; b.flip = TURN.test(v.cr); b.f = S.rm ? 4 : (DANCE[v.cr] || [0])[0] + Math.floor((t - 1.2) / .08); b.fx = true; if (v.cr === "hedgehog") b.x -= S.rm ? 6 : 6; } return b; }
    if (e){ var g = S.W + 50; if (e.t < .55){ this.giggle(b, v, e.t, S); return b; } b.flip = false; b.home = false; b.m = "move"; if (e.t < .85){ k = (e.t - .55) / .3; b.x = x + 14 * k; b.y = y + (FEET - 6 - y) * k - S.ease.hop(k, 8); } else { b.y = FEET - 6; b.x = x + 14 + (g - x - 14) * clamp((e.t - .85) / 1.2); } b.gone = b.x >= g; return b; }
    if (v.oops > 0){ b.m = "oops"; b.f = S.rm ? 3 : Math.floor((.8 - v.oops) / .08); if (S.rm && v.cr === "hedgehog") b.f = 8; }
    else if (v.gig > 0) this.giggle(b, v, 1 - v.gig, S);
    return b; },
  giggle: function(b, v, t, S){ var q = GIG[v.cr]; b.m = "happy"; b.f = S.rm ? (q ? q[0] + 2 : 4) : loopF(q, Math.floor(t / .08)); if (q) b.x += b.flip ? -q[3] : q[3]; },
  draw: function(S, g){ var v = S.v, W = S.W, self = L.defs.boss, x = self.bx(S), cx = self.cx(S), pr = PROPS[v.cr], b = self.boss(S), i, e = v.end, CP = S.CP;
    P.lawn(S); if (v.snow){ g.globalAlpha = .5; box(0, 0, W, S.H, "#f4f9f6"); g.globalAlpha = 1; for (i = 0; i < W / 22; i++){ var qx = (i * 53 + 9) % W, qy = 26 + (i * 23) % 30; P.blob(qx, qy, 7 + i % 3, 2, "#dce9e4"); P.blob(qx - 1, qy - 1, 5 + i % 3, 1, "#ffffff"); } }
    for (i = -1; i < W / 20 + 1; i++) tree(S, i * 20 + 4, (i & 1) ? -2 : -6, v.sea);
    [[.36, 30], [.05, 34], [.45, 46], [.92, 50]].forEach(function(q, j){ var X = Math.round(W * q[0]), c = [v.ac, "#fffcf0", "#f6968c", "#c0a8cc"][j]; if (Math.abs(X - x) < 36) return; [[0, 0], [6, 4]].forEach(function(o){ box(X + o[0], q[1] + 3 + o[1], 1, 2, "#3f7a46"); box(X + o[0] - 1, q[1] + 1 + o[1], 3, 1, c); box(X + o[0], q[1] + o[1], 1, 3, c); box(X + o[0], q[1] + 1 + o[1], 1, 1, "#ffd65c"); }); });
    if (W > 200) P.bush(Math.round(W * .42), 34);
    P.path(S, 62);
    /* beaten before: a little flag with a star says so */
    if (S.d.beaten){ var F = Math.round(cx * .55) - 4, wv = S.rm ? 0 : Math.round(Math.sin(S.t * 3)); box(F, 28, 1, 26, K); ob(F + 2, 29, 12, 8, "#5b93c6"); box(F + 14, 30 + wv, 2, 6, K); box(F + 13, 30 + wv, 2, 6, "#5b93c6"); box(F + 7, 30, 1, 6, "#ffd65c"); box(F + 5, 32, 5, 1, "#ffd65c"); box(F + 6, 33, 3, 1, "#ffd65c"); }
    CP.shadow(x, GY, 34, 3); if (!S.demo) v.extra(S, x - 47, v.ac); pr.draw(S, x, v.ac, S.d.n);
    function boss(){ P.critter(S, v.cr, b.m, b.x, b.y, {f: b.f, flip: b.flip, fx: b.m === "oops" || !!b.fx, shadow: b.home ? false : undefined}); }
    if (b.home) boss(); if (pr.front) pr.front(S, x, v.ac); if (!b.home && !b.gone) boss();
    /* the pile of pages the chick has won back */ var px = cx - 21, i2; if (v.got || v.pg[0].k > 0){ var lay = v.pg.filter(function(p){ return p.k >= 1; }).length; if (lay){ CP.shadow(px, FEET - 1, 7, 2); for (i2 = 0; i2 < lay; i2++){ var o = i2 % 3 - 1; box(px - 6 + o, FEET - 4 - i2 * 2, 13, 4, K); } for (i2 = 0; i2 < lay; i2++){ o = i2 % 3 - 1; box(px - 5 + o, FEET - 3 - i2 * 2, 11, 2, "#fff6e0"); box(px - 5 + o, FEET - 2 - i2 * 2, 11, 1, i2 ? "#c4a77c" : "#e2cfae"); } } }
    /* the chick */ var X = cx, mode = v.dizzy > 0 ? "sad" : v.glad > 0 || S.demo ? "happy" : "rest", dy = 0, h; if (v.cast > 0 && !S.rm){ h = 1 - v.cast / .45; X += Math.round(S.ease.hop(h, 9)); dy = Math.round(S.ease.hop(h, 6)); }
    if (e && e.won){ var m = meet(S), kk = clamp((e.t - .35) / .75); X = cx + (m.c - cx) * kk; mode = kk > 0 && kk < 1 ? "walk" : e.t > 1.2 ? (S.rm ? "happy" : "cheer") : "happy"; dy = 0; }
    P.chick(S, mode, X, FEET, {dy: dy});
    /* the pages: around the boss, or on their way to the pile */
    var bobT = S.rm ? 0 : S.t, bh = S.CR.size(v.cr)[1], cy = b.y - Math.max(9, 7 + (bh >> 3));
    if (!(e && e.won)) for (i = 0; i < N; i++){ var p = v.pg[i]; if (p.k >= 1 || b.gone) continue; var a = p.a * Math.PI / 180, ax = b.home ? x : b.x, out = i % 2 * 2, hx = ax + Math.sin(a) * (35 + out), hy = Math.max(9 + (2 - out), cy - Math.cos(a) * (26 + out)) + Math.round(Math.sin(bobT * 2.2 + i * 1.3)); 
      if (p.k > 0){ var u = S.ease.inout(p.k); hx += (px - hx) * u; hy = hy + (FEET - 6 - v.got * 2 - hy) * u - S.ease.hop(p.k, 16); hy = Math.max(6, hy); } page(hx, hy); }
    v.shots.forEach(function(s){ for (var j = 0; j < 4; j++){ var u = clamp(s.k - j * .13), sx = cx + 14 + (x - 18 - cx - 14) * u, sy = 62 + (cy + 4 - 62) * u - S.ease.hop(u, 6); if (j && s.k < j * .13) continue; if (j < 2){ box(sx - 2, sy, 5, 1, "#fffcf0"); box(sx, sy - 2, 1, 5, "#fffcf0"); box(sx - 1, sy - 1, 3, 3, "#ffd65c"); } else P.star(sx - 1, sy - 1, "#ffd65c"); } });
    /* blossom, leaves or snow in the air */ for (i = 0; i < 6; i++){ var ft = S.rm ? i * 1.3 : S.t * (6 + i % 3 * 2), fy = (ft + i * 17) % 60 + 14, fx = (i * 47 + 20 + Math.round(Math.sin((fy + i * 9) / 7) * 4) + (fy >> 1)) % W; if (fy < 60) box(fx, fy, v.snow ? 1 : 2, 1, v.sea.bit); }
    if (e && e.won){ m = meet(S); if (S.rm){ P.heart((m.c + m.b) / 2 - 3, 44, "#e0503a"); } else if (e.t > 1.15) for (i = 0; i < 5; i++){ var hk = e.t - 1.15 - i * .16; if (hk > 0) P.heart((m.c + m.b) / 2 - 2 + [-6, 7, 0, -13, 13][i] + Math.round(Math.sin(hk * 5 + i)), 52 - hk * 20 - i % 2 * 5, ["#e0503a", "#f6968c"][i % 2]); } } },
  poster: function(S, g){ L.defs.boss.draw(S, g); var cx = L.defs.boss.cx(S); [[18, 58], [25, 51], [33, 45]].forEach(function(q, i){ var tw = Math.floor(S.t * 4 + i) % 3 ? 0 : 1; if (S.rm) tw = 0; box(cx + q[0] - 2 + tw, q[1], 5 - tw * 2, 1, "#fffcf0"); box(cx + q[0], q[1] - 2 + tw, 1, 5 - tw * 2, "#fffcf0"); box(cx + q[0] - 1, q[1] - 1, 3, 3, "#ffd65c"); }); }
});
})(window.LessonScenes);
