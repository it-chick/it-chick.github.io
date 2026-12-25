/* The player's own game system comes up, its screen lights, the map appears on it in small pixels, and in one smooth move we fly in while the picture sharpens (owner's idea, 24 Dec 2026).
   GameSystem.html(size)            the little device as HTML, painted like the one on the study desk (color and style from the Prize Counter)
   GameSystem.paint(box)            puts the worn color and style on every device in a box
   GameSystem.open(ready, start)    ready = a promise (the game files), start() opens the game under the picture and returns its element
   GameSystem.go(href)              the same, on the way to another page; that page loads this file in its head and arrives by itself
   A tap skips it, the second time in a visit it is shorter, and with reduced motion it isn't there at all. The device: shared/device.css. */
(function(root){
"use strict";
var D = document, KEY = "itchick-gs", COL = ["#c3d6a6", "#bdd19e", "#cadbb0", "#c3d6a6", "#b6cb97"];
function base(){ return root.ICA && root.ICA.base || ""; }
function calm(){ try { return root.matchMedia("(prefers-reduced-motion: reduce)").matches || !!(root.ICA && root.ICA.load().settings.calm); } catch(e){ return false; } }
function store(k, v){ try { if (v === undefined) return sessionStorage.getItem(KEY + k); if (v === null) sessionStorage.removeItem(KEY + k); else sessionStorage.setItem(KEY + k, v); } catch(e){} return null; }
function hash(x, y){ var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); }
function css(){ if (!D.getElementById("gs-css")){ var e = D.createElement("style"); e.id = "gs-css"; e.textContent =
  ".gs-dev{display:inline-block;position:relative;vertical-align:middle}.gs-dev .console{position:absolute;left:0;top:0;width:220px;max-width:none;transform-origin:0 0}.gs-dev .cscreen{font-family:Silkscreen,monospace}" +
  ".gs{position:fixed;inset:0;z-index:99999;overflow:hidden;background:radial-gradient(circle at 50% 46%,rgba(90,56,38,0) 0,rgba(20,12,8,.55) 90%),#2b1a12;opacity:0;transition:opacity .12s;touch-action:none;cursor:pointer}.gs.in{opacity:1}" +
  ".gs-hold{position:absolute;left:50%;top:46%;width:0;height:0;will-change:transform}.gs-hold .console{position:absolute;left:-110px;top:-67px;width:220px;max-width:none;transform:none;filter:brightness(.82);transition:filter .25s}.gs.lit .console{filter:none}" +
  ".gs .cscreen{overflow:hidden;font-size:0}.gs .cscreen>canvas{width:44px;height:44px;image-rendering:pixelated;opacity:0;transform:translateY(8px);transition:opacity .12s,transform .22s cubic-bezier(.3,1.7,.5,1)}.gs.lit .cscreen>canvas{opacity:1;transform:none}.gs .console[data-dstyle=cart] .cscreen>canvas{width:26px;height:31px!important}.gs:not(.lit) .cscreen{background:#4a5444}" +
  ".gs-px{position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:0 0;image-rendering:pixelated;opacity:0;will-change:transform,opacity}" +
  ".gs-panel{display:grid;gap:12px;margin:0}.gs-panel button{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;box-sizing:border-box;padding:16px 14px 14px;border:3px solid #3b2419;border-radius:16px;background:#fff1c7;color:#3b2419;font:inherit;text-align:center;cursor:pointer;touch-action:manipulation}.gs-panel .or{text-align:center;font-size:.95em;line-height:1.1;margin:-3px 0}.gs-panel button b{font-size:18.5px;line-height:1.3}.gs-panel button span.t{font-size:15.5px;line-height:1.45}.gs-panel button.plain{background:#fffcf4;padding:12px 14px}.gs-panel button:hover{filter:brightness(1.03)}.gs-panel button:focus-visible{outline:3px solid #1f7a7c;outline-offset:3px}.gs-panel .gs-dev{margin:2px 0 10px;transition:transform .15s}.gs-panel button:hover .gs-dev{transform:translateY(-3px) rotate(-1deg)}.gs-panel .res{padding:14px;border:3px solid #3b2419;border-radius:16px;background:#e8f6d4;color:#3b2419;text-align:center;font-size:17px;line-height:1.45;margin:0}"; (D.head || D.documentElement).appendChild(e); }
  if (!D.querySelector('link[href*="device.css"]')){ var l = D.createElement("link"); l.rel = "stylesheet"; l.href = base() + "shared/device.css?v=1"; (D.head || D.documentElement).appendChild(l); } }
var BODY = '<span class="dpad"></span><span class="cscreen">▶ PLAY</span><span class="abtn"><i></i><i></i></span>';
function html(w){ css(); w = w || 132; return '<span class="gs-dev" aria-hidden="true" style="width:' + w + "px;height:" + Math.round(w / 1.65) + 'px"><span class="console" style="transform:scale(' + w / 220 + ')">' + BODY + "</span></span>"; }
function paint(box){ [].forEach.call((box || D).querySelectorAll(".gs-dev .console,.gs .console"), function(c){ try { root.ICAPrizes.paintDevice(c, c.dataset.c, c.dataset.s); } catch(e){} }); }
/* the chick waits on the little screen (with its hat, if it wears one) */
function chick(box){ var c = D.createElement("canvas"), s = box.querySelector(".cscreen"); c.width = 22; c.height = 26; c.style.height = "52px"; if (!root.ChickPix || !root.ICAPrizes){ s.style.fontSize = "10px"; return; } s.textContent = ""; s.appendChild(c); try { if (root.ChickPix) root.ChickPix.sprites(); root.ICAPrizes.drawChick(c); } catch(e){} }
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) try { root.ArcadeFX.tone(f, t, d, ty, v, sl); } catch(e){} }
var snd = {up: function(){ T(196, 0, .16, "triangle", .22, 392); }, on: function(){ [523, 659, 784, 1047].forEach(function(f, i){ T(f, i * .07, i === 3 ? .34 : .09, "square", .07); T(f / 2, i * .07, .1, "triangle", .16); }); }, dive: function(){ T(330, 0, .42, "sawtooth", .05, 1320); T(165, 0, .42, "triangle", .2, 660); }, px: function(i){ T(440 + i * 110, 0, .05, "square", .05); }};

