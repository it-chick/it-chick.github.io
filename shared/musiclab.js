/* IT CHICK Academy · Music Lab (labs/music.html), Dec 2026. Needs engine.js, music.js, score.js.
   Rooms: #tune (Tune Maker), #piano, #rhythm, #ears. A lesson link {lab:"music", room, tune, t, prompt} opens #room=tune&tune=m1u7&p=…
   A tune is kept in the learner's own store, labs.music.tunes[id] = {title,key,scale,beats,bars,bpm,voice,mel:[[start,row,len]],ch:[…],bass,drum,mix,ts}
   (start and len in eighth notes). Deleted tunes stay as {del:1,ts}, so a sync doesn't bring them back (engine.js mergeStores). */
(function(root){
"use strict";
var ICA = root.ICA, M = root.ICAMusic, S = root.ICAScore, L = {}, $ = function(s, e){ return (e || document).querySelector(s); }, esc = ICA.esc;
var LET = "CDEFGAB", NAT = [0,2,4,5,7,9,11];
var KEYS = {C:[60,0], G:[67,1], D:[62,2], F:[65,-1], "B♭":[58,-2], A:[57,3]};                     /* tonic, sharps (+) or flats (−) of the major key */
var MIN = {A:[57,0], E:[64,1], D:[62,-1], G:[67,-2], B:[59,2], C:[60,-3]};
var MAJ = [0,2,4,5,7,9,11], MNR = [0,2,3,5,7,8,10];
var SC = {major:["Bright (major)", MAJ, null], minor:["Shadowy (minor)", MNR, null], five:["Five notes that always fit", MAJ, [0,1,2,4,5]], fivem:["Five notes, darker", MNR, [0,2,3,4,6]]};
function isMin(t){ return t.scale === "minor" || t.scale === "fivem"; }
function keyset(t){ return isMin(t) ? MIN : KEYS; }
function tonic(t){ return (keyset(t)[t.key] || keyset(t)[Object.keys(keyset(t))[0]])[0]; }
/* the grid's rows from low to high: {d: scale step, n: MIDI number, letter, oct} */
function rows(t){ var sc = SC[t.scale] || SC.major, pick = sc[2] || [0,1,2,3,4,5,6], out = [], count = sc[2] ? 8 : 10; for (var o = 0; out.length < count; o++) pick.forEach(function(d){ if (out.length < count) out.push(step(t, d + 7 * o)); }); return out; }
function step(t, d){ var sc = SC[t.scale] || SC.major, o = Math.floor(d / 7), k = ((d % 7) + 7) % 7, n = tonic(t) + sc[1][k] + 12 * o, li = LET.indexOf(t.key.charAt(0)) + d, letter = LET.charAt(((li % 7) + 7) % 7), nat = NAT[LET.indexOf(letter)], acc = ((n - nat) % 12 + 18) % 12 - 6; return {d:d, n:n, letter:letter, acc:acc, oct:Math.floor((n - acc) / 12) - 1}; }
function nm(s){ return s.letter + (s.acc > 0 ? "♯" : s.acc < 0 ? "♭" : ""); }
function abcNote(s){ return s.oct >= 5 ? s.letter.toLowerCase() + new Array(s.oct - 4).join("'") : s.letter + new Array(Math.max(0, 4 - s.oct) + 1).join(","); }   /* the key signature brings the sharps and flats */
function chord(t, d){ var a = step(t, d), b = step(t, d + 2), c = step(t, d + 4), third = b.n - a.n, fifth = c.n - a.n; return {name:nm(a) + (fifth === 6 ? "dim" : third === 3 ? "m" : ""), n:[a.n, b.n, c.n], root:a.n}; }
function choices(t){ return isMin(t) ? [0,2,3,4,5,6] : [0,1,2,3,4,5]; }
L.rows = rows; L.chord = chord;

/* ---------- tune → ABC ---------- */
function pieces(at, len, bar){ var out = [], left = len, p = at; while (left > 0){ var room = bar - p % bar, k = Math.min(left, room); if ([1,2,3,4,6,8].indexOf(k) < 0) k = k > 6 ? 6 : 4; out.push([p, k]); p += k; left -= k; } return out; }
function restPieces(at, len, bar){ var out = [], p = at, left = len; while (left > 0){ var room = bar - p % bar, k; if (p % bar === 0 && left >= bar) k = bar; else if (p % 4 === 0 && left >= 4 && room >= 4 && bar === 8) k = 4; else if (p % 2 === 0 && left >= 2) k = 2; else k = 1; out.push([p, k]); p += k; left -= k; } return out; }
function abc(t){
  var bar = t.beats * 2, total = bar * t.bars, rs = rows(t), mel = t.mel.slice().sort(function(a, b){ return a[0] - b[0]; }), at = 0, ev = [], s = "";
  mel.forEach(function(m){ if (m[0] >= total || !rs[m[1]]) return; if (m[0] > at) restPieces(at, m[0] - at, bar).forEach(function(p){ ev.push([p[0], p[1], "z"]); }); var ps = pieces(m[0], Math.min(m[2], total - m[0]), bar); ps.forEach(function(p, i){ ev.push([p[0], p[1], abcNote(rs[m[1]]), i < ps.length - 1]); }); at = m[0] + Math.min(m[2], total - m[0]); });
  if (at < total) restPieces(at, total - at, bar).forEach(function(p){ ev.push([p[0], p[1], "z"]); });
  ev.forEach(function(e){ var b = e[0] / bar; if (e[0] % bar === 0){ if (b) s += "|" + (b % 4 === 0 ? "\n" : " "); var c = t.ch[b]; if (c !== null && c !== undefined) s += '"' + chord(t, c).name.replace("♯", "#").replace("♭", "b") + '"'; } else if (e[0] % 2 === 0) s += " ";
    s += e[2] + (e[1] === 1 ? "" : e[1]) + (e[3] ? "-" : ""); });
  return "X:1\nT:" + (t.title || "My tune").replace(/[\n%\\]/g, " ") + "\nM:" + t.beats + "/4\nL:1/8\nQ:1/4=" + t.bpm + "\nK:" + t.key.replace("♭", "b") + (isMin(t) ? "m" : "") + "\n" + s + "|]";
}
L.abc = abc;

/* ---------- store ---------- */
function box(){ var s = ICA.load(); s.labs = s.labs || {}; s.labs.music = s.labs.music || {}; s.labs.music.tunes = s.labs.music.tunes || {}; return s.labs.music; }
function fresh(id){ return {id:id || "t" + Date.now().toString(36), title:"My tune", key:"C", scale:"five", beats:4, bars:4, bpm:96, voice:"chip", mel:[], ch:[0,null,null,null], bass:"off", drum:"off", mix:{mel:100, ch:60, bass:80, drum:60}, ts:Date.now()}; }
var T = null, undo = [], len = 2, run = null, room = "tune", timer = 0;
function save(){ T.ts = Date.now(); box().tunes[T.id] = T; box().last = T.id; ICA.save(true); }
function keep(){ undo.push(JSON.stringify(T)); if (undo.length > 60) undo.shift(); }
function change(f){ keep(); f(); save(); paint(); }
/* sliders and the title: one Undo step for each move, not one for each number on the way */
var moving = "";
function slide(k){ if (moving === k) return; moving = k; keep(); var u = $("#tm-undo"); if (u) u.disabled = false; }
function list(){ var x = box().tunes; return Object.keys(x).filter(function(k){ return !x[k].del; }).map(function(k){ return x[k]; }).sort(function(a, b){ return b.ts - a.ts; }); }

/* ---------- playing ---------- */
var DR = {off:null, soft:{4:{low:[0,4], clap:[6], shaker:[0,2,4,6]}, 3:{low:[0], shaker:[2,4]}}, dance:{4:{low:[0,2,4,6], clap:[2,6], shaker:[1,3,5,7]}, 3:{low:[0], clap:[2,4], shaker:[1,3,5]}}, pop:{4:{low:[0,3,4], clap:[2,6], shaker:[0,1,2,3,4,5,6,7]}, 3:{low:[0,3], clap:[4], shaker:[0,1,2,3,4,5]}}};
function events(t){ var bar = t.beats * 2, e = [], rs = rows(t), v = function(k){ return (t.mix[k] || 0) / 100; };
  t.mel.forEach(function(m){ if (rs[m[1]] && m[0] < bar * t.bars) e.push([m[0], t.voice, rs[m[1]].n, m[2], v("mel"), "m"]); });
  for (var b = 0; b < t.bars; b++){ var c = t.ch[b], C = null; for (var q = b; q >= 0 && !C; q--) if (t.ch[q] !== null && t.ch[q] !== undefined) C = chord(t, t.ch[q]);   /* a chord goes on until the next one */
    if (C){ var up = C.n.map(function(n){ while (n > 66) n -= 12; while (n < 52) n += 12; return n; }), lo = C.root; while (lo > 47) lo -= 12; while (lo < 36) lo += 12;
      (t.beats === 3 ? [[0,2]] : [[0,4],[4,4]]).forEach(function(x, i){ up.forEach(function(n){ e.push([b * bar + x[0], "pluck", n, x[1], v("ch") * (i ? 0.45 : 0.6)]); }); });
      if (t.bass === "long") e.push([b * bar, "piano", lo, bar, v("bass")]); else if (t.bass === "steps") for (var k = 0; k < t.beats; k++) e.push([b * bar + k * 2, "piano", k % 2 ? lo + 7 + (C.n[2] - C.n[0] === 6 ? -1 : 0) : lo, 1.6, v("bass") * (k ? 0.8 : 1)]); }
    var d = DR[t.drum] && DR[t.drum][t.beats]; if (d) Object.keys(d).forEach(function(w){ d[w].forEach(function(s){ e.push([b * bar + s, "drum", w, 1, v("drum") * (w === "shaker" ? 0.6 : 0.8)]); }); }); }
  return e.sort(function(a, b){ return a[0] - b[0]; }); }
L.events = events;
function play(btn){ if (run){ S.stop(); return; } if (!M.level()) ICA.toast("The sound is off. Turn it up in Settings → Sound effects.");
  run = S.begin(btn, function(){ run = null; head(-1); }); var me = run, sec = 60 / T.bpm / 2, t0 = M.now() + 0.12, bar = T.beats * 2, n = 0, total = T.bars * bar;
  (function next(){ if (run !== me) return; var ev = events(T), loop = Math.floor(n / T.bars), b = n % T.bars, base = t0 + n * bar * sec; if (loop > 0 && !box().loop){ me.tm.push(setTimeout(function(){ if (run === me) S.stop(); }, 700)); return; }
    ev.forEach(function(x){ if (x[0] >= b * bar && x[0] < (b + 1) * bar) me.v.push(S.sound(x[1], x[2], base + (x[0] - b * bar) * sec, x[3] * sec * 0.95, x[4])); });
    for (var s = 0; s < bar; s++) (function(s){ me.tm.push(setTimeout(function(){ if (run === me) head(b * bar + s); }, (base + s * sec - M.now()) * 1000)); })(s);
    if (me.v.length > 400) me.v.splice(0, 200); n++; sec = 60 / T.bpm / 2; me.tm.push(setTimeout(next, Math.max(0, (t0 + n * bar * sec - M.now() - 0.25) * 1000))); })(); }
function head(c){ ICA.$$(".tm-h", document).forEach(function(x){ x.classList.toggle("now", +x.getAttribute("data-c") === c); }); if (c >= 0){ var h = $('.tm-h[data-c="' + c + '"]'), sc = $(".tm-scroll"); if (h && sc && (h.offsetLeft - sc.scrollLeft > sc.clientWidth - 60 || h.offsetLeft < sc.scrollLeft + 40)) sc.scrollLeft = h.offsetLeft - 60; } }

/* ---------- drawing the Tune Maker ---------- */
function opt(v, t, cur){ return '<option value="' + esc(v) + '"' + (String(v) === String(cur) ? " selected" : "") + '>' + esc(t) + '</option>'; }
function tuneRoom(){
  var h = hash(); if (!T || (h.tune && h.tune !== T.id)){ var id = h.tune || box().last, old = id && box().tunes[id]; T = old && !old.del ? old : fresh(h.tune); undo = []; if (!old || old.del) save(); }
  app().innerHTML = nav() + (h.p ? '<div class="callout key"><b class="h">' + esc(h.t || "Your task") + '</b>' + ICA.md(h.p) + (h.from ? '<p><a href="../quests/index.html#' + esc(h.from) + '">← Back to the lesson</a></p>' : "") + '</div>' : "") +
    '<div class="tm-top"><label class="tm-title"><span class="sr">Name of your tune</span><input id="tm-title" maxlength="40" autocomplete="off"></label><button type="button" class="btn primary" id="tm-play">▶ Play</button><button type="button" class="btn" id="tm-loop" aria-pressed="false" title="Play again and again">↻ Loop</button></div>' +
    '<div class="tm-set"><label>Notes<select id="tm-scale">' + Object.keys(SC).map(function(k){ return opt(k, SC[k][0]); }).join("") + '</select></label><label>Home note<select id="tm-key"></select></label><label>Beats in a bar<select id="tm-beats">' + opt(4, "4") + opt(3, "3 (like a waltz)") + '</select></label><label>Length<select id="tm-bars">' + [4,8,12,16].map(function(n){ return opt(n, n + " bars"); }).join("") + '</select></label><label>Sound<select id="tm-voice">' + [["chip","8-bit"],["piano","Piano"],["pluck","Plucked string"],["flute","Flute"],["gong","Bells"]].map(function(v){ return opt(v[0], v[1]); }).join("") + '</select></label><label>Speed <output id="tm-bpmo"></output><input type="range" id="tm-bpm" min="50" max="180" step="2"></label></div>' +
    '<h2>1. Your melody</h2><p class="muted">Tap a box to place a note. Tap the note again to remove it. Low notes are at the bottom.</p><div class="tm-len" role="group" aria-label="Length of the next note">' + [[1,"½ beat"],[2,"1 beat"],[4,"2 beats"],[8,"4 beats"]].map(function(x){ return '<button type="button" class="btn small" data-len="' + x[0] + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<div class="tm-grid"></div><div class="mp-ctl"><button type="button" class="btn small" id="tm-undo">↶ Undo</button><button type="button" class="btn small" id="tm-dice">🎲 Surprise me</button><button type="button" class="btn small" id="tm-clear">Clear the notes</button></div>' +
    '<h2>2. Chords, bass and drums</h2><p class="muted">Choose a chord for each bar, under the grid. A chord goes on until the next one. The home chord makes a good beginning and end.</p><div class="tm-set"><label>Bass<select id="tm-bass">' + opt("off", "No bass") + opt("long", "Long notes") + opt("steps", "One on every beat") + '</select></label><label>Drums<select id="tm-drum">' + opt("off", "No drums") + opt("soft", "Soft") + opt("pop", "Pop") + opt("dance", "Dance") + '</select></label></div>' +
    '<h2>3. The mix</h2><div class="tm-mix">' + [["mel","Melody"],["ch","Chords"],["bass","Bass"],["drum","Drums"]].map(function(m){ return '<label>' + m[1] + '<input type="range" min="0" max="140" step="5" data-mix="' + m[0] + '"></label>'; }).join("") + '</div>' +
    '<h2>4. Your sheet music</h2><p class="muted">It writes itself while you work. Tap a note to hear it.</p><div id="tm-sheet"></div><div class="mp-ctl"><button type="button" class="btn small" id="tm-print">🖨 Print or save as PDF</button><button type="button" class="btn small" id="tm-abc">Copy as ABC text</button></div><p class="small muted">Other music programs can read ABC text.</p>' +
    '<h2>Your tunes</h2><div class="tm-list"></div><div class="mp-ctl"><button type="button" class="btn small primary" id="tm-new">+ New tune</button></div><p class="small muted">Tunes are saved on this device, and in your Google Drive if sync is on.</p>';
  paint(); }
function grid(){ var rs = rows(T), bar = T.beats * 2, n = bar * T.bars, on = {}, h = '<div class="tm-scroll"><div class="tm-in" style="--n:' + n + ';--b:' + bar + '"><div class="tm-r tm-hr"><b></b>'; T.mel.forEach(function(m){ for (var k = 0; k < m[2]; k++) on[m[1] + "." + (m[0] + k)] = k ? 2 : 1; });
  for (var c = 0; c < n; c++) h += '<span class="tm-h' + (c % bar ? "" : " b1") + '" data-c="' + c + '">' + (c % 2 ? "" : c / 2 % T.beats + 1) + '</span>'; h += '</div>';
  for (var r = rs.length - 1; r >= 0; r--){ h += '<div class="tm-r' + (rs[r].d % 7 === 0 ? " home" : "") + '"><b>' + nm(rs[r]) + '</b>'; for (c = 0; c < n; c++){ var o = on[r + "." + c]; h += '<button type="button" class="tm-c' + (c % bar ? c % 2 ? "" : " beat" : " b1") + (o ? o === 1 ? " on" : " on more" : "") + (o && on[r + "." + (c + 1)] !== 2 ? " end" : "") + '" data-r="' + r + '" data-c="' + c + '" aria-label="' + nm(rs[r]) + ", bar " + (Math.floor(c / bar) + 1) + ", beat " + (Math.floor(c % bar / 2) + 1) + (c % 2 ? " and a half" : "") + (o ? ", note" : "") + '"' + (o === 2 ? ' tabindex="-1"' : "") + '></button>'; } h += '</div>'; }
  h += '<div class="tm-r tm-ch"><b></b>'; for (var b = 0; b < T.bars; b++) h += '<label><span class="sr">Chord in bar ' + (b + 1) + '</span><select data-ch="' + b + '">' + opt("", b ? "same chord" : "no chord", T.ch[b] === null || T.ch[b] === undefined ? "" : T.ch[b]) + choices(T).map(function(d){ return opt(d, chord(T, d).name + (d ? "" : " (home)"), T.ch[b]); }).join("") + '</select></label>'; return h + '</div></div></div>'; }
function paint(){ var g = $(".tm-grid"); if (!g) return; var sc = $(".tm-scroll"), x = sc ? sc.scrollLeft : 0; g.innerHTML = grid(); $(".tm-scroll").scrollLeft = x;
  if (document.activeElement !== $("#tm-title")) $("#tm-title").value = T.title; $("#tm-key").innerHTML = Object.keys(keyset(T)).map(function(k){ return opt(k, k, T.key); }).join("");
  [["scale",T.scale],["beats",T.beats],["bars",T.bars],["voice",T.voice],["bass",T.bass],["drum",T.drum],["bpm",T.bpm]].forEach(function(p){ $("#tm-" + p[0]).value = p[1]; }); $("#tm-bpmo").textContent = T.bpm;
  ICA.$$("[data-mix]").forEach(function(i){ i.value = T.mix[i.getAttribute("data-mix")]; }); ICA.$$("[data-len]").forEach(function(b){ b.setAttribute("aria-pressed", +b.getAttribute("data-len") === len); }); $("#tm-loop").setAttribute("aria-pressed", !!box().loop); $("#tm-undo").disabled = !undo.length;
  $(".tm-list").innerHTML = list().map(function(t){ return '<div class="tm-item' + (t.id === T.id ? " cur" : "") + '"><button type="button" class="tm-open" data-open="' + esc(t.id) + '"><b>' + esc(t.title || "My tune") + '</b><span>' + t.bars + " bars, " + t.mel.length + (t.mel.length === 1 ? " note" : " notes") + '</span></button><button type="button" class="btn small" data-del="' + esc(t.id) + '" aria-label="Delete ' + esc(t.title || "My tune") + '">Delete</button></div>'; }).join("");
  clearTimeout(timer); timer = setTimeout(sheet, 350); }
function sheet(){ var s = $("#tm-sheet"); if (s) s.innerHTML = S.html({score:abc(T), alt:"Your tune as sheet music: " + (T.title || "My tune") + ", " + T.bars + " bars", bpm:T.bpm, play:true, voice:T.voice}); }
function put(r, c){ var hit = T.mel.filter(function(m){ return m[1] === r && c >= m[0] && c < m[0] + m[2]; })[0], total = T.beats * 2 * T.bars;
  change(function(){ if (hit){ T.mel = T.mel.filter(function(m){ return m !== hit; }); return; } var l = Math.min(len, total - c);
    T.mel = T.mel.filter(function(m){ return m[0] < c || m[0] >= c + l; }).map(function(m){ return m[0] < c && m[0] + m[2] > c ? [m[0], m[1], c - m[0]] : m; }); T.mel.push([c, r, l]); }); if (!hit && !run) S.sound(T.voice, rows(T)[r].n, M.now() + 0.01, 0.35, 0.9); }
/* a small starter that usually sounds good: steps more than leaps, a second half that answers the first, and home at the end */
function dice(){ var n = rows(T).length, bar = T.beats * 2, R = function(k){ return Math.floor(Math.random() * k); }, RH = T.beats === 4 ? [[2,2,2,2],[2,1,1,4],[4,2,2],[3,1,2,2],[1,1,2,4]] : [[2,2,2],[4,2],[2,1,1,2],[3,1,2]], home = SC[T.scale][2] ? 5 : 7;
  change(function(){ var one = [], p = 2 + R(3); T.mel = []; for (var b = 0; b < T.bars; b++){ var c = b * bar, last = b === T.bars - 1, copy = b % 4 === 2 && one.length, line = []; if (copy){ one.forEach(function(m){ T.mel.push([m[0] - m[3] * bar + c, m[1], m[2]]); }); p = one[one.length - 1][1]; continue; }
      if (last){ T.mel.push([c, p > home / 2 ? home : 0, T.beats === 4 ? 8 : 6]); break; } RH[R(RH.length)].forEach(function(l){ p = Math.max(0, Math.min(n - 1, p + [-1,-1,1,1,2,-2,0][R(7)])); line.push([c, p, l]); c += l; }); T.mel = T.mel.concat(line); if (b % 4 === 0) one = line.map(function(m){ return m.concat(b); }); }
    var P = isMin(T) ? [[0,5,2,6],[0,3,5,4]] : [[0,5,3,4],[0,3,0,4],[0,4,5,3]], q = P[R(P.length)]; T.ch = []; for (b = 0; b < T.bars; b++) T.ch.push(b === T.bars - 1 ? 0 : q[b % 4]); if (T.bass === "off") T.bass = "long"; }); }

/* ---------- the other rooms ---------- */
function pianoRoom(){ app().innerHTML = nav() + '<h1>Free piano</h1><p class="muted">All 88 keys. Play what you like, with as many fingers as you like.</p>' + M.html({range:"full", start:"C4", say:"Slide the gold frame to travel. Tap **Big piano** to fill your screen."}); }
var RL = [["Just the beat", [[2],[2]], 0], ["Long and short", [[2],[4],[2,2]], 0], ["Eighth notes", [[2],[1,1],[4]], 0], ["With rests", [[2],[1,1],[-2],[4]], 0], ["Off the beat", [[2],[1,1],[3,1],[1,2,1],[-1,1]], 0]], rl = 0, rb = 4;
function rhythm(){ var bar = rb * 2, out = [], b; for (b = 0; b < 2; b++){ var left = bar, s = [], first = true; while (left > 0){ var o = RL[rl][1].filter(function(g){ var k = g.reduce(function(a, x){ return a + Math.abs(x); }, 0); return k <= left && !(first && b === 0 && g[0] < 0); }), g = o[Math.floor(Math.random() * o.length)]; s.push(g.map(function(x){ return (x < 0 ? "z" : "B") + (Math.abs(x) === 1 ? "" : Math.abs(x)); }).join("")); left -= g.reduce(function(a, x){ return a + Math.abs(x); }, 0); first = false; } out.push(s.join(" ")); }
  return "M:" + rb + "/4\nL:1/8\nK:C clef=perc stafflines=1\n" + out.join("|") + "|]"; }
L.rhythm = function(l, b){ rl = l; rb = b; return rhythm(); };
function rhythmRoom(){ var st = box(), bpm = st.rbpm || 72; app().innerHTML = nav() + '<h1>Rhythm room</h1><p class="muted">Read it, hear it, tap it. There’s a new rhythm every time.</p><div class="tm-set"><label>Level<select id="rr-l">' + RL.map(function(x, i){ return opt(i, (i + 1) + ". " + x[0], rl); }).join("") + '</select></label><label>Beats in a bar<select id="rr-b">' + [4,3,2].map(function(n){ return opt(n, n, rb); }).join("") + '</select></label><label>Speed<select id="rr-s">' + [[54,"Slow"],[72,"Medium"],[92,"Fast"],[112,"Very fast"]].map(function(x){ return opt(x[0], x[1], bpm); }).join("") + '</select></label></div>' + S.tapHTML({tap:rhythm(), bpm:bpm, alt:"A two-bar rhythm to tap. Press Hear it to listen first."}) + '<div class="mp-ctl"><button type="button" class="btn" id="rr-new">New rhythm</button></div><p class="small muted" id="rr-n"></p>';
  var n = $("#rr-n"), show = function(){ n.textContent = st.rhythms ? st.rhythms + (st.rhythms === 1 ? " rhythm" : " rhythms") + " tapped right so far." : ""; }; show(); $(".mtap")._done = function(g){ if (g.pass){ st.rhythms = (st.rhythms || 0) + 1; ICA.save(true); show(); } }; }
var EAR = {
  height:["Higher or lower?", function(){ var a = 55 + R(20), d = (1 + R(9)) * (R(2) ? 1 : -1); return {seq:[[a,1.2],[a + d,1.6]], a:d > 0 ? 0 : 1, o:["The second note is higher","The second note is lower"], why:"It moved by " + Math.abs(d) + (Math.abs(d) === 1 ? " key" : " keys") + " on the piano, black keys included."}; }],
  chord:["Major or minor?", function(){ var r = 55 + R(10), m = R(2); return {seq:[[[r, r + (m ? 3 : 4), r + 7],2.5]], a:m, o:["Major chord","Minor chord"], why:"Only the middle note is different. In a minor chord, it’s one key lower."}; }],
  same:["Same or different?", function(){ var p = [0], i, sc = [0,2,4,5,7,9,12], d = R(2); for (i = 0; i < 4; i++) p.push(Math.max(0, Math.min(6, p[i] + [-2,-1,1,2][R(4)]))); var q = p.slice(), k = 1 + R(3); if (d) q[k] = q[k] > 2 ? q[k] - 2 : q[k] + 2; var f = function(z){ return z.map(function(x){ return [60 + sc[x], 0.7]; }); }; return {seq:f(p).concat([[null,1]], f(q)), a:d, o:["The two tunes are the same","One note is different"], why:d ? "Note " + (k + 1) + " changed." : "All five notes were the same."}; }],
  step:["How far apart?", function(){ var iv = [[2,"A step (2 keys)"],[4,"A major third (4 keys)"],[7,"A fifth (7 keys)"],[12,"An octave (12 keys)"]], k = R(4), a = 55 + R(8); return {seq:[[a,1],[a + iv[k][0],1],[[a, a + iv[k][0]],2]], a:k, o:iv.map(function(x){ return x[1]; }), why:"You heard both notes one after the other, and then together."}; }]};
function R(n){ return Math.floor(Math.random() * n); }
var ear = "height", eq = null, en = 0, er = 0;
function earRoom(){ eq = EAR[ear][1](); app().innerHTML = nav() + '<h1>Ear training</h1><p class="muted">Five short questions at a time. Listen as often as you like.</p><div class="tm-set"><label>Practice<select id="er-k">' + Object.keys(EAR).map(function(k){ return opt(k, EAR[k][0], ear); }).join("") + '</select></label></div><p><b>Question ' + (en + 1) + ' of 5</b></p>' + S.hearHTML([{t:"Listen", seq:eq.seq, bpm:100}]) + '<div class="opts">' + eq.o.map(function(o, i){ return '<button type="button" class="opt" data-ear="' + i + '"><span class="mk" aria-hidden="true"></span><span>' + esc(o) + '</span></button>'; }).join("") + '</div><div id="er-f"></div>'; }
function earAnswer(b){ var i = +b.getAttribute("data-ear"), ok = i === eq.a; ICA.$$("[data-ear]").forEach(function(x){ x.disabled = true; if (+x.getAttribute("data-ear") === eq.a) x.classList.add("right"); }); if (!ok) b.classList.add("wrong"); er += ok ? 1 : 0; en++; $("#er-f").innerHTML = '<div class="fb ' + (ok ? "ok" : "no") + '" role="status"><b>' + (ok ? "Correct." : "Not this time.") + '</b><div>' + esc(eq.why) + (en >= 5 ? " <b>" + er + " of 5</b> in this round." : "") + '</div></div><div class="mp-ctl"><button type="button" class="btn primary" id="er-next">' + (en >= 5 ? "New round" : "Next question") + '</button></div>'; $("#er-next").focus(); if (en >= 5){ var s = box(); s.ears = (s.ears || 0) + 1; ICA.save(true); } }

/* ---------- page ---------- */
var ROOMS = [["tune","🎼 Tune Maker"],["piano","🎹 Piano"],["rhythm","🥁 Rhythm"],["ears","👂 Ears"]];
function app(){ return document.getElementById("app"); }
function nav(){ return '<nav class="tm-nav" aria-label="Rooms in the Music Lab">' + ROOMS.map(function(r){ return '<a href="#' + r[0] + '"' + (r[0] === room ? ' aria-current="page"' : "") + '>' + r[1] + '</a>'; }).join("") + '</nav>'; }
function hash(){ var h = location.hash.slice(1), o = {}; if (h.indexOf("=") < 0){ o.room = h; return o; } h.split("&").forEach(function(p){ var i = p.indexOf("="); try { o[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1)); } catch(e){} }); return o; }
function go(){ S.stop(); run = null; var r = hash().room || "tune"; room = ROOMS.some(function(x){ return x[0] === r; }) ? r : "tune"; en = er = 0; ({tune:tuneRoom, piano:pianoRoom, rhythm:rhythmRoom, ears:earRoom})[room](); window.scrollTo(0, 0); }
document.addEventListener("click", function(e){ var t = e.target.closest && e.target.closest("button"); if (!t) return; var d = t.dataset;
  if (t.classList.contains("tm-c")) return put(+d.r, +d.c); if (d.len){ len = +d.len; return paint(); } if (d.ear !== undefined) return earAnswer(t);
  if (d.open){ S.stop(); T = box().tunes[d.open]; undo = []; box().last = T.id; ICA.save(true); if (hash().tune && hash().tune !== T.id) location.hash = "tune"; else tuneRoom(); return window.scrollTo(0, 0); }
  if (d.del){ if (t.textContent !== "Really delete?"){ t.textContent = "Really delete?"; return setTimeout(function(){ if (t.isConnected) t.textContent = "Delete"; }, 4000); } S.stop(); box().tunes[d.del] = {del:1, ts:Date.now()}; if (T.id === d.del){ T = list()[0] || fresh(); undo = []; } save(); return paint(); }
  switch (t.id){ case "tm-play": return play(t); case "tm-loop": box().loop = box().loop ? 0 : 1; ICA.save(true); return paint(); case "tm-undo": moving = ""; if (undo.length){ T = JSON.parse(undo.pop()); save(); paint(); } return; case "tm-dice": return dice(); case "tm-clear": return change(function(){ T.mel = []; });
    case "tm-new": S.stop(); T = fresh(); undo = []; save(); if (hash().tune) location.hash = "tune"; else tuneRoom(); return window.scrollTo(0, 0);
    case "tm-print": S.stop(); sheet(); return S.draw($("#tm-sheet .mscore")).then(function(){ window.print(); }); case "tm-abc": return navigator.clipboard.writeText(abc(T)).then(function(){ ICA.toast("Copied."); }, function(){ ICA.toast("Your browser didn’t allow copying."); });
    case "rr-new": return rhythmRoom(); case "er-next": if (en >= 5) en = er = 0; return earRoom(); } });
document.addEventListener("change", function(e){ var t = e.target, v = t.value, k = {"tm-scale":"scale","tm-key":"key","tm-voice":"voice","tm-bass":"bass","tm-drum":"drum"}[t.id];
  if (k) return change(function(){ var n = rows(T).length; T[k] = v; if (k === "scale"){ if (!keyset(T)[T.key]) T.key = Object.keys(keyset(T))[0]; var m = rows(T).length; if (m !== n) T.mel.forEach(function(x){ x[1] = Math.min(m - 1, Math.round(x[1] * (m - 1) / (n - 1))); }); T.ch = T.ch.map(function(c){ return choices(T).indexOf(c) < 0 ? null : c; }); if (T.ch[0] === null) T.ch[0] = 0; } });
  if (t.id === "tm-beats" || t.id === "tm-bars") return change(function(){ var old = T.beats * 2; if (t.id === "tm-bars") T.bars = +v; else { T.beats = +v; var nw = T.beats * 2; T.mel = T.mel.filter(function(m){ return m[0] % old < nw; }).map(function(m){ var b = Math.floor(m[0] / old), p = m[0] % old; return [b * nw + p, m[1], Math.min(m[2], nw - p)]; }); } T.mel = T.mel.filter(function(m){ return m[0] < T.beats * 2 * T.bars; }); T.ch = T.ch.slice(0, T.bars); while (T.ch.length < T.bars) T.ch.push(null); });
  if (t.dataset.ch !== undefined) return change(function(){ T.ch[+t.dataset.ch] = v === "" ? null : +v; });
  if (t.id === "rr-l"){ rl = +v; return rhythmRoom(); } if (t.id === "rr-b"){ rb = +v; return rhythmRoom(); } if (t.id === "rr-s"){ box().rbpm = +v; ICA.save(true); return rhythmRoom(); } if (t.id === "er-k"){ ear = v; en = er = 0; return earRoom(); }
  if (t.id === "tm-title") moving = ""; if (t.id === "tm-bpm" || t.dataset.mix){ moving = ""; save(); sheet(); } });
document.addEventListener("input", function(e){ var t = e.target; if (t.id === "tm-title"){ slide("title"); T.title = t.value; save(); clearTimeout(timer); timer = setTimeout(sheet, 700); } else if (t.id === "tm-bpm"){ slide("bpm"); T.bpm = +t.value; $("#tm-bpmo").textContent = T.bpm; } else if (t.dataset && t.dataset.mix){ slide(t.dataset.mix); T.mix[t.dataset.mix] = +t.value; }; });
root.addEventListener("hashchange", go);
L.start = go; L.fresh = fresh; root.MusicLab = L;
})(window);
