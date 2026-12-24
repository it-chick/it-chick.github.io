/* IT CHICK Academy · Music Lab (labs/music.html), rebuilt 24 Dec 2026 for complete beginners. Needs engine.js, music.js, score.js, chickpix.js.
   Rooms: #tune (Tune Maker), #piano, #rhythm, #ears. A lesson link {lab:"music", room, tune, t, prompt} opens #room=tune&tune=m1u7&p=…
   The Tune Maker opens with a tune that is ready to play. The strip at the top always shows the whole tune; under it, one step at a time:
   beat, melody, chords, sheet music. Everything else is under "More options".
   A tune is kept in the learner's own store, labs.music.tunes[id] = {title,key,scale,beats,bars,bpm,voice,mel:[[start,row,len]],ch:[…],bass,drum,dr,mix,ts}
   (start and len in eighth notes; drum "own" = the learner's beat in dr:{low:[…],clap:[…],shaker:[…]}, one bar that repeats).
   Deleted tunes stay as {del:1,ts}, so a sync doesn't bring them back (engine.js mergeStores). */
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
/* the tune that greets a new visitor: saved only when they change it */
function hello(){ return Object.assign(fresh(), {title:"Good morning", bpm:104, ch:[0,5,3,0], bass:"long", drum:"soft",
  mel:[[0,2,2],[2,3,2],[4,4,1],[5,3,1],[6,2,2], [8,5,2],[10,4,1],[11,5,1],[12,4,4], [16,4,2],[18,3,1],[19,4,1],[20,5,2],[22,6,2], [24,5,6]]}); }
var T = null, undo = [], len = 2, run = null, room = "tune", timer = 0, now = "beat", pg = 0, cb = 0, follow = true, diced = "", wav = null;
function save(){ T.ts = Date.now(); box().tunes[T.id] = T; box().last = T.id; ICA.save(true); }
function keep(){ undo.push(JSON.stringify(T)); if (undo.length > 60) undo.shift(); }
function change(f){ keep(); f(); save(); paint(); }
/* sliders and the title: one Undo step for each move, not one for each number on the way */
var moving = "";
function slide(k){ if (moving === k) return; moving = k; keep(); var u = $("#tm-undo"); if (u) u.disabled = false; }
function list(){ var x = box().tunes; return Object.keys(x).filter(function(k){ return !x[k].del; }).map(function(k){ return x[k]; }).sort(function(a, b){ return b.ts - a.ts; }); }
function blank(t){ return !t.mel.length && (t.drum === "off" || !t.drum); }
function looping(){ return box().loop !== 0; }   /* on, unless the learner turned it off */

/* ---------- playing ---------- */
var DR = {off:null, soft:{4:{low:[0,4], clap:[6], shaker:[0,2,4,6]}, 3:{low:[0], shaker:[2,4]}}, dance:{4:{low:[0,2,4,6], clap:[2,6], shaker:[1,3,5,7]}, 3:{low:[0], clap:[2,4], shaker:[1,3,5]}}, pop:{4:{low:[0,3,4], clap:[2,6], shaker:[0,1,2,3,4,5,6,7]}, 3:{low:[0,3], clap:[4], shaker:[0,1,2,3,4,5]}}};
var DW = [["shaker","Tick"],["clap","Clap"],["low","Boom"]];
function beat(t){ return t.drum === "own" ? t.dr || {} : (DR[t.drum] && DR[t.drum][t.beats]) || {}; }
function chordAt(t, b){ for (var q = b; q >= 0; q--) if (t.ch[q] !== null && t.ch[q] !== undefined) return t.ch[q]; return null; }   /* a chord goes on until the next one */
function events(t){ var bar = t.beats * 2, e = [], rs = rows(t), v = function(k){ return (t.mix[k] || 0) / 100; }, d = beat(t);
  t.mel.forEach(function(m){ if (rs[m[1]] && m[0] < bar * t.bars) e.push([m[0], t.voice, rs[m[1]].n, m[2], v("mel"), "m"]); });
  for (var b = 0; b < t.bars; b++) (function(b){ var c = chordAt(t, b), C = c === null ? null : chord(t, c);
    if (C){ var up = C.n.map(function(n){ while (n > 66) n -= 12; while (n < 52) n += 12; return n; }), lo = C.root; while (lo > 47) lo -= 12; while (lo < 36) lo += 12;
      (t.beats === 3 ? [[0,2]] : [[0,4],[4,4]]).forEach(function(x, i){ up.forEach(function(n){ e.push([b * bar + x[0], "pluck", n, x[1], v("ch") * (i ? 0.45 : 0.6)]); }); });
      if (t.bass === "long") e.push([b * bar, "piano", lo, bar, v("bass")]); else if (t.bass === "steps") for (var k = 0; k < t.beats; k++) e.push([b * bar + k * 2, "piano", k % 2 ? lo + 7 + (C.n[2] - C.n[0] === 6 ? -1 : 0) : lo, 1.6, v("bass") * (k ? 0.8 : 1)]); }
    Object.keys(d).forEach(function(w){ d[w].forEach(function(s){ if (s < bar) e.push([b * bar + s, "drum", w, 1, v("drum") * (w === "shaker" ? 0.6 : 0.8)]); }); }); })(b);
  return e.sort(function(a, b){ return a[0] - b[0]; }); }
