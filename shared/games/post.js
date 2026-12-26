/* Parcel post (match): a game for shared/adventure.js. The chick is the mail carrier of a small village that is larger than the screen.
   One side of each pair hangs on a house, the other side is written on the parcel in the chick's wings. Walk there (tap, drag, arrow keys, WASD, or tap a sign) and knock.
   The village is painted once (A.still) and moves under the camera. Houses out of sight have a small arrow button at the edge of the stage, so nobody searches for long.
   Everything on the ground is in world pixels; cx, cy = the top left corner of the camera. */
(function(root){
"use strict";
var K = "#3b2419", CELL = 6;
var CSS = ".adv-l.post-s,.adv-l.post-m,.adv-l.post-p{margin:0;touch-action:none}" +
  ".adv-l.post-s{z-index:1}.adv-l.post-s.good{z-index:0}" +
  ".adv-l.post-m{z-index:2;width:46px;height:46px;min-height:46px;min-width:46px;padding:0}.adv-l.post-m canvas{position:static;display:block;width:46px;height:46px;image-rendering:pixelated}" +
  ".adv-l.post-m:not(.sel){background:#fff6e0}" +
  ".adv-l.post-p{z-index:3;padding:8px 34px 10px;min-height:52px;background:linear-gradient(90deg,transparent 15px,#b83a2c 15px,#d9644a 17px,#b83a2c 20px,transparent 20px),linear-gradient(270deg,transparent 15px,#b83a2c 15px,#d9644a 17px,#b83a2c 20px,transparent 20px),#dcb07c;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #b98850,inset 0 3px 0 #f0cfa0}" +
  ".adv.sm .adv-l.post-p{padding:6px 28px 9px}.adv-l.post-p.postend{background:#c8e6b0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #94c078,inset 0 3px 0 #ecf8e0}" +
  ".adv-l.post-p.postnew>span,.adv-l.post-p.postnew>small{animation:postpop .38s cubic-bezier(.3,1.5,.5,1) backwards}@keyframes postpop{0%{transform:translateY(16px) scale(.4);opacity:0}100%{transform:none;opacity:1}}" +
  "@media (prefers-reduced-motion:reduce){.adv-l.post-p.postnew>span,.adv-l.post-p.postnew>small{animation:none}}";
/* the roofs: name, main color, dark, light */
var ROOF = [["red", "#d9644a", "#a8432e", "#f08a6a"], ["blue", "#5a8fc0", "#3c6a98", "#8fc4e8"], ["green", "#5e9e58", "#3f7a46", "#8cc47a"], ["yellow", "#e0a030", "#b07818", "#ffd06a"], ["purple", "#8a5a9e", "#664078", "#b48ac4"], ["brown", "#a06c48", "#744a30", "#c8946a"]];
var PAPER = [["#dcb07c", "#f0cfa0", "#b83a2c"], ["#a8d0e8", "#d4ecf8", "#fffcf0"], ["#f6b8b0", "#ffdcd4", "#b83a2c"], ["#c8dc98", "#e6f2c4", "#8c5c3e"], ["#d8c0e4", "#efe2f6", "#e0a030"], ["#f2d68a", "#fff0b8", "#4a7fb5"]];
var NOTME = ["This isn’t for me. Thank you for asking!", "Hmm, not mine. But it looks lovely!", "That’s for another house, I think."];

/* sounds of the round, soft, with the switch of the adventure */
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var fx = {
  knock: function(){ [0, .13].forEach(function(t){ T(210, t, .07, "triangle", .5, 130); N(t, .04, .4, 1100); }); },
  door: function(){ T(180, 0, .16, "triangle", .16, 250); N(0, .1, .16, 900); T(1568, .1, .3, "sine", .1); T(2093, .16, .35, "sine", .07); },
  shut: function(){ T(150, 0, .08, "triangle", .3, 90); N(0, .06, .24, 800); },
  paper: function(){ for (var i = 0; i < 4; i++) N(i * .045, .05, .16, 4200 + i * 500); },
  bag: function(){ N(0, .07, .2, 2400); T(520, .05, .1, "triangle", .26, 780); T(780, .14, .14, "triangle", .2, 1040); },
  plop: function(){ T(520, 0, .09, "sine", .2, 240); T(300, .3, .12, "sine", .22, 620); N(.3, .16, .14, 2400); },
  wings: function(){ for (var i = 0; i < 6; i++) N(i * .06, .04, .12, 2600); T(2600, .05, .06, "sine", .06, 3200); T(2900, .16, .06, "sine", .06, 3500); },
  meow: function(){ T(620, 0, .12, "triangle", .11, 880); T(880, .12, .2, "triangle", .1, 560); },
  quack: function(){ [0, .15].forEach(function(t){ T(420, t, .09, "sawtooth", .07, 300); N(t, .06, .08, 1500); }); }
};
function rng(a){ return function(){ a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function ease(k){ return k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k); }

/* a wrapped parcel, its bottom middle at x, y; open: the lid is off and the present looks out */
function parcel(A, P, x, y, i, open){ var c = PAPER[i % PAPER.length]; x = Math.round(x); y = Math.round(y);
  if (open){ A.ob(x - 9, y - 1, 18, 1, c[0]); [function(){ P.apple(x, y - 11); }, function(){ P.acorn(x - 3, y - 14); }, function(){ P.heart(x - 2, y - 13, "#e0503a"); A.box(x - 2, y - 13, 1, 1, "#ffb8a0"); }, function(){ A.box(x, y - 12, 1, 6, "#3f7a46"); A.disc(x, y - 13, 2, 2, "#f6968c"); A.box(x, y - 13, 1, 1, "#ffd65c"); }, function(){ P.note(x - 2, y - 14, "#5b4a8a"); }, function(){ P.egg(x, y - 9); }][i % 6](); A.ob(x - 6, y - 7, 12, 7, c[0]); A.box(x - 6, y - 7, 12, 2, "#6e4630"); A.box(x, y - 5, 1, 5, c[2]); return; }
  A.ob(x - 6, y - 9, 12, 9, c[0]); A.box(x - 6, y - 9, 12, 1, c[1]); A.box(x - 1, y - 9, 2, 9, c[2]); A.box(x - 6, y - 5, 12, 1, c[2]); A.box(x - 3, y - 11, 2, 2, c[2]); A.box(x + 1, y - 11, 2, 2, c[2]); }

root.Adventure.add("post", {title: ["Parcel post", "Bring each parcel home"], make: function(S, st, H){
  var A = H.A, P = H.P, CP = H.CP, snd = H.snd, clamp = H.clamp, md = H.md, mk = H.mk(S), ex = st.ex, total = ex.pairs.length;
  H.css("post", CSS);
  /* the shorter side goes on the houses, the longer one on the parcels: the same for the whole round */
  function side(k){ return ex.pairs.map(function(p){ return p[k]; }); }
  var hs = H.longest(side(1)) < H.longest(side(0)) ? 1 : 0, long = H.longest(side(hs)) > 15 || H.longest(side(1 - hs)) > 44;
  var boss = H.host("post");
  var roofs = H.shuffle([0, 1, 2, 3, 4, 5]), puss = H.cast(1, {not: ["duck", "frog", "shimaenaga"].concat(H.CROWD.filter(function(w){ return !/^cat/.test(w); }))})[0], folk = H.cast(ex.pairs.length, {wide: 32, tall: 27, not: [boss, "frog", "shimaenaga", "cat0", "cat1", "cat2"]}), r0 = Math.random, seed = Math.floor(r0() * 1e9), n = 0, miss = 0;
  var homes = ex.pairs.map(function(p, i){ var h = {i: i, t: p[hs], p: p[1 - hs], why: p[2], roof: ROOF[roofs[i % 6]], who: folk[i], ph: r0() * 3, jx: r0(), out: 0, mode: ""}; return h; });
  var order = H.shuffle(homes.map(function(h){ return h.i; })), me = {x: 0, y: 0, d: 1, st: 0, run: 0}, cx = 0, cy = 0, way = [], goal = null, act = null, drag = null, dragEnd = -9, keys = {}, armed = true, last = null, bits = [], mark = null, fly = null, pop = -9, bump = 0, fl = 0, top = 0, saw = 0;
  var V = {}, frog = {pad: 0, t: -99}, birds = [], cat = {m: "sit", t: 0}, duckHop = -9, G = {yay: "All the mail is delivered!"};
  S.small(long); S.who = boss; S.ask("<b>" + md(ex.q) + "</b><br>Bring each parcel to its house. " + (root.matchMedia && root.matchMedia("(pointer: coarse)").matches || S.W < 200 ? "Tap where you want to walk." : "Click where you want to walk, or use the arrow keys."));
  homes.forEach(function(h){ h.l = S.lab(H.word(h.t), "wood post-s", function(){ sign(h); }); h.plain = h.l.el.textContent; h.big = true; });
  var box = S.lab(H.word(homes[order[0]].p), "post-p"); box.el.setAttribute("aria-live", "polite");
  function cur(){ return homes[order[n]]; }

  /* ---------- the plan of the village ---------- */
  function lay(){ var W = S.W, r = rng(seed); fl = S.floor();
    /* the parcel keeps one height, so nothing jumps */
    var pw = Math.min(W - 10, S.z === 3 ? 180 : 190) * S.z, tall = 0; box.el.style.minHeight = ""; box.el.style.maxWidth = "none"; box.el.style.width = pw + "px"; if (n < total){ homes.forEach(function(h){ box.el.innerHTML = H.word(h.p); tall = Math.max(tall, box.el.offsetHeight); }); box.el.innerHTML = H.word(cur().p); box.el.style.minHeight = tall + "px"; } box.fit(); top = 4 + Math.ceil(box.ah()) + 3; box.at(W / 2, 4 + box.ah() / 2);
    var half = Math.floor((W - 14) / 2), most = Math.min(W - 40, S.z === 3 ? 98 : 112);
    homes.forEach(function(h){ h.mw = 0; board(h); h.l.el.innerHTML = mark1(h, "✓"); [half, (half + most) >> 1, most].some(function(w){ h.mw = w; h.l.fit(w); return h.l.ah() <= 37 && h.l.el.scrollWidth <= h.l.el.clientWidth + 1; }); h.sw = Math.ceil(h.l.aw()) + 3; h.sh = Math.ceil(h.l.ah()) + 3; board(h); h.w = Math.max(68, h.sw + 12); h.w += h.w % 2; h.h = h.sh + 55; h.yard = 40; });
    build(r); S.stills = {}; way = []; goal = null; drag = null;
    var s = last || V.po; me.x = s.x; me.y = s.y1 + (s === V.po ? 14 : 13); if (act) me.x = act.h.x - act.h.s * 13; cam(1); labels(true); }
  function build(r){ var W = S.W, hr = homes.slice(), i, A1 = [], B1 = [], q; V = {hard: [], deco: [], path: [], beds: []};
    /* two columns of houses with a lane between them; the post office is in one, the pond in the other. The order comes from the seed, so a resize keeps it */
    for (i = hr.length - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)); q = hr[i]; hr[i] = hr[j]; hr[j] = q; }
    var per = Math.ceil((total + 2) / 2); V.po = {k: "po", w: 84, h: 70, yard: 40}; V.pond = {k: "pond", w: 92, h: 50, yard: 24}; while (A1.length < per - 1) A1.push(hr.pop()); A1.splice(per > 3 && r() < .5 ? 2 : 1, 0, V.po);
    B1 = hr; if (B1.length < per - 1) B1.push({k: "bed", w: 66, h: 26, yard: 16}); B1.splice(Math.floor(r() * (B1.length + 1)), 0, V.pond); if (r() < .5) B1.reverse();
    var cols = r() < .5 ? [A1, B1] : [B1, A1], cw = cols.map(function(c){ return Math.max.apply(null, c.map(function(o){ return o.w; })); }), lane = 50, edge = 24, ww = cw[0] + cw[1] + lane + edge * 2, more = Math.max(0, W * 1.42 - ww); lane += Math.min(30, more * .5); edge += Math.max(0, W * 1.42 - (cw[0] + cw[1] + lane + edge * 2)) / 2; edge = Math.round(edge); V.W = Math.round(cw[0] + cw[1] + lane + edge * 2); V.lane = Math.round(edge + cw[0] + lane / 2);
    var sum = cols.map(function(c){ return c.reduce(function(a, o){ return a + o.h + o.yard; }, 0); }), tallest = Math.max(sum[0], sum[1]), y0 = top + 26;
    cols.forEach(function(c, k){ var slack = tallest - sum[k], y = y0, mid = k ? V.W - edge - cw[1] / 2 : edge + cw[0] / 2; c.forEach(function(o, m){ var g0 = slack / c.length * (m ? 1 : .35 + r() * .5); if (!m) o._g = g0; y += m ? g0 : g0; o.x = Math.round(mid + (o.jx == null ? .5 - r() : o.jx - .5) * Math.min(24, cw[k] - o.w + 8)); o.y = Math.round(y); o.y1 = o.y + o.h; o.x0 = Math.round(o.x - o.w / 2); o.x1 = o.x0 + o.w; o.s = k ? 1 : -1; y += o.h + o.yard; if (o.sh) o.sy = o.y + 27 + o.sh / 2; }); });
    V.all = cols[0].concat(cols[1]); V.H = Math.round(Math.max.apply(null, V.all.map(function(o){ return o.y1; })) + 58);
    V.all.forEach(function(o){ if (o.k === "pond") V.hard.push({e: 1, x: o.x, y: o.y + o.h / 2, rx: o.w / 2 + 5, ry: o.h / 2 + 4}); else if (o.k === "bed") V.beds.push(o); else V.hard.push({x0: o.x0 - 7, y0: o.y + 2, x1: o.x1 + 7, y1: o.y1 + 4}); });
    /* paths: the lane, and one from every door */
    var doors = V.all.filter(function(o){ return !o.k || o.k === "po"; }), ya = Math.min.apply(null, doors.map(function(o){ return o.y1; })) + 14, yb = Math.max.apply(null, doors.map(function(o){ return o.y1; })) + 14, y;
    V.wob = r() * 6; function lx(y){ return V.lane + Math.sin(y / 34 + V.wob) * 5; } for (y = ya; y <= yb; y += 3) V.path.push([lx(y), y, 12]);
    doors.forEach(function(o){ var yy = o.y1 + 14, a = Math.min(o.x, lx(yy)), b = Math.max(o.x, lx(yy)), x; for (x = a; x <= b; x += 3) V.path.push([x, yy + Math.sin(x / 13) * 1.5, 8]); V.path.push([o.x, o.y1 + 6, 9]); if (o.k === "po") for (x = -26; x <= 26; x += 4) V.path.push([o.x + x, o.y1 + 14, 11]); });
    /* trees and things, only where there is room */
    function room(x, y, w, h, wide){ if (x - w < 16 || x + w > V.W - 16 || y - h < y0 - 24 || y > V.H - 24) return false; if (V.all.some(function(o){ var yd = o.k === "pond" || o.k === "bed" ? 4 : 30; return x + w > o.x0 - 5 && x - w < o.x1 + 5 && y > o.y - 3 && y - h < o.y1 + yd; })) return false; if (V.path.some(function(p){ var dx = Math.max(0, Math.abs(p[0] - x) - 5), dy = p[1] - y; return dx * dx + dy * dy < (p[2] + wide) * (p[2] + wide); })) return false; return !V.deco.some(function(d){ return Math.abs(d.x - x) < d.w + w - 2 && Math.abs(d.y - y) < 17; }); }
    var want = mk ? ["post", "post", "post", "big", "bam", "big", "bush", "barrel", "tree", "bam", "fl", "bush", "big", "crate", "tree", "fl", "fl"] : ["big", "sun", "hay", "big", "bush", "fl", "tree", "pump", "big", "fl", "sun", "bush", "tree", "crate", "fl", "tree"], size = {big: [19, 54, 7], bam: [10, 44, 6], tree: [10, 20, 5], bush: [10, 15, 5], sun: [8, 28, 4], hay: [12, 14, 6], pump: [8, 11, 5], fl: [10, 12, 1], barrel: [8, 16, 5], crate: [9, 12, 5], post: [9, 30, 3]};
    want.forEach(function(k){ var z = size[k], t, x, y; for (t = 0; t < 40; t++){ x = Math.round(k === "post" ? lx(0) + (r() < .5 ? -21 : 24) + r() * 6 - 3 : 20 + r() * (V.W - 40)); y = Math.round(y0 + r() * (V.H - y0 - 30)); if (room(x, y, z[0], z[1], z[2]) && !(k === "post" && V.deco.some(function(d){ return d.k === k && Math.abs(d.y - y) < 75; }))){ V.deco.push({k: k, x: x, y: y, w: z[0], v: r()}); if (k !== "fl") V.hard.push({e: 1, x: x, y: y - 2, rx: k === "hay" ? 16 : z[2] + 5, ry: k === "hay" ? 8 : z[2]}); return; } } });
    V.beds.forEach(function(o){ V.deco.push({k: "bed", x: o.x, y: o.y1, w: 4, o: o, still: 1}); });
    /* the grid for finding the way */
    V.gw = Math.ceil(V.W / CELL); V.gh = Math.ceil(V.H / CELL); V.grid = new Uint8Array(V.gw * V.gh); for (y = 0; y < V.gh; y++) for (i = 0; i < V.gw; i++) V.grid[y * V.gw + i] = solid(i * CELL + 3, y * CELL + 3) ? 1 : 0;
    /* the small surprises: a frog on a lily pad, two birds in the grass, a cat beside the lane */
    var p = V.pond; V.pads = [[-22, 6], [18, -9], [6, 12]].map(function(d){ return [p.x + d[0], p.y + p.h / 2 + d[1]]; });
    birds = []; [[16, 0], [-15, 0]].forEach(function(d, k){ for (var t = 0; t < 40; t++){ var x = V.lane + d[0] + (r() - .5) * 50, y = ya + 20 + r() * (yb - ya - 20); if (!solid(x, y) && room(x, y, 8, 10, -2)){ birds.push({x: x, y: y, t: -99, d: x < V.lane ? -1 : 1, ph: k * 1.3}); return; } } });
    var cy0 = V.po.y1 + 14 < (ya + yb) / 2 ? yb - 26 : ya + 26; cat = {m: "sit", t: -99, x: lx(cy0) + 15, y: cy0, d: -1}; if (solid(cat.x, cat.y)) cat.x = lx(cy0); }
  function solid(x, y){ if (x < 13 || x > V.W - 13 || y < top + 28 || y > V.H - 16) return true; return V.hard.some(function(o){ if (o.e){ var a = (x - o.x) / o.rx, b = (y - o.y) / o.ry; return a * a + b * b < 1; } return x > o.x0 && x < o.x1 && y > o.y0 && y < o.y1; }); }

  /* ---------- finding the way: straight when nothing stands between, else A* over the grid, then pulled tight ---------- */
  function clear(ax, ay, bx, by){ var d = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)), k = Math.ceil(d / 3), i; for (i = 1; i <= k; i++) if (solid(ax + (bx - ax) * i / k, ay + (by - ay) * i / k)) return false; return true; }
  function open(x, y){ x = clamp(x, 14, V.W - 14); y = clamp(y, top + 29, V.H - 17); if (!solid(x, y)) return [x, y]; for (var R = 3; R < 90; R += 3) for (var a = 0; a < 16; a++){ var X = x + Math.cos(a * .3927 + 1.5708) * R, Y = y + Math.sin(a * .3927 + 1.5708) * R; if (!solid(X, Y)) return [X, Y]; } return [me.x, me.y]; }
  function find(bx, by){ var b = open(bx, by); if (clear(me.x, me.y, b[0], b[1])) return [b]; var w = V.gw, g = V.grid, s = cellOf(me.x, me.y), e = cellOf(b[0], b[1]); if (s < 0 || e < 0) return [b];
    var ex0 = e % w, ey0 = Math.floor(e / w), cost = new Float32Array(g.length).fill(1e9), from = new Int32Array(g.length).fill(-1), heap = [[0, s]], D = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [-1, 1, 1.42], [1, -1, 1.42], [-1, -1, 1.42]], c; cost[s] = 0;
    function push(v){ heap.push(v); var i = heap.length - 1; while (i){ var p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; var t = heap[p]; heap[p] = heap[i]; heap[i] = t; i = p; } }
    function take(){ var r = heap[0], z = heap.pop(), i = 0; if (heap.length){ heap[0] = z; for (;;){ var l = i * 2 + 1, m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (l + 1 < heap.length && heap[l + 1][0] < heap[m][0]) m = l + 1; if (m === i) break; var t = heap[m]; heap[m] = heap[i]; heap[i] = t; i = m; } } return r; }
    while (heap.length){ c = take()[1]; if (c === e) break; var X = c % w, Y = Math.floor(c / w); D.forEach(function(d){ var x = X + d[0], y = Y + d[1]; if (x < 0 || y < 0 || x >= w || y >= V.gh) return; var k = y * w + x; if (g[k] || (d[2] > 1 && (g[Y * w + x] || g[y * w + X]))) return; var v = cost[c] + d[2]; if (v < cost[k]){ cost[k] = v; from[k] = c; push([v + Math.sqrt((x - ex0) * (x - ex0) + (y - ey0) * (y - ey0)), k]); } }); }
    if (from[e] < 0) return []; var pts = [b], k = e; while (from[k] > -1){ k = from[k]; pts.push([(k % w) * CELL + 3, Math.floor(k / w) * CELL + 3]); } pts.reverse(); var out = [], x = me.x, y = me.y, i = 0; while (i < pts.length){ var f = i; for (var j = pts.length - 1; j > i; j--) if (clear(x, y, pts[j][0], pts[j][1])){ f = j; break; } out.push(pts[f]); x = pts[f][0]; y = pts[f][1]; i = f + 1; } return out; }
  function cellOf(x, y){ var X = clamp(Math.floor(x / CELL), 0, V.gw - 1), Y = clamp(Math.floor(y / CELL), 0, V.gh - 1), k = Y * V.gw + X; if (!V.grid[k]) return k; for (var R = 1; R < 5; R++) for (var a = -R; a <= R; a++) for (var b = -R; b <= R; b++){ var x1 = X + a, y1 = Y + b; if (x1 >= 0 && y1 >= 0 && x1 < V.gw && y1 < V.gh && !V.grid[y1 * V.gw + x1]) return y1 * V.gw + x1; } return -1; }

  /* ---------- walking ---------- */
  function door(o){ return [o.x, o.y1 + 9]; }
  function sign(h){ if (S.t - dragEnd < .2) return; snd.tap(); visit(h); }
  function visit(h){ goal = h; var d = door(h); way = find(d[0], d[1]); mark = null; if (S.rm){ me.x = d[0]; me.y = d[1]; way = []; cam(1); labels(true); knock(h); } }
  /* what is at this place of the village? */
  function what(x, y){ return V.all.filter(function(q){ return (!q.k || q.k === "po") && x > q.x0 - 2 && x < q.x1 + 2 && y > q.y - 2 && y < q.y1 + 3; })[0]; }
  /* a finger that is dragged over a house only leads the chick to the door; letting go there knocks */
  function aim(x, y, tap){ var o = what(x, y); if (o){ if (goal === o && way.length) return; goal = drag && drag.far ? null : o; var d = door(o); way = find(d[0], d[1]); if (S.rm && tap) visit(o); return; } goal = null; way = find(x, y); if (tap && way.length){ var e = way[way.length - 1]; mark = {x: e[0], y: e[1], t: S.t}; if (S.rm){ me.x = e[0]; me.y = e[1]; way = []; } } }
  var stage = S.g.canvas.parentNode, el = S.g.canvas.closest(".adv"); S.g.canvas.style.touchAction = "none";
  function live(){ return box.el.isConnected && !S.over; }
  function at(e){ var r = S.g.canvas.getBoundingClientRect(); return [(e.clientX - r.left) / S.z, (e.clientY - r.top) / S.z]; }
  stage.onpointerdown = function(e){ if (!live() || S.titled || S.busy || e.button) return; var q = at(e), b = e.target.closest && e.target.closest("button"); drag = {x: q[0], y: q[1], sx: e.clientX, sy: e.clientY, on: !b, t: S.t, id: e.pointerId}; if (!b){ try { stage.setPointerCapture(e.pointerId); } catch(z){} if (S.t - saw > 4) S.again(); aim(q[0] + cx, q[1] + cy, true); if (S.rm) drag = null; } };
  stage.onpointermove = function(e){ if (!drag || !live() || S.rm) return; var q = at(e); drag.x = q[0]; drag.y = q[1]; if (!drag.on && Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 12){ drag.on = drag.far = true; try { stage.setPointerCapture(e.pointerId); } catch(z){} } if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 12) drag.far = true; };
  stage.onpointerup = stage.onpointercancel = function(e){ var d = drag; drag = null; if (!d || !d.on || !d.far) return; dragEnd = S.t; if (e.type === "pointerup" && live() && !S.busy && !S.titled){ var o = what(d.x + cx, d.y + cy); if (o && !o.k) visit(o); } };
  var KEY = {ArrowUp: "u", ArrowDown: "d", ArrowLeft: "l", ArrowRight: "r", KeyW: "u", KeyS: "d", KeyA: "l", KeyD: "r"};
  el.onkeydown = function(e){ if (!live() || e.ctrlKey || e.metaKey || e.altKey) return; var k = KEY[e.code]; if (k){ e.preventDefault(); keys[k] = true; if (S.titled || S.busy) return; way = []; goal = null; mark = null; if (S.rm){ var v = dir(); for (var i = 0; i < 6; i++) slide(v[0] * 4, v[1] * 4); doorstep(v); } return; }
    if ((e.key === "Enter" || e.key === " ") && !(e.target.closest && e.target.closest("button"))){ var h = near(); if (h && !S.busy && !S.titled){ e.preventDefault(); visit(h); } } };
  el.onkeyup = function(e){ delete keys[KEY[e.code]]; };
  function near(){ return V.all.filter(function(o){ return !o.k && Math.abs(o.x - me.x) < 26 && Math.abs(o.y1 + 9 - me.y) < 22; })[0]; }
  function dir(){ var x = (keys.r ? 1 : 0) - (keys.l ? 1 : 0), y = (keys.d ? 1 : 0) - (keys.u ? 1 : 0), k = x && y ? .72 : 1; return [x * k, y * k]; }
  /* one small step; along a wall or a tree the chick slides on */
  function slide(dx, dy){ var x = me.x, y = me.y; if (!solid(x + dx, y + dy)){ me.x += dx; me.y += dy; return; } if (dx && !solid(x + dx, y)){ me.x += dx; return; } if (dy && !solid(x, y + dy)){ me.y += dy; return; } var m = Math.abs(dx) + Math.abs(dy); if (dx && !dy) [1, -1].some(function(s){ if (!solid(x + dx, y + s * 5) && !solid(x, y + s * m)){ me.y += s * m * .8; return true; } }); else if (dy && !dx) [1, -1].some(function(s){ if (!solid(x + s * 5, y + dy) && !solid(x + s * m, y)){ me.x += s * m * .8; return true; } }); }
  /* walking up against a door knocks */
  function doorstep(v){ if (v[1] >= 0){ armed = true; return; } if (!armed) return; var h = V.all.filter(function(o){ return !o.k && Math.abs(o.x - me.x) < 9 && me.y > o.y1 && me.y - o.y1 < 9.5; })[0]; if (h){ armed = false; keys = {}; visit(h); } }
  function walk(dt){ var x = me.x, y = me.y, v = dir(); if (!document.hasFocus()) keys = {};
    if (v[0] || v[1]){ me.run = Math.min(1, me.run + dt * 7); slide(v[0] * 118 * me.run * dt, v[1] * 118 * me.run * dt); doorstep(v); }
    else { armed = true; if (drag && drag.on && S.t - drag.t > .1){ drag.t = S.t; var tx = drag.x + cx, ty = drag.y + cy; if (Math.abs(tx - me.x) + Math.abs(ty - me.y + 6) > 9) aim(tx, ty); }
      var left = (me.run = Math.min(1, me.run + dt * 7)) * (124 + Math.min(20, way.length * 5)) * dt; while (way.length && left > 0){ var p = way[0], dx = p[0] - me.x, dy = p[1] - me.y, d = Math.sqrt(dx * dx + dy * dy); if (d <= left){ me.x = p[0]; me.y = p[1]; left -= d; way.shift(); } else { me.x += dx / d * left; me.y += dy / d * left; left = 0; } }
      if (goal && !way.length){ var h = goal, q = door(h); goal = null; if (Math.abs(q[0] - me.x) + Math.abs(q[1] - me.y) < 14){ if (h.k){ if (S.t - duckHop > 1.5) office(); } else { if (drag) dragEnd = S.t; drag = null; knock(h); } } } }
    dx = me.x - x; dy = me.y - y; me.mv = Math.abs(dx) + Math.abs(dy) > .2; if (!me.mv) me.run = 0; if (Math.abs(dx) > .4) me.d = dx > 0 ? 1 : -1; me.vx = (me.vx || 0) + ((me.mv ? dx / dt : 0) - (me.vx || 0)) * Math.min(1, dt * 4); me.vy = (me.vy || 0) + ((me.mv ? dy / dt : 0) - (me.vy || 0)) * Math.min(1, dt * 4);
    if (me.mv){ me.st += dt; if (me.st > .2){ me.st = 0; me.ft = !me.ft; snd.step(); if (!S.rm) bits.push({x: me.x - me.d * 5 + (me.ft ? 2 : -2), y: me.y - 1, vx: -me.d * 9, vy: -7, l: .38, m: .38, r: 2, c: onPath() ? "#f0e2c4" : "#c6e4ab"}); V.deco.concat(V.beds.map(function(o){ return {k: "fl", x: clamp(me.x, o.x0, o.x1), y: clamp(me.y, o.y, o.y1)}; })).forEach(function(d){ if (d.k === "fl" && Math.abs(d.x - me.x) < 11 && Math.abs(d.y - me.y) < 8 && !S.rm) for (var i = 0; i < 3; i++) bits.push({x: d.x + (Math.random() - .5) * 12, y: d.y - 5, vx: (Math.random() - .5) * 26, vy: -16 - Math.random() * 14, g: 40, l: .8, m: .8, r: 0, c: ["#f6968c", "#fffcf0", "#c0a8cc"][i]}); }); } } }
  function onPath(){ return V.path.some(function(p){ var a = p[0] - me.x, b = p[1] - me.y; return a * a + b * b < p[2] * p[2]; }); }

  /* ---------- the post ---------- */
  function office(){ duckHop = S.t; (boss === "duck" ? fx.quack : function(){ H.call(boss); })(); S.say("“The mail goes out! Look at the label, then find the house.”"); }
  function knock(h){ last = h; me.d = h.s; fx.knock(); if (h.done){ h.joy = S.t; S.busy = true; S.say("“I have my parcel already. Thank you!”", "yay", h.who); S.after(.35, function(){ S.busy = false; }); return; }
    S.busy = true; act = {h: h, t: S.t}; S.after(.26, function(){ h.open = true; h.go = 1; h.mode = "rest"; fx.door(); }); S.after(.72, h === cur() ? function(){ gift(h); } : function(){ nope(h); }); }
  function gift(h){ var k = n; h.done = S.t; h.mode = "happy"; h.gift = k; fly = {h: h, t: S.t, i: k}; n++; miss = 0; S.pips(n, total); snd.good(n - 1); S.after(.34, function(){ fx.paper(); h.have = true; burst(h.x + h.s * 41, h.y1 + 6, ["#ffd65c", "#fffcf0", "#f6968c"], 12); }); if (h.big) board(h); saw = S.t;
    var pair = H.len(h.t) + H.len(h.p) > 90 ? "<b>" + md(h.t) + "</b>" : "<b>" + md(ex.pairs[h.i][0]) + " → " + md(ex.pairs[h.i][1]) + "</b>"; S.say(pair + (h.why ? "<br>" + md(h.why) : ""), "yay", h.who);
    if (n === total){ G.yay = pair + (h.why && H.len(h.why) < 170 ? "<br>" + md(h.why) : "") + "<br><b>All the mail is delivered!</b>"; box.el.className = "adv-l post-p postend"; box.el.innerHTML = "<span>✓ Every parcel is home</span>"; box.fit(); box.at(S.W / 2, 4 + box.ah() / 2); S.after(.5, function(){ act = null; homes.forEach(function(q){ q.joy = S.t; }); snd.peeps(); }); S.after(1.7, S.done); }
    else S.after(.62, function(){ act = null; box.el.className = "adv-l post-p"; void box.el.offsetWidth; box.el.className = "adv-l post-p postnew"; box.el.innerHTML = H.word(cur().p); pop = S.t; fx.bag(); S.busy = false; }); }
  function nope(h){ miss++; S.slip(ex.id); h.no = S.t; saw = S.t; bump = S.t; var c = cur(); if (miss === 2){ c.star = true; if (c.big) board(c); else c.key = ""; }
    S.say("<b>“" + NOTME[(miss + h.i) % NOTME.length] + "”</b>" + (c.why && H.len(c.why) < 170 ? "<br>" + md(c.why) : "<br>Read the label once more.") + (miss > 1 ? "<br>The right house has a star now." : ""), "oops", h.who);
    S.after(.75, function(){ act = null; S.busy = false; }); S.after(1.5, function(){ h.go = 0; }); S.after(1.9, function(){ if (!h.done && !h.go){ h.open = false; h.mode = ""; fx.shut(); } }); }
  function burst(x, y, cols, k){ if (S.rm) return; for (var i = 0; i < k; i++){ var a = Math.random() * 6.3, s = 18 + Math.random() * 34; bits.push({x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 26, g: 110, l: .5 + Math.random() * .4, m: 1, r: 0, c: cols[i % cols.length]}); } }

  /* ---------- the camera and the words ---------- */
  function cam(k){ var f = S.floor(), h = act ? act.h : goal && !goal.k ? goal : null, d = h ? Math.abs(h.x - me.x) + Math.abs(h.y1 - me.y) : 999, room = 0, tx = me.x + clamp((me.vx || 0) * .2, -22, 22), ty, u; fl += (f - fl) * Math.min(1, k * 1.5); room = fl - top;
    u = Math.max(room * .62, h && d < 80 ? Math.min(h.h + 14, room - 12) : 0); if (d < 80) tx = h.x; tx = clamp(tx - S.W / 2, 0, V.W - S.W); ty = clamp(me.y - top - u + clamp((me.vy || 0) * .2, -20, 20), 0, Math.max(0, V.H - fl)); if (k === 1){ cx = tx; cy = ty; } else { cx += (tx - cx) * k; cy += (ty - cy) * k; } }
  /* a sign on its house: wood; star = the hint after two wrong doors */
  function mark1(h, c){ return H.word(h.t).replace("<span>", "<span>" + c + " "); }
  function board(h){ h.big = true; h.key = ""; h.l.el.innerHTML = h.done ? mark1(h, "✓") : h.star ? mark1(h, "★") : H.word(h.t); h.l.el.removeAttribute("aria-label"); h.l.cls((h.done ? "good" : h.star ? "sel" : "wood") + " post-s"); h.l.fit(h.mw); }
  /* the small button at the edge: a house with this roof is over there */
  function arrow(h, a){ var k = Math.round(a / (Math.PI / 4)) & 7, key = k + (h.star ? "s" : ""); if (h.big){ h.big = false; h.key = ""; h.l.el.innerHTML = '<canvas width="23" height="23"></canvas>'; h.l.cls((h.star ? "sel " : "") + "post-m"); h.l.el.style.maxWidth = ""; h.l.fit(); } if (h.key === key) return; h.key = key; h.l.cls((h.star ? "sel " : "") + "post-m");
    h.l.el.setAttribute("aria-label", h.plain + " (the house with the " + h.roof[0] + " roof, " + ["right", "down and right", "down", "down and left", "left", "up and left", "up", "up and right"][k] + ")");
    var c = h.l.el.firstChild, g = c.getContext("2d"), dx = Math.round(Math.cos(k * Math.PI / 4)), dy = Math.round(Math.sin(k * Math.PI / 4)), X = 11 - dx * 3, Y = 12 - dy * 3, i; g.clearRect(0, 0, 23, 23); function b(x, y, w, q, col){ g.fillStyle = col; g.fillRect(x, y, w, q); }
    b(X - 5, Y, 11, 6, K); b(X - 4, Y, 9, 5, "#fffcf0"); b(X - 1, Y + 1, 3, 4, "#8c5c3e"); for (i = 0; i < 6; i++) b(X - 1 - i, Y - 6 + i, 3 + i * 2, 1, K); for (i = 1; i < 5; i++) b(X - i, Y - 5 + i, 1 + i * 2, 1, h.roof[i > 2 ? 1 : 3]);
    var ax = 11 + dx * 8, ay = 11 + dy * 8; if (dx && dy){ for (i = 0; i < 5; i++) b(dx > 0 ? ax - i : ax, ay - dy * (4 - i), i + 1, 1, K); } else if (dx) for (i = 0; i < 4; i++) b(ax + dx * (1 - i), ay - i, 1, i * 2 + 1, K); else for (i = 0; i < 4; i++) b(ax - i, ay + dy * (1 - i), i * 2 + 1, 1, K); }
  /* every sign stays on the stage as long as its house does; the others become arrows along the edge, never on top of each other */
  function labels(now){ var W = S.W, x0 = 3, x1 = W - 3, y0 = top + 2, y1 = fl - 9, taken = [], ms = 46 / S.z, list = homes.map(function(h){ var nx = h.x - cx, ny = h.sy - cy, w = h.sw / 2, v = h.sh / 2, X = clamp(nx, x0 + w, x1 - w), Y = clamp(ny, y0 + v, y1 - v), a = Math.abs(X - nx), b = Math.abs(Y - ny); return {h: h, x: X, y: Y, a: a, b: b, ok: a < h.sw * .42 + (h.big ? 4 : 0) && b < (Y > ny ? 13 : 24) + (h.big ? 3 : 0), v: a + b * 2 - (h.big ? 8 : 0)}; });
    function hit(q){ return taken.some(function(t){ return Math.min(q[2], t[2]) - Math.max(q[0], t[0]) > -3 && Math.min(q[3], t[3]) - Math.max(q[1], t[1]) > -3; }); }
    list.sort(function(a, b){ return a.v - b.v; }).forEach(function(q){ var h = q.h, r = [q.x - h.sw / 2, q.y - h.sh / 2, q.x + h.sw / 2, q.y + h.sh / 2]; if (q.ok && !hit(r)){ taken.push(r); if (!h.big) board(h); h.mp = null; h.l.el.style.visibility = ""; h.l.at(q.x, q.y); } else if (h.done){ if (document.activeElement === h.l.el) el.focus({preventScroll: true}); h.l.el.style.visibility = "hidden"; } else q.far = true; });
    taken.push([me.x - cx - 14, me.y - cy - 22, me.x - cx + 20, me.y - cy + 2]);   /* the arrows keep off the chick */
    /* s = how far along the edge, clockwise from the top left corner */
    var X0 = x0 + ms / 2, Y0 = y0 + ms / 2, w = x1 - x0 - ms, v = y1 - y0 - ms, L = 2 * (w + v); if (v < 1) return;
    function pos(s){ s = (s % L + L) % L; return s < w ? [X0 + s, Y0] : s < w + v ? [X0 + w, Y0 + s - w] : s < 2 * w + v ? [X0 + w - (s - w - v), Y0 + v] : [X0, Y0 + v - (s - 2 * w - v)]; }
    list.forEach(function(q){ if (!q.far) return; var h = q.h, mx = X0 + w / 2, my = Y0 + v / 2, dx = h.x - cx - mx, dy = h.y + h.h / 2 - cy - my || .1, k = Math.min(w / 2 / Math.max(.01, Math.abs(dx)), v / 2 / Math.max(.01, Math.abs(dy))), px = mx + dx * k, py = my + dy * k, s = Math.abs(py - Y0) < .5 ? px - X0 : Math.abs(px - X0 - w) < .5 ? w + py - Y0 : Math.abs(py - Y0 - v) < .5 ? w + v + X0 + w - px : 2 * w + v + Y0 + v - py, d, p, r, i;
      for (i = 0; i < 140; i++){ d = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 3; p = pos(s + d); r = [p[0] - ms / 2, p[1] - ms / 2, p[0] + ms / 2, p[1] + ms / 2]; if (!hit(r)) break; } taken.push(r); s += d; if (h.mp == null || now || S.rm) h.mp = s; else { var e = ((s - h.mp) % L + L * 1.5) % L - L / 2; h.mp += e * .3; } p = pos(h.mp); h.l.el.style.visibility = ""; arrow(h, Math.atan2(dy, dx)); h.l.at(p[0], p[1]); }); }

  /* ---------- painting ---------- */
  function roof(o, c, hh, lift){ var x0 = o.x0, w = o.w, y0 = o.y, j, i, col = c || o.roof; for (j = 0; j < hh; j++){ var inn = Math.round((hh - 1 - j) * .6), X = x0 - 6 + inn, ww = w + 12 - inn * 2, t = j % 6; A.box(X, y0 + j, ww, 1, K); A.box(X + 1, y0 + j, ww - 2, 1, t === 0 ? col[3] : t === 5 ? col[2] : col[1]); if (t && t < 5) for (i = (Math.floor(j / 6) % 2) * 5 + 4; i < ww - 3; i += 10) A.box(X + i, y0 + j, 1, 1, col[2]); }
    var top0 = Math.round((hh - 1) * .6); A.ob(x0 - 6 + top0, y0 - 2, w + 12 - top0 * 2, 3, col[2]); A.box(x0 - 6 + top0, y0 - 2, w + 12 - top0 * 2, 1, col[3]); A.box(x0 - 6, y0 + hh, w + 12, 1, K); if (lift) [x0 - 8, x0 + w + 4].forEach(function(x, k){ A.ob(x, y0 + hh - 5, 4, 4, col[2]); A.box(k ? x + 2 : x, y0 + hh - 8, 2, 4, K); A.box(k ? x + 2 : x, y0 + hh - 7, 1, 2, col[1]); }); g0().fillStyle = "rgba(43,26,18,.22)"; g0().fillRect(x0, y0 + hh + 1, w, 3); }
  var PEN = null; function g0(){ return PEN; }
  function shade(x, y, w, h){ PEN.fillStyle = "rgba(30,44,30,.2)"; PEN.fillRect(x, y, w, h); }
  function windows(o){ var d = Math.round(o.w / 2 - 14); return [o.x - d, o.x + d]; }
  function win(x, y, lit){ if (mk){ A.ob(x - 6, y, 12, 12, lit ? "#ffdf94" : "#b8a88c"); if (lit) A.box(x - 4, y + 3, 8, 6, "#fff3c4"); [-3, 0, 3].forEach(function(i){ A.box(x + i - (i > 0 ? 1 : 0), y, 1, 12, "#7a4e34"); }); A.box(x - 6, y + 5, 12, 1, "#7a4e34"); return; }
    A.ob(x - 6, y, 12, 11, lit ? "#ffe48c" : "#9cc0d8"); A.box(x - 5, y + 1, 4, 3, lit ? "#fffbe0" : "#cfe3ef"); A.box(x - 1, y, 1, 11, "#fffcf0"); A.box(x - 6, y + 5, 12, 1, "#fffcf0"); }
  function house(o){ var x0 = o.x0, w = o.w, y0 = o.y, y1 = o.y1, wy = y0 + 20, i, c = o.roof, wall = mk ? "#efe0c0" : ["#f8edd8", "#f6dfc6", "#eaf0ee", "#f7ecc0"][o.i % 4]; shade(x0 - 1, y1, w + 5, 4);
    if (!mk){ A.ob(o.s > 0 ? x0 + 13 : x0 + w - 21, y0 - 9, 8, 16, "#b8765c"); A.box(o.s > 0 ? x0 + 13 : x0 + w - 21, y0 - 9, 8, 2, "#d89a7c"); A.box((o.s > 0 ? x0 + 13 : x0 + w - 21) + 2, y0 - 4, 4, 1, "#8c5440"); }
    A.ob(x0, wy, w, y1 - wy, wall); if (mk){ for (i = 0; i < w; i += 4) A.box(x0 + i, y1 - 5, 3, 5, "#8a5a3c"); [x0, x0 + w - 3, o.x - 11, o.x + 9].forEach(function(x){ A.box(x, wy, 3, y1 - wy, "#7a4e34"); A.box(x, wy, 1, y1 - wy, "#9a6a48"); }); A.box(x0, y1 - 24, w, 2, "#7a4e34"); }
    else { for (i = wy + 6; i < y1 - 4; i += 6) A.box(x0, i, w, 1, "rgba(120,80,50,.16)"); [x0, x0 + w - 3].forEach(function(x){ A.box(x, wy, 3, y1 - wy, "#fffcf0"); }); A.box(x0, y1 - 4, w, 4, "#a89f94"); for (i = 0; i < w; i += 7) A.box(x0 + i, y1 - 4, 1, 4, "#847a70"); }
    roof(o, mk ? [c[0], "#4a5470", "#333a54", "#6f7a9c"] : c, 23, mk); if (mk){ A.box(x0 - 5, y0 + 20, w + 10, 2, c[1]); A.box(x0 - 5, y0 + 20, w + 10, 1, c[3]); }
    [-1, 1].forEach(function(s){ var x = o.x + s * Math.round(o.sw / 2 - 9); A.box(x, y0 + 24, 1, 5, K); });
    windows(o).forEach(function(x){ win(x, y1 - 21, false); if (!mk){ A.ob(x - 7, y1 - 8, 14, 3, "#a87650"); for (i = 0; i < 4; i++){ A.box(x - 6 + i * 4, y1 - 10, 1, 2, "#5e9e58"); A.box(x - 7 + i * 4, y1 - 12, 3, 2, [c[3], "#fffcf0"][i % 2]); } } });
    if (mk){ A.ob(o.x - 7, y1 - 20, 15, 19, "#a8744a"); for (i = 0; i < 15; i += 4) A.box(o.x - 7 + i, y1 - 20, 1, 19, "#7a4e34"); }
    else { A.ob(o.x - 7, y1 - 20, 14, 19, c[2]); A.box(o.x - 7, y1 - 20, 14, 1, c[3]); A.box(o.x - 4, y1 - 17, 8, 5, K); A.box(o.x - 3, y1 - 16, 6, 3, "#9cc0d8"); A.box(o.x - 5, y1 - 9, 10, 6, c[1]); A.box(o.x + 4, y1 - 11, 2, 2, "#ffd65c"); }
    A.ob(o.x - 9, y1, 18, 3, mk ? "#8a8478" : "#b8aa98"); }
  /* noren, open door, light: everything that changes on a house */
  function front(o, L){ var x = o.x, y1 = o.y1, c = o.roof, lit = !!o.done, i; if (lit){ windows(o).forEach(function(q){ win(q, y1 - 21, true); if (mk || !S.rm) L.push([q - cx, y1 - 15 - cy, 24 + A.flick(S, o.i)]); }); if (!mk) windows(o).forEach(function(q){ A.box(q - 6, y1 - 10, 12, 1, "#fffcf0"); }); }
    if (o.open){ A.box(x - 7, y1 - 20, 14, 19, "#4a2e20"); A.box(x - 6, y1 - 18, 12, 17, "#f0b45c"); A.box(x - 4, y1 - 14, 8, 13, "#ffdf94"); A.box(x - 7, y1 - 20, 3, 19, mk ? "#a8744a" : c[1]); A.box(x - 4, y1 - 20, 1, 19, K); L.push([x - cx, y1 - 8 - cy, 30]); }
    if (mk){ for (i = 0; i < 3; i++){ A.box(x - 7 + i * 5, y1 - 20, 4, 8, c[1]); A.box(x - 7 + i * 5, y1 - 13, 4, 1, c[2]); } A.box(x - 8, y1 - 21, 16, 1, K); A.box(x - 1, y1 - 18, 2, 3, "#fffcf0"); A.paper(x - o.s * 17, y1 - 13, "red", lit); if (lit) L.push([x - o.s * 17 - cx, y1 - 13 - cy, 26 + A.flick(S, o.i)]); }
    /* the mailbox: its flag goes up with the parcel */
    else { var mx = x - o.s * Math.round(o.w / 2 - 2), my = y1 + 9, k = lit ? S.rm ? 1 : ease((S.t - o.done - .2) / .4) : 0; CP.shadow(mx, my, 4, 1); A.box(mx - 1, my - 9, 3, 9, K); A.box(mx, my - 9, 1, 8, "#a87650"); A.ob(mx - 5, my - 16, 11, 7, c[1]); A.box(mx - 5, my - 16, 11, 1, c[3]); A.box(mx - 3, my - 13, 5, 1, K); if (k < .5) A.ob(mx + 5, my - 12, 5, 2, "#e0503a"); else { A.ob(mx + 6, my - 13 - Math.round(k * 9), 1, 10, "#fffcf0"); A.ob(mx + 6, my - 22, 6, 4, "#ffd65c"); } }
    if (lit && !S.rm && !mk) for (i = 0; i < 3; i++){ var u = (S.t * .45 + i / 3 + o.ph) % 1, sx = (o.s > 0 ? o.x0 + 17 : o.x1 - 17); S.g.globalAlpha = .75 * (1 - u); A.disc(sx + Math.sin(u * 5 + i) * 3, o.y - 12 - u * 22, 1 + Math.round(u * 3), 1 + Math.round(u * 3), "#fffcf0"); S.g.globalAlpha = 1; } }
  function office0(o){ var x0 = o.x0, w = o.w, y0 = o.y, y1 = o.y1, i, c = ["", "#d9644a", "#a8432e", "#f08a6a"]; shade(x0 - 1, y1, w + 5, 4); A.ob(x0, y0 + 18, w, y1 - y0 - 18, mk ? "#efe0c0" : "#f8edd8"); if (mk) [x0, x0 + w - 3].forEach(function(x){ A.box(x, y0 + 18, 3, y1 - y0 - 18, "#7a4e34"); }); else for (i = y0 + 26; i < y1; i += 6) A.box(x0, i, w, 1, "rgba(120,80,50,.16)");
    roof(o, mk ? ["", "#a8452e", "#7a2f20", "#cf6448"] : c, 20, mk); A.ob(o.x - 13, y0 + 1, 26, 15, "#fff6e0"); P.envelope(o.x - 6, y0 + 4, "#ffffff");
    A.ob(o.x - 28, y0 + 26, 56, 28, "#5a3826"); A.box(o.x - 28, y0 + 26, 56, 3, "#3f2618"); for (i = 0; i < 3; i++){ A.box(o.x - 26, y0 + 34 + i * 6, 12, 1, "#8c5c3e"); A.box(o.x + 14, y0 + 34 + i * 6, 12, 1, "#8c5c3e"); A.box(o.x - 25 + i * 3, y0 + 31 + i * 6, 3, 3, ["#a8d0e8", "#f6b8b0", "#dcb07c"][i]); A.box(o.x + 21 - i * 3, y0 + 31 + i * 6, 3, 3, ["#dcb07c", "#c8dc98", "#f2d68a"][i]); }
    A.ob(x0 + 5, y1 - 14, 7, 14, "#d9644a"); A.box(x0 + 5, y1 - 14, 7, 2, "#f08a6a"); A.box(x0 + 6, y1 - 10, 5, 1, K); A.box(x0 + 5, y1 - 3, 7, 1, "#a8432e"); }
  function office1(o, L){ var g = S.g, y0 = o.y, y1 = o.y1, i, hop = !S.rm && S.t - duckHop < .5 ? Math.abs(Math.sin((S.t - duckHop) * 12)) * 4 : 0; g.save(); g.beginPath(); g.rect(o.x - 28, y0 + 26, 56, y1 - y0 - 40); g.clip(); S.critter(boss, S.over || n === total || S.t - duckHop < 1.4 ? "happy" : "rest", o.x, y1 - 11 - hop, {shadow: false, fx: false}); g.restore(); A.use(g);
    for (i = 0; i < 9; i++){ A.ob(o.x - 32 + i * 7, y0 + 21, 7, 7, i % 2 ? "#fffcf0" : mk ? "#4a7fb5" : "#d9644a"); A.box(o.x - 31 + i * 7, y0 + 28, 5, 2, K); A.box(o.x - 30 + i * 7, y0 + 28, 3, 1, i % 2 ? "#fffcf0" : mk ? "#4a7fb5" : "#d9644a"); }
    A.ob(o.x - 31, y1 - 15, 62, 4, "#dcae7c"); A.box(o.x - 31, y1 - 15, 62, 1, "#f0cfa0"); A.ob(o.x - 29, y1 - 10, 58, 9, "#a87650"); for (i = 6; i < 58; i += 9) A.box(o.x - 29 + i, y1 - 10, 1, 9, "#8c5c3e"); for (i = 0; i < Math.min(2, total - n - 1); i++) parcel(A, P, o.x - 20 + i * 39, y1 - 15, n + 1 + i);
    if (mk) [-1, 1].forEach(function(s){ A.paper(o.x + s * 38, y0 + 34, "cream", true); L.push([o.x + s * 38 - cx, y0 + 34 - cy, 32 + A.flick(S, s)]); }); L.push([o.x - cx, y1 - 26 - cy, 44]); }
  function pond(o){ var x = o.x, y = Math.round(o.y + o.h / 2), a = o.w / 2, b = o.h / 2, B = [[0, 0, a, b], [-a * .3, 3, a * .66, b * .92], [a * .34, -2, a * .6, b * .95]]; [[4, mk ? "#6a6458" : "#7fb26c"], [2, K], [0, "#4f9ec4"], [-5, "#4490b8"], [-12, "#3b80aa"]].forEach(function(q){ B.forEach(function(e){ A.disc(x + e[0], y + e[1], Math.round(e[2] - 4 + q[0]), Math.round(e[3] - 4 + q[0] * .8), q[1]); }); });
    for (var i = 0; i < 9; i++) A.box(x - a * .7 + (i * 31) % (a * 1.35), y - b * .6 + (i * 17) % (b * 1.2), 7, 1, "#8fd0f0"); A.reeds(x - a + 2, y + b * .6); A.reeds(x + a - 16, y - b * .55); V.pads.forEach(function(p, k){ A.lily(p[0], p[1], k === 1); }); [[-.75, .72], [-.6, .84], [.7, .78], [.86, .5], [-.95, .1]].forEach(function(s, k){ A.disc(x + s[0] * a, y + s[1] * b, 4 - k % 2, 3, K); A.disc(x + s[0] * a, y + s[1] * b, 3 - k % 2, 2, "#a8a298"); A.box(x + s[0] * a - 1, y + s[1] * b - 2, 2, 1, "#d0cabe"); }); }
  function bloom(x, y, k){ var c = ["#f6968c", "#fffcf0", "#c0a8cc", "#ffd65c"][k % 4]; A.box(x, y - 3, 1, 4, "#3f7a46"); A.box(x - 1, y - 5, 3, 1, c); A.box(x, y - 6, 1, 3, c); A.box(x, y - 5, 1, 1, c === "#ffd65c" ? "#d9644a" : "#ffd65c"); }
  function ground(q){ PEN = q; var W = V.W, HH = V.H, c = 2, w = Math.ceil(W / c), h = Math.ceil(HH / c), M = new Uint8Array(w * h), x, y, i; H.grass(0, 0, W, HH);
    function disc(p, r, v){ for (var Y = Math.max(0, Math.floor((p[1] - r) / c)); Y <= Math.min(h - 1, (p[1] + r) / c); Y++) for (var X = Math.max(0, Math.floor((p[0] - r) / c)); X <= Math.min(w - 1, (p[0] + r) / c); X++){ var a = X * c + 1 - p[0], b = Y * c + 1 - p[1]; if (a * a + b * b < r * r && M[Y * w + X] < v) M[Y * w + X] = v; } }
    V.path.forEach(function(p){ disc(p, p[2] + 2, 1); }); V.path.forEach(function(p){ disc(p, p[2], 2); });
    for (y = 0; y < h; y++) for (x = 0; x < w; x++){ var v = M[y * w + x]; if (!v) continue; var X = x * c, Y = y * c, k = A.hash(X >> 2, Y >> 2), col; if (v === 1) col = mk ? "#6e8a5c" : "#8fb870"; else if (mk){ var row = Math.floor(Y / 8), bx = (X + (row % 2) * 6) % 12; col = Y % 8 === 6 || bx === 10 ? "#94897a" : A.hash(Math.floor((X + (row % 2) * 6) / 12), row) < .4 ? "#b8ab96" : "#c4b8a2"; } else col = k < .3 ? "#c8a873" : k < .5 ? "#d8b984" : "#d1b07b"; A.box(X, Y, c, c, col); }
    if (!mk) for (i = 0; i < V.path.length; i += 9){ var p = V.path[i]; A.box(p[0] - 5 + (i * 7) % 11, p[1] - 4 + (i * 5) % 9, 3, 2, "#b89868"); A.box(p[0] - 5 + (i * 7) % 11, p[1] - 4 + (i * 5) % 9, 2, 1, "#ead2a4"); }
    /* the woods around the village */
    for (y = -14; y < top - 6; y += 13) for (x = -8 - (y & 1) * 7; x < W; x += 16) P.tree(x + A.hash(x, y) * 4, y + A.hash(x, y + 2) * 6, x >> 3); for (x = -14; x < W; x += 16) P.tree(x + A.hash(x, 3) * 4, top + 2 + A.hash(x, 4) * 6, x >> 3); for (y = top + 8; y < HH; y += 15){ P.tree(-9 + A.hash(y, 1) * 4, y, y >> 3); P.tree(W - 12 + A.hash(y, 2) * 4, y + 6, y >> 2); } for (x = -8; x < W; x += 16) P.tree(x + A.hash(x, 5) * 4, HH - 22 + A.hash(x, 6) * 5, x >> 3);
    pond(V.pond); V.beds.forEach(function(o){ A.ob(o.x0, o.y, o.w, o.h, "#8c6444"); A.box(o.x0, o.y, o.w, 1, "#a87c58"); for (i = 0; i < 24; i++) bloom(o.x0 + 5 + (i % 8) * (o.w - 9) / 7.3, o.y + 9 + Math.floor(i / 8) * 7, i + Math.floor(i / 8)); });
    V.all.forEach(function(o){ if (o.k === "po") office0(o); else if (!o.k) house(o); }); V.deco.forEach(function(d){ if (d.k === "fl") for (i = 0; i < 6; i++) bloom(d.x - 9 + (i % 3) * 8 + (i > 2 ? 4 : 0), d.y - 6 + (i > 2 ? 7 : 0), i + Math.floor(d.v * 4)); }); }
  /* a tree is painted once on a canvas of its own; in the market every second one is in blossom */
  function treePic(pink){ return A.still(S, "tree" + pink, function(q){ P.bigTree(25, 62); if (pink === 1){ var d = q.getImageData(0, 0, 50, 66), M = {"#3f7a46": [205, 104, 128], "#5e9e58": [240, 146, 160], "#86c072": [255, 190, 196], "#b9e19c": [255, 232, 230]}, i; for (i = 0; i < d.data.length; i += 4){ var m = M["#" + [0, 1, 2].map(function(j){ return ("0" + d.data[i + j].toString(16)).slice(-2); }).join("")]; if (m){ d.data[i] = m[0]; d.data[i + 1] = m[1]; d.data[i + 2] = m[2]; } } q.putImageData(d, 0, 0); } else if (pink === 2) [[14, 26], [31, 22], [24, 34], [36, 32]].forEach(function(a){ A.disc(a[0], a[1], 2, 2, K); A.disc(a[0], a[1], 1, 1, "#e0503a"); A.box(a[0] - 1, a[1] - 1, 1, 1, "#ffb8a0"); }); }, 50, 66); }
  function deco(d, L){ if (d.k === "big"){ /* a tree in front of the chick lets it shine through */ var hid = Math.abs(d.x - me.x) < 27 && me.y < d.y && me.y > d.y - 52; S.g.globalAlpha = hid ? .55 : 1; S.g.drawImage(treePic(d.v < .5 ? mk ? 1 : 2 : 0), d.x - 25, d.y - 62); S.g.globalAlpha = 1; } else if (d.k === "tree") S.g.drawImage(A.still(S, "small", function(){ P.tree(2, 1); }, 24, 24), d.x - 12, d.y - 19); else if (d.k === "bush") S.g.drawImage(A.still(S, "bush", function(){ P.bush(2, 1); }, 24, 24), d.x - 12, d.y - 17);
    else if (d.k === "bam") S.g.drawImage(A.still(S, "bam", function(){ A.bamboo(9, 50, 46); }, 34, 52), d.x - 16, d.y - 50); else if (d.k === "sun"){ A.sunflower(d.x - 4, d.y); A.sunflower(d.x + 5, d.y - 3); } else if (d.k === "hay") A.hay(d.x - 10, d.y - 12); else if (d.k === "pump"){ A.pumpkin(d.x - 3, d.y - 6); A.pumpkin(d.x + 6, d.y - 4); } else if (d.k === "barrel") A.barrel(d.x - 5, d.y - 14); else if (d.k === "crate") A.crate(d.x - 7, d.y - 10, mk ? "#f28434" : "#e0503a"); else if (d.k === "post"){ var l = A.post(S, d.x - 3, d.y, d.v < .5 ? "red" : "cream"); L.push([l[0] - cx, l[1] - cy, 34 + A.flick(S, d.x)]); } }
  function folkAt(h){ var k = h.out; return [h.x + h.s * 24 * k, h.y1 + 3 + 10 * Math.min(1, k * 1.6)]; }
  function draw(g){ var L = [], Q = [], X = Math.round(cx), Y = Math.round(cy), i; g.drawImage(A.still(S, "village", ground, V.W, V.H), -X, -Y); g.save(); g.translate(-X, -Y); A.use(g);
    function seen(o, m){ return o.x1 + m > X && o.x0 - m < X + S.W && o.y1 + m > Y && o.y - m < Y + S.H; }
    if (!S.rm) for (i = 0; i < 5; i++) if (Math.floor(S.t * 1.4 + i * 1.7) % 4 === 0) A.box(V.pond.x - 30 + (i * 37) % 62, V.pond.y + 12 + (i * 23) % 28, 5, 1, "#dff2ff");
    homes.forEach(function(h){ if (seen(h, 30)) front(h, L); }); if (seen(V.po, 30)) office1(V.po, L);
    if (mark && S.t - mark.t < .5 && !S.rm){ var u = 1 - (S.t - mark.t) / .5, r = 3 + Math.round(u * 6); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function(q){ A.box(mark.x + q[0] * r - (q[0] > 0 ? 3 : 0), mark.y + q[1] * r * .6, 4, 1, "#fffcf0"); A.box(mark.x + q[0] * r, mark.y + q[1] * r * .6 - (q[1] > 0 ? 2 : 0), 1, 3, "#fffcf0"); }); }
    V.deco.forEach(function(d){ if (d.k !== "fl" && d.k !== "bed" && d.x > X - 30 && d.x < X + S.W + 30 && d.y > Y - 5 && d.y < Y + S.H + 64) Q.push([d.y, function(){ deco(d, L); A.use(g); }]); });
    homes.forEach(function(h){ if (h.out < .02 || !h.mode || !seen(h, 40)) return; var p = folkAt(h); Q.push([p[1], function(){ var no = h.no && S.t - h.no < .95 && !h.done, joy = h.done && (S.over || h.joy && S.t - h.joy < 2 || S.t - h.done < 2.4), mv = h.go !== undefined && h.out > .02 && h.out < .98; g.save(); if (h.out < .3){ g.beginPath(); g.rect(h.x - 7, h.y1 - 20, 40 * (h.out > .15 ? 1 : .35), 26); g.clip(); } S.critter(h.who, mv ? "move" : joy ? "happy" : "rest", p[0] + (no && !S.rm ? Math.round(Math.sin((S.t - h.no) * 17) * 1.4) : 0), p[1], {way: "h" + h.ph, phase: h.ph, flip: mv ? (h.go ? h.s < 0 : h.s > 0) : h.done ? h.s < 0 : h.s > 0, fx: !!joy}); g.restore(); A.use(g);
      if (no){ A.ob(p[0] - 9, p[1] - 38, 18, 11, "#fffcf0"); A.box(p[0] - 1, p[1] - 27, 3, 2, "#fffcf0"); A.box(p[0], p[1] - 25, 1, 1, K); P.envelope(p[0] - 6, p[1] - 37, "#fff6e0"); for (i = 0; i < 9; i++){ A.box(p[0] - 4 + i, p[1] - 37 + i, 2, 1, "#d9443a"); } }
      if (h.have){ parcel(A, P, h.x + h.s * 44, h.y1 + 12, h.gift, true); } L.push([p[0] - cx, p[1] - 8 - cy, 30]); }]); });
    /* the surprises */
    var fp = V.pads[frog.pad], ft = S.t - frog.t; if (ft < .55 && !S.rm){ var k = ft / .55, to = [V.pond.x + (fp[0] < V.pond.x ? 6 : -8), V.pond.y + V.pond.h / 2 + 2]; S.critter("frog", "move", fp[0] + (to[0] - fp[0]) * k, fp[1] + (to[1] - fp[1]) * k - Math.sin(k * Math.PI) * 15, {fx: false, shadow: false, flip: to[0] < fp[0]}); A.use(g); frog.to = to; } else if (ft < 1.5 && frog.to && !S.rm){ var rr = 3 + Math.round((ft - .55) * 14); g.globalAlpha = 1 - (ft - .55) / .95; A.box(frog.to[0] - rr, frog.to[1], rr * 2, 1, "#dff2ff"); A.box(frog.to[0] - rr * .6, frog.to[1] - 2, rr * 1.2, 1, "#dff2ff"); A.box(frog.to[0] - rr * .6, frog.to[1] + 2, rr * 1.2, 1, "#dff2ff"); g.globalAlpha = 1; } else if (ft > 5){ S.critter("frog", "rest", fp[0], fp[1], {fx: false, shadow: false, flip: fp[0] > V.pond.x}); A.use(g); }
    birds.forEach(function(b){ var t = S.t - b.t; if (t > 1.8 && t < 9) return; if (t < 1.8 && !S.rm) Q.push([9999, function(){ S.critter("shimaenaga", "move", b.x + b.d * (t * 70 + t * t * 20), b.y - t * 46 - t * t * 30, {fx: false, shadow: false, flip: b.d < 0, phase: b.ph}); A.use(g); }]); else Q.push([b.y, function(){ S.critter("shimaenaga", "rest", b.x, b.y - (!S.rm && (S.t + b.ph) % 3 < .3 ? 2 : 0), {fx: false, phase: b.ph, flip: b.d < 0}); A.use(g); }]); });
    Q.push([cat.y, function(){ S.critter(puss, cat.mv ? "move" : cat.m === "purr" ? "happy" : "rest", cat.x, cat.y, {flip: cat.d < 0, fx: false, way: "cat"}); A.use(g); }]);
    Q.push([me.y, function(){ chick(g); }]); Q.sort(function(a, b){ return a[0] - b[0]; }).forEach(function(q){ q[1](); });
    bits.forEach(function(b){ g.globalAlpha = Math.min(1, b.l / b.m * 1.6); if (b.r) A.disc(b.x, b.y, b.r, b.r - 1, b.c); else A.box(b.x, b.y, 2, 2, b.c); }); g.globalAlpha = 1;
    if (fly){ var f = S.rm ? 1 : (S.t - fly.t) / .34; if (f < 1){ var a = folkAt(fly.h), x1 = fly.h.x + fly.h.s * 44, y1 = fly.h.y1 + 12; parcel(A, P, me.x + me.d * 11 + (x1 - me.x - me.d * 11) * f, me.y - 4 + (y1 - me.y + 4) * f - Math.sin(f * Math.PI) * 20, fly.i); } else fly = null; }
    g.restore(); A.use(g);
    if (mk){ A.petals(S, 7, ["#ffd3cc", "#f6968c"]); L.push([me.x - cx, me.y - 9 - cy, 40 + A.flick(S, 3)]); homes.forEach(function(h){ if (h.big && h.l.el.style.visibility !== "hidden") L.push([h.l.x, h.l.y, Math.round(h.sw * .62)]); }); if (cat.y) L.push([cat.x - cx, cat.y - 8 - cy, 20]); L = L.concat(H.flies(S, 8, top + 10, S.H - 10, cx, cy)); H.dusk(S, .5, L); A.dots(S, L.filter(function(l){ return l[3] === "#d8f070"; })); } else H.flies(S, 7, top + 16, S.H - 20, cx, cy); }
  function chick(g){ var x = Math.round(me.x), y = Math.round(me.y), sad = bump && S.t - bump < .8, mode = S.over || n === total ? "cheer" : act && act.h.done ? "happy" : me.mv ? "walk" : pop > 0 && S.t - pop < .7 ? "happy" : "rest", up = (me.vy || 0) < -40 && Math.abs(me.vx || 0) < 40; g.save(); if (me.d < 0){ g.translate(x * 2, 0); g.scale(-1, 1); }
    /* a small red mail bag looks out behind the chick, the parcel is in front of it */
    var b = me.mv && !S.rm ? Math.floor(S.t * 7) % 2 : 0; A.ob(x - 14, y - 9 - b, 8, 7, "#d9644a"); A.box(x - 14, y - 9 - b, 8, 3, "#f08a6a"); A.box(x - 12, y - 7 - b, 1, 2, "#ffd65c"); if (up) hold(); S.chick(mode, x, y); A.use(g); if (!up) hold(); g.restore();
    function hold(){ if (n >= total || act && act.h.done || fly) return; var k = S.rm || pop < 0 ? 1 : clamp((S.t - pop) / .3, 0, 1), q = me.mv && !S.rm ? Math.floor(S.t * 7) % 2 : 0; parcel(A, P, x - 6 + 20 * ease(k), y - 1 - q - Math.round(Math.sin(k * Math.PI) * 18), n); }
    if (sad && !S.rm){ A.box(x + 9, y - 27, 2, 4, K); A.box(x + 9, y - 22, 2, 2, K); } }

  G.begin = function(){ duckHop = S.t; pop = S.t; (boss === "duck" ? fx.quack : function(){ H.call(boss); })(); S.after(.12, fx.bag); };
  G.next = function(){ if (S.busy || goal || way.length || n >= total) return null; return cur().l.el; };
  G.lay = lay; S.pips(0, total);
  G.step = function(dt){ H.amb(S, dt, mk ? "cricket" : Math.random() < .5 ? "peep" : "water", mk ? 3 : 5);
    if (!S.busy && !S.titled && !S.over) walk(dt); else { me.mv = false; me.vx = me.vy = 0; }
    if (act){ var a = act.h.x - act.h.s * 13; me.x += (a - me.x) * (S.rm ? 1 : Math.min(1, dt * 9)); me.y += (act.h.y1 + 13 - me.y) * (S.rm ? 1 : Math.min(1, dt * 9)); me.d = act.h.s; }
    homes.forEach(function(h){ if (h.go === undefined) return; h.out = S.rm ? h.go : clamp(h.out + (h.go ? 1 : -1) * dt / .42, 0, 1); });
    bits = bits.filter(function(b){ b.l -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += (b.g || 0) * dt; return b.l > 0; });
    if (!S.rm && !S.titled){ var p = V.pads[frog.pad]; if (S.t - frog.t > 5 && Math.abs(p[0] - me.x) + Math.abs(p[1] - me.y) < 58){ if (S.t - frog.t > 6.5){ frog.t = S.t; fx.plop(); S.after(4.9, function(){ frog.pad = (frog.pad + 1) % 3; }); } }
      birds.forEach(function(b){ if (S.t - b.t > 9 && Math.abs(b.x - me.x) + Math.abs(b.y - me.y) < 42 && me.mv){ b.t = S.t; b.d = me.x > b.x ? -1 : 1; fx.wings(); } });
      var dx = me.x - cat.x, dy = me.y - cat.y, d = Math.sqrt(dx * dx + dy * dy); cat.mv = false; if (cat.m === "sit" && d < 34 && S.t - cat.t > 8){ cat.m = "go"; cat.t = S.t; fx.meow(); } if (cat.m === "go"){ if (S.t - cat.t > 9 || d > 130){ cat.m = "sit"; cat.t = S.t; } else if (d > 27){ var v = Math.min(d - 24, 108 * dt), nx = cat.x + dx / d * v, ny = cat.y + dy / d * v; if (!solid(nx, ny)){ cat.x = nx; cat.y = ny; } else if (!solid(nx, cat.y)) cat.x = nx; else if (!solid(cat.x, ny)) cat.y = ny; cat.mv = true; if (Math.abs(dx) > 3) cat.d = dx > 0 ? 1 : -1; } } }
    cam(S.rm ? 1 : Math.min(1, dt * 5)); labels(); };
  G.draw = draw;
  /* for tests: where things are */
  G.look = function(){ return {me: me, homes: homes, V: V, cur: cur, cx: function(){ return cx; }, cy: function(){ return cy; }, solid: solid, find: find, act: act, jump: function(x, y){ me.x = x; me.y = y; way = []; goal = null; cam(1); labels(true); }}; };
  return G; }});
})(window);

