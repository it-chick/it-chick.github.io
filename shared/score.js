/* IT CHICK Academy · playable sheet music, rhythm tapping, listening buttons (Music Foundations, Dec 2026)
   Needs shared/music.js (sounds). The notes are drawn by abcjs 6.7.3 (MIT, shared/abcjs-basic-min.js), loaded when first needed.
   Lesson blocks
     {score:"ABC text", alt:"what it shows", cap:"…", bpm:90, play:true, voice:"piano"}       tap a note to hear it; "Hear it" plays the line
     {tap:"ABC text", alt:"…", cap:"…", bpm:80}                                              count-in, clicks, a tapping pad, feedback on each note
     {hear:[{t:"Button text", seq:[["C4",1],[["C4","E4","G4"],2],[null,1],[60.5,1]], bpm:90, voice:"piano", say:"in words"}], cap:"…"}
        seq: [note, beats, loudness 0–1.5]; a note is a name, a number (60 = middle C; 60.5 is between two keys), a list (chord) or null (rest)
        voice: piano | pluck | gong | flute | chip (8-bit) | click | drum (drum notes: "low", "high", "clap", "shaker")
     {mix:"theme", cap:"…"}                                                                   the Academy's theme tune with its layers on and off
   Exercises: any exercise may carry score (with alt) and hear, shown under the question. {type:"tap", q, tap:"ABC", bpm, alt, why}
   ABC is short: X:1 / M:4/4 / L:1/4 / K:C / then C D E F | G A B c ||  (C = middle C, c = an octave higher, C, = an octave lower,
   C2 = twice as long, C/ = half, z = rest, ^F = sharp, _B = flat, [CEG] = chord, "Am" = chord name above, - = tie, > = dotted pair).
   One-line rhythms: K:C clef=perc stafflines=1 and the note B. */
(function(root){
"use strict";
var ICA = root.ICA, M = root.ICAMusic, S = {}, REG = [], lib = null;
function reg(o){ return REG.push(o) - 1; }
function load(){ return lib || (lib = new Promise(function(ok, no){ if (root.ABCJS) return ok(root.ABCJS); var s = document.createElement("script"); s.src = ICA.base + "shared/abcjs-basic-min.js?v=673"; s.onload = function(){ ok(root.ABCJS); }; s.onerror = function(){ lib = null; no(); }; document.head.appendChild(s); })); }

/* ---------- more sounds ---------- */
var AC = function(){ return M.ctx(); };
function env(g, t, a, p, d){ g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d); }
function tone(f, t, d, p, type, a){ var c = AC(), o = c.createOscillator(), g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; env(g, t, a || 0.005, p, d); o.connect(g); g.connect(M.out()); o.start(t); o.stop(t + d + 0.05); return o; }
function hiss(f, t, d, p, kind){ var c = AC(), n = c.createBufferSource(), q = c.createBiquadFilter(), g = c.createGain(), b = c.createBuffer(1, c.sampleRate * 0.3, c.sampleRate), x = b.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; n.buffer = b; q.type = kind || "bandpass"; q.frequency.value = f; env(g, t, 0.002, p, d); n.connect(q); q.connect(g); g.connect(M.out()); n.start(t); n.stop(t + d + 0.02); return n; }
function hz(n){ return 440 * Math.pow(2, (n - 69) / 12); }
/* returns something with stop(), so a line can be stopped */
function sound(voice, n, t, len, v){
  v = v === undefined ? 1 : v; if (n === null || !(v > 0)) return null;
  if (voice === "click") return tone(n === "high" ? 1700 : 1150, t, 0.06, 0.28 * v, "square", 0.001);
  if (voice === "drum"){ if (n === "low"){ var o = tone(150, t, 0.35, 0.5 * v, "sine", 0.003); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.12); return o; }
    if (n === "thud"){ var k = tone(130, t, 0.13, 0.5 * v, "sine", 0.003); k.frequency.setValueAtTime(130, t); k.frequency.exponentialRampToValueAtTime(72, t + 0.07); return k; }   /* a short boom (Music Lab) */
    if (n === "high"){ var h = tone(330, t, 0.16, 0.4 * v, "triangle", 0.002); h.frequency.setValueAtTime(330, t); h.frequency.exponentialRampToValueAtTime(220, t + 0.08); return h; }
    return n === "clap" ? hiss(1500, t, 0.13, 0.7 * v) : hiss(6500, t, 0.05, 0.35 * v, "highpass"); }
  n = typeof n === "string" ? M.midi(n) : n;
  if (voice === "pluck"){ tone(hz(n) * 2, t, 0.35, 0.09 * v, "sine", 0.002); return tone(hz(n), t, 0.9, 0.3 * v, "triangle", 0.002); }
  if (voice === "flute"){ var c = AC(), g = c.createGain(), d = Math.max(0.2, len), o1 = c.createOscillator(), o2 = c.createOscillator(), g2 = c.createGain();   /* holds its loudness until the note ends */
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.2 * v, t + 0.05); g.gain.setValueAtTime(0.2 * v, t + d - 0.06); g.gain.linearRampToValueAtTime(0.0001, t + d); o1.frequency.value = hz(n); o2.frequency.value = hz(n) * 2; g2.gain.value = 0.12;
    o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(M.out()); [o1, o2].forEach(function(o){ o.start(t); o.stop(t + d + 0.02); }); return {stop:function(){ g.gain.cancelScheduledValues(0); g.gain.setTargetAtTime(0.0001, c.currentTime, 0.02); }}; }
  if (voice === "chip"){ return tone(hz(n), t, Math.max(0.12, len), 0.085 * v, "square", 0.004); }
  if (voice === "gong"){ [[1,0.26,3],[2.02,0.1,2],[2.74,0.07,1.6],[4.1,0.04,1]].forEach(function(p){ tone(hz(n) * p[0], t, p[2], p[1] * v, "sine", 0.006); }); return null; }
  var m = M.note(n, t, len, v); return m && {stop:function(){ m.off(); }};
}

