/* The lantern look of the Kanji Lab and Chick Code (owner, 26 Dec 2026): both live in the Arcade's evening, with its skins, wherever they are opened from.
   What you know lights up: a kanji is a lantern on a string (labs/kanji.html), a level is a stone on the path (shared/chickcode.js).
   Lantern.lanterns(box, [{t, s: 0 new | 1 learning | 2 known}]), Lantern.path(box, {n: levels, done: {n: 1}, next}); styles: shared/lantern.css */
(function(root){
"use strict";
var A = root.AdvArt, CP = root.ChickPix, W = 180, H = 104, GY = 72, K = "#10132e", raf = 0;
function rm(){ try { return matchMedia("(prefers-reduced-motion: reduce)").matches || !!root.ICA.load().settings.calm; } catch(e){ return false; } }
function v(x){ return getComputedStyle(document.documentElement).getPropertyValue("--a-" + x).trim() || "#" + x; }   /* the colors of the player's skin */
function cv(w, h){ var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
function glow(q, x, y, r, a){ var g = q.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, "rgba(255,200,90," + a + ")"); g.addColorStop(1, "rgba(255,200,90,0)"); q.fillStyle = g; q.fillRect(x - r, y - r, r * 2, r * 2); }
function night(){ var c = cv(W, H), q = c.getContext("2d"), i, k; A.use(q); CP.use(q); ["17132b", "211a3d", "2d2450", "3a2f63"].forEach(function(x, i){ q.fillStyle = v(x); q.fillRect(0, GY * i / 4, W, GY / 4 + 1); }); A.stars(W, GY - 24); A.moon(W - 22, 14, 8);
  [[-20, 120, 24, "120e24"], [70, 150, 17, "1c1636"]].forEach(function(m){ q.fillStyle = v(m[3]); for (i = 0; i < m[2]; i++){ k = Math.sqrt(1 - Math.pow(1 - i / m[2], 2)) * m[1] / 2; q.fillRect(Math.round(m[0] + m[1] / 2 - k), GY - m[2] + i, Math.round(k * 2), 1); } });
  A.box(0, GY, W, H - GY, "#3f6b4c"); A.box(0, GY, W, 2, "#5f9468"); for (i = 0; i < 34; i++) A.box((i * 47) % W, GY + 5 + (i * 13) % (H - GY - 8), 1, 3, i % 3 ? "#4f8058" : "#35593f"); return c; }
/* the player's own chick, with its color and hat */
function chick(q, x, base, mood){ var im = (!mood || mood === "chick") && CP.idle ? CP.idle(CP.RM ? 0 : performance.now() / 1000) : CP.sprites()[mood] || CP.sprites().chick, X = Math.round(x) - 10, Y = Math.round(base) - 20, PZ = root.ICAPrizes; CP.use(q); CP.shadow(Math.round(x), Math.round(base) - 1, 7, 2); if (PZ && PZ.drawWorn) PZ.drawWorn(q, im, X, Y); else q.drawImage(im, X, Y); }
function critter(q, id, mood, x, base, t){ if (root.Critters){ CP.use(q); root.Critters.draw(q, id, mood, t, x, base, {}); } }
/* draws again and again while it is on the page; the letters are real text in the screen's own pixels */
function mount(box, label, draw){ var c = cv(1, 1), g = c.getContext("2d"), art = cv(W, H), q = art.getContext("2d"), bg = null, still = rm(), t0 = performance.now(), last = 0, w = 0; box.innerHTML = ""; c.setAttribute("role", "img"); c.setAttribute("aria-label", label); box.appendChild(c); cancelAnimationFrame(raf); CP.sprites();
  function frame(now){ if (!c.isConnected) return; if (!still) raf = requestAnimationFrame(frame); if (now - last < 70 && !still) return; last = now; var cw = box.clientWidth, d = root.devicePixelRatio || 1; if (!cw) return; if (cw !== w || !bg){ w = cw; c.width = Math.round(cw * d); c.height = Math.round(cw * d * H / W); bg = night(); }
    var z = c.width / W, T = [], t = still ? 1 : (now - t0) / 1000; q.clearRect(0, 0, W, H); q.imageSmoothingEnabled = false; q.drawImage(bg, 0, 0); A.use(q); draw(q, t, function(s, x, y, px, col){ T.push([s, x, y, px, col]); }); g.imageSmoothingEnabled = false; g.drawImage(art, 0, 0, c.width, c.height); g.textAlign = "center"; g.textBaseline = "middle";
    T.forEach(function(x){ g.font = "700 " + Math.round(x[3] * z) + "px 'Hiragino Sans','Noto Sans JP','Noto Sans CJK JP','Yu Gothic',Silkscreen,sans-serif"; g.fillStyle = x[4]; g.fillText(x[0], x[1] * z, x[2] * z); }); }
  if (still){ frame(performance.now()); root.addEventListener("resize", function(){ frame(performance.now()); }); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ last = 0; frame(performance.now()); }); } else raf = requestAnimationFrame(frame); }
