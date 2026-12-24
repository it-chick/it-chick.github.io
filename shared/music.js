/* IT CHICK Academy · on-screen piano (Music Foundations, Dec 2026). All sound is made in the browser: no files, works offline.
   Lesson block:  {piano:{from:"C4", to:"C6", names:false, marks:["C4"], start:"C4",
                          steps:[{ask:"Press any C.", ok:["C"], all:false, hint:"…", yes:"…"}], done:"…",
                          tune:[["E4",1],["D4",1],["C4",2]], bpm:96, tuneName:"…"}, cap:"…"}
     ok: note names ("C" = any octave, "C4" = that key), or "black2" / "black3" (a black key in a group of two / three), "low" / "high" (the lowest / highest key)
     all:true = every key that fits. names: letters on the white keys at the start (a button turns them on and off; exercises have no such button, noLetters).
     range:"full" = all 88 keys (A0 to C8), start:"C4" says where the learner begins. The little piano above the keys always
     shows a whole piano; keys that this task doesn't use are dimmed there. "Big piano" fills the screen, sideways on a phone.
     tune: "Hear it" plays it and lights the keys; "Follow the lights" waits for the learner. [note, beats]
   Exercise:      {type:"keys", q, piano:{…, steps:[…]}, why}  (engine.js RENDER.keys)
   Still picture: ICA.keysSVG({from, to, names, marks:{C4:"C"}, box:[…]}) (used by dev/music/figs.js to make lesson diagrams) */