L.events = events;
var MUTE = "The sound is off. Turn it up in Settings → Sound effects.";
function play(){ if (run){ S.stop(); return; } if (blank(T)){ ICA.toast("This tune is empty. Tap some boxes first, or press Surprise me."); return; } if (!M.level()) ICA.toast(MUTE);
  follow = true; run = S.begin($("#tm-play"), function(){ run = null; head(-1); }); var me = run, sec = 60 / T.bpm / 2, t0 = M.now() + 0.12, bar = T.beats * 2, n = 0;
  (function next(){ if (run !== me) return; var ev = events(T), loop = Math.floor(n / T.bars), b = n % T.bars, base = t0 + n * bar * sec; if (loop > 0 && b === 0 && !looping()){ me.tm.push(setTimeout(function(){ if (run === me) S.stop(); }, 700)); return; }
    if (bar !== T.beats * 2){ S.stop(); return; }
    ev.forEach(function(x){ if (x[0] >= b * bar && x[0] < (b + 1) * bar) me.v.push(S.sound(x[1], x[2], base + (x[0] - b * bar) * sec, x[3] * sec * 0.95, x[4])); });
    for (var s = 0; s < bar; s++) (function(s){ me.tm.push(setTimeout(function(){ if (run === me) head(b * bar + s); }, (base + s * sec - M.now()) * 1000)); })(s);
    if (me.v.length > 400) me.v.splice(0, 200); n++; var was = sec; sec = 60 / T.bpm / 2; t0 += n * bar * (was - sec); me.tm.push(setTimeout(next, Math.max(0, (t0 + n * bar * sec - M.now() - 0.25) * 1000))); })(); }
/* c = the eighth note that sounds now, or -1: moves the line and the chick, and turns the page */
function head(c){ var bar = T.beats * 2, total = bar * T.bars, st = $(".ts"); if (!st) return; var b = Math.floor(c / bar);
  if (c >= 0 && follow && now === "melody" && (b < pg || b >= pg + per())){ pg = b - b % per(); drawStep(); }
  ICA.$$(".tm-h").forEach(function(x){ x.classList.toggle("now", c >= 0 && (x.dataset.c !== undefined ? +x.dataset.c === c : +x.dataset.q === c % bar)); }); ICA.$$("[data-cb]").forEach(function(x){ x.classList.toggle("now", c >= 0 && +x.dataset.cb === b); });
  st.classList.toggle("go", c >= 0); st.style.setProperty("--x", Math.max(0, c) / total); st.style.setProperty("--w", 1 / total); var on = c < 0 ? null : T.mel.filter(function(m){ return m[0] <= c && c < m[0] + m[2]; })[0];
  st.style.setProperty("--y", on ? (on[1] + 1) / rows(T).length : 0); var k = $(".ts-chick"); if (k){ var hop = on && on[0] === c; k.classList.toggle("up", !!hop); chick(k, c < 0 ? "chick" : hop ? "wings" : c % 4 < 2 ? "step" : "happy"); } }
function chick(cv, name){ var P = root.ChickPix; if (!P || cv._n === name) return; cv._n = name; var sp = P.sprites()[name], g = cv.getContext("2d"); cv.width = sp.width; cv.height = sp.height; g.drawImage(sp, 0, 0); }

