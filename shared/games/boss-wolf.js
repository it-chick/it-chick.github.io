/* The boss of How Modern IT Works (Dec 2026): Bramble the wolf in the small server room of a mountain hut, "The night shift".
   The power was out, and everything has to start again. Every right move lights up one machine: lamps, a hum, a warmer room.
   order: start the machines in the right order; the power runs from one to the next.   match: a cable with a tag; plug it into the machine that belongs to it.
   Round 1: a flashlight follows the last thing you did. Round 2: after half of it the power fails again: the finished steps are covered (order), or all the machines are dark and mixed again (match).
   Round 3: a machine from another job stands among them. It stays off. */
(function(root){
"use strict";
var K = "#3b2419", N0 = "#141833";
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  plug: function(){ N(0, .16, .12, 4200); T(420, 0, .14, "sine", .07, 640); },
  clunk: function(){ T(170, 0, .1, "triangle", .5, 90); N(0, .05, .36, 1500); },
  boot: function(n){ var m = Math.pow(2, Math.min(n, 6) / 12), i; for (i = 0; i < 4; i++) T([523, 659, 784, 1047][i] * m, .05 + i * .055, .12, "sine", .12); T(98, .05, .7, "sine", .16, 147); T(196, .1, .6, "triangle", .05, 294); },
  sad: function(){ T(311, 0, .16, "square", .05, 300); T(233, .19, .32, "square", .05, 215); },
  down: function(){ T(330, 0, .75, "sawtooth", .07, 45); T(220, 0, .8, "triangle", .24, 38); N(0, .06, .4, 1200); N(.08, .5, .1, 900); },
  howl: function(){ T(330, 0, .22, "sine", .13, 494); T(494, .2, .55, "sine", .15, 470); T(470, .74, .3, "sine", .1, 330); },
  sip: function(){ N(.1, .18, .08, 5200); T(620, .34, .1, "sine", .07, 520); }
};
/* a machine's words inside a sentence of ours: in quotation marks, without the end mark */
function said(t){ t = String(t).replace(/\.(”?)$/, "$1"); return /^“[^“]*”$/.test(t) ? "**" + t + "**" : "**“" + t.replace(/“/g, "‘").replace(/”/g, "’") + "”**"; }
/* digits of the little displays */
var DG = ["####.##.##.####", ".#.##..#..#.###", "###..#####..###", "###..####..####", "#.##.####..#..#", "####..###..####", "####..####.####", "###..#..#..#..#", "####.#####.####", "####.####..####"];
function digit(A, d, x, y, c){ for (var j = 0, s = DG[d]; j < 15; j++) if (s[j] === "#") A.box(x + j % 3, y + (j / 3 | 0), 1, 1, c); }

/* ---------- a machine that isn't ours ----------
   For each exercise: things from other exercises of the unit that can't belong to it (read and chosen by hand, Dec 2026; the start of the text is enough). It has the same form as the others (a noun, a sentence, a command), so that the form gives nothing away. If nothing is listed, or a text has changed, round 3 has no such machine, and the power fails once more. */
var STRAY = {
  "t6u2-l1-x2": {"t6u2-l2-x6": "Copies fill the network", "t6u2-l4-x3": "The program checks what"},
  "t6u2-l2-x3": {"t6u2-l6-x3": "Remote desktop"},
  "t6u2-l2-x6": {"t6u2-l1-x2": "The router confirms", "t6u2-l4-x3": "The program checks what"},
  "t6u2-l4-x3": {"t6u2-l2-x6": "Copies fill the network"},
  "t6u2-l5-x5": {"t6u2-l2-x3": "Copper with power", "t6u2-l6-x3": "Remote desktop"},
  "t6u2-l6-x3": {"t6u2-l2-x3": "Copper with power", "t6u2-l5-x5": "An end date and a yearly"},
  "t6u2-l6-x6": {"t6u2-l8-x1": "Mark the working"},
  "t6u2-l8-x1": {"t6u2-l6-x6": "Allow that account"},
  "t6u3-l3-x6": {"t6u3-l4-x2": "An earthquake"},
  "t6u3-l4-x2": {"t6u3-l3-x6": "A large fee"},
  "t6u3-l5-x4": {"t6u3-l7-x4": "Ask the team, with a date"},
  "t6u3-l5-x6": {"t6u3-l7-x4": "Ask the team, with a date"},
  "t6u3-l6-x1": {"t6u3-l3-x6": "A large fee"},
  "t6u3-l7-x4": {"t6u3-l5-x4": "Let someone choose files"},
  "t6u3-l8-x1": {"t6u3-l4-x2": "An earthquake"},
  "t6u4-l1-x3": {"t6u4-l9-x3": "System prompt"},
  "t6u4-l2-x1": {"t6u4-l9-x3": "System prompt"},
  "t6u4-l3-x1": {"t6u4-l8-x3": "Start again with the longer", "t6u4-l10-x2": "Add random noise"},
  "t6u4-l3-x4": {"t6u4-l10-x4": "The frames don’t agree"},
  "t6u4-l4-x6": {"t6u4-l10-x2": "Add random noise", "t6u4-l8-x3": "Start again with the longer"},
  "t6u4-l5-x6": {"t6u4-l10-x2": "Add random noise", "t6u4-l8-x3": "Start again with the longer"},
  "t6u4-l6-x3": {"t6u4-l8-x3": "Start again with the longer", "t6u4-l3-x1": "Remove copies", "t6u4-l10-x2": "Add random noise"},
  "t6u4-l7-x4": {"t6u4-l10-x4": "The frames don’t agree"},
  "t6u4-l8-x3": {"t6u4-l10-x2": "Add random noise", "t6u4-l3-x1": "Ask people to mark"},
  "t6u4-l8-x4": {"t6u4-l10-x4": "The frames don’t agree"},
  "t6u4-l9-x1": {"t6u4-l10-x2": "Add random noise", "t6u4-l8-x3": "Start again with the longer"},
  "t6u4-l9-x3": {"t6u4-l2-x1": "Search"},
  "t6u4-l10-x2": {"t6u4-l3-x1": "Ask people to mark", "t6u4-l8-x3": "Start again with the longer"},
  "t6u4-l10-x4": {"t6u4-l7-x4": "That language is cut"},
  "t6u5-l2-x4": {"t6u5-l1-x2": "A stop that hurts"},
  "t6u5-l6-x2": {"t6u5-l7-x2": "The volunteers prepare"},
  "t6u5-l7-x2": {"t6u5-l6-x2": "A hospital warns"},
  "t6u6-l3-x3": {"t6u6-l7-x4": "A bad version is already"},
  "t6u6-l4-x1": {"t6u6-l7-x4": "A bad version is already"},
  "t6u6-l7-x4": {"t6u6-l4-x1": "The reason is missing"},
  "t6u7-l1-x2": {"t6u7-l6-x4": "Give them a moment"},
  "t6u7-l1-x4": {"t6u7-l6-x4": "Give them a moment"},
  "t6u7-l4-x2": {"t6u7-l2-x3": "“I need it by 4:00"},
  "t6u7-l6-x4": {"t6u7-l1-x2": "Decide how many people"}
};
function textsOf(x){ return x.type === "order" ? x.items.map(function(i){ return i.t; }) : x.pairs.map(function(p){ return p[1]; }); }
/* the px that are left for the room above the machines, measured as they really are. more = one machine that isn't ours */
function space(x, more){ var P = root.AdvPick, w = Math.min(root.innerWidth || 390, 600), h = root.innerHeight || 780, sm = w < 360, low = h < 641, m = x.type === "match", L = textsOf(x), q, tg = 0, iw = Math.min(w - 16, 472) - (sm ? 66 : 68); if (L.length < 3 || L.length > 6) return -1; if (more) L = L.concat(more);
  q = 1 + P.lines(x.q, (w - (w < 375 && low ? 26 : 130)) / (low ? 8 : 8.8)); q = Math.max(low ? 96 : 112, (low ? 27 : 34) + q * (low ? 21 : 24));
  if (m) tg = 30 + (sm ? 20 : 22) * Math.max.apply(null, x.pairs.map(function(p){ return P.lines(p[0], (iw + 30) * (sm ? .125 : .118)); }));
  return h - 64 - q - 24 - tg - P.sum(L.map(function(t){ return Math.max(44, P.lines(t, iw * (sm ? .125 : .118)) * (sm ? 20 : 22) + 9) + 6; })); }
/* best from an exercise that is not in this game at all: so it was no right answer a minute ago */
function stray(ex, all){ var M = STRAY[ex.id] || {}, U = root.ICA && root.ICA.unitById && root.ICA.unitById[ex.id.split("-")[0]], more = []; try { more = U ? root.AdvBoss.pool(U, "wolf").map(function(q){ return q.x; }) : []; } catch(e){}
  function from(L){ var C = []; L.forEach(function(o){ if (o.id === ex.id || !M[o.id]) return; var t = textsOf(o).filter(function(q){ return q.indexOf(M[o.id]) === 0; })[0]; if (t && textsOf(ex).indexOf(t) < 0 && space(ex, t) >= 110) C.push({t: t, q: o.q}); }); return C[Math.floor(Math.random() * C.length)] || null; }
  return from(more.filter(function(o){ return all.every(function(e){ return e.id !== o.id; }); })) || from(all); }

/* ---------- the hut on the map: the same logs, the same lamps ---------- */
function hut(A, CP, cx, y){ var i, j, w; CP.shadow(cx, y, 42, 4);
  /* the antenna, behind the roof */
  A.ob(cx + 21, y - 66, 1, 30, "#c4ccdc"); [[-64, 4], [-59, 6], [-54, 4]].forEach(function(q){ A.box(cx + 21 - q[1], y + q[0] - 1, q[1] * 2 + 1, 3, K); A.box(cx + 22 - q[1], y + q[0], q[1] * 2 - 1, 1, "#c4ccdc"); }); A.disc(cx + 21, y - 69, 2, 2, K); A.disc(cx + 21, y - 69, 1, 1, "#ff6a4c");
  /* the chimney */
  A.ob(cx - 27, y - 57, 7, 16, "#8d95a6"); A.box(cx - 27, y - 52, 7, 1, "#6f7f98"); A.box(cx - 25, y - 47, 5, 1, "#6f7f98"); A.ob(cx - 28, y - 59, 9, 2, "#ffffff"); A.disc(cx - 21, y - 64, 2, 2, "#ffffff"); A.disc(cx - 17, y - 68, 3, 2, "#ffffff");
  /* logs */
  A.ob(cx - 34, y - 31, 68, 31, "#a8683f"); for (i = 0; i < 31; i += 6){ A.box(cx - 34, y - 31 + i, 68, 1, "#8a5230"); if (i < 30) A.box(cx - 34, y - 29 + i, 68, 1, "#bd7a4c"); } [-37, 34].forEach(function(p){ for (j = 0; j < 5; j++){ A.ob(cx + p, y - 30 + j * 6, 3, 4, "#d8a06c"); } });
  /* snow on the roof */
  for (i = 0; i < 17; i++){ w = 42 - Math.round(i * 1.35); A.box(cx - w - 1, y - 32 - i - 1, w * 2 + 3, 2, K); } for (i = 0; i < 17; i++){ w = 42 - Math.round(i * 1.35); A.box(cx - w, y - 32 - i, w * 2 + 1, 1, i < 2 ? "#cfdeee" : i < 6 ? "#e8f0f9" : "#ffffff"); } A.box(cx - 42, y - 31, 85, 1, "#7a4e34"); A.box(cx - 43, y - 30, 87, 1, K); [-38, -30, -11, 3, 28, 38].forEach(function(p, k){ A.box(cx + p, y - 29, 2, 2 + k % 3, "#dfeefb"); });
  /* a warm window: the machines are at work */
  A.ob(cx - 30, y - 24, 20, 15, "#ffd98a"); A.box(cx - 30, y - 24, 20, 2, "#fff1c4"); [0, 1].forEach(function(k){ A.ob(cx - 28 + k * 9, y - 20, 7, 11, "#3a4268"); for (j = 0; j < 3; j++){ A.box(cx - 27 + k * 9, y - 18 + j * 3, 1, 1, "#7ff09a"); A.box(cx - 25 + k * 9, y - 18 + j * 3, 1, 1, (j + k) % 2 ? "#ffd65c" : "#7ff09a"); A.box(cx - 23 + k * 9, y - 18 + j * 3, 1, 1, "#6a76a8"); } }); A.ob(cx - 32, y - 8, 24, 2, "#ffffff");
  A.ob(cx + 12, y - 23, 13, 12, "#ffe07a"); A.box(cx + 12, y - 23, 13, 2, "#fff6d0"); A.box(cx + 18, y - 23, 1, 12, K); A.box(cx + 12, y - 17, 13, 1, K); A.ob(cx + 10, y - 10, 17, 2, "#ffffff");
  /* the door, right where the path ends */
  A.ob(cx - 6, y - 22, 13, 22, "#5a3826"); A.box(cx - 6, y - 22, 13, 1, "#7a4e34"); A.ob(cx - 3, y - 18, 7, 6, "#ffe07a"); A.box(cx + 4, y - 9, 1, 2, "#ffd65c"); A.disc(cx - 40, y - 1, 6, 3, "#ffffff"); A.box(cx - 44, y + 1, 9, 1, "#d6e3f1"); }

var LINES = {hello: "“Good evening. I’m Bramble, and I work here at night. The storm turned off all our machines. Will you help me start them again?”", go: "Of course!",
  next: ["", ""], lose: "“That was your last egg, but I have three new ones. I’ll pour us some tea, and then we’ll try this round again.”",
  later: "“That’s fine. I’ll be here all night.”", bye: "“The night feels much shorter when a friend is here. Come back any time, and I’ll make you some tea.”"};

root.AdvBoss.add("wolf", {title: "The night shift", types: ["order", "match"], land: {h: 80, draw: hut},
  fit: function(x){ var s = space(x); return s < ((root.innerHeight || 780) < 641 ? 40 : 84) ? 9 : s < 140 ? 2 : 1; },
  good: function(X){ return !!stray(X[2], X); },
  lines: LINES,
  make: function(S, B, H){
  var LOW = 40, FULL = 40, FOLD = 11, UP = 210;
  var A = H.A, md = H.md, clamp = H.clamp, box = A.box, ob = A.ob, disc = A.disc, G = {}, V = {ys: null, gap: 4, pad: 0, base: 0, dk: .5, sun: 0}, ex = null, R = 0, isOrder = true, its = [], total = 0, n = 0, rack = [], cur = null, forms = [], odd = null, miss = 0, failed = false, half = 0, over = false, job = null, lamp = {x: 60, y: 60};
  var at = {bad: -9, right: -9, fail: -9, end: 0, sip: -9, on: -9};
  H.css("wolf", ".adv-l.wm,.adv-l.wt{max-width:none;margin:0;will-change:auto}.adv button.adv-l.wm{animation:none}.adv .adv-stage .adv-l.wm{background:none;box-shadow:none;color:#f2f4ff;font-size:17px;line-height:1.28;padding:4px 34px 5px;min-height:0}.adv .adv-stage .adv-l.wm.on{color:#2b1a12}.adv .adv-stage .adv-l.wm:disabled{opacity:1;cursor:default}.adv .adv-stage .adv-l.wm.none>span{display:none}.adv .adv-stage button.adv-l.wm:focus-visible{outline:3px solid #ffd65c;outline-offset:-1px}.adv.sm .adv-stage .adv-l.wm{font-size:15.5px;padding:3px 33px 4px}"
    + ".adv .adv-stage .adv-l.wm small{font-size:14px;line-height:1.2;font-weight:400;margin-bottom:1px}"
    + ".adv .adv-stage .adv-l.wt{background:#fff8e2;color:#2b1a12;font-size:17px;line-height:1.28;padding:4px 20px 8px}.adv.sm .adv-stage .adv-l.wt{font-size:15.5px;padding:3px 16px 6px}.adv-l.wt em{display:block;font:700 13px/1.2 \"Silkscreen\",\"Comic Relief\",sans-serif;font-style:normal;color:#9a4a22;margin:1px 0 2px}.adv .adv-stage .adv-l.wm.mini{font-size:12.5px;line-height:1.12;padding:2px 32px 4px}.adv .adv-stage .adv-l.wm.mini small{display:inline;font-size:12.5px;margin:0 5px 0 0}.adv .adv-stage .adv-l.wm.mini span{display:inline}.adv.flat .adv-stage .adv-l.wm{font-size:14px;line-height:1.15;padding:2px 32px 4px}.adv.flat .adv-stage .adv-l.wt{font-size:14px;padding:1px 16px 4px;min-height:0}.adv.flat .adv-l.wt em{display:none}.adv-bub small.wq{display:block;margin-top:5px;font-weight:700;font-size:.88em;line-height:1.35}");
  var guest = stray(B.exs[2], B.exs);
  LINES.next[0] = "“The machines are running again! But the storm isn’t over, so the power may go out again while we work.”";
  LINES.next[1] = guest ? "“We’re almost done! In the last round, one of the machines isn’t ours. Find out which one it is, and leave it off.”" : "“We’re almost done! There’s one more group of machines. Keep your flashlight ready, because the power may go out again.”";
  S.small(false);

  /* ---------- one round ---------- */
  G.start = function(x, round){ ex = x; R = round; isOrder = ex.type === "order"; its = isOrder ? ex.items : ex.pairs; total = its.length; n = 0; miss = 0; failed = false; over = false; rack = []; cur = null; job = null; at.bad = at.right = at.fail = at.sip = at.on = -9; at.end = 0; half = Math.max(1, Math.floor(total / 2)); odd = R === 2 ? guest : null;
    S.small(S.W < 180 || S.H < 215); forms = H.shuffle(its.map(function(q, i){ return i; }));
    ask(R === 2 && odd ? "One machine isn’t ours. Leave it off." : isOrder ? "Start the machines in the right order." : "Which machine does this cable belong to?");
    var P = its.map(function(q, i){ return {i: i, t: isOrder ? q.t : q[1]}; }); if (odd) P.push({i: -1, t: odd.t, odd: true}); mix(P).forEach(function(q){ var f = {i: q.i, t: q.t, odd: !!q.odd, x: 0, y: 0, ph: Math.random(), on: 0}; f.l = S.lab(H.word(q.t), "wm", function(){ tap(f); }); rack.push(f); });
    if (!isOrder) tag(); sizes();
    /* a very small phone has no room for all the machines: the first one is running already, or two */
    var k = 0; while (floor0() - need() < LOW + (S.H < 215 ? 20 : 0) && n < 3 && total - n > 2){ var f = rack.filter(isRight)[0]; f.on = S.t; f.n = n; f.l.cls("wm on"); f.l.el.disabled = true; f.pre = true; fold(f, 1); if (!isOrder) f.a = forms[n]; n++; k++; if (isOrder) sort(); else tag(); ask((isOrder ? ["Step 1 is", "Steps 1 and 2 are", "Steps 1 to 3 are"][k - 1] : ["One cable is", "Two cables are", "Three cables are"][k - 1]) + " done." + (odd ? " One machine isn’t ours!" : " Go on, please!")); }
    half = Math.max(half, n + 1); V.fresh = true; };
  function ask(t){ S.ask("<b>" + md(ex.q) + "</b><br>“" + t + "”"); }
  /* any order but the right one */
  function mix(P){ var k = 0, s; do { s = H.shuffle(P); } while (k++ < 40 && P.length > 1 && (s.every(function(q, i){ return q === P[i]; }) || isOrder && s.length > 2 && s.filter(function(q){ return !q.odd; }).every(function(q, i, L){ return !i || L[i - 1].i < q.i; }))); return s; }
  function tag(){ if (cur) cur.l.off(); cur = {x: 0, y: 0, i: forms[n]}; cur.l = S.lab("<em>Cable " + (n + 1) + " of " + total + "</em>" + H.word(its[cur.i][0]), "wt"); if (V.w){ size(cur); cur.x = S.W / 2; cur.y = V.yc + 6 + cur.h / 2; } }
  /* order: the running machines stand at the top, in their order */
  function sort(){ rack = rack.filter(function(f){ return f.on; }).sort(function(a, b){ return a.n - b.n; }).concat(rack.filter(function(f){ return !f.on; })); }

  /* ---------- where everything goes: the room at the top, then the open rack with the machines ---------- */
  function floor0(){ return S.floor() - 7; }   /* the name tag stands a little above the text */
  function size(f){ var e = f.l.el, k = f.fold; if (k) fold(f, 0); e.style.height = ""; e.style.width = Math.round((f === cur ? V.cw : V.w) * S.z) + "px"; f.h0 = Math.max(f === cur && V.cols > 1 ? 10 : Math.ceil(44 / S.z), Math.ceil(e.offsetHeight / S.z)); high(f); if (k) fold(f, k); }
  function high(f){ f.h = f.fold === 1 ? f.h1 : f.fold ? FOLD : f.h0 + V.pad; f.l.el.style.height = f.h * S.z + "px"; f.l.w = Math.round((f === cur ? V.cw : V.w) * S.z); f.l.h = f.h * S.z; }
  /* a finished machine can close up. 1 = small words, 2 = only its lamps */
  function fold(f, k){ k = +k || 0; if ((f.fold || 0) === k) return; var c = f.l.el.classList; f.fold = k; c.toggle("mini", k === 1); c.toggle("none", k === 2); if (k === 1){ f.l.el.style.height = ""; f.h1 = Math.max(FOLD, Math.ceil(f.l.el.offsetHeight / S.z)); } high(f); if (k) f.l.el.setAttribute("data-free", ""); else f.l.el.removeAttribute("data-free"); }
  function sum(L){ var a = 0, i, c = V.cols || 1; for (i = 0; i < L.length; i += c) a += Math.max.apply(null, L.slice(i, i + c).map(function(f){ return f.h; })) + V.gap; return a; }
  function need(){ return rack.length ? 8 + (cur ? cur.h + 7 : 0) + sum(rack) : 0; }
  function sizes(){ S.small(S.W < 180 || S.H < 215); var flat = S.H < 150 && S.W > 230; S.g.canvas.closest(".adv").classList.toggle("flat", flat); V.cols = flat ? 2 : 1; LOW = flat ? 0 : FULL; V.cw = flat ? S.W - 16 : Math.min(S.W - 16, 236); V.w = flat ? (V.cw - 4) >> 1 : V.cw; V.pad = 0; V.gap = S.H < 260 ? 3 : 4; rack.concat(cur || []).forEach(size); }
  G.lay = function(){ S.stills = {}; if (rack.length){ sizes(); var c = rack.length + (cur ? 1 : 0), free = floor0() - 82 - need(); if (free > 0){ V.pad = clamp(Math.floor(free * .3 / c), 0, 5); V.gap += clamp(Math.floor(free * .15 / c), 0, 3); rack.concat(cur || []).forEach(high); } V.base = clamp(floor0() - need(), LOW, 124); }
    goals(); if (V.ys == null || S.rm || !V.fresh) snap(); if (V.fresh){ V.fresh = false; if (!S.rm){ V.yc = S.H + 8; rack.concat(cur || []).forEach(function(f, i){ f.x = f.tx; f.y = f.ty + S.H - V.tc; }); snd.clunk(); S.busy = true; S.after(.4, function(){ S.busy = false; }); } } put(); };
  function goals(){ var fl = floor0(), y; if (!rack.length){ V.ty = clamp(Math.round(fl * .62), 44, 158); V.tc = S.H + 12; return; }
    /* no room: the finished steps close up, the oldest first */
    if (!over){ var D = rack.filter(function(f){ return f.on && !f.dark; }); D.forEach(function(f){ if (!f.fold && fl - need() < LOW){ fold(f, 1); f.l.el.disabled = true; } }); D.forEach(function(f){ if (f.fold === 1 && fl - need() < LOW) fold(f, 2); }); D.reverse().forEach(function(f){ if (f.fold === 2 && fl - need() - (f.h1 - FOLD) * (V.cols > 1 ? 0 : 1) >= LOW) fold(f, 1); if (V.cols > 1 && f.fold === 1 && fl - need() < LOW) fold(f, 2); }); }
    V.ty = clamp(fl - need(), LOW, Math.max(LOW, V.base)); V.tc = V.ty + 1; y = V.tc + 6; if (cur){ cur.tx = S.W / 2; cur.ty = y + cur.h / 2; y += cur.h + 7; } for (var i = 0; i < rack.length; i += V.cols){ var row = rack.slice(i, i + V.cols), hh = Math.max.apply(null, row.map(function(f){ return f.h; })); row.forEach(function(f, k){ f.tx = V.cols > 1 ? S.W / 2 + (k ? 1 : -1) * (V.w / 2 + 2) : S.W / 2; f.ty = y + f.h / 2; }); y += hh + V.gap; } V.bot = y; }
  function snap(){ V.ys = V.ty; V.yc = V.tc; rack.concat(cur || []).forEach(function(f){ f.x = f.tx; f.y = f.ty; }); }
  function put(){ if (rack.length && !V.cw) return; rack.concat(cur || []).forEach(function(f){ f.l.el.style.transform = "translate(" + Math.round(f.x * S.z - f.l.w / 2) + "px," + Math.round((Math.round(f.y - f.h / 2)) * S.z) + "px)"; }); }
  /* the buttons keep the order they have in the rack; the focus stays with the player */
  function tabs(){ var me = document.activeElement, ui = rack.length && rack[0].l.el.parentNode; if (!ui) return; var i = rack.findIndex(function(f){ return f.l.el === me; }); rack.forEach(function(f, k){ if (k < i) ui.insertBefore(f.l.el, me); else if (k !== i) ui.appendChild(f.l.el); }); }
  function refocus(had){ if (!had) return; var f = rack.filter(function(q){ return !q.l.el.disabled; })[0]; if (f) f.l.el.focus({preventScroll: true}); }

  /* ---------- what the player reads ---------- */
  function under(){ return '<small class="wq">' + md(ex.q) + "</small>"; }
  function fits(){ if (V.cols > 1) return floor0() - need() >= LOW; var L = rack.reduce(function(a, f){ return a + (f.on && !f.dark ? Math.min(f.h, f.h1 || 14) : f.h) + V.gap; }, 0); return floor0() - 8 - L - (cur ? cur.h + 7 : 0) >= (S.H < 260 ? LOW : 52); }
  function tell(mood, L){ for (var i = 0; i < L.length; i++){ S.say(L[i] + under(), mood); if (fits()) return; S.say(L[i], mood); if (fits()) return; } }

  /* ---------- a move ---------- */
  function isRight(f){ return !f.odd && !f.on && n < total && (isOrder ? its[f.i].t === its[n].t : its[f.i][1] === its[forms[n]][1]); }
  function running(){ return rack.filter(function(f){ return f.on; }); }
  function tap(f){ if (f.on && !failed || job || B.phase !== "play") return; S.busy = true; f.had = document.activeElement === f.l.el; snd.plug(); at.on = S.t; V.look = f; job = {f: f, t: S.t, ok: isRight(f)}; S.after(.3, function(){ snd.clunk(); if (job.ok) start(f); else beep(f); }); }
  function start(f){ var w = isOrder ? its[n].why : its[forms[n]][2], j = n, L; job = null; miss = 0; at.right = S.t; f.on = S.t; f.n = n; f.a = isOrder ? n : forms[n]; f.dark = false; n++; f.l.cls("wm on"); if (!failed || isOrder) f.l.el.disabled = true; snd.boot(n); H.snd.good(n); S.burst(f.x - V.w / 2 + 10, f.y, ["#ffd65c", "#fff6d0", "#7ff09a"], 9);
    if (isOrder){ sort(); L = ["<b>Step " + n + ".</b> " + md(w || "That’s right.")]; L.push("<b>Step " + n + ".</b> That’s right."); if (!w) L[0] = "<b>Step " + n + ": " + md(its[j].t) + "</b>"; }
    else { L = ["<b>" + md(its[f.a][0]) + " → " + md(its[f.a][1]) + "</b>" + (w ? "<br>" + md(w) : "")]; if (w) L.push("<b>Right!</b> " + md(w)); L.push("<b>Right!</b>"); if (n < total) tag(); else { cur.l.off(); cur = null; } }
    if ((R === 1 || R === 2 && !odd) && n === half && n < total){ goals(); tabs(); S.after(.42, function(){ blackout(L); refocus(f.had); S.after(.75, function(){ S.busy = false; }); }); return; }
    if (n < total) tell("yay", L); goals(); tabs(); refocus(f.had); S.after(.36, function(){ if (n < total) S.busy = false; else finish(w); }); }
  /* round 2: the lights go out once more */
  function blackout(L){ failed = true; at.fail = S.t; snd.down(); V.look = null; var on = running(), off = rack.filter(function(f){ return !f.on; }), old = off.slice(), k = 0;
    if (isOrder){ on.forEach(function(f){ f.dark = true; fold(f, 0); f.l.cls("wm"); f.l.el.disabled = true; fold(f, 2); f.l.el.setAttribute("aria-label", "Step " + (f.n + 1) + " is done"); }); do { off = H.shuffle(off); } while (off.length > 1 && k++ < 20 && off.every(function(q, i){ return q === old[i]; })); rack = on.concat(off); }
    else { on.filter(function(f){ return !f.pre; }).forEach(function(f){ fold(f, 0); f.on = 0; f.dark = true; f.was = f.a; f.l.cls("wm"); f.l.el.disabled = false; }); old = rack.slice(); do { rack = H.shuffle(rack); } while (k++ < 20 && rack.every(function(q, i){ return q === old[i]; })); }
    var t = isOrder ? "“The power is out again! Which step comes next?”" : "“The power is out again! Now all the machines are dark, even the finished ones.”"; S.q = "<b>" + md(ex.q) + "</b><br>" + (isOrder ? "“Which step comes next?”" : "“Which machine needs this cable?”"); tell("oops", L.map(function(q){ return q + "<br><b>" + t + "</b>"; }).concat("<b>" + t + "</b>")); goals(); tabs(); }
  /* the wrong machine: a sad beep, a flicker, and the plug comes out again */
  function beep(f){ var w = isOrder ? its[n].why : its[forms[n]][2], me = said(f.t), why, ok; at.bad = S.t; f.bad = S.t; snd.sad(); miss++;
    if (f.odd) why = me + " isn’t ours. It’s from another job: “" + odd.q + "”";
    else if (!isOrder && f.was != null) why = me + " is done already. Its cable was: " + its[f.was][0];
    else if (isOrder) why = me + " can’t start yet. " + (miss > 1 ? "Step " + (n + 1) + " is this one: **" + its[n].t + "**" : w ? "A hint for step " + (n + 1) + ": " + w : "What has to come first?");
    else why = me + " needs another cable. " + (miss > 1 ? "This one goes here: **" + its[forms[n]][1] + "**" : w ? "A hint for this one: " + w : "Read the tag once more.");
    ok = B.miss(why, under()); B.face("rest", .1); if (ok === false){ /* the text is long now: only the machine it speaks about stays for a moment */ rack.forEach(function(q){ if (q !== f) q.l.off(); }); rack = [f]; if (cur) cur.l.off(); cur = null; goals(); V.ys = V.ty; V.yc = V.tc; f.y = f.ty; put(); S.after(.7, function(){ snd.down(); at.fail = S.t; job = null; rack.forEach(function(q){ q.l.off(); }); if (cur) cur.l.off(); rack = []; cur = null; goals(); if (S.rm) snap(); }); S.after(1.3, function(){ at.sip = S.t; snd.sip(); }); return; }
    if (!fits()) S.say(md(why), "oops"); if (!fits()) S.say(md(me + (f.odd ? " isn’t ours. It’s from another job." : f.was != null ? " is done already." : isOrder ? " can’t start yet." : " needs another cable.")), "oops"); goals(); S.after(.55, function(){ job = null; S.busy = false; if (f.had) f.l.el.focus({preventScroll: true}); }); }
  /* the round is solved. Everything runs, and every word can be read again, if there is room for it */
  function finish(w){ S.busy = true; over = true; w = w ? (isOrder ? "<b>Step " + n + ".</b> " : "") + md(w) : ""; var end = B.round === B.total - 1, g = rack.filter(function(f){ return f.odd; })[0]; if (g) w += (w ? "<br>" : "") + md(said(g.t)) + " isn’t ours. It stays off.";
    if (end){ at.end = S.t; rack.forEach(function(f){ f.l.off(); }); rack = []; goals(); if (S.rm) snap(); S.after(.35, snd.howl); }
    B.clear(w); if (end) return; V.pad = 0; V.gap = 3; failed = false; rack.forEach(function(f){ f.on = f.on || S.t; f.dark = false; });
    if (isOrder) sort(); else rack.forEach(function(f){ if (f.a == null) f.a = f.was; });
    rack.forEach(function(f){ fold(f, false); f.l.cls("wm on"); f.l.el.disabled = true; f.l.el.removeAttribute("aria-label"); if (!isOrder) f.l.el.innerHTML = "<small>" + md(its[f.a][0]) + "</small><span>" + md(its[f.a][1]) + "</span>"; size(f); });
    if (!isOrder && floor0() - need() < 46) rack.forEach(function(f){ f.l.el.innerHTML = H.word(f.t); size(f); }); if (floor0() - need() < Math.min(42, LOW + 2)) rack.forEach(function(f){ fold(f, 1); }); if (floor0() - need() < Math.min(30, LOW)) rack.forEach(function(f){ fold(f, 2); }); V.base = clamp(floor0() - need(), Math.min(LOW, 30), 110); goals(); if (S.rm) snap(); }
  G.next = function(){ if (!ex || S.busy || job || n >= total) return null; var f = rack.filter(isRight)[0]; return f ? f.l.el : null; };
  G.wrong = function(){ if (!ex || S.busy || job) return null; var L = rack.filter(function(q){ return !isRight(q) && !q.l.el.disabled; }), f = L.filter(function(q){ return q.odd || q.was != null; })[0] || L[0]; return f ? f.l.el : null; };
  G.step = function(dt){ if (V.ys == null) return; goals(); var e = Math.min(1, dt * 9), q = S.rm ? 1 : Math.min(1, dt * 5), all = rack.concat(cur || []);
    var up = V.ys - V.ty; if (!S.rm && rack.length && up > 1 && V.yc < V.ys + 9 && rack.some(function(f){ return f.y + f.h / 2 > floor0(); })){ V.ys -= up; V.yc -= up; all.forEach(function(f){ f.y -= up; }); }   /* a longer text covers the last machine: everything moves up with it, at once */
    if (S.rm) snap(); else { V.ys += (V.ty - V.ys) * e; V.yc += (V.tc - V.yc) * e; if (Math.abs(V.ys - V.ty) < .4) V.ys = V.ty; if (Math.abs(V.yc - V.tc) < .4) V.yc = V.tc; e = Math.min(1, dt * 11); all.forEach(function(f){ f.x += (f.tx - f.x) * e; f.y += (f.ty - f.y) * e; if (Math.abs(f.y - f.ty) < .4) f.y = f.ty; }); }
    V.party = S.over || B.phase === "end" || B.phase === "between"; V.on = V.party ? 1 : !rack.length ? 0 : failed && !isOrder ? (n - half) / total : failed ? rack.filter(function(f){ return f.on && !f.dark; }).length / total : n / total;
    var d = at.end || S.over ? .04 : V.party ? .16 : B.phase === "play" ? .56 - V.on * .36 : .46; V.dk += (d - V.dk) * q; V.sun += ((at.end ? 1 : 0) - V.sun) * (S.rm ? 1 : Math.min(1, dt * 1.6));
    /* the flashlight: the last thing you touched; before that it looks around */
    var X = V.wx || 60, Y = V.ys - 12, f = V.look; if (B.phase === "play" && rack.length){ if (f && rack.indexOf(f) > -1){ X = S.W / 2; Y = f.y; } else { X = S.W / 2 + (S.rm ? 0 : Math.sin(S.t * .8) * S.W * .25); Y = (rack[0].y + rack[rack.length - 1].y) / 2 + (S.rm ? 0 : Math.sin(S.t * .53) * 26); } } else if (!S.rm && B.phase === "hello"){ var u = S.t % 9; if (u > 5) X = S.W - 34; } lamp.x += (X - lamp.x) * q; lamp.y += (Y - lamp.y) * q; put(); };

  /* ---------- the picture ---------- */
  function since(k){ return S.t - at[k]; }
  function wall(){ var W = S.W, i, j; box(0, 0, W, UP, "#b06e42"); for (j = 0; j < UP; j += 12){ box(0, j, W, 1, "#7a4629"); box(0, j + 1, W, 1, "#935733"); box(0, j + 4, W, 2, "#b97648"); box(0, j + 10, W, 2, "#96592f"); for (i = 0; i < W; i += 29){ var k = A.hash(i, j); box(i + k * 20, j + 7, 9, 1, "#96592f"); if (k > .72){ disc(i + k * 14 + 4, j + 6, 2, 2, "#935733"); box(i + k * 14 + 4, j + 6, 1, 1, "#7a4629"); } } } box(0, UP - 6, W, 6, "#7a4629"); box(0, UP - 6, W, 1, "#b97648"); box(0, UP - 7, W, 1, K); }
  function floor(){ var W = S.W, H0 = S.H + 20, i, j; box(0, 0, W, H0, "#8c6248"); for (j = 0; j < H0; j += 9){ box(0, j, W, 1, "#6b4733"); box(0, j + 1, W, 1, "#a17556"); for (i = (j / 9 | 0) % 3 * 23 + 6; i < W; i += 68) box(i, j, 1, 9, "#6b4733"); for (i = 0; i < W; i += 31) box(i + A.hash(i, j) * 20, j + 5, 8, 1, "#7d553d"); } box(0, 0, W, 1, K); box(0, 1, W, 2, "rgba(40,20,20,.3)"); }
  /* the rug and the things on the floor, while the rack is closed */
  function rug(ys){ var c = Math.round((V.wx + V.cx) / 2), fl = S.floor(), rx = Math.min(66, S.W * .36), y = ys + 9; if (V.yc < ys + 30) return; disc(c, y, Math.round(rx) + 1, 15, K); disc(c, y, Math.round(rx), 14, "#4a6a9a"); disc(c, y, Math.round(rx) - 4, 11, "#e8eef8"); disc(c, y, Math.round(rx) - 7, 9, "#5f82b4"); [-34, -17, 0, 17, 34].forEach(function(q){ if (Math.abs(q) > rx - 16) return; box(c + q - 2, y + 1, 5, 1, "#e8eef8"); box(c + q, y - 1, 1, 5, "#e8eef8"); });
    if (fl - ys < 58) return; var ty = Math.min(fl - 9, ys + 52); CP().shadow(27, ty + 1, 18, 2); A.use(S.g); ob(13, ty - 12, 28, 12, "#c4523a"); box(13, ty - 12, 28, 1, "#e88468"); box(13, ty - 8, 28, 1, "#8f3626"); ob(24, ty - 9, 5, 3, "#ffd65c"); box(20, ty - 17, 13, 1, K); box(20, ty - 16, 13, 2, "#8d95a6"); box(19, ty - 17, 1, 5, K); box(33, ty - 17, 1, 5, K); box(20, ty - 14, 1, 2, K); box(32, ty - 14, 1, 2, K); box(21, ty - 14, 11, 1, K);
    coil(S.W - 32, ty - 4); }
  function CP(){ return root.ChickPix; }
  /* a spare cable, rolled up, with its plug */
  function coil(x, y){ CP().shadow(x, y + 6, 17, 2); A.use(S.g); [[14, 8, K], [13, 7, "#f0a030"], [10, 5, "#b8701c"], [9, 4, "#f0a030"], [6, 3, K], [5, 2, "#7d553d"]].forEach(function(q){ disc(x, y, q[0], q[1], q[2]); }); box(x - 9, y - 5, 5, 1, "#ffd08a"); box(x + 11, y + 3, 9, 4, K); box(x + 11, y + 4, 8, 2, "#f0a030"); ob(x + 19, y + 2, 5, 5, "#e8ecf6"); box(x + 25, y + 3, 2, 1, K); box(x + 25, y + 5, 2, 1, K); }
  function windowBox(x, y, w, h){ var g = A.g(), i, s = V.sun, C = s > .5 ? ["#f7a78c", "#fbc79a", "#fde3b0"] : ["#1d2556", "#2b3872", "#40549a"]; ob(x - 3, y - 3, w + 6, h + 6, "#7a4e34"); box(x - 3, y - 3, w + 6, 1, "#a87650"); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); C.forEach(function(c, k){ box(x, y + k * h / 3, w, h / 3 + 1, c); });
    if (s <= .5){ for (i = 0; i < 13; i++) if (S.rm || Math.sin(S.t * 1.3 + i * 2) > -.8) box(x + A.hash(i, 61) * w, y + A.hash(i, 62) * h * .55, 1, 1, i % 3 ? "#c4d0ff" : "#fff6d6"); disc(x + w - 9, y + 7, 4, 4, "#fff3c4"); disc(x + w - 11, y + 6, 3, 3, C[0]); } else { disc(x + w - 14, y + h - 12, 6, 6, "#fff6d0"); disc(x + w - 14, y + h - 12, 5, 5, "#ffe07a"); }
    /* the mountains */ [[.2, 15], [.72, 19], [.46, 11]].forEach(function(m, k){ for (i = 0; i < m[1]; i++){ var X = Math.round(x + w * m[0]), ww = Math.round((m[1] - i) * 1.1); box(X - ww, y + h - 4 - i, ww * 2 + 1, 1, i > m[1] - 7 ? s > .5 ? "#fff4ee" : "#dfe8f8" : s > .5 ? ["#b88fae", "#a884a8", "#c79fb4"][k] : ["#4a5a92", "#55659c", "#5f70a8"][k]); } }); box(x, y + h - 4, w, 4, s > .5 ? "#fff1ea" : "#c4d2ee"); [[3, 0], [w - 7, 1]].forEach(function(q){ var X = x + q[0], b = y + h - 2; for (i = 0; i < 11; i++) box(X + 2 - (i % 4 + i / 4) * .8, b - 11 + i, 1 + Math.round((i % 4 + i / 4) * 1.6), 1, i % 4 === 0 ? "#eef4ff" : "#2c5350"); });
    if (!S.rm) for (i = 0; i < 12; i++) box(x + (A.hash(i, 71) * w + Math.sin(S.t * .9 + i) * 3 + S.t * 3) % w, y + (A.hash(i, 72) * h + S.t * (7 + i % 3 * 3)) % h, 1, 1, "#ffffff"); g.restore(); box(x + (w >> 1), y, 1, h, "#7a4e34"); box(x, y + (h >> 1), w, 1, "#7a4e34"); ob(x - 5, y + h + 4, w + 10, 2, "#a87650"); box(x + 1, y + h - 2, 12, 2, "#ffffff"); box(x + w - 11, y + h - 2, 10, 2, "#ffffff"); }
  /* the stove: the only light that never fails */
  function stove(x, ys){ var top = ys - 23, f = S.rm ? 0 : Math.round(Math.sin(S.t * 6) + Math.sin(S.t * 9.7)); if (top > 0){ ob(x + 5, 0, 6, top, "#565d78"); box(x + 5, 0, 1, top, "#747c9a"); for (var j = top - 24; j > 0; j -= 30) ob(x + 4, j, 8, 2, "#747c9a"); } ob(x, ys - 22, 17, 20, "#464c66"); box(x, ys - 22, 17, 2, "#747c9a"); ob(x - 1, ys - 24, 19, 2, "#565d78"); box(x + 1, ys - 1, 3, 2, K); box(x + 13, ys - 1, 3, 2, K); ob(x + 3, ys - 17, 11, 10, "#7a2a1c"); box(x + 3, ys - 10, 11, 3, "#e0503a"); box(x + 4, ys - 13 + f % 2, 3, 6, "#f28434"); box(x + 8, ys - 14 - f % 2, 4, 7, "#f28434"); box(x + 5, ys - 11, 2, 4, "#ffd65c"); box(x + 9, ys - 11, 2, 4, "#ffd65c"); box(x + 6, ys - 17, 1, 10, K); box(x + 10, ys - 17, 1, 10, K); box(x + 3, ys - 5, 11, 1, "#747c9a"); return [x + 8, ys - 11, 25 + f, "#ff8f3c"]; }
  function steam(x, y){ for (var i = 0; i < 3; i++){ var k = S.rm ? .2 + i * .3 : (S.t * .5 + i * .33) % 1; S.g.globalAlpha = (1 - k) * .8; box(x + Math.sin(k * 7 + i) * 1.6, y - k * 11, 1, 2, "#ffffff"); S.g.globalAlpha = 1; } }
  function mug(x, y, c){ x = Math.round(x); y = Math.round(y); ob(x, y - 6, 6, 6, c || "#4a7fb5"); box(x, y - 6, 6, 1, "#8c5c3e"); box(x + 7, y - 5, 1, 1, K); box(x + 8, y - 4, 1, 2, K); box(x + 7, y - 2, 1, 1, K); box(x + 1, y - 4, 1, 3, "rgba(255,255,255,.45)"); }
  function table(x, ys){ var y = ys - 13; ob(x, y, 24, 3, "#c98f5c"); box(x, y, 24, 1, "#ecc48e"); ob(x + 2, y + 4, 2, 10, "#8c5c3e"); ob(x + 20, y + 4, 2, 10, "#8c5c3e"); /* the thermos */ ob(x + 3, y - 15, 7, 14, "#c4523a"); box(x + 3, y - 15, 2, 14, "#e88468"); box(x + 3, y - 5, 7, 1, "#8f3626"); ob(x + 4, y - 19, 5, 3, "#c4ccdc"); box(x + 4, y - 19, 5, 1, "#ffffff"); mug(x + 13, y - 1, "#4a7fb5"); steam(x + 15, y - 9); }
  /* the machines along the wall. Their lamps come after the darkness, so that they really shine */
  function racks(ys, lamps){ var m = V.rn, i, j, h = 47, lit = V.on * m * 6; for (i = 0; i < m; i++){ var x = V.rx + i * 21, y = ys - 2 - h; if (!lamps){ ob(x, y, 19, h, "#4a5278"); box(x, y, 19, 2, "#6a749e"); box(x, y + 2, 2, h - 2, "#5b658e"); box(x + 1, ys - 1, 4, 2, K); box(x + 14, ys - 1, 4, 2, K); for (j = 0; j < 6; j++){ ob(x + 3, y + 4 + j * 7, 13, 5, "#2b3050"); box(x + 10, y + 5 + j * 7, 5, 1, "#4a5278"); box(x + 10, y + 7 + j * 7, 5, 1, "#4a5278"); } }
      else for (j = 0; j < 6; j++){ var on = i * 6 + (5 - j) < lit, b = S.rm ? 1 : A.hash(Math.floor(S.t * 5 + j * 3), i * 9 + j) > .3, yy = y + 6 + j * 7; if (on){ box(x + 4, yy, 2, 1, "#7ff09a"); if (b) box(x + 7, yy, 2, 1, (i + j) % 3 ? "#7ff09a" : "#ffd65c"); box(x + 10, yy - 1, 5, 1, "#7a86c0"); box(x + 10, yy + 1, 5, 1, "#7a86c0"); } else if (B.phase === "hello" && j === 0 && i === 0 && (S.rm || S.t % 1.6 < .8)) box(x + 4, yy, 2, 1, "#ff6a4c"); } } }
  /* cables that hang from the ceiling */
  function cord(x0, y0, x1, y1, sag, c){ var d = Math.abs(x1 - x0), i, y; function Y(i){ var k = clamp(i / d, 0, 1); return Math.round(y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * sag); } d = Math.round(d); x0 = Math.round(x0); for (var q = 0; q < 2; q++) for (i = 0; i <= d; i++){ var a = Math.min(Y(i), Y(i + 1)), b = Math.max(Y(i), Y(i + 1)), x = x0 + (x1 > x0 ? i : -i); if (!q) box(x - 1, a - 1, 4, b - a + 4, K); else box(x, a, 2, b - a + 2, c); } }
  function shelf(x, y){ var X = x + 2; ob(x, y, 38, 2, "#c98f5c"); box(x, y, 38, 1, "#ecc48e"); [[4, 13, "#c4523a"], [5, 11, "#4a7fb5"], [4, 12, "#e0a030"], [5, 10, "#5e9e58"]].forEach(function(q){ ob(X, y - 1 - q[1], q[0], q[1], q[2]); box(X, y - 1 - q[1], 1, q[1], "rgba(255,255,255,.35)"); box(X + 1, y + 1 - q[1], q[0] - 2, 2, "#fff6e0"); X += q[0] + 1; }); /* a small radio */ ob(x + 25, y - 10, 11, 9, "#8c5c3e"); box(x + 25, y - 10, 11, 1, "#c08a5c"); disc(x + 28, y - 5, 2, 2, "#4a2e20"); box(x + 32, y - 7, 3, 1, "#ffd65c"); box(x + 32, y - 4, 3, 1, "#4a2e20"); box(x + 34, y - 17, 1, 6, K); }
  function clock(x, y){ disc(x, y, 9, 9, K); disc(x, y, 8, 8, "#3f7a80"); disc(x, y, 6, 6, "#fffcf0"); [[0, -5], [5, 0], [0, 5], [-5, 0]].forEach(function(q){ box(x + q[0], y + q[1], 1, 1, K); }); var m = V.sun > .5; box(x, y - (m ? 4 : 4), 1, 5, K); box(m ? x : x + 1, y, m ? 1 : 3, m ? 3 : 1, "#c4523a"); }
  function bulb(ys){ var x = V.lx, y = Math.max(5, ys - 78), on = V.party && !(S.rm ? 0 : since("fail") < .4); if (y < 6) return null; box(x, 0, 1, y, K); box(x - 2, y - 1, 5, 3, K); for (var i = 0; i < 5; i++) box(x - 3 - i, y + 1 + i, 7 + i * 2, 1, K); for (i = 0; i < 4; i++) box(x - 2 - i, y + 2 + i, 5 + i * 2, 1, i ? "#3f7a80" : "#5f9aa0"); box(x - 6, y + 6, 13, 1, K); disc(x, y + 7, 2, 2, K); box(x - 1, y + 7, 3, 2, on ? "#fff6c0" : "#8a8f9e"); return on ? [x, y + 12, 58, "#ffcf6a"] : null; }

  /* ---------- the open rack ---------- */
  function flick(){ var u = since("bad"); return !S.rm && u >= 0 && u < .5 && Math.floor(u * 22) % 2 === 0; }
  function cabinet(){ var y = Math.round(V.yc), W = S.W, j; if (y > S.H) return; box(0, y - 1, W, S.H - y + 4, N0); box(0, y, W, S.H - y + 4, "#39406a"); box(0, y, W, 1, "#7480b4"); box(0, y + 1, W, 2, "#4c5588"); var cw = V.cw || W - 16, a = Math.round((W - cw) / 2); box(a - 2, y + 3, cw + 4, S.H, N0); box(a - 1, y + 4, cw + 2, S.H, "#23284a"); for (j = y + 7; j < S.H; j += 7) [1, W - 4].forEach(function(x){ box(x + (x < 9 ? 1 : 0), j, 2, 2, N0); });
    /* empty places */ for (j = Math.max(y + 7, Math.round((V.bot || 0) + V.yc - V.tc) + 1); j < S.H; j += 12){ box(a, j, cw, 10, "#2c3258"); box(a, j, cw, 1, "#39406a"); for (var i = a + 22; i < a + cw - 22; i += 5) box(i, j + 3, 3, 4, "#23284a"); } }
  function face(f){ var on = f.on && !f.dark, x = Math.round(f.x - V.w / 2), y = Math.round(f.y - f.h / 2), w = V.w, h = f.h, u = f.bad ? S.t - f.bad : 9, bad = u < 1.1, C = bad ? ["#a83e34", "#d9705c", "#7a2a26"] : on ? flick() ? ["#d9c290", "#e6d4a8", "#b89a62"] : ["#ffeec4", "#fffaf0", "#e0bf86"] : ["#56609a", "#727db8", "#414a7c"], c, i, P = 14; if (y > S.H + 4 || y + h < 0) return; if (S.g.canvas && !bad && f === V.look && !on) C = ["#5d68a4", "#808bc8", "#454f84"];
    box(x - 1, y - 1, w + 2, h + 2, N0); box(x, y, w, h, C[0]); box(x, y, w, 1, C[1]); box(x, y + h - 2, w, 2, C[2]);
    /* the two dark ends: a number on the left, lamps on the right */
    [x, x + w - P].forEach(function(q){ box(q, y, P, h, "#2b3050"); box(q, y, P, 1, "#4a5278"); }); box(x + P, y, 1, h, N0); box(x + w - P - 1, y, 1, h, N0); c = Math.round(y + h / 2);
    if (isOrder){ ob(x + 4, c - 4, 7, 7, f.on ? "#101428" : "#1b2040"); if (f.on) digit(A, f.n + 1, x + 6, c - 3, f.dark ? "#8a94c8" : "#ffd65c"); else box(x + 6, c - 1, 3, 1, "#59639a"); } else { ob(x + 5, c - 3, 5, 5, "#101428"); if (on){ box(x + 5, c - 2, 5, 3, "#f0a030"); box(x + 5, c - 2, 5, 1, "#ffd08a"); } }
    var rows = f.fold ? 2 : 3; for (i = 0; i < rows * 2; i++){ var lx = x + w - P + 4 + i % 2 * 4, ly = c - rows + (i >> 1) * 3 - (rows === 3 ? 1 : 0), k = "#454e7e"; if (bad) k = Math.floor(u * 6) % 2 === 0 || S.rm ? "#ffb0a0" : "#5a2a30"; else if (on) k = S.rm || S.t - f.on < i * .06 + .3 ? (S.t - f.on > i * .05 || S.rm ? "#7ff09a" : "#454e7e") : A.hash(Math.floor(S.t * 4 + i * 1.7), i + f.ph * 90 | 0) > .28 ? ["#7ff09a", "#7ff09a", "#ffd65c", "#7ff09a", "#8fd8ff", "#7ff09a"][i] : "#3f7a5c"; box(lx, ly, 2, 2, k); }
    if (f.fold === 2){ for (i = x + 24; i < x + w - 24; i += 6) box(i, c - 1, 4, 2, on ? "#d8b67c" : "#727db8"); } }
  /* the cables on the left side: from one machine to the next, or from the top to each machine */
  var CC = ["#f0a030", "#e0503a", "#5ec07a", "#59a8e0", "#c07ad8", "#f6d050"];
  function wire(x, y0, y1, px, c, open){ var a, b; y0 = Math.round(y0); y1 = Math.round(y1); a = Math.min(y0, y1); b = Math.max(y0, y1); box(x - 1, a, 4, b - a + 3, N0); if (px > x) box(x, y1 - 1, px - x + 1, 4, N0); box(x, a, 2, b - a + 2, c); if (px > x) box(x, y1, px - x, 2, c); if (!open) ob(px - 1, y1 - 1, 3, 4, "#eef1fa"); }
  function wires(){ if (V.cols > 1) return; var x0 = Math.round((S.W - V.w) / 2), px = x0 + 1, top = V.yc + 4, X = Math.max(1, x0 - 6), L = rack.filter(function(f){ return f.on && !f.dark; }), last = top;
    if (isOrder){ rack.filter(function(f){ return f.on; }).forEach(function(f, i){ wire(X, last, f.y - 1, px, f.dark ? "#6a749e" : CC[i % 6]); last = f.y - 1; }); if (L.length && !S.rm){ var k = (S.t * .7) % 1; box(X, top + (last - top) * k, 2, 3, "#fffbe0"); } } else L.forEach(function(f){ wire(X, top, f.y - 1, px, "#f0a030"); });
    if (job){ var u = S.rm ? 1 : clamp((S.t - job.t) / .28, 0, 1), y0 = isOrder ? last : top, bk = job.f.bad && S.t - job.f.bad < 9 && S.t - job.f.bad > .3; u = u * u * (3 - 2 * u); if (!bk){ var y = y0 + (job.f.y - 1 - y0) * u; wire(X, y0, y, u > .98 ? px : X + 3, isOrder ? CC[n % 6] : "#f0a030"); } } }
  /* the paper tag hangs on its cable */
  function tagBack(){ if (!cur) return; var x = Math.round(cur.x - V.cw / 2), y = Math.round(cur.y - cur.h / 2), c = y + (cur.h >> 1); box(x - 1, y - 1, V.cw + 2, cur.h + 2, K); box(x, y, V.cw, cur.h, "#fff8e2"); box(x, y, V.cw, 1, "#ffffff"); box(x, y + cur.h - 2, V.cw, 2, "#e6d2a8"); disc(x + 5, c, 2, 2, K); disc(x + 5, c, 1, 1, "#f0a030"); disc(x + V.cw - 6, c, 2, 2, K); disc(x + V.cw - 6, c, 1, 1, "#d8c49a"); var X = Math.max(1, x - 6); box(X - 1, V.yc + 3, 4, c - V.yc - 1, N0); box(X, c - 2, x + 5 - X, 4, N0); box(X, V.yc + 3, 2, c - V.yc - 2, "#f0a030"); box(X, c - 1, x + 5 - X, 2, "#f0a030"); }
  function beam(){ if (V.ys < 26) return; var x0 = V.cx + 9, y0 = V.ys - 9, y1 = lamp.y, g = S.g, i; if (y1 - y0 < 18 || V.party) return; g.globalAlpha = .1; for (i = 0; i < y1 - y0; i++){ var k = i / (y1 - y0), w = 2 + k * 30; box(x0 + (lamp.x - x0) * k - w, y0 + i, w * 2, 1, "#ffe9a0"); } g.globalAlpha = 1; }
  function torch(){ var x = Math.round(V.cx + 7), y = Math.round(V.ys - 10), dn = lamp.y > V.ys + 6; if (dn){ ob(x, y, 3, 4, "#e0503a"); ob(x - 1, y + 5, 5, 2, "#ffe9a0"); } else { ob(x, y, 4, 3, "#e0503a"); ob(x - 3, y - 1, 2, 5, "#ffe9a0"); } }
  G.draw = function(g){ var W = S.W, ys = Math.round(V.ys), L = [], b, party = V.party, bad = since("bad"), rt = since("right"), big = !rack.length; V.rn = W > 260 ? 5 : W > 170 ? 3 : 2; V.rx = W - 3 - V.rn * 21;  V.wx = Math.round(W > 170 ? W * .36 + 1 : 60); V.cx = Math.round(Math.min(V.rx - 15, V.wx + 50)); if (V.cx - V.wx < 27) V.wx = V.cx - 27; V.lx = 84;
    g.drawImage(A.still(S, "wwall", wall, W, UP), 0, ys - UP); g.drawImage(A.still(S, "wfloor", floor, W, S.H + 20), 0, ys);
    if (ys < 26 && !big){ cabinet(); rack.forEach(function(f){ if (!f.on || f.dark) face(f); }); A.light(S, V.dk, [[lamp.x, lamp.y, 46, "#ffe07a"]], "#141a4c"); A.use(g); rack.forEach(function(f){ if (f.on && !f.dark || f.bad && S.t - f.bad < 1.1) face(f); }); tagBack(); return; }
    var wy = ys - 72; if (wy > 5){ windowBox(29, wy, 40, 32); L.push([49, wy + 16, 32, V.sun > .5 ? "#ffd0a0" : "#8fb4ff"]); }
    if (ys > 104) shelf(95, ys - 80); if (ys > 128) clock(48, ys - 98);
    if (ys > 66){ cord(V.rx + 8, ys - 49, W * .74, -2, 7, "#59a8e0"); cord(V.rx + 30, ys - 49, W * .91, -2, -3, "#e0503a"); }
    racks(ys); b = bulb(ys); if (b) L.push(b); L.push(stove(6, ys)); if (W > 170 || ys > 0) table(29, ys); rug(ys); A.use(g);
    /* the morning sun on the floor */ if (V.sun > .5 && big){ g.globalAlpha = .2; [0, 1].forEach(function(k){ for (var i = 0; i < 34; i++) box(40 + k * 24 + i * .7, ys + 16 + i, 20, 1, "#fff0b0"); }); g.globalAlpha = 1; }
    var hop = !S.rm && rt < .4 ? Math.round(Math.sin(rt / .4 * Math.PI) * 6) : 0, fy = ys + (big ? 8 : 0), mode = party ? "happy" : B.phase === "play" && since("fail") < 1.8 ? "oops" : rt < 1.2 ? "happy" : bad < 1.3 && B.phase === "play" ? "oops" : "rest";
    S.critter("wolf", mode, V.wx, fy, {fx: party && ys > 60}); S.chick(bad < 1.2 ? "sad" : party ? "cheer" : rt < .9 ? "happy" : "rest", V.cx, fy, {dy: hop}); A.use(g);
    if (big && (B.phase === "lost" || at.end)){ mug(V.cx + 9, fy + 1, "#e0a030"); steam(V.cx + 12, fy - 8); }
    else if (!party) torch();
    /* the flashlight and the darkness */
    L.push([V.wx + 4, fy - 12, 36], [V.cx, fy - 9, 26]); if (!party) L.push([lamp.x, lamp.y, big ? 34 : 46, "#ffe07a"]); V.on > 0 && L.push([V.rx + V.rn * 10, ys - 26, Math.round(14 + V.on * 30), "#8ff0b0"]);
    cabinet(); if (!big) rack.forEach(function(f){ if (!f.on || f.dark) face(f); });
    var dk = V.dk; if (flick()) dk = Math.min(.8, dk + .2); if (!S.rm && since("fail") < .5) dk = Math.floor(since("fail") * 16) % 2 ? .3 : .82; A.light(S, dk, L, "#141a4c"); A.use(g);
    racks(ys, true); if (big) return; rack.forEach(function(f){ if (f.on && !f.dark || f.bad && S.t - f.bad < 1.1) face(f); }); beam(); tagBack(); wires(); };
  return G; }});
})(window);
