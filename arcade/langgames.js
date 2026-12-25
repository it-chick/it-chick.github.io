/* The seven language games, rebuilt (Dec 2026, owner: "you can work on them all at once"): Kana Rain, Word Sprint, Kanji Match, Sentence Builder, Listening Booth, Echo Booth, Beat Challenge.
   Page: arcade/lang.html#rain. Each game is one step on the lesson games' stage (Adventure.add in shared/adventure.js), with the start screen of arcade/lessonstart.js.
   Levels, modes, boards and missed words are saved where the old games saved them (arcade.modes, arcade.jp, arcade.boards), so nothing a player has is lost.
   LangGames.GAMES[id] = {name, modes, data, groups ...}; the page (lang.html) starts a run with LangGames.start. */
(function(root){
"use strict";
var Adv = root.Adventure, AFX = root.ArcadeFX, JG = root.JPGames, KL = root.KanjiLab, R = root.Retro, K = "#3b2419", LG = {cur: null};
function esc(s){ return ICA.esc(s); }
function md(s){ return ICA.md(s); }
function shuffle(a){ return Adv.shuffle(a.slice()); }
function jp(){ return JG.store(ICA.load()); }
function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
/* a pause that is also a pause with reduced motion: people need the time to read */
function wait(S, s, fn){ S.later.push([S.t + s, fn]); }
function lerp(a, b, k){ return a + (b - a) * clamp(k, 0, 1); }

/* ---------- what is saved ---------- */
var NOR = "Normal", TA = "Time Attack", EN = "Endless";
var MODES = {
  rain: [["relaxed", NOR, "25 kana. The drops wait for you."], ["timed", TA, "90 seconds. A drop that lands is a miss."], ["endless", EN, "3 eggs. A drop that lands costs one."]],
  sprint: [["relaxed", NOR, "20 words. No time limit."], ["timed", TA, "60 seconds. Run as far as you can!"], ["endless", EN, "No time limit. 3 misses and it’s over."]],
  match: [["relaxed", NOR, "15 cards. No time limit."], ["timed", TA, "20 cards against the gold bar. 3 eggs."], ["endless", EN, "Race the gold bar. 3 misses and it’s over."]]
};
var BOARD = {rain: {relaxed: "rain.relaxed", timed: "rain.timed", endless: "rain"}, sprint: {relaxed: "sprint.relaxed", timed: "sprint", endless: "sprint.endless"}, match: {relaxed: "match.relaxed", timed: "match.timed", endless: "match"}};
LG.MODES = MODES;
LG.mode = function(g){ var a = ICA.load().arcade, m = a.modes && a.modes[g]; return MODES[g] && MODES[g].some(function(x){ return x[0] === m; }) ? m : "relaxed"; };
LG.setMode = function(g, m){ var a = ICA.load().arcade; a.modes = a.modes || {}; a.modes[g] = m; ICA.save(); };
LG.board = function(g){ return g === "beat" ? null : BOARD[g] ? BOARD[g][LG.mode(g)] : g; };
LG.lv = function(g, def){ var j = jp(); j.lv2 = j.lv2 || {}; return j.lv2[g] || def; };
LG.setLv = function(g, v){ var j = jp(); j.lv2 = j.lv2 || {}; j.lv2[g] = v; ICA.save(); };
LG.md = function(g, def){ var j = jp(); j.md2 = j.md2 || {}; return j.md2[g] || def; };
LG.setMd = function(g, v){ var j = jp(); j.md2 = j.md2 || {}; j.md2[g] = v; ICA.save(); };
LG.level = function(){ var j = jp(); return j.level; };
LG.furi = function(){ return ICA.load().arcade.furi !== false; };

/* ---------- a run: the score line, eggs, points that float up, the end ---------- */
function run(S, st, o){
  var r = {score: 0, right: 0, seen: 0, streak: 0, best: 0, eggs: o.eggs ? 3 : null, n: o.n || 0, left: o.secs || 0, missed: [], over: false, fl: [], t0: 0};
  r.hud = function(){ var L = []; if (r.eggs != null) L.push('<span class="lge"><span aria-hidden="true">' + (r.eggs ? new Array(r.eggs + 1).join("🥚") : "🍳") + '</span><span class="sr-only">' + r.eggs + " eggs left</span></span>"); if (o.secs) L.push('<span class="lgt' + (r.left <= 10 ? " low" : "") + '">' + Math.max(0, Math.ceil(r.left)) + ' s</span>'); else if (r.n) L.push("<span>" + Math.min(r.n, r.seen + (r.wait ? 0 : 1)) + "/" + r.n + "</span>"); if (!o.quiet) L.push('<b class="lgs">' + AFX.num(r.score) + "</b>"); S.pips(0, 0, '<span class="lgh">' + L.join("") + "</span>"); };
  r.tick = function(dt){ if (!o.secs || r.over) return; var a = Math.ceil(r.left); r.left -= dt; if (Math.ceil(r.left) !== a){ r.hud(); if (r.left < 5 && r.left > 0) R.sfx("tick"); } if (r.left <= 0) r.end("TIME UP!"); };
  r.good = function(p, x, y){ r.seen++; r.right++; r.streak++; r.best = Math.max(r.best, r.streak); r.add(p, x, y); LG.H.snd.good(Math.min(8, r.streak - 1)); };
  r.add = function(p, x, y){ r.score += p; r.fl.push({s: "+" + p, x: x, y: y, t: S.t}); S.burst(x, y, ["#ffd65c", "#fffcf0"], 12); r.wait = 1; r.hud(); r.wait = 0; };
  r.bad = function(it){ r.seen++; r.streak = 0; if (it && r.missed.indexOf(it) < 0) r.missed.push(it); if (r.eggs != null) r.eggs--; S.slip(null); r.wait = 1; r.hud(); r.wait = 0; return r.eggs === 0; };
  /* words that float up; called at the end of every draw */
  r.draw = function(){ r.fl = r.fl.filter(function(f){ return S.t - f.t < 1; }); r.fl.forEach(function(f){ R.text(S.g, f.s, clamp(f.x, 16, S.W - 16), f.y - (S.rm ? 6 : (S.t - f.t) * 22), "#fffcf0", {align: "center", scale: f.big || 1, shadow: K}); }); };
  r.end = function(big){ if (r.over) return; r.over = true; S.busy = true; r.big = big || (r.eggs === 0 ? "GAME OVER" : ""); wait(S, r.big === "TIME UP!" || r.eggs === 0 ? .9 : .7, function(){ if (r.eggs !== 0) LG.H.snd.cheer(); st.out(r); S.skip(); }); };
  r.done = function(){ return r.n && r.seen >= r.n; };
  r.hud(); return r;
}
/* labels in centered rows that fit the width; gives back the lowest edge */
function flow(L, y, maxW, gap, W){ var rows = [[]], w = 0; L.forEach(function(l){ var a = l.aw() + gap; if (w + a > maxW + gap && rows[rows.length - 1].length){ rows.push([]); w = 0; } rows[rows.length - 1].push(l); w += a; }); var out = []; rows.forEach(function(r){ if (!r.length) return; var h = Math.max.apply(null, r.map(function(l){ return l.ah(); })), sum = r.reduce(function(s, l){ return s + l.aw() + gap; }, -gap), x = (W - sum) / 2; r.forEach(function(l){ out.push([l, x + l.aw() / 2, y + h / 2]); x += l.aw() + gap; }); out.rows = (out.rows || []).concat([[y, h, (W - sum) / 2, sum]]); y += h + gap + 2; }); out.y = y; return out; }
/* a label that glides to its place */
function glide(l, x, y, dt, S){ if (S.rm || dt == null || l.gx == null){ l.gx = x; l.gy = y; } else { var k = Math.min(1, dt * 11); l.gx += (x - l.gx) * k; l.gy += (y - l.gy) * k; } l.at(l.gx, l.gy); }
/* sm = a small phone, lgx = a tall one: the words grow with the space */
function big(S){ S.small(S.H < 300); var e = document.querySelector(".adv"); if (e) e.classList.toggle("lgx", S.H > 345); }
function add(id, title, make){ Adv.add(id, {title: title, make: function(S, st, H){ LG.H = H; H.css("lang", CSS); if (!LG.furi()) document.documentElement.classList.add("nofuri"); else document.documentElement.classList.remove("nofuri"); var G = make(S, st, H); LG.cur = G; return G; }}); }
var CSS = ".lgh{display:flex;gap:14px;align-items:center;justify-content:center;font:700 19px/1 'Silkscreen','Comic Relief',monospace;color:#fff6e0;white-space:nowrap}.lgh .lgs{color:#ffd65c}.lgh .lge{font-size:17px;letter-spacing:-1px}.lgh .low{color:#ff9a86}" +
  ".nofuri .adv rt,.nofuri .lgfuri{visibility:hidden}.nofuri .adv ruby:active rt{visibility:visible}" +
  ".adv.adv .adv-l.drop{background:none;box-shadow:none;margin:0;min-width:64px;min-height:72px;padding:14px 0 0;font-size:34px;line-height:1;color:#123a5c;animation:none}.adv.adv .adv-l.drop .two{font-size:.68em;letter-spacing:-.06em;padding-top:.2em}.adv.adv .adv-l.drop.good{color:#1f5a2a}.adv.adv .adv-l.drop.bad{color:#8a2a1c}" +
  ".adv.adv .adv-l.bigp{font-size:33px;line-height:1.1;letter-spacing:.02em;padding:6px 16px 10px;min-height:0}.adv.adv .adv-l.bigp small{font-size:17px;color:#ffe9b0;opacity:.85;letter-spacing:0;margin-top:2px}.adv.adv.sm .adv-l.bigp{font-size:28px}" +
  ".adv.adv .adv-l.lane{width:100%;font-size:18px;min-height:0;padding:7px 10px 10px}.adv.adv.sm .adv-l.lane{font-size:16px;padding:4px 8px 7px;line-height:1.2}" +
  ".adv.adv .adv-l.kan{font-size:46px;line-height:1.05;min-width:92px;min-height:78px;padding:6px 10px 10px}.adv.adv .adv-l.kan.rd{font-size:26px}.adv.adv.sm .adv-l.kan{font-size:38px;min-height:62px}.adv.adv.sm .adv-l.kan.rd{font-size:22px}" +
  ".adv.adv .adv-l.lan{background:#565b80;color:#f0f0ff;font-size:20px;padding:7px 10px 10px;box-shadow:0 -3px 0 #10132e,0 3px 0 #10132e,3px 0 0 #10132e,-3px 0 0 #10132e,inset 0 -4px 0 #40456a,inset 0 3px 0 #6a6f96}.adv.adv .adv-l.lan.on{background:#ffe08a;color:#3b2419;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #f0a848,inset 0 3px 0 #fff6d0,0 0 26px 8px rgba(255,190,80,.55)}.adv.adv .adv-l.tl{font-size:20px;padding:7px 10px 10px}.adv.adv.sm .adv-l.lan,.adv.adv.sm .adv-l.tl{font-size:17px;padding:4px 8px 7px}" +
  ".adv.adv .adv-l.ans{font-size:18px;min-height:0;padding:7px 10px 10px;width:100%}.adv.adv.sm .adv-l.ans{font-size:16px;padding:3px 8px 6px;line-height:1.2}.adv.adv .adv-l.btn2{font-size:16px;min-height:40px;padding:4px 12px 7px;background:#ffd65c;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e0a030,inset 0 3px 0 #fff0b0;white-space:nowrap}.adv.adv .adv-l.btn2.q{background:#f3dcb0;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #d0a870}.adv.adv .adv-l.btn2.rec{background:#f28434}.adv.adv .adv-l:disabled{opacity:1}" +
  ".adv.adv .adv-l.say{font-size:25px;line-height:1.5;padding:8px 14px 12px}.adv.adv.sm .adv-l.say{font-size:20px;line-height:1.4}.adv.adv .adv-l.say small{font-size:15px;margin-top:2px}" +
  ".adv.adv .adv-l.bc{min-width:0;padding:4px 2px 6px;font-size:16px;line-height:1.15;justify-content:center;gap:1px;opacity:.72;transition:opacity .1s}.adv.adv .adv-l.bc i{font:normal 32px/1.1 sans-serif}.adv.adv .adv-l.bc img{width:36px;height:36px;object-fit:contain}.adv.adv .adv-l.bc small{font-size:13px}.adv.adv .adv-l.bc.lit{opacity:1;background:#ffd65c;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #e0a030,inset 0 3px 0 #fff0b0}.adv.adv .adv-l.bc span{overflow-wrap:anywhere}.adv.adv.sm .adv-l.bc i{font-size:24px}.adv.adv.sm .adv-l.bc{font-size:14px}.adv.adv.sm .adv-l.bc small{font-size:12px}" +
  ".adv.adv.lgx .adv-l.lane{font-size:21px;padding:10px 12px 14px}.adv.adv.lgx .adv-l.ans{font-size:22px;padding:12px 12px 16px}.adv.adv.lgx .adv-l.kan{font-size:62px;min-width:116px;min-height:104px}.adv.adv.lgx .adv-l.kan.rd{font-size:32px;min-height:84px}.adv.adv.lgx .adv-l.lan,.adv.adv.lgx .adv-l.tl{font-size:24px;padding:10px 13px 14px}.adv.adv.lgx .adv-l.bigp{font-size:40px}.adv.adv.lgx .adv-l.say{font-size:30px;padding:12px 18px 16px}.adv.adv.lgx .adv-l.say small{font-size:17px}.adv.adv.lgx .adv-l.drop{font-size:38px}.adv.adv.lgx .adv-l.bc{font-size:19px}.adv.adv.lgx .adv-l.bc i{font-size:42px}.adv.adv.lgx .adv-l.bc img{width:48px;height:48px}.adv.adv.lgx .adv-l.bc small{font-size:14px}.adv.adv.lgx .adv-l.btn2{font-size:17.5px;min-height:46px}" +
  ".lgbig{font-size:1.5em;font-weight:700}";

/* ================= 1. Kana Rain: four drops, one of them is right. The chick runs under it; Dewey likes the weather ================= */
function kana(set){ var out = []; KL.decks.forEach(function(d){ if (d.kind === "kana" && set.indexOf(d.set) > -1) out = out.concat(d.items); }); return out; }
function dropArt(A, x, y, c, k){ x = Math.round(x); y = Math.round(y); var r = Math.round(15 * (k || 1)); [[0, K], [1, c[0]]].forEach(function(q){ var a = r - q[0]; A.disc(x, y, a, a, q[1]); for (var i = 0; i < 10; i++) A.box(x - Math.max(0, Math.round((10 - i) * .8) - q[0]), y - r - 8 + q[0] * 2 + (10 - i) * 1.1, 2 * Math.max(0, Math.round((10 - i) * .8) - q[0]) + 1, 2, q[1]); }); A.disc(x - 6, y - 4, 2, 4, c[1]); A.box(x + 5, y + 8, 4, 2, c[2]); }
var BLUE = ["#a6dcf6", "#eefaff", "#6ab4d8"], GREENC = ["#c8f0b0", "#f4fff0", "#86c072"], REDC = ["#f8c0b4", "#fff0ec", "#d98a78"];
function rainBg(S, A, P, W, H, gy){ P.sky({W: W, H: H}, ["#8fa8c8", "#9db6d2", "#aec4dc", "#c0d2e4"], gy); P.hill(-20, gy, W * .6, 34, "#7fae78"); P.hill(W * .4, gy, W * .75, 26, "#6f9f6a"); [[8, 14], [W * .4, 7], [W - 40, 16]].forEach(function(c){ A.box(c[0], c[1], 34, 9, "#dfe6f0"); A.box(c[0] + 6, c[1] - 5, 16, 6, "#dfe6f0"); A.box(c[0] + 18, c[1] - 8, 11, 9, "#dfe6f0"); A.box(c[0] + 2, c[1] + 9, 30, 2, "#b4c2d6"); }); P.lawn({W: W, H: H}, gy, H); }
function streaks(S, A, W, H, n){ for (var i = 0; i < n; i++){ var y = ((i * 53 + (S.rm ? 0 : S.t * 170)) % (H + 20)) - 10; A.box((i * 37 + 11) % W, y, 1, 5, "#e4f2ff"); } }
function umbrella(A, x, y){ x = Math.round(x); y = Math.round(y); A.box(x, y, 1, 13, K); A.disc(x, y, 12, 5, K); A.disc(x, y, 11, 4, "#5e9e58"); A.box(x - 12, y + 1, 25, 5, "rgba(0,0,0,0)"); A.box(x - 7, y - 2, 9, 1, "#a3d38a"); A.box(x, y - 3, 1, 6, "#3f7a46"); }
add("rain", ["Kana Rain", "Run to the right drop"], function(S, st, H){
  var A = H.A, P = H.P, mode = LG.mode("rain"), calm = mode === "relaxed", pool = kana(LG.lv("rain", "h")), D = [], it = null, me = {x: 100, y: 0, tx: 100, ty: 0}, pick = null, fall = calm ? 5 : 6.5, minF = calm ? 4 : mode === "timed" ? 3 : 2.8, t0 = 0, sad = -9, joy = -9, sign, G = {yay: ""}, r = run(S, st, {n: calm ? 25 : 0, secs: mode === "timed" ? 90 : 0, eggs: mode === "endless"}), gy = 0, last = "";
  S.who = "frog"; S.ask("Find the kana for the sound on the sign.<br>Tap its drop, and the chick runs!"); sign = S.lab("<span>…</span>", "plate bigp");
  function lay(){ big(S); gy = S.H - 46; me.y = me.ty = S.H - 9; sign.fit(); sign.at(S.W / 2, 25); D.forEach(function(d, i){ d.x = lane(i); }); if (!it) me.x = me.tx = S.W / 2; }
  function lane(i){ return (i + .5) * S.W / 4; }
  function round(){
    D.forEach(function(d){ d.l.off(); }); D = []; pick = null; S.busy = false; var g = 0; do { it = pool[Math.floor(Math.random() * pool.length)]; } while (it.q === last && ++g < 9); last = it.q;
    var o = [it], n = 0; while (o.length < 4 && n++ < 300){ var c = pool[Math.floor(Math.random() * pool.length)]; if (o.every(function(x){ return x.ro !== c.ro && x.q !== c.q; }) && (c.grp === it.grp || n > 80)) o.push(c); }
    shuffle(o).forEach(function(x, i){ var d = {it: x, ok: x === it, x: lane(i), y: 74 - (i * 37 % 4) * 5, w: i * 1.7}; d.l = S.lab('<span lang="ja"' + (x.q.length > 1 ? ' class="two"' : "") + ">" + esc(x.q) + "</span>", "drop", function(){ tap(d); }, "Drop " + (i + 1) + ": " + x.q); D.push(d); });
    sign.html("<span>" + esc(it.ro) + "</span>"); sign.at(S.W / 2, 25); t0 = S.t; r.hud();
  }
  function tap(d){ if (pick || r.over) return; pick = d; S.busy = true; me.tx = d.x; H.snd.run(); }
  function judge(d){
    if (d && d.ok){ var p = 10 + Math.min(r.streak, 10) * 3 + Math.max(0, Math.round((1 - (S.t - t0) / fall) * 10)); joy = S.t; d.l.cls("drop good"); d.st = "yes"; r.good(p, d.x, me.y - 40); fall = Math.max(minF, fall * .98); wait(S, .55, go); }
    else { sad = S.t; var out = r.bad(it); D.forEach(function(x){ if (x.ok){ x.st = "yes"; x.l.cls("drop good"); } }); if (d){ d.st = "no"; d.l.cls("drop bad"); } S.say((d ? '<span lang="ja" class="lgbig">' + esc(d.it.q) + "</span> is <b>" + esc(d.it.ro) + "</b>. " : "It landed! ") + '<span lang="ja" class="lgbig">' + esc(it.q) + "</span> is <b>" + esc(it.ro) + "</b>.", "oops"); wait(S, out ? .8 : 1.5, function(){ if (out) r.end(); else go(); }); }
  }
  function go(){ if (r.over) return; if (r.done()) r.end(); else round(); }
  G.begin = round; G.lay = lay; G.pick = function(n){ if (D[n] && !S.busy) tap(D[n]); };
  G.next = function(){ var d = D.filter(function(x){ return x.ok; })[0]; return d && !pick ? d.l.el : null; };
  G.step = function(dt){ if (!r.over && it) r.tick(dt); me.mv = !S.go(me, dt, 260); if (r.over) return; var stop = gy - 62, v = (gy - 52) / fall;
    D.forEach(function(d){ if (d.st) return; if (pick === d){ d.y += dt * 230; if (d.y > me.y - 30 && !me.mv){ d.y = me.y - 30; d.st = "at"; judge(d); } else d.y = Math.min(d.y, me.y - 30); return; } if (pick) return; if (calm && d.y > stop) d.y = stop + (S.rm ? 0 : Math.sin(S.t * 2 + d.w) * 3); else d.y += v * dt; });
    if (!calm && !pick && it){ var d = D.filter(function(x){ return x.ok; })[0]; if (d && !d.st && d.y > gy + 8){ pick = d; S.busy = true; judge(null); } } };
  G.draw = function(g){ g.drawImage(A.still(S, "rain", function(){ rainBg(S, A, P, S.W, S.H, gy); A.use(A.g()); A.lily(18, S.H - 14, 1); }), 0, 0); A.use(g); streaks(S, A, S.W, gy + 20, 26);
    S.critter("frog", S.t - joy < .9 ? "happy" : "rest", S.W - 17, gy + 12, {flip: true, fx: false}); umbrella(A, S.W - 17, gy - 14);
    D.forEach(function(d){ if (pick && d !== pick && !d.st){ return; } dropArt(A, d.x, d.y, d.st === "yes" ? GREENC : d.st === "no" ? REDC : BLUE); d.l.at(d.x, d.y - 3); }); if (pick) D.forEach(function(d){ d.l.el.style.visibility = d === pick || d.st ? "" : "hidden"; });
    S.chick(S.t - sad < 1 ? "sad" : S.t - joy < .6 ? "cheer" : me.mv ? "walk" : "rest", me.x, me.y); A.use(g); r.draw(); };
  return G;
});

/* ================= 2. Word Sprint: a race with Dash. Four lanes, one of them has the right meaning ================= */
/* the first senses are enough, and two answers may never mean the same */
function short(m){ var L = String(m).split(/;\s*/), s = L[0]; if (L[1] && (s + "; " + L[1]).length <= 30) s += "; " + L[1]; for (var g = 0; g < 3 && /\(/.test(s) && (s.length > 26 || /\([^)]*[A-Z]/.test(s)); g++){ var c = s.replace(/\s*\([^()]*\)/g, ""); if (c.trim().length < 2) break; s = c.trim(); } return s; }
function numb(it){ return /\d|^(one|two|three|four|five|six|seven|eight|nine|ten|hundred|thousand|ten thousand)\b/i.test(it.m[0]); }
/* wrong meanings that could be right at first sight: the same kind of word, from the same level, no number beside a corridor */
LG.wordQ = function(it, pool, rng){
  rng = rng || Math.random; var tok = it.tok || {}, n = numb(it), right = short(KL.meaningText(it)), used = {}, L = pool.filter(function(o){ return o !== it && o.r !== it.r && !Object.keys(o.tok || {}).some(function(k){ return tok[k]; }); }).map(function(o){ var m = KL.meaningText(o); return [(o.p === it.p ? 3 : 0) + (numb(o) === n ? 4 : 0) - Math.abs(short(m).length - right.length) * .06 + (o.w.length === it.w.length ? .4 : 0) + rng() * 2.2, o]; }).sort(function(a, b){ return b[0] - a[0]; }), out = [{t: right, ok: true}];
  used[right.toLowerCase()] = 1; for (var i = 0; i < L.length && out.length < 4; i++){ var t = short(KL.meaningText(L[i][1])), o = L[i][1]; if (used[t.toLowerCase()] || out.some(function(x){ return x.o && Object.keys(o.tok || {}).some(function(k){ return (x.o.tok || {})[k]; }); })) continue; used[t.toLowerCase()] = 1; out.push({t: t, ok: false, o: o}); }
  return shuffle(out); };
add("sprint", ["Word Sprint", "Race Dash the stoat!"], function(S, st, H){
  var A = H.A, P = H.P, mode = LG.mode("sprint"), lvl = LG.level(), all = JG.pool("vocab", lvl, jp()), wide = lvl === "missed" ? JG.pool("vocab", "N5", jp()).concat(all) : all, deck = shuffle(all), i = 0, L = [], it = null, word, me = {x: 18, y: 0, tx: 18, ty: 0}, scroll = 0, sp = 0, pick = null, t0 = 0, sad = -9, dashP = 0, meP = 0, top = 0, lh = 0, G = {yay: ""}, N = 20, r = run(S, st, {n: mode === "relaxed" ? N : 0, secs: mode === "timed" ? 60 : 0, eggs: mode === "endless"});
  big(S); S.who = "stoat"; S.ask("I’m the fastest on the farm! Run down the path with the right meaning, if you can."); word = S.lab("<span>…</span>", "plate bigp");
  function lay(){ big(S); word.fit(S.W - 12); word.at(S.W / 2, 34 + word.ah() / 2); top = Math.max(76, 36 + word.ah() + 5); lh = (S.H - top - 3) / 4; L.forEach(function(x, k){ x.l.el.style.width = Math.floor((S.W - 48) * S.z) + "px"; x.l.el.style.fontSize = ""; x.l.fit(S.W - 48); for (var f = 18; x.l.ah() > lh - 3 && f > 12; f--){ x.l.el.style.fontSize = f + "px"; x.l.fit(S.W - 48); } x.y = top + lh * (k + .5); x.l.at(S.W / 2 + 19, x.y); }); if (!pick){ me.x = me.tx = 17; me.y = me.ty = top + lh * 2 + 8; } }
  function round(){ L.forEach(function(x){ x.l.off(); }); L = []; pick = null; S.busy = false; if (i >= deck.length){ i = 0; deck = shuffle(all); } it = deck[i++]; word.html('<span lang="ja">' + esc(it.w) + "</span>" + (it.kanaOnly ? "" : '<small lang="ja" class="lgfuri">' + esc(it.r) + "</small>"));
    LG.wordQ(it, wide).forEach(function(o, k){ var x = {o: o, k: k}; x.l = S.lab("<span>" + esc(o.t) + "</span>", "lane", function(){ tap(x); }, "Path " + (k + 1) + ": " + o.t); L.push(x); }); me.x = -14; me.tx = 17; lay(); me.x = -14; me.tx = 17; t0 = S.t; r.hud(); }
  function tap(x){ if (pick || r.over) return; pick = x; S.busy = true; me.x = Math.max(me.x, 8); me.tx = 17; me.ty = x.y + 8; H.snd.run(); wait(S, .22, function(){ judge(x); }); }
  function judge(x){
    if (x.o.ok){ var quick = S.t - t0 < 2.3, p = 10 + Math.min(r.streak, 5) * 2 + (quick ? 5 : 0); x.l.cls("lane good"); sp = 1; me.tx = S.W + 26; if (lvl === "missed"){ JG.cleared(ICA.load(), it.key); ICA.save(); } r.good(p, S.W / 2, x.y - 12); wait(S, .5, go); }
    else { x.l.cls("lane bad"); x.l.shake(); sad = S.t; LG.miss(it); var out = r.bad(it); L.forEach(function(q){ if (q.o.ok) q.l.cls("lane good"); }); S.say('<b lang="ja">' + esc(it.w) + "</b>" + (it.kanaOnly ? "" : ' <span lang="ja">(' + esc(it.r) + ")</span>") + " is <b>" + esc(short(KL.meaningText(it))) + "</b>.", "oops"); wait(S, out ? .9 : 1.5, function(){ if (out) r.end(); else go(); }); } }
  function go(){ if (r.over) return; if (r.done()) r.end(); else round(); }
  G.begin = round; G.lay = lay; G.pick = function(n){ if (L[n] && !S.busy) tap(L[n]); }; G.next = function(){ var x = L.filter(function(q){ return q.o.ok; })[0]; return x && !pick ? x.l.el : null; };
  G.step = function(dt){ if (it) r.tick(dt); me.mv = !S.go(me, dt, me.tx > S.W ? 420 : 190); sp = Math.max(0, sp - dt * 1.6); if (!S.rm) scroll += dt * (26 + sp * 150);
    var a = mode === "relaxed" ? r.right / N : mode === "timed" ? r.right / 25 : .8, b = mode === "relaxed" ? r.seen / N * .8 : mode === "timed" ? (60 - Math.max(0, r.left)) / 60 * .8 : .8 - (r.eggs || 0) * .22; meP += (Math.min(1, a) - meP) * Math.min(1, dt * 4); dashP += (Math.min(1, b) - dashP) * Math.min(1, dt * 4); r.ahead = a > b; };
  G.draw = function(g){ var W = S.W, k, x; A.box(0, 0, W, 34, "#a6daf3"); P.hill(-10, 30, 90, 14, "#9ad080"); P.hill(W - 100, 30, 120, 11, "#86c072"); A.box(0, 26, W, 8, "#7fae66"); A.box(0, 27, W, 5, "#dcc188"); A.box(W - 13, 8, 2, 22, K); for (k = 0; k < 8; k++) A.box(W - 11 + k % 4 * 2, 8 + (k >> 2) * 3 + 0, 2, 3, (k + (k >> 2)) % 2 ? "#fffcf0" : K);
    S.critter("stoat", "move", 14 + dashP * (W - 34), 31, {fx: false}); P.chick(S, "walk", 14 + meP * (W - 34), 32); A.use(g);
    A.box(0, 34, W, S.H, "#7fae66"); for (k = 0; k < 4; k++){ var y = top + lh * k; A.box(0, y + 2, W, lh - 4, k % 2 ? "#d8ba84" : "#dcc188"); A.box(0, y + 1, W, 1, "#b8935a"); A.box(0, y + lh - 2, W, 1, "#b8935a"); for (x = 0; x < 9; x++) A.box(((x * 41 + k * 17 - scroll * 1.6) % (W + 14) + W + 14) % (W + 14) - 10, y + 6 + (x * 13 + k * 5) % Math.max(4, lh - 12), 6, 1, "#c8a870"); }
    if (pick && !pick.o.ok && S.t - sad < 1.4) A.hay(me.x + 8, pick.y - 3); S.chick(S.t - sad < 1.2 ? "sad" : "walk", me.x, me.y); A.use(g); r.draw(); };
  return G;
});

/* ================= 3. Kanji Match: Poko the tanuki turns into look-alikes. Only one card is real ================= */
/* how much two characters look alike: both are drawn small and compared, dot by dot */
var SHAPE = {}, SC = null;
function shape(c){ if (SHAPE[c]) return SHAPE[c]; if (!SC){ SC = document.createElement("canvas"); SC.width = SC.height = 36; } var g = SC.getContext("2d", {willReadFrequently: true}), v = new Float32Array(144), i, s = 0; g.fillStyle = "#fff"; g.fillRect(0, 0, 36, 36); g.fillStyle = "#000"; g.font = "32px 'Hiragino Sans','Noto Sans JP','Noto Sans CJK JP',sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(c, 18, 19); var d = g.getImageData(0, 0, 36, 36).data; for (i = 0; i < 1296; i++) v[Math.floor((i / 36 | 0) / 3) * 12 + Math.floor(i % 36 / 3)] += 255 - d[i * 4]; for (i = 0; i < 144; i++) s += v[i]; s /= 144; var n = 0; for (i = 0; i < 144; i++){ v[i] -= s; n += v[i] * v[i]; } n = Math.sqrt(n) || 1; for (i = 0; i < 144; i++) v[i] /= n; return SHAPE[c] = v; }
function alike(a, b){ var x = shape(a), y = shape(b), s = 0; for (var i = 0; i < 144; i++) s += x[i] * y[i]; return s; }
/* the ones that people really mix up come first */
var TWINS = "待持特時詩 日目白百自 人入八 大犬太天 土士 千干 牛午年 木本休体 末未 石右左 名各 貝見 間問聞開閉 話語読説 海毎梅 雪雲電雷 思恩 来米 東車 書昼 住注主往 鳥島馬 園国図 力刀九 水氷永 王玉主 学字 先洗 合今会 小少 北比 買貸賀 週道遅 族旅 代化 科料 終紙絵 薬楽 便使 作昨 朝明 早草 教校 荷何 地池他 若苦 宿官館 度席 受愛 続読 結給 練線 経軽 遊送近 働動 進集 建健 困因 寒塞 客各 復腹 借昔 側測 決快 船般 熱勢 夫失 末未味 効郊".split(" ");
LG.twins = function(it, ok, n){ var c = it.c, t = TWINS.filter(function(g){ return g.indexOf(c) > -1; }).join(""), L = ok.filter(function(o){ return o.c !== c; }).map(function(o){ return [alike(c, o.c) + (t.indexOf(o.c) > -1 ? 1 : 0) + (o.l === it.l ? .05 : 0) + Math.random() * .06, o]; }).sort(function(a, b){ return b[0] - a[0]; }); return shuffle(L.slice(0, n + 1)).slice(0, n).map(function(x){ return x[1]; }); };
add("match", ["Kanji Match", "Which one is not Poko?"], function(S, st, H){
  var A = H.A, P = H.P, mode = LG.mode("match"), lvl = LG.level(), j = jp(), dir0 = j.dir || "rk", all = JG.pool("kanji", lvl, j), deck = shuffle(all), known = ["N5", "N4", "N3"].reduce(function(a, l){ return a.concat(JG.pool("kanji", l, j)); }, []), bar = mode !== "relaxed", cap = mode === "relaxed" ? 15 : mode === "timed" ? 20 : 0, i = 0, L = [], it = null, plate, me = {x: 0, y: 0, tx: 0, ty: 0}, pick = null, left = 0, full = 9, sad = -9, joy = -9, gone = null, G = {yay: ""}, r = run(S, st, {n: cap, eggs: bar}), y0 = 0;
  big(S); S.who = "tanuki"; S.ask("Hee hee! Three of these cards are me. Can you find the real one?"); plate = S.lab("<span>…</span>", "plate bigp");
  function lay(){ big(S); plate.fit(S.W - 12); plate.at(S.W / 2, 6 + plate.ah() / 2); y0 = plate.ah() + (bar ? 18 : 10); var h = (S.H - 32 - y0) / 2; L.forEach(function(x, k){ x.l.fit(S.W * .46); x.x = S.W * (k % 2 ? .74 : .26); x.y = y0 + h * ((k >> 1) + .5) - 5; x.l.at(x.x, x.y); }); if (!pick){ me.x = me.tx = S.W / 2; me.y = me.ty = S.H - 6; } }
  function round(){ L.forEach(function(x){ x.l.off(); }); L = []; pick = null; gone = null; S.busy = false; if (i >= deck.length){ i = 0; deck = shuffle(all); } it = deck[i++]; var dir = dir0 === "mix" ? (Math.random() < .5 ? "kr" : "rk") : dir0, q, o;
    if (dir === "kr"){ q = JG.kanjiQ(it, "kr"); o = q.opts; plate.html('<span lang="ja">' + esc(it.c) + "</span><small>" + (q.readType === "on" ? "on reading" : "kun reading") + "?</small>"); }
    else { q = JG.kanjiQ(it, "rk"); var k = KL.rnorm(q.prompt), vs = KL.variants(q.prompt), fair = known.filter(function(x){ return !x.xr[k] && !vs.some(function(v){ return x.xr[v]; }) && x.m[0] !== it.m[0]; }); o = shuffle([{t: it.c, ok: true}].concat(LG.twins(it, fair, 3).map(function(x){ return {t: x.c, ok: false, it: x}; }))); plate.html('<span lang="ja">' + esc(q.prompt) + "</span><small>" + esc(it.m[0]) + "</small>"); }
    o.forEach(function(q, k){ var x = {o: q, k: k, cls: "kan" + (dir === "kr" ? " rd" : "")}; x.l = S.lab('<span lang="ja">' + esc(q.t) + "</span>", x.cls, function(){ tap(x); }, "Card " + (k + 1) + ": " + q.t); L.push(x); }); lay(); full = left = Math.max(4.5, 9 - r.streak * .15); r.hud(); }
  function tap(x){ if (pick || r.over) return; pick = x; S.busy = true; me.tx = clamp(x.x + (x.x < S.W / 2 ? 30 : -30), 12, S.W - 12); me.ty = x.y + x.l.ah() / 2 + 10; H.snd.run(); wait(S, .28, function(){ judge(x); }); }
  function judge(x){ var ok = x && x.o.ok; gone = S.t; H.snd.poof(); L.forEach(function(q){ if (q.o.ok) q.l.cls(q.cls + " good"); else if (ok || q !== x) q.l.el.style.visibility = "hidden"; });
    if (ok){ var b = bar ? Math.max(0, Math.floor(left)) : 0, p = 10 + Math.min(r.streak, 5) * 2 + b; joy = S.t; if (lvl === "missed"){ JG.cleared(ICA.load(), it.key); ICA.save(); } r.good(p, x.x, x.y - x.l.ah() / 2 - 4); wait(S, .75, go); }
    else { sad = S.t; H.snd.giggle(); if (x){ x.l.cls(x.cls + " bad"); } LG.miss(it); var out = r.bad(it); S.say('<b lang="ja">' + esc(it.c) + '</b> · <span lang="ja">' + esc(KL.readingChoices(it).slice(0, 3).map(function(z){ return z.r; }).join("、")) + "</span><br>" + esc(KL.meaningText(it)) + (x && x.o.it ? '<br><span lang="ja">' + esc(x.o.t) + "</span> is “" + esc(x.o.it.m[0]) + "”." : ""), "oops", "tanuki"); wait(S, out ? 1 : 2, function(){ if (out) r.end(); else go(); }); } }
  function go(){ if (r.over) return; if (r.done()) r.end(); else round(); }
  G.begin = round; G.lay = lay; G.pick = function(n){ if (L[n] && !S.busy) tap(L[n]); }; G.next = function(){ var x = L.filter(function(q){ return q.o.ok; })[0]; return x && !pick ? x.l.el : null; };
  G.step = function(dt){ me.mv = !S.go(me, dt, 300); if (bar && it && !pick && !r.over){ left -= dt; if (left <= 0){ pick = {}; S.busy = true; judge(null); } } };
  G.draw = function(g){ var W = S.W, k; g.drawImage(A.still(S, "wood", function(){ P.lawn({W: W, H: S.H}, 0, S.H); A.use(A.g()); for (k = 0; k < 7; k++){ P.tree(k * 34 - 12, -12 + k % 2 * 5); } A.use(A.g()); for (k = 0; k < 26; k++) A.leaf((k * 47) % W, 26 + (k * 31) % Math.max(20, S.H - 30), k % 2); A.shroom(10, S.H - 6, "#e0503a"); A.shroom(W - 12, S.H - 40, "#f28434"); P.bush(-6, S.H * .55); P.bush(W - 13, S.H * .3); }), 0, 0); A.use(g);
    if (bar && it && !pick){ var by = plate.ah() + 11; A.ob(20, by, W - 40, 4, "#4a2e20"); A.box(20, by, (W - 40) * clamp(left / full, 0, 1), 4, left < 2.5 ? "#ff9a86" : "#ffd65c"); }
    L.forEach(function(x){ CP(S).shadow(Math.round(x.x), Math.round(x.y + x.l.ah() / 2 + 3), Math.round(x.l.aw() / 2) - 2, 3); }); A.use(g);
    if (gone != null){ var u = S.t - gone, first = 0; L.forEach(function(x){ if (x.o.ok || x === pick) return; A.puff(x.x, x.y, u / .6); if (!S.rm && u < 1.1) A.leaf(x.x + Math.sin(u * 6) * 8, x.y - 8 + u * 20, 0); if (!first++ && u > .12) S.critter("tanuki", sad > joy ? "happy" : "oops", x.x, x.y + 14, {fx: false}); A.use(g); }); }
    S.chick(S.t - sad < 1.4 ? "sad" : S.t - joy < .8 ? "cheer" : me.mv ? "walk" : "rest", me.x, me.y); A.use(g); r.draw(); };
  return G;
});
function CP(){ return root.ChickPix; }

/* ================= 4. Sentence Builder: Button hangs the words on a string of lanterns; the right order lights them ================= */
function nightBg(S, A, P, W, H, gy){ P.sky({W: W, H: H}, ["#1d2347", "#262d58", "#303968", "#3c4678"], gy); A.stars(W, gy - 20); A.moon(W - 22, 18, 8); P.hill(-20, gy, W * .7, 30, "#2a4a48"); P.hill(W * .4, gy, W * .8, 22, "#24403f"); P.lawn({W: W, H: H}, gy, H); }
add("build", ["Sentence Builder", "Light the lanterns in order"], function(S, st, H){
  var A = H.A, P = H.P, lv = LG.lv("build", "N5"), deck = shuffle((root.JPD.builder || []).filter(function(b){ return b.lv === lv; })).slice(0, 8), i = 0, b = null, T = [], put = [], tries = 0, first = 0, lit = 0, sad = -9, joy = -9, ropes = [], G = {yay: ""}, r = run(S, st, {n: deck.length}), gy = 0, bat = {x: 30, y: 30, tx: 30, ty: 30}, secs = 0;
  big(S); S.who = "momonga"; S.ask("Read the sentence. Then hang the words in the right order!");
  function ok(o){ return b.orders.some(function(q){ return q.join() === o.join(); }); }
  function round(){ T.forEach(function(x){ x.l.off(); }); T = []; put = []; tries = 0; lit = 0; S.busy = false; b = deck[i++]; var o = b.tiles.map(function(_, k){ return k; }), g = 0; do { o = shuffle(o); } while (ok(o) && g++ < 20);
    o.forEach(function(k){ var x = {k: k}; x.l = S.lab('<span lang="ja">' + md(b.tiles[k]) + "</span>", "tl", function(){ tap(x); }); T.push(x); }); S.ask("<b>" + esc(b.en) + "</b>"); lay(); r.hud(); }
  function lay(){ big(S); gy = S.H - 30; T.forEach(function(x){ x.l.fit(S.W - 16); }); place(null); bat.y = Math.min(bat.y, S.H); }
  function place(dt){ var y = Math.max(26, Math.round(S.H * .15)), a = flow(put.map(function(x){ return x.l; }), y, S.W - 20, 7, S.W); ropes = a.rows || []; a.forEach(function(q){ glide(q[0], q[1], q[2], dt, S); }); var f = T.filter(function(x){ return put.indexOf(x) < 0; }), c = flow(f.map(function(x){ return x.l; }), 0, S.W - 14, 7, S.W), base = Math.max((a.y || y) + 12, gy - 6 - c.y); c.forEach(function(q){ glide(q[0], q[1], base + q[2], dt, S); }); }
  function tap(x){ if (S.busy || r.over) return; var k = put.indexOf(x); if (k > -1){ put.splice(k, 1); x.l.cls("tl"); H.snd.tap(); return; } put.push(x); x.l.cls("lan"); H.snd.pick(); bat.go = x; if (put.length === T.length){ S.busy = true; wait(S, .4, check); } }
  function light(done){ put.forEach(function(x, k){ wait(S, k * .17, function(){ x.l.cls("lan on"); lit = k + 1; H.snd.good(k); }); }); wait(S, put.length * .17 + .7, done); }
  function check(){ var o = put.map(function(x){ return x.k; });
    if (ok(o)){ if (!tries) first++; joy = S.t + .5; light(function(){ r.right = first; go(); }); r.seen++; r.add(tries ? 50 : 100, S.W / 2, S.H * .55); S.say("<b>" + esc(b.en) + "</b><br>" + (tries ? "There it is!" : "Beautiful!"), "yay"); return; }
    tries++; sad = S.t; S.slip(null); put.forEach(function(x){ x.l.shake(); });
    if (tries < 2){ S.say("<b>" + esc(b.en) + "</b><br>Not quite. One more try!", "oops"); wait(S, .9, function(){ put.forEach(function(x){ x.l.cls("tl"); }); put = []; S.busy = false; }); return; }
    r.missed.push(b); r.seen++; r.streak = 0; wait(S, .9, function(){ put = b.orders[0].map(function(k){ return T.filter(function(x){ return x.k === k; })[0]; }); light(function(){}); S.say((b.why ? md(b.why) : "This is the usual order."), "", "momonga", i < deck.length ? "Next" : "Finish", go); }); }
  function go(){ if (r.over) return; if (i >= deck.length){ r.secs = Math.round(secs); r.score += Math.max(0, 240 - r.secs); r.right = first; r.end(); } else round(); }
  G.begin = round; G.lay = lay; G.pick = function(n){ var f = T.filter(function(x){ return put.indexOf(x) < 0; }); if (f[n]) tap(f[n]); }; G.next = function(){ if (!b || S.busy) return null; var o = b.orders[0], k = o[put.length], x = T.filter(function(q){ return q.k === k; })[0]; return x && x.l.el; };
  G.step = function(dt){ if (b && !r.over) secs += dt; place(dt); if (bat.go){ bat.tx = bat.go.l.gx; bat.ty = bat.go.l.gy - 4; } if (S.t - joy > .2 && S.t - joy < .3) bat.go = null; if (!bat.go){ bat.tx = 22; bat.ty = gy + 12; } S.go(bat, dt, 190); };
  G.draw = function(g){ var W = S.W; g.drawImage(A.still(S, "night", function(){ nightBg(S, A, P, W, S.H, gy); }), 0, 0); A.use(g); var L = [], RW = ropes.length ? ropes : [[Math.max(26, Math.round(S.H * .15)), 20, 20, W - 40]];
    RW.forEach(function(q){ for (var x = 0; x < W; x += 2){ var u = x / W; A.box(x, q[0] - 9 + Math.sin(u * Math.PI) * 5, 2, 1, "#c98f5c"); } }); put.forEach(function(x){ A.box(x.l.gx, x.l.gy - x.l.ah() / 2 - 7, 1, 7, "#c98f5c"); }); [2, W - 5].forEach(function(x){ A.box(x, 12, 3, gy, "#6e4630"); });
    put.forEach(function(x, k){ if (k < lit) L.push([x.l.gx, x.l.gy, x.l.aw() * .7]); }); L.push([W - 22, 18, 24], [W / 2, gy + 14, 46]); if (S.t - sad < 1.1 && S.t > sad) L.pop(); A.light(S, .25, L); A.use(g);
    S.critter("momonga", lit && lit >= put.length ? "happy" : "rest", bat.x, bat.y + 8, {fx: false, shadow: false}); S.chick(S.t - sad < 1 ? "sad" : lit ? "cheer" : "rest", W / 2, S.H - 7); S.critter("owl", "rest", W - 20, S.H - 6, {fx: false}); A.use(g); r.draw(); };
  return G;
});

/* ================= 5. Listening Booth: the old radio in the barn ================= */
/* two lines that sound the same are never both on the list (よろしくお願いします and よろしくおねがいします). Many lines have no reading in the data, so a kanji stands for any kana there */
function kata(s){ return s.replace(/[ァ-ヶ]/g, function(c){ return String.fromCharCode(c.charCodeAt(0) - 0x60); }); }
function plainJ(s){ return kata(String(s || "").replace(/\[([^\]]*)\]\{([^}]*)\}/g, "$2").replace(/[\s、。！？!?,.「」『』・…〜～（）()]/g, "")); }
function readJ(x){ return plainJ(x[3] || x[0]); }
function rx(s){ return new RegExp("^" + s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/[一-龯々0-9０-９]+/g, function(m){ return "[ぁ-んー一-龯々0-9０-９]{" + 1 + "," + m.length * 4 + "}"; }) + "$"); }
LG.sameSound = function(a, b){ var p = [readJ(a), plainJ(a[0])], q = [readJ(b), plainJ(b[0])]; return p.some(function(x){ return q.some(function(y){ return x === y || /[一-龯]/.test(x) && rx(x).test(y) || /[一-龯]/.test(y) && rx(y).test(x); }); }); };
function grams(t){ t = plainJ(t); var b = {}, k; for (k = 0; k < t.length - 1; k++) b[t.substr(k, 2)] = 1; for (k = 0; k < t.length; k++) b[t[k]] = (b[t[k]] || 0) + .25; return b; }
LG.near = function(x, all){ var bx = grams(x[0]), nx = Object.keys(bx).length, out = []; all.filter(function(y){ return y[0] !== x[0] && Math.abs(y[0].length - x[0].length) < 14; }).map(function(y){ var by = grams(y[0]), s = 0, n = 0; for (var k in by){ n++; if (bx[k]) s += Math.min(bx[k], by[k]); } return [s / Math.max(1, Math.sqrt(n * nx)) - Math.abs(y[0].length - x[0].length) * .03 + (y[1] === x[1] ? .08 : 0) + Math.random() * .04, y]; }).sort(function(a, b){ return b[0] - a[0]; }).some(function(q){ if (![x].concat(out).some(function(z){ return LG.sameSound(z, q[1]); })) out.push(q[1]); return out.length > 2; }); return out; };
function voice(){ return document.querySelector("audio[data-voice]"); }
function talking(){ var v = voice(); return !!(v && !v.paused && !v.ended && v.readyState > 1); }
function quietMusic(){ if (root.AdvMusic) root.AdvMusic.stop(); }
function barnBg(S, A, P, W, H, wall){ P.barn({W: W, H: H}, wall); A.use(A.g()); A.ob(W - 40, 10, 24, 20, "#8fd0f0"); A.box(W - 29, 10, 1, 20, K); A.box(W - 40, 20, 24, 1, K); A.box(W - 40, 26, 24, 4, "#86c072"); A.hay(4, wall - 12); A.hay(14, wall - 24); }
function radio(S, A, x, y, on){ x = Math.round(x); y = Math.round(y); A.ob(x - 34, y, 68, 40, "#a5562e"); A.box(x - 34, y, 68, 3, "#d9844a"); A.box(x - 34, y + 36, 68, 4, "#7a3a1e"); A.ob(x - 28, y + 9, 30, 22, "#e8c890"); for (var i = 0; i < 7; i++) A.box(x - 26 + i * 4, y + 11, 2, 18, "#a87a48"); A.ob(x + 8, y + 9, 20, 8, on ? "#ffe9a0" : "#5a4a3a"); var n = on && !S.rm ? 10 + Math.round(Math.sin(S.t * 5) * 6) : 6; A.box(x + 8 + n, y + 9, 1, 8, "#d9412c"); [[13, 25], [23, 25]].forEach(function(k){ A.disc(x + k[0], y + k[1], 4, 4, K); A.disc(x + k[0], y + k[1], 3, 3, "#f0d070"); }); A.box(x + 30, y - 16, 1, 16, "#8a8f9e"); A.box(x + 29, y - 18, 3, 3, "#c8ccd8"); A.box(x - 28, y + 41, 6, 3, K); A.box(x + 22, y + 41, 6, 3, K);
  if (on) [0, 1, 2].forEach(function(k){ var u = S.rm ? .3 + k * .25 : (S.t * 1.1 + k / 3) % 1, d = 40 + u * 24, h = 6 + u * 14; A.g().globalAlpha = 1 - u; for (var s = -1; s < 2; s += 2) for (var q = -h; q <= h; q += 2) A.box(x + s * (d + Math.sqrt(Math.max(0, 1 - q * q / (h * h))) * 5), y + 20 + q, 2, 2, "#fff0b0"); A.g().globalAlpha = 1; }); }
add("listen", ["Listening Booth", "What does the radio say?"], function(S, st, H){
  var A = H.A, P = H.P, lv = LG.lv("listen", "N5"), all = (root.JPL || []).filter(function(x){ return x[2] === lv && x[0].length <= 30; }), deck = shuffle(all).slice(0, 10), i = 0, x = null, L = [], pick = null, plays = 0, sad = -9, joy = -9, wall = 0, top = 0, bP, bS, G = {yay: ""}, r = run(S, st, {n: deck.length}), heardAt = -9;
  quietMusic(); big(S); S.who = "hen"; S.ask("Listen to the radio. Which line did you hear?"); bP = S.lab("<span>▶ Play</span>", "btn2", function(){ play(); }, "Play the line"); bS = S.lab("<span>Slow</span>", "btn2 q", function(){ play(.7); }, "Play the line slowly");
  function play(rate){ if (!x) return; if (!rate) plays++; heardAt = S.t; if (ICA.say("ja", x[0]) === false){ ICA.toast("That clip isn’t available offline."); return; } var v = voice(); if (v && rate){ v.playbackRate = rate; } bP.html("<span>▶ Again</span>"); lay(); }
  function lay(){ var h = S.H < 300; big(S); wall = h ? 62 : 78; var by = h ? 58 : 74; bP.fit(); bS.fit(); bP.at(S.W / 2 - bS.aw() / 2 - 4, by); bS.at(S.W / 2 + bP.aw() / 2 + 4, by); top = by + 13; var g = (S.floor() - top - (S.floor() < S.H ? 4 : 26)) / 4; L.forEach(function(q, k){ q.l.el.style.width = Math.floor((S.W - 14) * S.z) + "px"; q.l.fit(S.W - 14); q.y = top + g * (k + .5); q.l.at(S.W / 2, q.y); }); }
  function round(){ L.forEach(function(q){ q.l.off(); }); L = []; pick = null; S.busy = false; plays = 0; x = deck[i++]; bP.html("<span>▶ Play</span>"); shuffle([x].concat(LG.near(x, all))).forEach(function(y, k){ var q = {y: y, ok: y === x}; q.l = S.lab('<span lang="ja">' + esc(y[0]) + "</span>", "ans", function(){ tap(q); }, y[0]); L.push(q); }); lay(); r.hud(); wait(S, .35, function(){ if (!r.over && !pick) play(); }); }
  function tap(q){ if (pick || r.over) return; pick = q; S.busy = true; if (q.ok){ joy = S.t; q.l.cls("ans good"); r.good(plays <= 1 ? 100 : 70, S.W / 2, q.y - 10); if (x[4]) S.say("<b>" + esc(x[4]) + "</b>", "yay"); wait(S, x[4] ? 1.3 : .8, go); } else { sad = S.t; q.l.cls("ans bad"); q.l.shake(); r.bad(x); L.forEach(function(z){ if (z.ok) z.l.cls("ans good"); }); play(.8); S.say("It was the green one. Listen once more." + (x[4] ? "<br><b>" + esc(x[4]) + "</b>" : ""), "oops", "hen", i < deck.length ? "Next" : "Finish", go); lay(); } }
  function go(){ if (r.over) return; if (i >= deck.length) r.end(); else round(); }
  G.begin = round; G.lay = lay; G.pick = function(n){ if (L[n] && !S.busy) tap(L[n]); }; G.next = function(){ var q = L.filter(function(z){ return z.ok; })[0]; return q && !pick ? q.l.el : null; };
  G.step = function(){}; G.stop = function(){ try { ICA.stopAudio(); } catch(e){} };
  G.draw = function(g){ g.drawImage(A.still(S, "barn", function(){ barnBg(S, A, P, S.W, S.H, wall); }), 0, 0); A.use(g); var h = S.H < 300; radio(S, A, S.W / 2, h ? 5 : 16, talking() || S.t - heardAt < 1.2); S.critter("hen", S.t - joy < 1 ? "happy" : "rest", 22, wall + 2, {fx: false}); S.chick(S.t - sad < 1.2 ? "sad" : S.t - joy < 1 ? "cheer" : "rest", S.W - 22, wall + 3); S.critter("baby0", "rest", S.W - 18, S.H - 5, {fx: false}); A.use(g); r.draw(); };
  return G;
});

/* ================= 6. Echo Booth: call across the valley, and Kinako's echo comes back =================
   The speech check is the browser's own (ja-JP). The microphone is never held open while it listens (Android Chrome and iPads need it free); a recording takes it and lets it go.
   Without a speech check: record yourself, compare, mark it yourself. Recordings never leave the device. */
var SR = root.SpeechRecognition || root.webkitSpeechRecognition || null, SHARE = !/Android/i.test(navigator.userAgent) && !(navigator.maxTouchPoints > 1 && /Macintosh|iPad/.test(navigator.userAgent));
function jnum(n){ n = +n; if (!n) return "零"; var d = "一二三四五六七八九", out = ""; [["千", 1000], ["百", 100], ["十", 10]].forEach(function(x){ var q = Math.floor(n / x[1]); if (q){ out += (q > 1 ? d[q - 1] : "") + x[0]; n -= q * x[1]; } }); return out + (n ? d[n - 1] : ""); }
var VOW = {"あ": "あかさたなはまやらわがざだばぱゃ", "い": "いきしちにひみりぎじぢびぴ", "う": "うくすつぬふむゆるぐずづぶぷゅ", "え": "えけせてねへめれげぜでべぺ", "お": "おこそとのほもよろをごぞどぼぽょ"};
LG.norm = function(s){ s = kata(String(s || "").replace(/\[([^\]]*)\]\{[^}]*\}/g, "$1").replace(/[0-9０-９]+/g, function(m){ m = m.replace(/[０-９]/g, function(c){ return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }); return m.length < 5 ? jnum(m) : m; }).replace(/[\s、。！？!?,.「」『』・…〜～]/g, "")); return s.replace(/ー/g, function(m, i){ var p = s[i - 1] || ""; for (var v in VOW) if (VOW[v].indexOf(p) > -1) return v; return ""; }); };
LG.sim = function(a, b){ a = LG.norm(a); b = LG.norm(b); if (!a || !b) return 0; var p = new Array(b.length + 1).fill(0), i, j; for (i = 1; i <= a.length; i++){ var prev = 0; for (j = 1; j <= b.length; j++){ var tmp = p[j]; p[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(p[j], p[j - 1]); prev = tmp; } } return 2 * p[b.length] / (a.length + b.length); };
function reading(x){ return x[3] ? x[3].replace(/\[[^\]]*\]\{([^}]*)\}/g, "$1") : x[0]; }
function valley(S, A, P, W, H, gy){ P.sky({W: W, H: H}, ["#8fd0f0", "#a6daf3", "#bde3f6", "#d1ecf8", "#e3f4fb"], gy); var mh = Math.max(1, Math.min(2.4, gy / 130)); [[-30, 110, 74 * mh, "#9fb4cc"], [W * .38, 120, 88 * mh, "#b0c4d8"], [W * .7, 110, 66 * mh, "#94aac4"]].forEach(function(m){ for (var i = 0; i < m[2]; i++){ var w = i * .8; A.box(m[0] + m[1] / 2 - w, gy - m[2] + i, w * 2, 1, i < 11 + (i * 7) % 5 ? "#fffcf8" : m[3]); } }); P.hill(-40, gy + 6, W * .75, 34, "#86c072"); P.hill(W * .45, gy + 6, W * .8, 40, "#7ab567"); P.lawn({W: W, H: H}, gy, H); }
add("echo", ["Echo Booth", "Call across the valley"], function(S, st, H){
  var A = H.A, P = H.P, lv = LG.lv("echo", "N5"), hide = LG.md("echo", "show") === "hide", pool = (root.JPL || []).filter(function(x){ return x[2] === lv && (x[3] || !/[一-龯]/.test(x[0])) && !/(読み|書き|聞き|聞い|入力し|答え|選び|言い|練習し|確認し)ましょう/.test(x[0]) && LG.norm(x[0]).length <= 26; }), deck = shuffle(pool).slice(0, 8), i = 0, x = null, tries = 0, done = false, rec = null, stream = null, mine = null, sr = null, fails = 0, can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && root.MediaRecorder), board, B = {}, pct = -1, call = -9, joy = -9, sad = -9, dead = false, gy = 0, G = {yay: ""}, r = run(S, st, {n: deck.length});
  quietMusic(); big(S); S.who = "shiba"; S.ask("I say it, you call it back across the valley!"); board = S.lab("<span>…</span>", "say");
  B.listen = S.lab("<span>▶ Listen</span>", "btn2 q", play, "Listen to the line"); if (SR) B.say = S.lab("<span>🎤 Say it</span>", "btn2", say, "Say it"); if (can) B.rec = S.lab("<span>⏺ Record</span>", "btn2 q", record, "Record yourself"); B.skip = S.lab("<span>Skip</span>", "btn2 q", function(){ miss(); next(); }, "Skip this line");
  function lay(){ big(S); board.fit(S.W - 12); var bt = Math.max(8, Math.round((S.H - 230) * .28)); board.at(S.W / 2, bt + board.ah() / 2); var L = [B.listen, B.say, B.rec, B.skip].filter(Boolean); L.forEach(function(l){ l.fit(); }); var f = flow(L, 0, S.W - 12, 7, S.W), y = Math.min(S.H - 48 - f.y, bt + board.ah() + 16); f.forEach(function(q){ q[0].at(q[1], y + q[2]); }); gy = S.H - 26; }
  function show(open){ board.html(hide && !open ? "<span>Ears only</span><small>Listen, then say it</small>" : '<span lang="ja">' + md(x[3] || x[0]) + "</span>" + (x[4] ? "<small>" + esc(x[4]) + "</small>" : "")); lay(); }
  function play(){ if (!x) return; if (ICA.say("ja", x[0]) === false) ICA.toast("That clip isn’t available offline."); }
  function nextB(){ return i < deck.length ? "Next line" : "Finish"; }
  function cmp(){ return mine ? '<span class="lgcmp"><button type="button" class="adv-next no" data-eo>▶ Kinako</button><button type="button" class="adv-next no" data-ey>▶ You</button></span>' : can && !SHARE && SR ? "<br><small>To hear yourself, tap Record and say it again.</small>" : ""; }
  function self(){ return '<span class="lgcmp"><button type="button" class="adv-next" data-ok>I said it</button><button type="button" class="adv-next no" data-ag>Once more</button></span>'; }
  function tell(h, mood, nx){ S.say(h, mood, "shiba", nx || null, next); var p = document.querySelector(".adv-bub p"); [["[data-eo]", play], ["[data-ey]", function(){ if (mine) new Audio(mine).play().catch(function(){}); }], ["[data-ok]", function(){ win(50, "<b>Nice!</b>"); }], ["[data-ag]", function(){ tries++; play(); }]].forEach(function(q){ var b = p.querySelector(q[0]); if (b) b.onclick = function(e){ e.stopPropagation(); q[1](); }; }); }
  function miss(){ if (done) return; done = true; r.bad(x); }
  function win(p, h){ if (done) return; done = true; joy = S.t; r.good(p, S.W / 2, S.H * .5); show(true); tell(h + cmp(), "yay", nextB()); }
  function round(){ tries = 0; done = false; pct = -1; if (mine) URL.revokeObjectURL(mine); mine = null; x = deck[i++]; S.busy = false; show(false); r.hud(); tell(SR ? "Listen, then call it back!" : can ? "Listen. Then tap Record, say the line, and compare." : "Listen, and say the line out loud. How did it go?" + self(), ""); wait(S, .3, function(){ if (!dead) play(); }); }
  function next(){ stopAll(); if (r.over) return; if (i >= deck.length) r.end(); else round(); }
  function say(){ if (sr || done) return; stopRec(); try { ICA.stopAudio(); } catch(e){} sr = new SR(); sr.lang = "ja-JP"; sr.interimResults = false; sr.maxAlternatives = 4; var got = false, err = null, side = SHARE && can ? sideRec() : null; B.say.cls("btn2 rec"); B.say.html("<span>🎤 Listening…</span>"); lay(); call = S.t;
    sr.onresult = function(e){ got = true; judge([].map.call(e.results[0], function(z){ return z.transcript; })); }; sr.onerror = function(e){ err = e && e.error || "error"; }; sr.onend = function(){ sr = null; if (dead) return; B.say.cls("btn2"); B.say.html("<span>🎤 Say it</span>"); lay(); if (side) side.stop(); if (!got) fail(err || "no-speech"); };
    try { sr.start(); } catch(e){ sr = null; B.say.cls("btn2"); B.say.html("<span>🎤 Say it</span>"); lay(); fail("start-failed"); } }
  function judge(alts){ if (dead || done) return; fails = 0; var best = 0, heard = alts[0] || ""; alts.forEach(function(a){ var s = Math.max(LG.sim(a, x[0]), LG.sim(a, reading(x))); if (s > best){ best = s; heard = a; } }); pct = best; call = S.t; tries++; var h = '<br>I heard: <b lang="ja">' + esc(heard) + "</b> · " + Math.round(best * 100) + "%";
    if (best >= .8) return win(tries === 1 ? 100 : 70, "<b>What a clear echo!</b>" + h); sad = S.t; S.slip(null); show(true); tell((best >= .55 ? "<b>Close!</b> Listen once more, then try again." : "<b>The echo got lost.</b> Listen again, then try.") + h + cmp() + (/[一-龯]/.test(x[0]) ? "" : "<br><small>I write what I hear in kanji, so lines in kana can look less close than they are. If yours matched, mark it yourself.</small>" + self()), "oops", tries >= 2 ? nextB() : null); }
  function fail(e){ fails++; tries++; tell((e === "not-allowed" || e === "service-not-allowed" ? "The microphone is blocked. Allow it for this site in your browser’s settings, then try again." : e === "network" ? "The speech check needs the internet. You can tap Record and compare by ear." : e === "audio-capture" || e === "aborted" ? "The microphone was busy. Wait a moment and try again." : e === "language-not-supported" ? "This browser can’t check Japanese. Tap Record and compare by ear." : "I didn’t hear anything. Come closer to the microphone!") + (fails >= 2 ? self() : ""), "oops"); }
  function record(){ if (rec && rec.state === "recording"){ rec.stop(); return; } if (sr) try { sr.abort(); } catch(e){} try { ICA.stopAudio(); } catch(e){}
    navigator.mediaDevices.getUserMedia({audio: true}).then(function(ms){ if (dead){ ms.getTracks().forEach(function(t){ t.stop(); }); return; } stream = ms; var ch = []; try { rec = new MediaRecorder(ms); } catch(e){ release(); tell("Recording doesn’t work in this browser.", "oops"); return; } call = S.t; rec.ondataavailable = function(e){ if (e.data.size) ch.push(e.data); };
      rec.onstop = function(){ release(); if (dead) return; B.rec.cls("btn2 q"); B.rec.html("<span>⏺ Again</span>"); lay(); if (mine) URL.revokeObjectURL(mine); mine = ch.length ? URL.createObjectURL(new Blob(ch, {type: rec.mimeType || "audio/webm"})) : null; show(true); if (!mine) tell("Nothing was recorded. Try again.", "oops"); else tell("Listen to both. How close was it?" + cmp() + (done ? "" : self()), "", done ? nextB() : null); };
      rec.start(); B.rec.cls("btn2 rec"); B.rec.html("<span>⏹ Stop</span>"); lay(); setTimeout(function(){ if (rec && rec.state === "recording") rec.stop(); }, Math.min(10, Math.max(4, 2 + LG.norm(x[0]).length * .32)) * 1000); }).catch(function(){ if (!dead) tell("The microphone is blocked. Allow it for this site in your browser’s settings, then try again.", "oops"); }); }
  /* a quiet recording beside the speech check, where the device allows both */
  function sideRec(){ var t = {ch: [], off: false}; navigator.mediaDevices.getUserMedia({audio: true}).then(function(ms){ t.ms = ms; function end(){ ms.getTracks().forEach(function(k){ k.stop(); }); } if (t.off || dead) return end(); try { t.r = new MediaRecorder(ms); } catch(e){ return end(); } t.r.ondataavailable = function(e){ if (e.data.size) t.ch.push(e.data); }; t.r.onstop = function(){ end(); if (dead || !t.ch.length) return; if (mine) URL.revokeObjectURL(mine); mine = URL.createObjectURL(new Blob(t.ch, {type: t.r.mimeType || "audio/webm"})); var p = document.querySelector(".adv-bub p"); if (p && !p.querySelector("[data-ey]") && /%/.test(p.textContent)){ p.insertAdjacentHTML("beforeend", cmp()); p.querySelector("[data-eo]").onclick = play; p.querySelector("[data-ey]").onclick = function(){ new Audio(mine).play().catch(function(){}); }; } }; t.r.start(); }).catch(function(){}); t.stop = function(){ t.off = true; setTimeout(function(){ try { if (t.r && t.r.state === "recording") t.r.stop(); else if (t.ms) t.ms.getTracks().forEach(function(k){ k.stop(); }); } catch(e){} }, 250); }; return t; }
  function release(){ try { if (stream) stream.getTracks().forEach(function(t){ t.stop(); }); } catch(e){} stream = null; }
  function stopRec(){ try { if (rec && rec.state === "recording") rec.stop(); } catch(e){} }
  function stopAll(){ if (!done && x){ miss(); } if (sr) try { sr.abort(); } catch(e){} stopRec(); release(); }
  G.begin = round; G.lay = lay; G.next = function(){ return B.skip.el; }; G.win = win; G.judge = judge; G.stop = function(){ dead = true; if (sr) try { sr.abort(); } catch(e){} stopRec(); release(); if (mine) URL.revokeObjectURL(mine); try { ICA.stopAudio(); } catch(e){} };
  G.step = function(){}; G.draw = function(g){ var W = S.W, k, on = talking(), you = !!sr || rec && rec.state === "recording"; g.drawImage(A.still(S, "valley", function(){ valley(S, A, P, W, S.H, gy); }), 0, 0); A.use(g);
    S.critter("shiba", S.t - joy < 1.5 ? "happy" : "rest", W - 26, S.H - 9, {flip: true, fx: false}); S.chick(S.t - sad < 1.2 ? "sad" : S.t - joy < 1.5 ? "cheer" : you ? "happy" : "rest", 24, S.H - 8); A.use(g);
    function rings(x0, d, n, c){ for (k = 0; k < n; k++){ var u = S.rm ? .2 + k * .2 : (S.t * .9 + k / n) % 1, X = x0 + d * (12 + u * (W * .5)), h = 5 + u * 13; g.globalAlpha = 1 - u * .8; for (var q = -h; q <= h; q += 2) A.box(X + d * Math.sqrt(1 - q * q / (h * h + 1)) * 6, S.H - 18 + q * .7, 2, 2, c); } g.globalAlpha = 1; }
    if (on) rings(W - 32, -1, 4, "#ffffff"); if (you) rings(30, 1, 4, "#ffd65c"); if (pct >= 0 && S.t - call < 2.4) rings(W / 2, -1, Math.max(1, Math.round(pct * 5)), pct >= .8 ? "#ffd65c" : "#e8eef6"); r.draw(); };
  return G;
});

