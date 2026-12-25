/* The player's own game system comes up, its screen lights, and in one smooth move we fly into it (owner's idea, 24 Dec 2026).
   GameSystem.html(size)            the little device as HTML, painted like the one on the study desk (color and style from the Prize Counter)
   GameSystem.paint(box)            puts the worn color and style on every device in a box
   GameSystem.open(ready, start)    ready = a promise (the game files), start() opens the game under the picture and returns its element
   GameSystem.go(href)              the same, on the way to another page; that page loads this file in its head and arrives by itself
   A tap skips it, the second time in a visit it is shorter, and with reduced motion it isn't there at all. The device: shared/device.css. */
(function(root){
"use strict";
var D = document, KEY = "itchick-gs";
/* one plain dark color from the first moment to the last: the night of the Arcade skin in use (owner, 26 Dec 2026: no blurry squares any more) */
function dark(){ try { return root.ICAPrizes.shade("#17132b"); } catch(e){ return store("-dark") || "#17132b"; } }
function base(){ return root.ICA && root.ICA.base || ""; }
function calm(){ try { return root.matchMedia("(prefers-reduced-motion: reduce)").matches || !!(root.ICA && root.ICA.load().settings.calm); } catch(e){ return false; } }
function store(k, v){ try { if (v === undefined) return sessionStorage.getItem(KEY + k); if (v === null) sessionStorage.removeItem(KEY + k); else sessionStorage.setItem(KEY + k, v); } catch(e){} return null; }
function hash(x, y){ var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); }
function css(){ D.documentElement.style.setProperty("--gsn", dark()); if (!D.getElementById("gs-css")){ var e = D.createElement("style"); e.id = "gs-css"; e.textContent =
  ".gs-dev{display:inline-block;position:relative;vertical-align:middle}.gs-dev .console{position:absolute;left:0;top:0;width:220px;max-width:none;transform-origin:0 0}.gs-dev .cscreen{font-family:Silkscreen,monospace}" +
  ".gs{position:fixed;inset:0;z-index:99999;overflow:hidden;background:var(--gsn,#17132b);opacity:0;transition:opacity .12s;touch-action:none;cursor:pointer}.gs.in{opacity:1}" +
  ".gs-hold{position:absolute;left:50%;top:46%;width:0;height:0;will-change:transform}.gs-hold .console{position:absolute;left:-110px;top:-67px;width:220px;max-width:none;transform:none;filter:brightness(.82);transition:filter .25s}.gs.lit .console{filter:none}" +
  ".gs .cscreen{overflow:hidden;font-size:0}.gs .cscreen>canvas{width:44px;height:44px;image-rendering:pixelated;opacity:0;transform:translateY(8px);transition:opacity .12s,transform .22s cubic-bezier(.3,1.7,.5,1)}.gs.lit .cscreen>canvas{opacity:1;transform:none}.gs .console[data-dstyle=cart] .cscreen>canvas{width:26px;height:31px!important}.gs:not(.lit) .cscreen{background:#4a5444}" +
  ".gs-px{position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:0 0;image-rendering:pixelated;opacity:0;will-change:transform,opacity}" +
  ".gs-off{position:fixed;inset:0;z-index:99999}.gs-off i{position:absolute;left:0;right:0;height:50.2%;background:var(--gsn,#17132b);transform:scaleY(0)}.gs-off i:first-child{top:0;transform-origin:0 0}.gs-off i:nth-child(2){bottom:0;transform-origin:0 100%}.gs-off i{animation:gsoff .11s cubic-bezier(.5,0,.9,.6) forwards}.gs-off b{position:absolute;left:0;right:0;top:50%;height:4px;margin-top:-2px;background:#fff6d6;box-shadow:0 0 18px 4px #ffd65c;opacity:0;animation:gsline .15s .1s forwards}@keyframes gsoff{to{transform:scaleY(1)}}@keyframes gsline{0%{opacity:1;transform:scaleX(1)}55%{opacity:1;transform:scaleX(.012)}100%{opacity:0;transform:scaleX(.004)}}" +
  ".gs-panel{display:grid;gap:12px;margin:0}.gs-panel button{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;box-sizing:border-box;padding:16px 14px 14px;border:3px solid #3b2419;border-radius:16px;background:#fff1c7;color:#3b2419;font:inherit;text-align:center;cursor:pointer;touch-action:manipulation}.gs-panel .or{text-align:center;font-size:.95em;line-height:1.1;margin:-3px 0}.gs-panel button b{font-size:18.5px;line-height:1.3}.gs-panel button span.t{font-size:15.5px;line-height:1.45}.gs-panel button.plain{background:#fffcf4;padding:12px 14px}.gs-panel button:hover{filter:brightness(1.03)}.gs-panel button:focus-visible{outline:3px solid #1f7a7c;outline-offset:3px}.gs-panel .gs-dev{margin:2px 0 10px;transition:transform .15s}.gs-panel button:hover .gs-dev{transform:translateY(-3px) rotate(-1deg)}.gs-panel .res{padding:14px;border:3px solid #3b2419;border-radius:16px;background:#e8f6d4;color:#3b2419;text-align:center;font-size:17px;line-height:1.45;margin:0}"; (D.head || D.documentElement).appendChild(e); }
  if (!D.querySelector('link[href*="device.css"]')){ var l = D.createElement("link"); l.rel = "stylesheet"; l.href = base() + "shared/device.css?v=1"; (D.head || D.documentElement).appendChild(l); } }
var BODY = '<span class="dpad"></span><span class="cscreen">▶ PLAY</span><span class="abtn"><i></i><i></i></span>';
function html(w){ css(); w = w || 132; return '<span class="gs-dev" aria-hidden="true" style="width:' + w + "px;height:" + Math.round(w / 1.65) + 'px"><span class="console" style="transform:scale(' + w / 220 + ')">' + BODY + "</span></span>"; }
function paint(box){ [].forEach.call((box || D).querySelectorAll(".gs-dev .console,.gs .console"), function(c){ try { root.ICAPrizes.paintDevice(c, c.dataset.c, c.dataset.s); } catch(e){} }); }
/* the chick waits on the little screen (with its hat, if it wears one) */
function chick(box){ var c = D.createElement("canvas"), s = box.querySelector(".cscreen"); c.width = 22; c.height = 26; c.style.height = "52px"; if (!root.ChickPix || !root.ICAPrizes){ s.style.fontSize = "10px"; return; } s.textContent = ""; s.appendChild(c); try { if (root.ChickPix) root.ChickPix.sprites(); root.ICAPrizes.drawChick(c); } catch(e){} }
function quiet(){ try { return !!root.ICA.load().settings.advMute; } catch(e){ return false; } }
function T(f, t, d, ty, v, sl){ if (root.ArcadeFX && !quiet()) try { root.ArcadeFX.tone(f, t, d, ty, v, sl); } catch(e){} }
var snd = {up: function(){ T(196, 0, .16, "triangle", .22, 392); }, on: function(){ [523, 659, 784, 1047].forEach(function(f, i){ T(f, i * .07, i === 3 ? .34 : .09, "square", .07); T(f / 2, i * .07, .1, "triangle", .16); }); }, dive: function(){ T(330, 0, .42, "sawtooth", .05, 1320); T(165, 0, .42, "triangle", .2, 660); }};

/* ---------- the overlay ---------- */
/* FLY = the flight into the little screen, TAIL = the plain color goes and the game is there */
var FLY = .46, TAIL = .16;
function smooth(k){ k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }
function show(o){ css(); var el = D.createElement("div"), again = store("-seen"), q = (again ? .8 : 1) * (o.leave ? .62 : 1), dead = false, fast = false; store("-seen", "1");
  el.className = "gs"; el.setAttribute("aria-hidden", "true"); el.innerHTML = '<div class="gs-hold"><span class="console">' + BODY + '</span></div><canvas class="gs-px"></canvas>'; D.body.appendChild(el); paint(el.parentNode); chick(el);
  if (o.look){ try { root.ICAPrizes.paintDevice(el.querySelector(".console"), o.look[0], o.look[1]); } catch(e){} }
  var hold = el.querySelector(".gs-hold"), px = el.querySelector(".gs-px"), g = px.getContext("2d"), W = root.innerWidth, H = root.innerHeight, big = Math.min(1.75, W / 270, H / 260), state = "in", t0 = 0, raf = 0, ready = false, lit = false, Z = null, n = 0;
  px.width = px.height = 1; g.fillStyle = dark(); g.fillRect(0, 0, 1, 1); el.addEventListener("pointerdown", function(e){ e.preventDefault(); fast = true; }); requestAnimationFrame(function(){ el.classList.add("in"); }); snd.up();
  Promise.resolve(o.ready).then(function(){ ready = true; }, function(){ stop(); if (o.fail) o.fail(); });
  function stop(){ if (dead) return; dead = true; cancelAnimationFrame(raf); el.remove(); }
  function ease(k){ k = Math.max(0, Math.min(1, k)); return 1 - Math.pow(1 - k, 3); }
  function put(y, s, r){ hold.style.transform = "translate3d(0," + y + "px,0) rotate(" + r + "deg) scale(" + s + ")"; }
  var TI = .28 * q, TL = TI + .2 * q, FL = FLY * q, TT = TAIL * q;
  function loop(now){ if (dead) return; raf = requestAnimationFrame(loop); if (!t0) t0 = now; var t = (now - t0) / 1000, k;
    if (state === "in"){ if (fast) t = 9; k = ease(t / TI); put((1 - k) * H * .75, big * (.7 + .3 * k), (1 - k) * -14); if (!lit && t > TI * .85){ lit = true; el.classList.add("lit"); snd.on(); }
      /* the game is built behind the picture while the device stands still, so the flight never stutters */
      if (t > TL && ready){ state = "build"; n = 0; put(0, big, 0); } return; }
    if (state === "build"){ if (++n === 1 && !o.leave) o.start(); if (n > (o.leave ? 1 : 3)){ state = "fly"; t0 = now; aim(); snd.dive(); } return; }
    if (fast) t = 9; var e = smooth(t / FL), S = Math.pow(Z.s, 1 - e), a = (S - Z.s) / (1 - Z.s), cx = Z.x + (W / 2 - Z.x) * a, cy = Z.y + (H / 2 - Z.y) * a, u = Math.min(1, t / (FL + TT));
    if (e < 1){ hold.style.transform = "translate3d(" + (cx - W / 2 - Z.dx * S / Z.s) + "px," + (cy - H * .46 - Z.dy * S / Z.s) + "px,0) scale(" + big * S / Z.s + ")"; var cut = (H - Z.h / Z.s) / 2 * (1 - a); px.style.transform = "translate3d(" + (cx - W / 2 * S) + "px," + (cy - H / 2 * S) + "px,0) scale(" + S + ")"; px.style.clipPath = "inset(" + cut + "px 0 round " + 5 * (1 - a) / S + "px)"; px.style.opacity = Math.min(1, t / (FL * .22)); }
    else if (hold.parentNode){ hold.remove(); el.style.background = "none"; px.style.transform = px.style.clipPath = "none"; px.style.opacity = 1; if (o.leave){ o.start(); state = "gone"; cancelAnimationFrame(raf); return; } }
    if (o.leave) return; if (u >= 1){ stop(); return; } if (t > FL) px.style.opacity = 1 - (t - FL) / TT; }
  /* where the little screen is: its middle, its size, and how far that is from the middle of the device */
  function aim(){ var a = el.querySelector(".cscreen").getBoundingClientRect(); Z = {s: a.width / W, x: a.left + a.width / 2, y: a.top + a.height / 2, h: a.height}; Z.dx = Z.x - W / 2; Z.dy = Z.y - H * .46; }
  raf = requestAnimationFrame(loop); return {el: el, stop: stop}; }
function open(ready, start, o){ o = o || {}; if (calm()){ Promise.resolve(ready).then(start, o.fail); return; } show({ready: ready, start: start, fail: o.fail, look: o.look}); }
/* on the way to another page */
function go(href, o){ if (calm()){ location.href = href; return; } show({ready: 0, leave: true, look: o && o.look, start: function(){ store("-go", String(Date.now())); store("-dark", dark()); setTimeout(function(){ location.href = href; }, 40); return null; }}); }
/* the way out (owner, 26 Dec 2026): the picture closes to a bright line, the line to a dot, dark. No question before it (owner). The next page (the desk) lets the game system fly back to its place: land() */
function off(href){ if (calm()){ location.href = href; return; } css(); var el = D.createElement("div"); el.className = "gs-off"; el.setAttribute("aria-hidden", "true"); el.innerHTML = "<i></i><i></i><b></b>"; D.body.appendChild(el); [784, 440, 294].forEach(function(f, i){ T(f, i * .05, .08, "square", .06); T(f / 2, i * .05, .1, "triangle", .14); }); store("-off", String(Date.now())); store("-dark", dark()); setTimeout(function(){ location.href = href; }, 240); }
/* Home on every page of the Arcade that loads this file */
if (/\/arcade\//.test(location.pathname)) D.addEventListener("click", function(e){ var a = e.target.closest && e.target.closest(".topbar a.home"); if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); off(a.href); });
function land(){ var t = +store("-off"), R = D.documentElement; if (!t) return; store("-off", null); var dev = D.getElementById("device"); if (!dev || Date.now() - t > 12000 || calm()){ R.classList.remove("gs-dark"); return; } css();
  var el = D.createElement("div"), hold, W = root.innerWidth, H = root.innerHeight, big = Math.min(1.75, W / 270, H / 260), t0 = 0, dead = false, B; el.className = "gs lit"; el.setAttribute("aria-hidden", "true"); el.style.cssText = "opacity:1;transition:none;background:" + dark(); el.innerHTML = '<div class="gs-hold"><span class="console">' + BODY + "</span></div>"; D.body.appendChild(el); hold = el.firstChild; hold.style.transform = "scale(" + big + ")"; hold.querySelector(".cscreen").textContent = "";
  function stop(){ if (dead) return; dead = true; dev.style.visibility = ""; el.remove(); } el.addEventListener("pointerdown", stop);
  function begin(){ paint(el.parentNode); R.classList.remove("gs-dark"); dev.style.visibility = "hidden"; el.classList.remove("lit"); hold.querySelector(".console").style.filter = "none"; var t1 = Date.now(), last = "", same = 0;
    /* the desk fills up while it loads: the flight begins when the place of the device stays where it is (at most 0.9 s) */
    (function wait(){ if (dead) return; var b = dev.getBoundingClientRect(), k = Math.round(b.top + root.pageYOffset) + "/" + D.documentElement.scrollHeight, up = !root.ICA || root.ICA.units && root.ICA.units.length; same = k === last && up ? same + 1 : 0; last = k; if (same < 3 && Date.now() - t1 < 900) return setTimeout(wait, 25);
      if (b.bottom > H - 8 || b.top < 0) root.scrollTo(0, root.pageYOffset + b.top + b.height / 2 - H * .6); var m = /matrix\(([-\d.]+), ([-\d.]+)/.exec(getComputedStyle(dev).transform) || [0, 1, 0]; B = {s: dev.offsetWidth / 220, r: Math.atan2(+m[2], +m[1]) * 57.2958}; requestAnimationFrame(fly); })(); setTimeout(stop, 2400); }
  function fly(now){ if (dead) return; if (!t0){ t0 = now; T(660, 0, .26, "triangle", .14, 196); } var k = Math.min(1, (now - t0) / 380), e = smooth(k), b = dev.getBoundingClientRect(), up = Math.sin(e * 3.1416) * -H * .05; hold.style.transform = "translate3d(" + (b.left + b.width / 2 - W / 2) * e + "px," + ((b.top + b.height / 2 - H * .46) * e + up) + "px,0) rotate(" + B.r * e + "deg) scale(" + (big + (B.s - big) * e) + ")"; el.style.background = "color-mix(in srgb," + dark() + " " + Math.round((1 - e) * 100) + "%,transparent)"; if (k < 1) return requestAnimationFrame(fly); T(150, 0, .07, "triangle", .3, 90); stop(); }
  if (D.readyState !== "loading") begin(); else D.addEventListener("DOMContentLoaded", begin); }
/* the Arcade's loading screen (shared/engine.js): Mugi's card on the same dark color */
var ARR = null;
function loadArt(d){ d.style.background = dark(); d.classList.add("mos"); if (ARR){ ARR(); ARR = null; } function gone(){ if (d.parentNode) d.parentNode.removeChild(d); }
  d.melt = function(){ d.classList.add("out"); d.style.pointerEvents = "none"; setTimeout(gone, calm() ? 60 : 260); }; }
/* the next page begins in that color, too, and shows when it is ready */
function arrive(){ var t = +store("-go"); if (!t) return; store("-go", null); if (Date.now() - t > 12000 || calm()) return; css(); var el = D.createElement("div"), began = false; el.className = "gs in"; el.style.cssText = "transition:opacity .2s"; D.documentElement.appendChild(el);
  ARR = function(){ began = true; el.remove(); };   /* the loading screen takes over */
  function out(){ if (began) return; began = true; el.style.opacity = 0; el.style.pointerEvents = "none"; setTimeout(function(){ el.remove(); }, 220); }
  if (D.readyState === "complete") setTimeout(out, 30); else root.addEventListener("load", function(){ setTimeout(out, 30); }); setTimeout(out, 900); }
root.addEventListener("pageshow", function(e){ if (e.persisted) [].forEach.call(D.querySelectorAll(".gs"), function(x){ x.remove(); }); });
root.GameSystem = {html: html, paint: paint, open: open, go: go, off: off, css: css, loadArt: loadArt};
arrive(); land();
})(window);
