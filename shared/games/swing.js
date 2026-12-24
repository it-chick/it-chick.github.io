/* Swing gate (sort with two buckets, Dec 2026). A lane splits at a big gate: left field or right field. The animals trot up one by one, each with its word on a little cart.
   The gate STAYS where you left it, so every animal asks one question: leave it, or swing it?
   Tap a side (or its board, or an arrow key) to swing the gate; drag it if you like. Tap the animal to send it on at once.
   No timer: a new animal goes by itself only after plenty of reading time. It never does so before the first touch, after a mistake, or with reduced motion. */
(function(root){
"use strict";
root.Adventure.add("swing", {title: ["Swing gate", "Left field or right field?"], make: function(S, st, H){
  var A = H.A, K = H.K, P = H.P, md = H.md, len = H.len, clamp = H.clamp, snd = H.snd, ex = st.ex, B = ex.buckets, PI = Math.PI;
  var longT = H.longest(ex.items.map(function(x){ return x.t; })), items = line2(H.some(ex.items, longT < 24 ? 8 : longT < 50 ? 7 : 6)), total = items.length, boss = H.host("swing"), who = H.cast(total, {wide: 34, tall: 27, not: [boss]}), n = 0, row = 0;
  var V = {}, cur = null, Q = [], touched = false, waitTap = false, readTo = 0, swungAt = -9, clackAt = -9, joy = -9, sad = -9, began = false, wish = null, refocus = false, small = longT > 70 || H.longest(B) > 24;
  var open = Math.random() < .5 ? 0 : 1, a = open ? PI : 0, v = 0, drag = null, hits = 0;   /* open = the field you can reach; a = where the gate points: 0 right, PI left */
  var G = {yay: "Everyone is in the right field!"};
  H.css("swing", ".adv-l.trav{overflow-wrap:anywhere}button.adv-l.trav{animation:advtrin .25s backwards}button.adv-l.trav.off{animation:advtrout .3s forwards;pointer-events:none}@keyframes advtrin{0%{translate:0 10px;opacity:0}}@keyframes advtrout{to{translate:0 -10px;opacity:0}}@media (prefers-reduced-motion:reduce){button.adv-l.trav{animation:none}button.adv-l.trav.off{animation:none;opacity:0}}");
  S.small(small); S.who = boss; S.ask("<b>" + md(ex.q) + "</b><br>Tap a side to swing the gate. Tap the animal when you’re ready."); S.pips(0, total);
  var F = B.map(function(b, i){ var f = {i: i, in: []}; f.l = S.lab(H.word(b), "wood", function(){ swing(i); }); return f; }); boards();
  items.forEach(function(it, i){ Q.push({it: it, who: who[i % who.length], x: 0, y: 0, ph: i * 1.7, d: -1}); });

  /* the same side at most two times in a row, where the items allow it */
  function line2(L){ for (var k = 0; k < 30; k++){ var bad = L.some(function(x, i){ return i > 1 && x.b === L[i - 1].b && x.b === L[i - 2].b; }); if (!bad) break; L = H.shuffle(L); } return L; }
  function fits(it, i){ return it.b === i || (it.also || []).indexOf(i) > -1; }

  /* ---------- sounds: old wood and a bit of iron ---------- */
  function mute(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
  function T(f, t, d, ty, vo, sl){ if (root.ArcadeFX && !mute()) root.ArcadeFX.tone(f, t, d, ty, vo, sl); }
  function N(t, d, vo, f){ if (root.ArcadeFX && !mute()) root.ArcadeFX.noise(t, d, vo, f); }
  function creak(){ var f = 150 + Math.random() * 30; for (var i = 0; i < 5; i++) T(f + i * 17, i * .075, .065, "sawtooth", .032 + i * .004, f + 26 + i * 21); N(0, .3, .07, 900); }
  function clack(k){ T(196, 0, .11, "triangle", .55 * k, 92); N(0, .07, .5 * k, 1500); T(430, .004, .05, "triangle", .22 * k, 250); T(1180, .05, .05, "triangle", .06 * k, 880); }
  function trot(){ N(0, .04, .13, 1200 + Math.random() * 500); }
  function hm(){ T(392, 0, .1, "triangle", .16, 370); T(440, .15, .17, "triangle", .16, 560); }

  /* ---------- the plan, from the top: two boards, two fields, the gate, the lane with the animal and its cart, the line that waits ---------- */
  function lay(){ var W = S.W, fl = S.floor(), cx = Math.round(W / 2), bh, ih, again = !!V.F;
    V.wide = Math.min(W - 10, 230); function measure(){ F.forEach(function(f){ f.l.el.style.minHeight = ""; snug(f.l, cx - 8); }); bh = Math.ceil(Math.max(F[0].l.ah(), F[1].l.ah())); ih = 0; items.forEach(function(it){ var q = S.lab(H.word(it.t), "trav"); q.fit(V.wide); ih = Math.max(ih, q.ah()); q.off(); }); ih = Math.ceil(ih); }
    measure(); if (!small && bh + ih + 86 > fl){ small = true; S.small(true); fl = S.floor(); measure(); }
    var free = fl - bh - ih - 5 - 44, fh = clamp(Math.round(Math.max(free * .46, Math.min(42, free))), 30, 74); V.cx = cx; V.fl = fl; V.top = Math.round(bh / 2) + 1; V.bot = bh + 4; V.F = bh + 5 + fh; V.fh = fh; V.L = clamp(Math.round(W * .19), 30, 42); V.gh = 19; V.stop = V.F + 33; V.fx = [4, cx + 3]; V.fw = cx - 7;
    V.qy = fl - 7; V.line = V.qy - 27 - (V.stop + 5 + ih) >= 6;   /* is there room to see the line? */
    F.forEach(function(f){ f.l.el.style.minHeight = Math.floor(Math.max(F[0].l.h, F[1].l.h)) + "px"; f.l.fit(); f.l.at(V.fx[f.i] + V.fw / 2, bh / 2 + 3); f.in.forEach(function(e, k){ spot(f, e, k); e.x = e.tx; e.y = e.ty; e.path = null; }); });
    if (cur){ if (cur.l) snug(cur.l, V.wide); if (cur.st === "through") go(); else if (cur.st === "puzz" || cur.st === "back") home(cur); else { cur.x = cx; cur.y = clamp(cur.y, V.stop, start(cur)); } }
    queue(true); if (!cur && !again) bring(true); if (cur) cart(); S.stills = {}; }
  /* a text of two lines leaves empty wood at both sides: make the board as narrow as its lines allow */
  function snug(l, max){ l.fit(max); var h = l.h, lo = Math.max(50, l.w * .5), hi = l.w, z = S.z; if (h < 50) return l; while (hi - lo > 5){ var m = (lo + hi) / 2; l.el.style.maxWidth = m + "px"; if (l.el.offsetHeight > h || l.el.scrollWidth > l.el.offsetWidth) lo = m; else hi = m; } return l.fit(Math.ceil(hi + 1) / z + .01); }
  function start(e){ return Math.max(V.stop, Math.min(V.line ? V.qy - 27 : V.fl - 7, S.floor() - 7) - 5 - Math.ceil(e.l ? e.l.ah() : 21)); }
  /* places in a field, the far side first, in two loose rows, so that nobody stands behind the gate for long */
  function spot(f, e, k){ var per = Math.max(3, Math.floor((V.fw - 8) / 28)), P4 = [[0, 0], [1, 1], [0, 1], [1, 0]], two = Math.floor(k / 4) * 2, q = per - two === 1 ? [0, 1 - k % 4] : P4[k % 4], c = Math.min(two + q[0], per - 1), x = 19 + c * (V.fw - 38) / (per - 1) + (q[1] > 0 && !c ? 5 : 0); e.tx = f.i ? V.fx[1] + V.fw - x : V.fx[0] + x; e.ty = V.F - 8 - q[1] * clamp(V.fh - 30, 8, 24); e.d = f.i ? -1 : 1; }
  function queue(now){ Q.forEach(function(e, i){ e.tx = V.line ? V.cx + 34 + i * 27 : V.cx; e.ty = V.line ? V.qy + (i % 2 ? 1 : 0) : S.H + 34; if (now || !V.line){ e.x = e.tx; e.y = e.ty; } }); }

  /* ---------- one animal after another ---------- */
  function bring(now){ if (!Q.length || cur) return; var e = cur = Q.shift(); e.st = "in"; e.sent = false; e.at = 0; e.l = S.lab(H.word(e.it.t), "trav", function(){ send(); }); e.l.el.setAttribute("aria-description", "Tap to send this one through the gate"); snug(e.l, V.wide); e.roll = 0;
    if (!V.line) e.x = V.cx; e.path = [[V.cx, start(e)]]; if (now || S.rm){ e.x = V.cx; e.y = start(e); e.path = null; ready(); } if (S.rm) e.y = V.stop; cart(); queue(); if (refocus){ refocus = false; e.l.el.focus({preventScroll: true}); } }
  function ready(){ cur.st = "walk"; cur.seen = S.t; var d = Math.max(0, cur.y - V.stop); cur.sp = clamp(d / clamp(1.2 + len(cur.it.t) / 18, 1.6, 6), 13, 42); }
  function cart(){ if (cur && cur.l && cur.st !== "through" && cur.st !== "puzz" && cur.st !== "back") cur.l.at(V.cx, V.ly = cur.y + 5 + cur.l.ah() / 2); else if (cur && cur.l) cur.l.at(V.cx, V.ly); }
  /* how long an animal waits before it goes by itself: time for the last explanation, then for its own word */
  function due(){ return Math.max(cur.seen + 2.4 + len(cur.it.t) / 11, cur.at + 1.8, readTo + 1.6 + len(cur.it.t) / 13, swungAt + 1.7); }
  function mayGo(){ return touched && !S.rm && !(waitTap && S.told) && !drag; }
  function touch(){ if (!touched && cur) cur.seen = S.t; touched = true; waitTap = false; readTo = 0; }
  function send(){ if (!cur || cur.sent || !/^(in|walk|wait)$/.test(cur.st)) return;
    if (!touched){ touch(); snd.tap(); hop(cur); S.say("The gate is open to <b>" + md(B[open]) + "</b>.<br>Tap the animal again to send it there, or swing the gate first."); return; }
    touch(); cur.sent = true; snd.hop(); hop(cur); }
  function hop(e){ e.hop = S.t; }
  function boards(){ F.forEach(function(f){ f.l.cls(f.i === open ? "sel" : "wood"); f.l.el.setAttribute("aria-pressed", f.i === open ? "true" : "false"); }); }
  function swing(i){ touch(); if (S.over || n === total) return; if (cur && /^(through|puzz|back)$/.test(cur.st)){ wish = i; snd.tap(); if (cur.st === "puzz") back(cur); return; }   /* an animal is in the gate: swing right after it */
    if (i === open){ snd.tap(); joy = S.t; return; } open = i; boards(); swungAt = S.t; hits = 0; creak(); if (S.rm){ a = open ? PI : 0; v = 0; clack(.8); } }
  function moving(){ return !!drag || v !== 0 || a !== (open ? PI : 0); }
  /* the animal walks through the side that is open now */
  function go(){ var e = cur, f = F[open], x = V.cx + (open ? 1 : -1) * V.L / 2; e.st = "through"; e.f = f; e.d = open ? 1 : -1; e.x = V.cx; e.y = V.stop; e.path = [[x, V.F + 12], [x, V.F - 9]]; e.then = judge; }
  function judge(){ var e = cur, f = e.f, it = e.it, why = it.why ? md(it.why) : "", t = md(it.t), both = len(it.t) + len(it.why || "") < 105 ? "<b>" + t + "</b><br>" : "";
    if (fits(it, f.i)){ n++; row++; S.pips(n, total); snd.good(row - 1); joy = S.t; f.in.push(e); f.yes = S.t; var l = e.l; if (document.activeElement === l.el) refocus = true; l.cls("trav good"); S.after(.3, function(){ l.cls("trav good off"); }); S.after(.62, function(){ keep(l); }); if (S.rm) keep(l);
      e.l = null; spot(f, e, f.in.length - 1); e.st = "home"; e.path = [[e.tx, e.ty]]; e.glad = S.t + 1.7; S.after(.12, snd.hop); S.burst(e.x, e.y - 14, ["#ffd65c", "#fffcf0", "#f6968c"], 12); cur = null; waitTap = false;
      S.say(both + (why || "Yes!"), "yay"); if (n === 2) S.q = "<b>" + md(ex.q) + "</b>";   /* by now you know how it works */ readTo = S.t + 1.2 + len((both ? it.t : "") + (it.why || "")) / 14; after();
      if (n === total){ G.yay = both + (why ? why + "<br>" : "") + "<b>Everyone is in the right field!</b>"; S.busy = true; S.after(.7, function(){ snd.peeps(); }); S.after(1.5, S.done); } else S.after(.45, function(){ bring(); }); }
    else { row = 0; S.slip(ex.id); e.st = "puzz"; e.puzz = S.t; sad = S.t + 1.6; S.after(.35, hm); e.l.cls("trav bad"); e.l.shake(); waitTap = true; S.say(both + "Not that field. " + why, "oops"); S.after(1.5, function(){ if (cur === e && e.st === "puzz") back(e); }); } }
  /* out again: it takes its cart and goes to the end of the line */
  function back(e){ var x = V.cx + (e.f.i ? 1 : -1) * V.L / 2; e.st = "back"; e.path = [[x, V.F + 12], [V.cx, V.stop]]; e.then = function(){ home(e); }; if (S.rm) home(e); }
  function home(e){ var l = e.l; e.l = null; if (l){ if (document.activeElement === l.el) refocus = true; keep(l); } e.st = "line"; e.path = null; e.then = null; e.walk = V.line ? [[V.cx + 22, V.stop + 14], [V.cx + 24, V.qy - 4]] : [[V.cx + 26, S.H + 34]]; Q.push(e); cur = null; queue(); after(); if (S.rm){ e.walk = null; bring(); } else S.after(Q.length > 1 ? .5 : 1.5, function(){ bring(); }); }
  function keep(l){ if (document.activeElement === l.el){ refocus = true; } l.off(); if (refocus){ var d = S.g.canvas.closest(".adv"); if (d) d.focus({preventScroll: true}); } }
  function after(){ if (wish != null){ var w = wish; wish = null; swing(w); } }

  /* ---------- hands: tap a side, drag the gate, arrow keys ---------- */
  var c = S.g.canvas, noClick = 0; c.style.touchAction = "none";
  function live(){ return F[0].l.el.isConnected && !S.busy && !S.titled && !S.over; }
  function pos(e){ var r = c.getBoundingClientRect(); return [(e.clientX - r.left) / S.z, (e.clientY - r.top) / S.z]; }
  c.onpointerdown = function(e){ var p = pos(e); if (!live()) return; if (Math.abs(p[1] - V.F) < 40 && Math.abs(p[0] - V.cx) < V.L + 24 && !on(p) && !(cur && cur.st === "through")) c.sw = {x: p[0], id: e.pointerId}; };
  c.onpointermove = function(e){ if (!c.sw || !live()) return; var p = pos(e); if (!drag && Math.abs(p[0] - c.sw.x) > 6 && !S.rm){ drag = {}; touch(); S.again(); creak(); try { c.setPointerCapture(e.pointerId); } catch(x){} } if (drag) drag.a = Math.acos(clamp((p[0] - V.cx) / V.L, -1, 1)); };
  c.onpointerup = c.onpointercancel = function(){ c.sw = null; if (!drag) return; drag = null; noClick = Date.now() + 80; var to = a > PI / 2 ? 1 : 0; v = 0; hits = 0; swungAt = S.t; open = to; boards(); };
  function on(p){ return cur && Math.abs(p[0] - cur.x) < 17 && p[1] > cur.y - 27 && p[1] < cur.y + 6; }
  H.stagetap(S, function(x, y){ if (!live() || Date.now() < noClick) return; S.again(); if (on([x, y])) send(); else swing(x < V.cx ? 0 : 1); });
  document.addEventListener("keydown", function key(e){ if (!F[0].l.el.isConnected) return document.removeEventListener("keydown", key); var k = {ArrowLeft: 0, ArrowRight: 1, ArrowUp: 2}[e.key]; if (k == null || e.repeat || !live()) return; e.preventDefault(); S.again(); if (k === 2) send(); else swing(k); });

  G.lay = lay; G.begin = function(){ began = true; if (cur) cur.seen = S.t; };
  G.next = function(){ if (!cur || cur.sent || moving() || !/^(walk|wait)$/.test(cur.st)) return null; return fits(cur.it, open) ? cur.l.el : F[cur.it.b].l.el; };

  /* ---------- the clock of the picture ---------- */
  function along(e, dt, sp){ if (!e.path || !e.path.length) return true; e.tx = e.path[0][0]; e.ty = e.path[0][1]; if (Math.abs(e.tx - e.x) > 2) e.d = e.tx > e.x ? 1 : -1; if (S.go(e, dt, sp)) e.path.shift(); return !e.path.length; }
  G.step = function(dt){ H.amb(S, dt, "cricket", 3); weigh(dt); var e = cur, y0 = e && e.y;
    if (e){ if (!drag && /^(in|walk|wait)$/.test(e.st)) e.d = open ? 1 : -1;
      if (e.st === "in"){ if (along(e, dt, 105)) ready(); }
      else if (e.st === "walk"){ e.tx = V.cx; e.ty = V.stop; if ((began || S.rm) && S.go(e, dt, e.sent ? 115 : e.sp)){ e.st = "wait"; e.at = S.t; } }
      if (e.st === "wait"){ var d = due(); if (mayGo() && S.t > d - .75 && !e.nod){ e.nod = 1; hop(e); snd.step(); } if (S.t < d - .8) e.nod = 0; if (!mayGo() && !e.sent && S.t - Math.max(e.at, e.hop || 0) > 3.4) hop(e);   /* "I’m waiting for you" */ if ((e.sent || mayGo() && S.t > d) && !moving()) go(); }
      else if (e.st === "through" || e.st === "back"){ if (along(e, dt, 78)){ var q = e.then; e.then = null; if (q) q(); } }
      if (cur) cart(); if (cur) cur.roll = (cur.roll || 0) + Math.abs(cur.y - y0); }
    F.forEach(function(f){ f.in.forEach(function(q){ if (q.path && along(q, dt, 62)){ q.path = null; q.d = f.i ? -1 : 1; } }); });
    Q.forEach(function(q){ if (q.walk){ q.tx = q.walk[0][0]; q.ty = q.walk[0][1]; q.d = q.tx < q.x ? -1 : 1; if (S.go(q, dt, 95)) q.walk.shift(); if (!q.walk.length){ q.walk = null; queue(); } q.mv = true; } else { q.mv = !S.go(q, dt, q.x < q.tx ? 90 : 46); q.d = q.mv && q.tx > q.x ? 1 : -1; } });
    var walks = e && (e.path && e.path.length || e.st === "walk" && began) || Q.some(function(q){ return q.walk; }); S.foot = (S.foot || 0) + (walks ? dt : 0); if (S.foot > .24){ S.foot = 0; trot(); } };
  /* the gate is heavy: slow at first, faster and faster, then it hits the post and jumps back a little */
  function weigh(dt){ var to = open ? PI : 0, s = open ? 1 : -1; if (S.rm){ a = to; v = 0; return; } if (drag){ if (drag.a != null) a += (drag.a - a) * Math.min(1, dt * 13); return; } if (a === to && !v) return;
    for (var i = 0; i < 4; i++){ v += s * 21 * dt / 4; a += v * dt / 4; if (s > 0 ? a >= PI : a <= 0){ a = to; if (!hits){ clack(1); clackAt = S.t; S.burst(V.cx - s * V.L, V.F - 2, ["#d8c09a", "#fff6e0", "#c8a873"], 9); joy = S.t; } else if (hits < 3) clack(.3 / hits); hits++; v = Math.abs(v) < 1.3 || hits > 3 ? 0 : -v * .3; if (!v) break; } } }

  /* ---------- pictures ---------- */
  /* a bit of fence, from x to x + w; y = its feet */
  function fence(x, y, w){ if (w < 3) return; A.ob(x, y - 9, w, 2, "#a87650"); A.box(x, y - 9, w, 1, "#dcae7c"); A.ob(x, y - 4, w, 2, "#a87650"); A.box(x, y - 4, w, 1, "#dcae7c"); var k = Math.max(1, Math.round(w / 13)); for (var i = 0; i <= k; i++){ var X = Math.round(x + i * (w - 3) / k); A.ob(X, y - 12, 3, 13, "#c08a5c"); A.box(X, y - 12, 1, 13, "#dcae7c"); } }
  function tuft(x, y, c){ A.box(x, y, 1, 2, c); A.box(x + 2, y - 1, 1, 3, c); A.box(x + 4, y, 1, 2, c); }
  function flower(x, y, c){ A.box(x, y + 1, 1, 3, "#3f7a46"); A.box(x - 1, y - 1, 3, 1, c); A.box(x, y - 2, 1, 3, c); A.box(x, y - 1, 1, 1, "#ffd65c"); }
  function half(y){ var k = clamp((y - V.F - 10) / 26, 0, 1); k = k * k * (3 - 2 * k); return Math.round((V.L + 3) * (1 - k) + 20 * k); }
  function scene(){ var W = S.W, Hh = S.H, cx = V.cx, y, i, m = H.mk(S), w; H.grass(0, 0, W, Hh);
    for (i = -1; i < W / 17; i++) P.bush(i * 17 - 2, V.top - 15 + (i % 2) * 3);
    /* the lane: wide at the gate, narrow below, and the path where the line waits */
    for (y = V.F - 4; y < Hh; y += 4){ w = Math.round(half(y) / 2) * 2; A.ground(S, cx - w, y, 2 * w, 4); [-1, 1].forEach(function(s){ var k = Math.round(A.hash(y, s + 5) * 4); A.box(s < 0 ? cx - w - k : cx + w, y, k, 4, "#c8a873"); A.box(s < 0 ? cx - w - k - 1 : cx + w + k, y, 1, 4, "#8fc074"); }); }
    if (V.line){ A.ground(S, cx - 18, V.qy - 11, W, Hh - V.qy + 12); for (i = 0; i < W; i += 4){ w = Math.round(A.hash(i, 77) * 3); if (i > 26) { A.box(cx + i, V.qy - 11 - w, 4, w, "#c8a873"); A.box(cx + i, V.qy - 12 - w, 4, 1, "#8fc074"); } } }
    for (i = 0; i < (Hh - V.F) / 9; i++) A.box(cx - 13 + (i * 37) % 26, V.F + 18 + i * 9, 3 + i % 3, 1, i % 2 ? "#b8945f" : "#e4c995");
    /* the two fields, with mown stripes; a different corner in each */
    V.fx.forEach(function(x, k){ var y0 = V.top, h = V.F - y0; A.box(x, y0, V.fw, h, "#bfe292"); for (i = 0; i < V.fw; i += 14) A.box(x + i, y0, Math.min(7, V.fw - i), h, "#b2d985"); for (i = 0; i < 12; i++) tuft(x + 5 + (i * 31 + k * 9) % (V.fw - 12), V.bot + 6 + (i * 17) % Math.max(4, V.fh - 16), i % 2 ? "#8cbf68" : "#9acb74");
      for (i = 0; i < 5; i++) flower(x + 7 + (i * 23 + k * 11) % (V.fw - 14), V.bot + 8 + (i * 13) % Math.max(4, V.fh - 20), (k ? ["#8fc4e8", "#fffcf0"] : ["#f6968c", "#fffcf0"])[i % 2]);
      var ox = k ? cx + 4 : cx - V.L; for (y = 0; y < 14; y += 2) A.box(ox + y * .7, V.F - y, V.L - 4 - y * 1.4, 2, y > 9 ? "#c5cf8c" : "#d1b07b");
      fence(x, V.top + 9, V.fw); A.box(x - 1, V.top, 1, h, K); A.box(x + V.fw, V.top, 1, h, K); A.box(k ? x + V.fw - 1 : x, V.top, 1, h, "#c08a5c"); });
    A.box(cx - 1, V.top, 3, V.F - V.top, "#a87650"); A.box(cx - 1, V.top, 1, V.F - V.top, "#dcae7c"); A.box(cx - 2, V.top, 1, V.F - V.top, K); A.box(cx + 2, V.top, 1, V.F - V.top, K);
    /* beside the lane */
    var low = V.stop + 6; if (!m){ A.hay(W - 34, V.F + 14); A.pumpkin(W - 8, V.F + 25); } else { A.barrel(W - 20, V.F + 12); A.crate(W - 38, V.F + 17, "#e0503a"); }
    for (i = 0; low + i * 44 < Hh; i++){ y = low + i * 44; if (V.line && y + 38 > V.qy - 12) ; else if (m && i % 2) A.bamboo(W - 17, y + 54, 46); else P.tree(W - 21 + (i % 2) * 5, y + 4, i); if (m && !(i % 2)) A.bamboo(2, y + 48, 44); else P.tree(-3 + (i % 2) * 6, y + 10, i + 1); if (i % 2 || !V.line || y + 44 < V.qy - 12) P.bush(i % 2 ? 24 : W - 46, y + 28); flower(34 + i * 7, y + 12, "#fffcf0"); flower(W - 40 - i * 5, y + 18, "#f6968c"); } }
  /* the gate: columns from the hinge to its free end. Painted red, with a cream brace */
  function gate(L, cl){ var hx = V.cx, hy = V.F, co = Math.cos(a), si = Math.sin(a), gh = V.gh, i, p, x, y; function at(i){ return [hx + co * i, hy + si * i * .5]; }
    S.g.globalAlpha = .22; for (i = 3; i <= L; i++){ p = at(i); A.box(p[0], p[1] + 1, 3, 2, "#2a1a14"); } S.g.globalAlpha = 1;
    for (var pass = 0; pass < 2; pass++) for (i = 3; i <= L; i++){ p = at(i); x = Math.round(p[0]); y = Math.round(p[1]) - (cl ? 1 : 0); var stile = i < 6 || i > L - 4, d = Math.round(2 + (gh - 5) * (i - 5) / (L - 9));
      if (stile){ if (!pass) A.box(x - 1, y - gh - 2, 3, gh + 3, K); else { A.box(x, y - gh - 1, 1, gh + 1, i === 3 || i === L - 3 ? "#f08a6c" : "#cf5a40"); } continue; }
      [gh, gh - 7, 5].forEach(function(h){ if (!pass) A.box(x - 1, y - h - 1, 3, 5, K); else { A.box(x, y - h, 1, 3, "#cf5a40"); A.box(x, y - h, 1, 1, "#f08a6c"); } });
      if (!pass) A.box(x - 1, y - d - 2, 3, 5, K); else A.box(x, y - d - 1, 1, 3, "#fff0d0"); }
    [gh - 1, 4].forEach(function(h){ for (i = 1; i < 9; i++){ p = at(i); A.box(p[0], p[1] - h, 1, 1, "#3a3f50"); } }); return at(L - 9); }
  function post(x, y, h, w){ H.CP.shadow(Math.round(x), y + 1, w, 2); A.ob(x - (w >> 1), y - h, w, h + 1, "#8c5c3e"); A.box(x - (w >> 1), y - h, 2, h + 1, "#b5835a"); A.ob(x - (w >> 1) - 1, y - h - 2, w + 2, 2, "#dcae7c"); }
  function wheel(x, y, r){ x = Math.round(x); y = Math.round(y); A.disc(x, y, 5, 5, K); A.disc(x, y, 4, 4, "#c08a5c"); A.disc(x, y, 2, 2, "#8c5c3e"); var k = Math.floor(r / 4) % 2; if (k){ A.box(x - 4, y, 9, 1, "#6e4630"); A.box(x, y - 4, 1, 9, "#6e4630"); } else for (var i = -3; i < 4; i++){ A.box(x + i, y + i, 1, 1, "#6e4630"); A.box(x + i, y - i, 1, 1, "#6e4630"); } A.box(x, y, 1, 1, "#ffe9b0"); }
  function ask(x, y){ A.disc(x, y, 6, 6, K); A.disc(x, y, 5, 5, "#fffcf0"); [[-2, -3], [-1, -4], [0, -4], [1, -4], [2, -3], [2, -2], [1, -1], [0, 0], [0, 1], [0, 3]].forEach(function(q){ A.box(x + q[0], y + q[1], 1, 1, "#d9502e"); }); }
  function one(e, mode, o){ o = o || {}; var k = e.hop ? (S.t - e.hop) / .34 : 1, dy = S.rm || k >= 1 ? 0 : Math.round(Math.sin(k * PI) * 7); S.critter(e.who, mode, e.x, e.y - dy, {phase: e.ph, flip: e.d < 0, fx: !!o.fx}); A.use(S.g); }
  G.draw = function(g){ var W = S.W, L = [], m = H.mk(S), cx = V.cx, e = cur, inside = [], i; g.drawImage(A.still(S, S.th + "lane" + V.F + V.line, scene), 0, 0);
    /* arrows on the ground show the open way */
    var ax = cx + (open ? 1 : -1) * V.L / 2; if (!moving() && !S.over) for (i = 0; i < 3; i++){ var ay = V.F + 9 - i * 9, lit = S.rm || Math.floor(S.t * 3) % 4 === i; for (var q = 0; q < 5; q++){ A.box(ax - q - 1, ay + q, 2, 2, lit ? "#fff6d0" : "#ecd7a4"); A.box(ax + q, ay + q, 2, 2, lit ? "#fff6d0" : "#ecd7a4"); } }
    F.forEach(function(f){ inside = inside.concat(f.in); }); if (e && e.y < V.F - 1) inside.push(e);
    inside.sort(function(p, q){ return p.y - q.y; }).forEach(function(q){ var glad = S.over || n === total || q.glad > S.t; if (glad && !q.path && !S.rm && (!q.hop || S.t - q.hop > .5 + (q.ph % 1) * .4)) hop(q); one(q, q.st === "puzz" ? "oops" : q.path && q.path.length ? "move" : glad ? "happy" : "rest", {fx: glad}); });
    /* the front fence, the posts and the gate */
    var cl = S.t - clackAt < .1 && !S.rm, s = cl ? 1 : 0; fence(V.fx[0], V.F + 1, cx - V.L - V.fx[0]); fence(cx + V.L, V.F + 1, V.fx[1] + V.fw - cx - V.L); post(cx - V.L - 1 - (open ? s : 0), V.F + 1, 17, 5); post(cx + V.L + 1 + (open ? 0 : s), V.F + 1, 17, 5);
    var back = Math.sin(a) < .04; if (back){ ride(); } else { post(cx, V.F + 1, 26, 7); } if (!back) ride(); else post(cx, V.F + 1, 26, 7);
    function ride(){ var p = gate(V.L, cl), sw = Math.sin(a), t = S.t - joy; var low = clamp(42 - V.fh, 0, 9); S.chick(S.over ? "cheer" : sad > S.t ? "sad" : moving() || t < 1 && t >= 0 ? "happy" : "rest", p[0], p[1] - V.gh + low, {dy: S.rm ? 0 : t >= 0 && t < .3 ? Math.round(Math.sin(t / .3 * PI) * 4) : sw > .1 ? 1 : 0}); A.use(g); L.push([p[0], p[1] - 24, 32]); }
    if (m){ A.paper(cx, V.F - 34, "red"); L.push([cx, V.F - 30, 46 + A.flick(S, 1)]); } else A.flag(cx, V.F - 27, open ? 1 : -1, "#ffd65c", S, 9);
    /* the lane: the host, the animal with its cart, the line */
    var hx = cx - V.L - 18; S.critter(boss, S.over || n === total || S.t - joy < 1.2 && n && readTo ? "happy" : sad > S.t ? "oops" : "rest", hx, V.F + 29, {fx: false}); A.use(g); L.push([hx, V.F + 20, 30]);
    if (e && e.l){ var lw = e.l.aw() / 2, by = V.ly + e.l.ah() / 2, tY = V.ly - e.l.ah() / 2; [-1, 1].forEach(function(s){ wheel(cx + s * (lw - 10), by + 3, e.roll || 0); }); if (/^(in|walk|wait)$/.test(e.st)) [-1, 1].forEach(function(s){ for (i = 0; i <= 8; i++) A.box(e.x + s * (5 + i * .7), e.y - 7 + i * (tY - e.y + 7) / 8, 1, 2, "#7a4a2e"); }); else { A.box(cx - 5, tY - 3, 11, 1, "#7a4a2e"); } L.push([cx, V.ly, Math.round(lw) + 10]); }
    if (V.line) Q.slice().sort(function(p, q){ return p.y - q.y; }).forEach(function(q){ if (q.x > W + 20) return; one(q, q.mv ? "move" : "rest"); L.push([q.x, q.y - 9, 24]); }); else Q.forEach(function(q){ if (q.walk) one(q, "move"); });
    if (e && e.y >= V.F - 1){ one(e, e.st === "wait" || e.st === "walk" && !began ? "rest" : S.rm ? "rest" : "move"); L.push([e.x, e.y - 10, 34]); }
    if (e && e.st === "puzz"){ if (S.t - e.puzz > .35 || S.rm) ask(e.x + (e.f.i ? 15 : -15), e.y - 25 - (S.rm ? 0 : Math.round(Math.sin(S.t * 6)))); L.push([e.x, e.y - 8, 34]); }
    F.forEach(function(f){ L.push([V.fx[f.i] + V.fw / 2, V.F - V.fh / 2, Math.round(V.fw * .58) + A.flick(S, f.i), S.t - f.yes < .8 ? "#ffe07a" : "#ffb84a"]); });
    if (m){ L.push(A.post(S, 10, V.F + 40, "cream"), A.post(S, W - 14, V.F + 58, "red")); } L = L.concat(H.flies(S, 8, V.F + 20, S.H - 8)); H.dusk(S, .5, L); A.dots(S, L.filter(function(l){ return l[3] === "#d8f070"; })); };
  return G;
}});
})(window);

/* the picture on the lesson's card: the chick rides the gate, a rabbit waits in the lane */
(window.ADV_PICS = window.ADV_PICS || {})["swing"] = function(g, P, CP, cr, A, S){
  var K = "#3b2419", F = 49, cx = 78, L = 34, i, y, w;
  P.lawn(S); A.box(0, 0, 180, F, "#bfe292"); for (i = 0; i < 180; i += 14) A.box(i, 0, 7, F, "#b2d985");
  for (i = 0; i < 9; i++){ A.box(8 + (i * 47) % 166, 6 + (i * 11) % 32, 1, 3, "#8cbf68"); A.box(10 + (i * 47) % 166, 5 + (i * 11) % 32, 1, 4, "#8cbf68"); }
  /* the lane, wide at the gate */
  for (y = F - 2; y < 72; y += 2){ w = Math.max(20, Math.round((L + 4 - Math.max(0, y - F - 8) * 1.1) / 2) * 2); A.box(cx - w - 1, y, 2 * w + 2, 2, "#8fc074"); A.ground(S, cx - w, y, 2 * w, 2); }
  for (y = 0; y < 12; y += 2) A.box(cx - L + y, F - y, L - 4 - y * 1.5, 2, "#d1b07b");
  function fence(x, w){ A.ob(x, F - 8, w, 2, "#a87650"); A.box(x, F - 8, w, 1, "#dcae7c"); A.ob(x, F - 3, w, 2, "#a87650"); A.box(x, F - 3, w, 1, "#dcae7c"); for (i = 0; i < w; i += 12){ A.ob(x + i, F - 11, 3, 13, "#c08a5c"); A.box(x + i, F - 11, 1, 13, "#dcae7c"); } }
  function post(x, h, w){ CP.shadow(x, F + 2, w, 2); A.ob(x - (w >> 1), F + 1 - h, w, h + 1, "#8c5c3e"); A.box(x - (w >> 1), F + 1 - h, 2, h + 1, "#b5835a"); A.ob(x - (w >> 1) - 1, F - 1 - h, w + 2, 2, "#dcae7c"); }
  A.ob(cx - 1, 0, 3, F, "#a87650"); A.box(cx - 1, 0, 1, F, "#dcae7c"); cr("hen", 24, 36); cr("duck", 142, 36);
  fence(0, cx - L - 2); fence(cx + L + 3, 180); post(cx - L - 2, 16, 5); post(cx + L + 2, 16, 5);
  /* the open side */
  for (i = 0; i < 2; i++) for (y = 0; y < 5; y++){ A.box(cx - 17 - y - 1, F + 6 - i * 9 + y, 2, 2, "#fff6d0"); A.box(cx - 17 + y, F + 6 - i * 9 + y, 2, 2, "#fff6d0"); }
  /* the gate */
  A.ob(cx + 3, F - 18, L - 4, 3, "#cf5a40"); A.box(cx + 3, F - 18, L - 4, 1, "#f08a6c"); A.ob(cx + 3, F - 11, L - 4, 3, "#cf5a40"); A.box(cx + 3, F - 11, L - 4, 1, "#f08a6c"); A.ob(cx + 3, F - 4, L - 4, 3, "#cf5a40"); A.box(cx + 3, F - 4, L - 4, 1, "#f08a6c");
  for (i = 0; i < L - 6; i++) A.box(cx + 4 + i, F - 4 - Math.round(i * .46), 1, 4, K); for (i = 0; i < L - 6; i++) A.box(cx + 4 + i, F - 3 - Math.round(i * .46), 1, 2, "#fff0d0");
  A.ob(cx + 3, F - 19, 3, 20, "#cf5a40"); A.ob(cx + L - 3, F - 19, 3, 20, "#cf5a40"); post(cx, 25, 7); A.flag(cx, F - 26, -1, "#ffd65c", S, 9);
  P.chick(S, "happy", cx + 21, F - 18); CP.use(g); A.use(g);
  cr("rabbit", cx + 4, 71); cr("corgi", 24, 70); A.hay(136, 58); A.pumpkin(163, 66);
};
