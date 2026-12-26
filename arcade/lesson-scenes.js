/* IT CHICK Academy · the living scenes of the lesson games (Practice, Flashcards, Blitz, Survival, Boss Battle, Course Mix), Dec 2026.
   The games themselves (questions, scores, tickets) stay in arcade/index.html. Above every question there is a little stage, and the game tells it
   what happens; the stage only draws. Each scene is a file of its own in arcade/scenes/ and joins with LessonScenes.add(name, def).
   THE CHICK IS ALWAYS THE PLAYER.

   def = {
     init: function(S){},                 set up S.v (your own values); S.d holds what the game said at the start
     on: {name: function(S, d){}},         what happens in the game (all optional):
        question {i, n, unit}   right {streak, pts, i, n}   wrong {streak, i, n}   next {}   lives {n}   time {left, total}   hp {hp}
        show {q}   reveal {}   rate {r}    (Flashcards)      end {won, clean}
     step: function(S, dt){},              dt in seconds, never more than .1
     draw: function(S, g){},               everything, every frame, in art pixels (S.W x S.H); feet of the ground at S.base
     endTime: 1200,                        ms the last animation needs before the results (0 with reduced motion)
     poster: function(S, g){}              the picture on the start screen (default: draw after init, nothing happening) }
   S: W, H, base, t (seconds), rm (reduced motion: no loops; show the end state of everything at once), demo (start screen), CP (ChickPix), CR (Critters), v, d
   S.after(sec, fn), S.burst(x, y, colors, n), S.say(x, y, text, color), S.sfx(kind, arg) and the painters in LessonScenes.P */
