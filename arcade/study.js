/* What Practice (practice.html) and Flashcards (cards.html) share: which lessons to take questions from, the full-screen frame with the living scene on top, the pause screen. */
(function(root){
"use strict";
var T = {}, DAY = 86400000, BOX = T.BOX = [0, 1, 3, 7, 14, 30, 60, 120], R = root.Retro, AFX = root.ArcadeFX, esc = ICA.esc, md = ICA.md;
function A(){ var a = ICA.load(); a.arcade = a.arcade || {}; return a.arcade; }
T.cfg = function(){ var a = A(); return a.study = a.study || {}; };

/* ---------- where the questions come from ---------- */
function done(l){ return ICA.lessonDone(l); }
T.finished = function(tr){ return Object.keys(ICA.lessons).filter(function(id){ var l = ICA.lessons[id], u = ICA.unitById[l.unit]; return u && (!tr || u.track === tr) && done(id); }); };
T.tracks = function(){ return Object.keys(ICA.tracks).filter(function(t){ return ICA.units.some(function(u){ return u.track === t; }); }).sort(function(p, q){ return ICA.tracks[p].n - ICA.tracks[q].n; }); };
function plain(t){ return String(t).replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[*`]/g, ""); }
/* the choice is kept (p = the learner chose it; until then the finished lessons come first): c = course or "mine" (everything finished, in all courses), u = unit, "done" or "all" */
T.fix = function(){ var c = T.cfg(), n = T.finished().length, tr = T.tracks(), us; if (n && !c.p) c.c = "mine"; if (c.c === "mine" ? !n : tr.indexOf(c.c) < 0) c.c = n ? "mine" : ((ICA.load().tracks || []).filter(function(t){ return tr.indexOf(t) > -1; })[0] || tr[0]);
  if (c.c !== "mine"){ us = ICA.units.filter(function(u){ return u.track === c.c; }); if (!(c.u === "all" || c.u === "done" && T.finished(c.c).length || us.some(function(u){ return u.id === c.u; }))) c.u = T.finished(c.c).length ? "done" : us[0].id; } return c; };
T.groups = function(changed){ var c = T.fix(), n = T.finished().length, L = [{label: "Course", select: true, cur: c.c, opts: (n ? [["mine", "Everything I’ve finished (" + n + (n === 1 ? "\u00a0lesson)" : "\u00a0lessons)")]] : []).concat(T.tracks().map(function(t){ return [t, ICA.tracks[t].name]; })), set: function(v){ c.c = v; c.p = 1; T.fix(); ICA.save(); changed(); }}];
  if (c.c !== "mine"){ var k = T.finished(c.c).length; L.push({label: "Lessons", select: true, cur: c.u, opts: (k ? [["done", "Lessons I’ve finished (" + k + ")"]] : []).concat([["all", "The whole course"]], ICA.units.filter(function(u){ return u.track === c.c; }).map(function(u){ return [u.id, "Unit " + u.n + ": " + plain(u.title)]; })), set: function(v){ c.u = v; ICA.save(); changed(); }}); } return L; };
T.name = function(){ var c = T.fix(); if (c.c === "mine") return ["Everything I’ve finished"]; var u = ICA.unitById[c.u]; return [ICA.tracks[c.c].name, c.u === "all" ? "Whole course" : c.u === "done" ? "Finished lessons" : u ? "Unit " + u.n : ""]; };
function unitsOf(){ var c = T.fix(), s = {}; if (c.c === "mine" || c.u === "done") T.finished(c.c === "mine" ? null : c.c).forEach(function(l){ s[ICA.lessons[l].unit] = 1; }); else if (c.u === "all") ICA.units.forEach(function(u){ if (u.track === c.c) s[u.id] = 1; }); else s[c.u] = 1; return Object.keys(s); }
/* loads the units and gives {bank, words}: the lessons' own questions and the glossary, as the Arcade words them */
T.load = function(cb){ var c = T.fix(), only = c.c === "mine" || c.u === "done", ids = unitsOf(); ICA.need(ids, function(ok){ var in_ = {}, us; ids.forEach(function(i){ in_[i] = 1; }); us = ICA.units.filter(function(u){ return in_[u.id] && !u.stub; });
    var b = ArcadeBank.build(us, ICA.bank.filter(function(q){ return in_[q.unit] && !(ICA.lessons[q.lesson] || {}).quiet; }), root.ARCADE_BANK); b.bank = b.bank.filter(function(q){ return !only || done(q.lesson); }); b.bank.forEach(function(q){ if (!ICA.bankById[q.id] || ICA.bankById[q.id].q !== q.q) ICA.bankById[q.id] = q; }); cb(ok || b.bank.length > 0, b); }); };

/* ---------- a flashcard from the Academy ---------- */
/* the unit of a question: t1u1-q04 or t1u1-l3-x7 */
T.unitOf = function(id){ var m = /^([a-z]\d+u\d+)-/.exec(id); return m && ICA.unitById[m[1]] ? m[1] : null; };
T.wordCard = function(t){ return {id: "w:" + t.id, from: "word", word: 1, unit: t.unit, q: plain(t.term), a: t.def, codex: t.codex}; };
/* does the question only make sense when you see its answers? Then the card shows them */
T.needs = function(q){ return /\b(which|choose|pick|select|these|following|best|correct|true|better|fits?|most|closest|odd one)\b|どれ|どちら/i.test(plain(q.q)); };
/* saves a question or a word for review (it comes back tomorrow); false = it was a card already */
T.save = function(id){ return ICA.saveCard(id); };
T.boxOf = function(id){ var c = ICA.load().cards[id]; return c ? c.box || 0 : null; };
T.when = function(id, r){ var nb = Math.min(BOX.length - 1, (T.boxOf(id) || 0) + r), d = BOX[nb]; return d <= 1 ? "tomorrow" : "in " + d + " days"; };
T.rate = function(id, r){ var st = ICA.load(), c = st.cards[id] || {box: 0}; if (r === 0) c.box = 1; else c.box = Math.min(BOX.length - 1, (c.box || 0) + r); c.due = ICA.today() + Math.max(1, r ? BOX[c.box] : 1) * DAY; c.seen = Date.now(); st.cards[id] = c; ICA.save(); };

/* ---------- the frame ---------- */
var PZ = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="4" y="3" width="4" height="14" fill="currentColor"/><rect x="12" y="3" width="4" height="14" fill="currentColor"/></svg>', PL = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>';
function quiet(){ return !AFX.soundOn(); }
/* o = {title, scene, d: for the scene, pause: LessonStart.pausing(…), kind, onQuit} */
T.open = function(o){
  var el = document.createElement("div"), was = document.activeElement, paused = false, dead = false, pm = null, MU = root.AdvMusic, over = document.documentElement.style.overflow, F = {};
  el.className = "adv farm std"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", o.title); el.tabIndex = -1; el.setAttribute("data-nosay", "");
  el.innerHTML = '<div class="adv-in"><div class="adv-top"><button type="button" data-pz aria-label="Pause">' + PZ + '</button><div class="adv-pips" role="status"></div><span class="adv-two-b"><button type="button" data-mus></button><button type="button" data-snd></button></span></div><div class="std-sc"><div class="stg"></div><div class="adv-crt"></div></div><div class="std-body"></div><div class="std-foot"></div></div>';
  document.body.appendChild(el); document.documentElement.style.overflow = "hidden"; function $(q){ return el.querySelector(q); }
  var snB = $("[data-snd]"), muB = $("[data-mus]"), pz = $("[data-pz]"), SC = root.LessonScenes.mount($(".stg"), o.scene, o.d || {}, {paused: function(){ return paused; }});
  function labels(){ var q = quiet(), m = MU && MU.on() && !q; snB.textContent = q ? "🔇" : "🔊"; snB.setAttribute("aria-label", q ? "Turn the sound on" : "Turn the sound off"); muB.textContent = "♪"; muB.className = m ? "" : "off"; muB.setAttribute("aria-label", m ? "Turn the music off" : "Turn the music on"); }
  snB.onclick = function(){ var q = quiet(); if (q) ICA.load().settings.advMute = false; R.setSound(q); labels(); if (MU) MU.sync(); }; muB.onclick = function(){ if (!MU) return; var on = !(MU.on() && !quiet()); if (on && quiet()) snB.click(); MU.set(on); labels(); };
  if (o.music && MU) MU.play(o.music, "game"); else { muB.hidden = !o.music; if (MU) MU.stop(); } labels();
  function lines(){ el.classList.toggle("crt", R.crt()); } lines();
  function close(){ if (dead) return; dead = true; SC.stop(); if (MU) MU.stop(); document.removeEventListener("keydown", key, true); document.removeEventListener("visibilitychange", away); el.remove(); document.documentElement.style.overflow = over; if (was && was.isConnected) was.focus({preventScroll: true}); }
  function pause(on){ if (dead || on === paused) return; paused = on; pz.innerHTML = on ? PL : PZ; pz.setAttribute("aria-label", on ? "Resume" : "Pause"); if (MU) MU.hold(on); if (!on){ pm.remove(); pm = null; el.focus({preventScroll: true}); return; } try { ICA.stopAudio(); } catch(e){}
    var L = o.pause.sw({kind: o.kind}); pm = document.createElement("div"); pm.className = "adv-pause"; pm.setAttribute("role", "group"); pm.setAttribute("aria-label", "Paused"); pm.innerHTML = '<div><h2>PAUSED</h2><button type="button" class="adv-next" data-go>Resume</button><div class="how">' + o.pause.html({kind: o.kind}) + '</div><div class="sw">' + L.map(function(w, i){ return '<label><input type="checkbox" data-w="' + i + '"' + (w[2]() ? " checked" : "") + "><span><b>" + w[0] + "</b>" + (w[1] ? "<small>" + w[1] + "</small>" : "") + "</span></label>"; }).join("") + '</div><div class="adv-two"><button type="button" class="adv-next no" data-menu>Game menu</button><button type="button" class="adv-next no" data-home>‹ Arcade</button></div></div>';
    pm.onclick = function(e){ if (e.target.closest("[data-go]")) pause(false); else if (e.target.closest("[data-menu]")){ close(); o.onQuit(); } else if (e.target.closest("[data-home]")) location.href = "index.html"; }; pm.onchange = function(e){ L[+e.target.dataset.w][3](e.target.checked); lines(); }; $(".adv-in").appendChild(pm); pm.querySelector("[data-go]").focus({preventScroll: true}); }
  pz.onclick = function(){ pause(!paused); }; function away(){ if (document.hidden && o.away) pause(true); } document.addEventListener("visibilitychange", away);
  function key(e){ if (document.querySelector("dialog[open]")) return; if (e.key === "Escape"){ e.stopPropagation(); e.preventDefault(); pause(!paused); } else if (e.key === "Tab"){ var f = [].filter.call((pm || el).querySelectorAll("button,input,a[href],[tabindex='0']"), function(b){ return b.offsetParent && !b.disabled; }), i = f.indexOf(document.activeElement); if (!f.length) return; if (e.shiftKey && i <= 0){ e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i === f.length - 1 || i < 0)){ e.preventDefault(); f[0].focus(); } } else if (!paused && F.key) F.key(e); }
  document.addEventListener("keydown", key, true); el.focus({preventScroll: true});
  F.el = el; F.body = $(".std-body"); F.pips = function(h){ $(".adv-pips").innerHTML = '<span class="std-h">' + h + "</span>"; }; F.tell = SC.tell; F.close = close; F.pause = pause; F.dead = function(){ return dead; };
  F.end = function(won, clean, cb){ $(".std-foot").innerHTML = ""; SC.end(won, function(){ if (!dead){ close(); cb(); } }, clean); };
  F.foot = function(L){ $(".std-foot").innerHTML = L.map(function(b, i){ return '<button type="button" class="adv-next ' + (b.cls || "") + '" data-i="' + i + '">' + b.t + (b.s ? "<small>" + b.s + "</small>" : "") + "</button>"; }).join(""); [].forEach.call(el.querySelectorAll(".std-foot button"), function(b, i){ b.onclick = L[i].go; }); if (L.length) el.querySelector(".std-foot button" + (L.length > 1 ? ":nth-child(2)" : "")).focus({preventScroll: true}); };
  return F;
};
function eggs(n){ return '<span class="eg"><span aria-hidden="true">' + (n > 0 ? new Array(n + 1).join("🥚") : "🍳") + '</span><span class="sr-only">' + n + " eggs left</span></span>"; }

/* ---------- Practice ---------- */
/* mode: normal (10 questions), eggs (20 questions, 3 eggs), endless (3 eggs, no end). out({score, right, seen, missed, end, key}) */
T.practice = function(mode, bank, o){
  var egg = mode !== "normal", N = mode === "normal" ? 10 : mode === "eggs" ? 20 : 0, qs = ICA.shuffle(bank.slice()), i = 0, score = 0, right = 0, streak = 0, lives = 3, missed = []; if (N) qs = qs.slice(0, N); var n = N ? qs.length : null;
  var F = T.open({title: "Practice", scene: egg ? "survival" : "practice", d: egg ? {n: n, lives: 3} : {n: n}, music: egg ? "night" : "farm", kind: "practice", pause: o.pause, onQuit: o.onQuit});
  function hud(){ F.pips((egg ? eggs(lives) : "") + (n ? "<span>" + Math.min(i + 1, n) + "/" + n + "</span>" : "") + "<b>" + AFX.num(score) + "</b>"); }
  function finish(how){ F.end(lives > 0, i > 0 && !missed.length, function(){ o.out({score: score, right: right, seen: right + missed.length, missed: missed, end: how, key: mode === "normal" ? "practice" : mode === "eggs" ? "survival.std" : "survival"}); }); }
  function next(){ if (F.dead()) return; if (i >= qs.length) return finish(egg ? "STAGE CLEAR!" : ""); var q = qs[i], d = document.createElement("div"), told = false; hud(); F.tell("question", {i: i, n: n, unit: q.unit}); F.foot([]); F.body.innerHTML = ""; F.body.scrollTop = 0; F.body.appendChild(d);
    ICA.exercise(d, ICA.figFields(q, {id: q.id, type: "mcq", q: q.q, options: q.options, why: q.why, fixed: q.fixed}), {quiz: true, onAnswer: function(ok){ if (told || F.dead()) return; told = true; miss(q, ok); var p = 0;
      if (ok){ right++; streak++; p = egg ? 100 + 20 * Math.min(streak - 1, 10) : 1; score += p; AFX.sfx("ok", streak); } else { streak = 0; missed.push(q); if (egg) lives--; AFX.sfx("no"); }
      F.tell(ok ? "right" : "wrong", {streak: streak, pts: p, i: i, n: n, lives: lives}); hud(); var last = egg && lives <= 0 || i + 1 >= qs.length; F.foot([{t: last ? "See my score" : "Next", go: function(){ i++; if (last) finish(lives <= 0 ? "GAME OVER" : egg ? "STAGE CLEAR!" : ""); else next(); }}]); var fb = d.querySelector(".fbw"); if (fb && fb.getBoundingClientRect().bottom > F.body.getBoundingClientRect().bottom) fb.scrollIntoView({block: "nearest", behavior: R.reduced() ? "auto" : "smooth"}); }}); }
  next(); return F;
};
/* misses are kept for Today's challenge; a later right answer clears them */
function miss(q, ok){ var a = A(); a.miss = a.miss || {}; if (ok){ if (a.miss[q.id]){ delete a.miss[q.id]; ICA.save(); } } else { a.miss[q.id] = Date.now(); ICA.save(); } }

/* ---------- Flashcards ---------- */
var M = root.MyCards;
/* the Academy's cards that are waiting: their ids; and the cards themselves, once their units are here */
T.dueIds = function(){ var c = ICA.load().cards, now = Date.now(); return Object.keys(c).filter(function(k){ return c[k].due <= now && k.indexOf("my:") !== 0 && (/^w:/.test(k) || T.unitOf(k) && (/-x\d+$/.test(k) || ICA.hasCard(k))); }); };
T.resolve = function(ids, cb){ var us = {}, w = false; ids.forEach(function(k){ if (/^w:/.test(k)) w = true; else us[T.unitOf(k)] = 1; }); us = Object.keys(us);
  ICA.need(us, function(){ var b = ArcadeBank.build(ICA.units.filter(function(u){ return us.indexOf(u.id) > -1 && !u.stub; }), ICA.bank, root.ARCADE_BANK).bank, by = {}; b.forEach(function(q){ by[q.id] = q; }); function out(){ var gone = [], L = ids.map(function(k){ if (/^w:/.test(k)){ var t = ICA.terms[k.slice(2)]; if (!t && ICA.hasGlossary) gone.push(k); return t ? T.wordCard(t) : null; } var u = ICA.unitById[T.unitOf(k)]; if (!by[k] && u && !u.stub) gone.push(k); return by[k] || null; }).filter(function(q){ return q && !q.hear && !q.score && !q.tune && !q.piano; });
      if (gone.length){ gone.forEach(function(k){ delete ICA.load().cards[k]; }); ICA.save(); } cb(L); }   /* a question that is not in the lessons any more */
    if (w && !ICA.hasGlossary) ICA.getData(["glossary"], out); else out(); }); };
/* new cards from the lessons: half questions, half words */
T.fresh = function(b, n){ var c = ICA.load().cards, q = ICA.shuffle(b.bank.filter(function(x){ return !c[x.id] && !x.hear && !x.score && !x.tune && !x.piano; })), w = ICA.shuffle(b.words.filter(function(x){ return !c[x.id]; })), a = Math.min(w.length, Math.max(Math.floor(n / 2), n - q.length)); return ICA.shuffle(w.slice(0, a).map(function(x){ return {id: x.id, from: "word", word: 1, unit: x.unit, q: plain(x.term), a: x.def}; }).concat(q.slice(0, n - a))); };
/* the Academy's cards have a look, too: words in sky with a book, questions in the cream of the letters */
var WORD = {c: "sky", b: "double", m: "book", p: "corner"}, QUES = {c: "cream", b: "line", m: "chick", p: "corner"};
function qz(s){ var n = plain(s).length; return n < 60 ? "s2" : n < 130 ? "s3" : "s4"; }
function front(q){ if (q.own) return M.front(q); if (q.word) return M.face(WORD, '<div class="fc-tag">What does it mean?</div><div class="fc-w ' + (q.q.length < 14 ? "s1" : "s2") + '">' + md(q.q) + "</div>"); if (T.needs(q) && !q.sh) q.sh = q.fixed ? q.options.slice() : ICA.shuffle(q.options.slice());
  return M.face(QUES, '<div class="fc-w ' + qz(q.q) + '">' + md(q.q) + "</div>" + ICA.exFig(q) + (q.sh ? '<div class="fc-op">' + q.sh.map(function(o){ return "<span>" + md(o.t) + "</span>"; }).join("") + "</div>" : "")); }
function back(q){ if (q.own) return M.back(q); if (q.word) return M.face(WORD, '<div class="fc-q">' + md(q.q) + '</div><div class="fc-w ' + qz(q.a) + '">' + md(q.a) + "</div>", "bk"); var r = q.options.filter(function(o){ return o.ok; });
  return M.face(QUES, '<div class="fc-q">' + md(q.q) + "</div>" + ICA.exFig(q) + '<div class="fc-w ' + qz(r.map(function(o){ return o.t; }).join(" ")) + '">' + r.map(function(o){ return md(o.t); }).join("; ") + '</div><div class="fc-why">' + md(r[0].why || "") + (q.why ? " " + md(q.why) : "") + "</div>", "bk"); }
T.front = front; T.back = back;
T.review = function(queue, due, o){ queue = queue.slice(); var i = 0, first = queue.length, again = {}, good = 0, open = false, F = T.open({title: "Flashcards", scene: "cards", d: {n: queue.length, due: due}, music: null, kind: "cards", pause: o.pause, onQuit: function(){ o.onQuit(i); }}), wrap;
  function hud(){ F.pips("<span>" + Math.min(i + 1, queue.length) + "/" + queue.length + "</span>"); }
  function show(){ var q = queue[i], old = !!ICA.load().cards[q.id]; open = false; hud(); F.tell("show", {i: i, n: queue.length, review: old}); F.body.innerHTML = '<div class="std-wrap in" aria-live="polite">' + front(q) + "</div>"; wrap = F.body.firstChild; F.body.scrollTop = 0; F.foot([{t: "Show answer", go: reveal}]); }
  function reveal(){ if (open || F.dead()) return; open = true; var q = queue[i]; AFX.sfx("flip"); F.tell("reveal", {i: i}); wrap.className = "std-wrap turn"; wrap.innerHTML = back(q); F.body.scrollTop = 0; F.foot([{t: "Again", s: "tomorrow", cls: "r0", go: function(){ rate(0); }}, {t: "Good", s: T.when(q.id, 1), go: function(){ rate(1); }}, {t: "Easy", s: T.when(q.id, 2), cls: "r2", go: function(){ rate(2); }}]); }
  function rate(r){ var q = queue[i]; if (!open) return; AFX.sfx(r ? "ok" : "tap", 1); F.tell("rate", {r: r, i: i, n: queue.length}); T.rate(q.id, r); if (r === 0){ if (!again[q.id]){ again[q.id] = 1; queue.push(q); } } else good++; i++; if (i < queue.length) show(); else { F.body.innerHTML = ""; F.end(true, true, function(){ o.out({n: first, tricky: Object.keys(again).length}); }); } }
  F.key = function(e){ if (e.target.closest && e.target.closest("button") && (e.key === "Enter" || e.key === " ")) return; if (!open && (e.key === " " || e.key === "Enter")){ e.preventDefault(); reveal(); } else if (open && /^[123]$/.test(e.key)){ e.preventDefault(); rate(+e.key - 1); } }; show(); return F; };
root.Study = T;
})(window);
