/* The map on the game system (24 Dec 2026, owner's idea): one map for each unit, one stop for each lesson that has games. The chick walks to a stop, the unit's guide comes along,
   and when a stop is cleared an animal moves in beside it. Two looks: the farm, and the night market of Japanese Foundations (stalls that open, Ponzu's trick between the stops).
   Everything it needs is in S.cfg.map, made by AdvLink.map (shared/advlink.js):
     {id, name, guide, stops: [{id, n, title, short, names, open, steps()}], boss: null | {who, after, steps()}, mem: {clear, boss, at}, save(), load(stop) -> promise, won(stop, result) -> tickets as HTML,
      back: "Back to the lesson" | "", read(stop) (opens the lesson of a stop that is still closed, or null)}
   A step {kind: "map", go: stop id} walks there by itself; {kind: "map", won: stop} is the way back from a game. */
(function(root){
"use strict";
/* Flóki and Dúna (bluedog, hstoat) are the owner's own: never a guide, a host, a boss or somebody who moves in, only seen in the background now and then (owner, 24 Dec). On every third map one of them rests in the grass. */
/* who moves in: over all units everybody comes up about equally often. GUIDES = the animals that are not the host of a game */
var GUIDES = ["pig", "sheep", "goose", "beaver", "river", "golden", "moonbear", "cat0", "stoat", "hen", "kuroshiba", "fox", "rabbit", "poodle", "squirrel", "wolf", "frog", "pyrenees", "hedgehog", "cat2", "ermine", "uribo", "husky", "shimaenaga", "cat1", "rabbitw"];
var HOMES = ["pig", "cow", "goose", "cat0", "beaver", "frog", "squirrel", "golden", "rabbit", "owl", "stoat", "corgi", "moonbear", "duck", "poodle", "cat1", "fox", "hedgehog", "pyrenees", "otter", "kuroshiba", "hen", "redpanda", "collie", "ermine", "uribo", "wolf", "shimaenaga", "dachshund", "rabbitw", "river", "bear", "cat2", "husky", "sheep", "shiba", "tanuki"];
function no(id){ var m = /^([a-z])(\d+)u(\d+)/.exec(id) || [0, "a", 1, 1]; return (m[1].charCodeAt(0) * 3 + m[2] * 17) + +m[3]; }
function guideOf(id, not){ if (id === "e3u3") return "shiba"; var w = GUIDES[no(id) % GUIDES.length]; return w === not ? GUIDES[(no(id) + 7) % GUIDES.length] : w; }
function homesOf(id, n, not){ var L = HOMES.filter(function(w){ return not.indexOf(w) < 0; }), o = no(id) * 8, out = []; for (var i = 0; i < n; i++) out.push(L[(o + i) % L.length]); return out; }
var WET = {frog: 1, duck: 1, otter: 1, goose: 1, beaver: 1, river: 1};

root.Adventure.add("map", {guide: guideOf, homes: homesOf, make: function(S, st, H){
  var A = H.A, K = H.K, P = H.P, snd = H.snd, clamp = H.clamp, md = H.md, M = S.cfg.map, mkt = H.mk(S), WD = !mkt && root.MapWorlds && root.MapWorlds[M.world] || null, mem = M.mem, G = {}, stage = S.g.canvas.parentNode, live = true, scene = [], sea = !!(WD && WD.deck);
  /* the harbor (owner, 24 Dec 18:29: no animal ever walks on water): newcomers come in a rowing boat, the guide stays on the boards, a visitor has a sandbank */
  function boat(x, y, d){ x = Math.round(x); y = Math.round(y); A.disc(x, y + 2, 19, 3, "#a8dcef"); for (var i = 0; i < 8; i++){ var w = 17 - i * i * .16; A.box(x - w - 1, y - 6 + i, w * 2 + 2, 1, K); A.box(x - w, y - 6 + i, w * 2, 1, i < 2 ? "#fff6e0" : i < 5 ? "#c0503c" : "#9e3a2a"); } A.box(x - 18, y - 7, 36, 1, K); A.box(x + d * 17 - (d < 0 ? 2 : 0), y - 10, 3, 4, K); A.box(x - 9, y - 1, 1, 6, "#8c5c3e"); A.box(x + 8, y - 1, 1, 6, "#8c5c3e"); }
  var places = [], pt = [], spot = [], labs = [], trail = [], me = {x: 0, y: 0, d: 1, way: [], v: 74}, cam = 0, camT = null, VH = 0, STEP = mkt ? 62 : 60, HEAD = mkt ? 34 : WD ? WD.endH + 6 : 78, arrive = null, stepN = 0;
  M.stops.forEach(function(s, i){ if (M.boss && i === M.boss.after) places.push({boss: 1}); places.push({s: s, i: i}); });
  var cam3 = !mkt && no(M.id) % 3 === 0 ? no(M.id) % 2 ? "bluedog" : "hstoat" : null, rest = null;
  var homes = homesOf(M.id, M.stops.length, [M.guide, M.boss && M.boss.who, M.chief]), new1 = st.won && !st.won.boss && st.fresh ? st.won.id : null;
  function cleared(p){ return p.boss ? mem.boss > 0 : !!mem.clear[p.s.id]; }
  function nClear(){ return M.stops.filter(function(s){ return mem.clear[s.id]; }).length; }
  function open(p){ return p.boss ? mem.boss > 0 || nClear() >= M.boss.after : p.s.open || !!mem.clear[p.s.id]; }
  function idx(id){ for (var i = 0; i < places.length; i++) if (places[i].boss ? id === "boss" : places[i].s.id === id) return i; return -1; }
  function off(){ live = false; stage.style.touchAction = ""; ["pointerdown", "pointermove", "pointerup", "pointercancel"].forEach(function(k){ stage.removeEventListener(k, drag); }); stage.removeEventListener("click", noClick, true); stage.onwheel = null; }

  /* ---------- the ground, painted once ---------- */
  function seg(a, b, fn){ for (var k = 0; k <= 34; k++){ var u = k / 34, e = u * u * (3 - 2 * u); fn(Math.round(a.x + (b.x - a.x) * e), Math.round(a.y + (b.y - a.y) * u)); } }
  function each(fn){ for (var i = 0; i < pt.length - 1; i++) seg(pt[i], pt[i + 1], fn); seg({x: pt[0].x + 6, y: VH + 76}, pt[0], fn); if (!mkt){ var e = pt[pt.length - 1]; seg(e, goal(), fn); } }
  /* the path goes all the way to the house at its end */
  function goal(){ return {x: S.W / 2, y: Math.min(pt[pt.length - 1].y - 14, WD ? WD.endH - 2 : 60)}; }
  function sideOf(i){ var d = pt[i].x > S.W / 2 ? 1 : -1; return spot[i] && spot[i].d === d ? -d : d; }
  function land(q){ var W = S.W, i, x, y, used = []; if (WD){ A.use(q); H.CP.use(q); WD.ground(A, H.CP, W, VH + 64); } else for (y = 0; y < VH + 64; y += 20) for (x = 0; x < W; x += 20) H.CP.grass(x, y, x + 7);
    (WD ? WD.path : mkt ? [["#7da85e", 13, 10], ["#a88a58", 12, 9], ["#b89a66", 11, 8]] : [["#8fbf73", 14, 11], ["#b08a56", 12, 9]]).forEach(function(s){ each(function(x, y){ A.disc(x, y, s[1], s[2], s[0]); }); });
    if (WD && WD.deck) pt.forEach(function(p, i){ var X = Math.round(p.x + sideOf(i) * 27), y; A.disc(X, p.y + 5, 19, 8, "#3f86ad"); A.ob(X - 18, p.y - 5, 36, 14, "#c08f5c"); for (y = 0; y < 14; y += 5) A.box(X - 18, p.y - 5 + y + 4, 36, 1, "#8c5c3e"); });
    if (sea && rest){ A.disc(rest.x + 21, rest.y + 25, 27, 9, "#a8dcef"); A.disc(rest.x + 21, rest.y + 24, 25, 7, "#e6cf9c"); A.disc(rest.x + 19, rest.y + 23, 18, 4, "#f0deb0"); }
    var cob = document.createElement("canvas"), tile = document.createElement("canvas"), cq, tq; cob.width = tile.width = W; cob.height = tile.height = VH + 64; cq = cob.getContext("2d"); tq = tile.getContext("2d"); A.use(cq); each(function(x, y){ A.disc(x, y, 11, 8, "#000"); }); cq.globalCompositeOperation = "source-in"; A.use(tq); if (mkt) A.stones(0, 0, W, VH + 64, "#d8c08e", "#c8ad78"); else if (WD) WD.tex(A, W, VH + 64); else A.ground(S, 0, 0, W, VH + 64); cq.drawImage(tile, 0, 0); q.drawImage(cob, 0, 0); A.use(q);
    if (WD) WD.end(A, H.CP, Math.round(W / 2), WD.endH - 6); else if (!mkt) barn(W / 2, 62);
    if (mkt){ nightDecor(q); return; }
    /* where nothing may grow: the path, the stops with their numbers, the homes, the piers, the house at the end */
    var C = 3, cw = Math.ceil(W / C) + 1, ch = Math.ceil((VH + 80) / C) + 1, occ = new Uint8Array(cw * ch), edge = [];
    function mark(x0, y0, x1, y1, v){ for (var b = Math.max(0, y0 / C | 0); b <= Math.min(ch - 1, y1 / C | 0); b++) for (var a = Math.max(0, x0 / C | 0); a <= Math.min(cw - 1, x1 / C | 0); a++) if (occ[b * cw + a] < v) occ[b * cw + a] = v; }
    each(function(x, y){ mark(x - 17, y - 11, x + 17, y + 13, 1); mark(x - 12, y - 8, x + 12, y + 9, 2); }); each(function(x, y){ if ((y * 5 + x) % 9 === 0) edge.push([x + ((y >> 2) % 2 ? 16 : -16), y + 3]); });
    pt.forEach(function(p, i){ mark(p.x - 17, p.y - 12, p.x + 17, p.y + 38, 2); var d = sideOf(i); mark(d > 0 ? p.x : p.x - 47, p.y - 14, d > 0 ? p.x + 47 : p.x, p.y + 11, WD && WD.deck ? 2 : 1); }); spot.concat(rest).forEach(function(s){ if (s) mark(s.x - 6, s.y - 20, s.x + 49, s.y + 36, 2); }); mark(W / 2 - 52, 0, W / 2 + 52, (WD ? WD.endH : 66) + 5, 2);
    scene = root.MapScenery.plant({q: q, A: A, CP: H.CP, W: W, H: VH + 64, world: WD ? M.world : "farm", seed: no(M.id), top: 34, edge: edge, hard: function(x0, y0, x1, y1, thin){ for (var b = Math.max(0, y0 / C | 0); b <= Math.min(ch - 1, y1 / C | 0); b++) for (var a = Math.max(0, x0 / C | 0); a <= Math.min(cw - 1, x1 / C | 0); a++) if (occ[b * cw + a] > (thin ? 1 : 0)) return true; return false; }}); }
  function nightDecor(q){ var W = S.W, i, x, y, used = []; function free(x, y){ return pt.every(function(p, i){ var ok = Math.abs(p.x - x) > 30 || Math.abs(p.y + 8 - y) > 28, n = pt[i + 1]; if (ok && n) seg(p, n, function(a, b){ if (Math.abs(a - x) < 20 && Math.abs(b - y) < 15) ok = false; }); return ok; }) && spot.every(function(s){ return !s || x < s.x - 13 || x > s.x + 52 || y < s.y - 10 || y > s.y + 46; }); }
    for (i = 0; i < 170; i++){ x = 8 + (i * 61) % (W - 14); y = 16 + (i * 97) % (VH - 30); if (!free(x, y) || used.some(function(u){ return Math.abs(u[0] - x) < 20 && Math.abs(u[1] - y) < 19; })) continue; used.push([x, y]); } used.sort(function(a, b){ return a[1] - b[1]; }).forEach(function(u, i){ var x = u[0], y = u[1], k = (x * 3 + y) % 8; if (k === 1) A.barrel(x - 5, y - 8); else if (k === 3) A.crate(x - 7, y - 5, "#e0503a"); else if (k === 4 || k === 6) root.MapScenery.SC.farm.low[0]({q: q, A: A, CP: H.CP, x: x, y: y + 4, n: i}); else if (k === 5) A.pumpkin(x, y); else { var im = root.MapScenery.oak(["#3a7358", "#4e8d68", "#6caa7e", "#92c89a"], i % 3, false, "c"); H.CP.shadow(x, y + 6, 9, 3); q.drawImage(im, x - 15, y - 26); } A.use(q); }); }
  /* the big red barn at the end of the path */
  function barn(cx, y){ cx = Math.round(cx); var x = cx - 30, i; H.CP.shadow(cx, y, 34, 4); A.ob(x, y - 32, 60, 32, "#c0503c"); for (i = 6; i < 60; i += 7) A.box(x + i, y - 32, 1, 32, "#a03e2e"); for (i = 0; i < 16; i++){ A.box(cx - 34 + i * 1.6 - 1, y - 33 - i, 70 - i * 3.2, 1, K); A.box(cx - 34 + i * 1.6, y - 33 - i, 68 - i * 3.2, 1, i % 4 === 3 ? "#5a3826" : "#7a4a34"); } A.box(cx - 10, y - 50, 21, 1, K);
    A.ob(cx - 10, y - 21, 20, 21, "#8f3628"); A.box(cx - 10, y - 21, 20, 2, "#fff6e0"); A.box(cx - 10, y - 21, 2, 21, "#fff6e0"); A.box(cx + 8, y - 21, 2, 21, "#fff6e0"); A.box(cx - 1, y - 19, 2, 19, "#fff6e0"); for (i = 0; i < 17; i++){ A.box(cx - 8 + i * .4, y - 18 + i, 1, 1, "#fff6e0"); A.box(cx + 7 - i * .4, y - 18 + i, 1, 1, "#fff6e0"); } A.ob(cx - 5, y - 40, 10, 7, "#ffe9a0"); A.box(cx, y - 40, 1, 7, K); A.ob(x + 6, y - 20, 8, 8, "#ffe9a0"); A.ob(x + 46, y - 20, 8, 8, "#ffe9a0"); }

  /* ---------- a home beside each stop ----------
     closed: a bare patch with four pegs and a string; when the stop is cleared it turns into somebody's home */
  function home(i, full){ var s = spot[i], kind = WET[homes[i]] ? 1 : [0, 2, 3, 4, 5][(i + no(M.id)) % 5]; return A.still(S, "home" + kind + (full ? "f" : "") + (i % 4), function(){ var x = 5, y = 14, j; if (WD) return WD.home(A, H.CP, WD === root.MapWorlds.harbor ? 7 : x, y, kind === 1 ? 1 : kind ? kind - 1 : 0, full, i);
    if (!full){ A.disc(x + 20, y + 20, 21, 11, "#93bd76"); A.disc(x + 20, y + 20, 18, 9, "#c9ae78"); for (j = 0; j < 12; j++) A.box(x + 6 + (j * 11) % 28, y + 14 + (j * 7) % 13, 2, 1, j % 2 ? "#b09460" : "#dcc592"); [[3, 13], [36, 13], [1, 28], [38, 28]].forEach(function(q){ A.ob(x + q[0], y + q[1] - 6, 2, 8, "#a87650"); }); A.box(x + 5, y + 10, 31, 1, "#fff6e0"); A.box(x + 3, y + 25, 35, 1, "#fff6e0"); return; }
    if (kind === 1){ A.disc(x + 20, y + 17, 23, 13, "#2f6b8a"); A.disc(x + 20, y + 17, 22, 12, "#4f9ec4"); A.disc(x + 18, y + 15, 17, 8, "#6ab4d6"); for (j = 0; j < 5; j++) A.box(x + 4 + j * 7, y + 9 + (j * 5) % 14, 5, 1, "#b8e0f0"); A.lily(x + 7, y + 22, true); A.lily(x + 34, y + 11); A.reeds(x + 34, y + 27); return; }
    A.disc(x + 20, y + 20, 23, 12, "#86b86c"); A.disc(x + 20, y + 20, 20, 10, "#b5da97");
    if (kind === 0) for (j = 0; j < 17; j++){ var a = j / 17 * 6.28, X = Math.round(x + 20 + Math.cos(a) * 20), Y = Math.round(y + 19 + Math.sin(a) * 9), c = ["#f6968c", "#ffd65c", "#fffcf0", "#c08ae0"][j % 4]; A.box(X, Y, 1, 4, "#3f7a46"); A.box(X - 1, Y - 2, 3, 3, K); A.box(X - 1, Y - 2, 3, 3, c); A.box(X, Y - 1, 1, 1, "#e8a030"); }
    if (kind === 2){ var R = [["#d9644a", "#b84a34"], ["#4a7fb5", "#34608f"], ["#8a5a9e", "#6a417c"], ["#e0a030", "#b87c1c"]][i % 4]; A.ob(x + 1, y - 1, 26, 18, "#fff1d6"); for (j = 4; j < 26; j += 5) A.box(x + 1 + j, y - 1, 1, 18, "#ecd8b4"); for (j = 0; j < 10; j++){ A.box(x - 3 + j * 1.5 - 1, y - 2 - j, 36 - j * 3, 1, K); A.box(x - 3 + j * 1.5, y - 2 - j, 34 - j * 3, 1, j % 3 === 2 ? R[1] : R[0]); } A.box(x + 10, y - 12, 9, 1, K); A.ob(x + 4, y + 5, 7, 12, "#8c5c3e"); A.ob(x + 15, y + 4, 8, 6, "#a6daf3"); A.box(x + 19, y + 4, 1, 6, K); }
    if (kind === 3){ A.hay(x - 1, y - 1); A.hay(x + 21, y + 1); A.hay(x + 10, y - 11); A.sunflower(x + 43, y + 20); }
    if (kind === 4){ A.crate(x + 24, y + 2, "#e0503a"); A.pumpkin(x + 4, y + 9); A.pumpkin(x + 15, y + 5); A.pumpkin(x - 1, y + 24); for (j = 0; j < 4; j++) A.box(x + 3 + j * 6, y + 14, 4, 1, "#3f7a46"); }
    if (kind === 5){ A.ob(x + 1, y + 8, 38, 19, "#fffcf0"); for (j = 0; j < 38; j += 8){ A.box(x + 1 + j, y + 8, 4, 19, "rgba(224,80,58,.45)"); } for (j = 0; j < 19; j += 8) A.box(x + 1, y + 8 + j, 38, 4, "rgba(224,80,58,.45)"); A.ob(x + 28, y + 3, 10, 7, "#c08a5c"); A.box(x + 28, y + 5, 10, 1, "#8c5c3e"); A.disc(x + 7, y + 11, 2, 2, "#e0503a"); A.disc(x + 12, y + 10, 2, 2, "#ffd65c"); } }, 56, 48); }
  /* the night market: a stall that opens. front = in front of its keeper */
  var COL = ["red", "blue", "gold", "green", "plum"], GOODS = ["fish", "bottles", "dango", "apples", "masks"];
  function stall(i, x, y){ var im = A.still(S, "stall" + i % 5, function(q){ A.stall(5, 2, COL[i % 5], GOODS[i % 5]); q.clearRect(9, 13, 30, 5); }, 50, 44), g = S.g; g.drawImage(im, 0, 0, 50, 13, x - 5, y - 2, 50, 13); g.drawImage(im, 0, 23, 50, 21, x - 5, y + 21, 50, 21); g.drawImage(im, 0, 13, 9, 10, x - 5, y + 11, 9, 10); g.drawImage(im, 39, 13, 11, 10, x + 34, y + 11, 11, 10); }

  /* ---------- layout ---------- */
  function lay(){ var W = S.W, at = Math.max(0, idx(st.won ? st.won.boss ? "boss" : st.won.id : mem.at)), n = places.length; VH = Math.max(S.H, (n - 1) * STEP + HEAD + 66); S.stills = {};
    pt = places.map(function(p, i){ return {x: Math.round(W * [.3, .56, .72, .46, .28, .5, .7, .56, .32, .36, .64, .5][i % 12]), y: VH - 52 - i * STEP}; });
    spot = places.map(function(p, i){ if (p.boss) return null; var left = pt[i].x > W / 2; return {x: left ? Math.max(4, pt[i].x - 76) : Math.min(W - 46, pt[i].x + 38), y: pt[i].y - 14, d: left ? -1 : 1}; });
    if (cam3 && pt.length > 3){ var ci = 2 + no(M.id) % (pt.length - 3), cs = spot[ci]; rest = cs ? {x: cs.d < 0 ? W - 46 : 4, y: pt[ci].y - 46, d: cs.d} : null; }
    if (!me.set){ me.set = 1; me.x = pt[at].x; me.y = pt[at].y; me.i = at; trail = [[me.x - 26, me.y + 2]]; } else if (!me.way.length){ me.x = pt[me.i].x; me.y = pt[me.i].y; } marks(); cam = want(me.y); }
  function floor(){ return S.floor() - 4; }
  function want(y){ return clamp(y - floor() * .58, 0, Math.max(0, VH - floor())); }
  function marks(){ labs.forEach(function(l){ l.off(); }); labs = places.map(function(p, i){ var on = open(p), done = cleared(p), t = p.boss ? (on ? H.name(M.boss.who) + "!" : "?") : p.s.short ? p.s.n + " · " + p.s.short : String(p.s.n);
      var l = S.lab("<span>" + t + (done ? " ✓" : "") + "</span>", "stop " + (done ? "good" : !on ? mkt ? "dim" : "shut" : p.boss ? "sel" : ""), function(){ tap(i); }, p.boss ? on ? H.name(M.boss.who) : "Someone is hiding here" : "Lesson " + p.s.n + ": " + plain(p.s.title) + (done ? ", cleared" : on ? "" : ", not open yet")); l.el.addEventListener("focus", function(){ if (l.el.matches(":focus-visible")) camT = want(pt[i].y); }); return l; }); place();
    S.pips(0, 0, "<b>" + nClear() + " of " + M.stops.length + "</b><span>" + (mkt ? "stalls open" : WD ? WD.ends : "homes ready") + "</span>"); }
  function plain(t){ return String(t).replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[*`]/g, ""); }
  function place(){ var c = Math.round(cam); labs.forEach(function(l, i){ var w = l.aw() / 2 + 3; l.at(clamp(pt[i].x, w, S.W - w), pt[i].y + 22 - c); l.el.style.visibility = pt[i].y - c < -40 || pt[i].y - c > S.H + 20 ? "hidden" : ""; }); }

  /* ---------- walking and talking ---------- */
  function walk(i, then){ var a = me.i, d = i > a ? 1 : -1, way = [], k; if (i === a){ then(); return; } for (k = a; k !== i; k += d) (function(p, q){ var s = []; seg(pt[Math.min(p, q)], pt[Math.max(p, q)], function(x, y){ s.push([x, y]); }); if (d < 0) s.reverse(); way = way.concat(s); })(k, k + d); me.i = i; mem.at = places[i].boss ? "boss" : places[i].s.id; M.save(); if (S.rm){ me.x = pt[i].x; me.y = pt[i].y; trail = [[me.x - 26, me.y + 2]]; cam = want(me.y); then(); return; } S.busy = true; me.way = way; me.v = Math.max(1.8, way.length / 30); me.then = then; }
  function tap(i){ var p = places[i]; if (!live) return; snd.tap(); if (!open(p)) return shut(p); S.say(p.boss ? "Shh… walk quietly." : "This way!", ""); walk(i, function(){ ask(p); }); }
  function shut(p){ if (p.boss) return S.say("Something is rustling here… Clear " + M.boss.after + " stops to find out who it is."); var t = "<b>" + p.s.n + " · " + md(p.s.title) + "</b><br>" + (mkt ? "This lantern lights up" : "This stop opens") + " when you finish the lesson."; if (M.read) S.say(t, "", null, "Open the lesson", function(){ M.read(p.s); }, "Not now", idle); else S.say(t); }
  function idle(){ S.say(mkt ? "No rush! Tap a lantern when you’re ready." : "No rush! Tap a stop when you’re ready."); }
  /* the chick has arrived: what waits here, and is it time? Nothing starts by itself (owner, 23 Dec) */
  function ask(p){ S.busy = false; if (p.boss) return S.say("<b>" + H.name(M.boss.who) + " is waiting.</b><br>You have three eggs. Are you ready?", "", M.boss.who, "I’m ready!", function(){ go(p); }, "Not yet", function(){ S.say("“Hee hee! Come back when you’re brave enough.”", "", M.boss.who); });
    S.say("<b>" + p.s.n + " · " + md(p.s.title) + "</b><br>" + p.s.names + "." + (cleared(p) ? "<br>You’ve cleared this one. Play it again?" : ""), "", null, "Let’s go!", function(){ go(p); }, "Not yet", idle); }
  function go(p){ var s = p.boss ? M.boss : p.s; S.busy = true; M.load(s).then(function(){ if (!live) return; var L = s.steps(), fresh = p.boss ? !mem.boss : !mem.clear[p.s.id]; off(); S.res(true); L.concat({kind: "map", won: p.boss ? {boss: 1} : p.s, fresh: fresh}).forEach(function(x){ S.cfg.steps.push(x); }); snd.dash(); S.skip(); }, function(){ S.busy = false; S.say("The game didn’t load. Check your connection and try again.", "oops"); }); }

  /* ---------- time ---------- */
  G.step = function(dt){ var i, q; H.amb(S, dt, mkt ? "cricket" : WD ? WD.sound : "peep", mkt ? 3.4 : 7);
    if (me.way.length){ me.acc = (me.acc || 0) + me.v * dt * 34; while (me.acc >= 1 && me.way.length){ me.acc--; q = me.way.shift(); if (q[0] !== me.x) me.d = q[0] < me.x ? -1 : 1; me.x = q[0]; me.y = q[1]; trail.push(q); } if (++stepN % 7 === 0) snd.step(); camT = want(me.y); if (!me.way.length){ q = me.then; me.then = null; S.after(.05, q); } }
    if (trail.length > 15) trail = trail.slice(-15);
    if (camT != null){ cam += (camT - cam) * (S.rm ? 1 : Math.min(1, dt * 7)); if (Math.abs(cam - camT) < .4){ cam = camT; camT = null; } }
    if (arrive && !arrive.in){ i = arrive.i; arrive.k = clamp((S.t - arrive.t) / (sea ? 2 : 1.15), 0, 1); if (arrive.k >= 1){ arrive.in = true; snd.good(2); if (mkt) snd.glow(); S.burst(spot[i].x + 20, spot[i].y + 8 - cam, ["#ffd65c", "#f6968c", "#fffcf0", "#86c072"], 22); } } };

  /* ---------- the picture ---------- */
  G.draw = function(g){ var W = S.W, HH = S.H, c = Math.round(cam), L = [], Q = []; g.drawImage(A.still(S, "map" + M.id, land, W, VH + 64), 0, -c); scene.forEach(function(e){ if (e.y - c > -6 && e.y - e.h - c < HH + 20) e.live(A, e.x, e.y - c, S.rm ? 1.3 : S.t + e.x); }); A.use(g); function vis(y){ return y - c > -70 && y - c < HH + 60; }
    places.forEach(function(p, i){ if (!vis(pt[i].y)) return; var on = open(p), s = spot[i], x = pt[i].x, y = pt[i].y - c, done = cleared(p), who = p.boss ? null : homes[p.i], come = arrive && arrive.i === i ? arrive : null, full = done && !(come && !come.in);
      if (s){ var sy = s.y - c, ph = p.i * 1.3, joy = come && come.in && S.t - arrive.t < 3.4;
        if (mkt){ if (full){ S.critter(who, joy ? "happy" : "rest", s.x + 19, sy + 26 + (H.CR.size(who)[1] > 30 ? 7 : 0), {shadow: false, fx: false, phase: ph}); stall(p.i, s.x, sy); A.paper(s.x + 4, sy + 17, "red"); A.paper(s.x + 34, sy + 17, "cream"); L.push([s.x + 19, sy + 14, 40 + A.flick(S, i)]); } else A.stall(s.x, sy, COL[p.i % 5], "", false); }
        else { g.drawImage(home(i, full), s.x - 5, sy - 14); if (full) Q.push([sy + 27, function(){ S.critter(who, joy ? "happy" : "rest", s.x + (H.CR.size(who)[0] > 34 ? 20 : 22), sy + 27, {phase: ph, flip: s.d > 0, fx: !!joy}); }]); }
        if (come && !come.in){ var u = come.k, fx = s.d > 0 ? W + 24 : -24; if (sea) Q.push([sy + 41, function(){ var m = Math.min(1, u / .74), e = 1 - (1 - m) * (1 - m), bx = fx + (s.x + 20 - fx) * e, j = Math.max(0, (u - .74) / .26), by = sy + 41 + (S.rm ? 0 : Math.round(Math.sin(S.t * 5))); if (!j) S.critter(who, "rest", bx, by - 3, {flip: s.d > 0, fx: false, shadow: false}); A.use(g); boat(bx, by, s.d > 0 ? -1 : 1); if (j) S.critter(who, "move", s.x + 20 + 2 * j, by - 3 - (14 * j) - Math.sin(j * 3.14) * 9, {flip: s.d > 0, fx: false, shadow: false}); }]); else Q.push([sy + 34, function(){ S.critter(who, "move", fx + (s.x + 20 - fx) * u, sy + 34 - 7 * u, {flip: s.d > 0, fx: false}); }]); } }
      if (mkt){ var pl = A.post(S, x + (x > W / 2 ? 18 : -20), y + 6, i % 2 ? "cream" : "red", on); if (on){ pl[2] = 44 + A.flick(S, i); L.push(pl, [x, y, 30]); } }
      A.disc(x, y, 9, 6, K); A.disc(x, y, 8, 5, on ? done ? "#a8d890" : "#ffd65c" : mkt ? "#565b80" : "#b8a88a"); A.disc(x, y - 1, 5, 2, on ? done ? "#c8ecb0" : "#fff0b0" : mkt ? "#6a6f96" : "#cfc0a2");
      if (p.boss && !done){ if (on){ Q.push([y + 3, function(){ S.critter(M.boss.who, "rest", x + (me.i === i ? 24 : 0), y + 3); }]); L.push([x, y - 8, 40, "#c08ae0"]); } else { H.CP.bush(x - 8, y - 10 + (Math.sin(S.t * 5) > .7 && !S.rm ? 1 : 0)); A.use(g); if (Math.sin(S.t * .8) > -.3){ A.box(x - 3, y - 3, 2, 2, "#ffe07a"); A.box(x + 3, y - 3, 2, 2, "#ffe07a"); } } } });
    if (sea && arrive && arrive.in && !S.rm && S.t - arrive.t < 6 && spot[arrive.i]){ var bs = spot[arrive.i], bu = (S.t - arrive.t - 2) / 3, be = bs.d > 0 ? W + 24 : -24; if (bu >= 0 && bu < 1) Q.push([bs.y - c + 41, function(){ boat(bs.x + 20 + (be - bs.x - 20) * bu * bu, bs.y - c + 41, bs.d > 0 ? 1 : -1); }]); }
    /* the boss of the course at home, in front of the house at the end */
    var ey = WD ? WD.endH : 66, ls = spot[spot.length - 1], es = sea || ls && ls.d > 0 && ls.y - ey < 40 ? -1 : 1; if (M.chief && !mkt && vis(ey)) Q.push([ey - c, function(){ S.critter(M.chief, nClear() === M.stops.length ? "happy" : "rest", W / 2 + es * (sea ? 19 : 26 + Math.round(H.CR.size(M.chief)[0] / 3)), ey + (sea ? -5 : 1) - c, {flip: es > 0, fx: false}); }]);
    if (rest && vis(rest.y)) Q.push([rest.y + 27 - c, function(){ S.critter(cam3, "rest", rest.x + 21, rest.y + 27 - c, {flip: rest.d < 0, fx: false}); }]);
    var mv = !!me.way.length, f = trail.length > 14 || mv ? trail[0] : trail[trail.length - 1 > 14 ? 14 : 0], wide = Math.round(H.CR.size(M.guide)[0] / 2) + 12, fx = f[0], fy = f[1]; if (!mv){ var side = sideOf(me.i); if (me.gx == null){ me.gx = fx; me.gy = fy; } var tx = clamp(me.x + side * wide, 18, W - 18), ty = me.y + 3; if (sea && Math.abs(me.gy - ty) > 5) tx = me.x; var dd = S.rm ? 1 : .16; me.gx += (tx - me.gx) * dd; me.gy += (ty - me.gy) * dd; fx = me.gx; fy = me.gy; } else me.gx = null;
    var gm = mv || Math.abs(fx - (me.lx || fx)) > .6, gf = mv ? me.x < fx : fx > me.x; me.lx = fx; Q.push([fy - c, function(){ S.critter(M.guide, gm ? "move" : arrive && arrive.in && S.t - arrive.t < 4 ? "happy" : "rest", fx, fy - c, {flip: gf, fx: false}); }], [me.y + 2 - c, function(){ S.chick(mv ? "walk" : arrive && arrive.in && S.t - arrive.t < 3 ? "cheer" : "rest", me.x, me.y + 2 - c); }]);
    Q.sort(function(a, b){ return a[0] - b[0]; }).forEach(function(q){ q[1](); A.use(g); }); L.push([me.x, me.y - 8 - c, 34], [fx, fy - 10 - c, 32]);
    if (WD && WD.snow){ A.use(g); for (var sn = 0; sn < 34; sn++){ var sy2 = (sn * 47 + (S.rm ? 0 : S.t * (9 + sn % 5 * 3)) - c) % (HH + 10); if (sy2 < 0) sy2 += HH + 10; A.box((sn * 61 + Math.sin(S.t * .8 + sn) * 4) % W, sy2, 1 + sn % 2, 1 + sn % 2, "#ffffff"); } } else if (mkt) L = L.concat(H.flies(S, 12, 0, HH, 0, c)); else { A.use(g); root.MapScenery.fly(A, WD ? M.world : "farm", W, VH, HH, c, S.t, S.rm); } H.dusk(S, .6, L); A.dots(S, L.filter(function(l){ return l[3] === "#d8f070"; })); place(); };

  /* ---------- look around: drag, wheel ---------- */
  var D = null; function drag(e){ if (e.type === "pointerdown"){ D = {y: e.clientY, c: cam, id: e.pointerId, far: false}; return; } if (!D || e.pointerId !== D.id) return; if (e.type === "pointermove"){ var d = e.clientY - D.y; if (Math.abs(d) > 7) D.far = true; if (D.far && !me.way.length){ camT = null; cam = clamp(D.c - d / S.z, 0, Math.max(0, VH - floor())); } return; } var far = D.far; D = far ? {over: S.t} : null; if (far) setTimeout(function(){ D = null; }, 60); }
  function noClick(e){ if (D && D.over != null){ e.stopPropagation(); e.preventDefault(); D = null; } }
  stage.style.touchAction = "none"; ["pointerdown", "pointermove", "pointerup", "pointercancel"].forEach(function(k){ stage.addEventListener(k, drag); }); stage.addEventListener("click", noClick, true); stage.onwheel = function(e){ if (me.way.length) return; camT = null; cam = clamp(cam + e.deltaY / S.z, 0, Math.max(0, VH - floor())); };
  H.css("map", '.adv-l.stop{min-width:46px;min-height:44px;padding:3px 9px 7px;font-size:17px}.adv-l.shut{background:#d9cbb0;color:#5a4636;box-shadow:0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419,inset 0 -4px 0 #bfae8e,inset 0 3px 0 #ece2cc}.adv-pips span:not(.sr-only){font-weight:400}');

  /* ---------- what is said first ---------- */
  G.next = function(){ return null; };
  G.lay = function(){ var first = !me.set; lay(); if (!first) return; S.who = M.guide; var left = M.stops.filter(function(s){ return !mem.clear[s.id]; }).length;
    if (st.won){ var tk = M.won(st.won, S.res(true)); marks(); if (st.won.boss) return S.say(M.boss.bye + tk, "yay", M.boss.who, M.back || null, end);
      var i = me.i, w = homes[places[i].i]; if (st.fresh){ arrive = {i: i, t: S.t + .35, k: 0}; if (S.rm) arrive.in = true; }
      var boss = M.boss && !mem.boss && nClear() === M.boss.after && st.fresh; S.say((st.fresh ? "<b>" + H.name(w) + (mkt ? " can open this stall now!</b>" : " moved in!</b>") + (left ? "" : "<br>" + (mkt ? "The whole market is open!" : "Everyone has a home now!")) : "<b>Well played!</b>") + tk + (boss ? "<br>But who is rustling in that bush?" : ""), "yay", st.fresh ? w : null, M.back || null, end); return; }
    if (st.go && idx(st.go) >= 0){ var t = idx(st.go), was = idx(mem.at); if (was < 0 || was === t) was = t ? t - 1 : 0; me.i = was; me.x = pt[was].x; me.y = pt[was].y; trail = [[me.x - 26, me.y + 2]]; cam = want(me.y); me.gx = null; S.say(M.hello || "This way!"); if (was === t) ask(places[t]); else { S.busy = true; S.after(S.rm ? .05 : document.querySelector(".gs") ? .72 : .25, function(){ S.say("This way!"); walk(t, function(){ ask(places[t]); }); }); } return; }
    S.say(nClear() ? (mkt ? "Welcome back! Tap a lantern that’s lit." : "Welcome back! Where shall we go?") : M.hello || "Tap a stop to walk there."); };
  function end(){ off(); S.skip(); }
  return G;
}});
root.Adventure.MAP = {guide: guideOf, homes: homesOf, GUIDES: GUIDES, HOMES: HOMES};
})(window);
