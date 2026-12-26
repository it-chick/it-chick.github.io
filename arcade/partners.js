/* IT CHICK Academy · Word Partners (Dec 2026, owner): an egg-sorting game for English word partners (collocations), on the retro
   shell (arcade/retro.js). In the barn a hen lays an egg; it rolls down a zigzag chute with a word on a plate ("a decision").
   Tap the basket with the word that goes with it (make / do / have / take): the end of the chute swings there and the egg drops in.
   Right: a baby chick hatches in the basket and the next egg comes at once. Wrong: the egg bounces out and hops into the right basket,
   and the game stops on Mugi's note until Next (the owner's pacing rule: nothing that needs reading moves on by itself).
   Eggs come in trays of 8 from one set of baskets; a card lists the 8 phrases after each tray.
   Data: data/arcade-partners.js, built by tools/build_partners.js from dev/english/partners.json.
   Modes: Normal (3 trays, no clock, the egg waits at the end of the chute), Time Attack (90 s of sorting time: the clock runs only while an
   egg waits for an answer; a wrong basket costs 3 s), Endless (3 eggs; sort each egg before it reaches the end of the chute, a little
   faster every time; a tray with no mistakes wins an egg back). Boards: partner.relaxed, partner.timed, partner.endless.
   The baskets are buttons (HTML over the canvas), so they work with a tap, a click, the keys 1-4 or a screen reader. The 日本語 button
   adds the Japanese meaning to Mugi's notes and the tray cards (partnerg.ja); it hides when a set has no Japanese.
   Sprites: the hen is Coop Corners', the eggs and baby chicks are Pair Up's, Mugi and IT Chick come from shared/chickpix.js. */
