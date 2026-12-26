/* Boss round "You're the teacher" with Scout the border collie (Dec 2026). A small classroom on the lawn, in front of the red schoolhouse. The pupils (the baby chicks) have answers, and the player is the teacher: a star, or "Look again"?
   FAIR: coins decide who is right, who is sure and who is shy, and nothing in the picture knows about it before the player has answered. Every pupil looks and sounds the same for right and wrong answers.
   Round 1: a thing on the board, one pupil with an answer. With three or more groups, the player also shows where the thing belongs. Round 2: a group on the board, two pupils who each found something for it: one, both or neither is right.
   Round 3: a thing on the board, a very sure pupil and a very shy one.
   sort: the answers are the groups. spot: every part of the text gets a yes or a no. A missed thing comes back at the end, with new coins. */
(function(root){
"use strict";
var K = "#3b2419", PK = root.AdvPick, PUP = 17, DESK = 13;   /* PUP = the room for a pupil on a desk; DESK = the wood around its paper */

/* what they say in round 3: only how it sounds, never about the question */
var SURE = ["Easy! I’m 100% sure!", "I’m never wrong!", "Trust me, I know this!", "It’s so clear! Next one!", "I didn’t even have to think!", "Star, please! I’m right!"];
var SHY = ["Um… maybe this?", "I’m not so sure…", "Is it this? Or not?", "I think so… I guess…", "Can I say it quietly?", "Hm… I might be wrong…"];

/* ---------- one exercise -> things with a right answer: {opts: [the possible answers], L: [{t, b, ok: [right ones], why}]} (like boss-redpanda.js) ---------- */
function things(x){
  if (x.type === "sort") return {opts: x.buckets, L: x.items.map(function(i){ return {t: i.t, b: i.b, ok: [i.b].concat(i.also || []), why: i.why || ""}; })};
  if (x.type === "spot") return {spot: true, opts: SAYS[x.id] || ["Yes, this is one", "No, it isn’t"], L: PK.spotLines(x).filter(function(q){ return !q.plain; }).map(function(q, i){ return {t: q.t, n: i, b: q.flag ? 0 : 1, ok: [q.flag ? 0 : 1], why: q.why || ""}; })};
  return null; }
/* what a pupil says about a part of a text: [it is one that the question looks for, it isn't]. Short, and never a double "not" */
var SAYS = {"c1u1-l1-x6": ["No teacher can keep this", "A teacher can keep this"], "c1u1-l2-x6": ["It fits Montessori’s idea", "It’s a different idea"], "c1u1-l3-x4": ["This should go", "This can stay"], "c1u1-l4-x5": ["It will cause trouble", "It’s fine"], "c1u1-l5-x2": ["It judges", "It describes"],
  "c1u2-l1-x3": ["You can see or hear it", "You can’t see or hear it"], "c1u2-l2-x4": ["Not needed", "Needed"], "c1u2-l3-x5": ["Think about it again", "A good decision"], "c1u2-l4-x5": ["New for this group", "They know this already"], "c1u2-l5-x5": ["It doesn’t say what to do", "It says what to do"], "c1u2-l6-x3": ["The proof is off", "The proof fits"],
  "c1u3-l1-x2": ["It stops people", "It’s fine"], "c1u3-l4-x3": ["It makes sure of that", "Not by itself"], "c1u3-l5-x4": ["It helps", "It doesn’t help"], "c1u4-l1-x5": ["It belongs to a test", "It fits a practice quiz"], "c1u4-l3-x5": ["No help", "It helps"], "c1u4-l4-x5": ["It helps next time", "No help"], "c1u4-l5-x4": ["Clear enough", "Not clear enough"], "c1u4-l6-x2": ["Off the goal", "It serves the goal"],
  "c1u5-l1-x3": ["Take it out", "Keep it"], "c1u5-l2-x5": ["It won’t work", "It works"], "c1u5-l3-x4": ["A problem or helpless", "Shown fairly"], "c1u5-l5-x4": ["Missing something or wrong", "It’s fine"], "c1u6-l1-x5": ["Learning, and you can check it", "Nothing about learning"], "c1u6-l3-x4": ["Be careful here", "It’s fine"], "c1u6-l4-x4": ["It’s unkind", "It’s fine"], "c1u6-l5-x4": ["Change it", "Keep it"], "c1u6-l7-x5": ["It will cause trouble", "It’s fine"], "c1u6-l8-x5": ["It’s weak", "It’s good"],
  "c1u7-l1-x5": ["It spoils the test", "It’s fine"], "c1u7-l2-x4": ["It leads to a repair", "Probably no repair"], "c1u7-l3-x4": ["It needs repair", "It’s good"], "c1u7-l4-x4": ["Unclear or unfair", "Clear and fair"], "c1u7-l5-x5": ["It needs to change", "It’s good"], "c1u7-l6-x5": ["It must change first", "It can stay"]};
/* not here: their lines can only be judged side by side, or are pieces of a sentence */
var TOGETHER = " c1u4-l2-x4 c1u3-l2-x5 c1u3-l3-x5 c1u6-l6-x5 ";
/* the question in a few words, for small screens */
function brief(x){ if (x.type === "spot") return "Find: " + group(x).replace(/^T/, "t") + "."; var L = String(x.q).match(/[^.?!]+[.?!]+[”*]*/g) || [x.q]; return L[L.length - 1].trim(); }
/* here nobody taps a text: the player looks for the parts */
function ask(x){ return x.type === "spot" ? String(x.q).replace(/\bTap\b/, "Find") : x.q; }
/* spot, round 2: "Tap the promises that no teacher can keep." -> "The promises that no teacher can keep" */
function group(x){ var q = String(x.q).replace(/\*\*/g, ""), m = /\bTap (.+?)(?:[.:](?=\s|$)|$)/.exec(q), t = m ? m[1] : q; return t.charAt(0).toUpperCase() + t.slice(1); }
function mix(a){ return root.Adventure ? root.Adventure.shuffle(a) : a.slice(); }
function coin(p){ return Math.random() < (p == null ? .5 : p); }

/* ---------- does it fit? The words are measured with the real letters, in CSS px (from boss-fox.js) ---------- */
var ctx = null, WC = {};
function plain(t){ return String(t).replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1").replace(/\{\{(?:[^|}]*\|)?([^}]+)\}\}/g, "$1").replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1").replace(/[*`]/g, ""); }
function wide(t, fs){ var k = fs + t; if (WC[k]) return WC[k]; if (!ctx && root.document) ctx = root.document.createElement("canvas").getContext("2d"); if (!ctx) return t.length * fs * .56; ctx.font = "700 " + fs + "px 'Comic Relief','Atkinson Hyperlegible',sans-serif"; var n = Math.max(ctx.measureText(t).width * 1.02, t.length * fs * .47); if (root.document.fonts && !root.document.fonts.check(ctx.font)){ root.document.fonts.load(ctx.font); return Math.max(n, t.length * fs * .51); } return WC[k] = n; }
function rows(t, fs, w){ var n = 1, x = 0, sp = fs * .27; plain(t).split(/\n/).forEach(function(line, j){ if (j){ n++; x = 0; } line.split(/\s+/).forEach(function(q){ var z = wide(q, fs); if (x && x + sp + z > w){ n++; x = z; } else x += (x ? sp : 0) + z; while (x > w){ n++; x -= w; } }); }); return n; }
function screen(){ var w = root.innerWidth || 390, h = root.innerHeight || 780, W = Math.min(w, 600), say = h < 641 ? 96 : 112, st = h - 64 - say, z = W < 560 || st / 3 < 215 ? 2 : 3; return {w: w, h: h, W: W, say: say, st: st, z: z, tiny: h < 641}; }
/* widths in art px: the board, one desk alone, one of two desks */
function boardW(W){ return Math.min(W - 22, 200); }
function deskW(W, two){ return two ? Math.min(Math.floor((W - 9) / 2), 124) : Math.min(W - 44, 140); }
/* how full the stage gets in the worst moments. On a tiny phone the wood is thinner, the name stands beside the star, and the board makes room for the result when it has to */
function need(x, all){ var X = things(x), s = screen(), z = s.z, W = Math.ceil(s.W / z), y = s.tiny, fs = 15.5, fr = y ? 14 : 22, bs = y ? 15.5 : 17, bw = boardW(W) * z - 22, two = (deskW(W, true) - 8) * z - 16, one = (deskW(W) - 8) * z - 16, g = x.type === "spot" ? [group(x)] : X.opts.map(function(t){ return "Group: " + t; }), bf = y ? 16 : 16, bl = bf * (y ? 1.35 : 1.4), pad = y ? 29 : 36, tw = s.W - 28 - (y ? s.w < 375 ? 0 : 69 : 86);
  function big(L, f){ return L.map(f).sort(function(a, b){ return b - a; }); } function brd(t){ return rows(t, bs, bw) * (y ? 20 : 22) + (y ? 10 : 14) + fr; }
  var it = X.L.map(function(q){ return q.t; }), whys = X.L.map(function(q){ return q.why; }), qr = rows(ask(x), bf, tw), base = (PUP + DESK + (y ? 8 : 12)) * z, st = y ? 34 : 54; function floor(n){ return s.st - 7 * z - Math.max(0, pad + (qr + n) * bl - s.say); }
  var a1 = big(X.opts, function(t){ return rows(t, fs, one); })[0], a2 = big(X.opts, function(t){ return rows(t, fs, two); })[0], i2 = big(it, function(t){ return rows(t, fs, two); })[0], bi = big(it, brd)[0], bg = big(g, brd)[0], fix = X.opts.length > 2 ? big(X.opts, function(t){ return Math.max(44, rows(t, fs, W * z / 2 - 40) * 20 + 14) + 10; })[0] * Math.ceil((X.opts.length - 1) / 2) : 54;
  var end = pad + 57 + 9, w1 = end + big(whys, function(t){ return rows("That answer wasn’t right. " + t, bf, tw); })[0] * bl, w2 = big(whys, function(t){ return rows("Vanilla: " + t, bf, tw); }), e2 = end + (w2[0] + w2[1] + 1.5) * bl, e3 = w1 + (y ? 2 : 3) * bl, room = s.h - 64 - 7 * z;
  var R = [(bi + base + a1 * 20 + 26 + fix) / floor(1), (bg + base + i2 * 20 + 7 + st + 54) / floor(y ? 1 : 2), (bi + base + a2 * 20 + 7 + st + 54 + 50) / floor(y ? 1 : 2), ((y ? 0 : bg) + base + i2 * 20 + 7 + st) / (room - e2), ((y ? 0 : bi) + base + a2 * 40 + 7 + st) / (room - e3), e2 / (s.h * .56), e3 / (s.h * .56)]; return all ? R : Math.max.apply(null, R); }
function fit(x){ if (x.type !== "sort" && x.type !== "spot" || x.mono || TOGETHER.indexOf(" " + x.id + " ") > -1) return 9; var q = things(x), b = q.L.map(function(i){ return i.b; }); if (q.L.length < 4 || q.opts.length < 2 || q.opts.length > 4 || !b.some(function(i){ return i !== b[0]; })) return 9; return PK.full(need(x)); }

/* ---------- small pixel pictures ---------- */
var PICS = {};
function pic(name, rows, pal){ if (!PICS[name]){ var c = document.createElement("canvas"), g = c.getContext("2d"); c.width = rows[0].length; c.height = rows.length; rows.forEach(function(r, y){ for (var x = 0; x < r.length; x++) if (pal[r[x]]){ g.fillStyle = pal[r[x]]; g.fillRect(x, y, 1, 1); } }); PICS[name] = {u: c.toDataURL(), c: c, w: c.width, h: c.height}; } return PICS[name]; }
var STAR = ["......K......", ".....KhK.....", "....KhYYK....", "KKKKKhYYKKKKK", "KhhhhYYYYYYdK", ".KhYYYYYYYdK.", "..KYYYYYYdK..", "..KYYYYYYdK..", ".KYYYYYYYYdK.", ".KYYYdKdYYdK.", "KYYdKK.KKdYdK", "KKKK.....KKKK"];
var LENS = ["..KKKK......", ".KwwwwK.....", "KwWWwwwK....", "KwWwwwwK....", "KwwwwwwK....", "KwwwwwwK....", ".KwwwwK.....", "..KKKKKK....", "......KbK...", ".......KbK..", "........KbK.", ".........KK."];
var BELL = [".....K.....", "....KYK....", "...KhYYK...", "..KhYYYdK..", "..KhYYYdK..", "..KhYYYdK..", ".KhYYYYYdK.", "KhYYYYYYYdK", "KKKKKKKKKKK", "....KdK....", ".....K....."];
var OKP = ["....KKKKK....", "..KKgggggKK..", ".KggggggggGK.", ".KgggggggWWK.", "KggggggggWWGK", "KgggggggWWgGK", "KgWWggggWWgGK", "KgWWWggWWggGK", "KggWWWWWWggGK", ".KggWWWWggGK.", ".KgggWWggGGK.", "..KKGGGGGKK..", "....KKKKK...."];
var NOP = ["....KKKKK....", "..KKgggggKK..", ".KggggggggGK.", ".KgWWgggWWGK.", "KggWWWgWWWgGK", "KgggWWWWWggGK", "KggggWWWgggGK", "KgggWWWWWggGK", "KggWWWgWWWgGK", ".KgWWgggWWGK.", ".KggggggGGGK.", "..KKGGGGGKK..", "....KKKKK...."];
function star(on){ return on ? pic("star", STAR, {K: K, Y: "#ffd65c", h: "#fff3b8", d: "#e0a030"}) : pic("star0", STAR, {K: "#8a7a62", Y: "#fffdf4", h: "#ffffff", d: "#ece0c6"}); }
function lens(){ return pic("lens", LENS, {K: K, w: "#bfe0f2", W: "#ffffff", b: "#a8744a"}); }
function bell(){ return pic("bell", BELL, {K: K, Y: "#ffd65c", h: "#fff3b8", d: "#d9962a"}); }
function mark(ok){ return ok ? pic("ok", OKP, {K: K, g: "#5fae4a", G: "#3f8a36", W: "#ffffff"}) : pic("no", NOP, {K: K, g: "#dc5a44", G: "#b03c2c", W: "#ffffff"}); }

/* ---------- the schoolhouse: the same one in the round and at the end of the map. 52 wide, 57 high, its foot in the middle ---------- */
function school(A, cx, y, swing){ var i, j, w; function win(x){ A.ob(x, y - 18, 9, 11, "#fffcf0"); A.box(x + 1, y - 17, 7, 9, "#8fc4e8"); A.box(x + 1, y - 17, 7, 3, "#c4e8f8"); A.box(x + 4, y - 17, 1, 9, "#fffcf0"); A.box(x + 1, y - 13, 7, 1, "#fffcf0"); A.ob(x - 1, y - 6, 11, 1, "#fffcf0"); }
  A.ob(cx - 24, y - 24, 49, 24, "#c8483a"); for (j = 3; j < 24; j += 4) A.box(cx - 24, y - 24 + j, 49, 1, "#a83a30"); A.box(cx - 24, y - 24, 2, 24, "#fffcf0"); A.box(cx + 23, y - 24, 2, 24, "#fffcf0"); A.box(cx - 24, y - 3, 49, 3, "#a8a29a"); A.box(cx - 24, y - 3, 49, 1, "#ccc6bc");
  /* the gable, and the roof over it */
  for (i = 0; i < 13; i++){ w = 27 - i * 2; A.box(cx - w - 1, y - 25 - i, w * 2 + 3, 1, K); if (i) { A.box(cx - w, y - 25 - i, w * 2 + 1, 1, "#6a5648"); if (w > 5) A.box(cx - w + 4, y - 25 - i, w * 2 - 7, 1, i % 4 === 3 ? "#a83a30" : "#c8483a"); A.box(cx - w, y - 25 - i, 2, 1, "#8e7664"); } } A.box(cx - 28, y - 25, 57, 1, K);
  A.disc(cx, y - 30, 4, 4, K); A.disc(cx, y - 30, 3, 3, "#fffcf0"); A.box(cx, y - 32, 1, 3, K); A.box(cx, y - 30, 2, 1, K);
  /* the little tower with the bell */
  A.ob(cx - 6, y - 39, 13, 3, "#fffcf0"); A.ob(cx - 5, y - 48, 11, 9, "#5a7f9c"); A.box(cx - 5, y - 48, 2, 9, "#fffcf0"); A.box(cx + 4, y - 48, 2, 9, "#fffcf0"); i = swing || 0; A.box(cx - 1 + i, y - 46, 3, 1, "#fff3b8"); A.box(cx - 1 + i, y - 45, 3, 2, "#ffd65c"); A.box(cx - 2 + i, y - 43, 5, 1, "#e0a030"); A.box(cx + i * 2, y - 42, 1, 1, K);
  for (i = 0; i < 7; i++){ w = 8 - i; A.box(cx - w - 1, y - 50 - i, w * 2 + 3, 1, K); if (i && i < 7) A.box(cx - w, y - 50 - i, w * 2 + 1, 1, i % 3 === 2 ? "#5a473a" : "#6a5648"); } A.box(cx, y - 58, 1, 2, K);
  A.ob(cx - 6, y - 19, 13, 19, "#fffcf0"); A.box(cx - 5, y - 18, 11, 18, "#3a6f8c"); A.box(cx - 4, y - 16, 4, 6, "#5a93b0"); A.box(cx + 1, y - 16, 4, 6, "#5a93b0"); A.box(cx - 4, y - 8, 4, 6, "#2e5a74"); A.box(cx + 1, y - 8, 4, 6, "#2e5a74"); A.box(cx + 3, y - 9, 1, 2, "#ffd65c"); A.ob(cx - 8, y - 1, 17, 2, "#ccc6bc"); win(cx - 19); win(cx + 11); }
function apples(A, x, y){ [[-13, -31], [4, -37], [13, -27], [-4, -25], [-16, -40], [16, -41], [-3, -47]].forEach(function(a){ A.disc(x + a[0], y + a[1], 2, 2, K); A.disc(x + a[0], y + a[1], 1, 1, "#e0503a"); A.box(x + a[0] - 1, y + a[1] - 1, 1, 1, "#ffb8a0"); }); }

function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.tone(f, t, d, ty, v, sl); }
function N(t, d, v, f){ if (root.ArcadeFX && !quiet()) root.ArcadeFX.noise(t, d, v, f); }
var snd = {
  bell: function(){ [0, .2, .4].forEach(function(t, i){ T(1319, t, .4, "sine", .15); T(1319 * 2.02, t, .22, "sine", .05); T(1319 * 2.97, t, .1, "sine", .03); }); },
  star: function(){ [1047, 1568].forEach(function(f, i){ T(f, i * .06, .18, "triangle", .2); }); N(0, .03, .16, 5200); },
  unstar: function(){ T(1175, 0, .1, "triangle", .18, 784); },
  chalk: function(){ for (var i = 0; i < 5; i++) N(i * .075, .05, .12, 3800 + i % 2 * 900); },
  look: function(){ T(523, 0, .1, "triangle", .24, 659); T(784, .1, .14, "triangle", .2); }
};

root.AdvBoss.add("collie", {
  land: {h: 76, draw: function(A, CP, cx, y){ var i; CP.bigTree(cx - 27, y - 7); A.use(A.g()); apples(A, cx - 27, y - 7); CP.shadow(cx + 4, y - 3, 31, 3); school(A, cx + 4, y - 4);
    /* the board and a bench on the lawn in front of it */
    CP.shadow(cx - 34, y, 13, 2); A.ob(cx - 43, y - 8, 2, 8, "#a8744a"); A.ob(cx - 27, y - 8, 2, 8, "#a8744a"); A.ob(cx - 46, y - 21, 24, 14, "#c08a5c"); A.box(cx - 46, y - 21, 24, 1, "#e6b888"); A.box(cx - 44, y - 19, 20, 10, K); A.box(cx - 43, y - 18, 18, 8, "#2f6650"); [[-41, 7], [-41, 10]].forEach(function(q, k){ A.box(cx + q[0], y - 16 + k * 3, q[1], 1, "#e8f2e4"); }); A.box(cx - 30, y - 16, 3, 1, "#ffd65c"); A.box(cx - 29, y - 17, 1, 3, "#ffd65c");
    for (i = 0; i < 3; i++) A.box(cx + 1 - i, y - 2 + i, 7 + i * 2, 1, "#e8d2a0"); }},
  title: "You’re the teacher", types: ["spot", "sort"], fit: fit,
  lines: {hello: "“Woof! Welcome to our school. You’re the teacher today, so please check what my pupils say.<br><b>Give a star for every right answer!</b>”", go: "Ring the bell!", next: ["“You’re a great teacher! In the next round, two pupils answer at the same time. Both can be right, or one of them, or neither.”", "“In the last round, one pupil is loud and the other one is shy. Check what they say, because the loud one isn’t always right.”"],
    lose: "“You have no eggs left, so here are three new ones. After recess, we’ll try this round again.”", later: "“That’s fine! I’ll look after the pupils until you come back.”", bye: "“My pupils ask about you every day. Please come and teach us again soon!”"},
  make: function(S, B, H){
  var A = H.A, P = H.P, md = H.md, clamp = H.clamp, V = {T: null, pup: Math.floor(Math.random() * 4)}, ph = "hello", ex = null, X = null, Q = [], round = 0, total = 0, won = 0, board = null, desks = [], btns = [], fixes = [], talks = [], fly = [], cur = null, live = null, cover = -1, sureL = [], shyL = [], G = {};
  var dog = {x: null, y: 0, tx: 0, ty: 0, d: -1, run: -9}, SH = "0 -3px 0 #3b2419,0 3px 0 #3b2419,3px 0 0 #3b2419,-3px 0 0 #3b2419";
  function tiny(){ return (root.innerHeight || 780) < 641; }
  function FR(){ return tiny() ? 7 : 11; }   /* the frame of the board, in CSS px */
  H.css("collie", ".adv .adv-ui .adv-l{margin:0}@media (max-height:640px){.adv .adv-l.ccb,.adv.sm .adv-l.ccb{font-size:15.5px!important;line-height:20px!important;padding:5px 9px!important;min-height:30px!important;box-shadow:0 0 0 2px #3b2419,0 0 0 5px #c08a5c,0 0 0 7px #3b2419,inset 0 3px 0 rgba(0,0,0,.22)!important}.ccp.ok .cct:first-child,.ccp.no .cct:first-child{padding-top:9px}}" +
    ".adv .adv-l.ccb{background:radial-gradient(circle at 22% 30%,rgba(255,255,255,.09),transparent 45%),radial-gradient(circle at 80% 75%,rgba(255,255,255,.07),transparent 40%),#2f6650;color:#fbfbf0;font-size:17px;line-height:22px;padding:7px 11px;min-height:36px;min-width:120px;max-width:none;box-shadow:0 0 0 3px #3b2419,0 0 0 9px #c08a5c,0 0 0 11px #3b2419,inset 0 3px 0 rgba(0,0,0,.22),0 -9px 0 0 #c08a5c}.adv.sm .adv-l.ccb{font-size:17px;line-height:22px;padding:7px 11px}.ccb s{text-decoration:none;color:#ffe07a}" +
    ".adv .adv-l.ccp{animation:none;display:flex;justify-content:flex-start;padding:4px 0 0;max-width:none;min-height:0;font-size:15.5px;line-height:20px;background:repeating-linear-gradient(180deg,transparent 0 18px,#d5e3ec 18px 20px) 0 4px,#fffdf4;box-shadow:" + SH + "}" +
    ".ccp .ccn{display:block;font:400 14px/20px \"Comic Relief\",\"Atkinson Hyperlegible\",sans-serif;color:#5d4636;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 8px;box-sizing:border-box}.ccp .cct{display:flex;flex:1;flex-direction:column;justify-content:center;width:100%;box-sizing:border-box;padding:0 8px 5px;overflow-wrap:anywhere;text-wrap:balance}.ccp .cct s{display:block;font-weight:400;opacity:.8}.ccp .cct>span{display:block}" +
    ".ccp .ccs{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;box-sizing:border-box;min-height:30px;padding:2px 5px 4px;font-style:normal;font-size:14.5px;line-height:17px;background:#efe3c8;box-shadow:0 -2px 0 #3b2419,inset 0 -3px 0 #d9c69e}.ccp.on .ccs{background:#ffe48a;box-shadow:0 -2px 0 #3b2419,inset 0 -3px 0 #ecc050}.adv .adv-l.ccp.on{background:repeating-linear-gradient(180deg,transparent 0 18px,#ecdfae 18px 20px) 0 4px,#fff6d2}" +
    ".adv .adv-l.ccp.ok{background:#eaf6dc}.ccp.ok .ccs{background:#bfe3a2;box-shadow:0 -2px 0 #3b2419,inset 0 -3px 0 #93c474}.adv .adv-l.ccp.no{background:#ffe6de}.ccp.no .ccs{background:#f6b8a6;box-shadow:0 -2px 0 #3b2419,inset 0 -3px 0 #dd8f7a}button.ccp:disabled{color:#2b1a12;cursor:default}" +
    ".cci{display:inline-block;flex:none;image-rendering:pixelated;background-size:100% 100%}.ccm{position:absolute;pointer-events:none;image-rendering:pixelated;background-size:100% 100%;z-index:3;animation:ccst .24s cubic-bezier(.3,1.3,.6,1) backwards}@keyframes ccst{from{transform:scale(2.4);opacity:0}}" +
    ".adv .adv-stage .adv-l.ccg{flex-direction:row;gap:8px;font-size:18px;padding:5px 13px 9px;min-height:46px;min-width:112px;background:#fff3d2;box-shadow:" + SH + ",inset 0 -4px 0 #e2c48e,inset 0 3px 0 #fffdf4}.adv .adv-l.cco{animation:none;font-size:15.5px;line-height:20px;padding:5px 10px 8px;min-height:44px;max-width:none}" +
    ".adv .adv-l.ccq{background:#fffefa;min-height:0;min-width:0;padding:3px 8px 6px;font-weight:400;font-size:15px;line-height:18px;max-width:none;z-index:2;animation:advpop .28s backwards;box-shadow:" + SH + "}.ccq>i{position:absolute;pointer-events:none;image-rendering:pixelated;background-size:100% 100%}" +
    ".adv .adv-l.ccx{min-width:0;min-height:0;padding:1px 6px 3px;font-size:13.5px;line-height:16px;background:#f9cbbd;box-shadow:0 -2px 0 #3b2419,0 2px 0 #3b2419,2px 0 0 #3b2419,-2px 0 0 #3b2419}.cch{display:block;text-wrap:balance}.cctip+br,.cch+br{display:none}.cctip{display:block;margin:5px 0 0;padding:2px 8px 3px;background:#ffeab4;box-shadow:inset 0 -2px 0 #efcf86;text-wrap:balance}@media (prefers-reduced-motion:reduce){.ccm,.adv .adv-l.ccq{animation:none}}");
  function ico(p){ return '<i class="cci" aria-hidden="true" style="width:' + p.w * 2 + "px;height:" + p.h * 2 + "px;background-image:url(" + p.u + ')"></i>'; }
  function tell(t){ if (live) live.textContent = t; }
  function now(t){ S.ask("<b>" + md(ask(ex)) + "</b>" + line(t)); }
  function line(t){ return '<span class="cch">' + t + "</span>"; }
  /* somebody who plays with the keyboard gets the first button of the new choice; nobody else sees a frame around it */
  var box = document.querySelector(".adv"), keys = false; box.addEventListener("keydown", function(){ keys = true; }, true); box.addEventListener("pointerdown", function(){ keys = false; }, true);
  function focus(e){ (keys && e ? e : box).focus({preventScroll: true}); }

  /* ---------- the plan of the stage. V.T = the line where the chick and Scout stand; the schoolhouse is behind them, the board and the desks come below ---------- */
  function low(){ return S.floor() - 7; }   /* the board with Scout's name covers a small strip above the text */
  function sum(L){ return L.reduce(function(a, b){ return a + b; }, 0); }
  function lay(){ if (ph === "hello") hello(); else { if (round && (ph === "pick" || ph === "deal")) desks.forEach(paint); sizes(); place(); } snap(); }
  function snap(){ V.T = V.tT; V.sch = V.tsch; [board].concat(desks, btns, fixes, talks).forEach(function(q){ if (q){ q.py = q.ty; q.px = q.tx; } }); if (dog.x == null || ph === "hello"){ dog.x = dog.tx; dog.y = dog.ty; } else { dog.x = clamp(dog.x, 0, S.W); dog.y = dog.ty; } }
  function top(t){ V.tT = Math.round(t); V.tsch = t > 61 ? 0 : 1; }   /* no room for the whole schoolhouse: it slides out of the picture, never half a roof */
  function hello(){ var fl = V.fl = low(), fr = FR() / S.z, bh, free; if (!board){ board = lab("<span>Today’s question:<br><s>Who is right?</s></span>", "ccb"); } board.l.el.style.width = Math.min(boardW(S.W) * S.z - 22, 250) + "px"; board.l.fit(); bh = board.l.ah() + fr * 2; free = fl - bh - 5 - 46; top(clamp(free * .74, free < 26 ? -8 : 26, 92)); var y = V.tT + 5; board.tx = S.W / 2; board.ty = y + bh / 2; V.b0 = y; V.b1 = y + bh; V.bench = Math.min(fl - 13, Math.round(V.b1 + 25 + Math.max(0, fl - V.b1 - 46) * .4)); dog.ty = Math.min(fl - 3, V.bench + 12); if (!dog.tx) dog.tx = S.W * .8; cover = S.cover(); }
  function lab(html, cls, tap){ var l = S.lab(html, cls, tap); return {l: l, tx: 0, ty: 0, px: null, py: null}; }
  function sizes(){ var W = S.W, z = S.z, two = desks.length > 1, dw = V.dw = deskW(W, two), h = 0; board.l.el.style.width = "auto"; board.l.el.style.maxWidth = boardW(W) * z - 22 + "px"; board.l.fit();
    desks.forEach(function(d){ var e = d.l.el; e.style.width = (dw - 8) * z + "px"; e.style.height = "auto"; d.l.fit(); h = Math.max(h, d.l.h); }); desks.forEach(function(d){ d.l.el.style.height = h + "px"; d.l.fit(); });
    btns.forEach(function(b){ b.l.fit(); }); talks.forEach(function(t){ t.l.el.style.maxWidth = (dw - 4) * z + "px"; t.l.fit(); });
    if (fixes.length){ var cw = Math.floor((Math.min(W, 230) - 14) / 2 * z), one = fixes.length < 2 || fixes.length === 3 && S.H * z > 560, w = one ? Math.min(W * z - 60, 330) : cw; h = 0; fixes.forEach(function(o){ o.l.el.style.width = w + "px"; o.l.el.style.height = "auto"; o.l.fit(); h = Math.max(h, o.l.h); }); fixes.forEach(function(o){ o.l.el.style.height = h + "px"; o.l.fit(); }); V.cols = one ? 1 : 2; V.oh = Math.ceil(h / z) + 5; } }
  function place(){ var W = S.W, z = S.z, cx = Math.round(W / 2), fl = V.fl = low(), fr = FR() / z, bh = Math.ceil(board.l.ah() + fr * 2), th = talks.length ? Math.ceil(Math.max.apply(null, talks.map(function(t){ return t.l.ah(); }))) + 7 : 0, pa = Math.ceil(desks[0].l.ah()), row = btns.length ? Math.ceil(btns[0].l.ah()) + 5 : fixes.length ? V.oh * Math.ceil(fixes.length / V.cols) : 0, free = fl - bh - th - PUP - pa - DESK - row - (tiny() ? 6 : 10), t, g, y, gone; V.free = free; gone = ph === "show" && free < 0; if (gone){ free += bh + 1; bh = 0; } board.l.el.style.visibility = gone ? "hidden" : ""; V.nb = gone; cover = S.cover(); V.pa = pa; if (ph === "show") free -= 3;
    t = free < 25 ? -8 : clamp(25 + (free - 25) * .8, 25, 94); if (t > 25 && t < 62 && free > 64) t = 62; top(t); free = Math.max(0, free - Math.max(0, t)); g = Math.min(free / 3, 12); if (t < 0) t = 0; y = t + 5 + Math.max(0, free - g * 3) * .4; if (V.tT > 0) V.tT = Math.round(y - 5);
    board.tx = cx; V.b0 = y; board.ty = y + bh / 2; y += bh + g + 1; V.b1 = V.b0 + bh; var step = V.dw + 3;
    if (th) talks.forEach(function(q, i){ q.tx = cx + (i ? 1 : -1) * step / 2; q.ty = y + th - 6 - q.l.ah() / 2; }); y += th + PUP + (ph === "show" ? 3 : 0); V.dy = Math.round(y);
    desks.forEach(function(d, i){ d.tx = desks.length > 1 ? cx + (i ? 1 : -1) * step / 2 : cx; d.ty = V.dy + 5 + pa / 2; }); y += pa + DESK + g + 1;
    if (btns.length){ var w = sum(btns.map(function(b){ return b.l.aw(); })) + (btns.length - 1) * 8, x = cx - w / 2; btns.forEach(function(b){ b.tx = x + b.l.aw() / 2; b.ty = y + b.l.ah() / 2 + 2; x += b.l.aw() + 8; }); }
    fixes.forEach(function(o, i){ var r = Math.floor(i / V.cols), k = i % V.cols, last = V.cols === 2 && i === fixes.length - 1 && !k; o.tx = V.cols === 1 || last ? cx : cx + (k ? 1 : -1) * (o.l.aw() / 2 + 2.5); o.ty = y + V.oh * (r + .5); });
    dog.tx = Math.round(cx + 19); dog.ty = V.tT; }

  /* ---------- a round ---------- */
  function wrongs(o){ return X.opts.map(function(b, i){ return i; }).filter(function(i){ return o.ok.indexOf(i) < 0; }); }
  function one(L){ return L[Math.floor(Math.random() * L.length)]; }
  function pupil(){ V.pup = (V.pup + 1) % 4; return "baby" + V.pup; }
  /* round 2: which group is on the board, and who found what for it */
  function pair(a, c){ var b = X.spot ? 0 : X.opts.length === 2 ? coin() ? 0 : 1 : coin(.8) ? one(coin() ? a.ok : c.ok) : Math.floor(Math.random() * X.opts.length), L = coin() ? [a, c] : [c, a]; return {b: b, L: L}; }
  G.start = function(x, r){ var L; ex = x; X = things(x); round = r; won = 0; S.small(true); ph = "deal"; fly = []; sureL = mix(SURE); shyL = mix(SHY);
    L = mix(X.L); if (r === 0){ L = L.slice(0, 4); if (L.every(function(q){ return q.b === L[0].b; })) L[3] = X.L.filter(function(q){ return q.b !== L[0].b; })[0]; if (X.spot) L.sort(function(a, b){ return a.n - b.n; }); Q = L.map(function(o){ return {o: o}; }); }
    else if (r === 1){ while (L.length < 6) L.push(one(X.L.filter(function(q){ return L.slice(-1)[0] !== q && L.slice(4).indexOf(q) < 0; }))); Q = [0, 2, 4].map(function(i){ return pair(L[i], L[i + 1]); }); }
    else Q = L.slice(0, 4).map(function(o){ return {o: o}; });
    total = Q.length; deal(); };
  function say3(b){ return X.opts[b]; }
  function desk(d, tap){ d.star = false; d.who = pupil(); d.name = H.name(d.who); var q = lab("", "ccp", tap ? function(){ toggle(d); } : null); d.l = q.l; d.tx = d.ty = 0; d.px = d.py = null; paint(d); return d; }
  function strip(d){ return ico(star(d.star)) + "<span>" + (tiny() ? md(d.name) : d.star ? "Star!" : "No star") + "</span>"; }
  function paint(d){ var t = round === 1 ? d.o.t : X.opts[d.a]; d.l.el.innerHTML = (round && tiny() ? "" : '<em class="ccn" style="font-style:normal">' + md(d.name) + (round === 1 ? "" : " says") + "</em>") + '<span class="cct"><span>' + md(t) + "</span></span>" + (round ? '<em class="ccs">' + strip(d) + "</em>" : ""); if (round) d.l.el.setAttribute("aria-pressed", d.star); d.l.el.classList.toggle("on", d.star); }
  function deal(){ S.clearUI(); S.later = []; btns = []; fixes = []; talks = []; fly = []; live = document.createElement("div"); live.className = "sr-only"; live.setAttribute("role", "status"); document.querySelector(".adv-ui").appendChild(live);
    ph = "deal"; S.busy = true; V.joy = V.sad = 0; B.face("rest", 0);   /* no face of the last answer may look like a hint for the new one */
    cur = Q.shift(); board = lab("<span>" + (round === 1 && !X.spot ? "<s>Group:</s> " : "") + md(round === 1 ? X.spot ? group(ex) : X.opts[cur.b] : cur.o.t) + "</span>", "ccb");
    if (round === 0){ var o = cur.o, W = wrongs(o); desks = [desk({o: o, a: coin() || !W.length ? o.b : one(W)})]; btns = [lab(ico(star(true)) + "<span>Star!</span>", "go ccg", function(){ if (ph === "pick") judge1(true); }), lab(ico(lens()) + "<span>Look again</span>", "go ccg", function(){ if (ph === "pick") judge1(false); })]; now("Is " + md(desks[0].name) + " right? You decide."); }
    else { if (round === 1){ desks = cur.L.map(function(o){ return desk({o: o, a: cur.b}, true); }); now(tiny() ? "Give a star for each right answer, and then ring the bell." : "Each pupil chose something for the board.<br>Give a star for each right answer, and then ring the bell."); }
      else { claims(cur.o); now("Give a star for each right answer, and then ring the bell."); var s = coin() ? 0 : 1; if (!sureL.length) sureL = mix(SURE); if (!shyL.length) shyL = mix(SHY); desks.forEach(function(d, i){ d.sure = i === s; var t = lab(tail() + "<span>" + (d.sure ? sureL : shyL).pop() + "</span>", "ccq"); t.l.el.setAttribute("aria-hidden", "true"); talks.push(t); d.said = t.l.el.textContent; }); }
      btns = [lab(ico(bell()) + "<span>Ring the bell</span>", "go ccg", function(){ if (ph === "pick") ring(); })]; }
    desks.forEach(function(d, i){ d.t0 = S.t + i * .12; d.from = desks.length > 1 ? i ? 1 : -1 : coin() ? 1 : -1; }); sizes(); place(); [board].concat(desks, btns, talks).forEach(function(q){ q.px = q.tx; q.py = q.ty; }); if (V.T == null) snap(); snd.chalk(); H.snd.peeps(); herd();
    S.after(.55, function(){ ph = "pick"; S.busy = false; tell("On the board: " + board.l.el.textContent + ". " + desks.map(function(d){ return d.name + (d.said ? " (" + d.said + ")" : "") + ": " + d.l.el.querySelector(".cct").textContent; }).join(". ")); focus(round ? desks[0].l.el : btns[0].l.el); }); }
  /* round 3: they agree now and then, right or wrong; who is right has nothing to do with who is sure */
  function claims(o){ var W = mix(wrongs(o)), r = o.ok[0], a, c; if (!W.length) a = c = r; else if (coin(.35)) a = c = coin() ? r : W[0]; else if (W.length > 1 && coin(.28)){ a = W[0]; c = W[1]; } else { a = r; c = W[0]; } if (coin()){ r = a; a = c; c = r; } desks = [desk({o: o, a: a}, true), desk({o: o, a: c}, true)]; }
  function tail(){ var u = pic("tail", ["KWWWWWWK", ".KWWWWK.", "..KWWK..", "...KK..."], {K: K, W: "#fffefa"}); return '<i style="width:' + u.w * S.z + "px;height:" + u.h * S.z + "px;left:50%;margin-left:" + -u.w * S.z / 2 + "px;bottom:" + (1 - u.h * S.z) + "px;background-image:url(" + u.u + ')"></i>'; }
  /* Scout runs to fetch the pupils, and back (never in front of the player) */
  function herd(){ if (S.rm) return; dog.run = S.t; H.snd.bark(); }
  function right(d){ return d.o.ok.indexOf(d.a) > -1; }

  /* ---------- the player's moves ---------- */
  function toggle(d){ if (ph !== "pick") return; d.star = !d.star; d.hop = S.t; (d.star ? snd.star : snd.unstar)(); if (d.star && !S.rm) fly.push({t: S.t, d: d}); d.l.el.querySelector(".ccs").innerHTML = strip(d); d.l.el.classList.toggle("on", d.star); d.l.el.setAttribute("aria-pressed", d.star); V.joy = d.star ? S.t + .4 : 0; tell(d.name + (d.star ? " has a star" : " has no star")); }
  function clearRow(){ btns.concat(fixes, talks).forEach(function(b){ b.l.off(); }); btns = []; fixes = []; talks = []; }
  function ring(){ ph = "ring"; S.busy = true; snd.bell(); V.ring = S.t; S.after(.45, function(){ result(desks.map(function(d){ return d.star === right(d); })); }); }
  function judge1(st){ var d = desks[0]; d.star = st; ph = "ring"; S.busy = true; d.hop = S.t; if (st){ snd.star(); if (!S.rm) fly.push({t: S.t, d: d}); } else snd.look();
    if (!st && !right(d) && X.opts.length > 2) return S.after(.2, where); S.after(.35, function(){ result([st === right(d)]); }); }
  /* three or more groups: "Look again" is only the first half */
  function where(){ var d = desks[0]; clearRow(); ph = "fix"; H.snd.good(won); S.say("<b>Good eye!</b> It isn’t “" + md(X.opts[d.a]) + ".” Where does it belong?<br><b>" + md(ask(ex)) + "</b>"); S.q = "<b>" + md(ask(ex)) + "</b><br>Where does it belong?";
    X.opts.forEach(function(b, i){ if (i === d.a) return; var f = lab("<span>" + md(b) + "</span>", "cco", function(){ if (ph === "fix"){ d.fix = i; ph = "ring"; S.busy = true; snd.chalk(); S.after(.25, function(){ result([d.o.ok.indexOf(i) > -1]); }); } }); f.b = i; fixes.push(f); }); sizes(); place(); fixes.forEach(function(q){ q.px = q.tx; q.py = q.ty; }); S.busy = false; tell("Where does it belong?"); focus(fixes[0].l.el); }

  /* ---------- the result. Everything on a paper is about the pupil's answer; the player's result is in the text below, and a small sign beside the pupil says which one was missed ---------- */
  function result(J){ ph = "show"; clearRow(); var ok = J.every(Boolean), names = desks.map(function(d){ return "<b>" + md(d.name) + "</b>"; }), t = "", tip = "";
    desks.forEach(function(d, i){ var r = right(d), u = mark(r), e = d.l.el, o = X.opts, s, h = "<span>" + md(round === 1 ? d.o.t : o[d.a]) + "</span>"; if (e.tagName === "BUTTON") e.disabled = true; d.done = S.t + i * .12; d.judged = J[i];
      if (round !== 1 && !r) h = "<s>" + md(o[d.a]) + "</s><span>" + md(o[d.o.b]) + "</span>";
      s = r ? ico(star(true)) + "<span>" + "Right!" + "</span>" : ico(lens()) + "<span>" + (round === 1 && !X.spot ? "Goes in: " + md(o[d.o.b]) : round === 1 ? md(o[d.o.b]) : "Look again") + "</span>";
      e.className = "adv-l ccp " + (r ? "ok" : "no"); e.querySelector(".cct").innerHTML = h; var q = e.querySelector(".ccs"); if (!q){ q = document.createElement("em"); q.className = "ccs"; e.appendChild(q); } q.innerHTML = s;
      e.insertAdjacentHTML("beforeend", '<i class="ccm" style="width:' + u.w * S.z + "px;height:" + u.h * S.z + "px;left:-6px;top:" + (-5 * S.z) + "px;background-image:url(" + u.u + ')"></i><em class="sr-only">' + (r ? " (right answer)" : " (not right)") + (J[i] ? "" : " You missed this one.") + "</em>"); if (!J[i]){ d.tag = S.lab("Missed", "ccx"); d.tag.el.setAttribute("data-free", ""); d.tag.el.setAttribute("aria-hidden", "true"); } if (J[i]) S.burst(d.tx, V.dy - 8, ["#ffd65c", "#fffcf0", "#86c072"], 9); });
    if (ok){ won++; H.snd.good(round * 2 + won); V.joy = S.t + 2; } else V.sad = S.t + 1.6; B.face(ok ? "happy" : "oops", 1.6);
    var d = desks[0], r = right(d);
    if (round === 0) t = (ok ? r ? "<b>Yes! That earns a star.</b> " : "<b>Good eye! Now " + md(d.name) + " knows it, too.</b> " : r ? "<b>Not quite. " + md(d.name) + " was right!</b> " : d.star ? "<b>That answer wasn’t right.</b> " : "<b>Not that one. It belongs here: " + md(X.opts[d.o.b]) + ".</b> ") + md(d.o.why);
    else { var miss = desks.map(function(d, i){ return J[i] ? "" : names[i] + (right(d) ? " earned a star." : " had to look again."); }).filter(Boolean).join(" ");
      t = ok ? "<b>" + one(["Well judged!", "A fair teacher!", "Just right!"]) + "</b> " : "<b>Not quite.</b> " + miss + " ";
      if (round === 1){ var ws = desks.map(function(d, i){ return line(names[i] + ": " + md(d.o.why)); }).join(""); t += root.innerHeight < 641 && plain(ws).length > 130 ? '<span style="display:block;font-size:14px;line-height:1.25">' + ws + "</span>" : ws; } else { t += md(d.o.why); var su = desks[0].sure ? 0 : 1, a = right(desks[su]), b = right(desks[1 - su]); tip = a && b ? "Both of them had the right answer." : !a && !b ? "Neither of them had the right answer." : a ? "This time, the loud one was right." : "This time, the shy one was right."; tip = '<span class="cctip">' + tip + "</span>"; } }
    /* what was missed comes back at the end, with new coins */
    if (!ok){ if (round === 1){ var bad = desks.filter(function(d, i){ return !J[i]; }).map(function(d){ return d.o; }); if (bad.length < 2) bad.push(one(X.L.filter(function(q){ return bad.indexOf(q) < 0 && !desks.some(function(d){ return d.o === q; }); }))); Q.push(pair(bad[0], bad[1])); } else Q.push({o: cur.o}); }
    var next = round === 0 ? "Next pupil" : "Next pupils"; S.busy = true;
    if (ok){ if (Q.length) S.say(t + tip, "yay", "collie", next, deal2); else { B.clear(t + (ex.why ? " " + md(ex.why) : "") + tip); party(); } }
    else { B.eggsWere = B.eggs; if (B.miss("", "") || B.eggs > 0) S.say(t + tip, "oops", "collie", next, deal2); else { var p = document.querySelector(".adv-bub p"), nb = p.querySelector(".adv-next"), w = document.createElement("div"); w.innerHTML = t; while (w.lastChild) p.insertBefore(w.lastChild, p.firstChild); var br = document.createElement("br"); p.insertBefore(br, [].filter.call(p.children, function(c){ return c.tagName === "B"; }).pop() || nb); if (nb) p.appendChild(nb); } }
    sizes(); place();
    /* the question stands there again: all of it, or in a few words when there is little room */
    if (B.phase === "play"){ var p2 = document.querySelector(".adv-bub p"), hi = root.innerHeight || 780, e2 = document.createElement("span"); e2.className = "cch"; p2.insertBefore(e2, p2.querySelector(".adv-next"));
      if (![ask(ex), brief(ex)].some(function(q, i){ e2.innerHTML = "<b>" + md(q) + "</b>"; place(); return (i ? V.free >= 3 && !V.nb : V.free >= 26) && p2.parentNode.offsetHeight <= hi * (i ? .54 : .46); })){ if (V.free < -board.l.ah() || p2.parentNode.offsetHeight > hi * .54) e2.remove(); place(); } } }
  function party(){ H.snd.peeps(); [.2, .5, .8].forEach(function(k){ S.burst(S.W * k, V.dy - 14, ["#ffd65c", "#fffcf0", "#f6968c"], 9); }); }
  /* the pupils hop off, and Scout brings the next ones */
  function deal2(){ if (S.rm) return deal(); ph = "leave"; S.busy = true; desks.forEach(function(d, i){ d.off = S.t; d.from = desks.length > 1 ? i ? 1 : -1 : -d.from; d.l.el.style.transition = "opacity .2s"; d.l.el.style.opacity = 0; if (d.tag) d.tag.off(); }); H.snd.run(); S.after(.32, deal); }

  G.lay = lay; G.V = V;
  G.next = function(){ if (S.busy || S.titled) return null; if (ph === "pick"){ if (!round) return btns[right(desks[0]) ? 0 : 1].l.el; var d = desks.filter(function(d){ return d.star !== right(d); })[0]; return d ? d.l.el : btns[0].l.el; } if (ph === "fix") return fixes.filter(function(f){ return f.b === desks[0].o.b; })[0].l.el; return null; };
  G.wrong = function(){ if (S.busy || S.titled) return null; if (ph === "pick"){ if (!round) return btns[right(desks[0]) ? 1 : 0].l.el; return desks.some(function(d){ return d.star !== right(d); }) ? btns[0].l.el : desks[0].l.el; } if (ph === "fix"){ var f = fixes.filter(function(f){ return desks[0].o.ok.indexOf(f.b) < 0; })[0]; return f ? f.l.el : null; } return null; };

  /* ---------- the clock of the picture ---------- */
  G.step = function(dt){ H.amb(S, dt, "peep", 6); if (S.cover() !== cover && V.T != null) ph === "hello" ? hello() : place(); var k = S.rm ? 1 : 1 - Math.pow(.0004, dt), i;
    V.T += (V.tT - V.T) * k; if (Math.abs(V.tT - V.T) < .4) V.T = V.tT; V.sch += (V.tsch - V.sch) * k; if (Math.abs(V.tsch - V.sch) < .01) V.sch = V.tsch;
    [board].concat(desks, btns, fixes, talks).forEach(function(q){ if (!q) return; if (q.py == null){ q.py = q.ty; q.px = q.tx; } q.px += (q.tx - q.px) * k; q.py += (q.ty - q.py) * k; if (Math.abs(q.ty - q.py) < .4) q.py = q.ty; if (Math.abs(q.tx - q.px) < .4) q.px = q.tx; q.l.at(q.px, q.py); });
    desks.forEach(function(d){ if (d.tag && d.px != null) d.tag.at(d.px + Math.min(30, V.dw / 2 - 15), Math.round(d.py - V.pa / 2 - 5) - 8); });
    if (ph === "hello"){ if (S.rm){ dog.x = dog.tx = S.W * .84; dog.y = dog.ty; dog.d = -1; dog.mv = false; return; } if (dog.wait > S.t) dog.mv = false; else { dog.d = dog.tx > dog.x ? 1 : -1; dog.mv = true; if (S.go(dog, dt, 62)){ dog.wait = S.t + 1.1; dog.tx = dog.x > S.W / 2 ? S.W * .16 : S.W * .84; dog.d = -dog.d; dog.mv = false; } } return; }
    var u = S.t - dog.run, home = dog.tx, far = S.W - 16; dog.y = V.T; if (u < .9 && !S.rm){ var a = u < .4 ? u / .4 : 1 - (u - .4) / .5, x = home + (far - home) * (a * a * (3 - 2 * a)); dog.d = x > dog.x + .2 ? 1 : x < dog.x - .2 ? -1 : dog.d; dog.x = x; dog.mv = true; } else { dog.x = home; dog.mv = false; dog.d = -1; } };

  /* ---------- the picture ---------- */
  function sky(){ var W = S.W, H0 = 130, i; A.box(0, 0, W, H0, "#a6daf3"); A.box(0, H0 - 62, W, 62, "#bfe5f7"); A.box(0, H0 - 34, W, 34, "#d8f0fa");
    for (i = 0; i < W; i++){ var a = Math.round(17 + 6 * Math.sin(i / 31 + 1)), b = Math.round(10 + 4 * Math.sin(i / 19 + 3)); A.box(i, H0 - a, 1, a, "#a9d6a0"); A.box(i, H0 - a, 1, 1, "#c2e4b4"); A.box(i, H0 - b, 1, b, "#8cc880"); }
    for (i = 0; i < W + 10; i += 13){ var h = Math.round(10 + 4 * Math.sin(i / 19 + 3)); A.disc(i, H0 - h, 4, 3, "#6fae62"); A.disc(i - 1, H0 - h - 1, 2, 1, "#86c072"); } }
  function cloud(x, y){ x = Math.round(x + (S.rm ? 0 : Math.sin(S.t * .12 + x) * 5)); A.disc(x, y, 9, 4, "#ffffff"); A.disc(x - 5, y + 2, 9, 3, "#ffffff"); A.disc(x + 7, y + 2, 8, 3, "#ffffff"); A.disc(x + 2, y - 3, 5, 3, "#ffffff"); A.box(x - 13, y + 4, 28, 1, "#dff0f8"); }
  function lawn(){ H.grass(0, 0, S.W, S.H + 20); for (var x = 0; x < S.W; x += 3) A.box(x, -1 + (x * 7 % 3), 2, 2, "#c6e4ab"); for (var i = 0; i < S.W * S.H / 1500; i++){ var X = Math.floor(A.hash(i, 31) * S.W), Y = 26 + Math.floor(A.hash(i, 32) * (S.H - 26)), c = ["#fffcf0", "#ffd65c", "#f6968c"][i % 3]; A.box(X - 1, Y, 3, 1, c); A.box(X, Y - 1, 1, 3, c); A.box(X, Y, 1, 1, i % 3 === 1 ? "#f28434" : "#ffd65c"); } }
  function legs(){ var f = tiny() ? 0 : 1, x0 = board.px - board.l.aw() / 2 - 1, x1 = board.px + board.l.aw() / 2 - 1 - f, y = Math.round(board.py + board.l.ah() / 2 + 3), n = 10; [x0, x1].forEach(function(x){ A.ob(Math.round(x), y, 3, n, "#a8744a"); A.box(Math.round(x), y, 1, n, "#dcae7c"); }); }
  function wood(d, x, y, h){ var w = V.dw, X = Math.round(x - w / 2); H.CP.shadow(Math.round(x), y + h + DESK - 1, Math.round(w / 2) - 3, 2); A.use(S.g); [X + 3, X + w - 7].forEach(function(q){ A.ob(q, y + h + 6, 4, DESK - 7, "#8c5c3e"); }); A.ob(X + 1, y + 5, w - 2, h + 3, "#c08a5c"); A.box(X + 1, y + h + 6, w - 2, 2, "#a8744a"); A.ob(X, y, w, 3, "#dcae7c"); A.box(X, y, w, 1, "#f0cfa0"); }
  /* a pupil on the desk: hops in from the side; hop = the height of the jump */
  function where1(d){ var x = d.px, y = V.dyN, k, e; if (S.rm) return [x, y]; if (d.off){ k = clamp((S.t - d.off) / .32, 0, 1); e = d.from > 0 ? S.W + 14 : -14; return [x + (e - x) * k, y - Math.sin(k * Math.PI) * 13]; } k = (S.t - d.t0) / .45; if (k < 1){ k = clamp(k, 0, 1); e = d.from > 0 ? S.W + 14 : -14; return [e + (x - e) * k, y - Math.abs(Math.sin(k * Math.PI * 2)) * 11]; }
    k = d.done ? S.t - d.done : 9; if (k > 0 && k < 1.5) return [x, y - Math.abs(Math.sin(k * 6.3)) * 7 * (1 - k / 1.7), 1]; if (d.sure && ph === "pick") return [x, y - Math.max(0, Math.sin(S.t * 7)) * 3]; return [x, y]; }
  function kid(d){ var p = where1(d), mv = !S.rm && (d.off || S.t - d.t0 < .45), m = ph === "show" ? "happy" : mv ? "move" : d.sure ? "happy" : "rest"; S.critter(d.who, m, p[0], p[1], {fx: false, shadow: false, flip: d.off ? d.from < 0 : mv ? d.from > 0 : desks.length > 1 && d.tx > S.W / 2, phase: d.tx > S.W / 2 ? .5 : 0}); A.use(S.g); }
  G.draw = function(g){ var W = S.W, T0 = Math.round(V.T), hz = T0 - 13, h = ph === "hello", sx = Math.round(Math.max(31, W * .19) - V.sch * 70), tx = Math.round(W - Math.max(25, W * .14)), i; V.dyN = desks.length && desks[0].py != null ? Math.round(desks[0].py - V.pa / 2 - 5) : V.dy;
    A.box(0, 0, W, S.H, "#a6daf3"); g.drawImage(A.still(S, "ccsky", sky, W, 130), 0, hz - 130); if (T0 > 61){ cloud(W * .53, 13); if (W > 260){ cloud(W * .37, 21); cloud(W * .7, 19); } } g.drawImage(A.still(S, "cclawn", lawn, W, S.H + 20), 0, hz);
    if (T0 > 4){ H.P.use(g, H.CP); H.CP.bigTree(tx, T0 - 5); A.use(g); apples(A, tx, T0 - 5); if (V.sch < .98){ H.CP.shadow(sx, T0 - 4, 28, 3); A.use(g); school(A, sx, T0 - 5, S.t - V.ring < 1 && !S.rm ? Math.round(Math.sin((S.t - V.ring) * 16)) : 0); } }
    if (!V.nb) legs();
    if (h){ var y = V.bench; H.CP.shadow(Math.round(W / 2), y + 9, 56, 2); A.use(g); [-46, 43].forEach(function(d){ A.ob(Math.round(W / 2) + d, y + 3, 4, 6, "#8c5c3e"); }); A.ob(Math.round(W / 2) - 53, y, 106, 4, "#dcae7c"); A.box(Math.round(W / 2) - 53, y, 106, 1, "#f0cfa0"); A.box(Math.round(W / 2) - 53, y + 3, 106, 1, "#b98a56");
      for (i = 0; i < 4; i++){ var x = W / 2 - 39 + i * 26, near = !S.rm && Math.abs(dog.x - x) < 15 && dog.mv, up = near ? Math.sin((1 - Math.abs(dog.x - x) / 15) * Math.PI / 2) * 6 : 0; S.critter("baby" + i, near ? "happy" : "rest", x, y - up, {fx: false, shadow: false, flip: dog.x < x, phase: i * .3}); A.use(g); } 
      S.chick("rest", Math.round(W / 2) - 8, T0); S.critter("collie", dog.mv ? "move" : "happy", dog.x, dog.y, {way: "dog", flip: dog.d < 0, fx: false}); A.use(g); return; }
    var mood = B.mood(); if (T0 > 4){ S.chick(B.phase === "between" || B.phase === "end" || S.over ? "cheer" : V.sad > S.t || B.phase === "lost" ? "sad" : V.joy > S.t ? "cheer" : "rest", Math.round(W / 2) - 11, T0); S.critter("collie", dog.mv ? "move" : B.phase === "between" ? "happy" : mood, dog.x, dog.y, {way: "dog", flip: dog.d < 0, fx: mood !== "rest"}); A.use(g); }
    desks.forEach(function(d){ if (d.px == null) return; wood(d, d.px, V.dyN, V.pa); }); desks.forEach(function(d){ if (d.px != null) kid(d); });
    /* the star flies from the chick to the paper */
    fly = fly.filter(function(f){ return S.t - f.t < .3; }); fly.forEach(function(f){ var k = (S.t - f.t) / .3, x0 = W / 2 - 11, y0 = Math.max(6, T0 - 14), im = star(true).c; g.drawImage(im, Math.round(x0 + (f.d.px - x0) * k - 6), Math.round(y0 + (V.dyN - 20 - y0) * k - Math.sin(k * Math.PI) * 12 - 6)); }); };
  return G; }});
})(window);
