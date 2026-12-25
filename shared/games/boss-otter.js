/* Boss of Technology and Society: Pebble the sea otter, "Keep the raft level" (sort, Dec 2026).
   A big raft between a harbor crane and the pier. Its two sides are two of the buckets, the items are crates. Everything on its own side: the raft floats level.
   Three rounds, three different jobs, the same knowledge:
   Round 1: one side of the raft is too light. Which of the crates on the pier belongs there? (There is always one that does and one that doesn't.)
   Round 2: Pebble has loaded the raft at night, and it leans. Find the crates that are on the wrong side; the crane carries them over. One, two or three of them, and nobody says how many. After a mistake everything slides and some other crates are wrong.
   Round 3: a wave has left seaweed on the names. One crate at a time: which side? What is on board tells you. After every second crate Pebble turns the raft around.
   With 3 or 4 buckets the raft carries two of them; the others are the crates that belong on neither side.
   Nobody walks on water: the chick stays on the pier, Pebble floats on her back or sits on the pier or the raft. */
(function(root){
"use strict";
var K = "#3b2419";
function count(x){ var n = x.buckets.map(function(){ return 0; }); x.items.forEach(function(i){ n[i.b]++; }); return n; }
function len2(L){ return L.slice().sort(function(a, b){ return a - b; }); }
/* how tall the texts get, in px, with the small letters: measured on every exercise of the course */
function fit(x){ var P = root.AdvPick; if (x.type !== "sort" || x.buckets.length < 2 || x.items.some(function(i){ return i.b == null || i.b < 0; }) || P.sad(x) || /killing/i.test(JSON.stringify(x))) return 9;
  var n = count(x), two = len2(n).slice(-2), W = Math.min(root.innerWidth || 390, 600), H = root.innerHeight || 780, z = W < 560 ? 2 : 3, sm = W < 375 || H < 641, col = W / 2 - 14;
  if (two[0] < 2 && n.length < 4 && two[1] < 3 || two[0] < 1 || two[0] + two[1] < 4) return 9;
  function t(s, w){ return 20 * Math.ceil(P.len(s) * 8.1 / (w - 26)) + 17; }
  var c = len2(x.items.map(function(i){ return t(i.t, col); })), s = Math.max(44, Math.max.apply(null, x.buckets.map(function(b){ return t(b, col) - 4; }))), full = len2(x.items.map(function(i){ return t(i.t, W - 14); })), q = 19 * Math.max(0, Math.ceil(P.len(x.q) * 8.2 / (W - (sm ? 40 : 110))) - 1);
  var room = H - 58 - 112 - s - 62 * z / 2 - (sm ? 26 : 34 + q), a = c[c.length > 4 ? 3 : c.length - 1] + c[1] + 30, b = c[c.length - 1] + full[full.length - 1] + 30 + (n.length > 2 ? 50 : 0), d = full[full.length - 1] + full[full.length - 2] + 62;
  if (W < 340 && (P.len(x.q) > (x.buckets.length > 2 ? 100 : 120) || x.buckets.length === 3 && x.items.some(function(i){ return P.len(i.t) > 66; }))) return 9;   /* measured */
  return P.full(Math.max(a, b, d) / room * (W < 340 ? .97 : 1)); }

/* ---------- pictures for the round and for the map ---------- */
/* one small crate with a paper on it; x = its middle, y = its foot */
function mini(A, x, y, wet, lit){ x = Math.round(x); y = Math.round(y); A.ob(x - 8, y - 13, 16, 13, wet ? "#8a7a68" : "#c08a5c"); A.box(x - 8, y - 13, 16, 2, wet ? "#a9b4b8" : "#e6b888"); A.box(x - 8, y - 2, 16, 2, "#8c5c3e"); A.box(x - 8, y - 11, 2, 9, wet ? "#75685a" : "#a87048"); A.box(x + 6, y - 11, 2, 9, wet ? "#75685a" : "#a87048"); A.box(x - 5, y - 10, 10, 7, wet ? "#d2e6ee" : lit || "#fff6e0"); A.box(x - 3, y - 8, 6, 1, "#a87650"); A.box(x - 3, y - 6, 4, 1, "#a87650"); }
/* the lighthouse, h high, its foot at y */
function tower(A, cx, y, h, far){ var i, w, n = h - 17, r = far ? ["#e58a76", "#cf7565", "#f8f3e4", "#dfe0d8"] : ["#e0503a", "#b84634", "#fff6e0", "#e6dac0"], O = far ? "#6d6f7e" : K; for (i = 0; i < n; i++){ w = Math.round(8 - i * 3 / n); var c = Math.floor(i * 5 / n) % 2; A.box(cx - w - 1, y - i - 1, w * 2 + 3, 1, O); A.box(cx - w, y - i - 1, w * 2 + 1, 1, r[c ? 0 : 2]); A.box(cx + w - 2, y - i - 1, 3, 1, r[c ? 1 : 3]); }
  A.box(cx - 8, y - n - 3, 17, 3, O); A.box(cx - 7, y - n - 2, 15, 1, far ? "#a98d80" : "#8c5c3e"); A.box(cx - 5, y - n - 11, 11, 8, O); A.box(cx - 4, y - n - 10, 9, 7, "#ffe07a"); A.box(cx, y - n - 10, 1, 7, "#e8a030"); A.box(cx - 3, y - n - 9, 2, 5, "#fff6cc");
  for (i = 0; i < 5; i++){ A.box(cx - 6 + i, y - n - 12 - i, 13 - i * 2, 1, O); if (i < 4) A.box(cx - 5 + i, y - n - 12 - i, 11 - i * 2, 1, far ? "#d98a78" : "#c0503c"); } A.box(cx, y - n - 18, 1, 2, O); A.box(cx - 2, y - 9, 5, 9, O); A.box(cx - 1, y - 8, 3, 8, far ? "#9a7f74" : "#8c5c3e"); A.box(cx - 1, y - n + 8, 3, 4, O); A.box(cx, y - n + 9, 1, 2, "#ffe07a"); }
function cloud(A, x, y, s){ [[0, 0, 9], [-9, 3, 6], [9, 3, 7], [2, -4, 6]].forEach(function(q){ A.disc(x + q[0] * s, y + q[1] * s, Math.round(q[2] * s * 1.3), Math.round(q[2] * s * .62), "#ffffff"); }); A.box(x - 15 * s, y + 5 * s, 32 * s, 2, "#e4f3fa"); }
/* the logs of the raft: w wide, the deck on top, the front h high; 0, 0 = the left end of the back edge */
function raft(A, w, h){ var i, x, y; A.box(1, 0, w - 2, 9, K); A.box(2, 1, w - 4, 7, "#dcae7c"); A.box(2, 1, w - 4, 1, "#f0cc9c"); for (x = 13; x < w - 4; x += 12){ A.box(x, 1, 1, 7, "#b07c4e"); } for (i = 0; i < w / 9; i++) A.box(4 + A.hash(i, 4) * (w - 12), 2 + A.hash(i, 6) * 5, 3, 1, "#c89663");
  var n = Math.max(2, Math.round(h / 8)), y0 = 8; for (i = 0; i < n; i++){ y = y0 + Math.round(i * h / n); var e = y0 + Math.round((i + 1) * h / n), H = e - y; A.box(0, y, w, H + 1, K); A.box(1, y + 1, w - 2, H - 1, "#b07c4e"); A.box(1, y + 1, w - 2, Math.max(1, Math.round(H * .3)), "#cf9a68"); A.box(1, e - 2, w - 2, 2, "#8c5c3e"); A.box(2, y + 1, 3, H - 1, "#e6c496"); A.box(3, y + 2, 1, H - 3, "#b07c4e"); A.box(w - 5, y + 1, 3, H - 1, "#e6c496"); A.box(w - 4, y + 2, 1, H - 3, "#b07c4e"); }
  [Math.round(w / 2) - 2].forEach(function(X){ A.box(X - 1, 7, 6, h + 3, K); for (var j = 0; j < h + 1; j++) A.box(X, 8 + j, 4, 1, j % 3 === 2 ? "#b99a68" : "#f2dfb4"); }); }

root.AdvBoss.add("otter", {title: "Keep the raft level", types: ["sort"], fit: fit,
  land: {h: 80, draw: function(A, CP, cx, y){ var i, g = A.g();
    /* in the harbor the boss stands on the left, so everything is drawn the other way round: the raft on the right */
    g.save(); g.translate(cx * 2 + 1, 0); g.scale(-1, 1);
    /* the island with the lighthouse */
    A.disc(cx + 3, y - 7, 43, 13, "#3f86ad"); A.disc(cx + 3, y - 8, 42, 12, "#a8dcef"); A.disc(cx + 3, y - 8, 40, 11, "#e6cf9c"); A.disc(cx + 4, y - 11, 32, 7, "#a9d18e"); A.disc(cx + 2, y - 12, 22, 4, "#bcdf9f");
    tower(A, cx - 2, y - 11, 66); [[24, -14], [-22, -13]].forEach(function(q){ A.disc(cx + q[0], y + q[1], 5, 3, K); A.disc(cx + q[0], y + q[1], 4, 2, "#a9a7a0"); A.box(cx + q[0] - 2, y + q[1] - 2, 3, 1, "#d2d0c6"); });
    /* the small pier and the raft tied to it */
    [-19, -9].forEach(function(d){ A.box(cx + d, y - 3, 3, 8, K); A.box(cx + d + 1, y - 3, 1, 7, "#8c5c3e"); }); A.ob(cx - 21, y - 8, 20, 6, "#c99a66"); A.box(cx - 21, y - 8, 20, 1, "#ecc48e"); for (i = 0; i < 4; i++) A.box(cx - 17 + i * 5, y - 7, 1, 5, "#8c5c3e");
    A.box(cx - 52, y + 4, 32, 3, "#3f86ad"); A.box(cx - 50, y + 6, 27, 1, "#a8dcef"); A.ob(cx - 51, y - 5, 28, 3, "#dcae7c"); A.ob(cx - 51, y - 1, 28, 5, "#b07c4e"); A.box(cx - 51, y - 1, 28, 2, "#cf9a68"); A.box(cx - 38, y - 2, 2, 6, "#f2dfb4"); A.ob(cx - 48, y, 7, 3, "#fff1d6"); A.ob(cx - 33, y, 7, 3, "#fff1d6");
    [[-49, 0], [-34, 0]].forEach(function(q){ A.ob(cx + q[0], y - 13, 8, 8, "#c08a5c"); A.box(cx + q[0], y - 13, 8, 1, "#e6b888"); A.box(cx + q[0] + 2, y - 11, 4, 4, "#fff6e0"); }); A.box(cx - 23, y - 5, 3, 1, "#f2dfb4");
    /* the crane */
    A.ob(cx - 38, y - 38, 2, 32, "#4a7fb5"); A.ob(cx - 48, y - 40, 24, 3, "#5b93c6"); A.box(cx - 48, y - 40, 24, 1, "#a6cdee"); A.box(cx - 45, y - 37, 1, 13, K); A.box(cx - 46, y - 24, 3, 2, "#e0a030"); g.restore(); }},
  lines: {hello: "“Hello! My raft only stays level when every crate is on the right side.<br><b>Can you help me load it?</b>”", go: "I’ll help!",
    next: ["“Everything is on board! I loaded the next raft by myself in the dark, so some crates are on the wrong side. Can you find them?”", "“The raft is level again! In the last round, seaweed covers the names of the two sides. Look at the crates that are already there to find out which side is which.”"],
    lose: "“Splash! That was your last egg, but I found three new ones for you. Let’s try this round again.”", later: "“That’s fine! I’ll float here until you come back.”", bye: "“You put every crate on the right side, and now my raft floats perfectly. Come and float with me any time!”"},
  make: function(S, B, H){
  var A = H.A, P = H.P, md = H.md, clamp = H.clamp, snd = H.snd, PI = Math.PI, G = {}, V = {}, E = null;
  var ex = null, rnd = 0, sides = [], recs = [], pool = [], rest = [], ask = null, cur = null, placed = 0, goal = 0, left = 0, covered = false, none = null, both = true, probe = null, TW = [], lastFloor = -1, said = "", again3 = 0;
  var hook = {x: 0, y: 20, tx: 0, ty: 20, c: null}, tilt = 0, vt = 0, lean = 0, turn = 1, peb = {x: 0, y: 0, tx: 0, on: false, joy: -9, k: 0}, me = {x: 0, joy: -9, sad: -9, hop: -9}, rings = [], drag = null, quiet = -9;

  function wood(c, l, d){ return "box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 3px 0 " + l + ",inset 0 -4px 0 " + d + ",inset 4px 0 0 " + c + ",inset -4px 0 0 " + c + "}"; }
  H.css("otter", ".adv .adv-l.ocr{margin:0;padding:7px 11px 9px;min-width:0;max-width:none;min-height:44px;line-height:1.25;background:#fff6e0;font-weight:400;overflow-wrap:anywhere;" + wood("#c08a5c", "#e6b888", "#a87048") +
    ".adv.sm .adv-l.ocr{padding:6px 9px 7px;line-height:1.22}.adv .adv-l.ocr:disabled,.adv .adv-l.osign:disabled{color:#2b1a12;cursor:default;opacity:1}" +
    ".adv .adv-l.ocr.ok{background:#e2f3cf}.adv .adv-l.ocr.no{background:#fbd0c4}" +
    ".adv.otight .adv-l.ocr{font-size:14.5px;line-height:1.2;padding:5px 8px 6px}.adv.otight .adv-l.osign{font-size:14.5px;padding:3px 6px 5px}.adv.otight .adv-l.osign.weed{font-size:22px}" +
    ".adv .adv-l.osign{margin:0;min-width:0;max-width:none;min-height:44px;padding:4px 8px 6px;line-height:1.2;background:#ffeec6;transition:opacity .12s}.adv .adv-l.osign.ask{background:#ffd65c;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e0a030,inset 0 3px 0 #fff0b0}" +
    ".adv .adv-l.osign.weed{color:#f0ffd8;font-size:25px;line-height:1;background:repeating-linear-gradient(100deg,#3f7a56 0 9px,#4d8f62 9px 18px,#366b4c 18px 24px);box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #2b5a40,inset 0 3px 0 #76b07c}.osign.weed span{background:#2b5a40;padding:1px 11px 4px}" +
    ".adv.oscroll .adv-in{overflow-y:auto}.adv.oscroll .adv-stage{flex:none}.adv.oscroll .adv-wipe:not(.shut){display:none}.adv.oscroll .adv-top{position:sticky;top:0;z-index:7}.adv.oscroll .adv-say{position:sticky;bottom:0}.adv .adv-l.ocr,.adv .adv-l.osign{touch-action:none}.adv.oscroll .adv-l.ocr,.adv.oscroll .adv-l.osign{touch-action:pan-y}.adv .adv-l.ocr.gone,.adv .adv-l.osign.gone{opacity:0;pointer-events:none}.adv button.ocr{animation:none}.adv button.ocr.opop{animation:advpop .28s backwards}.adv button.osign{animation:none}.adv button.ocr:focus-visible,.adv button.osign:focus-visible{outline-offset:-1px;z-index:3}" +
    ".adv .adv-l.onone{margin:0;min-width:0;font-size:16px;padding:4px 16px 7px;background:#cfe6ee;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #9cc4d2,inset 0 3px 0 #eefafe}.adv-bub .oq{display:block;font-weight:700;margin-top:2px}.adv-bub .oa{display:block;margin-top:1px}" +
    "@media (prefers-reduced-motion:reduce){.adv .adv-l.osign{transition:none}.adv button.ocr.opop{animation:none}}");

  /* ---------- little helpers ---------- */
  function mute(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
  function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !mute()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
  function Z(t, d, v, f){ if (root.ArcadeFX && !mute()) root.ArcadeFX.noise(t, d, v, f); }
  var song = {
    winch: function(){ for (var i = 0; i < 6; i++){ T(210 + i * 16, i * .06, .035, "triangle", .13, 190); Z(i * .06, .02, .09, 2600); } },
    land: function(){ T(170, 0, .16, "triangle", .5, 90); Z(0, .1, .42, 1000); T(340, .02, .07, "triangle", .2, 230); },
    creak: function(){ T(190, 0, .3, "sawtooth", .035, 120); T(150, .26, .24, "sawtooth", .03, 210); Z(0, .3, .1, 700); },
    chirp: function(){ [[1250, 0], [1500, .1], [1350, .2]].forEach(function(q){ T(q[0], q[1], .07, "sine", .12, q[0] * 1.3); }); },
    level: function(){ [523, 784, 1047].forEach(function(f, i){ T(f, i * .09, .3, "sine", .14); T(f * 2, i * .09, .15, "sine", .04); }); },
    wave: function(){ Z(0, .7, .3, 900); Z(.15, .6, .22, 2600); Z(.35, .5, .14, 5200); }
  };
  function tw(d, fn, end){ if (S.rm || !(d > 0)){ if (fn) fn(1); if (end) end(); return; } TW.push({t: S.t, d: d, fn: fn, end: end}); }
  function run(){ TW.slice().forEach(function(q){ if (TW.indexOf(q) < 0) return; var k = clamp((S.t - q.t) / q.d, 0, 1); if (q.fn) q.fn(k); if (k >= 1){ TW.splice(TW.indexOf(q), 1); if (q.end) q.end(); } }); }
  function soft(k){ return k < .5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2; }
  function mix(a, b, k){ return a + (b - a) * k; }
  function fits(it, b){ return it.b === b || (it.also || []).indexOf(b) > -1; }
  function plain(h){ var d = document.createElement("div"); d.innerHTML = h; [].forEach.call(d.querySelectorAll("rt"), function(r){ r.remove(); }); return d.textContent; }
  function off(x){ return tilt * (x - S.W / 2) / (S.W / 2); }
  function ring(x, y, r){ rings.push({x: x, y: y, r: r, t: S.t}); }
  function splash(x, y, big){ snd.splash(); ring(x, y, big ? 20 : 13); ring(x, y, big ? 12 : 8); S.burst(x, y, ["#ffffff", "#a8dcef", "#d8f2fb"], big ? 18 : 10); }
  function where(s){ return s.pos ? "right" : "left"; }
  function other(s){ return sides[1 - sides.indexOf(s)]; }
  function on(s){ return recs.filter(function(c){ return c.side === s; }); }
  function pier(){ return recs.filter(function(c){ return !c.side && !c.out; }); }

  /* ---------- what the text says ---------- */
  function q(){ return '<span class="oq">' + md(ex.q) + "</span>"; }
  function job(){ return '<span class="oa">' + (rnd === 0 ? ask ? "Which crate belongs on the <b>" + where(ask) + "</b> side?" : "" : rnd === 1 ? left === goal ? "Tap a crate that is on the <b>wrong</b> side." : "The raft is still leaning. Which other crate is on the wrong side?" : "Which side is this crate for?" + (ex.buckets.length > 2 ? " Or neither?" : "")) + "</span>"; }
  function job2(){ return !V.tight ? job() : rnd === 1 ? '<span class="oa"><b>Which other crate is on the wrong side?</b></span>' : ""; }   /* the smallest phones: a short form. A tap on the text brings back all of it */
  /* round 3: the names that are under the seaweed. With more than two groups it is two of them */
  function names(){ if (rnd !== 2) return ""; var two = ex.buckets.length < 3; return '<span class="oa">' + (V.mum ? "" : "The names under the seaweed are " + (two ? "" : "two of these: ")) + ex.buckets.map(function(b){ return "<b>" + md(b) + "</b>"; }).join(two ? " and " : ", ") + ".</span>"; }
  function asks(){ return q() + (V.tight && rnd === 2 ? "" : job()) + names(); }
  function yay(it){ return (it.why ? md(it.why) : "Yes!") + (both ? q() : "") + (S.rm && again3 ? '<span class="oa">“Whee! I turned the raft around.”</span>' : ""); }
  /* after a mistake: [the reason as plain text (the referee formats it), more as html] */
  function quote(it){ return ": " + (/^[“"]/.test(it.t) ? it.t : "“" + it.t + "”") + (/[.!?][”"]?$/.test(it.t) ? " " : ". "); }
  /* a long text in short: enough to know which crate it was */
  function brief(it){ var t = String(it.t).replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[*`]/g, "").replace(/^[“"]|[”"]$/g, ""), w; if (t.length <= 38) return quote(it); w = t.slice(0, 32).replace(/\s+\S*$/, "").replace(/[,;:.]$/, ""); return ": “" + w + " ...” "; }
  function oops(it){ var w = it.why || "", t = V.tight; return [(rnd === 1 ? t ? "The pink crate was already on the right side. " : "This crate is already on the right side" + quote(it) : "This crate doesn’t belong on this side" + (rnd === 2 && !t ? quote(it) : brief(it))) + w,
    (rnd === 1 ? '<span class="oa"><b>' + (t ? "The crates have moved! Which one is wrong now?" : "Oh no, now all the crates have moved! Look at them again.") + "</b></span>" : "") + (both ? q() : "")]; }
  function sorry(it){ var o = oops(it); return md(o[0]) + (o[1] ? "<br>" + o[1] : ""); }
  function covers(L){ var w = S.g.canvas.closest(".adv"), b = w.querySelector(".adv-bub"), c = b.cloneNode(true), m = 0; c.removeAttribute("aria-live"); c.className = "adv-bub"; c.style.cssText = "position:absolute;left:0;right:0;bottom:0;visibility:hidden"; w.querySelector(".adv-wrap").appendChild(c); L.forEach(function(h){ c.querySelector("p").innerHTML = h; m = Math.max(m, c.offsetHeight); }); c.remove(); return Math.max(0, m - w.querySelector(".adv-say").offsetHeight) / S.z + 9; }   /* 9: the board with her name */

  /* ---------- the plan of the picture: crane, raft (deck, front with the names, water line), a strip of water with Pebble, the pier ---------- */
  var TOP = 17, DECK = 6;
  /* the window got too small in the middle of a round (a phone on its side): the picture gets taller than the window and can be scrolled, so that everything stays in reach */
  var tallNow = 0, dims = "", mine = false, box = S.g.canvas.closest(".adv"), stage = S.g.canvas.parentNode;
  function grow(n){ if (n < 3 && !tallNow || n < 1) return; if (tallNow && dims !== root.innerWidth + "x" + root.innerHeight){ shrink(); again2(); return; } dims = root.innerWidth + "x" + root.innerHeight; tallNow = stage.clientHeight + Math.ceil(n * S.z) + 2; stage.style.minHeight = tallNow + "px"; box.classList.add("oscroll"); again2(); }
  /* the next picture (the map, or after leaving) gets its normal height back */
  watch();
  function watch(){ var iv = setInterval(function(){ var L = root.Adventure.last(), g = L && L.G(); if (box.isConnected && g && g.game === G) return; if (!box.isConnected || g){ clearInterval(iv); root.removeEventListener("resize", small, true); if (shrink() && box.isConnected) root.dispatchEvent(new Event("resize")); } }, 500); }
  function again2(){ setTimeout(function(){ if (!box.isConnected) return; mine = true; root.dispatchEvent(new Event("resize")); mine = false; if (tallNow && rnd !== 1) box.querySelector(".adv-in").scrollTop = 9999; }, 0); }
  function shrink(){ if (!tallNow) return false; tallNow = 0; stage.style.minHeight = ""; box.classList.remove("oscroll"); box.querySelector(".adv-in").scrollTop = 0; return true; }
  function small(){ if (!mine && tallNow && dims !== root.innerWidth + "x" + root.innerHeight && shrink()) again2(); }
  root.addEventListener("resize", small, true);
  /* the smallest phones: slightly smaller letters, less water, and Pebble sits on the pier the whole time */
  function snug(on){ V.tight = on; TOP = on ? 5 : 17; S.g.canvas.closest(".adv").classList.toggle("otight", on); }
  function tall(html, cls, w){ probe.className = "adv-l " + cls; probe.style.width = w + "px"; probe.innerHTML = html; return probe.offsetHeight / S.z; }
  function lay(){ var W = S.W; V.hz = Math.round(clamp(S.H * .27, 46, 84)); if (!probe || !probe.isConnected){ probe = document.createElement("div"); probe.style.visibility = "hidden"; probe.setAttribute("aria-hidden", "true"); S.g.canvas.closest(".adv").querySelector(".adv-ui").appendChild(probe); }
    probe.style.display = "";
    if (!ex) hello(); else if (B.phase === "play"){ plan(); trim(); } else { if (B.phase === "end" && shrink()) again2(); finale(); }
    probe.style.display = "none"; probe.className = "";
    if (!E || E.W !== W || E.H !== S.H || S.rm){ E = {deck: V.deck, fh: V.fh, py: V.py, W: W, H: S.H}; arrange(true); hook.x = hook.tx = Math.round(W / 2); if (!peb.on) peb.x = 0; } else arrange(); look(); }
  /* a small screen has room for two crates on the pier: the third one waits. One that belongs on the light side and one that doesn't always stay */
  function trim(){ if (rnd || !ask) return; var L; while ((L = pier()).length > V.n){ var c = L.filter(function(c){ var R = L.filter(function(r){ return r !== c; }); return !c.fly && R.some(function(r){ return fits(r.it, ask.b); }) && R.some(function(r){ return !fits(r.it, ask.b); }); })[0]; if (!c) return; strip(c); recs.splice(recs.indexOf(c), 1); pool.push(c); } }
  function hello(){ snug(false); var fl = S.floor(); V.rw = Math.min(S.W - 8, 184); V.fh = 20; V.strip = 30; var hi = V.hz + 32 + V.fh + 3 + V.strip, lo = fl - 14; V.py = Math.round(hi < lo ? mix(hi, lo, .5) : lo); V.deck = Math.round(V.py - V.strip - V.fh - 3); }
  function frame(){ var W = S.W; V.colw = Math.min(Math.floor((W - 12) / 2), S.H < 170 ? 140 : 104); V.step = V.colw + 3; V.rw = V.colw * 2 + 10; V.cw = Math.floor((V.colw - 3) * S.z); V.sh = Math.max(44 / S.z, Math.max.apply(null, sides.map(function(s){ return tall("<span>" + md(ex.buckets[s.b]) + "</span>", "osign", V.cw - 4); }))); V.fh = Math.ceil(V.sh) + 5; V.pw = Math.floor(Math.min(W - 14, 170) * S.z); }
  function measure(){ recs.concat(pool).forEach(function(c){ c.rh = tall(H.word(c.it.t), "ocr", V.cw); c.ph = tall(H.word(c.it.t), "ocr", V.pw); }); }
  function top(L, k){ return L.slice().sort(function(a, b){ return b - a; }).slice(0, k).reduce(function(a, b){ return a + b + 3.5; }, 0); }
  function plan(){ var all = recs.concat(pool), tries = rnd === 0 ? [[1, 0, 3], [1, 1, 3], [0, 1, 3], [1, 1, 2], [0, 1, 2], [1, 2, 2], [0, 2, 2]] : [[1, 0], [1, 1], [1, 2], [1, 3], [0, 2], [0, 3]], t, fl, need, free, L = [asks()];
    all.forEach(function(c){ L.push(yay(c.it) + job2(), sorry(c.it) + (rnd ? "" : job2())); }); if (rnd === 1) L.push(yay(all[0].it) + job2());
    for (t = 0; t < tries.length; t++){ both = !!tries[t][0]; S.small(!!tries[t][1]); snug(tries[t][1] > 1); V.mum = tries[t][1] > 2; frame(); measure(); V.n = tries[t][2] || 0; L = [asks()]; all.forEach(function(c){ L.push(yay(c.it) + job2(), sorry(c.it) + (rnd ? "" : job2())); }); fl = S.H - covers(L); V.strip = V.tight ? 14 : 25; var base = TOP + V.fh + 3 + V.strip + 11;
      if (rnd === 0) need = base + 27 + top(all.map(function(c){ return c.ph; }), V.n) + 2;
      else if (rnd === 1){ need = base + (V.set ? now() : deep(all)); V.room = fl - base; }
      else { V.lone = Math.max.apply(null, all.map(function(c){ return c.ph; })); need = base + top(all.map(function(c){ return c.rh; }), 1) + 15 + V.lone + 5 + (none ? 47 / S.z + 3 : 0); }
      if (need <= fl) break; }
    V.t = Math.min(t, tries.length - 1); V.over = Math.round(need - fl); V.fl = fl; if (rnd !== 1 || V.set) grow(V.over); free = Math.max(0, fl - need);
    V.k = 0; if (rnd === 2){ V.k = 1; var hs = all.map(function(c){ return c.rh; }), one = top(hs, 1); while (V.k < 3 && top(hs, V.k + 1) - one <= free) V.k++; free -= top(hs, V.k) - one; }
    var more = V.tight ? 0 : Math.min(free * .25, 9); V.strip += more; free -= more; more = Math.min(free * .3, 14); free -= more;   /* a little air under the crates on the pier */
    V.py = Math.round(fl - (rnd === 1 ? 11 : need - base + 11 - (rnd === 0 ? 27 : top(all.map(function(c){ return c.rh; }), 1) + 15)) - more); if (rnd !== 1) V.pad = more; V.deck = Math.round(V.py - V.strip - V.fh - 3); }
  /* round 2: the tallest a side can get. The crates that are done turn into small ones when there is little room */
  function now(){ return 15.5 + Math.max.apply(null, sides.map(function(s){ return on(s).reduce(function(a, c){ return a + (c.fixed ? 0 : c.rh + 3.5); }, 0); })); }
  function deep(all){ var h = all.map(function(c){ return c.rh; }); return all.length > 4 ? top(h, 3) + 15 : top(h, 2) + 15; }
  /* the round is over: nothing waits on the pier, so there is room for the texts of what is on board */
  function finale(){ var fl = S.floor() - 9, k, hs; frame(); measure(); V.strip = V.tight ? 14 : 24; V.py = Math.round(fl - 10); V.deck = Math.round(V.py - V.strip - V.fh - 3); V.k = 0;
    function need(k){ return Math.max.apply(null, sides.map(function(s){ var L = on(s); return L.slice(-k).reduce(function(a, c){ return a + c.rh + 3.5; }, 0) + (L.length > k ? 15 : 0); })); }
    for (k = 1; k < 7; k++) if (need(k) <= V.deck - TOP + 9) V.k = k; var sp = V.deck - TOP - need(V.k || 1); if (sp > 30 && !V.tight){ V.strip += 8; V.deck -= 8; } }

  /* ---------- where every crate is ---------- */
  function card(c, cls){ if (!c.l){ c.l = S.lab(H.word(c.it.t), "ocr" + (cls ? " " + cls : ""), function(){ if (S.t - quiet > .15) tap(c); }); hold(c); } return c.l; }
  function strip(c){ if (c.l){ c.l.off(); c.l = null; } }
  /* the texts that are to be read now; everything else is a small crate */
  function texts(){ var play = B.phase === "play"; sides.forEach(function(s){ var L = on(s), k = !play || rnd === 2 ? V.k : rnd === 1 ? 9 : 0, tight = play && rnd === 1 && L.reduce(function(a, c){ return a + c.rh + 3.5; }, 0) > V.room + .5;
      L.forEach(function(c, i){ if (c.fly) return; var show = i >= L.length - k && !(tight && c.fixed); if (show) card(c); else strip(c); }); }); recs.forEach(function(c){ if (c.out && !c.fly) strip(c); if (!c.side && !c.out && !c.fly){ if (play) card(c); else strip(c); } }); }
  function arrange(now){ var W = S.W; texts(); if (!ex) return;
    sides.forEach(function(s){ s.x = Math.round(W / 2 + (s.pos ? 1 : -1) * V.step / 2); var L = on(s), m = L.filter(function(c){ return !c.l; }), y = V.deck, n = m.length + (ask === s && B.phase === "play" ? 1 : 0), d = Math.min(20, (V.colw - 18) / Math.max(1, n - 1));
      m.forEach(function(c, i){ c.tx = Math.round(s.x + (i - (n - 1) / 2) * d); c.ty = y; }); s.slot = Math.round(s.x + (n - 1 - (n - 1) / 2) * d); if (m.length) y -= 15.5; L.forEach(function(c){ if (!c.l) return; size(c, V.cw); c.tx = s.x; c.ty = y - c.rh / 2; y -= c.rh + 3.5; }); s.top = y;
      if (s.l){ s.l.el.style.width = V.cw - 4 + "px"; s.l.el.style.minHeight = Math.floor(V.sh * S.z) + "px"; s.l.fit(); } });
    var L = pier(), y = V.py + 11.5 + (rnd === 0 ? (V.pad || 0) * .4 : 0); L.forEach(function(c){ if (!c.l || c.fly) return; size(c, V.pw); c.tx = W / 2; c.ty = y + c.ph / 2; y += c.ph + 3.5; }); if (none){ if (B.phase === "play"){ none.at(W / 2, y + none.ah() / 2 + 1.5); } }
    if (now || S.rm) recs.forEach(function(c){ if (!c.fly){ c.x = c.tx; c.y = c.ty; } }); }
  function size(c, w){ var s = w + "px"; if (c.l.el.style.width !== s || !c.l.w){ c.l.el.style.width = s; c.l.fit(); } if (c.l.h !== c.l.el.offsetHeight) c.l.fit(); }
  /* names, colors and what a screen reader hears */
  function look(){ sides.forEach(function(s){ if (!s.l) return; var hid = covered, h = hid ? "<span>?</span>" : "<span>" + md(ex.buckets[s.b]) + "</span>"; if (s.html !== h){ s.html = h; s.l.html(h); } s.l.cls("osign" + (hid ? " weed" : ask === s && B.phase === "play" ? " ask" : "") + (s.gone ? " gone" : "")); s.l.el.disabled = !(B.phase === "play" && rnd === 2);
      s.l.el.setAttribute("aria-label", (s.pos ? "Right" : "Left") + " side" + (hid ? ", its name is under seaweed" : ": " + plain(md(ex.buckets[s.b]))) + ". " + (on(s).length ? "On board: " + on(s).map(function(c){ return plain(H.word(c.it.t)); }).join("; ") : "Nothing on board yet") + "."); });
    recs.forEach(function(c){ if (!c.l) return; c.l.cls("ocr" + (c.mark ? " " + c.mark : "") + (S.t - c.born < .7 ? " opop" : "")); var e = c.l.el; e.disabled = B.phase !== "play" || c.side && (rnd !== 1 || !!c.fixed); if (c.side){ e.setAttribute("aria-label", plain(H.word(c.it.t)) + ". On the " + where(c.side) + " side: " + plain(md(ex.buckets[c.side.b]))); if (rnd === 2) e.removeAttribute("aria-label"); } else e.removeAttribute("aria-label"); }); }

  /* ---------- a round ---------- */
  function rec(it){ return {it: it, side: null, x: S.W / 2, y: S.H + 30, tx: 0, ty: 0}; }
  G.start = function(x, round, again){ ex = x; rnd = round; TW = []; rings = []; drag = null; probe = null; hook.c = null; hook.ty = 20; tilt = vt = lean = 0; turn = 1; ask = cur = none = null; placed = again3 = 0; covered = round === 2; pool = []; recs = []; rest = []; me.sad = me.joy = -9; peb.on = false;
    var n = count(ex), L = H.shuffle(ex.buckets.map(function(b, i){ return i; })).sort(function(a, b){ return n[b] - n[a]; }).slice(0, 2); L = H.shuffle(L);
    sides = L.map(function(b, i){ var s = {b: b, pos: i}; s.l = S.lab("", "osign", function(){ if (S.t - quiet > .15) choose(s); }); hold(s); return s; });
    V.colw = 0; V.set = false; if (shrink()) again2(); var mine = H.shuffle(ex.items.filter(function(i){ return sides.some(function(s){ return fits(i, s.b); }); })), odd = H.shuffle(ex.items.filter(function(i){ return mine.indexOf(i) < 0; }));
    if (round === 0) first(mine, odd); else if (round === 1) second(mine); else third(mine, odd);
    S.ask(asks()); if (round === 1) recs.forEach(function(c){ c.out = true; }); lay(); if (round === 1){ recs.forEach(function(c){ c.out = false; }); scatter(goal); goal = left; V.set = true; lay(); } S.ask(asks()); recs.forEach(function(c, i){ c.x = c.tx; c.y = c.ty + (c.side ? E.deck - V.deck : E.py - V.py); if (!c.l) return; if (!c.side && !S.rm){ c.born = S.t; c.l.el.classList.add("opop"); c.l.el.style.animationDelay = i * .07 + "s"; } });
    if (round === 1){ song.creak(); lean = Math.random() < .5 ? 5 : -5; if (V.tight) lean *= .6; }
    if (round === 2){ song.wave(); sides.forEach(function(s){ ring(s.x, V.deck + V.fh, 26); S.burst(s.x, V.deck + V.fh / 2, ["#ffffff", "#a8dcef", "#5ea06c"], 16); }); vt = 60; }
    place(); };

  /* round 1: the side asks for a crate. On the pier there is always one that belongs there and one that doesn't */
  function first(mine, odd){ pool = mine.concat(odd.slice(0, 2)).slice(0, 7).map(rec); V.n = 3; goal = 4; nextAsk(); }
  function nextAsk(){ var P0 = pier(), slots = Math.max(V.n || 3, 2), ok = [];
    sides.forEach(function(s){ var a = P0.concat(pool); if (a.some(function(c){ return fits(c.it, s.b); }) && a.some(function(c){ return !fits(c.it, s.b); })) ok.push(s); }); if (!ok.length || placed >= goal){ ask = null; return false; }
    ok = H.shuffle(ok).sort(function(a, b){ return on(a).length - on(b).length; }); if (ok[1] && again3 === 0 && P0.wrong) ok.reverse(); ask = ok[0];
    while (pier().length < slots && pool.length){ var V0 = pier(), hasF = V0.some(function(c){ return fits(c.it, ask.b); }), hasN = V0.some(function(c){ return !fits(c.it, ask.b); }), i = 0; for (var k = 0; k < pool.length; k++){ var f = fits(pool[k].it, ask.b); if (!hasF && f || hasF && !hasN && !f){ i = k; break; } } var c = pool.splice(i, 1)[0]; recs.splice(Math.floor(Math.random() * (recs.length + 1)), 0, c); c.y = S.H + 30; c.x = S.W / 2; }
    lean = (ask.pos ? -4 : 4) * (V.tight ? .7 : 1); return true; }

  /* round 2: everything is on board, one, two or three crates on the wrong side */
  function second(mine){ var by = mine.slice(), a = by.filter(function(i){ return i.b === sides[0].b; }), b = by.filter(function(i){ return i.b !== sides[0].b; }), W = Math.min(root.innerHeight || 780, 900), max = W > 700 ? 5 : 4;
    /* the shorter texts when there are more than we need */
    [a, b].forEach(function(L){ L.sort(function(p, q){ return H.len(p.t) - H.len(q.t) + (Math.random() - .5) * 16; }); }); var na = Math.min(a.length, 3), nb = Math.min(b.length, 3); while (na + nb > max){ if (na > nb || na === nb && Math.random() < .5) na--; else nb--; }
    recs = H.shuffle(a.slice(0, na).concat(b.slice(0, nb))).map(rec); goal = left = H.shuffle([1, 2, 2, 3, 3])[0]; }
  function right(c){ return sides.filter(function(s){ return fits(c.it, s.b); })[0]; }
  /* which ones stand on the wrong side: by chance, but never one side empty and never a side that is too tall for the screen */
  function scatter(k){ var F = recs.filter(function(c){ return !c.fixed && !(fits(c.it, sides[0].b) && fits(c.it, sides[1].b)); }), all = [], m, set, best;
    for (m = 1; m < 1 << F.length; m++){ set = F.filter(function(c, i){ return m >> i & 1; }); if (set.length < 4 && set.length < F.length) all.push(set); }
    function side(set, c){ return set.indexOf(c) > -1 ? other(right(c)) : right(c); }
    function high(set){ return Math.max.apply(null, sides.map(function(s){ var L = recs.filter(function(c){ return side(set, c) === s; }); return L.length ? L.reduce(function(a, c){ return a + (c.fixed ? 0 : c.rh + 3.5); }, 15.5) : 999; })); }
    all = H.shuffle(all).map(function(q){ return [q, high(q), Math.abs(q.length - k)]; }); best = all.filter(function(q){ return q[1] <= V.room; }).sort(function(a, b){ return a[2] - b[2]; })[0] || all.sort(function(a, b){ return a[1] - b[1]; })[0];
    left = best ? best[0].length : 1; set = best ? best[0] : F.slice(0, 1); recs = H.shuffle(recs); recs.forEach(function(c){ c.side = side(set, c); }); }

  /* round 3: one crate on each side as an example, the names are under seaweed */
  function third(mine, odd){ sides.forEach(function(s){ for (var i = 0; i < mine.length; i++) if (mine[i].b === s.b){ var c = rec(mine.splice(i, 1)[0]); c.side = s; recs.push(c); break; } }); var two = odd.length ? 2 : 0; pool = H.shuffle(mine.slice(0, odd.length ? 3 : 4).concat(odd.slice(0, two))).map(rec); goal = pool.length; if (ex.buckets.length > 2) none = S.lab("Neither side", "onone", function(){ choose(null); }); cur = pool.shift(); recs.push(cur); }

  /* ---------- the crane carries a crate ---------- */
  function yTop(c){ return c.l ? c.y - (c.l.h / S.z) / 2 : c.y - 13; }
  function grab(c, then){ var x0 = hook.x, y0 = hook.y; hook.busy = true; song.winch(); c.fly = true; if (c.l){ c.l.el.setAttribute("data-free", ""); c.l.el.style.zIndex = 4; } tw(.2, function(k){ hook.x = mix(x0, c.x, soft(k)); hook.y = mix(y0, yTop(c) + (c.side ? off(c.x) : 0), k * k); }, function(){ hook.c = c; snd.pick(); then(); }); }
  function freeHook(){ hook.c = null; hook.busy = false; hook.ty = 20; }
  function done(c){ c.fly = false; if (c.l){ c.l.el.removeAttribute("data-free"); c.mv = false; c.l.el.style.zIndex = ""; c.l.el.style.scale = ""; } }
  /* onto a side: as a small crate (round 1) or with its text */
  function carry(c, s, text, then){ grab(c, function(){ var x0 = c.x, y0 = c.y, h, x1, y1, up; if (text){ size(c, V.cw); var N = on(s).concat(c), sh = N.slice(-V.k); x1 = s.x; y1 = V.deck - (N.length > V.k ? 15.5 : 0) - sh.reduce(function(a, r){ return a + (r === c ? 0 : r.rh + 3.5); }, 0) - c.rh / 2; } else { x1 = ask === s ? s.slot : s.x; y1 = V.deck; }
      up = Math.min(y0, (text ? y1 : y1 - 26) - 8, y1 - 8); if (text) up = Math.min(y1, Math.max(up, c.rh / 2 + 5));
      tw(.46, function(k){ var e = soft(k); c.x = mix(x0, x1, e); c.y = mix(mix(y0, up, Math.min(1, e * 1.5)), up, e); if (!text && c.l) c.l.el.style.scale = 1 - .72 * e; }, function(){ if (!text) strip(c); var y2 = c.y; if (!text) y2 = y1 - 18; tw(.13, function(k){ c.y = mix(y2, y1, k * k); }, function(){ song.land(); freeHook(); vt += (s.pos ? 1 : -1) * 40; S.burst(x1, y1 + off(x1), ["#e6cf9c", "#fff6e0"], 7); then(); }); }); }); }
  /* it slides over the edge, splash, and comes back wet */
  function overboard(c, s, back){ var d = s.pos ? 1 : -1, x0 = c.x, y0 = c.y, ed = S.W / 2 + d * Math.min(V.rw / 2 - 2, S.W / 2 - 13); lean = d * 13; song.creak(); peb.oh = S.t; strip(c);
    tw(.3, function(k){ c.x = mix(x0, ed, k * k); c.y = mix(y0 + (y0 < V.deck - 2 ? 0 : 0), V.deck, k); }, function(){ tw(.2, function(k){ c.y = V.deck + (V.fh + 8) * k * k; c.front = true; }, function(){ splash(c.x, V.deck + V.fh + 6, true); c.wet = true; lean = 0; c.under = true; tw(.12, null, function(){ c.under = false; back(); }); }); }); }

  function tap(c){ if (!live()) return; if (rnd === 0 && !c.side) return load(c); if (rnd === 1 && c.side && !c.fixed) return judge(c); if (rnd === 2){ if (c.side) return choose(c.side); hint(); } }
  function live(){ return B.phase === "play" && !S.busy && !S.titled && !S.over; }
  function hint(){ S.again(); snd.tap(); me.hop = S.t; S.say("Tap a side of the raft, or drag the crate there." + q()); }
  function keyb(){ var e = document.activeElement; return !!(e && e.classList && e.classList.contains("adv-l") && e.matches(":focus-visible")); }
  function refocus(k){ if (!k || B.phase !== "play") return; var L = rnd === 0 ? pier() : rnd === 1 ? recs.filter(function(c){ return c.l && !c.fixed; }) : []; var e = rnd === 2 ? sides.slice().sort(function(a, b){ return a.pos - b.pos; })[0].l.el : L[0] && L[0].l && L[0].l.el; if (e && (document.activeElement === document.body || !document.activeElement || !document.activeElement.isConnected || document.activeElement.disabled)) e.focus({preventScroll: true}); }

  /* round 1 */
  function load(c){ var s = ask, ok = fits(c.it, s.b), kb = keyb(); S.busy = true; me.hop = S.t; carry(c, s, false, function(){
      if (ok){ c.side = s; done(c); placed++; c.wet = false; good(c); if (nextAsk()){ S.q = asks(); S.say(yay(c.it) + job2(), "yay"); arrange(); look(); tw(.3, null, function(){ S.busy = false; refocus(kb); }); }
        else { S.q = q(); lean = 0; song.level(); S.say(yay(c.it), "yay"); tw(.45, null, function(){ /* the crates that are left go to their places by themselves */ pier().concat(pool).forEach(function(r){ var t = right(r); if (recs.indexOf(r) < 0) recs.push(r); if (t){ r.side = t; r.x = r.x || t.x; } else r.out = true; }); pool = []; finish(c.it); }); } return; }
      var o = oops(c.it), more; me.sad = S.t + 1.6; B.face("oops", 1.6); more = B.miss(o[0], o[1]); overboard(c, s, function(){ if (!more){ done(c); lost(); return; }
        function again(){ S.q = asks(); S.g.canvas.closest(".adv").querySelector(".adv-bub p").insertAdjacentHTML("beforeend", job2()); arrange(); look(); S.busy = false; refocus(kb); }
        if (swap(c)){ arrange(); look(); again(); } else back(c, function(){ recs = H.shuffle(recs); again(); }); }); }); }
  /* the same side asks again. The refused crate waits for later and another one takes its place, where the rest still leaves a choice; it is never marked, or it would give away the next answer */
  function swap(c){ var L = pier().filter(function(r){ return r !== c; }), hasN = L.some(function(r){ return !fits(r.it, ask.b); }), i, p; for (i = 0; i < pool.length; i++) if (hasN || !fits(pool[i].it, ask.b)) break; if (i >= pool.length) return false;
    p = pool.splice(i, 1)[0]; done(c); strip(c); c.wet = c.front = false; recs.splice(recs.indexOf(c), 1); pool.push(c); recs.splice(Math.floor(Math.random() * (recs.length + 1)), 0, p); p.x = S.W / 2; p.y = S.H + 30; return true; }
  /* out of the water, back onto the pier */
  function back(c, then){ var x0 = c.x, y0 = V.deck + V.fh + 6; done(c); arrange(); look(); c.fly = true; tw(.32, function(k){ c.x = mix(x0 + (x0 > S.W / 2 ? -14 : 14), c.tx, soft(Math.min(1, k * 1.3))); c.y = mix(y0, c.ty, k) - Math.sin(k * PI) * 26; if (c.l) c.l.el.style.scale = .15 + .85 * k * k; }, function(){ done(c); snd.step(); if (c.l) c.l.shake(); then(); }); }
  function good(c){ snd.good(placed - 1); me.joy = S.t; peb.joy = S.t; B.face("happy", 1); }

  /* round 2 */
  function judge(c){ var kb = keyb(), bad = !fits(c.it, c.side.b); S.busy = true; recs.forEach(function(r){ r.mark = ""; }); look(); me.hop = S.t;
    if (bad){ var s = other(c.side); c.side = null; carry2(c, s, function(){ c.side = s; c.fixed = true; c.mark = "ok"; recs.splice(recs.indexOf(c), 1); recs.push(c); done(c); placed++; left--; good(c); tw(.9, null, function(){ c.mark = ""; look(); });
        if (left){ S.q = asks(); S.say(yay(c.it) + job2(), "yay"); arrange(); look(); tw(.2, null, function(){ S.busy = false; refocus(kb); }); } else { lean = 0; S.q = q(); song.level(); S.say(yay(c.it), "yay"); arrange(); look(); tw(.7, null, function(){ finish(c.it); }); } }); arrange(); return; }
    c.mark = "no"; look(); c.l.shake(); var o = oops(c.it); me.sad = S.t + 1.6; B.face("oops", 1.6); lean *= -2.6; song.creak(); snd.back(); var more = B.miss(o[0], o[1]); peb.oh = S.t;
    tw(.5, null, function(){ if (!more){ lean = 0; c.mark = ""; lost(); return; } var was = recs.map(function(r){ return r.side; }); scatter(left); splash(S.W / 2 + (lean > 0 ? 1 : -1) * (S.W / 2 - 14), V.deck + V.fh + 5); lean = (lean > 0 ? 1 : -1) * (V.tight ? 3 : 5); vt = -lean * 14; arrange(); look();
      tw(.55, null, function(){ c.mark = V.tight ? "no" : ""; look(); S.q = asks(); S.busy = false; refocus(kb); }); }); }
  function carry2(c, s, then){ grab(c, function(){ var L = on(s), room = L.reduce(function(a, r){ return a + r.rh + 3.5; }, 0) + c.rh, x0 = c.x, y0 = c.y, y1 = V.deck - Math.min(room, V.room - 4) + c.rh / 2, up = Math.max(TOP + c.rh / 2 + 4, Math.min(y0, y1) - 14); tw(.5, function(k){ var e = soft(k); c.x = mix(x0, s.x, e); c.y = k < .4 ? mix(y0, up, soft(k / .4)) : mix(up, y1, Math.pow((k - .4) / .6, 2)); }, function(){ song.land(); freeHook(); vt += (s.pos ? 1 : -1) * 34; then(); }); }); }

  /* round 3 */
  function choose(s){ if (!live() || rnd !== 2 || !cur) return; var c = cur, kb = keyb(), ok = s ? fits(c.it, s.b) : !right(c); S.busy = true; me.hop = S.t; again3 = 0;
    function onward(){ cur = pool.shift() || null; if (cur){ recs.push(cur); cur.x = S.W / 2; cur.y = S.H + 30; } }
    if (!s && ok){ c.out = true; c.fly = true; placed++; good(c); snd.dash(); rest.push(c); var x0 = c.x, y0 = c.y; tw(.35, function(k){ c.x = mix(x0, S.W - 24, k); c.y = mix(y0, V.py + 2, k); if (c.l) c.l.el.style.scale = 1 - .72 * k; }, function(){ done(c); strip(c); next3(); }); return; }
    if (!s){ var o = oops(c.it); o[0] = "This crate does belong on the raft" + quote(c.it) + (c.it.why || ""); me.sad = S.t + 1.6; B.face("oops", 1.6); if (c.l) c.l.shake(); if (!B.miss(o[0], o[1])){ lost(); return; } later(); return; }
    carry(c, s, true, function(){ if (ok){ c.side = s; c.wet = false; recs.splice(recs.indexOf(c), 1); recs.push(c); done(c); placed++; good(c); next3(); return; }
      var o = oops(c.it); me.sad = S.t + 1.6; B.face("oops", 1.6); var more = B.miss(o[0], o[1]); if (c.l) c.l.cls("ocr no"); tw(.18, null, function(){ overboard(c, s, function(){ if (!more){ done(c); lost(); return; } later(); }); }); });
    /* a wrong one waits until another crate has been loaded, if there is one */
    function later(){ if (pool.length){ done(c); strip(c); recs.splice(recs.indexOf(c), 1); c.fly = false; pool.splice(1 + Math.floor(Math.random() * pool.length), 0, c); onward(); arrange(); look(); pop(); } else { back(c, function(){ arrange(); look(); open3(); }); return; } open3(); }
    function open3(){ S.q = asks(); tw(.15, null, function(){ S.busy = false; refocus(kb); }); }
    function pop(){ if (cur && cur.l){ cur.x = cur.tx; cur.y = cur.ty; cur.born = S.t; cur.l.el.classList.add("opop"); } }
    function next3(){ var spin = placed % 2 === 0 && placed < goal; onward(); if (!cur){ S.q = q(); S.say(yay(c.it), "yay"); arrange(); look(); tw(.35, null, function(){ song.wave(); sides.forEach(function(t){ S.burst(t.x, V.deck + V.fh / 2 + 3, ["#ffffff", "#a8dcef", "#5ea06c"], 14); ring(t.x, V.deck + V.fh, 24); }); covered = false; look(); song.level(); tw(.5, null, function(){ finish(c.it); }); }); return; }
      again3 = spin ? 1 : 0; S.q = asks(); S.say(yay(c.it) + job2(), "yay"); arrange(); look(); pop(); if (spin) tw(.25, null, function(){ around(open3); }); else open3(); } }
  /* Pebble gives the raft a push: the sides change places, with everything on them */
  function around(end){ song.chirp(); snd.water(); peb.joy = S.t; function gone(v){ sides.forEach(function(s){ s.gone = v; on(s).forEach(function(c){ if (c.l) c.l.el.classList.toggle("gone", v); }); }); look(); if (v) sides.forEach(function(s){ on(s).forEach(function(c){ if (c.l) c.l.el.classList.add("gone"); }); }); }
    if (S.rm){ sides.forEach(function(s){ s.pos = 1 - s.pos; }); arrange(true); look(); end(); return; }
    gone(true); var half = false; tw(.7, function(k){ turn = Math.cos(k * PI); if (k > .5 && !half){ half = true; sides.forEach(function(s){ s.pos = 1 - s.pos; }); arrange(); sides.forEach(function(s){ on(s).forEach(function(c){ c.x = c.tx; c.y = c.ty; }); }); } if (Math.random() < .4) ring(S.W / 2 + (Math.random() - .5) * V.rw, V.deck + V.fh + 6, 9); }, function(){ turn = 1; gone(false); vt = 30; end(); }); }

  function finish(it){ ask = null; lean = 0; me.joy = S.t; if (none){ none.off(); none = null; } B.clear(it.why ? md(it.why) : "Yes!"); out(); }
  function lost(){ ask = null; lean = 0; if (none){ none.off(); none = null; } pier().forEach(function(c){ c.out = true; }); out(); }
  /* Pebble climbs onto the pier */
  function out(){ lastFloor = -1; peb.on = true; if (V.tight){ peb.k = 1; peb.from = [0, 0]; return; } var x0 = peb.x, y0 = pebY(); if (!S.rm) splash(x0, y0, false); peb.from = [x0, y0]; peb.k = 0; tw(.45, function(k){ peb.k = k; }, function(){ peb.k = 1; }); }

  /* ---------- hands: tapping is enough, dragging a crate to the raft works too ---------- */
  function pos(e){ var r = S.g.canvas.getBoundingClientRect(); return [(e.clientX - r.left) / S.z, (e.clientY - r.top) / S.z]; }
  function under(x, y){ if (y > V.deck + V.fh + 12) return null; return sides.filter(function(s){ return s.pos === (x > S.W / 2 ? 1 : 0); })[0]; }
  function hold(c){ var el = c.l.el; if (!c.it) return; el.onpointerdown = function(e){ if (!live() || e.button || c.side || rnd === 1) return; var p = pos(e); drag = {c: c, x: p[0], y: p[1], cx: c.x, cy: c.y, id: e.pointerId}; try { el.setPointerCapture(e.pointerId); } catch(x){} };
    el.onpointermove = function(e){ if (!drag || drag.c !== c || !live()) return; var p = pos(e); if (!drag.on && Math.abs(p[0] - drag.x) + Math.abs(p[1] - drag.y) > 7){ drag.on = true; c.fly = true; el.setAttribute("data-free", ""); el.style.zIndex = 5; snd.pick(); } if (drag.on){ c.x = drag.cx + p[0] - drag.x; c.y = drag.cy + p[1] - drag.y; } };
    el.onpointerup = el.onpointercancel = function(e){ if (!drag || drag.c !== c) return; var d = drag; drag = null; if (!d.on) return; quiet = S.t; done(c); if (!live() || e.type !== "pointerup") return; var p = pos(e), s = under(p[0], p[1]); if (!s) return; S.again(); if (rnd === 0){ if (s === ask) load(c); else { snd.back(); setTimeout(function(){ if (live() && ask) S.say("This time the <b>" + where(ask) + "</b> side needs a crate." + q()); }, 40); } } else choose(s); }; }
  H.stagetap(S, function(x, y){ if (!live() || S.t - quiet < .15) return; S.again(); if (Math.abs(x - peb.x) < 13 && Math.abs(y - pebY()) < 13){ song.chirp(); peb.joy = S.t; ring(peb.x, pebY(), 15); return; } if (rnd === 2 && y > V.deck - 40){ var s = under(x, y); if (s) choose(s); } });

  G.lay = lay; G.V = V; G.dbg = function(){ return {recs: recs, sides: sides, ask: ask, tilt: tilt}; };
  G.next = function(){ if (!live()) return null; var c, s; if (rnd === 0){ c = pier().filter(function(c){ return fits(c.it, ask.b); })[0]; return c && c.l.el; } if (rnd === 1){ c = recs.filter(function(c){ return !fits(c.it, c.side.b); })[0]; return c && c.l.el; } s = cur && right(cur); return s ? s.l.el : cur && none ? none.el : null; };
  G.wrong = function(){ if (!live()) return null; var c, s; if (rnd === 0){ c = pier().filter(function(c){ return !fits(c.it, ask.b); })[0]; return c ? c.l.el : null; } if (rnd === 1){ c = recs.filter(function(c){ return c.l && !c.fixed && fits(c.it, c.side.b); })[0]; return c ? c.l.el : null; } s = cur && sides.filter(function(s){ return !fits(cur.it, s.b); })[0]; return s ? s.l.el : null; };

  /* ---------- the clock of the picture ---------- */
  function pebY(){ return Math.round(E ? E.deck + E.fh + 3 + (E.py - E.deck - E.fh - 3) / 2 + 1 : 0); }
  function place(){ var W = S.W, h = !ex || B.phase === "hello"; me.x = Math.round(h ? W / 2 - 34 : B.phase === "play" ? W * .24 : W / 2 - 20); peb.tx = h ? W / 2 : B.phase === "play" && rnd === 0 && ask ? ask.x || W * .7 : rnd === 2 ? W * .52 : W * .68; if (peb.tx < W * .4) peb.tx = W * .43; if (!peb.x || S.rm) peb.x = peb.tx; }
  function putl(l, x, y){ l.at(x, y + off(x)); if (Math.abs(tilt) > .05) l.el.style.transform += " skewY(" + (Math.atan(tilt / (S.W / 2)) * 180 / PI).toFixed(2) + "deg)"; }
  G.step = function(dt){ H.amb(S, dt, "water", 8); run(); var k = S.rm ? 1 : 1 - Math.pow(.0008, dt), h = B.phase === "hello"; if (!E) return;
    if (!h && B.phase !== "play"){ var f = S.floor(); if (Math.abs(f - lastFloor) > .4){ lastFloor = f; lay(); } }
    place(); E.deck = mix(E.deck, V.deck, k); E.fh = V.fh; E.py = mix(E.py, V.py, k); if (Math.abs(E.deck - V.deck) < .4) E.deck = V.deck; if (Math.abs(E.py - V.py) < .4) E.py = V.py;
    var goalT = h ? (S.rm ? 0 : Math.sin(S.t * 1.1) * 3.4) : lean; if (S.rm){ tilt = Math.abs(goalT) > 6 ? 0 : goalT; vt = 0; } else for (var i = 0; i < 3; i++){ var d = dt / 3; vt += (goalT - tilt) * 95 * d; vt *= Math.pow(.012, d); tilt += vt * d; } tilt = clamp(tilt, -15, 15); if (!S.rm && Math.abs(goalT - tilt) < .06 && Math.abs(vt) < .5){ tilt = goalT; vt = 0; }
    recs.forEach(function(c){ if (!c.fly){ c.x = Math.abs(c.tx - c.x) < .3 ? c.tx : mix(c.x, c.tx, k); c.y = Math.abs(c.ty - c.y) < .3 ? c.ty : mix(c.y, c.ty, k); } if (c.l){ var mv = !c.fly && Math.abs(c.tx - c.x) + Math.abs(c.ty - c.y) > 1 || !c.fly && c.side && Math.abs(tilt) > 5.5; mv = !!mv; if (mv !== !!c.mv){ c.mv = mv; if (mv) c.l.el.setAttribute("data-free", ""); else if (!c.fly) c.l.el.removeAttribute("data-free"); }   /* on their way they may pass each other; and on a steep raft they lean, so only their outer boxes overlap */
      if (c.side && !c.fly) putl(c.l, c.x, c.y); else c.l.at(c.x, c.y); } });
    sides.forEach(function(s){ if (s.l && s.x) putl(s.l, s.x, E.deck + 4 + E.fh / 2 + .5); });
    if (hook.c){ hook.x = hook.c.x; hook.y = yTop(hook.c); } else if (!hook.busy){ hook.tx = h ? S.W / 2 + (S.rm ? 0 : Math.sin(S.t * .5) * 12) : S.W / 2; hook.ty = h ? V.hz - 14 : 20; hook.x = mix(hook.x, hook.tx, k * .6); hook.y = mix(hook.y, hook.ty, k * .6); }
    if (!peb.on){ var dx = peb.tx - peb.x; peb.x += clamp(dx, -70 * dt, 70 * dt); peb.mv = Math.abs(dx) > 1; }
    rings = rings.filter(function(r){ return S.t - r.t < .9; }); };

  /* ---------- the harbor ---------- */
  function sky(){ var W = S.W, hz = V.hz, i, y, C = ["#9fd6f0", "#aedcf2", "#bfe4f5", "#d1ecf7", "#e2f4f8"]; for (i = 0; i < 5; i++) A.box(0, Math.round(i * hz / 5), W, Math.ceil(hz / 5) + 1, C[i]);
    A.disc(W * .16, hz * .42, 8, 8, "#fff3c4"); A.disc(W * .16, hz * .42, 6, 6, "#fffbe6"); cloud(A, Math.round(W * .4), Math.round(hz * .42), 1); cloud(A, Math.round(W * .97), Math.round(hz * .34), .8);
    /* the far sea and its colors: the same as on the map */
    A.box(0, hz, W, S.H, "#5aa7cc"); A.box(0, hz, W, 2, "#86cbe0"); A.box(0, hz + 2, W, 5, "#70bbd8"); A.box(0, hz + 7, W, 9, "#64b1d2");
    for (i = 0; i < W * (S.H - hz) / 210; i++){ var x = A.hash(i, 1) * W, k = A.hash(i, 2); y = hz + 5 + k * (S.H - hz); A.box(x, y, 3 + k * 6 + i % 3, 1, i % 3 ? "#7cc0de" : "#a8dcef"); if (i % 3 === 0) A.box(x + 2, y + 1, 4, 1, "#4a94ba"); }
    /* hills far away, a sailing boat, the island with the lighthouse */
    for (x = 0; x < W * .3; x++){ var h = Math.round(5 + 3 * Math.sin(x / 11) + 2 * Math.sin(x / 5)) - Math.max(0, Math.round((x - W * .2) * .5)); if (h > 0) A.box(x, hz - h, 1, h, "#9cc9b4"); }
    var bx = Math.round(W * .44); A.box(bx - 7, hz - 1, 14, 3, "#6d6f7e"); A.box(bx - 6, hz - 1, 12, 2, "#c9836a"); A.box(bx, hz - 16, 1, 15, "#6d6f7e"); for (i = 0; i < 12; i++){ A.box(bx + 2, hz - 15 + i, i * .6 + 1, 1, "#ffffff"); A.box(bx - 1 - i * .4, hz - 13 + i, i * .4, 1, "#f6d9cf"); }
    var lx = Math.round(W * .76); A.disc(lx, hz + 3, 28, 5, "#4a94ba"); A.disc(lx, hz + 2, 26, 5, "#d8efF5"); A.disc(lx, hz + 1, 24, 4, "#e9d6aa"); A.disc(lx + 1, hz - 1, 18, 3, "#a9cf97"); A.disc(lx + 14, hz - 1, 4, 3, "#8bb98a"); tower(A, lx, hz - 1, Math.min(hz - 20, 52), true); }
  function crane(){ var W = S.W, i; /* the frame of the crane, seen from the front */ [5, W - 10].forEach(function(x){ A.box(x - 1, 10, 7, S.H, K); A.box(x, 10, 5, S.H, "#4a7fb5"); A.box(x, 10, 1, S.H, "#86b9e0"); for (i = 16; i < S.H; i += 9) A.box(x + 1, i, 3, 1, "#34608f"); });
    A.box(0, 2, W, 9, K); A.box(0, 3, W, 7, "#5b93c6"); A.box(0, 3, W, 1, "#a6cdee"); A.box(0, 8, W, 2, "#40739f"); for (i = 0; i < W; i += 14){ for (var j = 0; j < 4; j++){ A.box(i + j * 1.8, 4 + j, 2, 1, "#40739f"); A.box(i + 13 - j * 1.8, 4 + j, 2, 1, "#40739f"); } } }
  function planks(){ var W = S.W, h = S.H, y, x, i = 0; A.box(0, 0, W, h, K); A.box(0, 1, W, 3, "#ecc48e"); for (y = 4; y < h; y += 9, i++){ A.box(0, y, W, 9, ["#c99a66", "#c08f5c", "#d1a470"][i % 3]); A.box(0, y, W, 1, ["#dcb17e", "#d2a472", "#e2ba88"][i % 3]); A.box(0, y + 8, W, 1, "#8c5c3e"); for (x = (i * 37) % 61 - 10; x < W; x += 61){ A.box(x, y, 1, 8, "#8c5c3e"); A.box(x - 3, y + 2, 1, 1, "#7a4e34"); A.box(x + 3, y + 2, 1, 1, "#7a4e34"); A.box(x - 3, y + 6, 1, 1, "#7a4e34"); A.box(x + 3, y + 6, 1, 1, "#7a4e34"); } for (x = (i * 23) % 31; x < W; x += 43) A.box(x, y + 4, 8, 1, "#b58350"); } }
  function bollard(x, y){ A.ob(x - 3, y - 9, 7, 10, "#6e7284"); A.box(x - 3, y - 9, 2, 10, "#9a9eb0"); A.ob(x - 5, y - 12, 11, 3, "#8a8f9e"); A.box(x - 5, y - 12, 11, 1, "#c8ccd8"); A.box(x - 4, y - 6, 9, 3, K); A.box(x - 3, y - 5, 7, 1, "#f2dfb4"); }
  function kelp(x, y, n, s){ for (var i = 0; i < n; i++){ var w = S.rm ? 0 : Math.round(Math.sin(S.t * 2 + i * .8 + s) * .8 * i / n), X = x + Math.round(Math.sin(i * .9 + s) * 1.6) + w; A.box(X - 1, y + i * 2, 4, 2, "#24513a"); A.box(X, y + i * 2, 2, 2, i % 2 ? "#5ea06c" : "#4d8f62"); if (i % 3 === 1) A.box(X + (i % 2 ? 2 : -3), y + i * 2, 3, 1, "#5ea06c"); } }
  /* Pebble on her back: the same drawing, a quarter turn to the left, with rings on the water around her */
  function floats(x, y){ var g = S.g, t = S.rm ? 0 : S.t, joy = S.t - peb.joy < 1.5, m = B.mood(), mode = joy || m === "happy" ? "happy" : m === "oops" || S.t - (peb.oh == null ? -9 : peb.oh) < 1 ? "oops" : "rest", bob = Math.round(Math.sin(t * 1.7) * .9); y += bob;
    A.disc(x, y + 3, 17, 9, "#4a94ba"); A.disc(x, y + 1, 15, 10, "#a8dcef"); A.disc(x, y + 1, 14, 9, "#70bbd8"); if (!S.rm && peb.mv) for (var i = 0; i < 3; i++) A.box(x + (peb.tx > peb.x ? -20 - i * 4 : 18 + i * 4), y - 4 + i * 4, 4, 1, "#d8f2fb");
    g.save(); g.setTransform(0, -1, 1, 0, Math.round(x) - 11, Math.round(y)); root.Critters.draw(g, "otter", mode, 0, 0, 22, {f: S.rm ? mode === "happy" ? 4 : 0 : Math.floor(S.t / .08), shadow: false}); g.restore(); H.CP.use(g); A.use(g); }
  function gull(i){ var x = (S.rm ? S.W * (.3 + i * .32) : (A.hash(i, 3) * S.W + S.t * (7 + i * 3)) % (S.W + 30) - 15), y = V.hz * (.55 - i * .16) + (S.rm ? 0 : Math.sin(S.t * .8 + i * 2) * 3), u = !S.rm && Math.floor(S.t * 3 + i) % 2; [[-1, 0], [0, 1], [1, 0]].forEach(function(q){ A.box(x + q[0], y + q[1], 1, 1, "#5d6272"); }); A.box(x - 4, y + (u ? 1 : -2), 3, 1, "#ffffff"); A.box(x + 2, y + (u ? 1 : -2), 3, 1, "#ffffff"); A.box(x - 2, y + (u ? 0 : -1), 2, 1, "#5d6272"); A.box(x + 1, y + (u ? 0 : -1), 2, 1, "#5d6272"); }

  G.draw = function(g){ if (!E) return; var W = S.W, cx = Math.round(W / 2), h = B.phase === "hello", play = B.phase === "play", dk = Math.round(E.deck), fh = E.fh, wl = dk - DECK + 8 + fh, py = Math.round(E.py), t = S.rm ? 0 : S.t, i, x;
    g.drawImage(A.still(S, "osky" + V.hz, sky), 0, 0); gull(0); gull(1);
    /* the light of the sun on the water */
    if (!S.rm) for (i = 0; i < 16; i++){ var a = (t * .5 + A.hash(i, 31)) % 1; if (a < .5) A.box(A.hash(i, 32) * W, V.hz + 8 + A.hash(i, 33) * (S.H - V.hz), Math.round(Math.sin(a * 2 * PI) * 5) + 1, 1, "#d8f2fb"); }
    var im = A.still(S, "ocrane", crane), foot = Math.max(30, dk - 1); g.drawImage(im, 0, 0, W, foot, 0, 0, W, foot); if (V.rw < W - 12) [7, W - 8].forEach(function(X){ A.box(X - 5, foot - 1, 11, 2, "#a8dcef"); });
    /* the raft, leaning: thin slices, each a little higher or lower. Turning: narrower */
    var rw = V.rw, r = A.still(S, "oraft" + fh, function(){ raft(A, rw, fh); }, rw, fh + 11), sc = Math.max(.12, Math.abs(turn)), x0 = cx - Math.round(rw / 2 * sc), y0 = dk - DECK;
    g.globalAlpha = .28; A.box(x0 + 2, wl - 1, rw * sc - 4, 7, "#1f4a6a"); g.globalAlpha = 1;
    if (sc < 1) g.drawImage(r, 0, 0, rw, fh + 10, x0, y0, Math.round(rw * sc), fh + 10); else for (i = 0; i < rw; i += 3) g.drawImage(r, i, 0, Math.min(3, rw - i), fh + 10, x0 + i, Math.round(y0 + off(x0 + i + 1.5)), Math.min(3, rw - i), fh + 10);
    /* the water in front of it hides the lowest edge */
    for (i = -3; i < rw * sc + 3; i += 2){ x = x0 + i; var w = Math.round(Math.sin(x * .24 + t * 2.4) * .9), d = Math.abs(tilt) > 5 ? Math.round(Math.max(0, off(x)) * .4) : 0; A.box(x, wl + w, 2, 14 + d, "#5aa7cc"); A.box(x, wl + w - 1, 2, 1, "#f2fbff"); A.box(x, wl + w, 2, 1, "#a8dcef"); if ((x >> 3) % 3 === 0) A.box(x, wl + w + 4, 2, 1, "#8fd0ea"); }
    if (h || !sides.length){ /* before the first round: a board with a shell */ var by = y0 + 11 + Math.round(off(cx)); A.ob(cx - 27, by, 54, 15, "#ffeec6"); A.box(cx - 27, by, 54, 1, "#fffaf0"); A.box(cx - 27, by + 13, 54, 2, "#e6cf9c"); shell(cx, by + 7); [-19, 19].forEach(function(q){ A.box(cx + q - 3, by + 5, 6, 1, "#4a94ba"); A.box(cx + q - 1, by + 8, 6, 1, "#4a94ba"); });
      [[-70, 0], [-52, 0], [52, 0], [70, 0], [-61, 13.5], [61, 13.5]].forEach(function(q){ if (Math.abs(q[0]) < rw / 2 - 8) mini(A, cx + q[0], dk - q[1] + off(cx + q[0])); }); }
    /* the small crates on the raft, and the place that waits for one */
    if (play && rnd === 0 && ask && turn === 1){ x = ask.slot; var ay = Math.round(dk + off(x)), up = S.rm ? 0 : Math.round(Math.abs(Math.sin(S.t * 4)) * 3); for (i = 0; i < 17; i += 4){ A.box(x - 8 + i, ay - 14, 2, 1, "#ffffff"); A.box(x - 8 + i, ay - 1, 2, 1, "#ffffff"); } for (i = 0; i < 14; i += 4){ A.box(x - 9, ay - 14 + i, 1, 2, "#ffffff"); A.box(x + 9, ay - 14 + i, 1, 2, "#ffffff"); } if (!hook.c){ for (i = 0; i < 6; i++) A.box(x - 5 + i, ay - 24 - up + i, 11 - i * 2, 1, K); A.box(x - 2, ay - 28 - up, 5, 5, K); A.box(x - 1, ay - 27 - up, 3, 4, "#ffd65c"); for (i = 0; i < 4; i++) A.box(x - 3 + i, ay - 23 - up + i, 7 - i * 2, 1, "#ffd65c"); } }
    recs.forEach(function(c){ if (c.l || c.under || c.front || c.out || c.side && turn !== 1 || !c.side && !c.fly) return; var X = turn === 1 ? c.x : cx + (c.x - cx) * sc; mini(A, X, c.y + off(X), c.wet && !c.side); });
    /* while the raft turns, all its crates are small */
    if (turn !== 1) sides.forEach(function(s){ on(s).forEach(function(c, i){ mini(A, cx + (s.x - cx + [-10, 10, 0, -10, 10][i % 5]) * sc, dk - [0, 0, 14, 28, 28][i % 5]); }); });
    if (covered && turn === 1) sides.forEach(function(s, j){ if (!s.x) return; var u = V.cw / S.z / 2 - 3; [-u, -u * .45, u * .5, u].forEach(function(q, i){ kelp(s.x + q, dk + 1 + off(s.x + q), i % 2 ? 4 : Math.round(fh / 2) + 3, i + j * 2); }); });
    /* the crane's trolley, its rope and hook */
    var hx = Math.round(hook.x), hy = Math.round(Math.max(17, hook.y)); A.box(hx, 10, 1, hy - 12, K); A.ob(hx - 7, 5, 15, 7, "#e0a030"); A.box(hx - 7, 5, 15, 1, "#ffe08a"); [-4, 4].forEach(function(q){ A.disc(hx + q, 12, 2, 2, K); A.box(hx + q, 12, 1, 1, "#c8ccd8"); }); A.ob(hx - 2, hy - 7, 5, 3, "#e0a030"); A.box(hx, hy - 4, 1, 3, K); A.box(hx - 1, hy - 1, 3, 1, K); if (!hook.c) A.box(hx + 2, hy - 3, 1, 2, K); if (h) { mini(A, hx, hy + 15); [-1, 1].forEach(function(q){ for (i = 0; i < 4; i++) A.box(hx + q * i * 2, hy - 1 + i * .8, 2, 1, K); }); }
    rings.forEach(function(q){ var k = (S.t - q.t) / .9, R = q.r * (.4 + k), n = 26; if (S.rm) return; g.globalAlpha = 1 - k; for (i = 0; i < n; i++) A.box(q.x + Math.cos(i / n * PI * 2) * R, q.y + Math.sin(i / n * PI * 2) * R * .4, 2, 1, "#f2fbff"); g.globalAlpha = 1; });
    recs.forEach(function(c){ if (c.front && !c.under && !c.l && c.fly) mini(A, c.x, c.y); if (!c.fly) c.front = false; });
    if (h){ S.critter("otter", B.mood(), cx, dk + 1 + Math.round(off(cx)), {fx: false, shadow: false}); } else if (!peb.on && !V.tight) floats(Math.round(peb.x), pebY());
    /* the pier, the rope to the raft, the chick */
    g.drawImage(A.still(S, "opier", planks), 0, py); g.globalAlpha = .22; A.box(0, py - 3, W, 3, "#1f4a6a"); g.globalAlpha = 1; var b0 = W - 13, rx = x0 + rw * sc - 5, ry = Math.round(y0 + 12 + off(rx)); if (py - wl > 14){ for (i = 0; i <= 30; i++){ var u = i / 30; A.box(mix(rx, b0, u) - 1, mix(ry, py - 1, u) + Math.sin(u * PI) * 5, 2, 2, K); } for (i = 0; i <= 30; i++){ u = i / 30; A.box(mix(rx, b0, u) - 1, mix(ry, py - 1, u) + Math.sin(u * PI) * 5, 1, 1, "#f2dfb4"); } } bollard(b0, py + 5);
    var hop = S.t - me.hop, hy2 = S.rm || hop > .3 ? 0 : Math.round(Math.sin(hop / .3 * PI) * 5), my = py + (h ? 8 : 7);
    /* what doesn't belong on this raft waits for the next one */
    recs.filter(function(c){ return c.out && !c.fly; }).slice(0, 3).forEach(function(c, i){ var X = play ? W - 32 - i * 18 : i < 2 ? W - 30 - i * 18 : 14; if (play && i > 1) return; mini(A, X, my); });
    S.chick(!play && !h && B.phase !== "lost" ? "cheer" : me.sad > S.t || B.phase === "lost" ? "sad" : S.t - me.joy < .8 ? "cheer" : hop < .4 ? "happy" : "rest", me.x, my - hy2);
    if (V.tight && !peb.on && !h) S.critter("otter", S.t - peb.joy < 1.5 ? "happy" : B.mood(), Math.round(W / 2), my, {fx: false});
    if (peb.on && !h){ var k = peb.k, X1 = cx + 16; S.critter("otter", k < 1 ? "happy" : B.mood(), mix(peb.from[0], X1, k), Math.round(mix(peb.from[1] + 8, my, k) - Math.sin(k * PI) * 16), {fx: k >= 1, shadow: k >= 1}); }
    A.use(g); };
  function shell(x, y){ A.disc(x, y, 5, 4, K); A.disc(x, y, 4, 3, "#f6b8a4"); A.box(x - 2, y - 2, 1, 5, "#d98a78"); A.box(x, y - 3, 1, 6, "#d98a78"); A.box(x + 2, y - 2, 1, 5, "#d98a78"); A.box(x - 2, y + 4, 5, 2, K); A.box(x - 1, y + 4, 3, 1, "#f6b8a4"); }
  return G; }});
})(window);
