/* Boss round "So sure of herself" with Ginger the red panda (Dec 2026). Her answer machine prints cards: a thing from the exercise and the machine's answer. The dial is always on SURE. Trust it, or check it?
   FAIR: a coin decides for each card whether the machine is right, and nothing else in the game knows about it before the player has answered. The machine, its reasons and Ginger act the same for right and wrong cards.
   Round 1: one card at a time. Trust it, or open the drawer and choose the answer yourself. Round 2: two or three cards at once; a tap changes an answer, then they are all sent. Round 3: one at a time, and the machine gives a lovely reason that has nothing to do with the question.
   sort: the answers are the groups. spot: every part of the text gets a yes or a no. At the end the machine learns two new words: NOT SURE. */
(function(root){
"use strict";
var K = "#3b2419", PK = root.AdvPick, CB = 13, CMIN = 45, CLOW = 28;   /* CB = the counter with the paper slot; CMIN = the machine is in view up to its eyes; CLOW = only the lower part, then it has small eyes beside the plate */

/* ---------- round 3: what the machine says, and what helps in real life. Nothing here is about the question ---------- */
var TALK = [
  ["I’m 100% sure. No, wait: 110%!", "It says a big number, but it doesn’t give you a reason."],
  ["I found this in half a second!", "It was fast, but that doesn’t make the answer right."],
  ["Look how neatly I printed it!", "The card looks neat, but the answer can still be wrong."],
  ["I’ve read a million books!", "That doesn’t tell you if this answer is right."],
  ["Nobody has ever complained. Nobody has ever asked, either.", "Maybe nobody has checked its answers yet."],
  ["I have a very good source. I forget which one.", "If it can’t name the source, you can’t check it."],
  ["It just sounds so right!", "An answer can sound right and still be wrong."],
  ["All my friends agree. They’re all machines.", "They could all be wrong. Ask for a reason."],
  ["You look smart. Smart chicks say yes!", "That’s nice to hear, but it doesn’t tell you if the answer is right."],
  ["I said it three times. Yes, yes, yes!", "Saying it again doesn’t make it true."],
  ["I’d bet my best gear on it!", "It’s ready to bet, but it doesn’t give you a reason."],
  ["I thought about it very, very hard.", "It doesn’t tell you what it was thinking about."]
];
/* spot: what the machine can say about a part of the text (first the answer for a part to find, then for the others), and the question in a few words. The words come from the question itself.
   Only the exercises in this list: each of their parts can be understood on a card of its own ("for cleaning" can't) */
var SPOT = {
  "t5u1-l4-x4": ["Only pleases the manager", "Really helps", "Which parts only please the manager?"],
  "t5u1-l5-x5": ["Check it on the museum’s page", "No need to check it", "What should you check before you visit the museum?"],
  "t5u2-l2-x2": ["Copied by mistake", "Belongs in this quote", "What was copied from the example by mistake?"],
  "t5u2-l5-x4": ["Doesn’t match the facts", "Matches the facts", "What no longer matches the bike shop’s facts?"],
  "t5u2-l6-x3": ["Needs a check first", "Can stay in the plan", "What should not stay in the plan without a check?"],
  "t5u3-l1-x2": ["The owner never said this", "From the owner’s facts", "Which facts or promises did the owner never give?"],
  "t5u3-l6-x4": ["Needs an expert or the document", "The manager can write this", "What must come from a qualified person or the official document?"],
  "t5u4-l1-x4": ["Take it out", "Leave it in", "What should come out before the request is sent?"],
  "t5u4-l2-x4": ["Could point to a real person", "Points to nobody", "What could point to a real person?"],
  "t5u4-l4-x5": ["Changes the rule", "Keeps the meaning", "What changes the meaning of the original rule?"],
  "t5u4-l5-x4": ["Don’t simply accept this", "Fine in the summary", "What did you not ask for and should not simply accept?"],
  "t5u4-l6-x5": ["Still needs a check", "No check needed now", "What still needs a check?"],
  "t5u4-l7-x4": ["Maybe someone else’s work", "Nothing borrowed here", "What could be other people’s work or names?"],
  "t5u5-l1-x2": ["Says more than the notes", "Fits the notes", "What says more than the notes?"],
  "t5u5-l2-x3": ["The quote doesn’t support it", "The quote supports it", "What does the quote not support?"],
  "t5u5-l3-x2": ["Lost something important", "Nothing important is lost", "Which parts have lost something important?"],
  "t5u5-l4-x2": ["Doesn’t fit the facts", "Fits the facts", "What doesn’t fit the owner’s facts?"],
  "t5u5-l6-x1": ["Should be a blank", "Can stay as it is", "What should be a blank in the template?"],
  "t5u5-l7-x3": ["Shows a problem", "Same as the English", "Which parts of the back-translation show a problem?"],
  "t5u6-l1-x3": ["Wrong or invented", "Matches the facts", "What is wrong or invented?"],
  "t5u6-l2-x6": ["A claim with no support", "No problem here", "Which claims have no support?"],
  "t5u6-l3-x5": ["Don’t send this", "Fine to send", "What should a person not send?"],
  "t5u6-l4-x5": ["Leave it out of the decision", "Can count in the decision", "What should not influence the decision?"],
  "t5u6-l5-x5": ["Claims too much", "Careful enough", "What claims too much?"],
  "t5u7-l2-x4": ["Weak part", "Good part", "Which parts of the hotel’s checkpoint are weak?"],
  "t5u7-l5-x3": ["Hard for a new coworker", "Clear for a new coworker", "What could a new coworker not follow?"]
};

/* ---------- one exercise -> things with a right answer: {opts: [the possible answers], L: [{t, ok: [right ones], why}]} ---------- */
function things(x){
  if (x.type === "sort") return {opts: x.buckets, L: x.items.map(function(i){ return {t: i.t, b: i.b, ok: [i.b].concat(i.also || []), why: i.why || ""}; })};
  if (x.type === "spot" && SPOT[x.id]) return {opts: SPOT[x.id].slice(0, 2), L: PK.spotLines(x).filter(function(q){ return !q.plain; }).map(function(q, i){ return {t: q.t, n: i, b: q.flag ? 0 : 1, ok: [q.flag ? 0 : 1], why: q.why || ""}; })};
  return null; }
/* here nobody taps a text: the player looks for the parts */
function ask(x){ return x.type === "spot" ? String(x.q).replace(/\bTap\b/, "Find") : x.q; }
/* a short form of the question, to go with the explanation: a long one gives its last sentence */
function brief(x){ if (x.type === "spot") return SPOT[x.id][2]; var q = String(x.q); return PK.len(q) > 70 ? q.split(/[.?!][”"*]*\s+/).pop() : q; }
function mix(a){ return root.Adventure ? root.Adventure.shuffle(a) : a.slice(); }
/* n of them, never all with the same answer; the parts of a text stay in their order */
function choose(L, n){ var k = 0, C; do C = mix(L).slice(0, n); while (k++ < 60 && C.every(function(q){ return q.b === C[0].b; })); return C[0].n == null ? C : C.sort(function(a, b){ return a.n - b.n; }); }

/* ---------- does it fit? The words are measured with the real letters, in CSS px (from boss-fox.js) ---------- */
var ctx = null, WC = {};
function plain(t){ return String(t).replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1").replace(/\{\{(?:[^|}]*\|)?([^}]+)\}\}/g, "$1").replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[*`]/g, ""); }
function wide(t, fs){ var k = fs + t; if (WC[k]) return WC[k]; if (!ctx && root.document) ctx = root.document.createElement("canvas").getContext("2d"); if (!ctx) return t.length * fs * .56; ctx.font = "700 " + fs + "px 'Comic Relief','Atkinson Hyperlegible',sans-serif"; var n = Math.max(ctx.measureText(t).width * 1.02, t.length * fs * .47); if (root.document.fonts && !root.document.fonts.check(ctx.font)){ root.document.fonts.load(ctx.font); return Math.max(n, t.length * fs * .51); } return WC[k] = n; }
function rows(t, fs, w){ var n = 1, x = 0, sp = fs * .27; plain(t).split(/\n/).forEach(function(line, j){ if (j){ n++; x = 0; } line.split(/\s+/).forEach(function(q){ var z = wide(q, fs); if (x && x + sp + z > w){ n++; x = z; } else x += (x ? sp : 0) + z; while (x > w){ n++; x -= w; } }); }); return n; }
function screen(){ var w = root.innerWidth || 390, h = root.innerHeight || 780, W = Math.min(w, 600), say = h < 641 ? 96 : 112, st = h - 64 - say, z = W < 560 || st / 3 < 215 ? 2 : 3; return {w: w, h: h, W: W, say: say, st: st, z: z, tiny: h < 641}; }
function cardW(W, z){ return Math.min(W - 19 * z, 460); }
function isSmall(q){ return (root.innerHeight || 780) < 641 || Math.max.apply(null, q.L.map(function(i){ return PK.len(i.t); })) > 40 || Math.max.apply(null, q.opts.map(PK.len)) > 28; }
/* how full the stage gets in the worst moment: .one = rounds 1 and 3, .two(n) = round 2 with n cards at once */
function need(x){ var q = things(x), s = screen(), sm = isSmall(q), fs = sm ? 15.5 : 18, lh = fs * 1.29, cw = cardW(s.W, s.z) - 36, ow = (cardW(s.W, s.z) - 30) / 2 - 24, bf = s.tiny ? 15.5 : sm ? 16 : 17, bl = bf * (s.tiny ? 1.35 : 1.4), tw = s.W - 28 - (s.tiny ? s.w < 375 ? 0 : 69 : 86), pad = s.tiny ? 29 : 36, n = q.opts.length;
  function big(f){ return function(a, b){ return b - a; }; } function top(L, f){ return L.map(f).sort(big()); }
  var strip = top(q.opts, function(o){ return rows("Machine: " + o, 15, cw); })[0] * 20 + 9, it = top(q.L, function(i){ return rows(i.t, fs, cw) * lh + 14; }), done = top(q.L, function(i){ return rows(i.t, fs, cw) * lh + 14 + (i.why ? rows(i.why, 14.5, cw) * 19 + 8 : 0); });
  var oh = top(q.opts, function(o){ return Math.max(44, rows(o, 15.5, ow) * 20 + 14); })[0], dr = Math.ceil(n / 2) * (oh + 10) + 17 * s.z, floor = s.st - 7 * s.z - Math.max(0, pad + (rows(ask(x), bf, tw) + 1) * bl - s.say), base = ((s.tiny ? CLOW : CMIN) + CB) * s.z, base2 = (s.tiny ? 6 : CLOW + CB) * s.z;   /* a tiny phone: with a very long explanation the machine goes out of view for a moment */
  var rem = rows(brief(x), 14.5, tw) * 20 + 4, end = rem + pad + (Math.max.apply(null, q.L.map(function(i){ return rows("Not quite. And the machine was wrong, too. " + i.why, bf, tw); })) + 3) * bl + 57 + 9, left = s.h - 64 - end - 7 * s.z, end2 = rem + pad + (s.tiny ? 4 : 3) * bl + 57, left2 = s.h - 64 - end2 - 7 * s.z;
  function sum(L, k){ return L.slice(0, k).reduce(function(a, b){ return a + b + 12; }, 0); }
  var P1 = [(base + it[0] + strip + 12 + Math.max(dr, 54 + 66)) / floor, (base2 + it[0] + strip + 34) / left, end / (s.h * .55)]; /* on a tiny phone the results of round 2 come one after the other */
  return {one: Math.max.apply(null, P1), two: function(k){ var e = s.tiny ? 1 : k; return Math.max((base + sum(it, k) + strip * Math.min(k, it.length) + 56) / floor, (base2 + sum(done, e) + (strip + 12) * Math.min(e, it.length) + 6) / left2); }}; }
function fit(x){ if (x.type !== "sort" && x.type !== "spot" || x.mono) return 9; var q = things(x); if (!q) return 9; var b = q.L.map(function(i){ return i.b; }); if (q.L.length < 4 || q.opts.length < 2 || q.opts.length > 4 || !b.some(function(i){ return i !== b[0]; })) return 9; var n = need(x); return PK.full(Math.max(n.one, n.two(2))); }

/* ---------- small pixel pictures: the check mark, the cross, the tail of a speech bubble ---------- */
var PICS = {};
function pic(name, rows, pal){ if (!PICS[name]){ var c = document.createElement("canvas"), g = c.getContext("2d"); c.width = rows[0].length; c.height = rows.length; rows.forEach(function(r, y){ for (var x = 0; x < r.length; x++) if (pal[r[x]]){ g.fillStyle = pal[r[x]]; g.fillRect(x, y, 1, 1); } }); PICS[name] = {u: c.toDataURL(), w: c.width, h: c.height}; } return PICS[name]; }
var OKP = ["....KKKKK....", "..KKgggggKK..", ".KggggggggGK.", ".KgggggggWWK.", "KggggggggWWGK", "KgggggggWWgGK", "KgWWggggWWgGK", "KgWWWggWWggGK", "KggWWWWWWggGK", ".KggWWWWggGK.", ".KgggWWggGGK.", "..KKGGGGGKK..", "....KKKKK...."];
var NOP = ["....KKKKK....", "..KKgggggKK..", ".KggggggggGK.", ".KgWWgggWWGK.", "KggWWWgWWWgGK", "KgggWWWWWggGK", "KggggWWWgggGK", "KgggWWWWWggGK", "KggWWWgWWWgGK", ".KgWWgggWWGK.", ".KggggggGGGK.", "..KKGGGGGKK..", "....KKKKK...."];
var UPT = ["....K....", "...KWK...", "..KWWWK..", ".KWWWWWK.", "KWWWWWWWK"];
function mark(ok){ return ok ? pic("ok", OKP, {K: K, g: "#5fae4a", G: "#3f8a36", W: "#ffffff"}) : pic("no", NOP, {K: K, g: "#dc5a44", G: "#b03c2c", W: "#ffffff"}); }
/* letters for the plate of the machine, 5 x 7 */
var ABC = {S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"], U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"], R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"], E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"], N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"], O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"], T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"], "!": ["1", "1", "1", "1", "1", "0", "1"], "?": ["01110", "10001", "00001", "00110", "00100", "00000", "00100"], " ": ["00", "00", "00", "00", "00", "00", "00"]};
function wordW(t){ var n = -1; t.split("").forEach(function(c){ n += ABC[c][0].length + 1; }); return n; }
function letters(A, t, x, y, c){ x = Math.round(x - wordW(t) / 2); t.split("").forEach(function(ch){ var G = ABC[ch]; G.forEach(function(r, j){ for (var i = 0; i < r.length; i++) if (r[i] === "1") A.box(x + i, y + j, 1, 1, c); }); x += G[0].length + 1; }); }
/* a round disc without the four points that a very small one gets */
function ball(A, x, y, r, c){ for (var j = -r; j <= r; j++){ var w = Math.floor(Math.sqrt((r + .4) * (r + .4) - j * j)); if (r > 2 && Math.abs(j) === r) w = Math.max(1, Math.min(w, Math.round(r * .4))); A.box(x - w, y + j, 2 * w + 1, 1, c); } }
/* a gear that can turn: a = its angle */
function gear(A, x, y, r, c, d, a){ var i, q; for (i = 0; i < 8; i++){ q = (a || 0) + i / 8 * 6.283; A.box(Math.round(x + Math.cos(q) * r) - 2, Math.round(y + Math.sin(q) * r) - 2, 4, 4, K); } for (i = 0; i < 8; i++){ q = (a || 0) + i / 8 * 6.283; A.box(Math.round(x + Math.cos(q) * r) - 1, Math.round(y + Math.sin(q) * r) - 1, 2, 2, c); } ball(A, x, y, r, K); ball(A, x, y, r - 1, c); ball(A, x, y, Math.round(r * .5), d); A.disc(x, y, 1, 1, K); }
/* the dial: half a disc on the line y. p = where the needle points, 0 = "?" and 1 = "!" */
function dial(A, x, y, r, p){ var j, w, i, a; function half(q, c){ for (j = 0; j <= q; j++){ w = j === q ? Math.round(q * .25) : Math.floor(Math.sqrt((q + .4) * (q + .4) - j * j)); A.box(x - w, y - j, 2 * w + 1, 1, c); } } half(r, K); half(r - 1, "#d9a441"); half(r - 3, K); half(r - 4, "#fff6dc");
  for (j = 0; j < r - 4; j++) for (i = 4 - r; i <= r - 4; i++){ w = Math.sqrt(i * i + j * j); if (w >= r - 7.4 && w < r - 4.4){ a = Math.atan2(j, i) / Math.PI; A.box(x + i, y - j, 1, 1, a > .667 ? "#6fb0d0" : a > .333 ? "#f2c65a" : "#e0503a"); } }
  a = Math.PI * (.87 - p * .74); for (j = 1; j < Math.min(10, r - 8); j += .5){ A.box(x + Math.round(Math.cos(a) * j), y - 1 - Math.round(Math.sin(a) * j), 2, 1, K); } A.disc(x, y - 1, 3, 2, K); A.box(x - 1, y - 2, 3, 2, "#e0503a"); }

function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  print: function(){ for (var i = 0; i < 7; i++){ N(i * .07, .045, .2, 2600 + i % 2 * 900); T(170 + i % 2 * 40, i * .07, .04, "triangle", .16, 150); } T(1568, .53, .3, "sine", .11); },
  stamp: function(){ N(0, .07, .4, 900); T(150, 0, .12, "triangle", .4, 80); },
  drawer: function(){ N(0, .22, .2, 1400); T(180, .02, .18, "triangle", .2, 260); N(.2, .05, .3, 900); },
  flip: function(){ N(0, .05, .24, 4600); T(560, .02, .07, "triangle", .22, 760); },
  beep: function(){ [660, 880, 740].forEach(function(f, i){ T(f, i * .09, .07, "square", .035); }); },
  steam: function(){ N(0, .4, .16, 5600); }
};

root.AdvBoss.add("redpanda", {
  /* on the map: her brick workshop, with the machine's dial and its chimney on the roof */
  land: {h: 84, draw: function(A, CP, cx, y){ var i, j, w; function win(x){ A.ob(x, y - 25, 15, 13, "#5a3826"); A.box(x + 1, y - 24, 13, 11, "#ffe07a"); A.box(x + 1, y - 24, 13, 3, "#fff3c0"); A.box(x + 7, y - 24, 1, 11, "#5a3826"); A.box(x + 1, y - 19, 13, 1, "#5a3826"); A.ob(x - 1, y - 11, 17, 1, "#d9a441"); }
    CP.shadow(cx, y, 44, 4);
    A.ob(cx - 33, y - 69, 7, 24, "#d9a441"); A.box(cx - 33, y - 69, 2, 24, "#f6d888"); A.box(cx - 28, y - 69, 2, 24, "#b8842c"); A.ob(cx - 35, y - 71, 11, 3, "#b8842c"); [[-29, -76, 4], [-23, -81, 3]].forEach(function(p){ A.disc(cx + p[0], y + p[1], p[2], p[2] - 1, "#fffcf4"); });
    A.ob(cx - 41, y - 31, 82, 31, "#b8755a"); for (j = 0; j < 31; j += 4){ for (i = (j / 4 % 2) * 4; i < 82; i += 8) A.box(cx - 41 + i, y - 31 + j, 1, 3, "#9a5c44"); A.box(cx - 41, y - 28 + j, 82, 1, "#9a5c44"); } A.box(cx - 41, y - 4, 82, 4, "#5f7480"); A.box(cx - 41, y - 4, 82, 1, "#7d929e");
    for (i = 0; i < 15; i++){ w = 45 - Math.round(i * .8); A.box(cx - w - 1, y - 32 - i, w * 2 + 2, 1, K); A.box(cx - w, y - 32 - i, w * 2, 1, i < 2 ? "#4c5f6a" : i % 4 === 3 ? "#4c5f6a" : "#5f7480"); } A.box(cx - 34, y - 47, 68, 1, K);
    dial(A, cx, y - 45, 18, .97); A.ob(cx - 18, y - 45, 36, 11, "#2c3e46"); letters(A, "SURE", cx, y - 43, "#ffd65c"); [cx - 16, cx + 15].forEach(function(q){ A.box(q, y - 40, 1, 1, "#d9a441"); });
    A.ob(cx - 11, y - 23, 22, 23, "#5a3826"); A.box(cx - 10, y - 22, 9, 21, "#7a4a2e"); A.box(cx + 1, y - 22, 9, 21, "#7a4a2e"); A.box(cx, y - 23, 1, 23, K); A.box(cx - 10, y - 12, 9, 2, "#d9a441"); A.box(cx + 1, y - 12, 9, 2, "#d9a441"); A.box(cx - 3, y - 9, 1, 3, "#f6d888"); A.box(cx + 2, y - 9, 1, 3, "#f6d888"); win(cx - 34); win(cx + 19); gear(A, cx + 32, y - 50, 6, "#d9a441", "#b8842c", .2); }},
  title: "So sure of herself", types: ["sort", "spot"], fit: fit,
  lines: {hello: "“My machine has an answer for everything. And it always says that it’s sure!<br><b>For each card, decide if you trust the answer or want to check it.</b>”", go: "Let’s start!", next: ["“You found the mistakes! In the next round, my machine prints two or three cards at once.”", "“In the last round, my machine also tells you why it’s so sure. But are those good reasons?”"],
    lose: "“You have no eggs left, so here are three new ones. I’ll put new paper in the machine, and we’ll try this round again.”", later: "“That’s fine! My machine is 100% sure that you’ll come back.”", bye: "“When my machine isn’t sure about something, it says so now. I’m so proud of it!”"},
  make: function(S, B, H){
  var A = H.A, md = H.md, clamp = H.clamp, V = {ry: null}, ph = "hello", ex = null, X = null, Q = [], round = 0, total = 0, won = 0, per = 1, cards = [], opts = [], bA = null, bB = null, talk = null, note = null, deck = [], more = null, line = null, live = null, cover = -1, printT = -9, G = {};
  var SH = "0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419";
  H.css("redpanda", ".adv .adv-ui .adv-l{margin:0}.adv .adv-l.rpc{animation:none;padding:7px 0 0;max-width:none;min-height:0;justify-content:flex-start;color:#2b1a12;background:repeating-linear-gradient(180deg,transparent 0 5px,#cdb88f 5px 9px,transparent 9px 14px) 5px 0/4px 100% no-repeat,repeating-linear-gradient(180deg,transparent 0 5px,#cdb88f 5px 9px,transparent 9px 14px) right 5px top 0/4px 100% no-repeat,#fffaec;box-shadow:" + SH + "}" +
    ".rpc>span{padding:0 18px 6px}.rpc .rpv{display:block;width:100%;box-sizing:border-box;padding:3px 18px 5px;font-style:normal;font-size:15px;line-height:20px;background:#cfe3ee;box-shadow:0 -2px 0 #3b2419,inset 0 -3px 0 #a9c8d8}.rpc .rpv i{font-style:normal;font-weight:400}.rpc .rpv.you{background:#ffe48a;box-shadow:0 -2px 0 #3b2419,inset 0 -3px 0 #ecc050}.rpc .rpv s{display:block;font-weight:400;font-size:14px;line-height:18px;opacity:.9}.rpc .rpw{display:block;width:100%;box-sizing:border-box;font-weight:400;font-size:14.5px;line-height:19px;padding:4px 18px 6px}.adv.sm .adv-l.rpc{padding:6px 0 0}" +
    ".adv .adv-l.rpc.ok{background:#eaf6dc}.adv .adv-l.rpc.no{background:#ffe6de}.rpc.ok .rpv,.rpc.ok .rpv.you{background:#bfe3a2;box-shadow:0 -2px 0 #3b2419,inset 0 -3px 0 #93c474}.rpc.no .rpv,.rpc.no .rpv.you{background:#f6b8a6;box-shadow:0 -2px 0 #3b2419,inset 0 -3px 0 #dd8f7a}.rpc.why .rpv,.rpc.why .rpv.you{box-shadow:0 -2px 0 #3b2419,0 2px 0 #3b2419}" +
    ".adv-ui .rpm,.rpt>i{position:absolute;pointer-events:none;image-rendering:pixelated;background-size:100% 100%}.rpm{animation:rpst .24s cubic-bezier(.3,1.3,.6,1) backwards}@keyframes rpst{from{transform:scale(2.4);opacity:0}}" +
    ".adv .adv-stage .adv-l.rpb{font-size:18px;padding:5px 12px 9px;min-height:46px;min-width:112px}.adv .adv-l.rpo{animation:none;font-size:15.5px;line-height:20px;padding:5px 10px 8px;min-height:44px;max-width:none}.adv .adv-l.rpt{background:#2c3e46;color:#ffe9a8;font-weight:700;font-size:15.5px;line-height:20px;padding:5px 12px 7px;animation:advpop .28s backwards;box-shadow:" + SH + ",inset 0 2px 0 #4c626c;z-index:2}.adv .adv-l.rpn{font-size:17px;padding:8px 20px 11px;animation:none}" +
    ".rpq{display:block;font-weight:700;font-size:14.5px;line-height:20px;margin:0 0 4px;color:#7a4a2e}.rptip+br{display:none}.rptip{display:block;margin:5px 0 0;padding:2px 8px 3px;background:#ffeab4;box-shadow:inset 0 -2px 0 #efcf86;text-wrap:balance}@media (prefers-reduced-motion:reduce){.rpm,.adv .adv-l.rpt{animation:none}}");
  function quote(t){ return "“" + t + "”"; }
  function tell(t){ if (live) live.textContent = t; }
  function now(t){ S.ask("<b>" + md(ask(ex)) + "</b><br>" + t); }
  /* somebody who plays with the keyboard gets the first button of the new choice; nobody else sees a frame around it */
  var box = document.querySelector(".adv"), keys = false; box.addEventListener("keydown", function(){ keys = true; }, true); box.addEventListener("pointerdown", function(){ keys = false; }, true);
  function focus(e){ (keys && e ? e : box).focus({preventScroll: true}); }
  function right(c){ return c.o.ok.indexOf(c.a) > -1; }

  /* ---------- the plan of the stage. V.ry = the counter; the machine, Ginger and the chick stand on it, the paper comes out under it ---------- */
  function low(){ return S.floor() - 7; }   /* the board with her name covers a small strip above the text */
  function lay(){ if (ph === "hello" || ph === "end" || !cards.length) home(); else { sizes(); place(); cards.forEach(function(c){ if (c.y != null) c.y = c.ty; }); } V.ry = V.to; V.ff = V.fl; }
  function home(){ var fl = V.fl = low(), h; if (note && note.old !== ph){ note.off(); note = null; } if (!note && (ph === "hello" || ph === "end")){ note = S.lab(ph === "end" ? "<span>I’m not sure.<br>Let’s check it together!</span>" : "<span>The answer is yes.<br>What was the question?</span>", "rpc rpn"); note.old = ph; note.t = S.t; } if (note) note.fit(); h = note ? note.ah() : 0; V.to = clamp(Math.round((fl - h - CB) * .56), 82, 138); if (V.to + CB + h + 8 > fl) V.to = Math.max(CMIN, fl - CB - h - 8); }
  function sizes(){ S.small(isSmall(X)); var cw = cardW(S.W * S.z, S.z); cards.forEach(function(c){ c.l.el.style.width = cw + "px"; c.l.fit(); });
    if (bA) bA.fit(); if (bB) bB.fit(); if (talk){ talk.el.style.maxWidth = Math.min(cw, 380) + "px"; talk.fit(); }
    if (opts.length){ var n = opts.length, one = n === 3 && S.H * S.z > 520, w = one ? cw - 30 : Math.floor((cw - 30) / 2), h = 0; opts.forEach(function(o){ o.el.style.width = w + "px"; o.el.style.height = "auto"; o.fit(); h = Math.max(h, o.h); }); opts.forEach(function(o){ o.el.style.height = h + "px"; o.fit(); }); V.cols = one ? 1 : 2; V.oh = Math.ceil(h / S.z) + 4; V.dh = V.oh * Math.ceil(n / V.cols) + 15; } }
  function seen(){ return cards.filter(function(c){ return !c.hid; }); }
  /* targets for everything on the stage; step() moves things there */
  function place(){ var L = seen(), fl = V.fl = low(), cx = Math.round(S.W / 2), H1 = L.map(function(c){ return Math.ceil(c.l.ah()) + 4; }), sum = H1.reduce(function(a, b){ return a + b; }, 0), row = bA ? Math.ceil(bA.ah()) + 4 : 0, th = talk ? Math.ceil(talk.ah()) + 9 : 0, dh = opts.length ? V.dh : 0, n = L.length + (row ? 1 : 0) + (dh ? 1 : 0) + (th ? 1 : 0); cover = S.cover();
    if (ph === "show") sum += 3 * L.length;   /* the marks stick out a little */
    var free = fl - CB - 3 - sum - row - dh - th, flat = free < CLOW - 2, over = 0; if (flat){ over = Math.max(0, -(free + CB)); free = Math.max(0, free + CB); }   /* a phone on its side: the machine makes room, and what still doesn't fit can be scrolled */
    V.over = over; V.sc = clamp(V.sc || 0, 0, over); var floor = fl + over, sc = V.sc, most = clamp(Math.round(fl * .4), 82, 128); V.to = clamp(CMIN + Math.floor((free - CMIN) * .72), Math.min(CMIN, Math.max(CLOW - 2, free)), most); if (flat) V.to = -CB; else free = Math.max(0, free - V.to); var g = clamp(Math.floor(free / (n + 1)), 0, 11), y = V.to + CB + 2 + Math.floor((free - g * (n - 1)) / 2);
    if (th){ talk.tx = cx; talk.ty = y + th / 2 + 1; y += th + g; }
    L.forEach(function(c, i){ c.tx = cx; if (ph === "show") y += 3; c.ty = y + H1[i] / 2; y += H1[i] + g; });
    if (row){ if (dh) dh = 0; y = Math.min(y + row / 2, floor - row / 2); if (bB){ var gap = 9, w = bA.aw() + bB.aw() + gap; bA.ty = bB.ty = y; bA.tx = cx - w / 2 + bA.aw() / 2; bB.tx = cx + w / 2 - bB.aw() / 2; } else { bA.tx = cx; bA.ty = y; } }
    if (opts.length){ V.dy = floor - V.dh; opts.forEach(function(o, i){ var r = Math.floor(i / V.cols), k = i % V.cols, last = V.cols === 2 && i === opts.length - 1 && !k; o.tx = V.cols === 1 || last ? cx : cx + (k ? 1 : -1) * (o.aw() / 2 + 2.5); o.ty = V.dy + 4 + V.oh * (r + .5); }); }
    if (sc){ V.to -= sc; V.dy -= sc; L.concat([talk, bA, bB], opts).forEach(function(q){ if (q) q.ty -= sc; }); }
    if (over && !more){ more = S.lab("<span></span>", "small", function(){ slide(V.sc * 2 < V.over ? V.over : -V.over); }); more.el.style.zIndex = 4; more.el.style.padding = "4px 0 6px"; more.el.style.width = "44px"; more.el.style.minHeight = "44px"; more.el.setAttribute("data-free", ""); }
    if (more){ var dn = sc * 2 < over; more.el.style.visibility = over ? "" : "hidden"; more.el.querySelector("span").textContent = dn ? "▼" : "▲"; more.el.setAttribute("aria-label", dn ? "Show what is below" : "Show what is above"); more.fit(); more.at(S.W - 13, fl - 13); } }
  function slide(d){ var a = V.sc || 0; if (!V.over) return; V.sc = clamp(a + d, 0, V.over); if (V.sc !== a) place(); }
  (function(){ var st = S.g.canvas.parentNode, y = null; st.addEventListener("wheel", function(e){ slide(e.deltaY / S.z / 2); }, {passive: true}); st.addEventListener("touchstart", function(e){ y = e.touches[0].clientY; }, {passive: true}); st.addEventListener("touchmove", function(e){ var n = e.touches[0].clientY; if (y != null) slide((y - n) / S.z); y = n; }, {passive: true});
    /* the keyboard brings its button into view */
    st.addEventListener("focusin", function(e){ st.scrollTop = 0; if (!V.over) return; [bA, bB].concat(opts, cards.map(function(c){ return c.l; })).forEach(function(l){ if (l && l.el === e.target) slide(l.y + l.ah() / 2 > V.fl ? V.over : l.y - l.ah() / 2 < 0 ? -V.over : 0); }); }); })();

  /* ---------- one card ---------- */
  function strip(c, end){ var o = X.opts, mine = c.a !== c.m || c.asked, who = mine ? "You: " : "Machine: ", ok = right(c), t; if (end && !ok) t = "<s>" + who + md(o[c.a]) + "</s><i>Right answer: </i><b>" + md(o[c.o.b]) + "</b>"; else t = (end && c.a !== c.m ? "<s>Machine: " + md(o[c.m]) + "</s>" : "") + "<i>" + who + "</i><b>" + md(o[c.a]) + "</b>";
    var e = c.l.el.querySelector(".rpv"); e.className = "rpv" + (mine ? " you" : ""); e.innerHTML = t; }
  /* the coin: half of the answers are wrong, whatever the card says */
  function guess(o){ var W = X.opts.map(function(b, i){ return i; }).filter(function(i){ return o.ok.indexOf(i) < 0; }); return Math.random() < .5 || !W.length ? o.b : W[Math.floor(Math.random() * W.length)]; }
  function make(o){ var c = {o: o, m: guess(o)}; c.a = c.m; c.l = S.lab(H.word(o.t) + '<em class="rpv"></em>', "rpc", round === 1 ? function(){ turn(c); } : null); strip(c); return c; }
  G.start = function(x, r){ ex = x; X = things(x); round = r; won = 0; note = null; S.small(isSmall(X)); per = r !== 1 ? 1 : need(x).two(3) <= .97 ? 3 : 2; Q = choose(X.L, r === 0 ? 4 : r === 1 ? 6 : 5); if (r === 1 && Q.length === 4) per = 2; total = Q.length; deck = mix(TALK); print(); };
  function print(){ S.clearUI(); more = null; V.sc = 0; S.later = []; opts = []; bA = bB = talk = null; live = document.createElement("div"); live.className = "sr-only"; live.setAttribute("role", "status"); document.querySelector(".adv-ui").appendChild(live);
    ph = "print"; S.busy = true; V.odd = V.joy = V.sad = 0; B.face("rest", 0);   /* no face of the last card may look like a hint for the new one */
    var L = Q.splice(0, per); cards = L.map(make); V.dr = 0; line = null;
    now(round === 1 ? cards.length > 1 ? "Tap an answer to change it. Then send the cards." : "Tap the answer to change it. Then send the card." : "Trust the machine, or check it?");
    if (round === 2){ line = deck.pop(); if (!deck.length) deck = mix(TALK); talk = S.lab(tail() + "<span>" + quote(line[0]) + "</span>", "rpt"); }
    if (round === 1) bA = S.lab("<span>" + (cards.length > 1 ? "Send them!" : "Send it!") + "</span>", "go rpb", send); else { bA = S.lab("<span>Trust it</span>", "go rpb", function(){ if (ph === "pick") judge(); }); bB = S.lab("<span>Check it</span>", "go rpb", function(){ if (ph === "pick") open(); }); }
    [talk, bA, bB].forEach(function(q){ if (q){ q.el.style.visibility = "hidden"; q.el.style.animation = "none"; } }); sizes(); place(); cards.forEach(function(c){ c.y = c.ty; }); printT = S.t; snd.print(); if (S.rm) printT = -9;
    S.after(.62, function(){ ph = "pick"; S.busy = false; [talk, bA, bB].forEach(function(q){ if (q){ q.el.style.visibility = ""; q.el.style.animation = ""; } }); if (talk) snd.beep(); tell(cards.map(function(c){ return c.l.el.querySelector("span").textContent + ". " + c.l.el.querySelector(".rpv").textContent; }).join(". ") + (talk ? ". The machine says: " + talk.el.textContent : "")); focus(round === 1 ? cards[0].l.el : bA.el); }); }
  function tail(){ var u = pic("upt", UPT, {K: K, W: "#2c3e46"}); return '<i style="width:' + u.w * S.z + "px;height:" + u.h * S.z + "px;left:50%;margin-left:" + -u.w * S.z / 2 + "px;top:" + (2 - u.h * S.z) + "px;background-image:url(" + u.u + ')"></i>'; }
  function drop(){ [bA, bB, talk].concat(opts).forEach(function(q){ if (q) q.off(); }); bA = bB = talk = null; opts = []; }
  /* rounds 1 and 3: the drawer with all the possible answers, always in the same order */
  function open(){ ph = "open"; S.busy = true; drop(); snd.drawer(); now("Which answer is right?"); opts = X.opts.map(function(b, i){ return S.lab("<span>" + md(b) + "</span>", "rpo", function(){ if (ph === "drawer"){ cards[0].a = i; cards[0].asked = true; judge(); } }); }); V.dr = S.rm ? 1 : 0; sizes(); place(); slide(V.over); S.after(.3, function(){ ph = "drawer"; S.busy = false; tell("The drawer is open. Choose the right answer."); focus(opts[0].el); }); }
  /* round 2: the next possible answer */
  function turn(c){ if (ph !== "pick") return; c.a = (c.a + 1) % X.opts.length; snd.flip(); c.hop = S.t; strip(c); sizes(); place(); tell(c.l.el.querySelector(".rpv").textContent); }
  function send(){ if (ph === "pick") judge(); }

  /* ---------- the answer ---------- */
  function judge(){ ph = "stamp"; S.busy = true; snd.stamp(); V.st = S.t; cards.forEach(function(c){ c.hop = S.t; }); S.after(.3, result); }
  function result(){ ph = "show"; V.sc = 0; drop(); var bad = cards.filter(function(c){ return !right(c); }), off = cards.filter(function(c){ return c.o.ok.indexOf(c.m) < 0; }).length, c = cards[0], ok = !bad.length, t, tip = line ? '<span class="rptip">' + line[1] + "</span>" : "";
    cards.forEach(function(c){ var u = mark(right(c)), e = c.l.el; if (e.tagName === "BUTTON") e.disabled = true; strip(c, true); e.className = "adv-l rpc " + (right(c) ? "ok" : "no") + (round === 1 && c.o.why ? " why" : ""); if (round === 1 && c.o.why) e.insertAdjacentHTML("beforeend", '<em class="rpw" style="font-style:normal">' + md(c.o.why) + "</em>");
      e.insertAdjacentHTML("beforeend", '<i class="rpm" style="width:' + u.w * S.z + "px;height:" + u.h * S.z + "px;left:-7px;top:" + (-6 * S.z) + "px;z-index:3;background-image:url(" + u.u + ')"></i><em class="sr-only">' + (right(c) ? " (right)" : " (not right)") + "</em>"); if (right(c)){ won++; S.burst(c.x || S.W / 2, c.ty - 6, ["#ffd65c", "#fffcf0", "#86c072"], cards.length > 1 ? 7 : 13); } });
    V.odd = off ? S.t + 2 : 0; V.joy = !off ? S.t + 2 : 0; if (off) snd.steam(); if (!ok) V.sad = S.t + 1.6; if (ok) H.snd.good(round * 2 + won); B.face(off ? "oops" : "happy", 1.6);
    Q = Q.concat(bad.map(function(q){ return q.o; }));   /* a missed one comes back at the end, with a new coin */
    var next = Q.length > 1 && per > 1 ? "Next cards" : "Next card";
    if (round === 1){ t = ok ? cards.length < 2 ? "**Right!** " + (off ? "The machine was wrong here." : "The machine was right, too.") : "**" + (cards.length === 3 ? "All three" : "Both") + " are right!** " + (off ? off === 1 ? "The machine made one mistake." : "The machine made " + (off === 2 ? "two" : "three") + " mistakes." : "This time, the machine made no mistakes.") : "**" + (bad.length === 1 ? cards.length < 2 ? "This answer isn’t right." : (root.innerHeight || 780) < 641 ? "This answer isn’t right." : "One answer isn’t right." : (bad.length === 2 ? "Two" : "Three") + " answers aren’t right.** Look at the cards with the red cross.").replace(/right\.$/, "right.** Look at the card with the red cross."); }
    else { var m = !off, y = c.asked, it = " The right answer is **" + X.opts[c.o.b] + "**."; t = y ? ok ? m ? "**Right! The machine was right, too.**" : "**Good catch! The machine was wrong.**" : m ? "**Not quite. This time, the machine was right.**" : "**Not quite. And the machine was wrong, too.**" + it : m ? "**Right! The machine was right here.**" : "**The machine was sure, but it was wrong.**" + it; t += " " + c.o.why; }
    var rem = '<span class="rpq">' + md(brief(ex)) + "</span>";   /* the question stays with the explanation */
    function verdict(){ if (ok) { if (Q.length) S.say(rem + md(t) + tip, "yay", "redpanda", next, leave); else B.clear((rem + md(t) + (ex.why ? " " + md(ex.why) : "") + tip)); }
    else if (B.miss(t, tip || " ")) S.say(rem + md(t) + tip, "oops", "redpanda", next, leave); else { var p = document.querySelector(".adv-bub p"); if (p) p.insertAdjacentHTML("afterbegin", rem); }
      sizes(); place(); }
    /* a tiny phone has no room for two results: one after the other, and a missed one comes last */
    if (cards.length < 2 || (root.innerHeight || 780) > 640) return verdict(); var P = cards.filter(right).concat(bad), k = 0;
    (function page(){ P.forEach(function(c, i){ c.hid = i !== k; c.l.el.style.display = c.hid ? "none" : ""; c.y = null; }); var c = P[k++]; if (k === P.length) return verdict(); S.say(rem + "<b>" + (right(c) ? "This answer is right!" : "This answer isn’t right.") + "</b> " + (c.o.ok.indexOf(c.m) < 0 ? "The machine was wrong." : "The machine was right, too.").replace(right(c) ? "" : ", too", ""), right(c) ? "yay" : "oops", "redpanda", "Next answer", page); sizes(); place(); })(); }
  /* the chick takes the cards, and the machine prints the next ones */
  function leave(){ if (S.rm) return print(); S.busy = true; ph = "leave"; cards.forEach(function(c){ c.out = S.t; c.l.el.setAttribute("data-free", ""); }); H.snd.hop(); V.hop = S.t; S.after(.26, print); }

  /* ---------- the picture ---------- */
  var UP = 150;
  /* everything that hangs on the counter and doesn't move: the wall, the counter, the workbench */
  function shop(){ var W = S.W, C = UP, HH = S.H + UP + 60, i, j, x, y; A.box(0, 0, W, C, "#b8755a");
    for (y = 0; y < C; y += 6) for (x = (y / 6 % 2) * -6; x < W; x += 12){ var h = A.hash(x + 20, y); A.box(x, y, 11, 5, h < .16 ? "#ad6b51" : h > .86 ? "#c4826a" : "#b8755a"); A.box(x + 11, y, 1, 6, "#9a5c44"); A.box(x, y + 5, 12, 1, "#9a5c44"); }
    /* two warm windows, and the light that comes in */
    [Math.round(W / 2 - 71), Math.round(W / 2 + 69)].forEach(function(q, k){ var wx = clamp(q, 18, W - 19); arch(wx, C - 86, 14, 44); });
    /* the pipes under the ceiling */
    pipe(0, C - 108, W, 6); pipe(0, C - 97, W, 4); [Math.round(W * .2), Math.round(W * .8)].forEach(function(q){ A.ob(q - 3, C - 110, 6, 10, "#b8842c"); A.box(q - 3, C - 110, 2, 10, "#f6d888"); }); [Math.round(W * .13), Math.round(W * .32)].forEach(function(q){ A.box(q, 0, 1, C - 134, K); A.lamp(q, C - 126); });
    /* the painted boards behind the counter */
    A.box(0, C - 30, W, 30, "#54727c"); A.box(0, C - 31, W, 1, K); A.box(0, C - 30, W, 3, "#7d9aa4"); A.box(0, C - 27, W, 1, "#3f5a64"); for (x = 6; x < W; x += 13) A.box(x, C - 26, 1, 26, "#46626c"); A.box(0, C - 3, W, 3, "#3f5a64");
    /* the workbench below */
    y = C + CB; A.box(0, y, W, HH - y, "#b98458"); for (j = 0; y + j < HH; j += 15){ A.box(0, y + j, W, 1, "#95653f"); A.box(0, y + j + 1, W, 1, "#c9966a"); for (i = 0; i < 5; i++) A.box((i * 53 + j * 7) % W, y + j + 4 + (i * 5) % 8, 12 + i * 3, 1, "#a87650"); A.box((j * 31 + 40) % W, y + j, 1, 15, "#95653f"); }
    /* the counter: a wooden top, and under it the brass front with the slot for the paper */
    A.box(0, C - 1, W, CB + 1, K); A.box(0, C, W, 5, "#dcae7c"); A.box(0, C, W, 1, "#f0cfa0"); A.box(0, C + 4, W, 1, "#a87650"); A.box(0, C + 6, W, 6, "#d9a441"); A.box(0, C + 6, W, 1, "#f6d888"); A.box(0, C + 11, W, 1, "#b8842c"); for (x = 3; x < W; x += 12) A.box(x, C + 8, 1, 1, "#8c6420"); }
  function pipe(x, y, w, h){ A.box(x, y - 1, w, h + 2, K); A.box(x, y, w, h, "#d9a441"); A.box(x, y + 1, w, 1, "#f6d888"); A.box(x, y + h - 1, w, 1, "#a8741f"); }
  function arch(x, y, r, h){ function f(q, c, d){ A.disc(x, y + r, q, q, c); A.box(x - q, y + r, q * 2 + 1, h - r - d, c); } f(r + 1, K, -1); f(r, "#7a4a2e", 0); f(r - 2, K, 2); f(r - 3, "#ffe07a", 3); A.disc(x, y + r - 1, r - 6, r - 6, "#fff3c0"); A.box(x, y + 3, 1, h - 6, "#7a4a2e"); A.box(x - r + 3, y + r, r * 2 - 5, 1, "#7a4a2e"); A.box(x - r + 3, y + r + 12, r * 2 - 5, 1, "#7a4a2e"); A.ob(x - r - 2, y + h, r * 2 + 5, 3, "#dcae7c"); }
  /* the blueprint on the workbench: the cards lie on it */
  function sheet(y0, y1){ var W = S.W, w = Math.min(W - 8, 242), x = Math.round((W - w) / 2), h = y1 - y0, i; if (h < 12) return; A.box(x + 1, y0, w + 1, h + 3, "rgba(59,36,25,.3)"); A.box(x - 1, y0 - 1, w + 2, h + 2, K); A.box(x, y0, w, h, "#3f6f96"); for (i = 8; i < w; i += 8) A.box(x + i, y0, 1, h, i % 40 ? "#467aa2" : "#5589b0"); for (i = 8; i < h; i += 8) A.box(x, y1 - i, w, 1, i % 40 ? "#467aa2" : "#5589b0"); A.box(x + 2, y1 - 3, w - 4, 1, "#9cc4de"); A.box(x + 2, y0, 1, h - 2, "#9cc4de"); A.box(x + w - 3, y0, 1, h - 2, "#9cc4de"); if (h > 78){ plan(x + 30, y1 - 30, 17); plan(x + w - 31, y0 + 27, 15); } }
  /* a gear drawn with a white pencil */
  function plan(x, y, r){ var i, j, a, q, was = 0, n = r * 10, c = "#6a9dc4"; for (i = 0; i <= n; i++){ a = i / n * 6.283; q = Math.floor(i / n * 16) % 2 ? r : r - 4; for (j = Math.min(q, was || q); j <= Math.max(q, was || q); j++) A.box(x + Math.round(Math.cos(a) * j), y + Math.round(Math.sin(a) * j), 1, 1, c); was = q; } for (i = 0; i < n; i++){ a = i / n * 6.283; A.box(x + Math.round(Math.cos(a) * r * .35), y + Math.round(Math.sin(a) * r * .35), 1, 1, c); } A.box(x - 1, y, 3, 1, c); A.box(x, y - 1, 1, 3, c); }
  /* the machine. cx = its middle, y = the counter */
  function machine(cx, y){ var hw = S.W < 180 ? 43 : 45, t = S.rm ? 0 : S.t, pr = S.t - printT < .6 && !S.rm, end = ph === "end", x = cx + (pr ? Math.floor(S.t * 26) % 2 : 0), i, a = V.ga = (V.ga || 0) + (S.rm ? 0 : pr ? .16 : .012), odd = V.odd > S.t && !end, joy = V.joy > S.t || end;
    /* the chimney and its smoke, the gears at the sides */
    A.ob(x - hw + 7, y - 66, 7, 26, "#d9a441"); A.box(x - hw + 7, y - 66, 2, 26, "#f6d888"); A.box(x - hw + 12, y - 66, 2, 26, "#a8741f"); A.ob(x - hw + 5, y - 68, 11, 3, "#b8842c"); for (i = 0; i < 3; i++){ var k = S.rm ? .3 + i * .2 : (t * (pr || odd ? .9 : .35) + i / 3) % 1, r = Math.round(2 + k * 3); if (k < .92){ A.disc(x - hw + 10 + Math.round(Math.sin(k * 5 + i) * 3 + k * 5), y - 72 - Math.round(k * 20), r, r, k > .6 ? "rgba(255,252,244,.55)" : "#fffcf4"); } }
    gear(A, x + hw + 1, y - 30, 8, "#9aa7b0", "#7d8a94", a); gear(A, x - hw - 1, y - 25, 7, "#9aa7b0", "#7d8a94", -a);
    /* a glass with something that bubbles */
    var gx = x + hw - 13; A.ob(gx, y - 62, 8, 18, "#dff2f6"); A.box(gx, y - 54, 8, 10, "#7cc6b4"); A.box(gx + 1, y - 61, 1, 15, "#ffffff"); A.ob(gx - 1, y - 64, 10, 2, "#b8842c"); for (i = 0; i < 3; i++) A.box(gx + 2 + i * 2, y - 46 - Math.round(S.rm ? i * 2 : (t * 7 + i * 3) % 8), 1, 1, "#e6fff6");
    /* the body */
    A.box(x - hw - 1, y - 45, hw * 2 + 2, 45, K); A.box(x - hw + 1, y - 47, hw * 2 - 2, 2, K); A.box(x - hw, y - 44, hw * 2, 44, "#e0b050"); A.box(x - hw + 1, y - 46, hw * 2 - 2, 2, "#f6d888"); A.box(x - hw, y - 44, 2, 44, "#f6d888"); A.box(x + hw - 3, y - 44, 3, 44, "#b8842c"); A.box(x - hw, y - 3, hw * 2, 3, "#b8842c"); [[-1, -41], [1, -41], [-1, -7], [1, -7]].forEach(function(p){ A.box(x + p[0] * (hw - 5) - (p[0] > 0 ? 1 : 0), y + p[1], 2, 2, "#8c6420"); });
    /* the dial. The needle trembles a little, always at the same place */
    var want = end ? 0 : 1; V.nd = V.nd == null || S.rm ? want : V.nd + (want - V.nd) * .1; dial(A, x, y - 45, 24, V.nd + (S.rm ? 0 : Math.sin(t * 9) * .02)); letters(A, "?", x - 9.5, y - 58, "#3c7a9e"); letters(A, "!", x + 10.5, y - 58, "#b83a2c");
    /* its eyes: two round lamps */
    var bl = !S.rm && (t % 3.7 < .12), lk = end ? [2, 1] : ph === "hello" ? [Math.round(Math.sin(t * .8) * 2), 0] : pr || S.busy && ph !== "show" ? [0, 2] : [Math.round(Math.sin(t * .9) * 2), 1]; var near = V.ry < CMIN - 1; [-1, 1].forEach(function(s){ var ex0 = x + s * (hw - (near ? 7 : 19)), ey = y - (near ? 16 : 33); if (near){ ball(A, ex0, ey, 6, K); ball(A, ex0, ey, 5, bl ? "#e0b050" : "#fffbe6"); if (bl || joy) A.box(ex0 - 3, ey, 7, 1, K); else ball(A, ex0 + (odd ? 0 : Math.sign(lk[0])), ey + (odd ? 0 : Math.sign(lk[1])), odd ? 1 : 2, K); return; } ball(A, ex0, ey, 9, K); ball(A, ex0, ey, 8, "#b8842c"); ball(A, ex0, ey, 7, K); ball(A, ex0, ey, 6, bl ? "#e0b050" : "#fffbe6");
      if (bl) A.box(ex0 - 5, ey + 1, 11, 1, K); else if (joy){ [[-3, 1], [-2, 0], [-1, -1], [0, -1], [1, -1], [2, 0], [3, 1]].forEach(function(p){ A.box(ex0 + p[0], ey + p[1] - 1, 1, 2, K); }); } else if (odd){ ball(A, ex0, ey, 1, K); } else { A.box(ex0 + lk[0] - 2, ey + lk[1] - 2, 5, 5, K); A.box(ex0 + lk[0] - 1, ey + lk[1] - 3, 3, 7, K); A.box(ex0 + lk[0] - 1, ey + lk[1] - 2, 2, 2, "#ffffff"); } });
    /* a small smile (or a small o) between the eyes, */
    if (near) ; else if (odd) { ball(A, x, y - 29, 2, K); A.box(x - 1, y - 30, 2, 2, "#a8432f"); } else { A.box(x - 4, y - 31, 1, 2, K); A.box(x + 4, y - 31, 1, 2, K); A.box(x - 3, y - 29, 7, 1, K); }
    /* the plate with its favorite word */
    var w = end ? "NOT SURE" : round === 2 && ph !== "hello" ? "SO SURE!" : "SURE"; A.ob(x - 29, y - 22, 58, 12, "#2c3e46"); A.box(x - 29, y - 22, 58, 1, "#1c2a30"); letters(A, w, x, y - 19, end ? "#9ad8f0" : "#ffd65c");
    /* a small lamp for each card that is done */
    if (total && !end && ph !== "hello") for (i = 0; i < total; i++){ var lx = x - Math.round((total - 1) * 4.5) + i * 9, on = i < won; A.box(lx - 2, y - 7, 5, 5, K); A.box(lx - 1, y - 6, 3, 3, on ? "#a6e874" : "#8c6420"); if (on) A.box(lx - 1, y - 6, 1, 1, "#ffffff"); } }
  function drawer(k){ var cw = Math.round(cardW(S.W * S.z, S.z) / S.z), x = Math.round(S.W / 2 - cw / 2), y = Math.round(V.dy + (1 - k) * (V.dh + 12)), h = V.dh; A.box(x + 2, y - 3, cw, h, "rgba(43,20,16,.35)"); A.ob(x, y, cw, h, "#8c5c3e"); A.box(x + 3, y + 3, cw - 6, h - 6, K); A.box(x + 4, y + 4, cw - 8, h - 8, "#54382a"); A.box(x + 4, y + 4, cw - 8, 2, "#3f281e"); A.ob(x - 2, y + h - 10, cw + 4, 10, "#c08a5c"); A.box(x - 2, y + h - 10, cw + 4, 2, "#e6b984"); A.box(x - 2, y + h - 2, cw + 4, 2, "#94623e"); var m = Math.round(S.W / 2); A.ob(m - 9, y + h - 7, 18, 4, "#d9a441"); A.box(m - 9, y + h - 7, 18, 1, "#f6d888"); }

  G.step = function(dt){ if (V.ry == null) return; if (S.over && ph !== "end"){ ph = "end"; S.clearUI(); cards = []; note = null; drop(); home(); printT = S.rm ? -9 : S.t; snd.print(); S.burst(S.W / 2, V.to - 30, ["#ffd65c", "#f6968c", "#8fc4e8", "#86c072"], 26); }
    if (ph === "hello" || ph === "end"){ if (Math.abs(low() - V.fl) > .1) home(); } else if (Math.abs(S.cover() - cover) > .1) place();
    var k = S.rm ? 1 : 1 - Math.exp(-dt * 12); V.ry += (V.to - V.ry) * k; if (Math.abs(V.to - V.ry) < .4) V.ry = V.to; V.ff += (V.fl - V.ff) * k; if (Math.abs(V.fl - V.ff) < .4) V.ff = V.fl; if (opts.length) V.dr += (1 - V.dr) * (S.rm ? 1 : 1 - Math.exp(-dt * 15)); if (V.dr > .985) V.dr = 1;
    seen().forEach(function(c){ if (c.y == null || ph === "print") c.y = c.ty; c.y += (c.ty - c.y) * k; if (Math.abs(c.ty - c.y) < .3) c.y = c.ty; }); };
  /* the paper comes out in small jerks: only what is below the slot can be seen */
  function paper(l, x, y, bottom, slot, t0){ var k = S.rm ? 1 : clamp((S.t - t0) / .55, 0, 1), d = k >= 1 ? 0 : (1 - Math.floor(k * 9) / 9) * (bottom - slot), top = y - d - l.ah() / 2, cut = (slot - top) * S.z; l.at(x, y - d); l.el.style.clipPath = k >= 1 && top >= slot - 1 ? "" : "inset(" + Math.max(-14, Math.round(cut - 3)) + "px -14px -8px -14px)"; return k >= 1; }
  function shadow(l, y, slot){ var w = l.aw(), h = l.ah(), x = l.x, t = Math.max(slot, y - h / 2 + 3); if (y + h / 2 < slot) return; A.box(x - w / 2 + 1, y + h / 2 + 1, w + 3, 3, "rgba(28,34,60,.42)"); A.box(x + w / 2 + 1, t, 3, y + h / 2 + 1 - t, "rgba(28,34,60,.42)"); }
  G.draw = function(g){ if (V.ry == null){ home(); V.ry = V.to; V.ff = V.fl; } var W = S.W, cx = Math.round(W / 2), C = Math.round(V.ry), fl = Math.round(V.ff), slot = C + CB, hw = S.W < 180 ? 43 : 45, mx = cx - 4, end = ph === "end", hello = ph === "hello", mood = B.mood();
    g.drawImage(A.still(S, "rpshop", shop, W, S.H + UP + 60), 0, C - UP); A.use(g); sheet(slot, fl);
    /* the slot, as wide as the paper */
    var pw = Math.round(cardW(W * S.z, S.z) / S.z) + 6; A.box(cx - pw / 2, C + 9, pw, 4, K); machine(mx, C);
    var hk = V.hop != null && !S.rm ? clamp((S.t - V.hop) / .3, 0, 1) : 1, gx = mx + hw + 24, px = mx - hw - 19; if (W < 180){ gx = W - 17; px = 12; }
    H.CP.shadow(px, C + 1, 8, 1); H.CP.shadow(gx, C + 1, 12, 1); S.chick(end || ph === "show" && V.sad == null ? "cheer" : V.sad > S.t ? "sad" : ph === "show" && cards.every(right) ? "cheer" : "rest", px, C + 2, {dy: hk < 1 ? Math.round(Math.sin(hk * Math.PI) * 8) : 0, shadow: false}); A.use(g); S.critter("redpanda", mood, gx, C + 2, {shadow: false, flip: false}); A.use(g);
    if (note){ var ny = slot + (fl - slot) / 2; if (paper(note, cx, ny, ny + note.ah() / 2, slot, note.t + (end ? .2 : .5))) shadow(note, ny, slot); return; }
    if (opts.length){ drawer(V.dr); opts.forEach(function(o){ o.at(o.tx, o.ty + (1 - V.dr) * (V.dh + 12)); if (o.fly !== V.dr < 1){ o.fly = V.dr < 1; o.el.toggleAttribute("data-free", o.fly); } });   /* the robot tester measures them only in the open drawer */ }
    if (talk) talk.at(talk.tx, talk.ty); if (bA) bA.at(bA.tx, bA.ty); if (bB) bB.at(bB.tx, bB.ty);
    var L = seen(), last = L[L.length - 1], bot = last ? last.ty + last.l.ah() / 2 : 0; L.forEach(function(c){ var el = c.l.el, y = c.y, k; if (c.out != null){ k = clamp((S.t - c.out) / .25, 0, 1); k = k * k; c.l.at(c.tx + (px - c.tx) * k, c.y + (C - 8 - c.y) * k); el.style.transform += " scale(" + (1 - k * .9).toFixed(3) + ")"; el.style.opacity = k > .8 ? 0 : 1; return; }
      if (c.hop != null && !S.rm){ k = clamp((S.t - c.hop) / .22, 0, 1); y += Math.sin(k * Math.PI) * 2.5; } if (paper(c.l, c.tx, y, bot, slot, printT) || y > slot) shadow(c.l, c.l.y, slot); }); };
  G.lay = lay;
  /* for the robot tester */
  G.next = function(){ if (S.busy || !cards.length) return null; if (ph === "drawer") return opts[cards[0].o.b].el; if (ph !== "pick") return null; if (round !== 1) return right(cards[0]) ? bA.el : bB.el; var c = cards.filter(function(q){ return !right(q); })[0]; return c ? c.l.el : bA.el; };
  G.wrong = function(){ if (S.busy || !cards.length) return null; if (ph === "drawer") return opts[X.opts.map(function(b, i){ return i; }).filter(function(i){ return cards[0].o.ok.indexOf(i) < 0; })[0]].el; if (ph !== "pick") return null; if (round !== 1) return right(cards[0]) ? bB.el : bA.el; return cards.every(right) ? cards[0].l.el : bA.el; };
  G.peek = function(){ return {ph: ph, Q: Q, cards: cards, V: V, per: per, won: won, total: total}; };
  return G; }});
root.AdvBoss.DEF.redpanda.need = need;
})(window);