/* ---------- drawing the Tune Maker ---------- */
function opt(v, t, cur){ return '<option value="' + esc(v) + '"' + (String(v) === String(cur) ? " selected" : "") + '>' + esc(t) + '</option>'; }
function chips(attr, cur, a, name){ return '<div class="tm-chips" role="group" aria-label="' + esc(name) + '">' + a.map(function(x){ return '<button type="button" class="chipb" data-' + attr + '="' + x[0] + '" aria-pressed="' + (String(cur) === String(x[0])) + '">' + x[1] + '</button>'; }).join("") + '</div>'; }
var STEPS = [["beat","Beat"],["melody","Melody"],["chords","Chords"],["sheet","Sheet music"]];
function tuneRoom(){
  var h = hash(); if (h.room === "hello"){ T = hello(); undo = []; }
  else if (!T || (h.tune && h.tune !== T.id)){ var id = h.tune || box().last, old = id && box().tunes[id]; if (old && old.del) old = null; if (!h.tune && old && blank(old) && old.title === "My tune") old = list().filter(function(t){ return !blank(t); })[0]; T = old || (h.tune ? fresh(h.tune) : hello()); undo = []; if (h.tune && !old) save(); }
  now = h.tune ? "melody" : "beat"; pg = cb = 0;
  app().innerHTML = nav() + '<h1 class="sr">Tune Maker</h1>' + (h.p ? '<div class="callout key"><b class="h">' + esc(h.t || "Your task") + '</b>' + ICA.md(h.p) + (h.from ? '<p><a href="../quests/index.html#' + esc(h.from) + '">← Back to the lesson</a></p>' : "") + '</div>' : "") +
    '<div class="tm-top"><label class="tm-title"><span class="sr">Name of your tune</span><input id="tm-title" maxlength="40" autocomplete="off"></label><button type="button" class="btn small" id="tm-loop" aria-pressed="false" title="Play again and again">↻ Loop</button></div>' +
    '<div class="ts"></div><div class="tm-go"><button type="button" class="btn primary" id="tm-play">▶ Play</button><button type="button" class="btn" id="tm-dice">🎲 Surprise me</button></div>' +
    '<div class="tm-steps" role="group" aria-label="Steps">' + STEPS.map(function(s, i){ return '<button type="button" data-step="' + s[0] + '"><span>' + (i + 1) + '</span><b>' + s[1] + '</b></button>'; }).join("") + '</div><section class="tm-step"></section>' +
    '<details class="tm-more"><summary>More options</summary><p class="small muted">You don’t need these to make a good tune.</p><div class="tm-set"><label>Length<select id="tm-bars">' + [4,8,12,16].map(function(n){ return opt(n, n + " bars"); }).join("") + '</select></label><label>Speed <output id="tm-bpmo"></output><input type="range" id="tm-bpm" min="50" max="180" step="2"></label><label>Notes<select id="tm-scale">' + Object.keys(SC).map(function(k){ return opt(k, SC[k][0]); }).join("") + '</select></label><label>Home note<select id="tm-key"></select></label><label>Beats in a bar<select id="tm-beats">' + opt(4, "4") + opt(3, "3 (like a waltz)") + '</select></label></div>' +
    '<h3>The mix</h3><p class="small muted">How loud each part is.</p><div class="tm-mix">' + [["mel","Melody"],["ch","Chords"],["bass","Bass"],["drum","Drums"]].map(function(m){ return '<label>' + m[1] + '<input type="range" min="0" max="140" step="5" data-mix="' + m[0] + '"></label>'; }).join("") + '</div></details>' +
    '<h2>Keep your tune</h2><p class="muted">It saves by itself on this device, and in your Google Drive if sync is on. You can also take it with you:</p><div class="tm-take"><button type="button" class="btn" id="tm-wav">⤓ Sound file</button>' + (canShare() ? '<button type="button" class="btn" id="tm-share">Send to a friend</button>' : "") + '<button type="button" class="btn" id="tm-mid">⤓ MIDI file</button><button type="button" class="btn" id="tm-print">🖨 Print or save as PDF</button><button type="button" class="btn" id="tm-abc">Copy as ABC text</button></div><p class="small muted">The <b>sound file</b> (WAV) plays almost anywhere. The <b>MIDI file</b> and <b>ABC text</b> hold the notes, so other music programs can open your tune.</p>' +
    '<h2>Your tunes</h2><div class="tm-list"></div><div class="mp-ctl"><button type="button" class="btn small primary" id="tm-new">+ New tune</button></div>';
  paint(); }
/* the whole tune, always in view */
function strip(){ var rs = rows(T), bar = T.beats * 2, n = bar * T.bars, d = beat(T), h = '<div class="ts-in' + (T.bars > 8 ? " long" : "") + '" aria-hidden="true">', pc = function(x){ return (x / n * 100).toFixed(3) + "%"; }, was = null;
  for (var b = 0; b < T.bars; b++){ var c = chordAt(T, b), own = c !== was && c !== null; was = c; h += '<i class="ts-bar" style="left:' + pc(b * bar) + ';width:' + pc(bar) + '"></i><i class="ts-ch' + (c === null ? " no" : "") + '" style="left:' + pc(b * bar) + ';width:' + pc(bar) + '">' + (own ? esc(chord(T, c).name) : "") + '</i>';
    DW.forEach(function(w, i){ (d[w[0]] || []).forEach(function(s){ if (s < bar) h += '<i class="ts-d d' + i + '" style="left:' + pc(b * bar + s) + '"></i>'; }); }); }
  T.mel.forEach(function(m){ if (rs[m[1]]) h += '<i class="ts-n" style="left:' + pc(m[0]) + ';width:calc(' + pc(m[2]) + ' - 1.5px);--r:' + (m[1] + 0.5) / rs.length + '"></i>'; });
  h += '<i class="ts-line"></i><canvas class="ts-chick" width="20" height="20"></canvas></div><div class="ts-go">'; var p = per(); for (b = 0; b < T.bars; b++) h += '<button type="button" data-bar="' + b + '"' + ((now === "melody" && p < T.bars && b >= pg && b < pg + p) || (now === "chords" && b === cb) ? ' class="cur"' : "") + ' aria-label="Go to bar ' + (b + 1) + '"></button>'; return h + '</div>'; }