/* ================= 7. Beat Challenge: Cocoa's barn band plays, and you say each word on the beat =================
   Timings: the owner's own labels from her first version; the song was made for them (dev/music/beat/make_final.py). Everything runs off the song's clock, so it stays in time at any speed. */
var BEAT = {intro: 2.496584, sets: [2.808657, 8.045562, 13.277910, 18.537594, 23.781332, 29.020514], out: 34.266065, per: 8, beats: [
  5.41459, 5.745011, 6.067769, 6.399148, 6.723822, 7.049454, 7.379396, 7.702761, 10.658849, 10.98927, 11.312029, 11.643407, 11.968081, 12.293713, 12.623655, 12.94702, 15.906567, 16.236988, 16.559747, 16.891125, 17.215799, 17.541431, 17.871373, 18.194738,
  21.153768, 21.484189, 21.806947, 22.138326, 22.463, 22.788632, 23.118574, 23.441939, 26.397594, 26.728014, 27.050773, 27.382152, 27.706826, 28.032458, 28.3624, 28.685764, 31.63795, 31.96837, 32.291129, 32.622508, 32.947182, 33.272814, 33.602756, 33.92612]};
LG.BEAT = BEAT;
var song = null, BAND = ["poodle", "pig", "duck", "cat1"];
function stageBg(S, A, P, W, H, y){ P.barn({W: W, H: H}, H); A.use(A.g()); A.ob(0, y, W, H - y, "#b07a50"); for (var i = 0; i < W; i += 18) A.box(i, y + 2, 1, H - y, "#8c5c3e"); A.box(0, y, W, 3, "#dcae7c"); for (i = 0; i < 7; i++){ A.box(i * 7, 0, 6, y + 3 - i * 6, i % 2 ? "#b84a34" : "#d9644a"); A.box(W - i * 7 - 6, 0, 6, y + 3 - i * 6, i % 2 ? "#b84a34" : "#d9644a"); } A.box(0, 0, W, 6, "#b84a34"); }
/* the band; lit = the beat (whose turn it is: piano, drum, trumpet, banjo; the song does the same), 9 = everybody */
function band(S, A, W, y, lit){ var X = [.16, .39, .62, .85].map(function(f){ return Math.round(W * f); }), up = [0, 1, 2, 3].map(function(k){ return !S.rm && (lit === 9 ? (Math.floor(S.t * 6) + k) % 2 : lit >= 0 && lit % 4 === k) ? 5 : 0; }), d, i, h;
  BAND.forEach(function(n, k){ S.cr2(n, lit === 9 || (lit >= 0 && lit % 4 === k) ? "happy" : "rest", X[k], y - up[k], {fx: false, flip: k > 2, phase: k}); }); A.use(S.g);
  d = X[1]; A.ob(d - 9, y - 2, 18, 9, "#d9644a"); A.box(d - 9, y - 2, 18, 2, "#fff3d6"); A.box(d - 9, y + 5, 18, 2, "#ffd65c");
  d = X[0]; A.ob(d - 14, y, 28, 7, "#5a3826"); for (i = 0; i < 9; i++) A.box(d - 13 + i * 3, y, 2, 4, "#fffcf0");
  d = X[2]; h = y - up[2] - 15; i = W < 150 ? 6 : 9; A.ob(d + 11, h, i, 3, "#ffd65c"); A.ob(d + 11 + i, h - 2, 3, 7, "#ffd65c"); A.box(d + 14, h + 3, 3, 2, "#e0a030");
  d = X[3]; h = y - up[3]; A.ob(d - 26, h - 2, 13, 2, "#8c5c3e"); A.ob(d - 13, h - 6, 9, 11, "#a5562e"); A.ob(d - 14, h - 5, 11, 9, "#a5562e"); A.box(d - 13, h - 5, 9, 9, "#a5562e"); A.box(d - 12, h - 3, 7, 5, "#fff3d6"); A.box(d - 11, h - 4, 5, 7, "#fff3d6"); A.box(d - 14, h - 1, 7, 1, "#8c5c3e"); }