/* ---------- one player for the whole page: starting something stops the rest ---------- */
var now = null;
function stopAll(){ if (!now) return; var n = now; now = null; n.tm.forEach(clearTimeout); n.v.forEach(function(x){ try { if (x) x.stop(); } catch(e){} }); n.end(); }
function begin(btn, end){ stopAll(); var old = btn.innerHTML; btn.innerHTML = "■ Stop"; btn.classList.add("on"); now = {tm:[], v:[], btn:btn, end:function(){ btn.innerHTML = old; btn.classList.remove("on"); if (end) end(); }}; return now; }
S.stop = stopAll; S.begin = begin; S.sound = sound; document.addEventListener("visibilitychange", function(){ if (document.hidden) stopAll(); }); root.addEventListener("hashchange", stopAll);
function silent(){ return !M.level(); }
var QUIET = "The sound is off. Turn it up in Settings → Sound effects.";

/* ---------- sheet music ---------- */
function abc(t){ return /^X:/m.test(t) ? t : "X:1\n" + t; }
S.html = function(o, cls){ return '<div class="mscore ' + (cls || "") + '" data-score="' + reg(o) + '"><div class="ms-paper" role="img" aria-label="' + ICA.esc(o.alt || "Sheet music") + '"><span class="ms-wait">Drawing the notes…</span></div>' +
  (o.play === false ? "" : '<div class="mp-ctl"><button type="button" class="btn small" data-splay>▶ Hear it</button></div>') + '</div>' + (o.cap ? '<div class="small muted mp-cap">' + ICA.md(o.cap) + '</div>' : ""); };