/* how many bars the melody grid shows at once: every box stays big enough for a finger */
function per(){ var a = app(), w = a ? a.clientWidth : 360, k = w < 560 ? 1 : matchMedia("(pointer:coarse)").matches ? 2 : 4; return Math.min(k, T.bars); }
function cols(n, bar, from, q){ var h = '<div class="tm-r tm-hr"><b></b>'; for (var c = 0; c < n; c++) h += '<span class="tm-h' + (c % bar ? "" : " b1") + '" data-' + (q ? "q" : "c") + '="' + (from + c) + '">' + (c % 2 ? "" : c / 2 % T.beats + 1) + '</span>'; return h + '</div>'; }
function beatStep(){ var bar = T.beats * 2, d = beat(T), pre = T.drum === "own" ? "own" : T.drum, h = '<p class="tm-say">The <b>beat</b> is what your foot taps. Tap the dots. This one bar repeats through your whole tune.</p>' + chips("drum", pre, [["soft","Soft"],["pop","Pop"],["dance","Dance"],["off","No beat"]], "Ready-made beats") + '<div class="tm-grid dr" style="--n:' + bar + '">' + cols(bar, bar, 0, true);
  DW.forEach(function(w){ h += '<div class="tm-r"><b>' + w[1] + '</b>'; for (var c = 0; c < bar; c++){ var o = (d[w[0]] || []).indexOf(c) > -1; h += '<button type="button" class="tm-d ' + w[0] + (c % 2 ? "" : " beat") + (o ? " on" : "") + '" data-w="' + w[0] + '" data-s="' + c + '" aria-pressed="' + o + '" aria-label="' + w[1] + ", beat " + (Math.floor(c / 2) + 1) + (c % 2 ? " and a half" : "") + '"></button>'; } h += '</div>'; }); return h + '</div>' + foot(""); }
function melodyStep(){ var rs = rows(T), bar = T.beats * 2, p = per(), from = pg * bar, n = Math.min(p, T.bars - pg) * bar, on = {}, c;
  T.mel.forEach(function(m){ for (var k = 0; k < m[2]; k++) on[m[1] + "." + (m[0] + k)] = k ? 2 : 1; });
  var h = '<p class="tm-say">The <b>melody</b> is the part you hum. ' + (T.mel.length ? "Tap a box to add a note. Tap the note to remove it." : "<b>Tap any box to add your first note.</b>") + '</p>' +
    '<div class="tm-grid" style="--n:' + n + '">' + cols(n, bar, from);
  for (var r = rs.length - 1; r >= 0; r--){ h += '<div class="tm-r' + (rs[r].d % 7 === 0 ? " home" : "") + '"><b>' + nm(rs[r]) + '</b>'; for (c = from; c < from + n; c++){ var o = on[r + "." + c]; h += '<button type="button" class="tm-c' + (c % bar ? c % 2 ? "" : " beat" : " b1") + (o ? o === 1 ? " on" : " on more" : "") + (o && on[r + "." + (c + 1)] !== 2 ? " end" : "") + '" data-r="' + r + '" data-c="' + c + '" aria-label="' + nm(rs[r]) + ", bar " + (Math.floor(c / bar) + 1) + ", beat " + (Math.floor(c % bar / 2) + 1) + (c % 2 ? " and a half" : "") + (o ? ", note" : "") + '"' + (o === 2 ? ' tabindex="-1"' : "") + '></button>'; } h += '</div>'; }
  var last = Math.min(T.bars, pg + p), go = p >= T.bars ? "" : '<div class="tm-page"><button type="button" class="btn small" data-pg="-1" aria-label="Earlier bars"' + (pg ? "" : " disabled") + '>‹</button><span>' + (p === 1 ? "Bar " + (pg + 1) : "Bars " + (pg + 1) + "–" + last) + " of " + T.bars + '</span><button type="button" class="btn small" data-pg="1" aria-label="Later bars"' + (last < T.bars ? "" : " disabled") + '>›</button></div>';
  return h + '</div>' + foot('<button type="button" class="btn small" id="tm-clear">Clear the notes</button>', go) + '<div class="tm-lab">Length of the next note</div>' + chips("len", len, [[1,"½ beat"],[2,"1 beat"],[4,"2 beats"],[8,"4 beats"]], "Length of the next note") + '<div class="tm-lab">Sound</div>' + chips("voice", T.voice, [["chip","8-bit"],["piano","Piano"],["pluck","Plucked string"],["flute","Flute"],["gong","Bells"]], "Sound of the melody") + '<p class="small muted">Higher boxes sound higher.' + (SC[T.scale][2] ? " All the notes here go well together, so it’s hard to go wrong." : "") + '</p>'; }
function chordStep(){ var h = '<p class="tm-say"><b>Chords</b> are notes played together under your melody. They change its mood. <b>' + esc(chord(T, 0).name) + '</b> is home: it makes a good beginning and end.</p><div class="tm-lab">1. Choose a bar</div><div class="tm-bars">';
  for (var b = 0; b < T.bars; b++){ var c = chordAt(T, b), own = T.ch[b] !== null && T.ch[b] !== undefined; h += '<button type="button" data-cb="' + b + '" aria-pressed="' + (b === cb) + '" class="' + (own ? "" : "same") + '"><small>Bar ' + (b + 1) + '</small><b>' + (c === null ? "–" : esc(chord(T, c).name)) + '</b></button>'; }
  var cur = T.ch[cb]; if (cur === undefined) cur = null; h += '</div><div class="tm-lab">2. Choose a chord for bar ' + (cb + 1) + '</div>' + chips("ch", cur === null ? "" : cur, choices(T).map(function(d){ return [d, esc(chord(T, d).name) + (d ? "" : " <small>home</small>")]; }).concat([["", cb ? "Same as before" : "No chord"]]), "Chord for bar " + (cb + 1));
  return h + '<div class="tm-lab">Bass <span class="muted">(low notes under the chords)</span></div>' + chips("bass", T.bass, [["off","No bass"],["long","Long notes"],["steps","One on every beat"]], "Bass") + foot(""); }
