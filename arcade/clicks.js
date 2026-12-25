/* A click for everything in the Arcade that can be tapped (owner, 26 Dec 2026). What has its own sound keeps it; every other button, link, switch and menu gets the small "tap".
   On the way to another page the next page waits until the sound is out (never longer than 0.3 s). Loaded right after arcadefx.js by every Arcade page. */
(function(root){
"use strict";
var A = root.ArcadeFX, D = document, n = 0, KEY = "itchick-arcade-click"; if (!A || A.clicks) return; A.clicks = true;
["sfx", "tone", "noise"].forEach(function(k){ var f = A[k]; A[k] = function(){ n++; return f.apply(A, arguments); }; });
function on(){ try { return A.soundOn() && A.fxVol() > 0; } catch(e){ return true; } }
var SEL = "button,a[href],summary,select,[role=button],[role=tab],[role=switch],[data-today],[data-tap],input[type=checkbox],input[type=radio]";
function what(e){ var t = e.target && e.target.closest && e.target.closest(SEL); if (!t) return null;
  /* the buttons on the screen of a running game belong to the game */
  if (D.documentElement.classList.contains("rg-playing") && t.closest(".rg-scr") && !t.closest(".rg-menu,.rg-tmenu,dialog")) return null; return t; }
/* the sound is out, or it can't play: go on */
function heard(go){ if (!on()) return go(); var c = null, t0 = Date.now(); try { c = A.fxOut() && A.fxOut().ctx; } catch(e){} (function w(){ var ms = Date.now() - t0; if (!c || c.state === "running" || ms > 170) return setTimeout(go, 110); setTimeout(w, 15); })(); }
/* AFX.leave(href): the tap, then the other page */
A.leave = function(href){ if (on()) A.sfx("tap"); heard(function(){ location.href = href; }); };
root.addEventListener("click", function(e){ var t = what(e), was = n; if (t) setTimeout(function(){ if (n === was && !t.hasAttribute("data-quiet") && t.getAttribute("aria-disabled") !== "true") A.sfx("tap"); }, 0); }, true);
/* links: last in line, so whoever handles the click itself comes first */
root.addEventListener("click", function(e){ var a = e.target && e.target.closest && e.target.closest("a[href]"); if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target && a.target !== "_self" || a.hasAttribute("download") || a.protocol !== location.protocol || !on()) return;
  if (a.pathname === location.pathname && a.search === location.search && a.hash) return; e.preventDefault(); if (a.getAttribute("data-go")) return; a.setAttribute("data-go", "1"); setTimeout(function(){ a.removeAttribute("data-go"); }, 1500); heard(function(){ location.href = a.href; }); });
})(window);