add("beat", ["Beat Challenge", "Say it on the beat!"], function(S, st, H){
  var A = H.A, P = H.P, BS = root.BeatSets, words = BS.get(LG.lv("beat", "num"))[1], recall = LG.md("beat", "read") === "recall", speed = BS.speed(), rows = [], shown = -1, lit = -1, L = [], over = false, sy = 0, by = 0, cy = 0, G = {yay: ""}, a, r = run(S, st, {n: 6, quiet: true});
  quietMusic(); big(S); S.who = "poodle"; S.ask("Eight pictures, one beat each.<br>When a card lights up, <b>say it out loud!</b>"); S.cr2 = function(n, m, x, y, k){ S.critter(n, m, x, y, k); };
  for (var q = 0; q < 6; q++){ var row = [], prev = -1; for (var b = 0; b < 8; b++){ var k, g = 0; do { k = Math.floor(Math.random() * words.length); } while (k === prev && ++g < 8); prev = k; row.push(words[k]); } rows.push(row); }
  if (song && song.file !== (LG.song || "")) song = null; if (!song){ song = new Audio(LG.song || "barn_dance.mp3"); song.file = LG.song || ""; } a = song; a.preservesPitch = a.mozPreservesPitch = a.webkitPreservesPitch = true; a.pause(); try { a.currentTime = 0; } catch(e){}
  function vol(){ a.volume = clamp(AFX.musicVol(), 0, 1); a.muted = !AFX.soundOn() || !!ICA.load().settings.advMute; }
  function start(){ vol(); a.playbackRate = speed; a.play().catch(function(){ S.say("Tap here to start the band!", "", "poodle", "Start", function(){ a.play().catch(function(){}); }); }); if (a.muted) ICA.toast("Sound is off. Turn it on to hear the beat."); }
  a.onerror = function(){ ICA.toast("The song didn’t load. Check your connection."); };
  function lay(){ big(S); var w = (S.W - 10) / 4, fl = S.floor() - 16 / S.z, h = Math.min(104, (fl - 57) / 2), room; sy = Math.min(fl - 37, h * 2 + 32); room = fl - 37 - sy; sy = Math.round(sy); by = Math.round(sy + 24 + room * .4); cy = Math.round(Math.min(fl - 3, by + 10 + room * .3)); L.forEach(function(l, k){ l.el.style.width = Math.floor((w - 5) * S.z) + "px"; l.el.style.height = Math.floor((h - 6) * S.z) + "px"; l.fit(); l.at(5 + w * (k % 4 + .5), 14 + h * ((k >> 2) + .5)); }); }
  function cards(n){ L.forEach(function(l){ l.off(); }); L = rows[n].map(function(w){ return S.lab('<i aria-hidden="true">' + BS.pic(w[0]) + "</i>" + (recall ? "" : '<span lang="ja">' + esc(w[1]) + "</span>") + "<small>" + esc(w[2]) + "</small>", "bc"); }); lay(); r.seen = n; r.hud(); }
  G.begin = start; G.lay = lay; G.next = function(){ return null; }; G.stop = function(){ a.pause(); }; G.song = a;
  G.step = function(){ if (over) return; vol(); if (document.hidden){ a.pause(); return; } var t = a.currentTime, n = -1, i, c = 0; if (t >= BEAT.out || a.ended){ over = true; joyEnd(); return; } for (i = 0; i < 6; i++) if (t >= BEAT.sets[i]) n = i; if (n < 0) return; if (n !== shown){ shown = n; lit = -1; cards(n); } for (i = 0; i < 8; i++) if (BEAT.beats[n * 8 + i] <= t) c = i + 1; if (c - 1 !== lit){ lit = c - 1; L.forEach(function(l, k){ l.cls("bc" + (k < c ? " lit" : "")); }); if (lit >= 0) S.burst(L[lit].x, L[lit].y - 14, ["#ffd65c", "#fffcf0"], 5); } };
  function joyEnd(){ var s = ICA.load().arcade; s.beatPlays = (s.beatPlays || 0) + 1; ICA.save(); r.seen = 6; r.right = 6; r.big = "GREAT SHOW!"; r.over = true; S.busy = true; wait(S, 2.5 / speed, function(){ a.pause(); H.snd.cheer(); st.out(r); S.skip(); }); }   /* the last notes of the song ring out first */
  document.addEventListener("visibilitychange", function vis(){ if (over || LG.cur !== G) return document.removeEventListener("visibilitychange", vis); if (!document.hidden && shown > -1) a.play().catch(function(){}); });
  G.draw = function(g){ g.drawImage(A.still(S, "stage", function(){ stageBg(S, A, P, S.W, S.H, sy); }), 0, 0); A.use(g); band(S, A, S.W, by, over ? 9 : lit); S.chick(over ? "cheer" : lit >= 0 ? "happy" : "rest", S.W / 2, cy, {dy: !over && lit >= 0 && lit % 2 && !S.rm ? 3 : 0}); A.use(g); r.draw(); };
  return G;
});

/* ---------- misses go to the Kanji Lab and to "My missed ones", as before; "I knew this" takes them back ---------- */
var snaps = {};
LG.fresh = function(){ snaps = {}; };
LG.miss = function(it){ var sn = JG.miss(ICA.load(), it.key, Date.now()); if (!snaps[it.key]) snaps[it.key] = sn; ICA.save(); };
LG.unmiss = function(key){ if (!snaps[key]) return; JG.unmiss(ICA.load(), key, snaps[key]); delete snaps[key]; ICA.save(); };
LG.DRAW = {rainBg: rainBg, streaks: streaks, dropArt: dropArt, umbrella: umbrella, BLUE: BLUE, nightBg: nightBg, barnBg: barnBg, radio: radio, valley: valley, stageBg: stageBg, band: band};
LG.stop = function(){ if (LG.cur && LG.cur.stop) LG.cur.stop(); LG.cur = null; };
document.addEventListener("keydown", function(e){ if (!document.querySelector(".adv") || !LG.cur || !LG.cur.pick || e.altKey || e.ctrlKey || e.metaKey) return; var n = +e.key; if (n >= 1 && n <= 9){ e.preventDefault(); LG.cur.pick(n - 1); } });
root.LangGames = LG;
})(window);
