/* The boss of Living and Working Abroad (Dec 2026): Duchess the goose at her office window, "Papers, please!".
   order: every step is a paper in the player's folder. Hand her the next one: she looks at it closely, then STAMP.
   match: a form lies on her desk; hand over the paper that belongs to it.
   Round 1: like this. Round 2: she files every stamped paper away at once (order), or gives the papers back, so that there is no easy last one (match).
   Round 3: a paper of somebody else has got in between; it goes into the lost and found box.
   A mistake: HONK! Everything on the desk jumps, the queue wakes up, and the papers land in another order. */
(function(root){
"use strict";
var K = "#3b2419";
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
/* one honk: a short crack up, then a long nasal note that sags a little */
function honk(t, d, m, v){ T(230 * m, t, .07, "sawtooth", .13 * v, 415 * m); T(415 * m, t + .06, d, "sawtooth", .15 * v, 330 * m); T(622 * m, t + .06, d * .9, "square", .05 * v, 500 * m); T(208 * m, t + .06, d, "triangle", .2 * v, 166 * m); N(t, .07, .2 * v, 1800); }
var snd = {
  slide: function(){ N(0, .16, .2, 5200); T(520, .02, .1, "sine", .06, 780); },
  look: function(){ T(1180, 0, .05, "sine", .1, 1300); T(1180, .1, .05, "sine", .08, 1400); },
  thump: function(){ T(150, 0, .2, "triangle", .7, 62); N(0, .07, .5, 1300); T(300, .005, .06, "triangle", .25, 160); N(.05, .05, .12, 4200); },
  flap: function(){ for (var i = 0; i < 5; i++) N(i * .075, .06, .2, 4400 - i * 400); },
  file: function(){ N(0, .12, .16, 3600); T(190, .14, .08, "triangle", .3, 110); N(.14, .05, .24, 1500); },
  ding: function(t){ T(1568, t || 0, .4, "sine", .1); T(3136, t || 0, .22, "sine", .035); },
  honk: function(k){ if (k === 1) honk(0, .62, .94, 1); else { honk(0, .3, 1, 1); if (k === 2){ honk(.3, .16, 1.12, .8); honk(.5, .16, .9, .8); honk(.7, .4, 1.04, .9); } } snd.ding(.08); snd.ding(.3); },
  echo: function(k){ [0, .13, .24].slice(0, k === 2 ? 3 : 1).forEach(function(t, i){ T(620 + i * 90, t, .1, "triangle", .13, 500 + i * 70); }); }
};

/* ---------- small pixel letters for signs, and the big ones of the HONK ---------- */
var F = {P: "##.#.###.#..#..", A: ".#.#.####.##.#", E: "####..##.#..###", R: "##.#.###.#.##.#", S: ".###...#...###.", L: "#..#..#..#..###", O: "####.##.##.####", N: "#..###.##.###..##..#", K: "#.##.###.#.##.#", W: "#...##...##.#.##.#.#.#.#.", C: ".###..#..#...##", M: "#...###.###.#.##...##...#", D: "##.#.##.##.###.", I: "###.#..#..#.###", T: "###.#..#..#..#.", U: "#.##.##.##.####", Q: "####.##.####..#", H: "#.##.#####.##.#", F: "####..##.#..#..", B: "##.#.###.#.###.", G: ".###..#.##.#.##", Y: "#.##.#.#..#..#.", V: "#.##.##.##.#.#.", "!": "###.#", "?": "##...#.#.....#.", ",": ".....  ", ".": "....#", h: "#..#..##.#.##.#", o: "......####.####", n: "......##.#.##.#", k: "#..#..#.###.#.#"};
F.A = ".#.#.#####.##.#";
function wid(c){ return c === " " ? 2 : c === "," ? 2 : (F[c] || "###############").length / 5; }
function wide(t){ var w = -1, i; for (i = 0; i < t.length; i++) w += wid(t[i]) + 1; return w; }
function write(A, t, x, y, c, s){ s = s || 1; x = Math.round(x); for (var i = 0; i < t.length; i++){ var q = t[i], w = wid(q), G = F[q]; if (q === ","){ A.box(x + s, y + 4 * s, s, s, c); A.box(x, y + 5 * s, s, s, c); } else if (G) for (var j = 0; j < G.length; j++) if (G[j] === "#") A.box(x + j % w * s, y + (j / w | 0) * s, s, s, c); x += (w + 1) * s; } }
var BIG = {H: ["##..##", "##..##", "##..##", "######", "######", "##..##", "##..##", "##..##"], O: [".####.", "######", "##..##", "##..##", "##..##", "##..##", "######", ".####."], N: ["##...##", "###..##", "####.##", "#######", "##.####", "##..###", "##...##", "##...##"], K: ["##..###", "##.###.", "#####..", "####...", "####...", "#####..", "##.###.", "##..###"], "!": ["###", "###", "###", "###", ".#.", "...", "###", "###"]};
function bigWide(t, s){ var w = 0, i; for (i = 0; i < t.length; i++) w += BIG[t[i]][0].length + 1; return (w - 1) * s; }
function big(A, ch, x, y, s){ var G = BIG[ch], h = G.length, w = G[0].length, i, j; x = Math.round(x); y = Math.round(y); function on(i, j){ return j >= 0 && j < h && G[j][i] === "#"; }
  for (j = 0; j < h; j++) for (i = 0; i < w; i++) if (on(i, j)) A.box(x + i * s - 2, y + j * s - 2, s + 4, s + 6, K);
  for (j = 0; j < h; j++) for (i = 0; i < w; i++) if (on(i, j)){ A.box(x + i * s, y + j * s, s, s, j < 3 ? "#ffd65c" : j < 5 ? "#ffb43c" : "#f28434"); if (!on(i, j - 1)) A.box(x + i * s, y + j * s, s, 1, "#fff6d0"); if (!on(i, j + 1)) A.box(x + i * s, y + j * s + s - 1, s, 1, "#c4523a"); } }

/* ---------- whose paper is it? ----------
   For each exercise: papers from other exercises of the unit that can't belong to it (read and chosen by hand, Dec 2026; the start of the text is enough). If nothing is listed, or a text has changed, round 3 has no foreign paper. */
var STRAY = {
  "b1u1-l1-x1": {"b1u1-l1-x3": "Put a review date", "b1u1-l2-x2": "What is it like to work outside", "b1u1-l4-x1": "Parents with a baby", "b1u1-l5-x6": "Two people who live"},
  "b1u1-l1-x3": {"b1u1-l2-x2": "What is it like to work outside", "b1u1-l4-x1": "Parents with a baby", "b1u1-l5-x6": "The nursing council"},
  "b1u1-l2-x2": {"b1u1-l1-x1": "“I use my training", "b1u1-l1-x3": "Write down the big reason", "b1u1-l4-x1": "A person who wants to take one course", "b1u1-l5-x6": "The employer, in writing"},
  "b1u1-l4-x1": {"b1u1-l1-x1": "“I can save 100 units", "b1u1-l1-x3": "Put a review date", "b1u1-l2-x2": "What is it like to work outside", "b1u1-l5-x6": "The nursing council"},
  "b1u1-l5-x6": {"b1u1-l1-x1": "“I finish at five", "b1u1-l1-x3": "Put a review date", "b1u1-l2-x2": "What is it like to work outside"},
  "b1u2-l1-x1": {"b1u2-l3-x4": "Scan everything", "b1u2-l4-x1": "A patient friend", "b1u2-l4-x2": "Ask for the full name"},
  "b1u2-l2-x1": {"b1u2-l1-x1": "How long the line was", "b1u2-l3-x1": "Certified copy", "b1u2-l3-x4": "Order the police certificate", "b1u2-l4-x1": "A patient friend", "b1u2-l4-x2": "Contact the adviser"},
  "b1u2-l3-x1": {"b1u2-l1-x1": "How long the line was", "b1u2-l2-x1": "May I leave for that long", "b1u2-l4-x1": "A lawyer or a free legal", "b1u2-l4-x2": "Ask for a written contract"},
  "b1u2-l3-x4": {"b1u2-l1-x1": "How long the line was", "b1u2-l2-x1": "May I leave for that long", "b1u2-l4-x1": "A patient friend", "b1u2-l4-x2": "Contact the adviser"},
  "b1u2-l4-x1": {"b1u2-l1-x1": "How long the line was", "b1u2-l2-x1": "May I leave for that long", "b1u2-l3-x4": "Read the age limit", "b1u2-l4-x2": "Ask for the full name"},
  "b1u2-l4-x2": {"b1u2-l1-x1": "How long the line was", "b1u2-l2-x1": "May I leave for that long", "b1u2-l3-x1": "Certified copy", "b1u2-l3-x4": "Order the police certificate", "b1u2-l4-x1": "A patient friend"},
  "b1u3-l1-x2": {"b1u3-l2-x2": "May this person live and work", "b1u3-l2-x3": "Ask the old school", "b1u3-l3-x3": "June 5", "b1u3-l4-x4": "You do, always", "b1u3-l5-x1": "Sick days", "b1u3-l5-x6": "Resign from the old job"},
  "b1u3-l1-x3": {"b1u3-l2-x2": "Which level here", "b1u3-l2-x3": "Ask the old school", "b1u3-l3-x3": "June 5", "b1u3-l4-x4": "You do, always", "b1u3-l5-x1": "Sick days", "b1u3-l6-x6": "“How exciting!"},
  "b1u3-l2-x2": {"b1u3-l1-x2": "Tells you what an ordinary day", "b1u3-l1-x3": "Copy the employer’s exact name", "b1u3-l3-x3": "June 5", "b1u3-l4-x4": "You do, always", "b1u3-l5-x1": "Sick days", "b1u3-l5-x6": "Read the offer", "b1u3-l6-x6": "“How exciting!"},
  "b1u3-l2-x3": {"b1u3-l1-x2": "Tells you what an ordinary day", "b1u3-l2-x2": "Can this person do our job", "b1u3-l3-x3": "June 5", "b1u3-l4-x4": "You do, always", "b1u3-l5-x1": "Sick days", "b1u3-l6-x6": "“How exciting!"},
  "b1u3-l3-x3": {"b1u3-l1-x2": "Tells you what an ordinary day", "b1u3-l1-x3": "Copy the employer’s exact name", "b1u3-l2-x2": "May this person live and work", "b1u3-l2-x3": "Read its list of papers", "b1u3-l4-x4": "You do, always", "b1u3-l5-x1": "Sick days", "b1u3-l5-x6": "Receive the permit", "b1u3-l6-x6": "“How exciting!"},
  "b1u3-l4-x4": {"b1u3-l1-x2": "Tells you what an ordinary day", "b1u3-l2-x2": "Which level here", "b1u3-l2-x3": "Ask the old school", "b1u3-l3-x3": "June 5", "b1u3-l5-x1": "Sick days", "b1u3-l5-x6": "Resign from the old job", "b1u3-l6-x6": "“How exciting!"},
  "b1u3-l5-x1": {"b1u3-l1-x2": "Tells you what an ordinary day", "b1u3-l1-x3": "Copy the employer’s exact name", "b1u3-l2-x2": "Which level here", "b1u3-l2-x3": "Ask the old school", "b1u3-l3-x3": "June 5", "b1u3-l4-x4": "Yes, here it is", "b1u3-l6-x6": "“How exciting!"},
  "b1u3-l5-x6": {"b1u3-l1-x2": "Tells you what an ordinary day", "b1u3-l2-x2": "Which level here", "b1u3-l3-x3": "June 5", "b1u3-l4-x4": "You do, always", "b1u3-l6-x6": "“How exciting!"},
  "b1u3-l6-x6": {"b1u3-l1-x2": "Tells you what an ordinary day", "b1u3-l2-x2": "Which level here", "b1u3-l2-x3": "Ask the old school", "b1u3-l3-x3": "June 5", "b1u3-l4-x4": "You do, always"},
  "b1u4-l2-x1": {"b1u4-l4-x1": "“Here since May"},
  "b1u4-l2-x2": {"b1u4-l4-x1": "“For my pay"},
  "b1u4-l4-x1": {"b1u4-l2-x1": "Seeing a doctor"},
  "b1u4-l6-x3": {"b1u4-l2-x1": "Seeing a doctor", "b1u4-l4-x1": "“For my pay"},
  "b1u5-l1-x3": {"b1u5-l2-x1": "The emergency number", "b1u5-l2-x6": "Look up the organization", "b1u5-l4-x1": "Double tax", "b1u5-l5-x5": "Asking for a pension", "b1u5-l6-x3": "Money"},
  "b1u5-l1-x6": {"b1u5-l2-x1": "A club, choir", "b1u5-l4-x1": "Double tax", "b1u5-l5-x5": "Asking for a pension", "b1u5-l6-x3": "Money"},
  "b1u5-l2-x1": {"b1u5-l1-x3": "The nurse writes it down", "b1u5-l1-x6": "“Could you say it more slowly", "b1u5-l4-x1": "Double tax", "b1u5-l5-x5": "Asking for a pension"},
  "b1u5-l2-x6": {"b1u5-l1-x3": "The manager corrects it", "b1u5-l4-x1": "Double tax", "b1u5-l5-x5": "Looking for a new home"},
  "b1u5-l4-x1": {"b1u5-l1-x3": "The nurse writes it down", "b1u5-l1-x6": "“Could you say it more slowly", "b1u5-l2-x1": "A club, choir", "b1u5-l2-x6": "Describe the problem", "b1u5-l5-x5": "A new school or clinic"},
  "b1u5-l5-x5": {"b1u5-l1-x3": "The manager corrects it", "b1u5-l1-x6": "“Could you say it more slowly", "b1u5-l2-x1": "A club, choir", "b1u5-l2-x6": "Describe the problem", "b1u5-l4-x1": "Double tax"},
  "b1u5-l6-x3": {"b1u5-l1-x3": "The manager corrects it", "b1u5-l1-x6": "“Could you say it more slowly", "b1u5-l2-x1": "A club, choir", "b1u5-l5-x5": "A new school or clinic"}
};
function papersOf(x){ return x.type === "order" ? x.items.map(function(i){ return i.t; }) : x.pairs.map(function(p){ return p[1]; }); }
/* a foreign paper for round 3, best from an exercise that is not in this game at all: so it was no right answer a minute ago */
function stray(ex, all){ var M = STRAY[ex.id] || {}, U = root.ICA && root.ICA.unitById && root.ICA.unitById[ex.id.split("-")[0]], more = []; try { more = U ? root.AdvBoss.pool(U, "goose").map(function(q){ return q.x; }) : []; } catch(e){}
  function from(L){ var C = []; L.forEach(function(o){ if (o.id === ex.id || !M[o.id]) return; var t = papersOf(o).filter(function(q){ return q.indexOf(M[o.id]) === 0; })[0]; if (t && papersOf(ex).indexOf(t) < 0) C.push({t: t, q: o.q}); }); return C[Math.floor(Math.random() * C.length)] || null; }
  return from(more.filter(function(o){ return all.every(function(e){ return e.id !== o.id; }); })) || from(all); }

var LINES = {hello: "“Honk! I’m Duchess, and this is my desk. Everything here is in perfect order. Now let’s see if your papers are, too!”", go: "Here they are!",
  next: ["", ""], lose: "“That was your last egg, but I have three new ones. We’ll pick up the papers and start this round again.”",
  later: "“Very well! I’ll sit here and look important until you come back.”", bye: "“Your papers were perfect! I was so happy that I almost cried, but I didn’t want to get them wet.”"};

root.AdvBoss.add("goose", {
  /* on the map: her office in the book town (owner, 25 Dec 2026) */
  land: {h: 72, draw: function(A, CP, cx, y){ var K = "#3b2419", i, j; CP.shadow(cx, y, 40, 4); A.ob(cx - 34, y - 42, 68, 42, "#f3e2b8"); for (j = 0; j < 4; j++) for (i = 0; i < 9; i++) if ((i + j) % 2) A.box(cx - 32 + i * 7, y - 38 + j * 10, 4, 1, "#e2cc96"); for (i = 0; i < 13; i++){ var q = Math.round(i * 1.7); A.box(cx - 38 + q - 1, y - 43 - i - 1, 76 - q * 2 + 2, 2, K); } for (i = 0; i < 13; i++){ q = Math.round(i * 1.7); A.box(cx - 38 + q, y - 43 - i, 76 - q * 2, 1, i % 4 === 3 ? "#24555c" : "#2f6b74"); }
    A.disc(cx, y - 49, 6, 6, K); A.disc(cx, y - 49, 5, 5, "#fffcf4"); A.box(cx, y - 53, 1, 5, K); A.box(cx, y - 49, 3, 1, K);
    A.ob(cx - 30, y - 29, 60, 9, "#a8543a"); A.box(cx - 30, y - 29, 60, 1, "#d98a68"); [-23, -16, -9, -2, 5, 12, 19].forEach(function(p, k){ A.box(cx + p, y - 26, k % 2 ? 5 : 4, 3, "#ffe9b0"); });
    A.ob(cx - 7, y - 18, 14, 18, "#5a3826"); A.box(cx - 5, y - 16, 10, 7, "#a6daf3"); A.box(cx + 3, y - 6, 1, 2, "#ffd65c"); [-28, 12].forEach(function(p){ A.ob(cx + p, y - 17, 16, 10, "#3f7a80"); A.box(cx + p + 2, y - 15, 5, 1, "#8fc4c8"); A.box(cx + p + 2, y - 13, 3, 1, "#8fc4c8"); A.ob(cx + p - 1, y - 7, 18, 3, "#8c5c3e"); });
    [-43, 40].forEach(function(p){ A.disc(cx + p, y - 13, 5, 5, K); A.disc(cx + p, y - 13, 4, 4, "#4f9460"); A.disc(cx + p, y - 20, 4, 4, K); A.disc(cx + p, y - 20, 3, 3, "#68ad74"); A.ob(cx + p - 3, y - 7, 7, 6, "#c0603c"); }); }},
title: "Papers, please!", types: ["order", "match"],
  /* measured in px, as the papers really are: all of them, her tray and the smallest window have to fit above the text */
  fit: function(x){ var P = root.AdvPick, w = Math.min(root.innerWidth || 390, 600), h = root.innerHeight || 780, sm = w < 360, low = h < 641, m = x.type === "match", n = m ? x.pairs.length : x.items.length, L, s, q; if (n < 3 || n > 6 || m && n > 5) return 9;
    L = m ? x.pairs.map(function(p){ return p[1]; }).concat([x.pairs.reduce(function(a, p){ return P.len(p[0]) > P.len(a) ? p[0] : a; }, "")]) : x.items.map(function(i){ return i.t; });
    q = 1 + P.lines(x.q, (w - (w < 375 && low ? 26 : 130)) / (low ? 8 : 8.8)); q = Math.max(low ? 96 : 112, (low ? 27 : 34) + q * (low ? 21 : 24));
    s = h - 64 - q - 12 - 26 - (m ? 14 : 0) - P.sum(L.map(function(t){ return Math.max(44, P.lines(t, (Math.min(w, 500) - 62) * (sm ? .128 : .11)) * (sm ? 20 : 24) + 10) + (sm ? 6 : 8); })); return s < 78 ? 9 : s < 130 ? 2 : 1; },
  good: function(X){ return !!stray(X[2], X); },
  lines: LINES,
  make: function(S, B, H){
  var LOW = 42;   /* the lowest her window may get: under this, her head would be cut off */
  function floor0(){ return S.floor() - 7; }   /* the name tag stands a little above the text */
  var A = H.A, md = H.md, clamp = H.clamp, G = {}, V = {ys: null, base: 0, gap: 4, pad: 0, fold: 0, desk: 0}, ex = null, R = 0, isOrder = true, its = [], n = 0, total = 0, hand = [], tray = [], old = [], form = null, forms = [], odd = null, armed = false, boxL = null, miss = 0, misses = 0, drag = null, sw = 0, top = null, over = 0;
  var at = {honk: -9, kind: 0, stamp: -9, look: -9, right: -9, file: -9, echo: -9, box: -9, end: 0}, desk = null, pile = 0, feathers = [], idle = 1.4;
  var Z1 = H.cast(1, {wide: 21, tall: 22, not: ["goose", "hen", "hedgehog"]}), ZZ = Z1.concat(H.cast(S.W > 240 ? 5 : 2, {wide: 25, tall: 22, not: ["goose", "hen", "hedgehog"].concat(Z1), cameo: true})).sort(function(a, b){ return H.CR.size(a)[0] - H.CR.size(b)[0]; }), LINE = H.cast(3, {wide: 28, not: ["goose"].concat(ZZ), cameo: true});
  H.css("goose", ".adv-l.gp,.adv-l.gs,.adv-l.gf{max-width:none;margin:0;will-change:auto}.adv-l.gp{background:#fffdf4;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e2d6bc,inset 0 3px 0 #fff;touch-action:none;cursor:grab;padding:4px 16px 7px}.adv-l.gp::after{content:\"\";position:absolute;right:0;top:0;width:8px;height:8px;background:#e6c98a;box-shadow:-3px 0 0 #3b2419,0 3px 0 #3b2419,-3px 3px 0 #3b2419}.adv-l.gp.up{z-index:3;cursor:grabbing;background:#fff3c8}.adv-l.gp.arm{background:#ffeec0}.adv button.adv-l.gp{animation:none}.adv button.adv-l.gp:focus-visible{outline-offset:2px;z-index:2}"
    + ".adv-l.gs{background:#e4f3d0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #b4d49a,inset 0 3px 0 #f6fdec;padding:4px 38px 7px}.adv-l.gs>i{position:absolute;left:7px;top:50%;width:24px;height:24px;margin-top:-14px;box-sizing:border-box;border:3px solid #c4402e;border-radius:50%;color:#b03424;font:700 15px/18px \"Comic Relief\",sans-serif;font-style:normal;text-align:center;transform:rotate(-9deg)}.adv.sm .adv-l.gs{padding:3px 34px 6px}.adv.sm .adv-l.gs>i{left:5px}.adv.sm .adv-l.gp{padding:3px 14px 6px}"
    + ".adv-l.gf{background:#e6f1fa;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #b8d0e4,inset 0 3px 0 #fff;padding:5px 14px 9px}.adv-l.gf em{display:block;font:700 13px/1.2 \"Silkscreen\",\"Comic Relief\",sans-serif;font-style:normal;color:#34608f;margin:1px 0 3px}.adv-l.gf u{display:block;text-decoration:none;align-self:stretch;height:20px;margin:5px 6px 1px;box-sizing:border-box;border:2px dashed #5a86b0;background:#f8fcff;color:#5a86b0;font:700 14px/16px \"Comic Relief\",sans-serif}.adv.sm .adv-l.gf{padding:3px 12px 7px}.adv.sm .adv-l.gf u{display:none}.adv.sm .adv-l.gf em{margin:0}"
    + ".adv .adv-stage .adv-l.gb{margin:0;min-width:0;background:#d9a86c;box-shadow:inset 0 -4px 0 #b8844a,inset 0 3px 0 #efc88e;padding:4px 6px 7px;font-size:15px;line-height:1.12}.adv .adv-stage .adv-l.gb.sel{background:#ffd65c;box-shadow:inset 0 -4px 0 #e0a030,inset 0 3px 0 #fff0b0}.adv-bub small.gq{display:block;margin-top:5px;font-weight:700;font-size:.88em;line-height:1.35}.gtop{position:absolute;left:0;top:0;pointer-events:none;z-index:4}");
  LINES.next[0] = B.exs[1].type === "order" ? "“Very neat! In the next round, I’ll put every paper away as soon as I’ve stamped it. You’ll have to remember which step comes next.”" : "“Very neat! In the next round, you get every paper back after I’ve stamped it, so you can’t just hand me the one that’s left.”";
  var guest = stray(B.exs[2], B.exs); LINES.next[1] = guest ? "“Very good! In the last round, one of your papers belongs to somebody else. Find it, and put it in the lost and found box.”" : "“Very good! There’s one more form, and it’s my favorite. I even ironed it!”";
  S.small(false);

  /* ---------- one round ---------- */
  G.start = function(x, round, again){ ex = x; R = round; isOrder = ex.type === "order"; its = isOrder ? ex.items : ex.pairs; total = its.length; n = 0; hand = []; tray = []; old = []; form = null; armed = false; boxL = null; miss = 0; drag = null; desk = null; pile = 0; at.stamp = at.look = at.right = at.honk = at.file = at.box = at.echo = -9; at.end = 0; over = 0; layer();
    S.small(S.W < 180 || S.H < 215); forms = H.shuffle(its.map(function(q, i){ return i; })); odd = R === 2 ? guest : null;
    var tell = isOrder ? R === 0 ? "The first step first, please!" : "I put each paper away, so remember where you are!" : R === 0 ? "The right paper for each form!" : "You get every paper back!"; if (R === 2) tell = odd ? "One of these isn’t yours. Put it in the box!" : isOrder ? "I put each paper away, so remember where you are!" : "The right paper for each form!";
    S.ask("<b>" + md(ex.q) + "</b><br>“" + tell + "”");
    var P = its.map(function(q, i){ return {i: i, t: isOrder ? q.t : q[1]}; }); if (odd) P.push({i: -1, t: odd.t, odd: true}); deal(P); P.forEach(paper);
    if (odd){ boxL = S.lab("<span>Lost and<br>found</span>", "gb", tapBox, "Lost and found box"); boxL.el.setAttribute("aria-pressed", "false"); }
    if (!isOrder) newForm(); sizes();
    /* a very small phone has no room for all the papers: she already has the first one, or two */
    function room(){ return floor0() - need() >= LOW + 2; }
    if (!room()){ var end = odd ? "One isn’t yours!" : "Go on, please!", q = "<b>" + md(ex.q) + "</b><br>“"; while (!room() && n < 2 && hand.length > 3){ var f = hand.filter(isRight)[0]; hand.splice(hand.indexOf(f), 1); f.l.off(); n = ++pile; if (!isOrder){ form.l.off(); newForm(); } else if (n === 1){ S.ask(q + "I have step 1: " + md(its[0].t) + ". " + end + "”"); if (!room()) S.ask(q + "I have step 1. " + end + "”"); } else S.ask(q + "I have steps 1 and 2. " + end + "”"); } }
    var dlg = S.g.canvas.closest(".adv"); if (dlg) dlg.focus({preventScroll: true});   /* the button that was pressed is gone: the keyboard starts here again */
    V.fresh = true; };
  /* any order but the right one, and after a honk another one than before */
  function deal(P){ var o = P.map(function(q){ return q; }), k = 0, s; do { s = H.shuffle(o); } while (k++ < 40 && o.length > 1 && (s.every(function(q, i){ return q === P[i]; }) || isOrder && s.length > 2 && s.filter(function(q){ return !q.odd; }).every(function(q, i, L){ return !i || L[i - 1].i < q.i; }))); s.forEach(function(q, i){ P[i] = q; }); }
  function paper(q){ var f = {i: q.i, t: q.t, odd: !!q.odd, x: 0, y: 0, k: 1, r: 0, ph: Math.random()}; f.l = S.lab(H.word(q.t), "gp", function(){ tap(f); }); hands(f); hand.push(f); }
  function stamped(i, html){ var f = {i: i, x: 0, y: 0, k: 1, r: 0}; f.l = S.lab("<i>" + (i + 1) + "</i>" + (html || H.word(its[i].t)), "gs"); return f; }
  function newForm(){ var p = its[forms[n]]; form = {x: 0, y: 0, k: 1, r: 0, i: forms[n]}; form.l = S.lab("<em>Form " + (n + 1) + " of " + total + "</em>" + H.word(p[0]) + "<u>?</u>", "gf"); size(form); }
  function layer(){ top = document.createElement("canvas"); top.className = "gtop"; top.setAttribute("aria-hidden", "true"); top.setAttribute("data-free", ""); var ui = S.g.canvas.parentNode.querySelector(".adv-ui"); if (ui) ui.appendChild(top); }

  /* ---------- where everything goes: her window at the top, then her tray, then the player's folder ---------- */
  function size(f){ var e = f.l.el; e.style.height = ""; e.style.width = Math.round(V.w * S.z) + "px"; f.l.w = e.offsetWidth; f.l.h = e.offsetHeight; f.h0 = Math.max(Math.ceil(44 / S.z), Math.ceil(f.l.h / S.z)); high(f); }
  function high(f){ f.h = f.h0 + V.pad; f.l.el.style.height = f.h * S.z + "px"; f.l.w = Math.round(V.w * S.z); f.l.h = f.h * S.z; }
  function sum(L){ return L.reduce(function(a, f){ return a + f.h + V.gap; }, 0); }
  function tiny(){ return S.H < 260; }
  function trayNow(){ return isOrder ? tray : form ? [form] : []; }
  function need(){ var t = trayNow(); return (t.length ? 5 + sum(t) : 0) + (hand.length ? 9 + sum(hand) : 0); }
  function all(){ return hand.concat(tray, form ? [form] : []); }
  function sizes(){ S.small(S.W < 180 || S.H < 215); V.w = Math.min(S.W - 14, 236); V.pad = 0; V.gap = tiny() ? 3 : 4; all().forEach(size); }
  G.lay = function(){ var W = S.W; V.x0 = Math.round(W < 180 ? W - 90 : W - 104); V.dw = W - 5 - V.x0; if (top){ top.width = W; top.height = S.H; top.style.width = W * S.z + "px"; top.style.height = S.H * S.z + "px"; } S.stills = {};
    if (ex && all().length){ if (drag) letGo(); sizes(); var c = total + (isOrder ? 0 : 1) + (odd ? 1 : 0), fl = floor0(), tall = Math.max.apply(null, hand.concat(tray).map(function(f){ return f.h; }).concat([22])), free;
      free = fl - 58 - 14 - (hand.length ? sum(hand) : 0) - (c - hand.length) * (tall + 4); if (free > 0){ V.pad = clamp(Math.floor(free * .22 / c), 0, 5); V.gap += clamp(Math.floor(free * .2 / c), 0, 4); all().forEach(high); }
      V.base = clamp(fl - 16 - c * (tall + V.pad + V.gap), 58, 128); }
    if (boxL){ boxL.fit(40); boxL.w = boxL.el.offsetWidth; }
    goals(); if (V.ys == null || S.rm || !V.fresh) snap(); if (V.fresh){ V.fresh = false; if (!S.rm) enter(); else snap(); } put(); };
  function goals(){ var fl = floor0(), y, t = trayNow(), L = need();
    if (S.over || B.phase === "end") V.ty = clamp(fl - 68, 44, Math.max(44, Math.min(150, fl * .62))); else if (!L) V.ty = clamp(Math.round(fl * .6), 44, 176); else { var keep = isOrder ? (R === 0 || over ? 9 : 1) : 9; if (!over) while (isOrder && tray.length && (tray.length > keep || fl - need() < LOW)) shelve(tray.shift()); t = trayNow(); V.ty = clamp(fl - need(), LOW, Math.max(LOW, V.base)); }
    y = V.ty + 1; V.tt = y; if (t.length){ y += 5; t.forEach(function(f){ f.tx = S.W / 2; f.ty = y + f.h / 2; y += f.h + V.gap; }); } V.tf = hand.length ? y + (t.length ? 1 : 0) : over || !L ? S.H + 12 : y + 1; y = V.tf + 7; hand.forEach(function(f){ f.tx = S.W / 2; f.ty = y + f.h / 2; y += f.h + V.gap; }); }
  function snap(){ V.ys = V.ty; V.yf = V.tf; V.yt = V.tt; all().forEach(function(f){ if (!f.go && !(drag && drag.f === f)){ f.x = f.tx; f.y = f.ty; f.k = 1; f.r = 0; } }); }
  function enter(){ V.yf = S.H + 10; hand.forEach(function(f, i){ f.x = f.tx; f.y = S.H + 20 + i * 22; }); tray.concat(form ? [form] : []).forEach(function(f){ f.x = f.tx; f.y = f.ty; }); snd.flap(); }
  /* a stamped paper leaves the tray: into the drawer of the desk */
  function shelve(f){ f.l.el.setAttribute("data-free", ""); if (S.rm || V.quick){ f.l.off(); return; } old.push(f); at.file = S.t; fly(f, .3, drawer, .12, 8, function(){ f.l.off(); old.splice(old.indexOf(f), 1); snd.file(); }); }
  function put(){ all().concat(old).forEach(function(f){ var L = f.l, e = L.el; e.style.transform = "translate(" + Math.round(f.x * S.z - L.w / 2) + "px," + Math.round(f.y * S.z - L.h / 2) + "px)" + (f.r ? " rotate(" + f.r.toFixed(1) + "deg)" : "") + (f.k !== 1 ? " scale(" + f.k.toFixed(3) + ")" : ""); }); if (boxL) boxL.at(V.bx, V.ys - 11 - boxL.ah() / 2 - (V.boxUp || 0)); }

  /* ---------- flying papers ---------- */
  function spot(){ return [V.gx - 19, V.ys - V.front - 6]; }
  function drawer(){ return [V.x0 + V.dw * .72, V.ys - V.front / 2 + 2]; }
  function boxTop(){ return [V.bx, V.ys - 34]; }
  function fly(f, d, to, k, arc, fn, spin){ f.l.el.setAttribute("data-free", ""); if (S.rm){ f.go = null; if (typeof to === "function"){ var q = to(); f.x = q[0]; f.y = q[1]; f.k = k; } else { f.x = f.tx; f.y = f.ty; f.k = k; } f.r = 0; if (fn) fn(); f.l.el.removeAttribute("data-free"); return; } f.go = {t: 0, d: d, x: f.x, y: f.y, k0: f.k, k1: k, r: f.r, to: to, arc: arc, fn: fn, spin: spin || 0}; }
  function ease(k){ k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }
  function move(f, dt){ var q = f.go, k, e, t; if (q){ q.t += dt; if (q.t < 0) return; k = Math.min(1, q.t / q.d); e = ease(k); t = typeof q.to === "function" ? q.to() : [f.tx, f.ty]; f.x = q.x + (t[0] - q.x) * e; f.y = q.y + (t[1] - q.y) * e - Math.sin(k * Math.PI) * q.arc; f.k = q.k0 + (q.k1 - q.k0) * e; f.r = q.r * (1 - e) + Math.sin(k * Math.PI * 2) * q.spin; if (k === 1){ f.go = null; f.r = 0; f.l.el.removeAttribute("data-free"); if (q.fn) q.fn(); } }
    else if (!(drag && drag.f === f && drag.on)){ e = Math.min(1, dt * 14); f.x += (f.tx - f.x) * e; f.y += (f.ty - f.y) * e; if (Math.abs(f.y - f.ty) < .4) f.y = f.ty; if (Math.abs(f.x - f.tx) < .4) f.x = f.tx; } }

  /* ---------- hands: tap, drag, keys ---------- */
  function tap(f){ if (hand.indexOf(f) < 0 || drag && drag.on) return; if (armed) toBox(f); else give(f); }
  function tapBox(){ if (!odd || drag && drag.on) return; if (at.box > 0){ H.snd.tap(); S.say("All the other papers are yours. Nothing else goes into the box."); return; } if (hand.length === 1){ toBox(hand[0]); return; } arm(!armed); H.snd.tap(); if (armed) S.say("Which paper isn’t yours? Tap it, and it goes into the box."); }
  function arm(on){ armed = on; if (!boxL) return; boxL.cls("gb" + (on ? " sel" : "")); boxL.el.setAttribute("aria-pressed", on ? "true" : "false"); hand.forEach(function(f){ f.l.el.classList.toggle("arm", on); }); }
  function hands(f){ var e = f.l.el;
    e.addEventListener("pointerdown", function(v){ if (S.busy || S.titled || S.over || drag || v.button || B.phase !== "play") return; drag = {f: f, id: v.pointerId, x: v.clientX, y: v.clientY, fx: f.x, fy: f.y, on: false}; try { e.setPointerCapture(v.pointerId); } catch(x){} });
    e.addEventListener("pointermove", function(v){ if (!drag || drag.f !== f || drag.id !== v.pointerId) return; var dx = v.clientX - drag.x, dy = v.clientY - drag.y; if (!drag.on){ if (Math.abs(dx) + Math.abs(dy) < 8) return; drag.on = true; S.again(); snd.slide(); e.classList.add("up"); e.setAttribute("data-free", ""); } f.x = drag.fx + dx / S.z; f.y = drag.fy + dy / S.z; drag.px = v.clientX; drag.py = v.clientY; var r = S.g.canvas.getBoundingClientRect(), py = (v.clientY - r.top) / S.z; f.k = clamp(1 - (V.yf - py) / 60, .45, 1); f.r = clamp(dx * .04, -5, 5); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function(k){ e.addEventListener(k, function(v){ if (drag && drag.f === f && drag.id === v.pointerId) letGo(k === "pointerup"); }); });
    e.addEventListener("click", function(v){ if (Date.now() - sw < 300){ v.stopImmediatePropagation(); v.preventDefault(); } }, true); }
  function letGo(ok){ var d = drag, f = d.f, r, x, y; drag = null; if (!d.on) return; sw = Date.now(); f.l.el.classList.remove("up"); f.l.el.removeAttribute("data-free"); r = S.g.canvas.getBoundingClientRect(); x = (d.px - r.left) / S.z; y = (d.py - r.top) / S.z;
    if (ok && !S.busy && y < V.yf - 2){ if (boxL && at.box < 0 && y < V.ys + 6 && x < V.bx + 28){ toBox(f); return; } if (y < V.ys + 6 || y < V.yf - 8){ if (armed) arm(false); give(f); return; } } back(f); }
  function back(f){ f.k = 1; f.r = 0; H.snd.back(); if (S.rm){ f.x = f.tx; f.y = f.ty; } }
  /* the buttons keep the order they have in the folder; the focus stays with the player */
  function tabs(){ var me = document.activeElement, ui; if (!hand.length) return; ui = hand[0].l.el.parentNode; hand.forEach(function(f){ if (f.l.el !== me) ui.appendChild(f.l.el); }); if (boxL && boxL.el !== me) ui.appendChild(boxL.el); }
  function refocus(had){ if (!had) return; var f = hand[0]; if (f) f.l.el.focus({preventScroll: true}); }

  /* the explanation with the question under it. Too long for this phone: without the question, and at last only the short one */
  function under(){ return '<small class="gq">' + (n >= total && hand.length ? "There’s one paper left. Where does it belong?" : md(ex.q)) + "</small>"; }
  function fits(){ var t = trayNow(), last = t[t.length - 1]; return floor0() - (last ? 5 + last.h + V.gap : 0) - (hand.length ? 9 + sum(hand) : 0) >= (tiny() ? LOW : 64); }
  function tell(mood, long, short){ S.say(long + under(), mood); if (!fits()) S.say(long, mood); if (!fits() && short) S.say(short, mood); }

  /* ---------- over the counter ---------- */
  function isRight(f){ return !f.odd && (isOrder ? its[f.i].t === its[n].t : its[f.i][1] === its[forms[n]][1]); }
  function give(f){ S.busy = true; f.had = document.activeElement === f.l.el; f.l.el.classList.add("up"); snd.slide(); var ok = isRight(f);
    fly(f, .24, spot, .11, 12, function(){ f.l.el.style.visibility = "hidden"; desk = {f: f, ok: ok, t: S.t}; at.look = S.t; snd.look(); });
    if (ok){ S.after(.44, function(){ at.stamp = S.t; }); S.after(.56, function(){ snd.thump(); if (desk) desk.ink = true; var p = spot(); S.burst(p[0], p[1], ["#fffcf0", "#e6d2a8", "#c4402e"], 9); }); S.after(.74, function(){ file(f); }); }
    else S.after(.5, function(){ scold(f, false); }); }
  function file(f){ var p = spot(), j = n, why = isOrder ? its[n].why : its[forms[n]][2], k; desk = null; at.right = S.t; miss = 0; n++; pile = n; f.l.el.classList.remove("up"); H.snd.good(n);
    if (isOrder || R !== 1){ hand.splice(hand.indexOf(f), 1); f.l.off(); }
    else { f.l.el.style.visibility = ""; f.x = p[0]; f.y = p[1]; f.k = .11; fly(f, .26, null, 1, 6); }
    if (isOrder){ k = stamped(j); size(k); k.x = p[0]; k.y = p[1]; k.k = .11; tray.push(k); goals(); if (S.rm){ k.x = k.tx; k.y = k.ty; k.k = 1; } else if (tray.indexOf(k) > -1) fly(k, .26, null, 1, 0); tell("yay", "<b>Step " + n + ".</b> " + md(why || "That’s right.")); }
    else { var q = form, pr = its[q.i], s = "<b>" + md(pr[0]) + " → " + md(pr[1]) + "</b>"; form = null; if (S.rm) q.l.off(); else { old.push(q); fly(q, .2, drawer, .12, 4, function(){ q.l.off(); old.splice(old.indexOf(q), 1); }); at.file = S.t; } if (n < total){ newForm(); goals(); form.x = form.tx; form.y = form.ty; } tell("yay", s + (why ? "<br>" + md(why) : ""), why ? "<b>Right!</b> " + md(why) : ""); }
    goals(); if (S.rm) snap(); refocus(f.had); f.had = false; tabs();
    if (n === total && hand.length && odd && isOrder) S.after(.3, function(){ S.busy = false; }); else S.after(.26, function(){ if (n < total || odd && hand.length) S.busy = false; else finish(why); }); }
  /* the wrong paper. A beat of silence, and then */
  function scold(f, wasBox){ var why, w = isOrder ? its[Math.min(n, total - 1)] : its[forms[Math.min(n, total - 1)]], hint = isOrder ? w.why : w[2], ok; miss++; misses++;
    if (wasBox) why = "**“HONK!”** That one is yours. " + (isOrder ? "It’s one of your steps." : "One of my forms needs it.");
    else if (f.odd) why = "**“HONK!”** That one isn’t yours! It’s from another file: “" + odd.q + "”";
    else if (n >= total) why = "**“HONK!”** I have everything I need.";
    else if (miss > 1) why = (isOrder ? "**“HONK!”** Step " + (n + 1) + " is this one: **" + w.t + "**. " : "**“HONK!”** This form needs: **" + w[1] + "**. ") + (hint || "");
    else why = isOrder ? "**“HONK!”** Not yet. " + (hint ? (tiny() ? "Hint: " : "A hint for step " + (n + 1) + ": ") + hint : "What has to come first?") : "**“HONK!”** That’s for another form. " + (hint ? (tiny() ? "Hint: " : "A hint for this one: ") + hint : "Read it once more.");
    at.kind = B.eggs === 1 ? 2 : misses % 2 ? 0 : 1; at.honk = S.t; at.look = -9; snd.honk(at.kind); ok = B.miss(why, under()); if (ok && !fits()) S.say(md(why), "oops"); if (ok && !fits()) S.say(md(f.odd ? "**“HONK!”** That one isn’t yours!" : wasBox || !hint ? why : "**“HONK!”** " + hint), "oops"); B.face("rest", .1); desk = null; if (armed) arm(false); feather();
    f.l.el.style.visibility = ""; f.l.el.classList.remove("up"); S.after(at.kind === 2 ? 1.7 : .95, function(){ at.echo = S.t; snd.echo(at.kind); });
    if (!ok){ S.after(.75, function(){}); snd.flap(); toss(true); return; }
    deal(hand); tabs(); goals(); snd.flap(); toss(false); S.after(.68, function(){ S.busy = false; H.snd.step(); if (f.had) f.l.el.focus({preventScroll: true}); f.had = false; }); }
  function toss(away){ hand.forEach(function(q, i){ if (S.rm){ if (!away){ q.x = q.tx; q.y = q.ty; q.k = 1; } } else if (away) fly(q, .85 + i * .05, function(){ return [S.W / 2 + (i % 2 ? 60 : -60), S.H + 60]; }, .8, 90 + i * 9, null, i % 2 ? 26 : -22); else fly(q, .5 + (i * 7 % 4) * .045, null, 1, 34 + (i * 5 % 3) * 12, null, (i % 2 ? 1 : -1) * (9 + i % 3 * 5)); });
    if (away){ S.after(1, wipeAll); if (S.rm) wipeAll(); } }
  function wipeAll(){ hand.concat(tray, old, form ? [form] : []).forEach(function(f){ f.l.off(); }); hand = []; tray = []; old = []; form = null; if (boxL){ boxL.off(); boxL = null; } goals(); if (S.rm) snap(); }
  function feather(){ if (S.rm) return; for (var i = 0; i < 5; i++) feathers.push({x: V.gx + (i % 2 ? 12 : -12), y: V.ys - 44, vx: (i % 2 ? 1 : -1) * (18 + Math.random() * 34), vy: -44 - Math.random() * 26, l: 2 + Math.random() * .8, p: Math.random() * 6}); }
  /* the foreign paper goes into the box */
  function toBox(f){ if (armed) arm(false); S.busy = true; f.had = document.activeElement === f.l.el || boxL && document.activeElement === boxL.el; f.l.el.classList.add("up"); snd.slide();
    if (!f.odd){ fly(f, .24, boxTop, .11, 14, function(){ f.l.el.style.visibility = "hidden"; }); S.after(.42, function(){ scold(f, true); }); return; }
    fly(f, .3, boxTop, .11, 20, function(){ hand.splice(hand.indexOf(f), 1); f.l.off(); at.box = at.right = S.t; H.snd.wood(); H.snd.good(3); miss = 0; S.q = "<b>" + md(ex.q) + "</b><br>“Thank you! And now the others.”"; tell("yay", "<b>“That one isn’t mine.”</b> Well spotted! It’s from another file: " + md(odd.q), "<b>“That one isn’t mine.”</b> Well spotted!"); refocus(f.had); goals(); S.after(.35, function(){ if (n < total) S.busy = false; else finish("“That one isn’t mine.” Right! It’s from another file."); }); }); }
  /* the round is solved: she hands back the whole file, in order, if there is room for it */
  function finish(why){ S.busy = true; var w = why ? md(why) : ""; if (R === B.total - 1){ wipeAll(); at.end = S.t; S.after(1.05, function(){ snd.thump(); S.burst(S.W / 2 + 24, V.ys + 36, ["#e0503a", "#f6968c", "#fffcf0"], 16); H.snd.peeps(); }); }
    B.clear(w); if (R === B.total - 1) return; var had = tray.slice(); V.quick = true; tray = []; hand.forEach(function(f){ f.l.off(); }); hand = []; if (boxL){ boxL.off(); boxL = null; } if (form) form.l.off(); form = null; had.forEach(function(f){ f.l.off(); });
    if (isOrder){ V.pad = 0; V.gap = tiny() ? 3 : 4; over = 1; tray = its.map(function(q, i){ var f = stamped(i); size(f); return f; }); if (floor0() - need() < 44){ tray.forEach(function(f){ f.l.off(); }); tray = []; over = 0; } else V.base = clamp(floor0() - need(), 44, 110); }
    V.quick = false; goals(); if (S.rm) snap(); else tray.forEach(function(f){ f.x = f.tx; f.y = f.ty; }); }
  G.next = function(){ if (!ex || S.busy || drag || !hand.length) return null; var f; if (n < total){ if (armed) return boxL.el; f = hand.filter(isRight)[0]; return f ? f.l.el : null; } if (hand.length === 1) return boxL.el; if (!armed) return boxL.el; f = hand.filter(function(q){ return q.odd; })[0]; return f ? f.l.el : null; };
  G.wrong = function(){ if (!ex || S.busy || drag) return null; if (armed) return boxL.el; var f = hand.filter(function(q){ return q.odd; })[0] || hand.filter(function(q){ return !isRight(q); })[0]; return f ? f.l.el : null; };
  G.step = function(dt){ var e; if (V.ys == null) return; goals(); if (S.rm) snap(); else { e = Math.min(1, dt * 9); V.ys += (V.ty - V.ys) * e; V.yf += (V.tf - V.yf) * e; V.yt = V.ys + 1; if (Math.abs(V.ys - V.ty) < .4) V.ys = V.ty; if (Math.abs(V.yf - V.tf) < .4) V.yf = V.tf; all().concat(old).forEach(function(f){ move(f, dt); }); }
    feathers = feathers.filter(function(f){ f.l -= dt; f.vy = Math.min(16, f.vy + 90 * dt); f.vx *= 1 - dt * 1.2; f.x += (f.vx + (f.vy > 8 ? Math.sin(S.t * 5 + f.p) * 16 : 0)) * dt; f.y += f.vy * dt; return f.l > 0; });
    if (!S.rm && B.phase === "hello"){ idle -= dt; if (idle < 0){ idle = 2.8; at.stamp = S.t; } } put(); };

  /* ---------- the picture ---------- */
  var box = A.box, ob = A.ob, disc = A.disc, UP = 210;
  /* a round thing without little noses, and a jagged shape with clean pixel edges */
  function ball(x, y, q, c){ x = Math.round(x); y = Math.round(y); for (var j = -q; j <= q; j++){ var w = Math.floor(Math.sqrt((q + .45) * (q + .45) - j * j) - .05); if (q > 1) w = Math.min(w, Math.abs(j) === q ? Math.max(1, Math.ceil(q * .45)) : q); box(x - w, y + j, 2 * w + 1, 1, c); } }
  function spiky(cx, cy, rx, ry, c){ var n = 18, P = [], i, y, a, k, X; for (i = 0; i < n * 2; i++){ a = i * Math.PI / n + .09; a += .2 * Math.sin(2 * a); k = i % 2 ? .78 : 1 + (i % 3) * .05; P.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
    for (y = Math.floor(cy - ry * 1.12); y <= cy + ry * 1.12; y++){ X = []; for (i = 0; i < P.length; i++){ var p = P[i], q = P[(i + 1) % P.length]; if (p[1] <= y !== q[1] <= y) X.push(p[0] + (y - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); } X.sort(function(a, b){ return a - b; }); for (i = 0; i + 1 < X.length; i += 2) if (X[i + 1] - X[i] >= .5) box(X[i], y, Math.max(1, Math.round(X[i + 1] - Math.round(X[i]))), 1, c); } }
  function since(k){ return S.t - at[k]; }
  /* two bounces after a honk */
  function jump(d, h){ if (S.rm) return 0; var u = since("honk") - d; if (at.kind === 2 && u > .78) u -= .78; return u < 0 || u > .56 ? 0 : u < .36 ? Math.round(Math.sin(u / .36 * Math.PI) * h) : Math.round(Math.sin((u - .36) / .2 * Math.PI) * h * .3); }
  function jolt(){ var u = since("stamp") - .12; return S.rm || u < 0 || u > .16 ? 0 : u < .06 ? 2 : -1; }
  function wall(){ var W = S.W + 8, i, j; box(0, 0, W, UP, "#fbe8c0"); for (i = 0; i < W; i += 12){ box(i, 0, 6, UP, "#f7dfb0"); } for (j = 8; j < UP - 26; j += 16) for (i = 0; i < W; i += 12){ var o = (j / 16 | 0) % 2 * 12; if ((i + o) % 24 === 0){ box(i + 8, j, 2, 2, "#eec98c"); box(i + 7, j + 1, 4, 1, "#eec98c"); } }
    box(0, UP - 25, W, 25, "#8dbb9a"); for (i = 2; i < W; i += 18){ box(i, UP - 19, 14, 12, "#7aa98a"); box(i, UP - 19, 14, 1, "#66957a"); box(i, UP - 8, 14, 1, "#a8d0b0"); box(i + 13, UP - 19, 1, 12, "#9ac8a6"); } box(0, UP - 27, W, 1, K); box(0, UP - 26, W, 3, "#c98f5c"); box(0, UP - 26, W, 1, "#ecc48e"); box(0, UP - 23, W, 1, K); box(0, UP - 4, W, 4, "#a8744a"); box(0, UP - 5, W, 1, "#5c8a70"); box(0, UP - 4, W, 1, "#c98f5c"); }
  function floor(){ var W = S.W, i, j, H0 = S.H + 20; for (j = 0; j < H0; j += 14) for (i = -7; i < W; i += 14){ var d = ((i + 7) / 14 + j / 14) % 2; box(i, j, 14, 14, d ? "#ecd6ae" : "#dfc290"); box(i, j, 14, 1, d ? "#f6e6c6" : "#e8cfa2"); box(i, j, 1, 14, d ? "#f2dfba" : "#e4c898"); } box(0, 0, W, 1, K); box(0, 1, W, 3, "rgba(59,36,25,.22)"); }
  function windowBox(x, y, w, h){ ob(x - 2, y - 2, w + 4, h + 4, "#c98f5c"); box(x - 2, y - 2, w + 4, 1, "#ecc48e"); ob(x, y, w, h, "#a6daf3"); box(x, y + h * .5, w, h * .5 + .5, "#d1ecf8"); var g = A.g(); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); H.P.cloud(x + 4 + (S.rm ? 0 : (S.t * 1.5) % (w + 30) - 24), y + 7); /* autumn, as in her town (owner, 25 Dec 2026) */ box(x, y + h - 5, w, 5, "#9cc487"); box(x, y + h - 5, w, 1, "#b7d9a0"); [[.16, 7, "#c96a30", "#e08a42"], [.86, 8, "#b84a38", "#d2634a"], [.5, 6, "#cc9a30", "#e4b848"]].forEach(function(t){ var tx = Math.round(x + w * t[0]), r = t[1], ty = Math.round(y + h - 6 - r); A.ob(tx - 1, ty + r - 2, 2, 6, "#8c5c3e"); A.disc(tx, ty, r + 1, r + 1, K); A.disc(tx, ty, r, r, t[2]); A.disc(tx - 1, ty - 1, r - 2, r - 2, t[3]); box(tx - 3, ty - 3, 2, 1, "#f6d878"); }); if (!S.rm) [0, 1].forEach(function(i){ var k = (S.t * .16 + i * .5) % 1; box(x + w * (.25 + i * .4) + Math.sin(k * 9 + i) * 3, y + 6 + k * (h - 8), 2, 1, i ? "#e4b848" : "#d2634a"); }); g.restore(); box(x + (w >> 1), y, 1, h, K); box(x, y + (h >> 1), w, 1, K); ob(x - 4, y + h + 3, w + 8, 2, "#ecc48e"); }
  function clock(x, y){ var u = since("honk"), a = !S.rm && u < 1 ? u * 26 : S.rm ? 1 : S.t * .25, b = !S.rm && u < 1 ? -u * 14 : 4; ball(x, y, 9, K); ball(x, y, 8, "#c4523a"); ball(x, y, 6, "#fffcf0"); [[0, -5], [5, 0], [0, 5], [-5, 0]].forEach(function(q){ box(x + q[0], y + q[1], 1, 1, K); }); for (var i = 0; i < 5; i++) box(x + Math.sin(a) * i, y - Math.cos(a) * i, 1, 1, K); for (i = 0; i < 3; i++) box(x + Math.sin(b) * i, y - Math.cos(b) * i, 1, 1, "#c4523a"); }
  function sign(t, cx, y, c, ink, tilt){ var L = t.split("|"), w = Math.max.apply(null, L.map(wide)) + 8, h = L.length * 8 + 5, x = Math.round(cx - w / 2); box(cx, y - 5 + (tilt || 0), 1, 5, K); ob(x, y, w, h, c); box(x, y, w, 1, "rgba(255,255,255,.5)"); L.forEach(function(q, i){ write(A, q, cx - wide(q) / 2, y + 4 + i * 8, ink); }); return h; }
  /* seven little bars for a digit */
  var SEG = ["1110111", "0010010", "1011101", "1011011", "0111010", "1101011", "1101111", "1010010", "1111111", "1111011"];
  function digit(d, x, y, c){ var s = SEG[d]; [[1, 0, 3, 1], [0, 1, 1, 3], [4, 1, 1, 3], [1, 4, 3, 1], [0, 5, 1, 3], [4, 5, 1, 3], [1, 8, 3, 1]].forEach(function(q, i){ box(x + q[0], y + q[1], q[2], q[3], s[i] === "1" ? c : "#4a2a24"); }); }
  function display(x, y){ var d = B.phase === "play" ? Math.min(n + 1, total) : 0, hk = since("honk") < .9, c = hk ? "#ff7a5c" : "#ffd65c"; y -= jump(.05, 4); ob(x - 11, y, 22, 15, "#5a3826"); box(x - 11, y, 22, 1, "#8c5c3e"); box(x - 9, y + 2, 18, 11, "#2b1a12"); if (hk && !S.rm){ if (Math.floor(S.t * 10) % 2) [-4, 0, 4].forEach(function(q){ box(x + q - 1, y + 4, 2, 5, c); box(x + q - 1, y + 10, 2, 1, c); }); } else { digit(0, x - 7, y + 3, c); digit(d, x + 2, y + 3, c); } }
  function binders(x, y, w, seed){ var C = ["#d9644a", "#e0a030", "#4a7fb5", "#5e9e58", "#8a5a9e", "#fff1d6"], i = 0, X = x; while (X < x + w - 4){ var k = A.hash(i, seed), h = 9 + Math.floor(k * 3), ww = 4 + (k * 7 | 0) % 2; ob(X, y - h, ww, h, C[(i * 2 + seed) % 6]); box(X, y - h, 1, h, "rgba(255,255,255,.35)"); box(X + 1, y - h + 2, ww - 2, 2, "#fffcf0"); X += ww + 1; i++; if (i % 5 === 4) X += 3; } }
  function booth(ys){ var x = V.x0, w = V.dw, dt = ys - V.front - 12, head = ys - 76, h1 = head > 0 ? head + 12 : 0, i; box(x - 1, h1 - 1, w + 2, dt - h1 + 2, K); box(x, h1, w, dt - h1, "#3f7a80"); for (i = x + 5; i < x + w; i += 9) box(i, h1, 1, dt - h1, "#376d74"); box(x, h1, w, 3, "#2f6068");
    /* a shelf behind her, and the certificate she gave herself */ var sy = dt - 17; if (sy - 14 >= 0){ ob(x + 5, sy, Math.round(w * .32), 2, "#c98f5c"); binders(x + 6, sy - 1, Math.round(w * .32) - 1, 3); } if (dt >= 30){ var cx = Math.round(x + w * .84); ob(cx - 7, dt - 29, 14, 11, "#e0a030"); box(cx - 5, dt - 27, 10, 7, "#fffdf4"); box(cx - 3, dt - 26, 6, 1, "#c4a77c"); box(cx - 3, dt - 24, 4, 1, "#c4a77c"); box(cx + 2, dt - 23, 2, 2, "#e0503a"); }
    if (head > 0){ [x - 2, x + w - 1].forEach(function(q){ ob(q, head + 8, 3, dt - head - 4, "#a8543a"); box(q, head + 8, 1, dt - head - 4, "#cf7a58"); }); var hy = head - jump(.02, 5); box(x, head + 6, w, 6, "#2f6068"); ob(x - 5, hy, w + 9, 12, "#a8543a"); box(x - 5, hy, w + 9, 1, "#d98a68"); box(x - 5, hy + 10, w + 9, 2, "#85402c"); write(A, "PAPERS, PLEASE!", x + w / 2 - wide("PAPERS, PLEASE!") / 2, hy + 3, "#ffe9b0"); }
    else [x - 2, x + w - 1].forEach(function(q){ ob(q, -2, 3, dt + 4, "#a8543a"); box(q, -2, 1, dt + 4, "#cf7a58"); }); }
  function glass(ys){ var g = A.g(), x = V.x0 + 2, w = V.dw - 4, dt = ys - V.front - 12, t0 = ys - 76 > 0 ? ys - 63 : 0, wob = since("honk") < .5 && !S.rm ? Math.round(Math.sin(S.t * 60)) : 0, i; g.globalAlpha = .2; for (i = 0; i < dt - t0; i++){ var X = x + w * .2 - i * .5 + wob; if (X >= x && X + 5 < x + w) box(X, t0 + i, 5, 1, "#fff"); X += 9; if (X >= x && X + 2 < x + w) box(X, t0 + i, 2, 1, "#fff"); X = x + w - 4 - i * .5 + wob; if (X + 4 < x + w) box(X, t0 + i, 4, 1, "#fff"); } g.globalAlpha = 1; }
  function stampTool(x, y, hot){ x = Math.round(x); y = Math.round(y); ob(x - 1, y - 11, 3, 6, "#c98f5c"); ball(x, y - 13, 3, K); ball(x, y - 13, 2, "#c98f5c"); box(x - 1, y - 15, 2, 1, "#f6dcb0"); ob(x - 5, y - 5, 11, 4, "#8c5c3e"); box(x - 5, y - 5, 11, 1, "#c08a5c"); ob(x - 5, y - 1, 11, 1, "#e0503a"); }
  function mini(x, y, ink){ x = Math.round(x); y = Math.round(y); ob(x - 8, y - 5, 16, 11, "#fffdf4"); box(x - 8, y + 5, 16, 1, "#e2d6bc"); [-3, -1, 1].forEach(function(q, i){ box(x - 6, y + q, i === 2 ? 6 : 11, 1, "#c4a77c"); }); if (ink){ ball(x + 3, y, 4, "#c4402e"); ball(x + 3, y, 3, "#fffdf4"); box(x + 2, y - 1, 3, 3, "#c4402e"); } }
  function deskTop(ys){ var x = V.x0 - 3, w = V.dw + 6, f = V.front, y = ys - f - 12 + jolt() - jump(0, 6), i, u; ob(x, y, w, 12, "#b8683f"); box(x, y, w, 1, "#dc9468"); ob(x + 3, y + 2, w - 6, 8, "#4f8a5c"); box(x + 3, y + 2, w - 6, 1, "#6fae78"); box(x + 3, y + 9, w - 6, 1, "#3f7049");
    ob(x + 1, y + 13, w - 2, f - 1, "#9a4f32"); box(x + 1, y + 13, w - 2, 1, "#7a3b24"); u = since("file"); var op = !S.rm && u < .5 ? Math.round(Math.sin(clamp(u / .5, 0, 1) * Math.PI) * 4) : 0, dw = Math.floor((w - 12) / 2), dh = f - 7;
    for (i = 0; i < 2; i++){ var dx = x + 4 + i * (dw + 4), o = i ? op : 0; if (o) box(dx - 1, y + 15, dw + 2, o + 2, "#2b1a12"); ob(dx, y + 16 + o, dw, Math.max(3, dh), "#b8683f"); box(dx, y + 16 + o, dw, 1, "#dc9468"); if (f > 11) { box(dx + dw / 2 - 5, y + 15 + o + Math.ceil(dh / 2), 10, 3, K); box(dx + dw / 2 - 4, y + 15 + o + Math.ceil(dh / 2), 8, 1, "#ffd65c"); } else box(dx + dw / 2 - 4, y + 17 + o, 8, 1, "#ffd65c"); } }
  function deskThings(ys){ var y = ys - V.front - 1 + jolt(), x = V.x0, b = jump(.03, 13), r = since("honk"), sp = spot(), u = since("stamp"), sx = V.gx + 13, sy = y - 3, k, hold = B.phase === "hello" || !ex;
    /* the bell */ var by = y - 3 - b, bx = x + 7 + (r < .7 && !S.rm ? Math.round(Math.sin(S.t * 50)) : 0); box(bx - 5, by, 11, 2, K); box(bx - 4, by, 9, 1, "#8c5c3e"); disc(bx, by - 2, 4, 3, K); disc(bx, by - 2, 3, 2, "#ffd65c"); box(bx - 2, by - 4, 1, 2, "#fff6d0"); box(bx, by - 7, 1, 2, K);
    if (r < .8 && !S.rm) [[-9, -6], [9, -6], [-10, -1], [10, -1]].forEach(function(q){ box(bx + q[0], by + q[1], 2, 1, "#c4402e"); });
    /* the pile of stamped papers */ var px = x + V.dw - 12, pn = hold ? 3 : R ? 1 : Math.min(6, 1 + pile), pj = jump(.06, 9), i; ob(px - 9, y - 3, 18, 3, "#8c5c3e"); box(px - 9, y - 3, 18, 1, "#c08a5c"); for (i = 0; i < pn; i++) ob(px - 7 + (i * 3) % 2, y - 5 - i * 2 - (pj ? Math.round(pj * (i + 1) / pn) : 0), 14, 1, i % 2 ? "#fffdf4" : "#f1e6cc");
    if (hold && B.phase === "hello") mini(sp[0], sp[1], u > .12 && u < 9); if (desk && !desk.f.go) mini(sp[0], sp[1], desk.ink);
    /* the stamp: up, down, thump, and back to its place */ if (!S.rm && u < .44){ if (u < .08){ k = ease(u / .08); sx += (sp[0] + 3 - sx) * k; sy += (sp[1] - 15 - sy) * k; } else if (u < .12){ sx = sp[0] + 3; sy = sp[1] - 15 + (u - .08) / .04 * 17; } else if (u < .22){ sx = sp[0] + 3; sy = sp[1] + 2; } else { k = ease((u - .22) / .22); sy = sp[1] + 2 + (y - 3 - sp[1] - 2) * k - Math.sin(k * Math.PI) * 9; sx = sp[0] + 3 + (V.gx + 13 - sp[0] - 3) * k; } } stampTool(sx, sy - jump(.02, 16)); }
  function bench(ys){ var x = V.q0, w = V.q1 - V.q0, i; if (w < 12) return; root.ChickPix.shadow(x + w / 2, ys + 1, w / 2, 2); [x + 3, x + w - 6].forEach(function(q){ ob(q, ys - 7, 3, 8, "#6e4630"); }); ob(x, ys - 9, w, 3, "#c98f5c"); box(x, ys - 9, w, 1, "#ecc48e"); }
  function queue(ys){ V.sit.forEach(function(q, i){ var u = since("honk") - .06 - i * .06, end = B.phase === "between" || B.phase === "end" || S.over, up = u > 0 && u < 6 || since("right") < 1.4 && since("right") > 0 || end || B.phase === "hello" && i === 0, dy = jump(.06 + i * .06, 13), y = ys - 9 - dy, mode = u > 0 && u < 1.5 ? "oops" : end ? "happy" : "rest";
      if (up) S.critter(q.w, mode, q.x, y, {shadow: false, flip: q.f, phase: i * .7, fx: end}); else { var im = H.CR.pose(q.w, "blink"), br = S.rm ? 0 : Math.sin(S.t * 1.7 + i) > .3 ? 1 : 0, g = S.g; A.use(g); if (q.f){ g.save(); g.translate(Math.round(q.x + im.width / 2), Math.round(y - im.height + 1 + br)); g.scale(-1, 1); g.drawImage(im, 0, 0, im.width, im.height - br, 0, 0, im.width, im.height - br); g.restore(); } else g.drawImage(im, 0, 0, im.width, im.height - br, Math.round(q.x - im.width / 2), Math.round(y - im.height + 1 + br), im.width, im.height - br);
        for (var j = 0; j < 2; j++){ var z = S.rm ? .3 + j * .4 : (S.t * .45 + j * .5 + i * .37) % 1; g.globalAlpha = Math.min(1, (1 - z) * 2.2); zed(q.x + 6 + z * 5 + Math.sin(z * 7) * 2, y - im.height + 2 - z * 11, z > .45 ? 4 : 3); g.globalAlpha = 1; } } A.use(S.g); }); }
  function zed(x, y, s){ x = Math.round(x); y = Math.round(y); box(x, y, s, 1, "#5b4a8a"); for (var i = 1; i < s - 1; i++) box(x + s - 1 - i, y + i, 1, 1, "#5b4a8a"); box(x, y + s - 1, s, 1, "#5b4a8a"); }
  function bubble(t, x, y){ var w = wide(t) + 7; x = clamp(Math.round(x - w / 2), 2, S.W - w - 2); y = Math.round(y); ob(x, y - 11, w, 10, "#fffcf0"); box(x + (w >> 1) - 1, y - 1, 3, 1, "#fffcf0"); box(x + (w >> 1) - 1, y, 1, 2, K); box(x + (w >> 1), y, 1, 1, "#fffcf0"); box(x + (w >> 1) + 1, y, 1, 1, K); box(x + (w >> 1), y + 1, 1, 1, K); write(A, t, x + 4, y - 9, K); }
  function lostBox(ys){ var w = boxL.aw(), h = boxL.ah(), u = since("box"), sq = !S.rm && u < .3 ? Math.round(Math.sin(u / .3 * Math.PI) * 2) : 0, x, y; V.boxUp = jump(.05, 7); x = Math.round(V.bx - w / 2); y = Math.round(ys - 11 - h - V.boxUp); ob(x + 1, y - 5, w - 2, 5, "#4a2e20"); box(x + 1, y - 5, w - 2, 1, "#6e4630"); if (at.box > 0) ob(V.bx - 6, y - 7, 11, 5, "#fffdf4"); ob(x - 1 - sq, y - 3 + sq, 5, 3, "#efc88e"); ob(x + w - 4 + sq, y - 3 + sq, 5, 3, "#efc88e"); box(x - 1, y - 1, w + 2, h + 2, K); box(x, y, w, h, armed ? "#ffd65c" : "#d9a86c"); }
  /* her tray and the player's folder, behind the words */
  function trayBox(){ var t = trayNow(), y = Math.round(V.yt); if (!t.length || B.phase === "hello") return; var y1 = Math.round(Math.max(V.yf, 0)), last = t[t.length - 1], b = hand.length ? y1 : over ? S.H + 4 : Math.round(last.ty + last.h / 2 + 5); if (b - y < 6) return; box(0, y - 1, S.W, b - y + 2, K); box(0, y, S.W, b - y, "#b8683f"); box(0, y, S.W, 1, "#dc9468"); box(0, b - 2, S.W, 2, "#8c4a2e"); box(3, y + 2, S.W - 6, b - y - 5, "#9a4f32"); }
  function folder(){ var y = Math.round(V.yf), W = S.W; if (y > S.H + 6) return; box(0, y - 1, W, S.H - y + 6, K); box(0, y, W, S.H - y + 6, "#e8c478"); box(0, y, W, 2, "#f8e0a8"); box(0, y + 2, 2, S.H, "#f2d490"); box(W - 2, y + 2, 2, S.H, "#d2a858"); for (var i = 0; i < 3; i++) box(0, y + 4 + i, 0, 1, "#d2a858"); for (var j = y + 12; j < S.H; j += 13) for (i = (j / 13 | 0) % 2 * 9 + 5; i < W - 4; i += 18) box(i, j, 2, 1, "#dcb466"); }
  /* in front of the window, while there are no papers: the way to her desk, and the end of the line */
  function hall(ys){ var c = V.x0 - 12, y = ys + 8, i, fl = S.floor(); if (V.yf <= ys + 12) return; var rw = 38, x = Math.round(c - rw / 2); box(x - 1, ys + 5, rw + 2, S.H, K); box(x, ys + 6, rw, S.H, "#7a5a8e"); box(x + 3, ys + 9, rw - 6, S.H, "#c0a8cc"); box(x + 5, ys + 11, rw - 10, S.H, "#8e6ca4"); for (i = ys + 19; i < S.H; i += 16){ box(c - 1, i, 3, 1, "#c0a8cc"); box(c, i - 1, 1, 3, "#c0a8cc"); }
    if (fl - ys < 40) return; rope(x - 9, ys + 26, S.H + 30, -1); rope(x + rw + 8, ys + 26, S.H + 30, 1); if (fl - ys > 52 && !(at.end && S.W < 190)) plant(S.W - 24, ys + 46); if (at.end) return;
    LINE.forEach(function(q, k){ var qy = ys + 35 + k * 29; if (qy > fl - 11) return; var h = since("honk"); S.critter(q, B.phase === "between" ? "happy" : h > 0 && h < 1.6 ? "oops" : "rest", c, qy - jump(.08 + k * .05, 12), {flip: k % 2 === 1, phase: k * .9, fx: B.phase === "between"}); A.use(S.g); }); }
  /* a little tree, cut into two perfect balls */
  function plant(x, y){ root.ChickPix.shadow(x, y + 1, 9, 2); A.use(S.g); ob(x - 1, y - 24, 2, 14, "#8c5c3e"); [[-20, 8], [-34, 6]].forEach(function(q){ var r = q[1], Y = y + q[0]; ball(x, Y, r, K); ball(x, Y, r - 1, "#4a8a50"); ball(x - 1, Y - 1, r - 2, "#5e9e58"); ball(x - 2, Y - 2, r - 4, "#86c072"); }); ob(x - 7, y - 11, 15, 3, "#d9644a"); box(x - 7, y - 11, 15, 1, "#f0907a"); ob(x - 5, y - 7, 11, 7, "#c4523a"); box(x - 5, y - 7, 2, 7, "#d9644a"); }
  /* gold posts with a red rope, along the side d of the way */
  function rope(x, y0, y1, d){ var y, i; for (y = y0; y < y1; y += 44) for (i = 0; i <= 44; i++){ var q = Math.round(Math.sin(i / 44 * Math.PI) * 5) * d; box(x + q - 1, y - 11 + i, 4, 1, K); } for (y = y0; y < y1; y += 44) for (i = 0; i <= 44; i++){ q = Math.round(Math.sin(i / 44 * Math.PI) * 5) * d; box(x + q, y - 11 + i, 2, 1, i % 6 < 3 ? "#c4402e" : "#e0624e"); }
    for (y = y0; y < y1; y += 44){ root.ChickPix.shadow(x, y + 1, 5, 2); A.use(S.g); ob(x - 3, y - 1, 7, 2, "#b87c1c"); ob(x - 1, y - 14, 3, 12, "#e0a030"); box(x - 1, y - 14, 1, 12, "#fff0b0"); ball(x, y - 16, 2, K); ball(x, y - 16, 1, "#ffd65c"); } }
  /* the visitor's own card, and the stamp with the heart */
  var HEART = [".KKK...KKK.", "KrrrK.KrrrK", "KrhrrKrrrrK", "KrhrrrrrrrK", "KrrrrrrrrrK", ".KrrrrrrrK.", "..KrrrrrK..", "...KrrrK...", "....KrK....", ".....K....."];
  function card(ys){ var u = S.rm ? 9 : since("end"), w = 112, h = 50, k = ease(u / .45), x = Math.round(S.W / 2 - w / 2), y = Math.round(ys + 10 - (1 - k) * 30), s = u - 1.05; if (s > 0 && s < .12) y += 2; var g = S.g; g.globalAlpha = .25; box(x + 3, y + 4, w, h, "#3b2419"); g.globalAlpha = 1; ob(x, y, w, h, "#fffdf4"); box(x, y, w, 11, "#4a7fb5"); box(x, y, w, 1, "#7fb0dc"); box(x, y + h - 2, w, 2, "#e2d6bc"); write(A, "VERY GOOD VISITOR", S.W / 2 - wideV() / 2, y + 3, "#fffcf0");
    ob(x + 5, y + 16, 28, 28, "#cfe6b0"); S.chick("happy", x + 19, y + 42, {}); A.use(g); [[40, 18, 22], [40, 24, 16], [40, 30, 20], [40, 36, 12]].forEach(function(q){ box(x + q[0], y + q[1], q[2], 2, "#d8c8a4"); });
    if (s > 0 || S.rm){ var hx = x + 70, hy = y + 15; HEART.forEach(function(r, j){ for (var i = 0; i < r.length; i++) if (r[i] !== ".") box(hx + i * 3, hy + j * 3, 3, 3, r[i] === "K" ? "#b03424" : r[i] === "h" ? "#ffb8a8" : "#e0503a"); }); }
    if (!S.rm && s > -.3 && s < .55){ var q = s < -.12 ? ease((s + .3) / .18) : s < 0 ? 1 : 1, yy = s < -.12 ? y - 40 + q * 14 : s < 0 ? y - 26 + (s + .12) / .12 * 54 : s < .1 ? y + 28 : y + 28 - ease((s - .1) / .45) * 90; bigStamp(x + 86, yy); } }
  function wideV(){ return wide("VERY GOOD VISITOR"); }
  function bigStamp(x, y){ x = Math.round(x); y = Math.round(y); ob(x - 4, y - 34, 9, 18, "#c98f5c"); box(x - 3, y - 34, 2, 18, "#ecc48e"); ball(x, y - 38, 8, K); ball(x, y - 38, 7, "#c98f5c"); box(x - 4, y - 42, 5, 2, "#ecc48e"); ob(x - 17, y - 17, 35, 9, "#8c5c3e"); box(x - 17, y - 17, 35, 2, "#c08a5c"); ob(x - 16, y - 8, 33, 5, "#e0503a"); }
  /* HONK! Drawn above everything, the words too */
  function shout(){ if (!top || !top.isConnected) return; var g = top.getContext("2d"), u = since("honk"), i; if (top.width !== S.W || top.height !== S.H){ top.width = S.W; top.height = S.H; } g.clearRect(0, 0, S.W, S.H); A.use(g);
    feathers.forEach(function(f){ var x = Math.round(f.x), y = Math.round(f.y), t = Math.sin(S.t * 5 + f.p) > 0; g.globalAlpha = Math.min(1, f.l * 2); H.P.art(t ? ["..KKK..", ".KwwwK.", "KwwwsK.", "KKKKK.K"] : ["..KKK..", ".KwwwK.", ".KswwwK", "K.KKKKK"], x - 3, y - 2, {w: "#fffcf0", s: "#dccfb4"}); g.globalAlpha = 1; });
    var last = at.kind === 2 ? 1.75 : 1.08; if (u >= 0 && u < last){ var t = at.kind === 1 ? "HOOONK!" : "HONK!", s = Math.floor((S.W - 8) / bigWide(t, 1)), cy = V.ys >= 100 ? Math.max(28, V.ys - 74) : V.ys + 26, out = S.rm ? 0 : clamp((u - last + .16) / .16, 0, 1); s = Math.min(s, 5);
      if (at.kind === 2 && (S.rm || u > .3)) [[.24, .62, 2, .3], [.76, .74, 2, .5], [.3, .86, 2, .7], [.72, .5, 2, .4], [.5, .97, 1, .85]].forEach(function(q, j){ if (S.rm || u > q[3]) word("HONK!", S.W * q[0], Math.min(S.floor() - 14, cy + (S.floor() - cy) * (q[1] - .3) * 1.2), q[2], S.rm ? 1 : u - q[3], out); });
      word(t, S.W / 2, cy, s, S.rm ? 1 : u, out); }
    A.use(S.g); }
  function word(t, cx, cy, s, u, out){ var g = A.g(), w = bigWide(t, s), x = cx - w / 2, k = S.rm ? 1 : clamp(u / .09, 0, 1), sh = S.rm || u > .5 ? 0 : Math.round(Math.sin(u * 90) * 2 * (1 - u * 2)), i; if (out >= 1) return; g.globalAlpha = 1 - out; var rx = (w / 2 + s * 4) * k, ry = s * 8.8 * k; rx = Math.min(rx, S.W / 2 + 10); spiky(cx + sh, cy, rx + 3, ry + 4, K); spiky(cx + sh, cy, rx, ry, "#e0503a"); spiky(cx + sh, cy, rx * .93, ry * .85, "#fff1c7");
    for (i = 0; i < t.length; i++){ var d = S.rm ? 1 : clamp((u - i * .028) / .12, 0, 1), up = S.rm ? 0 : (1 - d) * -16 + (u > .15 && u < .75 ? Math.sin(u * 34 + i * 1.3) * 1.6 : 0) - out * 10; if (d > 0) big(A, t[i], x + sh, cy - s * 4 + up + (i % 2 ? s * .5 : -s * .5), s); x += (BIG[t[i]][0].length + 1) * s; } g.globalAlpha = 1; }
  /* who sits on the bench. In round 3 the lost and found box stands on its left end, and one animal keeps the place beside it */
  function seats(){ var x = boxL ? 47 : 4, end = V.x0 - (boxL ? 22 : 25), L = [], w = 0; ZZ.forEach(function(q){ var z = H.CR.size(q)[0]; if (x + w + z + 1 <= end){ L.push({w: q, z: z, x: x + w + z / 2, f: L.length % 2 === 1}); w += z + 1; } }); var free = Math.max(0, end - x - w), pad = L.length ? Math.min(6, free / 2) : 0; L.forEach(function(q){ q.x = Math.round(q.x + pad); }); V.q0 = boxL ? 2 : x - 1; V.q1 = boxL ? Math.min(end, Math.max(48, Math.round(x + w + pad * 2))) : L.length ? Math.round(x + w + pad * 2) : x; if (boxL && !L.length) V.q1 = end; V.sit = L; }
  G.draw = function(g){ var W = S.W, ys = Math.round(V.ys), u = since("honk"), sh = !S.rm && u >= 0 && u < .4 ? Math.round(Math.sin(u * 70) * 3 * (1 - u / .4)) : 0, c = V.x0 - 12, i; V.front = clamp(ys - 35, 9, 17); V.gx = Math.round(V.x0 + V.dw * .58); V.bx = 24; seats(); g.save(); if (sh) g.translate(sh, 0);
    g.drawImage(A.still(S, "gwall", wall, W + 8, UP), -4, ys - UP); g.drawImage(A.still(S, "gfloor", floor, W, S.H + 20), 0, ys);
    if (sh){ g.drawImage(A.still(S, "gfloor", floor, W, S.H + 20), sh > 0 ? -W : W, ys); }
    /* on the wall, whatever fits in whole */
    var wx = 8, ww = Math.min(46, V.x0 - 38); if (ys >= 100) windowBox(wx, ys - 92, ww, 32); if (ys >= 128){ sign("QUIET,|PLEASE", wx + ww / 2, ys - 123 - jump(.04, 7), "#fffcf0", "#b03424"); clock(V.x0 + V.dw / 2, ys - 92); } if (ys >= 104 && ys < 128) clock(V.x0 + V.dw / 2, ys - 92);
    if (ys >= 128){ sign("NO|SNACKS", V.x0 + V.dw / 2 - 31, ys - 101 - jump(.08, 6), "#ffe9b0", K); sign("BE|NEAT!", V.x0 + V.dw / 2 + 31, ys - 101 - jump(.1, 6), "#d6ecc0", K); } if (ys >= 156) [W * .2, W * .72].forEach(function(x){ box(x, 0, 1, ys - 150, K); ob(x - 9, ys - 150, 19, 5, "#c4523a"); box(x - 9, ys - 150, 19, 1, "#ee8f74"); box(x - 5, ys - 144, 11, 2, "#fff0b0"); });
    if (ys >= 44) display(c - 3, ys >= 62 ? ys - 58 : ys - 42);
    booth(ys); var lean = since("look") < .5 && desk && !S.rm ? 1 : 0, st = since("stamp"), gy = ys - V.front - 9, gd = jump(0, 7), mode = B.mood(), o = {flip: true, shadow: false, fx: B.phase !== "play", dy: 0}; if (!S.rm && st < .3) gd = st < .08 ? 3 : st < .14 ? -2 : 0; if (lean && st > .3){ gd = -2; } var loud = u >= 0 && u < (at.kind === 2 ? 1.6 : at.kind === 1 ? .74 : .46); if (S.over || B.phase === "end") mode = "happy"; else if (B.phase === "between") mode = "happy"; else if (B.phase === "play") mode = "rest"; if (B.phase === "lost" && !loud) mode = "rest";
    if (loud && gy < 28) gy = 28; if (gd > gy - (loud ? 27 : 24)) gd = Math.max(0, gy - (loud ? 27 : 24));   /* her head never leaves the picture */
    if (loud){ mode = "happy"; o.f = 5; o.fx = false; } else if (u >= 0 && u < 1.1){ mode = "happy"; o.f = 9; o.fx = false; }
    g.save(); g.beginPath(); g.rect(V.x0 - (loud ? 30 : 0), 0, V.dw + 40, ys - V.front - 10); g.clip(); S.critter("goose", mode, V.gx - lean * 3, gy - gd, o); g.restore(); A.use(g); glass(ys);
    if (loud && !S.rm){ var bx = V.gx - 17, by = gy - gd - 20; for (i = 0; i < 3; i++){ var a = -.5 + i * .5, r0 = 5 + (u * 40) % 5; for (var j = 0; j < 7; j++) box(bx - Math.cos(a) * (r0 + j), by + Math.sin(a) * (r0 + j), 2, 1, "#c4402e"); } }
    deskTop(ys); deskThings(ys); bench(ys); queue(ys); hall(ys); if (boxL) lostBox(ys);
    /* the player */ var rt = since("right"), push = !S.rm && u > 0 && u < .9 ? Math.round(Math.sin(clamp(u / .9, 0, 1) * Math.PI) * 5) : 0, party = B.phase === "between" || B.phase === "end" || S.over; if (!at.end || S.rm || true) S.chick(u >= 0 && u < 1.2 ? "sad" : party ? "cheer" : rt < .9 ? "happy" : "rest", c - push, ys + (B.phase === "play" || over ? -1 : 3), {dy: jump(.03, 9) + (!S.rm && rt < .4 ? Math.round(Math.sin(rt / .4 * Math.PI) * 6) : 0)}); A.use(g); if (B.phase === "hello"){ var py = ys - 7 + (S.rm ? 0 : Math.round(Math.sin(S.t * 3) * .6)); ob(c + 6, py - 4, 8, 9, "#fffdf4"); [-2, 0, 2].forEach(function(q){ box(c + 7, py + q, 6, 1, "#c4a77c"); }); }
    g.restore(); A.use(g); trayBox(); folder(); if (at.end) card(ys);
    var e = since("echo"); if (e >= 0 && e < 1.7 && V.sit.length && (S.rm ? e < 1.2 : true)) (at.kind === 2 ? V.sit : [V.sit[(misses + 1) % V.sit.length]]).forEach(function(q, i){ if (e > i * .14) bubble(at.kind === 1 ? "honk." : at.kind === 2 ? "honk!" : "honk?", q.x, ys - 9 - H.CR.size(q.w)[1] - 1 - (at.kind === 2 ? i % 2 * 13 : 0)); });
    shout(); };
  return G; }});
})(window);
