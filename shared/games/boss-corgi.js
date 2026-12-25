/* Boss of How English Works: Crumpet the corgi, "The royal parade" (sort, spot; Dec 2026).
   Animals march past the balcony of a very small king and carry signs. The player stops the ones that don't belong, and calls "Ready, Your Majesty!" when everybody who still marches is right.
   So nobody says how many there are: finding them all is part of the question.
   Round 1: one order. Round 2: in the middle he changes his mind, the signs that were stopped come back, and another group is asked. Round 3: two rows with an order each, at the same time.
   Not all signs fit on a phone: then the parade walks on by itself, or with "March on". With reduced motion it only moves with the button.
   "spot" comes only in round 1 where possible: its lines have no names for the two groups. */
(function(root){
"use strict";
var K0 = "#3b2419", FALL = [["#a8502a", "#c96a30", "#e08a42", "#f2b062"], ["#96362c", "#b84a38", "#d2634a", "#e88a68"], ["#a87a22", "#cc9a30", "#e4b848", "#f6d878"]];
/* the lines of a "spot" exercise that can walk alone: whole phrases, and at most one heading that nobody needs */
function lines(x){ var L = root.AdvPick.spotLines(x), p = L.filter(function(q){ return q.plain; }), s = L.filter(function(q){ return !q.plain; }); if (x.mono || p.length > 1 || p[0] && L[0] !== p[0] || s.length < 4 || s.length > 6) return null; if (s.some(function(q){ return root.AdvPick.len(q.t) < 9; }) || !s.some(function(q){ return q.flag; }) || s.every(function(q){ return q.flag; })) return null; return s.map(function(q){ return {t: q.t, b: q.flag ? 1 : 0, why: q.why}; }); }
/* an autumn tree, its foot at x, y */
function tree(A, x, y, v, s){ var C = FALL[v % 3], L = [[0, -21, 10, 8], [-7, -15, 7, 6], [7, -15, 7, 6], [0, -13, 9, 5]], k = s || 1; A.ob(x - 1, y - 9, 3, 9, "#8c5c3e"); A.box(x - 1, y - 9, 1, 9, "#b0784e"); L.forEach(function(q){ A.disc(x + q[0] * k, y + q[1] * k, Math.round(q[2] * k) + 1, Math.round(q[3] * k) + 1, K0); }); L.forEach(function(q){ A.disc(x + q[0] * k, y + q[1] * k, Math.round(q[2] * k), Math.round(q[3] * k), C[1]); }); [[2, -14, 8, 4, 0], [-1, -21, 8, 6, 2], [-7, -16, 5, 4, 2], [6, -16, 5, 3, 2], [-3, -24, 4, 2, 3], [-9, -18, 2, 1, 3], [5, -18, 2, 1, 3]].forEach(function(q){ A.disc(x + q[0] * k, y + q[1] * k, Math.round(q[2] * k), Math.round(q[3] * k), C[q[4]]); }); for (var i = 0; i < 9; i++) A.box(x - 8 + (i * 7) % 17, y - 26 + (i * 5) % 15, 2, 1, C[i % 2 ? 0 : 3]); }
/* a red box with a pointed roof, where a guard could stand. x = its middle */
function sentry(A, x, y, h){ var j; A.ob(x - 5, y - h, 11, h, "#c0503c"); A.box(x - 5, y - h, 2, h, "#d9705a"); A.ob(x - 2, y - h + 5, 5, h - 5, "#5a2a22"); A.box(x - 5, y - h + 1, 11, 2, "#fff6e4"); for (j = 0; j < 6; j++){ A.box(x - 7 + j, y - h - 2 - j, 15 - j * 2, 1, K0); A.box(x - 6 + j, y - h - 1 - j, 13 - j * 2, 1, j ? "#4a7fb5" : "#34608f"); } A.box(x, y - h - 10, 1, 3, K0); A.box(x - 1, y - h - 11, 3, 2, "#ffd65c"); }
function crown(A, x, y){ var i; A.box(x - 4, y - 1, 9, 1, K0); A.box(x - 5, y - 6, 11, 5, K0); [-5, -1, 3].forEach(function(d){ A.box(x + d, y - 8, 3, 3, K0); A.box(x + d + 1, y - 7, 1, 2, "#ffe58a"); }); A.box(x - 4, y - 5, 9, 4, "#ffd65c"); A.box(x - 4, y - 2, 9, 1, "#d99a2c"); for (i = -3; i < 5; i += 3) A.box(x + i, y - 4, 1, 1, i ? "#d2543c" : "#4a7fb5"); [-3, 1].forEach(function(d){ A.box(x + d, y - 6, 2, 1, K0); }); }
function cone(A, x, y, w, n, c, d){ for (var i = 0; i < n; i++){ var q = w * (1 - i / n) / 2; A.box(x - q - 1, y - i - 1, q * 2 + 2, 2, K0); } for (i = 0; i < n; i++){ q = w * (1 - i / n) / 2; A.box(x - q, y - i, q * 2, 1, i % 4 === 3 ? d : c); A.box(x - q, y - i, Math.max(1, q * .5), 1, "rgba(255,255,255,.22)"); } }
function flags(A, x0, y0, x1, y1, sag, n){ var i, j, C = [["#c0503c", "#e0806a"], ["#ffd65c", "#fff0b0"], ["#4a7fb5", "#86b4de"], ["#fff6e4", "#ffffff"]], L = Math.abs(x1 - x0); function y(u){ return Math.round(y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * sag); } for (i = 0; i <= L; i++) A.box(x0 + (x1 - x0) * i / L, y(i / L), 1, 1, K0); for (i = 0; i < n; i++){ var u = (i + .5) / n, x = Math.round(x0 + (x1 - x0) * u), Y = y(u) + 1; for (j = 0; j < 7; j++) A.box(x - 3 + (j >> 1), Y + j, 7 - (j >> 1) * 2, 1, K0); for (j = 0; j < 5; j++) A.box(x - 2 + (j >> 1), Y + j, 5 - (j >> 1) * 2, 1, C[i % 4][j ? 0 : 1]); } }

root.AdvBoss.add("corgi", {title: "The royal parade", types: ["sort", "spot"],
  good: function(X){ return X.filter(function(x){ return x.type === "spot"; }).length < 2; },
  /* the hardest case is round 3: two orders and two rows of signs. "spot" has one row system and no order */
  fit: function(x){ var P = root.AdvPick, W = Math.min(root.innerWidth || 390, 600), H = root.innerHeight || 780, z = W >= 560 && (H - 176) / 3 >= 215 ? 3 : 2, s = x.type === "spot", I = s ? lines(x) : x.type === "sort" ? x.items : null, n, best = 0, c, hb, R, av, why, sm = H < 641 || W < 360;
    if (!I || !s && (x.buckets.length < 2 || I.length < 5 || I.some(function(i){ return i.b == null; }) || x.buckets.filter(function(b, k){ return I.filter(function(i){ return i.b === k; }).length > 1; }).length < 2)) return 9;
    why = Math.max.apply(null, I.map(function(i){ return P.len(i.why || ""); })); R = P.room(x); hb = s ? 0 : Math.max.apply(null, x.buckets.map(function(b){ return P.tall("This row: " + b, W - 24); }));
    av = R.h - 21 * Math.max(0, Math.ceil(why / ((W - (sm ? 40 : 130)) / 8.4)) - 1) - 30 * z - (s ? 0 : 2 * (hb + 12)) - (sm ? 0 : 44 * z); n = s ? 1 : 2;
    for (c = 1; c < 4; c++){ var h = Math.max.apply(null, I.map(function(i){ return P.tall(i.t, W / c - 10); })), w = Math.max.apply(null, I.map(function(i){ return Math.max.apply(null, String(i.t).split(/\s+/).map(P.len)); })); if (w * 9 + 22 > W / c) continue; best = Math.max(best, Math.floor(av / n / (h + 26 * z)) * c); }
    if (sm && !best && av / n > 36 * z) best = 1; return best >= (s ? 3 : 2) ? 1 : best >= 1 ? 2 : 9; },
  lines: {hello: "“Welcome to my royal parade! I’m the king today, and I made this crown myself.<br><b>Only the right signs may march past my balcony!</b>”", go: "Yes, Your Majesty!",
    next: ["“That was splendid! In the next round, <b>I’ll change my mind in the middle and give you a new order.</b>”", "“You’re very quick! In the last round, <b>there are two rows, and different signs belong in each one.</b>”"],
    lose: "“Stop the parade! You have no eggs left, so here are three new ones. Let’s try this round again.”", later: "“That’s fine! I’ll practice waving until you come back.”", bye: "“Come up to my balcony any time! Please sit down when you’re here, because kings don’t like to be the shortest.”"},
  /* the end of the map: the same little palace with its balcony */
  land: {h: 84, draw: function(A, CP, cx, y){ var i; CP.shadow(cx, y, 44, 4); [-29, 29].forEach(function(d){ A.ob(cx + d - 8, y - 48, 17, 48, "#f0dcb4"); A.box(cx + d + 5, y - 48, 4, 48, "#dcc294"); A.ob(cx + d - 9, y - 51, 19, 4, "#fff6e4"); cone(A, cx + d + .5, y - 52, 20, 16, "#4a7fb5", "#34608f"); A.box(cx + d, y - 73, 1, 5, K0); A.box(cx + d - 1, y - 74, 3, 2, "#ffd65c"); A.ob(cx + d - 2, y - 40, 5, 8, "#ffe07a"); A.box(cx + d, y - 40, 1, 8, K0); });
    A.ob(cx - 21, y - 50, 43, 50, "#f8e8c8"); A.ob(cx - 23, y - 53, 47, 4, "#fff6e4"); for (i = 0; i < 11; i++){ A.box(cx - 22 + i * 2, y - 55 - i, 45 - i * 4, 2, K0); A.box(cx - 21 + i * 2, y - 54 - i, 43 - i * 4, 1, i % 3 === 2 ? "#9e3a2a" : "#c0503c"); } A.box(cx, y - 72, 1, 8, K0); A.box(cx + 1, y - 72, 8, 5, K0); A.box(cx + 1, y - 71, 7, 3, "#ffd65c");
    A.ob(cx - 9, y - 45, 19, 20, "#7a2f2a"); A.box(cx - 9, y - 45, 4, 20, "#c0503c"); A.box(cx + 6, y - 45, 4, 20, "#c0503c"); A.box(cx - 9, y - 45, 19, 2, "#ffd65c");
    A.ob(cx - 15, y - 27, 31, 4, "#fff6e4"); for (i = -14; i < 16; i += 4) A.ob(cx + i, y - 34, 1, 6, "#fff6e4"); A.ob(cx - 16, y - 36, 33, 2, "#fff6e4"); A.ob(cx - 6, y - 33, 13, 9, "#c0503c"); A.box(cx - 6, y - 25, 13, 1, "#ffd65c"); crown(A, cx, y - 25);
    A.ob(cx - 7, y - 17, 15, 17, "#5a3826"); A.box(cx, y - 17, 1, 17, K0); A.box(cx - 2, y - 8, 1, 2, "#ffd65c"); A.box(cx + 2, y - 8, 1, 2, "#ffd65c"); sentry(A, cx - 15, y, 15); sentry(A, cx + 16, y, 15);
    flags(A, cx - 38, y - 53, cx - 22, y - 52, 3, 2); flags(A, cx + 23, y - 52, cx + 38, y - 53, 3, 2); tree(A, cx - 45, y + 1, 0, .7); }},
  make: function(S, B, H){
  var A = H.A, K = H.K, md = H.md, clamp = H.clamp, snd = H.snd, PI = Math.PI, G = {}, V = {G: 112, rows: 1, cols: 1, vis: 1, slim: false}, TW = [], ex = null, IT = [], RG = [[], []], T0 = [0, 1], two = false, spot = false, stops = 0, turnAt = 0, turned = false, next2 = 0, auto = 0, hand = false, both = true, asks = "", ban = [], ready = null, go = null, cam = null, fin = false;
  var king = {glad: -9, hop: -9, d: 1, look: 3}, me = {x: 40, y: 200, act: -9, joy: -9, sad: -9}, WHO = H.cast(12, {tall: 21, wide: 28, not: ["corgi", "shimaenaga", "goose"]}), HM = [];
  /* spot in the first round: the other two need groups with names */
  B.exs.sort(function(a, b){ return (a.type === "spot" ? 0 : 1) - (b.type === "spot" ? 0 : 1); });

  H.css("corgi", ".adv .adv-l.ksign{margin:0;padding:5px 9px 8px;min-height:44px;line-height:1.22;overflow-wrap:break-word;transition:background .2s}.adv.sm .adv-l.ksign{padding:4px 7px 7px}.adv button.ksign{animation:none}.adv button.ksign:focus-visible{outline-offset:0;outline-width:3px}" +
    ".ksign.halt{background:#ffd65c}.ksign.gone{pointer-events:none}.ksign.ok::after{content:\"✓\";position:absolute;left:-7px;top:-12px;width:20px;height:20px;background:#5e9e58;color:#fff;font:700 15px/20px \"Comic Relief\",sans-serif;box-shadow:0 0 0 2px #3b2419}.ksign small{font-weight:400;font-size:.86em;line-height:1.15;margin:4px 0 1px;padding:2px 7px 3px;background:#5a3826;color:#fff6e0}.adv.xs .adv-l.ksign{font-size:13.5px;line-height:1.2;padding:3px 6px 6px;min-height:44px}.adv.xs .ksign small{font-size:13px;padding:1px 5px 2px}.adv.xs .adv-l.kban{font-size:14px;padding:2px 8px 6px}" +
    ".adv .adv-l.kban{margin:0;min-height:0;padding:4px 12px 8px;background:#a83a2e;color:#fff6e4;font-size:17px;line-height:1.2;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #ffd65c;}.kban>span{transition:scale .15s ease-in}.adv.sm .adv-l.kban{padding:3px 9px 7px;font-size:15.5px}.adv .adv-l.kban.b{background:#2f5f94}.kb{display:inline-block}.kban i{font-style:normal;font-weight:400}.kban.edge>span{scale:1 0}" +
    ".adv .adv-l.kgo{margin:0;padding:3px 12px 7px;font-size:17px;min-height:44px;animation:none;white-space:nowrap}.adv .adv-l.kgo.slim{padding-left:7px;padding-right:7px;min-width:0}.adv .adv-l.kstep{background:#e6d2a8}" +
    ".adv .adv-l.kcry{min-width:0;min-height:0;margin:0;padding:3px 8px 5px;background:#fffdf6;font:700 16px/1.1 \"Silkscreen\",\"Comic Relief\",sans-serif;pointer-events:none;animation:advpop .2s backwards}.kq{font-size:.95em}@media (prefers-reduced-motion:reduce){.kban>span,.adv-l.ksign{transition:none}.adv .adv-l.kcry{animation:none}}");

  /* ---------- little helpers ---------- */
  function mute(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
  function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !mute()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
  function Z(t, d, v, f){ if (root.ArcadeFX && !mute()) root.ArcadeFX.noise(t, d, v, f); }
  var song = {
    whistle: function(){ for (var i = 0; i < 5; i++) T(i % 2 ? 1760 : 1660, i * .045, .05, "sine", .13, 1720); },
    horn: function(){ [[523, 0, .1], [523, .13, .07], [523, .22, .07], [784, .31, .34]].forEach(function(q){ T(q[0], q[1], q[2], "triangle", .26); T(q[0] * 2, q[1], q[2], "sine", .07); T(q[0] * 1.5, q[1], q[2], "sine", .05); }); },
    drum: function(){ [0, .22, .44, .55, .66].forEach(function(t, i){ T(i > 2 ? 200 : 150, t, .08, "triangle", .22, 90); Z(t, .05, .12, 1500); }); },
    cloth: function(){ Z(0, .14, .2, 3000); Z(.15, .12, .16, 2200); } };
  function tw(d, fn, end){ if (S.rm || !(d > 0)){ if (fn) fn(1); if (end) end(); return; } TW.push({t: S.t, d: d, fn: fn, end: end}); }
  function run(){ TW.slice().forEach(function(q){ if (TW.indexOf(q) < 0) return; var k = clamp((S.t - q.t) / q.d, 0, 1); if (q.fn) q.fn(k); if (k >= 1 && TW.indexOf(q) > -1){ TW.splice(TW.indexOf(q), 1); if (q.end) q.end(); } }); }
  function soft(k){ return k < .5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2; }
  function live(){ return B.phase === "play" && !S.busy && !S.titled && !S.over; }
  function has(it, b){ return it.b === b || (it.also || []).indexOf(b) > -1; }
  /* does this one march where it may? */
  function fine(q){ return has(q.it, T0[q.g]); }
  function active(){ return IT.filter(function(q){ return !q.out && !q.gone; }); }
  function mist(){ return active().filter(function(q){ return !fine(q); }); }

  /* ---------- the texts ---------- */
  function group(b){ return spot ? b ? "What the question asks for" : "All the others" : ex.buckets[b]; }
  function ask(){ var q = "<b>" + md(ex.q) + "</b><br>"; if (two) return q + (IT.some(function(k){ return !has(k.it, T0[0]) && !has(k.it, T0[1]); }) ? "Tap every sign in the wrong row. Some signs don’t belong in either row." : "Tap every sign in the wrong row."); return q + (spot && !T0[0] ? "Tap those signs to stop them!" : spot ? "Now <b>only those signs</b> may march. Tap the others." : (both ? "The king wants <b>" + md(ex.buckets[T0[0]]) + "</b>. " : "") + "Tap all the others."); }
  function tail(){ return both ? '<br><b class="kq">' + md(ex.q) + "</b>" : ""; }
  /* a short bracket stays in one line */
  function text(t){ return H.word(t).replace(/\((?:[^()]){1,44}\)/g, function(m){ return m.replace(/<[^>]+>/g, "").length < 22 ? '<span class="kb">' + m + "</span>" : m; }); }
  function name(q){ return "<b>" + md(q.it.t) + "</b>"; }
  function short(q){ return H.len(q.it.t) < 34; }
  function yay(q){ var o = two && T0.filter(function(b, g){ return g !== q.g && has(q.it, b); }).length, w = md(q.it.why || ""), s = two ? o ? "Into the other row!" : "Out of the parade!" : "Right, stop!"; return (short(q) ? name(q) + (/[.!?][”"*)\s]*$/.test(q.it.t) ? " " : ": ") : "") + (w || s) + tail(); }
  function nay(q){ return (two ? "This sign is in the right row" : "This sign may march on") + (short(q) ? ": " + name(q) : ".") + tail(); }
  function late(q){ return "“I see " + (short(q) ? name(q) : "somebody") + "! " + (two ? "Wrong row!" : "Not in my parade!") + "”" + tail(); }
  /* with the last egg only the explanation stays: then it also says which sign it was and what was wrong */
  function whole(q, t){ return (B.eggs > 1 ? "" : (short(q) ? "**" + q.it.t.replace(/\*/g, "") + "**" : "The red sign") + " " + t + ". ") + (q.it.why || ""); }
  function change(q){ return (q && q.it.why ? (short(q) ? name(q) + (/[.!?][”"*)\s]*$/.test(q.it.t) ? " " : ": ") : "") + md(q.it.why) + "<br>" : "") + "<b>“New order! Everybody back!”</b><br>" + (spot ? "Now <b>only the signs the question asks for</b> may march." : "Now the king wants <b>" + md(ex.buckets[next2]) + "</b>."); }

  /* ---------- the plan: palace, order, rows of signs, the chick with the buttons ---------- */
  var ST = 23;   /* the animal under its sign */
  function covers(L){ var w = S.g.canvas.closest(".adv"), b = w.querySelector(".adv-bub"), c = b.cloneNode(true), m = 0; c.removeAttribute("aria-live"); c.className = "adv-bub"; c.style.cssText = "position:absolute;left:0;right:0;bottom:0;visibility:hidden"; w.querySelector(".adv-wrap").appendChild(c); L.forEach(function(h){ c.querySelector("p").innerHTML = h; m = Math.max(m, c.offsetHeight); }); c.remove(); return Math.max(0, m - w.querySelector(".adv-say").offsetHeight) / S.z; }
  /* two lines of text leave empty paper at both sides: as narrow as the lines allow */
  function word1(l){ var e = l.el, w; e.style.width = "min-content"; e.style.maxWidth = "none"; w = e.offsetWidth; e.style.width = ""; return w; }
  function snug(l, max){ var lo = Math.max(40, word1(l)); l.fit(max); var h = l.el.offsetHeight, hi = l.el.offsetWidth; if (h < 50) return; while (hi - lo > 4){ var m = (lo + hi) / 2; l.el.style.maxWidth = m + "px"; if (l.el.offsetHeight > h || l.el.scrollWidth > l.el.offsetWidth) lo = m; else hi = m; } l.fit(Math.ceil(hi + 1) / S.z + .01); }
  function size(k){ S.small(k > 0); S.g.canvas.closest(".adv").classList.toggle("xs", k > 1); }
  function plan(){ var tiny = S.W < 175 && S.z === 2, W = S.W, z = S.z, play = B.phase === "play", nr = two ? 2 : 1, M = fin ? IT : IT.filter(function(q){ return !q.out; }), n = IT.length, cnt = two ? Math.max(Math.ceil(n / 2) + 1, fin || !play ? Math.max(RG[0].length, RG[1].length) : 0) : n, best = null, sm, c, m, k, fl, t;
    var texts = null;
    for (t = 0; t < 2 && (!best || play && tiny && best.vis < cnt / 2); t++){ if (play) both = t === 0; if (play) texts = IT.reduce(function(L, q){ L.push(yay(q), (q.it.why ? md(q.it.why) + "<br>" : "") + nay(q), (q.it.why ? md(q.it.why) + "<br>" : "") + late(q)); if (turnAt) L.push(change(q)); return L; }, [ask()]);
      for (sm = 0; sm < (tiny ? 3 : 2); sm++){ size(sm); fl = play ? S.H - covers(texts) : S.floor(); var hb = 0; ban.forEach(function(b, g){ (turnAt && play ? [T0[0], next2] : [T0[g]]).forEach(function(x){ b.html(order(x)); b.fit(W - 14); hb = Math.max(hb, b.ah()); }); b.html(order(T0[g])); }); hb = Math.ceil(hb);
        for (c = 1; c < 4; c++){ var cell = Math.floor((W - 8 - (c - 1) * 5) / c), h = 0, wide = false; M.forEach(function(q){ if (c > 1 && word1(q.l) > cell * z) wide = true; q.l.fit(cell); h = Math.max(h, q.l.ah()); }); if (wide) continue; h = Math.ceil(h) + 3;
          for (m = 0; m < 3; m++){ var g0 = [94, 67, 0][m], tight = m === 2, top = tight ? 3 : g0 - 20, y0 = hb ? top + hb + (tight ? 3 : 5) : tight ? 5 : g0 + 5, mid = hb + (tight ? 3 : 6), av = fl - 9 - (tight ? 27 : play ? 31 : 26) - y0 - (nr - 1) * mid, rh = h + (tight ? 22 : 26), rows = Math.floor(av / nr / rh), bad = 0; if (rows < 1){ if (play && !t) continue; rows = 1; bad = 300 + (rh - av / nr) * 40; } rows = Math.min(rows, Math.ceil(cnt / c)); var vis = Math.min(cnt, rows * c), sc = vis / cnt * 100 - bad - (vis / cnt < .5 ? 25 : 0) - (vis < 2 && cnt > 2 ? 35 : 0) + [9, 6, -38][m] - [0, 7, 15][sm] - (t ? 12 : 0) - c * .5 - Math.max(0, (h * z - 22) / 20 - 4) * 12;   /* more than four lines on a narrow sign: hard to read */
            if (!best || sc > best.sc) best = {sc: sc, both: both, bad: bad, sm: sm, c: c, m: m, rows: rows, vis: rows * c, rh: rh, h: h, hb: hb, fl: fl, y0: y0, top: top, mid: mid, G: g0, cell: cell, left: Math.max(0, av - nr * rows * rh)}; } } } }
    if (fin && two && best && best.bad){ merge(); return plan(); }
    if (!best) best = {sm: 1, c: 1, m: 2, rows: 1, vis: 1, rh: 60, h: 34, hb: hb, fl: fl, y0: 4 + hb + 5, top: 4, mid: 0, G: 0, cell: W - 8, left: 0};
    size(best.sm); if (play && best.both != null) both = best.both; for (k in best) V[k] = best[k]; V.nr = nr; ST = V.m === 2 ? 21 : 23; ban.forEach(function(b){ b.fit(W - 14); });
    var gap = Math.min(15, V.left / (nr * V.rows) * .5), up = V.m === 2 ? 0 : clamp((V.left - gap * nr * V.rows) * .75, 0, 52); if (V.m === 1 && up < 20) up = Math.min(up, 6); V.gap = gap; V.G += up; V.y0 += up; V.top += up; V.rh += gap; V.floY = V.fl;
    var w = 0; M.forEach(function(q){ snug(q.l, V.cell); w = Math.max(w, q.l.aw()); }); V.step = Math.min(V.cell + 5, Math.max(w + 10, (W - 8) / V.c * .92));
    ban.forEach(function(b, g){ b.at(W / 2, Math.round(V.top + V.hb / 2 + g * (V.rows * V.rh + V.mid))); });
    aim(V.G); strip(); }
  /* the end of round 3 on a very small phone: no room for two rows with their orders, so every sign says it itself */
  function merge(){ two = false; RG = [RG[0].concat(RG[1]), []]; ban.forEach(function(b){ b.off(); }); ban = []; IT.forEach(function(q){ q.g = 0; q.l.html(text(q.it.t) + "<small>" + (spot ? group(q.it.b) : md(ex.buckets[q.it.b])) + "</small>"); }); }
  function order(b){ return "<span><i>" + (two ? "This row:" : "Today:") + "</i> " + text(group(b)).replace(/^<span>|<\/span>$/g, "") + "</span>"; }
  function rowY(g, r){ return Math.round(V.y0 + g * (V.rows * V.rh + V.mid) + (r + 1) * V.rh - (V.m === 2 ? 1 : 3) - V.gap * .4); }
  function way(g, r){ return (g + r) % 2 ? -1 : 1; }
  function slot(g, i){ var n = Math.min(RG[g].length, V.vis), r = Math.floor(i / V.c), inRow = Math.min(V.c, n - r * V.c), c = i % V.c, d = way(g, r); return {x: Math.round(S.W / 2 + (c - (inRow - 1) / 2) * V.step * d), y: rowY(g, r), d: d}; }
  function over(){ return RG[0].length > V.vis || two && RG[1].length > V.vis; }
  /* the last line: the chick, what it can call, and (where there is no room for the palace) the king */
  function strip(){ var play = B.phase === "play", W = S.W, k = V.m === 2, step = go && over() && (play || fin), x, w, y = Math.round(V.fl - 9); if (go) go.el.style.display = step ? "" : "none"; if (ready){ ready.el.style.display = play ? "" : "none"; if (play){ [["Ready, Your Majesty!", "March on"], ["Ready!", "March on"], ["Ready!", "March!"]].some(function(s, i){ [ready, go].forEach(function(l, j){ if (l.el.textContent !== s[j]) l.html("<span>" + s[j] + "</span>"); l.el.classList.toggle("slim", i > 1); }); ready.fit(); if (step) go.fit(); return 28 + ready.aw() + 7 + (step ? go.aw() + 5 : 0) + (k ? 30 : 0) <= W - 4; }); } } if (step) go.fit();
    w = 28 + (play ? ready.aw() + 7 : 0) + (step ? go.aw() + 5 : 0) + (k ? 28 : 0) - 5; x = Math.max(2, (W - w) / 2); me.tx = Math.round(x + 10); x += 28; me.ty = y; if (play){ V.bx = Math.round(x); ready.at(x + ready.aw() / 2, y - ready.ah() / 2 - 1); x += ready.aw() + 7; } if (step){ go.at(x + go.aw() / 2, y - go.ah() / 2 - 1); x += go.aw() + 5; } king.x = k ? Math.round(x + 14) : null; king.y = y; if (S.rm || me.w !== W){ me.x = me.tx; me.y = me.ty; me.w = W; } }
  function aim(g){ if (!cam || S.rm || cam.W !== S.W || cam.H !== S.H) cam = {G: g}; cam.W = S.W; cam.H = S.H; cam.t = g; }

  G.lay = function(){ if (B.phase === "hello" || !ex) return hello(); plan(); if (B.phase === "play") S.q = ask(); IT.forEach(function(q){ q.tok++; q.mv = false; }); TW = TW.filter(function(t){ return !t.walk; }); seat(); };
  function hello(){ var fl = S.floor(); V.fl = fl; V.G = Math.round(clamp(fl * .5, 70, 124)); V.m = 0; if (V.G < 80) V.G = 67; aim(V.G); me.tx = Math.round(S.W / 2 - 26); me.ty = Math.round(fl - 10); if (S.rm || me.w !== S.W){ me.x = me.tx; me.y = me.ty; me.w = S.W; } king.x = null; var room = fl - 34 - V.G, two = room > 62, L = S.W + 40, i; V.lanes = two ? [V.G + room * .42, V.G + room * .92] : [V.G + Math.max(26, room * .8)]; if (HM.length !== V.lanes.length * 4){ HM = []; for (i = 0; i < V.lanes.length * 4; i++) HM.push({who: WHO[i % WHO.length], r: i >> 2, u: (i % 4) / 4 + (i >> 2) * .1, c: ["#c0503c", "#ffd65c", "#4a7fb5", "#fff6e4"][i % 4]}); } V.L = L; }
  /* everybody at once to the right place (after a resize) */
  function seat(){ RG.forEach(function(L, g){ L.forEach(function(q, i){ q.g = g; q.lift = 0; if (i < V.vis){ var s = slot(g, i); q.x = s.x; q.y = s.y; q.d = s.d; show(q, true); q.l.el.removeAttribute("data-free"); } else show(q, false); }); }); IT.forEach(function(q){ if (q.out) show(q, false); }); hang(); keys(); }
  function show(q, on){ q.vis = on; q.l.el.style.visibility = on ? "visible" : "hidden"; }
  function hang(){ IT.forEach(function(q){ if (q.vis) q.l.at(q.x, q.y - q.lift - ST - q.l.ah() / 2); }); }
  /* the keyboard goes through the signs as they stand, then to the buttons. The one with the focus stays where it is in the page */
  function keys(){ var L = RG[0].concat(RG[1]).map(function(q){ return q.l.el; }).concat(ready ? [ready.el, go.el] : []), f = L.indexOf(document.activeElement), P; if (!L.length) return; P = L[0].parentNode; if (f < 0){ L.forEach(function(e){ P.appendChild(e); }); return; } L.forEach(function(e, i){ if (i < f) P.insertBefore(e, L[f]); }); L.slice(f + 1).forEach(function(e){ P.appendChild(e); }); }

  /* ---------- walking ---------- */
  function walk(q, d, fn, end){ var t = ++q.tok; q.mv = true; q.l.el.setAttribute("data-free", ""); if (S.rm){ fn(1); q.mv = false; q.lift = 0; end(); return; } TW.push({walk: 1, t: S.t, d: d, fn: function(k){ if (q.tok === t) fn(k); }, end: function(){ if (q.tok !== t) return; q.mv = false; q.lift = 0; end(); }}); }
  function off(q, d){ return d > 0 ? S.W + Math.max(18, q.l.aw() / 2 + 4) : -Math.max(18, q.l.aw() / 2 + 4); }
  function free(q){ q.l.el.removeAttribute("data-free"); }
  function out(q, d, sec, end){ var x0 = q.x, x1 = off(q, d); q.d = d; walk(q, sec, function(k){ q.x = x0 + (x1 - x0) * (sec < .8 ? k * k * .5 + k * .5 : soft(k)); }, function(){ show(q, false); free(q); if (end) end(); }); }
  function come(q, s, sec, wait){ var x0 = off(q, -s.d); q.x = x0; q.y = s.y; q.d = s.d; show(q, true); walk(q, sec + (wait || 0), function(k){ var u = clamp((k * (sec + (wait || 0)) - (wait || 0)) / sec, 0, 1); q.x = x0 + (s.x - x0) * (1 - Math.pow(1 - u, 1.8)); }, function(){ q.x = s.x; free(q); }); }
  /* everybody to the place that belongs to the order in RG. how: "round" = q came from the end to the front again */
  function place(sec, wrap, hop){ sec = sec || 1; RG.forEach(function(L, g){ L.forEach(function(q, i){ var s = i < V.vis ? slot(g, i) : null, x0 = q.x, y0 = q.y; q.g = g; if (!s){ if (q.vis) out(q, way(g, Math.floor((V.vis - 1) / V.c)), sec); return; } if (!q.vis) return come(q, s, sec, wrap && wrap.first ? i * .07 : 0);
      if (wrap && wrap.indexOf && wrap.indexOf(q) > -1 && L.length > 1){ var e = way(g, Math.floor((Math.min(L.length, V.vis) - 1) / V.c)); out(q, e, sec * .5, function(){ come(q, s, sec * .5); }); return; }
      if (x0 === s.x && y0 === s.y){ q.d = s.d; if (!q.mv) return; } q.d = s.x > x0 + 1 ? 1 : s.x < x0 - 1 ? -1 : s.d; walk(q, q === hop ? .6 : sec, function(k){ var u = soft(k); q.x = x0 + (s.x - x0) * u; q.y = y0 + (s.y - y0) * u; if (q === hop) q.lift = Math.abs(Math.sin(k * PI * 2)) * 8; }, function(){ q.x = s.x; q.y = s.y; q.d = s.d; free(q); }); }); }); strip(); keys(); hang(); }
  function march(k){ var w = []; RG.forEach(function(L){ var n = Math.min(k, L.length > V.vis || k === 1 ? L.length - 1 : 0), i; for (i = 0; i < n; i++){ var q = L.pop(); w.push(q); L.unshift(q); } }); if (w.length){ song.drum(); place(1.05, w); } rest(); }
  /* how long the parade stands still: long enough to read what is there */
  function rest(){ var n = 0; RG.forEach(function(L){ L.slice(0, V.vis).forEach(function(q){ n += H.len(q.it.t); }); }); auto = Math.max(over() ? 5.5 : 9, 3 + n / 15); }

  /* ---------- a round ---------- */
  function ri(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function take(L, n){ return H.shuffle(L).slice(0, n); }
  G.start = function(x, round, again){ ex = x; TW = []; spot = x.type === "spot"; two = round === 2; turned = fin = hand = false; stops = turnAt = 0; me.sad = me.joy = -9; IT = []; RG = [[], []]; ban = [];
    var I = spot ? lines(x) : x.items, by = {}, L, big, X, Y, i; if (two && !spot){ L = I.filter(function(i){ return !(i.also || []).length; }); if (L.length > 4) I = L; }
    I.forEach(function(i){ (by[i.b] = by[i.b] || []).push(i); }); big = H.shuffle(Object.keys(by).map(Number)).sort(function(a, b){ return Math.min(3, by[b].length) - Math.min(3, by[a].length); }); X = spot && !two ? 0 : big[0]; Y = big.filter(function(b){ return b !== X; })[0]; if (Math.random() < .5 && by[Y].length > 1 && !(spot && !two)){ i = X; X = Y; Y = i; }
    /* how many signs there are and how many of them are wrong is up to chance: counting must not help */
    if (!round || spot){ var F = I.filter(function(i){ return has(i, X); }), O = I.filter(function(i){ return !has(i, X); }), P = [], o, k; for (o = 1; o <= Math.min(4, O.length); o++) for (k = 1; k <= Math.min(5, F.length); k++) if (o + k > 3 && o + k < 7) (P[o] = P[o] || []).push(k); P = P.map(function(q, i){ return [i, q]; }).filter(function(q){ return q; }); o = P[ri(0, P.length - 1)]; k = o[1][ri(0, o[1].length - 1)]; L = take(F, k).concat(take(O, o[0])); if (spot) L = I.filter(function(i){ return L.indexOf(i) > -1; }); }
    else { var R = I.filter(function(i){ return i.b !== X && i.b !== Y; }), a, b, c, g = 0; do { a = ri(1, Math.min(3, by[X].length)); b = ri(1, Math.min(3, by[Y].length)); c = ri(0, Math.min(2, R.length)); } while (++g < 200 && (a + b + c < (two ? 5 : 4) || a + b + c > 6)); L = take(by[X], a).concat(take(by[Y], b), take(R, c)); }
    T0 = two ? [X, Y] : [X]; next2 = Y; if (!spot || round) L = H.shuffle(L);
    IT = L.map(function(it, i){ return {it: it, who: WHO[i % WHO.length], x: -40, y: 0, g: 0, tok: 0, lift: 0, d: 1, ph: Math.random() * 3}; });
    IT.forEach(function(q){ q.l = S.lab(text(q.it.t), "ksign", function(){ tap(q); }); show(q, false); });
    if (round === 1) turnAt = Math.min(ri(1, 2), IT.filter(function(q){ return !has(q.it, X); }).length);
    if (!two) RG[0] = IT.slice();
    else { /* two rows, one to four signs in the wrong one */ var bad, m = 0, want = ri(1, 4); do { RG = [[], []]; H.shuffle(IT).forEach(function(q){ var g = has(q.it, X) ? 0 : has(q.it, Y) ? 1 : -1; if (g < 0) g = Math.random() < .5 ? 0 : 1; else if (Math.random() < .5) g = 1 - g; q.g = g; RG[g].push(q); }); bad = mist().length; } while (++m < 400 && (Math.abs(RG[0].length - RG[1].length) > 2 || !RG[0].length || !RG[1].length || !bad || m < 250 && bad !== want)); }
    if (!spot || two) T0.forEach(function(b, g){ ban.push(S.lab(order(b), "kban" + (g ? " b" : ""))); });
    ready = S.lab("<span>Ready, Your Majesty!</span>", "go kgo", call); go = S.lab("<span>March on</span>", "kgo kstep", function(){ if (B.phase === "play" && !live()) return; hand = true; march(V.vis); });
    plan(); S.ask(ask()); song.drum(); place(1.15, {first: true}); rest(); };

  /* ---------- halt! ---------- */
  function tap(q){ if (!live() || q.gone || q.out || !q.vis) return; me.act = S.t; if (fine(q)) return wrong(q); song.whistle(); stop(q); }
  function cls(q, c){ q.l.cls("ksign " + c); }
  function wrong(q){ if (q.ok) { S.say(nay(q)); return; } q.ok = true; cls(q, "bad"); q.l.shake(); me.sad = S.t + 1.4; B.face("oops", 1.3); king.look = 3; if (auto < 5) auto = 5; if (!B.miss(whole(q, two ? "is in the right row" : "may march on"), nay(q))) return lost(); tw(1, null, function(){ if (!q.gone) cls(q, "ok"); }); }
  function lost(){ IT.forEach(function(q){ q.l.el.classList.remove("ok"); }); }
  function stop(q, told){ q.gone = true; cls(q, "halt gone"); auto = Math.max(auto, 5); if (!told){ S.say(yay(q), "yay"); snd.good(stops); me.joy = S.t; B.face("happy", 1.1); } stops++; S.burst(q.x, q.y - 14, ["#ffd65c", "#fffcf0", "#e08a42"], 8);
    var last = turnAt && !turned && stops >= turnAt; if (last) S.busy = true; if (document.activeElement === q.l.el){ var n = active().filter(function(k){ return k.vis; })[0]; (n ? n.l : ready).el.focus({preventScroll: true}); }
    tw(told ? .9 : .4, null, function(){ var g = q.g, o = 1 - g; RG[g].splice(RG[g].indexOf(q), 1); snd.hop(); if (two && has(q.it, T0[o])){ q.gone = false; q.ok = true; cls(q, "ok"); RG[o].splice(Math.min(RG[o].length, Math.max(0, Math.min(V.vis - 1, 1))), 0, q); q.g = o; place(.6, null, q); return; }
      q.d = q.x < S.W / 2 ? -1 : 1; out(q, q.d, .6, function(){ q.out = true; q.gone = false; if (last) turn(q); }); place(.6); }); }
  /* round 2: a king may change his mind */
  function turn(q){ turned = true; T0 = [next2]; king.hop = king.glad = S.t; king.glad += 1.2; song.horn(); cry("Ta-daa!"); S.q = ask(); S.say(change(q), "yay"); var b = ban[0]; if (b) b.el.classList.add("edge");
    IT.forEach(function(k){ k.ok = false; cls(k, ""); if (k.out){ k.out = false; RG[0].push(k); } });
    tw(.16, null, function(){ song.cloth(); if (b){ b.html(order(next2)); b.el.classList.add("edge"); void b.el.offsetWidth; b.el.classList.remove("edge"); } }); tw(.3, null, function(){ if (b) b.fit(S.W - 14); IT.forEach(function(k){ snug(k.l, V.cell); }); place(.8); rest(); tw(.6, null, function(){ S.busy = false; }); }); }
  function cry(t){ if (S.rm) return; var l = S.lab(t, "kcry"), x = king.x == null ? S.W / 2 + 6 : king.x, y = king.x == null ? cam.G - 70 : king.y - 34; l.el.setAttribute("data-free", ""); l.el.setAttribute("aria-hidden", "true"); l.at(clamp(x + (king.x == null ? l.aw() / 2 + 14 : 0), l.aw() / 2 + 3, S.W - l.aw() / 2 - 3), king.x == null ? Math.max(y + 14, l.ah() / 2 + 3) : king.y - 36); tw(1.1, null, function(){ l.off(); }); }
  /* "The parade is ready!" He looks at everybody himself */
  function call(){ if (!live()) return; var L = mist(), q; me.act = S.t; if (!L.length) return finale(); if (IT.some(function(k){ return k.gone; })) return;
    q = L.filter(function(k){ return k.vis; })[0] || L[0]; if (!q.vis){ var R = RG[q.g]; while (R.indexOf(q) >= V.vis) R.unshift(R.pop()); place(.5); } cls(q, "bad"); q.l.shake(); me.sad = S.t + 1.4; B.face("oops", 1.3); if (!B.miss(whole(q, two ? "is in the wrong row" : "had to stop"), late(q))) return lost(); stop(q, true); if (q.gone) cls(q, "bad gone"); }
  /* everybody comes back for the big finish, and every sign says where it belongs */
  function finale(){ fin = true; hand = S.rm; song.horn(); var h = spot ? "You found every sign that had to stop." : two ? IT.some(function(q){ return q.out; }) ? "You put every green sign in the right row. The others belong in neither row." : "You put every sign in the right row." : "Every green sign belongs to <b>" + md(ex.buckets[T0[0]]) + "</b>."; TW = []; me.joy = S.t; king.glad = S.t + 2; B.clear(h); S.busy = false;
    var was = IT.filter(function(q){ return q.out; }); if (!two){ RG[0] = RG[0].concat(was); } else was.forEach(function(q){ RG[RG[0].length > RG[1].length ? 1 : 0].push(q); });
    IT.forEach(function(q){ var gone = q.out; q.out = q.gone = false; q.lift = 0; cls(q, gone || !fine(q) ? "" : "good"); if (spot ? true : !two || gone) q.l.html(text(q.it.t) + "<small>" + (spot ? q.it.b ? "This one had to stop" : "This one marches" : md(ex.buckets[q.it.b])) + "</small>"); });
    if (!two && ban[0]){ ban[0].off(); ban = []; } plan(); place(.9); rest(); auto = 4; IT.forEach(function(q, i){ q.dance = S.t + i * .12; }); for (var i = 0; i < 4; i++) S.burst(S.W * (i + .5) / 4, V.y0 + 10, ["#ffd65c", "#fffcf0", "#d2634a", "#86b4de"], 9); }

  H.stagetap(S, function(x, y){ var kx = king.x == null ? S.W / 2 : king.x, ky = king.x == null ? cam.G - 34 : king.y; if (!S.titled && Math.abs(x - kx) < 16 && y > ky - 24 && y < ky + 3 && S.t - king.hop > .5){ king.hop = S.t; king.glad = S.t + .7; H.call("corgi"); return; } if (!live()) return; S.again(); IT.some(function(q){ if (q.vis && !q.out && Math.abs(x - q.x) < 15 && y > q.y - ST - 1 && y < q.y + 3){ tap(q); return true; } }); });
  G.V = V; G.next = function(){ if (!live() || IT.some(function(q){ return q.gone; })) return null; var L = mist(), q; if (!L.length) return ready.el; q = L.filter(function(k){ return k.vis; })[0]; return q ? q.l.el : go.el; };
  G.wrong = function(){ if (!live() || IT.some(function(q){ return q.gone; })) return null; var q = active().filter(function(k){ return k.vis && fine(k) && !k.ok; })[0]; return q ? q.l.el : mist().length ? ready.el : null; };

  G.step = function(dt){ H.amb(S, dt, "peep", 8); run(); if (cam.G !== cam.t){ cam.G += (cam.t - cam.G) * (S.rm ? 1 : 1 - Math.pow(.002, dt)); if (Math.abs(cam.t - cam.G) < .5) cam.G = cam.t; } me.mv = !S.go(me, dt, 90);
    if ((king.look -= dt) < 0){ king.look = 2.5 + Math.random() * 3; king.d = -king.d; }
    if (B.phase === "hello"){ if (!S.rm) HM.forEach(function(q){ q.u = (q.u + dt * 17 / V.L) % 1; }); return; }
    if (B.phase !== "play" && Math.abs(S.floor() - V.floY) > .4){ plan(); place(.5); }
    if (!S.rm && !hand && (B.phase === "play" && live() || fin) && !IT.some(function(q){ return q.gone || q.mv; }) && (auto -= dt) < 0){ march(1); if (fin) auto = 3.2; }
    hang(); };

  /* ---------- pictures ---------- */
  var PH = 112;
  function sky(){ var W = S.W, i; A.box(0, 0, W, PH, "#a6daf3"); A.box(0, 46, W, 30, "#b8e2f6"); A.box(0, 72, W, 40, "#cdebf8"); [[14, 20], [W - 46, 12], [W / 2 - 70, 40]].forEach(function(c){ A.box(c[0], c[1], 24, 4, "#ffffff"); A.box(c[0] + 5, c[1] - 4, 12, 4, "#ffffff"); A.box(c[0] - 4, c[1] + 2, 32, 3, "#eef9ff"); }); }
  function palace(){ var W = S.W, x = Math.round(W / 2), y = PH, i, j; sky();
    /* little houses of the town behind it */
    [[x - 96, 30, "#e8c49c", "#b05a3e"], [x + 66, 34, "#e2d0b0", "#8a6a5a"], [x - 142, 36, "#d8b490", "#6a7f94"], [x + 108, 28, "#ecd0a8", "#b05a3e"]].forEach(function(h){ A.ob(h[0], y - h[1], 34, h[1], h[2]); for (i = 0; i < 12; i++){ A.box(h[0] - 3 + i * 1.5, y - h[1] - 1 - i, 40 - i * 3, 1, i ? h[3] : K); } for (i = 0; i < 12; i++){ A.box(h[0] - 4 + i * 1.5, y - h[1] - 1 - i, 1, 1, K); A.box(h[0] + 37 - i * 1.5, y - h[1] - 1 - i, 1, 1, K); } A.box(h[0] + 14, y - h[1] - 13, 6, 1, K); A.ob(h[0] + 6, y - h[1] + 6, 6, 8, "#ffe9a0"); A.ob(h[0] + 21, y - h[1] + 6, 6, 8, "#ffe9a0"); });
    tree(A, x - 84, y - 1, 1, 1.15); tree(A, x + 85, y - 1, 0, 1.15); tree(A, x - 122, y - 1, 2, 1.1); tree(A, x + 124, y - 1, 1, 1.1);
    /* two towers */
    [-43, 43].forEach(function(d){ A.ob(x + d - 10, y - 74, 21, 74, "#f0dcb4"); A.box(x + d - 10, y - 74, 3, 74, "#fdf0d2"); A.box(x + d + 6, y - 74, 5, 74, "#dcc294"); for (i = 0; i < 6; i++) A.box(x + d - 8 + (i * 7) % 12, y - 68 + i * 12, 4, 1, "#d8bf92"); A.ob(x + d - 12, y - 78, 25, 5, "#fff6e4"); A.box(x + d - 12, y - 75, 25, 2, "#e0d2b8"); cone(A, x + d + .5, y - 79, 27, 22, "#4a7fb5", "#34608f"); A.box(x + d, y - 107, 1, 6, K); A.box(x + d - 1, y - 108, 3, 3, K); A.box(x + d, y - 107, 1, 1, "#ffd65c"); A.ob(x + d - 3, y - 62, 7, 12, "#ffe07a"); A.box(x + d, y - 62, 1, 12, K); A.box(x + d - 3, y - 57, 7, 1, K); A.ob(x + d - 4, y - 49, 9, 2, "#fff6e4"); });
    /* the house */
    A.ob(x - 32, y - 74, 65, 74, "#f8e8c8"); for (i = 0; i < 14; i++) A.box(x - 28 + (i * 23) % 54, y - 68 + (i * 17) % 62, 5, 1, "#e6d0a4"); A.ob(x - 35, y - 78, 71, 5, "#fff6e4"); A.box(x - 35, y - 75, 71, 2, "#e0d2b8"); for (i = 0; i < 17; i++){ A.box(x - 34 + i * 2, y - 80 - i, 69 - i * 4, 2, K); A.box(x - 33 + i * 2, y - 79 - i, 67 - i * 4, 1, i % 4 === 3 ? "#9e3a2a" : "#c0503c"); } A.disc(x, y - 85, 5, 5, K); A.disc(x, y - 85, 4, 4, "#fffcf4"); A.box(x, y - 88, 1, 4, K); A.box(x, y - 85, 3, 1, K);
    /* the open door behind the king, with curtains */
    A.ob(x - 17, y - 67, 35, 42, "#6b2a26"); A.box(x - 17, y - 67, 35, 3, "#ffd65c"); for (i = 0; i < 7; i++) A.box(x - 17 + i, y - 64, 1, 39, i % 3 ? "#c0503c" : "#96362c"); for (i = 0; i < 7; i++) A.box(x + 11 + i, y - 64, 1, 39, i % 3 ? "#c0503c" : "#96362c"); A.box(x - 17, y - 46, 7, 2, "#ffd65c"); A.box(x + 11, y - 46, 7, 2, "#ffd65c"); [-26, 24].forEach(function(d){ A.ob(x + d - 2, y - 62, 7, 16, "#a6daf3"); A.box(x + d + 1, y - 62, 1, 16, K); A.box(x + d - 2, y - 55, 7, 1, K); });
    /* the gate, the two red boxes, and the balcony over them */
    A.ob(x - 10, y - 19, 21, 19, "#5a3826"); A.box(x, y - 19, 1, 19, K); A.box(x - 3, y - 9, 1, 3, "#ffd65c"); A.box(x + 3, y - 9, 1, 3, "#ffd65c"); A.box(x - 8, y - 16, 6, 1, "#7a4e34"); A.box(x + 3, y - 16, 6, 1, "#7a4e34"); 
    A.ob(x - 26, y - 25, 53, 4, "#fff6e4"); A.box(x - 26, y - 23, 53, 2, "#e0d2b8"); [-22, 18].forEach(function(d){ A.ob(x + d, y - 20, 5, 4, "#e0d2b8"); }); for (i = -24; i < 26; i += 6){ A.ob(x + i, y - 32, 2, 6, "#fff6e4"); } A.ob(x - 27, y - 35, 55, 3, "#fff6e4"); A.box(x - 27, y - 33, 55, 1, "#e0d2b8");
    A.ob(x - 13, y - 37, 27, 4, "#c0503c"); A.box(x - 13, y - 37, 27, 1, "#e0806a"); [-14, 14].forEach(function(d){ A.box(x + d - 1, y - 34, 2, 4, "#ffd65c"); }); A.box(x - 13, y - 34, 27, 1, "#8c2f26");
    sentry(A, x - 60, y, 22); sentry(A, x + 61, y, 22);
    flags(A, 0, y - 66, x - 55, y - 77, 8, Math.max(2, Math.round((x - 55) / 12))); flags(A, x + 56, y - 77, W - 1, y - 66, 8, Math.max(2, Math.round((x - 55) / 12))); }
  /* the brick street, the same bricks as on the map, with leaves */
  function street(){ var W = S.W, h = S.H + 8, x, y, i, k; for (y = 0; y < h; y += 5) for (x = -(y / 5 % 2) * 5; x < W; x += 10){ k = A.hash(x, y); A.box(x, y, 9, 4, k < .3 ? "#c98468" : k < .72 ? "#cf8d70" : "#d69a7c"); A.box(x, y, 9, 1, "rgba(255,255,255,.12)"); A.box(x + 9, y, 1, 5, "#b0705a"); A.box(x, y + 4, 10, 1, "#b0705a"); }
    for (i = 0; i < W * h / 700; i++){ x = Math.floor(A.hash(i, 31) * W); y = 10 + Math.floor(A.hash(i, 32) * (h - 12)); k = FALL[i % 3]; A.box(x, y, 3, 1, k[2]); A.box(x + 1, y - 1, 1, 3, k[2]); A.box(x + 1, y, 1, 1, k[3]); A.box(x + 3, y + 1, 1, 1, k[0]); }
    A.box(0, 0, W, 7, K); A.box(0, 1, W, 5, "#d8ccb8"); A.box(0, 1, W, 1, "#f4ecdc"); for (x = 6; x < W; x += 16) A.box(x, 1, 1, 5, "#a89a84"); }
  function drawKing(){ var hk = S.t - king.hop, up = S.rm || hk > .45 ? 0 : Math.round(Math.abs(Math.sin(hk / .45 * PI * 1.5)) * 6), x = king.x == null ? Math.round(S.W / 2) : king.x, y = king.x == null ? Math.round(cam.G) - 37 : king.y, m = B.mood(), mode = m !== "rest" ? m : king.glad > S.t || fin || B.phase === "between" || B.phase === "end" ? "happy" : "rest", fl = king.x != null || king.d < 0, a = H.P.critter(S, "corgi", mode, x, y - up, {flip: fl, shadow: king.x == null ? false : undefined, fx: mode !== "rest"}); H.CP.use(S.g); A.use(S.g); crown(A, x + (fl ? -1 : 1) * (5 + (a.dx || 0)) + (a.flip ? (fl ? 11 : -11) : 0), y - up - 13 - (a.dy || 0)); }
  G.draw = function(g){ var W = S.W, y = Math.round(cam.G), Q = [], play = B.phase === "play"; A.box(0, 0, W, S.H, "#a6daf3"); if (y > 0) g.drawImage(A.still(S, "kpal", palace, W, PH), 0, y - PH); g.drawImage(A.still(S, "kstr", street, W, S.H + 8), 0, y > 0 ? y : -8); A.use(g); g.globalAlpha = .14; if (y > 0) A.box(0, y + 7, W, 3, "#3b1410"); g.globalAlpha = 1;
    if (king.x == null) drawKing(); else Q.push([king.y, drawKing]);
    ban.forEach(function(b, i){ var t = Math.round(b.y - b.ah() / 2), w = Math.round(Math.min(b.aw() / 2 - 4, 22)); if (i || V.m === 2) { if (i) [-1, 1].forEach(function(d){ var X = Math.round(W / 2 + d * (b.aw() / 2 - 5)); A.ob(X - 1, t + 3, 3, Math.round(b.ah()) + 3, "#8c5c3e"); }); } else [-1, 1].forEach(function(d){ A.box(W / 2 + d * w, y - 22, 1, t - y + 22, "#ffd65c"); }); });
    if (B.phase === "hello") HM.forEach(function(q){ var d = q.r % 2 ? -1 : 1, x = -20 + (d > 0 ? q.u : 1 - q.u) * V.L, by = Math.round(V.lanes[q.r]); Q.push([by, function(){ A.box(Math.round(x), by - 33, 2, 26, K); A.box(Math.round(x), by - 33, 1, 26, "#c08a5c"); A.flag(x, by - 24, d < 0 ? 1 : -1, q.c, S, 10); S.critter(q.who, S.rm ? "rest" : "move", x, by, {flip: d < 0, fx: false, phase: q.u * 3}); }]); });
    IT.forEach(function(q){ if (!q.vis) return; Q.push([q.y, function(){ var x = Math.round(q.x), yy = Math.round(q.y - q.lift), dn = q.dance && fin && !S.rm && S.t > q.dance && S.t < q.dance + 1.5, on = q.mv && !S.rm; A.box(x - 2, yy - ST - 1, 5, 18, K); A.box(x - 1, yy - ST - 1, 3, 17, "#a87650"); A.box(x - 1, yy - ST - 1, 1, 17, "#dcae7c"); S.critter(q.who, on || dn ? "move" : "rest", x, yy, {flip: q.d < 0, fx: false, phase: q.ph}); }]); });
    var ph = B.phase, act = S.t - me.act < .75, joy = S.t - me.joy < .8; Q.push([me.y, function(){ S.chick(fin || ph === "between" || ph === "end" ? "cheer" : me.sad > S.t || ph === "lost" ? "sad" : joy ? "cheer" : me.mv ? "walk" : act ? "happy" : "rest", me.x, Math.round(me.y)); if (act && play){ var X = Math.max(6, Math.round(me.x) - 9), Y = Math.round(me.y) - 21; A.box(X, Y, 1, 13, K); A.disc(X, Y - 2, 5, 5, K); A.disc(X, Y - 2, 4, 4, "#d2433a"); A.box(X - 3, Y - 3, 7, 2, "#fffcf4"); } }]);
    Q.sort(function(a, b){ return a[0] - b[0]; }).forEach(function(q){ A.use(g); q[1](); }); A.use(g);
    /* what the chick can call comes out of its beak */
    if (play && ready && !me.mv){ var bx = Math.round(ready.x - ready.aw() / 2), by = Math.round(ready.y) + 1, i; for (i = 0; i < 6; i++) A.box(bx - i, by - 5 + i, 1, 11 - 2 * i, K); for (i = 0; i < 4; i++) A.box(bx - i, by - 3 + i, 1, 7 - 2 * i, "#ffd65c"); }
    leaves(); };
  /* autumn: leaves on the wind */
  function leaves(){ if (S.rm) return; for (var i = 0; i < 9; i++){ var k = S.t * (8 + i % 4 * 3) + i * 61, y = k % (S.H + 20) - 10, x = (A.hash(i, 5) * S.W + k * .4 + Math.sin(S.t * 1.3 + i) * 8) % (S.W + 10) - 5, c = FALL[i % 3], f = Math.floor(S.t * 3 + i) % 3; if (f === 0){ A.box(x - 1, y, 4, 2, c[1]); A.box(x, y, 2, 1, c[3]); } else if (f === 1){ A.box(x, y - 1, 2, 4, c[1]); A.box(x, y, 1, 2, c[3]); } else { A.box(x - 1, y - 1, 2, 2, c[2]); A.box(x + 1, y + 1, 2, 2, c[1]); } } }
  return G; }});
})(window);
