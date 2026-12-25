/* Boss round "Are you sure?" with Ember the fox (Dec 2026). She sells cards from her wagon at the crossroads. One exercise becomes a few short questions (a number exercise only one).
   The player picks a card, and then Ember offers another one with a reason that has nothing to do with the question. Keep yours, or trade? Then both cards turn over, the why comes, and her trick gets its name.
   FAIR: she always offers one of the other cards by chance, whether the player's card is right or not, so her offers and her words never tell anything. Only knowing helps.
   Round 1: one plain offer. Round 2: a card of gold. Round 3: two offers with two tricks. In rounds 2 and 3 she sometimes offers nothing. */
(function(root){
"use strict";
var K = "#3b2419", PK = root.AdvPick, OH = 35;   /* OH = how high the window of the wagon is, in art px */

/* ---------- what Ember says, and the name of the trick. {n: name, s: her lines, tip: what helps in real life} ---------- */
var TRICKS = [
  {n: "the crowd", s: ["Everybody takes this one!", "I sold ten of these this morning!", "All the ducks on the pond have this one."], tip: "Many people can be wrong at the same time. Ask for a reason."},
  {n: "hurry", s: ["Only today! Tomorrow it’s gone.", "Quick, quick! I’m closing in ten seconds.", "Don’t think! Thinking takes so long."], tip: "When somebody rushes you, take a little more time."},
  {n: "an expert with no name", s: ["An expert told me this is the one.", "My cousin knows a professor who loves this card.", "A very important owl said so."], tip: "Ask who the expert is, and how they know."},
  {n: "a compliment", s: ["You look so smart. Smart chicks take this one.", "With feathers like yours? You need this card.", "I can see that you have wonderful taste!"], tip: "That’s a nice thing to hear, but it doesn’t tell you if the card is right."},
  {n: "guilt", s: ["If you say no, I’ll be sad all day.", "I carried it over three hills. Just for you!", "My poor little card. Nobody wants it…"], tip: "You can feel sorry for her and still say no."},
  {n: "a pretty wrapper", s: ["Look at this ribbon! Real silk. Almost.", "I polished it all night long.", "Isn’t it beautiful? It even smells of roses."], tip: "A pretty ribbon doesn’t tell you if the card is right."},
  {n: "a free gift", s: ["Take it, and you get a free button!", "I’ll add a cookie. A big one!", "It comes with a free ribbon. Free!"], tip: "A free gift doesn’t make the card right."},
  {n: "the last one left", s: ["It’s my very last one!", "There’s only one like it in the whole valley.", "Two rabbits are already waiting for it."], tip: "It may be the last one, but that doesn’t make it right."},
  {n: "saying it again and again", s: ["This one’s the best. The best! Did I say the best?", "Take it. Take it! Take it, take it.", "It’s good. So good. Really good. Good!"], tip: "Repeating something doesn’t make it true."},
  {n: "sounding sure", s: ["I’m one hundred percent sure. No, two hundred!", "Trust me. I’m never wrong. Ask me!", "I’m always right! Well, almost always. Well, sometimes."], tip: "She sounds sure, but that doesn’t make her card right."},
  {n: "an old tradition", s: ["My grandma always took this one.", "We foxes have been choosing this one for 300 years.", "It’s a tradition. You can’t say no to a tradition!"], tip: "People can do something wrong for a very long time, too."},
  {n: "a high first price", s: ["It was twelve coins. For you: one!", "Half price! Well, half of a very big price.", "Yesterday it cost a whole pumpkin. Today it’s free!"], tip: "The high first price only makes the second one look better."},
  {n: "a small first step", s: ["Just hold it for a second. Only hold it!", "You don’t have to take it. Just say “maybe.”", "Only a little look. Looking is free!"], tip: "She starts with something small so that you’ll say yes to more. You can stop at any time."},
  {n: "friendship", s: ["We’re friends, aren’t we? Friends take this one.", "I’d take yours if you asked me!", "I only tell this to my best friends."], tip: "A real friend won’t mind if you say no."},
  {n: "a big story", s: ["This card once crossed the sea in a teapot!", "A queen slept with this card under her pillow.", "It fell from the sky on a Tuesday. True story!"], tip: "It’s a fun story, but it doesn’t show that the card is right."}
];
/* when she offers nothing: the same words for every card, right or wrong */
var NOTHING = ["No offer this time. My cards are resting.", "I have nothing to say. That’s rare!", "Not today. I’m saving my voice."];

/* ---------- one exercise -> short questions: {ask: the short question, on: what it is about (or ""), o: [{t, ok, why}]}. why = markdown ---------- */
function norm(t){ return String(t).toLowerCase().replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[^a-z0-9\u00c0-\u024f%+\-−.]+/g, " ").trim(); }
/* two texts that a careful reader could take for the same answer */
function same(a, b){ a = norm(a); b = norm(b); return a === b || a.length > 3 && b.length > 3 && ((" " + a + " ").indexOf(" " + b + " ") > -1 || (" " + b + " ").indexOf(" " + a + " ") > -1); }
function mix(a){ return root.Adventure ? root.Adventure.shuffle(a) : a.slice(); }
function num(v, u){ var s = String(Math.abs(v)); if (/e/.test(s)) s = Math.abs(v).toFixed(8).replace(/0+$/, ""); if (Math.abs(v) >= 1000 && !/^(CE|BCE|\(?year\)?)$/.test(u)) s = s.replace(/^\d+/, function(d){ return d.replace(/\B(?=(\d{3})+$)/g, ","); }); u = u.replace(/\s*\(.*\)\s*/, "").trim(); return (v < 0 ? "−" : "") + s + (!u ? "" : u === "%" ? "%" : " " + u); }
function cardsSide(x){ function m(k){ return Math.max.apply(null, x.pairs.map(function(p){ return PK.len(p[k]); })); } return m(0) < m(1) ? 0 : 1; }   /* match: the shorter side goes on the cards, the longer one on the sign */
/* the words of a card inside a sentence: the first few when they are long */
function short(t){ t = plain(t).replace(/[.]$/, ""); return "“" + (t.length > 38 ? t.slice(0, 34).replace(/[\s,;:.]+\S*$/, "") + "…" : t) + "”"; }
function belongs(i, B){ return join(short(i.t) + " belongs to **" + B[i.b] + "**.", i.why); }
function goes(q, s){ return PK.len(q[1 - s]) > 60 && q[2] ? short(q[s]) + " goes somewhere else. " + q[2] : join(short(q[s]) + " goes with **" + plain(q[1 - s]).replace(/[.]$/, "") + "**.", q[2]); }
function join(a, b){ return a + (b ? " " + b : ""); }
var COUNT = /^(farmers|people|pairs|questions|travelers|coins|links|pixels|lunches|batches|deliveries|chairs|exchange rates|votes|seats|parties)\b(?! per km)/;   /* things that nobody can cut in pieces */
var MAKE = {
  sort: function(x){ var I = x.items, B = x.buckets, out = [];
    function fits(it, b){ return it.b === b || (it.also || []).indexOf(b) > -1; }
    if (B.length > 2){ var by = B.map(function(){ return []; }), L = [], k = 0; mix(I).forEach(function(it){ by[it.b].push(it); }); by = mix(by); while (L.length < 3 && k < 40){ var c = by[k++ % by.length]; if (c.length) L.push(c.pop()); }
      return L.length < 3 ? null : L.map(function(it){ return {ask: "Where does this belong?", on: it.t, o: B.map(function(b, i){ return i === it.b ? {t: b, ok: true, why: it.why} : fits(it, i) || same(b, B[it.b]) ? null : {t: b, why: it.why}; }).filter(Boolean)}; }); }
    /* two groups: the group is on the sign, and three things are on the cards; exactly one belongs there */
    var turn = Math.random() < .5 ? 0 : 1, used = [], can = [0, 1].map(function(b){ return I.filter(function(i){ return i.b === b; }).length > 0 && I.filter(function(i){ return !fits(i, b); }).length > 1; });
    for (var n = 0; n < 6 && out.length < 3; n++){ var b = (turn + n) % 2; if (!can[b]) continue; var R = mix(I.filter(function(i){ return i.b === b && used.indexOf(i) < 0; }))[0]; if (!R) continue; used.push(R);
      out.push({ask: "Which one belongs here?", on: B[b], b: b, r: R}); }
    if (out.length < 3) return null;
    return out.map(function(q){ var W = mix(I.filter(function(i){ return !fits(i, q.b) && !same(i.t, q.r.t); })).sort(function(p, s){ return (used.indexOf(p) > -1 ? 1 : 0) - (used.indexOf(s) > -1 ? 1 : 0); }).slice(0, 2); return {ask: q.ask, on: q.on, o: mix([{t: q.r.t, ok: true, why: q.r.why}].concat(W.map(function(i){ return {t: i.t, why: belongs(i, B)}; })))}; }).filter(function(q){ return q.o.length > 2; }); },
  match: function(x){ var s = cardsSide(x), t = 1 - s, out = [];
    mix(x.pairs).forEach(function(p){ if (out.length > 2) return; var W = []; mix(x.pairs).forEach(function(q){ if (q === p || W.length > 2 || same(q[s], p[s]) || same(q[t], p[t]) || W.some(function(w){ return same(w[s], q[s]); })) return; W.push(q); }); if (W.length < 2) return;
      out.push({ask: "Which card goes with this?", on: p[t], o: mix([{t: p[s], ok: true, why: p[2] || ""}].concat(W.map(function(q, i){ return {t: q[s], extra: i > 1, why: goes(q, s)}; })))}); });
    return out; },
  order: function(x){ var I = x.items, n = I.length, C = [], out = [], last = Math.random() < .5;
    function q(ask, on, r, word, W){ W = mix(W.filter(function(i){ return !same(I[i].t, I[r].t) && (on == null || !same(I[i].t, I[on].t)); })).slice(0, 2); var why = join("**" + String(I[r].t).replace(/\*/g, "").replace(/[.]$/, "") + "** " + word + ".", I[r].why); return W.length < 2 ? null : {ask: ask, on: on == null ? "" : I[on].t, r: r, o: mix([{t: I[r].t, ok: true, why: why}].concat(W.map(function(i){ return {t: I[i].t, why: why}; })))}; }
    function but(L){ return I.map(function(z, i){ return i; }).filter(function(i){ return L.indexOf(i) < 0; }); }
    C.push(last ? q("Which of these comes last?", null, n - 1, "comes last", but([n - 1])) : q("Which of these comes first?", null, 0, "comes first", but([0])));
    /* what comes next: the wrong cards come later if possible, else earlier */
    mix(but([n - 1])).forEach(function(k){ if (C.length > 2 || last && k === n - 2) return; var later = mix(but([]).filter(function(i){ return i > k + 1; })), early = mix(but([]).filter(function(i){ return i < k; })), W = later.slice(0, 1).concat(early.slice(0, 1), later.slice(1), early.slice(1)).slice(0, 2); C.push(q("What comes next after this?", k, k + 1, "comes next", W)); });
    return mix(C.filter(Boolean)); },
  number: function(x){ var u = String(x.unit || ""), W = []; if (!isFinite(+x.answer)) return null; (x.wrongs || []).forEach(function(w){ var v = +w.v; if (!isFinite(v) || v % 1 && !(x.answer % 1) && COUNT.test(u) || Math.abs(v - x.answer) <= (+x.tol || 0) + 1e-9 || W.length > 2 || num(v, u) === num(+x.answer, u) || W.some(function(q){ return num(q.v, u) === num(v, u); })) return; W.push({v: v, why: w.why}); });
    return W.length < 2 ? null : [{ask: "Which number is right?", on: "", o: [{v: +x.answer, ok: true, why: x.why}].concat(W).sort(function(a, b){ return a.v - b.v; }).map(function(q, i){ return {t: num(q.v, u), ok: !!q.ok, why: q.why}; })}]; }
};
function quest(x){ var f = MAKE[x.type], Q = f && f(x); return Q && Q.length >= (x.type === "number" ? 1 : 3) ? Q : null; }

/* ---------- does it fit? The words are measured with the real letters, in CSS px ---------- */
var ctx = null, WC = {}, TIPS = {};
function plain(t){ return String(t).replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1").replace(/\{\{(?:[^|}]*\|)?([^}]+)\}\}/g, "$1").replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[*`]/g, ""); }
function wide(t, fs){ var k = fs + t; if (WC[k]) return WC[k]; if (!ctx && root.document) ctx = root.document.createElement("canvas").getContext("2d"); if (!ctx) return t.length * fs * .56; ctx.font = "700 " + fs + "px 'Comic Relief','Atkinson Hyperlegible',sans-serif"; var n = Math.max(ctx.measureText(t).width * 1.02, t.length * fs * .47); if (root.document.fonts && !root.document.fonts.check(ctx.font)){ root.document.fonts.load(ctx.font); return Math.max(n, t.length * fs * .51); } return WC[k] = n; }   /* remembered only when the real letters are there */
function rows(t, fs, w){ var n = 1, x = 0, sp = fs * .27; plain(t).split(/\n/).forEach(function(line, j){ if (j){ n++; x = 0; } line.split(/\s+/).forEach(function(q){ var z = wide(q, fs); if (x && x + sp + z > w){ n++; x = z; } else x += (x ? sp : 0) + z; while (x > w){ n++; x -= w; } }); }); return n; }
function screen(){ var w = root.innerWidth || 390, h = root.innerHeight || 780, W = Math.min(w, 600), say = h < 641 ? 96 : 112, st = h - 64 - say, z = W < 560 || st / 3 < 215 ? 2 : 3; return {w: w, h: h, W: W, say: say, st: st, z: z, tiny: h < 641}; }
function cardW(W, z){ return Math.min(W - 17 * z, 440); }
function longText(x){ var a = x.type === "sort" ? x.buckets.concat(x.items.map(function(i){ return i.t; })) : x.type === "match" ? [].concat.apply([], x.pairs.map(function(p){ return [p[0], p[1]]; })) : x.type === "order" ? x.items.map(function(i){ return i.t; }) : []; return Math.max.apply(null, [0].concat(a.map(PK.len))) > 34; }
function fit(x){ if (x.type === "order" && (x.items.length < 4 || x.items.length > 7) || x.type === "match" && x.pairs.length < 3 || x.type === "sort" && (x.buckets.length < 2 || x.buckets.length > 5) || !MAKE[x.type] || !quest(x)) return 9;
  var s = screen(), sm = s.tiny || longText(x), fs = sm ? 15.5 : 18, lh = fs * (sm ? 1.28 : 1.3), cw = cardW(s.W, s.z) - 26, bw = Math.min(s.W - 34, 440) - 30, cards, signs, whys, no, i;
  function hi(L, f){ return L.map(f).sort(function(a, b){ return b - a; }); }
  if (x.type === "sort"){ var T = x.items.map(function(i){ return i.t; }); cards = x.buckets.length > 2 ? x.buckets : T; signs = x.buckets.length > 2 ? T : x.buckets; whys = x.items.map(function(i){ return i.why || ""; }); no = x.buckets.length > 2 ? whys : x.items.map(function(i){ return belongs(i, x.buckets); }); }
  else if (x.type === "match"){ var k = cardsSide(x); cards = x.pairs.map(function(p){ return p[k]; }); signs = x.pairs.map(function(p){ return p[1 - k]; }); whys = x.pairs.map(function(p){ return p[2] || ""; }); no = x.pairs.map(function(p){ return goes(p, k); }); }
  else if (x.type === "order"){ cards = signs = x.items.map(function(i){ return i.t; }); whys = x.items.map(function(i){ return i.t + " comes next. " + (i.why || ""); }); }
  else { cards = quest(x)[0].o.map(function(o){ return o.t; }); signs = [""]; whys = [x.why || ""]; no = x.wrongs.map(function(w){ return w.why || ""; }); }
  var C = hi(cards, function(t){ return rows(t, fs, cw) * lh + 23; }), sg = hi(signs, function(t){ return t ? rows(t, fs, bw) * lh + 40 : fs * 1.3 + 22; })[0], tw = s.W - 28 - (s.tiny ? s.w < 375 ? 0 : 69 : 86), bf = s.tiny && !sm ? 15.5 : sm ? 16 : 17, bl = bf * (s.tiny ? 1.35 : 1.4), pad = s.tiny ? 29 : 36;
  function bub(t, more){ return pad + (rows(t, bf, tw - 8) + more) * bl; }
  if (!TIPS.ready){ TIPS = {}; TIPS.ready = !root.document || !root.document.fonts || root.document.fonts.check("700 16px 'Comic Relief'") && root.document.fonts.check("700 15px 'Comic Relief'"); }   /* measure again when the real letters have come */
  var tip = TIPS[tw + bf] || (TIPS[tw + bf] = Math.max.apply(null, TRICKS.map(function(t){ return rows("Her trick: " + t.n + ". " + t.tip, bf, tw - 16); }))), say = TIPS["s" + s.W] || (TIPS["s" + s.W] = Math.max.apply(null, [].concat.apply([], TRICKS.map(function(t){ return t.s.map(function(q){ return rows("“Really sure? " + q + "”", sm ? 15 : 16, Math.min(s.W - (Math.round(s.W / s.z / 2 - Math.min(s.W / s.z - 12, 232) / 2 + 21) + 23) * s.z - 7 * s.z, 330) - 20); }); }))));
  say = Math.min(say, x.type === "number" ? 4 : 3);   /* her longest lines take three */
  if (x.type === "number") tip = rows("Her tricks: saying it again and again, an expert with no name and a small first step. None of them is a reason.", bf, tw - 16) + (s.tiny ? 0 : 1);
  var ask = s.st - 7 * s.z - Math.max(0, bub(x.q, 1) - s.say), /* after a right card (with the last words of the round) and after a wrong one */ yes = Math.max.apply(null, whys.map(function(t){ return rows("You kept the right card! " + t + (x.why && x.type !== "number" ? " " + x.why : ""), bf, tw); })) + (s.tiny ? 2 : 3), end = pad + (Math.max(yes, Math.max.apply(null, (no || whys).map(function(t){ return rows("Not this one. " + t, bf, tw); }))) + tip) * bl + 9 + 57, left = s.h - 64 - end - 7 * s.z;
  if (C[0] > lh * (s.tiny ? 3 : 4) + 24 || x.type === "number" && PK.len(x.q) > (s.tiny ? 200 : 260)) return 9;
  var pick = sg + (OH + 6 + 2) * s.z + C[0] + C[1] + (C[2] || 0) + 9 * Math.min(3, C.length), off = sg - (s.tiny && signs[0] ? 18 : 0) + Math.max((OH + 6) * s.z, say * (sm ? 19.3 : 20.5) + 26) + C[0] + C[1] + (C[0] > 3 * lh + 22 ? 44 : 32) + 42 * s.z, k1 = Math.max(pick / ask, off / ask, (C[0] + C[1] + 34 + 5 * s.z + (s.tiny ? 0 : OH * s.z)) / left, end / (s.h * .55)); if ((pick + 31 * s.z) / ask > 1) k1 = Math.max(k1, .9);
  return PK.full(k1); }

/* ---------- small pixel pictures for the cards: the bow, the check mark and the cross ---------- */
var PICS = {};
function pic(name, rows, pal){ if (!PICS[name]){ var c = document.createElement("canvas"), g = c.getContext("2d"); c.width = rows[0].length; c.height = rows.length; rows.forEach(function(r, y){ for (var x = 0; x < r.length; x++) if (pal[r[x]]){ g.fillStyle = pal[r[x]]; g.fillRect(x, y, 1, 1); } }); PICS[name] = {u: c.toDataURL(), w: c.width, h: c.height}; } return PICS[name]; }
var BOW = [
  "..KKKK.........KKKK..",
  ".KhhrrKK.....KKrrhhK.",
  "KhrrrrrrKKKKKrrrrrrrK",
  "KrrrddrrKhrrKrrddrrrK",
  "KrrrrddrKrrdKrddrrrrK",
  "KrrrrrrrKrddKrrrrrrrK",
  ".KddrrKKKKKKKKKrrddK.",
  "..KKKKrrK...KrrKKKK..",
  "....KrrdK...KdrrK....",
  "....KKKK.....KKKK...."];
var OKP = [
  "....KKKKK....",
  "..KKgggggKK..",
  ".KggggggggGK.",
  ".KgggggggWWK.",
  "KggggggggWWGK",
  "KgggggggWWgGK",
  "KgWWggggWWgGK",
  "KgWWWggWWggGK",
  "KggWWWWWWggGK",
  ".KggWWWWggGK.",
  ".KgggWWggGGK.",
  "..KKGGGGGKK..",
  "....KKKKK...."];
var NOP = [
  "....KKKKK....",
  "..KKgggggKK..",
  ".KggggggggGK.",
  ".KgWWgggWWGK.",
  "KggWWWgWWWgGK",
  "KgggWWWWWggGK",
  "KggggWWWgggGK",
  "KgggWWWWWggGK",
  "KggWWWgWWWgGK",
  ".KgWWgggWWGK.",
  ".KggggggGGGK.",
  "..KKGGGGGKK..",
  "....KKKKK...."];
var RIB = [["#e0503a", "#b83a2c", "#ff9a86"], ["#3f8fae", "#2b6a86", "#9ad4ea"], ["#c8468a", "#96306a", "#f6a0c8"]];
function bow(i){ var c = RIB[i % 3]; return pic("bow" + i % 3, BOW, {K: K, r: c[0], d: c[1], h: c[2]}); }
var TAIL = pic.bind(null, "tail", ["......KW", "....KKWW", "...KWWWW", "..KWWWWW", ".KWWWWWW", "KWWWWWWW", ".KWWWWWW", "..KKWWWW", "....KKWW", "......KW"], {K: K, W: "#fffefa"});
function mark(ok){ return ok ? pic("ok", OKP, {K: K, g: "#5fae4a", G: "#3f8a36", W: "#ffffff"}) : pic("no", NOP, {K: K, g: "#dc5a44", G: "#b03c2c", W: "#ffffff"}); }

function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  deal: function(i){ N(0, .06, .24, 4200); T(520 + i * 70, .01, .06, "triangle", .2, 640 + i * 70); },
  slide: function(){ N(0, .14, .2, 3000); T(360, 0, .1, "triangle", .16, 520); },
  bell: function(){ [1568, 2093].forEach(function(f, i){ T(f, i * .09, .4, "sine", .13); T(f * 2.01, i * .09, .18, "sine", .04); }); },
  yip: function(){ T(720, 0, .07, "triangle", .2, 1020); T(860, .1, .1, "triangle", .2, 1240); },
  shine: function(){ [1047, 1319, 1568, 2093, 2637].forEach(function(f, i){ T(f, .05 + i * .05, .2, "sine", .07); }); },
  hug: function(){ T(392, 0, .1, "triangle", .3, 523); T(523, .08, .14, "triangle", .26, 659); },
  trade: function(){ N(0, .1, .22, 3600); N(.16, .1, .22, 3000); T(440, 0, .14, "triangle", .24, 660); T(660, .16, .14, "triangle", .24, 440); },
  flip: function(){ N(0, .05, .3, 5000); T(620, .03, .07, "triangle", .24, 880); }
};

root.AdvBoss.add("fox", {
  /* on the map: her wagon at the end of the path (owner, 25 Dec 2026) */
  land: {h: 72, draw: function(A, CP, cx, y){ var K = "#3b2419", i, j, w; function wh(x){ A.disc(x, y - 7, 8, 8, K); A.disc(x, y - 7, 7, 7, "#e0a030"); A.disc(x, y - 7, 5, 5, K); A.disc(x, y - 7, 4, 4, "#2a606c"); A.box(x - 4, y - 7, 9, 1, "#ffd65c"); A.box(x, y - 11, 1, 9, "#ffd65c"); A.disc(x, y - 7, 1.6, 1.6, "#ffe9a0"); }
    CP.shadow(cx, y, 42, 4); for (i = 0; i < 15; i++){ w = 41 - Math.round(i * i * .055); A.box(cx - w - 1, y - 47 - i - 1, w * 2 + 2, 2, K); } for (i = 0; i < 15; i++){ w = 41 - Math.round(i * i * .055); for (j = -w; j < w; j++) A.box(cx + j, y - 47 - i, 1, 1, Math.floor((j + 45) / 10) % 2 ? i > 11 ? "#fffcf4" : "#fff1d6" : i > 11 ? "#f59a62" : i < 3 ? "#b9502a" : "#e2703a"); }
    A.ob(cx - 37, y - 44, 74, 20, "#4a2c1e"); A.box(cx - 37, y - 44, 74, 3, "#2f1a12"); A.box(cx - 30, y - 32, 18, 1, "#8c5c3e"); [["#e0503a", -29], ["#5e9e58", -24], ["#e0a030", -19]].forEach(function(q){ A.ob(cx + q[1], y - 37, 3, 4, q[0]); }); A.box(cx + 14, y - 32, 18, 1, "#8c5c3e"); [["#4a7fb5", 15], ["#f6968c", 20], ["#8a5a9e", 26]].forEach(function(q){ A.ob(cx + q[1], y - 37, 3, 4, q[0]); }); A.ob(cx - 2, y - 41, 5, 7, "#ffe07a"); A.box(cx, y - 44, 1, 3, K);
    for (i = 0; i < 8; i++){ A.box(cx - 40 + i * 10, y - 47, 10, 5, K); A.box(cx - 40 + i * 10 + (i ? 0 : 1), y - 47, i === 7 ? 9 : 10, 4, i % 2 ? "#fff1d6" : "#e2703a"); }
    A.ob(cx - 40, y - 25, 80, 3, "#dcae7c"); A.ob(cx - 37, y - 21, 74, 14, "#3a7f8c"); [-34, -10, 14].forEach(function(q){ A.box(cx + q, y - 19, 20, 9, "#ffd65c"); A.box(cx + q + 1, y - 18, 18, 7, "#5aa5ae"); A.box(cx + q + 9, y - 16, 2, 3, "#fff6e0"); }); wh(cx - 25); wh(cx + 25); }},
title: "Are you sure?", types: ["sort", "match", "order", "number"], fit: fit,
  good: function(X){ return X[0].type !== "number"; },   /* a number is one question with up to three offers: too much for round 1 */
  lines: {hello: "“Welcome to my wagon! Choose the card with the right answer.<br><b>Then I’ll try to talk you out of it!</b>”", go: "Try me!", next: ["“You didn’t fall for it! In the next round, I’ll bring out my golden cards.”", "“This is the last round, so I’ll use my very best tricks!”"],
    lose: "“You have no eggs left, but I’ll give you three new ones. I’ll mix the cards, and we’ll try this round again.”", later: "“That’s fine! Come back whenever you like. And no, that isn’t a trick!”", bye: "“I still ask everybody if they’re sure. You’re the only one who always tells me why!”"},
  make: function(S, B, H){
  var A = H.A, md = H.md, clamp = H.clamp, V = {ry: null}, ph = "hello", Q = [], ex = null, round = 0, total = 0, won = 0, asked = 0, sold = 0, cards = [], held = null, off = null, more = [], used = [], past = [], open = {}, deck = [], sign = null, talk = null, bK = null, bT = null, live = null, cover = -1, me = {}, jump = null, big = false, G = {};
  H.css("fox", ".adv .adv-l.fxc{animation:none;transition:none;padding:7px 12px 10px;max-width:none;background:#fffaec;color:#2b1a12;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 0 0 2px #fffdf6,inset 0 0 0 4px #e2c48e,inset 0 -7px 0 #ecd6a8}.adv-l.fxc:disabled{cursor:default}" +
    ".adv .adv-l.fxc.rib,.adv .adv-l.fxc.mine,.adv .adv-l.fxc.hers{padding-top:21px}.fxc .fxy{position:absolute;left:0;right:0;top:0;height:17px;z-index:2;font-size:13px;line-height:16px;box-shadow:0 2px 0 #3b2419}.adv .adv-l.fxc.big{font-size:21px}.adv .adv-l.fxc.gold{background:#ffe58a;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 0 0 2px #fff8d4,inset 0 0 0 4px #d9962a,inset 0 -7px 0 #eebb48}.adv .adv-l.fxc.rose{background:#fbd9ee;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 0 0 2px #fff4fb,inset 0 0 0 4px #b765a4,inset 0 -7px 0 #e6a6d2}" +
    ".adv .adv-l.fxc.mine{background:#fff1c4}.adv .adv-l.fxc.ok{background:#d3edbb;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 0 0 2px #f2fbe8,inset 0 0 0 4px #7ab25c,inset 0 -7px 0 #a6d089}.adv .adv-l.fxc.no{background:#f9cbbd;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 0 0 2px #ffece4,inset 0 0 0 4px #d07a66,inset 0 -7px 0 #e8a390}.adv .adv-l.fxc.ok,.adv .adv-l.fxc.no{padding-top:21px}" +
    ".fxc>span{position:relative;z-index:1}.fxc>i,.fxt>i{position:absolute;pointer-events:none;image-rendering:pixelated;background-size:100% 100%}.fxc .fxw{z-index:3}.fxc .fxh{inset:20px 4px 4px;overflow:hidden}.fxc .fxh::before{content:\"\";position:absolute;top:-10px;bottom:-10px;left:-70px;width:26px;background:rgba(255,255,255,.75);box-shadow:34px 0 0 -8px rgba(255,255,255,.6);transform:skewX(-20deg);animation:fxsh 2.6s .5s infinite}@keyframes fxsh{0%{left:-70px}45%,100%{left:115%}}" +
    ".adv-l.fxq{padding:6px 14px 10px;z-index:1}.adv-l.fxq small{order:-1;font-size:14.5px;line-height:1.25;color:#4a2c18}.adv-l.fxq.lean small{display:none}.adv-l.fxt{background:#fffefa;padding:5px 9px 7px;font-weight:400;font-size:16.5px;line-height:1.24;z-index:2;animation:advpop .28s backwards;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -3px 0 #e9dcc4}.adv.sm .adv-l.fxt{font-size:15.5px}.adv .adv-stage .adv-l.fxg{padding:5px 13px 9px;font-size:18px;min-height:44px;z-index:2}" +
    ".fxn{display:block;margin:4px 0 0;padding:2px 8px 3px;background:#ffeab4;box-shadow:inset 0 -2px 0 #efcf86;text-wrap:balance}.fxn+br{display:none}@media (prefers-reduced-motion:reduce){.adv-l.fxt{animation:none}.fxc .fxh::before{animation:none;left:14%}}");
  function speech(t){ return "“" + t + "”"; }
  function tell(t){ if (live) live.textContent = t; }
  function next1(){ if (!deck.length) deck = mix(TRICKS); return deck.pop(); }

  /* ---------- the plan of the stage. V.ry = the lower edge of the roof; everything of the wagon hangs on it, and it moves up when the text needs the room ---------- */
  function ww(){ return Math.min(S.W - 12, 232); }
  function lay(){ if (ph === "hello" || ph === "end" || !sign){ home(); snap(); return; } sizes(); place(false); snap(); }
  function low(){ return S.floor() - 7; }   /* the board with her name covers a small strip above the text */
  function home(){ var fl = low(); V.fl = fl; V.bh = clamp(Math.round(fl * .16), 20, 50); V.to = clamp(Math.round((fl - OH - V.bh - 44) * .56), 34, 110); }
  function snap(){ V.ry = V.to; V.ff = V.fl; }
  function sizes(){ sign.el.classList.toggle("lean", (root.innerHeight || 780) < 641 && (ph === "swap" || ph === "offer"));   /* a small phone: while she makes her offer the sign needs only the thing itself */
    var cw = cardW(S.W * S.z, S.z), w = 0, L = cards.filter(function(c){ return !c.gone; }); if (!L.length) L = cards; sign.el.style.maxWidth = Math.min(S.W * S.z - 34, 440) + "px"; sign.fit();
    cards.forEach(function(c){ c.l.el.style.width = "auto"; c.l.el.style.maxWidth = cw + "px"; c.l.fit(); w = Math.max(w, c.l.w); }); w = Math.min(cw, Math.max(w + 2, 150)); cards.forEach(function(c){ c.l.el.style.width = w + "px"; c.l.fit(); });
    if (talk){ talk.el.style.maxWidth = Math.min(S.W * S.z - (FX() + 30) * S.z, 330) + "px"; talk.el.style.width = "auto"; talk.fit(); var rg = document.createRange(); rg.selectNodeContents(talk.el.querySelector("span")); talk.el.style.width = Math.ceil(rg.getBoundingClientRect().width) + 26 + "px"; talk.fit(); } if (bK) bK.fit(); if (bT) bT.fit(); }
  function FX(){ return Math.round(S.W / 2 - ww() / 2 + 21); }   /* where Ember stands on the counter */
  /* targets for everything on the stage; go = move there softly */
  function place(go){ var fl = low(), sh = Math.ceil(sign.ah()) + 5, L = ph === "deal" || ph === "pick" ? cards : [], cx = Math.round(S.W / 2), y, free, g; V.fl = fl; cover = S.cover();
    if (L.length){ var sum = 0; L.forEach(function(c){ sum += Math.ceil(c.l.ah()) + 3; }); free = fl - sh - OH - 6 - sum - 31; V.perch = free < 0; if (V.perch) free += 30; var ft = V.perch ? 1 : 31; g = clamp(Math.floor(free / (L.length + 3)), 1, 9); free -= g * L.length; V.to = sh + clamp(Math.floor(free * .5), 0, 44); y = V.to + OH + 6 + Math.max(0, Math.floor((fl - ft - (V.to + OH + 6) - sum - g * L.length) * .7));
      L.forEach(function(c){ var h = Math.ceil(c.l.ah()) + 3; put(c, cx, y + g + h / 2, go); y += h + g; }); }
    else if (ph === "offer" || ph === "swap"){ V.perch = false; var hh = Math.ceil(held.l.ah()) + 3, oh = off ? Math.ceil(off.l.ah()) + 3 : 0, th = talk ? Math.ceil(talk.ah()) + 3 : 0; V.row = Math.max(Math.ceil(bK ? bK.ah() : 22) + 3, 28);
      free = fl - sh - Math.max(OH + 6, th + 4) - hh - oh - (off ? 9 : 0) - V.row - 5; g = clamp(Math.floor(free / 5), 0, 9); free -= g * 2; V.to = sh + clamp(Math.floor(free * .5), 0, 44); y = V.to + Math.max(OH + 6, th + 4);
      V.hy = fl - V.row - 3 - hh / 2; put(held, cx, V.hy, go); if (off){ var top = y + 8, bot = V.hy - hh / 2; put(off, cx, clamp(top + (bot - top) * .5, top + oh / 2, Math.max(top + oh / 2, bot - g - oh / 2)), go); }
      if (talk) talk.at(FX() + 25 + talk.aw() / 2, V.to + Math.max(th / 2 + 1, OH / 2)); if (bK) bK.at(bT ? cx - 14 - bK.aw() / 2 : cx + 16 + bK.aw() / 2, fl - V.row / 2 - 2); V.side = bK && !bT ? Math.round(bK.aw() / 2) + 3 : 0; if (V.side) bK.at(cx + 14, fl - V.row / 2 - 2); if (bT) bT.at(cx + 14 + bT.aw() / 2, fl - V.row / 2 - 2); }
    else if (ph === "show"){ var P = off ? [off, held] : [held]; sum = 0; P.forEach(function(c){ sum += Math.ceil(c.l.ah()) + 9; }); V.sign = sh + OH + 6 + sum + 2 <= fl; free = fl - (V.sign ? sh : 9) - OH - 6 - sum; var foot = free > 36 ? 31 : 0; free = Math.max(0, free - foot); g = clamp(Math.floor(free / 4), 0, 8); V.foot = foot; V.perch = !foot;
      V.to = (V.sign ? sh : 9) + clamp(Math.floor((free - g * P.length) * .5), 0, 44); y = Math.min(V.to + OH + 6, fl - sum - foot); y += Math.max(0, Math.floor((fl - foot - y - sum - g * P.length) * .6)); P.forEach(function(c){ var h = Math.ceil(c.l.ah()) + 9; put(c, cx, y + 6 + g + (h - 6) / 2 - 1, go); y += h + g; }); V.hy = held.ty; }
    sign.at(cx, V.to - sh / 2 - 1); }
  function put(c, x, y, go, o){ o = o || {}; c.tx = Math.round(x); c.ty = Math.round(y); if (c.m && !go){ c.m.x1 = c.tx; c.m.y1 = c.ty; return; } if (!go || S.rm){ c.x = c.tx; c.y = c.ty; c.s = o.s1 == null ? 1 : o.s1; c.m = null; return; } if (c.x === c.tx && c.y === c.ty && c.s === 1 && !o.d) return; c.m = {x0: c.x, y0: c.y, x1: c.tx, y1: c.ty, s0: c.s, s1: o.s1 == null ? 1 : o.s1, t: S.t + (o.wait || 0), d: o.d || .24, arc: o.arc || 0}; }
  function away(c){ c.gone = true; c.l.el.disabled = true; c.l.el.setAttribute("aria-hidden", "true"); c.l.el.setAttribute("data-free", ""); put(c, S.W / 2, V.to + OH - 10, true, {s1: .15, d: .28}); if (S.rm) c.l.el.style.visibility = "hidden"; }
  function back(c, x, y){ c.gone = false; c.l.el.disabled = false; c.l.el.removeAttribute("aria-hidden"); c.fly = null; c.l.el.style.visibility = ""; c.m = null; c.x = x; c.y = y; c.s = .15; }
  function hold(c, on){ look(c, on ? "mine" : ""); head(c, on ? "Your card" : "Her card", on ? "#ffd65c" : "#8a5a3a"); }
  /* the strip on top of a card: whose card is it? */
  function head(c, t, col){ var b = c.l.el.querySelector(".fxy"); if (!b){ b = document.createElement("b"); b.className = "fxy"; c.l.el.appendChild(b); } b.textContent = t; b.style.background = col; b.style.color = col === "#ffd65c" ? "#2b1a12" : "#fff"; }
  function bare(c){ [].forEach.call(c.l.el.querySelectorAll(":scope > i, :scope > .fxy"), function(q){ q.remove(); }); }
  function look(c, k){ c.k = k; c.l.el.className = "adv-l fxc" + (big ? " big" : "") + (c.style ? " " + c.style : "") + (k ? " " + k : ""); }

  /* ---------- one question ---------- */
  G.start = function(x, r){ ex = x; round = r; S.small((root.innerHeight || 780) < 641 || longText(x)); Q = quest(x); past = Q.slice(); open = {}; total = Q.length; won = 0; asked = 0; used = []; ask(); };
  function ask(){ var q = Q[0]; S.clearUI(); S.later = []; talk = bK = bT = held = off = null; jump = null; used = []; live = document.createElement("div"); live.className = "sr-only"; live.setAttribute("role", "status"); document.querySelector(".adv-ui").appendChild(live);
    now("Choose a card."); asked++;
    sign = S.lab("<span>" + (q.on ? md(q.on) : q.ask) + "</span>" + (q.on ? "<small>" + q.ask + "</small>" : ""), "wood fxq"); ph = "deal"; S.busy = true;
    var O = q.o.filter(function(o){ return !o.extra; }); big = S.W * S.z > 350 && S.H * S.z > 480 && O.every(function(o){ return PK.len(o.t) < 21; }); cards = O.map(function(o){ var c = {o: o, x: 0, y: 0, s: 1, style: ""}; c.l = S.lab(H.word(o.t), "fxc" + (big ? " big" : ""), function(){ tap(c); }); return c; });
    /* four cards only where there is room for four */
    sizes(); while (cards.length > 3){ var need = Math.ceil(sign.ah()) + 5 + OH + 6 + 32 + cards.reduce(function(a, c){ return a + Math.ceil(c.l.ah()) + 5; }, 0); if (need <= low() && cards.length < 5) break; var out = mix(cards.filter(function(c){ return !c.o.ok; }))[0]; out.l.off(); cards.splice(cards.indexOf(out), 1); sizes(); }
    place(false); cards.forEach(function(c, i){ var x1 = c.tx, y1 = c.ty; if (S.rm) return; c.x = S.W / 2; c.y = V.to + OH - 8; c.s = .15; put(c, x1, y1, true, {d: .34, wait: .12 + i * .11, arc: 9}); S.after(.12 + i * .11, function(){ snd.deal(i); }); }); snd.yip();
    S.after(.38 + cards.length * .11, function(){ ph = "pick"; S.busy = false; tell(q.ask + (q.on ? " " + sign.el.querySelector("span").textContent : "")); focus(cards[0].l.el); }); }
  /* somebody who plays with the keyboard gets the first button of the new choice; nobody else sees a frame around one of the cards */
  var box = document.querySelector(".adv"), keys = false; box.addEventListener("keydown", function(){ keys = true; }, true); box.addEventListener("pointerdown", function(){ keys = false; }, true);
  function focus(e){ (keys && e ? e : box).focus({preventScroll: true}); }
  /* the question stays below, with what to do now under it */
  function now(t){ S.ask("<b>" + md(ex.q) + "</b><br>" + t); }
  function tap(c){ if (ph === "pick") choose(c); else if (ph === "offer" && c === held) keep(); else if (ph === "offer" && c === off) trade(); }
  function choose(c){ ph = "swap"; S.busy = true; held = c; H.snd.pick(); hold(c, true); var rest = mix(cards.filter(function(q){ return q !== c; })), n = !round ? 1 : ex.type === "number" ? 3 : round === 2 ? 2 : 1; rest.forEach(away);
    /* sometimes no offer: never in round 1, never for the first card of a round, at most once in a round */
    if (round && ex.type !== "number" && asked > 1 && G.none !== round && Math.random() < .3){ n = 0; G.none = round; } more = rest.slice(0, n); used = [];
    if (n) offer(); else silent(); }
  function silent(){ now("Turn your card over!"); jump = {t: S.t}; talk = S.lab(tail() + "<span>" + speech(NOTHING[Math.floor(Math.random() * NOTHING.length)]) + "</span>", "fxt"); bK = S.lab("<span>Show it!</span>", "go fxg", function(){ if (ph === "offer") show(); }); sizes(); place(true); snd.yip(); tell(talk.el.textContent); S.after(.4, function(){ ph = "offer"; S.busy = false; focus(bK.el); }); }
  function clean(){ if (talk) talk.off(); if (bK) bK.off(); if (bT) bT.off(); talk = bK = bT = null; }
  function offer(){ now("Keep your card, or trade it?"); off = more.shift(); var t = next1(), i = used.length; used.push(t); t.last = ((t.last == null ? Math.floor(Math.random() * 3) : t.last) + 1) % t.s.length; clean(); jump = {t: S.t};
    bare(off); off.style = "rib" + (round === 0 ? "" : i % 2 ? " rose" : " gold"); look(off, ""); var u = bow(round + i), e = off.l.el, cr = RIB[(round + i) % 3];
    head(off, "Her offer", cr[1]); e.insertAdjacentHTML("beforeend", (round ? '<i class="fxh"></i>' : "") + '<i class="fxw" style="width:' + u.w * S.z + "px;height:" + u.h * S.z + "px;left:50%;top:" + (-9 * S.z) + "px;margin-left:" + -u.w * S.z / 2 + "px;background-image:url(" + u.u + ')"></i>');
    talk = S.lab(tail() + "<span>“<b>" + ["Are you sure?", "Really sure?", "Really, really sure?"][Math.min(i, 2)] + "</b> " + t.s[t.last] + "”</span>", "fxt"); bK = S.lab("<span>Keep mine</span>", "go fxg", function(){ if (ph === "offer") keep(); }); bT = S.lab("<span>Trade</span>", "go fxg", function(){ if (ph === "offer") trade(); });
    back(off, FX() + 14, V.to + OH - 6); sizes(); place(true); put(off, off.tx, off.ty, true, {d: .4, arc: 12}); snd.bell(); S.after(.12, snd.yip); if (round) S.after(.3, snd.shine);
    tell(talk.el.textContent + " Her card says: " + off.l.el.querySelector("span").textContent); S.after(.45, function(){ ph = "offer"; S.busy = false; focus(bK.el); }); }
  function keep(){ ph = "swap"; S.busy = true; snd.hug(); B.face("oops", .7); held.hug = S.t; S.burst(S.W / 2, held.y - held.l.ah() / 2, ["#f6968c", "#ffd65c"], 6); if (more.length){ var c = off; bT.el.disabled = bK.el.disabled = true; away(c); S.after(.45, offer); } else { bT.el.disabled = bK.el.disabled = true; S.after(.35, show); } }
  function trade(){ ph = "swap"; S.busy = true; snd.trade(); B.face("happy", .8); sold++; var a = held, b = off; held = b; off = a; b.took = true; a.style = "hers"; hold(a, false); hold(b, true); if (talk) talk.off(); talk = null; bT.el.disabled = bK.el.disabled = true;
    if (more.length){ away(a); off = null; sizes(); place(true); S.after(.5, offer); } else { sizes(); place(true); put(b, b.tx, b.ty, true, {d: .42, arc: -8}); put(a, a.tx, a.ty, true, {d: .42, arc: 14}); S.after(.55, show); } }

  /* ---------- both cards turn over ---------- */
  function show(){ clean(); ph = "show"; V.sign = true; V.foot = 31; S.busy = true; [held, off].forEach(function(c){ if (!c) return; c.l.el.disabled = true; c.fl = S.t; }); snd.flip(); S.after(.16, function(){ [held, off].forEach(function(c){ if (!c) return; var u = mark(c.o.ok), e = c.l.el; bare(c); if (/rib/.test(c.style)) S.burst(c.x, c.y - c.l.ah() / 2, RIB[round % 3], 8); c.style = ""; look(c, c.o.ok ? "ok" : "no"); head(c, c === held ? "Your card" : "Her card", c.o.ok ? "#3c7a30" : "#a63c2a");
        e.insertAdjacentHTML("beforeend", '<i style="width:' + u.w * S.z + "px;height:" + u.h * S.z + "px;right:2px;top:" + (-6 * S.z) + "px;z-index:3;background-image:url(" + u.u + ')"></i><em class="sr-only">' + (c.o.ok ? " (right)" : " (not right)") + "</em>"); }); sizes(); place(true); });
    S.after(.5, result); }
  function tail(){ var u = TAIL(); return '<i style="width:' + u.w * S.z + "px;height:" + u.h * S.z + "px;left:" + (-u.w * S.z + 2) + "px;top:calc(50% - " + u.h * S.z / 2 + "px);background-image:url(" + u.u + ')"></i>'; }
  function names(m){ return used.map(function(t){ return (m || "<b>") + t.n + (m || "</b>"); }).join(", ").replace(/, (?=[^,]*$)/, " and "); }
  /* the name of the trick, and what helps against it. A bad reason doesn't make a card wrong, so say that too */
  function trick(ok, took){ if (!used.length) return ""; var one = used.length < 2, t = "Her " + (one ? "trick: " : "tricks: ") + names() + ". ";
    t += ok && took ? "The card was right, but not because of " + (one ? "that." : "them.") : !ok && off && off.o.ok ? took ? "The card you gave away was right. She only used a trick to make you trade it." : "Her card was right, but she gave you no real reason." : one ? used[0].tip : used.length > 2 ? "None of them is a reason." : "Neither one is a reason."; return '<span class="fxn">' + t + "</span>"; }
  function result(){ [held, off].forEach(function(c){ if (c) open[Q[0].ask + Q[0].on + "|" + c.o.t] = open[c.o.t] = 1; }); var ok = held.o.ok, took = !!held.took, why = held.o.why || "", tr = trick(ok, took); if (ok){ won++; Q.shift(); H.snd.good(round * 3 + won); B.face("oops", 1.4); S.burst(held.x, held.y - 8, ["#ffd65c", "#fffcf0", "#86c072"], 14);
      var t = "<b>" + (took ? "Yes, this is the right card!" : used.length ? "You kept the right card!" : "Yes, that’s the one!") + "</b> " + md(why) + (!Q.length && ex.why && ex.type !== "number" ? " " + md(ex.why) : "") + tr;
      if (Q.length) S.say(t, "yay", "fox", "Next card", ask); else { if (B.round === B.total - 1 && S.H * S.z > 430) t += (tr ? "" : "<br>") + "<span>" + speech(sold ? "You think for yourself!" : "I couldn’t sell you anything!") + "</span>"; B.clear(t.replace(/<br>$/, "")); } }
    else { var w = Q.shift(); Q.push(quest1(w)); V.sad = S.t + 1.6; var h = "<b>Not this one.</b> " + md(why) + tr; if (B.miss("**Not this one.** " + why + (B.eggs < 2 && used.length ? " Her trick" + (used.length > 1 ? "s" : "") + ": " + names("**") + "." : ""), tr)) S.say(h, "oops", "fox", "Go on", ask); }
    place(true); }
  /* a missed question comes back at the end, with cards that have not been turned over yet if the exercise has them, or with another thing of the same group. L = many possible questions, the one that gives away least wins */
  function rightOf(q){ return q.o.filter(function(o){ return o.ok; })[0].t; }
  function quest1(w){ var L = [], k; for (k = 0; k < 60; k++) L = L.concat(quest(ex) || []); var bk = ex.type === "sort" && ex.buckets.length > 2;
    function p(q){ var n = Math.random(), t = rightOf(q), same = q.on === w.on && q.ask === w.ask; if (!same && !(bk && t === rightOf(w))) n += 5; if (past.some(function(z){ return z.on === q.on && (bk || z.ask === q.ask && rightOf(z) === t) && z !== w; })) n += 25; q.o.forEach(function(o){ if (o.extra) return; if (open[q.ask + q.on + "|" + o.t]) n += 10; else if (!bk && ex.type === "sort" && open[o.t]) n += 4; }); return n; }
    L = L.map(function(q){ return {q: q, n: p(q)}; }).sort(function(a, b){ return a.n - b.n; }); var q = L.length ? L[0].q : w; if (!bk) q = {ask: q.ask, on: q.on, o: mix(q.o)}; past.push(q); return q; }

  /* ---------- the picture ---------- */
  var UP = 90, CL = ["#e2703a", "#b9502a", "#f59a62"], WD = ["#3a7f8c", "#5aa5ae", "#2a606c"];
  function land(){ var W = S.W, cx = Math.round(W / 2), w = ww(), x0 = cx - Math.round(w / 2), R = UP + 40, C = R + OH, F = C + V.bh, hz = F - 12, HH = S.H + UP + 80, i, x, P = H.P;
    ["#8fd0f0", "#9bd6f2", "#a9ddf4", "#bbe4f6", "#cfecf8", "#e2f4fb"].forEach(function(c, j){ A.box(0, Math.round(hz / 6 * j), W, Math.ceil(hz / 6) + 1, c); });
    P.cloud(8, R - 74); P.cloud(W - 44, R - 58); P.cloud(W * .36, R - 98); P.cloud(W * .1, R - 44); if (W > 240) P.cloud(W - 28, R - 26);
    P.hill(-40, hz + 4, W * .75, 44, "#b2dc98"); P.hill(W * .45, hz + 4, W * .8, 34, "#a3d389"); for (x = 4; x < W; x += 17) A.disc(x, hz - 2 - (x * 7 % 5), 7, 6, x % 2 ? "#6fa65a" : "#7db466");
    H.grass(0, hz, W, HH - hz); A.box(0, hz, W, 1, "#7fb069");
    /* the crossroads */
    A.ground(S, 0, F - 2, W, 26); A.ground(S, cx - 34, F + 24, 68, HH - F - 24); for (x = 0; x < W; x += 5){ A.box(x, F - 3 + (x * 7 % 3), 4, 2, "#a9d18e"); if (Math.abs(x - cx) > 36) A.box(x, F + 23 + (x * 5 % 3), 4, 2, "#a9d18e"); } for (i = F + 26; i < HH; i += 5){ A.box(cx - 36 + (i * 7 % 3), i, 3, 4, "#a9d18e"); A.box(cx + 32 + (i * 5 % 3), i, 3, 4, "#a9d18e"); }
    for (i = 0; i < 14; i++) A.box((i * 47 + 9) % W, F + 3 + (i * 13) % 18, 2, 1, i % 2 ? "#b8925c" : "#e4c998");
    if (W > 240){ P.tree(8, F - 26, 0); P.tree(W - 34, F - 22, 1); P.bush(2, F + 44); P.bush(W - 22, F + 52); A.sunflower(14, F + 88); A.sunflower(W - 16, F + 100); }
    /* the cover over its hoops: one low, round tent of cloth */
    var rh = 34; for (i = 0; i < rh; i++){ var k = i / rh, dx = Math.round(14 * Math.pow(1 - k, 2.4)), y = R - rh + i; A.box(x0 + dx - 1, y, w - dx * 2 + 2, 1, K); if (i) for (x = x0 + dx; x < x0 + w - dx; x++){ var st = Math.floor((x - cx + 400 + 8) / 16) % 2, u = ((x - cx + 408) % 16 + 16) % 16, c = st ? (u < 2 ? "#e2d2b0" : i < 4 ? "#fffef6" : i > rh - 7 ? "#eadfc4" : "#fff6e0") : u < 2 ? CL[1] : i < 4 ? CL[2] : i > rh - 7 ? "#cf5f30" : CL[0]; A.box(x, y, 1, 1, c); } } A.box(x0 + 14, R - rh, w - 28, 1, K);
    /* the window with the shelves */
    A.ob(x0 + 3, R, w - 6, OH + 2, "#8a5636"); A.box(x0 + 9, R, w - 18, OH, "#4a2e20"); A.box(x0 + 9, R, w - 18, 9, "#38211a"); A.box(x0 + 9, R, 1, OH, K); A.box(x0 + w - 10, R, 1, OH, K); [x0 + 3, x0 + w - 9].forEach(function(q){ A.box(q, R, 2, OH, "#b07a50"); });
    [[x0 + 39, 1], [x0 + w - 44, 0]].forEach(function(s){ A.box(s[0], R + 22, 32, 2, "#a87650"); A.box(s[0], R + 24, 32, 1, K); goods(s[0], R + 22, s[1]); });
    /* the painted side, with a panel on each side and a heart, and the two wheels */
    P.box(x0 + 8, F + 7, w - 16, 5, "rgba(59,36,25,.28)"); A.ob(x0, C + 5, w, V.bh - 5, WD[0]); A.box(x0, C + 5, w, 3, WD[2]); A.box(x0, F - 4, w, 4, WD[2]); A.box(x0, C + 9, 1, V.bh - 13, WD[1]);
    if (V.bh > 26){ var ph0 = V.bh - 17, n = Math.max(2, Math.round((w - 20) / 58)), pw = Math.floor((w - 12) / n); for (i = 0; i < n; i++){ x = x0 + 6 + i * pw + Math.floor((w - 12 - n * pw) / 2); A.box(x + 3, C + 10, pw - 6, ph0, "#ffd65c"); A.box(x + 4, C + 11, pw - 8, ph0 - 2, WD[1]); A.box(x + 4, C + 11, pw - 8, 1, WD[2]); if (ph0 > 10) flower(x + Math.floor(pw / 2), C + 10 + Math.floor(ph0 / 2)); } }
    [x0 + 25, x0 + w - 26].forEach(function(q){ wheel(q, F + 1, 14); }); }
  function flower(x, y){ [[-3, 0], [3, 0], [0, -3], [0, 3]].forEach(function(p){ A.disc(x + p[0], y + p[1], 1, 1, "#fff6e0"); }); A.box(x - 1, y - 1, 3, 3, "#e2703a"); [-9, 9].forEach(function(d){ A.box(x + d - 1, y, 3, 1, "#ffd65c"); A.box(x + d, y - 1, 1, 3, "#ffd65c"); }); }
  function wheel(x, y, r){ A.disc(x, y, r, r, K); A.disc(x, y, r - 1, r - 1, "#e0a030"); A.disc(x, y, r - 3, r - 3, K); A.disc(x, y, r - 4, r - 4, WD[2]); for (var a = 0; a < 8; a++) for (var d = 2; d < r - 3; d++) A.box(x + Math.round(Math.cos(a * .7854) * d), y + Math.round(Math.sin(a * .7854) * d), 1, 1, "#ffd65c"); A.disc(x, y, 3, 3, K); A.disc(x, y, 2, 2, "#ffe9a0"); }
  function goods(x, y, k){ if (k){ jar(x + 5, y, "#e0503a"); jar(x + 13, y, "#5e9e58"); A.ob(x + 20, y - 6, 9, 5, "#e0a030"); A.box(x + 24, y - 6, 1, 5, "#e0503a"); A.ob(x + 21, y - 11, 7, 4, "#f6968c"); A.box(x + 24, y - 11, 1, 4, "#fffcf0"); } else { [["#4a7fb5", 9], ["#e0503a", 11], ["#5e9e58", 8], ["#ffd65c", 10]].forEach(function(b, i){ A.ob(x + 2 + i * 4, y - b[1], 3, b[1] - 1, b[0]); A.box(x + 2 + i * 4, y - b[1] + 2, 3, 1, "#fffcf0"); }); jar(x + 25, y, "#c08ae0"); } }
  function jar(x, y, c){ A.ob(x - 2, y - 7, 5, 6, c); A.box(x - 2, y - 7, 1, 6, "rgba(255,255,255,.5)"); A.box(x - 2, y - 9, 5, 2, K); A.box(x - 1, y - 9, 3, 1, "#fff6e0"); }
  /* the rug on the crossroads: the cards lie on it */
  function rug(y0, y1){ var w = Math.min(S.W - 6, 246), x = Math.round(S.W / 2 - w / 2), h = y1 - y0, i; if (h < 14) return; A.box(x + 2, y1, w, 3, "rgba(59,36,25,.22)"); for (i = 1; i < w; i += 4){ A.box(x + i, y0 - 3, 2, 3, "#fff1c7"); A.box(x + i, y1, 2, 3, "#fff1c7"); } A.ob(x, y0, w, h, "#a83e3a"); A.box(x + 3, y0 + 3, w - 6, h - 6, "#e8b84a"); A.box(x + 4, y0 + 4, w - 8, h - 8, "#7a2c38"); for (i = 0; i < w / 2 - 8; i += 6) [-1, 1].forEach(function(s){ var X = x + (w >> 1) - 1 + s * i; A.box(X, y0 + 1, 2, 1, "#ffd65c"); A.box(X, y1 - 2, 2, 1, "#ffd65c"); }); for (i = 0; i < h / 2 - 7; i += 6) [-1, 1].forEach(function(s){ var Y = y0 + (h >> 1) - 1 + s * i; A.box(x + 1, Y, 1, 2, "#ffd65c"); A.box(x + w - 2, Y, 1, 2, "#ffd65c"); });
    for (var Y = y0 + 12, r = 0; Y < y1 - 8; Y += 12, r++) for (var X = r % 2 ? 9 : 0; X < w / 2 - 10; X += 18){ diamond(x + (w >> 1) + X, Y, r % 2 ? "#a83e3a" : "#96363e"); if (X) diamond(x + (w >> 1) - X, Y, r % 2 ? "#a83e3a" : "#96363e"); } }
  /* a card, face down */
  function backs(x, y, i){ A.box(x + 2, y + 2, 26, 34, "rgba(43,20,16,.45)"); A.ob(x, y, 24, 32, "#fffaec"); A.box(x + 2, y + 2, 20, 28, ["#3a7f8c", "#e2703a", "#8a5a9e"][i]); A.box(x + 3, y + 3, 18, 26, ["#5aa5ae", "#f59a62", "#b588c8"][i]); for (var Y = 0; Y < 5; Y++) for (var X = 0; X < 3 + Y % 2; X++) A.box(x + 5 + X * 6 - Y % 2 * 3, y + 4 + Y * 6, 2, 2, "#fff6e0"); A.disc(x + 12, y + 16, 6, 6, K); A.disc(x + 12, y + 16, 5, 5, "#fffaec"); H.P.heart(x + 10, y + 15, "#e0503a"); }
  function table(y0, y1){ var cx = Math.round(S.W / 2), h = y1 - y0; if (h < 48) return; [-1, 0, 1].forEach(function(i){ backs(cx - 12 + i * 42, y0 + Math.max(7, Math.round((h - 34) * .3)) + (i ? 0 : 3), i + 1); }); }
  function diamond(x, y, c){ for (var i = -3; i < 4; i++) A.box(x - 3 + Math.abs(i), y + i, 7 - 2 * Math.abs(i), 1, c); A.box(x, y, 1, 1, "#e8b84a"); }
  /* in front of Ember: the hem of the roof, the lamp, the bell and the counter */
  function front(ry){ var w = ww(), x0 = Math.round(S.W / 2) - Math.round(w / 2), C = ry + OH, x, i, n = Math.round((w + 4) / 11), hw = (w + 4) / n; for (i = 0; i < n; i++){ x = Math.round(x0 - 2 + i * hw); var q = Math.round(x0 - 2 + (i + 1) * hw) - x, c = i % 2 ? ["#fff6e0", "#e2d2b0"] : [CL[0], CL[1]]; A.box(x - 1, ry - 2, q + 2, 7, K); A.box(x, ry - 2, q, 6, c[0]); A.box(x + 1, ry + 5, q - 2, 2, K); A.box(x + 1, ry + 4, q - 2, 2, c[0]); A.box(x + 1, ry + 5, q - 2, 1, c[1]); } A.box(x0 - 3, ry - 3, w + 6, 1, K); A.box(x0 - 2, ry - 2, w + 4, 1, "rgba(255,255,255,.4)");
    A.ob(x0 - 3, C, w + 6, 5, "#c08a5c"); A.box(x0 - 3, C, w + 6, 2, "#e6b984"); A.box(x0 - 3, C + 4, w + 6, 1, "#94623e"); for (x = x0 + 14; x < x0 + w; x += 31) A.box(x, C + 2, 7, 1, "#a87650"); }
  function lamp(x, y){ var s = S.rm ? 0 : Math.round(Math.sin(S.t * 1.4) * .8); A.box(x, y, 1, 3, K); A.lamp(x + s, y + 10); }
  function post(x, y){ H.CP.shadow(x, y, 6, 2); A.ob(x - 1, y - 27, 3, 27, "#8c5c3e"); A.box(x - 1, y - 27, 1, 27, "#b07a50"); arm(x, y - 24, 1, "#e6b984"); arm(x, y - 15, -1, "#fff1c7"); }
  function stool(x, y){ x = Math.round(x); H.CP.shadow(x, y, 11, 2); A.ob(x - 9, y - 7, 18, 7, "#a87650"); A.box(x - 9, y - 7, 18, 2, "#dcae7c"); A.box(x - 9, y - 3, 18, 1, "#7a4a2e"); A.box(x - 6, y - 5, 1, 5, "#7a4a2e"); A.box(x + 5, y - 5, 1, 5, "#7a4a2e"); }
  function arm(x, y, d, c){ var X = d > 0 ? x - 5 : x - 10; A.ob(X, y, 16, 6, c); A.box(d > 0 ? X + 16 : X - 2, y + 1, 2, 4, K); A.box(d > 0 ? X + 16 : X - 1, y + 2, 1, 2, c); A.box(X + 3, y + 2, 9, 1, "#8c5c3e"); }
  /* a little card for every question that is solved */
  function pile(x, y){ for (var i = 0; i < total; i++){ var X = x + i * 9, on = i < won; if (on){ A.ob(X, y - 10, 6, 9, "#d3edbb"); A.box(X + 1, y - 5, 1, 2, "#3f8a36"); A.box(X + 2, y - 4, 1, 2, "#3f8a36"); A.box(X + 3, y - 6, 1, 3, "#3f8a36"); A.box(X + 4, y - 7, 1, 2, "#3f8a36"); } else { A.box(X - 1, y - 11, 8, 11, "rgba(59,36,25,.55)"); A.box(X, y - 10, 6, 9, "#d8bd8c"); A.box(X + 2, y - 7, 2, 3, "#c4a46e"); } } }

  G.step = function(dt){ if (V.ry == null) return; if (S.over && ph !== "end"){ ph = "end"; S.clearUI(); cards = []; sign = null; home(); S.burst(S.W / 2, V.to + OH + 30, ["#ffd65c", "#f6968c", "#8fc4e8", "#86c072"], 26); }
    if (ph === "end" || ph === "hello"){ if (Math.abs(low() - V.fl) > .1) home(); } else if (sign && ph !== "deal" && Math.abs(S.cover() - cover) > .1) place(true);
    var k = S.rm ? 1 : 1 - Math.exp(-dt * 11); V.ry += (V.to - V.ry) * k; if (Math.abs(V.to - V.ry) < .4) V.ry = V.to; V.ff += (V.fl - V.ff) * k; if (Math.abs(V.fl - V.ff) < .4) V.ff = V.fl; };
  function ease(k){ return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function move(c){ var m = c.m, k, f = 1; if (m){ k = clamp((S.t - m.t) / m.d, 0, 1); var e = ease(k); c.x = m.x0 + (m.x1 - m.x0) * e; c.y = m.y0 + (m.y1 - m.y0) * e - Math.sin(k * Math.PI) * m.arc; c.s = m.s0 + (m.s1 - m.s0) * e; if (k >= 1){ c.m = null; if (c.gone) c.l.el.style.visibility = "hidden"; } }
    if (c.fl != null && !S.rm) f = Math.abs(Math.cos(clamp((S.t - c.fl) / .32, 0, 1) * Math.PI)); var hg = c.hug && !S.rm ? clamp((S.t - c.hug) / .3, 0, 1) : 1, el = c.l.el; c.l.at(c.x, c.y + (hg < 1 ? Math.sin(hg * Math.PI) * 3 : 0)); if (c.s !== 1 || f !== 1) el.style.transform += " scale(" + (c.s * Math.max(.04, f)).toFixed(3) + "," + c.s.toFixed(3) + ")"; /* the robot tester measures a card only when it has landed: two cards may pass each other in a trade */ k = c.s < 1 || !!c.m; if (!c.gone && c.fly !== k){ c.fly = k; el.toggleAttribute("data-free", c.fly); } el.style.opacity = c.s < .3 && c.s !== 1 ? clamp((c.s - .15) * 8, 0, 1) : ""; }
  G.draw = function(g){ if (V.ry == null){ home(); snap(); } var W = S.W, cx = Math.round(W / 2), ry = Math.round(V.ry), C = ry + OH, fl = Math.round(V.ff), i, R = UP + 40, hello = ph === "hello", end = ph === "end";
    g.drawImage(A.still(S, "fox" + V.bh, land, W, S.H + UP + 80), 0, ry - R); A.use(g); H.flies(S, 6, C + V.bh, S.H - 8);
    var x0 = cx - Math.round(ww() / 2), deal = ph === "swap" || ph === "offer", up = (deal || ph === "show") && jump, fx = up ? FX() : cx, k = up ? S.rm ? 1 : clamp((S.t - jump.t) / .3, 0, 1) : 0, mood = B.mood(); if (jump && jump.x == null) jump.x = V.ex || cx;
    lamp(x0 + ww() - 52, ry + 5);
    /* Ember: behind the counter, or on it when she has an offer. She walks a little while she waits */
    if (!up && !end){ var wx = S.rm || deal ? 0 : Math.sin(S.t * .7) * 9; V.ex = cx + Math.round(wx); g.save(); g.beginPath(); g.rect(0, ry, W, OH); g.clip(); S.critter("fox", mood, V.ex, C + 5, {shadow: false, fx: false}); g.restore(); A.use(g); }
    front(ry);
    if (up){ if (k >= 1) A.box(fx - 13, C, 26, 1, "rgba(59,36,25,.25)"); S.critter("fox", mood, Math.round(jump.x + (fx - jump.x) * ease(k)), C + 1, {shadow: false, fx: false, dy: 0}); A.use(g); }
    var ly = Math.max(C + 8, Math.min(C + V.bh + 20, fl - 60)), ry1 = fl - 12; if (!hello && !end) rug(ly, ry1); else { rug(C + V.bh + 20, fl - 12); if (hello) table(C + V.bh + 20, fl - 12); }
    if (sign){ sign.el.style.visibility = ph === "show" && !V.sign ? "hidden" : ""; var sy = ry - sign.ah() / 2 - 3.5; sign.at(cx, sy); if (!(ph === "show" && !V.sign)) [-1, 1].forEach(function(s){ var X = cx + s * Math.round(sign.aw() / 2 - 12); A.ob(X - 1, sy + 4, 3, ry - sy - 6, "#8c5c3e"); }); }
    var foot = fl - 3, perch = V.perch && !hello && !end; if (!deal && !perch){ if (!end) post(18, foot - 1); if (total && !hello && !end) pile(W - 7 - total * 9, foot - 1); else A.crate(W - 28, foot - 11, "#e0503a"); }
    /* the chick: on its little box in the middle, or on the counter when there is no room on the ground. A new place is one hop away */
    var mx = cx - (deal ? V.side || 0 : 0); if (!hello && !end && !perch) stool(mx, foot);
    var tx = end ? cx - 22 : perch ? cx + Math.min(48, (ww() >> 1) - 20) : mx, ty = hello || end ? fl - 16 : perch ? C + 1 : foot - 7, key = perch ? 1 : end ? 2 : hello ? 0 : 3, dy = 0; if (me.key !== key){ me.hop = me.key == null || S.rm ? null : {x: me.x, y: me.y, t: S.t}; me.key = key; } me.x = tx; me.y = ty;
    if (me.hop){ k = (S.t - me.hop.t) / .34; if (k >= 1) me.hop = null; else { tx = me.hop.x + (tx - me.hop.x) * k; ty = me.hop.y + (ty - me.hop.y) * k; dy = Math.round(Math.sin(k * Math.PI) * 15); } }
    if (deal && held) H.P.chick({rm: true, t: .2}, "cheer", tx, ty, {dy: dy}); else S.chick(end ? "cheer" : ph === "show" ? V.sad > S.t ? "sad" : held.k === "ok" ? "cheer" : "rest" : "rest", tx, ty, {dy: dy}); A.use(g); if (end){ S.critter("fox", "happy", cx + 18, fl - 16); A.use(g); }
    cards.forEach(function(c){ if (c.gone && !c.m) return; move(c); if (c.s > .9 && !c.gone){ var w = c.l.aw(), h = c.l.ah(); A.box(c.x - w / 2 - 1, c.y + h / 2 + 1, w + 4, 3, "rgba(43,20,16,.45)"); A.box(c.x + w / 2 + 1, c.y - h / 2 + 3, 3, h, "rgba(43,20,16,.45)"); } }); };
  G.lay = lay;
  function rightCard(){ return cards.filter(function(c){ return c.o.ok; })[0]; }
  G.next = function(){ if (S.busy) return null; if (ph === "pick") return rightCard().l.el; if (ph === "offer") return bT && off.o.ok ? bT.el : bK.el; return null; };
  G.wrong = function(){ if (S.busy) return null; if (ph === "pick") return cards.filter(function(c){ return !c.o.ok; })[0].l.el; if (ph === "offer") return bT && held.o.ok ? bT.el : bK.el; return null; };
  G.peek = function(){ return {ph: ph, Q: Q, held: held, off: off, cards: cards, used: used, V: V, Q0: past}; };
  return G; }});
root.AdvBoss.DEF.fox.quest = quest; root.AdvBoss.DEF.fox.TRICKS = TRICKS;
})(window);
