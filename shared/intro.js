/* IT CHICK Academy · first-launch intro: "The way to school".
   Plays before the welcome screen, only on a first launch and after "Run setup again" (index.html calls ICA.intro(done)).
   On your first day you meet a small, studious chick that seems lost, and guide it to the Academy by giving it a little
   program of steps: sequences, debugging (it bonks and you fix the steps) and a loop (Repeat). At the door Mugi reveals who
   the chick really is: THE IT Chick, mascot and head of the Academy, which was testing you all along.
   Everything is pixel art drawn here on a 160 x 120 canvas (8 x 6 tiles of 20 px), scaled up by whole numbers, with a faint
   tile grid. A panel under the controls shows the player's arrows as real code and highlights each line as it runs.
   Skip is always available. Sounds use shared/arcadefx.js at the effects volume. Reduced motion: no walking animation.
   Sound (owner asked 20 Nov 2026): a volume slider sits by Skip (voices, music and effects together, 50% to start). A Start
   card gives the browser its tap; the first screen has a quiet version of the theme (soft bells, soft bass). It carries on after
   the chick's first "Cheep?", and the 8-bit instruments join at the next phrase (the owner's mix, see WEL in theme.js). */
(function(){
"use strict";
/* palette, sprites and tile painters live in shared/chickpix.js (shared with the Chick Code lab) */
var P = window.ChickPix, W = P.W, H = P.H, T = P.T, RM = P.RM, C = P.C, SP = P.SP, g, lvlRef;
function sprites(){ P.sprites(); }
var px = P.px, shadow = P.shadow, grass = P.grass, pathTile = P.pathTile, bush = P.bush, tree = P.tree, flowers = P.flowers, pond = P.pond, building = P.building, goal = P.goal;


/* ---------- levels ---------- */
/* map letters: . path, S start, G goal, m path where Mugi appears, g grass, f flowers, b bush, t tree, p puddle, A academy */
var PATHS = ".SGmp";
var LEVELS = [
  {map: ["tfgbtgfb",
         "gbfggtgf",
         "........",
         ".S.pp..G",
         "....p...",
         "tgfbgftg"], slots: 8, repeat: false,
   hint: [[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2]],
   intro: ["The chick moves one square at a time. Give it a list of steps with the arrows, then press ▶ Run.", "Careful: it can’t swim."],
   win: ["Cheep! Cheep!", "It followed your steps in order, one by one. That’s all a program is: instructions, run from top to bottom."],
   tip: "A program is a list of instructions. The computer runs them in order, top to bottom, exactly as written."},
  {map: ["tbgAAAft",
         "gfgAAAbg",
         "gbfbGmfg",
         "gbb..bgt",
         "fb..bbfg",
         ".S.bgfgb"], slots: 2, repeat: true,
   hint: [[2,5],[2,4],[3,4],[3,3],[4,3],[4,2]],
   intro: ["The Academy is just up the hill! But the chick will only remember two steps at a time...", "Tap ↻ Repeat to run your steps more than once."],
   tip: "A loop runs the lines inside it again and again. range(3) means three times. Loops save you writing the same steps over and over."}
];
var WORD = {U:"up", D:"down", L:"left", R:"right"}, ARROW = {U:"↑", D:"↓", L:"←", R:"→"};

/* ---------- the overlay ---------- */
ICA.intro = function(done){
  sprites();
  var host = document.createElement("div"); host.className = "pintro"; host.setAttribute("role", "dialog"); host.setAttribute("aria-modal", "true"); host.setAttribute("aria-label", "The way to school");
  host.innerHTML =
    '<div class="pi-top"><span class="pi-title">THE WAY TO SCHOOL</span><button class="pi-skip" type="button">Skip ›</button></div>' +
    '<div class="pi-stage"><canvas width="' + W + '" height="' + H + '" aria-hidden="true"></canvas><div class="pi-bubble" hidden></div></div>' +
    '<div class="pi-box" aria-live="polite"><div class="pi-who"></div><img class="pi-face" alt="" hidden><p class="pi-text"></p><button class="pi-next" type="button" aria-label="Next">▼</button></div>' +
    '<div class="pi-code" hidden><div class="pi-prog" aria-label="Your steps"></div>' +
      '<div class="pi-pad"><button data-c="U" aria-label="Up">↑</button><button data-c="L" aria-label="Left">←</button><button data-c="D" aria-label="Down">↓</button><button data-c="R" aria-label="Right">→</button>' +
      '<button data-c="rep" class="pi-rep" aria-label="Repeat">↻ ×1</button><button data-c="del" aria-label="Delete the last step">⌫</button><button data-c="run" class="pi-run">▶ Run</button></div>' +
      '<div class="pi-learn"><div class="pi-lt">YOUR STEPS AS CODE</div><pre class="pi-src" aria-label="Your steps written as Python code"></pre><p class="pi-tip"></p></div></div>';
  document.body.appendChild(host); document.documentElement.style.overflow = "hidden";
  try { ICA.startVolDefaults(); var vc = ICA.volControl("pi-vol"); host.querySelector(".pi-top").insertBefore(vc, host.querySelector(".pi-skip")); } catch(e){}
  var cv = host.querySelector("canvas"); g = cv.getContext("2d"); g.imageSmoothingEnabled = false; P.use(g);
  var box = host.querySelector(".pi-box"), who = host.querySelector(".pi-who"), face = host.querySelector(".pi-face"), text = host.querySelector(".pi-text"), nextB = host.querySelector(".pi-next");
  var code = host.querySelector(".pi-code"), prog = host.querySelector(".pi-prog"), repB = host.querySelector(".pi-rep"), bub = host.querySelector(".pi-bubble"), src = host.querySelector(".pi-src"), tip = host.querySelector(".pi-tip");
  var FX = window.ArcadeFX; if (FX){ FX.fxVol = function(){ return ICA.vol("fx"); }; FX.musicVol = function(){ return ICA.vol("music"); }; }
  function sfx(k, a){ try { if (FX) FX.sfx(k, a); } catch(e){} }
  // The chick's real cheeps (owner's ElevenLabs take, cut 20 Nov): one cheep, another cheep, and the double for "Cheep! Cheep!".
  var CHEEP = {};
  ["cheep-a", "cheep-b", "cheep-cheep"].forEach(function(n){ try { var a = new Audio(ICA.base + "shared/fx/" + n + ".mp3"); a.preload = "auto"; CHEEP[n] = a; } catch(e){} });
  function cheep(t){
    var n = /Cheep.*Cheep/.test(t) ? "cheep-cheep" : /\?/.test(t) ? "cheep-a" : "cheep-b", a = CHEEP[n], v = 1;
    try { v = ICA.vol("fx"); } catch(e){}
    if (!a || !v){ return; }
    try { a.pause(); a.currentTime = 0; a.volume = Math.max(0, Math.min(1, v * 1.5)); /* the owner's welcome mix: 150% */ var p = a.play(); if (p && p.catch) p.catch(function(){ sfx("ok", 5); }); } catch(e){ sfx("ok", 5); }
  }
  var scale = 2;
  /* owner, 19 Dec: the map fills the same width as the dialog box (no narrower picture over a wider box), and the
     picture + box sit in the middle of a tall phone instead of hugging the top (see .pi-stage / .pintro::after) */
  var topBar = host.querySelector(".pi-top");
  function fit(){
    var avail = Math.min(host.clientWidth - 28, 560) - 6;   /* - the canvas's 3px border on each side */
    scale = avail / W;
    if (host.clientHeight < 600) scale = Math.min(scale, Math.max(1, (host.clientHeight - 300) / H));
    var cw = Math.round(W * scale); scale = cw / W;
    cv.style.width = cw + "px"; cv.style.height = Math.round(H * scale) + "px";
    [box, code, topBar].forEach(function(el){ if (el) el.style.maxWidth = (cw + 6) + "px"; });
  }
  fit(); window.addEventListener("resize", fit);

  var item = null;   /* the "new item" scene: {k: 1 the game system, 2 with the tokens, n: how many, t: start} */
  var L = 0, lvl, start, pos, steps = [], rep = 1, running = false, bonks = 0, mode = "talk", pose = "chick", hopT = 0, t0 = performance.now(), ended = false, cleared = false, showHint = false, outro = null, revealed = false;
  function cell(x, y){ var r = lvl.map[y]; return r ? r[x] : undefined; }
  function isPath(x, y){ if (y < 0 || y >= lvl.map.length) return false; x = Math.max(0, Math.min(lvl.map[0].length - 1, x)); return PATHS.indexOf(cell(x, y)) > -1; }   // a road at the edge carries on off the map
  function free(x, y){ var k = cell(x, y); return k === "." || k === "S" || k === "G"; }
  function load(i){
    L = i; lvl = lvlRef = LEVELS[i]; P.setMap(lvl.map); steps = []; rep = 1; bonks = 0; showHint = false;
    lvl.map.forEach(function(r, y){ for (var x = 0; x < r.length; x++){ if (r[x] === "S") start = {x:x, y:y}; if (r[x] === "G") lvl.goal = {x:x, y:y}; } });
    pos = {x:start.x, y:start.y, dx:0, dy:0}; pose = "chick"; repB.hidden = !lvl.repeat; tip.textContent = lvl.tip; drawProg();
  }
  /* the default game system from the desk (shared/device.css, lilac), as pixels: 80 x 46 */
  function handheld(x, y, on, t){
    function b(X, Y, w, h, c){ px(x + X, y + Y, w, h, c); }
    var D = "#9a85cf", l = "#b8a8e0", d = "#7e69b6", k = "#3d3456", p = "#2b2440", K = C.K;
    b(4, 0, 72, 46, K); b(1, 3, 78, 40, K); b(2, 1, 76, 44, K);
    b(5, 1, 70, 44, D); b(3, 2, 74, 42, D); b(2, 4, 76, 38, D);
    b(5, 1, 70, 2, l); b(3, 3, 3, 1, l); b(74, 3, 3, 1, l); b(2, 38, 76, 4, d); b(3, 42, 74, 2, d); b(5, 44, 70, 1, d);
    b(22, 6, 36, 29, k); b(23, 5, 34, 31, k); b(25, 8, 30, 25, on ? "#cfe0b7" : "#5c6b52");
    if (on){ b(25, 31, 30, 2, "#a9c48c"); var j = RM ? 0 : [0, 1, 3, 3, 1, 0, 0, 0][Math.floor(t / 90) % 8]; g.drawImage(j > 1 ? SP.wings || SP.chick : SP.chick, x + 30, y + 12 - j); }
    b(26, 9, 6, 1, "#fffcf0"); b(26, 10, 3, 1, "#fffcf0"); b(23, 7, 1, 2, on ? "#ff7a5c" : p);
    b(9, 15, 5, 13, p); b(5, 19, 13, 5, p); b(9, 15, 5, 1, k); b(5, 19, 4, 1, k); b(14, 19, 4, 1, k); b(11, 21, 1, 1, "#000");
    function btn(X, Y, c, c2){ b(X + 1, Y, 4, 6, c); b(X, Y + 1, 6, 4, c); b(X + 1, Y + 5, 4, 1, c2); b(X + 1, Y + 1, 1, 1, "#fffcf0"); b(X + 1, Y + 6, 4, 1, K); }
    btn(61, 21, "#e8946c", "#c86c47"); btn(69, 15, "#f0d27a", "#cfa94a");
    b(34, 38, 5, 2, p); b(41, 38, 5, 2, p); for (var i = 0; i < 6; i++) b(63 + (i % 3) * 3, 33 + (i > 2 ? 3 : 0), 1, 1, p);
  }
  function drawItem(now){
    var t = now - item.t, cx = 80, cy = item.k === 2 ? 44 : 56, rot = RM ? 0 : now / 5200;
    for (var y = 0; y < H; y += 4) for (var x = 0; x < W; x += 4){ var dx = x + 2 - cx, dy = y + 2 - cy, r = Math.sqrt(dx * dx * .42 + dy * dy), a = (Math.atan2(dy, dx) / (Math.PI * 2) + 1 + rot) * 12; px(x, y, 4, 4, r < 33 ? "#fff6e0" : r < 38 ? "#ffedb8" : Math.floor(a) % 2 ? "#ffe08a" : "#ffd65c"); }
    var e = RM ? 1 : Math.min(1, t / 420), up = item.k === 1 ? Math.round((1 - e) * (1 - e) * 74 - Math.sin(e * Math.PI) * 5) : 0, bob = RM || e < 1 ? 0 : Math.round(Math.sin(now / 420));
    var dy0 = (item.k === 1 ? 33 : 21) + up + bob; px(48, dy0 + 51 - bob, 64, 2, "#dcae4a"); handheld(40, dy0, item.k === 2 || t > 700 || RM, now);
    [[18, 20], [138, 26], [26, 76], [134, 82], [80, 12]].forEach(function(s, i){ if (item.k === 2 && s[1] > 70) return; var q = RM ? 1 : Math.floor(now / 170 + i * 1.7) % 5; if (q > 3) return; var z = [1, 2, 3, 2][q]; px(s[0] - z, s[1], z * 2 + 1, 1, C.W); px(s[0], s[1] - z, 1, z * 2 + 1, C.W); });
    if (item.k === 2 && window.ICAPrizes && ICAPrizes.COIN){ var n = Math.min(10, item.n); for (var i = 0; i < n; i++){ var ct = t - i * 80; if (!RM && ct < 0) continue; var f = RM ? 0 : Math.max(0, 1 - ct / 180); ICAPrizes.sprite(g, ICAPrizes.COIN, Math.round(80 - n * 7 + i * 14 + 2), 88 - Math.round(f * 26) - (RM || ct < 180 ? 0 : [0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0][Math.floor(now / 90 + i) % 12])); } }
  }
  function draw(now){
    if (item) return drawItem(now);
    var t = now - t0;
    lvl.map.forEach(function(r, y){ for (var x = 0; x < r.length; x++){
      var k = r[x], X = x * T, Y = y * T, s = L * 13;
      if (PATHS.indexOf(k) > -1){ var open = [isPath(x, y - 1), isPath(x + 1, y), isPath(x, y + 1), isPath(x - 1, y)]; pathTile(X, Y, s, open); }
      else if (k === "f") flowers(X, Y, s); else grass(X, Y, s);
    } });
    pond(t);
    // a faint tile grid, so each step is easy to count
    g.globalAlpha = .1; g.fillStyle = C.K; for (var gx = T; gx < W; gx += T) g.fillRect(gx, 0, 1, H); for (var gy = T; gy < H; gy += T) g.fillRect(0, gy, W, 1); g.globalAlpha = 1;
    lvl.map.forEach(function(r, y){ for (var x = 0; x < r.length; x++){ if (r[x] === "b") bush(x * T, y * T); else if (r[x] === "t") tree(x * T, y * T); } });
    if (L === 1) building(3 * T + 2, 1, 3 * T - 4, 2 * T - 3);
    if (lvl.goal && !outro) goal(lvl.goal.x * T, lvl.goal.y * T, t);
    if (showHint && lvl.hint) lvl.hint.forEach(function(p, i){ if (RM || Math.floor(t / 220) % (lvl.hint.length + 3) >= i) { px(p[0] * T + 8, p[1] * T + 8, 4, 4, C.F); px(p[0] * T + 9, p[1] * T + 9, 2, 2, C.Y); } });
    if (outro && outro.mugi){ var mb = RM ? 0 : (Math.floor(t / 420) % 2); shadow(5 * T + 10, 2 * T + 18, 7, 2); g.drawImage(SP.mugi, 5 * T, 2 * T - 12 - mb); }
    var bob = RM ? 0 : (running || mode === "talk" ? Math.round(Math.sin(t / 160)) : 0), hop = hopT > now ? -Math.round(Math.sin((hopT - now) / 300 * Math.PI) * 6) : 0;
    var img = SP[pose] || SP.chick; if (pose === "chick" && running && Math.floor(t / 150) % 2) img = SP.step;
    var cx = Math.round(pos.x * T + pos.dx), cy = Math.round(pos.y * T + pos.dy);
    shadow(cx + 10, cy + 18, 7, 2);
    g.drawImage(img, cx, cy + bob + hop - 3);
    if (!bub.hidden){ bub.style.left = (pos.x * T + pos.dx + 10) * scale + "px"; bub.style.top = (pos.y * T + pos.dy - 4) * scale + "px"; }
  }
  function loop(now){ if (ended) return; draw(now); requestAnimationFrame(loop); }
  requestAnimationFrame(loop);

  /* dialogue: a queue of lines; each tap shows the next one */
  var queue = [], after = null;
  function say(lines, then){ queue = lines.slice(); after = then; code.hidden = true; box.hidden = false; mode = "talk"; nextLine(); }
  function nextLine(){
    var l = queue.shift();
    if (!l){ var a = after; after = null; if (a) a(); return; }
    if (typeof l === "string") l = {t:l};
    who.textContent = l.who === "mugi" ? "MUGI" : l.who === "chick" ? (revealed ? "THE IT CHICK" : "CHICK") : "";
    face.hidden = l.who !== "mugi"; if (l.who === "mugi") face.src = ICA.base + "shared/mascot/pixel/mugi-px-" + (l.mood || "hello") + ".webp";
    item = l.item ? {k: l.item, n: l.n || 0, t: performance.now()} : null;
    if (l.item){ who.textContent = "NEW ITEM!"; if (l.run) l.run(); if (l.item === 1){ if (window.ICATheme) ICATheme.item(); } else for (var ci = 0; ci < Math.min(10, l.n); ci++) setTimeout(function(k){ return function(){ if (!ended) sfx("ok", k); }; }(ci), RM ? 0 : ci * 80); }
    if (l.full){ loud = true; if (window.ICATheme) ICATheme.full(); }
    if (l.who === "chick"){ cheep(l.t); hopT = performance.now() + 300; }
    if (l.reveal) revealed = true;
    if (l.choice){ text.textContent = l.t; var b = document.createElement("button"); b.className = "pi-choice"; b.type = "button"; b.textContent = l.choice; text.appendChild(document.createElement("br")); text.appendChild(b); b.onclick = function(e){ e.stopPropagation(); sfx("tap"); nextLine(); }; nextB.hidden = true; b.focus(); }
    else { text.textContent = l.t; nextB.hidden = !!l.item; if (l.item){ var mine = item; setTimeout(function(){ if (item === mine && !ended) nextB.hidden = false; }, l.item === 1 ? 1500 : 900); } }
    if (l.bubble){ bub.hidden = false; bub.textContent = l.bubble; } else bub.hidden = true;
    if (l.pose) pose = l.pose;
  }
  box.addEventListener("click", function(){ if (!nextB.hidden){ sfx("tap"); nextLine(); } });

  /* the program, shown as arrows and as code */
  function lines(){
    var out = [];
    if (lvl.repeat && rep > 1){ out.push({s:"for i in range(" + rep + "):", i:-1}); steps.forEach(function(s, i){ out.push({s:"    chick." + WORD[s] + "()", i:i}); }); }
    else steps.forEach(function(s, i){ out.push({s:"chick." + WORD[s] + "()", i:i}); });
    if (!out.length) out.push({s:"# your steps will appear here", i:-2});
    return out;
  }
  function drawProg(){
    var cells = "";
    for (var i = 0; i < lvl.slots; i++){ var s = steps[i]; cells += '<span class="pi-slot' + (s ? " on" : "") + '" data-i="' + i + '">' + (s ? ARROW[s] : "") + '</span>'; }
    prog.innerHTML = cells + (lvl.repeat ? '<span class="pi-x">×' + rep + '</span>' : "");
    repB.textContent = "↻ ×" + rep;
    src.innerHTML = lines().map(function(l){ return '<span data-i="' + l.i + '"' + (l.i === -2 ? ' class="cm"' : "") + '>' + l.s.replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</span>'; }).join("\n");
  }
  code.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b || running) return; var c = b.dataset.c;
    if (WORD[c]){ if (steps.length < lvl.slots){ steps.push(c); sfx("flip"); } else sfx("no"); }
    else if (c === "del"){ steps.pop(); sfx("tap"); }
    else if (c === "rep"){ rep = rep % 4 + 1; sfx("tap"); }
    else if (c === "run"){ if (steps.length) run(); else sfx("no"); return; }
    drawProg();
  });
  function highlight(i, loopLine){
    prog.querySelectorAll(".pi-slot").forEach(function(s){ s.classList.toggle("now", +s.dataset.i === i); });
    src.querySelectorAll("span").forEach(function(s){ var k = +s.dataset.i; s.classList.toggle("now", k === i || (loopLine && k === -1)); });
  }
  function wait(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
  function slide(dx, dy){
    if (RM){ pos.x += dx; pos.y += dy; return wait(220); }
    return new Promise(function(res){ var a = performance.now(), D = 260; (function f(n){ var k = Math.min(1, (n - a) / D); pos.dx = dx * T * k; pos.dy = dy * T * k; if (k < 1) requestAnimationFrame(f); else { pos.x += dx; pos.y += dy; pos.dx = pos.dy = 0; res(); } })(a); });
  }
  function bump(dx, dy){
    pose = "bonk"; sfx("no"); if (RM) return wait(250);
    return new Promise(function(res){ var a = performance.now(); (function f(n){ var k = (n - a) / 220; pos.dx = dx * 5 * Math.sin(Math.min(1, k) * Math.PI); pos.dy = dy * 5 * Math.sin(Math.min(1, k) * Math.PI); if (k < 1) requestAnimationFrame(f); else { pos.dx = pos.dy = 0; res(); } })(a); });
  }
  function run(){
    running = true; code.classList.add("busy"); bub.hidden = true;
    var list = []; for (var r = 0; r < rep; r++) steps.forEach(function(s, i){ list.push([s, i]); });
    var k = 0;
    (function nextStep(){
      if (k >= list.length){ highlight(-3); return oops("short"); }
      var s = list[k][0], i = list[k][1]; k++; highlight(i, lvl.repeat && rep > 1);
      var d = {U:[0,-1], D:[0,1], L:[-1,0], R:[1,0]}[s];
      if (!free(pos.x + d[0], pos.y + d[1])) return bump(d[0], d[1]).then(function(){ oops("bonk"); });
      sfx("tick"); slide(d[0], d[1]).then(function(){ if (lvl.goal && pos.x === lvl.goal.x && pos.y === lvl.goal.y) return win(); nextStep(); });
    })();
  }
  function oops(kind){
    bonks++; bub.hidden = false; bub.textContent = kind === "short" ? "?" : "BUG!";
    if (bonks >= 2) showHint = true;
    wait(900).then(function(){
      pos = {x:start.x, y:start.y, dx:0, dy:0}; pose = "chick"; running = false; code.classList.remove("busy"); highlight(-3); bub.hidden = true;
      who.textContent = ""; face.hidden = true; nextB.hidden = true;
      text.textContent = kind === "short" ? "The chick stopped before the sparkle. Add more steps and run it again."
        : bonks >= 2 ? "Bonk! The little dots show one way through. Fix your steps and run it again."
        : "Bonk! That’s a bug: the program ran, but a step didn’t do what we meant. Change it and run again.";
      tip.textContent = kind === "short" ? lvl.tip : "Debugging means finding the step that went wrong and fixing it. Every programmer does it, every day.";
    });
  }
  function win(){
    running = false; highlight(-3); pose = "wings"; sfx("clear"); hopT = performance.now() + 300; code.classList.remove("busy");
    wait(700).then(function(){
      if (L === 0) say([{t:lvl.win[0], who:"chick", pose:"happy"}, {t:lvl.win[1]}], function(){ load(1); say(LEVELS[1].intro, play); });
      else ending();
    });
  }
  function play(){ who.textContent = ""; face.hidden = true; nextB.hidden = true; text.textContent = lvl.repeat ? "Two steps, then Repeat. What pattern climbs the hill?" : "Tap the arrows to build the chick’s steps, then ▶ Run."; code.hidden = false; box.hidden = false; mode = "code"; }
  function ending(){
    outro = {mugi:false}; pose = "wings"; hopT = performance.now() + 300;
    wait(700).then(function(){ outro.mugi = true; sfx("flip"); return wait(600); }).then(function(){
      say([{t:"Oh! There you are!", who:"mugi", mood:"oops"},
           {t:"Thank you for walking it all the way here. Though... I should probably tell you something.", who:"mugi", mood:"think"},
           {t:"That isn’t just any chick. That’s THE IT Chick: our mascot, and the head of this whole Academy.", who:"mugi", mood:"tip", reveal:true},
           {t:"Cheep.", who:"chick", pose:"happy"},
           {t:"It knows every path in this town. It doesn’t get lost. ...It was testing you, wasn’t it?", who:"mugi", mood:"oops"},
           {t:"Wait. Are you the new student starting today?", who:"mugi", mood:"think", choice:"Yes, that’s me!"},
           {t:"Then you’ve already passed your first test! Welcome to IT CHICK Academy!" + (ICA.newWelcome ? "" : " Come in, come in!"), who:"mugi", mood:"yay", pose:"wings"}].concat(!ICA.newWelcome ? [] : [
           {t:"I have something for you. Every new student gets one!", who:"mugi", mood:"tip"}]
           .concat(gift())
           .concat([{t:"The games that practice your lessons are always free. A Just for fun game costs one token, and you get 3 free tokens every day.", who:"mugi", mood:"tip", pose:"happy"},
           {t:"Now, come in, come in!", who:"mugi", mood:"yay", pose:"wings"}])), function(){ cleared = true; close(); });
    });
  }
  /* owner, 23 Dec 2026: Mugi gives the new student the game system and the 10 starter tokens (once; when the story is played
     again, the tokens the player has now are inside). The tokens are given here, so no note pops up later over a game. */
  function gift(){
    var Z = window.ICAPrizes, l = [{t:"You got a game system! The whole Arcade is inside.", item:1}], n;
    try { if (!Z || !Z.giveStarter) return l;
      if (!Z.load().gift || ICA.preview) l.push({t:"And " + Z.tok(Z.TOK.gift) + " to play with!", item:2, n:Z.TOK.gift, run:function(){ try { Z.giveStarter("intro", true); } catch(e){} }});
      else if ((n = Z.tokens().total)) l.push({t:"Your " + Z.tok(n) + (n === 1 ? " is" : " are") + " safe inside.", item:2, n:n});
    } catch(e){}
    return l;
  }
  function close(){
    if (ended) return; ended = true; window.removeEventListener("resize", fit); if (window.ICATheme) ICATheme.stop();
    /* a skipped intro: the last page of the setup (index.html) gives the starter tokens instead */
    function finish(){ if (host.parentNode) host.parentNode.removeChild(host); document.documentElement.style.overflow = ""; if (done) done();
      if (cleared && !ICA.newWelcome) try { if (window.ICAPrizes && ICAPrizes.giveStarter) ICAPrizes.giveStarter("intro"); } catch(e){} }
    if (RM) return finish();
    // squares grow across the screen from the top left (a classic 8-bit transition), a white flash, then the welcome fades in
    var wc = document.createElement("canvas"), dpr = Math.min(2, window.devicePixelRatio || 1), Wd = innerWidth, Hd = innerHeight, CELL = 28;
    wc.className = "pi-wipe"; wc.width = Wd * dpr; wc.height = Hd * dpr; document.body.appendChild(wc);
    var x = wc.getContext("2d"); x.scale(dpr, dpr); x.fillStyle = "#fff6e6";
    var cols = Math.ceil(Wd / CELL), rows = Math.ceil(Hd / CELL), a = performance.now(), D = 520;
    (function f(n){
      var k = Math.min(1, (n - a) / D); x.clearRect(0, 0, Wd, Hd);
      for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++){ var d = (i / cols + j / rows) / 2, s = Math.max(0, Math.min(1, (k * 1.7 - d) * 2.2)) * CELL; if (s > 0) x.fillRect(i * CELL + (CELL - s) / 2, j * CELL + (CELL - s) / 2, s + .5, s + .5); }
      if (k < 1) return requestAnimationFrame(f);
      sfx("flip"); finish();
      wc.classList.add("flash"); setTimeout(function(){ wc.classList.add("gone"); }, 90); setTimeout(function(){ if (wc.parentNode) wc.parentNode.removeChild(wc); }, 700);
    })(a);
  }
  host.querySelector(".pi-skip").onclick = close;
  // the theme tune from the first tap (browsers need one before sound): quiet on the first screen, then 8-bit (see top)
  var started = false, loud = false;
  function music(){ host.removeEventListener("pointerdown", music, true); document.removeEventListener("keydown", music, true); started = true; if (!ended && window.ICATheme) ICATheme.loop("chip", {hush: !loud, welcome: true}); }
  host.addEventListener("pointerdown", music, true); document.addEventListener("keydown", music, true);
  document.addEventListener("ica:settings", function vs(e){   // turned up from 0 on the slider: start again
    if (ended){ document.removeEventListener("ica:settings", vs); return; }
    if (started && window.ICATheme && !ICATheme.playing() && ICA.vol("music")) ICATheme.loop("chip", {hush: !loud, welcome: true});
  });
  document.addEventListener("keydown", function key(e){
    if (ended){ document.removeEventListener("keydown", key); return; }
    if (mode === "code" && !running){ var m = {ArrowUp:"U", ArrowDown:"D", ArrowLeft:"L", ArrowRight:"R", Backspace:"del", Enter:"run"}[e.key]; if (m){ e.preventDefault(); var b = code.querySelector('[data-c="' + m + '"]'); if (b) b.click(); } }
    else if (mode === "talk" && (e.key === "Enter" || e.key === " ") && !nextB.hidden){ e.preventDefault(); sfx("tap"); nextLine(); }
  });

  load(0);
  say([{t:"Sound on? You can change the volume at the top.", choice:"▶ Start"},
       {t:"It’s your first day. You’re on your way to IT CHICK Academy..."},
       {t:"Cheep?", who:"chick", bubble:"?", full:true},
       {t:"A small chick in round glasses is standing in the street, holding a tiny book. It keeps looking up the hill, toward the Academy."},
       {t:"Is it lost? It seems to want you to lead the way."}].concat(LEVELS[0].intro), play);
};
})();