function foot(x, go){ return '<div class="tm-foot">' + (go || "") + '<button type="button" class="btn small" id="tm-undo"' + (undo.length ? "" : " disabled") + '>↶ Undo</button>' + (x || "") + '</div>'; }
function drawStep(){ var el = $(".tm-step"); if (!el) return; var a = document.activeElement, k = a && el.contains(a) ? Object.keys(a.dataset).map(function(d){ return "[data-" + d + '="' + a.dataset[d] + '"]'; }).join("") || (a.id && "#" + a.id) : "";
  if (now === "sheet"){ if (!$("#tm-sheet")) el.innerHTML = '<p class="tm-say">Your <b>sheet music</b> writes itself. It’s how musicians share a tune on paper. Tap a note to hear it.</p><div id="tm-sheet"></div>'; }
  else el.innerHTML = {beat:beatStep, melody:melodyStep, chords:chordStep}[now]();
  if (k){ var f = $(k, el); if (f) f.focus({preventScroll:true}); }
  ICA.$$("[data-step]").forEach(function(b){ if (b.dataset.step === now) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); }); drawStrip(); }
function drawStrip(){ var st = $(".ts"); if (!st) return; st.innerHTML = strip(); chick($(".ts-chick"), "chick"); }
function paint(){ if (!$(".tm-step")) return; cb = Math.min(cb, T.bars - 1); pg = Math.min(pg, T.bars - 1); pg -= pg % per(); wav = null; drawStep();
  if (document.activeElement !== $("#tm-title")) $("#tm-title").value = T.title; $("#tm-key").innerHTML = Object.keys(keyset(T)).map(function(k){ return opt(k, k, T.key); }).join("");
  [["scale",T.scale],["beats",T.beats],["bars",T.bars],["bpm",T.bpm]].forEach(function(p){ $("#tm-" + p[0]).value = p[1]; }); $("#tm-bpmo").textContent = T.bpm;
  ICA.$$("[data-mix]").forEach(function(i){ i.value = T.mix[i.getAttribute("data-mix")]; }); $("#tm-loop").setAttribute("aria-pressed", looping());
  var ls = list(); $(".tm-list").innerHTML = ls.length ? ls.map(function(t){ return '<div class="tm-item' + (t.id === T.id ? " cur" : "") + '"><button type="button" class="tm-open" data-open="' + esc(t.id) + '"><b>' + esc(t.title || "My tune") + '</b><span>' + t.bars + " bars, " + t.mel.length + (t.mel.length === 1 ? " note" : " notes") + '</span></button><button type="button" class="btn small" data-del="' + esc(t.id) + '" aria-label="Delete ' + esc(t.title || "My tune") + '">Delete</button></div>'; }).join("") : '<p class="muted">Change anything in this tune, and it becomes yours and appears here.</p>';
  clearTimeout(timer); timer = setTimeout(sheet, 350); }
function sheet(){ var s = $("#tm-sheet"); if (s) s.innerHTML = S.html({score:abc(T), alt:"Your tune as sheet music: " + (T.title || "My tune") + ", " + T.bars + " bars", bpm:T.bpm, play:true, voice:T.voice}); }
function put(r, c){ follow = false; var hit = T.mel.filter(function(m){ return m[1] === r && c >= m[0] && c < m[0] + m[2]; })[0], total = T.beats * 2 * T.bars;
  change(function(){ if (hit){ T.mel = T.mel.filter(function(m){ return m !== hit; }); return; } var l = Math.min(len, total - c);
    T.mel = T.mel.filter(function(m){ return m[0] < c || m[0] >= c + l; }).map(function(m){ return m[0] < c && m[0] + m[2] > c ? [m[0], m[1], c - m[0]] : m; }); T.mel.push([c, r, l]); }); if (!hit && !run) S.sound(T.voice, rows(T)[r].n, M.now() + 0.01, 0.35, 0.9); }
