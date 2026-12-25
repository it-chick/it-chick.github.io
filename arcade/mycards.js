/* My Cards (owner's go, 25 Dec 2026, 20:36): the learner's own decks and cards, and the look of every flashcard.
   Kept in the learner's store, so they come along in backups and Drive sync (ICA.mergeStores merges them card by card; the newer copy wins, a deleted one stays deleted):
     decks: {id: {n: name, c: color, b: border, m: picture, p: place, w: 1 = both ways, t: made, u: changed, del: 1}}
     mine:  {id: {d: deck, f: front, b: back, r: reading, pic: emoji or small photo, ds: {c, b, m, p} = its own look, t, u, del}}
   When a card comes back is in ICA.load().cards like for every flashcard, under "my:<id>" (and "my:<id>~r" for the way back). */
(function(root){
"use strict";
var M = {MAXDECKS: 40, MAXCARDS: 1500, MAXPHOTOS: 150};
function S(){ var a = ICA.load(); a.decks = a.decks || {}; a.mine = a.mine || {}; return a; }
function id(p){ return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function esc(s){ return ICA.esc(String(s == null ? "" : s)); }
function cut(s, n){ return String(s == null ? "" : s).replace(/\r/g, "").trim().slice(0, n); }
M.decks = function(){ var d = S().decks; return Object.keys(d).filter(function(k){ return !d[k].del; }).sort(function(a, b){ return d[a].t - d[b].t; }).map(function(k){ return Object.assign({id: k}, d[k]); }); };
M.deck = function(k){ var d = S().decks[k]; return d && !d.del ? Object.assign({id: k}, d) : null; };
M.cards = function(k){ var a = S(), c = a.mine; return Object.keys(c).filter(function(x){ return !c[x].del && a.decks[c[x].d] && !a.decks[c[x].d].del && (k == null || c[x].d === k); }).sort(function(x, y){ return c[x].t - c[y].t || (x < y ? -1 : 1); }).map(function(x){ return Object.assign({id: x}, c[x]); }); };
M.card = function(x){ var c = S().mine[x]; return c && !c.del ? Object.assign({id: x}, c) : null; };
function put(map, k, o){ var now = Date.now(), old = map[k] || {}; delete o.id; o.t = old.t || o.t || now; o.u = now; map[k] = o; return k; }
M.saveDeck = function(o){ var a = S(), k = o.id || id("d"); if (!a.decks[k] && M.decks().length >= M.MAXDECKS) return null; put(a.decks, k, {n: cut(o.n, 40) || "My cards", c: o.c, b: o.b, m: o.m, p: o.p, w: o.w ? 1 : 0}); ICA.save(); return k; };
/* saves one card; null = no more room */
M.saveCard = function(o, quiet){ var a = S(), k = o.id || id("c"); if (!a.mine[k] && M.cards().length >= M.MAXCARDS) return null; var c = {d: o.d, f: cut(o.f, 300), b: cut(o.b, 600)}; if (cut(o.r, 80)) c.r = cut(o.r, 80); if (M.pic(o.pic)) c.pic = o.pic; if (o.ds) c.ds = o.ds; put(a.mine, k, c); if (!quiet) ICA.save(); return k; };
M.photos = function(){ return M.cards().filter(function(c){ return /^data:/.test(c.pic || ""); }).length; };
M.delCard = function(k, quiet){ var a = S(); if (a.mine[k]) a.mine[k] = {del: 1, u: Date.now()}; delete a.cards["my:" + k]; delete a.cards["my:" + k + "~r"]; if (!quiet) ICA.save(); };
M.delDeck = function(k){ M.cards(k).forEach(function(c){ M.delCard(c.id, true); }); S().decks[k] = {del: 1, u: Date.now()}; ICA.save(); };
/* did it really reach the device? (a full storage only shows itself when it is read back) */
M.saved = function(k){ try { return JSON.parse(localStorage.getItem("itchick-academy-v1")).mine[k].u === S().mine[k].u; } catch(e){ return false; } };

/* a pasted list: one card a line, "front TAB back", "front = back", "front - back", "front ; back" or "front | back"; a third part is the reading. The first line that says how decides nothing for the others. */
M.parse = function(text){ var out = {cards: [], bad: []}; String(text || "").split(/\n/).forEach(function(l){ l = l.trim(); if (!l) return; var p = null;
    [/\t+/, /\s*[|｜]\s*/, /\s+[=＝]\s+|\s*＝\s*/, /\s+[-–—]\s+/, /\s*[;；]\s*/, /\s*[=＝]\s*/, /\s*[:：]\s+|：/, /\s*[,、]\s*/].some(function(r){ var q = l.split(r).map(function(x){ return x.trim(); }); if (q.length > 1 && q[0] && q[1] && (q.length <= 3 || !/,/.test(String(r)))){ p = q; return true; } });
    if (p) out.cards.push({f: p[0].slice(0, 300), b: p[1].slice(0, 600), r: (p[2] || "").slice(0, 80)}); else out.bad.push(l); }); return out; };

/* ---------- for the review: every own card as a question; both ways gives two ---------- */
M.asks = function(c, dk){ var L = [{id: "my:" + c.id, own: c, deck: dk, q: c.f, a: c.b}]; if (dk.w) L.push({id: "my:" + c.id + "~r", own: c, deck: dk, back: 1, q: c.b, a: c.f}); return L; };
M.all = function(k){ var D = {}, out = []; M.decks().forEach(function(d){ D[d.id] = d; }); M.cards(k).forEach(function(c){ out = out.concat(M.asks(c, D[c.d])); }); return out; };
M.due = function(k){ var c = S().cards, now = Date.now(); return M.all(k).filter(function(q){ return c[q.id] && c[q.id].due <= now; }); };
/* the way back starts a day after the front, or the front would give it away */
M.fresh = function(k){ var c = S().cards; return M.all(k).filter(function(q){ if (c[q.id]) return false; if (!q.back) return true; var f = c["my:" + q.own.id]; return !!f && (f.seen || 0) < ICA.today(); }); };

/* ---------- the look ---------- */
M.COLORS = [["honey", "Honey", "#fff1bd", "#d9982e"], ["peach", "Peach", "#ffe4cd", "#dd8347"], ["rose", "Rose", "#ffdcd8", "#cf6a5c"], ["lilac", "Lilac", "#eadff6", "#8d6ab4"], ["sky", "Sky", "#d8edfa", "#4f93bd"], ["mint", "Mint", "#ddf1d3", "#639c50"], ["cream", "Cream", "#fffaf0", "#b0835a"], ["night", "Night", "#2b3157", "#9daaf0"]];
M.BORDERS = [["line", "Line"], ["double", "Double"], ["stitch", "Stitches"], ["dots", "Dots"], ["lace", "Lace"], ["check", "Checks"], ["photo", "Photo corners"], ["none", "None"]];
M.PLACES = [["corner", "One corner"], ["corners", "Two corners"], ["top", "Top"], ["bottom", "Bottom"]];
var A = {   /* the small pictures, 11 pixels wide */
  paw: ["Paw", "#8c5c3e", "#c98f5c", "...........|...AA.AA...|...AA.AA...|.AA.....AA.|.AA..A..AA.|....AAA....|...AAAAA...|..AAAAAAA..|..AAAAAAA..|...AA.AA...|..........."],
  cat: ["Cat", "#ee9a4d", "#3b2419", "...........|.A.......A.|.AA.....AA.|.AAAAAAAAA.|.AAAAAAAAA.|.AABAAABAA.|.AAAAAAAAA.|.CAAABAAAC.|.AAABABAAA.|..AAAAAAA..|...........", "#f7b3ab"],
  flower: ["Flower", "#f08a9b", "#ffd65c", "....AAA....|....AAA....|.AAAAAAAAA.|AAAABBBAAAA|AAABBBBBAAA|.AABBBBBAA.|..AABBBAA..|.AAAAAAAAA.|AAAAA.AAAAA|AAAA...AAAA|.AA.....AA."],
  sakura: ["Cherry blossom", "#f9bccb", "#d9607e", "...A...A...|...AA.AA...|...AAAAA...|AAAAABAAAAA|.AAABBBAAA.|..AAABAAA..|..AAAAAAA..|.AAAA.AAAA.|.AAA...AAA.|..A.....A..|..........."],
  star: ["Star", "#ffc93c", "#fff3b8", ".....A.....|.....A.....|....ABA....|....ABA....|AAAABBAAAAA|.AABBBAAAA.|..AAAAAAA..|..AAAAAAA..|..AAA.AAA..|.AA.....AA.|..........."],
  heart: ["Heart", "#e0584a", "#ffb3a8", "...........|..AA...AA..|.ABAA.AAAA.|.BAAAAAAAA.|.AAAAAAAAA.|.AAAAAAAAA.|..AAAAAAA..|...AAAAA...|....AAA....|.....A.....|..........."],
  leaf: ["Leaf", "#6fae58", "#3f7a46", "........AA.|......AAAA.|....AAABAA.|...AAABAAA.|..AAABAAAA.|..AABAAAA..|..ABAAAAA..|..BAAAA....|.B.........|B..........|..........."],
  moon: ["Moon", "#ffd65c", "#fff3b8", "....AAAA...|..AAAA.....|.ABAA......|.BAA....C..|ABAA...CCC.|AAAA....C..|AAAAA......|.AAAAA...A.|.AAAAAAAAA.|..AAAAAAA..|....AAA....", "#fff3b8"],
  berry: ["Strawberry", "#e0483c", "#5e9e58", "....B.B....|...BBBBB...|..ABBBBBA..|.AAAABAAAA.|.ACAAAAACA.|.AAAACAAAA.|..AAAAAAA..|..ACAAACA..|...AAAAA...|....AAA....|.....A.....", "#ffe08a"],
  shroom: ["Mushroom", "#d9503f", "#fff6e0", "...AAAAA...|..AABBAAA..|.AAABBAABA.|AAAAAAAAAAA|ABBAAABBAAA|ABBAAABBAAA|.AAAAAAAAA.|...BBBBB...|...BCBCB...|...BBBBB...|....BBB....", "#3b2419"],
  yarn: ["Yarn", "#7aa7d9", "#4f7fb8", "...........|...AAAAA...|..ABAABAA..|.ABAABAABA.|.AAABAABAA.|.AABAABAAA.|.ABAABAABA.|..AABAABA..|...AAAAA.BB|........BB.|..........."],
  note: ["Music", "#5b4a8a", "#8d6ab4", "...........|....AAAAAA.|....AAAAAA.|....A....A.|....A....A.|....A....A.|..AAA..AAA.|.AAAA.AAAA.|.AAA..AAA..|...........|..........."],
  cloud: ["Cloud", "#ffffff", "#b9d3e6", "...........|...........|....AAA....|...AAAAAA..|.AAAAAAAAA.|AAAAAAAAAAA|AAAAAAAAAAA|.BBBBBBBBB.|...........|...........|..........."],
  book: ["Book", "#4f8f7a", "#fff6e0", "...........|.AAAAAAAAA.|.ABBBABBBA.|.ABBBABBBA.|.ABBBABBBA.|.ABBBABBBA.|.ABBBABBBA.|.AAAAAAAAA.|..AAAAAAA..|...........|..........."]};
M.PICS = [["chick", "IT CHICK"]].concat(Object.keys(A).map(function(k){ return [k, A[k][0]]; })).concat([["none", "None"]]);
var URI = {};
M.pixel = function(k){ if (URI[k]) return URI[k]; var a = A[k], c = document.createElement("canvas"), g, r, z = "#3b2419"; if (!a) return ""; c.width = c.height = 13; g = c.getContext("2d"); r = a[3].split("|");
  function at(x, y){ return r[y] && r[y][x] && r[y][x] !== "." ? r[y][x] : null; }
  for (var y = -1; y < 12; y++) for (var x = -1; x < 12; x++){ var p = at(x, y); if (p) g.fillStyle = p === "A" ? a[1] : p === "B" ? a[2] : a[4] || z; else if (at(x + 1, y) || at(x - 1, y) || at(x, y + 1) || at(x, y - 1)) g.fillStyle = z; else continue; g.fillRect(x + 1, y + 1, 1, 1); }
  return URI[k] = c.toDataURL(); };
M.DEF = {c: "honey", b: "line", m: "chick", p: "corner"};
function ok(L, v, d){ return L.some(function(x){ return x[0] === v; }) ? v : d; }
M.look = function(o){ o = o || {}; return {c: ok(M.COLORS, o.c, "honey"), b: ok(M.BORDERS, o.b, "line"), m: ok(M.PICS, o.m, "chick"), p: ok(M.PLACES, o.p, "corner")}; };
M.pic = function(p){ return typeof p === "string" && (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(p) && p.length < 40000 || p.length > 0 && p.length <= 8 && !/[<>&"]/.test(p) && !/^data/.test(p)) ? p : ""; };
M.picHTML = function(p){ p = M.pic(p); return !p ? "" : /^data:/.test(p) ? '<img class="fc-ph" src="' + p + '" alt="">' : '<span class="fc-em" aria-hidden="true">' + esc(p) + "</span>"; };
/* one card face: look = {c, b, m, p}, inner = safe HTML */
M.face = function(look, inner, cls){ var l = M.look(look), C = M.COLORS.filter(function(x){ return x[0] === l.c; })[0], u = l.m === "none" ? "" : l.m === "chick" ? "var(--dd-chick)" : "url(" + M.pixel(l.m) + ")", n = !u ? 0 : l.p === "corner" ? 1 : l.p === "corners" ? 2 : 3, k = n ? '<span class="fc-m p-' + l.p + '" aria-hidden="true">' + new Array(n + 1).join('<i style="background-image:' + u + '"></i>') + "</span>" : "";
  return '<div class="fc c-' + l.c + " b-" + l.b + (cls ? " " + cls : "") + (n ? " m-" + l.p : "") + '" style="--fp:' + C[2] + ";--fl:" + C[3] + '"><div class="fc-b" aria-hidden="true"></div>' + k + '<div class="fc-t">' + inner + "</div></div>"; };
M.lookOf = function(c, dk){ return c && c.ds ? c.ds : dk; };
function br(s){ return esc(s).replace(/\n/g, "<br>"); }
function sz(s){ var n = String(s).replace(/[\u3000-\u9fff\uff00-\uffef]/g, "xx").length; return n <= 12 ? "s1" : n <= 40 ? "s2" : n <= 110 ? "s3" : "s4"; }
function lang(s){ return /[\u3040-\u30ff\u4e00-\u9fff]/.test(s) ? ' lang="ja"' : ""; }
M.front = function(q){ var c = q.own; return M.face(M.lookOf(c, q.deck), (q.back ? "" : M.picHTML(c.pic)) + '<div class="fc-w ' + sz(q.q) + '"' + lang(q.q) + ">" + br(q.q) + "</div>"); };
M.back = function(q){ var c = q.own; return M.face(M.lookOf(c, q.deck), M.picHTML(c.pic) + '<div class="fc-q"' + lang(q.q) + ">" + br(q.q) + (c.r && !q.back ? ' <small lang="ja">' + br(c.r) + "</small>" : "") + '</div><div class="fc-w ' + sz(q.a) + '"' + lang(q.a) + ">" + br(q.a) + (c.r && q.back ? '<small lang="ja">' + br(c.r) + "</small>" : "") + "</div>", "bk"); };
/* a photo made small (square of 120 at most) */
M.shrink = function(file, cb){ var fr = new FileReader(); fr.onerror = function(){ cb(null); }; fr.onload = function(){ var im = new Image(); im.onerror = function(){ cb(null); }; im.onload = function(){ var k = Math.min(1, 132 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k)); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); var u = c.toDataURL("image/webp", .8); if (!/^data:image\/webp/.test(u)) u = c.toDataURL("image/jpeg", .82); cb(M.pic(u) || null); }; im.src = fr.result; }; fr.readAsDataURL(file); };
root.MyCards = M;
})(window);