function draw(el){
  if (el._on) return el._p; el._on = 1; var o = REG[+el.getAttribute("data-score")], paper = el.querySelector(".ms-paper");
  return (el._p = load().then(function(A){
    var w = Math.max(250, Math.min(660, paper.clientWidth - 16 || 320)), text = abc(o.score || o.tap), drum = /clef=perc/.test(text);
    paper.innerHTML = ""; var box = document.createElement("div"); paper.appendChild(box);
    var v = A.renderAbc(box, text, {responsive:"resize", add_classes:true, staffwidth:w / 1.15, scale:1.15, paddingleft:4, paddingright:6, paddingtop:6, paddingbottom:4, selectTypes:["note"], selectionColor:"currentColor",
      wrap:/^%%nowrap/m.test(text) ? undefined : {minSpacing:1.5, maxSpacing:2.6, preferredMeasuresPerLine:w < 420 ? 2 : 4}, clickListener:function(x){ if (o.play === false) return; var hit = el._notes.filter(function(n){ return n.c === x.startChar; }); if (!hit.length || silent()) return; var t = M.now() + 0.01; hit.forEach(function(n){ sound(el._voice, drum ? "clap" : n.p, t, 0.8); }); glow(el, x.startChar, "lit", 450); }})[0];
    if (v.warnings) console.warn("ABC", v.warnings);
    var a = v.setUpAudio({chordsOff:true}), sec = 60 / (o.bpm || a.tempo || 90) / (v.getBeatLength() || 0.25), notes = [];
    a.tracks.forEach(function(tr){ tr.forEach(function(n){ if (n.cmd === "note") notes.push({p:n.pitch, t:n.start * sec, d:n.duration * sec, c:n.startChar}); }); });
    notes.sort(function(x, y){ return x.t - y.t; }); el._v = v; el._notes = notes; el._voice = drum ? "drum" : o.voice || "piano"; el._beat = 60 / (o.bpm || a.tempo || 90); el._per = Math.round(v.getBeatsPerMeasure() || 4); el._len = a.totalDuration * sec; el._drum = drum;
    return el; }).catch(function(e){ paper.innerHTML = '<p class="small">' + ICA.esc(o.alt || "The sheet music couldn’t load.") + '</p>'; throw e; }));
}
function parts(el, c){ try { var x = el._v.getElementFromChar(c); return (x && x.abselem && x.abselem.elemset) || []; } catch(e){ return []; } }
function glow(el, c, cls, ms){ parts(el, c).forEach(function(p){ if (!p || !p.classList) return; p.classList.add(cls); if (ms) setTimeout(function(){ p.classList.remove(cls); }, ms); }); }
function wipe(el){ ICA.$$(".lit,.t-ok,.t-off,.t-miss", el).forEach(function(p){ p.classList.remove("lit", "t-ok", "t-off", "t-miss"); }); }
S.playScore = function(el, btn){ if (now && now.btn === btn) return stopAll(); draw(el).then(function(){ if (silent()) ICA.toast(QUIET); var run = begin(btn, function(){ wipe(el); }), t0 = M.now() + 0.12;
  el._notes.forEach(function(n){ run.v.push(sound(el._voice, el._drum ? "clap" : n.p, t0 + n.t, n.d * 0.95)); run.tm.push(setTimeout(function(){ glow(el, n.c, "lit", Math.max(120, n.d * 900)); }, (n.t + 0.12) * 1000)); });
  run.tm.push(setTimeout(function(){ if (now === run) stopAll(); }, (el._len + 0.5) * 1000)); }); };

/* ---------- rhythm tapping ---------- */
S.tapHTML = function(o){ return '<div class="mtap" data-tapper="' + reg(o) + '">' + S.html(Object.assign({}, o, {score:o.tap, alt:o.alt || o.scoreAlt, cap:""})) +
  '<div class="mt-row" aria-hidden="true"></div><div class="mt-say" role="status">Listen first. Then press <b>Start</b>, wait for the count, and tap the rhythm.</div>' +
  '<button type="button" class="mt-pad" data-pad disabled>Tap here</button><div class="mp-ctl"><button type="button" class="btn small primary" data-tstart>Start</button></div></div>' + (o.cap ? '<div class="small muted mp-cap">' + ICA.md(o.cap) + '</div>' : ""); };
function median(a){ a = a.slice().sort(function(x, y){ return x - y; }); return a.length ? a[a.length >> 1] : 0; }
/* compares taps with notes. Phones play sound a little late, so a steady delay is measured and forgiven (kept in settings.tapDelay, seconds) */
S.judge = function(want, taps, delay){
  var used = {}, out = want.map(function(t, i){ var gap = Math.min(i ? t - want[i - 1] : 9, i < want.length - 1 ? want[i + 1] - t : 9), lim = Math.max(0.12, Math.min(0.3, gap * 0.6)), best = -1;
    taps.forEach(function(p, k){ if (!used[k] && Math.abs(p - delay - t) <= lim && (best < 0 || Math.abs(p - delay - t) < Math.abs(taps[best] - delay - t))) best = k; }); if (best > -1) used[best] = 1; return best > -1 ? taps[best] - t : null; });
  return {off:out, extra:taps.length - Object.keys(used).length};
};
function marks(want, taps, d){ var j = S.judge(want, taps, d), r = j.off.map(function(x){ return x === null ? "miss" : Math.abs(x - d) <= 0.085 ? "ok" : x - d < 0 ? "early" : "late"; }), n = function(k){ return r.filter(function(x){ return x === k; }).length; };
  return {marks:r, ok:n("ok"), miss:n("miss"), extra:j.extra, delay:d, off:j.off}; }
