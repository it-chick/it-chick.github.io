/* Which exercise becomes which game (Dec 2026). Small on purpose: every lesson page loads it, the games themselves come only when somebody plays.
   AdvPick.choose(lesson) -> {kind, ex} or null; .fits(exercise); .sad(anything) = about something painful; .step({kind, ex}, track) = one step for Adventure.play. */
(function(root){
"use strict";
function len(t){ t = String(t).replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[*`]/g, ""); return t.length + (t.match(/[\u3040-\u30ff\u4e00-\u9fff]/g) || []).length * .8; }
function spotLines(ex){ var L = []; ex.parts.forEach(function(p){ if (typeof p === "string"){ if (/[A-Za-z0-9\u3040-\u30ff\u4e00-\u9fff]/.test(p)) L.push({t: p.replace(/^[\s.,;:。、]+|[\s,;:、]+$/g, ""), plain: true}); } else L.push({t: p.t, flag: !!p.flag, why: p.why}); }); return L; }
function canNum(ex){ return ex.type === "number" && !ex.fig && !ex.say && !ex.score && /^-?\d{1,6}(\.\d{1,3})?$/.test(String(ex.answer)) && String(ex.answer).length <= 7; }
function canGate(ex){ return ex.type === "type" && !ex.say && !ex.hear && typeof ex.answer === "string" && /^[\u3041-\u3096ー]{2,6}$/.test(ex.answer); }
/* ---------- which exercise of a lesson becomes the round ----------
   Adventure.choose(lesson) -> {kind, ex} or null. Never for quiet lessons, and never for an exercise about something painful: no cute chicks beside a massacre.
   The kinds take turns from lesson to lesson, so neighbors differ; long texts go where they fit. */
var SAD = /\b(genocid|massacr|holocaust|atrocit|slave|enslav|lynch|rape|raping|sexual(ly)? (violen|abus|assault)|tortur|murder|kill(ed|ing|s)?\b|execut(ed|ions?)\b|suicid|self-harm|famine|starv|ethnic cleansing|war crime|concentration camp|internment|terroris|bombing|atomic bomb|hiroshima|nagasaki|apartheid|riots?\b|pogrom|deport|refugee|casualt|died|deaths?\b|dead bod|corpse|abus(e|ed|ive)\b|traffick|genital|miscarr|cancer|funeral|grie(f|ving)|bereave|residential school|forced (labor|removal|migration)|colonial violence|civil war|coup\b|shot dead|shooting|stabb|landmine|nuclear (attack|strike)|persecut)/i;
function flat(o){ var t = ""; (function w(v){ if (typeof v === "string") t += " " + v; else if (Array.isArray(v)) v.forEach(w); else if (v && typeof v === "object") for (var k in v) if (k !== "id" && k !== "type") w(v[k]); })(o); return t; }
function sad(o){ return SAD.test(flat(o)); }
function sum(a){ return a.reduce(function(x, y){ return x + y; }, 0); }
/* Room on this screen, in px. A word board: 20 px a line, 14 px around it; about .125 letters fit in a px of width (long words waste some). */
function room(x){ var w = Math.min(root.innerWidth || 390, 520), h = root.innerHeight || 780; return {w: w, h: h - 64 - 96 - 21 * Math.max(0, lines(x.q || "", (w - (w < 375 || h < 641 ? 40 : 130)) / 8.4) - 1)}; }
function lines(t, w){ return Math.max(1, Math.ceil(len(t) / w)); }
function tall(t, px){ return 20 * lines(t, (px - 18) * .108) + 14; }
/* how full the screen gets: under .8 = 1 fits well, under 1 = 2 tight but fine, over = 9 not here */
function full(k){ return k > 1 ? 9 : k > .8 ? 2 : 1; }
var FIT = {
  chicks: function(x){ if (x.type !== "sort" || x.buckets.length > 4 || x.items.length < 4) return 9; var R = room(x), cols = 2, rows = Math.ceil(x.buckets.length / 2), b = Math.max.apply(null, x.buckets.map(function(t){ return tall(t, R.w * .48); })), left = R.h - rows * (Math.max(100, b + 48)) - 60, one = Math.max.apply(null, x.items.map(function(i){ return tall(i.t, R.w * .94); })) + 48, two = Math.max.apply(null, x.items.map(function(i){ return tall(i.t, R.w * .45); })) + 44; return b > 80 || Math.min(one, two) > left ? 9 : one > 4 * 20 + 62 ? 9 : two > left || b > 60 ? 2 : 1; },
  cave: function(x){ if (x.type !== "match" || x.pairs.length > 5) return 9; var R = room(x), a = [].concat.apply([], x.pairs.map(function(p){ return [tall(p[0], R.w * .47), tall(p[1], R.w * .47)]; })).sort(function(p, q){ return q - p; }); return full((sum(a.slice(0, x.pairs.length)) + 6 * x.pairs.length) / (R.h - 40)); },
  bridge: function(x){ if (x.type !== "order" || x.items.length > 6) return 9; var R = room(x), one = Math.max.apply(null, x.items.map(function(i){ return tall(i.t, R.w - 48); })), short = Math.max.apply(null, x.items.map(function(i){ return len(i.t); })) * 9 < R.w * .4; return full((Math.ceil(x.items.length / (short ? 2 : 1)) * (one + 14) + 72) / R.h); },
  paws: function(x){ if (x.type !== "spot" || x.mono) return 9; var R = room(x), L = spotLines(x), f = L.filter(function(q){ return q.flag; }).length, n = sum(L.map(function(q){ return tall(q.t, R.w - 48) + 18; })); return !f || L.length > 12 || L.length < 3 || L.filter(function(q){ return q.plain; }).length > 2 || n > R.h * 1.5 ? 9 : n > R.h ? 2 : 1; },
  gate: function(x){ var l = len(x.q || ""), s = (root.innerHeight || 780) < 641; if (s && (canGate(x) ? l > 135 : String(x.q).split("\n").length > 4)) return 9; /* a tiny phone: a long sentence or a program would cover the keys */ return canGate(x) ? 1 : canNum(x) ? l > (s ? 170 : 260) ? 9 : l > 150 ? 2 : 1 : 9; }
};
/* Not for games, in lessons or anywhere: exercises that need something the game does not show (a notice, a table, the story of the lesson), or whose order a careful reader cannot know.
   Every exercise was read, and the number and order ones were solved blind, on 24 Dec 2026. The list with reasons: dev/arcade/not_for_games.tsv; put in here by tools/build_not_for_games.js. "e3u8:5.2" = e3u8-l5-x2 */
var NOT = "a1u1:1.6,2.8,5.6,10.1,10.5 a1u2:1.8,2.8,3.7,4.5,10.8,11.1,11.4 a1u3:3.7,4.2,9.2,11.1,12.1,12.2 a1u4:1.3,9.5,9.7 a1u5:7.6,8.4,10.1 a1u6:1.3,2.4,4.8,8.3,9.7,11.1,11.3,11.7 a1u7:11.1,11.6 a1u8:1.3,1.7,7.6,7.8 a1u9:4.4,4.6,7.8,9.5,9.8,11.1 a1u10:1.5,2.6,6.4,11.7 a1u11:1.1,1.7,2.7,6.6,11.1 a1u12:1.1,2.3,4.7,7.5,9.1,10.3,10.6,11.1 a1u13:1.3,1.6,2.3,8.2,9.8,10.8,11.5 a1u14:1.6,3.3,4.1,4.8,6.1 d1u1:3.4,7.1,10.1,10.3 d1u3:11.5,13.1,13.5 d1u4:4.4,5.6,10.6 d1u5:7.8,9.7,10.1,10.5,10.7,10.8 d1u6:3.7 d1u7:5.4,11.1,12.2,12.4 d1u9:1.1,6.1,8.4,10.1 d1u10:10.1,10.4,10.6,10.7,12.7 d1u11:8.5,10.3,11.5 d1u12:11.1 d1u13:1.5,2.7,3.4 d1u14:5.4,7.1,12.1 d1u15:2.3,3.1,5.1,5.4,10.2,11.5,12.5 e1u1:1.6,5.2 e1u2:1.4 e1u5:1.5 e1u6:5.3 e1u7:4.7 e1u8:1.3 e2u1:3.1,3.11,4.1 e2u3:1.5 e2u4:6.1 e2u5:1.5,3.5,5.5,10.3,12.1 e2u6:1.5,12.4 e2u8:2.4,2.5,4.4,4.5,5.3,6.3,8.4,11.4,12.5 e2u9:4.2,5.4,6.2,10.2,11.5 e2u10:1.1,3.5,4.2,5.4,6.1,7.1,11.4,12.1,12.3,12.5,13.4 e2u11:3.1,4.3,13.2 e2u12:5.5,8.4,14.4 e2u13:1.4,1.5,8.1,10.5,11.3 e2u14:1.5,3.2,6.1,11.4 e2u15:11.5 e2u16:4.6,7.6,8.2,9.6,10.5,12.5 e2u17:2.4,8.1,8.5,11.2 e2u18:7.5,9.5 e2u19:2.3,3.4,6.5,9.5 e2u20:4.4,6.5,7.2,8.5,9.4,10.4 e2u22:4.3,10.2 e2u23:5.1 e3u1:1.7 e3u2:4.10 e3u3:4.4 e3u4:4.3,5.1,5.5 e3u5:7.10,10.14,12.9 e3u8:3.6,5.2 e3u9:1.2,2.2 e3u10:2.2,7.12 e3u12:2.2,2.6,6.6 e4u5:5.5 e4u7:3.7,4.7 e4u8:5.4 e4u12:2.7 e4u13:1.2,1.3,5.4 e4u14:1.1,3.3,4.6 e4u15:3.6,5.6 e4u19:2.5 e4u20:1.11,2.5,2.11,4.5,4.6,5.10 e4u21:1.6 e4u27:5.1 e5u1:2.4 e5u2:3.5,5.6,5.9 e5u5:2.7,5.6 e5u6:2.6,3.4,3.6,5.6 e5u7:1.5 e5u8:4.3,5.6 e5u9:1.7,3.1,3.7 e5u12:1.6,5.5 e6u3:1.5,2.7,5.4 e6u4:1.5,2.2,2.5,3.5,4.2,4.5,5.5,5.6 e6u5:1.5,2.5,3.5,4.5 e6u6:1.5,2.5,3.5,4.5,5.4,5.5,5.6 e6u7:1.5,2.6,3.2,3.5,4.2,4.5,5.5,5.6 e6u8:1.5,2.4,2.5,3.5,4.5,5.5 e6u9:1.5,2.3,2.5,3.2,3.3,3.4,4.3,5.2,5.5 e6u10:1.3,1.5,2.2,2.5,3.5,5.3,5.6 h1u1:1.4,4.2,4.5,5.1,5.2,5.4 h1u3:1.2,3.3 h1u4:1.6,6.1,6.2 h1u5:6.1 h1u6:2.1,6.4 h1u7:3.6,7.4 h1u8:3.3,5.4,7.5 h1u11:5.5,6.4 h1u12:6.5,6.6 h1u13:1.6,2.5,3.3 h1u14:1.4,4.6,6.5 h1u15:1.1,1.5,2.1,2.2,2.4,3.2,3.5,5.1,5.4 m1u1:2.1,2.6,2.7,5.5 m1u2:2.7 m1u3:7.4,7.7 m1u5:5.4 m1u6:1.6,2.7,3.4 m1u7:3.2,3.6,3.7,4.6,5.6 s1u1:4.2,5.6,6.2,2.2,6.4 s1u2:3.3,5.2 s1u3:4.5,5.2,6.1,6.3,6.4 s1u4:2.6,7.2 s1u5:2.3 s1u6:4.3,1.1 s1u7:4.7,7.3,7.4,7.6 s1u8:2.5,3.1,4.2,4.3,5.7 t1u2:3.5,3.6 t1u3:2.5,4.6,5.5 t1u4:3.9 t1u5:2.1,5.4 t1u6:3.2 t1u7:3.1 t1u9:2.5 t1u10:4.6 t1u11:8.2 t1u12:8.1 t2u1:2.12 t2u2:3.3 t2u3:8.2 t2u5:5.6 t2u7:10.2 t2u8:2.4,2.9,3.2,4.3,4.5,4.7,4.9,5.3,6.1,7.1,8.2 t2u9:2.8,3.1,3.2,5.6,11.1,11.2 t2u10:4.4 t2u11:3.10,4.9,7.1 t2u12:7.4 t2u13:1.1,1.4,4.1 t3u3:1.6,9.3 t3u4:7.3 t3u5:1.1,3.9 t3u6:4.5 t3u7:1.2,1.8,3.6,7.1 t3u9:2.9,3.7,6.1 t3u11:4.2,5.2,5.4,7.2,12.9 t4u2:4.4,5.3 t4u3:2.4,4.6,6.2,6.3,6.5,6.7 t4u4:4.2 t4u5:3.3 t4u8:3.4 t4u9:5.3 t5u1:1.2,4.1,5.4 t5u2:3.2,3.3,6.4 t5u3:3.2,5.2 t5u4:1.5,2.6,4.6,7.2,7.3,7.7 t5u5:2.6,3.4,4.4,6.5,7.6 t5u6:3.4 t5u7:2.2,3.3 t6u1:3.4,5.1,6.4,7.3,7.4 t6u2:1.1,1.5,3.1,5.2,7.1,8.4 t6u3:1.1,2.1,4.4,8.5 t6u4:6.4,9.6 t6u5:2.6,4.2,9.3,9.4 t6u6:4.6,6.3 t6u7:3.5,4.3 t6u8:1.5,2.3,2.6,3.5,3.6,4.2,4.4 t7u1:3.2 t7u2:1.4,6.4,6.6 t7u3:5.1,5.4,6.6,7.2,7.5 t7u6:1.6,7.3 t7u8:5.6,7.1,7.6,8.6 t7u9:2.6,5.6 w1u2:1.3 w1u3:3.8 w1u5:1.3,2.3 w1u6:1.1 w1u7:1.5 w1u8:1.8,3.5,4.6 w1u9:1.2,4.2,5.2 w1u10:2.4,3.8,5.1 w1u11:3.3 w1u12:2.3 w1u14:4.5,5.1 w1u15:1.8,2.2,2.4,2.8,3.9,6.2,6.7 e2u26:8.5 b1u1:4.2,4.4,5.5 b1u2:1.2,2.4,3.5,5.4 b1u3:3.6,4.6 b1u4:1.6,3.3,4.5,6.1,6.6,5.4 b1u5:6.1,5.1 c1u2:5.7 c1u4:6.4 c1u5:2.3,4.3,5.6 c1u6:2.2,7.1 c1u7:6.4 e2u27:1.5,7.3 e4u29:1.4,5.2,7.1 e4u30:7.4 t8u1:3.3 t8u2:3.1 t8u3:3.6 t8u4:4.2", OUT = null;
function kept(id){ if (!OUT){ OUT = {}; NOT.split(" ").forEach(function(u){ var p = u.split(":"); (p[1] || "").split(",").forEach(function(q){ OUT[p[0] + "-l" + q.replace(".", "-x")] = 1; }); }); } return !!OUT[id]; }
/* every game that can play this exercise */
function ok(x){ return !(kept(x.id) || x.fig || x.listen || x.score || x.hear || x.say || sad(x)); }   /* may a boss ask this? */
function all(x){ var out = []; if (kept(x.id) || x.fig || x.listen || x.score || x.hear || x.say) return out; for (var k in FIT){ var v = FIT[k](x); if (v < 9) out.push({kind: k, ex: x, fit: v}); } return out; }
function fits(x, kind){ return all(x).filter(function(q){ return !kind || q.kind === kind; })[0] || null; }
/* a whole lesson about something painful: its title says so, or a third of its exercises do */
var SADT = /\b(wars?|violence|violent|holocaust|slavery|atrocit\w*|refugees?|asylum|armed conflict|conflict numbers|abuse|grief|loss|catastrophe|isn’t safe|protection)\b/i;
function sadLesson(l){ var T = (l.try || []).filter(function(x){ return x.type !== "explain"; }), n = T.filter(sad).length; return !!l.quiet || SAD.test(l.title || "") || SADT.test(l.title || "") || n > 1 && n >= T.length / 3; }
/* The lessons of a unit choose one after the other, so that the games take turns: the game this unit has seen least (a tight fit counts as 1.5 more, the game of the lesson before as 1 more), then the best fit, then the one seen longest ago. */
var ORD = ["chicks", "train", "cave", "scale", "swing", "bridge", "post", "paws", "gate"];
function choose(l, list){ if (!l || sadLesson(l)) return null; var U = root.ICA && root.ICA.unitById && root.ICA.unitById[l.unit], L = list || (U && U.lessons) || [l], n = {}, last = {}, off = +String(l.unit || "").split("u")[1] || 0, i, c = null; if (L.indexOf(l) < 0) L = [l];
  function turn(k){ return (ORD.indexOf(k) - off * 2 + 90) % ORD.length; }
  for (i = 0; i < L.length; i++){ c = sadLesson(L[i]) ? null : [].concat.apply([], (L[i].try || []).map(all)).filter(function(q){ return !sad(q.ex); }).sort(function(a, b){ return ((n[a.kind] || 0) + (a.fit - 1) * 1.5 + (last[a.kind] === i ? 1 : 0) - (n[b.kind] || 0) - (b.fit - 1) * 1.5 - (last[b.kind] === i ? 1 : 0)) || (a.fit - b.fit) || ((last[a.kind] || 0) - (last[b.kind] || 0)) || (turn(a.kind) - turn(b.kind)); })[0] || null; if (L[i] === l) return c; if (c){ n[c.kind] = (n[c.kind] || 0) + 1; last[c.kind] = i + 1; } }
  return c; }
/* the games for one lesson on the game system: at most two, of different kinds. The second one is the game that this unit has met least so far (both games count, the lesson before counts more), so that no game comes back all the time; then questions that are not solved yet (done = {exercise id: ...}) */
function rounds(l, done){ var U = root.ICA && root.ICA.unitById && root.ICA.unitById[l.unit], L = U && U.lessons && U.lessons.indexOf(l) >= 0 ? U.lessons : [l], n = {}, prev = {}, off = +String(l.unit || "").split("u")[1] || 0, i, a, b;
  function second(m, a, d){ var C = [].concat.apply([], (m.try || []).map(all)).filter(function(q){ return !sad(q.ex) && q.ex.id !== a.ex.id && q.kind !== a.kind; }); function w(q){ return (n[q.kind] || 0) + (q.fit - 1) * 1.5 + (prev[q.kind] ? 1 : 0); } function o(k){ return (ORD.indexOf(k) + off * 4) % ORD.length; }
    C.sort(function(p, q){ return w(p) - w(q) || o(p.kind) - o(q.kind); }); if (!C.length) return null; var k = C[0].kind; return C.filter(function(q){ return q.kind === k; }).sort(function(p, q){ return (d[p.ex.id] ? 1 : 0) - (d[q.ex.id] ? 1 : 0) || p.fit - q.fit; })[0]; }
  for (i = 0; i < L.length; i++){ a = choose(L[i]); b = a && second(L[i], a, L[i] === l && done || {}); if (L[i] === l) return a ? b ? [a, b] : [a] : []; prev = {}; [a, b].forEach(function(q){ if (q){ n[q.kind] = (n[q.kind] || 0) + 1; prev[q.kind] = 1; } }); }
  return []; }
function stepOf(c, track){ return c.kind === "gate" ? {kind: "gate", exs: [c.ex], who: guard(track, c.ex.id)} : {kind: c.kind, ex: c.ex}; }
/* the boss of the course guards the gate; not in the Night Market (e3u3), where Poko is still hiding */
function guard(track, id){ var B = root.LessonScenes && root.LessonScenes.BOSS; return /^e3u3-/.test(id || "") ? "shiba" : B && B[track] || "shiba"; }
function themeOf(track){ return track === "e3" ? "market" : "farm"; }
root.AdvPick = {len: len, spotLines: spotLines, canNum: canNum, canGate: canGate, FIT: FIT, sum: sum, room: room, lines: lines, tall: tall, full: full, ok: ok, all: all, fits: fits, sad: sad, sadLesson: sadLesson, choose: choose, rounds: rounds, step: stepOf, themeOf: themeOf, guard: guard};
/* ---------- the games in files of their own (shared/games): which exercises suit them ---------- */
/* which exercises suit Swing gate: sort with exactly two buckets, and texts that leave room for the lane */
(function(r){ var P = r.AdvPick; P.FIT["swing"] = function(x){
  if (x.type !== "sort" || x.buckets.length !== 2 || x.items.length < 4) return 9;
  var R = P.room(x), b = Math.max.apply(null, x.buckets.map(function(t){ return P.tall(t, R.w * .46); })), one = Math.max.apply(null, x.items.map(function(i){ return P.tall(i.t, R.w * .94); })), z = (r.innerWidth || 390) < 560 ? 2 : 3;
  return b > 100 || one > 114 ? 9 : P.full((b + one + 80 * z) / R.h);
}; })(root);
/* Does this match exercise fit Parcel post? One side on house signs (narrow), the other on the parcel at the top (wide); between them a house and the chick must stay in view. */
(function(root){
"use strict";
var P = root.AdvPick;
P.FIT.post = function(x){ if (x.type !== "match" || x.pairs.length < 3 || x.pairs.length > 6) return 9;
  function most(f){ return Math.max(f(0), f(1)); } function side(k, f){ return Math.max.apply(null, x.pairs.map(function(p){ return f(p[k]); })); }
  var a = side(0, P.len), b = side(1, P.len), s = b < a ? 1 : 0, z = (root.innerWidth || 390) < 560 || (root.innerHeight || 780) < 820 ? 2 : 3, R = P.room(x), W = Math.min(root.innerWidth || 390, 600) / z, w = Math.min(W - 40, z === 3 ? 98 : 112) * z;
  var sign = side(s, function(t){ return P.tall(t, w); }), box = side(1 - s, function(t){ return P.tall(t, Math.min(W - 10, 190) * z - 40); });
  /* one very long word does not break (Japanese does) */
  var word = side(s, function(t){ return Math.max.apply(null, String(t).replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").split(/[\s\/-]+/).map(function(q){ return /[\u3040-\u30ff\u4e00-\u9fff]/.test(q) ? 1 : P.len(q); })); });
  if (sign > 14 + 20 * 4 || word * 9 > w - 18) return 9;
  return P.full((box + sign + 74 * z) / R.h); };
})(root);
/* Farm train: the engine, then every wagon with its text, one under the other. On a small phone the instruction is one line shorter than in the other games */
(function(r){ var P = r.AdvPick; P.FIT.train = function(x){ if (x.type !== "order" || x.items.length < 3 || x.items.length > 7) return 9; var R = P.room(x), z = 2, t = x.items.map(function(i){ return Math.max(44, P.tall(i.t, Math.min(R.w - 52, 460)) + (/\]\{/.test(i.t) ? 10 : 0)); }); return P.full((52 * z + P.sum(t) + 5 * z * t.length) / (R.h + ((r.innerHeight || 780) < 641 ? 26 : 0))); }; })(root);
/* Apple scale: whole numbers from 1 to 999. The scale needs about 310 px of height (room() counts a little too many lines, so 258 there); not for dates, hours, places in a row or temperatures: that is no amount of apples */
(function(root){
"use strict";
var P = root.AdvPick, NOT = /^(st|nd|rd|th)\b|^\(|°|^(January|February|March|April|May|June|July|August|September|October|November|December)$/, ASK = /\b(which|what) (year|century|hour|day|date|month|line|page|row|step|week|sentence|line number|position|place|port|port number|temperature|key|channel)\b/i;
P.FIT.scale = function(x){ var a = +x.answer, u = String(x.unit || ""); if (!P.canNum(x) || a % 1 || a < 1 || a > 999 || NOT.test(u) || P.len(u) > 30 || ASK.test(x.q)) return 9; var R = P.room(x), br = (String(x.q).match(/\n/g) || []).length; return P.full((P.len(u) > 20 ? 274 : 258) / (R.h - 21 * br)); };
})(root);
if (typeof module !== "undefined" && module.exports) module.exports = root.AdvPick;
})(typeof window !== "undefined" ? window : this);