/* ---------- the overlay ---------- */
/* LEV = how many blocks fit across the screen, from rough to fine; two neighbors are always mixed, so nothing jumps. FLY = the flight into the little screen, TAIL = what is left to sharpen after it. */
var LEV = [16, 24, 36, 54, 80, 120, 180], FLY = .46, TAIL = .2, BLK = 26;
function smooth(k){ k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }
function show(o){ css(); var el = D.createElement("div"), again = store("-seen"), q = again ? .8 : 1, dead = false, fast = false; store("-seen", "1");
  el.className = "gs"; el.setAttribute("aria-hidden", "true"); el.innerHTML = '<div class="gs-hold"><span class="console">' + BODY + '</span></div><canvas class="gs-px"></canvas>'; D.body.appendChild(el); paint(el.parentNode); chick(el);
  if (o.look){ try { root.ICAPrizes.paintDevice(el.querySelector(".console"), o.look[0], o.look[1]); } catch(e){} }
  var hold = el.querySelector(".gs-hold"), px = el.querySelector(".gs-px"), g = px.getContext("2d"), W = root.innerWidth, H = root.innerHeight, big = Math.min(1.75, W / 270, H / 260), state = "in", t0 = 0, raf = 0, ready = false, lit = false, src = null, Z = null, n = 0, wide = W > 600 ? 1.6 : 1, last = -1, sm = [D.createElement("canvas"), D.createElement("canvas")], tmp = D.createElement("canvas");
  px.width = W; px.height = H; el.addEventListener("pointerdown", function(e){ e.preventDefault(); fast = true; }); requestAnimationFrame(function(){ el.classList.add("in"); }); snd.up();
  Promise.resolve(o.ready).then(function(){ ready = true; }, function(){ stop(); if (o.fail) o.fail(); });
  function stop(){ if (dead) return; dead = true; cancelAnimationFrame(raf); el.remove(); }
  function ease(k){ k = Math.max(0, Math.min(1, k)); return 1 - Math.pow(1 - k, 3); }
  function put(y, s, r){ hold.style.transform = "translate3d(0," + y + "px,0) rotate(" + r + "deg) scale(" + s + ")"; }
  var TI = .28 * q, TL = TI + .2 * q, FL = FLY * q, TT = TAIL * q;
  function loop(now){ if (dead) return; raf = requestAnimationFrame(loop); if (!t0) t0 = now; var t = (now - t0) / 1000, k;
    if (state === "in"){ if (fast) t = 9; k = ease(t / TI); put((1 - k) * H * .75, big * (.7 + .3 * k), (1 - k) * -14); if (!lit && t > TI * .85){ lit = true; el.classList.add("lit"); snd.on(); }
      /* the game is built behind the picture while the device stands still, so the flight never stutters */
      if (t > TL && ready){ state = "build"; n = 0; put(0, big, 0); } return; }
    if (state === "build"){ if (++n === 1 && !o.leave) src = o.start(); if (n > (o.leave ? 1 : 3)){ state = "fly"; t0 = now; aim(); snd.dive(); } return; }
    if (fast) t = 9; var e = smooth(t / FL), S = Math.pow(Z.s, 1 - e), a = (S - Z.s) / (1 - Z.s), cx = Z.x + (W / 2 - Z.x) * a, cy = Z.y + (H / 2 - Z.y) * a, u = Math.min(1, t / (FL + TT));
    if (e < 1){ hold.style.transform = "translate3d(" + (cx - W / 2 - Z.dx * S / Z.s) + "px," + (cy - H * .46 - Z.dy * S / Z.s) + "px,0) scale(" + big * S / Z.s + ")"; var cut = (H - Z.h / Z.s) / 2 * (1 - a); px.style.transform = "translate3d(" + (cx - W / 2 * S) + "px," + (cy - H / 2 * S) + "px,0) scale(" + S + ")"; px.style.clipPath = "inset(" + cut + "px 0 round " + 5 * (1 - a) / S + "px)"; px.style.opacity = Math.min(1, t / (FL * .22)); }
    else if (hold.parentNode){ hold.remove(); el.style.background = "none"; px.style.transform = px.style.clipPath = "none"; px.style.opacity = 1; if (o.leave){ blocks(g, W, H, 0); o.start(); state = "gone"; cancelAnimationFrame(raf); return; } }
    if (o.leave){ if (last < 0){ last = 0; blocks(g, W, H, 0); } return; }
    if (u >= 1){ stop(); return; } var p = Math.pow(u, 2.1) * (LEV.length - 1), i = Math.floor(p); if (i > last){ last = i; if (i) snd.px(i); } mix(i, smooth(p - i)); if (u > .86) px.style.opacity = 1 - (u - .86) / .14; }
  /* where the little screen is: its middle, its size, and how far that is from the middle of the device */
  function aim(){ var a = el.querySelector(".cscreen").getBoundingClientRect(); Z = {s: a.width / W, x: a.left + a.width / 2, y: a.top + a.height / 2, h: a.height}; Z.dx = Z.x - W / 2; Z.dy = Z.y - H * .46; }
  function mix(i, f){ g.imageSmoothingEnabled = false; g.globalAlpha = 1; g.drawImage(small(0, i), 0, 0, W, H); if (f > .02 && LEV[i + 1]){ g.globalAlpha = f; g.drawImage(small(1, i + 1), 0, 0, W, H); g.globalAlpha = 1; } }
  function small(j, i){ var c = sm[j], n = Math.round(LEV[i] * wide), m = Math.round(n * H / W); if (c.width !== n || c.height !== m){ c.width = n; c.height = m; } picture(c.getContext("2d"), n, m, src); return c; }
  function picture(g, n, m, adv){ var s = n / W, a, b; g.imageSmoothingEnabled = true; g.fillStyle = "#a9d18e"; g.fillRect(0, 0, n, m); if (!adv) return; var c = adv.querySelector(".adv-stage canvas"); b = adv.querySelector(".adv-bub");
    if (c && c.width){ a = c.getBoundingClientRect(); /* shrink in two steps, so that the blocks are clean averages */ var w = Math.max(1, Math.round(a.width * s * 2)), h = Math.max(1, Math.round(a.height * s * 2)); if (tmp.width !== w || tmp.height !== h){ tmp.width = w; tmp.height = h; } var x = tmp.getContext("2d"); x.imageSmoothingEnabled = true; x.drawImage(c, 0, 0, w, h); g.drawImage(tmp, a.left * s, a.top * s, a.width * s, a.height * s); g.fillStyle = "#3b2419"; g.fillRect(a.left * s, 0, a.width * s, a.top * s); }
    if (b){ a = b.getBoundingClientRect(); g.fillStyle = "#3b2419"; g.fillRect(a.left * s, a.top * s - 1, a.width * s, m); g.fillStyle = "#fff8e8"; g.fillRect(a.left * s, a.top * s, a.width * s, m); } }
  raf = requestAnimationFrame(loop); return {el: el, stop: stop}; }
