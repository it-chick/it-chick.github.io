/* IT CHICK Academy · Today's Challenge: which 10 questions (Dec 2026). Used by arcade/index.html (the tile) and arcade/today.html (the game).
   Daily.set() = {d, ids, starter}: questions as "b:<id>", Japanese words the learner missed as "j:<key>"; the same set all day, kept in arcade.todaySet.
   Making a NEW set needs the whole ICA.bank (ICA.loadAll and ArcadeBank); reading today's set doesn't. */
(function(root){
"use strict";
var DAY = 86400000, D = {};
function history7(){
  var st = ICA.load(), now = Date.now(), recent = {}, older = {};
  Object.keys(st.lessons).forEach(function(id){ var s = st.lessons[id], u = id.split("-")[0]; if (!ICA.unitById[u]) return;
    if (s.done && now - s.done < 7*DAY) recent[u] = 1; else if (s.done || s.learn || Object.keys(s.tries || {}).length) older[u] = 1; });
  if (st.last && st.last.lesson){ var u = st.last.lesson.split("-")[0]; if (ICA.unitById[u] && now - (st.last.ts || 0) < 7*DAY) recent[u] = 1; }
  var m = (st.arcade || {}).miss || {}, missed = Object.keys(m).filter(function(k){ return ICA.bankById[k] && now - m[k] < 14*DAY; });
  return {recent:recent, older:older, missed:missed};
}
function build(){
  var st = ICA.load(), h = history7(), used = {}, out = [];
  function take(list, n){ ICA.shuffle(list).forEach(function(q){ if (n > 0 && q && !used[q.id]){ used[q.id] = 1; out.push("b:"+q.id); n--; } }); }
  var rq = ICA.bank.filter(function(q){ return h.recent[q.unit]; }), oq = ICA.bank.filter(function(q){ return h.older[q.unit] && !h.recent[q.unit]; }), mq = h.missed.map(function(id){ return ICA.bankById[id]; });
  take(mq, 3); take(rq, 5); take(oq, 2);
  ICA.shuffle(Object.keys(((st.arcade || {}).jp || {}).missed || {})).slice(0, 2).forEach(function(k){ if (out.length < 10) out.push("j:"+k); });
  take(rq.concat(oq, mq), 10 - out.length);
  var starter = !out.length;
  if (out.length < 10){   // little history yet: the first unit of each chosen track (Digital Foundations if none)
    var tr = st.tracks.length ? st.tracks : ["t1"], first = {};
    ICA.units.forEach(function(u){ if (tr.indexOf(u.track) > -1 && !first[u.track] && ICA.bank.some(function(q){ return q.unit === u.id; })) first[u.track] = u.id; });
    var fu = Object.keys(first).map(function(k){ return first[k]; });
    take(ICA.bank.filter(function(q){ return fu.indexOf(q.unit) > -1; }), 10 - out.length);
    take(ICA.bank, 10 - out.length);
  }
  return {d:ICA.today(), ids:ICA.shuffle(out).slice(0, 10), starter:starter};
}
D.has = function(){ var a = ICA.load().arcade, t = a && a.todaySet; return !!(t && t.d === ICA.today() && t.ids && t.ids.length); };
D.set = function(){ var st = ICA.load(), a = st.arcade = st.arcade || {}; if (!D.has()){ a.todaySet = build(); ICA.save(); } return a.todaySet; };
/* the days in a row and today's best */
D.info = function(){ var dl = (ICA.load().arcade || {}).daily || {}, td = ICA.today(); return {streak: dl.last === td || dl.last === td - DAY ? dl.streak || 0 : 0, best: dl.tb && dl.tb.d === td ? dl.tb.s : null}; };
/* a finished run: counts the day, keeps today's best; returns the days in a row */
D.done = function(score){ var a = ICA.load().arcade, dl = a.daily = a.daily || {}, td = ICA.today(); if (dl.last !== td){ dl.streak = dl.last === td - DAY ? (dl.streak || 0) + 1 : 1; dl.last = td; } if (!dl.tb || dl.tb.d !== td || score > dl.tb.s) dl.tb = {d:td, s:score}; ICA.save(); return dl.streak; };
root.Daily = D;
})(window);
