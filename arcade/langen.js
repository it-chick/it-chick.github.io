/* The English versions of seven language games (owner, 26 Dec 2026: "can you build the games all at once?"): Word Sprint, Beat Challenge, Sentence Builder, Word Rain (Kana Rain), Listening Booth, Echo Booth, and Word Herd, which is new:
   Crumpet the corgi herds four look-alike sheep, each with a look-alike word; only one belongs in the sentence. Page: lang.html#sprinten, #beaten, #builden, #herd, #rainen, #listenen, #echoen.
   The games themselves are in langgames.js (LG.en = true); here are their words (data/arcade-lang-en.js, built by tools/build_lang_en.js from dev/english), the US voice, Word Herd and the start screens (lessonstart.js). */
(function(root){
"use strict";
var LG = root.LangGames, T = LG.T, esc = T.esc, clamp = T.clamp, wait = T.wait, shuffle = T.shuffle, K = T.K, E = LG.E = {};
E.LEVELS = [["A2", "A2"], ["B1+", "B1+"], ["B2", "B2"], ["C1", "C1"]]; E.EIKEN = {A2: "準2級", "B1+": "2級", B2: "準1級", C1: "1級"}; E.DEF = "B1+";
function lv(g){ var v = LG.lv(g, E.DEF); return E.EIKEN[v] ? v : E.DEF; }
function rows(k, g){ var l = lv(g); return ((root.ENL || {})[k] || []).filter(function(x){ return x[0] === l; }); }

/* ---------- the words ---------- */
E.words = function(){ return rows("words", "sprint").map(function(x){ return {w: x[1], p: x[2], m: x[3], ja: x[4], ex: x[5], key: x[1]}; }); };
/* three wrong meanings: the same kind of word, about as long, and no shared content word */
var STOP = {something: 1, someone: 1, somebody: 1, very: 1, that: 1, with: 1, from: 1, make: 1, thing: 1, people: 1, person: 1, more: 1, than: 1, other: 1, when: 1, your: 1, away: 1};
function tok(m){ var o = {}; m.toLowerCase().split(/[^a-z]+/).forEach(function(w){ if (w.length > 3 && !STOP[w]) o[w.replace(/(ing|ed|es|s)$/, "")] = 1; }); return o; }
E.wordQ = function(it, pool){ var a = tok(it.m), ja = String(it.ja || "").split(/[、（）]/)[0], got = [a], out = [{t: it.m, ok: true}], seen = {};
  seen[it.m.toLowerCase()] = 1; pool.filter(function(o){ return o !== it; }).map(function(o){ return [(o.p === it.p ? 3 : 0) - Math.abs(o.m.length - it.m.length) * .05 + Math.random() * 2, o]; }).sort(function(x, y){ return y[0] - x[0]; }).some(function(q){ var o = q[1], t = tok(o.m), k = o.m.toLowerCase();
    if (seen[k] || ja && String(o.ja || "").split(/[、（）]/)[0] === ja || got.some(function(g){ return Object.keys(t).some(function(w){ return g[w]; }); })) return false; seen[k] = 1; got.push(t); out.push({t: o.m, ok: false, o: o}); return out.length > 3; }); return shuffle(out); };
E.rain = function(){ var out = []; rows("rain", "rain").forEach(function(x){ var g = x[1].map(function(w, i){ return {q: w, ro: x[2][i], ja: x[3][i], tip: x[4]}; }); g.forEach(function(i){ i.group = g; out.push(i); }); }); return out; };
E.build = function(){ return rows("build", "build").map(function(x){ var one = x[1].map(function(_, i){ return i; }); return {tiles: x[1], end: x[2], orders: [one].concat(x[3]), en: x[4], ja: x[5], why: x[6], wja: x[7]}; }); };
E.sentence = function(b, o){ var s = o.map(function(k){ return b.tiles[k]; }).join(" ").replace(/,$/, ""); return s.charAt(0).toUpperCase() + s.slice(1) + b.end; };
E.lines = function(){ var g = LG.cur0 || "listen"; return rows("lines", g).map(function(x){ var q = [x[1], "", x[0], "", ""]; q.near = x[2].map(function(y){ return [y]; }); q.tip = x[3]; q.ja = x[4]; q.nja = x[5]; return q; }); };
/* Echo Booth: how close is it? Word by word; "I'm" and "I am" count as the same */
var SHORT = [[/\bcan't\b/g, "can not"], [/\bcannot\b/g, "can not"], [/\bwon't\b/g, "will not"], [/n't\b/g, " not"], [/'m\b/g, " am"], [/'re\b/g, " are"], [/'ve\b/g, " have"], [/'ll\b/g, " will"], [/\b(let|that|what|where|who|there|here|he|she|it|how)'s\b/g, "$1 is"], [/'d\b/g, " would"], [/\bgonna\b/g, "going to"], [/\bwanna\b/g, "want to"], [/\bok\b/g, "okay"]];
var NUM = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" "), TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
E.norm = function(s){ s = String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/(\d+):(\d\d)/g, "$1 $2").replace(/\d+/g, function(n){ n = +n; return n <= 20 ? NUM[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? " " + NUM[n % 10] : "") : String(n); }); SHORT.forEach(function(q){ s = s.replace(q[0], q[1]); }); return s.replace(/-/g, " ").replace(/[^a-z0-9 ]/g, "").split(/\s+/).filter(Boolean); };
E.sim = function(a, b){ a = E.norm(a); b = E.norm(b); if (!a.length || !b.length) return 0; var p = new Array(b.length + 1).fill(0), i, j; for (i = 1; i <= a.length; i++){ var prev = 0; for (j = 1; j <= b.length; j++){ var t = p[j]; p[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(p[j], p[j - 1]); prev = t; } } return 2 * p[b.length] / (a.length + b.length); };

/* ---------- the voice: a recorded clip when there is one, or else the device's own US voice ---------- */
var V = null;
function pickV(){ try { var L = root.speechSynthesis.getVoices().filter(function(v){ return /^en[-_]US/i.test(v.lang); }); V = L.filter(function(v){ return /natural|google|samantha|aria|jenny/i.test(v.name); })[0] || L[0] || null; } catch(e){} }
if (root.speechSynthesis){ pickV(); try { root.speechSynthesis.onvoiceschanged = pickV; } catch(e){} }
LG.sayEn = function(t, rate){ LG.hush(); if (ICA.say("en", t) !== false){ var v = document.querySelector("audio[data-voice]"); if (v && rate) v.playbackRate = rate; return; }
  try { var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; if (V) u.voice = V; u.rate = rate || .95; root.speechSynthesis.speak(u); } catch(e){ ICA.toast("This browser has no English voice."); } };

/* ================= Word Herd: Crumpet herds the look-alikes ================= */
LG.CSS2 = ".adv.adv .adv-l.drop.en{font-size:21px;padding:16px 0 0;min-width:78px;min-height:84px}.adv.adv .adv-l.drop.en.l2{font-size:18px}.adv.adv .adv-l.drop.en.l3{font-size:15px}" +
  ".adv.adv .adv-l.tag{font-size:19px;min-height:0;padding:4px 9px 7px;white-space:nowrap}.adv.adv .adv-l.tag.l2{font-size:16px}.adv.adv.lgx .adv-l.tag{font-size:23px;padding:6px 12px 10px}.adv.adv.lgx .adv-l.tag.l2{font-size:18px}.adv.adv.sm .adv-l.tag{font-size:16px;padding:2px 7px 5px}.adv.adv.sm .adv-l.tag.l2{font-size:14px}" +
  ".adv.adv .adv-l.sen{font-size:20px;line-height:1.35;padding:7px 12px 10px}.adv.adv.sm .adv-l.sen{font-size:17px;padding:3px 9px 6px}.adv.adv.lgx .adv-l.sen{font-size:24px}.adv.adv .adv-l.sen u{display:inline-block;min-width:3.2em;text-decoration:none;border-bottom:3px solid #a5562e;color:#2f6a2a;font-weight:700;line-height:1.05}" +
  ".adv.adv .adv-l.bc.en{font-size:17px}.adv.adv.sm .adv-l.bc.en{font-size:14px}.adv.adv .adv-l.bc.en.w{font-size:14px}.adv.adv.lgx .adv-l.bc.en{font-size:20px}";
/* a fence with a gate in the middle; open 0 to 1 */
function fence(A, W, y, open){ var g = 15, c = W / 2, x; function rail(a, b){ A.box(a, y - 9, b - a, 3, K); A.box(a, y - 8, b - a, 1, "#c98f5c"); A.box(a, y - 4, b - a, 3, K); A.box(a, y - 3, b - a, 1, "#c98f5c"); } rail(0, c - g); rail(c + g, W); for (x = 4; x < W; x += 17) if (Math.abs(x - c) > g + 2){ A.ob(x - 1, y - 12, 3, 13, "#a5562e"); }
  [-1, 1].forEach(function(s){ A.ob(c + s * g - 1, y - 14, 3, 15, "#7a3a1e"); }); if (open < .5) rail(c - g + 2, c + g - 1); else { A.box(c - g - 3, y - 16, 4, 9, K); A.box(c + g, y - 16, 4, 9, K); } }
function field(S, A, P, W, H, y){ P.lawn({W: W, H: H}, 0, H); A.use(A.g()); for (var k = 0; k < 34; k++){ var X = (k * 47) % W, Y = y + 8 + (k * 31) % Math.max(20, H - y - 14); A.box(X, Y, 1, 3, "#6fae5c"); A.box(X + 2, Y + 1, 1, 2, "#6fae5c"); if (k % 3 === 0){ A.box(X + 5, Y + 2, 1, 3, "#5e9e58"); A.box(X + 4, Y, 3, 2, ["#fffcf0", "#ffd65c", "#f6a8b8"][k % 9 / 3 | 0]); } } P.bush(-8, y + (H - y) * .42); P.bush(W - 9, y + (H - y) * .5); }
T.add("herd", ["Word Herd", "Bring the right sheep home!"], function(S, st, H){
  var A = H.A, P = H.P, mode = LG.mode("herd"), all = rows("herd", "herd"), deck = shuffle(all), bar = mode !== "relaxed", cap = mode === "relaxed" ? 15 : mode === "timed" ? 20 : 0, i = 0, L = [], it = null, board, me = {x: 0, y: 0, tx: 0, ty: 0}, dog = {x: 30, y: 60, tx: 30, ty: 60}, pick = null, left = 0, full = 14, sad = -9, joy = -9, bark = -9, open = 0, G = {yay: ""}, r = T.run(S, st, {n: cap, eggs: bar}), fy = 0, by = 0;
  T.big(S); S.who = "corgi"; S.ask("Those sheep all look the same! Read the sentence and tell me which one belongs in it."); board = S.lab("<span>…</span>", "say sen");
  function lay(){ T.big(S); board.el.style.maxWidth = Math.floor((S.W - 12) * S.z) + "px"; board.fit(S.W - 12); board.at(S.W / 2, 6 + board.ah() / 2); by = board.ah() + (bar ? 18 : 10); fy = by + (S.H < 300 ? 25 : 34); var h = (Math.min(S.H, S.floor()) - 24 - fy) / 2; L.forEach(function(x, k){ x.l.fit(S.W * .48); x.hx = S.W * (k % 2 ? .75 : .25); x.hy = fy + h * ((k >> 1) + 1) - x.l.ah() - 1; if (!x.go){ x.x = x.tx = x.hx; x.y = x.ty = x.hy; } }); if (!pick){ me.x = me.tx = S.W / 2; me.y = me.ty = S.H - 5; dog.tx = S.W / 2 - 24; dog.ty = S.H - 6; if (!it){ dog.x = dog.tx; dog.y = dog.ty; } } }
  function show(w){ board.html("<span>" + esc(it[1]).replace("___", "<u>" + (w ? esc(w) : "&nbsp;") + "</u>") + "</span>"); }
  function round(){ L.forEach(function(x){ x.l.off(); }); L = []; pick = null; S.busy = false; if (i >= deck.length){ i = 0; deck = shuffle(all); } it = deck[i++]; show();
    shuffle([it[2]].concat(it[3])).forEach(function(w, k){ var x = {w: w, ok: w === it[2], k: k, cls: "tag" + (w.length > 10 ? " l2" : "")}; x.l = S.lab("<span>" + esc(w) + "</span>", x.cls, function(){ tap(x); }, "Sheep " + (k + 1) + ": " + w); L.push(x); }); lay(); full = left = Math.max(8, 14 - r.streak * .25); r.hud(); }
  function tap(x){ if (pick || r.over) return; pick = x; S.busy = true; dog.tx = x.x + (x.x < S.W / 2 ? 24 : -24); dog.ty = x.y + 2; bark = S.t + .3; H.snd.run(); wait(S, .38, function(){ judge(x); }); }
  function home(x){ x.go = 1; x.tx = S.W / 2; x.ty = x.y; open = 1; wait(S, .36, function(){ x.ty = fy - 6; }); wait(S, x.k > 1 ? 1.5 : 1, function(){ x.inn = 1; x.l.el.style.visibility = "hidden"; }); }
  function judge(x){ var ok = x && x.ok, g = L.filter(function(q){ return q.ok; })[0];
    if (ok){ var b = bar ? Math.max(0, Math.floor(left)) : 0, p = 10 + Math.min(r.streak, 5) * 2 + b; joy = S.t; g.l.cls(g.cls + " good"); show(it[2]); r.good(p, x.x, x.y - 30); home(g); wait(S, g.k > 1 ? 1.75 : 1.3, go); }
    else { sad = S.t; if (x){ x.l.cls(x.cls + " bad"); x.l.shake(); } g.l.cls(g.cls + " good"); show(it[2]); var out = r.bad(it); if (g !== x) wait(S, .3, function(){ dog.tx = g.x + (g.x < S.W / 2 ? 24 : -24); dog.ty = g.y + 2; home(g); });
      S.say((x ? "" : "Too slow! ") + esc(it[4]) + (LG.ja() ? '<br><span lang="ja">' + esc(it[5]) + "</span>" : ""), "oops", "corgi", out ? "Finish" : "Next", function(){ if (out) r.end(); else go(); }); } }
  function go(){ open = 0; if (r.over) return; if (r.done()) r.end(); else round(); }
  G.begin = round; G.lay = lay; G.pick = function(n){ if (L[n] && !S.busy) tap(L[n]); }; G.next = function(){ var x = L.filter(function(q){ return q.ok; })[0]; return x && !pick ? x.l.el : null; };
  G.step = function(dt){ dog.mv = !S.go(dog, dt, 330); L.forEach(function(x){ x.mv = x.go && !x.inn && !S.go(x, dt, 150); }); if (bar && it && !pick && !r.over){ left -= dt; if (left <= 0){ pick = {}; S.busy = true; judge(null); } } };
  G.draw = function(g){ var W = S.W, k, D = []; g.drawImage(A.still(S, "field", function(){ field(S, A, P, W, S.H, fy); }), 0, 0); A.use(g);
    if (bar && it && !pick){ var y = board.ah() + 11; A.ob(20, y, W - 40, 4, "#4a2e20"); A.box(20, y, (W - 40) * clamp(left / full, 0, 1), 4, left < 3.5 ? "#ff9a86" : "#ffd65c"); }
    /* the sheep that are home already */
    var n = Math.min(r.right - (pick && pick.ok && !pick.inn ? 1 : 0), Math.floor((W - 24) / 17)); for (k = 0; k < n; k++) S.critter("sheep", "rest", 15 + k * (W - 30) / Math.max(1, Math.floor((W - 24) / 17) - 1), fy - 4 - k % 2 * 2, {fx: false, shadow: false, flip: k % 2 === 1, phase: k}); A.use(g);
    fence(A, W, fy + 1, open);
    L.forEach(function(x){ if (x.inn) return; D.push([x.y, function(){ var bob = S.rm || !x.mv ? 0 : Math.abs(Math.sin(S.t * 16)) * 2; S.critter("sheep", x === pick && !x.ok && S.t - sad < 1.6 ? "oops" : x.ok && S.t - joy < 1.5 ? "happy" : "rest", x.x, x.y - bob, {fx: false, flip: x.k % 2 === 1, phase: x.k}); A.use(g); }]); x.l.at(x.x, x.y + x.l.ah() / 2 + 3); });
    D.push([dog.y, function(){ S.critter("corgi", dog.mv ? "move" : S.t - joy < 1.4 ? "happy" : "rest", dog.x, dog.y, {fx: false, way: "dog", flip: dog.mv ? dog.tx < dog.x : pick && pick.x < dog.x}); A.use(g); }]); D.push([me.y, function(){ S.chick(S.t - sad < 1.4 ? "sad" : S.t - joy < 1.2 ? "cheer" : "rest", me.x, me.y); A.use(g); }]);
    D.sort(function(a, b){ return a[0] - b[0]; }).forEach(function(d){ d[1](); }); if (S.t > bark && S.t - bark < .6) root.Retro.text(g, "WOOF!", clamp(dog.x, 18, W - 18), dog.y - 26, "#fffcf0", {align: "center", shadow: K}); r.draw(); };
  return G;
}, true);

/* ---------- the start screens: the Japanese ones with English words, and Word Herd's own ---------- */
var LS = root.LessonStart, GA = LS.GAMES, AB = LS.ABOUT, MK = LS.MAKE;
function start(id, name, line, still, scene, about){ GA[id] = {name: name, line: line, still: still, scene: scene}; AB[id] = about; }
start("sprinten", ["WORD", "SPRINT"], ["Run down the path with", "the right meaning!"], 1.1, MK.sprint([["huge", ["very small", "very big", "very old"], 1], ["borrow", ["use for a while", "buy", "throw away"], 0], ["quiet", ["fast", "heavy", "not loud"], 2], ["repair", ["fix", "lose", "carry"], 0]]),
  ["A word hangs on the sign, and there are four paths. <b>Run down the one with the right meaning</b> and try to beat Dash the stoat!", "The number keys 1 to 4 work, too. After the race, you see the words you missed."]);
start("rainen", ["WORD", "RAIN"], ["Catch the drop", "with the word you hear!"], 1.3, MK.rain([["♪ light", 0], ["♪ berry", 1], ["♪ ship", 2], ["♪ walk", 3]], [["light", "right", "night", "white"], ["very", "berry", "ferry", "merry"], ["sheep", "chip", "ship", "cheap"], ["work", "woke", "week", "walk"]]),
  ["You hear one word, and four drops fall. <b>Tap the drop with the word you heard</b>, and the chick runs to catch it. The words sound almost the same, so listen closely!", "Tap Again to hear the word once more. In Normal, the drops wait above the grass until you choose. In Time Attack and Endless, a drop that lands is a miss."]);
start("builden", ["SENTENCE", "BUILDER"], ["Hang the words in order", "and light the lanterns!"], 5.2, MK.build([["the cat", 25], ["drinks", 65], ["milk", 104]]),
  ["The words of a sentence fell off the string. <b>Tap them in the right order</b> to hang them up again, and the lanterns light up. The line at the bottom tells you what the sentence means.", "Tap a word on the string to take it down again. You get two tries for each sentence. Some sentences have more than one right order, and the game knows them."]);
start("listenen", ["LISTENING", "BOOTH"], ["Listen to the radio,", "find what it said!"], 1, MK.listen([["I can do it.", "I can’t do it."], ["He’s leaving.", "She’s leaving."], ["It’s fifteen.", "It’s fifty."]]),
  ["The old radio says a sentence at normal speed. <b>Listen, then tap the sentence you heard.</b> The four sentences sound almost the same. You can hear it again as often as you like, or slowly.", "You get the most points if you know it after the first time. Read the four sentences first, then you know what to listen for."]);
start("echoen", ["ECHO", "BOOTH"], ["Listen, then call it", "across the valley!"], .8, MK.echo(["Hello!", "How are you?", "See you!"], "pyrenees"),
  ["Snowball the Great Pyrenees calls a sentence across the valley. <b>Listen, then say it back as clearly as you can.</b> The echo shows how close you were.", "Your recordings stay on your device. If the microphone doesn’t work, you can say the sentence and mark it yourself."]);
start("beaten", ["BEAT", "CHALLENGE"], ["Say each word", "right on the beat!"], 1.55, MK.beat([["cat", "cat0"], ["dog", "corgi"], ["bird", "shimaenaga"], ["bear", "bear"]]),
  ["Cocoa’s barn band plays, and eight pictures hang on the stage. <b>When a card lights up, say its word out loud, right on the beat.</b> There’s no score here, only your mouth and the music.", "Too fast? Choose a slower speed before you start. With Recall it, the word is hidden, and you say it from memory."]);
start("herd", ["WORD", "HERD"], ["Which sheep belongs", "in the sentence?"], 1.7, (function(){
  var Q = [["Be ___, please.", ["quite", "quiet"], 1], ["Did you ___ it?", ["lose", "loose"], 0], ["Cake for ___!", ["desert", "dessert"], 1], ["Fill in the ___.", ["form", "from"], 0]], STEP = 3.4;
  return function(S){ var A = S.A, k = Math.floor(S.t / STEP) % 4, u = S.t % STEP, q = Q[k], ok = q[2], got = u > 1.5, i, v = clamp((u - 1.5) / 1.1, 0, 1), HX = [34, 98]; S.P.lawn(S); A.use(S.g); for (i = 0; i < 16; i++) A.box((i * 47) % 130, 52 + (i * 29) % 62, 1, 3, "#6fae5c");
    for (i = 0; i <= k + 1; i++) S.cr("sheep", "rest", 14 + i * 21, 44, {fx: false, shadow: false, flip: i % 2 === 1}); fence(A, S.W, 49, got ? 1 : 0);
    [0, 1].forEach(function(i){ var x = HX[i], y = 88; if (got && i === ok){ x = x + (66 - x) * Math.min(1, v * 1.6); y = 88 - 38 * v; if (v > .92) return; } S.cr("sheep", got && i !== ok ? "oops" : got ? "happy" : "rest", x, y, {fx: false, flip: i === 1}); A.ob(x - 19, y + 2, 38, 13, got && i === ok ? "#c8e6b0" : "#fff6e0"); S.jp(q[1][i], x, y + 8, 9, K); });
    A.ob(20, 3, 92, 15, "#fff6e0"); S.jp(q[0].replace("___", got ? q[1][ok] : "____"), 66, 11, 9, K); S.cr("corgi", u > 1 && u < 1.5 ? "move" : got ? "happy" : "rest", 20 + (HX[ok] + (ok ? -26 : 26) - 20) * clamp((u - 1) / .5, 0, 1), 118 - 22 * clamp((u - 1) / .5, 0, 1), {fx: false}); S.P.chick(S, got ? "cheer" : "rest", 66, 117); A.use(S.g); }; })(),
  ["Four sheep, and their words look almost the same! <b>Read the sentence, then tap the sheep with the word that fits.</b> Crumpet the corgi brings it home.", "Look closely at the letters: quiet and quite are not the same sheep. The number keys 1 to 4 work, too."]);
})(window);
