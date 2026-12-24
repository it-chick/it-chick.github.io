/* The boss rounds (Dec 2026, owner's idea): at the end of a unit's map the boss of the course waits in front of the house. Three rounds with questions from the WHOLE unit, three eggs, no clock.
   This file is the referee and the question picker. Every boss has a file of its own, shared/games/boss-<who>.js:
     AdvBoss.add("hen", {title: "The wandering nests", types: ["sort", "match"], fit: function(x){ 1 fits well | 2 tight | 9 not here }, good: function(X){ optional: is this set of three all right? },
       land: {h: 64, draw: function(A, CP, cx, y){ the boss's place at the end of the map, small, the same place as in the round; feet at y, at most 52 to each side of cx, h = the space it needs above }},
       lines: {hello, go, next: [after round 1, after round 2], lose, later, bye}, make: function(S, B, H){ ... return G; }});
   B = the referee: B.who, B.round (0, 1, 2), B.total, B.eggs, B.phase ("hello" | "play" | "between" | "lost" | "end"), B.mood(of the boss: "rest" | "happy" | "oops"),
     B.miss(why, extra) a mistake costs an egg, B.clear(html) the round is solved.
   G = {start(ex, round, again) builds one round, lay(), step(dt), draw(g), next()}. lay, step and draw also run before the first start (B.phase "hello"): then only the scene and the boss are there. */
