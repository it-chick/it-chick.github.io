/* Today's Challenge: hay bales go up a hill like stairs, one for every question. The chick starts at the bottom before dawn, and the bird waits at the top beside the golden bell.
   Right: a hop up to the next bale, which gets a little flag. Wrong: the chick stays where it is and is dizzy for a moment. The sky grows light with the questions; at the end the sun is up. */
(function(L){
"use strict";
var P = L.P, K = P.K, BASE = 78, RISE = 3.6;
var SKY = [["#2a2f5e", "#3d3f74", "#5d5088", "#8a6796", "#c98a98"], ["#6c78b8", "#a394c4", "#e0a9b4", "#f7c197", "#fde0a4"], ["#8fd0f0", "#a6daf3", "#bde3f6", "#d8effa", "#fdf3d0"]], FLAG = ["#e0503a", "#ffd65c", "#86b9e0", "#f6968c", "#a9d18e"];
function mix(a, b, k){ var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), o = 0; [16, 8, 0].forEach(function(s){ var x = A >> s & 255, y = B >> s & 255; o |= Math.round(x + (y - x) * k) << s; }); return "#" + (o + 0x1000000).toString(16).slice(1); }
function at(j, d){ return d < .5 ? mix(SKY[0][j], SKY[1][j], d * 2) : mix(SKY[1][j], SKY[2][j], d * 2 - 1); }
function n(S){ return S.v.n; }
/* step 0 = the ground on the left, 1..n = the bales */
function w(S){ return (S.W - 28 - 40) / n(S); }
function sx(S, i){ return i <= 0 ? 13 : 28 + w(S) * (i - .5); }
function sy(S, i){ return i <= 0 ? BASE : BASE - 4 - i * RISE; }
function bale(S, i){ var x = Math.round(28 + w(S) * (i - 1)), x2 = Math.round(28 + w(S) * i), y = Math.round(sy(S, i)), W = x2 - x, j; P.box(x, y - 1, W + 1, BASE - y + 1, K); P.box(x + 1, y, W - 1, BASE - y, "#e2b956"); P.box(x + 1, y, W - 1, 2, "#f6dc8c"); P.box(x2 - 1, y + 2, 1, BASE - y - 2, "#c99a3e");
  for (j = y + 5; j < BASE; j += 6) P.box(x + 2 + (j + i) % 3, j, Math.max(2, W - 6), 1, "#c99a3e"); }
function flag(S, i){ var x = Math.round(28 + w(S) * i) - 2, y = Math.round(sy(S, i)), k = S.rm ? 0 : Math.floor(S.t * 3 + i) % 2; P.box(x, y - 9, 1, 9, K); P.box(x - 5, y - 9 + k, 5, 4, K); P.box(x - 4, y - 8 + k, 4, 2, FLAG[i % 5]); }
function bell(S, x, y){ var s = S.v.ring > 0 && !S.rm ? Math.round(Math.sin(S.t * 22) * 2) : 0; P.box(x - 8, y - 21, 2, 21, K); P.box(x + 7, y - 21, 2, 21, K); P.box(x - 9, y - 23, 19, 3, K); P.box(x - 8, y - 22, 17, 1, "#c08a5c"); P.art(["...KK...", "..KYYK..", ".KHYYoK.", ".KHYYoK.", ".KHYYoK.", "KHYYYYoK", "KKKKKKKK", "...oo..."], x - 3 + s, y - 20, {Y: "#ffd65c", H: "#fff1b8", o: "#d9982e"}); }

L.add("today", {
  endTime: 1900,
  init: function(S){ var v = S.v; v.n = S.d.n || 10; v.to = 0; v.p = 0; v.hop = 1; v.from = 0; v.day = v.dayTo = 0; v.sad = v.joy = v.ring = 0; v.end = ""; v.fast = 0; },
  on: {
    question: function(S, d){ var v = S.v; v.dayTo = d.i / v.n * .8; if (S.rm) v.sad = v.joy = 0; },
    right: function(S, d){ var v = S.v; v.from = v.p; v.to = Math.min(v.n, v.to + 1); v.hop = 0; v.sad = 0; v.joy = 1.1; v.fast = d.fast ? .9 : 0; S.say(Math.max(24, Math.min(S.W - 40, sx(S, v.to))), sy(S, v.to) - 24, "+" + d.pts, "#fffcf0"); },
    wrong: function(S){ var v = S.v; v.sad = 1.4; v.joy = 0; },
    end: function(S, d){ var v = S.v; v.sad = 0; v.dayTo = 1; v.joy = 9; v.end = v.to >= v.n ? "top" : "done"; if (v.end === "top") v.ring = 9; S.after(.3, function(){ for (var i = 1; i < 5; i++) S.burst(S.W * i / 5, 24, ["#ffd65c", "#f6968c", "#fffcf0", "#86b9e0"], d.clean ? 12 : 7); }); } },
  step: function(S, dt){ var v = S.v; v.hop = S.rm ? 1 : Math.min(1, v.hop + dt * 2.6); v.p = v.from + (v.to - v.from) * L.ease.inout(v.hop); v.day += (v.dayTo - v.day) * (S.rm ? 1 : Math.min(1, dt * 1.6)); ["sad", "joy", "ring", "fast"].forEach(function(k){ v[k] = Math.max(0, v[k] - dt); }); },
  draw: function(S){ var v = S.v, i, GY = 62, d = v.day, x, y;
    P.sky(S, SKY[0].map(function(c, j){ return at(j, d); }), GY);
    for (i = 0; i < 22; i++) if (i / 22 > d * 2.2) P.box((i * 47 + 13) % S.W, (i * 29) % 36 + 2, 1, 1, i % 3 ? "#fff6d6" : "#a8b0e0");
    y = Math.round(GY + 12 - d * 42); P.blob(Math.round(S.W * .3), y, 12, 12, mix("#f9b27a", "#fff1b8", d)); P.blob(Math.round(S.W * .3), y, 9, 9, mix("#f28a5c", "#ffe07a", d));
    if (d > .3){ x = S.rm ? 0 : S.t * 2 % (S.W + 60); P.cloud(Math.round((S.W * .55 + x) % (S.W + 40)) - 30, 12); P.cloud(Math.round((S.W * .1 + x * .7) % (S.W + 40)) - 30, 22); }
    P.hill(-24, GY, Math.round(S.W * .75), 15, mix("#4a5078", "#a5cf93", d)); P.hill(Math.round(S.W * .38), GY, Math.round(S.W * .9), 21, mix("#3d4a68", "#8cc07c", d));
    P.field(S, GY, mix("#3a5a4c", "#5e9a4c", d), mix("#4d7058", "#7fb069", d), mix("#5a8060", "#a9d18e", d), mix("#2f4c42", "#4c8640", d));
    for (i = n(S); i >= 1; i--) bale(S, i);
    var tx = 28 + w(S) * n(S), ty = Math.round(sy(S, n(S))); P.box(tx, ty - 1, S.W - tx, BASE - ty + 1, K); P.box(tx + 1, ty, S.W - tx, BASE - ty, "#b5794c"); P.box(tx + 1, ty, S.W - tx, 2, "#d9a06c"); for (i = ty + 7; i < BASE; i += 7) P.box(tx + 1, i, S.W - tx, 1, "#8c5c3e");
    P.box(0, BASE, S.W, 1, K);
    for (i = 1; i <= v.to; i++) if (i < v.to || v.hop >= 1) flag(S, i);
    bell(S, Math.round(S.W - 27), ty);
    P.critter(S, "shimaenaga", v.joy > 0 ? "happy" : "rest", S.W - 12, ty, {fx: false});
    var a = Math.floor(v.p), k = v.p - a, X = sx(S, a) + (sx(S, a + 1) - sx(S, a)) * k, Y = sy(S, a) + (sy(S, a + 1) - sy(S, a)) * k; if (v.p >= v.n){ X = sx(S, v.n); Y = sy(S, v.n); }
    if (v.fast > 0 && !S.rm) for (i = 0; i < 4; i++) P.box(X - 13 - i * 3, Y - 5 - i * 4, 5, 1, "#fffcf0");
    P.chick(S, v.sad > 0 ? "sad" : v.joy > 0 && v.hop >= 1 ? "cheer" : v.hop < 1 ? "happy" : "rest", X, Math.round(Y), {dy: S.rm ? 0 : Math.round(L.ease.hop(v.hop, 15))}); }
});
})(window.LessonScenes);
