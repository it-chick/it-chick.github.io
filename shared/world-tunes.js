/* One tune per world, in three versions. Original melodies. Loads after shared/chipmusic-styles.js.
   2nd try, 25 Dec 2026 (owner about the first: "kinda sad and samey… lighten it up and make it more varied"): major keys, quick, short notes, no muffling, and every world has its own band and rhythm.
   ids: wt-<world>-map (tune and light band), wt-<world>-game (band only, with a small answer at the end of each phrase: people are reading), wt-<world>-boss (faster, everything).
   The three share their length, so ChipStyles.swap(id, .5, true) keeps the place in the tune. */
(function(root){
"use strict";
var S = root.ChipStyles, N = {c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11};
function mel(t){ return t.replace(/\|/g, " ").trim().split(/\s+/).map(function(w){ var m = /^([a-gr])([#b]?)(\d?)-(\d+)$/.exec(w); if (!m) throw new Error("note " + w); return [m[1] === "r" ? 0 : N[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + 12 * (+m[3] + 1), +m[4]]; }); }
/* keep only the notes that start between two places (the rest is silence) */
function only(notes, f){ var p = 0; return notes.map(function(m){ var q = [f(p) ? m[0] : 0, m[1]]; p += m[1]; return q; }); }
var C = {G: [43, [59,62,67]], C: [36, [60,64,67]], D: [38, [57,62,66]], Em: [40, [59,64,67]], A: [33, [57,61,64]], F: [41, [57,60,65]], Bb: [34, [58,62,65]], C7: [36, [58,60,64]],
  D7: [38, [60,62,66]], G7: [43, [59,62,65]], Bm: [35, [59,62,66]], E: [40, [56,59,64]], "F#m": [42, [57,61,66]]};
function part(ch, pat){ var r = []; ch.forEach(function(k){ pat.trim().split(/\s+/).forEach(function(w){ var m = w.split("-"), x = m[0], c = C[k]; r.push([x === "r" ? 0 : x === "all" ? c[1] : x[0] === "b" ? c[0] + (+x.slice(1) || 0) : c[1][+x % 3] + 12 * Math.floor(+x / 3), +m[1]]); }); }); return r; }
function under(notes, sc){ return notes.map(function(m){ if (!m[0]) return m; var x = m[0], c = 0; while (c < 2){ x--; if (sc.indexOf(x % 12) > -1) c++; } return [x, m[1]]; }); }
/* every world equally loud: map .115, game .08, boss .145 (measured, RMS; the owner's mix-quest is .132, mix-quest-calm .084) */
var LEVEL = {farm: [.95, 1.07, .97], forest: [1.65, 1.85, .93], town: [1.6, 1.55, .97], harbor: [1.08, 1.2, .85], snow: [.95, 1.15, .78], workshop: [1.2, 1.5, .9], night: [.57, .84, .48]};
function world(id, o){
  var c = o.chords.split(" "), L = mel(o.lead);
  if (o.twice){ c = c.concat(c); L = L.concat(L); }   /* short tunes: played twice, the second time the two instruments change places */
  var T = o.bar * c.length, sec = T / (o.twice ? 4 : 2), ph = o.bar * 4;
  function tr(ins, notes, g){ var t = {notes: notes, gain: 1}; for (var j in ins) t[j] = ins[j]; t.v = ins.v * g; return t; }
  function v(k, x, list){ var f = LEVEL[id][k === "map" ? 0 : k === "game" ? 1 : 2], dg = {}, q; for (q in x.drums) dg[q] = Math.min(1.4, (x.drumGain && x.drumGain[q] != null ? x.drumGain[q] : 1) * f); x.drumGain = dg; list.forEach(function(t){ t.v *= f; if (t.dbl) t.dbl = {w: t.dbl.w, v: t.dbl.v * f, oct: t.dbl.oct}; });
    var s = {name: o.name, feel: k, bpm: o.bpm, grid: o.grid || 2, bar: o.bar, bars: c.length, swing: o.swing || 0, echo: o.echo || .5, bell: o.bell, tracks: list}; for (var j in x) s[j] = x[j]; S.add("wt-" + id + "-" + k, s); }
  function first(p){ var k = Math.floor(p / sec); return k === 0 || k === 3; } var A = only(L, first), B = only(L, function(p){ return !first(p); }), ans = only(L, function(p){ return p % ph >= ph - o.bar; });
  function band(g){ return [tr(o.bassI, part(c, o.bass), g), tr(o.chordI, part(c, o.chord), g)].concat(o.extra ? [tr(o.extra.i, o.extra.last ? only(part(c, o.extra.p), function(p){ return p % ph >= ph - o.bar; }) : part(c, o.extra.p), g)] : []); }
  v("map",  {drums: o.light}, band(1).concat([tr(o.one, A, 1), tr(o.two, B, 1)]));
  v("game", {drums: o.light, drumGain: o.quiet || {k: .5, s: .4, r: .5, h: .5, t: .5, b: .45}, lp: 6000, tempoMul: .94}, band(.72).concat([tr(o.two, ans, .45)]));
  v("boss", {drums: o.full, crash: true, tempoMul: o.fast || 1.22}, band(1).concat([tr(o.one, L, 1), tr({w: "p25", v: .05, len: .7}, L, 1), tr({w: "p12", v: .04, len: .7}, under(L, o.scale), 1), tr({w: "p25", v: .055, len: .5}, part(c, o.drive), 1)]));
}
/* barn dance: oom-pah bass, plucked banjo, a fiddle that hops */
world("farm", {name: "Farm", bpm: 138, bar: 8, scale: [7,9,11,0,2,4,6], chords: "G G C D G G D G C G D G G C D G",
  lead: "g5-1 a5-1 b5-1 g5-1 d5-2 d5-2 | e5-1 g5-1 d5-1 g5-1 b5-2 r-2 | c6-1 b5-1 a5-1 g5-1 e5-2 g5-2 | a5-1 b5-1 a5-1 f#5-1 d5-2 r-2 | " +
        "g5-1 a5-1 b5-1 g5-1 d5-2 d5-2 | e5-1 g5-1 d5-1 g5-1 b5-2 d6-2 | c6-1 a5-1 f#5-1 a5-1 d6-1 c6-1 a5-1 f#5-1 | g5-2 b5-1 d6-1 g5-2 r-2 | " +
        "e5-1 r-1 g5-1 r-1 c6-1 b5-1 a5-1 g5-1 | b5-1 r-1 d5-1 r-1 g5-2 b5-2 | a5-1 r-1 f#5-1 r-1 d5-1 e5-1 f#5-1 a5-1 | b5-1 g5-1 d5-1 g5-1 b5-2 r-2 | " +
        "d6-1 b5-1 g5-1 b5-1 d6-2 d6-2 | e6-1 c6-1 g5-1 c6-1 e6-2 r-2 | d6-1 c6-1 b5-1 a5-1 f#5-1 g5-1 a5-1 f#5-1 | g5-1 d5-1 b4-1 d5-1 g5-2 r-2",
  bass: "b0-2 b7-2 b0-2 b7-2", bassI: {w: "triangle", v: .3, len: .45}, chord: "r-1 all-1 r-1 all-1 r-1 all-1 r-1 all-1", chordI: {w: "p12", v: .022, len: .4, strum: .012},
  extra: {p: "3-1 r-1 4-1 5-1 r-1 4-1 3-1 4-1", i: {w: "p12", v: .024, len: .35}},
  one: {w: "p25", v: .062, len: .6}, two: {w: "triangle", v: .15, len: .5, dbl: {w: "p12", v: .025, oct: 0}}, drive: "b0-1 b12-1 b7-1 b12-1 b0-1 b12-1 b7-1 b12-1",
  light: {k: "x...x...", r: "..x...x.", h: "...o...o"}, full: {k: "x...x.x.", s: "..x...x.", h: "oxoxoxox", r: "...x..x."}});
/* tiptoe jig: plucked strings, wood blocks, a bird that answers */
world("forest", {name: "Forest", twice: 1, bpm: 156, bar: 6, scale: [5,7,9,11,0,2,4], chords: "F F G F F C G C Bb F C7 F Bb F C7 F",
  lead: "c5-1 f5-1 a5-1 c6-2 a5-1 | g5-1 a5-1 g5-1 f5-2 r-1 | b5-2 a5-1 g5-1 a5-1 b5-1 | c6-3 a5-2 r-1 | c5-1 f5-1 a5-1 c6-2 a5-1 | g5-1 e5-1 g5-1 c6-2 r-1 | b5-1 g5-1 b5-1 d6-1 b5-1 g5-1 | c6-2 g5-1 e5-2 r-1 | " +
        "d6-2 bb5-1 f5-2 bb5-1 | c6-2 a5-1 f5-2 a5-1 | g5-1 e5-1 g5-1 bb5-1 g5-1 e5-1 | f5-2 a5-1 c6-2 r-1 | d6-2 bb5-1 f5-2 bb5-1 | c6-1 d6-1 c6-1 a5-1 g5-1 f5-1 | e5-1 g5-1 bb5-1 a5-1 g5-1 e5-1 | f5-3 f5-1 r-2",
  bass: "b0-2 r-1 b7-2 r-1", bassI: {w: "triangle", v: .27, len: .25}, chord: "r-2 all-1 r-2 all-1", chordI: {w: "triangle", v: .07, len: .3, strum: .01},
  extra: {last: 1, p: "r-3 10-1 9-1 10-1", i: {w: "sine", v: .05, len: .4, oct: 12, echo: true}},
  one: {w: "triangle", v: .17, len: .4, echo: true}, two: {w: "sine", v: .17, len: .75, vib: true, dbl: {w: "triangle", v: .05, oct: 0}}, drive: "b0-1 b12-1 b12-1 b7-1 b12-1 b12-1",
  light: {r: "x..o.o", h: "..o..o"}, full: {k: "x..x.x", s: "...x..", r: "x.xx.x", h: "oxoxox"}});
/* ragtime: stride piano, walking about, a clarinet with a wink */
world("town", {name: "Town", bpm: 132, bar: 8, swing: .3, scale: [5,7,9,10,0,2,4], chords: "F D7 G7 C7 F D7 G7 C7 Bb Bb F D7 G7 C7 F F",
  lead: "a5-1 c6-1 r-1 a5-1 c6-1 a5-1 f5-2 | f#5-1 a5-1 r-1 d6-1 c6-2 a5-2 | b5-1 d6-1 r-1 b5-1 g5-1 f5-1 d5-2 | e5-1 g5-1 bb5-1 g5-1 c6-2 r-2 | a5-1 c6-1 r-1 a5-1 c6-1 d6-1 c6-2 | f#5-1 a5-1 c6-1 a5-1 d6-2 r-2 | d6-1 b5-1 g5-1 b5-1 d6-1 f6-1 d6-2 | c6-1 bb5-1 g5-1 e5-1 g5-2 r-2 | " +
        "d6-2 bb5-1 d6-1 r-1 bb5-1 f5-2 | g5-1 bb5-1 d6-1 bb5-1 f6-2 r-2 | c6-2 a5-1 c6-1 r-1 a5-1 f5-2 | a5-1 c6-1 d6-1 c6-1 f#5-2 r-2 | g5-1 b5-1 d6-1 f6-1 d6-1 b5-1 g5-1 f5-1 | e5-1 g5-1 c6-1 bb5-1 g5-2 e5-2 | f5-1 a5-1 c6-1 a5-1 d6-1 c6-1 a5-1 c6-1 | f5-2 r-1 c6-1 f5-2 r-2",
  bass: "b0-2 r-2 b7-2 r-2", bassI: {w: "triangle", v: .3, len: .6}, chord: "r-2 all-2 r-2 all-2", chordI: {w: "p25", v: .024, len: .35},
  one: {w: "square", v: .036, len: .6}, two: {w: "p12", v: .06, len: .55, vib: true}, drive: "b0-1 r-1 b4-1 r-1 b7-1 r-1 b9-1 b7-1",
  light: {h: "x.xox.xo", r: "..x...x."}, full: {k: "x..xx..x", s: "..x...x.", h: "x.xxx.xx"}});
/* island music: steel drums, a rolling 3+3+2 bass, shaker */
world("harbor", {name: "Harbor", bpm: 122, bar: 8, scale: [2,4,6,7,9,11,1], chords: "D D G A D D A D G D A D G D A D",
  lead: "f#5-2 a5-1 d6-2 a5-1 f#5-2 | r-1 e5-1 f#5-1 a5-2 f#5-1 d5-2 | g5-2 b5-1 d6-2 b5-1 g5-2 | r-1 a5-1 c#6-1 e6-2 c#6-1 a5-2 | f#5-2 a5-1 d6-2 a5-1 f#5-2 | r-1 a5-1 d6-1 f#6-2 d6-1 a5-2 | e6-2 c#6-1 a5-2 b5-1 c#6-2 | d6-3 a5-3 d6-2 | " +
        "b5-1 d6-2 b5-1 g5-1 b5-2 r-1 | a5-1 d6-2 a5-1 f#5-1 a5-2 r-1 | c#6-1 e6-2 c#6-1 a5-1 g5-1 e5-2 | f#5-3 a5-3 r-2 | b5-1 d6-2 b5-1 g6-2 d6-2 | f#6-1 d6-2 a5-1 f#5-2 a5-2 | a5-1 b5-1 c#6-1 e6-2 c#6-1 a5-2 | d6-3 d6-3 r-2",
  bass: "b0-3 b7-3 b12-2", bassI: {w: "triangle", v: .28, len: .55}, chord: "r-1 all-1 r-1 all-1 r-1 all-1 r-1 all-1", chordI: {w: "triangle", v: .055, len: .35},
  one: {w: "sine", v: .17, len: .5, echo: true, dbl: {w: "triangle", v: .055, oct: 12}}, two: {w: "triangle", v: .15, len: .5, echo: true, dbl: {w: "sine", v: .07, oct: 12}}, drive: "b0-1 b0-1 b12-1 b7-1 b7-1 b12-1 b12-1 b7-1",
  light: {h: "xoxoxoxo", r: "x..x..x."}, full: {k: "x..x..x.", s: "..x...x.", h: "xxxxxxxx", r: "x..x.x.x"}});
/* skaters' waltz: music box, glockenspiel, sleigh bells */
world("snow", {name: "Snow", twice: 1, bpm: 172, bar: 6, scale: [9,11,1,2,4,6,8], bell: [100, 96], chords: "A F#m D E A D E A D A E A D A E A",
  lead: "e6-2 c#6-2 a5-2 | c#6-1 d6-1 c#6-2 a5-2 | f#5-2 a5-2 d6-2 | b5-4 r-2 | e6-2 c#6-2 a5-2 | f#6-1 e6-1 d6-2 a5-2 | g#5-2 b5-2 d6-2 | c#6-4 r-2 | " +
        "d6-1 f#6-1 d6-1 a5-1 f#5-1 a5-1 | c#6-1 e6-1 c#6-1 a5-1 e5-1 a5-1 | b5-1 e6-1 b5-1 g#5-1 e5-1 g#5-1 | a5-2 c#6-2 e6-2 | f#6-2 d6-2 a5-2 | e6-2 c#6-2 a5-2 | b5-1 c#6-1 d6-1 b5-1 g#5-1 b5-1 | a5-4 r-2",
  bass: "b0-2 r-4", bassI: {w: "sine", v: .3, len: .9}, chord: "r-2 all-2 all-2", chordI: {w: "sine", v: .05, len: .5, oct: 12},
  extra: {p: "3-1 4-1 5-1 6-1 5-1 4-1", i: {w: "sine", v: .03, len: .5, oct: 12}},
  one: {w: "sine", v: .15, len: .95, echo: true, dbl: {w: "sine", v: .05, oct: 12}}, two: {w: "triangle", v: .13, len: .6, echo: true, dbl: {w: "sine", v: .045, oct: 24}}, drive: "b0-1 b12-1 b7-1 b12-1 b7-1 b12-1",
  light: {b: "x.o.o.", h: "..o.o."}, quiet: {b: .35, h: .4}, full: {k: "x..x..", s: "..x.x.", b: "xoxoxo", h: "xoxoxo"}});
/* little machines: a funky bass, bleeps, tick and clank */
world("workshop", {name: "Workshop", twice: 1, bpm: 110, grid: 4, bar: 16, scale: [0,2,4,5,7,9,10], bell: [91, 84], chords: "C C Bb F C C G C",
  lead: "c5-1 r-1 e5-1 g5-1 r-1 bb5-1 r-1 g5-1 a5-2 g5-2 e5-2 r-2 | c5-1 r-1 e5-1 g5-1 r-1 c6-1 r-1 bb5-1 g5-4 r-4 | d5-1 r-1 f5-1 bb5-1 r-1 d6-1 r-1 bb5-1 c6-2 bb5-2 f5-2 r-2 | a5-1 r-1 c6-1 a5-1 f5-2 a5-2 c6-4 r-4 | " +
        "c6-1 r-1 g5-1 e5-1 r-1 g5-1 r-1 c6-1 e6-2 d6-2 c6-2 r-2 | g5-1 a5-1 bb5-1 c6-1 r-2 e6-2 c6-2 g5-2 e5-2 r-2 | d6-1 r-1 b5-1 g5-1 r-1 b5-1 r-1 d6-1 f6-2 d6-2 b5-2 g5-2 | c6-2 g5-1 g5-1 a5-2 b5-2 c6-4 r-4",
  bass: "b12-1 r-2 b12-1 r-2 b10-1 r-1 b12-2 b7-1 r-1 b0-1 r-1 b3-1 b4-1", bassI: {w: "p25", v: .085, len: .6}, chord: "r-4 all-1 r-5 all-1 r-5", chordI: {w: "p12", v: .03, len: .5},
  extra: {p: "6-1 r-1 7-1 r-1 8-1 7-1 r-1 6-1 r-1 7-1 r-1 8-1 r-1 6-1 7-1 r-1", i: {w: "square", v: .011, len: .3}},
  one: {w: "p25", v: .06, len: .55}, two: {w: "square", v: .036, len: .5, echo: true}, drive: "b0-1 b0-1 b12-1 b0-1 b0-1 b12-1 b0-1 b12-1 b0-1 b0-1 b12-1 b0-1 b7-1 b12-1 b10-1 b7-1",
  light: {k: "x.....x.x.......", r: "....x.......x.o.", h: "x.x.x.x.x.x.x.x.", b: "..............o."}, full: {k: "x..x..x.x..x..x.", s: "....x.......x..x", h: "xoxoxoxoxoxoxoxo", b: "..x...o...x...o."}, fast: 1.25});
/* summer festival: big drums, a hand bell, a flute on five notes */
world("night", {name: "Night market", twice: 1, bpm: 118, grid: 4, bar: 16, scale: [2,4,6,9,11], bell: [93, 88], chords: "D D Bm A D G A D",
  lead: "a5-3 b5-1 a5-2 f#5-2 a5-2 b5-2 d6-4 | b5-2 a5-2 f#5-2 e5-2 f#5-4 r-4 | b5-3 d6-1 b5-2 a5-2 f#5-2 a5-2 b5-4 | a5-2 b5-1 a5-1 e5-2 a5-2 e5-4 r-4 | d6-3 e6-1 d6-2 b5-2 a5-2 b5-2 d6-4 | b5-2 d6-2 b5-1 a5-1 b5-2 d6-4 r-4 | e6-2 d6-1 b5-1 a5-2 b5-2 a5-2 e5-2 a5-2 r-2 | d6-2 a5-1 b5-1 d6-2 a5-2 d6-4 r-4",
  bass: "b12-4 b12-2 b7-2 b12-4 b7-2 b12-2", bassI: {w: "triangle", v: .26, len: .5}, chord: "r-2 all-1 r-3 all-2 r-2 all-1 r-3 all-2", chordI: {w: "p12", v: .024, len: .3, strum: .02, oct: 12},
  one: {w: "sine", v: .17, len: .92, vib: true, dbl: {w: "triangle", v: .06, oct: 0}}, two: {w: "triangle", v: .17, len: .8, vib: true, dbl: {w: "p12", v: .02, oct: 0}}, drive: "b12-2 b12-1 b12-1 b7-2 b12-2 b12-2 b12-1 b12-1 b7-1 b7-1 b12-2",
  light: {t: "x...x.x...x.x...", b: "x.o.xo..x.o.xo.."}, full: {k: "x...x.x.x...x.x.", t: "x..xx.x.x..xx.xx", s: "....x.......x...", b: "xoo.xoo.xoo.xoo."}});
})(typeof window !== "undefined" ? window : this);