/* The still picture of Parcel post for the card in a lesson (180 x 72). The middle 84 x 52 works alone as a thumbnail. */
(window.ADV_PICS = window.ADV_PICS || {}).post = function(g, P, CP, cr, A, S){
  var K = "#3b2419", x, y, i;
  P.lawn(S); A.box(0, 50, 180, 17, "#8fb870"); for (y = 52; y < 65; y += 3) for (x = 0; x < 180; x += 4){ var k = A.hash(x, y); A.box(x, y, 4, 3, k < .3 ? "#c8a873" : k < .5 ? "#d8b984" : "#d1b07b"); }
  P.tree(-5, 6); P.tree(162, 2); P.bush(160, 28); P.tree(-3, 28);
  function roof(X, Y, w, hh, c){ for (var j = 0; j < hh; j++){ var n = Math.round((hh - 1 - j) * .6), t = j % 6; A.box(X - 5 + n, Y + j, w + 10 - n * 2, 1, K); A.box(X - 4 + n, Y + j, w + 8 - n * 2, 1, t === 0 ? c[2] : t === 5 ? c[1] : c[0]); } n = Math.round((hh - 1) * .6); A.box(X - 5 + n, Y - 1, w + 10 - n * 2, 1, K); A.box(X - 5, Y + hh, w + 10, 1, K); }
  function house(X, Y, w, h, c, sign, lit){ A.ob(X, Y + 12, w, h - 12, "#f8edd8"); for (i = Y + 18; i < Y + h; i += 6) A.box(X, i, w, 1, "#ead8b8"); roof(X, Y, w, 14, c); var m = X + w / 2;
    A.ob(m - 14, Y + 17, 28, 8, "#d09a66"); A.box(m - 14, Y + 17, 28, 1, "#ecc48e"); A.box(m - 10, Y + 20, sign, 1, "#5a3826"); A.box(m - 10, Y + 22, sign - 5, 1, "#5a3826");
    A.ob(m - 5, Y + h - 14, 10, 14, lit ? "#ffdf94" : c[1]); if (!lit) A.box(m + 2, Y + h - 8, 2, 2, "#ffd65c"); [m - w / 2 + 5, m + w / 2 - 12].forEach(function(q){ A.ob(q, Y + h - 14, 7, 7, lit ? "#ffe48c" : "#9cc0d8"); A.box(q + 3, Y + h - 14, 1, 7, "#fffcf0"); }); }
  house(20, 7, 42, 43, ["#5a8fc0", "#3c6a98", "#8fc4e8"], 17, 0); house(100, 3, 50, 47, ["#d9644a", "#a8432e", "#f08a6a"], 20, 1);
  /* the mailbox with its flag up */
  A.ob(71, 38, 1, 13, "#a87650"); A.ob(67, 31, 10, 7, "#5a8fc0"); A.box(67, 31, 10, 1, "#8fc4e8"); A.box(69, 34, 5, 1, K); A.ob(78, 23, 1, 11, "#fffcf0"); A.ob(78, 23, 6, 4, "#ffd65c");
  P.chick(S, "happy", 86, 60); CP.use(g); A.use(g);
  A.ob(96, 50, 12, 9, "#dcb07c"); A.box(96, 50, 12, 1, "#f0cfa0"); A.box(101, 50, 2, 9, "#b83a2c"); A.box(96, 54, 12, 1, "#b83a2c"); A.box(99, 48, 2, 2, "#b83a2c"); A.box(103, 48, 2, 2, "#b83a2c");
  cr("rabbit", 124, 61); cr("duck", 36, 66); };
