/* Farm train (order), Dec 2026: the whole train stands in the station with its wagons in the wrong order. Drag a wagon and the others make room, then pull the whistle:
   the wagons that are right stay coupled and get a green flag, at the first wrong one the coupling pops open and the rest rolls back.
   Without dragging: tap a wagon, then tap its new place; or focus a wagon and press the up and down arrows. One slip for each whistle that was too early. */
(function(root){
"use strict";
var E0 = 46, E1 = 58, GAP = 5;   /* the engine's height (short and long), the smallest gap between wagons, in art px */
var PAINT = [["#d9644a", "#ee8f74", "#a8432e"], ["#4a7fb5", "#7fb0dc", "#335f8c"], ["#e0a030", "#f6c866", "#b07818"], ["#8a5a9e", "#b588c8", "#66407a"], ["#3f8f8f", "#74bcb8", "#2b6a6c"], ["#d97f9a", "#f4aec0", "#ab5872"], ["#b8703c", "#dc9a64", "#8a5028"]];
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  clack: function(){ T(210, 0, .06, "triangle", .42, 120); N(0, .05, .34, 2400); T(160, .07, .07, "triangle", .3, 95); N(.07, .04, .2, 1500); },
  tick: function(){ T(330, 0, .05, "triangle", .26, 230); N(0, .03, .16, 2200); },
  lift: function(){ T(300, 0, .09, "triangle", .3, 470); N(0, .04, .16, 1800); },
  toot: function(){ [[0, .16], [.24, .5]].forEach(function(q){ T(587, q[0], q[1], "triangle", .16, 600); T(740, q[0], q[1], "triangle", .12, 752); T(880, q[0], q[1], "sine", .08, 890); N(q[0], q[1] * .9, .07, 4200); }); },
  chuff: function(v){ N(0, .13, .26 * (v || 1), 900); N(.02, .09, .12 * (v || 1), 2600); },
  pop: function(){ T(520, 0, .09, "triangle", .34, 190); N(0, .07, .4, 3000); T(150, .1, .16, "triangle", .32, 80); }
};
root.Adventure.add("train", {title: ["Farm train", "Put the wagons in order"], make: function(S, st, H){
  var A = H.A, md = H.md, clamp = H.clamp, ex = st.ex, its = ex.items, total = its.length, jp = /[\u3040-\u30ff\u4e00-\u9fff]/.test(its[0].t), mean = jp && its[0].t.length < 30 && /“[^”]+”/.exec(ex.q), long = H.longest(its.map(function(x){ return x.t; })) > 26;
  var cars = [], ok = 0, sel = null, P = null, run = null, fin = 0, bad = 0, last = "", V = {}, cam = 0, road = 0, speed = 0, roll = 0, ahead = 0, back = 0, puffs = [], puffIn = .6, chuffIn = 0, sad = 0, pulled = -9, keep = false, told = false, sw = 0, G = {yay: "The train is on its way!"};
  H.css("train", ".adv-l.plk.trw{touch-action:none;cursor:grab;padding:4px 10px 6px;overflow:visible}.adv-l.plk.trw:disabled{cursor:default}.adv-l.plk.trw.up{z-index:3;cursor:grabbing;background:#ffe9b8;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 3px 0 #fffcf0,inset 8px 0 0 var(--c),inset -8px 0 0 var(--c),inset 0 -5px 0 var(--c),inset 10px 0 0 #3b2419,inset -10px 0 0 #3b2419,inset 0 -7px 0 #3b2419}.adv-l.plk.trw code{white-space:normal}.adv button.adv-l.trw:focus-visible{outline-offset:1px;z-index:2}.adv .adv-stage .adv-l.go.trp{padding:5px 11px 9px;font-size:18px;z-index:2}.adv.sm .adv-stage .adv-l.go.trp{padding:5px 9px 9px;font-size:17px}.adv-l.go.trp:active{box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 4px 0 #e0a030}");
  var boss = S.who = H.host("train"); S.small(long);
  var tiny = (root.innerHeight || 780) < 641;   /* a small phone: one short line, so that more wagons fit */
  S.ask("<b>" + md(mean ? mean[0] : ex.q) + "</b><br>" + (tiny ? "Drag them in order, then whistle!" : (mean ? "Drag the wagons to build this sentence." : "Drag the wagons, first one at the top.") + " Then pull the whistle."));
  function same(f, i){ return its[f.i].t === its[i].t; }
  function sig(){ return cars.map(function(f){ return its[f.i].t; }).join("|"); }
  function good(){ var k = 0; while (k < total && same(cars[k], k)) k++; return k; }
  /* any order but the right one */
  (function(){ var o = its.map(function(x, i){ return i; }), k = 0; do { o = H.shuffle(o); } while (o.every(function(i, j){ return its[i].t === its[j].t; }) && k++ < 50); var paint = H.shuffle(PAINT), nb = Math.max(1, Math.round(total / 4)), ride = H.cast((total - nb) * 2, {cameo: true, wide: 28, not: [boss]}), big = H.cast(nb, {cameo: true, not: ride.concat(boss, H.CROWD.filter(function(w){ return H.CR.size(w)[0] < 29; }))}), solo = H.shuffle(its.map(function(x, i){ return i; })).slice(0, big.length);
    o.forEach(function(i, j){ var f = {i: i, c: paint[j % paint.length], r: solo.indexOf(j) > -1 ? [big[solo.indexOf(j)]] : ride.splice(0, 2), y: null, vy: 0, dx: 0, flag: 0}; f.l = S.lab(H.word(its[i].t), "plk trw", function(){ tap(f); }); f.l.el.style.setProperty("--c", f.c[0]); hands(f); cars.push(f); }); })();
  var whis = S.lab("<span>Whistle</span>", "go trp", pull, "Pull the whistle"), live = document.createElement("div"); live.className = "sr-only"; live.setAttribute("role", "status"); whis.el.parentNode.appendChild(live);

  /* ---------- the plan: station and engine at the top, the wagons one under the other ---------- */
  function lay(){ var W = S.W, fl = S.floor(), min = Math.ceil(44 / S.z), wmax = Math.min(W - 24, 236), sum = 0, w = 0, free; if (P) drop();
    cars.forEach(function(f){ var e = f.l.el; e.style.width = e.style.height = ""; f.l.fit(wmax - 12); f.tw = f.l.aw(); f.h0 = Math.max(min, Math.ceil(f.l.ah())); w = Math.max(w, Math.ceil(f.l.aw())); sum += f.h0; });
    V.w = clamp(w + 12, Math.min(wmax, 120), wmax); free = fl - 6 - E0 - sum - total * GAP; V.eh = E0 + clamp(Math.floor(free * .35), 0, E1 - E0); free -= V.eh - E0;
    var pad = clamp(Math.floor(free * .5 / total), 0, 6), gap = clamp(Math.floor(free * .4 / total), 0, 5); free -= (pad + gap) * total; V.gap = GAP + gap; V.top = 3 + clamp(Math.floor(free * .55), 0, 34); V.y0 = V.top + V.eh + V.gap;
    cars.forEach(function(f){ f.h = f.h0 + pad; f.l.el.style.maxWidth = "none"; f.l.el.style.width = (V.w - 2) * S.z + "px"; f.l.el.style.height = f.h * S.z + "px"; f.l.fit(); });
    slots(); cars.forEach(function(f){ f.y = f.ty; f.vy = 0; f.fly = false; }); whis.fit(); V.wx = Math.round(Math.min(W - whis.aw() / 2 - 4, W / 2 + 96)); V.wy = V.top + V.eh - Math.ceil(whis.ah() / 2) - 3; V.end = cars[total - 1].ty + cars[total - 1].h / 2; V.max = Math.max(0, V.end + 5 - fl); cam = clamp(cam, 0, V.max); S.stills = {}; marks(); }
  function slots(){ var y = V.y0; cars.forEach(function(f){ f.ty = y + f.h / 2; y += f.h + V.gap; }); }
  function marks(){ cars.forEach(function(f, i){ f.l.el.className = "adv-l plk trw" + (f === sel || f.fly || P && P.on && P.f === f ? " up" : ""); f.l.el.setAttribute("aria-pressed", f === sel ? "true" : "false"); f.l.el.disabled = i < ok || !!fin; }); }
  /* the buttons follow the train, so that Tab goes from the engine down; the one with the focus stays where it is */
  function tabs(){ var me = document.activeElement, at = cars.map(function(f){ return f.l.el; }).indexOf(me), ui = whis.el.parentNode; cars.forEach(function(f, i){ if (at < 0 || i > at) ui.insertBefore(f.l.el, whis.el); else if (i < at) ui.insertBefore(f.l.el, me); }); }
  function moveTo(f, to, quietly){ var a = cars.indexOf(f); to = clamp(to, ok, total - 1); if (a === to) return false; cars.splice(a, 1); cars.splice(to, 0, f); slots(); if (!quietly) tabs(); return true; }
  function tellPlace(f){ live.textContent = "Place " + (cars.indexOf(f) + 1) + " of " + total; }
  /* a wagon reaches its place: the couplings clack, and the bump runs through the train */
  function clack(f){ snd.clack(); var a = cars.indexOf(f); if (S.rm) return; S.burst(S.W / 2, f.ty - f.h / 2 - 2 - cam, ["#ffd65c", "#fffcf0"], 5); cars.forEach(function(q, i){ if (q !== f && i >= ok && Math.abs(i - a) < 3) q.vy += (i < a ? -26 : 26) / Math.abs(i - a); }); }

  /* ---------- hands: drag, tap, keys ---------- */
  function hands(f){ var e = f.l.el;
    e.addEventListener("pointerdown", function(v){ if (S.busy || S.titled || S.over || P || e.disabled || v.button) return; var q = at(v); P = {f: f, id: v.pointerId, x: v.clientX, y: v.clientY, gy: q.y - f.y, on: false}; try { e.setPointerCapture(v.pointerId); } catch(x){} });
    e.addEventListener("pointermove", function(v){ if (!P || P.f !== f || P.id !== v.pointerId) return; P.v = {clientX: v.clientX, clientY: v.clientY}; if (!P.on){ if (Math.abs(v.clientY - P.y) + Math.abs(v.clientX - P.x) < 7) return; P.on = true; sel = null; f.fly = false; snd.lift(); if (keep) keep = false; else S.again(); marks(); } follow(); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function(n){ e.addEventListener(n, function(v){ if (P && P.f === f && P.id === v.pointerId) drop(); }); });
    e.addEventListener("click", function(v){ if (Date.now() - sw < 300){ v.stopImmediatePropagation(); v.preventDefault(); } }, true);
    e.addEventListener("keydown", function(v){ var d = v.key === "ArrowUp" ? -1 : v.key === "ArrowDown" ? 1 : 0; if (!d) return; v.preventDefault(); if (S.busy || S.titled || S.over || P || e.disabled) return; S.again(); sel = null; var a = cars.indexOf(f); if (a + d < ok || a + d >= total){ snd.tick(); return; } moveTo(f, a + d); f.fly = true; tellPlace(f); marks(); show(f); if (S.rm) land(f); else snd.lift(); });
    e.addEventListener("focus", function(){ show(f); }); }
  function at(v){ var r = S.g.canvas.getBoundingClientRect(); return {x: (v.clientX - r.left) / S.z, y: (v.clientY - r.top) / S.z + cam}; }
  function show(f){ if (V.max && !P) V.see = clamp(clamp(cam, f.ty + f.h / 2 + 8 - S.floor(), f.ty - f.h / 2 - 8), 0, V.max); }
  function follow(){ var f = P.f, q = at(P.v), a, n, moved = false; f.y = clamp(q.y - P.gy, V.y0 + f.h / 2 - 9, V.end - f.h / 2 + 9); if (ok) f.y = Math.max(f.y, cars[ok - 1].ty + cars[ok - 1].h / 2 + f.h / 2 - 4); f.dx = clamp((P.v.clientX - P.x) / S.z * .3, -6, 6); f.vy = 0;
    /* it takes the next place as soon as its edge passes the middle of the neighbor */
    for (;;){ a = cars.indexOf(f); n = cars[a + 1]; if (n && f.y + f.h / 2 > n.ty){ moveTo(f, a + 1, true); moved = true; continue; } n = cars[a - 1]; if (n && a - 1 >= ok && f.y - f.h / 2 < n.ty){ moveTo(f, a - 1, true); moved = true; continue; } break; }
    if (moved) snd.tick(); }
  function drop(){ var p = P; P = null; if (!p || !p.on) return; sw = Date.now(); p.f.fly = true; tabs(); tellPlace(p.f); marks(); if (S.rm) land(p.f); }
  function land(f){ f.fly = false; f.dx = 0; f.y = f.ty; f.vy = 0; marks(); clack(f); }
  function tap(f){ if (P && P.on || cars.indexOf(f) < ok || run) return; if (sel === f){ sel = null; snd.clack(); marks(); return; }
    if (!sel){ sel = f; snd.lift(); marks(); if (!told){ told = true; S.say("Now tap the wagon whose place it should take."); } return; }
    var s = sel; sel = null; moveTo(s, cars.indexOf(f)); s.fly = true; tellPlace(s); marks(); if (S.rm) land(s); else snd.lift(); }

  /* ---------- the whistle ---------- */
  function pull(){ if (P && P.on || run || fin) return; sel = null; cars.forEach(function(f){ f.fly = false; f.y = f.ty; f.vy = f.dx = 0; }); marks(); pulled = S.t; snd.toot(); steam(8);
    var now = sig(), k = good(); if (now === last){ S.say("The wagons are still in the same order. Move one first, then pull the whistle."); return; }
    last = now; S.busy = true; run = {t: S.t, k: k, ok: k === total, from: ok, pop: .75 + (k - ok) * .24 + .25}; V.see = 0;
    for (var j = ok; j < k; j++) (function(j){ S.after(.75 + (j - ok) * .24, function(){ cars[j].flag = S.t || .01; H.snd.tile(j); S.pips(j + 1, total); }); })(j);
    if (run.ok){ S.say("<b>All of them are right.</b><br>All aboard!", "yay"); S.after(run.pop, leave); } else { S.after(run.pop, pop); S.after(run.pop + 1.55, home); } }
  function joined(k){ return its.slice(0, k).map(function(x){ return md(x.t); }).join(jp && !/[A-Za-z]/.test(its[0].t) ? " " : " → "); }
  function pop(){ var k = run.k, more = k > ok; run.popped = S.t; ok = k; bad = more ? 1 : bad + 1; keep = true; S.slip(ex.id); snd.pop(); sad = S.t + 1.2; S.burst(S.W / 2, (k ? cars[k - 1].ty + cars[k - 1].h / 2 + 3 : V.top + V.eh + 2) - ahead - cam, ["#ffd65c", "#fffcf0", "#8a8f9e"], 14); cars[k].l.shake();
    var a = k === 0 ? "The first wagon came loose." : k === 1 ? "The first wagon is right. The next one came loose." : "The first " + k + " wagons are right. The next one came loose.";
    S.say((bad > 1 ? "This one goes " + (k ? "next" : "first") + ": <b>" + md(its[k].t) + "</b><br>" + md(its[k].why || "") : a + "<br>" + (its[k].why ? (k ? "Look for the next one: " : "Look for the first one: ") + md(its[k].why) : "Try another order.")), "oops"); }
  function home(){ var had = document.activeElement; run = null; ahead = back = 0; S.busy = false; snd.clack(); marks(); if (had && had.disabled) cars[ok].l.el.focus({preventScroll: true}); }
  function leave(){ fin = S.t; cars.forEach(function(f){ f.l.el.style.transition = "none"; }); ok = total; run = null; marks(); live.textContent = ""; V.see = 0; S.after(CL, function(){ snd.chuff(1); snd.chuff(1); }); S.after(SW, shrink); for (var j = 0; j < total; j++) S.after(BO + .1 + j * .1, H.snd.peep); S.after(BO, H.snd.hop); S.after(GO - .4, function(){ snd.toot(); steam(10); });
    var why = its[total - 1].why; G.yay = (long ? "<ol>" + its.map(function(x){ return "<li>" + md(x.t) + "</li>"; }).join("") + "</ol>" : "<b>" + joined(total) + "</b><br>" + (mean ? md(mean[0]) + "<br>" : why ? md(why) + "<br>" : "")) + "The train is on its way!"; S.after(GO + 2.2, S.done); }
  /* The wagons with the texts are far wider than the track. So the engine lets off a cloud of steam (CL), and behind it (SW) they turn into small wagons as wide as the track;
     then the passengers hop in, close together (BO), and the train leaves between the platforms (GO). Owner, 24 Dec: no bulldozing. */
  var CL = .15, SW = .85, BO = 1.4, GO = BO + .95 + total * .1, UP = 60, SLIM = 58;
  function slim(){ return !!fin && (S.rm || S.t - fin >= SW); }
  function shrink(){ cars.forEach(function(f){ f.h = clamp(f.h, 23, 27); f.l.el.style.visibility = "hidden"; }); slots(); cars.forEach(function(f){ f.y = f.ty; f.vy = 0; }); }
  function cloud(k){ var y, x, i = 0, c = S.W / 2; for (y = S.H + 10; y > -20; y -= 22) for (x = -6 + (i++ % 2) * 13; x < S.W + 16; x += 26){ var d = clamp(k * 1.75 - Math.abs(x - c) / S.W * .5 - Math.abs(y - S.H * .3) / S.H * .4, 0, 1), r = Math.round(d * 23); if (r < 2) continue; A.disc(x, y + 2, r, r, mkt ? "#6f6c8a" : "#cfc8bc"); } for (i = 0, y = S.H + 10; y > -20; y -= 22) for (x = -6 + (i++ % 2) * 13; x < S.W + 16; x += 26){ d = clamp(k * 1.75 - Math.abs(x - c) / S.W * .5 - Math.abs(y - S.H * .3) / S.H * .4, 0, 1); r = Math.round(d * 21); if (r > 1) A.disc(x - 1, y - 1, r, r, ((x + y * 2) / 13 | 0) % 3 ? (mkt ? "#a9a6c0" : "#f6f0e2") : mkt ? "#9b98b4" : "#ebe4d3"); } }
  function busyNow(){ return !!(run || fin || P || cars.some(function(f){ return f.fly || !S.rm && Math.abs(f.y - f.ty) > 3; })); }
  G.next = function(){ if (busyNow()) return null; for (var j = 0; j < total && same(cars[j], j); ) j++; if (j === total) return sel ? sel.l.el : whis.el; var f = cars.filter(function(q, i){ return i > j && same(q, j); })[0]; return !sel ? f.l.el : its[sel.i].t === its[j].t ? cars[j].l.el : sel.l.el; };

  /* ---------- time ---------- */
  function steam(n){ if (S.rm) return; for (var i = 0; i < n; i++) puffs.push({x: S.W / 2 + 11 + i, y: V.top + 14, vx: 14 + Math.random() * 26, vy: -16 - Math.random() * 14, r: 2 + Math.random() * 2, l: .5 + Math.random() * .5, m: 1, w: true}); }
  function ease(k){ k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }
  function travel(){ var u = S.t - run.t - .45, a = 6 * ease(u / 1.3); if (run.ok) return [a * .6, a * .6]; if (!run.popped) return [a, a]; if (run.a == null) run.a = ahead; var v = S.t - run.popped, b = run.a * (1 - ease(v / .7)), up = run.a + (7 - run.a) * ease(v / .5); if (v > .95) up = 7 * (1 - ease((v - .95) / .55)); return [up, b]; }
  G.step = function(dt){ var i, k, was = ahead; H.amb(S, dt, "cricket", 3.4);
    if (run && !S.rm){ k = travel(); ahead = k[0]; back = k[1]; roll += ahead - was; }
    if (fin && !S.rm){ var u = S.t - fin; ahead = back = u < SW ? 3.6 : 0; if (u > GO) speed = Math.min(62, speed + dt * 44); road += speed * dt; roll += speed * dt; }
    var moving = run && !run.popped && S.t - run.t > .45 || speed > 4;
    puffIn -= dt * (moving ? 5 : 1); if (puffIn < 0 && !S.rm){ puffIn = 1.2; puffs.push({x: S.W / 2, y: V.top + 2 - ahead, vx: 3 + Math.random() * 5, vy: moving ? -7 : -11, r: moving ? 4 : 2.6, l: moving ? 1.5 : 1.7, m: moving ? 1.5 : 1.7}); }
    if (moving){ chuffIn -= dt * (speed ? Math.max(1, speed / 26) : 1); if (chuffIn < 0){ chuffIn = .42; if (!S.over || road < 700) snd.chuff(S.over ? .45 : 1); } }
    puffs = puffs.filter(function(p){ p.l -= dt; p.x += p.vx * dt; p.y += (p.vy + speed * .35) * dt; return p.l > 0; });
    cars.forEach(function(f){ if (P && P.on && P.f === f) return; if (S.rm){ f.y = f.ty; f.dx = 0; return; } for (i = 0; i < 4; i++){ k = dt / 4; f.vy += ((f.ty - f.y) * 230 - f.vy * 23) * k; f.y += f.vy * k; } f.dx *= Math.max(0, 1 - dt * 12); if (f.fly && Math.abs(f.y - f.ty) < 1.2) land(f); });
    /* a long hint covers the last wagon: the picture moves up a little. A long train on a small phone goes along with the wagon in the hand */
    var fl = S.floor(), m = fin ? 0 : Math.max(0, V.end + 5 - fl), hold = P && P.on && P.v; if (m !== V.max && !hold && !run){ V.max = m; V.see = S.told ? Math.min(m, Math.max(0, V.wy - whis.ah() / 2 - 6)) : Math.min(cam, m); }
    if (hold && V.max){ var y = at(P.v).y - cam; cam = clamp(cam + (y > fl - 26 ? 70 : y < 26 ? -70 : 0) * dt, 0, V.max); V.see = null; follow(); }
    else if (V.see != null){ cam += (V.see - cam) * (S.rm ? 1 : Math.min(1, dt * 6)); if (Math.abs(cam - V.see) < .5){ cam = V.see; V.see = null; } } };
  var wheel = S.g.canvas.parentNode; wheel.onwheel = function(e){ if (V.max && wheel.contains(whis.el)){ V.see = null; cam = clamp(cam + e.deltaY / S.z, 0, V.max); } };

  /* ---------- the picture ---------- */
  var mkt = H.mk(S), K = H.K;
  function land0(){ var W = S.W, HH = V.th, y, i, c = W / 2, edge = Math.max(0, c - V.w / 2 - 2); H.grass(0, 0, W, HH); for (y = 0; y < HH; y += 4){ var j = Math.round(A.hash(y, 3) * 2) * 2; A.ground(S, c - 38 - j, y, 76 + j * 2, 4); }
    for (y = 0; y < HH; y += 5) A.box(c - 34 + A.hash(y, 1) * 66, y, 2, 1, "#a08858");
    for (y = 1; y < HH; y += 9){ A.ob(c - 30, y, 60, 3, "#8c5c3e"); A.box(c - 30, y, 60, 1, "#a87650"); } [-22, 20].forEach(function(x){ A.box(c + x - 1, 0, 4, HH, K); A.box(c + x, 0, 2, HH, "#a8aec0"); A.box(c + x, 0, 1, HH, "#dfe3ee"); });
    for (i = 0; i * 58 < HH; i++){ y = i * 58 + 26; if (edge > 26){ H.P.tree(i % 2 ? 2 : W - 24, y, i >> 1); (i % 2 ? A.sunflower : H.P.bush)(i % 2 ? W - 12 : 4, y + 8); } else { H.P.bush(i % 2 ? -12 : W - 8, y); if (mkt) A.box(i % 2 ? W - 4 : 2, y + 6, 2, 2, "#ffd3cc"); else A.sunflower(i % 2 ? W - 6 : 5, y + 14); } } }
  function station(){ var W = S.W, c = W / 2, b = V.top + V.eh - 1 + UP, i, x0 = c - 36, hw = Math.min(56, x0 - 4), hx = Math.round((x0 - hw) / 2), hb = b - 17, ht = Math.max(UP + 2, hb - 40);
    [[0, x0], [c + 36, W - c - 36]].forEach(function(q, s){ if (mkt){ A.box(q[0], 6, q[1], b - 6, "#7a7468"); A.stones(q[0], 6, q[1], b - 6, "#a8a090", "#9a9282"); } else { A.box(q[0], 6, q[1], b - 6, "#dcbf8c"); for (i = 12; i < b; i += 6) A.box(q[0], i, q[1], 1, "#c8a873"); for (i = 6; i < b; i += 6) for (var j = 9 + (i % 4) * 7; j < q[1]; j += 34) A.box(q[0] + j, i, 1, 6, "#c8a873"); } A.box(q[0], b, q[1], 4, "#8a8478"); A.box(q[0], b, q[1], 1, K); A.box(q[0], b + 4, q[1], 1, K); var e = s ? q[0] : q[0] + q[1] - 3; A.box(e, 6, 3, b - 6, "#fff6e0"); A.box(s ? e - 1 : e + 3, 5, 1, b, K); A.box(q[0], 5, q[1], 1, K); A.box(q[0], 6, q[1], 2, "#fff6e0"); });
    /* the little station house */
    A.ob(hx, ht + 9, hw, hb - ht - 9, mkt ? "#a8744a" : "#fff1d6"); for (i = 6; i < hw; i += 7) A.box(hx + i, ht + 9, 1, hb - ht - 9, mkt ? "#8c5c3e" : "#ecd8b4"); A.ob(hx + 5, hb - 15, 10, 15, "#8c5c3e"); A.box(hx + 12, hb - 8, 1, 2, "#ffd65c"); A.ob(hx + hw - 18, hb - 16, 12, 9, mkt ? "#ffd98a" : "#a6daf3"); A.box(hx + hw - 12, hb - 16, 1, 9, K); A.box(hx + hw - 18, hb - 12, 12, 1, K);
    for (i = 0; i < 3; i++) A.ob(hx - 3 + i, ht + 6 - i * 4, hw + 6 - i * 2, 4, mkt ? (i % 2 ? "#3f6a74" : "#345a64") : i % 2 ? "#d9644a" : "#c4523a"); A.disc(hx + hw / 2, ht + 4, 5, 5, K); A.disc(hx + hw / 2, ht + 4, 4, 4, "#fffcf0"); A.box(hx + hw / 2, ht + 1, 1, 4, K); A.box(hx + hw / 2, ht + 4, 3, 1, K); }
  function wheelBox(x, y, h, r){ A.ob(x, y, 4, h, "#4a4f5e"); for (var i = 0; i < h; i++) if (((i + Math.round(r)) % 4 + 4) % 4 === 0) A.box(x, y + i, 4, 1, "#7a8094"); }
  function engine(y){ var c = Math.round(S.W / 2), h = V.eh, b = y + h, cab = b - 22, M = mkt ? ["#8a3a4a", "#b85c68", "#5e2432"] : ["#2f7f6e", "#5fb09a", "#205a4e"], i, rod = S.rm ? 0 : Math.round(Math.sin(roll * .5) * 2), g = S.g;
    g.globalAlpha = .28; A.box(c - 22, y + 8, 48, h - 4, "#1a2a3e"); g.globalAlpha = 1;
    A.ob(c - 18, y + 7, 36, 4, "#d9644a"); A.box(c - 18, y + 7, 36, 1, "#f0907a"); [-15, 11].forEach(function(x){ A.ob(c + x, y + 4, 4, 3, "#8a8f9e"); });
    for (i = 0; y + 14 + i * 9 < cab - 5; i++){ wheelBox(c - 21, y + 14 + i * 9, 7, roll); wheelBox(c + 17, y + 14 + i * 9, 7, roll); } A.box(c - 20, y + 16 + rod, 2, cab - y - 20, "#e8d8a0"); A.box(c + 18, y + 16 - rod, 2, cab - y - 20, "#e8d8a0");
    A.ob(c - 13, y + 5, 26, cab - y - 2, M[0]); A.box(c - 13, y + 5, 3, cab - y - 2, M[2]); A.box(c + 9, y + 5, 4, cab - y - 2, M[2]); A.box(c - 7, y + 5, 5, cab - y - 2, M[1]); A.box(c - 6, y + 5, 2, cab - y - 2, "#fffcf0"); g.globalAlpha = .55; A.box(c - 6, y + 5, 2, cab - y - 2, M[1]); g.globalAlpha = 1;
    [y + 13, cab - 6].forEach(function(q){ A.box(c - 14, q, 28, 3, K); A.box(c - 13, q + 1, 26, 1, "#ffd65c"); });
    A.disc(c, y + 18 + (h - E0 >> 1), 5, 4, K); A.disc(c, y + 17 + (h - E0 >> 1), 4, 3, "#e8b84a"); A.box(c - 2, y + 15 + (h - E0 >> 1), 2, 1, "#fff0b0");
    A.ob(c - 4, y + 1, 8, 9, "#3b3f4e"); A.box(c - 3, y + 1, 2, 9, "#5a6074"); A.ob(c - 6, y - 2, 12, 4, "#d9644a"); A.box(c - 5, y - 2, 10, 2, "#2b1a12"); A.box(c - 6, y - 2, 12, 1, "#f0907a");
    /* the open cab, with the red panda looking back at the wagons */
    A.ob(c - 23, cab, 46, 22, "#4a2e20"); A.ob(c - 25, cab - 4, 50, 5, M[0]); A.box(c - 25, cab - 4, 50, 2, M[1]);
    var on = fin && S.t - fin > (S.rm ? 0 : BO + .45); g.save(); g.beginPath(); g.rect(0, cab - 24, S.W, 42); g.clip(); S.critter(boss, sad > S.t ? "oops" : fin || run ? "happy" : "rest", c + (on ? -9 : 0), b - 2, {shadow: false, fx: false}); if (on){ var u = clamp((S.t - fin - BO - .45) / .35, 0, 1); S.chick("cheer", c + 13, b - 1, {dy: S.rm ? 0 : Math.round(Math.sin(u * Math.PI) * 14)}); } g.restore(); A.use(g);
    A.ob(c - 23, b - 7, 46, 7, M[0]); A.box(c - 23, b - 7, 46, 2, M[1]); A.box(c - 23, b - 1, 46, 1, M[2]); H.P.heart ? H.P.heart(c - 3, b - 5, "#ffd65c") : 0;
    [-20, 16].forEach(function(x){ A.ob(c + x, b + 1, 4, 3, "#4a4f5e"); }); if (mkt){ A.paper(c - 27, b - 9, "red"); A.paper(c + 27, b - 9, "red"); } else { A.lamp(c - 26, b - 8); A.lamp(c + 26, b - 8); } }
  function chain(y0, y1){ var c = Math.round(S.W / 2), y; if (y1 - y0 < 1) return; A.box(c - 2, y0, 5, y1 - y0, K); for (y = y0; y < y1; y++) if ((y - y0) % 4 < 2) A.box(c - 1, y, 3, 1, "#c8ccd8"); else A.box(c, y, 1, 1, "#c8ccd8"); }
  function hook(y, d){ var c = Math.round(S.W / 2); A.box(c - 1, d > 0 ? y : y - 3, 3, 3, K); A.box(c, d > 0 ? y : y - 3, 1, 2, "#c8ccd8"); A.box(c - 2, d > 0 ? y + 3 : y - 4, 5, 2, K); }
  function wagon(f, y, up){ var g = S.g, w = slim() ? SLIM : V.w, h = f.h, x = Math.round(S.W / 2 - w / 2 + f.dx), t = Math.round(y - h / 2) - (up ? 3 : 0), c = f.c, i;
    g.globalAlpha = up ? .22 : .28; A.box(x + (up ? 4 : 2), t + (up ? 8 : 4), w, h, "#1a2a3e"); g.globalAlpha = 1;
    [-23, 19].forEach(function(q){ wheelBox(S.W / 2 + q + f.dx, t + h - 3, 6, roll); });
    A.ob(x, t, w, h, c[0]); A.box(x, t, w, 2, c[1]); A.box(x, t + h - 2, w, 2, c[2]);
    if (slim()){ rider(f, x, t, w, h); return; }
    var bd = f.flag ? ["#cfe6b0", "#e8f6d4", "#9cc47c"] : ["#ecc48e", "#f8dcb0", "#d3a26c"]; A.box(x + 5, t + 2, w - 10, h - 4, K); A.box(x + 6, t + 3, w - 12, h - 6, bd[0]); A.box(x + 6, t + 3, w - 12, 1, bd[1]); A.box(x + 6, t + h - 4, w - 12, 1, bd[2]); if (w - f.tw > 34) for (i = 0; i < 4; i++) A.box(i % 2 ? x + w - 17 - i : x + 8 + i, t + 6 + (i * 7) % Math.max(4, h - 11), 7, 1, bd[2]);
    [[2, 4], [w - 4, 4], [2, h - 6], [w - 4, h - 6]].forEach(function(q){ A.box(x + q[0], t + q[1], 2, 2, "#ffe9b0"); }); }
  /* the open wagon with its happy passengers: two of them, or a big one alone. Everybody looks over the edge with the whole face, big or small */
  function rider(f, x, t, w, h){ var g = S.g, k = cars.indexOf(f), u = S.rm ? 1 : clamp((S.t - fin - BO - k * .1) / .45, 0, 1); A.box(x + 4, t + 2, w - 8, h - 4, "#4a2e20"); if (u > 0){ g.save(); g.beginPath(); g.rect(u < 1 ? 0 : x + 1, 0, u < 1 ? S.W : w - 2, t + h); g.clip(); f.r.forEach(function(n, i){ var z = H.CR.size(n), one = f.r.length < 2, s = i ? 1 : -1, tx = S.W / 2 + (one ? 0 : s * w * .225), px = tx + s * (1 - u) * 58, py = Math.max(t + h - Math.max(8, Math.round(h * .42)) + 1, t - (z[1] > 30 ? 8 : 4) + z[1]) - Math.sin(u * Math.PI) * 16; S.critter(n, "happy", px, py, {phase: k * .4 + i * .7, flip: i === 1, shadow: false, fx: false}); }); g.restore(); } A.use(g);
    var q = Math.max(8, Math.round(h * .42)); A.ob(x, t + h - q, w, q, f.c[0]); A.box(x, t + h - q, w, 2, f.c[1]); A.box(x, t + h - 2, w, 2, f.c[2]); for (var i = 9; i < w; i += 10) A.box(x + i, t + h - q + 2, 1, q - 4, f.c[2]); }
  G.draw = function(g){ var W = S.W, HH = S.H, c = Math.round(W / 2), cm = Math.round(cam), rd = Math.round(road), L = [], i; V.th = Math.ceil((HH + 60) / 180) * 180;
    var im = A.still(S, S.th + "land", land0, W, V.th), oy = (((rd - cm) % V.th) + V.th) % V.th; g.drawImage(im, 0, oy - V.th); g.drawImage(im, 0, oy); var ph = V.top + V.eh + 6 + UP, sy = rd - cm; if (sy - UP < HH) g.drawImage(A.still(S, S.th + "stat" + V.eh + V.top, station, W, ph), 0, sy - UP);
    var fa = Math.round(ahead) + cm, ba = Math.round(back) + cm, cut = run && run.popped ? run.k : -1, ys = cars.map(function(f, i){ return Math.round(f.y) - (cut > -1 && i >= cut ? ba : fa); }), ey = V.top - fa, hold = P && P.on ? P.f : sel || cars.filter(function(f){ return f.fly; })[0];
    if (sy < HH){ if (mkt){ if (c > 92) L.push(A.post(S, c - 48, V.top + V.eh - 6 + sy, "red")); else { A.paper(8, V.top + V.eh - 20 + sy, "red"); L.push([8, V.top + V.eh - 20 + sy, 28]); } } var px = V.wx, pp = Math.min(W - 5, Math.round(px + whis.aw() / 2 + 5)), dn = S.rm ? 0 : S.t - pulled < .5 ? Math.round(Math.sin((S.t - pulled) / .5 * Math.PI) * 6) : 0, by = V.wy + dn + sy, bt = Math.round(by - whis.ah() / 2), pt = V.top + 3 + sy;
      /* the whistle on its post: the rope goes to the handle */
      A.ob(pp, pt - 2, 3, V.eh - 4, "#8c5c3e"); A.box(pp, pt - 2, 1, V.eh - 4, "#c08a5c"); A.ob(px - 6, pt - 2, pp - px + 9, 2, "#8c5c3e"); A.ob(px - 3, pt + 1, 6, 5, "#e8b84a"); A.box(px - 2, pt + 1, 2, 4, "#fff0b0"); A.box(px, pt + 7, 1, Math.max(0, bt - pt - 8), K); A.box(px + 1, pt + 7, 1, Math.max(0, bt - pt - 8), "#fff1c7"); whis.at(px, by); L.push([px, by, 40]); }
    whis.el.style.visibility = sy < HH - V.wy && !fin ? "" : "hidden";
    /* couplings first, so the wagons cover their ends */
    if (hold || P && P.on){ var tf = hold, tx = c - V.w / 2, ty = Math.round(tf.ty - tf.h / 2) - cm; for (i = 0; i < V.w; i += 8){ A.box(tx + i, ty, 5, 1, "#fff0b0"); A.box(tx + i, ty + tf.h - 1, 5, 1, "#fff0b0"); } for (i = 0; i < tf.h; i += 6){ A.box(tx, ty + i, 1, 4, "#fff0b0"); A.box(tx + V.w - 1, ty + i, 1, 4, "#fff0b0"); } }
    var prev = ey + V.eh; cars.forEach(function(f, i){ var y0 = Math.round(ys[i] - f.h / 2); if (f === hold || i && cars[i - 1] === hold || i === cut){ if (cars[i - 1] !== hold) hook(prev, 1); if (f !== hold) hook(y0, -1); } else chain(prev, y0); prev = y0 + f.h; });
    engine(ey); L.push([c, ey + V.eh - 14, 44 + A.flick(S, 1)], [c, ey + 8, 30]);
    if (mkt) for (i = 1; i < 5; i++) L.push([c, ey - 4 - i * 9, 9 + i * 5, "#ffe9a0"]);
    if (!(fin && (S.rm || S.t - fin > BO + .45)) && sy < HH){ var hx = Math.round((c - 36) / 2) + 4, k = fin ? clamp((S.t - fin - BO) / .45, 0, 1) : 0; S.chick(sad > S.t ? "sad" : run || fin ? "cheer" : "rest", hx + (c + 12 - hx) * k, V.top + V.eh - 11 + sy, {dy: Math.round(Math.sin(k * Math.PI) * 12)}); A.use(g); L.push([hx, V.top + V.eh - 20 + sy, 32]); }
    cars.forEach(function(f, i){ if (f !== hold) wagon(f, ys[i]); }); if (hold) wagon(hold, ys[cars.indexOf(hold)], true); A.use(g);
    cars.forEach(function(f, i){ var y = ys[i], up = f === hold, vw = slim() ? SLIM : V.w, x1 = c + vw / 2, fy = Math.round(y - f.h / 2), q; if (f.flag){ A.box(x1 - 3, fy - 3, 1, 5, K); A.flag(x1 - 3, fy + 1, -1, "#5fae4a", S, 11); }
      if (mkt){ q = slim() ? 1 : 5; A.paper(c - vw / 2 - q + f.dx, y - 1, f.flag ? "cream" : "red", true); A.paper(x1 + q + f.dx, y - 1, f.flag ? "cream" : "red", true); L.push([c - vw / 2 - 4, y, 26 + A.flick(S, i)], [x1 + 4, y, 26 + A.flick(S, i + 3)]); }
      if (slim()) L.push([c, y - 4, 34]); var r = Math.round(Math.max(26, f.h * 1.05)); var m = Math.max(2, Math.round(vw / 42)); for (q = 0; q < m; q++) L.push([c + ((q + .5) / m - .5) * vw * .94, y, r]); if (f.flag) L.push([x1 - 7, fy - 5, 13]);
      f.l.el.style.visibility = slim() ? "hidden" : ""; f.l.el.style.opacity = fin && !S.rm ? 1 - ease((S.t - fin) / .3) : ""; f.l.at(c + f.dx, y - (up ? 3 : 0));
      if (sel && !up && i >= ok){ var o = S.rm ? 0 : Math.round(Math.sin(S.t * 5) * 1.5); for (q = 0; q < 4; q++){ A.box(c - V.w / 2 - 4 - q + o - 1, y - q, 1, q * 2 + 1, "#ffd65c"); A.box(x1 + 4 + q - o, y - q, 1, q * 2 + 1, "#ffd65c"); } } });
    puffs.forEach(function(p){ var k = p.l / p.m, r = Math.max(1, Math.round(p.r * (p.w ? 1.2 - k * .4 : 1.9 - k))); g.globalAlpha = Math.min(1, k * 1.6) * .9; A.disc(p.x, p.y - cm, r + 1, r + 1, "#b8b0a4"); A.disc(p.x - 1, p.y - cm - 1, r, r, "#fffcf4"); g.globalAlpha = 1; });
    L = L.concat(H.flies(S, 8, 6, HH - 8, 0, cam)); H.dusk(S, .52, L, "#101a4a"); A.dots(S, L.filter(function(l){ return l[3] === "#d8f070"; })); if (fin && !S.rm && S.t - fin < SW + .85){ i = S.t - fin; cloud(i < SW ? ease((i - CL) / .6) : 1 - ease((i - SW - .05) / .75)); } };
  S.pips(0, total); G.lay = lay; return G;
}});
})(window);