(function(root){
"use strict";
var DEF = {}, P = root.AdvPick;

/* solved by a tester who had not studied (25 Dec 2026): a boss asks these only when there is nothing better */
var EASY = " t1u1-l1-x2 t1u1-l2-x7 t1u2-l10-x1 t1u10-l1-x1 t1u10-l11-x2 t1u10-l4-x3 t1u7-l5-x5 b1u1-l2-x2 b1u4-l2-x2 b1u5-l1-x3 b1u3-l6-x6 e2u11-l1-x3 e2u6-l1-x1 e2u18-l8-x1 e2u1-l3-x3 ";
/* ---------- how hard is a question? (only a guess: more things to keep apart is harder, a word that gives the answer away is easier) ---------- */
function words(t){ return String(t).toLowerCase().replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[^a-z0-9\u00c0-\u024f]+/g, " ").split(" ").filter(function(w){ return w.length > 3 || /^\d+$/.test(w); }); }
function gives(a, b){ var B = words(b); return words(a).some(function(w){ return B.some(function(v){ return w === v || w.length > 4 && v.length > 4 && w.slice(0, 5) === v.slice(0, 5); }); }); }
function hard(x){ return size(x) - (EASY.indexOf(" " + x.id + " ") > -1 ? 24 : 0); }
function size(x){ var n = 0, L;
  if (x.type === "match"){ n = x.pairs.length * 4; L = x.pairs.filter(function(p){ return gives(p[0], p[1]); }).length; n -= L * 6; }
  else if (x.type === "sort"){ n = x.items.length * 2 + x.buckets.length * 3; L = x.items.filter(function(i){ return gives(i.t, x.buckets[i.b]); }).length; n -= L * 5; }
  else if (x.type === "order") n = x.items.length * 4;
  else if (x.type === "number") n = 12 + Math.min(4, (x.wrongs || []).length) * 3;
  else if (x.type === "spot"){ L = P.spotLines(x); n = L.length * 2 + (L.filter(function(q){ return q.flag; }).length > 1 ? 4 : 0); }
  return n; }

/* ---------- three questions from the whole unit ----------
   First what the player missed (in a lesson or on this map), then the harder ones; from different lessons; not the ones of the last time. The hardest comes last. */
function pool(u, who){ var d = DEF[who], out = []; (u.lessons || []).forEach(function(l){ if (P.sadLesson(l)) return; (l.try || []).forEach(function(x){ if (d.types.indexOf(x.type) < 0 || !P.ok(x)) return; var f = d.fit(x); if (f < 9) out.push({x: x, l: l.id, f: f}); }); }); return out; }
/* d.good(X): some tricks need a certain set of three (Duchess: a paper that surely belongs to somebody else). Then the picker tries again, up to 40 times. */
function pick(u, who, mem){ var d = DEF[who], X = pick1(u, who, mem), k; for (k = 0; X && d.good && k < 40 && !d.good(X); k++) X = pick1(u, who, mem, k); return X; }
function pick1(u, who, mem, wild){ var d = DEF[who], miss = mem && mem.miss || {}, old = mem && mem.asked || {}, L = pool(u, who), out = [];
  L.forEach(function(q){ var st = root.ICA && root.ICA.lessonState ? root.ICA.lessonState(q.l) : null, t = st && st.tries ? st.tries[q.x.id] : 0; q.s = (miss[q.x.id] ? 60 : 0) + (t > 1 ? 40 : 0) + hard(q.x) + (d.types[0] === q.x.type ? 14 : 0) - (q.f - 1) * 6 - (old[q.x.id] || 0) * 45 + Math.random() * (10 + 3 * (wild || 0)); });
  while (out.length < 3){ L.sort(function(a, b){ function w(q){ return q.s - (out.some(function(o){ return o.l === q.l; }) ? 50 : 0) - (out.some(function(o){ return o.x.type === q.x.type && q.x.type !== d.types[0]; }) ? 8 : 0); } return w(b) - w(a); }); var q = L.shift(); if (!q) return null; out.push(q); }
  return out.sort(function(a, b){ return hard(a.x) - hard(b.x); }).map(function(q){ return q.x; }); }
/* can this boss play in this unit? */
function can(u, who){ return !!DEF[who] && pool(u, who).length >= 3; }
function step(u, who, mem){ var X = pick(u, who, mem); if (!X) return null; if (mem){ mem.asked = mem.asked || {}; X.forEach(function(x){ mem.asked[x.id] = (mem.asked[x.id] || 0) + 1; }); } root.Adventure.TITLE["boss-" + who] = [DEF[who].title, "with " + root.Critters.name(who)]; return {kind: "boss-" + who, qs: X}; }

/* ---------- the referee ---------- */
function add(who, d){ DEF[who] = d; root.Adventure.add("boss-" + who, {title: [d.title, ""], make: function(S, st, H){
  var T = d.lines, X = st.qs, G, began = false, face = "rest", faceTo = 0, B = {who: who, round: 0, total: X.length, eggs: 3, phase: "hello", exs: X,
    mood: function(){ return S.over ? "happy" : S.t < faceTo ? face : B.phase === "lost" ? "happy" : "rest"; }, face: function(m, s){ face = m; faceTo = S.t + (s || 1.2); },
    /* a mistake. why = the explanation; extra = one more line, for example what happens next */
    miss: function(why, extra){ if (B.phase !== "play") return; B.eggs--; S.slip(X[B.round].id); H.snd.egg(); pips(); var t = H.md(why || "");
      if (B.eggs > 0){ S.say((t || "Not quite.") + (extra ? "<br>" + extra : ""), "oops", who); return true; }
      B.phase = "lost"; S.busy = true; B.face("happy", 3); S.say((t ? t + "<br>" : "") + "<b>" + T.lose + "</b>", "oops", who, "Try again", function(){ B.eggs = 3; begin(true); }); return false; },
    clear: function(html){ if (B.phase !== "play") return; S.busy = true; B.face("oops", 1.6); var t = html ? html + "<br>" : "";
      if (B.round < B.total - 1){ B.phase = "between"; H.snd.win(); S.say(t + "<b>" + T.next[Math.min(B.round, T.next.length - 1)] + "</b>", "yay", who, "Next round", function(){ B.round++; begin(false); }); }
      else { B.phase = "end"; S.res().asked = X.map(function(x){ return x.id; }); G.yay = t + "<b>You did it!<br>" + H.name(who) + " is your friend now.</b>"; S.after(.5, S.done); } }};
  function pips(){ S.pips(0, 0, '<span aria-hidden="true">' + new Array(B.eggs + 1).join("🥚") + '</span><span class="sr-only">' + B.eggs + (B.eggs === 1 ? " egg" : " eggs") + " left</span>&nbsp; " + (B.round + 1) + " / " + B.total); }
  function begin(again){ var D = S.g.canvas.closest(".adv"); if (D) D.focus({preventScroll: true});   /* the button that was pressed goes away: keep the keyboard inside the game */
    S.clearUI(); S.later = []; S.busy = false; B.phase = "play"; faceTo = 0; pips(); game.start(X[B.round], B.round, !!again); if (G.lay) game.lay(); }
  S.who = who; var game = d.make(S, B, H);
  G = {yayWho: who, lay: function(){ if (!began){ began = true; pips(); S.say(T.hello, "", who, T.go || "Try me!", function(){ begin(false); }); } if (game.lay) game.lay(); },
    step: function(dt){ if (game.step) game.step(dt); }, draw: function(g){ game.draw(g); }, next: function(){ return B.phase === "play" && game.next ? game.next() : null; }, B: B, game: game};
  return G; }}); }
root.AdvBoss = {add: add, DEF: DEF, pool: pool, pick: pick, can: can, step: step, hard: hard};
})(window);
