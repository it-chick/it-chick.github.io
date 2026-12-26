/* Boss of Digital Foundations: Henrietta the hen, "The wandering nests" (sort, Dec 2026).
   Her baby chicks sit under the nests and carry them to new places. The player gives each egg (a word) a push, and it rolls into its nest.
   Round 1: the signs are readable; two nests change places after every second egg.
   Round 2: as soon as there is an egg in every nest, she turns the signs around. Every nest still shows the words of its eggs, so what you know is always enough: nobody has to follow the nests with the eyes.
   Round 3: the signs are turned around from the start, and each nest has one egg as an example.
   Rounds 2 and 3 end with the names showing again.
   Only "sort": every unit of the course has enough of it, and a pair has no example that could show which nest is which. */
(function(root){
"use strict";
root.AdvBoss.add("hen", {title: "The wandering nests", types: ["sort"],
  /* the texts have to go on the screen all at once: board + paper + nest, for every row of nests, and the egg with its word below */
  fit: function(x){ var P = root.AdvPick, nb, R, W, cols, rows, w, s, n, e, z = 2;
    if (x.type !== "sort" || (nb = x.buckets.length) < 2 || nb > 4 || x.items.length - nb < 3 || x.items.some(function(i){ return i.b == null; })) return 9;
    R = P.room(x); W = Math.min(root.innerWidth || 390, 600); cols = nb === 2 ? 2 : nb === 3 && W >= 520 ? 3 : 2; rows = Math.ceil(nb / cols); w = Math.min(W / cols - 8, 260);
    s = Math.max.apply(null, x.buckets.map(function(t){ return P.tall(t, w); })); n = Math.max.apply(null, x.items.map(function(i){ return P.tall(i.t, w); })); e = Math.max.apply(null, x.items.map(function(i){ return P.tall(i.t, W - 20); }));
    return P.full((rows * (s + n + 31 * z) + e + 38 * z) / R.h * (rows > 1 ? 1.02 : .86));   /* .86: measured on every exercise of the course, the texts need less room than the guess */ },
  lines: {hello: "“Cluck! Welcome to my henhouse. Every egg here belongs in one of my nests.<br><b>But the nests like to change places, so read the signs carefully!</b>”", go: "I’m ready!",
    next: ["“That looks so tidy, thank you! In the next round, I’ll turn the signs around once every nest has an egg in it.”", "“You know my nests very well! In the last round, you can’t read the signs at all. I’ll put one egg in each nest to help you.”"],
    lose: "“Cluck! That was your last egg, but here are three new ones. Let’s try this round again.”", later: "“That’s fine! My eggs will still be here when you come back.”", bye: "“My henhouse has never been so tidy. Come and see me any time!”"},
  make: function(S, B, H){
  var A = H.A, K = H.K, P = H.P, md = H.md, clamp = H.clamp, snd = H.snd, PI = Math.PI, G = {};
  var ex = null, V = {}, N = [], out = [], queue = [], cur = null, total = 0, n = 0, nb = 0, turned = false, TW = [], pend = 0, asks = "", tip = "", both = true;
  var hen = {x: 0, y: 0, tx: 0, ty: 0, d: -1, glad: -9, hop: -9}, me = {x: 0, y: 0, tx: 0, ty: 0, joy: -9, sad: -9, push: -9}, roam = 1.4, strut = 2, ready = false, drag = null, cam = null;
  /* [shell, shadow, light, spots]: only for beauty, the color of an egg says nothing about its place */
  var SHELL = [["#fff3dc", "#e2c79c", "#ffffff", "#cfae7c"], ["#e6b488", "#c48e62", "#f8d6b4", "#a06c42"], ["#cde4d6", "#9fc2b0", "#f0fbf4", "#7aa392"], ["#f6cfc0", "#d9a594", "#fff0e8", "#bd8372"], ["#f7e2a4", "#d9b96c", "#fff9dc", "#b8934a"]], looks = 0;

  H.css("hen", ".adv .adv-l.hnest{display:block;background:none;box-shadow:none;margin:0;padding:3px;min-height:0;max-width:none;text-wrap:wrap}.adv .adv-l.hnest:active{box-shadow:none}" +
    ".hnest .hs,.hnest .hp{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;text-wrap:balance;overflow-wrap:anywhere}" +
    ".hnest .hs{position:relative;padding:4px 9px 8px;min-height:38px;background:#d09a66;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #a8744a,inset 0 3px 0 #ecc48e;transition:scale .14s ease-in}.hnest .hs.edge{scale:0 1}" +
    ".hnest .hs.back{background:#b07c4e;color:#ffe9b0;font-size:25px;line-height:1;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #8c5c3e,inset 0 3px 0 #cf9a68}" +
    ".hnest .hp{margin-top:3px;padding:5px 8px 7px;min-height:34px;background:#fffaf0;box-shadow:0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -3px 0 #e6d2a8;font-weight:400;font-size:.94em;line-height:1.25;transition:background .3s}.hnest .hp.yes{background:#d8f0c0}" +
    ".hnest .hp i{display:block;font-style:normal;width:100%}.hnest .hp i+i{border-top:2px dotted #c4a77c;margin-top:5px;padding-top:4px}.hnest .hp em{font-style:normal;color:#7a5a40}" +
    ".hnest .hp:first-child{margin-top:0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -3px 0 #e6d2a8}.hnest .hb{display:inline-block}.adv button.hnest:focus-visible{outline-offset:-1px}" +
    ".hnest.bad .hs,.hnest.bad .hp{background:#f6b4a4}" +
    ".adv-l.hword{touch-action:none;cursor:grab;animation:advpop .28s backwards;transition:opacity .13s}.adv-l.hword.gone{opacity:0;pointer-events:none}.adv .adv-l.hcluck{min-width:0;min-height:0;margin:0;padding:3px 8px 5px;background:#fffdf6;font:700 16px/1.1 \"Silkscreen\",\"Comic Relief\",sans-serif;pointer-events:none;animation:advpop .2s backwards;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419}" +
    "@media (prefers-reduced-motion:reduce){.hnest .hs,.hnest .hp,.adv-l.hword{transition:none}.adv-l.hword,.adv .adv-l.hcluck{animation:none}}");

  /* ---------- little helpers ---------- */
  function mute(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
  function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !mute()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
  function Z(t, d, v, f){ if (root.ArcadeFX && !mute()) root.ArcadeFX.noise(t, d, v, f); }
  var song = {
    cluck: function(){ [[430, 0, .06, 340], [450, .13, .06, 350], [470, .25, .07, 640], [640, .32, .17, 470]].forEach(function(q){ T(q[0], q[1], q[2], "triangle", .24, q[3]); T(q[0] * 2, q[1], q[2] * .8, "sine", .06, q[3] * 2); }); },
    buk: function(){ T(420, 0, .06, "triangle", .2, 330); T(840, 0, .04, "sine", .04, 640); },
    roll: function(){ for (var i = 0; i < 5; i++){ Z(i * .09, .06, .16 - i * .012, 700 + i * 60); T(150 + i * 9, i * .09, .05, "triangle", .1, 130); } },
    straw: function(){ Z(0, .16, .26, 4200); Z(.05, .14, .16, 2600); T(300, .02, .1, "triangle", .2, 200); },
    feet: function(d){ for (var i = 0; i < d / .09; i++) Z(i * .09, .035, .13, 1500 + (i % 2) * 500); snd.peep(); },
    board: function(){ T(210, 0, .09, "triangle", .3, 120); Z(0, .06, .3, 1400); T(330, .14, .1, "triangle", .28, 210); Z(.14, .05, .22, 1900); }
  };
  /* something that takes d seconds: fn gets 0..1. With reduced motion it is done at once */
  function tw(d, fn, end){ if (S.rm || !(d > 0)){ if (fn) fn(1); if (end) end(); return; } TW.push({t: S.t, d: d, fn: fn, end: end}); }
  function run(){ TW.slice().forEach(function(q){ if (TW.indexOf(q) < 0) return; var k = clamp((S.t - q.t) / q.d, 0, 1); if (q.fn) q.fn(k); if (k >= 1){ TW.splice(TW.indexOf(q), 1); if (q.end) q.end(); } }); }
  function soft(k){ return k < .5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2; }
  function fits(it, b){ return it.b === b || (it.also || []).indexOf(b) > -1; }
  function plain(h){ var d = document.createElement("div"); d.innerHTML = h; [].forEach.call(d.querySelectorAll("rt"), function(r){ r.remove(); }); return d.textContent; }
  function shell(){ looks = (looks + 1 + Math.floor(Math.random() * 2)) % SHELL.length; return looks; }

  /* ---------- the words on the nests ---------- */
  function sign(q){ return q.back ? '<span class="hs back" aria-hidden="true">?</span>' : '<span class="hs">' + H.word(ex.buckets[q.b]).replace(/\([^()<>]+\)/g, '<span class="hb">$&</span>') + "</span>"; }   /* a bracket stays together where it can */
  function paper(q, k){ var L = q.in.slice(-k).reverse(); return '<span class="hp">' + (L.length ? L.map(function(it){ return "<i>" + H.word(it.t) + "</i>"; }).join("") : "<em>No eggs yet</em>") + "</span>"; }
  /* as many of its eggs as there is room for, the newest first */
  function fill(q, yes){ var k = Math.max(1, q.in.length), el = q.l.el; el.style.width = V.lw + "px"; do { el.innerHTML = V.slim ? q.back ? paper(q, k) : sign(q) : sign(q) + paper(q, k); var p = el.lastChild; } while (p.className === "hp" && p.offsetHeight > V.nMax + 1 && --k > 0); if (!q.back) el.firstChild.style.minHeight = V.sMin + "px"; if (yes) p.classList.add("yes"); return p; }
  /* all papers are as tall as the tallest one, so that the boards hang in one line */
  function papers(yes){ var L = N.map(function(q){ return fill(q, q === yes); }), m = Math.max.apply(null, L.map(function(p){ return p.offsetHeight; })); L.forEach(function(p){ p.style.minHeight = m + "px"; }); N.forEach(function(q){ q.l.fit(); name(q); }); if (yes) tw(.9, null, function(){ var p = yes.l && yes.l.el.lastChild; if (p) p.classList.remove("yes"); }); }
  function name(q){ var s = V.slots[q.s], w = s ? (V.cols > 1 ? [["Left", "Right"], ["Left", "Middle", "Right"]][V.cols - 2] || [] : [])[s.c] || "" : "", r = V.rows > 1 ? (s.r ? "bottom" : "top") : "", p = V.rows > 1 && s.one ? "Bottom" : r ? r.charAt(0).toUpperCase() + r.slice(1) + " " + w.toLowerCase() : w;
    q.l.el.setAttribute("aria-label", p + " nest. " + (q.back ? "The sign is turned around." : "Sign: " + plain(md(ex.buckets[q.b])) + ".") + " " + (q.in.length ? "In it: " + q.in.map(function(i){ return plain(H.word(i.t)); }).join("; ") : "No eggs yet.")); }
  /* the keyboard goes from left to right, also after the nests have moved. The one with the focus stays where it is in the page, the others are put around it */
  function order(){ var L = N.slice().sort(function(a, b){ return a.s - b.s; }).map(function(q){ return q.l.el; }), f = L.indexOf(document.activeElement); if (!L.length) return; if (f < 0){ L.forEach(function(e){ e.parentNode.appendChild(e); }); return; } var F = L[f]; L.forEach(function(e, i){ if (i < f) F.parentNode.insertBefore(e, F); }); L.slice(f + 1).forEach(function(e){ F.parentNode.appendChild(e); }); }

  /* ---------- the plan: (window), boards with papers, nests, Henrietta's part of the floor, the chick with the egg, its word ---------- */
  var DH = 70;   /* the window, the picture and the shelf */
  /* how much of the stage a text covers, in art pixels */
  function covers(L){ var w = S.g.canvas.closest(".adv"), b = w.querySelector(".adv-bub"), c = b.cloneNode(true), m = 0; c.removeAttribute("aria-live"); c.className = "adv-bub"; c.style.cssText = "position:absolute;left:0;right:0;bottom:0;visibility:hidden"; w.querySelector(".adv-wrap").appendChild(c); L.forEach(function(h){ c.querySelector("p").innerHTML = h; m = Math.max(m, c.offsetHeight); }); c.remove(); return Math.max(0, m - w.querySelector(".adv-say").offsetHeight) / S.z + 10; }   /* 10: the board with her name, and a little air */
  function lay(){ var W = S.W; V.row0 = null; if (B.phase === "hello" || !ex){ hello(); return; }
    var cols = V.cols = nb === 2 ? 2 : nb === 3 && W >= 255 ? 3 : 2, rows = V.rows = Math.ceil(nb / cols), z = S.z, cw = Math.min(Math.floor((W - 4 - (cols - 1) * 3) / cols), 130), longT = H.longest(ex.items.map(function(i){ return i.t; })), probe = N[0].l.el, tries = [[1, 0], [0, 0], [1, 1], [0, 1], [0, 1, 1], [3, 1, 1], [2, 1, 1], [2, 1, 1, 1]], one, need, fl, sg, no, wh, t;
    if (longT > 58 || H.longest(ex.buckets) > 34 || W < 170) tries = tries.slice(2);
    for (t = 0; t < tries.length; t++){ both = tries[t][0] === 1; S.small(!!tries[t][1]); V.up = tries[t][2] ? 26 : 30; V.mum = tries[t][0] > 1; V.slim = false; probe.classList.remove("shake");
      /* the boards: one width for all */
      V.lw = 0; V.sMin = 0; V.nMax = 1e4; var all = ex.buckets.map(function(b, i){ return {b: i, in: []}; }), natural = 0; probe.style.width = "max-content"; probe.style.maxWidth = cw * z + "px";
      all.forEach(function(q){ probe.innerHTML = sign(q); natural = Math.max(natural, probe.offsetWidth); }); ex.items.forEach(function(it){ probe.innerHTML = paper({in: [it]}, 1); natural = Math.max(natural, probe.offsetWidth); });
      V.lw = clamp(natural + 1, Math.min(cw * z, 62 * z), cw * z); probe.style.width = V.lw + "px"; sg = no = wh = 0;
      all.forEach(function(q){ probe.innerHTML = sign(q); sg = Math.max(sg, probe.firstChild.offsetHeight); }); ex.items.forEach(function(it){ probe.innerHTML = paper({in: [it]}, 1); no = Math.max(no, probe.firstChild.offsetHeight); });
      var q = S.lab("", "hword"); ex.items.forEach(function(it){ q.el.innerHTML = H.word(it.t); q.fit(W - 12); wh = Math.max(wh, q.ah()); }); q.off(); wh = Math.ceil(wh) + 2;
      V.sMin = sg; one = no; if (tries[t][3]){ sg = Math.max(sg, no) + 6; no = 0; } else sg += 9; sg /= z; V.slim = !!tries[t][3];   /* slim: only what the player needs, the sign or (when it is turned) the paper */ fl = S.H - (tries[t][0] === 2 ? covers([asks]) : covers([asks].concat(ex.items.map(function(it){ return yay(it) + moved(); }), ex.items.map(function(it){ return oops(it)[0] + (oops(it)[1] ? "<br>" + oops(it)[1] : ""); }))));
      need = 5 + rows * (sg + no / z + V.up + 3) + (rows - 1) * 5 + (V.up > 26 ? 25 : 22) + wh + 5; V.over = Math.round(need - fl); V.t = t; if (need <= fl) break; }
    var free = Math.max(0, fl - need), lane = Math.min(free, 24), top = 5, more; if (rows > 1 && free - lane < 13 * rows && free >= 13 * rows) lane = free - 13 * rows; free -= lane; if (free >= DH + 4){ top += DH; free -= DH; } more = Math.min(free / rows, no / z * .8 + 8); if (more < 11 || V.slim) more = 0; free -= more * rows; V.nMax = one + more * z; V.one = one; lane += Math.min(free * .5, 26); top += free * .6;
    V.fl = fl; V.row = Math.round(fl - 5 - wh - 5); V.wtop = V.row + 6; var last = V.row - (V.up > 26 ? 25 : 22) - lane, h = sg + no / z + more + V.up + 8; last = Math.max(last, Math.round(5 + rows * h - 5)); V.lane = lane; V.last = last;
    V.slots = []; for (var i = 0; i < nb; i++){ var r = Math.floor(i / cols), inRow = Math.min(cols, nb - r * cols), c = i % cols, step = cols === 2 ? Math.min((W - 2) / 2, V.lw / z + 12) : Math.min((W - 2) / cols, V.lw / z + 9); V.slots.push({x: Math.round(W / 2 + (c - (inRow - 1) / 2) * step), y: Math.round(last - (rows - 1 - r) * h), r: r, c: c, one: inRow === 1}); }
    aim({pan: top > DH ? 0 : -DH - 3, F: V.slots[0].y - 12, b: top > 17 ? 0 : -15});
    V.fin = null; papers(); if (cur) word(cur); order(); N.forEach(function(q){ if (!q.go){ q.x = V.slots[q.s].x; q.y = V.slots[q.s].y; } }); places(true); if (V.W !== W || V.H !== S.H){ if (V.W && hen.x){ hen.x = hen.tx; hen.y = hen.ty; me.x = me.tx; me.y = me.ty; } V.W = W; V.H = S.H; } }
  function hello(){ var W = S.W, fl = S.floor(), x = clamp((fl - 158) * .5, 0, 60); V.slots = [.17, .5, .83].map(function(k, i){ return {x: Math.round(W * k), y: Math.round(DH + 33 + x), r: 0, c: i}; }); V.fl = fl; V.row = Math.round(fl - 11); V.bale = Math.round(Math.min(DH + 70 + x * 1.3, V.row - 3)); aim({pan: 0, F: DH + 20 + Math.round(x), b: 0});
    if (!N.length) N = [0, 1, 2].map(function(i){ return body(i); }); N.forEach(function(q){ if (!q.go){ q.x = V.slots[q.s].x; q.y = V.slots[q.s].y; } }); places(true); }
  function body(s){ return {s: s, x: -40, y: 90, lift: 0, in: [], eggs: [], sh: -9, go: false, z: 0}; }
  /* the wall and the floor move gently to the next picture */
  function aim(o){ if (!cam || S.rm || cam.W !== S.W || cam.H !== S.H){ cam = {pan: o.pan, F: o.F, b: o.b}; } cam.W = S.W; cam.H = S.H; cam.tp = o.pan; cam.tF = o.F; cam.tb = o.b; }
  /* where everybody stands. When a tall text covers the floor, they come up */
  function places(now){ var W = S.W, y, h = B.phase === "hello", p = B.phase === "play"; if (h){ me.tx = Math.round(W / 2 - 42); me.ty = V.row; hen.tx = W / 2; hen.ty = V.bale - 12; }
    else { if (!p) V.now = S.floor(); y = p ? V.row : Math.min(V.row + 12, V.now - 11); me.ty = y; me.tx = Math.round(p ? W * .5 - 25 : W * .5 - 16); if (!p){ hen.tx = Math.round(W * .5 + 16); hen.ty = y; } else if (now || hen.ty > V.row){ hen.ty = Math.round(V.lane > 21 ? V.last + 22 + (V.lane - 22) * .4 : V.row); hen.tx = Math.round(W * .8); } }
    V.bx = Math.max(16, Math.round(W * .5 - 62)); if (now && (S.rm || !me.x)){ me.x = me.tx; me.y = me.ty; hen.x = hen.tx; hen.y = hen.ty; } }

  /* the round is over: now there is room for (nearly) everything that was sorted. The nests move to where the text below leaves them in view */
  function finale(){ if (!ex || !N.length || !N[0].l) return; var z = S.z, rows = V.rows, y = Math.min(V.row + 12, S.floor() - 11), bot = y - 23, m, top = 5, fix, total, last, h; V.slim = false; fix = rows * ((V.sMin + 9) / z + V.up + 3) + (rows - 1) * 5;
    function tall(max){ V.nMax = max; papers(); return N[0].l.el.lastChild.offsetHeight / z; } function room(t){ return (bot - t - fix) / rows; }
    m = tall(1e4); if (cam.tp === 0 && m <= room(DH + 5)) top = DH + 5; else if (m > room(5)) m = tall(Math.max(V.one, Math.floor(room(5) * z)));
    total = fix + rows * m; last = Math.round(Math.max(Math.min(V.last, bot), top + total)); h = total / rows + 5 * (rows > 1 ? 1 / rows : 0); V.slots.forEach(function(s){ s.y = Math.round(last - (rows - 1 - s.r) * h); });
    aim({pan: top > DH ? 0 : -DH - 3, F: V.slots[0].y - 12, b: last - total > 17 ? 0 : -15}); N.forEach(function(q){ var y0 = q.y, x0 = q.x; q.go = true; tw(.35, function(k){ var s = V.slots[q.s]; q.x = x0 + (s.x - x0) * soft(k); q.y = y0 + (s.y - y0) * soft(k); }, function(){ q.go = false; }); }); }

  /* ---------- a round ---------- */
  G.start = function(x, round, again){ ex = x; nb = ex.buckets.length; TW = []; out = []; drag = null; n = 0; turned = round === 2; pend = 0; cur = null; me.sad = me.joy = -9;
    var L = H.some(ex.items, 6), given = []; if (round === 2) ex.buckets.forEach(function(b, i){ for (var k = 0; k < L.length; k++) if (L[k].b === i){ given[i] = L.splice(k, 1)[0]; break; } });
    /* round 2 needs an egg in every nest before the signs turn: that takes at most one egg more than there are nests */
    if (round === 1) for (var t = 0; t < 60 && !early(L); t++) L = H.shuffle(L);
    queue = L; total = L.length; var S0 = H.shuffle(ex.buckets.map(function(b, i){ return i; })), old = N;
    N = ex.buckets.map(function(b, i){ var q = old[i] || body(0); q.eggs = []; q.in = []; q.b = i; q.s = S0[i]; q.back = turned; q.go = true; q.lift = 0; if (!old[i]){ q.x = i % 2 ? S.W + 40 : -40; q.y = 100; } if (given[i]){ q.in.push(given[i]); q.eggs.push({look: shell(), ox: 0}); } return q; });
    old.slice(nb).forEach(function(q){ q.l = null; q.eggs = []; out.push(q); var x0 = q.x; q.lift = 7; tw(.7, function(k){ q.x = x0 + (x0 < S.W / 2 ? -1 : 1) * k * S.W * .8; }, function(){ out.splice(out.indexOf(q), 1); }); });
    N.forEach(function(q){ q.l = S.lab("", "hnest", function(){ tap(q); }); q.l.el.setAttribute("data-free", ""); });
    asks = "<b>" + md(ex.q) + "</b>"; tip = round === 0 ? "Tap the nest for this egg." : round === 1 ? "Which nest is it for?" : "Look at what is already in the nests."; asks += "<br>" + tip; S.ask(asks);
    S.busy = true; pend = 2; lay(); song.feet(.6); N.forEach(function(q){ var x0 = q.x, y0 = q.y; tw(.6, function(k){ var s = V.slots[q.s]; q.x = x0 + (s.x - x0) * soft(k); q.y = y0 + (s.y - y0) * soft(k); q.lift = up(k); }, function(){ q.go = false; q.lift = 0; q.l.el.removeAttribute("data-free"); if (q === N[0]) free(); }); }); fresh(.35); };
  function early(L){ var m = {}, k = 0; L.slice(0, nb + 1).forEach(function(i){ if (!m[i.b]){ m[i.b] = 1; k++; } }); return k === nb; }
  function up(k){ return Math.round(clamp(Math.min(k / .14, (1 - k) / .14), 0, 1) * 12); }
  function free(){ if (--pend <= 0){ pend = 0; S.busy = false; } }
  /* the chick takes the next egg out of the basket */
  function fresh(wait){ tw(wait, null, function(){ cur = {it: queue.shift(), look: shell(), x: V.bx, y: V.row - 8, a: 0, t: S.t}; word(cur); snd.hop(); var x0 = cur.x, x1 = Math.round(S.W / 2); tw(.36, function(k){ cur.x = x0 + (x1 - x0) * k; cur.y = V.row - 8 * (1 - k) - Math.sin(k * PI) * 20; cur.a = k * PI * 2; }, function(){ cur.a = 0; cur.home = true; free(); }); }); }
  function word(c){ if (!c.l){ c.l = S.lab(H.word(c.it.t), "hword"); hold(c.l.el); } snug(c.l, S.W - 12); if (c.home){ c.x = Math.round(S.W / 2); c.y = V.row; } tie(c); }
  /* the word hangs under its egg, also while the egg is dragged */
  function tie(c){ var h = c.home, w = c.l.aw() / 2 + 2, y = h ? c.y + V.wtop - V.row : V.wtop; c.l.at(h ? clamp(c.x, w, S.W - w) : S.W / 2, y + c.l.ah() / 2 + 1.5); }
  /* two lines of text leave empty paper at both sides: as narrow as the lines allow */
  function snug(l, max){ l.fit(max); var h = l.h, lo = Math.max(60, l.w * .5), hi = l.w; if (h < 50) return; while (hi - lo > 5){ var m = (lo + hi) / 2; l.el.style.maxWidth = m + "px"; if (l.el.offsetHeight > h || l.el.scrollWidth > l.el.offsetWidth) lo = m; else hi = m; } l.fit(Math.ceil(hi + 1) / S.z + .01); }
  /* what she says about an egg. With enough room, the question comes with it */
  function yay(it){ var w = it.why ? md(it.why) : "Yes!", t = both || H.len(it.t) + H.len(it.why || "") > 100 ? "" : "<b>" + md(it.t) + "</b><br>"; return t + w + (both ? "<br><b>" + md(ex.q) + "</b>" : ""); }
  /* nobody sees them move with reduced motion, so she says it */
  function moved(){ return S.rm && !V.mum ? "<br>“Cluck! My nests have changed places.”" : ""; }
  function oops(it){ return ["That’s not the right nest. " + md(it.why || ""), both ? "<b>" + md(ex.q) + "</b>" : ""]; }

  /* ---------- the push ---------- */
  function tap(q, from){ if (!cur || !cur.home || S.busy || B.phase !== "play") return; S.busy = true; cur.home = false; me.push = S.t; if (cur.l){ cur.l.cls("hword gone"); cur.l.el.style.zIndex = ""; } var c = cur, x0 = c.x, y0 = c.y, a0 = c.a, s = V.slots[q.s], x1 = q.x, y1 = q.y + 7, side = x1 < x0 - 4 ? -1 : x1 > x0 + 4 ? 1 : (Math.random() < .5 ? -1 : 1), cx = (x0 + x1) / 2 + side * 20, cy = (y0 + y1) / 2 + 6, turns = Math.max(1, Math.round((Math.abs(x1 - x0) + Math.abs(y1 - y0)) / 48)) * 2 * PI * side;
    if (V.rows > 1 && s.r === 0){ cx = side < 0 ? 4 : S.W - 4; cy = y0 - 20; }
    song.roll(); c.path = function(k){ var u = 1 - k; c.x = u * u * x0 + 2 * u * k * cx + k * k * x1; c.y = u * u * y0 + 2 * u * k * cy + k * k * y1; c.a = turns * k; };
    c.a = a0; tw(from ? .22 : .5, function(k){ c.path(1 - Math.pow(1 - k, 1.7)); }, function(){ if (fits(c.it, q.b)) home(q, c); else back(q, c); }); }
  function home(q, c){ var x0 = c.x, y0 = c.y, i = q.in.length; c.nest = q; tw(.2, function(k){ c.x = x0 + (q.x - x0) * k; c.y = y0 + (q.y - 8 - y0) * k - Math.sin(k * PI) * 26; c.a = k * PI * 2; c.deep = k > .5; }, function(){ q.in.push(c.it); q.eggs.push({look: c.look, ox: 0, t: S.t}); cur = null; if (c.l) c.l.off(); n++; q.bump = S.t; song.straw(); snd.good(n - 1); S.burst(q.x, q.y - 16, ["#f7e08c", "#d9a640", "#fff3c4"], 12); me.joy = S.t; B.face("happy", 1.1); hen.glad = S.t + 1; papers(q); last(c.it, i); }); }
  function last(it){ if (n === total){ S.say(yay(it), "yay"); if (turned) tw(.25, null, function(){ flip(false, over); }); else tw(.4, null, over); return; }
    var go = B.round === 0 ? n % 2 === 0 : turned, turn = B.round === 1 && !turned && N.every(function(q){ return q.in.length; }), say = "";
    if (turn){ say = "<b>“Cluck! Now I turn the signs around.”</b>"; tip = "Look at what is already in the nests."; S.q = "<b>" + md(ex.q) + "</b><br>" + tip; }
    S.say(turn ? (H.len(it.why || "") ? md(it.why) + "<br>" : "") + say : yay(it) + (go ? moved() : ""), "yay"); if (n === 1 && B.round === 0) S.q = "<b>" + md(ex.q) + "</b>";
    pend = 2; fresh(.25); if (turn) tw(.2, null, function(){ turned = true; call(); flip(true, function(){ wander(free, .62); }); }); else if (go) tw(.2, null, function(){ call(); wander(free); }); else free();
    function over(){ out = []; me.joy = S.t; B.clear(yayEnd(it)); places(); confetti(); } }
  function yayEnd(it){ return it.why ? md(it.why) : "Yes!"; }
  function confetti(){ N.forEach(function(q, i){ q.dance = S.t + i * .15; S.burst(q.x, q.y - 16, ["#ffd65c", "#fffcf0", "#f6968c"], 9); }); }
  /* wrong: the nest gives it a bump, and it rolls back to the chick */
  function back(q, c){ q.sh = S.t; q.l.cls("hnest bad"); q.l.shake(); song.cluck(); me.sad = S.t + 1.5; B.face("oops", 1.5); var o = oops(c.it), more = B.miss(o[0], o[1]);
    tw(.7, null, function(){ if (q.l) q.l.cls("hnest"); }); tw(.55, function(k){ var u = Math.pow(1 - k, 1.5); c.path(u); c.y -= Math.abs(Math.sin(Math.min(1, k * 1.6) * PI)) * 9 * (1 - k); }, function(){ c.a = 0; c.x = Math.round(S.W / 2); c.y = V.row; c.home = true; if (more){ S.busy = false; tie(c); c.l.cls("hword bad"); tw(.6, null, function(){ if (cur === c && c.home) c.l.cls("hword"); }); } });
    if (!more){ if (c.l) c.l.off(); c.l = null; c.home = false; places(); } }

  /* ---------- her tricks ---------- */
  function call(){ song.cluck(); hen.glad = S.t + 1.2; hen.hop = S.t; if (S.rm) return; var l = S.lab("Cluck!", "hcluck"), x = clamp(hen.x, l.aw() / 2 + 3, S.W - l.aw() / 2 - 3); l.el.setAttribute("data-free", ""); l.el.setAttribute("aria-hidden", "true"); l.at(x, hen.y - 34); tw(1, null, function(){ l.off(); }); }
  /* two nests change places in an arc: one in front, one behind. Now and then twice, so that "it is always the other one" does not help */
  function wander(end, d){ var i, L = H.shuffle(N), twice = Math.random() < (nb === 2 ? .4 : .3) && !d;
    if (twice) swap(L[0], L[1], .46, function(){ var M = nb === 2 ? L : H.shuffle(N); swap(M[0], M[1], .46, fin); }); else swap(L[0], L[1], d || .78, fin);
    function fin(){ order(); N.forEach(name); end(); } }
  function swap(a, b, d, end){ var s = a.s; a.s = b.s; b.s = s; song.feet(d); [a, b].forEach(function(q, i){ var x0 = q.x, y0 = q.y; q.go = true; if (q.l){ q.l.el.setAttribute("data-free", ""); q.l.el.style.zIndex = i ? 1 : 2; }
      tw(d, function(k){ var t = V.slots[q.s], e = soft(k), dx = t.x - x0, dy = t.y - y0, l = Math.sqrt(dx * dx + dy * dy) || 1, h = Math.sin(e * PI) * (i ? -9 : 13), sg = dx < 0 ? -1 : 1; q.x = x0 + dx * e - dy / l * h * sg; q.y = y0 + dy * e + Math.abs(dx) / l * h; q.lift = up(k); q.d = sg; }, function(){ q.go = false; q.lift = 0; q.x = V.slots[q.s].x; q.y = V.slots[q.s].y; dust(q.x, q.y); if (q.l){ q.l.el.removeAttribute("data-free"); q.l.el.style.zIndex = ""; } if (i && end) end(); }); }); }
  function dust(x, y){ S.burst(x, y - 1, ["#f7e3a8", "#d9b766"], 5); }
  function flip(to, end){ song.board(); function each(fn){ N.forEach(function(q){ if (q.l) fn(q.l.el.firstChild, q); }); } each(function(e){ e.classList.add("edge"); }); tw(.15, null, function(){ N.forEach(function(q){ q.back = to; }); papers(); each(function(e){ e.classList.add("edge"); void e.offsetWidth; e.classList.remove("edge"); }); tw(.15, null, end); }); }

  /* ---------- hands: tap the nest itself, or drag the egg (or its word) there ---------- */
  var c = S.g.canvas; c.style.touchAction = "none";
  function live(){ return B.phase === "play" && !S.busy && !S.titled && !S.over && cur && cur.home; }
  function pos(e){ var r = c.getBoundingClientRect(); return [(e.clientX - r.left) / S.z, (e.clientY - r.top) / S.z]; }
  function under(x, y){ var f = null; N.forEach(function(q){ if (!q.l) return; var w = Math.max(24, q.l.aw() / 2), t = q.y - V.up - q.l.ah(); if (Math.abs(x - q.x) <= w && y > t && y < q.y + 8) f = q; }); return f; }
  function down(e){ if (!live() || e.button) return; var p = pos(e); if (e.currentTarget === c && (Math.abs(p[0] - cur.x) > 14 || p[1] < cur.y - 24 || p[1] > cur.y + 7)) return; drag = {id: e.pointerId, x: p[0], y: p[1], el: e.currentTarget}; try { drag.el.setPointerCapture(e.pointerId); } catch(x){} }
  function move(e){ if (!drag || !live()) return; var p = pos(e); if (!drag.on && Math.abs(p[0] - drag.x) + Math.abs(p[1] - drag.y) > 7){ drag.on = true; S.again(); snd.pick(); if (cur.l) cur.l.el.style.zIndex = 5; } if (drag.on){ cur.x = clamp(p[0], 8, S.W - 8); cur.y = clamp(p[1] + 8, 18, S.H); } }
  function drop(e){ if (!drag) return; var d = drag; drag = null; if (!d.on) { if (d.el !== c && live()) hint(); return; } V.quiet = S.t; if (!live()) return; var p = pos(e), q = e.type === "pointerup" && under(p[0], p[1] + 4); if (q) return tap(q, true); var x0 = cur.x, y0 = cur.y, k0 = cur; S.busy = true; if (k0.l) k0.l.el.style.zIndex = ""; tw(.2, function(k){ k0.x = x0 + (S.W / 2 - x0) * soft(k); k0.y = y0 + (V.row - y0) * soft(k); }, function(){ snd.step(); S.busy = false; }); }
  function hold(el){ el.onpointerdown = down; el.onpointermove = move; el.onpointerup = el.onpointercancel = drop; }
  function hint(){ S.again(); snd.tap(); cur.hop = S.t; S.say("Tap the nest where this egg belongs. You can also drag it there."); }
  hold(c); H.stagetap(S, function(x, y){ if (S.t - (V.quiet == null ? -9 : V.quiet) < .15 || S.titled) return;
    if (Math.abs(x - hen.x) < 12 && y > hen.y - 20 && y < hen.y + 3 && S.t - hen.hop > .5){ hen.hop = S.t; hen.glad = S.t + .6; song.buk(); return; }
    if (!live()) return; S.again(); var q = under(x, y); if (q) tap(q); else if (Math.abs(x - cur.x) < 14 && Math.abs(y - cur.y + 9) < 16) hint(); });

  G.lay = lay; G.V = V;
  G.next = function(){ if (!live()) return null; var q = N.filter(function(q){ return q.b === cur.it.b; })[0]; return q.l.el; };
  G.wrong = function(){ if (!live()) return null; var q = N.filter(function(q){ return !fits(cur.it, q.b); })[0]; return q ? q.l.el : null; };

  /* ---------- the clock of the picture ---------- */
  G.step = function(dt){ H.amb(S, dt, "peep", 7); run(); var k = S.rm ? 1 : 1 - Math.pow(.002, dt); cam.pan += (cam.tp - cam.pan) * k; cam.F += (cam.tF - cam.F) * k; cam.b += (cam.tb - cam.b) * k; if (Math.abs(cam.tp - cam.pan) < .5) cam.pan = cam.tp; if (Math.abs(cam.tF - cam.F) < .5) cam.F = cam.tF;
    if (cur && cur.l && cur.home) tie(cur);
    if (B.phase === "hello" && !S.rm && !S.titled && (roam -= dt) < 0){ roam = 2.3; var L = H.shuffle(N); if (!N.some(function(q){ return q.go; })) swap(L[0], L[1], .95); }
    if (B.phase !== "play" && B.phase !== "hello"){ places(); if (V.fin !== V.now){ V.fin = V.now; finale(); } }
    /* she walks up and down in front of her nests */
    if (B.phase === "play" && V.lane > 21 && !S.rm && (strut -= dt) < 0 && hen.x === hen.tx){ strut = 2.2 + Math.random() * 2.5; hen.tx = Math.round(S.W * (hen.x < S.W / 2 ? .62 + Math.random() * .26 : .12 + Math.random() * .26)); }
    [hen, me].forEach(function(e){ var ox = e.x; e.mv = !S.go(e, dt, e === hen ? (B.phase === "play" && e.y === e.ty ? 24 : 80) : 85); if (Math.abs(e.x - ox) > .01) e.d = e.x > ox ? 1 : -1; });
    N.forEach(function(q){ var L = seat(q.eggs.length); q.eggs.forEach(function(e, i){ e.ox += (L[i][0] - e.ox) * (S.rm ? 1 : Math.min(1, dt * 14)); e.oy = L[i][1]; }); if (!q.l) return; var t = q.y - q.lift - V.up - q.l.ah(); if (q.go && t < 2) q.y += 2 - t;   /* never over the edge of the screen */ q.l.at(q.x, q.y - q.lift - V.up - q.l.ah() / 2); }); };
  /* the places of the eggs in a nest, the back row first */
  function seat(k){ return [[], [[0, 0]], [[-7, 0], [7, 0]], [[0, -4], [-8, 0], [8, 0]], [[-7, -4], [7, -4], [-12, 0], [0, 0]], [[-7, -4], [7, -4], [-13, 0], [0, 0], [13, 0]]][Math.min(k, 5)].concat(k > 5 ? [[0, -5]] : []); }

  /* ---------- pictures ---------- */
  var pix = {};
  /* an egg that can lie at any angle, 16 steps */
  function egg(look, x, y, a){ var s = ((Math.round(a / PI * 8) % 16) + 16) % 16, key = look + "-" + s, im = pix[key], C = SHELL[look]; if (!im){ im = pix[key] = document.createElement("canvas"); im.width = im.height = 21; var q = im.getContext("2d"), co = Math.cos(s * PI / 8), si = Math.sin(s * PI / 8), i, j, SP = [[-3, 1], [2, -3], [3, 3], [-1, 5], [0, -5], [-4, -1]];
      function inn(i, j){ var X = i - 10, Y = j - 10, u = X * co + Y * si, v = -X * si + Y * co, d = v < 1 ? (1 - v) / 8.6 : (v - 1) / 6.6; return d < 1 && Math.abs(u) <= 6.3 * Math.sqrt(1 - d * d); }
      for (j = 0; j < 21; j++) for (i = 0; i < 21; i++){ var X = i - 10, Y = j - 10, col = null; if (inn(i, j)){ var m = X * .6 + Y * .8; col = m > 3.6 ? C[1] : m < -3.6 && m > -5.6 && Math.abs(X * .8 - Y * .6) < 2 ? C[2] : C[0]; } else if (inn(i - 1, j) || inn(i + 1, j) || inn(i, j - 1) || inn(i, j + 1)) col = K; if (col){ q.fillStyle = col; q.fillRect(i, j, 1, 1); } }
      q.fillStyle = C[3]; SP.forEach(function(p){ var X = Math.round(p[0] * co - p[1] * si) + 10, Y = Math.round(p[0] * si + p[1] * co) + 10; if (inn(X, Y)) q.fillRect(X, Y, 1, 1); }); }
    S.g.drawImage(im, Math.round(x) - 10, Math.round(y) - 18); }
  /* the nest: the back edge with the dark inside, and the straw bowl in front. 0 = its foot in the middle */
  function bowl(front){ return A.still(S, front ? "bowlF" : "bowlB", function(){ var x, y, cx = 27, cy = 27, h; function rim(x, s){ return Math.round(-13 + s * 4 * Math.sqrt(Math.max(0, 1 - x * x / 530))); } function low(x){ return Math.round(-13 + 13.4 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / 23.2, 2.7)), .55)); }
    for (x = -23; x <= 23; x++){ if (!front){ A.box(cx + x, cy + rim(x, -1) - 1, 1, 1, K); A.box(cx + x, cy + rim(x, -1), 1, rim(x, 1) - rim(x, -1) + 2, "#6b4522"); A.box(cx + x, cy + rim(x, -1), 1, 2, x % 5 ? "#c9973f" : "#e8bf5c"); continue; }
      var t = rim(x, 1), l = low(x) - 1; if (l < t) l = t; A.box(cx + x, cy + t - 1, 1, l - t + 3, K); }
    if (front) for (x = -22; x <= 22; x++){ t = rim(x, 1); l = Math.max(low(x) - 1, t); for (y = t; y <= l; y++){ h = A.hash(Math.floor((x + y * 1.5) / 5), y * 3 + 1); var f = (y - t) / 12; A.box(cx + x, cy + y, 1, 1, y === t ? (h < .3 ? "#fff0b0" : "#f7d878") : h < .24 ? "#b9822e" : h < .5 ? "#f2cc6a" : f > .72 ? "#c8923a" : "#dfad4a"); } }
    /* loose straw */
    (front ? [[-24, -11, -3, -2], [-20, -4, -4, 2], [24, -12, 3, -2], [20, -3, 4, 2], [-9, -9, -3, 4], [8, -9, 3, 4]] : [[-17, -16, -3, -3], [16, -16, 3, -3], [5, -17, 2, -3], [-6, -17, -1, -3]]).forEach(function(q, i){ for (var k = 0; k < 5; k++) A.box(cx + q[0] + q[2] * k / 4, cy + q[1] + q[3] * k / 4, 1, 1, i % 2 ? "#f7d878" : "#d9a640"); }); }, 55, 30); }
  function nest(q){ var hop = q.dance && !S.rm && S.t > q.dance && (B.phase === "between" || B.phase === "end") ? Math.abs(Math.sin((S.t - q.dance) * 6)) * 4 * Math.max(0, 1 - (S.t - q.dance) / 1.6) : 0, sh = S.t - q.sh < .4 && !S.rm ? Math.round(Math.sin((S.t - q.sh) * 45) * 2) : 0, x = Math.round(q.x) + sh, bob = q.lift > 6 ? Math.floor(S.t * 9) % 2 : 0, y = Math.round(q.y - q.lift - hop) + bob, g = S.g, sq = q.bump && S.t - q.bump < .16 && !S.rm ? 1 : 0;
    H.CP.shadow(x, Math.round(q.y), 22, 3); A.use(g);
    if (q.lift || hop > 1) [-11, 11].forEach(function(d, i){ S.critter("baby" + (N.indexOf(q) * 2 + i & 3), q.lift ? "move" : "happy", x + d, Math.round(q.y), {flip: (q.d || 1) < 0, fx: false, shadow: false, phase: i * .16}); }); A.use(g);
    /* the two posts of the board */
    if (q.l){ var t = Math.round(q.l.y + q.l.ah() / 2) - 2; [-13, 11].forEach(function(d){ A.box(x + d - 1, t, 5, y - 13 - t, K); A.box(x + d, t, 3, y - 13 - t, "#a87650"); A.box(x + d, t, 1, y - 13 - t, "#dcae7c"); }); }
    g.drawImage(bowl(false), x - 27, y - 27 + sq); q.eggs.forEach(function(e, i){ var j = e.t && !S.rm ? clamp((S.t - e.t) / .25, 0, 1) : 1; egg(e.look, x + e.ox, y - 7 + (e.oy || 0) + Math.sin(j * PI) * 2, (i % 2 ? 1 : -1) * .3 * (q.eggs.length > 1 ? 1 : 0)); }); if (cur && cur.nest === q && cur.deep) egg(cur.look, cur.x, cur.y, cur.a); g.drawImage(bowl(true), x - 27, y - 27 + sq); }

  /* the wall: warm upright boards. They look the same all the way down, so the floor can move */
  function wall(){ var W = S.W, x, i = 0; for (x = 0; x < W; x += 14, i++){ var h = A.hash(i, 3); A.box(x, 0, 14, S.H, h < .33 ? "#e6bd86" : h < .66 ? "#dfb47b" : "#ebc692"); A.box(x, 0, 1, S.H, "#f4d8ac"); A.box(x + 13, 0, 1, S.H, "#b98a56"); for (var k = 0; k < S.H / 34; k++){ var y = Math.floor(A.hash(i, k + 9) * 30) + k * 34, X = x + 3 + Math.floor(A.hash(i + 5, k) * 7); A.box(X, y, 1, 7 + k % 3 * 3, "#d0a068"); if (A.hash(i, k + 40) < .12){ A.box(X - 1, y + 4, 3, 3, "#b98a56"); A.box(X, y + 5, 1, 1, "#8c5c3e"); } } } }
  /* straw on the floor; y = 0 is the edge of the wall */
  function floor(){ var W = S.W, h = S.H, x, y; A.box(0, 0, W, h, "#e9cd88"); for (y = 0; y < h; y += 4) for (x = 0; x < W; x += 4){ var k = A.hash(x, y + 7); if (k < .3) A.box(x, y, 4, 4, "#e3c47a"); else if (k > .82) A.box(x, y, 4, 4, "#efd89a"); }
    for (var i = 0; i < W * h / 130; i++){ var X = Math.floor(A.hash(i, 21) * W), Y = 7 + Math.floor(A.hash(i, 22) * (h - 8)), d = A.hash(i, 23), c = d < .35 ? "#c99f4e" : d < .7 ? "#f8e6ae" : "#d6b05e"; for (var j = 0; j < 5; j++) A.box(X + j, Y + (d * 10 % 1 < .5 ? Math.floor(j / 2) : -Math.floor(j / 2)), 1, 1, c); }
    for (x = 0; x < W; x += 3) A.box(x, 5, 2, 1 + Math.floor(A.hash(x, 2) * 3), "#f4dc98"); A.box(0, 0, W, 6, K); A.box(0, 1, W, 4, "#a5643c"); A.box(0, 1, W, 1, "#cf8a58"); }
  function gingham(x, y, w, h){ for (var j = 0; j < h; j += 2) for (var i = 0; i < w; i += 2) A.box(x + i, y + j, Math.min(2, w - i), Math.min(2, h - j), (i / 2 + j / 2) % 2 ? "#e8877a" : (i / 2) % 2 ? "#cf4f42" : "#fff3e4"); }
  function decor(){ var W = S.W, x = Math.round(W / 2), y = 18, i;
    /* the window to the yard, with curtains and flowers */
    A.ob(x - 22, y, 44, 38, "#8c5c3e"); A.box(x - 22, y, 44, 1, "#c08a5c"); A.box(x - 19, y + 3, 38, 32, K); A.box(x - 18, y + 4, 36, 30, "#a6daf3"); A.box(x - 18, y + 14, 36, 8, "#c4e8f8"); A.box(x - 8, y + 9, 11, 3, "#ffffff"); A.box(x - 5, y + 7, 6, 2, "#ffffff"); A.box(x + 6, y + 13, 8, 2, "#ffffff");
    for (i = 0; i < 36; i++){ var h = Math.round(6 + 3 * Math.sin(i / 7)); A.box(x - 18 + i, y + 34 - h, 1, h, "#8cc270"); h = Math.round(4 + 2 * Math.sin(i / 5 + 2)); A.box(x - 18 + i, y + 34 - h, 1, h, "#6fae5c"); }
    A.box(x - 1, y + 4, 2, 30, "#fff6e0"); A.box(x - 18, y + 18, 36, 2, "#fff6e0"); A.box(x + 1, y + 4, 1, 30, "#dcc59c"); A.box(x - 18, y + 20, 36, 1, "#dcc59c");
    [[-18, 1], [18, -1]].forEach(function(s){ for (var j = 0; j < 22; j++){ var w = Math.round(j < 15 ? 12 - j * .5 : 5 + (j - 15) * .5); var X = s[1] > 0 ? x + s[0] : x + s[0] - w; A.box(X - 1 + (s[1] > 0 ? 1 : 0), y + 4 + j, w + 1, 1, K); } ging(s); });
    function ging(s){ for (var j = 0; j < 21; j++){ var w = Math.round(j < 15 ? 12 - j * .5 : 5 + (j - 15) * .5) - 1; for (var k = 0; k <= w; k++){ var a = Math.floor(k / 2) % 2, b = Math.floor(j / 2) % 2; A.box(s[1] > 0 ? x - 18 + k : x + 17 - k, y + 4 + j, 1, 1, j === 15 ? "#ffd65c" : a && b ? "#c8443a" : a || b ? "#ec8f82" : "#fff3e4"); } } }
    A.ob(x - 24, y + 38, 48, 3, "#c08a5c"); A.box(x - 24, y + 38, 48, 1, "#e6b888"); A.ob(x - 21, y - 2, 42, 5, "#cf4f42"); gingham(x - 21, y - 2, 42, 4); A.box(x - 21, y + 2, 42, 1, "#a83a34");
    [[-13, "#f6968c"], [7, "#ffd65c"]].forEach(function(p){ var X = x + p[0]; A.ob(X, y + 31, 6, 6, "#d9644a"); A.box(X, y + 31, 6, 2, "#f08a6c"); A.box(X + 1, y + 27, 1, 3, "#3f7a46"); A.box(X + 4, y + 26, 1, 4, "#3f7a46"); A.box(X, y + 25, 3, 3, p[1]); A.box(X + 3, y + 23, 3, 3, p[1]); A.box(X + 1, y + 26, 1, 1, "#fffcf0"); A.box(X + 4, y + 24, 1, 1, "#fffcf0"); });
    /* her own picture, in gold */
    var px = Math.round((x - 25) / 2), im = H.CR.pose("hen", "happy"); A.box(px, y - 3, 1, 5, K); A.ob(px - 15, y + 2, 31, 30, "#e0a030"); A.box(px - 15, y + 2, 31, 1, "#ffe08a"); A.box(px - 15, y + 2, 1, 30, "#ffe08a"); A.box(px - 15, y + 31, 31, 1, "#a8741c"); A.box(px + 15, y + 2, 1, 30, "#a8741c"); A.box(px - 12, y + 5, 25, 24, K); A.box(px - 11, y + 6, 23, 22, "#8fc4e8"); A.box(px - 11, y + 22, 23, 6, "#86b56c"); A.g().drawImage(im, px - Math.floor(im.width / 2) + 1, y + 28 - im.height); [[-14, 3], [14, 3], [-14, 30], [14, 30]].forEach(function(q){ A.box(px + q[0], y + q[1], 1, 1, "#fff6d0"); });
    /* a tidy shelf: three eggs in egg cups, all the same size, and jars */
    var sx = Math.round(W - (x - 25) / 2); [15, 33].forEach(function(d){ A.ob(sx - 16, y + d, 33, 3, "#c08a5c"); A.box(sx - 16, y + d, 33, 1, "#e6b888"); [-12, 11].forEach(function(q){ A.ob(sx + q, y + d + 4, 2, 2, "#8c5c3e"); }); });
    [-11, 0, 11].forEach(function(d, i){ P.egg(sx + d, y + 9); A.box(sx + d - 3, y + 9, 7, 5, K); A.box(sx + d - 2, y + 10, 5, 2, ["#5b93c6", "#d9644a", "#5e9e58"][i]); A.box(sx + d - 1, y + 12, 3, 2, ["#40739f", "#b84a34", "#3f7a46"][i]); });
    [[-10, "#f0d070"], [0, "#e8843a"], [10, "#a9d18e"]].forEach(function(q){ A.ob(sx + q[0] - 3, y + 23, 7, 9, "#f4fbff"); A.box(sx + q[0] - 3, y + 26, 7, 6, q[1]); A.box(sx + q[0] - 3, y + 26, 1, 6, "#ffffff"); A.ob(sx + q[0] - 2, y + 21, 5, 1, "#8a8f9e"); }); }
  /* a string of little flags under the roof, where there is room for it */
  function flags(){ var W = S.W, n = Math.max(6, Math.round(W / 24)), w = W / n, i, j; for (i = 0; i < W; i++){ var y = 1 + Math.round(Math.sin(i / W * PI * 2 % PI) * 3); A.box(i, y, 1, 1, K); } for (i = 0; i < n; i++){ var x = Math.round(w * (i + .5)), y0 = 1 + Math.round(Math.sin(x / W * PI * 2 % PI) * 3), c = [["#cf4f42", "#e8786a"], ["#fff3e4", "#ffffff"], ["#e0a030", "#ffd65c"], ["#5b93c6", "#86b9e0"]][i % 4]; for (j = 0; j < 7; j++) A.box(x - 5 + j * .7, y0 + 1 + j, Math.max(1, 11 - j * 1.4), 1, K); A.box(x, y0 + 8, 1, 1, K); for (j = 0; j < 6; j++) A.box(x - 4 + j * .7, y0 + 1 + j, Math.max(1, 9 - j * 1.4), 1, j ? c[0] : c[1]); } }
  /* sunshine from the window, with dust in it */
  function sun(F){ var g = S.g, x = S.W / 2, y0 = cam.pan + DH - 9, y1 = F + 46, y, i; [[.13, 0], [.1, 5]].forEach(function(l){ g.globalAlpha = l[0]; g.fillStyle = "#fff6c4"; for (y = Math.max(0, Math.round(y0)); y < y1; y++){ var k = (y - y0) / (y1 - y0); g.fillRect(Math.round(x - 17 + k * 34 + l[1] * (1 + k)), y, Math.round(34 + k * 26 - l[1] * 2 * (1 + k)), 1); } });
    for (i = 0; i < 9; i++){ y = y0 + ((A.hash(i, 5) * (y1 - y0) + (S.rm ? 0 : S.t * (2 + i % 3))) % (y1 - y0)); if (y < 0) continue; g.globalAlpha = S.rm ? .6 : .35 + .35 * Math.sin(S.t * 1.3 + i * 2); A.box(x - 10 + (y - y0) / (y1 - y0) * 34 + A.hash(i, 8) * 30 + (S.rm ? 0 : Math.sin(S.t * .6 + i) * 4), y, 1, 1, "#fffbe0"); } g.globalAlpha = 1; }
  function basket(x, y, k){ H.CP.shadow(x, y, 15, 2); A.use(S.g); if (V.lane < 8 && B.phase !== "hello") k = Math.min(k, 2);   /* little room: no pile */ var L = [[], [[0, 0]], [[-6, 0], [6, 0]], [[0, -4], [-6, 0], [6, 0]], [[-5, -4], [5, -4], [-6, 0], [6, 0]], [[0, -7], [-6, -4], [6, -4], [-5, 0], [5, 0]]][clamp(k, 0, 5)]; L.forEach(function(q, i){ egg((i * 2 + 1) % 5, x + q[0], y - 6 + q[1], i % 2 ? .35 : -.35); }); A.ob(x - 12, y - 11, 25, 11, "#a86f3a"); for (var r = 0; r < 4; r++) for (var i = 0; i < 5; i++){ var X = x - 12 + i * 5, up = (r + i) % 2; A.box(X, y - 11 + r * 3, 5, 2, up ? "#d9a05e" : "#bd8145"); A.box(X, y - 11 + r * 3, 5, 1, up ? "#ecc084" : "#c98f52"); } A.box(x - 12, y, 25, 1, K); A.ob(x - 13, y - 15, 27, 4, "#cf4f42"); for (i = 0; i < 27; i++) for (r = 0; r < 4; r++){ var a = (i >> 1) % 2, c = r >> 1; A.box(x - 13 + i, y - 15 + r, 1, 1, a && c ? "#c8443a" : a || c ? "#ec8f82" : "#fff3e4"); } }

  G.draw = function(g){ var F = Math.round(cam.F), W = S.W, Q = [], c = cur, i, h = B.phase === "hello"; g.drawImage(A.still(S, "hwall", wall), 0, 0); if (cam.pan > -DH) g.drawImage(A.still(S, "hdecor", decor, W, DH + 2), 0, Math.round(cam.pan));
    if (cam.b > -14) g.drawImage(A.still(S, "hflags", flags, W, 14), 0, Math.round(cam.b)); g.globalAlpha = .12; A.box(0, F - 5, W, 5, "#5a2f1a"); g.globalAlpha = 1; g.drawImage(A.still(S, "hfloor", floor), 0, F); sun(F); A.use(g);
    N.concat(out).forEach(function(q){ Q.push([q.y, function(){ nest(q); }]); });
    /* Henrietta */
    var hk = S.t - hen.hop, hy = S.rm || hk > .36 ? 0 : Math.round(Math.sin(hk / .36 * PI) * 7), mood = B.mood(), glad = hen.glad > S.t; if (h) Q.push([V.bale - .1, function(){ H.CP.shadow(Math.round(W / 2), V.bale + 1, 14, 3); A.use(g); A.hay(Math.round(W / 2) - 10, V.bale - 12); }]);
    var onBale = Math.abs(hen.x - W / 2) < 9 && h; Q.push([h ? V.bale : hen.y, function(){ S.critter("hen", mood !== "rest" ? mood : glad || !h && B.phase !== "play" ? "happy" : hen.mv ? "move" : "rest", hen.x, hen.y - hy, {way: hy > 0 ? "" : "hen", flip: hen.d < 0, shadow: onBale || hy > 0 ? false : undefined, fx: mood !== "rest"}); }]);
    /* the player, the basket and the egg */
    var p = B.phase === "play", set = p || h || V.now > V.row + 10, pk = S.t - me.push, px = me.x + (!S.rm && pk < .3 ? Math.sin(pk / .3 * PI) * 9 : 0), joy = S.t - me.joy < .8; if (set) Q.push([V.row - 1, function(){ basket(h ? Math.round(W / 2) + 42 : V.bx, V.row, h ? 5 : queue.length); }]); if (set && !h && V.lane > 21) Q.push([V.row - 1, function(){ H.CP.shadow(Math.round(W / 2) + 56, V.row, 13, 2); A.use(g); A.hay(Math.round(W / 2) + 46, V.row - 12); }]);
    Q.push([me.y, function(){ S.chick(!p && !h && B.phase !== "lost" ? "cheer" : me.sad > S.t || B.phase === "lost" ? "sad" : joy ? "cheer" : me.mv ? "walk" : pk < .5 ? "happy" : "rest", px, Math.round(me.y)); }]);
    if (c && !c.deep && (p || B.phase === "lost" && !c.home)) Q.push([drag && drag.on ? 1e3 : c.nest ? 999 : c.y + .5, function(){ var j = c.hop ? S.t - c.hop : 1, u = S.rm || j > .3 ? 0 : Math.sin(j / .3 * PI) * 6; if (p) { if (!c.nest) H.CP.shadow(Math.round(c.x), Math.round(Math.max(c.y, drag && drag.on ? 0 : c.home ? V.row : c.y)), 6, 2); A.use(g); egg(c.look, c.x, c.y - u, c.a + (c.home && !S.rm && !(drag && drag.on) ? Math.sin(S.t * 2.2) * .22 : 0)); } }]);
    Q.sort(function(a, b){ return a[0] - b[0]; }).forEach(function(q){ A.use(g); q[1](); }); A.use(g);
    /* a little point on the word shows which egg it belongs to */
    if (c && c.l && p && !c.l.el.classList.contains("gone") && (S.rm || S.t - c.t > .14)){ var wx = Math.round(c.home ? c.x : W / 2), wy = Math.round(c.home ? c.y + 6 : V.wtop); for (i = 0; i < 5; i++) A.box(wx - i, wy - 4 + i, 2 * i + 1, 1, K); for (i = 0; i < 4; i++) A.box(wx - i, wy - 2 + i, 2 * i + 1, 1, "#fff6e0"); } };
  return G; }});
})(window);