S.grade = function(want, taps, saved){
  /* which steady delay explains the taps best? the saved one, none, or the middle of what was heard. A bigger change needs clearly better evidence */
  var best = marks(want, taps, saved || 0);
  [0, 0.09, 0.16, 0.23].forEach(function(g){ var k = marks(want, taps, g), got = k.off.filter(function(x){ return x !== null; }), m = median(got), sp = median(got.map(function(x){ return Math.abs(x - m); }));
    if (g && !(got.length >= 4 && sp < 0.06 && m < 0.3)) return; var c = marks(want, taps, g ? Math.max(0, m) : 0); if (c.ok >= best.ok + Math.max(2, Math.ceil(want.length * 0.25)) || (c.ok > best.ok && c.miss + c.extra <= best.miss + best.extra && Math.abs(c.delay - best.delay) < 0.06)) best = c; });
  best.pass = Math.max(best.miss, best.extra) <= Math.max(1, Math.floor(want.length * 0.15)) && best.ok >= want.length * 0.6; delete best.off; return best;
};
function startTap(box){
  var el = box.querySelector(".mscore"), pad = box.querySelector("[data-pad]"), btn = box.querySelector("[data-tstart]"), sayer = box.querySelector(".mt-say"), row = box.querySelector(".mt-row");
  if (now && now.btn === btn) return stopAll();
  draw(el).then(function(){
    wipe(el); var per = el._per, beat = el._beat, want = [], last = -1; el._notes.forEach(function(n){ if (n.t - last > 0.01){ want.push(n); last = n.t; } });
    var run = begin(btn, function(){ pad.disabled = true; row.innerHTML = ""; }), t0 = M.now() + 0.25, zero = t0 + per * beat, taps = [], beats = Math.round(el._len / beat) + per;
    if (silent()) sayer.textContent = QUIET + " You can also follow the lights.";
    row.innerHTML = new Array(per + 1).join("<i></i>"); pad.disabled = false; pad.focus({preventScroll:true});
    for (var b = 0; b < beats; b++) (function(b){ run.v.push(sound("click", b % per ? "low" : "high", t0 + b * beat, 0.05, b < per ? 1 : 0.6));
      run.tm.push(setTimeout(function(){ [].forEach.call(row.children, function(i, k){ i.classList.toggle("on", k === b % per); }); if (b < per) sayer.innerHTML = "<b class='mt-count'>" + (b + 1) + "</b>"; else if (b === per) sayer.innerHTML = "<b>Tap!</b>"; }, (0.25 + b * beat) * 1000)); })(b);
    box._hit = function(){ var t = M.now() - zero; if (t > -0.3) taps.push(t); pad.classList.add("on"); setTimeout(function(){ pad.classList.remove("on"); }, 90); };
    run.tm.push(setTimeout(function(){ if (now === run) stopAll(); box._hit = null; var st = ICA.load().settings, g = S.grade(want.map(function(n){ return n.t; }), taps, st.tapDelay || 0);
      if (!taps.length){ sayer.textContent = "I didn’t get any taps. Press Start and try again."; return; }
      if (g.pass && Math.abs(g.delay - (st.tapDelay || 0)) > 0.015){ st.tapDelay = Math.round(g.delay * 1000) / 1000; ICA.save(true); }
      want.forEach(function(n, i){ glow(el, n.c, g.marks[i] === "ok" ? "t-ok" : g.marks[i] === "miss" ? "t-miss" : "t-off"); });
      var tips = []; g.marks.forEach(function(m, i){ if (m !== "ok" && tips.length < 3) tips.push("note " + (i + 1) + (m === "miss" ? " is missing" : " was a little " + m)); });
      sayer.innerHTML = "<b>" + (g.pass ? (g.ok === want.length ? "Perfect!" : "You’ve got the rhythm!") : "Good try.") + "</b> " + g.ok + " of " + want.length + " right on time." + (tips.length ? " " + tips.join(", ").replace(/^n/, "N") + "." : "") + (g.extra ? " " + g.extra + " extra tap" + (g.extra > 1 ? "s" : "") + "." : "") + (g.pass ? "" : " Listen once more, and count out loud.") + (g.delay > 0.05 && g.pass ? ' <span class="small muted">(Your device plays sound a little late. I’ve taken that into account.)</span>' : "");
      if (box._done) box._done(g); }, (0.25 + (beats + 0.4) * beat) * 1000));
  });
}