/* the card: the little engine from the side with the red panda, and the chick in the first wagon */
(window.ADV_PICS = window.ADV_PICS || {}).train = function(g, P, CP, cr, A, S){ var i, K = "#3b2419";
  function wheel(x, y, r){ A.disc(x, y, r + 1, r + 1, K); A.disc(x, y, r, r, "#d9644a"); A.disc(x, y, r - 2, r - 2, "#f0907a"); A.box(x - r + 1, y, 2 * r - 1, 1, K); A.box(x, y - r + 1, 1, 2 * r - 1, K); }
  function wagon(x, w, c, who){ A.box(x - 7, 50, 8, 2, K); who(x + (w >> 1)); A.ob(x, 38, w, 15, c[0]); A.box(x, 38, w, 2, c[1]); A.box(x, 51, w, 2, c[2]); A.ob(x + 4, 42, w - 8, 7, "#f8dcb0"); A.box(x + 7, 44, w - 14, 1, "#5a3826"); A.box(x + 9, 46, w - 20, 1, "#5a3826"); wheel(x + 8, 56, 4); wheel(x + w - 8, 56, 4); }
  A.box(0, 0, 180, 40, "#a6daf3"); P.cloud(20, 9); P.cloud(142, 6); P.hill(-24, 42, 110, 18, "#9ad080"); P.hill(84, 42, 130, 14, "#86c072"); P.lawn(S, 40); A.ground(S, 0, 57, 180, 9); for (i = 2; i < 180; i += 9) A.box(i, 61, 6, 3, "#8c5c3e"); A.box(0, 60, 180, 2, K); A.box(0, 60, 180, 1, "#dfe3ee");
  g.save(); g.translate(-20, 0);   /* the engine looks left; the red panda stands in the cab */
  A.ob(51, 34, 30, 17, "#2f7f6e"); A.box(51, 34, 30, 3, "#5fb09a"); A.box(51, 47, 30, 4, "#205a4e"); [58, 72].forEach(function(x){ A.box(x, 34, 2, 17, "#ffd65c"); }); A.ob(47, 37, 4, 11, "#e8b84a"); A.ob(54, 23, 6, 10, "#3b3f4e"); A.ob(51, 20, 12, 4, "#d9644a"); A.disc(67, 32, 4, 3, K); A.disc(67, 32, 3, 2, "#e8b84a");
  A.box(82, 25, 24, 27, "#4a2e20"); cr("redpanda", 94, 47, {flip: true}); A.box(81, 21, 1, 30, K); A.box(106, 21, 1, 30, K); A.ob(82, 41, 24, 12, "#2f7f6e"); A.box(82, 41, 24, 2, "#5fb09a"); A.ob(79, 17, 31, 5, "#d9644a"); A.box(79, 17, 31, 1, "#f0907a"); A.ob(48, 51, 60, 3, "#d9644a"); wheel(56, 56, 4); wheel(68, 56, 4); wheel(94, 55, 6); A.ob(43, 53, 5, 6, "#8a8f9e");
  [[47, 14, 4], [40, 9, 5], [30, 7, 4]].forEach(function(q){ A.disc(q[0], q[1], q[2] + 1, q[2] + 1, "#b8b0a4"); A.disc(q[0] - 1, q[1] - 1, q[2], q[2], "#fffcf4"); });
  wagon(114, 28, ["#e0a030", "#f6c866", "#b07818"], function(x){ P.chick(S, "happy", x, 45); CP.use(g); A.use(g); }); wagon(149, 28, ["#4a7fb5", "#7fb0dc", "#335f8c"], function(x){ cr("rabbit", x, 45); A.use(g); }); wagon(184, 28, ["#8a5a9e", "#b588c8", "#66407a"], function(x){ cr("hen", x, 45); A.use(g); }); g.restore();
};
