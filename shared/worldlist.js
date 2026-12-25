/* The worlds beside the meadow (owner's idea, 25 Dec 2026): when every map of a course is cleared and its boss round is won, the world of that course becomes a place next to the meadow, for free.
   A map is cleared = every stop on it (arcade.adv[unit].all, written by AdvLink.mapOf). data/map-units.js (built by tools/build_lesson_games.js) says how many units of a course have a map.
   WorldList.state(track) -> {n, all, boss, open}; .check(track) -> true when it has just opened (arcade.worlds[track] = the day; an open world stays open); .open() -> tracks */
(function(root){
"use strict";
var LIST = [
  {t: "t1", who: "hen", name: "Henrietta’s barn", type: "farm"}, {t: "t2", who: "hedgehog", name: "Bristle’s burrow", type: "forest"}, {t: "t3", who: "squirrel", name: "Hazel’s oak", type: "forest"}, {t: "t4", who: "owl", name: "Juniper’s library", type: "town"},
  {t: "t5", who: "redpanda", name: "Ginger’s workshop", type: "workshop"}, {t: "t6", who: "wolf", name: "Bramble’s hut", type: "snow"}, {t: "t7", who: "otter", name: "Pebble’s harbor", type: "harbor"}, {t: "t8", who: "rabbit", name: "Clover’s hill", type: "workshop"},
  {t: "e1", who: "frog", name: "Dewey’s pond", type: "forest"}, {t: "e2", who: "fox", name: "Ember’s crossroads", type: "forest"}, {t: "e3", who: "tanuki", name: "The night market", type: "market"}, {t: "e4", who: "ermine", name: "Flurry’s camp", type: "snow"},
  {t: "e5", who: "corgi", name: "Crumpet’s castle", type: "town"}, {t: "e6", who: "cow", name: "Daisy’s bell hill", type: "farm"}, {t: "a1", who: "husky", name: "Frost’s stage", type: "snow"}, {t: "d1", who: "cat2", name: "Inky’s studio", type: "town"},
  {t: "w1", who: "bear", name: "Barnaby’s den", type: "forest"}, {t: "h1", who: "sheep", name: "Lacey’s cottage", type: "farm"}, {t: "m1", who: "poodle", name: "Cocoa’s bandstand", type: "town"}, {t: "s1", who: "shimaenaga", name: "Powder’s tree", type: "snow"},
  {t: "b1", who: "goose", name: "Duchess’s office", type: "town"}, {t: "c1", who: "collie", name: "Scout’s school", type: "farm"}];
function arc(){ var a = root.ICA.load(); a.arcade = a.arcade || {}; var w = a.arcade.worlds; if (!w || typeof w !== "object" || Array.isArray(w)) a.arcade.worlds = {}; return a.arcade; }
function of(t){ return LIST.filter(function(x){ return x.t === t; })[0] || null; }
function state(t){ var a = arc(), A = a.adv || {}, n = (root.MAP_UNITS || {})[t] || 0, k = 0, boss = false; Object.keys(A).forEach(function(u){ if (u.split("u")[0] !== t || !A[u]) return; if (A[u].all) k++; if (A[u].boss) boss = true; }); return {n: n, all: Math.min(n, k), boss: boss, open: !!a.worlds[t]}; }
function check(t){ var s = state(t); if (!of(t) || s.open || !s.n || s.all < s.n || !s.boss) return false; arc().worlds[t] = new Date().toISOString().slice(0, 10); return true; }
root.WorldList = {LIST: LIST, of: of, state: state, check: check, open: function(){ var w = arc().worlds; return LIST.filter(function(x){ return w[x.t]; }); }};
})(window);