/* ---------- listening buttons ---------- */
S.hearHTML = function(list, cap){ return '<div class="mhear">' + list.map(function(h){ return '<div><button type="button" class="btn" data-hearseq="' + reg(h) + '"><span aria-hidden="true">▶</span> ' + ICA.md(h.t).replace(/^<p>|<\/p>$/g, "") + '</button>' + (h.say ? '<details class="small"><summary>In words</summary>' + ICA.md(h.say) + '</details>' : "") + '</div>'; }).join("") + '</div>' + (cap ? '<div class="small muted mp-cap">' + ICA.md(cap) + '</div>' : ""); };
function playSeq(btn){ if (now && now.btn === btn) return stopAll(); var h = REG[+btn.getAttribute("data-hearseq")], beat = 60 / (h.bpm || 90), run = begin(btn), t0 = M.now() + 0.12, tracks = h.tracks || [h], end = 0; if (silent()) ICA.toast(QUIET);
  tracks.forEach(function(tr){ var t = 0; tr.seq.forEach(function(x){ var d = x[1] * beat; [].concat(x[0]).forEach(function(n){ run.v.push(sound(tr.voice || h.voice || "piano", n, t0 + t, d * 0.95, x[2])); }); t += d; }); end = Math.max(end, t); });
  run.tm.push(setTimeout(function(){ if (now === run) stopAll(); }, (end + 0.45) * 1000)); }

/* ---------- the Academy's theme, layer by layer ---------- */
var LAY = [["sq", "Melody", "the tune you’d hum"], ["arp", "Sparkle", "very fast little notes"], ["bass", "Bass", "the low, bouncy notes"], ["drums", "Drums", "the beat"]];
S.mixHTML = function(cap){ return '<div class="mmix"><button type="button" class="btn primary" data-mixplay>▶ Play</button>' + LAY.map(function(l){ return '<button type="button" class="mx" data-layer="' + l[0] + '" aria-pressed="true"><b>' + l[1] + '</b><span>' + l[2] + '</span></button>'; }).join("") + '</div>' + (cap ? '<div class="small muted mp-cap">' + ICA.md(cap) + '</div>' : ""); };
function mixer(t){ var T = root.ICATheme, box = t.closest(".mmix"), play = box.querySelector("[data-mixplay]"); if (!T) return;
  if (t === play){ if (now && now.btn === play) return stopAll(); if (!ICA.vol("music")) ICA.toast("The music is off. Turn it up in Settings → Music."); T.mute = {}; ICA.$$("[data-layer]", box).forEach(function(b){ if (b.getAttribute("aria-pressed") !== "true") T.mute[b.getAttribute("data-layer")] = 1; }); T.stop(true); begin(play, function(){ T.stop(true); T.mute = null; }); T.loop("chip"); return; }
  var on = t.getAttribute("aria-pressed") !== "true"; t.setAttribute("aria-pressed", on); if (now && now.btn === play && T.mute) T.mute[t.getAttribute("data-layer")] = on ? 0 : 1; }

/* ---------- page ---------- */
document.addEventListener("click", function(e){ var t = e.target.closest && e.target.closest("[data-splay],[data-hearseq],[data-tstart],[data-mixplay],[data-layer]"); if (!t) return;
  if (t.hasAttribute("data-splay")) S.playScore(t.closest(".mscore"), t); else if (t.hasAttribute("data-hearseq")) playSeq(t); else if (t.hasAttribute("data-tstart")) startTap(t.closest(".mtap")); else mixer(t); });
document.addEventListener("pointerdown", function(e){ var p = e.target.closest && e.target.closest("[data-pad]"); if (p){ var b = p.closest(".mtap"); if (b._hit){ e.preventDefault(); b._hit(); } } });
document.addEventListener("keydown", function(e){ if (e.repeat || (e.key !== " " && e.key !== "Enter")) return; var p = e.target.closest && e.target.closest("[data-pad]"); if (p){ e.preventDefault(); var b = p.closest(".mtap"); if (b._hit) b._hit(); } });
function scan(){ [].forEach.call(document.querySelectorAll(".mscore"), function(el){ if (!el._on && el.offsetParent) draw(el).catch(function(){}); }); }
if (root.MutationObserver) new MutationObserver(scan).observe(document.documentElement, {childList:true, subtree:true});
S.draw = draw; root.ICAScore = S;
})(window);
