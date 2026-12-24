/* IT CHICK Academy · Music Lab ears (Dec 2026): from a recording or a MIDI file to a tune for the Tune Maker. Nothing is sent anywhere.
   sound → notes: shared/ears/ (Basic Pitch by Spotify, Apache 2.0) in a worker (this same file); notes → tune: E.tune.
   The way of reading notes from the network's output (E.notes) follows Basic Pitch's own note creation.
   A note is {t: start in seconds, d: length in seconds, p: MIDI number, a: loudness 0–1}. Tests: dev/music-ears/ */
(function(root){
"use strict";
var E = {}, SR = 22050, N = 43844, HOP = 36164, FR = 142, K = 88;
E.SR = SR; E.C = [0.8, 9, 0.35, 94, 1.1];   /* set with dev/music-ears/bench.js */

/* ---------- the worker: samples in, two maps out (moments × 88 keys) ---------- */
function windows(n){ return Math.max(1, Math.ceil((n + 3840) / HOP)); }
E.run = function(ex, x, tick){ var f = function(p, n){ return new Float32Array(ex.memory.buffer, p, n); }, k = windows(x.length), no = new Float32Array(k * FR * K), on = new Float32Array(k * FR * K);
  for (var w = 0; w < k; w++){ var inp = f(ex.p_in(), N); inp.fill(0); var a = w * HOP - 3840, s = Math.max(0, a); inp.set(x.subarray(s, Math.min(x.length, a + N)), s - a); ex.run();
    no.set(f(ex.p_note(), 172 * K).subarray(15 * K, 157 * K), w * FR * K); on.set(f(ex.p_onset(), 172 * K).subarray(15 * K, 157 * K), w * FR * K); if (tick) tick((w + 1) / k); }
  return {note:no, onset:on, len:x.length / SR}; };
if (typeof document === "undefined" && typeof importScripts === "function"){ var eng = null; root.onmessage = function(e){ var u = e.data.base;
    (eng || (eng = Promise.all([fetch(u + "notes.wasm").then(ok), fetch(u + "notes.bin").then(ok)]).then(function(b){ return WebAssembly.instantiate(b[0], {}).then(function(m){ var x = m.instance.exports, w = new Float32Array(b[1]); new Float32Array(x.memory.buffer, x.p_w(), w.length).set(w); return x; }); }))).then(function(x){
      var r = E.run(x, e.data.x, function(p){ root.postMessage({p:p}); }); root.postMessage({r:r}, [r.note.buffer, r.onset.buffer]); }).catch(function(err){ eng = null; root.postMessage({err:String(err && err.message || err)}); }); };
  return; }
function ok(r){ if (!r.ok) throw new Error("missing file"); return r.arrayBuffer(); }

/* ---------- maps → notes ---------- */
function when(i){ return (Math.floor(i / FR) * HOP + i % FR * 256) / SR; }
E.notes = function(r, o){ o = o || {}; var ot = o.onset || 0.5, ft = o.frame || 0.3, minLen = o.min || 8, lo = o.lo === undefined ? 0 : o.lo - 21, hi = o.hi === undefined ? K : o.hi - 20, F = r.note.length / K, i, k, out = [], no = r.note, on = r.onset, end = 0; while (end < F && when(end) < r.len) end++; F = end;
  /* a note can also start where a key suddenly gets louder */
  var df = new Float32Array(F * K), mo = 0, md = 0; for (i = 0; i < F; i++) for (k = lo; k < hi; k++){ if (on[i * K + k] > mo) mo = on[i * K + k]; if (i < 2) continue; var v = Math.max(0, Math.min(no[i * K + k] - no[(i - 1) * K + k], no[i * K + k] - no[(i - 2) * K + k])); df[i * K + k] = v; if (v > md) md = v; }
  var st = new Float32Array(F * K); for (i = 0; i < F; i++) for (k = lo; k < hi; k++) st[i * K + k] = Math.max(on[i * K + k], md > 0 ? df[i * K + k] * mo / md : 0);
  var left = no.slice(0, F * K), take = function(s, e, k){ var a = 0; for (var j = s; j < e; j++){ a += no[j * K + k]; left[j * K + k] = 0; if (k < 87) left[j * K + k + 1] = 0; if (k > 0) left[j * K + k - 1] = 0; } out.push({t:when(s), d:when(e) - when(s), p:k + 21, a:a / (e - s)}); };
  for (i = F - 2; i >= 1; i--) for (k = hi - 1; k >= lo; k--){ var x = st[i * K + k]; if (x < ot || x <= st[(i - 1) * K + k] || x <= st[(i + 1) * K + k]) continue; var j = i + 1, q = 0; while (j < F - 1 && q < 11){ q = left[j * K + k] < ft ? q + 1 : 0; j++; } j -= q; if (j - i > minLen) take(i, j, k); }
  /* what is still loud afterwards is a note without a clear beginning (a slide, a soft voice) */
  if (o.rest !== false) for (var guard = 0; guard < 4000; guard++){ var m = 0, at = 0; for (i = 0; i < F; i++) for (k = lo; k < hi; k++) if (left[i * K + k] > m){ m = left[i * K + k]; at = i * K + k; } if (m <= ft) break; k = at % K; i = (at - k) / K; left[at] = 0; var a = i + 1, b = i - 1, z = 0; while (a < F - 1 && z < 11){ z = left[a * K + k] < ft ? z + 1 : 0; left[a * K + k] = 0; if (k < 87) left[a * K + k + 1] = 0; if (k > 0) left[a * K + k - 1] = 0; a++; } a -= z; z = 0; while (b > 0 && z < 11){ z = left[b * K + k] < ft ? z + 1 : 0; left[b * K + k] = 0; if (k < 87) left[b * K + k + 1] = 0; if (k > 0) left[b * K + k - 1] = 0; b--; } b += 1 + z; if (a - b > minLen) take(b, a, k); }
  return out.sort(function(p, q){ return p.t - q.t || q.p - p.p; }); };

/* ---------- notes → one melody line ----------
   one: a single voice or instrument, so the strongest note wins. Otherwise the top line: people hear the highest clear part as the tune.
   Low notes that only fill a gap, while a melody note has just ended, stay out. */
E.melody = function(ns, one){ if (!ns.length) return [];
  if (one) return line(ns, function(n){ return n.a; }, 0.12);
  /* where is the top part? for each new moment take the highest note; the usual height of those is the melody's place */
  var on = []; ns.forEach(function(n){ var L = on[on.length - 1]; if (L && n.t - L.t < 0.06){ if (n.p > L.p) L.p = n.p; } else on.push({t:n.t, p:n.p}); }); var hs = on.map(function(x){ return x.p; }).sort(function(x, y){ return x - y; }), mid = hs[Math.floor(hs.length * 0.6)], floor = Math.max(48, mid - E.C[1]);
  return line(ns.filter(function(n){ return n.p >= floor; }), function(n){ return n.a * E.C[0] + (1 - E.C[0]) * Math.max(0, Math.min(1, (n.p - floor + 3) / 16)); }, E.C[2]); };
/* the best path through the notes, moment by moment: staying on a note is free, jumping costs a little, and so does joining a note late */
function line(ns, val, quiet){ if (!ns.length) return []; var S = 0.02, end = Math.max.apply(null, ns.map(function(n){ return n.t + n.d; })), T = Math.ceil(end / S), at = [], i, best = [], back = []; for (i = 0; i < T; i++) at.push([-1]); ns.forEach(function(n, k){ for (var j = Math.max(0, Math.round(n.t / S)); j < Math.min(T, Math.ceil((n.t + n.d) / S)); j++) at[j].push(k); });
  var V = ns.map(val); for (i = 0; i < T; i++){ best.push([]); back.push([]); at[i].forEach(function(k, x){ var b = -1e9, w = 0; if (!i) b = 0; else at[i - 1].forEach(function(q, y){ var c = 0; if (q !== k){ c = q < 0 || k < 0 ? 0.5 : 0.7 + Math.min(1.2, Math.abs(ns[q].p - ns[k].p) * 0.05); if (k >= 0 && i * S - ns[k].t > 0.07) c += 5; } var v = best[i - 1][y] - c; if (v > b){ b = v; w = y; } }); best[i].push(b + (k < 0 ? quiet : V[k])); back[i].push(w); }); }
  var x = best[T - 1].indexOf(Math.max.apply(null, best[T - 1])), path = []; for (i = T - 1; i >= 0; i--){ path.push(at[i][x]); x = back[i][x]; } path.reverse();
  var out = []; for (i = 0; i < T; i++) if (path[i] >= 0){ var L = out[out.length - 1]; if (L && L.k === path[i] && L.e === i) L.e = i + 1; else out.push({k:path[i], s:i, e:i + 1}); }
  return out.filter(function(o){ return o.e - o.s >= 3; }).map(function(o){ var n = ns[o.k]; return {t:n.t, d:(o.e - o.s) * S, p:n.p, a:n.a}; }); }

/* a voice that trembles can look like the same note again and again. It is one long note unless the sound dips or gets a new push there. x: the samples */
E.smooth = function(mel, x){ if (!x || mel.length < 2) return mel; var rms = function(a, b){ var i = Math.max(0, Math.round(a * SR)), e = Math.min(x.length, Math.round(b * SR)), s = 0, n = 0; for (; i < e; i++, n++) s += x[i] * x[i]; return n ? Math.sqrt(s / n) : 0; }, as = mel.map(function(n){ return n.a; }).sort(function(a, b){ return a - b; }), usual = as[as.length >> 1], out = [];
  mel.forEach(function(n){ if (n.a < usual * 0.45 && n.d < 0.25) return; var L = out[out.length - 1]; if (L && L.p === n.p && n.t - L.t - L.d < 0.06){ var lo = 9, t, near = Math.min(rms(L.t + 0.05, Math.max(L.t + 0.1, n.t - 0.06)), rms(n.t + 0.05, n.t + Math.max(0.1, n.d - 0.04))); for (t = n.t - 0.08; t < n.t + 0.05; t += 0.008) lo = Math.min(lo, rms(t, t + 0.02)); var push = rms(n.t + 0.01, n.t + 0.06) > 1.3 * rms(n.t - 0.07, n.t - 0.02); if (lo > near * 0.5 && !push){ L.d = n.t + n.d - L.t; return; } } out.push({t:n.t, d:n.d, p:n.p, a:n.a}); }); return out; };

/* ---------- the speed: which steady pulse do the beginnings of the notes fit? ---------- */
E.tempo = function(ns){ if (ns.length < 3) return 96; var best = 0, bpm = 96, t0 = ns[0].t; for (var b = 56; b <= 184; b += 0.5){ var q = 60 / b, s = 0, W = 0, c = [[0,0],[0,0],[0,0]]; ns.forEach(function(n){ var w = Math.sqrt(n.d) * (n.a || 0.7); W += w; [q / 2, q, q * 2].forEach(function(u, i){ var a = 2 * Math.PI * (n.t - t0) / u; c[i][0] += w * Math.cos(a); c[i][1] += w * Math.sin(a); }); });
    [0.5, 0.38, 0.12].forEach(function(z, i){ s += z * Math.sqrt(c[i][0] * c[i][0] + c[i][1] * c[i][1]) / W; }); var o = Math.log2(b / E.C[3]); s *= Math.exp(-o * o / E.C[4]); if (s > best){ best = s; bpm = b; } } return Math.round(bpm); };

/* ---------- the key ---------- */
var MJ = [6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88], MN = [6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17];   /* Krumhansl and Kessler, 1982 */
E.key = function(ns, mel){ var h = new Array(12).fill(0), last = mel[mel.length - 1]; ns.forEach(function(n){ h[n.p % 12] += n.d * (n.a || 0.7); }); mel.forEach(function(n){ h[n.p % 12] += n.d * (n.a || 0.7); }); var r = function(a, b){ var ma = a.reduce(function(x, y){ return x + y; }) / 12, mb = b.reduce(function(x, y){ return x + y; }) / 12, s = 0, p = 0, q = 0; for (var i = 0; i < 12; i++){ s += (a[i] - ma) * (b[i] - mb); p += (a[i] - ma) * (a[i] - ma); q += (b[i] - mb) * (b[i] - mb); } return p && q ? s / Math.sqrt(p * q) : 0; }, best = -9, out = {pc:0, minor:false};
  for (var t = 0; t < 12; t++) [MJ, MN].forEach(function(P, m){ var v = r(h, P.map(function(_, i){ return P[(i - t + 12) % 12]; })) + (last && last.p % 12 === t ? 0.08 : 0) - (m ? 0.02 : 0); if (v > best){ best = v; out = {pc:t, minor:!!m}; } }); return out; };
var MAJN = ["C","D♭","D","E♭","E","F","G♭","G","A♭","A","B♭","B"], MINN = ["C","C♯","D","E♭","E","F","F♯","G","G♯","A","B♭","B"];

/* ---------- notes → a tune the Tune Maker can open ----------
   o: {bpm, beats, shift (in beats), bars (at most), title, one (a single voice or instrument)} */
E.tune = function(ns, o){ o = o || {}; var one = !!o.one, mel = o.mel ? top(o.mel) : E.melody(ns, one); if (one) mel = E.smooth(mel, o.x); if (!mel.length) return null; var beats = o.beats || 4, bpm = o.bpm || E.tempo(mel.length > 5 ? mel : ns); while (bpm > 180) bpm /= 2; while (bpm < 50) bpm *= 2; var q = 60 / bpm / 2, bar = beats * 2, max = (o.bars || 16) * bar;
  var c = 0, s = 0; mel.forEach(function(n){ var a = 2 * Math.PI * n.t / q, w = Math.sqrt(n.d); c += w * Math.cos(a); s += w * Math.sin(a); }); var ph = o.t0 !== undefined ? 0 : Math.atan2(s, c) / 2 / Math.PI * q, t0 = o.t0 !== undefined ? o.t0 : ph + Math.round((mel[0].t - ph) / q) * q; t0 -= (o.shift || 0) * 2 * q;
  var g = []; mel.forEach(function(n){ var a = Math.round((n.t - t0) / q) || 0, b = Math.max(a + 1, Math.round((n.t + n.d - t0) / q)); if (a < 0 || a >= max) return; var L = g[g.length - 1]; if (L && L.a === a){ if (n.d <= L.d) return; g.pop(); L = g[g.length - 1]; } if (L && L.b > a) L.b = a; g.push({a:a, b:Math.min(b, max), p:n.p, d:n.d}); });
  /* small gaps are breaths, not rests */
  g.forEach(function(n, i){ var x = g[i + 1]; if (x && x.a - n.b === 1 && n.b - n.a >= 1) n.b = x.a; }); if (!g.length) return null;
  var key = o.key || E.key(ns, mel), end = g[g.length - 1].b, bars = [4,8,12,16].filter(function(b){ return b * bar >= end; })[0] || 16, ps = g.map(function(n){ return n.p; }), lo = Math.min.apply(null, ps), hi = Math.max.apply(null, ps), up = 0; while (lo + up < 55) up += 12; while (hi + up > 86 && lo + up - 12 >= 48) up -= 12;
  var T = {title:o.title || "My song", key:(key.minor ? MINN : MAJN)[key.pc], scale:"own", minor:key.minor, beats:beats, bars:bars, bpm:Math.round(bpm), voice:"piano", bass:"off", drum:"off", mix:{mel:100, ch:50, bass:70, drum:60}, ch:[]};
  /* the grid's rows: the notes of the key around the melody, and every other note it uses */
  var sc = (key.minor ? [0,2,3,5,7,8,10] : [0,2,4,5,7,9,11]).map(function(d){ return (d + key.pc) % 12; }), rows = []; for (var n = lo + up; n <= hi + up; n++) if (sc.indexOf(n % 12) > -1 || ps.indexOf(n - up) > -1) rows.push(n); for (n = hi + up + 1; rows.length < 7; n++) if (sc.indexOf(n % 12) > -1) rows.push(n);
  T.own = rows; T.mel = g.map(function(n){ return [n.a, rows.indexOf(n.p + up), n.b - n.a]; });
  /* a chord for each bar: the one that shares the most sound with it */
  var deg = key.minor ? [0,2,3,4,5,6] : [0,1,2,3,4,5], S7 = key.minor ? [0,2,3,5,7,8,10] : [0,2,4,5,7,9,11], was = null; for (var b = 0; b < bars; b++){ var A = t0 + b * bar * q, Z = A + bar * q, h = new Array(12).fill(0), low = null, sum = 0; ns.forEach(function(n){ var v = Math.min(Z, n.t + n.d) - Math.max(A, n.t); if (v <= 0) return; v *= n.a || 0.7; h[n.p % 12] += v; sum += v; if (!low || n.p < low.p) low = n; });
    if (b * bar >= end || !sum){ T.ch.push(was === null && !b ? 0 : null); continue; } var bs = -9, pick = 0; deg.forEach(function(d){ var pc = [0,2,4].map(function(i){ return (key.pc + S7[(d + i) % 7]) % 12; }), v = (h[pc[0]] * 1.15 + h[pc[1]] + h[pc[2]]) / sum + (low && low.p % 12 === pc[0] ? 0.12 : 0) + (d === 0 ? 0.08 : d === 3 || d === 4 ? 0.04 : 0) + (d === was ? 0.03 : 0); if (v > bs){ bs = v; pick = d; } }); T.ch.push(pick === was ? null : pick); was = pick; }
  return {tune:T, notes:mel.length, up:up, end:end}; };
/* exact notes (MIDI): the highest one that starts at each moment */
function top(ns){ var out = []; ns.slice().sort(function(a, b){ return a.t - b.t || b.p - a.p; }).forEach(function(n){ var L = out[out.length - 1]; if (L && n.t - L.t < 0.03) return; if (L && n.t < L.t + L.d - 0.03){ if (n.p < L.p) return; L.d = n.t - L.t; } out.push({t:n.t, d:n.d, p:n.p, a:n.a}); }); return out; }

/* ---------- a standard MIDI file → {tracks:[{name, notes, drum}], bpm, beats} ---------- */
E.midi = function(buf){ var d = new Uint8Array(buf), i = 0, s4 = function(){ var s = String.fromCharCode(d[i], d[i + 1], d[i + 2], d[i + 3]); i += 4; return s; }, u = function(k){ var v = 0; while (k--) v = v * 256 + d[i++]; return v; }, vl = function(){ var v = 0, b; do { b = d[i++]; v = v * 128 + (b & 127); } while (b & 128); return v; };
  if (d.length < 14) throw new Error("not midi"); if (s4() === "RIFF"){ i = 20; if (s4() !== "MThd") throw new Error("not midi"); } else if (String.fromCharCode(d[0], d[1], d[2], d[3]) !== "MThd") throw new Error("not midi"); var hl = u(4), h0 = i; u(2); var nt = u(2), div = u(2); i = h0 + hl; if (div & 0x8000 || !div) throw new Error("not midi");
  var tr = [], tempo = [], sig = null; for (var t = 0; t < nt && i < d.length - 8; t++){ var id = s4(), len = u(4), end = Math.min(d.length, i + len), tick = 0, run = 0, on = {}, nm = "", by = {}; if (id !== "MTrk"){ i = end; t--; continue; }
    while (i < end){ tick += vl(); var b = d[i]; if (b & 128){ i++; if (b < 240) run = b; } else b = run; if (b === 255){ var ty = d[i++], l = vl(), a = i; if (ty === 81) tempo.push([tick, u(3)]); else if (ty === 88 && !sig) sig = d[a]; else if (ty === 3 && !nm) nm = new TextDecoder().decode(d.subarray(a, a + l)); i = a + l; if (ty === 47) break; } else if (b === 240 || b === 247) i += vl(); else { var c = b & 15, k = d[i++], v = (b >> 4) === 12 || (b >> 4) === 13 ? 0 : d[i++], key = c + "." + k, op = b >> 4; if (op === 9 && v) (on[key] = on[key] || []).push([tick, v]); else if ((op === 8 || op === 9) && on[key] && on[key].length){ var x = on[key].shift(); (by[c] = by[c] || []).push([x[0], tick, k, x[1]]); } } }
    i = end; Object.keys(by).forEach(function(c){ tr.push({name:nm, ch:+c, ev:by[c]}); }); }
  tempo.sort(function(a, b){ return a[0] - b[0]; }); if (!tempo.length || tempo[0][0] > 0) tempo.unshift([0, 500000]); /* one steady speed (the one used longest), so every note keeps its place in the bar */
  var span = {}; tempo.forEach(function(x, j){ var z = j + 1 < tempo.length ? tempo[j + 1][0] : Infinity; span[x[1]] = (span[x[1]] || 0) + Math.min(1e9, z - x[0]); }); var us = +Object.keys(span).sort(function(a, b){ return span[b] - span[a]; })[0];
  return {bpm:Math.round(6e7 / us), beats:sig === 3 || sig === 6 || sig === 9 ? 3 : 4, tracks:tr.map(function(x){ return {name:x.name, drum:x.ch === 9, notes:x.ev.map(function(e){ return {t:e[0] / div * us / 1e6, d:Math.max(0.03, (e[1] - e[0]) / div * us / 1e6), p:e[2], a:e[3] / 127}; }).sort(function(a, b){ return a.t - b.t; })}; }).filter(function(x){ return x.notes.length; })}; };
root.MusicEars = E; if (typeof module !== "undefined") module.exports = E;
})(typeof self !== "undefined" ? self : globalThis);
