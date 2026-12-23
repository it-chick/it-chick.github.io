/* The lesson games' questions (Dec 2026): the lessons' own quizzes, the multiple-choice exercises inside the lessons, and glossary questions made from the units' terms.
   ArcadeBank.build(units, bank, extra) returns {bank, words}: `bank` for every lesson game, `words` (id "w:…") also for Flashcards and Blitz.
   extra = window.ARCADE_BANK (data/arcade-bank.js, built by tools/build_arcade_bank.js). Checkpoint questions (cpBank) are never used here: they stay unseen. */
(function(root){
"use strict";
var LEAN = /\b(the|this|in|our|your) (lesson|unit|section|course)(’s|'s|s)?\b|^Unit \d+\.|\bUnit \d+|\bsame (survey|data|table|story|situation|figures|numbers|study|experiment)\b|\b(previous|last|earlier|above|below) (question|lesson|unit|example|table|text|diagram)|\b(story|text|diagram|table|chart|picture|figure|map|passage|dialogue|sentence|numbers) (above|below)|^Same|\b(the|your|our) (final|starting) (task|recording|role|poster|version|piece|project)|[Ll]essons? \d|the (passage|dialogue)\b|\b(final|starting) (task|recording|role-play|poster|version)\b/i;
/* exercises that need their place in the lesson: something to hear, look at or do first */
var PLACE = /\b(listen|you (will |just )?hear|heard|the (clip|recording|audio|figure|chart|diagram|graph|map|picture|image|photo|screen|poster|table|code|text|model|paragraph|email|dialogue)s? (above|below|here|shown|in this)|look at|exercise|this step|try it|again:|your (answer|notes|own|draft|recording|poster|page|file|project))\b|\b(in|from) (the|this) (example|model|story|chart|table|plan|critique|text|script|talk|clip)\b|\b(the|this) example\b|\bmodel (answer|talk|text|planning)|^(on|in) (poster|notice|version|figure|text) [A-H]\b|^(now|next|then|and|still|another|same|here|read (the|this))\b/i;
function sum(s){ for (var h = 5381, i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
function leans(s){ return LEAN.test(s); }
var OK = {id:1, type:1, after:1, hint:1, fig:1, alt:1, cap:1, q:1, options:1, why:1, codex:1, level:1, explain:1};
function fromTry(l, unit){ return (l.try || []).filter(function(x){ if (x.type !== "mcq" || !x.q || !x.options || x.options.length !== 4) return false; for (var k in x) if (!OK[k]) return false;
    return x.options.filter(function(o){ return o.ok; }).length === 1 && x.options.every(function(o){ return o.t && o.why; }) && !LEAN.test(x.q) && !PLACE.test(x.q); })
  .map(function(x){ return {id:x.id, lesson:l.id, unit:unit, level:x.level || 2, q:x.q, options:x.options, why:x.why, fig:x.fig, alt:x.alt, cap:x.cap, from:"try"}; }); }
/* glossary: "Which word means this?" with three other words of the same unit. Words whose meanings are close, or name each other, are never put together. */
function plain(s){ return String(s).replace(/\[([^\[\]]+)\]\{[^}]*\}/g, "$1").replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1").replace(/[*`]/g, ""); }
function keys(s){ var o = {}; (plain(s).toLowerCase().match(/[a-zà-ž]{4,}|[\u3040-\u30ff\u4e00-\u9fff]+/g) || []).forEach(function(w){ o[/[a-z]/.test(w) ? w.slice(0, 6) : w] = 1; }); return o; }
var DULL = keys("that which with from this these those their they such what when where someone something people used using uses have having other another more most than also into only many about each made make between often usually without before after same called part word words example like some your kind");
function share(a, b){ var n = 0, m = 0, k; for (k in a) if (!DULL[k]){ m++; if (b[k]) n++; } return m ? n / m : 0; }
function hides(term, def){ var d = keys(def), t = keys(term), k; for (k in t) if (!DULL[k] && d[k]) return true; return false; }   /* the meaning gives the word away */
/* the words of a unit; which other words can stand beside one is worked out only when that word is asked */
function fromTerms(u){ var T = (u.terms || []).filter(function(t){ return t.term && t.def && t.def.length <= 230; });
  return T.length < 4 ? [] : T.map(function(t){ return {id:"w:" + t.id, unit:u.id, lesson:"", level:1, from:"word", term:t.term, def:t.def, all:T}; }); }
function others(w){ if (w.far) return w.far; var d = keys(w.def), n = keys(w.term);
  return w.far = w.all.filter(function(b){ if (b.term === w.term) return false; var bd = keys(b.def), bn = keys(b.term); return !hides(b.term, w.def) && !hides(w.term, b.def) && share(n, bn) === 0 && share(d, bd) < .3 && share(bd, d) < .3; }); }
/* can it be a quiz question? Not when the meaning gives the word away, or when fewer than three other words are clearly different */
function canAsk(w){ return !hides(w.term, w.def) && others(w).length > 2; }
/* a fresh question from a glossary entry: new wrong words each time */
function wordQ(w){ var f = others(w).slice(), o = [{t:w.term, ok:true, why:w.def}], i; for (i = 0; i < 3; i++){ var b = f.splice(Math.floor(Math.random() * f.length), 1)[0]; o.push({t:b.term, why:"This means: " + b.def}); }
  return {id:w.id, unit:w.unit, lesson:"", level:1, from:"word", q:"Which word or phrase means this?\n\n" + w.def, options:o}; }
/* Flashcards ask the other way round: the word first, then its meaning */
function wordCard(w){ return {id:w.id, unit:w.unit, lesson:"", level:1, from:"word", q:"What does “" + w.term.replace(/\*/g, "") + "” mean?", options:[{t:w.def, ok:true, why:""}]}; }
function build(units, bank, extra){ var fix = extra && extra.fix || {}, no = {}, out, words = []; (extra && extra.skip || []).forEach(function(id){ no[id] = 1; });
  out = bank.filter(function(q){ return !no[q.id]; }).map(function(q){ var f = fix[q.id]; if (!f || f[0] !== sum(q.q)) return q; var c = {}; for (var k in q) c[k] = q[k]; c.q = f[1]; return c; });
  units.forEach(function(u){ (u.lessons || []).forEach(function(l){ if (!l.quiet) fromTry(l, u.id).forEach(function(q){ if (!no[q.id]) out.push(q); }); }); fromTerms(u).forEach(function(w){ if (!no[w.id]) words.push(w); }); });
  return {bank:out, words:words}; }
var API = {build:build, wordQ:wordQ, wordCard:wordCard, fromTry:fromTry, fromTerms:fromTerms, canAsk:canAsk, leans:leans, sum:sum};
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.ArcadeBank = API;
})(typeof window !== "undefined" ? window : this);