/* the colors of the page we are going to, as squares (shared/mosaics.js; owner, 24 Dec): on the way out of a page they come up on the little screen and fill the picture, and on the next page they melt away from the middle.
   Without that file: the little screen's own green. t = 0 whole ... 1 gone */
var MO = null, AB = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function mosaic(href){ var M = root.GS_MOSAICS, k = /lessongames|pick/.test(href) ? "games" : /arcade\//.test(href) ? "arcade" : "", th = D.documentElement.getAttribute("data-theme"); if (k === "arcade" && (th === "dark" || th !== "light" && root.matchMedia("(prefers-color-scheme: dark)").matches)) k += "-dark"; return M && M[k + (root.innerWidth > 600 ? "-wide" : "")] || null; }
function blocks(g, W, H, t){ var n = MO ? MO.n : Math.round(BLK * (W > 600 ? 1.6 : 1)), rows = MO ? MO.d.length / n : 0, s = W / n, m = Math.ceil(H / s), R = Math.sqrt(n * n + m * m) / 2; g.clearRect(0, 0, W, H); for (var y = 0; y < m; y++) for (var x = 0; x < n; x++){ var dx = x + .5 - n / 2, dy = y + .5 - m / 2, d = Math.sqrt(dx * dx + dy * dy) / R * .55 + hash(x + 3, y + 7) * .2, k = smooth(1 - (t - d) / .25), w = s * k; if (k <= 0) continue; g.fillStyle = MO ? MO.p[AB.indexOf(MO.d[Math.min(y, rows - 1) * n + x])] : COL[Math.floor(hash(x, y) * COL.length)]; g.fillRect(x * s + (s - w) / 2, y * s + (s - w) / 2, w + (k === 1 ? .6 : 0), w + (k === 1 ? .6 : 0)); } }

function open(ready, start, o){ o = o || {}; if (calm()){ Promise.resolve(ready).then(start, o.fail); return; } show({ready: ready, start: start, fail: o.fail, look: o.look}); }
/* on the way to another page */
function go(href, o){ if (calm()){ location.href = href; return; } MO = mosaic(href); show({ready: 0, leave: true, look: o && o.look, start: function(){ store("-go", String(Date.now())); setTimeout(function(){ location.href = href; }, 40); return null; }}); }
/* the Arcade's loading screen (shared/engine.js): the same big pixels with Mugi's card in the middle; when everything is there, the card goes and the pixels melt away */
var ARR = null;
function loadArt(d){ var c = D.createElement("canvas"), W = root.innerWidth, H = root.innerHeight, g = c.getContext("2d"), m = MO = mosaic(location.pathname); if (!m) return; c.width = W; c.height = H; c.className = "lpx"; d.insertBefore(c, d.firstChild); d.classList.add("mos"); blocks(g, W, H, 0); if (ARR){ ARR(); ARR = null; }
  function gone(){ if (d.parentNode) d.parentNode.removeChild(d); }
  d.melt = function(){ d.classList.add("melt"); if (calm()) return setTimeout(gone, 60); MO = m; var t0 = 0; requestAnimationFrame(function f(now){ if (!t0) t0 = now; var k = (now - t0) / 420; if (k >= 1) return gone(); blocks(g, W, H, smooth(k) * 1.02); requestAnimationFrame(f); }); setTimeout(gone, 1500); }; }
function arrive(){ var t = +store("-go"); if (!t) return; store("-go", null); if (Date.now() - t > 12000 || calm()) return; css(); var el = D.createElement("div"), W = root.innerWidth, H = root.innerHeight, c, g, t0 = 0, began = false; el.className = "gs in"; el.style.cssText = "background:none;transition:none"; el.innerHTML = '<canvas class="gs-px" style="opacity:1"></canvas>'; D.documentElement.appendChild(el); c = el.firstChild; g = c.getContext("2d"); c.width = W; c.height = H; MO = mosaic(location.pathname); blocks(g, W, H, 0);
  ARR = function(){ began = true; el.remove(); };   /* the loading screen takes over */
  function out(){ if (began) return; began = true; requestAnimationFrame(function f(now){ if (!t0) t0 = now; var k = (now - t0) / 420; if (k >= 1){ el.remove(); return; } blocks(g, W, H, smooth(k) * 1.02); requestAnimationFrame(f); }); }
  if (D.readyState === "complete") setTimeout(out, 40); else root.addEventListener("load", function(){ setTimeout(out, 40); }); setTimeout(out, 1000); }
root.addEventListener("pageshow", function(e){ if (e.persisted) [].forEach.call(D.querySelectorAll(".gs"), function(x){ x.remove(); }); });
root.GameSystem = {html: html, paint: paint, open: open, go: go, css: css, loadArt: loadArt};
arrive();
})(window);