function putDrum(w, s){ var d = JSON.parse(JSON.stringify(beat(T))), a = d[w] || [], had = a.indexOf(s) > -1; change(function(){ d[w] = had ? a.filter(function(x){ return x !== s; }) : a.concat(s).sort(function(x, y){ return x - y; }); T.dr = d; T.drum = DW.some(function(x){ return (d[x[0]] || []).length; }) ? "own" : "off"; }); if (!had && !run) S.sound("drum", w, M.now() + 0.01, 1, 0.8); }
function hearChord(d){ if (!run) chord(T, d).n.forEach(function(n){ while (n > 66) n -= 12; S.sound("pluck", n, M.now() + 0.01, 1, 0.8); }); }
/* a new tune that usually sounds good: chords first, strong beats on a chord note, steps more than leaps, bar 3 repeats bar 1, and home at the end */
function dice(){ var rs = rows(T), n = rs.length, bar = T.beats * 2, RH = T.beats === 4 ? [[2,2,2,2],[2,1,1,4],[4,2,2],[3,1,2,2],[1,1,2,4]] : [[2,2,2],[4,2],[2,1,1,2],[3,1,2]], home = SC[T.scale][2] ? 5 : 7;
  if (T.mel.length && JSON.stringify(T.mel) !== diced) ICA.toast("A new tune! ↶ Undo brings the last one back.");
  change(function(){ var P = isMin(T) ? [[0,5,2,6],[0,3,5,4]] : [[0,5,3,4],[0,3,0,4],[0,4,5,3]], q = P[R(P.length)], b, one = [], p = 2 + R(3); T.ch = []; for (b = 0; b < T.bars; b++) T.ch.push(b === T.bars - 1 ? 0 : q[b % 4]);
    var fit = function(p, b){ var pcs = chord(T, T.ch[b]).n.map(function(x){ return x % 12; }); for (var k = 0; k < n; k++) for (var s = -1; s <= 1; s += 2){ var z = p + s * k; if (z >= 0 && z < n && pcs.indexOf(rs[z].n % 12) > -1) return z; } return p; };
    T.mel = []; for (b = 0; b < T.bars; b++){ var c = b * bar, line = []; if (b === T.bars - 1){ T.mel.push([c, p > home / 2 ? home : 0, T.beats === 4 ? 6 : 4]); break; }
      if (b % 4 === 2 && one.length){ one.forEach(function(m, i){ var st = m[0] % bar; p = st % 4 === 0 ? fit(m[1], b) : m[1]; T.mel.push([st + c, p, m[2]]); }); continue; }
      RH[R(RH.length)].forEach(function(l){ p = Math.max(0, Math.min(n - 1, p + [-1,-1,1,1,2,-2,0][R(7)])); if ((c - b * bar) % 4 === 0) p = fit(p, b); line.push([c, p, l]); c += l; }); T.mel = T.mel.concat(line); if (b % 4 === 0) one = line; }
    if (T.bass === "off") T.bass = "long"; if (T.drum === "off") T.drum = ["soft","pop","dance"][R(3)]; diced = JSON.stringify(T.mel); });
  if (!run) play(); }

/* ---------- taking a tune with you ---------- */
function fname(x){ return ((T.title || "My tune").replace(/[^\p{L}\p{N} _-]/gu, "").trim() || "My tune") + "." + x; }
function give(blob, name){ var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); }, 60000); }
function wavBlob(){ if (wav) return Promise.resolve(wav); var sec = 60 / T.bpm / 2, me = T, was = JSON.stringify(T), end = T.beats * 2 * T.bars * sec;
  return M.render(end + 2.5, function(){ events(me).forEach(function(x){ S.sound(x[1], x[2], 0.05 + x[0] * sec, x[3] * sec * 0.95, x[4]); }); }).then(function(b){
    var x = b.getChannelData(0), n = x.length, top = 0, i; for (i = 0; i < n; i++) top = Math.max(top, Math.abs(x[i])); var g = top > 0 ? 0.89 / top : 1, v = new DataView(new ArrayBuffer(44 + n * 2)), str = function(o, s){ for (var k = 0; k < s.length; k++) v.setUint8(o + k, s.charCodeAt(k)); };
    str(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); str(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, b.sampleRate, true); v.setUint32(28, b.sampleRate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, "data"); v.setUint32(40, n * 2, true);
    for (i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.round(x[i] * g * 32767), true); var out = new Blob([v.buffer], {type:"audio/wav"}); if (JSON.stringify(T) === was) wav = out; return out; }); }
