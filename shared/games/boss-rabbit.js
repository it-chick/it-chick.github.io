/* Boss of Languages and Computers: Clover the rabbit, "The garbled burrow" (match, sort, Dec 2026).
   Clover runs the underground mail below the workshop. Every tunnel is one side of the pairs (or one group); the messages come out of the telegraph one by one, and the player sends each into its tunnel.
   All tunnels stay open the whole time and nothing shows which one was used, so there is no easy last one. Clover always pops out of the RIGHT tunnel. A message that went wrong comes again later.
   Round 1: like this. Round 2: after every message the lanterns go out, and the tunnels change places in the dark.
   Round 3, match: one sign at a time is broken (nonsense). Which one is pure chance for every message, so it is right as often as any other tunnel: if no other tunnel fits, it must be that one.
   Round 3, sort: all signs are broken, but each tunnel has one old message as a clue, and the text says which names there are.
   The nonsense is only decoration, and it has the same length on every sign: it never tells anything. */
(function(root){
"use strict";
var K = "#3b2419", PK = root.AdvPick;
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function Z(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  tick: function(){ [0, .07, .14, .28, .35].forEach(function(t, i){ T(i === 3 ? 660 : 880, t, i === 2 ? .07 : .035, "triangle", .15); }); },
  whoosh: function(){ Z(0, .2, .26, 2400); T(300, 0, .18, "sine", .14, 760); },
  pop: function(){ T(260, 0, .09, "triangle", .32, 620); Z(0, .05, .2, 1500); T(780, .07, .07, "sine", .12, 1040); },
  flip: function(){ for (var i = 0; i < 7; i++){ Z(i * .045, .025, .14, 3200 + (i % 3) * 700); T(500 + i * 60, i * .045, .03, "triangle", .1); } T(1047, .34, .2, "sine", .1); },
  zap: function(){ for (var i = 0; i < 4; i++){ T(700 - i * 120, i * .045, .04, "triangle", .1, 300); Z(i * .045, .03, .1, 4200); } },
  dark: function(){ T(420, 0, .16, "sine", .16, 170); for (var i = 0; i < 4; i++){ Z(.12 + i * .08, .07, .2, 420 + i * 60); T(90 + (i % 2) * 16, .12 + i * .08, .07, "triangle", .2, 70); } },
  light: function(){ T(660, 0, .12, "sine", .1, 880); T(990, .05, .18, "sine", .07); }
};

/* ---------- which side of a match becomes the tunnels: the right one, or the left one if the right one is long ---------- */
function longest(a){ return Math.max.apply(null, a.map(PK.len)); }
function flip(x){ var a = longest(x.pairs.map(function(p){ return p[0]; })), b = longest(x.pairs.map(function(p){ return p[1]; })); return b > 34 && a < b - 8; }
function same(a){ return a.some(function(t, i){ return a.indexOf(t) !== i; }); }
/* one exercise -> {signs: [text], mail: [{t, b, also, why}]} */
function read(x){ if (x.type === "sort") return {signs: x.buckets, mail: x.items.map(function(i){ return {t: i.t, b: i.b, also: i.also || [], why: i.why || ""}; })};
  var f = flip(x); return {signs: x.pairs.map(function(p){ return p[f ? 0 : 1]; }), mail: x.pairs.map(function(p, i){ return {t: p[f ? 1 : 0], b: i, also: [], why: p[2] || ""}; })}; }

/* ---------- letters ---------- */
var JUNK = "ÃÂ¼½¿§¤×Ø¶ßæ#%&ñ?□�";
function graph(t){ try { return Array.from(new root.Intl.Segmenter(undefined, {granularity: "grapheme"}).segment(t), function(s){ return s.segment; }); } catch(e){ return Array.from(t); } }
function junk(){ return JUNK.charAt(Math.random() * JUNK.length | 0); }
function plain(h){ var d = document.createElement("div"); d.innerHTML = h; [].forEach.call(d.querySelectorAll("rt"), function(r){ r.remove(); }); return d.textContent; }

/* ---------- the place: also on the map ---------- */
/* a round door in a grassy hill, a brass sign and a small antenna. t = time, for the waves (or null) */
function mound(A, cx, y, t, low){ var i, w, dy = low || 0, H0 = 40, W0 = 46; function half(j){ return Math.round(W0 * Math.sqrt(Math.max(0, 1 - Math.pow(j / (H0 + 1), 2.3)))); }
  /* the antenna, behind the hill; low = pushed in a little, where the sky is small */ var ax = cx - 21; y += dy; A.ob(ax, y - 66, 1, 36, "#9aa7b0"); A.ob(ax - 7, y - 61, 15, 1, "#c8d0d8"); A.ob(ax - 5, y - 55, 11, 1, "#c8d0d8"); A.disc(ax, y - 68, 2, 2, K); A.disc(ax, y - 68, 1, 1, "#e0503a");
  for (i = 0; i < 2; i++) if (t == null || (t * 1.6 | 0) % 3 >= i){ w = 5 + i * 4; [-1, 1].forEach(function(s){ A.box(ax + s * w, y - 70 - i, 1, 5 + i * 2, "#fff6e0"); A.box(ax + s * (w - 1), y - 71 - i, 1, 1, "#fff6e0"); A.box(ax + s * (w - 1), y - 65 + i, 1, 1, "#fff6e0"); }); }
  y -= dy; /* the brass chimney of the workshop below */ A.ob(cx + 22, y - 48, 6, 20, "#d9a441"); A.box(cx + 22, y - 48, 2, 20, "#f2cf7c"); A.ob(cx + 20, y - 50, 10, 3, "#b8842c");
  for (i = 0; i <= H0; i++){ w = half(i); A.box(cx - w - 1, y - i - 1, w * 2 + 2, 2, K); } for (i = 0; i < H0; i++){ w = half(i); A.box(cx - w, y - i - 1, w * 2, 1, "#7fb560"); A.box(cx - w, y - i - 1, Math.round(w * .5), 1, "#97c874"); A.box(cx + w - Math.round(w * .34), y - i - 1, Math.round(w * .34), 1, "#689c50"); }
  [[-34, 8], [-27, 21], [-13, 34], [8, 35], [24, 25], [34, 10], [-38, 3]].forEach(function(q, k){ A.box(cx + q[0], y - q[1], 1, 3, "#558a44"); A.box(cx + q[0] + 2, y - q[1] + 1, 1, 2, "#558a44"); if (k % 2){ A.box(cx + q[0] - 4, y - q[1] + 2, 3, 3, "#fffcf0"); A.box(cx + q[0] - 3, y - q[1] + 3, 1, 1, "#ffd65c"); } });
  /* the round door */ A.disc(cx, y - 14, 15, 15, K); A.disc(cx, y - 14, 14, 14, "#d9a441"); A.disc(cx, y - 14, 12, 12, K); A.disc(cx, y - 14, 11, 11, "#3f8f86"); for (i = -8; i <= 8; i += 4) A.box(cx + i, y - 14 - (Math.abs(i) > 7 ? 7 : 9), 1, Math.abs(i) > 7 ? 14 : 19, "#33766f"); A.disc(cx, y - 17, 4, 4, K); A.disc(cx, y - 17, 3, 3, "#ffe07a"); A.box(cx, y - 20, 1, 7, K); A.box(cx - 3, y - 17, 7, 1, K); A.disc(cx + 7, y - 11, 1, 1, "#ffd65c"); A.box(cx - 16, y - 1, 33, 2, K); A.box(cx - 15, y - 2, 31, 2, "#cbb794");
  /* the brass sign over it */ A.ob(cx - 13, y - 38, 26, 8, "#e8bc5c"); A.box(cx - 13, y - 38, 26, 1, "#fbe3a0"); [[-10, 3], [-6, 2], [-3, 3], [1, 2], [4, 3], [8, 2]].forEach(function(q){ A.box(cx + q[0], y - 35, q[1], 2, "#7a5420"); }); }

var LINES = {hello: "“Tick, tick, tack! I’m Clover, and I run the underground mail. But last night, <b>all my signs broke, and now I don’t know where the messages go!</b>”", go: "I can help!",
  next: ["“You did it! In the next round, my lanterns will go out sometimes, <b>and the tunnels change places in the dark.</b>”", ""],
  lose: "“That was your last egg, but I have three new ones. We’ll sort this mail again together.”", later: "“That’s fine! The mail and I will be here when you come back.”", bye: "“Every message arrived today, and I even got home in time for dinner. Come and have a carrot with me!”"};

root.AdvBoss.add("rabbit", {title: "The garbled burrow", types: ["match", "sort"],
  land: {h: 80, draw: function(A, CP, cx, y){ CP.shadow(cx, y, 47, 4); mound(A, cx, y, null); }},
  /* px, guessed as the layout below does it: signs, holes, one message and the floor */
  fit: function(x){ var m = x.type === "match", nb, R, r, w = Math.min(root.innerWidth || 390, 600), h = root.innerHeight || 780, z = w < 560 ? 2 : 3, sm = h < 641 || w < 360, cols, rows, cw, s, p, need; if (!m && x.type !== "sort") return 9; nb = m ? x.pairs.length : x.buckets.length; if (nb < 2 || nb > 4 || m && nb < 3 || !m && (x.items.length - nb < 3 || x.items.some(function(i){ return i.b == null; }))) return 9;
    R = read(x); if (same(R.signs)) return 9; cols = nb === 3 && w >= 520 ? 3 : 2; rows = Math.ceil(nb / cols); cw = Math.min(w / cols - 8, 260); function tall(t, px){ return (sm ? 20 : 23) * PK.lines(t, (px - 22) * (sm ? .114 : .112)) + 12; } function most(L, px){ return Math.max.apply(null, L.map(function(t){ return tall(t, px); })); }
    s = most(R.signs, cw); if (!m) s = Math.max(s, 40 + most(R.mail.map(function(i){ return i.t; }), cw)); p = most(R.mail.map(function(i){ return i.t; }), Math.min(w - 12, 480) - (sm ? 60 : 0)); r = 16 + 21 * PK.lines(x.q + (m ? "" : x.buckets.join("  ")), (w - (sm ? 26 : 120)) / 8.4) + 24;
    need = rows * (s + (sm ? 30 : 36) * z + 10) + p + (sm ? 24 : 27 * z + 12) + Math.max(0, r - (h < 641 ? 96 : 112)); return need > h - 64 - (h < 641 ? 96 : 112) ? 9 : need > (h - 176) * .85 ? 2 : 1; },
  lines: LINES,
  make: function(S, B, H){
  var A = H.A, P = H.P, md = H.md, clamp = H.clamp, G = {}, box = A.box, ob = A.ob, disc = A.disc;
  var ex = null, D = null, R = 0, N = [], queue = [], cur = null, msg = null, done = [], n = 0, total = 0, blind = false, clues = false, asks = "", TW = [], V = {}, cam = {sy: null, ty: 0}, dk = 0, key = -9, last = null, seenN = 0, drag = null, sw = 0, hop = {q: null, t: 0, i: -1}, wide = 0, dust = [];
  /* round 3 has two different tricks: she says which one it is */
  LINES.next[1] = B.exs[2].type === "match" ? "“You can even do it in the dark! In the last round, <b>one sign is always broken.</b> If none of the other tunnels fits, the message belongs in the broken one.”" : "“You can even do it in the dark! In the last round, <b>all the signs are broken.</b> Look at the old message in each tunnel to find out what belongs there.”";
  H.css("rabbit", ".adv .adv-l.rt{display:block;background:none;box-shadow:none;margin:0;padding:3px;min-height:0;max-width:none}.adv .adv-l.rt:active{box-shadow:none}.adv button.adv-l.rt{animation:none}" +
    ".rt .rs,.rt .rp{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;text-wrap:balance;overflow-wrap:anywhere}" +
    ".rt .rs{position:relative;overflow:hidden;padding:5px 9px 8px;background:#fff6e0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 0 0 3px #e0ac48,inset 0 -5px 0 #b8842c;transition:background .15s,color .15s}" +
    ".rt.junk .rs{background:#34505a;color:#a6e8d0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 0 0 3px #8a7a5a,inset 0 -5px 0 #6a5c44}" +
    ".rt.junk .rx{white-space:nowrap;font-size:17px}.rt.good .rs{background:#c8e6b0}.rt.bad .rs{background:#f6b4a4}.rt.junk.bad .rs{background:#8a4238;color:#ffdcd2}.rt.junk.good .rs{background:#3d7a4e;color:#e6f8d8}.rt.off .rs,.rt.off .rp{background:#2c2630;color:#6d6270;box-shadow:0 -3px 0 #1c1218,0 3px 0 #1c1218,3px 0 0 #1c1218,-3px 0 0 #1c1218,inset 0 0 0 3px #5a4630,inset 0 -5px 0 #4a3826}" +
    ".rt .rp{margin-top:3px;padding:4px 8px 6px;background:#fffdf6;box-shadow:0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -3px 0 #e6d2a8;font-weight:400;font-size:.92em;line-height:1.24}.rt .rp i{display:block;font-style:normal;width:100%}.rt .rp i i{display:inline;font-style:italic}.rt .rp>i+i{border-top:2px dotted #c4a77c;margin-top:4px;padding-top:3px}" +
    ".rt.mini .rs{font-size:15.5px;line-height:1.22;padding:4px 7px 7px}.rt.mini .rp{font-size:14.5px;line-height:1.2}.adv button.rt:focus-visible{outline-offset:-1px;z-index:2}" +
    ".adv .adv-l.rm{margin:0;min-height:0;max-width:none;z-index:3;cursor:grab;touch-action:none;background:#fffdf4;padding:4px 14px 8px;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e2d6bc,inset 5px 0 0 #f0c8a0,inset -5px 0 0 #f0c8a0}.adv .adv-l.rm em{display:block;font:700 12px/1.25 \"Silkscreen\",\"Comic Relief\",sans-serif;font-style:normal;color:#a34a2c}.adv .adv-l.rm.slim em{display:none}" +
    ".rpr code,.rt code,.rw{white-space:nowrap}.adv-bub small.rq{display:block;margin-top:4px;font-weight:700;font-size:.88em;line-height:1.35}@media (prefers-reduced-motion:reduce){.rt .rs{transition:none}}");

  /* ---------- little helpers ---------- */
  function tw(d, fn, end){ if (S.rm || !(d > 0)){ if (fn) fn(1); if (end) end(); return; } TW.push({t: S.t, d: d, fn: fn, end: end}); }
  function run(){ TW.slice().forEach(function(q){ if (TW.indexOf(q) < 0) return; var k = clamp((S.t - q.t) / q.d, 0, 1); if (q.fn) q.fn(k); if (k >= 1){ TW.splice(TW.indexOf(q), 1); if (q.end) q.end(); } }); }
  function soft(k){ return k < .5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2; }
  function back(k){ var c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); }
  function fits(m, q){ return m.b === q.b || m.also.indexOf(q.b) > -1; }
  function home(m){ return N.filter(function(q){ return q.b === m.b; })[0]; }
  function rm(){ return S.rm; }
  function whole(h){ return h.split(/(<[^>]*>)/).map(function(q){ return q.charAt(0) === "<" ? q : q.replace(/[A-Za-z’]+(?:-[A-Za-z’]+)+/g, function(w){ return w.length > 16 ? w : '<span class="rw">' + w + "</span>"; }); }).join(""); }   /* "Hand-written" is never broken in two */
  function word(t){ return "<span>" + whole(md(t)) + "</span>"; }   /* the whole text as it is: "土 (earth) and 士 (scholar)" must stay together */

  /* ---------- the signs ---------- */
  function nonsense(q){ if (!q.junk){ q.junk = []; for (var i = 0; i < 9; i++) q.junk.push(i === 4 ? " " : junk()); } return q.junk.join(""); }
  function signHTML(b, broken, q){ return broken ? '<span class="rs"><span class="rx" aria-hidden="true">' + H.md(nonsense(q)).replace(/<[^>]*>/g, "") + "</span></span>" : '<span class="rs"><span class="rx">' + word(D.signs[b]) + "</span></span>"; }
  function paperHTML(L, more){ return L.length ? '<span class="rp">' + L.map(function(m){ return "<i>" + word(m.t) + "</i>"; }).join("") + (more ? "<i>+ " + more + " more</i>" : "") + "</span>" : ""; }
  function cls(q){ if (!q.l) return; q.l.cls("rt" + (q.broken ? " junk" : "") + (q.mark ? " " + q.mark : "") + (V.off ? " off" : "") + (V.mini ? " mini" : "")); }
  function paint(q, L, more){ if (!q.l) return; var e = q.l.el; q.dig = null; e.innerHTML = signHTML(q.b, q.broken, q) + paperHTML(L || (clues ? [q.clue] : []), more); e.style.width = V.lw + "px"; e.firstChild.style.height = V.sh ? V.sh + "px" : ""; if (V.ph && e.childNodes[1]) e.childNodes[1].style.height = V.ph + "px"; e.style.paddingBottom = (V.R ? V.up * S.z : 3) + "px"; cls(q); q.l.fit(); q.h = q.l.ah(); name(q); }
  function name(q){ var s = V.slots && V.slots[q.s]; if (!s) return; q.l.el.setAttribute("aria-label", s.name + " tunnel. " + (q.broken ? "The sign is broken." : "Sign: " + plain(word(D.signs[q.b])) + ".") + (clues && q.clue ? " Old message in it: " + plain(word(q.clue.t)) + "." : "")); }
  /* the letters turn over, one by one. on = into the real text, else into nonsense */
  function dig(q, on, d){ var e = q.l && q.l.el.querySelector(".rx"), real; if (!e) return; if (on) q.broken = false; else { q.broken = true; q.junk = null; } cls(q); name(q); if (rm()){ paintSign(q); return; } real = graph(plain(word(D.signs[q.b]))); q.dig = {t: S.t, d: d || .42, on: on, real: real, at: -1}; }
  function paintSign(q){ var e = q.l.el.querySelector(".rs"), d = document.createElement("div"); q.dig = null; d.innerHTML = signHTML(q.b, q.broken, q); e.innerHTML = d.firstChild.innerHTML; }
  function digStep(q){ var d = q.dig, k, i, s = ""; if (!d) return; k = clamp((S.t - d.t) / d.d, 0, 1); if (k >= 1){ paintSign(q); return; } i = Math.floor((d.on ? k : 1 - k) * d.real.length); if (i === d.at) return; d.at = i; q.l.el.querySelector(".rx").textContent = d.real.map(function(c, j){ return j < i || /\s/.test(c) ? c : junk(); }).join(""); }
  /* a broken sign is never quite still */
  function flicker(q, i){ if (!q.broken || q.dig || rm() || !q.l) return; if (S.t < (q.fl || 0)) return; q.fl = S.t + .22 + Math.random() * .3; nonsense(q); var j = Math.random() * 9 | 0; if (q.junk[j] !== " ") q.junk[j] = junk(); var e = q.l.el.querySelector(".rx"); if (e) e.textContent = q.junk.join(""); }

  /* ---------- the texts below. Level 2 = with the question, 1 = without it, 0 = only what belongs together ---------- */
  function dot(t){ return /[.!?”]$/.test(t) ? "" : "."; }
  function under(){ return '<small class="rq">' + md(ex.q) + "</small>"; }
  function pair(m){ return "<b class=\"rpr\">" + whole(md(m.t)) + " → " + whole(md(D.signs[m.b])) + "</b>"; }
  function yay(m, lv){ return pair(m) + (lv && m.why ? "<br>" + md(m.why) : "") + (lv > 1 ? under() : ""); }
  function oops(m, q, lv){ return (lv ? "Not this tunnel" + (q ? (q.known ? ": “" + md(D.signs[q.b]) + dot(D.signs[q.b]) + "”" : ".") : ": “" + md(D.signs.reduce(function(a, b){ return PK.len(b) > PK.len(a) ? b : a; })) + ".”") + "<br>" : "") + pair(m) + (lv && m.why ? "<br>" + md(m.why) : "") + (lv > 1 ? under() : ""); }
  function covers(L){ var w = S.g.canvas.closest(".adv"), b = w.querySelector(".adv-bub"), c = b.cloneNode(true), m = 0; c.removeAttribute("aria-live"); c.className = "adv-bub"; c.style.cssText = "position:absolute;left:0;right:0;bottom:0;visibility:hidden"; w.querySelector(".adv-wrap").appendChild(c); L.forEach(function(h){ c.querySelector("p").innerHTML = h; m = Math.max(m, c.offsetHeight); }); c.remove(); return Math.max(0, m - w.querySelector(".adv-say").offsetHeight) / S.z; }
  function tell(f, mood){ var lv; for (lv = V.lv; lv >= 0; lv--){ S.say(f(lv), mood); if (S.floor() >= V.fl - .5) return; } }

  /* ---------- the plan ---------- */
  function tagEnd(){ var t = S.g.canvas.closest(".adv").querySelector(".adv-tag"); return t && t.offsetWidth ? (t.offsetLeft + t.offsetWidth) / S.z + 3 : 90; }
  /* n places in rows of cols, the last row in the middle. y = the foot of each tunnel */
  function grid(nb, cols, top, h, gap, lw){ var rows = Math.ceil(nb / cols), out = [], i, r, c, inRow, step = Math.min((S.W - 2) / cols, lw / S.z + (cols === 2 ? 12 : 8)), W1 = cols === 4 ? ["First", "Second", "Third", "Fourth"] : cols === 2 ? ["Left", "Right"] : ["Left", "Middle", "Right"]; for (i = 0; i < nb; i++){ r = Math.floor(i / cols); c = i % cols; inRow = Math.min(cols, nb - r * cols); out.push({x: Math.round(S.W / 2 + (c - (inRow - 1) / 2) * step), y: Math.round(top + (r + 1) * h + r * gap), name: rows > 1 ? (inRow === 1 ? "Bottom" : (r ? "Bottom " : "Top ") + W1[c].toLowerCase()) : W1[c]}); } return out; }
  function aim(sy, now){ cam.ty = sy; if (cam.sy == null || now || rm() || cam.W !== S.W || cam.H !== S.H) cam.sy = sy; cam.W = S.W; cam.H = S.H; }
  function stand(){ var t = tagEnd(), W = S.W, r = W - 14; V.tx = r - 2; V.cx = V.tx - 23; V.px = Math.round(Math.max(t + 10, V.side ? W - 16 : V.cx - 28)); if (V.cx - V.px < 22) V.px = V.cx - 22; }
  var SKY = 78;
  G.lay = function(){ V.pw = S.W; V.ph0 = S.H; if (B.phase === "hello" || !ex) hello(); else if (B.phase === "play") play(); else rest(); order(); };
  function hello(){ var fl = S.floor(), W = S.W, room, two, i, sg; V.mini = false; V.fl = fl; V.side = false; V.R = 16; V.up = 36; V.lw = Math.min(150, Math.floor((W / 2 - 14) * S.z)); V.sh = 40; V.ph = 0; V.floorY = fl - 6; D = D || {signs: ["", "", "", ""]};
    sg = 40 / S.z + 3 + V.up; room = fl - 34; two = room >= 2 * sg + 12; var sky = room - (two ? 2 : 1) * sg - (two ? 14 : 8); sky = clamp(sky, 0, SKY); if (sky < 56) sky = 0; var body = (two ? 2 : 1) * sg + (two ? 6 : 0), free = room - sky - body; aim(sky, cam.sy == null);
    if (!N.length) for (i = 0; i < 4; i++) N.push({s: i, b: i, broken: true, x: 0, y: 0, lamp: 1}); V.slots = grid(4, two ? 2 : 4, sky + 4 + free * .45, sg, two ? 6 + free * .3 : 0, V.lw); if (!two) V.slots = [0, 1].map(function(k){ return {x: Math.round(W * (k ? .73 : .27)), y: Math.round(sky + 4 + free * .5 + sg), name: ""}; });
    N.forEach(function(q, k){ q.gone = k >= V.slots.length; if (q.l){ q.l.off(); q.l = null; } if (q.gone) return; q.l = S.lab("", "rt"); q.l.el.setAttribute("data-free", ""); q.l.el.setAttribute("aria-hidden", "true"); q.l.el.innerHTML = signHTML(0, true, q); q.l.el.style.width = V.lw + "px"; q.l.el.firstChild.style.height = V.sh + "px"; q.l.el.style.paddingBottom = V.up * S.z + "px"; q.l.cls("rt junk"); q.l.fit(); q.h = q.l.ah(); q.x = V.slots[k].x; q.y = V.slots[k].y; }); stand(); put(); }

  function measure(html, w, cl){ var q = S.lab(html, cl), r; q.el.style.width = w ? w + "px" : "max-content"; if (!w) q.el.style.maxWidth = V.mx + "px"; q.fit(); r = [q.el.offsetWidth, q.el.offsetHeight, q.el]; r.push([].map.call(q.el.childNodes, function(c){ return c.offsetHeight || 0; })); q.off(); return r; }
  function play(){ var W = S.W, z = S.z, nb = N.length, cols = nb === 3 && W * z >= 520 ? 3 : 2, rows = Math.ceil(nb / cols), cw = Math.min(Math.floor((W - 4 - (cols - 1) * 5) / cols), 130), mail = D.mail, t, o, fl, need, sg, pp, mh, mw, TR = [[16, 0, 2, 0], [14, 0, 2, 0], [14, 1, 2, 0], [14, 1, 1, 0], [13, 1, 2, 1], [13, 1, 1, 1], [13, 1, 0, 1]];
    if (longest(D.signs) > 44 || W < 170) TR = TR.slice(2); var flat = S.H < 150 && W > 200, mc = flat ? "rt mini" : "rt"; if (flat){ /* a phone turned on its side: all signs in one row at the top, without the holes, and the message beside the name board */ TR = [[0, 1, 1, 1], [0, 1, 0, 1]]; cols = nb; rows = 1; cw = Math.floor((W - 4 - (nb - 1) * 5) / nb); } V.mini = flat; V.off = false;
    for (t = 0; t < TR.length; t++){ o = TR[t]; S.small(!!o[1]); V.R = o[0]; V.up = V.R ? V.R * 2 + 4 : 2; V.lv = o[2]; V.side = !!o[3]; V.mx = cw * z; V.lw = 0; V.sh = 0; V.ph = 0;
      var q0 = {b: 0, broken: true}, nat = 0; if (!clues) D.signs.forEach(function(s, b){ nat = Math.max(nat, measure(signHTML(b, false), 0, mc)[0]); }); else mail.forEach(function(m){ nat = Math.max(nat, measure(signHTML(0, true, q0) + paperHTML([m]), 0, mc)[0]); });
      V.lw = clamp(nat + 1, Math.min(cw, 68) * z, cw * z); sg = pp = 0; if (!clues) D.signs.forEach(function(s, b){ sg = Math.max(sg, measure(signHTML(b, false), V.lw, mc)[3][0]); }); else N.forEach(function(q){ var r = measure(signHTML(0, true, q0) + paperHTML([q.clue]), V.lw, mc); sg = Math.max(sg, r[3][0]); pp = Math.max(pp, r[3][1]); });
      V.sh = Math.max(38, sg); V.ph = pp; sg = (3 + V.sh + (pp ? 3 + pp : 0)) / z + V.up;
      V.mw = flat ? W - 34 - tagEnd() : Math.min(V.side ? W - 40 : W - 14, 250); mh = 0; mail.forEach(function(m){ var q = S.lab(msgHTML(m), "rm slim"); q.fit(V.mw); mh = Math.max(mh, q.ah()); q.off(); }); mh = Math.ceil(mh); V.head = !V.side && !o[1]; if (V.head) mh += Math.ceil(15 / z);
      var L = [asks]; if (V.lv) mail.forEach(function(m){ L.push(yay(m, V.lv), oops(m, null, V.lv)); }); fl = S.H - covers(L); need = 4 + rows * sg + (rows - 1) * 4 + 5 + mh + (flat ? 2 : V.side ? 10 : 5 + 26); if (need <= fl) break; }
    V.over = Math.round(need - fl); V.t = t; V.fl = fl; var free = Math.max(0, fl - need), sky = 0, big; if (V.R === 16 && free > 6 * rows){ big = Math.min(5, Math.floor(free / rows / 4)); V.R += big; V.up += big * 2; sg += big * 2; free -= big * 2 * rows; } if (free > 68){ sky = Math.min(free - 12, SKY); } free -= sky; aim(sky);
    V.slots = grid(nb, cols, sky + (sky ? Math.min(12, 4 + free) : 4 + free * .3), sg, 4 + (rows > 1 ? Math.min(free * .3, 22) : 0), V.lw); var bot = V.slots[nb - 1].y; V.mh = mh; V.my = Math.round(V.side ? fl - 10 - mh / 2 : Math.min(fl - 31 - mh / 2, bot + 5 + mh / 2 + (fl - 31 - bot - 5 - mh) * .6)); if (flat) V.my = Math.round(fl - 4 - mh / 2); V.mxx = flat ? Math.round((tagEnd() + W - 30) / 2) : V.side ? Math.round((W - 32) / 2) : W / 2; V.floorY = fl - 6;
    N.forEach(function(q){ paint(q); if (!q.go){ q.x = V.slots[q.s].x; q.y = V.slots[q.s].y; } }); if (msg && !msg.go){ size(msg); msg.x = V.mxx; msg.y = V.my; } stand(); put(); }
  /* between the rounds and at the end: the tunnels with everything that came home, as much of it as there is room for */
  function rest(){ var fl = B.phase === "end" && !S.over && done.length ? S.H - covers([yay(done[done.length - 1], 1) + "<br><b>You did it!<br>" + H.name("rabbit") + ' is your friend now.</b><button type="button" class="adv-next">Done</button>']) : S.floor(),   /* the last text comes half a second later: make room for it at once */
      W = S.W, z = S.z, nb = N.length, cols = V.cols = nb === 3 && W * z >= 520 ? 3 : 2, rows = Math.ceil(nb / cols), cw = Math.min(Math.floor((W - 4 - (cols - 1) * 5) / cols), 130), TR = [[16, 9], [13, 9], [0, 9], [0, 3], [0, 2], [0, 1], [13, 0], [0, 0]], t, o, sg, pp, H0, avail = fl - 30, won = B.phase !== "lost", J = won ? done : [];
    V.fl = fl; V.f0 = S.floor(); V.side = false; V.mini = true; V.off = false; if (!N.length || !N[0].l){ aim(0); stand(); return; } V.lw = cw * z; if (!won) TR = [[16, 0], [13, 0], [0, 0]];
    for (t = 0; t < TR.length; t++){ o = TR[t]; V.R = o[0]; V.up = V.R ? V.R * 2 + 4 : 2; V.sh = V.ph = 0; sg = pp = 0; N.forEach(function(q){ var L = bag(q, J), cut = L.slice(0, o[1]), r = measure(signHTML(q.b, false) + paperHTML(cut, o[1] ? L.length - cut.length : 0), V.lw, "rt mini"); sg = Math.max(sg, r[3][0]); pp = Math.max(pp, r[3][1] || 0); }); H0 = (3 + sg + (pp ? pp + 3 : 0)) / z + V.up; if (rows * H0 + (rows - 1) * 5 + 4 <= avail) break; }
    var free = Math.max(0, avail - rows * H0 - (rows - 1) * 5 - 4), sky = free > 64 ? Math.min(SKY, free - 6) : 0; free -= sky; aim(sky); V.sh = sg; V.ph = 0; V.over = Math.round(rows * H0 + (rows - 1) * 5 + 4 - avail);
    /* the tallest texts on the smallest phone: then no signs at all, never half of them */ var hide = V.over > 3; if (hide){ sky = avail > 82 ? SKY : 0; aim(sky); V.R = 0; }
    var S1 = grid(nb, cols, sky + (sky ? 6 : 4) + free * .4, H0, 5 + (rows > 1 ? free * .25 : 0), V.lw), keep = V.slots; V.slots = S1; V.floorY = fl - 6;
    N.forEach(function(q){ var L = bag(q, J), was = q.broken, x0 = q.x, y0 = q.y, s = S1[q.s]; q.broken = false; if (won) q.mark = ""; paint(q, L.slice(0, o[1]), o[1] ? Math.max(0, L.length - o[1]) : 0); q.l.el.disabled = true; q.l.el.style.visibility = hide ? "hidden" : ""; if (was && won){ dig(q, true, .6); } q.go = true; tw(.3, function(k){ q.x = x0 + (s.x - x0) * soft(k); q.y = y0 + (s.y - y0) * soft(k); }, function(){ q.go = false; }); }); stand(); put(); }
  /* everything that belongs into a tunnel, the newest first, nothing twice */
  function bag(q, J){ var out = []; J.slice().reverse().concat(J.length && clues && q.clue ? [q.clue] : []).forEach(function(m){ if (m.b === q.b && out.indexOf(m) < 0) out.push(m); }); return out; }
  function put(){ N.forEach(function(q){ if (q.l) q.l.at(q.x, q.y - q.h / 2); }); if (msg) msg.l.el.style.transform = "translate(" + Math.round(msg.x * S.z - msg.l.w / 2) + "px," + Math.round(msg.y * S.z - msg.l.h / 2) + "px)" + (msg.k !== 1 ? " scale(" + Math.max(.02, msg.k).toFixed(3) + ")" : ""); }
  /* the keyboard goes from the top left to the bottom right, also after the tunnels have moved */
  function order(){ if (!N.length || !N[0].l || !V.slots) return; var L = N.filter(function(q){ return q.l; }).sort(function(a, b){ return a.s - b.s; }).map(function(q){ return q.l.el; }), f = L.indexOf(document.activeElement); if (f < 0){ L.forEach(function(e){ e.parentNode.appendChild(e); }); return; } var F = L[f]; L.forEach(function(e, i){ if (i < f) F.parentNode.insertBefore(e, F); }); L.slice(f + 1).forEach(function(e){ F.parentNode.appendChild(e); }); }

  /* ---------- a round ---------- */
  G.start = function(x, round, again){ B.wrongs = 0; ex = x; R = round; D = read(x); TW = []; drag = null; msg = null; cur = null; dk = 0; V.off = false; done = []; n = 0; dust = []; hop = {q: null, t: 0, i: -1}; clues = round === 2 && x.type === "sort"; blind = round === 2 && x.type === "match";
    var mail = H.some(D.mail, clues ? 9 : 6), S0 = H.shuffle(D.signs.map(function(s, i){ return i; })), t; wide = 0;
    N = D.signs.map(function(s, i){ return {b: i, s: S0[i], broken: true, x: 0, y: 0, lamp: 1, t: -9}; });
    if (clues){ N.forEach(function(q){ for (var i = 0; i < mail.length; i++) if (mail[i].b === q.b && !mail[i].also.length){ q.clue = mail.splice(i, 1)[0]; break; } }); mail = mail.slice(0, 5); }
    /* the same tunnel not three times in a row, if it can be helped */ for (t = 0; t < 40 && mail.some(function(m, i){ return i > 1 && m.b === mail[i - 1].b && m.b === mail[i - 2].b; }); t++) mail = H.shuffle(mail);
    queue = mail; total = mail.length; 
    asks = "<b>" + md(ex.q) + "</b><br>" + (clues ? "These are the names on the broken signs: " + H.shuffle(D.signs).map(function(s){ return "<b>" + md(s) + "</b>"; }).join("&nbsp;· ") : blind ? "One sign is broken. Tap the right tunnel." : "Tap the tunnel for this message.");
    N.forEach(function(q){ q.l = S.lab("", "rt", function(){ tap(q); }); }); S.ask(asks); S.busy = true;
    B.phase === "play" && play(); order(); if (clues) S.after(.2, next); else { cur = queue[0]; var br = blind ? rebreak() : null; S.after(.15, function(){ snd.flip(); N.forEach(function(q){ if (q !== br) dig(q, true, .5); }); S.after(.4, next); }); } };
  /* which sign is broken for the message that comes now: any of them, by pure chance every time. So a broken sign says nothing, and only reading the others helps */
  function rebreak(){ return N[Math.random() * N.length | 0]; }
  function msgHTML(m){ return "<em>Message " + (n + 1) + " of " + total + "</em>" + word(m.t); }
  function size(m){ m.l.cls("rm" + (V.head ? "" : " slim")); m.l.fit(V.mw); }
  /* the next message: (the dark, or another broken sign), then the telegraph ticks and the paper comes out */
  function next(){ N.forEach(function(q){ if (q.mark){ q.mark = ""; cls(q); } }); hop = {q: null, t: S.t, i: -1}; if (!queue.length) return; cur = queue.shift(); var first = done.length + B.wrongs === 0;
    if (R === 1 && !first && !V.still) return dark(function(){ print(); });
    if (blind && !first){ var b = rebreak(), any = false; N.forEach(function(q){ if (q !== b && q.broken){ dig(q, true, .35); any = true; } }); if (!b.broken){ dig(b, false, .35); snd.zap(); } else if (any) snd.flip(); }
    print(); }
  function print(){ if (msg) msg.l.off(); var l = S.lab(msgHTML(cur), "rm"); l.el.setAttribute("aria-live", "polite"); msg = {l: l, x: V.mxx, y: V.my, k: 1}; hold(msg); size(msg); key = S.t; snd.tick(); var m = msg, x0 = V.side ? S.W - 16 : V.tx, y0 = V.fl - 18; m.go = true; tw(.24, function(k){ var e = back(k); m.x = x0 + (V.mxx - x0) * Math.min(1, e); m.y = y0 + (V.my - y0) * e; m.k = .15 + .85 * Math.min(1.04, e); }, function(){ m.k = 1; m.go = false; m.x = V.mxx; m.y = V.my; S.busy = false; }); put(); }
  /* round 2: lanterns out, the tunnels change places, lanterns on */
  function dark(fn){ var s = N.map(function(q){ return q.s; }), t, k = 0; do t = H.shuffle(s); while (k++ < 30 && t.filter(function(v, i){ return v !== s[i]; }).length < Math.min(3, N.length)); snd.dark();
    if (!rm()){ V.off = true; N.forEach(function(q){ q.l.el.setAttribute("data-free", ""); cls(q); }); } tw(.13, function(k){ dk = k; }, function(){ N.forEach(function(q, i){ var x0 = q.x, y0 = q.y; q.s = t[i]; q.go = true; tw(.34, function(k){ var e = soft(k), p = V.slots[q.s]; q.x = x0 + (p.x - x0) * e; q.y = y0 + (p.y - y0) * e; }, function(){ q.go = false; name(q); }); }); tw(.36, null, function(){ order(); snd.light(); V.off = false; N.forEach(function(q){ q.l.el.removeAttribute("data-free"); cls(q); }); tw(.15, function(k){ dk = 1 - k; }); fn(); }); }); }

  /* ---------- a message goes into a tunnel ---------- */
  function mouth(q){ return [q.x, q.y - V.up / 2]; }
  function send(q, fn){ var m = msg, x0 = m.x, y0 = m.y, k0 = m.k, p = mouth(q); S.busy = true; snd.whoosh(); m.go = true; m.l.el.setAttribute("data-free", ""); tw(.24, function(k){ var e = soft(k); m.x = x0 + (p[0] - x0) * e; m.y = y0 + (p[1] - y0) * e - Math.sin(k * Math.PI) * 8; m.k = k0 + (.08 - k0) * e; }, function(){ m.l.off(); msg = null; q.t = S.t; puff(p[0], q.y - 5); S.after(.06, fn); }); }
  function puff(x, y){ if (rm()) return; for (var i = 0; i < 8; i++) dust.push({x: x + (i - 3.5) * 3, y: y, vx: (i - 3.5) * 7, vy: -8 - Math.random() * 12, r: 1 + i % 2, l: .5, a: .5}); }
  function pop(q, mode){ hop = {q: q, t: S.t, mode: mode, i: -1}; snd.pop(); puff(q.x, q.y - 4); }
  B.wrongs = 0;
  function tap(q){ if (S.busy || S.over || B.phase !== "play" || !cur || !msg || drag && drag.on) return; var m = cur; cur = null; if (fits(m, q)) send(q, function(){ right(q, m); }); else send(q, function(){ wrong(q, m); }); }
  function right(q, m){ pop(q, "happy"); H.snd.good(done.length); if (m.again) m.again = false; else n++; done.push(m); q.mark = "good"; if (blind && q.broken){ dig(q, true, .42); snd.flip(); } cls(q); S.burst(q.x, q.y - V.up / 2, ["#ffd65c", "#fffcf0", "#f6968c"], 10); tell(function(lv){ return yay(m, lv); }, "yay");
    if (queue.length) S.after(R === 1 ? .4 : .62, next); else S.after(.7, function(){ finish(m); }); }
  function wrong(q, m){ var h = home(m), ok, txt; B.wrongs++; q.mark = "bad"; q.known = !clues && !q.broken; txt = "Not this tunnel" + (q.known ? ": “" + D.signs[q.b] + dot(D.signs[q.b]) + "”" : ".") + "\n**" + m.t + " → " + D.signs[m.b] + "**" + (m.why ? "\n" + m.why : ""); q.l.shake(); cls(q); h.mark = "good"; if (blind && h.broken) dig(h, true, .42); cls(h); ok = B.miss(txt); pop(h, ok ? "wave" : "happy"); B.face("rest", .1);
    if (!ok){ if (S.floor() < V.fl - .5) rest();   /* a small phone: the long text would cover the lower signs */
      S.after(1.1, function(){ if (B.phase === "lost"){ N.forEach(function(p){ p.mark = ""; }); hop = {q: null, t: S.t, i: -1}; rest(); order(); } }); return; }
    tell(function(lv){ return oops(m, q, lv); }, "oops"); q.known = false;
    /* it comes again later, and never at once: if it was the last one, an old message comes first */
    if (!queue.length && done.length){ var L = done.filter(function(d){ return d.b !== m.b; }), d = (L.length ? L : done)[Math.random() * (L.length || done.length) | 0]; done.splice(done.indexOf(d), 1); n--; queue.push(d); }
    queue.push(m); S.after(1.15, next); }
  function finish(m){ S.busy = true; cur = null; if (msg){ msg.l.off(); msg = null; } hop = {q: null, t: S.t, i: -1}; N.forEach(function(q){ q.mark = ""; }); H.snd.peeps(); B.clear(yay(m, 1)); if (clues) snd.flip(); rest(); order(); B.wrongs = 0; if (S.floor() < 60) S.say(S.g.canvas.closest(".adv").querySelector(".adv-bub p").innerHTML, "yay"); }
  G.room = function(){ return [V.t, V.over]; };   /* for testing: which layout, and how many art px are missing (0 or less = fits) */
  G.next = function(){ if (!ex || S.busy || !cur || !msg) return null; return home(cur).l.el; };
  G.wrong = function(){ if (!ex || S.busy || !cur || !msg) return null; var q = N.filter(function(p){ return !fits(cur, p); })[0]; return q ? q.l.el : null; };

  /* dragging the paper into a tunnel works too */
  function hold(m){ var e = m.l.el;
    e.addEventListener("pointerdown", function(v){ if (S.busy || S.titled || S.over || drag || v.button || B.phase !== "play") return; drag = {m: m, id: v.pointerId, x: v.clientX, y: v.clientY, on: false}; try { e.setPointerCapture(v.pointerId); } catch(x){} });
    e.addEventListener("pointermove", function(v){ if (!drag || drag.m !== m || drag.id !== v.pointerId) return; var dx = v.clientX - drag.x, dy = v.clientY - drag.y; if (!drag.on){ if (Math.abs(dx) + Math.abs(dy) < 8) return; drag.on = true; m.go = true; H.snd.pick(); } m.x = V.mxx + dx / S.z; m.y = V.my + dy / S.z; m.k = clamp(1 + dy / S.z / 160, .55, 1); drag.px = v.clientX; drag.py = v.clientY; put(); });
    ["pointerup", "pointercancel"].forEach(function(k){ e.addEventListener(k, function(v){ var d = drag; if (!d || d.m !== m || d.id !== v.pointerId) return; drag = null; if (!d.on){ if (!S.busy){ S.again(); if (k === "pointerup") S.say("Now tap the tunnel where this message belongs." + under()); } return; } var q = null; if (k === "pointerup" && !S.busy) N.forEach(function(p){ var r = p.l.el.getBoundingClientRect(); if (d.px >= r.left - 4 && d.px <= r.right + 4 && d.py >= r.top - 4 && d.py <= r.bottom + 4) q = p; }); if (q){ S.again(); tap(q); return; } H.snd.back(); var x0 = m.x, y0 = m.y, k0 = m.k; tw(.16, function(t){ var u = soft(t); m.x = x0 + (V.mxx - x0) * u; m.y = y0 + (V.my - y0) * u; m.k = k0 + (1 - k0) * u; }, function(){ m.go = false; }); }); }); }

  G.step = function(dt){ run(); if (cam.sy != null){ cam.sy += (cam.ty - cam.sy) * Math.min(1, dt * 7); if (Math.abs(cam.sy - cam.ty) < .5) cam.sy = cam.ty; }
    N.forEach(function(q, i){ digStep(q); if (!V.off) flicker(q, i); }); dust = dust.filter(function(d){ d.l -= dt; d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 26 * dt; return d.l > 0; });
    if (B.phase !== "play" && B.phase !== "hello" && ex && V.f0 != null && Math.abs(S.floor() - V.f0) > .4 && hop.q == null) rest(); else if (B.phase === "hello" && V.fl != null && Math.abs(S.floor() - V.fl) > .4) G.lay();
    /* hello: Clover looks out of one tunnel after the other */ if (B.phase === "hello" && !rm() && N.length){ if (S.t > (hop.till || 0)){ var L = N.filter(function(q){ return !q.gone && q !== hop.q; }); hop = {q: L[Math.random() * L.length | 0], t: S.t, mode: "rest", till: S.t + 1.9, i: 0}; puff(hop.q.x, hop.q.y - 4); } }
    put(); };

  /* ---------- the picture ---------- */
  function ball(x, y, q, c){ x = Math.round(x); y = Math.round(y); for (var j = -q; j <= q; j++){ var w = Math.floor(Math.sqrt((q + .45) * (q + .45) - j * j) - .05); if (q > 1) w = Math.min(w, Math.abs(j) === q ? Math.max(1, Math.ceil(q * .45)) : q); box(x - w, y + j, 2 * w + 1, 1, c); } }
  /* earth, painted once: h = the height, and the first row is the ground of the meadow */
  function earth(){ var W = S.W, HH = S.H + SKY, x, y, i, k; for (y = 0; y < HH; y += 4) for (x = 0; x < W; x += 4){ k = A.hash(x + 5, y) * .5 + A.hash(x >> 4, y >> 3) * .5; box(x, y, 4, 4, k < .3 ? "#7d5138" : k > .72 ? "#93664a" : "#885b40"); }
    /* layers */ for (i = 0; i < HH / 46; i++) for (x = 0; x < W; x += 3){ y = 30 + i * 46 + Math.round(Math.sin(x / 23 + i * 2) * 3 + Math.sin(x / 9 + i) * 1); if (A.hash(x, i) > .25) box(x, y, 3, 1, "#6f452f"); if (A.hash(x, i + 9) > .5) box(x, y + 2, 3, 1, "#9c6f52"); }
    /* stones, lost gears and letters */ for (i = 0; i < W * HH / 1500; i++){ x = A.hash(i, 21) * W | 0; y = 16 + A.hash(i, 22) * (HH - 20) | 0; k = i % 5; if (k < 3){ disc(x, y, 3 + k, 2 + (k >> 1), "#5e3a28"); disc(x, y - 1, 2 + k, 1 + (k >> 1), ["#a89a90", "#94867e", "#b8a890"][k]); } else if (k === 3){ for (var j = 0; j < 6; j++) box(x + Math.round(Math.cos(j * 1.047) * 5) - 1, y + Math.round(Math.sin(j * 1.047) * 5) - 1, 2, 2, "#a87a34"); ball(x, y, 4, "#a87a34"); ball(x, y, 2, "#7d5138"); } else { box(x, y, 5, 1, "#a98058"); box(x + 2, y, 1, 6, "#a98058"); } }
    /* grass on top, with its roots and the carrots of the garden */ box(0, 0, W, 5, "#7fb560"); for (x = 0; x < W; x += 3){ k = 4 + A.hash(x, 3) * 4 | 0; box(x, 4, 3, k - 2, "#689c50"); box(x, 2 + k, 3, 1, "#5a3826"); if (A.hash(x, 8) > .72) for (i = 0; i < 5 + A.hash(x, 5) * 9; i++) box(x + Math.round(Math.sin(i / 3 + x)), 6 + k + i - 2, 1, 1, "#c49a72"); } [7, W * .5 - 30, W * .5 + 30, W - 8].forEach(function(x, i){ if (i % 3 || W > 170) carrot(Math.round(x), 5, false); }); }
  function carrot(x, y, s){ var i; for (i = 0; i < 11; i++){ var w = Math.max(0, 3 - (i * .32 | 0)); box(x - w - 1, y + i, w * 2 + 3, 1, K); } box(x - 1, y + 11, 3, 1, K); for (i = 0; i < 11; i++){ w = Math.max(0, 3 - (i * .32 | 0)); box(x - w, y + i, w * 2 + 1, 1, i % 4 === 2 ? "#d0682a" : "#f08a3c"); } if (s){ box(x - 3, y - 4, 2, 4, "#4a8a3c"); box(x, y - 6, 1, 6, "#5ea44c"); box(x + 2, y - 4, 2, 4, "#4a8a3c"); } }
  function sky(sy){ var W = S.W, cx = Math.round(W * .5), t = rm() ? 0 : S.t; box(0, 0, W, sy, "#a6daf3"); box(0, Math.max(0, sy - 30), W, Math.min(sy, 30), "#c6e8f6"); P.cloud(W * .08 + (t * 2) % (W + 40) - 20, sy - 50); P.cloud(W * .78 - (t * 1.2) % (W + 40), sy - 64); if (W * .78 - (t * 1.2) % (W + 40) < -24) P.cloud(W * .78 - (t * 1.2) % (W + 40) + W + 40, sy - 64);
    P.hill(-20, sy + 2, W * .5, 16, "#9ccc84"); P.hill(W * .6, sy + 2, W * .6, 20, "#8fc278"); mound(A, cx, sy + 1, rm() ? null : S.t, clamp(SKY - 2 - cam.ty, 0, 22)); [W * .1, W * .16, W * .86, W * .93].forEach(function(x, i){ x = Math.round(x); box(x, sy - 6, 1, 6, "#4a8a3c"); box(x - 2, sy - 9, 5, 3, i % 2 ? "#f6968c" : "#fffcf0"); box(x - 1, sy - 10, 3, 5, i % 2 ? "#f6968c" : "#fffcf0"); box(x, sy - 8, 1, 1, "#ffd65c"); }); }
  /* brass pipes behind everything: the mail runs through them */
  function pipe(x, y0, y1){ x = Math.round(x); box(x - 3, y0, 7, y1 - y0, K); box(x - 2, y0, 5, y1 - y0, "#c8923a"); box(x - 1, y0, 1, y1 - y0, "#f2cf7c"); box(x + 2, y0, 1, y1 - y0, "#9a6a24"); }
  function hpipe(x0, x1, y){ y = Math.round(y); box(x0, y - 3, x1 - x0, 7, K); box(x0, y - 2, x1 - x0, 5, "#c8923a"); box(x0, y - 1, x1 - x0, 1, "#f2cf7c"); box(x0, y + 2, x1 - x0, 1, "#9a6a24"); }
  function joint(x, y, v){ x = Math.round(x); y = Math.round(y); if (v) ob(x - 4, y - 2, 9, 4, "#e0ac48"); else ob(x - 2, y - 4, 4, 9, "#e0ac48"); }
  function pipes(){ var ys = [], X = S.W / 2, f = V.fl - 14, sy = Math.round(cam.sy) + 8; if (!V.R || !V.slots) return; pipe(X, sy, f); hpipe(X, V.tx + 1, f); pipe(V.tx, f, V.fl); var F = B.phase === "play" || B.phase === "hello" ? V.slots : N.filter(function(q){ return !q.gone; }); F.forEach(function(s){ var y = Math.round(s.y) - V.R - 1; if (ys.indexOf(y) < 0) ys.push(y); }); ys.forEach(function(y){ var L = F.filter(function(s){ return Math.round(s.y) - V.R - 1 === y; }).sort(function(a, b){ return a.x - b.x; }), a = L[0].x, b = L[L.length - 1].x; hpipe(Math.min(a, X), Math.max(b, X), y); joint(X, y - 7, true); joint(X, y + 7, true); });
    /* the round valve turns when a message comes */ var u = S.t - key, a = rm() || u > .7 ? .4 : .4 + u * 9; ball(X, f, 5, K); ball(X, f, 4, "#c4402e"); ball(X, f, 2, "#7a5420"); for (var i = 0; i < 4; i++) box(X + Math.round(Math.cos(a + i * 1.571) * 3), f + Math.round(Math.sin(a + i * 1.571) * 3), 1, 1, "#ffd9c8"); }
  function lantern(x, y, on){ x = Math.round(x); y = Math.round(y); box(x, y - 9, 1, 2, K); box(x - 2, y - 7, 5, 1, K); ob(x - 2, y - 5, 5, 2, "#b8842c"); ob(x - 2, y - 2, 5, 5, on ? "#ffe9a0" : "#5a5560"); if (on) box(x, y - 1, 1, 3, "#f28434"); ob(x - 2, y + 4, 5, 1, "#b8842c"); }
  function hole(q){ var x = Math.round(q.x), r = V.R, y = Math.round(q.y) - r - 1, u = S.t - q.t, i, sh = !rm() && u < .25 ? Math.round(Math.sin(u * 60)) : 0; x += sh; ball(x, y, r + 1, K); ball(x, y, r, "#b8784a"); ball(x, y - 1, r - 1, "#d9a06a"); ball(x, y, r - 1, "#c08a58"); for (i = 0; i < 8; i++){ var a = i * .785 + .39; box(x + Math.cos(a) * (r - .5), y + Math.sin(a) * (r - .5), 1, 1, "#7a4a2e"); } ball(x, y, r - 2, K); ball(x, y, r - 3, "#3a2320"); ball(x, y, r - 6, "#2c1a1a"); 
    /* the floor of the tunnel */ var f = y + r - 6, w; for (i = f; i <= y + r - 3; i++){ w = Math.floor(Math.sqrt(Math.max(0, (r - 2.6) * (r - 2.6) - (i - y) * (i - y)))); box(x - w, i, w * 2 + 1, 1, i === f ? "#a87650" : "#7d5138"); }
    lantern(x - r - 7, y - 1, dk < .5); }
  function clover(q){ /* up from the floor of the tunnel */ var u = S.t - hop.t, k = rm() ? 1 : clamp(u / .16, 0, 1), dn = hop.till && !rm() ? clamp((hop.till - S.t) / .16, 0, 1) : 1, r = V.R, f = Math.round(q.y) - 5, up = rm() ? 1 : Math.min(back(k), dn), g = S.g, mode = B.phase === "hello" ? "rest" : hop.mode, d = !rm() && mode === "wave" && u > .16 ? Math.round(Math.sin(u * 16) * 1.4) : 0, j = !rm() && mode === "happy" && u > .2 ? Math.round(Math.abs(Math.sin(u * 11)) * 2) : 0;
    g.save(); g.beginPath(); g.rect(q.x - 40, f - 60, 80, 61); g.clip(); S.critter("rabbit", mode === "wave" ? "rest" : mode, q.x + d + 2, f + Math.round((1 - up) * 24) - j, mode === "happy" ? {shadow: false, fx: false, f: 4} : {shadow: false, fx: false}); g.restore(); A.use(g); }
  function band(){ var y = V.side ? V.fl - 7 : V.floorY - 12, W = S.W, e = V.fl + 3, i, x, r, k; box(0, y - 1, W, e - y + 2, K); box(0, y, W, e - y, "#b07c4e"); box(0, y, W, 2, "#d8a878"); for (i = y + 8; i < e; i += 9) box(0, i, W, 1, "#8a5c3a"); for (i = y, r = 0; i < e; i += 9, r++) for (x = 9 + r * 14; x < W; x += 31) box(x, i + 2, 1, Math.min(6, e - i - 2), "#8a5c3a");
    /* under the floor: the shelves of the mail. The longest text covers them */ if (S.H - e < 4) return; box(0, e + 1, W, S.H - e, "#6e4630"); var n = Math.floor((W - 3) / 23), w = Math.floor((W - 3) / n), x0 = Math.round((W - n * w) / 2); for (r = 0, i = e + 4; i < S.H; i += 17, r++) for (x = 0; x < n; x++){ var X = x0 + x * w + 1; box(X, i, w - 2, 14, K); box(X + 1, i + 1, w - 4, 12, "#45291e"); box(X, i + 14, w - 2, 1, "#a87650"); k = A.hash(x + 3, r + 5); var c = X + (w >> 1) - 1, b = i + 13; if (k < .3){ letter(c - 5, b - 6); if (k < .16) letter(c - 3, b - 11); } else if (k < .5){ ob(c - 5, b - 8, 11, 7, "#c49a68"); box(c, b - 8, 1, 7, "#a34a2c"); box(c - 5, b - 5, 11, 1, "#a34a2c"); } else if (k < .68) for (var q = 0; q < 4; q++) ob(c - 7 + q * 4, b - 9 + (q % 2), 2, 8 - (q % 2), ["#d9644a", "#5e9e58", "#e0a030", "#4a7fb5"][q]); else if (k < .8){ ball(c, b - 5, 4, K); ball(c, b - 5, 3, "#e0ac48"); ball(c, b - 5, 1, "#7a5420"); } } }
  /* two sacks of mail and a bunch of carrots for later */
  function sack(x, y, w, c, l){ var i, h = Math.round(w * .95); for (i = 0; i < h; i++){ var k = i < 3 ? w * .3 : w * .5 * Math.sqrt(1 - Math.pow((i - h * .72) / (h * .8), 2)); k = Math.round(k); box(x - k - 1, y - h + i, k * 2 + 3, 1, K); } box(x - Math.round(w * .3), y - h - 1, Math.round(w * .3) * 2 + 1, 1, K); box(x - Math.round(w * .3), y, Math.round(w * .3) * 2 + 1, 1, K); for (i = 0; i < h; i++){ k = i < 3 ? w * .3 : w * .5 * Math.sqrt(1 - Math.pow((i - h * .72) / (h * .8), 2)); k = Math.round(k); box(x - k, y - h + i, k * 2 + 1, 1, i === 3 ? "#a34a2c" : c); if (i > 4) box(x - k + 1, y - h + i, 2, 1, l); } }
  function letter(x, y){ ob(x, y, 9, 6, "#fffdf4"); box(x + 1, y + 1, 2, 1, "#c4a77c"); box(x + 6, y + 1, 2, 1, "#c4a77c"); box(x + 3, y + 2, 3, 1, "#c4a77c"); box(x + 4, y + 3, 1, 1, "#c4402e"); }
  function mailbags(x, y){ letter(x + 5, y - 22); sack(x + 9, y, 18, "#d8b482", "#eed2a4"); letter(x + 4, y - 10); sack(x + 29, y, 14, "#c49a68", "#dcb888"); [0, 5, 10].forEach(function(q, i){ carrot(x + 43 + q, y - 12, true); }); }
  /* the telegraph: a brass key on a crate, with a reel of paper */
  function telegraph(x, y){ var u = S.t - key, dn = !rm() && u < .42 && (u * 14 | 0) % 2 ? 1 : 0, r = rm() ? 0 : u < .5 ? S.t * 16 : 0; x = Math.round(x); y = Math.round(y); ob(x - 9, y - 10, 19, 10, "#a87650"); box(x - 9, y - 10, 19, 1, "#dcae7c"); box(x - 9, y - 6, 19, 1, "#6e4630"); box(x - 9, y - 3, 19, 1, "#6e4630"); ob(x - 9, y - 13, 19, 2, "#7a4a2e"); ob(x - 7, y - 16, 3, 2, "#e0ac48"); box(x - 8, y - 18 + dn, 9, 2, K); box(x - 7, y - 18 + dn, 7, 1, "#f2cf7c"); ball(x - 8, y - 19 + dn, 2, K); ball(x - 8, y - 19 + dn, 1, "#c4402e"); ball(x + 5, y - 19, 5, K); ball(x + 5, y - 19, 4, "#fffdf4"); ball(x + 5, y - 19, 1, "#b8842c"); box(x + 5 + Math.round(Math.cos(r) * 3), y - 19 + Math.round(Math.sin(r) * 3), 1, 1, "#a34a2c"); }
  G.draw = function(g){ var W = S.W, sy = Math.round(cam.sy || 0), i, w = B.phase, L = [], at = hop.q && !hop.q.gone ? hop.q : null; if (V.fl == null) return; var paintOn = V.R > 0;
    g.drawImage(A.still(S, "earth", earth, W, S.H + SKY), 0, sy - 4); if (sy > 1) sky(sy); A.use(g); var cy = sy + 8, fr = V.slots ? V.slots[0].y - (N[0] && N[0].h || 40) : 99; if (sy > 1 && fr - sy > 20) [.5].forEach(function(){}); pipes();
    if (paintOn) N.forEach(function(q){ if (!q.gone) hole(q); }); band();
    var foot = V.fl - 4;
    function folk(){ if (at && paintOn) clover(at); if (!V.side){ mailbags(9, V.fl - 9); telegraph(V.tx, foot); if (!at || w !== "play" && w !== "hello" || !paintOn) S.critter("rabbit", w === "play" ? !rm() && S.t - key < .5 ? "walk" : "rest" : B.mood(), V.cx, foot, {flip: true, fx: w !== "play"}); A.use(g); }
    var glad = S.over || w === "between" || w === "end", c = hop.q && hop.mode === "happy" && w === "play" && S.t - hop.t < 1; S.chick(glad ? "cheer" : c ? "cheer" : hop.mode === "wave" && hop.q && w === "play" ? "sad" : "rest", V.side ? W - 14 : V.px, foot); A.use(g); } if (dk > 0) folk();
    dust.forEach(function(d){ g.globalAlpha = Math.min(1, d.l / d.a); disc(d.x, d.y, d.r, d.r, "#d8b088"); g.globalAlpha = 1; });
    /* soft light: the lanterns, the telegraph and the daylight */
    N.forEach(function(q, i){ if (!q.gone && V.R) L.push([q.x - V.R - 7, q.y - V.R, dk < .5 ? 40 + A.flick(S, i) : 4, "#ffb84a"]); if (!q.gone) L.push([q.x, q.y - V.R, dk < .5 ? 30 : 4]); }); L.push([V.px, foot - 9, dk < .5 ? 34 : 22], [V.tx - 8, foot - 9, 36, "#ffb84a"], [W / 2, V.fl - 10, 40]); for (i = 0; sy > 10 && i <= W; i += 40) L.push([i, sy - 44, 60, "#ffffff"], [i, sy - 8, 30, "#ffffff"]);
    if (sy > 10){ g.save(); g.beginPath(); g.rect(0, sy + 6, W, S.H); g.clip(); } A.light(S, .13 + dk * .66, L.filter(function(l){ return l[3] !== "#ffffff"; }), "#2a1420"); if (sy > 10) g.restore(); if (!(dk > 0)) folk();
    /* two eyes in the dark */ if (dk > .4 && !rm() && Math.sin(S.t * 14) > -.7) [-3, 3].forEach(function(q){ box(W / 2 + q - 1, V.slots[N.length - 1].y + 1, 2, 2, "#ffe9a0"); }); };
  return G;
}});
})(window);