(function(root){
"use strict";
var DEFS = {}, K = "#3b2419";
var MQ = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)");
/* one animal for each course: the boss of its units, and the one behind its stall in Course Mix */
/* chosen by the owner, 24 Dec 2026, 17:32 */
var BOSS = {t1:"hen", t2:"hedgehog", t3:"squirrel", t4:"owl", e1:"frog", e2:"fox", e3:"tanuki", e4:"ermine", e5:"corgi", e6:"cow", a1:"husky", d1:"cat2", w1:"bear", t5:"redpanda", t6:"wolf", t7:"otter", h1:"sheep", m1:"poodle", s1:"shimaenaga", b1:"goose", c1:"collie", t8:"rabbit"};

/* ---------- painters: the Arcade's own pieces (ChickPix grass, trees and paths; Pair Up's barn; Kana Keys' fence and field) ---------- */
var g = null, CP = null;
function box(x, y, w, h, c){ g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }
function ob(x, y, w, h, c){ box(x - 1, y - 1, w + 2, h + 2, K); box(x, y, w, h, c); }
function art(rows, x, y, pal){ x = Math.round(x); y = Math.round(y); rows.forEach(function(r, j){ for (var i = 0; i < r.length; i++){ var c = r[i] === "K" ? K : pal[r[i]]; if (c){ g.fillStyle = c; g.fillRect(x + i, y + j, 1, 1); } } }); }
var P = {
  use: function(ctx, cp){ g = ctx; CP = cp; },   /* for pictures outside a stage */
  K: K, box: box, ob: ob, art: art,
  blob: function(x, y, rx, ry, c, line){ CP.blob(Math.round(x), Math.round(y), rx, ry, c, line); },
  lawn: function(S, y0, y1){ for (var y = y0 || 0; y < (y1 || S.H); y += 20) for (var x = 0; x < S.W; x += 20) CP.grass(x, y, x + 7); },
  path: function(S, y){ for (var x = 0, i = 0; x < S.W; x += 20, i++) CP.pathTile(x, y, i, [false, true, false, true]); },
  tree: function(x, y, v){ CP.tree(x, y, v); }, bush: function(x, y){ CP.bush(x, y); },
  sky: function(S, colors, gy){ var b = Math.ceil(gy / colors.length); colors.forEach(function(c, i){ box(0, i * b, S.W, b, c); }); },
  DAY: ["#8fd0f0", "#a6daf3", "#bde3f6", "#d1ecf8", "#e3f4fb"], DUSK: ["#8d7bb5", "#c78fae", "#f0a58c", "#f9c48a", "#fde0a4"], NIGHT: ["#1d2347", "#262d58", "#303968", "#3c4678"],
  cloud: function(x, y){ box(x, y, 22, 5, "#fff"); box(x + 4, y - 3, 10, 3, "#fff"); box(x + 12, y - 5, 7, 5, "#fff"); box(x + 2, y + 5, 18, 1, "#d2e8f5"); },
  hill: function(x, y, w, h, c){ for (var X = 0; X <= w; X++){ var d = (X - w / 2) / (w / 2), hh = Math.round(h * Math.sqrt(Math.max(0, 1 - d * d))); box(x + X, y - hh, 1, hh, c); } },
  field: function(S, gy, a, b, c, d){ box(0, gy, S.W, S.H - gy, a || "#5e9a4c"); box(0, gy, S.W, 3, b || "#7fb069"); for (var x = 2; x < S.W; x += 7){ box(x, gy - 1, 1, 2, c || "#a9d18e"); box(x + 2, gy - 2, 1, 3, c || "#a9d18e"); } for (x = 5; x < S.W; x += 11) for (var y = gy + 8; y < S.H; y += 13) box((x + y * 3) % S.W, y + (x % 3) * 2, 2, 1, d || "#4c8640"); },
  fence: function(S, y){ box(0, y + 3, S.W, 3, K); box(0, y + 9, S.W, 3, K); box(0, y + 3, S.W, 2, "#a87650"); box(0, y + 9, S.W, 2, "#a87650"); for (var x = 4; x < S.W; x += 16){ box(x - 1, y - 1, 5, 16, K); box(x, y, 3, 15, "#c08a5c"); box(x + 2, y, 1, 15, "#8c5c3e"); } },
  barn: function(S, wall){ box(0, 0, S.W, wall, "#7a4e34"); for (var y = 9; y < wall; y += 10) box(0, y, S.W, 1, "#66402a"); for (var x = 27; x < S.W; x += 40) box(x, 0, 1, wall, "rgba(43,26,18,.25)");
    box(0, wall, S.W, 2, K); box(0, wall + 2, S.W, 2, "#8c5c3e"); box(0, wall + 4, S.W, S.H - wall, "#e6ca85"); for (y = wall + 10; y < S.H; y += 12) box(0, y, S.W, 2, "#d9ba71"); for (var i = 0; i < 26; i++) box((i * 53 + 17) % (S.W - 4), wall + 6 + (i * 37) % Math.max(1, S.H - wall - 8), 4, 1, "#c9a557"); },
  bigTree: function(x, base){ CP.bigTree(x, base); },
  apple: function(x, y){ art(["....KG..", ".KKKKKK.", "KRHRRRRK", "KHRRRRRK", "KRRRRRrK", "KRRRRrrK", ".KRRrrK.", "..KKKK.."], x - 4, y - 5, {G: "#5e9e58", R: "#e0503a", r: "#b83a2c", H: "#ffb8a0"}); },
  acorn: function(x, y){ art(["...K...", ".KKKKK.", "KBBbBBK", "KKKKKKK", "KYyyyoK", ".KyyoK.", "..KKK.."], x, y, {B: "#8c5c3e", b: "#a8744f", y: "#d9a640", Y: "#ffe08a", o: "#b98030"}); },
  basket: function(x, y, w, h, cloth){ cloth = cloth || ["#f6968c", "#ffd3cc"]; ob(x + 1, y + 4, w - 2, h - 5, "#a86f3a"); for (var r = 0; r * 4 < h - 11; r++) for (var c = 0; c * 5 < w - 4; c++) if ((r + c) % 2){ var X = x + 2 + c * 5, ww = Math.min(5, x + w - 2 - X); box(X, y + 7 + r * 4, ww, 3, "#c98f52"); box(X, y + 7 + r * 4, ww, 1, "#e0b075"); } ob(x, y, w, 4, cloth[0]); box(x, y, w, 1, cloth[1]); },
  egg: function(x, y){ art(["..KKK..", ".KWWWK.", ".KHWWK.", "KHWWWWK", "KWWWWWK", "KWWWWwK", ".KWwwK.", "..KKK.."], x - 3, y - 6, {W: "#fff3dc", H: "#ffffff", w: "#e6cfa8"}); },
  eggSide: function(x, y){ art([".KKKKK..", "KHHWWWK.", "KWWWWWWK", "KWWWWwwK", ".KwwwwK.", "..KKKK.."], x - 4, y - 5, {W: "#fff3dc", H: "#ffffff", w: "#e6cfa8"}); },
  /* a straw nest with n eggs: the lives */
  nest: function(x, y, n){ x = Math.round(x); y = Math.round(y); CP.blob(x, y - 6, 13, 3, "#6b4a26", K); for (var i = 0; i < n; i++) P.egg(x + (n === 3 ? i - 1 : n === 2 ? i - .5 : 0) * 7, y - 8 - (n === 3 && i === 1 ? 1 : 0));
    [[-14, -6, 29], [-14, -5, 29], [-13, -4, 27], [-12, -3, 25], [-10, -2, 21], [-7, -1, 15]].forEach(function(r){ box(x + r[0], y + r[1], r[2], 1, K); });
    [[-13, -6, 27, "#f0c868"], [-13, -5, 27, "#d9a640"], [-12, -4, 25, "#d9a640"], [-10, -3, 21, "#c08a34"], [-7, -2, 15, "#c08a34"]].forEach(function(r){ box(x + r[0], y + r[1], r[2], 1, r[3]); });
    for (i = -11; i < 11; i += 5){ box(x + i, y - 5, 3, 1, "#a87430"); box(x + i + 2, y - 4, 2, 1, "#f0c868"); box(x + i * .7, y - 3, 2, 1, "#e0b04c"); } box(x - 16, y - 7, 3, 1, "#d9a640"); box(x + 13, y - 7, 4, 1, "#f0c868"); box(x - 9, y - 7, 2, 1, "#f0c868"); box(x + 6, y - 7, 3, 1, "#d9a640"); },
  lantern: function(x, y, on, glow){ x = Math.round(x); y = Math.round(y); box(x, y - 13, 1, 7, K); if (on){ g.globalAlpha = .13; CP.blob(x, y, 20 + (glow || 0), 18 + (glow || 0), "#ffd65c"); g.globalAlpha = .2; CP.blob(x, y, 13, 12, "#ffd65c"); g.globalAlpha = 1; } ob(x - 4, y - 6, 9, 2, "#c08a5c"); ob(x - 3, y - 3, 7, 9, on ? "#ffe89a" : "#4a4f6e"); if (on){ box(x - 1, y, 3, 5, "#f28434"); box(x, y + 1, 1, 4, "#fffcf0"); } ob(x - 4, y + 7, 9, 2, "#c08a5c"); },
  page: function(x, y){ ob(x, y, 8, 10, "#fff6e0"); [2, 4, 6].forEach(function(j){ box(x + 1, y + j, j === 6 ? 4 : 6, 1, "#c4a77c"); }); },
  envelope: function(x, y, c){ ob(x, y, 13, 9, c || "#fff6e0"); for (var i = 0; i < 6; i++){ box(x + i, y + Math.round(i * .7), 1, 1, "#c4a77c"); box(x + 12 - i, y + Math.round(i * .7), 1, 1, "#c4a77c"); } box(x + 5, y + 4, 3, 2, "#d9644a"); },
  heart: function(x, y, c){ box(x, y, 2, 1, c); box(x + 3, y, 2, 1, c); box(x, y + 1, 5, 1, c); box(x + 1, y + 2, 3, 1, c); box(x + 2, y + 3, 1, 1, c); },
  note: function(x, y, c){ box(x + 2, y, 1, 5, c); box(x + 3, y, 2, 1, c); box(x + 4, y + 1, 1, 1, c); box(x, y + 4, 3, 2, c); },
  star: function(x, y, c){ box(x + 1, y, 1, 3, c); box(x, y + 1, 3, 1, c); },
  /* the chick, with the hat the player wears. mode: "rest" (it blinks), "walk", "happy", "cheer" (wings up, hopping), "sad" (dizzy). x = its middle, base = its feet; o.dy lifts it */
  chick: function(S, mode, x, base, o){ o = o || {}; var s = CP.sprites(), t = S.t, im = s.chick, dy = o.dy || 0;
    if (CP.walk){ /* since 27 Dec 2026 she looks where she goes. way: worked out from her last places in this scene (o.cam: how far the camera has moved down), or o.dir */
      var q = S._way || (S._way = {t: -9, x: x, y: 0, vx: 0, vy: 0, d: "right"}), wy = base + (o.cam || 0), dt = t - q.t, way = o.dir, flipped = false;
      if (!way){ if (dt > 0 && dt < .3){ q.vx += ((x - q.x) / dt - q.vx) * .6; q.vy += ((wy - q.y) / dt - q.vy) * .6; } else if (dt) q.vx = q.vy = 0;
        if (dt){ q.t = t; q.x = x; q.y = wy; } var ax = Math.abs(q.vx), ay = Math.abs(q.vy); if (Math.max(ax, ay) > 5) q.d = ax >= ay * .8 ? q.vx < 0 ? "left" : "right" : q.vy < 0 ? "up" : "down"; way = q.d; }
      S.chickWay = way; try { flipped = g.getTransform().a < 0; } catch(e){}   /* drawn in a mirrored picture (the mail round): she already looks left there */
      if (flipped) way = "right";
      if (mode === "walk"){ var w = CP.walk(way, t); im = w.im; dy += w.up; }
      else if (dy > 2 && (mode === "rest" || mode === "happy")) im = !o.dir && Math.abs(q.vx) > 12 && !flipped ? CP.pose("sideJump", 1, q.vx < 0) : CP.pose("jump", 1);
      else if (mode === "rest") im = CP.idle(t); }
    else if (mode === "walk"){ im = Math.floor(t * 7) % 2 ? s.step : s.chick; dy += Math.floor(t * 7) % 2; }
    if (mode === "happy" && !(im.move)) im = s.happy; else if (mode === "sad") im = s.bonk;
    else if (mode === "cheer"){ im = Math.floor(t * 6) % 2 ? s.wings : s.happy; if (!S.rm) dy += Math.round(Math.abs(Math.sin(t * 9)) * 5); }
    CP.shadow(Math.round(x), base - 1, Math.max(3, 7 - Math.floor(dy / 4)), 2); var X = Math.round(x) - 10, Y = Math.round(base - 20 - dy), PZ = root.ICAPrizes;
    if (PZ && PZ.drawWorn) PZ.drawWorn(g, im, X, Y); else g.drawImage(im, X, Y); },
  /* an animal, with its hearts, notes or stars around it */
  critter: function(S, name, mode, x, base, o){ o = o || {};
    if (o.way && root.Critters.turns && root.Critters.turns(name)){ /* o.way (a name for this one): it turns around when it walks up or down the screen, worked out from its last places; o.cam = how far the camera has moved down */
      var H = S._ways || (S._ways = {}), q = H[o.way] || (H[o.way] = {t: -9, x: x, y: 0, vx: 0, vy: 0, d: ""}), wy = base + (o.cam || 0), dt = S.t - q.t;
      if (dt > 0 && dt < .3){ q.vx += ((x - q.x) / dt - q.vx) * .4; q.vy += ((wy - q.y) / dt - q.vy) * .4; } else if (dt){ q.vx = q.vy = 0; q.d = ""; }
      if (dt){ q.t = S.t; q.x = x; q.y = wy; } var ax = Math.abs(q.vx), ay = Math.abs(q.vy); if (Math.max(ax, ay) > 5) q.d = ay > ax * (q.d ? .9 : 1.3) ? q.vy < 0 ? "up" : "down" : "";
      if (mode === "move" && q.d && !S.rm){ mode = q.d; o = {f: o.f, phase: o.phase, shadow: o.shadow, fx: o.fx}; } }
    var f = o.f != null ? o.f : S.rm ? ({happy: 4, oops: 3}[mode] || 0) : Math.floor((S.t + (o.phase || 0)) / .08), a = root.Critters.draw(g, name, mode, 0, Math.round(x), Math.round(base), {f: f, flip: o.flip, shadow: o.shadow}); g = S.g; CP.use(g);
    if (o.fx === false || S.rm) return a; var w = root.Critters.size(name), l = Math.round(x - w[0] / 2) - 6, r = Math.round(x + w[0] / 2) + 1, top = Math.round(base - w[1]), u = f % 16, v = (f + 8) % 16;
    if (mode === "happy" && a.hearts){ if (u < 13) P.heart(l, top + 8 - (u >> 1), "#e0503a"); if (v < 13) P.heart(r, top + 11 - (v >> 1), "#f6968c"); }
    if (mode === "happy" && a.notes){ if (u < 13) P.note(r, top + 8 - (u >> 1), "#3b2419"); if (v < 13) P.note(l, top + 10 - (v >> 1), "#5b4a8a"); }
    if (a.stars) [[l, top], [r, top + 2]].forEach(function(q, i){ P.star(q[0], q[1], (f >> 1) % 2 === i ? "#ffd65c" : "#fffcf0"); });
    return a; }
};
var ease = {out: function(k){ return 1 - Math.pow(1 - k, 3); }, inout: function(k){ return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }, hop: function(k, h){ return Math.sin(Math.min(1, Math.max(0, k)) * Math.PI) * h; }};

/* ---------- the stage ---------- */
function mount(el, name, d, o){
  o = o || {}; var def = DEFS[name], dead = false, raf = 0, last = 0, bits = [], later = [], ctl;
  ctl = {tell: function(){}, end: function(won, cb){ cb(); }, stop: function(){}, S: null};
  if (!el || !def || !root.ChickPix || !root.Critters) return ctl;
  var c = document.createElement("canvas"); c.setAttribute("aria-hidden", "true"); el.appendChild(c); if (!c.getContext) return ctl;
  var S = {g: c.getContext("2d"), CP: root.ChickPix, CR: root.Critters, W: 0, H: def.h || 84, t: 0, rm: !!(MQ && MQ.matches), demo: !!o.demo, d: d || {}, v: {}, ease: ease, P: P,
    after: function(sec, fn){ if (S.rm || S.demo && !fn) fn && fn(); else later.push([S.t + sec, fn]); },
    burst: function(x, y, colors, n){ if (S.rm) return; for (var i = 0; i < (n || 10); i++){ var a = Math.random() * 6.3, s = 18 + Math.random() * 34; bits.push({x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 22, c: colors[i % colors.length], l: .5 + Math.random() * .4}); } },
    say: function(x, y, text, color){ bits.push({x: x, y: y, vx: 0, vy: S.rm ? 0 : -12, text: String(text), c: color || "#ffd65c", l: 1}); },
    sfx: function(k, a){ if (!S.demo && root.ArcadeFX) root.ArcadeFX.sfx(k, a); }};
  ctl.S = S;
  function size(){ var w = el.clientWidth || 340, z = w < 600 ? 2 : 3, W = Math.max(138, Math.ceil(w / z)); if (W === S.W) return false; S.W = W; S.base = S.H - 8; c.width = W; c.height = S.H; c.style.width = W * z + "px"; c.style.height = S.H * z + "px"; el.style.height = S.H * z + "px"; return true; }
  function use(){ g = S.g; CP = S.CP; CP.use(g); CP.sprites(); g.imageSmoothingEnabled = false; }
  function draw(){ use(); g.globalAlpha = 1; (S.demo && def.poster ? def.poster : def.draw)(S, g); use();
    bits.forEach(function(b){ if (b.text && root.RetroText) root.RetroText(g, b.text, b.x, b.y, b.c); else if (b.text){ g.font = "8px Silkscreen, monospace"; g.textAlign = "center"; [[-1,0],[1,0],[0,-1],[0,1]].forEach(function(q){ g.fillStyle = K; g.fillText(b.text, Math.round(b.x) + q[0], Math.round(b.y) + q[1]); }); g.fillStyle = b.c; g.fillText(b.text, Math.round(b.x), Math.round(b.y)); } else box(b.x, b.y, 2, 2, b.c); }); }
  function step(dt){ S.t += dt; for (var i = later.length - 1; i >= 0; i--) if (later[i] && later[i][0] <= S.t){ var fn = later[i][1]; later.splice(i, 1); use(); fn(); }
    for (i = bits.length - 1; i >= 0; i--){ var b = bits[i]; b.l -= dt; b.x += b.vx * dt; b.y += b.vy * dt; if (!b.text) b.vy += 120 * dt; if (b.l <= 0) bits.splice(i, 1); }
    if (def.step) def.step(S, dt); }
  function loop(now){ if (dead) return; if (!c.isConnected){ ctl.stop(); return; } raf = requestAnimationFrame(loop); if (document.hidden || (o.paused && o.paused())){ last = now; return; }
    if (now - last < 30) return; var dt = Math.min(.1, (now - last) / 1000 || .03); last = now; if (size() && def.resize) def.resize(S); step(dt); draw(); }
  size(); use(); if (def.init) def.init(S); draw();
  if (!S.rm) raf = requestAnimationFrame(loop); else if (root.addEventListener) root.addEventListener("resize", re);
  function re(){ if (dead || !c.isConnected) return; if (size() && def.resize) def.resize(S); draw(); }
  ctl.tell = function(ev, d){ if (dead) return; use(); try { if (def.on && def.on[ev]) def.on[ev](S, d || {}); } catch(e){ if (root.console) console.error(e); } if (S.rm){ if (def.step) def.step(S, 0); bits = bits.filter(function(b){ return !b.old; }); draw(); bits.forEach(function(b){ b.old = 1; }); } };
  ctl.end = function(won, cb, clean){ if (dead) return cb(); ctl.tell("end", {won: !!won, clean: !!clean}); var ms = S.rm ? 0 : def.endTime == null ? 1200 : def.endTime; if (!ms) return cb(); setTimeout(cb, ms); };
  ctl.stop = function(){ dead = true; cancelAnimationFrame(raf); root.removeEventListener("resize", re); };
  return ctl;
}
root.LessonScenes = {defs: DEFS, add: function(n, def){ DEFS[n] = def; }, has: function(n){ return !!DEFS[n]; }, mount: mount, BOSS: BOSS, P: P, ease: ease};
})(window);
