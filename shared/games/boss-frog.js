/* Boss of Academic Language: Dewey the frog, "The sinking lily pads" (sort and match, Dec 2026).
   His little library boat goes ahead over the forest pond and carries a sign. Every lily pad has an answer on it: the right one carries the chick a hop further, a wrong one goes blub and the chick gets wet feet.
   Round 1: two pads.
   Round 2: the question is turned around where there is room for it (sort: the sign shows the group, the pads show the things; match: the other side of the pairs), and the pads dive and come up in other places.
   Round 3: Dewey sits down on a pad and says "This one!". He is right about half of the time, by chance.
   A missed question comes back later, never as the very next one, with its pads mixed again. The round ends at the jetty of the pond library, the same place as at the end of the map. */
(function(root){
"use strict";
var K = "#3b2419", BOOKS = ["#d9644a", "#4a7fb5", "#e0a030", "#fff1d6", "#8a5a9e", "#5e9e58", "#f6968c"], LEAF = ["#93cf72", "#a9dd88", "#84c164", "#4f9a4c"], LIT = ["#f7e08c", "#fff0b4", "#ecd070", "#c79a34"], DARK = ["#5fa67a", "#6cb286", "#569a70", "#3a7a5c"];

/* ---------- parts that the round and the map share ---------- */
/* a lily pad: a soft square, so that a text fits on it. Each size is painted once. c = its colors, s = which side the notch is on; flat = only its shape, for the shadow in the water */
var PADS = {}, PADN = 0;
function padPic(w, h, c, s, flat){ var key = [w, h, c[0], s, flat ? 1 : 0].join(), pic = PADS[key]; if (pic) return pic; if (++PADN > 500){ PADS = {}; PADN = 0; }
  var W = w + 2, H = h + 2, cv = document.createElement("canvas"), q, i, j, a, r, n = w > 100 ? 3.8 : w > 40 ? 2.9 : 2.2, side = Math.abs(s) > 1, cut = h > 12 && w > 24 ? clampv(Math.round(h * .3), 4, 9) : 0, cx = w / 2 + w * .27 * (s || 1); cv.width = W; cv.height = H; q = cv.getContext("2d");
  function edge(j){ var u = Math.abs((2 * j + 1 - h) / h); return Math.max(1, Math.round(w / 2 * Math.pow(Math.max(0, 1 - Math.pow(u, n)), 1 / n))); }
  function inn(i, j){ if (i < 0 || j < 0 || i >= w || j >= h) return false; if (Math.abs(i + .5 - w / 2) > edge(j)) return false; if (side) return !(cx > w / 2 ? i > w - 8 && Math.abs(j + .5 - h * .4) < (i - w + 9) * .5 : i < 7 && Math.abs(j + .5 - h * .4) < (8 - i) * .5); return !(j < cut && Math.abs(i + .5 - cx) < (cut - j) * .62 + .6); }
  function px(x, y, col){ q.fillStyle = col; q.fillRect(x, y, 1, 1); }
  for (j = -1; j <= h; j++) for (i = -1; i <= w; i++){ if (flat){ if (inn(i, j)) px(i + 1, j + 1, "#0f3a44"); continue; } if (!inn(i, j)){ if (inn(i - 1, j) || inn(i + 1, j) || inn(i, j - 1) || inn(i, j + 1)) px(i + 1, j + 1, K); continue; } px(i + 1, j + 1, h > 6 && (!inn(i, j + 1) || h > 10 && !inn(i, j + 2) || h > 20 && !inn(i, j + 3)) && j > h / 2 ? c[3] : !inn(i, j - 1) || !inn(i - 1, j) && j < h * .6 ? c[1] : c[0]); }
  if (!flat && w > 18) for (a = 0; a < 10; a++){ var dx = Math.cos(a * .628 + .3), dy = Math.sin(a * .628 + .3); for (r = .3; r < .8; r += 1.2 / w){ i = Math.round(w / 2 + dx * r * w / 2); j = Math.round(h / 2 + dy * r * h / 2); if (inn(i, j) && inn(i, j + 4) && inn(i, j - 1)) px(i + 1, j + 1, c[2]); } }
  return (PADS[key] = cv); }
function clampv(v, a, b){ return Math.max(a, Math.min(b, v)); }
function pad(A, x, y, w, h, c, s, flat){ w = Math.max(6, Math.round(w)); h = Math.max(3, Math.round(h)); A.g().drawImage(padPic(w, h, c, s || 1, flat), Math.round(x) - (w >> 1) - 1, Math.round(y) - (h >> 1) - 1); }
/* a water lily */
function flower(A, x, y){ x = Math.round(x); y = Math.round(y); ["....KKK....", ".KK.KoK.KK.", ".KoKoooKoK.", "KKooKoKooKK", "KoKoolooKoK", "KooKlllKooK", ".KoooooooK.", "..KKKKKKK.."].forEach(function(r, j){ for (var i = 0; i < 11; i++){ var c = r.charAt(i) || "."; if (c !== ".") A.box(x - 5 + i, y - 7 + j, 1, 1, c === "K" ? K : c === "l" ? "#ffd65c" : j < 4 ? "#ffd3da" : "#f590a6"); } }); }
function shroom(A, x, y, c){ A.ob(x - 1, y - 4, 3, 4, "#fff1d6"); A.box(x - 4, y - 7, 9, 3, K); A.box(x - 3, y - 8, 7, 1, K); A.box(x - 3, y - 7, 7, 2, c); A.box(x - 2, y - 7, 1, 1, "#fff6e0"); A.box(x + 1, y - 6, 2, 1, "#fff6e0"); }
/* the library boat from the side: the open shelf is in its hull. x = middle, y = the water, w = width, h = height of the hull */
function hull(A, x, y, w, h){ x = Math.round(x); y = Math.round(y); w = Math.round(w / 2) * 2; var j, i, e, X, k = 0, s = h > 13 ? 8 : 6; for (j = 0; j < h; j++){ e = w / 2 - Math.floor(j * j / h * .5); A.box(x - e - 1, y - h + j, e * 2 + 2, 1, K); A.box(x - e, y - h + j, e * 2, 1, j < 2 ? "#e6b888" : j > h - 4 ? "#7a4a2e" : "#b87a4c"); }
  [-1, 1].forEach(function(d){ X = x + d * (w / 2 - 2); A.box(X - 3, y - h - 3, 6, 4, K); A.box(X - 2, y - h - 2, 4, 3, "#e6b888"); });
  A.box(x - w / 2 + 10, y - h + 3, w - 20, s + 1, K); A.box(x - w / 2 + 11, y - h + 4, w - 22, s - 1, "#4a2c1e"); for (X = x - w / 2 + 12; X < x + w / 2 - 14; k++){ i = 2 + (k * 7 % 3); e = s - 1 - (k * 5 % 3 ? 0 : 1); if (k % 9 === 6){ X += 2; continue; } A.box(X, y - h + 3 + s - e, i, e, BOOKS[k * 3 % 7]); if (i > 2) A.box(X + 1, y - h + 4 + s - e, 1, 1, "rgba(255,255,255,.55)"); X += i + (k % 4 === 3 ? 1 : 0); } A.box(x - w / 2 + 6, y, w - 12, 1, K); }
/* a jetty that goes from y0 down to y1, with a lamp at its end */
function jetty(A, x, y0, y1, w, lamp){ var y, i; x = Math.round(x); y0 = Math.round(y0); y1 = Math.round(y1); A.box(x - w / 2 - 1, y1, w + 2, 5, K); [-1, 1].forEach(function(d){ A.box(x + d * (w / 2 - 3) - 2, y1, 5, 8, K); A.box(x + d * (w / 2 - 3) - 1, y1, 3, 7, "#7a4a2e"); }); A.box(x - w / 2, y1, w, 3, "#8c5c3e"); A.box(x - w / 2 - 1, y0, w + 2, y1 - y0, K);
  for (y = y1 - 5, i = 0; y > y0 - 5; y -= 5, i++){ var t = Math.max(y0, y); A.box(x - w / 2, t, w, y + 4 - t, i % 3 === 1 ? "#d3a072" : "#c99464"); if (t === y) A.box(x - w / 2, y, w, 1, "#ecc48e"); A.box(x - w / 2 + 2, y + 2, 1, 1, "#8c5c3e"); A.box(x + w / 2 - 3, y + 2, 1, 1, "#8c5c3e"); }
  if (lamp){ X(-w / 2 - 1); } function X(d){ var a = x + d, b = y1 + 3; A.ob(a - 1, b - 25, 3, 29, "#8c5c3e"); A.box(a - 1, b - 25, 1, 29, "#b07a50"); A.ob(a - 7, b - 26, 9, 2, "#8c5c3e"); A.lamp(a - 6, b - 14); } }
function reeds(A, x, y, n, sway){ for (var i = 0; i < n; i++){ var h = 11 + (i * 7) % 9, X = Math.round(x + i * 4), s = sway ? Math.round(Math.sin(sway + i) * .8) : 0; A.box(X, y - h, 1, h, "#3f7a46"); A.box(X + 1, y - h + 4, 1, h - 4, "#6aa85c"); if (i % 2 === 0){ A.box(X - 1 + s, y - h - 6, 4, 8, K); A.box(X + s, y - h - 5, 2, 6, "#9a6238"); } else { A.box(X + 2, y - h + 2, 1, 4, "#6aa85c"); } } }

/* ---------- does it fit? ---------- */
function guess(x, W, H){ var P = root.AdvPick, w = Math.min(W, 600), z = w < 560 ? 2 : 3, R = H - 64 - (H < 641 ? 96 : 112), best = 9e9; if ((R / z) < 215) z = 2;
  var ql = P.lines(x.q, (w - (w < 375 && H < 641 ? 40 : 130)) / 8.4), m = x.type === "match", sides = m ? [[0, 1], [1, 0]] : [[0, 0]], fl = R - 21 * Math.max(0, ql - 2) - 8 * z;
  sides.forEach(function(s){ var sign = (m ? x.pairs.map(function(p){ return p[s[0]]; }) : x.items.map(function(i){ return i.t; })), opt = (m ? x.pairs.map(function(p){ return p[s[1]]; }) : x.buckets);
    var a = Math.max.apply(null, sign.map(function(t){ return P.tall(t, w - 40); })), sd = Math.max.apply(null, opt.map(function(t){ return P.tall(t, (w - 12) / 2 - 14); })) + 8, st = opt.map(function(t){ return P.tall(t, w - 60) + 8; }).sort(function(p, q){ return q - p; }), n = a + Math.min(sd, st[0] + st[1] + 6 * z) + 82 * z; best = Math.min(best, n); });
  return best / fl; }

root.AdvBoss.add("frog", {title: "The sinking lily pads", types: ["sort", "match"],
  fit: function(x){ var m = x.type === "match", n; if (!m && x.type !== "sort") return 9; if (m ? x.pairs.length < 4 : x.items.length < 5 || x.buckets.length < 2 || x.items.some(function(i){ return i.b == null; })) return 9; n = guess(x, root.innerWidth || 390, root.innerHeight || 780); return n > 1.06 ? 9 : n > .9 ? 2 : 1; },
  land: {h: 78, draw: function(A, CP, cx, y){ var i;
    [[-40, 22], [-22, 28], [0, 30], [22, 28], [39, 21]].forEach(function(p, k){ CP.tree(cx + p[0] - 10, y - p[1] - 34, k); });
    /* the pond */
    A.disc(cx - 2, y - 26, 49, 21, K); A.disc(cx - 2, y - 26, 48, 20, "#8c6a4a"); A.disc(cx - 2, y - 25, 46, 18, "#3f8f9c"); A.disc(cx - 2, y - 24, 44, 16, "#4aa0a8"); for (i = 0; i < 11; i++) A.box(cx - 38 + (i * 31) % 70, y - 36 + (i * 7) % 22, 4, 1, i % 2 ? "#8fd4d0" : "#62b4b8");
    /* the boat, a jetty with its lamp, pads */
    hull(A, cx - 5, y - 30, 48, 11); A.ob(cx - 6, y - 44, 2, 4, "#8c5c3e"); A.ob(cx - 22, y - 57, 34, 14, "#fff6e0"); A.box(cx - 22, y - 44, 34, 1, "#e6d2a8"); A.ob(cx - 11, y - 54, 5, 7, "#d9644a"); A.ob(cx - 4, y - 54, 5, 7, "#4a7fb5"); A.box(cx - 10, y - 52, 3, 1, "#fff6e0"); A.box(cx - 3, y - 52, 3, 1, "#fff6e0");
    jetty(A, cx, y - 18, y - 2, 18, false); A.ob(cx - 12, y - 22, 2, 24, "#8c5c3e"); A.ob(cx - 18, y - 23, 8, 2, "#8c5c3e"); A.lamp(cx - 17, y - 11);
    pad(A, cx + 23, y - 18, 15, 7, LEAF, 1); pad(A, cx + 34, y - 28, 12, 6, LEAF, 1); flower(A, cx + 34, y - 28); pad(A, cx - 33, y - 20, 13, 6, LEAF, 1); reeds(A, cx - 47, y - 13, 3); }},
  lines: {hello: "“Ribbit! Welcome to my pond library. Follow my boat, and hop on the lily pad with the right answer.<br><b>Be careful, because the wrong ones sink!</b>”", go: "I’ll be careful!",
    next: ["“Your feet are still dry! In the next round, my lily pads will dive and come up somewhere else.”", "“In the last round, I’ll sit on a pad and tell you that it’s the right one. But I’m only right about half the time!”"],
    lose: "“Blub! That was your last egg. Dry your feet, take three new ones, and we’ll try this round again.”", later: "“That’s fine! You can come back to my pond any time.”", bye: "“You’re the best guest my library has ever had, and you didn’t even get my books wet!”"},
  make: function(S, B, H){
  var A = H.A, P = H.P, md = function(t){ return whole(H.md(t)); }, word = function(t){ return whole(H.word(t)); }, taps = 0, clamp = H.clamp, snd = H.snd, PI = Math.PI, G = {}, V = {};
  var ex = null, cards = [], queue = [], solved = [], cur = null, pads = [], sign = null, rev = false, count = 2, both = true, TW = [], hops = 0, dive = null, tip = false, shore = 1, ready = 0, paused = false;
  var bank = {y: null}, boat = {x: 0, y: 0, w: 60, sh: 20, sw: 40}, perch = null, me = {x: 0, y: 0, sad: -9, joy: -9, drip: -9, on: "jetty"}, dew = {x: 0, y: 0, on: "own", joy: -9, oh: -9}, flow = 0, deco = [], rings = [], say = null, floating = false;

  H.css("frog", ".adv .fw{display:inline;white-space:nowrap}.adv .adv-l.fpad{margin:0;background:none;box-shadow:none;animation:none;min-width:0;min-height:44px;padding:7px 13px 9px;line-height:1.24;color:#23180f;transition:opacity .14s;max-width:none}.adv .adv-l.fpad:active{box-shadow:none}.adv.sm .adv-l.fpad{padding:5px 11px 7px;line-height:1.22}.adv .adv-l.fpad.gone{opacity:0;pointer-events:none}.adv .adv-l.fpad.faint{opacity:.28}.adv button.fpad:focus-visible{outline-offset:-2px}.adv .fpad b,.adv .fsign b{font-weight:700}" +
    ".adv .adv-l.fsign{margin:0;min-width:0;max-width:none;min-height:36px;padding:5px 11px 7px;line-height:1.26;transition:scale .13s ease-in}.adv .adv-l.fsign.flat{scale:1 0}.adv.sm .adv-l.fsign{padding:4px 9px 6px}" +
    ".adv .adv-l.fsay{margin:0;min-width:0;min-height:0;padding:1px 7px 3px;background:#fffdf6;font:700 14.5px/1.25 \"Comic Relief\",sans-serif;white-space:nowrap;pointer-events:none;animation:advpop .2s backwards;box-shadow:0 -2px 0 #3b2419,0 2px 0 #3b2419,2px 0 0 #3b2419,-2px 0 0 #3b2419}.adv-bub .fq{display:block;font-weight:700;font-size:.93em;line-height:1.32;margin-top:3px}" +
    "@media (prefers-reduced-motion:reduce){.adv .adv-l.fpad,.adv .adv-l.fsign{transition:none}.adv .adv-l.fsay{animation:none}}");

  /* ---------- little helpers ---------- */
  /* short pieces are never cut at the end of a line: "-er", "w/o", and short Japanese words */
  function whole(h){ var d = document.createElement("div"); d.innerHTML = h; knit(d); return d.innerHTML; }
  /* hiragana has no spaces: the browser knows the words, if it is not too old */
  function kana(t){ if (t.length < 5) return [t]; if (!root.Intl || !Intl.Segmenter) return t.split(""); return Array.from(new Intl.Segmenter("ja", {granularity: "word"}).segment(t), function(q){ return q.segment; }); }
  function knit(el){ [].slice.call(el.childNodes).forEach(function(n){ if (n.nodeType === 1){ if (!/^(RUBY|BUTTON)$/.test(n.tagName) && n.className !== "fw") knit(n); return; } if (n.nodeType !== 3) return; var f = document.createDocumentFragment(), t = n.nodeValue, at = 0, m, R = /[^\s\u3040-\u30ff\u4e00-\u9fff]*[-\/][^\s\u3040-\u30ff\u4e00-\u9fff]*|[\u30a1-\u30f6\u30fc]{2,8}|[\u4e00-\u9fff]{1,4}[\u2160-\u217f]|[\u4e00-\u9fff]{2,4}|[\u3041-\u3096]{2,}/g;
    while ((m = R.exec(t))){ if (/[-\/]/.test(m[0]) && (m[0].length > 13 || !m[0].split(/[-\/]/).some(function(q){ return q.replace(/[^A-Za-z0-9]/g, "").length < 4; }))) continue; f.appendChild(document.createTextNode(t.slice(at, m.index))); (/^[\u3041-\u3096]/.test(m[0]) ? kana(m[0]) : [m[0]]).forEach(function(q){ if (q.length < 2 || q.length > 8){ f.appendChild(document.createTextNode(q)); return; } var s = document.createElement("span"); s.className = "fw"; s.textContent = q; f.appendChild(s); }); at = m.index + m[0].length; } if (at){ f.appendChild(document.createTextNode(t.slice(at))); el.replaceChild(f, n); } }); }
  function mute(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
  function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !mute()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
  function Z(t, d, v, f){ if (root.ArcadeFX && !mute()) root.ArcadeFX.noise(t, d, v, f); }
  var song = {
    croak: function(){ [0, .15].forEach(function(t, i){ T(150 + i * 40, t, .1, "sawtooth", .07, 95 + i * 60); T(300 + i * 80, t, .1, "triangle", .2, 190 + i * 110); Z(t, .07, .08, 900); }); },
    blub: function(){ T(320, 0, .28, "sine", .34, 85); [420, 560, 480, 700].forEach(function(f, i){ T(f, .2 + i * .09, .07, "sine", .13, f * 1.6); }); Z(0, .25, .24, 1500); },
    land: function(){ T(230, 0, .1, "triangle", .34, 150); Z(0, .08, .2, 1700); T(900, .05, .06, "sine", .06, 1300); },
    dip: function(){ [500, 380, 300].forEach(function(f, i){ T(f, i * .06, .08, "sine", .13, f * .6); }); Z(0, .16, .12, 1300); },
    up: function(){ [320, 440, 600].forEach(function(f, i){ T(f, i * .05, .07, "sine", .12, f * 1.5); }); }
  };
  function tw(d, fn, end){ if (S.rm || !(d > 0)){ if (fn) fn(1); if (end) end(); return; } TW.push({t: S.t, d: d, fn: fn, end: end}); }
  function run(){ TW.slice().forEach(function(q){ if (TW.indexOf(q) < 0) return; var k = clamp((S.t - q.t) / q.d, 0, 1); if (q.fn) q.fn(k); if (k >= 1){ TW.splice(TW.indexOf(q), 1); if (q.end) q.end(); } }); }
  function soft(k){ return k < .5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2; }
  function mix(a, b, k){ return a + (b - a) * k; }
  function fits(it, b){ return it.b === b || (it.also || []).indexOf(b) > -1; }
  function ring(x, y, r, n){ if (!S.rm) for (var i = 0; i < (n || 2); i++) rings.push({x: x, y: y, r: r || 14, t: S.t + i * .16}); }
  function covers(L){ var w = S.g.canvas.closest(".adv"), b = w.querySelector(".adv-bub"), c = b.cloneNode(true), m = 0; c.removeAttribute("aria-live"); c.className = "adv-bub"; c.style.cssText = "position:absolute;left:0;right:0;bottom:0;visibility:hidden"; w.querySelector(".adv-wrap").appendChild(c); L.forEach(function(h){ c.querySelector("p").innerHTML = h; m = Math.max(m, c.offsetHeight); }); c.remove(); return Math.max(0, m - w.querySelector(".adv-say").offsetHeight) / S.z + 10; }   /* 10: the board with his name, and a little air */

  /* ---------- the questions ----------
     a card = {sign: the text on the boat, opts: [{t, ok, it}], it: the item or pair}. turn = the pads show the things and the sign shows the group (match: the other side of the pairs) */
  function deal(x, turn, n){ var L = [], m = x.type === "match";
    if (m){ var a = turn ? 1 : 0, b = 1 - a; x.pairs.forEach(function(p){ L.push({it: p, sign: p[a], pool: x.pairs.filter(function(q){ return q !== p && q[b] !== p[b] && q[a] !== p[a]; }).map(function(q){ return {t: q[b], it: q}; }), right: {t: p[b], ok: true, it: p}}); }); }
    else x.items.forEach(function(it){ L.push(turn ? {it: it, sign: x.buckets[it.b], pool: x.items.filter(function(q){ return !fits(q, it.b); }).map(function(q){ return {t: q.t, it: q}; }), right: {t: it.t, ok: true, it: it}}
      : {it: it, sign: it.t, pool: x.buckets.map(function(b, i){ return {t: b, b: i}; }).filter(function(o){ return !fits(it, o.b); }), right: {t: x.buckets[it.b], ok: true, b: it.b}}); });
    L.forEach(function(c){ c.n = n; c.all = [c.right].concat(c.pool); }); return L; }
  function choose(c){ c.opts = H.shuffle([c.right].concat(H.shuffle(c.pool).slice(0, c.n - 1))); return c; }
  /* what the explanation is about, in one line: the pair, or the thing and its group */
  function about(c){ return ex.type === "match" ? "<b>" + md(c.it[0]) + (/[→∴]/.test(c.it[0] + c.it[1]) ? " = " : " → ") + md(c.it[1]) + "</b>" : "<b>" + md(c.it.t) + " → " + md(ex.buckets[c.it.b]) + "</b>"; }
  function why(c){ return ex.type === "match" ? c.it[2] || "" : c.it.why || ""; }
  function yay(c, lvl){ var w = md(why(c)); return (lvl > 1 ? "" : about(c) + "<br>") + (w || (lvl > 1 ? about(c) : "")) + (lvl ? "" : '<span class="fq">' + md(ex.q) + "</span>"); }
  function ask(){ var n = queue.length + 1, t = B.round === 1 && rev && ex.type === "sort" ? "Which pad belongs in this group?" : B.round === 2 ? "“I think it’s this one, but I could be wrong!”" : !hops && B.round === 0 ? "Hop on the pad that fits my sign." : "Which pad fits my sign?"; return "<b>" + md(ex.q) + "</b><br>" + t + (hops || solved.length ? " " + (n === 1 ? "Last hop!" : n + " hops to go.") : ""); }

  /* ---------- the plan of the picture, from the top: Dewey, the sign on his boat, the pads, the chick on its pad ---------- */
  var TRY = [[0, 0, 17], [0, 1, 17], [1, 0, 17], [1, 1, 17], [0, 2, 12], [1, 2, 12]];   /* small letters, how much the text says after a hop, height of the hull */
  function plan(C, n){ var W = S.W, z = S.z, best = null, t, gap = B.round === 2 ? 15 : 7;
    for (t = 0; t < TRY.length; t++){ S.small(!!TRY[t][0]); var a = S.lab("", "fsign"), b = S.lab("", "fpad", function(){}), o = {t: t, lvl: TRY[t][1], hh: TRY[t][2], n: n, gap: gap, sg: 0}, sideW = Math.floor((W - 4 - (n - 1) * 4) / n), wide = Math.min(W - 14, 190), ok = true, sh = 0, sw = 0, st = 0;
      C.forEach(function(c){ a.el.innerHTML = word(c.sign); a.fit(W - 24); o.sg = Math.max(o.sg, a.ah()); });
      C.forEach(function(c){ var L = c.all, hs = []; L.forEach(function(q){ b.el.innerHTML = word(q.t); b.fit(sideW); sh = Math.max(sh, b.ah()); sw = Math.max(sw, b.aw()); if (b.el.scrollWidth > b.el.offsetWidth + 1 || broken(b.el)) ok = false; b.fit(wide); hs.push(b.ah()); }); hs.sort(function(p, q){ return q - p; }); st = Math.max(st, hs.slice(0, n).reduce(function(p, q){ return p + q; }, 0)); });
      a.off(); b.off(); o.sideW = sideW; o.wide = wide; var base = 20 + o.sg + o.hh + 6 + 38, fl = S.H - covers([ask()].concat(cards.length ? C.map(function(c){ return yay(c, o.lvl); }) : [])), side = base + gap + sh + 4, stack = base + st + n * gap + 4;
      o.fl = fl; o.sh = sh; o.sw = sw; o.st = st; o.side = ok && (side <= fl && (sh < sideW * .6 || stack > fl) || side < stack && stack > fl); o.need = o.side ? side : stack; o.over = Math.round(o.need - fl); if (o.side && n > 2 && sh > sideW) o.over = Math.max(o.over, 1);   /* three narrow towers: better two pads */ if (!best || o.over < best.over) best = o; if (o.over <= 0){ best = o; break; } }
    S.small(!!TRY[best.t][0]); return best; }
  /* a long word that had to be cut into two lines */
  function broken(el){ if ([].some.call(el.querySelectorAll(".fw"), function(q){ return q.offsetWidth > el.clientWidth - 18; })) return true; var w = el.style.whiteSpace; if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(el.textContent)) return false; var s = document.createElement("span"), m = 0, max = el.clientWidth - 22; s.style.cssText = "display:inline-block;white-space:nowrap;position:absolute;visibility:hidden"; el.appendChild(s); el.textContent.split(/[\s\-\/]+/).forEach(function(q){ if (q.length > 7){ s.textContent = q; m = Math.max(m, s.offsetWidth); } }); s.remove(); el.style.whiteSpace = w; return m > max; }

  function lay(){ var W = S.W, turn = V.W !== W || V.H !== S.H; V.W = W; V.H = S.H; shoreAt(); if (turn){ deco = []; bank.y = shore > .5 ? null : bank.y; if (bank.y == null) shoreAt(); }
    if (ex && cards.length && B.phase !== "hello"){ plot(plan(cards, count)); if (cur){ if (sign && shore < .5) sign.html(word(cur.sign)); shape(); } }
    if (shore > .5 && !floating){ if (!sign) sign = S.lab("<span class='fw'>Pond library</span>", "fsign"); board(); boat.x = V.bx; boat.y = V.by; boat.w = V.bw; me.x = V.jx; me.y = V.jy; dew.on = "own"; perch = null; }
    else if (!floating) atPlay(); if (deco.length === 0) flora(true); }
  /* where things are at the jetty */
  function shoreAt(){ var W = S.W, fl = S.floor() - 9; V.bank = Math.round(clamp(fl * .4, 50, 112)); V.jx = Math.round(W * (W < 180 ? .34 : .4)); V.jl = Math.round(clamp((fl - V.bank) * .34, 20, 48)); V.jy = V.bank + V.jl - 1; V.bw = Math.round(clamp(W * .4, 76, 78)); V.bx = Math.round(W - V.bw / 2 - 6); V.by = V.bank + Math.round(clamp((fl - V.bank) * .3, 24, 44)); V.ox = Math.round(W * .7); V.oy = Math.round(mix(V.by, fl, .66)); V.ow = 34; if (bank.y == null) bank.y = shore > .5 ? V.bank : -40; }
  function plot(o){ V.p = o; V.over = o.over; both = o.lvl === 0; var free = Math.max(0, o.fl - o.need), W = S.W; V.cy = Math.round(o.fl - 8); V.grow = Math.min(12, free / (o.side ? 2 : 4)); free -= V.grow * (o.side ? 1 : o.n); V.air = Math.min(12, free * .12); free -= o.side ? V.air : V.air * o.n; V.top = Math.round(Math.min(74, Math.max(0, free) * .55)); V.wl = Math.round(20 + V.top + o.sg + o.hh); V.far = V.top > 20 ? V.top + 1 : -40;
    V.a0 = V.wl + 6; V.a1 = V.cy - 24; }
  /* the pads of this question: how big, and where */
  function shape(){ var o = V.p, W = S.W, n = cur.opts.length; pads.forEach(function(p, i){ if (!p.o) return; p.l.el.style.maxWidth = ""; p.l.fit(o.side ? o.sideW : o.wide); if (o.side){ p.w = Math.min(o.sideW, Math.max(o.sw + 4, 66)); p.h = Math.max(24, Math.ceil(o.sh)) + Math.round(V.grow); p.full = p.l.ah() > 28; } else { p.w = clamp(Math.ceil(p.l.aw()) + 8, 92, W - 8); p.h = Math.ceil(p.l.ah()) + Math.round(V.grow * .7); } }); spots(); }
  function spots(){ var o = V.p, W = S.W, L = pads.filter(function(p){ return p.o; }).sort(function(a, b){ return a.s - b.s; }), n = L.length, sum = 0, y, sp, m = 0;
    if (o.side){ sp = Math.min((W - 2) / n, L[0].w + 14); m = V.a1 - V.a0 - o.gap - L[0].h; L.forEach(function(p, i){ p.tx = Math.round(W / 2 + (i - (n - 1) / 2) * sp); var st = clamp(m * .16, 0, 10); p.ty = Math.round(V.a0 + o.gap + L[0].h / 2 + m * .52 + (n === 3 ? (i === 1 ? -st : st * .6) : i ? st * .6 : -st * .6)); }); V.sway = clamp((W - n * L[0].w - (n - 1) * 5) / (n * 2), 0, 5); }
    else { L.forEach(function(p){ sum += p.h; }); m = Math.max(o.gap, Math.min(26, (V.a1 - V.a0 - sum) / n)); y = V.a0 + Math.max(0, (V.a1 - V.a0 - sum - m * n) * .5) + m; L.forEach(function(p, i){ var r = (W - p.w - 8) / 2; p.tx = Math.round(W / 2 + clamp(i % 2 ? 16 : -16, -r, r)); p.ty = Math.round(y + p.h / 2); y += p.h + m; }); V.sway = 2; }
    L.forEach(function(p){ p.x = p.tx; p.y = p.ty; }); var F = document.activeElement, E = L.map(function(p){ return p.l.el; }), f = E.indexOf(F); if (f < 0) E.forEach(function(e){ e.parentNode.appendChild(e); }); else { E.slice(0, f).forEach(function(e){ F.parentNode.insertBefore(e, F); }); E.slice(f + 1).forEach(function(e){ F.parentNode.appendChild(e); }); } }
  function atPlay(){ if (!floating) bank.y = V.far; boat.x = S.W / 2; boat.y = V.wl; perch = perch || {}; perch.x = Math.round(S.W / 2); perch.y = V.cy; perch.w = 40; perch.h = 15; perch.s = 1; me.x = perch.x; me.y = perch.y + 3; board(); }
  function board(){ if (!sign) return; sign.fit(shore > .5 ? V.bw - 6 : S.W - 24); boat.sw = sign.aw(); boat.sh = sign.ah(); boat.tw = shore > .5 ? V.bw : clamp(boat.sw + 26, 112, S.W - 6); }

  /* ---------- flowers and little pads at both sides of the chick ---------- */
  function flora(now){ var W = S.W, y, i; if (shore > .5){ y = V.by; deco = [[.13, .5, 2], [.34, .84, 0], [.9, .86, 1]].map(function(q){ return {x: q[0] * W, y: Math.round(mix(y, S.floor() - 9, q[1])), k: q[2], f: q[1]}; }); return; }
    if (V.cy == null) return; [-1, 1].forEach(function(d){ var k = Math.floor(Math.random() * 3), q = {x: 0, y: V.cy - 3 + Math.round(Math.random() * 6), k: k, tx: W / 2 + d * (W * .3 + Math.random() * W * .1)}, x0 = W / 2 + d * (W / 2 + 16); q.x = now || S.rm ? q.tx : x0; if (q.x !== q.tx) tw(.7, function(e){ q.x = mix(x0, q.tx, 1 - Math.pow(1 - e, 2)); }); deco.push(q); }); }

  /* ---------- a round ---------- */
  G.start = function(x, round, again){ var L, W, i, best = null, away = shore > .5; ex = x; TW = []; rings = []; say = null; sign = null; pads = []; solved = []; hops = 0; cur = null; dive = null; me.sad = me.joy = me.drip = -9; dew.oh = -9; paused = false; cards = []; floating = false; queue = [];
    if (S.rm) root.AdvBoss.DEF.frog.lines.next[0] = "“Your feet are still dry! In the next round, I’ll ask my questions the other way around.”";
    /* the ways to ask, the best one first: turned around or not, three pads or two */
    var m = x.type === "match", nat = m && avg(1) > avg(0), O = round === 0 ? [[nat, 2], [!nat, 2]] : round === 1 ? [[!nat, 3], [!nat, 2], [nat, 3], [nat, 2]] : [[nat, 3], [nat, 2], [!nat, 3], [!nat, 2]]; if (!m && round !== 1) O = O.filter(function(q){ return !q[0]; });
    function avg(k){ return x.pairs.reduce(function(a, p){ return a + H.len(p[k]); }, 0); }
    for (i = 0; i < O.length; i++){ rev = O[i][0]; cards = deal(x, O[i][0], O[i][1]); if (!cards.every(function(c){ return c.pool.length; })) continue; W = plan(cards, Math.min(O[i][1], 1 + Math.max.apply(null, cards.map(function(c){ return c.pool.length; })))); if (!best || W.over < best.p.over){ best = {p: W, rev: rev, cards: cards}; } if (W.over <= 0) break; }
    rev = best.rev; cards = best.cards; count = best.p.n; cards.forEach(function(c){ c.n = count; }); plot(plan(cards, count));
    L = H.shuffle(cards); if (!m) L = H.some(cards.map(function(c){ return {b: c.it.b, c: c}; }), 5).map(function(q){ return q.c; }); queue = L.slice(0, 5);
    /* his tips in the last round: right about half of the time, and both kinds come */
    tip = round === 2; if (tip){ i = Math.random() < .5 ? 0 : 1; var tips = H.shuffle(queue.map(function(c, k){ return k % 2 === i; })); if (tips[0] === tips[1] && tips[1] === tips[2] && tips.length > 3){ var q = tips.indexOf(!tips[0]); tips[1] = tips[q]; tips[q] = tips[0]; } queue.forEach(function(c, k){ c.tip = tips[k]; }); }
    sign = S.lab("", "fsign flat"); sign.el.setAttribute("aria-live", "off"); for (i = 0; i < count; i++) pads.push({i: i, s: i, sink: 1, o: null, x: 0, y: 0, w: 60, h: 24, l: null}); pads.forEach(function(p){ p.l = S.lab("", "fpad gone", function(){ tap(p); }); });
    S.busy = true; S.ask(askFirst()); if (away) cast(); else { shore = 0; dew.on = "boat"; cards.length && atPlay(); tw(.25, null, card); } };
  function askFirst(){ var c = queue.shift(), t = ask(); queue.unshift(c); return t; }
  /* the chick hops onto a pad, and it floats out over the pond while the bank goes away */
  function cast(){ var y0 = me.y, x0 = me.x, px = V.jx, py = V.jy + 17, bx = boat.x, by = boat.y, b0 = bank.y; floating = true; V.jet = 1; shore = 0; perch = {x: px, y: py, w: 40, h: 15, s: 1, up: 0}; deco.forEach(function(q){ q.go = true; }); snd.hop(); boat.sh = 14; boat.tw = 112;
    if (dew.on === "own") dew.pad = {x: V.ox, y: V.oy}; leap("boat", .5);
    tw(.3, function(k){ perch.up = k; me.x = mix(x0, px, k); me.y = mix(y0, py + 3, k) - Math.sin(k * PI) * 13; me.fly = k < 1; }, function(){ song.land(); ring(px, py, 22); tw(.6, function(k){ var e = soft(k); perch.x = mix(px, S.W / 2, e); perch.y = mix(py, V.cy, e); me.x = perch.x; me.y = perch.y + 3; bank.y = mix(b0, V.far, e); V.jet = 1 - e; }, function(){ floating = false; V.jet = 0; deco = []; atPlay(); flora(); }); });
    tw(.15, null, function(){ tw(.7, function(k){ var e = soft(k); boat.x = mix(bx, S.W / 2, e); boat.y = mix(by, V.wl, e); }); }); tw(.72, null, card); }

  /* the next question: the sign turns, and its pads come up out of the water */
  function card(){ if (!queue.length) return; cur = choose(queue.shift()); S.q = ask(); if (!S.told && !hops && !solved.length) S.ask(S.q); sign.cls("fsign flat"); tw(.1, null, function(){ sign.html(word(cur.sign)); board(); void sign.el.offsetWidth; sign.cls("fsign"); });
    pads.forEach(function(p, i){ p.o = cur.opts[i] || null; p.s = i; p.hi = false; if (p.o){ p.l.html(word(p.o.t)); p.l.cls("fpad gone"); p.l.el.disabled = false; } else { p.l.el.disabled = true; } }); shape(); S.after(.06, song.up);
    pads.forEach(function(p, i){ if (!p.o) return; p.sink = 1; tw(.06 + i * .07, null, function(){ ring(p.x, p.y, p.w * .5, 1); tw(.32, function(k){ p.sink = 1 - k; }, function(){ p.l.cls("fpad"); }); }); });
    tw(.06 + (pads.length - 1) * .07 + .34, null, function(){ if (tip) hint(); S.busy = false; ready = S.t; dive = B.round === 1 && !S.rm ? {t: S.t + 2.2, n: 2} : null; }); }
  /* round 3: he hops onto a pad. cur.tip = is it the right one? */
  function hint(){ var L = pads.filter(function(p){ return p.o && !!p.o.ok === !!cur.tip; }), p = L[Math.floor(Math.random() * L.length)] || pads[0]; var h = taps; dew.p = p; leap("pad", .36, function(){ ring(p.x, p.y - p.h / 2, 12, 1); song.croak(); if (h === taps) talk(["This one!", "Trust me!", "Hop here!"][Math.floor(Math.random() * 3)]); }); }
  /* round 2: hide-and-seek. All pads go under and come up in other places. A tap waits until they are back */
  function seek(){ var L = pads.filter(function(p){ return p.o; }), o = L.map(function(p){ return p.s; }), k = 1 + Math.floor(Math.random() * (L.length - 1)); S.busy = true; song.dip(); dew.joy = S.t; L.forEach(function(p){ p.l.cls("fpad gone"); ring(p.x, p.y, p.w * .5, 1); }); tw(.26, function(e){ L.forEach(function(p){ p.sink = e; }); }, function(){ L.forEach(function(p){ p.s = (p.s + k) % L.length; }); spots(); song.up(); L.forEach(function(p){ ring(p.x, p.y, p.w * .5, 1); }); tw(.28, function(e){ L.forEach(function(p){ p.sink = 1 - e; }); }, function(){ L.forEach(function(p){ p.l.cls("fpad"); }); tw(.12, null, function(){ if (!paused) S.busy = false; }); }); }); }

  /* Dewey's places: his own pad at the jetty, the top of the sign, a pad */
  function seat(){ return dew.on === "boat" ? [boat.x + Math.max(0, Math.min(boat.sw / 2 - 12, 34)), boat.y - V.hh() - 1 - boat.sh - 3] : dew.on === "pad" && dew.p ? [dew.p.x + (dew.p.i % 2 ? 1 : -1) * Math.round(Math.min(dew.p.w * .26, 34)), dew.p.y - Math.round(dew.p.h / 2) + 5 + dew.p.sink * 6] : [V.ox, V.oy + 2 + (V.bob || 0)]; }
  V.hh = function(){ return V.p && shore < .5 ? V.p.hh : 17; };
  function leap(to, d, end){ var x0 = dew.x, y0 = dew.y; var id = dew.id = (dew.id || 0) + 1; dew.on = to; dew.fly = 0; dew.d = seat()[0] < x0 ? -1 : 1; T(260, 0, .12, "triangle", .14, 520); tw(d || .4, function(k){ if (id !== dew.id) return; var s = seat(); dew.fly = k; dew.x = mix(x0, s[0], k); dew.y = mix(y0, s[1], k) - Math.sin(k * PI) * 16; }, function(){ if (id !== dew.id) return; dew.fly = null; if (end) end(); }); }
  function talk(t, s){ if (say) say.l.off(); if (V.over > 8) return; var l = S.lab(t, "fsay"); l.el.setAttribute("data-free", ""); l.el.setAttribute("aria-hidden", "true"); say = {l: l, t: S.t + (s || 99)}; placeTalk(); }
  function placeTalk(){ if (!say) return; if (S.t > say.t){ say.l.off(); say = null; return; } var w = say.l.aw() / 2, h = say.l.ah() / 2, right = dew.on === "pad" && dew.p ? !(dew.p.i % 2) : dew.x + 10 + 2 * w < S.W - 2; if (right ? dew.x + 11 + 2 * w > S.W : dew.x - 11 - 2 * w < 0){ if (dew.on === "pad" && dew.y - 19 - 2 * h > V.wl + 2){ say.l.at(clamp(dew.x, w + 2, S.W - w - 2), dew.y - 18 - h); return; } right = !right; } say.l.at(clamp(right ? dew.x + 10 + w : dew.x - 10 - w, w + 2, S.W - w - 2), Math.max(h + 2, dew.y - 7 - h * .4)); }

  /* ---------- a hop ---------- */
  function tap(p){ if (!cur || !p.o || S.busy || B.phase !== "play") return; S.busy = true; taps++; dive = null; var x0 = me.x, y0 = me.y, q = p.o; pads.forEach(function(o){ if (o.o) o.l.cls("fpad faint"); }); snd.hop(); ring(perch.x, perch.y, 22, 1); if (dew.on === "pad" && dew.p === p) leap("boat", .4); else if (dew.on === "pad") dew.stay = true; if (say){ say.l.off(); say = null; }
    tw(.38, function(k){ var u = Math.sin(k * PI); me.x = mix(x0, p.x, k); me.y = mix(y0, p.y + 5, k) - u * 20; me.fly = k < 1; if (k > .6) p.l.cls("fpad gone"); }, function(){ me.fly = false; p.l.cls("fpad gone"); if (q.ok) right(p); else wrong(p); }); }
  function right(p){ var c = cur, last = !queue.length, d, y0 = p.y, x0 = p.x, w0 = p.w, h0 = p.h, old = perch, oy, ox, b0 = bank.y, D = deco.slice(), Y = D.map(function(q){ return q.y; }), f0 = flow;
    song.land(); snd.good(hops); hops++; solved.push(c); ring(p.x, p.y, p.w * .55); S.burst(p.x, p.y - 6, ["#ffd65c", "#fffcf0", "#a9dd88"], 10); me.joy = S.t; B.face("happy", .9); dew.joy = S.t; p.dip = S.t;
    if (tip && B.round === 2) react(c.tip ? "See?" : "Oh! Really?");
    pads.forEach(function(o){ if (o.o && o !== p){ o.l.cls("fpad gone"); var s0 = o.sink; tw(.25, function(k){ o.sink = mix(s0, 1, k); }); } });
    S.q = ""; cur = null; if (last){ finish(p, c); return; }
    cur = queue[0]; var nx = queue.shift(); S.q = ask(); queue.unshift(nx); cur = null; S.say(yay(c, V.p.lvl), "yay");
    tw(.16, null, function(){ perch = {x: x0, y: y0, w: w0, h: h0, s: 1}; p.sink = 1; p.o = null; oy = old.y; ox = old.x; d = V.cy - y0; floating = true; tw(.5, function(k){ var e = soft(k); perch.x = mix(x0, S.W / 2, e); perch.y = mix(y0, V.cy, e); perch.w = mix(w0, 40, e); perch.h = mix(h0, 15, e); me.x = perch.x; me.y = perch.y + mix(5, 3, e); old.y = oy + d * e * .9; V.old = k < 1 ? old : null; flow = f0 + d * e; D.forEach(function(q, i){ q.y = Y[i] + d * e; }); if (V.far > 0) bank.y = mix(b0, V.far, e); }, function(){ floating = false; deco = deco.filter(function(q){ return D.indexOf(q) < 0; }); atPlay(); }); tw(.12, null, flora); if (dew.on !== "boat") leap("boat", .4); tw(.26, null, card); }); }
  function react(t){ tw(.42, null, function(){ if (B.phase === "play") talk(t, 1.1); }); }
  /* the last pad carries the chick to the jetty */
  function finish(p, c){ perch = {x: p.x, y: p.y, w: p.w, h: p.h, s: 1}; p.sink = 1; p.o = null; S.say(yay(c, 1), "yay"); sign.cls("fsign flat"); floating = true; if (say){ say.l.off(); say = null; }
    var x0 = perch.x, y0 = perch.y, w0 = perch.w, h0 = perch.h, b0 = Math.max(bank.y, -40), bx = boat.x, by = boat.y, f0 = flow, D = deco.slice(), Y = D.map(function(q){ return q.y; }); V.old = null; bank.y = b0; shoreAt(); dew.on = dew.on === "own" ? "boat" : dew.on;
    tw(.2, null, function(){ sign.off(); sign = S.lab("<span class='fw'>Pond library</span>", "fsign flat"); shore = 1; board(); void sign.el.offsetWidth; sign.cls("fsign"); });
    tw(.7, function(k){ var e = soft(k); V.jet = e; bank.y = mix(b0, V.bank, e); boat.x = mix(bx, V.bx, e); boat.y = mix(by, V.by, e); perch.x = mix(x0, V.jx, e); perch.y = mix(y0, V.jy + 17, e); perch.w = mix(w0, 40, e); perch.h = mix(h0, 15, e); me.x = perch.x; me.y = perch.y + 3; flow = f0 + 60 * e; D.forEach(function(q, i){ q.y = Y[i] + 140 * e; }); }, function(){ deco = []; flora(true); leap("own", .4); var mx = me.x, my = me.y; snd.hop(); tw(.32, function(k){ me.x = mix(mx, V.jx, k); me.y = mix(my, V.jy, k) - Math.sin(k * PI) * 14; me.fly = k < 1; perch.up = 1 - k; }, function(){ perch = null; floating = false; me.fly = false; me.joy = S.t + 9; dew.joy = S.t; song.land(); S.burst(V.jx, V.jy - 10, ["#ffd65c", "#fffcf0", "#f6968c"], 14); song.croak(); B.clear(yay(c, 1)); }); }); }
  /* blub: wet feet, and back to the dry pad */
  function wrong(p){ var c = cur, q = p.o, m = ex.type === "match", t; song.blub(); ring(p.x, p.y, p.w * .55, 3); S.burst(p.x, p.y, ["#dff6f4", "#9adcd6", "#ffffff"], 16); me.sad = S.t + 99; me.drip = S.t; B.face("oops", 1.4); dew.oh = S.t; var s0 = p.sink; tw(.24, function(k){ p.sink = mix(s0, 1, k); me.y = p.y + 5 + 4 * k; me.wet = 4 * k; });
    var bare = function(s){ return String(s).replace(/\*\*/g, ""); }, name = md(bare(q.t)), r = md(bare(c.right.t));
    if (rev && !m) t = "Blub! <b>" + name + "</b> → <b>" + md(ex.buckets[q.it.b]) + "</b><br>" + md(q.it.why || "") + "<br>The golden pad was the right one.";
    else t = "Blub! <b>" + name + "</b> doesn’t fit here.<br>The right pad: <b>" + r + "</b>" + (/[.!?。…]$/.test(bare(c.right.t)) ? "" : ".") + "<br>" + md(why(c));
    /* after the last egg the referee shows this text: which hop was wrong, and why */
    function bold(s){ s = bare(s); return /\*/.test(s) ? s : "**" + s + "**"; }
    var raw = rev && !m ? "Blub! " + bold(q.t) + " → " + bold(ex.buckets[q.it.b]) + "\n" + (q.it.why || "") : "Blub! Not " + bold(q.t) + " but " + bold(c.right.t) + ".\n" + why(c);
    var more = B.miss(raw, ""), t1 = S.t + .66; pads.forEach(function(o){ if (!o.o || o === p) return; o.l.cls("fpad" + (o.o.ok ? "" : " faint")); o.hi = !!o.o.ok; });
    tw(.27, null, function(){ var x0 = me.x, y0 = me.y; tw(.36, function(k){ me.wet = 0; me.fly = k < 1; me.x = mix(x0, perch.x, k); me.y = mix(y0, perch.y + 3, k) - Math.sin(k * PI) * 18; }, function(){ me.fly = false; song.land(); ring(perch.x, perch.y, 22, 1); }); });
    if (!more){ knit(S.g.canvas.closest(".adv").querySelector(".adv-bub p")); cur = null; p.o = null; V.bare = false; show(); return; }
    paused = true; V.bare = false; S.say(t, "oops", "frog", "Go on", goOn); show();
    /* the text covers the golden pad: it moves up under the boat, or, without room for that, the text names it */
    function show(){ var g = pads.filter(function(o){ return o.hi; })[0], fl = S.floor() - 9, y0, x0, y1; if (!g || g.ty + g.h / 2 <= fl) return; y1 = Math.round(V.a0 + g.h / 2); var fit = y1 + g.h / 2 + 26 <= fl; if (more && !fit && rev && !m) S.say(t.replace("The golden pad was the right one.", "The right pad: <b>" + r + "</b>"), "oops", "frog", "Go on", goOn); V.bare = true;
      pads.forEach(function(o){ if (!o.o || o === p || fit && o === g) return; var k0 = o.sink; o.l.cls("fpad gone"); tw(.25, function(k){ o.sink = mix(k0, 1, k); }); }); if (fit){ x0 = g.tx; y0 = g.ty; tw(.4, function(k){ g.tx = mix(x0, S.W / 2, soft(k)); g.ty = mix(y0, y1, soft(k)); }); } }
    function goOn(){ var el = S.g.canvas.closest(".adv"); if (el) el.focus({preventScroll: true}); S.say(S.q); tw(Math.max(0, t1 - S.t), null, function(){ paused = false; me.sad = S.t + .3; again(c); }); } }
  /* the missed question comes back, but not at once: another one has to come first */
  function again(c){ if (!queue.length && solved.length) queue.push(H.shuffle(solved)[0]); queue.splice(1 + Math.floor(Math.random() * queue.length), 0, c); if (tip) c.tip = Math.random() < .5; var L = pads.filter(function(p){ return p.o; }); cur = null; if (dew.on !== "boat") leap("boat", .36); L.forEach(function(p){ p.l.cls("fpad gone"); }); var py = perch.y; tw(.22, function(k){ perch.y = mix(py, V.cy, k); me.y = perch.y + 3; L.forEach(function(p){ p.sink = Math.max(p.sink, k); p.hi = false; }); }, function(){ card(); S.ask(S.q); }); }

  G.lay = lay; G.V = V;
  function live(){ return B.phase === "play" && !S.busy && !S.titled && !S.over && cur; }
  G.next = function(){ if (!live()) return null; var p = pads.filter(function(p){ return p.o && p.o.ok; })[0]; return p ? p.l.el : null; };
  G.wrong = function(){ if (!live()) return null; var p = pads.filter(function(p){ return p.o && !p.o.ok; })[0]; return p ? p.l.el : null; };
  H.stagetap(S, function(x, y){ if (S.titled) return; if (Math.abs(x - dew.x) < 12 && y > dew.y - 18 && y < dew.y + 4){ dew.joy = S.t; song.croak(); return; } if (!live()) return; S.again(); var p = pads.filter(function(p){ return p.o && Math.abs(x - p.x) < p.w / 2 && Math.abs(y - p.y) < p.h / 2; })[0]; if (p) tap(p); });

  /* ---------- the clock of the picture ---------- */
  /* a long explanation: the chick's pad comes up a little, so that the name board does not cover it */
  function lift(dt){ if (!perch || floating || shore > .5 || me.fly || me.wet) return; var up = paused || B.phase === "lost" ? clamp(V.cy + 9 - S.floor() + 9, 0, V.bare ? Math.max(34, V.cy - V.wl - 28) : 34) : 0, y0 = perch.y; if (!up && Math.abs(perch.y - V.cy) < .5 || S.busy && !up) return; perch.y += (V.cy - up - perch.y) * (S.rm ? 1 : Math.min(1, dt * 9)); me.y += perch.y - y0; }
  G.step = function(dt){ lift(dt); H.amb(S, dt, Math.random() < .5 ? "drip" : "water", 5); run(); if (!S.rm && !floating) flow += dt * 1.5; boat.w += ((boat.tw || boat.w) - boat.w) * (S.rm ? 1 : Math.min(1, dt * 9));
    if (shore > .5 && !floating){ shoreAt(); var k = S.rm ? 1 : Math.min(1, dt * 7); bank.y += (V.bank - bank.y) * k; boat.y += (V.by - boat.y) * k; boat.x = V.bx; me.x = V.jx; me.y += (V.jy - me.y) * k; deco.forEach(function(q){ if (q.f) q.y = mix(V.by, S.floor() - 9, q.f); }); }
    if (dive && live()){ if (S.t > dive.t){ dive.n--; dive.t = S.t + 8; if (!dive.n) dive = null; seek(); } }
    rings = rings.filter(function(r){ return S.t - r.t < .8; }); if (dew.fly == null){ var s = seat(); dew.x = s[0]; dew.y = s[1]; } placeTalk(); };

  /* ---------- the scene ---------- */
  function water(){ var W = S.W, h = 160, x, y, i; A.box(0, 0, W, h, "#4aa0a8"); for (y = 0; y < h; y += 4) for (x = 0; x < W; x += 4){ var v = Math.sin(y / h * PI * 8 + Math.sin(x * .05) * 1.4) + (A.hash(x, y) - .5) * 1.1; if (v > .75) A.box(x, y, 4, 4, "#50a8ae"); else if (v < -.75) A.box(x, y, 4, 4, "#4499a2"); }
    for (i = 0; i < W * h / 520; i++){ x = A.hash(i, 61) * W; y = A.hash(i, 62) * h; A.box(x, y, 3 + i % 4, 1, i % 3 ? "#66bcbd" : "#3d8f99"); } }
  function fir(x, y, s){ var j, w, n; A.ob(x - 1, y - 5, 3, 5, "#7a4a2e"); for (n = 0; n < 3; n++) for (j = 0; j < 10 * s; j++){ w = Math.round((j + 2) * (.55 + n * .17)); var Y = Math.round(y - 5 - 24 * s + n * 7 * s + j); A.box(x - w - 1, Y, w * 2 + 3, 1, K); A.box(x - w, Y, w * 2 + 1, 1, j > 8 * s - 1 ? "#2f6343" : "#3f7a52"); A.box(x - w + 1, Y, Math.max(1, w >> 1), 1, "#5a9a66"); } A.box(x, Math.round(y - 6 - 24 * s), 1, 1, K); }
  var BH = 136;
  function woods(){ var W = S.W, i, x, y, E = BH - 14, D = ["#2f6343", "#3f7a52", "#4f8f5e", "#68a874"]; A.box(0, 0, W, BH, "#356b49"); for (i = 0; i < W / 9; i++){ A.disc(i * 9 + 3, 30 + (i * 5) % 7, 8, 9, i % 2 ? "#3f7a52" : "#397450"); } for (y = 44; y < E; y += 20) for (x = 0; x < W; x += 20) H.CP.grass(x, y, x + 7); A.box(0, 40, W, 6, "#2f6343");
    H.CP.use(A.g()); for (x = V.jx - 9, y = 46; y < E; y += 4) for (i = 0; i < 18; i += 4) A.box(x + i + (A.hash(y, 3) * 3 | 0) - 1, y, 4, 4, y < 50 ? "#5d7f52" : y < 58 ? "#a3a56c" : A.hash(i, y) < .4 ? "#c8a873" : "#d5b480");
    for (i = 0; i * 21 < W + 20; i++){ x = i * 21 + 2; if (Math.abs(x - V.jx) < 15) continue; i % 3 === 1 ? H.CP.bigTree(x, 62 + i % 2 * 3, D) : fir(x, 60 + (i * 7) % 6, 1.15); }
    H.CP.use(A.g()); for (i = 0; i < W; i += 26) if (Math.abs(i - V.jx) > 24 && Math.abs(i + 8 - V.jx - 24) > 14) i % 4 ? H.CP.tree(i - 6, 66 + i % 9, i) : H.CP.bush(i, 76 + i % 7);
    /* a little box with books for everybody */
    x = V.jx + 24; A.ob(x, 96, 3, 14, "#8c5c3e"); A.ob(x - 7, 82, 17, 14, "#b87a4c"); A.box(x - 5, 84, 13, 10, "#4a2c1e"); for (i = 0; i < 5; i++) A.box(x - 4 + i * 2 + (i > 2 ? 1 : 0), 86 + i % 2, 2, 8 - i % 2, BOOKS[i]); for (i = 0; i < 5; i++){ A.box(x - 10 + i * 2 + 0, 81 - i, 23 - i * 4, 1, i ? "#c0503c" : K); } A.box(x - 2, 76, 7, 1, K);
    shroom(A, V.jx - 23, 113, "#e0503a"); shroom(A, V.jx - 33, 108, "#e0a030"); shroom(A, W - 30, 108, "#e0503a");
    for (i = 0; i < 26; i++){ x = A.hash(i, 8) * W; y = 88 + A.hash(i, 9) * 26; if (Math.abs(x - V.jx) > 13) i % 4 ? A.box(x, y, 1, 2, "#5e9e58") : (A.box(x, y, 2, 2, i % 8 ? "#fffcf0" : "#ffd65c")); }
    /* the edge of the bank */
    for (x = 0; x < W; x += 2){ y = E + Math.round(Math.sin(x * .09) * 2 + Math.sin(x * .23)); A.box(x, y, 2, BH, "#4aa0a8"); A.box(x, y - 1, 2, 1, "#5e9e58"); A.box(x, y, 2, 4, "#a87c54"); A.box(x, y + 3, 2, 2, "#7f5a3c"); A.box(x, y + 5, 2, 1, K); A.box(x, y + 6, 2, 1, "#3d8f99"); A.box(x, y + 7, 2, 1, "#8fd4d0"); }
    /* below the edge it is only water */
    var g = A.g(); for (x = 0; x < W; x += 2){ y = E + Math.round(Math.sin(x * .09) * 2 + Math.sin(x * .23)); g.clearRect(x, y + 8, 2, BH); } }
  /* a dragonfly, seen from above */
  function fly2(i, y0, y1){ var t = S.rm ? i * 3 : S.t * .5 + i * 2.7, x = Math.round(S.W * (.5 + .43 * Math.sin(t * .9 + i))), y = Math.round(mix(y0, y1, .5 + .45 * Math.sin(t * 1.37 + i * 2))), c = i % 2 ? ["#e0503a", "#ff9a7a"] : ["#3f6fc4", "#8fb8f0"], w = S.rm ? 0 : Math.floor(S.t * 14) % 2, d = Math.cos(t * .9 + i) > 0 ? 1 : -1, g = S.g, j;
    g.globalAlpha = .16; A.box(x - 5, y + 9, 11, 1, "#0f3a44"); g.globalAlpha = 1; [-1, 1].forEach(function(v){ [[1, 0], [-2, 1]].forEach(function(q){ for (j = 1; j < 6 - w; j++) A.box(x + d * (q[0] - (j > 3 ? 1 : 0)) - 1, y + v * j, j === 1 ? 2 : 3, 1, j > 4 - w ? "#ffffff" : "#d4f2f6"); }); }); for (j = -6; j < 5; j++) A.box(x + d * j, y - 1, 1, 3, K); A.box(x + d * 5, y - 2, 1, 5, K); A.box(x + d * 4, y - 2, 1, 5, K); for (j = -5; j < 4; j++) A.box(x + d * j, y, 1, 1, j % 2 ? c[1] : c[0]); A.box(x + d * 4, y - 1, 1, 3, c[0]); }
  function hoop(r){ var k = clamp((S.t - r.t) / .8, 0, 1), a = r.r * (.7 + k * .7), i, g = S.g; if (S.t < r.t) return; g.globalAlpha = (1 - k) * .8; for (i = 0; i < 40; i++){ var u = i / 40 * 2 * PI; A.box(r.x + Math.cos(u) * a, r.y + Math.sin(u) * a * .45, 2, 1, "#c8f0ec"); } g.globalAlpha = 1; }
  function leaf(p, s, c){ var g = S.g, k = s || 0, no = (p.i % 2 ? -1 : 1) * (p.w > 100 || p.full ? 2 : 1); if (k >= 1) return;   /* a full pad has its notch at the side, away from the text */ g.globalAlpha = .2 * (1 - k); pad(A, p.x, p.y + 4, p.w, p.h, LEAF, no, true); g.globalAlpha = k ? 1 - k * k : 1; pad(A, p.x, p.y + k * 4, p.w * (1 - k * .12), p.h * (1 - k * .16), k > .3 ? DARK : c || LEAF, no); g.globalAlpha = 1; }

  G.draw = function(g){ var W = S.W, HH = S.H, i, y, bob = V.bob = S.rm ? 0 : Math.round(Math.sin(S.t * 1.5) * .8), w = A.still(S, "fwater", water, W, 160), f = Math.floor(flow) % 160; for (y = f - 160; y < HH; y += 160) g.drawImage(w, 0, y);
    /* light on the water */
    for (i = 0; i < 14; i++){ var u = S.rm ? .5 : .5 + .5 * Math.sin(S.t * 1.1 + i * 1.9); if (u < .45) continue; y = (A.hash(i, 71) * (HH + 20) + flow) % (HH + 20) - 10; g.globalAlpha = (u - .4) * 1.1; A.box(A.hash(i, 72) * W, y, 3 + i % 3, 1, "#c8f0ec"); } g.globalAlpha = 1;
    var by = Math.round(bank.y); if (by > -30){ var X = Math.round(V.jx); var jk = shore > .5 && !floating ? 1 : V.jet || 0; if (by > BH - 14) A.box(0, 0, W, by, "#356b49"); g.drawImage(A.still(S, "fwoods" + V.jx, woods, W, BH), 0, by - (BH - 14)); reeds(A, 5, by + 12, 4, S.rm ? 0 : S.t); if (W > 179 || jk <= .06) reeds(A, jk > .06 ? X + 17 : W - 18, by + 12, jk > .06 ? 3 : 4, S.rm ? 0 : S.t + 2); if (jk > .06) jetty(A, X, by - 5, by + V.jl * jk, 24, true);   /* out on the pond the jetty is too far away to see */ }
    deco.forEach(function(q, i){ var y = Math.round(q.y + (S.rm ? 0 : Math.sin(S.t * 1.2 + i * 2) * .7)); if (y > HH + 12) return; if (q.k === 0){ leaf({x: Math.round(q.x), y: y, w: 20, h: 9, i: i}); flower(A, q.x - 1, y); } else if (q.k === 1){ leaf({x: Math.round(q.x) - 6, y: y - 3, w: 15, h: 7, i: 1}); leaf({x: Math.round(q.x) + 6, y: y + 4, w: 18, h: 8, i: 0}); } else { leaf({x: Math.round(q.x), y: y, w: 23, h: 11, i: i}); } });
    rings.forEach(hoop); fly2(0, by > 0 ? by * .5 : 30, HH * .55); if (HH > 230) fly2(1, HH * .3, HH * .8);
    if (shore > .5 || dew.on === "own" || dew.pad && floating && !shore && boat.y !== V.wl){ if (shore > .5 && !(floating && dew.on !== "own")) leaf({x: V.ox, y: V.oy + bob, w: V.ow, h: 14, i: 0}); }
    /* the boat: its sign is a real text above the picture */
    var hh = V.hh(), Y = Math.round(boat.y) + bob, bw = Math.round(boat.w), sx = Math.round(boat.x); g.globalAlpha = .22; A.disc(sx, Y + 2, Math.round(bw / 2 - 1), 4, "#0f3a44"); g.globalAlpha = 1; [-1, 1].forEach(function(d){ for (var j = 0; j < 3; j++){ var e = S.rm ? 0 : Math.round(Math.sin(S.t * 3 + j * 2 + d) * 1.5); A.box(sx + d * (bw / 2 + 1 + j * 3) + e - 2, Y + j * 2 - 1, 5 - j, 1, "#c8f0ec"); } });
    A.ob(sx - Math.round(Math.min(boat.sw * .3, 40)), Y - hh - 5, 3, 6, "#8c5c3e"); A.ob(sx + Math.round(Math.min(boat.sw * .3, 40)) - 3, Y - hh - 5, 3, 6, "#8c5c3e"); hull(A, sx, Y, bw, hh); if (sign) sign.at(boat.x, Y - hh - 2.5 - boat.sh / 2);
    if (V.old && V.old.y < HH + 10) leaf(V.old, 0); if (perch) leaf({x: perch.x, y: perch.y + (me.fly && !floating ? 0 : 0), w: perch.w, h: perch.h, i: 0}, perch.up == null ? 0 : 1 - perch.up);
    pads.slice().sort(function(a, b){ return a.y - b.y; }).forEach(function(p){ if (!p.o && p.sink >= 1) return; if (!p.o) return; var q = S.rm || p.sink > .01 && p.sink < 1 ? 0 : 1, sw = B.round === 1 ? V.sway : Math.min(1.4, V.sway), dx = q * Math.round(Math.sin(S.t * .8 + p.i * 2.2) * sw * 2) / 2, dy = q * Math.round(Math.sin(S.t * 1.3 + p.i * 1.7) * 1.2 * 2) / 2, k = p.dip ? S.t - p.dip : 9; if (S.busy) dx = p.lx || 0; p.lx = dx; if (!S.rm && k < .3) dy += Math.sin(k / .3 * PI) * 3; p.x = p.tx + dx; p.y = p.ty + dy; leaf(p, p.sink, p.hi ? LIT : LEAF); p.l.at(p.x, p.y - .5); });
    /* bubbles before the pads go under */
    if (dive && dive.t - S.t < .6 && !S.busy) pads.forEach(function(p){ if (p.o) for (var j = 0; j < 4; j++) if (Math.floor(S.t * 12 + j * 3) % 4){ A.box(p.x + (j - 1.5) * p.w * .28, p.y + p.h / 2 + 2 + j % 2 * 2, 2, 2, "#e8fbff"); } });
    /* Dewey */
    var mood = B.mood(), lost = B.phase === "lost", dj = S.t - dew.joy, hy = S.rm || dj > .36 || dj < 0 || dew.fly != null ? 0 : Math.round(Math.sin(dj / .36 * PI) * 6); if (dew.on === "boat" && dew.fly == null) hy -= bob;
    if (dew.fly != null) S.critter("frog", "move", dew.x, dew.y, {flip: dew.d < 0, f: 3, shadow: false, fx: false}); else S.critter("frog", mood !== "rest" ? mood : dj < 1 || B.phase === "between" || B.phase === "end" ? "happy" : "rest", dew.x, dew.y - hy, {shadow: dew.on === "own", fx: B.phase !== "play" && dew.on === "own"}); A.use(g);
    /* the player */
    var end = shore > .5 && B.phase !== "hello" && !floating, mode = me.fly ? "happy" : me.sad > S.t || lost ? "sad" : end ? "cheer" : S.t - me.joy < .8 ? "cheer" : "rest", cx = Math.round(me.x), cy = Math.round(me.y);
    if (me.wet){ g.save(); g.beginPath(); g.rect(0, 0, W, cy - me.wet + 1); g.clip(); S.chick("sad", cx, cy); g.restore(); A.use(g); A.box(cx - 9, cy - Math.round(me.wet) + 1, 18, 1, "#c8f0ec"); A.box(cx - 12, cy - Math.round(me.wet) + 2, 24, 1, "#8fd4d0"); } else S.chick(mode, cx, cy); A.use(g);
    if (!S.rm && S.t - me.drip < 2.6 && !me.wet) for (i = 0; i < 4; i++){ var dk = (S.t * 1.7 + i * .27) % 1; A.box(cx - 7 + i * 4 + i % 2, cy - 7 + dk * 9, 1, 2, "#bfeeff"); } };
  return G; }});
})(window);
