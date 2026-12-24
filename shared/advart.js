/* Pictures and sounds of the adventure (Dec 2026): the night light, the market's furniture, and the sound effects. Used by shared/adventure.js and arcade/adventure.html.
   AdvArt.use(ctx) first; every painter then draws in art pixels. AdvArt.light(S, dark, [[x, y, r], ...]) darkens the picture except around the lights.
   AdvArt.snd.<name>() plays a sound through ArcadeFX (same switch and volume as the Arcade). */
(function(root){
"use strict";
var g = null, K = "#3b2419", A = {}, stamps = {};
function b(x, y, w, h, c){ g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }
function ob(x, y, w, h, c){ b(x - 1, y - 1, w + 2, h + 2, K); b(x, y, w, h, c); }
function disc(cx, cy, rx, ry, c){ g.fillStyle = c; cx = Math.round(cx); cy = Math.round(cy); for (var y = -ry; y <= ry; y++){ var w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - y * y / (ry * ry + .01)))); g.fillRect(cx - w, cy + y, 2 * w + 1, 1); } }
function hash(a, c){ var h = (a * 374761393 + c * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function canvas(w, h){ var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
A.use = function(ctx){ g = ctx; }; A.g = function(){ return g; }; A.box = b; A.ob = ob; A.disc = disc; A.hash = hash;
/* a picture that does not change is painted once: fn draws it on its own canvas */
A.still = function(S, key, fn, w, h){ w = w || S.W; h = h || S.H; S.stills = S.stills || {}; var k = key + w + "x" + h, c = S.stills[k]; if (!c){ c = S.stills[k] = canvas(w, h); var q = c.getContext("2d"), was = g; g = q; root.ChickPix.use(q); root.LessonScenes.P.use(q, root.ChickPix); fn(q); g = S.g; root.ChickPix.use(S.g); root.LessonScenes.P.use(S.g, root.ChickPix); g = was || S.g; } return c; };
/* ---------- light ---------- */
function stamp(r, kind){ var k = kind + r; if (stamps[k]) return stamps[k]; var c = canvas(r * 2 + 1, r * 2 + 1), q = c.getContext("2d"), was = g; g = q; (kind === "hole" ? [[1, .1], [.92, .11], [.84, .13], [.75, .16], [.66, .2], [.56, .26], [.45, .36], [.33, .55]] : [[.95, .025], [.8, .03], [.64, .04], [.48, .05], [.32, .07]]).forEach(function(s){ q.globalAlpha = s[1]; disc(r, r, Math.round(r * s[0]), Math.round(r * s[0] * .92), kind === "hole" ? "#000" : kind); }); g = was; return (stamps[k] = c); }
A.light = function(S, dark, lights, tint){ var W = S.W, H = S.H, d = S.dk; if (!d || d.width !== W || d.height !== H) d = S.dk = canvas(W, H); var q = d.getContext("2d"), c = S.g; q.globalCompositeOperation = "source-over"; q.clearRect(0, 0, W, H); q.globalAlpha = dark; q.fillStyle = tint || "#171b4a"; q.fillRect(0, 0, W, H); q.globalAlpha = 1; q.globalCompositeOperation = "destination-out";
  lights.forEach(function(l){ var r = Math.max(4, Math.round(l[2])); if (l[1] < -r || l[1] > H + r) return; q.drawImage(stamp(r, "hole"), Math.round(l[0]) - r, Math.round(l[1]) - r); }); c.drawImage(d, 0, 0);
  lights.forEach(function(l){ var r = Math.max(4, Math.round(l[2])); if (l[1] < -r || l[1] > H + r) return; c.drawImage(stamp(r, l[3] || "#ff8f3c"), Math.round(l[0]) - r, Math.round(l[1]) - r); }); };
/* the farm's furniture */
A.sunflower = function(x, y){ x = Math.round(x); y = Math.round(y); b(x, y - 17, 2, 17, "#3f7a46"); b(x - 5, y - 9, 5, 2, "#5e9e58"); b(x + 2, y - 6, 5, 2, "#5e9e58"); disc(x, y - 21, 6, 6, K); disc(x, y - 21, 5, 5, "#ffd65c"); disc(x, y - 21, 2, 2, "#8c5c3e"); };
A.lamp = function(x, y){ x = Math.round(x); y = Math.round(y); b(x - 2, y - 9, 5, 1, K); b(x - 3, y - 8, 1, 3, K); b(x + 3, y - 8, 1, 3, K); ob(x - 3, y - 5, 7, 2, "#8a8f9e"); ob(x - 2, y - 2, 5, 6, "#ffe9a0"); b(x, y, 1, 3, "#f28434"); ob(x - 3, y + 5, 7, 2, "#8a8f9e"); };
A.flag = function(x, y, d, c, S, h){ /* a small pennant on its pole */ h = h || 9; x = Math.round(x); y = Math.round(y); b(x, y - h, 1, h, K); for (var q = 0; q < 2; q++) for (var i = 0; i < 9; i++){ var k = i >> 1, w = S.rm || i < 5 ? 0 : Math.round(Math.sin(S.t * 4 + x)), n = Math.max(1, 7 - 2 * k), X = x + (d > 0 ? 1 + i : -1 - i), Y = y - h + k + w; if (q) { if (i < 8) b(X, Y, 1, n, c); } else b(X, Y - 1, 1, n + 2, K); } };
A.horseshoe = function(x, y){ disc(x, y, 6, 6, K); disc(x, y, 5, 5, "#c8ccd8"); disc(x, y - 1, 2, 3, "#7a4a34"); b(x - 2, y - 6, 5, 4, "#7a4a34"); };
/* cx, cy = how far the ground has moved: they stay at their place on it, and come in again on the other side */
function wrap(v, a, n){ return a + ((v - a) % n + n) % n; }
A.butterflies = function(S, n, y0, y1, cx, cy){ cx = cx || 0; cy = cy || 0; for (var i = 0; i < n; i++){ var x = wrap(hash(i, 7) * S.W + (S.rm ? 0 : Math.sin(S.t * .4 + i * 2) * 22) - cx, -8, S.W + 16), y = wrap(y0 + hash(i, 4) * (y1 - y0) + (S.rm ? 0 : Math.sin(S.t * 1.1 + i) * 9) - cy, y0 - 12, y1 - y0 + 24), o = !S.rm && Math.floor(S.t * 7 + i) % 2, c = ["#f6968c", "#fffcf0", "#ffd65c", "#8fc4e8"][i % 4]; b(x, y, 1, 3, K); b(x - (o ? 1 : 3), y - 1, o ? 1 : 3, 3, c); b(x + 1, y - 1, o ? 1 : 3, 3, c); } };
A.flick = function(S, i){ return S.rm ? 0 : Math.round(Math.sin(S.t * 2.3 + i * 1.7) * 1.2 + Math.sin(S.t * 5.1 + i) * .6); };
/* ---------- lanterns ---------- */
var LC = {red: ["#e0503a", "#b83a2c", "#ff9a6a"], cream: ["#ffe9b0", "#e8b860", "#fffcf0"], pink: ["#f6968c", "#d56a6a", "#ffd3cc"], blue: ["#8fc4e8", "#5a8fc0", "#dff2ff"]};
A.paper = function(x, y, col, on, big){ x = Math.round(x); y = Math.round(y); var c = on === false ? ["#565b80", "#40456a", "#6a6f96"] : LC[col || "red"], w = big ? 7 : 4, h = big ? 8 : 5; b(x, y - h - 4, 1, 4, K); b(x - 2, y - h - 1, 5, 2, K); disc(x, y, w + 1, h + 1, K); disc(x, y, w, h, c[0]); for (var i = -h + 2; i < h; i += 3) b(x - w + 1, y + i, 2 * w - 1, 1, c[1]); if (on !== false) b(x - 1, y - 2, 2, big ? 6 : 4, c[2]); b(x - 2, y + h, 5, 2, K); if (big){ b(x, y + h + 2, 1, 3, c[1]); } };
/* a line of paper lanterns across the picture; gives back their lights */
A.string = function(S, y, n, sag, r){ var W = S.W, L = [], cs = ["red", "cream", "pink", "cream"], i; for (i = 0; i <= W; i += 2){ var u = i / W, v = (u * 2) % 1, d = Math.sin(v * Math.PI) * sag; b(i, y + d, 2, 1, "#2a1a14"); } for (i = 0; i < n; i++){ var x = W * (i + .5) / n, vv = (x / W * 2) % 1, yy = y + Math.sin(vv * Math.PI) * sag + 9 + (S.rm ? 0 : Math.round(Math.sin(S.t * 1.3 + i) * .7)), sw = S.rm ? 0 : Math.round(Math.sin(S.t * 1.1 + i * 2) * .8); A.paper(x + sw, yy, cs[i % 4]); L.push([x + sw, yy, (r || 26) + A.flick(S, i)]); } return L; };
/* a post with a lantern; [x, y] = its foot */
A.post = function(S, x, y, col, on){ x = Math.round(x); y = Math.round(y); root.ChickPix.shadow(x, y, 5, 2); ob(x - 1, y - 26, 3, 26, "#7a4a2e"); ob(x - 1, y - 27, 9, 2, "#8c5c3e"); A.paper(x + 7, y - 15, col, on); return [x + 7, y - 15, 30 + A.flick(S, x)]; };
/* ---------- market things ---------- */
var CLOTH = {red: ["#d9644a", "#b84a34"], green: ["#5e9e58", "#3f7a46"], blue: ["#4a7fb5", "#34608f"], gold: ["#e0a030", "#b87c1c"], plum: ["#8a5a9e", "#6a417c"]};
A.stall = function(x, y, col, goods, open){ x = Math.round(x); y = Math.round(y); var c = CLOTH[col] || CLOTH.red, i; root.ChickPix.shadow(x + 19, y + 33, 21, 3); ob(x + 1, y + 9, 2, 23, "#6e4630"); ob(x + 35, y + 9, 2, 23, "#6e4630"); if (open === false) ob(x + 4, y + 10, 30, 13, "#8c5c3e"); else b(x + 4, y + 9, 30, 14, "#4a2e20");
  if (open === false) for (i = 0; i < 4; i++) b(x + 4, y + 12 + i * 3, 30, 1, "#6e4630");
  ob(x, y + 22, 38, 10, "#a87650"); b(x, y + 22, 38, 2, "#dcae7c"); for (i = 6; i < 38; i += 8) b(x + i, y + 25, 1, 7, "#8c5c3e");
  if (open !== false) A.goods(x + 3, y + 21, goods || "apples"); for (i = 0; i < 6; i++){ var X = x - 2 + i * 7; ob(X, y, 7, 8, i % 2 ? "#fffcf0" : c[0]); b(X, y + 7, 7, 1, i % 2 ? "#e6d8c0" : c[1]); b(X + 1, y + 8, 5, 2, K); b(X + 2, y + 8, 3, 1, i % 2 ? "#fffcf0" : c[0]); } b(x - 2, y, 42, 1, "rgba(255,255,255,.35)"); };
A.goods = function(x, y, k){ var i; for (i = 0; i < 6; i++){ var X = x + i * 5 + 1; if (k === "apples"){ disc(X + 1, y - 2, 2, 2, K); disc(X + 1, y - 2, 1, 1, i % 2 ? "#e0503a" : "#f28434"); } else if (k === "fish"){ b(X - 1, y - 3, 5, 3, K); b(X, y - 2, 3, 1, i % 2 ? "#8fc4e8" : "#c0d8e4"); } else if (k === "dango"){ b(X + 1, y - 8, 1, 8, "#dcae7c"); b(X, y - 8, 3, 2, "#f6968c"); b(X, y - 6, 3, 2, "#fffcf0"); b(X, y - 4, 3, 2, "#86c072"); } else if (k === "masks"){ disc(X + 1, y - 9, 2, 2, "#fffcf0"); b(X, y - 9, 1, 1, K); b(X + 2, y - 9, 1, 1, K); b(X + 1, y - 8, 1, 1, "#e0503a"); } else { b(X, y - 5, 3, 5, K); b(X + 1, y - 4, 1, 4, i % 2 ? "#ffd65c" : "#c0a8cc"); } } };
A.crate = function(x, y, f){ ob(x, y, 14, 10, "#a87650"); b(x, y + 3, 14, 1, "#6e4630"); b(x, y + 7, 14, 1, "#6e4630"); if (f) for (var i = 0; i < 3; i++){ disc(x + 3 + i * 4, y - 1, 2, 2, K); disc(x + 3 + i * 4, y - 1, 1, 1, f); } };
A.barrel = function(x, y){ ob(x, y, 11, 14, "#8c5c3e"); b(x, y + 3, 11, 1, "#5a5f6e"); b(x, y + 10, 11, 1, "#5a5f6e"); b(x + 3, y, 1, 14, "#6e4630"); b(x + 7, y, 1, 14, "#6e4630"); b(x, y, 11, 2, "#c08a5c"); };
A.hay = function(x, y){ ob(x, y, 20, 12, "#d9b24a"); b(x, y, 20, 2, "#f0d070"); for (var i = 0; i < 12; i++) b(x + (i * 7) % 18, y + 3 + (i * 5) % 8, 3, 1, i % 2 ? "#b88c30" : "#f0d070"); b(x + 5, y, 1, 12, "#a5562e"); b(x + 14, y, 1, 12, "#a5562e"); };
A.pumpkin = function(x, y){ disc(x, y, 6, 5, K); disc(x, y, 5, 4, "#e8843a"); b(x - 2, y - 3, 1, 7, "#c0622a"); b(x + 2, y - 3, 1, 7, "#c0622a"); b(x, y - 6, 2, 3, "#3f7a46"); };
A.bamboo = function(x, y, h){ for (var i = 0; i < 3; i++){ var X = x + i * 6, hh = h - (i * 13) % 17; b(X - 1, y - hh, 5, hh, "#1f4a38"); b(X, y - hh, 3, hh, i % 2 ? "#5e9e58" : "#4a8a50"); b(X, y - hh, 1, hh, "#86c072"); for (var j = 8; j < hh; j += 11) b(X - 1, y - j, 5, 1, "#1f4a38"); for (j = 14; j < hh; j += 16){ b(X + 3, y - j - 2, 6, 2, "#3f7a46"); b(X - 6, y - j - 6, 6, 2, "#5e9e58"); b(X + 7, y - j - 1, 4, 1, "#86c072"); } } };
A.reeds = function(x, y){ for (var i = 0; i < 5; i++){ var h = 9 + (i * 5) % 8; b(x + i * 3, y - h, 1, h, "#3f7a46"); if (i % 2) b(x + i * 3 - 1, y - h - 3, 3, 5, "#6e4630"); } };
A.lily = function(x, y, f){ disc(x, y, 6, 3, "#2f6b4a"); disc(x, y - 1, 5, 2, "#4a8a50"); b(x, y - 1, 6, 1, "#1f4a5a"); if (f){ b(x - 2, y - 4, 5, 3, "#f6968c"); b(x - 1, y - 5, 3, 1, "#ffd3cc"); b(x, y - 4, 1, 2, "#ffd65c"); } };
A.stones = function(x0, y0, w, h, a, c, seed){ for (var y = 0, r = 0; y < h; y += 7, r++) for (var x = r % 2 ? -5 : 0; x < w; x += 11){ var k = hash(x + (seed || 0), y); var X = Math.max(0, x), W = Math.min(w, x + 10) - X; if (W > 1) { b(x0 + X, y0 + y, W, 6, k < .4 ? a : c); b(x0 + X, y0 + y, W, 1, "rgba(255,255,255,.12)"); } } };
A.ground = function(S, x, y, w, h){ for (var Y = 0; Y < h; Y += 4) for (var X = 0; X < w; X += 4){ var k = hash(x + X, y + Y); b(x + X, y + Y, 4, 4, k < .3 ? "#c8a873" : k < .5 ? "#d8b984" : "#d1b07b"); } };
A.moon = function(x, y, r){ disc(x, y, r, r, "#fff3c4"); disc(x - 2, y - 2, Math.round(r * .75), Math.round(r * .75), "#fffbe6"); disc(x + Math.round(r * .35), y + 2, 2, 2, "#ecd9a0"); disc(x - 3, y + Math.round(r * .4), 1, 1, "#ecd9a0"); };
A.crystal = function(x, y, c, s){ s = s || 1; var h = 9 * s; [[0, h, c[0]], [-4 * s, h * .6, c[1]], [4 * s, h * .7, c[1]]].forEach(function(q){ for (var i = 0; i < q[1]; i++){ var w = Math.max(1, Math.round(Math.min(3 * s, (q[1] - (q[1] - i)) * .8 + 1))); b(x + q[0] - w / 2 - 1, y - q[1] + i, w + 2, 1, "#10132e"); b(x + q[0] - w / 2, y - q[1] + i, w, 1, q[2]); } b(x + q[0] - 1, y - q[1] + 3, 1, Math.max(1, q[1] - 5), c[2]); }); };
A.shroom = function(x, y, c){ b(x - 1, y - 4, 3, 4, "#e8dcc8"); disc(x, y - 5, 4, 2, "#10132e"); disc(x, y - 5, 3, 1, c); b(x - 3, y - 4, 7, 1, c); b(x - 1, y - 6, 1, 1, "#fff"); };
/* fireflies: gives back their lights */
A.flies = function(S, n, y0, y1, cx, cy){ cx = cx || 0; cy = cy || 0; var L = []; for (var i = 0; i < n; i++){ var x = wrap(hash(i, 3) * S.W + (S.rm ? 0 : Math.sin(S.t * .5 + i * 2.1) * 12 + Math.sin(S.t * .23 + i) * 9) - cx, -8, S.W + 16), y = wrap(y0 + hash(i, 9) * (y1 - y0) + (S.rm ? 0 : Math.cos(S.t * .4 + i * 1.3) * 8) - cy, y0 - 10, y1 - y0 + 20), a = S.rm ? 1 : .5 + .5 * Math.sin(S.t * 1.9 + i * 2.4); if (a > .35){ b(x, y, 1, 1, "#f4ffa0"); L.push([x, y, 4 + a * 4, "#d8f070"]); } } return L; };
A.dots = function(S, L){ L.forEach(function(l){ b(l[0], l[1], 1, 1, "#fbffc8"); }); };
A.stars = function(W, h){ for (var i = 0; i < W * h / 170; i++){ b(hash(i, 1) * W, hash(i, 2) * h, 1, 1, i % 4 ? "#aab4e8" : "#fff6d6"); } };
/* petals or leaves on the wind */
A.petals = function(S, n, c){ if (S.rm) return; for (var i = 0; i < n; i++){ var k = S.t * (9 + i % 4 * 3) + i * 57, y = k % (S.H + 20) - 10, x = (hash(i, 5) * S.W + k * .5 + Math.sin(S.t * 1.4 + i) * 7) % (S.W + 10) - 5; b(x, y, Math.floor(S.t * 4 + i) % 2 ? 2 : 1, 1, c[i % c.length]); } };
/* a puff of smoke, k from 0 to 1 */
A.puff = function(x, y, k){ if (k <= 0 || k >= 1) return; for (var i = 0; i < 9; i++){ var a = i * .7 + 1, d = 6 + k * 26 * (.6 + (i % 3) * .25), r = Math.max(1, Math.round((1 - k) * (9 - i % 3 * 2))); disc(x + Math.cos(a) * d, y + Math.sin(a) * d * .7 - k * 10, r + 1, r + 1, "#b8a890"); } for (i = 0; i < 9; i++){ a = i * .7 + 1; d = 6 + k * 26 * (.6 + (i % 3) * .25); r = Math.max(1, Math.round((1 - k) * (9 - i % 3 * 2))); disc(x + Math.cos(a) * d - 1, y + Math.sin(a) * d * .7 - k * 10 - 1, r, r, "#fffcf0"); } };
A.leaf = function(x, y, f){ b(x - 2, y, 5, 2, "#3f7a46"); b(x - 1, y - 1, 3, 3, "#5e9e58"); b(x + (f ? -3 : 3), y + 1, 1, 1, "#3f7a46"); };

/* ---------- sounds: small, wooden and soft; each is a few notes and a little noise ---------- */
var quiet = function(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } };
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var R = Math.random;
A.snd = {
  tap: function(){ T(740, 0, .07, "triangle", .36, 560); N(0, .04, .3, 3000); },
  peep: function(){ var f = 2300 + R() * 500; T(f, 0, .06, "sine", .11, f * 1.35); T(f * 1.1, .09, .07, "sine", .1, f * 1.5); },
  peeps: function(){ for (var i = 0; i < 4; i++){ var f = 2200 + R() * 700; T(f, i * .11, .06, "sine", .084, f * 1.3); } },
  sad: function(){ T(2000, 0, .2, "sine", .26, 1300); },
  bark: function(){ [0, .16].forEach(function(t){ T(330, t, .09, "sawtooth", .15, 170); N(t, .07, .22, 1800); }); },
  run: function(){ for (var i = 0; i < 5; i++) N(i * .08, .06, .4, 1600); },
  step: function(){ N(0, .06, .3, 1300 + R() * 500); },
  gate: function(){ T(190, 0, .06, "triangle", .3, 120); N(0, .05, .28, 1100); T(150, .09, .08, "triangle", .3, 90); N(.09, .06, .3, 900); },
  wood: function(){ T(240, 0, .14, "triangle", .6, 140); N(0, .09, .6, 1500); T(480, .01, .07, "triangle", .3, 380); },
  splash: function(){ N(0, .42, .42, 2600); N(.1, .3, .22, 5000); [620, 880, 740, 1050].forEach(function(f, i){ T(f, .12 + i * .06, .06, "sine", .09, f * 1.5); }); },
  hop: function(){ T(420, 0, .16, "triangle", .38, 820); },
  good: function(k){ var m = Math.pow(2, Math.min(k || 0, 7) / 12); [784, 1175].forEach(function(f, i){ T(f * m, i * .08, .22, "triangle", .22); T(f * m * 2, i * .08, .14, "sine", .07); }); },
  slip: function(){ T(330, 0, .16, "triangle", .24, 250); T(247, .14, .24, "triangle", .22, 180); },
  glow: function(){ N(0, .16, .12, 3200); [523, 659, 784, 1047].forEach(function(f, i){ T(f, .06 + i * .07, .35, "sine", .14); T(f * 2.01, .06 + i * .07, .2, "sine", .04); }); },
  hoot: function(){ T(392, 0, .16, "sine", .2, 370); T(392, .24, .34, "sine", .2, 340); },
  pick: function(){ T(988, 0, .14, "sine", .24); T(1319, .06, .16, "sine", .2); },
  sniff: function(){ for (var i = 0; i < 3; i++) N(i * .13, .07, .16, 6500); },
  tile: function(i){ var f = 520 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16][Math.min(i || 0, 7)] / 12); T(f, 0, .18, "triangle", .5); N(0, .05, .5, 2600); T(f * 2, 0, .1, "sine", .18); },
  back: function(){ T(400, 0, .1, "triangle", .4, 290); N(0, .05, .35, 1800); },
  rattle: function(){ for (var i = 0; i < 4; i++){ N(i * .07, .05, .26, 900); T(140 + (i % 2) * 30, i * .07, .05, "triangle", .22, 100); } },
  bolt: function(){ T(300, 0, .05, "square", .08, 200); N(0, .05, .3, 3500); T(170, .1, .12, "triangle", .32, 100); N(.1, .08, .26, 1200); },
  open: function(){ for (var i = 0; i < 6; i++) T(88 + i * 9, i * .1, .12, "sawtooth", .06, 100 + i * 11); N(.55, .2, .4, 900); T(110, .55, .25, "triangle", .36, 60); [392, 523, 659, 784].forEach(function(f, i){ T(f, .7 + i * .07, .5, "triangle", .13); }); },
  poof: function(){ N(0, .4, .85, 5200); T(900, 0, .26, "sine", .34, 180); T(1400, .1, .14, "sine", .16, 700); },
  giggle: function(){ [620, 780, 620, 780, 930].forEach(function(f, i){ T(f, i * .1, .07, "triangle", .2, f * 1.12); }); },
  dash: function(){ N(0, .3, .5, 3600); T(300, 0, .26, "triangle", .3, 900); },
  egg: function(){ N(0, .05, .34, 5200); T(1300, 0, .05, "triangle", .16, 700); T(260, .06, .2, "triangle", .2, 140); },
  spell: function(){ [1568, 1319, 1175, 988, 784, 1047, 1319, 1568].forEach(function(f, i){ T(f, i * .055, .16, "sine", .13); }); N(.1, .4, .1, 7000); },
  win: function(){ [[523, 0], [659, .11], [784, .22], [1047, .36], [784, .5], [1047, .61]].forEach(function(q){ T(q[0], q[1], .16, "triangle", .24); T(q[0] / 2, q[1], .16, "triangle", .12); }); T(1319, .74, .55, "triangle", .2); T(1047, .74, .55, "triangle", .14); T(523, .74, .6, "triangle", .16); },
  cheer: function(){ A.snd.win(); for (var i = 0; i < 6; i++) N(.8 + i * .13, .08, .1, 6000); },
  drum: function(){ T(170, 0, .3, "triangle", .8, 80); N(0, .07, .5, 1200); },
  cricket: function(){ var f = 3900 + R() * 500; for (var i = 0; i < 3; i++) T(f, i * .055, .035, "sine", .022); },
  drip: function(){ T(1500 + R() * 600, 0, .1, "sine", .12, 700); },
  water: function(){ N(0, .5, .16, 1100); }
};
root.AdvArt = A;
})(window);