(function(root){
"use strict";
var ICA = root.ICA, STEP = {C:0, D:2, E:4, F:5, G:7, A:9, B:11}, NAMES = ["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"], M = {};
function midi(s){ var m = /^([A-G])([#♯b♭]?)(\d)$/.exec(s); if (!m) return null; return 12 * (+m[3] + 1) + STEP[m[1]] + (/[#♯]/.test(m[2]) ? 1 : m[2] ? -1 : 0); }
function pc(n){ return n % 12; }
function black(n){ return [1,3,6,8,10].indexOf(pc(n)) > -1; }
function letter(n){ return NAMES[pc(n)]; }
var LEAN = {1:-0.09, 3:0.09, 6:-0.12, 8:0, 10:0.12};
M.midi = midi; M.black = black; M.letter = letter;

/* ---------- sound ---------- */
var AC = null, OUT = null, OFF = false;
function level(){ try { return ((ICA.load().settings || {}).sound === "off") ? 0 : ICA.vol("fx"); } catch(e){ return 1; } }
function audio(){
  if (OFF) return AC;   /* M.render is making a sound file */
  if (!AC){ var A = root.AudioContext || root.webkitAudioContext; if (!A) return null;
    try { AC = new A({latencyHint:"interactive"}); } catch(e){ AC = new A(); }
    var c = AC.createDynamicsCompressor(); c.connect(AC.destination); OUT = AC.createGain(); OUT.connect(c); }
  if (AC.state === "suspended") AC.resume(); OUT.gain.value = level(); return AC;
}
/* a soft piano-like tone: four partials, the high ones fade first */
M.note = function(n, at, len, vel){
  if (!audio()) return null; var t = Math.max(at || 0, AC.currentTime), f = 440 * Math.pow(2, (n - 69) / 12), g = AC.createGain(), ring = Math.min(4, Math.max(0.5, 2.8 - (n - 48) * 0.045)), os = [];
  g.connect(OUT); g.gain.setValueAtTime(1, t);
  var parts = [[1,0.34,1,"triangle"],[2,0.12,0.6,"sine"],[3,0.055,0.4,"sine"],[4,0.03,0.25,"sine"]];
  if (n < 48) parts = parts.concat([[5,0.05,0.5,"sine"],[6,0.045,0.45,"sine"],[8,0.035,0.35,"sine"],[10,0.02,0.3,"sine"]]);   /* small speakers can't play the lowest tones, so the overtones carry them */
  parts.forEach(function(p){
    if (f * p[0] > 9000) return; var o = AC.createOscillator(), e = AC.createGain(); o.type = p[3]; o.frequency.value = f * p[0];
    e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(p[1] * (vel || 1), t + 0.006); e.gain.exponentialRampToValueAtTime(0.0001, t + ring * p[2]);
    o.connect(e); e.connect(g); o.start(t); o.stop(t + ring * p[2] + 0.05); os.push(o); });
  function off(when){ var u = Math.max(when || AC.currentTime, t + 0.22); g.gain.setTargetAtTime(0.0001, u, 0.09); os.forEach(function(o){ try { o.stop(u + 0.7); } catch(e){} }); }
  if (len) off(t + len); return {off:off};
};
/* plays fill() into memory instead of the speakers, and gives back the sound (Music Lab: "Sound file") */
M.render = function(sec, fill){ var A = root.OfflineAudioContext || root.webkitOfflineAudioContext, was = [AC, OUT]; if (!A) return Promise.reject(new Error("no offline audio"));
  var c = new A(1, Math.ceil(sec * 44100), 44100), k = c.createDynamicsCompressor(); k.connect(c.destination); AC = c; OUT = c.createGain(); OUT.connect(k); OFF = true;
  try { fill(); } finally { AC = was[0]; OUT = was[1]; OFF = false; } return c.startRendering(); };
M.ctx = function(){ return audio(); }; M.out = function(){ return OUT; }; M.level = level;
M.now = function(){ return audio() ? AC.currentTime : 0; };

/* ---------- drawing ---------- */
function range(p){ var a = p.range === "full" ? 21 : midi(p.from || "C4"), b = p.range === "full" ? 108 : midi(p.to || "C6"), r = []; for (var n = a; n <= b; n++) r.push(n); return r; }
/* a still picture of keys: 340 wide, colors from the stylesheet (kw, kb, kt), the same in light and dark */
ICA.keysSVG = function(o){
  var ks = range(o), w = ks.filter(function(n){ return !black(n); }), W = 336 / w.length, top = o.box ? 26 : 4, H = o.h || 96, x = {}, s = "", i = 0, marks = {};
  Object.keys(o.marks || {}).forEach(function(k){ marks[midi(k)] = o.marks[k]; });
  ks.forEach(function(n){ if (!black(n)){ x[n] = 2 + W * i++; s += '<rect class="kw' + (marks[n] !== undefined ? " on" : "") + '" x="' + x[n].toFixed(1) + '" y="' + top + '" width="' + W.toFixed(1) + '" height="' + H + '" rx="3"/>'; } });
  ks.forEach(function(n){ if (black(n)){ x[n] = x[n - 1] + W * (1 - 0.29 + LEAN[pc(n)]); s += '<rect class="kb' + (marks[n] !== undefined ? " on" : "") + '" x="' + x[n].toFixed(1) + '" y="' + top + '" width="' + (W * 0.58).toFixed(1) + '" height="' + (H * 0.6).toFixed(1) + '" rx="2"/>'; } });
  ks.forEach(function(n){ var t = marks[n] || (o.names && !black(n) ? letter(n) : ""); if (t && !black(n)) s += '<text class="kt" x="' + (x[n] + W / 2).toFixed(1) + '" y="' + (top + H - 9) + '" text-anchor="middle">' + ICA.esc(t) + '</text>'; });
  (o.box || []).forEach(function(b){ var a = x[midi(b[0])], z = x[midi(b[1])] + W * 0.58; s += '<path class="d-rosel" fill="none" stroke-width="2.5" d="M' + a.toFixed(1) + ' 22v-5H' + z.toFixed(1) + 'v5"/><text class="d-inkf" x="' + ((a + z) / 2).toFixed(1) + '" y="12" text-anchor="middle">' + ICA.esc(b[2]) + '</text>'; });
  return '<svg viewBox="0 0 340 ' + (top + H + 4) + '">' + s + '</svg>';
};
/* what a key looks like, for screen readers: the same clue that a seeing learner uses */
function describe(n, first, last){
  var end = n === first ? ", lowest key" : n === last ? ", highest key" : "";
  if (black(n)) return "Black key, " + ({1:"left of the two", 3:"right of the two", 6:"left of the three", 8:"middle of the three", 10:"right of the three"})[pc(n)] + end;
  return "White key, " + ({0:"just left of two black keys", 2:"between the two black keys", 4:"just right of two black keys", 5:"just left of three black keys", 7:"between the first and second of three black keys", 9:"between the second and third of three black keys", 11:"just right of three black keys"})[pc(n)] + end;
}
var REG = [], FULL = null;
/* where a key stands on a whole piano, in parts of 52 white keys */
function whitesBefore(n){ var c = 0; for (var k = 21; k < n; k++) if (!black(k)) c++; return c; }
function overview(){ return FULL || (FULL = ICA.keysSVG({range:"full", h:52}).replace("<svg ", '<svg preserveAspectRatio="none" aria-hidden="true" ')); }
M.html = function(p, cap){
  var id = REG.push(p) - 1, ks = range(p), h = "", whites = 0, first = ks[0], last = ks[ks.length - 1], lo = whitesBefore(first) / 52 * 100, hi = 100 - whitesBefore(last + 1) / 52 * 100;
  ks.forEach(function(n){ var b = black(n); if (!b) whites++;
    h += '<button type="button" class="pk ' + (b ? "pb" : "pw") + '" data-n="' + n + '" style="--i:' + (b ? whites + LEAN[pc(n)] : whites) + '" aria-label="' + describe(n, first, last) + '"><span aria-hidden="true">' + (b ? "" : letter(n)) + '</span></button>'; });
  return '<div class="mpiano' + (p.names ? " names" : "") + '" data-piano="' + id + '" role="group" aria-label="On-screen piano">' +
    '<div class="mp-case"><div class="mp-desk"><div class="mp-say" role="status"></div></div>' +
    '<div class="mp-map" data-map>' + overview() + '<b style="left:0;width:' + lo.toFixed(2) + '%"></b><b style="right:0;width:' + hi.toFixed(2) + '%"></b><i></i></div>' +
    '<div class="mp-fall" aria-hidden="true"><span>IT CHICK</span></div>' +
    '<div class="mp-bed"><div class="mp-scroll" tabindex="-1"><div class="mp-keys" style="--w:' + whites + '">' + h + '</div></div></div>' +
    '<div class="mp-slip"><button type="button" data-mv="-1" aria-label="Move to lower keys">◀ Lower</button><button type="button" data-mv="1" aria-label="Move to higher keys">Higher ▶</button></div></div>' +
    '<div class="mp-ctl">' + (p.noLetters ? "" : '<button type="button" class="btn small" data-names aria-pressed="' + !!p.names + '">Letters</button>') +
    (p.tune ? '<button type="button" class="btn small" data-hear>▶ Hear it</button><button type="button" class="btn small primary" data-follow>Follow the lights</button>' : "") +
    '<button type="button" class="btn small" data-big>⤢ Big piano</button></div></div>' + (cap ? '<div class="small muted mp-cap">' + ICA.md(cap) + '</div>' : "");
};

/* ---------- one piano at work ---------- */
var W = typeof WeakMap === "function" ? new WeakMap() : null;
function st(el){ var s = W.get(el); if (!s){ s = {p:REG[+el.getAttribute("data-piano")] || {}, step:0, got:{}, down:{}, tm:[]}; W.set(el, s); } return s; }
function keyEl(el, n){ return el.querySelector('.pk[data-n="' + n + '"]'); }
function keys(el){ return [].slice.call(el.querySelectorAll(".pk")).map(function(b){ return +b.getAttribute("data-n"); }); }
function fits(n, ok, all){ return ok.some(function(o){ var c = pc(n);
  if (o === "black2") return c === 1 || c === 3; if (o === "black3") return c === 6 || c === 8 || c === 10;
  if (o === "low") return n === all[0]; if (o === "high") return n === all[all.length - 1];
  return /\d$/.test(o) ? midi(o) === n : letter(n) === o.replace("#", "♯"); }); }
function say(el, html, cls){ var d = el.querySelector(".mp-say"); d.className = "mp-say" + (cls ? " " + cls : ""); d.innerHTML = html; }
function ask(el){ var s = st(el), q = s.p.steps && s.p.steps[s.step]; if (q) say(el, (s.p.steps.length > 1 ? '<span class="mp-n">' + (s.step + 1) + " of " + s.p.steps.length + "</span> " : "") + ICA.md(q.ask)); }
function flash(b, cls, ms){ if (!b) return; b.classList.add(cls); setTimeout(function(){ b.classList.remove(cls); }, ms || 500); }
function view(el, n){ var sc = el.querySelector(".mp-scroll"), b = keyEl(el, n); if (!sc || !b) return; var l = b.offsetLeft, r = l + b.offsetWidth;
  if (l < sc.scrollLeft + 4 || r > sc.scrollLeft + sc.clientWidth - 4) sc.scrollTo({left: Math.max(0, l - sc.clientWidth / 2), behavior: "smooth"}); }
function map(el){ var sc = el.querySelector(".mp-scroll"), i = el.querySelector(".mp-map i"), w = sc.scrollWidth || 1, fit = sc.scrollWidth <= sc.clientWidth + 2, ks = range(st(el).p), a = whitesBefore(ks[0]), z = whitesBefore(ks[ks.length - 1] + 1), part = (z - a) / 52 * 100;
  el.classList.toggle("fits", fit); i.style.left = (a / 52 * 100 + sc.scrollLeft / w * part) + "%"; i.style.width = Math.min(1, sc.clientWidth / w) * part + "%";
  el.querySelector('[data-mv="-1"]').disabled = sc.scrollLeft < 3; el.querySelector('[data-mv="1"]').disabled = sc.scrollLeft + sc.clientWidth > w - 3; }
/* the big piano: the whole screen, sideways on a phone held upright */
var BIG = null;
function middle(el){ var sc = el.querySelector(".mp-scroll"); return (sc.scrollLeft + sc.clientWidth / 2) / (sc.scrollWidth || 1); }
function center(el, m){ var sc = el.querySelector(".mp-scroll"); sc.scrollLeft = m * sc.scrollWidth - sc.clientWidth / 2; map(el); }
function turn(){ if (!BIG) return; var up = root.innerHeight > root.innerWidth; BIG.el.classList.toggle("turned", up); center(BIG.el, BIG.mid); }
function big(el){
  if (BIG) return small(); var m = middle(el), hold = document.createElement("div"); hold.style.height = el.offsetHeight + "px"; hold.className = "mp-hold"; el.parentNode.insertBefore(hold, el);
  BIG = {el:el, hold:hold, mid:m}; document.body.appendChild(el); el.classList.add("big"); document.documentElement.classList.add("mp-open"); el.querySelector("[data-big]").textContent = "✕ Close"; turn();
  var d = document.documentElement; if (d.requestFullscreen && matchMedia("(pointer:coarse)").matches) d.requestFullscreen().then(function(){ BIG && (BIG.fs = true); return screen.orientation && screen.orientation.lock ? screen.orientation.lock("landscape") : null; }).catch(function(){}).then(function(){ setTimeout(turn, 250); });
  el.querySelector("[data-big]").focus({preventScroll:true});
}
function small(){ if (!BIG) return; var b = BIG, m = middle(b.el); BIG = null; b.el.classList.remove("big", "turned"); document.documentElement.classList.remove("mp-open"); b.el.querySelector("[data-big]").textContent = "⤢ Big piano";
  if (b.hold.parentNode && document.documentElement.contains(b.hold)){ b.hold.parentNode.insertBefore(b.el, b.hold); b.hold.remove(); center(b.el, m); } else b.el.remove();
  try { screen.orientation.unlock(); } catch(e){} if (document.fullscreenElement) document.exitFullscreen().catch(function(){}); }
document.addEventListener("fullscreenchange", function(){ if (!document.fullscreenElement && BIG && BIG.fs) small(); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape") small(); });
root.addEventListener("hashchange", small);
/* the lit key in "Follow the lights" */
function light(el){ var s = st(el); if (s.follow !== undefined && s.follow !== null) while (s.p.tune[s.follow] && !s.p.tune[s.follow][0]) s.follow++;   /* a rest has no key: go to the next note */
  ICA.$$(".pk.next", el).forEach(function(b){ b.classList.remove("next"); }); if (s.follow === undefined || s.follow === null) return; var x = s.p.tune[s.follow]; if (!x) return; var n = midi(x[0]), b = keyEl(el, n); if (b){ b.classList.add("next"); view(el, n); } }
function quiet(el){ var s = st(el); s.tm.forEach(clearTimeout); s.tm = []; ICA.$$(".pk.play", el).forEach(function(b){ b.classList.remove("play"); }); (s.live || []).forEach(function(v){ if (v) v.off(); }); s.live = []; var h = el.querySelector("[data-hear]"); if (h) h.textContent = "▶ Hear it"; s.playing = false; }
function hear(el){ var s = st(el); if (s.playing){ quiet(el); return; } quiet(el); s.follow = null; light(el);
  var t0 = M.now() + 0.15, beat = 60 / (s.p.bpm || 96), t = 0; if (!level()) say(el, "The sound is off. Turn it up in Settings → Sound effects.", "no"); s.playing = true; el.querySelector("[data-hear]").textContent = "■ Stop";
  s.p.tune.forEach(function(x){ var d = x[1] * beat; if (x[0]){ var n = midi(x[0]); s.live.push(M.note(n, t0 + t, d * 0.92));
      s.tm.push(setTimeout(function(){ var b = keyEl(el, n); view(el, n); flash(b, "play", d * 850); }, (t + 0.13) * 1000)); } t += d; });
  s.tm.push(setTimeout(function(){ quiet(el); }, (t + 0.3) * 1000)); }
function press(el, n, quietly){
  var s = st(el), all = keys(el), b = keyEl(el, n); if (s.playing) quiet(el);
  if (!quietly){ var v = M.note(n); if (v){ if (s.down[n]) s.down[n].off(); s.down[n] = v; } }
  b.classList.add("down"); if (!level() && !s.warned){ s.warned = 1; if (!(s.p.steps && s.step < s.p.steps.length)) say(el, "The sound is off. Turn it up in Settings → Sound effects.", "no"); }
  if (s.follow !== undefined && s.follow !== null){ var x = s.p.tune[s.follow];
    if (midi(x[0]) === n){ s.follow++; while (s.p.tune[s.follow] && !s.p.tune[s.follow][0]) s.follow++; if (s.follow >= s.p.tune.length){ s.follow = null; light(el); say(el, ICA.md(s.p.tuneDone || "**You played the whole tune!** Now try it once more, a little more smoothly."), "ok"); } else { say(el, "Note " + s.follow + " of " + s.p.tune.length); light(el); } }
    else say(el, "Almost! Look for the glowing key.", "part"); return; }
  var q = s.p.steps && s.p.steps[s.step]; if (!q) return;
  if (!fits(n, q.ok, all)){ flash(b, "bad"); s.miss = (s.miss || 0) + 1; var nm = black(n) ? "That’s a black key." : q.name === false ? "Not that one." : "That’s " + (/^[AEF]/.test(letter(n)) ? "an " : "a ") + "**" + letter(n) + "**."; say(el, ICA.md(nm + " " + (q.hint || "")), "no"); if (s.onMiss) s.onMiss(n, nm + " " + (q.hint || "")); return; }
  if (s.got[n]){ return; } s.got[n] = 1; b.classList.add("good");
  if (q.all){ var need = all.filter(function(k){ return fits(k, q.ok, all); }), left = need.filter(function(k){ return !s.got[k]; }).length; if (left){ say(el, "Yes! " + left + " more to find." + (need.some(function(k){ return !s.got[k] && hidden(el, k); }) ? " Move the piano with **Lower** and **Higher**.".replace(/\*\*(\w+)\*\*/g, "<b>$1</b>") : ""), "ok"); return; } }
  s.step++; var end = s.step >= s.p.steps.length, yes = q.yes ? ICA.md(q.yes) : "Yes!";
  if (end){ say(el, yes + (s.p.done ? " " + ICA.md(s.p.done) : ""), "ok"); if (s.onDone) s.onDone(s.miss || 0); }
  else { var nx = s.p.steps[s.step]; say(el, '<span class="mp-yes">' + yes + '</span> <span class="mp-n">' + (s.step + 1) + " of " + s.p.steps.length + "</span> " + ICA.md(nx.ask)); if (!nx.keep){ var g = s.got; s.got = {}; setTimeout(function(){ Object.keys(g).forEach(function(k){ if (!s.got[k]) keyEl(el, k).classList.remove("good"); }); }, 700); } }
}
function hidden(el, n){ var sc = el.querySelector(".mp-scroll"), b = keyEl(el, n); return b.offsetLeft + b.offsetWidth / 2 < sc.scrollLeft || b.offsetLeft + b.offsetWidth / 2 > sc.scrollLeft + sc.clientWidth; }
function lift(el, n){ var s = st(el), b = keyEl(el, n); if (b) b.classList.remove("down"); if (s.down[n]){ s.down[n].off(); delete s.down[n]; } }
/* set up a piano when it appears on the page */
function wake(el){ if (el._on) return; el._on = 1; var s = st(el), p = s.p, sc = el.querySelector(".mp-scroll");
  (p.marks || []).forEach(function(k){ var b = keyEl(el, midi(k)); if (b) b.classList.add("mark"); });
  if (p.steps) ask(el); else if (p.say) say(el, ICA.md(p.say));
  if (p.start) sc.scrollLeft = keyEl(el, midi(p.start)).offsetLeft;
  sc.addEventListener("scroll", function(){ map(el); }, {passive:true}); map(el); setTimeout(function(){ map(el); }, 300); }
M.wake = wake; M.state = st;
function scan(){ [].forEach.call(document.querySelectorAll(".mpiano"), wake); }
if (root.MutationObserver) new MutationObserver(function(){ scan(); }).observe(document.documentElement, {childList:true, subtree:true});
root.addEventListener("resize", function(){ turn(); [].forEach.call(document.querySelectorAll(".mpiano"), map); });

/* fingers and mouse: several keys at once, and sliding along the keys */
var PT = {};
function under(e){ var x = document.elementFromPoint(e.clientX, e.clientY); return x && x.closest ? x.closest(".pk") : null; }
document.addEventListener("pointerdown", function(e){ var b = e.target.closest && e.target.closest(".pk"); if (!b || e.button) return; var el = b.closest(".mpiano"), n = +b.getAttribute("data-n");
  wake(el); if (b.hasPointerCapture && b.hasPointerCapture(e.pointerId)) b.releasePointerCapture(e.pointerId); PT[e.pointerId] = {el:el, n:n}; b._pd = Date.now(); press(el, n); });
document.addEventListener("pointermove", function(e){ var p = PT[e.pointerId]; if (!p) return; var b = under(e); if (!b || b.closest(".mpiano") !== p.el) return; var n = +b.getAttribute("data-n"); if (n === p.n) return; var s = st(p.el);
  lift(p.el, p.n); p.n = n; if ((s.p.steps && s.step < s.p.steps.length) || (s.follow !== undefined && s.follow !== null)){ p.n = -1; return; } press(p.el, n); });
["pointerup", "pointercancel"].forEach(function(k){ document.addEventListener(k, function(e){ var p = PT[e.pointerId]; if (!p) return; delete PT[e.pointerId]; if (p.n > -1) lift(p.el, p.n); }); });
/* keyboard, switch and screen-reader presses arrive as a click without a pointer */
document.addEventListener("click", function(e){ var t = e.target.closest && e.target.closest(".mpiano button"); if (!t) return; var el = t.closest(".mpiano"), s = st(el), sc = el.querySelector(".mp-scroll");
  if (t.classList.contains("pk")){ if (Date.now() - (t._pd || 0) < 1500) return; var n = +t.getAttribute("data-n"); press(el, n); setTimeout(function(){ lift(el, n); }, 350); return; }
  if (t.hasAttribute("data-mv")) sc.scrollBy({left: +t.getAttribute("data-mv") * sc.clientWidth * 0.75, behavior: "smooth"});
  else if (t.hasAttribute("data-names")){ var on = el.classList.toggle("names"); t.setAttribute("aria-pressed", on); }
  else if (t.hasAttribute("data-big")) big(el);
  else if (t.hasAttribute("data-hear")) hear(el);
  else if (t.hasAttribute("data-follow")){ quiet(el); s.follow = 0; say(el, "Press the glowing key. Take all the time you like."); light(el); } });
/* tap or slide on the little piano to go there */
function jump(e, m){ var el = m.closest(".mpiano"), sc = el.querySelector(".mp-scroll"), r = m.getBoundingClientRect(), f = el.classList.contains("turned") ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width,
  ks = range(st(el).p), a = whitesBefore(ks[0]) / 52, z = whitesBefore(ks[ks.length - 1] + 1) / 52; sc.scrollLeft = (f - a) / (z - a) * sc.scrollWidth - sc.clientWidth / 2; }
var MAPPT = null;
document.addEventListener("pointerdown", function(e){ var m = e.target.closest && e.target.closest(".mp-map"); if (!m) return; MAPPT = m; try { m.setPointerCapture(e.pointerId); } catch(x){} jump(e, m); });
document.addEventListener("pointermove", function(e){ if (MAPPT) jump(e, MAPPT); });
["pointerup", "pointercancel"].forEach(function(k){ document.addEventListener(k, function(){ MAPPT = null; }); });
["pointerup", "click", "keydown"].forEach(function(k){ document.addEventListener(k, function(){ if (AC && AC.state !== "running" && AC.state !== "closed") AC.resume(); }, true); });
document.addEventListener("visibilitychange", function(){ if (document.hidden) [].forEach.call(document.querySelectorAll(".mpiano"), quiet); });
root.ICAMusic = M;
})(window);
