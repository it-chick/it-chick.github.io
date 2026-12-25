/* Music for the maps, the lesson games and the bosses (owner, 25 Dec 2026). One tune per world in three versions (shared/world-tunes.js): map (with the melody), game (quiet), boss (everything).
   In a lesson the music follows the world of the map. In the Arcade every game has its own tune, always the same one: HOME below.
   AdvMusic.play(world, "map" | "game" | "boss") starts or changes the music (another version of the same tune goes on from the same place) · AdvMusic.home(kind) -> world · AdvMusic.step(o, st) for Adventure.play · AdvMusic.stop()
   A start screen in the Arcade: after a tap, AdvMusic.play(AdvMusic.home("chicks"), "map").
   On and off: arcade.music (the Arcade's music button, too) and the game's own sound button; loudness: Music in Settings. */
(function(root){
"use strict";
var HOME = {today: "forest", practice: "farm", cards: "town", chicks: "farm", scale: "farm", swing: "forest", paws: "forest", post: "town", gate: "town", bridge: "harbor", train: "workshop", cave: "night"};
var held = false, want = null, ready = null, desk = false, M = {HOME: HOME};
function st(){ try { return root.ICA.load(); } catch(e){ return {}; } }
function FX(){ return root.ArcadeFX; }
M.on = function(){ var a = st(); return !(a.arcade && a.arcade.music === false); };
function silent(){ var a = st(); return !!(a.settings && (a.settings.advMute || a.settings.sound === false)); }
M.set = function(on){ var a = st(); a.arcade = a.arcade || {}; a.arcade.music = !!on; try { root.ICA.save(); } catch(e){} sync(); };
M.home = function(k){ return HOME[k] || "farm"; };
function script(f){ return new Promise(function(ok, no){ var s = document.createElement("script"); s.src = root.ICA.base + "shared/" + f + "?v=" + root.ICA.version; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
function load(){ return ready || (ready = (root.ChipMusic ? Promise.resolve() : script("chipmusic.js")).then(function(){ return root.ChipStyles ? 0 : script("chipmusic-styles.js"); }).then(function(){ return root.ChipStyles.has("wt-farm-map") ? 0 : script("world-tunes.js"); }).catch(function(e){ ready = null; throw e; })); }
/* the volumes of Settings also count on pages that never set them (lessons) */
function bind(){ var F = FX(); if (!F || F._adv || !root.ICA || !root.ICA.vol) return; F._adv = 1; F.fxVol = function(){ return root.ICA.vol("fx"); }; F.musicVol = function(){ return root.ICA.vol("music"); }; F.musicOn = M.on; }
M.bind = bind;
function sync(){
  var F = FX(); if (!F) return; bind();
  if (held || !want || !M.on() || silent() || document.hidden || !F.musicVol()){ if (root.ChipStyles && /^wt-/.test(root.ChipStyles.current() || "")) F.musicStop(); return; }
  load().then(function(){
    if (held || !want || !M.on() || silent() || document.hidden) return; var id = want, now = root.ChipStyles.current(); if (now === id) return;
    if (now && now.split("-")[1] === id.split("-")[1] && F.musicPlaying()){ root.ChipStyles.swap(id, .5, true); F.song = id; return; }
    if (root.ICATheme && root.ICATheme.playing()){ desk = true; root.ICATheme.stop(); }   /* the desk music waits */
    F.musicStop(); F.musicStart(id);
  }).catch(function(){});   /* no music is better than no game */
}
M.sync = sync;
M.play = function(world, v){ want = "wt-" + world + "-" + (v || "game"); sync(); };
M.hold = function(on){ held = !!on; sync(); };   /* a paused game */
M.stop = function(){ held = false; want = null; sync(); if (desk){ desk = false; try { root.ICATheme.loop("soft"); } catch(e){} } };
/* one step of Adventure.play: the map, a game or a boss */
M.step = function(o, s){
  var w = /^boss-(.+)/.exec(s.kind), B = w && root.AdvBoss && root.AdvBoss.DEF[w[1]]; if (B && B.music === "own"){ want = null; sync(); return; }   /* Cocoa's band plays its own music */
  var world = o.theme === "market" ? "night" : o.world ? o.world : o.map ? o.map.world || "farm" : M.home(s.kind);
  M.play(world, s.kind === "map" ? "map" : w || s.boss || s.night || s.kind === "ponzu" ? "boss" : "game");
};
document.addEventListener("visibilitychange", sync);
root.AdvMusic = M;
})(window);