var ON = [["#565b80", "#40456a", "#e8e8ff"], ["#c98f5c", "#a87048", "#fff6e0"], ["#ffe08a", "#f0a848", "#3b2419"]];
var L = {};
L.lanterns = function(box, list, o){ o = o || {}; var n = list.length, lit = list.filter(function(x){ return x.s === 2; }).length;
  mount(box, lit + " of these " + n + " lanterns are lit", function(q, t, txt){ [3, W - 6].forEach(function(x){ A.box(x, 12, 3, 64, "#6e4630"); }); function sag(x){ return Math.sin(x / W * Math.PI) * 6; } for (var r = 0; r < 2; r++) for (var x = 4; x < W - 4; x += 2) A.box(x, 15 + r * 23 + sag(x), 2, 1, "#c98f5c");
    list.forEach(function(it, k){ var r = k < 6 ? 0 : 1, i = k % 6, x0 = 24 + i * 26.4, sw = Math.sin(t * 1.3 + k * 1.7) * .9, X = Math.round(x0 + sw), Y = Math.round(27 + r * 23 + sag(x0)), c = ON[it.s]; if (it.s === 2) glow(q, X, Y, 19 + Math.sin(t * 2 + k) * 1.5, .55); else if (it.s === 1) glow(q, X, Y, 13, .22); A.box(X, Y - 11, 1, 3, "#c98f5c"); A.disc(X, Y, 9, 8, K); A.disc(X, Y, 8, 7, c[0]); A.box(X - 6, Y + 4, 13, 2, c[1]); A.box(X - 3, Y - 9, 7, 2, K); A.box(X - 3, Y + 8, 7, 2, K); txt(it.t, X + .5, Y - .3, it.t.length > 1 ? 6.4 : 10.5, c[2]); });
    critter(q, "tanuki", lit > n / 2 || o.party ? "happy" : "rest", 152, 101, t); var hop = o.party ? Math.abs(Math.sin(t * 5)) * 5 : 0; chick(q, 28, 101 - hop, lit || o.party ? "happy" : "chick"); A.use(q); }); };
L.path = function(box, o){ var P = [[13, 95], [39, 95], [65, 95], [65, 81], [91, 81], [117, 81], [117, 95], [143, 95]], a = Math.max(0, Math.min(o.n - 8, Math.floor((o.next - 1) / 8) * 8)); if (o.next > o.n) a = Math.max(0, o.n - 8);
  mount(box, "Level " + Math.min(o.next, o.n) + " of " + o.n + " is next", function(q, t, txt){ CP.use(q); [[14, 48], [150, 50], [36, 52], [128, 47]].forEach(function(p, i){ CP.tree(p[0], p[1], i % 2); }); A.use(q);
    P.forEach(function(p, i){ var n = a + i + 1; if (n > o.n) return; var on = !!o.done[n], c = on ? ON[2] : ["#8a7f9c", "#6b6280", "#f6f2ff"]; if (on) glow(q, p[0], p[1], 20 + Math.sin(t * 2 + i) * 1.5, .5); A.box(p[0] - 12, p[1] - 7, 24, 13, "#2b1a12"); A.box(p[0] - 11, p[1] - 6, 22, 11, c[0]); A.box(p[0] - 11, p[1] + 3, 22, 2, c[1]); txt(String(n), p[0], p[1] - 1.2, 8, c[2]); });
    var tw = 1 + Math.round(Math.sin(t * 4)); glow(q, 169, 93, 16, .6); A.box(168, 88 - tw, 3, 9 + tw * 2, "#fff6b0"); A.box(165 - tw, 91, 9 + tw * 2, 3, "#fff6b0");
    var at = P[Math.min(7, Math.max(0, Math.min(o.next, o.n) - a - 1))], hop = o.next > o.n ? Math.abs(Math.sin(t * 5)) * 6 : Math.max(0, Math.sin(t * 2.2)) * 3; chick(q, at[0], at[1] - 5 - hop, "happy"); A.use(q); }); };
/* the lit sign, as in the Arcade */
L.sign = function(t, s){ return '<header class="pz-sign"><h1>' + root.ICA.esc(t) + "</h1>" + (s ? "<p>" + root.ICA.esc(s) + "</p>" : "") + "</header>"; };
root.Lantern = L;
})(window);
