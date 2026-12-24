/* Apple scale (number): the answer is an amount you BUILD. Sacks of a hundred, crates of ten and single apples go onto a big hanging scale, and then you ring the bell.
   n = [ones, tens, hundreds] is always the real load; the pictures (T, one list for each size) follow it, so quick taps never have to wait.
   Ten apples pack themselves into a crate and ten crates into a sack; taking one away from nothing opens the next bigger thing.
   The three loads are always the same, so they say nothing about how big the answer is. */
(function(root){
"use strict";
var VAL = [1, 10, 100], NAMES = ["one apple", "a crate of ten apples", "a sack of a hundred apples"], MAX = 999;
var DIG = {"0": ["###", "#.#", "#.#", "#.#", "###"], "1": [".#", "##", ".#", ".#", ".#"], "2": ["###", "..#", "###", "#..", "###"], "5": ["###", "#..", "###", "..#", "###"], "7": ["###", "..#", ".#.", ".#.", ".#."]};
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T_(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N_(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
/* the sound of each thing as it lands: apples climb a little scale, crates knock, sacks thump */
var SND = {
  land: function(k, i){ var m = Math.pow(2, [0, 2, 4, 5, 7, 9, 11, 12, 14, 16][Math.min(i, 9)] / 12); if (k === 0){ T_(392 * m, 0, .12, "triangle", .34, 392 * m * .94); N_(0, .03, .2, 1800); } else if (k === 1){ T_(196 * m, 0, .14, "triangle", .46, 170 * m); N_(0, .06, .42, 1300); } else { T_(110, 0, .22, "triangle", .7, 62); N_(0, .14, .4, 520); } },
  off: function(k){ T_(k ? 300 : 440, 0, .1, "triangle", .3, k ? 420 : 620); },
  pack: function(){ N_(0, .08, .4, 1500); [523, 659, 784].forEach(function(f, i){ T_(f, .03 + i * .05, .14, "triangle", .2); }); },
  open: function(){ N_(0, .1, .4, 1100); [659, 523, 440].forEach(function(f, i){ T_(f, i * .04, .1, "triangle", .2); }); },
  bell: function(){ [[1568, .24, .7], [3136, .07, .4], [2349, .09, .5]].forEach(function(q){ T_(q[0], 0, q[2], "sine", q[1]); T_(q[0], .2, q[2], "sine", q[1] * .7); }); },
  crunch: function(){ N_(0, .06, .4, 3400); N_(.07, .05, .24, 2200); },
  full: function(){ T_(180, 0, .12, "triangle", .34, 150); N_(0, .06, .24, 800); }
};
root.Adventure.add("scale", {title: ["Apple scale", "Build the number"], make: function(S, st, H){
  var ex = st.ex, A = H.A, P = H.P, K = H.K, snd = H.snd, md = H.md, clamp = H.clamp, night = H.mk(S), goal = +ex.answer, unit = String(ex.unit || "").trim(), G = {yay: ""};
  var n = [0, 0, 0], T = [[], [], []], fx = [], V = {}, F = 0, FT = 0, up = [], less = [], plate, bell, misses = 0, rung = -9, sad = -9, wob = -9, won = 0, jump = -9;
  var sink = 0, sv = 0, nv = 0, nw = 0, hold = null, ghost = null, eat = -999, friends = [];
  H.css("scale", ".adv.adv .adv-l.scu{min-width:0;min-height:0;padding:0 0 3px;font-size:17px;line-height:1;gap:3px;justify-content:flex-end;touch-action:none;-webkit-touch-callout:none}.adv.adv .adv-l.scu canvas,.adv.adv .adv-l.scb canvas{position:static;display:block;image-rendering:pixelated;flex:none}.adv.adv .adv-l.scu.dn,.adv.adv .adv-l.scu:active{background:#ffe9a8}" +
    ".adv.adv .adv-l.scb{min-width:0;min-height:0;padding:0 0 4px;font-size:16px;line-height:1;gap:3px;justify-content:flex-end;white-space:nowrap}.adv.adv .adv-l.scb.ding canvas{animation:scding .7s;transform-origin:50% 10%}@keyframes scding{15%{transform:rotate(22deg)}35%{transform:rotate(-18deg)}55%{transform:rotate(12deg)}75%{transform:rotate(-6deg)}}" +
    ".adv.adv .adv-l.scl{background:none;box-shadow:none;margin:0;min-width:0;min-height:0;padding:0;font-size:16px;line-height:1;color:#fff6e0;justify-content:flex-end;touch-action:none;-webkit-touch-callout:none;animation:none}.adv.adv .adv-l.scl:active{box-shadow:none}.adv.adv .adv-l.scl.no{color:#e2b98c}.adv.adv .adv-l.scp{padding:3px 6px;min-height:0;letter-spacing:.04em;line-height:1.05}.adv.adv .adv-l.scp small{font-size:14px;line-height:1.1;letter-spacing:0;color:inherit;opacity:.9}.adv.adv .adv-l.scp u{margin-left:5px}" +
    "@media (prefers-reduced-motion:reduce){.adv.adv .adv-l.scb.ding canvas{animation:none}}");
  S.who = H.host("scale"); S.small(H.len(ex.q) > 110);
  S.ask("<b>" + md(ex.q) + "</b>" + (H.len(ex.q) > 150 ? "" : "<br>Load your answer, then ring the bell."));
  S.pips(0, 1);

  /* ---------- small drawings ---------- */
  function digits(t, x, y, c){ t.split("").forEach(function(d){ DIG[d].forEach(function(r, j){ for (var i = 0; i < r.length; i++) if (r[i] === "#") A.box(x + i, y + j, 1, 1, c); }); x += DIG[d][0].length + 1; }); }
  function crate(x, y){ x = Math.round(x); y = Math.round(y); [3, 7, 11].forEach(function(i, q){ A.disc(x + i - (q > 1 ? 1 : 0), y + 3, 2, 2, K); A.disc(x + i - (q > 1 ? 1 : 0), y + 3, 1, 1, "#e0503a"); A.box(x + i - 1 - (q > 1 ? 1 : 0), y + 2, 1, 1, "#ffb8a0"); }); A.box(x, y + 4, 14, 9, K); A.box(x + 1, y + 5, 12, 7, "#c08a5c"); A.box(x + 1, y + 5, 12, 1, "#ecc48e"); A.box(x + 1, y + 11, 12, 1, "#8c5c3e"); A.box(x + 3, y + 5, 8, 7, "#f6deae"); digits("10", x + 4, y + 6, K); }
  function sack(x, y){ x = Math.round(x); y = Math.round(y); A.box(x + 3, y, 8, 4, K); A.box(x + 4, y + 1, 6, 2, "#e6c68c"); A.box(x + 4, y + 3, 6, 1, "#d9644a"); A.box(x + 1, y + 4, 12, 11, K); A.box(x, y + 6, 14, 8, K); A.box(x + 2, y + 5, 10, 9, "#dcb676"); A.box(x + 1, y + 7, 12, 6, "#dcb676"); A.box(x + 2, y + 5, 9, 1, "#f4deac"); A.box(x + 1, y + 12, 12, 1, "#b48a4c"); A.box(x + 2, y + 13, 10, 1, "#b48a4c"); digits("100", x + 2, y + 7, K); }
  function apple(x, y){ P.apple(Math.round(x), Math.round(y)); }
  /* a thing by its size; x, y = the middle of its foot */
  function thing(k, x, y){ if (k === 0) apple(x, y - 3); else if (k === 1) crate(x - 7, y - 13); else sack(x - 7, y - 15); }
  /* an apple that gets eaten: q = how much is gone, 0 to 3 */
  function bitten(x, y, q){ x = Math.round(x); y = Math.round(y); if (q < 1) return apple(x, y); P.art(q < 2 ? ["....KG..", ".KKKKK..", "KRHRRK..", "KHRRK...", "KRRRK...", "KRRRRKK.", ".KRRrrK.", "..KKKK.."] : ["....KG..", ".KKKKKK.", "..KWWK..", "..KWK...", "..KWK...", "..KWWK..", ".KRRrrK.", "..KKKK.."], x - 4, y - 5, {G: "#5e9e58", R: "#e0503a", r: "#b83a2c", H: "#ffb8a0", W: "#fff3d6"}); }
  function line(x0, y0, x1, y1, c, w){ var d = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (var i = 0; i <= d; i++) A.box(x0 + (x1 - x0) * i / d - (w > 1 ? .5 : 0), y0 + (y1 - y0) * i / d - (w > 1 ? .5 : 0), w || 1, w || 1, c); }
  function icon(w, h, fn){ var c = document.createElement("canvas"); c.width = w; c.height = h; c.style.width = w * S.z + "px"; c.style.height = h * S.z + "px"; var q = c.getContext("2d"); A.use(q); H.CP.use(q); P.use(q, H.CP); fn(); A.use(S.g); H.CP.use(S.g); P.use(S.g, H.CP); return c; }
  function bigApple(){ P.art(["......KGG...", "......KGGG..", "..KKK.K.KKK.", ".KRRRKKRRRRK", "KRHHRRRRRRRK", "KRHRRRRRRRrK", "KRRRRRRRRRrK", "KRRRRRRRRrrK", ".KRRRRRRRrK.", ".KRRRRRRrrK.", "..KRRrRrrK..", "...KKKKKK..."], 0, 1, {G: "#5e9e58", R: "#e0503a", r: "#b83a2c", H: "#ffb8a0"}); }
  function bellArt(){ A.box(8, 0, 3, 3, K); A.disc(9, 8, 6, 6, K); A.box(2, 8, 15, 6, K); A.box(1, 12, 17, 3, K); A.disc(9, 8, 5, 5, "#f0b23c"); A.box(4, 8, 11, 5, "#f0b23c"); A.box(2, 13, 15, 1, "#d08a24"); A.box(6, 5, 2, 7, "#fff0b0"); A.box(8, 15, 3, 2, K); }

  /* ---------- the buttons ---------- */
  function total(){ return n[0] + 10 * n[1] + 100 * n[2]; }
  function make(){ var i;
    for (i = 2; i >= 0; i--) (function(k){ up[k] = S.lab("<span>+" + VAL[k] + "</span>", "scu", function(){ if (skip()) return; add(k); }, "Add " + NAMES[k]); touch(up[k].el, k, 1); })(i);
    bell = S.lab("<span>That’s it!</span>", "go scb", ring, "That’s it! Ring the bell");
    for (i = 2; i >= 0; i--) (function(k){ less[k] = S.lab("<span>−" + VAL[k] + "</span>", "scl", function(){ if (skip()) return; take(k); }, "Take off " + NAMES[k]); touch(less[k].el, k, -1); })(i);
    plate = S.lab("", "plate scp"); }
  function skip(){ return performance.now() - eat < 90; }
  function show(m){ var t = total(), pre = /^(US)?\$$/.test(unit), inl = unit.length < 4; plate.el.innerHTML = '<span aria-live="polite">' + (pre ? "<u style='margin:0 3px 0 0'>" + md(unit) + "</u>" : "") + t + (unit && inl && !pre ? "<u>" + md(unit) + "</u>" : "") + "</span>" + (unit && !inl ? "<small>" + md(unit) + "</small>" : ""); plate.el.className = "adv-l plate scp" + (m ? " " + m : ""); if (V.pw) plate.fit(); less.forEach(function(l, k){ l.el.classList.toggle("no", t < VAL[k]); l.el.setAttribute("aria-disabled", t < VAL[k]); }); }

  /* a finger that stays: more and more. A finger that moves: the thing comes along */
  function at(e){ var r = S.g.canvas.getBoundingClientRect(); return [(e.clientX - r.left) / S.z, (e.clientY - r.top) / S.z]; }
  function touch(el, k, d){
    el.addEventListener("contextmenu", function(e){ e.preventDefault(); });
    el.addEventListener("pointerdown", function(e){ if (e.button || S.busy || S.titled || won) return; var p = at(e); hold = {k: k, d: d, el: el, id: e.pointerId, x: p[0], y: p[1], t: S.t, next: S.t + .36, c: 0}; try { el.setPointerCapture(e.pointerId); } catch(q){} });
    el.addEventListener("pointermove", function(e){ if (!hold || hold.id !== e.pointerId) return; var p = at(e); if (ghost){ ghost.x = p[0]; ghost.y = p[1]; return; } if (hold.c || Math.abs(p[0] - hold.x) + Math.abs(p[1] - hold.y) < 7) return; if (d < 0){ if (total() < VAL[k]) return; take(k, true); } else { if (total() + VAL[k] > MAX) return; SND.off(k); } S.again(); ghost = {k: k, d: d, x: p[0], y: p[1]}; });
    function end(e){ if (!hold || hold.id !== e.pointerId) return; if (ghost || hold.c) eat = performance.now(); if (ghost){ var g = ghost; ghost = null; if (e.type === "pointerup" ? over(g) : g.d < 0) add(g.k, [g.x, g.y + 6]); else if (!S.rm) fx.push({w: "off", k: g.k, x: g.x, y: g.y + 6, t: S.t}); } hold = null; }
    ["pointerup", "pointercancel"].forEach(function(t){ el.addEventListener(t, end); }); }
  function over(g){ return g.y > V.hb - 14 && g.y < V.py + sink + 18 && Math.abs(g.x - V.cx) < V.pw / 2 + 8; }

  /* ---------- loading and unloading ---------- */
  function slot(k, i){ var x = V.col[k], q; if (k === 0) return i < 5 ? [x + (i - 2) * V.ap, 0] : i < 9 ? [x + (i - 6.5) * V.ap, -6] : [x, -12]; q = Math.floor(i / 3); return [x + (i % 3 - 1) * V.bp, -q * (k === 1 ? 9 : 11)]; }
  function add(k, from){ if (won) return; if (total() + VAL[k] > MAX){ SND.full(); S.say("This scale stops at " + MAX + ". Your answer is smaller than that."); return; }
    var i = n[k]; T[k].push({k: k, x: from ? from[0] : V.ux[k], y: from ? from[1] : V.sy + 6, t: S.t, d: from ? .2 : .3}); n[k]++; jump = S.t; if (S.rm) SND.land(k, i); pack(k, S.t + (from ? .2 : .3)); show(); }
  /* ten of a kind: they become one bigger thing */
  function pack(k, when){ if (k > 1 || n[k] < 10) return; var c = V.col[k]; if (!S.rm) fx.push({w: "pack", k: k, it: T[k], x: c, t: when}); T[k] = []; n[k] = 0; n[k + 1]++; T[k + 1].push({k: k + 1, x: c, y: null, t: when + .2, d: .26}); if (S.rm) SND.pack(); else S.after(when + .16 - S.t, SND.pack); pack(k + 1, when + .46); }
  /* nothing of this kind on the pan: open one of the next bigger kind */
  function open(k){ if (n[k]) return true; if (k > 1 || !open(k + 1)) return false; var o = T[k + 1].pop(), p = pos(o, n[k + 1] - 1); n[k + 1]--; for (var i = 0; i < 10; i++) T[k].push({k: k, x: p[0], y: p[1], t: S.t + i * .012, d: .24, soft: i % 3}); n[k] = 10; SND.open(); if (!S.rm) S.burst(p[0], p[1] - 6, ["#ecc48e", "#c08a5c"], 8); return true; }
  function take(k, hand){ if (won) return; if (total() < VAL[k]){ SND.full(); if (!total()) S.say("The scale is empty. Tap something on the shelf to load it."); else S.say("There’s less than " + VAL[k] + " on the scale."); return; }
    open(k); var o = T[k].pop(), p = pos(o, n[k] - 1); n[k]--; if (!hand && !S.rm) fx.push({w: "off", k: k, x: p[0], y: p[1], t: S.t}); SND.off(k); show(); }
  /* where a thing is now. Things on the pan ride with it */
  function pos(o, i){ var s = slot(o.k, i), X = s[0] + V.dx, Y = V.py + sink + s[1], q = S.rm ? 1 : clamp((S.t - o.t) / o.d, 0, 1); if (q >= 1) return [X, Y, 1]; var y0 = o.y == null ? V.py + sink - 6 : o.y, h = o.y == null ? 9 : Math.max(10, Math.min(26, (y0 - Y) * .35)); return [o.x + (X - o.x) * q, y0 + (Y - y0) * q - Math.sin(q * Math.PI) * h, q]; }

  /* ---------- the bell ---------- */
  function ring(){ if (won || S.t - rung < .6) return; rung = S.t; SND.bell(); bell.el.classList.remove("ding"); void bell.el.offsetWidth; bell.el.classList.add("ding"); S.after(.8, function(){ bell.el.classList.remove("ding"); }); var v = total(); if (!v){ S.say("The scale is still empty. Load your answer first, then ring the bell."); return; } if (H.near(v, goal, ex.tol)) right(v); else wrong(v); }
  function val(v){ return /^(US)?\$$/.test(unit) ? unit + v : unit ? v + (unit === "%" ? "" : " ") + unit : String(v); }
  function wrong(v){ misses++; S.slip(ex.id); wob = S.t; sad = S.t + 1.3; show("bad"); plate.shake(); S.after(1, function(){ if (!won) show(); });
    var W = ex.wrongs || [], m = W.filter(function(w){ return H.near(v, w.v, w.tol); })[0] || W.filter(function(w){ return w.v % 1 && Math.abs(v - w.v) < 1; })[0];   /* the pan holds whole apples only: 18 stands for 17.65 */
    if (misses > 2){ S.say("The answer is <b>" + md(val(goal)) + "</b>. " + md(ex.why || "") + "<br>Load it and ring the bell.", "oops"); S.q = "<b>" + md(ex.q) + "</b><br>The answer is <b>" + md(val(goal)) + "</b>. Load it and ring the bell."; }
    else S.say(m ? md(m.why) : "Not yet. " + (ex.hint2 ? md(ex.hint2) : v > goal ? "That’s too much. Take some off." : "That’s too little. Add some more."), "oops");
    FT = Math.min(FT, S.floor()); }
  function right(v){ won = S.t; S.busy = true; hold = ghost = null; S.pips(1, 1); show("good"); snd.bolt(); nw = 0; S.after(.12, function(){ snd.good(3); }); S.burst(V.dcx, V.dcy, ["#ffd65c", "#fffcf0", "#86c072"], 18);
    var close = v !== goal ? "Close enough! The exact number is <b>" + md(val(goal)) + "</b>." : "<b>" + md(val(goal)) + "</b>"; S.say(close + "<br>" + md(ex.why || "Yes!"), "yay"); G.yay = close + "<br>" + md(ex.why || "") + "<br><b>Well weighed! An apple for everyone.</b>";
    FT = Math.min(FT, S.floor()); up.concat([bell], less).forEach(function(l){ l.off(); });
    var who = H.cast(3, {cameo: true, wide: 34, tall: 34, not: [S.who]}); friends = who.map(function(w, i){ var s = i % 2 ? 1 : -1; return {w: w, x: V.cx + s * (S.W / 2 + 18 + i * 8), q: i, y: 0, ty: 0, got: 0}; }); places(); if (S.rm) friends.forEach(function(f){ f.x = f.tx; });
    S.after(.3, snd.run); S.after(.55, snd.peeps); S.after(S.rm ? .05 : 2.7, S.done); }
  function places(){ var w = Math.min(S.W - 60, 130); friends.forEach(function(f){ f.tx = V.cx + [-1, 1, 0][f.q] * w * .29; }); }

  /* ---------- the plan of the picture ---------- */
  function lay(){ if (!plate){ make(); show(); } var W = S.W; FT = F = S.floor(); S.stills = {}; V.cx = Math.round(W / 2); V.pw = Math.min(W - 12, 178); V.dx = 0;
    var cw = V.pw / 3, i; V.bp = cw > 54 ? 16 : 14; V.ap = cw > 54 ? 9 : 8; V.col = [2, 1, 0].map(function(q){ return Math.round(V.cx - V.pw / 2 + cw * (q + .5)); });
    /* tall: the dial sits on top of its display. Short: they stand side by side */
    V.tall = F >= 226; V.top = 9; plate.el.style.width = "auto"; plate.el.style.maxWidth = "none"; V.r = V.tall ? clamp(Math.floor((F - 226) / 3) + 24, 24, 34) : F > 186 ? 20 : F > 170 ? 18 : 16;
    var pmax = V.tall ? 78 : Math.min(V.pw - 20, 156) - 2 * V.r - 16; plate.el.style.width = Math.floor(pmax * S.z) + "px"; plate.fit(); V.ph = Math.max(24, Math.ceil(plate.ah()) + 3); V.pmax = pmax;
    if (V.tall){ V.hw = pmax + 12; V.dcx = V.cx; V.dcy = V.top + V.r + 3; V.by = V.top + 2 * V.r; V.hb = V.by + V.ph + 8; V.px = V.cx; V.pyy = V.by + 3 + V.ph / 2; }
    else { V.hw = 2 * V.r + pmax + 16; V.hh = Math.max(2 * V.r + 6, V.ph + 8); V.hb = V.top + V.hh; V.dcx = V.cx - V.hw / 2 + V.r + 5; V.dcy = V.top + V.hh / 2; V.px = V.cx + V.hw / 2 - 5 - pmax / 2; V.pyy = V.dcy; }
    V.dcx = Math.round(V.dcx); V.dcy = Math.round(V.dcy);
    /* the shelf: three loads and the bell */
    V.bh = 30; var bw = clamp(Math.floor((W - 64) / 3) - 1, 30, 40), lw = clamp(W - 3 * bw - 24, 40, 50), all = 3 * bw + lw + 15, x = V.cx - all / 2; V.sw = all; V.ux = [];
    if (!won){ for (i = 2; i >= 0; i--){ V.ux[i] = Math.round(x + bw / 2); x += bw + 5; box(up[i], bw, V.bh); pic(up[i], i); } V.bx = Math.round(x + lw / 2); box(bell, lw, V.bh); pic(bell, 3); less.forEach(function(l){ box(l, Math.floor(cw) - 1, 44); }); }
    places(); geo(); V.a = V.tight ? 1 : 0; put(); }
  function box(l, w, h){ l.el.style.width = Math.floor(w * S.z) - 6 + "px"; l.el.style.height = Math.floor(h * S.z) + "px"; l.fit(); }
  function pic(l, k){ var c = l.el.querySelector("canvas"); if (c) c.remove(); l.el.insertBefore(k === 3 ? icon(19, 17, bellArt) : k === 0 ? icon(13, 14, bigApple) : icon(14, k === 1 ? 14 : 15, function(){ k === 1 ? crate(0, 1) : sack(0, 0); }), l.el.firstChild); }
  function geo(){ V.sy = F - 11 - V.bh; V.py = Math.max(V.hb + 34, Math.min(V.hb + 42 + Math.max(0, (V.sy - V.hb - 106) * .4), V.sy - 28)); V.gy = V.sy - 3; V.tight = !won && V.sy - V.py < 54; }
  function put(){ var y = V.py + sink; if (!won){ up.forEach(function(l, k){ l.at(V.ux[k], V.sy + V.bh / 2); }); bell.at(V.bx, V.sy + V.bh / 2); less.forEach(function(l, k){ l.at(V.col[k] + V.dx, y + 14 - 22); }); } plate.at(V.px, V.pyy); }

  G.next = function(){ if (won) return null; for (var k = 2; k >= 0; k--){ var d = Math.floor(goal / VAL[k]) % 10; if (n[k] < d) return up[k].el; if (n[k] > d) return less[k].el; } return bell.el; };
  G.lay = lay;
  G.step = function(dt){ H.amb(S, dt, "cricket", 4);
    if (won) FT = Math.min(FT, S.floor()); if (Math.abs(F - FT) > .3){ F = S.rm ? FT : F + (FT - F) * Math.min(1, dt * 7); geo(); }
    if (hold && !ghost && S.t > hold.next && !S.busy){ if (!hold.c) S.again(); hold.c++; hold.next = S.t + Math.max(.055, .17 - hold.c * .012); var v = total() + hold.d * VAL[hold.k]; if (v < 0 || v > MAX){ if (hold.c === 1) (hold.d > 0 ? add : take)(hold.k); else SND.full(); hold.next = 1e9; } else (hold.d > 0 ? add : take)(hold.k); }
    /* the pan sinks: a little for the first apple, more and more slowly after that */
    var t = total(), goalY = (V.tight ? 2.4 : 3.6) * Math.log(1 + t) / Math.LN10; var ta = V.tight ? 1 : 0; V.a = S.rm ? ta : V.a + (ta - V.a) * Math.min(1, dt * 9); T.forEach(function(L, k){ L.forEach(function(o, i){ if (!o.on && S.t >= o.t + (S.rm ? 0 : o.d)){ o.on = true; if (!S.rm){ if (!o.soft) SND.land(k, i); sv += [9, 22, 46][k]; if (k){ var p = pos(o, i); for (var j = 0; j < 3 * k; j++) S.bits.push({x: p[0] + (Math.random() - .5) * 14, y: p[1] - 1, vx: (Math.random() - .5) * 34, vy: -12 - Math.random() * 10, c: night ? "#c8a873" : "#f0dcb0", l: .28}); } } } }); });
    if (S.rm || won && S.t - won > .5){ sink = goalY; sv = 0; } else { var h = dt / 2; for (var i = 0; i < 2; i++){ sv += ((goalY - sink) * 190 - sv * 11) * h; sink += sv * h; } sink = clamp(sink, -2, 17); }
    if (S.rm || won){ nv = t / 100; nw = 0; } else for (i = 0; i < 3; i++){ nw += ((t / 100 - nv) * 120 - nw * 8.5) * dt / 3; nv += nw * dt / 3; }
    var w = S.t - wob; V.dx = S.rm || w > 1 ? 0 : Math.round(Math.sin(w * 17) * 5 * (1 - w)); friends.forEach(function(f){ f.y = f.ty = 0; f.mv = !S.go(f, dt, 105); if (!f.mv && !f.got) f.got = S.t; if (f.got && !S.rm) [.62, 1.05, 1.5].forEach(function(q, j){ if ((f.bite || 0) === j && S.t - f.got > q){ f.bite = j + 1; SND.crunch(); S.burst(f.x + 1, V.gyA - 9, ["#fff3d6", "#e0503a"], 4); } }); if (S.rm) f.bite = 1; });
    put(); };

  /* ---------- the scene ---------- */
  function back(){ var W = S.W, H_ = S.H, hz = Math.round(V.hb + 30), i, x;
    if (night){ P.sky(S, ["#232a5c", "#2f3870", "#454a86", "#6a5a92"], hz); A.stars(W, hz - 20); A.moon(W - 30, 24, 7); for (i = 0; i * 27 < W + 20; i++){ var h = 14 + (i * 11) % 13; A.box(i * 27 - 6, hz - h, 25, h, "#3a3560"); A.box(i * 27 - 8, hz - h - 3, 29, 3, "#2a2748"); if (i % 2) A.box(i * 27, hz - h + 5, 5, 5, "#ffcf70"); }
      A.box(0, hz, W, H_ - hz, "#8c836f"); A.stones(0, hz, W, H_ - hz, "#968d79", "#9d9480"); A.stall(-16, hz - 20, "plum", "masks"); A.stall(W - 22, hz - 20, "blue", "dango"); if (W > 250){ A.stall(26, hz - 22, "gold", "fish"); A.stall(W - 66, hz - 22, "green", "bottles"); A.barrel(10, hz + 40); A.crate(W - 30, hz + 44, "#f28434"); } }
    else { P.sky(S, P.DAY, hz); P.cloud(6, 26); P.cloud(W - 30, 17); if (W > 250){ P.cloud(44, 44); P.cloud(W - 74, 50); } P.hill(-24, hz, W * .62, 30, "#9ad080"); P.hill(W * .42, hz, W * .72, 24, "#86c072"); for (i = 0; i * 19 < W; i++) A.disc(i * 19 + 4, hz - 3, 5, 5, i % 2 ? "#6aa85c" : "#5e9e58"); H.grass(0, hz, W, H_ - hz);
      [[-7, 4], [W - 13, 4]].concat(W > 250 ? [[24, -2], [W - 44, -2], [6, 40], [W - 26, 40]] : []).forEach(function(q){ x = q[0]; var y = hz + q[1]; P.tree(x, y - 8); [[4, -4], [12, -5], [8, 1], [14, 1]].forEach(function(a){ A.box(x + a[0], y + a[1], 2, 2, "#e0503a"); }); }); if (W > 250){ A.hay(30, hz + 62); A.sunflower(16, hz + 78); A.sunflower(W - 18, hz + 80); A.pumpkin(W - 40, hz + 74); }
      A.ground(S, Math.round(V.cx - V.pw / 2) - 6, V.gy - 12, V.pw + 12, 16); }
    /* two strong posts carry the scale */
    [-1, 1].forEach(function(s){ x = Math.round(V.cx + s * (V.pw / 2 + 1)) - 2; H.CP.shadow(x + 2, V.gy + 1, 7, 2); A.ob(x, 0, 4, V.gy, night ? "#8a4632" : "#b07a50"); A.box(x, 0, 1, V.gy, night ? "#b8644a" : "#dcae7c"); A.ob(x - 2, V.gy - 4, 8, 4, night ? "#5a3826" : "#8c5c3e"); }); }
  function roof(){ var x0 = Math.round(V.cx - V.pw / 2) - 5, w = V.pw + 10, i;
    if (night){ for (i = 0; i * 10 < w; i++){ var c = i % 2 ? "#fffcf0" : "#d9644a", X = x0 + i * 10, ww = Math.min(10, w - i * 10); A.box(X - 1, 0, ww + 2, 7, K); A.box(X, 0, ww, 6, c); if (ww > 4){ A.box(X + 1, 6, ww - 2, 2, K); A.box(X + 1, 6, ww - 2, 1, i % 2 ? "#e6d8c0" : "#b84a34"); } } }
    else { A.ob(x0 - 2, 1, w + 4, 6, "#b07a50"); A.box(x0 - 2, 1, w + 4, 1, "#dcae7c"); A.box(x0 - 2, 6, w + 4, 1, "#8c5c3e"); for (i = 6; i < w; i += 23) A.box(x0 + i, 3, 2, 2, "#6e4630"); } }
  var C = night ? ["#2f7f8e", "#4fa6b4", "#1f5a66"] : ["#d9523c", "#f08468", "#a8382a"];
  function head(){ var x = Math.round(V.cx - V.hw / 2), r = V.r, cx = V.dcx, cy = V.dcy, i, a;
    A.ob(V.cx - 3, 5, 6, 6, "#8a8f9e");
    if (V.tall){ A.disc(cx, cy, r + 5, r + 5, K); A.ob(x, V.by, V.hw, V.hb - V.by, C[0]); A.disc(cx, cy, r + 4, r + 4, C[0]); A.disc(cx - 1, cy - 1, r + 3, r + 3, C[1]); A.disc(cx + 1, cy + 1, r + 2, r + 2, C[0]); A.box(x, V.hb - 2, V.hw, 2, C[2]); A.box(x, V.by, Math.max(0, cx - x - Math.round(r * .75)), 1, C[1]); A.box(cx + Math.round(r * .75), V.by, Math.max(0, x + V.hw - cx - Math.round(r * .75)), 1, C[1]); }
    else { A.ob(x + 1, V.top - 1, V.hw - 2, V.hh + 2, C[0]); A.ob(x, V.top, V.hw, V.hh, C[0]); A.box(x + 1, V.top - 1, V.hw - 2, V.hh + 2, C[0]); A.box(x + 1, V.top - 1, V.hw - 2, 2, C[1]); A.box(x, V.hb - 2, V.hw, 2, C[2]); }
    [[x + 2, V.hb - 5], [x + V.hw - 4, V.hb - 5]].forEach(function(q){ A.box(q[0], q[1], 2, 2, "#ffd65c"); });
    A.disc(cx, cy, r + 1, r + 1, K); A.disc(cx, cy, r, r, "#fff8e6"); A.disc(cx, cy, r - 2, r - 2, "#fffdf6");
    for (i = 0; i < 20; i++){ a = i * Math.PI / 10; line(cx + Math.sin(a) * (r - 2), cy - Math.cos(a) * (r - 2), cx + Math.sin(a) * (r - (i % 2 ? 3 : 5)), cy - Math.cos(a) * (r - (i % 2 ? 3 : 5)), i % 2 ? "#b89a78" : K); }
    if (r > 21){ digits("0", cx - 1, cy - r + 7, "#8c5c3e"); digits("25", cx + r - 14, cy - 2, "#8c5c3e"); digits("50", cx - 3, cy + r - 11, "#8c5c3e"); digits("75", cx - r + 8, cy - 2, "#8c5c3e"); } }
  /* the red hand goes round once for every hundred, the small dark hand counts the hundreds */
  function hands(){ var cx = V.dcx, cy = V.dcy, r = V.r, a = nv * 2 * Math.PI, q = nv / 10 * 2 * Math.PI; line(cx, cy, cx + Math.sin(q) * (r * .45), cy - Math.cos(q) * (r * .45), "#5a5f8e", 2); line(cx - Math.sin(a) * 5, cy + Math.cos(a) * 5, cx + Math.sin(a) * (r - 5), cy - Math.cos(a) * (r - 5), won ? "#3f8a46" : "#d9412c", 2); A.disc(cx, cy, 2, 2, K); A.box(cx, cy, 1, 1, "#ffd65c"); }
  function flag(){ var x = Math.round(V.cx + V.hw / 2) + 3, y = V.hb - 9, q = won ? S.rm ? 1 : clamp((S.t - won) / .4, 0, 1) : 0, e = q === 1 ? 1 : 1 - Math.pow(1 - q, 3) + Math.sin(q * Math.PI) * .18, a = Math.PI * (1 - e), ex_ = x + Math.sin(a) * 9 * (e > 0 && e < 1 ? 1 : 0), ey = y - Math.cos(a) * 15; A.ob(x - 2, y - 1, 3, 3, "#8a8f9e"); line(x, y, ex_, ey, K, 2); var fy = e > .5 ? ey : ey - 7, wv = won && !S.rm ? Math.round(Math.sin(S.t * 7)) : 0; A.ob(ex_ + 1, fy, 4, 7, won ? "#5fae5a" : "#d9644a"); A.ob(ex_ + 5, fy + wv, 3, 6, won ? "#86c072" : "#e8846a"); A.box(ex_ + 4, fy + 1, 2, 5, won ? "#5fae5a" : "#d9644a"); }
  function chains(){ var y1 = V.py + sink, i, x, yy; [-1, 1].forEach(function(s){ var a = V.cx + s * (V.hw / 2 - 7), b = V.cx + V.dx + s * (V.pw / 2 - 7), c = 5 + sink * .8; A.ob(a - 2, V.hb, 4, 2, "#8a8f9e");
      for (i = 0; i < 5; i++){ yy = V.hb + 3 + i * c / 5 * 1.1; A.box(a - 3, yy, 6, 2, K); A.box(a - 2, yy, 4, 1, "#c8ccd8"); } var y0 = V.hb + 4 + c * 1.1, d = Math.max(1, Math.round((y1 - y0) / 3)); for (i = 0; i <= d; i++){ x = a + (b - a) * i / d; yy = y0 + (y1 - y0) * i / d; A.box(x - 1, yy, i % 2 ? 1 : 3, 3, i % 2 ? (night ? "#5a4a5e" : K) : night ? "#c8ccd8" : "#6a7088"); } }); }
  function pan(){ var x = Math.round(V.cx - V.pw / 2 + V.dx) + 5, w = V.pw - 10, y = Math.round(V.py + sink), i, t = total(); A.ob(x - 3, y, w + 6, 3, "#c8ccd8"); A.box(x - 3, y, w + 6, 1, "#f0f2f8"); A.ob(x, y + 4, w, 12, "#7a4e34"); A.box(x, y + 4, w, 1, "#5a3826"); A.box(x, y + 15, w, 1, "#5a3826");
    V.col.forEach(function(c, k){ var on = t >= VAL[k], ww = Math.floor(V.pw / 3) - 14; A.box(c + V.dx - ww / 2, y + 5, ww, 10, on ? "#a8603c" : "#6e4630"); if (on) A.box(c + V.dx - ww / 2, y + 5, ww, 1, "#cf8a5c"); }); }
  function load(front){ for (var k = 2; k >= 0; k--) T[k].forEach(function(o, i){ if (!S.rm && S.t < o.t) return; var p = pos(o, i); if ((p[2] < 1) !== front) return; thing(k, p[0], p[1]); }); }
  function effects(){ fx = fx.filter(function(f){ var q = (S.t - f.t) / (f.w === "off" ? .32 : .2); if (q >= 1) return false; var k = f.k;
      if (f.w === "off"){ q = Math.max(0, q); thing(k, f.x + (V.ux[k] - f.x) * q, f.y + (V.sy + 14 - f.y) * q - Math.sin(q * Math.PI) * 12); }
      else { var e = clamp(q, 0, 1); e = e * e; f.it.forEach(function(o, i){ if (q < 0 && S.t < o.t) return; var p = pos(o, i), hop = q > 0 ? Math.sin(e * Math.PI) * 5 : 0; thing(k, p[0] + (f.x - p[0]) * e, p[1] + (V.py + sink - 4 - p[1]) * e - hop); }); }
      return true; }); if (ghost){ A.use(S.g); thing(ghost.k, ghost.x, ghost.y + 6); } }
  function shelf(){ var x = Math.round(V.cx - V.sw / 2) - 5, w = V.sw + 10, d = won ? S.rm ? 99 : Math.round(Math.pow(clamp((S.t - won - .1) / .4, 0, 1), 2) * 70) : 0, y = V.sy - 4 + d, i; if (y > S.H) return; if (S.W > 230){ x = V.cx - V.sw / 2 - 8; w = V.sw + 16; } else { x = -2; w = S.W + 4; }
    A.ob(x, y, w, 5, "#c98f5c"); A.box(x, y, w, 1, "#ecc48e"); A.ob(x + 2, y + 6, w - 4, S.H - y, "#8c5c3e"); for (i = 8; i < w; i += 17) A.box(x + i, y + 6, 1, S.H - y, "#6e4630"); A.box(x + 2, y + 6, w - 4, 2, "#6e4630"); }
  G.draw = function(g){ var W = S.W, L = [], cx = V.cx, base = won ? Math.max(V.sy - 2, F - 11) : V.sy - 3, by = base; if (won) base = V.sy - 3 + (F - 11 - V.sy + 3) * (S.rm ? 1 : clamp((S.t - won - .1) / .4, 0, 1)); V.gyA = base;
    g.drawImage(A.still(S, "sc" + V.r + V.tall, back), 0, 0); A.use(g); roof(); chains(); flag(); g.drawImage(A.still(S, "schead" + V.r + V.tall + V.hb, head), 0, 0); A.use(g); hands();
    pan(); load(false);
    /* little room under the pan: the two look up from behind the shelf, between the numbers on the board */
    var side = Math.min(V.pw / 2 - 18, 74), xb = cx + side + (V.pw / 6 - side) * V.a, xc = cx - side - (V.pw / 6 - side) * V.a, hop = S.rm ? 0 : Math.max(0, Math.sin(clamp((S.t - jump) / .22, 0, 1) * Math.PI)) * 4, bad = S.t < sad;
    S.critter(S.who, won ? "happy" : bad ? "oops" : "rest", xb, base + (won ? 0 : clamp(Math.round(V.py + sink + 53 - base), 0, 16)), {flip: true, fx: !!won}); S.chick(won ? "cheer" : bad ? "sad" : "happy", xc, base + (won ? 0 : clamp(Math.round(V.py + sink + 37 - base), 0, 4)), {dy: hop});
    friends.slice().sort(function(a, b){ return b.q - a.q; }).forEach(function(f){ var y = base + (f.q === 2 ? -1 : 2), q = f.got ? S.t - f.got : 0; S.critter(f.w, f.mv ? "move" : q > .4 || S.rm ? "happy" : "rest", f.x, y, {flip: f.tx < f.x - 1 || !f.mv && f.q === 1, phase: f.q, fx: q > 1.6}); A.use(g); f.a = q; f.yy = y; });
    /* one apple for each guest flies over and gets smaller, bite by bite */
    friends.forEach(function(f){ if (!f.got) return; var q = S.rm ? 1 : clamp(f.a / .45, 0, 1), k = f.bite || 0, X = f.x + (f.q === 1 ? -9 : 9); if (k < 3) bitten(X + (cx - X) * (1 - q) * .3, f.yy - 4 - (1 - q) * 26 - Math.sin(q * Math.PI) * 8, k); });
    shelf(); load(true); effects(); A.use(g);
    if (night){ [-1, 1].forEach(function(s, i){ var x = cx + s * (V.pw / 2 - 3), y = V.hb + 13 + (S.rm ? 0 : Math.round(Math.sin(S.t * 1.2 + i) * .7)); if (S.W > 230) x = cx + s * (V.pw / 2 + 14); else if (V.tall){ x = 17; y = V.top + 17; } else y = V.hb + 19; if (s < 0 || S.W > 230 || !V.tall){ A.paper(x, y, i ? "cream" : "red", true, S.W > 230); L.push([x, y, 34 + A.flick(S, i)]); } }); }
    L.push([V.dcx, V.dcy, V.r + 22], [cx, V.hb + 20, Math.round(V.pw * .42) + A.flick(S, 4)], [cx - V.pw * .3, V.py - 8, 48], [cx + V.pw * .3, V.py - 8, 48], [cx, V.py + 16, 62], [xb, base - 8, 34], [xc, base - 8, 34]); friends.forEach(function(f){ L.push([f.x, base - 8, 30]); }); L = L.concat(H.flies(S, 6, V.hb, V.sy)); H.dusk(S, .5, L); A.dots(S, L.filter(function(l){ return l[3] === "#d8f070"; })); };
  return G;
}});
})(window);

/* The card picture of Apple scale: the chick sits on the pan between a crate and some apples, Barnaby looks on */
(window.ADV_PICS = window.ADV_PICS || {}).scale = function(g, P, CP, cr, A, S){
  var K = "#3b2419", i, a, D = {"0": "###,#.#,#.#,#.#,###", "1": ".#,##,.#,.#,.#"};
  function num(t, x, y){ t.split("").forEach(function(d){ var R = D[d].split(","); R.forEach(function(r, j){ for (var q = 0; q < r.length; q++) if (r[q] === "#") A.box(x + q, y + j, 1, 1, K); }); x += R[0].length + 1; }); }
  function crate(x, y){ [3, 7, 10].forEach(function(q){ A.disc(x + q, y + 3, 2, 2, K); A.disc(x + q, y + 3, 1, 1, "#e0503a"); }); A.box(x, y + 4, 14, 9, K); A.box(x + 1, y + 5, 12, 7, "#c08a5c"); A.box(x + 1, y + 5, 12, 1, "#ecc48e"); A.box(x + 3, y + 5, 8, 7, "#f6deae"); num("10", x + 4, y + 6); }
  P.sky(S, ["#a6daf3", "#bde3f6", "#d1ecf8"], 34); P.cloud(12, 12); P.cloud(148, 8); P.hill(-20, 36, 110, 16, "#9ad080"); P.hill(80, 36, 120, 13, "#86c072"); P.lawn(S, 34, 72); P.tree(2, 26); P.tree(26, 22); [[6, 32], [13, 30], [30, 27], [38, 29]].forEach(function(q){ A.box(q[0], q[1], 2, 2, "#e0503a"); });
  /* beam, chains, dial */
  A.ob(44, 1, 92, 5, "#b07a50"); A.box(44, 1, 92, 1, "#dcae7c"); [46, 130].forEach(function(x){ A.ob(x, 6, 4, 62, "#b07a50"); A.box(x, 6, 1, 62, "#dcae7c"); });
  [-1, 1].forEach(function(s){ for (i = 0; i <= 8; i++) A.box(90 + s * (13 + i * 2.5) - 1, 28 + i * 3.4, i % 2 ? 1 : 3, 3, i % 2 ? K : "#6a7088"); });
  A.box(88, 6, 5, 4, "#8a8f9e"); A.disc(90, 21, 14, 14, K); A.disc(90, 21, 13, 13, "#d9523c"); A.disc(89, 20, 12, 12, "#f08468"); A.disc(90, 21, 11, 11, K); A.disc(90, 21, 10, 10, "#fffdf6"); for (i = 0; i < 12; i++){ a = i * Math.PI / 6; A.box(90 + Math.sin(a) * 8, 21 - Math.cos(a) * 8, 1, 1, i % 3 ? "#b89a78" : K); } for (i = 0; i < 8; i++) A.box(90 + i * .8, 21 - i * .8, 2, 2, "#d9412c"); A.disc(90, 21, 1, 1, K);
  /* the pan and what is on it */
  A.ob(54, 57, 73, 3, "#c8ccd8"); A.box(54, 57, 73, 1, "#f0f2f8"); A.ob(57, 61, 67, 5, "#7a4e34");
  crate(59, 44); [[110, 53], [118, 53], [114, 47]].forEach(function(q){ P.apple(q[0], q[1]); }); P.chick(S, "happy", 90, 57); CP.use(g); A.use(g); cr("bear", 156, 69, {flip: true}); };