L.wav = wavBlob;
function canShare(){ try { return !!(navigator.canShare && navigator.canShare({files:[new File([new Blob(["x"])], "a.wav", {type:"audio/wav"})]})); } catch(e){ return false; } }
function busy(b, f){ var t = b.innerHTML; b.disabled = true; b.textContent = "Getting it ready…"; return f().catch(function(e){ if (e && e.name !== "AbortError") ICA.toast("That didn’t work. Please try again."); }).then(function(){ b.disabled = false; b.innerHTML = t; }); }
function share(b){ busy(b, function(){ return wavBlob().then(function(w){ return navigator.share({files:[new File([w], fname("wav"), {type:"audio/wav"})], title:T.title}).catch(function(e){ if (e.name === "NotAllowedError"){ ICA.toast("It’s ready. Tap Send to a friend again."); return; } throw e; }); }); }); }
/* a standard MIDI file: one track each for the melody, the chords, the bass and the drums */
function midiBytes(t){ var Q = 480, E = Q / 2, vl = function(n){ var o = [n & 127]; while (n >>= 7) o.unshift((n & 127) | 128); return o; }, txt = function(s){ return Array.prototype.slice.call(new TextEncoder().encode(s)); }, be = function(n, k){ var o = []; while (k--) o.push((n >> (8 * k)) & 255); return o; }, us = Math.round(6e7 / t.bpm);
  var name = function(s){ var b = txt(s); return [0,255,3].concat(vl(b.length), b); }, chunk = function(b){ b = b.concat([0,255,47,0]); return txt("MTrk").concat(be(b.length, 4), b); }, sf = keyset(t)[t.key][1];
  var out = [chunk(name(t.title || "My tune").concat([0,255,81,3], be(us, 3), [0,255,88,4,t.beats,2,24,8], [0,255,89,2,sf & 255,isMin(t) ? 1 : 0]))], ev = events(t), PR = {chip:80, piano:0, pluck:24, flute:73, gong:14}, DN = {low:36, clap:39, shaker:42};
  [["Melody",0,PR[t.voice] || 0,function(x){ return x[5] === "m"; }],["Chords",1,24,function(x){ return x[5] !== "m" && x[1] === "pluck"; }],["Bass",2,32,function(x){ return x[5] !== "m" && x[1] === "piano"; }],["Drums",9,0,function(x){ return x[1] === "drum"; }]].forEach(function(k){ var a = []; ev.filter(k[3]).forEach(function(x){ if (!(x[4] > 0)) return; var n = k[1] === 9 ? DN[x[2]] : x[2], v = Math.max(1, Math.min(127, Math.round(x[4] * 92))), s = Math.round(x[0] * E); a.push([s, 1, n, v]); a.push([s + Math.round(x[3] * E * 0.95), 0, n, 0]); }); if (!a.length) return;
    a.sort(function(p, q){ return p[0] - q[0] || p[1] - q[1]; }); var at = 0, b = name(k[0]).concat([0, 192 | k[1], k[2]]); a.forEach(function(x){ b = b.concat(vl(x[0] - at), [(x[1] ? 144 : 128) | k[1], x[2], x[3]]); at = x[0]; }); out.push(chunk(b)); });
  return new Uint8Array(txt("MThd").concat(be(6, 4), be(1, 2), be(out.length, 2), be(Q, 2), out.reduce(function(a, b){ return a.concat(b); }, []))); }