(function(root){
"use strict";
var R = root.Retro, AFX = root.ArcadeFX, P = R.PAL, ICA = root.ICA;
var W = 160, H = 240, KEY = "partner", NAME = "Word Partners";
var TUNE = {tray: 8, trays: 3, clock: 90, penalty: 3, lives: 3, maxLives: 5, speed: 190, rush: .24, drop: .26, bounce: .62,
  slow: 8, faster: .12, fastest: 3, pts: {right: 100, streak: 20, streakMax: 200, quick: 50}};
var MODES = [["relaxed", "Normal", "3 trays of 8 eggs. No clock and no eggs to lose: each egg waits for you at the end of the chute."],
  ["timed", "Time Attack", "90 seconds of sorting. The clock stops while you read notes and cards. A wrong basket costs 3 seconds. Fast, correct answers score more."],
  ["endless", "Endless", "Sort each egg before it reaches the end of the chute. They roll a little faster every time. You have 3 lives, shown as eggs. A tray with no mistakes wins one back."]];
var BOARD = {relaxed: KEY + ".relaxed", timed: KEY + ".timed", endless: KEY + ".endless"};
var LEVELS = [["A2", "A2 準2級"], ["B1", "B1+ 2級"], ["B2", "B2 準1級"], ["C1", "C1 1級"]];
var RM = R.reduced();
/* the scene, in screen pixels: the loft with the hen and Mugi, three planks of chute, the swinging end, the baskets */
var LOFT = 47, WALL = 178, RIM = 187, PIV = {x: 80, y: 148}, SPOUT = 25;
var CHUTE = [[9, 80, 150, 90], [150, 110, 9, 120], [9, 139, 84, 147]];   /* where each plank's surface starts and ends, in rolling order */
var PATH = (function(){ var p = [[17, 40], [17, 73], [147, 82], [151, 92], [146, 102], [14, 111], [9, 121], [14, 131], [77, 139]], L = [0];
  for (var i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return {p: p, L: L, len: L[L.length - 1]}; })();

var app, cv, scr, screen, g, live, loop, layer, signEl, plateEl, noteEl, cardEl, baskEl, startCard, SP = {};
var G = null, paused = false, state = "title", title = {t: 0}, AUTO = false;

function store(){ return ICA.load(); }
function cfg(){ var a = store().arcade, k = KEY + "g"; a[k] = a[k] || {}; return a[k]; }
function modeOf(){ var m = (store().arcade.modes || {})[KEY]; return BOARD[m] ? m : "relaxed"; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes[KEY] = m; ICA.save(); }
function levelOf(){ var e = cfg().lv; return LEVELS.some(function(x){ return x[0] === e; }) ? e : "B2"; }
function setLevel(l){ cfg().lv = l; ICA.save(); }
function lvName(){ return LEVELS.filter(function(x){ return x[0] === levelOf(); })[0][1]; }
function modeRow(){ var m = modeOf(); return MODES.filter(function(x){ return x[0] === m; })[0]; }
function crtOn(){ return R.crt(); }
function jaOn(){ return !!cfg().ja; }
function setJa(b){ cfg().ja = b ? 1 : 0; ICA.save(); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
function say(t){ if (!live) return; live.textContent = ""; setTimeout(function(){ live.textContent = t; }, 30); }
function txt(s, x, y, col, o){ return R.text(g, s, x, y, col, o); }
function shuffle(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function rnd(n){ return Math.floor(Math.random() * n); }

/* ---------- the sets, and dealing a tray ---------- */
var SETS = null;
function sets(){ return SETS || (SETS = (root.PARTNERS || []).map(function(s){ var o = {id: s[0], lv: s[1], b: s[2]};
  o.eggs = s[3].map(function(e){ return {id: s[0] + "-" + e[0], n: e[0], b: e[1], t: e[2], ex: e[3], ja: e[4] || "", set: o}; }); return o; })); }
function setsOf(lv){ return sets().filter(function(s){ return s.lv === lv; }); }
function phrase(e){ return e.set.b[e.b] + " " + e.t; }
/* the eggs sorted right before: they come last; once a set holds nothing new, it starts over */
function seenOf(s){ var c = cfg(), m = c.seen = c.seen || {}; return m[s.id] = m[s.id] || []; }
function markSeen(e){ var l = seenOf(e.set); if (l.indexOf(e.n) < 0) l.push(e.n); if (l.length >= e.set.eggs.length) cfg().seen[e.set.id] = []; ICA.save(); }
/* the next set: other baskets than the last tray's, and the one dealt least often so far */
function pickSet(){
  var all = shuffle(setsOf(G.lv).slice()), c = all.length > 1 ? all.filter(function(s){ return s !== G.set; }) : all;
  /* the set dealt least often comes first (counted across games), so no set and no last few eggs of a set are left waiting */
  var tr = cfg().tr || {};
  function rank(s){ return tr[s.id] || 0; }
  return c.map(function(s){ return [rank(s), s]; }).sort(function(a, b){ return a[0] - b[0]; })[0][1];
}
/* 8 eggs: every basket at least once and none more than its share; new eggs first; never the same basket three times in a row */
function dealTray(s){
  var seen = seenOf(s), n = Math.min(TUNE.tray, s.eggs.length), cap = Math.ceil(n / s.b.length) + 1, got = [], cnt = s.b.map(function(){ return 0; });
  function rank(e){ return G.used[e.id] ? 2 : seen.indexOf(e.n) >= 0 ? 1 : 0; }
  var list = shuffle(s.eggs.slice()).map(function(e){ return [rank(e), e]; }); list.sort(function(a, b){ return a[0] - b[0]; }); list = list.map(function(x){ return x[1]; });
  function take(e){ got.push(e); cnt[e.b]++; }
  s.b.forEach(function(b, i){ var e = list.filter(function(x){ return x.b === i; })[0]; if (e) take(e); });
  [cap, 99].forEach(function(c){ list.forEach(function(e){ if (got.length < n && got.indexOf(e) < 0 && cnt[e.b] < c) take(e); }); });
  for (var k = 0; k < 40; k++){ shuffle(got); if (!got.some(function(e, i){ return i > 1 && got[i - 1].b === e.b && got[i - 2].b === e.b; })) break; }
  got.forEach(function(e){ G.used[e.id] = 1; }); var tc = cfg(); tc.tr = tc.tr || {}; tc.tr[s.id] = (tc.tr[s.id] || 0) + 1; ICA.save();
  return got;
}

/* ---------- sprites ---------- */
function pix(rows, pal){
  var c = document.createElement("canvas"); c.width = rows[0].length; c.height = rows.length; var x = c.getContext("2d");
  rows.forEach(function(r, y){ for (var i = 0; i < r.length; i++){ var col = pal[r[i]] || BASE[r[i]]; if (r[i] !== "." && col){ x.fillStyle = col; x.fillRect(i, y, 1, 1); } } });
  return c;
}
var BASE = {O: "#3b2419", E: "#2b1a12", B: "#f28434", C: "#f6968c", W: "#fffcf0"};
/* Pair Up's eggs, baby chicks, note and spark (arcade/pairup.js) */
var EGG = ["...OOOO...", "..OHBBBO..", ".OHHBBBBO.", ".OHBBBBSO.", "OHBBBBBBSO", "OBBBBDBBSO", "OBBBBBBBSO", "ODBBBBBDSO", "OBBBBBBSSO", "OBBBDBBSSO", ".OSBBBSSO.", "..OSSSSO..", "...OOOO..."];
var EGG_CRACK = EGG.map(function(r, y){ return y === 5 ? "OBOBOBOBSO" : y === 6 ? "OOBOBOBOOO" : r; });
var SHADES = [{B: "#fff7e3", H: "#ffffff", S: "#e6d3b3", D: "#fff7e3"}, {B: "#d7f0f2", H: "#f2feff", S: "#a8d2d6", D: "#d7f0f2"},
  {B: "#f4dcc0", H: "#fff2e0", S: "#d9b48f", D: "#f4dcc0"}, {B: "#efe2cc", H: "#fcf5e8", S: "#d4bfa0", D: "#b89670"}];
var BABY = ["......OO.O......", ".....OYYOYO.....", "......OYYO......", "....OOOYYOOO....", "...OYYYYYYYYO...", "..OYYYYYYYYYYO..", ".OYYYYYYYYYYYYO.", ".OYYEWYYYYEWYYO.", ".OYYEEYYYYEEYYO.", ".OCYYYYBBYYYYCO.", "OYOYYYYBBYYYYOYO", ".OYOYYYYYYYYOYO.", "..OYYYYYYYYYYO..", "..OSYYYYYYYYSO..", "...OSSYYYYSSO...", "....OOOOOOOO...."];
var BABY_BLINK = BABY.map(function(r, y){ return y === 7 ? ".OYYYYYYYYYYYYO." : r; });
var BABY_CHEEP = BABY.map(function(r, y){ return y === 7 ? ".OYYYEYYYYEYYYO." : y === 8 ? ".OYYEYEYYEYEYYO." : y === 10 ? "OYOYYYYEEYYYYOYO" : y === 11 ? ".OYOYYYBBYYYOYO." : r; });
var FLUFF = [{Y: "#ffd65c", S: "#ecaa3e"}, {Y: "#fff1c7", S: "#e6cf95"}, {Y: "#eab07e", S: "#c7824e"}, {Y: "#e6e2dc", S: "#bdb5ab"}];
var NOTE = ["..OOO", "..O.O", "..O.O", "OOO..", "OOO.."], SPARK = ["..G..", "..O..", "GOOOG", "..O..", "..G.."];
/* Coop Corners' hen (arcade/coop.js), 20 x 20 */
var HEN_FRONT = [
  "....................", "........K..K........", ".......KRKKRK.......", ".......KRRRRK.......",
  ".....KKKKKKKKKK.....", "....KWWWWWWWWWWK....", "...KWWHEWWWWHEWWK...", "..KWWWEEWyyWEEWWWK..",
  "..KWWPWWWyyWWWPWWK..", ".KWWWWWWWRRWWWWWWWK.", ".KWWWWWWWRRWWWWWWWK.", "KWdWWWWWWWWWWWWWWdWK",
  "KWdWWWWWWWWWWWWWWdWK", "KWWdWWWWWWWWWWWWdWWK", "KcWWddWWWWWWWWddWWcK", ".KcWWWWWWWWWWWWWWcK.",
  ".KccWWWWWWWWWWWWccK.", "..KKccccccccccccKK..", "....KKKKKKKKKKKK....", "......KOK..KOK......"];
var HEN_SIDE = [
  "....................", "..........K.K.K.....", ".........KRKRKRK....", ".........KRRRRRK....",
  "........KKKKKKKKK...", "......KKWWWWWWWWWK..", "..KK.KWWWWWWWWHEWK..", ".KWWKWWWWWWWWWEEWKK.",
  ".KWWWWWWWWWWWWPWWyyK", "KWWWWWWWWWWWWWWWKyK.", "KWWWWWWWWWWWWWWRK...", "KWWWWddddWWWWWWRK...",
  "KWWWdWWWWdWWWWWWK...", "KcWWWdWWWdWWWWWcK...", ".KcWWWddWWWWWWccK...", ".KccWWWWWWWWWcccK...",
  "..KccWWWWWWccccK....", "...KKccccccccKK.....", ".....KKKKKKKKK......", "......KOK.KOK......."];
var HEN_HAPPY = [
  "....................", "........K..K........", ".......KRKKRK.......", ".......KRRRRK.......",
  ".....KKKKKKKKKK.....", "....KWWWWWWWWWWK....", "K..KWWKWWWWWWKWWK..K", "KWKWWKWKWyyWKWKWWKWK",
  "KWWWWPWWWyyWWWPWWWWK", "KWWdWWWWWRRWWWWWdWWK", ".KWdWWWWWRRWWWWWdWK.", ".KWWWWWWWWWWWWWWWWK.",
  ".KWWWWWWWWWWWWWWWWK.", ".KWWWWWWWWWWWWWWWWK.", ".KcWWWWWWWWWWWWWWcK.", ".KcWWWWWWWWWWWWWWcK.",
  "..KccWWWWWWWWWWccK..", "...KKccccccccccKK...", ".....KKKKKKKKKK.....", "......KOK..KOK......"];
function sprites(){
  var CP = root.ChickPix; if (CP){ var s = CP.sprites(); SP.chick = s.chick; SP.happy = s.happy; SP.bonk = s.bonk; SP.wings = s.wings; SP.mugi = s.mugi; }
  SP.eggs = SHADES.map(function(c){ return pix(EGG, c); }); SP.cracked = SHADES.map(function(c){ return pix(EGG_CRACK, c); });
  SP.shellTop = SHADES.map(function(c){ return pix(EGG.slice(0, 6), c); }); SP.shellBot = SHADES.map(function(c){ return pix(EGG.slice(6), c); });
  /* the egg rolling: eight turns, each drawn once with hard pixels */
  SP.roll = SP.eggs.map(function(e){ return [0, 1, 2, 3, 4, 5, 6, 7].map(function(k){ var c = document.createElement("canvas"); c.width = c.height = 17; var x = c.getContext("2d"); x.imageSmoothingEnabled = false;
    x.translate(8.5, 8.5); x.rotate(k * Math.PI / 4); x.drawImage(e, -5, -6.5); 
    var d = x.getImageData(0, 0, 17, 17); for (var i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0; x.putImageData(d, 0, 0); return c; }); });
  SP.baby = FLUFF.map(function(c){ return pix(BABY, c); }); SP.blink = FLUFF.map(function(c){ return pix(BABY_BLINK, c); }); SP.cheep = FLUFF.map(function(c){ return pix(BABY_CHEEP, c); });
  SP.note = pix(NOTE, {O: P.gold}); SP.spark = pix(SPARK, {O: "#fffcf0", G: P.gold});
  var hp = {K: "#3b2419", W: "#fffcf0", c: "#efe0c2", d: "#d9c29c", R: "#e0483e", y: "#f7b23e", O: "#f28434", E: "#3b2419", H: "#fffcf0", P: "#f6968c"};
  SP.hen = pix(HEN_SIDE, hp); SP.henF = pix(HEN_FRONT, hp); SP.henH = pix(HEN_HAPPY, hp);
}
function worn(spr, x, y){ var PZ = root.ICAPrizes; if (PZ && PZ.drawWorn) PZ.drawWorn(g, spr, x, y); else g.drawImage(spr, x, y); }
var PARTS = [], POPS = [], NOTES = [];
function burst(x, y, n, cols){ if (RM) return; cols = cols || [P.gold, P.cream, P.pink, "#fffcf0"]; for (var i = 0; i < n; i++){ var a = Math.random() * Math.PI * 2, v = 25 + Math.random() * 50;
  PARTS.push({x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 25, life: .4 + Math.random() * .35, c: cols[i % cols.length]}); } if (PARTS.length > 160) PARTS.splice(0, PARTS.length - 160); }
function popup(x, y, t, col){ POPS.push({x: x, y: y, t: t, c: col || P.gold, life: 1}); if (POPS.length > 8) POPS.shift(); }

/* ---------- a game ---------- */
function newGame(mode){
  G = {mode: mode, lv: levelOf(), used: {}, played: {}, set: null, tray: [], marks: [], n: 0, i: 0, k: 0, score: 0, streak: 0, best: 0, right: 0, slips: 0, lives: TUNE.lives, clock: TUNE.clock, log: [],
    sub: "ready", t: 0, egg: null, res: [], pick: -1, ang: Math.PI / 2, tang: Math.PI / 2, off: 0, shake: 0, cheer: 0, bonk: 0, mugi: 0, lay: 0, judge: null, end: "", endAfter: false, told: "", cd: 0};
  PARTS.length = POPS.length = NOTES.length = 0;
  newTray(pickSet());
}
function newTray(s){ G.set = s; G.tray = dealTray(s); G.marks = []; G.i = 0; G.n++; G.res = s.b.map(function(){ return []; }); renderBaskets(); }
function countdown(){ if (!G || G.sub !== "ready" || G.t < .7) return 0; return Math.max(1, 3 - Math.floor((G.t - .7) / .9)); }
/* the middle of basket i and its width */
function bw(){ return G.set.b.length === 3 ? 48 : 37; }
function bx(i){ var n = G.set.b.length, w = bw(), gap = n === 3 ? 4 : 2; return (W - (n * w + (n - 1) * gap)) / 2 + i * (w + gap) + w / 2; }
/* the hen lays the next egg */
function lay(){
  var e = G.tray[G.i]; G.k++; G.pick = -1; G.judge = null; G.tang = Math.PI / 2;
  G.egg = {e: e, s: 0, shade: rnd(4), x: 0, y: 0, st: "roll"}; G.sub = "roll"; G.t = 0; G.lay = .35; R.sfx("paddle");
  if (RM && G.mode !== "endless") G.egg.s = 1;
  plateEl.innerHTML = "<span>" + esc(e.t) + "</span>"; plateEl.hidden = false; renderSign(); renderNote();
  say((G.i === 0 ? "Baskets: " + G.set.b.join(", ") + ". " : "") + e.t);
}
/* the learner picks basket i: the chute's end swings there and the egg speeds up */
function choose(i){
  if (!G || G.sub !== "roll" || paused || G.t < .16 || i < 0 || i >= G.set.b.length) return;   /* the short wait: a second tap on the last basket isn't an answer */
  R.unlock(); G.pick = i; G.took = G.t; G.sub = "rush"; G.t = 0; G.s0 = G.egg.s; G.tang = Math.atan2(RIM - PIV.y - 4, bx(i) - PIV.x); R.sfx("launch"); renderBaskets();
}
function landed(){
  var e = G.egg.e, ok = G.pick === e.b, x = bx(G.pick);
  if (ok){
    G.right++; G.streak++; G.best = Math.max(G.best, G.streak);
    var pts = TUNE.pts.right + Math.min((G.streak - 1) * TUNE.pts.streak, TUNE.pts.streakMax) + (G.mode === "timed" ? Math.max(0, Math.round(TUNE.pts.quick * (1 - G.took / 4))) : 0); G.score += pts;
    G.res[e.b].push({t: 0, shade: G.egg.shade, fluff: rnd(4), ph: Math.random() * 6}); burst(x, RIM - 2, 8, ["#ffd65c", "#d9a640", "#fff1c7"]); popup(x, RIM - 24, "+" + pts, P.gold); R.sfx("pop", Math.min(G.streak, 8));
    G.cheer = .6; G.mugi = .5; G.told = phrase(e); G.log.push({e: e, ok: true, pick: G.pick}); G.marks.push(1); markSeen(e);
    say("Right. " + phrase(e) + "."); after();
  } else {
    slip(); if (G.mode === "timed"){ G.clock = Math.max(0, G.clock - TUNE.penalty); popup(80, 60, "-" + TUNE.penalty + " SEC", P.pink); if (G.clock <= 0) G.endAfter = true; }
    G.judge = {e: e, pick: G.pick}; G.log.push({e: e, ok: false, pick: G.pick}); G.sub = "bounce"; G.t = 0; burst(x, RIM - 4, 6, [P.pink, "#fffaf2"]);
  }
}
function slip(){ G.streak = 0; G.slips++; G.told = ""; G.marks.push(0); G.bonk = .7; G.shake = .25; R.sfx("wrong"); if (G.mode === "endless"){ G.lives--; popup(80, 60, "-1 EGG", P.pink); if (G.lives <= 0) G.endAfter = true; } }
/* Endless: the egg reached the end of the chute before an answer */
function late(){ var e = G.egg.e; slip(); G.judge = {e: e, pick: -1}; G.log.push({e: e, ok: false, pick: -1}); G.sub = "late"; G.t = 0; G.egg.st = "crack"; burst(G.egg.x, G.egg.y, 8, ["#fffcf0", "#e6d3b3"]); }
function openNote(){
  G.sub = "note"; G.t = 0; plateEl.hidden = true; renderNote(); renderSign(); renderBaskets(); focusOn("wpnext");
  var j = G.judge; say((j.pick < 0 ? "Too slow. " : "Not " + G.set.b[j.pick] + ". ") + "We say: " + phrase(j.e) + ". " + j.e.ex);
}
/* after an egg: the next one, or the end of the tray */
function after(){
  if (G.endAfter) return over(G.mode === "timed" ? "TIME UP!" : "GAME OVER");
  G.i++; G.egg = null; plateEl.hidden = true;
  if (G.i < G.tray.length) lay(); else { G.sub = "party"; G.t = 0; R.sfx("clear"); G.tang = Math.PI / 2; renderSign(); renderNote(); renderBaskets(); }
}
function lastTray(){ return G.mode === "relaxed" && G.n >= TUNE.trays; }
function openCard(){
  G.sub = "card"; G.t = 0; G.clean = G.marks.every(function(m){ return m; }); G.won = false;
  if (G.mode === "endless" && G.clean && G.lives < TUNE.maxLives){ G.lives++; G.won = true; }
  renderCard(); focusOn("wpnext"); cardEl.querySelector(".wp-list").scrollTop = 0; more();
  say((G.clean ? "A clean tray! " : "Tray done. ") + G.tray.map(phrase).join(", ") + ".");
}
function next(){
  if (state !== "play" || paused || !G || G.t < .3) return;
  if (G.sub === "note"){ R.unlock(); R.sfx("tick"); cv.focus({preventScroll: true}); after(); return; }
  if (G.sub !== "card") return;
  R.unlock(); cv.focus({preventScroll: true}); cardEl.hidden = true; cardEl.innerHTML = "";
  if (lastTray()) return over("ALL CLEAR!");
  var s = pickSet(); G.told = "";
  if (s === G.set){ newTray(s); lay(); return; }
  G.nset = s; G.sub = "swap"; G.t = 0; G.swapped = false; R.sfx("start"); renderSign(); say("New baskets: " + s.b.join(", ") + ".");
}
function over(label){
  if (G.sub === "end") return;
  G.end = label; G.sub = "end"; G.t = 0; G.egg = null; plateEl.hidden = true; AFX.musicStop(); AFX.duckMusic(1); R.session.off(); R.sfx(label === "ALL CLEAR!" ? "clear" : "lose");
  cardEl.hidden = true; cardEl.innerHTML = ""; G.judge = null; renderNote(); renderSign(); renderBaskets();
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time’s up." : "All clear!");
}
function focusOn(id){ setTimeout(function(){ var b = document.getElementById(id); if (b) b.focus({preventScroll: true}); }, 40); }

/* ---------- one fixed step ---------- */
function at(s){ var d = Math.max(0, Math.min(1, s)) * PATH.len, i = 1; while (i < PATH.L.length - 1 && d > PATH.L[i]) i++;
  var f = (d - PATH.L[i - 1]) / (PATH.L[i] - PATH.L[i - 1]), a = PATH.p[i - 1], b = PATH.p[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
function tip(){ return [PIV.x + Math.cos(G.ang) * SPOUT, PIV.y - 7 + Math.sin(G.ang) * SPOUT]; }
function rollTime(){ return Math.max(TUNE.fastest, TUNE.slow - (G.k - 1) * TUNE.faster); }
function parts(dt){
  for (var k = 0; k < PARTS.length; k++){ var q = PARTS[k]; if (q.life <= 0) continue; q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 140 * dt; }
  for (k = 0; k < POPS.length; k++){ var u = POPS[k]; if (u.life <= 0) continue; u.life -= dt * .9; u.y -= 14 * dt; }
  for (k = 0; k < NOTES.length; k++){ u = NOTES[k]; if (u.life > 0){ u.life -= dt; u.y -= 14 * dt; } }
}
function step(dt){
  title.t += dt; if (state === "title"){ parts(dt); return; }
  if (state !== "play" || paused || !G) return;
  G.t += dt; ["shake", "cheer", "bonk", "mugi", "lay"].forEach(function(k){ if (G[k] > 0) G[k] -= dt; }); parts(dt);
  G.res.forEach(function(r, i){ r.forEach(function(c){ var o = c.t; c.t += dt; if (o < .14 && c.t >= .14){ burst(bx(i), RIM - 8, 6, ["#fffcf0", P.gold]); NOTES.push({x: bx(i) + 7, y: RIM - 24, life: .9}); if (NOTES.length > 6) NOTES.shift(); } }); });
  G.ang = RM ? G.tang : G.ang + (G.tang - G.ang) * Math.min(1, dt * 18);
  var sub = G.sub, E = G.egg, p, f;
  if (sub === "ready"){ var cd = countdown(); if (cd && cd !== G.cd){ G.cd = cd; R.sfx("tick"); say(String(cd)); } if (G.t > 3.4) lay(); return; }
  if (sub === "roll"){
    if (G.mode === "endless"){ E.s += dt / rollTime(); } else E.s = Math.min(1, E.s + dt * TUNE.speed / PATH.len);
    p = at(E.s); E.x = p[0]; E.y = p[1];
    if (G.mode === "timed"){ var before = Math.ceil(G.clock); G.clock -= dt; if (G.clock <= 10 && Math.ceil(G.clock) < before && G.clock > 0) R.sfx("tick"); if (G.clock <= 0){ G.clock = 0; over("TIME UP!"); return; } }
    if (G.mode === "endless" && E.s >= 1) late();
    return;
  }
  if (sub === "rush"){ f = Math.min(1, G.t / Math.max(.06, TUNE.rush * (1 - G.s0))); E.s = G.s0 + (1 - G.s0) * f; p = at(E.s); E.x = p[0]; E.y = p[1]; if (f >= 1){ G.sub = "drop"; G.t = 0; } return; }
  if (sub === "drop"){ f = Math.min(1, G.t / TUNE.drop); var q = tip(), tx = bx(G.pick);
    if (f < .4){ var a = f / .4; E.x = 77 + (q[0] - 77) * a; E.y = 139 + (q[1] - 139) * a; }
    else { a = (f - .4) / .6; E.x = q[0] + (tx - q[0]) * a; E.y = q[1] + (RIM + 2 - q[1]) * a * a; }
    if (f >= 1) landed(); return; }
  if (sub === "bounce"){ f = Math.min(1, G.t / TUNE.bounce); var x0 = bx(G.pick), x1 = bx(E.e.b) + (G.res[E.e.b].length ? 10 : 0); E.x = x0 + (x1 - x0) * f; E.y = RIM - 5 - Math.sin(f * Math.PI) * 32; if (f >= 1) openNote(); return; }
  if (sub === "late"){ if (G.t > .55) openNote(); return; }
  if (sub === "party"){ if (G.t > .8) openCard(); return; }
  if (sub === "swap"){
    f = G.t / 1.5; G.off = RM ? 0 : f < .3 ? Math.pow(f / .3, 2) * 62 : f < .4 ? 62 : f < .7 ? (1 - (f - .4) / .3) * (1 - (f - .4) / .3) * 62 : 0;
    if (!G.swapped && f >= .35){ G.swapped = true; newTray(G.nset); }
    if (f >= 1){ G.off = 0; lay(); } return; }
  if (sub === "note" || sub === "card"){ if (AUTO && G.t > .5) next(); return; }
  if (sub === "end" && G.t > 1.8) results();
}

/* ---------- drawing: the barn ---------- */
function box(x, y, w, h, c){ g.fillStyle = c; g.fillRect(x, y, w, h); }
function barn(wall){
  box(0, 11, W, wall - 11, "#7a4e34");
  g.fillStyle = "#66402a"; for (var y = 20; y < wall; y += 10) g.fillRect(0, y, W, 1);
  g.fillStyle = "rgba(43,26,18,.25)"; for (var x = 27; x < W; x += 40) g.fillRect(x, 11, 1, wall - 11);
  box(0, wall, W, 2, "#3b2419"); box(0, wall + 2, W, 2, "#8c5c3e"); box(0, wall + 4, W, H - wall - 4, "#e6ca85");
  g.fillStyle = "#d9ba71"; for (var fy = wall + 10; fy < H; fy += 12) g.fillRect(0, fy, W, 2);
  g.fillStyle = "#c9a557"; for (var i = 0; i < 26; i++) g.fillRect((i * 53 + 17) % (W - 4), wall + 6 + (i * 37) % (H - wall - 8), 4, 1);
}
function beam(x0, x1, wall){ g.fillStyle = "rgba(255,244,196,.09)"; g.beginPath(); g.moveTo(x0, 11); g.lineTo(x0 + 42, 11); g.lineTo(x1 + 60, wall); g.lineTo(x1, wall); g.closePath(); g.fill(); }
function bale(x, y, w, h){ box(x, y, w, h, "#3b2419"); box(x + 1, y + 1, w - 2, h - 2, "#d9b25a"); box(x + 1, y + 1, w - 2, 2, "#f0d488");
  g.fillStyle = "#b98f3e"; for (var i = 0; i < w * h / 26; i++) g.fillRect(x + 2 + (i * 17) % (w - 6), y + 4 + (i * 7) % (h - 6), 3, 1);
  box(x + Math.round(w * .28), y + 1, 1, h - 2, "#8c5c3e"); box(x + Math.round(w * .72), y + 1, 1, h - 2, "#8c5c3e"); }
/* one plank of the chute: the back edge is drawn before the egg, the front board after it, so the egg sits in the trough */
function plank(c, front, dy){ var a = c[0] < c[2] ? c : [c[2], c[3], c[0], c[1]], n = a[2] - a[0]; dy = dy || 0;
  for (var i = 0; i <= n; i++){ var y = Math.round(a[1] + (a[3] - a[1]) * i / n) + dy, x = a[0] + i, end = i === 0 || i === n;
    if (!front){ box(x, y - 5, 1, 1, "#3b2419"); box(x, y - 4, 1, 4, end ? "#3b2419" : "#5a3826"); }
    else { box(x, y - 1, 1, 6, "#3b2419"); if (!end){ box(x, y, 1, 1, "#d8a674"); box(x, y + 1, 1, 2, i % 24 === 23 ? "#7f5536" : "#b27d50"); box(x, y + 3, 1, 1, "#8c5c3e"); } } }
  if (front) for (i = 6; i < n; i += 24){ y = Math.round(a[1] + (a[3] - a[1]) * i / n) + dy; box(a[0] + i, y + 1, 1, 1, "#3b2419"); } }
function post(x, y0, y1){ box(x, y0, 4, y1 - y0, "#3b2419"); box(x + 1, y0, 2, y1 - y0, "#6e4630"); }
/* the swinging end: a short trough from the pivot, in hard pixels */
function spout(ang){
  var dx = Math.cos(ang), dy = Math.sin(ang), k, x, y;
  for (k = 0; k <= SPOUT; k++){ x = Math.round(PIV.x + dx * k); y = Math.round(PIV.y + dy * k); box(x - 6, y - 2, 13, 5, "#3b2419"); }
  for (k = 0; k < SPOUT; k++){ x = Math.round(PIV.x + dx * k); y = Math.round(PIV.y + dy * k); box(x - 5, y - 1, 11, 3, "#c08a5c"); }
  for (k = 2; k <= SPOUT; k++){ x = Math.round(PIV.x + dx * k); y = Math.round(PIV.y + dy * k); box(x - 3, y - 1, 7, 3, "#7f5536"); }
}
function pivot(){ box(PIV.x - 3, PIV.y - 2, 7, 7, "#3b2419"); box(PIV.x - 2, PIV.y - 1, 5, 5, "#e9c46a"); box(PIV.x, PIV.y + 1, 1, 1, "#3b2419"); }
/* a woven basket with a colored cloth over its rim and a plate for its word (the word is HTML) */
var CLOTH = [["#86b9e0", "#cfe7f7"], ["#f6968c", "#ffd3cc"], ["#a3c79a", "#dcefd0"], ["#c0a8cc", "#e8dcee"]];
function basket(x, y, w, i, lit){
  var h = 49, l = Math.round(x - w / 2), r;
  if (lit){ g.fillStyle = P.gold; g.fillRect(l - 2, y - 2, w + 4, 9); g.fillRect(l - 1, y + 6, w + 2, h - 4); }
  box(l + 1, y + 4, w - 2, h - 5, "#3b2419"); box(l + 2, y + h - 1, w - 4, 1, "#3b2419");
  for (r = 0; r < 10; r++){ var yy = y + 7 + r * 4; for (var c = 0; c * 5 < w - 4; c++){ var on = (r + c) % 2, x0 = l + 2 + c * 5, ww = Math.min(5, l + w - 2 - x0); box(x0, yy, ww, 4, on ? "#c98f52" : "#a86f3a"); box(x0, yy, ww, 1, on ? "#e0b075" : "#bd8248"); if (on) box(x0, yy + 3, ww, 1, "#8a5636"); } }
  box(l, y, w, 7, "#3b2419"); box(l + 1, y + 1, w - 2, 5, CLOTH[i][0]); box(l + 1, y + 1, w - 2, 1, CLOTH[i][1]);
  for (c = l + 3; c < l + w - 5; c += 6){ box(c, y + 6, 5, 2, CLOTH[i][0]); box(c, y + 8, 5, 1, "#3b2419"); box(c + 1, y + 3, 2, 2, CLOTH[i][1]); }
}
function babies(list, x, w, party){
  var a = list.slice(-3), n = a.length, gap = n === 3 ? Math.min(12, (w - 17) / 2) : 15;
  a.forEach(function(c, i){ var cx = Math.round(x + (i - (n - 1) / 2) * gap), t = c.t, y = RIM - 13;
    g.save(); g.beginPath(); g.rect(x - w / 2 - 4, 11, w + 8, RIM - 8); g.clip();
    if (t < .14) g.drawImage(SP.cracked[c.shade], cx - 5, y + 1);
    else {
      var hop = RM ? 0 : t < .5 ? Math.round(Math.sin((t - .14) / .36 * Math.PI) * 6) : party ? Math.round(Math.abs(Math.sin(title.t * 11 + c.ph)) * 3) : Math.sin(title.t * 2.6 + c.ph) > .93 ? 1 : 0;
      g.drawImage((t < .9 || party ? SP.cheep : Math.sin(title.t * 1.3 + c.ph) > .97 ? SP.blink : SP.baby)[c.fluff], cx - 8, y - hop);
      if (t < .5 && !RM){ var k = (t - .14) / .36; g.drawImage(SP.shellTop[c.shade], cx - 5 - Math.round(k * 12), y - Math.round(Math.sin(k * Math.PI) * 7) + Math.round(k * 9)); g.drawImage(SP.shellBot[c.shade], cx - 3 + Math.round(k * 10), y + 5 - Math.round(Math.sin(k * Math.PI) * 6) + Math.round(k * 6)); }
    }
    g.restore(); });
}
function eggAt(x, y, shade, st){
  if (st === "crack"){ g.drawImage(SP.cracked[shade], Math.round(x) - 5, Math.round(y) - 6); return; }
  var k = RM || st === "still" ? 0 : ((Math.round(x / 6.2 / (Math.PI / 4)) % 8) + 8) % 8; g.drawImage(SP.roll[shade][k], Math.round(x) - 8, Math.round(y) - 8);
}
function folk(spr, x, y, flip){ if (!spr) return; if (flip){ g.save(); g.translate(x + 20, y); g.scale(-1, 1); worn(spr, 0, 0); g.restore(); } else worn(spr, x, y); }
function hop(t, a, sp){ return RM || t <= 0 ? 0 : Math.round(Math.abs(Math.sin(t * sp)) * a); }
/* the loft: a plank floor with a hole over the chute, the hen on her straw, Mugi */
function loft(y, layT, happy, mugiT){
  box(0, y, W, 5, "#3b2419"); box(0, y + 1, W, 2, "#b27d50"); box(0, y + 3, W, 1, "#8c5c3e"); g.fillStyle = "#7f5536"; for (var x = 39; x < W; x += 32) g.fillRect(x, y + 1, 1, 3);
  box(2, y - 5, 30, 6, "#3b2419"); box(3, y - 4, 28, 4, "#d9a640"); g.fillStyle = "#ffd65c"; for (x = 3; x < 29; x += 6) g.fillRect(x, y - 5, 4, 2); g.fillStyle = "#c99b3b"; for (x = 5; x < 30; x += 5) g.fillRect(x, y - 2, 3, 1);
  var sq = layT > 0 && !RM ? (layT > .2 ? 2 : -2) : 0;
  g.save(); g.beginPath(); g.rect(0, 11, 40, y - 14); g.clip(); g.drawImage(happy ? SP.henH : SP.hen, 7, y - 22 + sq); g.restore();
  g.fillStyle = "#ffd65c"; g.fillRect(6, y - 5, 3, 3); g.fillRect(14, y - 4, 4, 2); g.fillRect(24, y - 5, 3, 3);
  if (SP.mugi) g.drawImage(SP.mugi, 136, y - 32 - hop(mugiT, 3, 16), 20, 32);
}
/* the tray on the loft floor: 8 cups, a tiny chick for each egg sorted right, a cracked one for a miss */
function trayDraw(y){
  var n = G.tray.length, x0 = 84 - n * 5; box(x0 - 2, y - 3, n * 10 + 3, 4, "#3b2419"); box(x0 - 1, y - 2, n * 10 + 1, 2, "#a99d95");
  for (var i = 0; i < n; i++){ var x = x0 + i * 10, m = G.marks[i];
    if (m === 1){ box(x + 1, y - 9, 7, 7, "#3b2419"); box(x + 2, y - 10, 5, 1, "#3b2419"); box(x + 2, y - 9, 5, 6, "#ffd65c"); box(x + 1, y - 8, 7, 4, "#ffd65c"); box(x + 2, y - 7, 1, 2, "#2b1a12"); box(x + 6, y - 7, 1, 2, "#2b1a12"); box(x + 4, y - 6, 1, 1, "#f28434"); }
    else { var cur = i === G.i && G.egg; box(x + 2, y - 10, 5, 8, "#3b2419"); box(x + 1, y - 8, 7, 5, "#3b2419"); if (m === 0){ box(x + 2, y - 8, 5, 5, "#a99d95"); box(x + 3, y - 9, 3, 1, "#a99d95"); box(x + 3, y - 7, 1, 1, "#3b2419"); box(x + 4, y - 6, 1, 1, "#3b2419"); box(x + 5, y - 7, 1, 1, "#3b2419"); }
      else { box(x + 2, y - 8, 5, 5, cur ? "#6e4630" : "#fff7e3"); box(x + 3, y - 9, 3, 1, cur ? "#6e4630" : "#fff7e3"); if (!cur) box(x + 5, y - 6, 1, 3, "#e6d3b3"); } }
    box(x + 1, y - 3, 7, 1, "#d9d0c4"); }
}
function hangSign(x, y, w, h){
  box(x + 8, 11, 1, y - 11, "#c9a874"); box(x + w - 9, 11, 1, y - 11, "#c9a874");
  box(x, y + 2, w, h, "#1a0f0a"); box(x, y, w, h, "#3b2419"); box(x + 1, y + 1, w - 2, h - 2, "#a87650"); box(x + 1, y + 1, w - 2, 1, "#c08a5c"); box(x + 3, y + 3, w - 6, h - 6, "#f6ead2"); box(x + 3, y + h - 4, w - 6, 1, "#e8d6b6");
}
/* the chick on her shelf with the lever that swings the chute */
function shelf(lean, spr, up){
  box(119, 157, 39, 5, "#3b2419"); box(120, 158, 37, 2, "#b27d50"); box(120, 160, 37, 1, "#8c5c3e"); box(150, 162, 3, 6, "#3b2419");
  var lx = Math.round(lean * 5); for (var k = 0; k < 13; k++) box(124 + Math.round(lx * k / 12), 156 - k, 3, 1, "#3b2419"); for (k = 0; k < 12; k++) box(125 + Math.round(lx * k / 12), 156 - k, 1, 1, "#a99d95");
  box(123 + lx, 140, 5, 5, "#3b2419"); box(124 + lx, 141, 3, 3, "#e0583a"); box(122, 155, 7, 3, "#3b2419"); box(123, 155, 5, 2, "#8d8079");
  folk(spr, 133, 137 - up, true);
}
function draw(now){
  var t = now / 1000; box(0, 0, W, H, "#22140e");
  if (state === "title"){ drawTitle(); return; }
  if (!G) return;
  var shx = G.shake > 0 && !RM ? Math.round(Math.sin(t * 60) * 2) : 0, E = G.egg, sub = G.sub, up = hop(G.cheer, 4, 11);
  g.save(); g.translate(shx, 0);
  barn(WALL); beam(34, 78, WALL); 
  bale(-6, 158, 36, 24); 
  post(4, 52, WALL); post(152, 52, WALL); 
  CHUTE.forEach(function(c){ plank(c, false); });
  var fall = E && (sub === "drop" || sub === "bounce" || sub === "note" && G.judge.pick >= 0);
  if (E && !fall) eggAt(E.x, E.y, E.shade, E.st);
  CHUTE.forEach(function(c){ plank(c, true); });
  loft(LOFT, G.lay, G.cheer > 0 || sub === "party" || sub === "card", G.mugi > 0 ? G.mugi : sub === "party" ? G.t : 0);
  hangSign(36, 14, 97, 21); trayDraw(LOFT);
  shelf(Math.max(-1, Math.min(1, Math.cos(G.ang) * 1.3)), G.bonk > 0 ? SP.bonk : G.cheer > 0 || sub === "party" ? SP.happy : root.ChickPix && root.ChickPix.idle ? root.ChickPix.idle(t) : SP.chick, sub === "party" ? hop(G.t, 4, 11) : up);
  spout(G.ang); pivot();
  G.set.b.forEach(function(b, i){ if (!G.off) babies(G.res[i], bx(i), bw(), sub === "party"); });
  if (E && fall) eggAt(E.x, E.y, E.shade, sub === "note" ? "still" : "roll");
  G.set.b.forEach(function(b, i){ basket(bx(i), RIM + Math.round(G.off), bw(), i, sub === "note" ? G.judge.e.b === i : (sub === "rush" || sub === "drop") && G.pick === i); });
  g.restore(); hud(); extras();
  if (sub === "ready"){ var cd = countdown(); big(cd ? String(cd) : "GET READY!", G.mode === "timed" ? "YOU HAVE 90 SECONDS." : G.mode === "endless" ? "HOW MANY CAN YOU SORT?" : "3 TRAYS OF 8 EGGS.", 104); }
  if (sub === "swap") big("NEW BASKETS!", "LOOK AT THE NEW WORDS.", 104);
  if (sub === "end") big(G.end, "", 104);
  if (paused){ g.fillStyle = "rgba(20,10,6,.55)"; g.fillRect(0, 0, W, H); }
}
function extras(){
  NOTES.forEach(function(n){ if (n.life > 0) g.drawImage(SP.note, Math.round(n.x), Math.round(n.y)); });
  PARTS.forEach(function(q){ if (q.life > 0) box(Math.round(q.x), Math.round(q.y), 2, 2, q.c); });
  POPS.forEach(function(u){ if (u.life <= 0) return; var w = R.measure(u.t) + 6, x = Math.max(w / 2 + 1, Math.min(W - w / 2 - 1, u.x)); box(Math.round(x - w / 2), Math.round(u.y) - 2, w, 11, "rgba(34,20,14,.88)"); txt(u.t, x, u.y, u.c, {align: "center"}); });
}
function pad6(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
function hud(){
  box(0, 0, W, 11, "#1a0f0a"); txt(pad6(G.score), 3, 2, P.gold);
  if (G.mode === "timed"){ var c = Math.max(0, Math.ceil(G.clock)); txt(Math.floor(c / 60) + ":" + (c % 60 < 10 ? "0" : "") + (c % 60), W / 2, 2, c <= 10 ? P.pink : P.cream, {align: "center"}); }
  else txt("TRAY " + G.n + (G.mode === "relaxed" ? "/" + TUNE.trays : ""), W / 2, 2, P.cream, {align: "center"});
  if (G.mode === "endless") for (var i = 0; i < Math.max(G.lives, 0); i++) g.drawImage(SP.eggs[0], W - 10 - i * 9, 1, 7, 9);
  else if (G.streak > 1) txt("x" + G.streak, W - 3, 2, P.teal, {align: "right"});
}
function big(t, sub, y){ box(0, y - 6, W, sub ? 34 : 24, "rgba(34,20,14,.92)"); R.text(g, t, W / 2, y, P.gold, {align: "center", scale: 2, shadow: P.ink}); if (sub) txt(sub, W / 2, y + 17, P.cream, {align: "center"}); }

/* the title: the name on a sign; the hen's egg ("a decision") rolls down one plank into the basket "make" and a chick hatches */
var T1 = [44, 137, 106, 147];
function drawTitle(){
  barn(192); beam(20, 60, 192); box(0, 0, W, 11, "#1a0f0a");
  box(12, 11, 1, 8, "#c9a874"); box(147, 11, 1, 8, "#c9a874"); box(2, 18, 156, 47, "#1a0f0a"); box(2, 16, 156, 47, "#3b2419"); box(3, 17, 154, 45, "#a87650"); g.fillStyle = "#8c5c3e"; for (var y = 24; y < 61; y += 9) g.fillRect(4, y, 152, 1);
  R.text(g, "WORD", W / 2, 21, P.cream, {align: "center", scale: 2, shadow: P.ink}); R.text(g, "PARTNERS", W / 2, 38, P.gold, {align: "center", scale: 3, shadow: P.ink});
  box(2, 68, W - 4, 13, "rgba(34,20,14,.92)"); txt("Send each egg to its partner!", W / 2, 71, P.cream, {align: "center"});
  var c = RM ? 3.6 : title.t % 5, roll = c > .5 && c < 1.7, wait = false, drop = c >= 1.7 && c < 2, inb = c >= 2, x, yy;
  /* the hen's shelf */
  box(0, 124, 40, 5, "#3b2419"); box(0, 125, 39, 2, "#b27d50"); box(0, 127, 39, 1, "#8c5c3e"); box(5, 129, 3, 8, "#3b2419");
  box(4, 119, 30, 6, "#3b2419"); box(5, 120, 28, 4, "#d9a640"); g.fillStyle = "#ffd65c"; for (x = 5; x < 31; x += 6) g.fillRect(x, 119, 4, 2);
  post(48, 146, 194); plank(T1, false);
  title.egg = null;
  if (c > .1 && c < .5){ var a = (c - .1) / .4; title.egg = [34 + 14 * a, 116 + 16 * a * a]; }
  if (roll){ a = (c - .5) / 1.2; a = a * a * .5 + a * .5; title.egg = [48 + 56 * a, 132 + 9 * a]; }
  if (drop){ a = (c - 1.7) / .3; title.egg = [104 - 6 * a + 2 * Math.sin(a * 3), 141 + (RIM + 4 - 141) * a * a]; }
  if (title.egg && !drop) eggAt(title.egg[0], title.egg[1], 1);
  plank(T1, true);
  g.save(); g.beginPath(); g.rect(0, 80, 50, 41); g.clip(); g.drawImage(inb && c < 3.2 ? SP.henH : SP.hen, 9, 102 + (c < .2 && !RM ? 1 : 0)); g.restore();
  box(8, 119, 3, 3, "#ffd65c"); box(17, 120, 4, 2, "#ffd65c"); box(27, 119, 3, 3, "#ffd65c");
  if (inb && c < 4.8) babies([{t: c - 2, shade: 1, fluff: 0, ph: 1}], 93, 37, false);
  babies([{t: 9, shade: 0, fluff: 1, ph: 3}], 134, 37, false);
  if (title.egg && drop) eggAt(title.egg[0], title.egg[1], 1);
  basket(93, RIM, 37, 0, drop || (inb && c < 2.5)); basket(134, RIM, 37, 1, false);
  if (inb && c < 2.1 && !title.burst){ title.burst = 1; burst(93, RIM - 4, 10, ["#fffcf0", P.gold, "#ffd65c"]); } if (c < 1) title.burst = 0;
  var joy = inb && c < 3 && !RM ? c : 0; g.fillStyle = "rgba(59,36,25,.18)"; g.fillRect(8, 231, 18, 2); g.fillRect(36, 231, 18, 2);
  if (SP.mugi) g.drawImage(SP.mugi, 7, 200 - hop(joy, 3, 9), 20, 32); folk(joy ? SP.happy : root.ChickPix && root.ChickPix.idle ? root.ChickPix.idle(title.t) : SP.chick, 35, 212 - hop(joy, 4, 10), false);
  extras(); titleLabels();
}
function titleLabels(){
  var el = document.getElementById("tlab"); if (!el || el.hidden) return; var k = scaleOf(), c = el.children, e = title.egg;
  spot(c[0], 93 - 16, RIM + 19, 32, 18, k); spot(c[1], 134 - 16, RIM + 19, 32, 18, k); c[0].style.fontSize = c[1].style.fontSize = (9.5 * k).toFixed(1) + "px";
  c[2].style.visibility = e ? "" : "hidden"; if (e) plateTo(c[2], e[0], e[1], k);
}

/* ---------- the HTML layer: basket words, the egg's plate, the sign, Mugi's note, the tray card ---------- */
var BOX = {x: 0, y: 0, k: 2};
function scaleOf(){ var r = cv.getBoundingClientRect(), s = scr.getBoundingClientRect(); BOX = {x: r.left - s.left, y: r.top - s.top, k: r.width / W, h: s.height}; return BOX.k; }
function spot(el, x, y, w, h, k){ el.style.left = Math.round(BOX.x + x * k) + "px"; el.style.top = Math.round(BOX.y + y * k) + "px"; if (w != null) el.style.width = Math.round(w * k) + "px"; if (h != null) el.style.height = Math.round(h * k) + "px"; }
/* the plate rides just above the egg and never leaves the screen; its little arrow keeps pointing at the egg */
function plateTo(el, ex, ey, k){
  el.style.fontSize = (9 * k).toFixed(1) + "px"; var w = el.offsetWidth, h = el.offsetHeight, x = Math.max(3 * k, Math.min(W * k - w - 3 * k, ex * k - w / 2)), y = Math.max(12 * k, (ey - 9.5) * k - h);
  el.style.transform = "translate(" + Math.round(BOX.x + x) + "px," + Math.round(BOX.y + y) + "px)"; el.style.setProperty("--tip", Math.round(Math.max(8, Math.min(w - 8, ex * k - x))) + "px");
}
/* letter widths in Comic Relief, measured once (and again when the font has loaded) */
var MC = null, WIDE = {};
function wide(s){ if (WIDE[s]) return WIDE[s]; MC = MC || document.createElement("canvas").getContext("2d"); MC.font = '700 100px "Comic Relief","Atkinson Hyperlegible",system-ui,sans-serif'; return (WIDE[s] = MC.measureText(s).width / 100); }
function renderBaskets(){
  if (!G || G.sub === "end"){ baskEl.innerHTML = ""; return; }
  var j = G.sub === "note" ? G.judge : null, sig = G.set.id + ":" + G.n;
  if (baskEl.getAttribute("data-s") !== sig || !baskEl.children.length){ baskEl.setAttribute("data-s", sig);
    baskEl.innerHTML = G.set.b.map(function(b, i){ return '<button type="button" class="wp-b" data-b="' + i + '" lang="en" aria-label="' + (i + 1) + ': ' + esc(b) + '"><span class="w">' + esc(b) + '</span>' + (R.coarse() ? '' : '<kbd aria-hidden="true">' + (i + 1) + '</kbd>') + '</button>'; }).join(""); }
  [].forEach.call(baskEl.children, function(b, i){ b.classList.toggle("yes", !!j && j.e.b === i); b.classList.toggle("no", !!j && j.pick === i); });
}
function renderSign(){
  var h = ""; if (G && G.sub !== "end") h = G.told ? '<span class="ok"><i aria-hidden="true">✓</i> ' + esc(G.told) + '</span>' : G.sub === "note" ? "Mugi has a tip for you." : "Tap the basket that goes with the egg.";
  signEl.innerHTML = h ? "<span>" + h + "</span>" : "";
}
function langBtn(){ var j = jaOn(); return '<button type="button" class="wp-lang" id="wplang" lang="' + (j ? "en" : "ja") + '">' + (j ? "English" : "日本語") + '</button>'; }
function renderNote(){
  if (!G || G.sub !== "note"){ noteEl.hidden = true; noteEl.innerHTML = ""; return; }
  var j = G.judge, e = j.e, can = !!e.ja, ja = can && jaOn();
  noteEl.innerHTML = '<div class="tx"><p class="hd">' + (ja ? '<span lang="ja"><b>' + (j.pick < 0 ? "時間切れ！" : "残念！") + '</b> 正しくは：</span>' : '<b>' + (j.pick < 0 ? "Too slow!" : "Not “" + esc(G.set.b[j.pick]) + "”.") + '</b> We say:') + '</p>' +
    '<p class="ph" lang="en">' + esc(phrase(e)) + '</p>' + (ja ? '<p class="ja" lang="ja">' + esc(e.ja) + '</p>' : '') + '<p class="xs" lang="en">' + esc(e.ex) + '</p></div>' +
    '<div class="rw">' + (can ? langBtn() : '') + '<button type="button" class="wp-next" id="wpnext">Next<span aria-hidden="true"> ▶</span></button></div>';
  noteEl.hidden = false;
}
function renderCard(){
  var can = G.tray.some(function(e){ return e.ja; }), ja = can && jaOn();
  cardEl.innerHTML = '<div class="in"><h2 id="wpch">' + (G.clean ? "A CLEAN TRAY!" : "TRAY DONE!") + (G.won ? ' <span>+1 egg</span>' : '') + '</h2><ol class="wp-list" tabindex="0" aria-label="The phrases of this tray">' + G.tray.map(function(e, i){ var ok = G.marks[i];
    return '<li' + (ok ? '' : ' class="no"') + '><span class="k" lang="en">' + esc(phrase(e)) + '</span>' + (ja && e.ja ? '<span class="ja" lang="ja">' + esc(e.ja) + '</span>' : '') + (ok ? '' : '<span class="ms">missed</span>') + '<span class="x" lang="en">' + esc(e.ex) + '</span></li>'; }).join("") +
    '</ol><div class="rw">' + (can ? langBtn() : '') + '<button type="button" class="wp-next" id="wpnext">' + (lastTray() ? "See results" : "Next tray") + '<span aria-hidden="true"> ▶</span></button></div></div>';
  cardEl.hidden = false; var l = cardEl.querySelector(".wp-list"); l.addEventListener("scroll", more, {passive: true});
  l.addEventListener("touchmove", function(e){ e.stopPropagation(); }, {passive: true});   /* retro.js stops every touch scroll during play; this list may scroll */
}
/* a soft edge under the list while there is more to scroll to */
function more(){ var l = cardEl.querySelector(".wp-list"); if (l) l.classList.toggle("more", l.scrollHeight - l.clientHeight - l.scrollTop > 6); }
function layout(){
  if (!G) return; var k = scaleOf(), w = bw(), off = Math.round(G.off), n = G.set.b.length;
  var fs = Math.min(10.5 * k, 24, Math.min.apply(null, G.set.b.map(function(b){ return (w - 6) * k / wide(b); })));
  [].forEach.call(baskEl.children, function(b, i){ if (i >= n) return; spot(b, bx(i) - w / 2, RIM - 9 + off, w, H - RIM + 9 - 3, k); b.style.fontSize = fs.toFixed(1) + "px"; b.style.paddingTop = Math.round(28 * k) + "px"; b.firstChild.style.height = Math.round(18 * k) + "px"; });
  baskEl.style.clipPath = G.off ? "inset(0 0 " + Math.round(BOX.h - BOX.y - H * k) + "px 0)" : "";
  spot(signEl, 39, 17, 91, 15, k); signEl.style.fontSize = (6.3 * k).toFixed(1) + "px";
  var E = G.egg; if (E && !plateEl.hidden){ plateTo(plateEl, E.x, Math.max(E.y, 70), k); plateEl.style.opacity = G.sub === "roll" || G.sub === "rush" ? 1 : 0; plateEl.classList.toggle("hurry", G.mode === "endless" && G.sub === "roll" && E.s > .75); }
  if (!noteEl.hidden){ spot(noteEl, 4, 55, W - 8, null, k); noteEl.style.maxHeight = Math.round((RIM - 13 - 55) * k) + "px"; }
  if (!cardEl.hidden) more();
}

/* ---------- pages: title, play, pause, results ---------- */
var PAUSE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>';
function $(id){ return document.getElementById(id); }
function closeMenu(){ var mn = $("menu"); mn.hidden = true; mn.innerHTML = ""; }
function setPaused(b){
  if (state !== "play" || !G || G.sub === "end") b = false;
  if (paused === b) return; paused = b; var pz = $("pz");
  pz.setAttribute("aria-pressed", String(b)); pz.setAttribute("aria-label", b ? "Resume" : "Pause"); pz.innerHTML = b ? PLAY_SVG : PAUSE_SVG;
  if (b){ $("menu").innerHTML = menuHTML(); $("menu").hidden = false; } else closeMenu();
  layer.hidden = b;
  if (b){ R.sfx("pause"); AFX.musicStop(); R.session.off(); say("Paused."); $("resume").focus({preventScroll: true}); }
  else { R.session.on(); AFX.musicStart(song()); say("Game resumed."); if ($("wpnext")) focusOn("wpnext"); else cv.focus({preventScroll: true}); }
}
function howHTML(){
  return '<p class="rg-keys">' + (R.coarse() ? 'Tap the basket with the word that goes with the egg. You can answer while the egg is still rolling.' :
    'Click a basket, or press its number <kbd>1</kbd>–<kbd>4</kbd>. You can answer while the egg is still rolling. <kbd>Space</kbd> or <kbd>Enter</kbd> goes on after a note. <kbd>P</kbd> pauses.') + '</p>';
}
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume"><span aria-hidden="true">▶ </span>Resume</button>' + howHTML() +
    '<p class="rg-keys">Some words go together, and others don’t: we say “<b>make</b> a decision” but “<b>do</b> the laundry”. Only one basket fits each egg.</p>' +
    '<div class="mrow"><button class="btn" id="quit">Game menu</button><a class="btn" href="index.html" id="back2" aria-label="Back to the Arcade"><span aria-hidden="true">‹ </span>Arcade</a></div></div>';
}
function page(play){ closeMenu(); $("res").innerHTML = ""; $("cab").hidden = false; $("panel").hidden = false; layer.hidden = !play; }
function start(){
  R.unlock();
  if (!setsOf(levelOf()).length){ say("The words didn’t load. Check your connection and try again."); return; }
  R.sfx("start"); state = "play"; paused = false; page(true); $("pz").hidden = false; $("pz").innerHTML = PAUSE_SVG; $("panel").innerHTML = "";
  noteEl.hidden = cardEl.hidden = plateEl.hidden = true; newGame(modeOf()); renderSign(); R.play(true); AFX.musicStart(song()); R.session.on(); cv.focus({preventScroll: true}); screen.fit(); sizeCrt(); layout(); window.scrollTo(0, 0);
}
function toTitle(){ state = "title"; paused = false; G = null; AFX.musicStop(); R.play(false); page(false); panelTitle(); screen.fit(); sizeCrt(); }
function sndBtns(){
  var on = AFX.soundOn(), mu = AFX.musicOn();
  return '<button class="iconbtn" id="snd" aria-pressed="' + on + '" aria-label="Sound effects" title="Sound ' + (on ? "on" : "off") + '"><span aria-hidden="true">' + (on ? "🔊" : "🔇") + '</span></button>' +
    '<button class="iconbtn' + (mu ? "" : " off") + '" id="mus" aria-pressed="' + mu + '" aria-label="Music" title="Music ' + (mu ? "on" : "off") + '"><span aria-hidden="true">♪</span></button>';
}
function syncSnd(){ $("sndw").innerHTML = sndBtns(); }
function segs(id, label, list, cur, attr){
  return '<div><h2 id="' + id + '">' + label + '</h2></div><div class="segs" role="group" aria-labelledby="' + id + '">' + list.map(function(x){ return '<button type="button" ' + attr + '="' + x[0] + '" aria-pressed="' + (x[0] === cur) + '">' + x[1] + '</button>'; }).join("") + '</div>';
}
function panelTitle(){
  var m = modeOf(), best = AFX.top(store(), BOARD[m]);
  $("pz").hidden = true;
  $("panel").innerHTML = segs("lv-l", "Level", LEVELS, levelOf(), "data-plv") + segs("md-l", "Mode", MODES, m, "data-pmode") +
    '<p class="rg-hint" aria-live="polite">' + esc(modeRow()[2]) + '</p>' +
    '<div class="rg-best"><span>MUGI’S BEST <b>' + AFX.num(AFX.mugiScore(store(), BOARD[m])) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    '<div class="rg-go"><button class="btn primary" id="start">START<span aria-hidden="true"> ▶</span></button></div>' +
    '<p class="intro">Some words like to be together: we <b>make</b> a decision, but we <b>do</b> the laundry. The hen lays an egg with words on it, and it rolls down the chute. <b>Tap the basket with the word that goes with it</b>, and a chick hatches. If you pick another basket, Mugi shows you the right phrase in a sentence, and the game waits until you tap <b>Next</b>. After 8 eggs, a card lists the phrases you sorted.</p>' +
    '<p class="intro small">The Eiken grades (<span lang="ja">英検</span>) are a rough guide, not a list of what is on the test. <span lang="ja">英検®は、公益財団法人 日本英語検定協会の登録商標です。</span> This site is not connected with the Eiken Foundation.</p>' +
    '<div class="rg-opts">' + R.crtOpt(crtOn()) + '</div>' + howHTML();
  if (startCard) startCard.refresh();
}
function sizeCrt(){ if (scr) scr.classList.toggle("crt-on", crtOn()); }
function results(){
  state = "res"; paused = false; AFX.musicStop(); R.session.off(); R.play(false); layer.hidden = true;
  var st = store(), key = BOARD[G.mode], prev = AFX.top(st, key), isBest = G.score > 0 && (prev == null || G.score > prev), first = prev == null && G.score > 0;
  var entry = G.score > 0 ? AFX.add(st, key, G.score) : null; ICA.save();
  var n = G.log.length, acc = n ? Math.round(100 * G.right / n) : 0, grade = AFX.grade(G.right, n, 10), base = "../", ja = jaOn();
  AFX.sfx(isBest ? "best" : G.right === n && n ? "clear" : "end");
  var mood = (isBest && !first) || grade === "S" || grade === "A" ? "yay" : grade === "B" ? "hello" : "think";
  var line = grade === "S" ? "Every egg in the right basket. Beautifully done!" + (isBest && !first ? " And a new best!" : "") : first ? "First score saved! Play again to beat it." : isBest ? "New best! You’re remembering those phrases." :
    grade === "A" ? "So close! Look at the one or two you missed below." : grade === "B" ? "Nice work. The ones to practice are marked below." : "Good practice. Say each phrase below out loud: that helps you remember it.";
  /* the phrases to practice first, then the ones sorted right */
  var rows = G.log.filter(function(x){ return !x.ok; }).concat(G.log.filter(function(x){ return x.ok; })).map(function(x){ var e = x.e;
    return '<li' + (x.ok ? '' : ' class="no"') + '><span class="k" lang="en">' + esc(phrase(e)) + '</span>' + (ja && e.ja ? '<span class="ja" lang="ja">' + esc(e.ja) + '</span>' : '') + '<span class="x" lang="en">' + esc(e.ex) + '</span>' +
      (x.ok ? '' : '<span class="yp">' + (x.pick < 0 ? "Too slow." : "You picked “" + esc(e.set.b[x.pick]) + "”.") + '</span>') + '</li>'; }).join("");
  var label = G.mode === "endless" ? "ENDLESS · " + n + (n === 1 ? " EGG" : " EGGS") : modeRow()[1].toUpperCase();
  $("cab").hidden = true; $("pz").hidden = true; $("panel").innerHTML = ""; $("panel").hidden = true;
  $("res").innerHTML = '<section class="rg-res" aria-labelledby="rh" data-nosay><h2 class="rt" id="rh">' + NAME.toUpperCase() + ' · ' + esc(lvName()) + ' · ' + label + '</h2>' +
    '<div class="endl' + (G.end === "ALL CLEAR!" ? '' : ' out') + '">' + esc(G.end) + '</div>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow"><div class="grade"><span class="sr-only">Grade </span>' + grade + '</div><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>' +
    G.right + ' of ' + n + ' right · accuracy ' + acc + '%' + (G.best > 1 ? '<br>best streak: ' + G.best + ' in a row' : '') + '</div></div>' +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt=""><p><b>Mugi:</b> ' + esc(AFX.mugiSay(st, key, G.score, line)) + '</p></div>' +
    (rows ? '<div class="rg-rules wp-rl"><h3>YOUR PHRASES</h3><ol>' + rows + '</ol></div>' : '') +
    '<div class="rg-board" aria-label="Top five"><h3>' + NAME.toUpperCase() + ' · ' + modeRow()[1].toUpperCase() + ' · TOP 5</h3>' + AFX.boardRows(st, key, entry, base) + '</div>' +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. " + G.end + " Score " + G.score + ". " + G.right + " of " + n + " right.");
  $("again").focus({preventScroll: true}); window.scrollTo(0, 0);
}
function confirmQuit(then){
  if (state !== "play" || !G || G.sub === "end"){ then(); return; }
  setPaused(true);
  var d = document.createElement("dialog"); d.className = "rg-dlg"; d.setAttribute("aria-labelledby", "qdt");
  d.innerHTML = '<h2 id="qdt">Quit ' + NAME + '?</h2><p>Your score for this game won’t be saved.</p><div class="row"><button class="btn" value="stay" autofocus>Keep playing</button><button class="btn primary" value="quit">Quit</button></div>';
  document.body.appendChild(d);
  d.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) d.close(b.value); });
  d.addEventListener("close", function(){ var v = d.returnValue; d.parentNode.removeChild(d); if (v === "quit"){ AFX.musicStop(); R.session.off(); then(); } else cv.focus({preventScroll: true}); });
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}
function typing(t){ return t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable); }

function mount(){
  app = $("app");
  app.innerHTML = '<div class="rg-bar"><a class="btn small bk" href="index.html" id="back">‹ Arcade</a><span class="gt">' + NAME.toUpperCase() + '</span>' +
    '<button class="iconbtn" id="pz" aria-label="Pause" aria-pressed="false" hidden>' + PAUSE_SVG + '</button><span id="sndw" style="display:contents">' + sndBtns() + '</span></div>' + R.session.card("../") +
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="0" role="img" aria-label="' + NAME + ' game screen. In a barn, a hen lays eggs with words on them; the baskets at the bottom are buttons." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div>' +
    '<div class="wp-layer" id="layer" hidden data-nosay><div class="wp-sign" id="sign" aria-hidden="true"></div><div class="wp-bs" id="bs" role="group" aria-label="Baskets"></div><div class="wp-plate" id="plate" lang="en" aria-hidden="true" hidden></div>' +
    '<div class="wp-note" id="note" role="group" aria-label="Mugi’s note" hidden></div><div class="wp-card" id="card" role="group" aria-labelledby="wpch" hidden></div></div>' +
    '<div class="wp-tlab" id="tlab" aria-hidden="true" lang="en"><span class="w">make</span><span class="w">do</span><div class="wp-plate"><span>a decision</span></div></div>' +
    '<div class="rg-menu" id="menu" hidden data-nosay></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p><section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = $("cv"); scr = $("scr"); live = $("live"); layer = $("layer"); signEl = $("sign"); plateEl = $("plate"); noteEl = $("note"); cardEl = $("card"); baskEl = $("bs");
  var cab = $("cab");
  screen = R.Screen(cv, W, H, {box: scr, thumb: 0, overlays: [scr.querySelector(".crt")],
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});
  g = screen.ctx; sprites();
  if (document.fonts && document.fonts.load) document.fonts.load('700 20px "Comic Relief"').then(function(){ WIDE = {}; });
  layer.addEventListener("click", function(e){
    var b = e.target.closest(".wp-b"); if (b){ choose(+b.getAttribute("data-b")); return; }
    if (e.target.closest("#wplang")){ setJa(!jaOn()); R.sfx("tick"); if (G.sub === "note") renderNote(); else { var l = cardEl.querySelector(".wp-list").scrollTop; renderCard(); cardEl.querySelector(".wp-list").scrollTop = l; } $("wplang").focus({preventScroll: true}); return; }
    if (e.target.closest("#wpnext")) next();
  });
  document.addEventListener("keydown", function(e){
    if (e.altKey || e.ctrlKey || e.metaKey || typing(e.target) || document.querySelector("dialog[open]") || $("sheetbg")) return;
    var k = e.key;
    if ((k === "p" || k === "P" || k === "Escape") && state === "play"){ setPaused(!paused); e.preventDefault(); return; }
    if (paused || state !== "play" || !G) return;
    if (/^[1-4]$/.test(k)){ e.preventDefault(); if (!e.repeat) choose(+k - 1); return; }
    if ((k === " " || k === "Enter") && (G.sub === "note" || G.sub === "card")){ var ae = document.activeElement; if (ae && (ae.tagName === "A" || ae.id === "wplang" || ae.closest(".rg-bar"))) return; e.preventDefault(); if (!e.repeat) next(); }
  });
  startCard = R.StartCard(scr, cv, {
    groups: function(){ return [
      {label: "Level", opts: LEVELS, cur: levelOf(), set: function(l){ setLevel(l); panelTitle(); }},
      {label: "Mode", opts: MODES.map(function(x){ return [x[0], x[1]]; }), cur: modeOf(), set: function(m){ setMode(m); panelTitle(); }},
      {label: "Mugi’s notes", quiet: true, opts: [["en", "English"], ["ja", "+ 日本語"]], cur: jaOn() ? "ja" : "en", set: function(l){ setJa(l === "ja"); }}]; },
    hint: function(){ return modeRow()[2]; },
    note: function(){ var b = AFX.top(store(), BOARD[modeOf()]); return b != null ? "Your best: " + AFX.num(b) : ""; },
    start: start});
  loop = R.Loop(step, function(t){ $("tlab").hidden = state !== "title" || startCard.isOpen(); if (state === "title") scaleOf(); draw(t); screen.present(); if (state === "play" && G && !paused) layout(); startCard.frame(state === "title"); }); loop.start();
  panelTitle(); sizeCrt();
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ setPaused(true); loop.stop(); } else loop.start(); });
  root.addEventListener("blur", function(){ if (state === "play") setPaused(true); });
  ICA.onSheet = function(open){ if (open && state === "play") setPaused(true); };
  ICA.onSettings = function(k){ if (k === "sound" || k === "vol"){ syncSnd(); AFX.applyVolume(); if (!AFX.soundOn()) AFX.musicStop(); } };
  app.addEventListener("click", function(e){
    var t;
    if ((t = e.target.closest("[data-pmode]"))){ setMode(t.getAttribute("data-pmode")); R.sfx("tick"); panelTitle(); return; }
    if ((t = e.target.closest("[data-plv]"))){ setLevel(t.getAttribute("data-plv")); R.sfx("tick"); panelTitle(); return; }
    if (e.target.closest("#start") || e.target.closest("#again")){ start(); return; }
    if (e.target.closest("#quit")){ confirmQuit(toTitle); return; }
    if (e.target.closest("#pz")){ setPaused(!paused); return; }
    if (e.target.closest("#resume")){ setPaused(false); return; }
    if (e.target.closest("#snd")){ R.setSound(!AFX.soundOn()); syncSnd(); R.sfx("tick"); if (AFX.soundOn() && state === "play" && !paused) AFX.musicStart(song()); return; }
    if (e.target.closest("#mus")){ R.setMusic(!AFX.musicOn()); syncSnd(); if (AFX.musicOn() && state === "play" && !paused) AFX.musicStart(song()); return; }
    if ((t = e.target.closest("[data-brk]"))){ R.session.reset(); var bc = t.closest(".brk"); bc.parentNode.removeChild(bc); return; }
    if (e.target.closest("#back, #back2")){ if (state === "play" && G && G.sub !== "end"){ e.preventDefault(); confirmQuit(function(){ location.href = "index.html"; }); } }
  });
  app.addEventListener("change", function(e){ if (e.target.id === "optcrt"){ R.set("crt", e.target.checked); sizeCrt(); } });
}
/* the song: "pop", the Arcade's own bouncy tune in F major (free since Particle Pop took "drive") */
function song(){ return "pop"; }

root.WordPartners = {mount: mount, TUNE: TUNE,
  _auto: function(b){ AUTO = !!b; }, _g: function(){ return G; }, _state: function(){ return state; }, _choose: choose, _next: next, _sets: sets,
  _new: function(mode){ setMode(mode); start(); },
  /* tests: play one chosen tray (eggs by id) from the start */
  _tray: function(ids){ var s = sets().filter(function(x){ return x.eggs.some(function(e){ return e.id === ids[0]; }); })[0]; G.set = s; G.res = s.b.map(function(){ return []; }); G.marks = []; G.i = 0;
    G.tray = ids.map(function(id){ return s.eggs.filter(function(e){ return e.id === id; })[0]; }); renderBaskets(); lay(); },
  _run: function(secs, bot){ var n = Math.round(secs * 120); for (var k = 0; k < n && state === "play"; k++){ if (bot) bot(G, 1 / 120); step(1 / 120); } return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);