L.midi = midiBytes;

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
var ROOMS = [["tune","🎼","Tune Maker"],["piano","🎹","Piano"],["rhythm","🥁","Rhythm"],["ears","👂","Ears"]];
function app(){ return document.getElementById("app"); }
function nav(){ return '<a class="small tm-back" href="index.html">← All labs</a><nav class="tm-nav" aria-label="Rooms in the Music Lab">' + ROOMS.map(function(r){ return '<a href="#' + r[0] + '"' + (r[0] === room ? ' aria-current="page"' : "") + '><span aria-hidden="true">' + r[1] + '</span> ' + r[2] + '</a>'; }).join("") + '</nav>'; }
function hash(){ var h = location.hash.slice(1), o = {}; if (h.indexOf("=") < 0){ o.room = h; return o; } h.split("&").forEach(function(p){ var i = p.indexOf("="); try { o[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1)); } catch(e){} }); return o; }
function go(){ S.stop(); run = null; var r = hash().room || "tune"; room = ROOMS.some(function(x){ return x[0] === r; }) ? r : "tune"; en = er = 0; ({tune:tuneRoom, piano:pianoRoom, rhythm:rhythmRoom, ears:earRoom})[room](); window.scrollTo(0, 0); }
function openStep(s){ now = s; if (s === "melody") pg = pg - pg % per(); drawStep(); if (s === "sheet") sheet(); toStage(); }
/* a step that ends below the screen: move the tune strip up under the bar, so the strip, Play and the grid are all in view */
function toStage(){ var g = $(".tm-grid") || $(".tm-step"), st = $(".ts"), top = $(".topbar"), low = g.getBoundingClientRect().bottom; if (low <= innerHeight - 8) return; var y = st.getBoundingClientRect().top - (top ? top.getBoundingClientRect().height : 60) - 10; if (y > 4) root.scrollBy({top:y, behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); }
function another(t, keepIt){ S.stop(); T = t; undo = []; pg = cb = 0; if (keepIt) save(); else { box().last = T.id; ICA.save(true); } if (hash().tune && hash().tune !== T.id || hash().room === "hello") location.hash = "tune"; else tuneRoom(); window.scrollTo(0, 0); }
document.addEventListener("click", function(e){ var t = e.target.closest && e.target.closest("button"); if (!t) return; var d = t.dataset;
  if (t.classList.contains("tm-c")) return put(+d.r, +d.c); if (d.w) return putDrum(d.w, +d.s); if (d.step) return openStep(d.step); if (d.len){ len = +d.len; return drawStep(); } if (d.ear !== undefined) return earAnswer(t);
  if (d.bar !== undefined){ follow = false; if (now === "chords") cb = +d.bar; else { now = "melody"; pg = +d.bar - +d.bar % per(); } return drawStep(); }
  if (d.pg){ follow = false; pg = Math.max(0, Math.min(T.bars - 1, pg + d.pg * per())); return drawStep(); } if (d.cb !== undefined){ cb = +d.cb; return drawStep(); }
  if (d.ch !== undefined){ change(function(){ T.ch[cb] = d.ch === "" ? null : +d.ch; }); if (d.ch !== "") hearChord(+d.ch); return; }
  if (d.voice){ change(function(){ T.voice = d.voice; }); if (!run) S.sound(d.voice, tonic(T) + 7, M.now() + 0.01, 0.4, 0.9); return; } if (d.bass) return change(function(){ T.bass = d.bass; }); if (d.drum) return change(function(){ T.drum = d.drum; });
  if (d.open) return another(box().tunes[d.open]);
  if (d.del){ if (t.textContent !== "Really delete?"){ t.textContent = "Really delete?"; return setTimeout(function(){ if (t.isConnected) t.textContent = "Delete"; }, 4000); } box().tunes[d.del] = {del:1, ts:Date.now()}; ICA.save(true); if (T.id === d.del) return another(list()[0] || hello()); return paint(); }
  switch (t.id){ case "tm-play": return play(); case "tm-loop": box().loop = looping() ? 0 : 1; ICA.save(true); return t.setAttribute("aria-pressed", looping()); case "tm-undo": moving = ""; if (undo.length){ T = JSON.parse(undo.pop()); save(); paint(); } return; case "tm-dice": return dice(); case "tm-clear": return change(function(){ T.mel = []; });
    case "tm-new": another(fresh(), true); return openStep("melody");
    case "tm-wav": return busy(t, function(){ return wavBlob().then(function(w){ give(w, fname("wav")); }); }); case "tm-share": return share(t); case "tm-mid": return give(new Blob([midiBytes(T)], {type:"audio/midi"}), fname("mid"));
    case "tm-print": S.stop(); openStep("sheet"); return S.draw($("#tm-sheet .mscore")).then(function(){ window.print(); }); case "tm-abc": return navigator.clipboard.writeText(abc(T)).then(function(){ ICA.toast("Copied."); }, function(){ ICA.toast("Your browser didn’t allow copying."); });
    case "rr-new": return rhythmRoom(); case "er-next": if (en >= 5) en = er = 0; return earRoom(); } });
document.addEventListener("change", function(e){ var t = e.target, v = t.value, k = {"tm-scale":"scale","tm-key":"key"}[t.id];
  if (k) return change(function(){ var n = rows(T).length; T[k] = v; if (k === "scale"){ if (!keyset(T)[T.key]) T.key = Object.keys(keyset(T))[0]; var m = rows(T).length; if (m !== n) T.mel.forEach(function(x){ x[1] = Math.min(m - 1, Math.round(x[1] * (m - 1) / (n - 1))); }); T.ch = T.ch.map(function(c){ return choices(T).indexOf(c) < 0 ? null : c; }); if (T.ch[0] === null) T.ch[0] = 0; } });
  if (t.id === "tm-beats" || t.id === "tm-bars"){ S.stop(); return change(function(){ var old = T.beats * 2; if (t.id === "tm-bars") T.bars = +v; else { T.beats = +v; var nw = T.beats * 2; T.mel = T.mel.filter(function(m){ return m[0] % old < nw; }).map(function(m){ var b = Math.floor(m[0] / old), p = m[0] % old; return [b * nw + p, m[1], Math.min(m[2], nw - p)]; }); } T.mel = T.mel.filter(function(m){ return m[0] < T.beats * 2 * T.bars; }); T.ch = T.ch.slice(0, T.bars); while (T.ch.length < T.bars) T.ch.push(null); }); }
  if (t.id === "rr-l"){ rl = +v; return rhythmRoom(); } if (t.id === "rr-b"){ rb = +v; return rhythmRoom(); } if (t.id === "rr-s"){ box().rbpm = +v; ICA.save(true); return rhythmRoom(); } if (t.id === "er-k"){ ear = v; en = er = 0; return earRoom(); }
  if (t.id === "tm-title") moving = ""; if (t.id === "tm-bpm" || t.dataset.mix){ moving = ""; save(); paint(); } });
document.addEventListener("input", function(e){ var t = e.target; wav = null; if (t.id === "tm-title"){ slide("title"); T.title = t.value; save(); clearTimeout(timer); timer = setTimeout(sheet, 700); } else if (t.id === "tm-bpm"){ slide("bpm"); T.bpm = +t.value; $("#tm-bpmo").textContent = T.bpm; } else if (t.dataset && t.dataset.mix){ slide(t.dataset.mix); T.mix[t.dataset.mix] = +t.value; } });
var wide = 0; root.addEventListener("resize", function(){ if (room !== "tune" || !T || !$(".tm-step")) return; var p = per(); if (p !== wide){ wide = p; pg -= pg % p; drawStep(); if (now === "sheet") sheet(); } });
root.addEventListener("hashchange", go);
L.start = go; L.fresh = fresh; L.hello = hello; L.now = function(){ return T; }; root.MusicLab = L;
})(window);
