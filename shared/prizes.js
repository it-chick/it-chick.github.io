/* IT CHICK Academy · Arcade prizes (Dec 2026).
   Tickets come from arcade runs and are spent at the Prize Counter (arcade/prizes.html) on:
     music   game tunes, Mugi's mixes and the music-room loops, played in the counter's music player
     sticker pixel stickers for the chick, up to 3 shown on the Arcade home
     hat     one hat for the chick. DATA HOOK ONLY for the games: ICAPrizes.hat() gives {id, name, rows, pal, anchor}
             (rows: one character a pixel, pal: character -> color, anchor: the hat's bottom row sits on the chick's
             head row 4 of the 20 x 20 ChickPix chick, centered on x = 10). The games draw it with ICAPrizes.dress() / drawWorn().
     color   the chick's color, one at a time (Yellow chick is free): a palette swap in drawWorn() / dress() / tint()
     fx      peck sparkles, one at a time or none: the games call ICAPrizes.sparkle() and ICAPrizes.sparkles()
     pal     a colorful animal for the meadow (arcade/meadow.html); named animals are never for sale (shared/friends.js)
     device  the game device on the home page desk: a color (slot dcolor) and a style (slot dstyle), ICAPrizes.paintDevice()
   Earning (one hook: ArcadeFX.add() in shared/arcadefx.js calls ICAPrizes.earn(boardKey, score, {best, mugi}) after every scored run):
     1 ticket for the run + score tickets (score / the game's unit, at most 6) + 2 for a new personal best
     + 5 for beating Mugi's rung (once per rung she climbs, Dec 16 2026)
     + 5 once a day for the first scored run (DAILY BONUS). After 60 tickets in a day each run gives 1 (no grinding).
     The same board and score twice within 2 s counts once (a results screen drawn twice).
   Store: localStorage "itchick-prizes-v1" (its own key, not the academy store); every read and write is in try/catch and the
   counter keeps working in memory when storage is blocked. */
(function(root){
"use strict";
if (root.ICAPrizes) return;
var P = {}, KEY = "itchick-prizes-v1", mem = null;
P.KEY = KEY;
P.RULES = {perRunMax: 6, bestBonus: 2, dailyBonus: 5, dayCap: 60, mugiBonus: 5};   /* mugiBonus: beating Mugi's rung, once per rung (arcadefx.js) */

/* ---------- catalog ---------- */
/* music: src = a game script that brings its own tune (loaded only when that tune is played) */
P.MUSIC = [
  {id: "drive", name: "Arcade Drive", from: "the Arcade", group: "game", price: 0},
  {id: "quiz", name: "Quiz Time", from: "Practice", group: "game", price: 12},
  {id: "boss", name: "Boss Battle", from: "Practice", group: "game", price: 15},
  {id: "sprint", name: "Word Sprint", from: "Word Sprint", group: "game", price: 12},
  {id: "think", name: "Think Tank", from: "Kanji Match", group: "game", price: 12},
  {id: "rain", name: "Kana Rain", from: "Kana Rain", group: "game", price: 12},
  {id: "pop", name: "Particle Pop", from: "Particle Pop", group: "game", price: 12},
  {id: "keys", name: "Kana Keys", from: "Kana Keys", group: "game", price: 12},
  {id: "pulse", name: "Listening Booth", from: "Listening Booth", group: "game", price: 10},
  /* the four new games: "song" is the tune the game really plays (13 Dec 2026). Their old tunes only played if the
     newer music failed to load, so they left the list; the item ids stay so nothing anyone bought is lost. */
  {id: "prism", song: "prism-mix", name: "Dye Shed", from: "Dye Shed", group: "game", price: 15, src: "colormatch.js"},
  {id: "swarm", song: "mix-amber", name: "Bug Hunt", from: "Bug Hunt", group: "game", price: 15},
  {id: "epoch", song: "mix-lofirun", name: "Which Came First?", from: "Which Came First?", group: "game", price: 15},
  {id: "coop", song: "mix-quest-calm", name: "Coop Corners", from: "Coop Corners", where: "Plays in Coop Corners while you play", group: "game", price: 15},
  {id: "mix-quest", name: "Coop Corners: between fields", from: "Coop Corners", where: "Plays in Coop Corners between fields", group: "game", price: 15},
  {id: "st-quest", name: "Pocket Quest", group: "room", price: 18},
  {id: "st-lofirun", name: "Lo-fi Run", group: "room", price: 18},
  {id: "st-amberroad", name: "Amber Road", group: "room", price: 18},
  {id: "st-crossbell", name: "Crossbell", group: "room", price: 18},
  {id: "st-dorian", name: "Dorian Dash", group: "room", price: 18},
  {id: "st-steady", name: "Steady Mind", group: "room", price: 18},
  {id: "st-nightdrive", name: "Night Drive", group: "room", price: 18},
  {id: "st-focus", name: "Quiet Focus", group: "room", price: 18},
  {id: "st-lofi", name: "Study Loop", group: "room", price: 18},
  {id: "st-jig", name: "Highland Jig", group: "room", price: 18},
  {id: "st-bells", name: "Bell Groove", group: "room", price: 18},
  {id: "st-huayno", name: "Andean Huayno", group: "room", price: 18},
  {id: "st-anatolian", name: "Anatolian 9/8", group: "room", price: 18},
  {id: "st-pelog", name: "Pelog Cycle", group: "room", price: 18}
];
/* pixel palette: ChickPix colors plus a few for the prizes */
var PAL = {K: "#3b2419", F: "#8c5c3e", Y: "#ffd65c", y: "#ecaa3e", O: "#f28434", P: "#f6968c", p: "#d9644a", W: "#fffcf0", c: "#e2cfae",
  M: "#d9a640", G: "#86c072", g: "#3f7a46", B: "#5b93c6", b: "#cfe7f7", T: "#7cc4c2", t: "#1f5a5c", R: "#e0583a", L: "#c0a8cc",
  /* added for the Dec 2026 hats: navy, violet, silver */
  N: "#2f3e6b", n: "#4a5d94", V: "#7a4fa0", v: "#a77fc8", S: "#c9ccd6", s: "#8d90a0"};
P.PAL = PAL;
P.STICKERS = [
  {id: "s-heart", name: "Heart", price: 8, rows: [".KK.KK.", "KPWKPPK", "KPPPPPK", "KPPPPPK", ".KPPPK.", "..KPK..", "...K..."]},
  {id: "s-seed", name: "Seed", price: 8, rows: ["..K.K.", "...K..", ".KKKK.", "KMYMMK", "KYMMMK", "KMMMMK", "KMMyMK", ".KMMK.", "..KK.."]},
  {id: "s-egg", name: "Egg", price: 10, rows: ["..KKK..", ".KWWWK.", "KWWWWWK", "KWWWWWK", "KWWWWcK", "KWWWWcK", "KcWWWcK", ".KcccK.", "..KKK.."]},
  {id: "s-star", name: "Gold star", price: 12, rows: ["....K....", "...KYK...", "..KYYYK..", "KKKYYYKKK", "KYYYWYYYK", ".KYYYYYK.", "..KYYYK..", ".KYYKYYK.", ".KYK.KYK.", ".KK...KK."]},
  {id: "s-yarn", name: "Yarn ball", price: 12, rows: ["..KKKK..", ".KPpPPK.", "KPPpPPPK", "KpPPpPPK", "KPpPPpPK", "KPPpPPpK", ".KPPpPK.", "..KKKKpK", ".......K"]},
  {id: "s-sprout", name: "Sprout", price: 12, rows: [".KK..KK.", "KGGKKGGK", "KGgGKgGK", ".KKGGKK.", "...KgK..", "...KgK..", ".KKKKKKK", ".KFFFFFK", "..KKKKK."]},
  {id: "s-note", name: "Music note", price: 14, rows: ["...KK..", "...KYK.", "...KYYK", "...KKYK", "...K.KK", ".KKK...", "KYYK...", "KYYK...", ".KK...."]},
  {id: "s-mug", name: "Cocoa mug", price: 14, rows: [".K.K....", "..K.K...", "KKKKKK..", "KWWWWKKK", "KWFFWK.K", "KWWWWKKK", "KWWWWK..", ".KKKK..."]},
  {id: "s-disk", name: "Floppy disk", price: 16, rows: ["KKKKKKK.", "KBWWWBBK", "KBWWWBBK", "KBBBBBBK", "KBccccBK", "KBcKKcBK", "KBccccBK", "KKKKKKKK"]},
  {id: "s-bug", name: "Pixel bug", price: 16, rows: [".K...K.", "..KKK..", ".KGGGK.", "KGKGKGK", "KGGGGGK", "KGKGKGK", ".KGGGK.", "K.KKK.K"]},
  {id: "s-paw", name: "Cat paw", price: 18, rows: [".KK.KK.", "KPPKPPK", ".KK.KK.", "..KKK..", ".KPPPK.", "KPPPPPK", "KPPPPPK", ".KKKKK."]},
  {id: "s-trophy", name: "Trophy", price: 30, rows: ["KKKKKKKKK", "KYYYWYYYK", "KKYYWYYKK", "K.KYYYK.K", ".KKYYYKK.", "...KYK...", "...KyK...", "..KKKKK..", "..KyyyK..", "..KKKKK.."]}
];
P.HATS = [
  {id: "h-straw", name: "Straw hat", price: 30, rows: ["....KKKKKK....", "...KMMMMMMK...", "...KOOOOOOK...", ".KKMMMMMMMMKK.", "KMMMMMMMMMMMMK", ".KKKKKKKKKKKK."]},
  {id: "h-flowers", name: "Flower crown", price: 30, rows: [".KPK.KYK.KPK.", "KPYPKYWYKPYPK", "KgGGGGGGGGGgK", ".KKKKKKKKKKK."]},
  {id: "h-beanie", name: "Teal beanie", price: 35, rows: [".....KK.....", "....KWWK....", "..KKKKKKKK..", ".KTTTTTTTTK.", "KTTtTTtTTtTK", "KWWWWWWWWWWK", "KKKKKKKKKKKK"]},
  {id: "h-party", name: "Party hat", price: 35, rows: ["...Y...", "..KYK..", "..KPK..", ".KBBBK.", ".KPPPK.", "KBBBBBK", "KKKKKKK"]},
  {id: "h-crown", name: "Gold crown", price: 60, rows: ["K....KK....K", "KYK.KYYK.KYK", "KYYKYYYYKYYK", "KYRYYbbYYRYK", "KyyyyyyyyyyK", "KKKKKKKKKKKK"]},
  /* 14 more hats (Dec 2026, owner-approved drafts): at most 15 px wide and 8 rows tall, so they fit dress() (PAD 6) */
  {id: "h-grad", name: "Grad cap", price: 55, rows: ["......KK......", "...KKKnnKKK...", ".KKnnnnnnnnKK.", "KNNNNNNNNNNNNK", ".KKNNNNNNNNKKY", "..KNNNNNNNNKKy", "..KKKKKKKKKK.Y"]},
  {id: "h-cowboy", name: "Ranch hat", price: 45, rows: ["....KKKKKK....", "...KFFKKFFK...", "...KFFFFFFK...", "K..KFFFFFFK..K", "KFKKMMMMMMKKFK", ".KFFFFFFFFFFK.", "..KKKKKKKKKK.."]},
  {id: "h-witch", name: "Lumi’s hat", price: 55, rows: ["......KK.......", ".....KVvK......", ".....KVVK......", "....KVVvVK.....", "....KVVYVK.....", "...KFYYYYYK....", "KKKVVVYVYVVVKKK", ".KKKKKKKKKKKKK."]},
  {id: "h-top", name: "Top hat", price: 60, rows: ["..KKKKKKKK..", "..KNNNNNnK..", "..KNNNNNnK..", "..KNNNNNnK..", "..KRRRRRRK..", "KKKKKKKKKKKK", ".KKKKKKKKKK."]},
  {id: "h-bunny", name: "Bunny ears", price: 35, rows: [".KK......KK.", "KWPK....KWPK", "KWPK....KWPK", "KWPK....KWPK", "KWPK....KWPK", ".KWKKKKKKWK.", "..KPPPPPPK.."]},
  {id: "h-shroom", name: "Mushroom cap", price: 40, rows: ["....KKKKKK....", "..KKRRWWRRKK..", ".KRRRWWRRRRRK.", "KRWWRRRRRWWRRK", "KRWWRRRRRWWRRK", "KKKKKKKKKKKKKK"]},
  {id: "h-frog", name: "Frog hat", price: 45, rows: [".KKK......KKK.", "KWWWK....KWWWK", "KWKWKKKKKKWKWK", "KGGGGGGGGGGGGK", "KGGGGGGGGGGGGK", "KgGGGPGGPGGGgK", ".KKKKKKKKKKKK."]},
  {id: "h-winter", name: "Winter hat", price: 35, rows: ["..........KK.", ".......KKKWWK", "....KKKRRKWWK", "...KRRRRRRKK.", "..KRRRRRRRK..", ".KWWWWWWWWWK.", "KWWWWWWWWWWWK", ".KKKKKKKKKKK."]},
  {id: "h-chef", name: "Chef hat", price: 40, rows: ["..KK.KKK.KK..", ".KWWKWWWKWWK.", "KWWWWWWWWWWWK", "KWWWWWWWWWcWK", ".KWWWWWWWWcK.", ".KccccccccK..", ".KKKKKKKKKK.."]},
  {id: "h-prop", name: "Propeller cap", price: 50, rows: [".KKKK...KKKK.", "KRRRRKKKBBBBK", ".KKKKKYKKKKK.", "....KKyKK....", "..KKRRYBBKK..", ".KRRRRYBBBBK.", "KRRRRRYBBBBBK", "KKKKKKKKKKKKK"]},
  {id: "h-berry", name: "Strawberry hat", price: 45, rows: ["......KK......", "..KK..Kg..KK..", ".KGGKKGGKKGGK.", "..KgGGGGGGgK..", ".KRKKKKKKKKRK.", "KRRRYRRRRYRRRK", "KRYRRRRYRRRRYK", "KKKKKKKKKKKKKK"]},
  {id: "h-shell", name: "Eggshell", price: 30, rows: ["....KKKKKK....", "..KKWWWWWWKK..", ".KWWWWWWWWWcK.", "KWWWWWWWWWWWcK", "KWWWWWWWWWWccK", "KWWKWWWKWWWKcK", "KWK.KWK.KWK.KK", ".K...K...K...."]},
  {id: "h-bow", name: "Big bow", price: 30, rows: ["KKK.....KKK", "KPPK...KPPK", "KPpPKKKPpPK", "KPPpKPKpPPK", "KPpPKKKPpPK", "KPPK...KPPK", "KKK.....KKK"]},
  {id: "h-pirate", name: "Pirate hat", price: 60, rows: ["...KKKKKKKK...", ".KKNNNNNNNNKK.", "KNNNNNWWNNNNNK", "KNNNNWKKWNNNNK", "KYNNNNWWNNNNYK", ".KYYYYYYYYYYK.", "..KKKKKKKKKK.."]}
];
/* the hats from the side (looking right) and from behind, and where they sit in each move of the chick (27 Dec 2026): written by
   dev/arcade/look/chick-moves/export.py (drawings: hats.py). HAT_SIT: per picture [middle of the head, the hat's bottom row, tuft rows that go, tilt] */
/* <hats> */
var HAT_SIDE = {
  "h-flowers": [".KYK.KPK.KYK.", "KYWYKPYPKYWYK", "KgGGGGGGGGGgK", ".KKKKKKKKKKK."],
  "h-crown": ["K....K....K", "KYK.KYK.KYK", "KYYKYYYKYYK", "KYYYYRYYYYK", "KyyyyyyyyyK", "KKKKKKKKKKK"],
  "h-grad": ["......KK......", "...KKKnnKKK...", ".KKnnnYnnnnKK.", "KNNNNNYNNNNNNK", ".KKNNNYNNNNKK.", "..KNNNYNNNNK..", "..KKKKyKKKKK.."],
  "h-cowboy": ["....KKK.KKK...", "...KFFFKFFFK..", "...KFFFFFFFK..", "...KMMMMMMMK..", "KKKFFFFFFFFKKK", "KFFFFFFFFFFFFK", ".KKKKKKKKKKKK."],
  "h-witch": ["..KKK..........", ".KVvvKK........", "..KKVVvK.......", "....KVVvK......", "....KVVYVK.....", "...KFYYYYYK....", "KKKVVVYVYVVVKKK", ".KKKKKKKKKKKKK."],
  "h-bunny": ["..KK.KK....", ".KWWKccK...", ".KWWKccK...", ".KWWKccK...", ".KWWKccK...", "..KWWKcKKK.", "..KPPPPPPPK"],
  "h-shroom": ["....KKKKKK....", "..KKRRRRRRKK..", ".KRWWRRRRWWRK.", "KRRWWRRRRWWRRK", "KRRRRRWWRRRRRK", "KKKKKKKKKKKKKK"],
  "h-frog": ["......KKKKK..", "...KKKWWWWK..", "..KGGKWWKWK..", ".KGGGGKKKKGK.", ".KGGGGGGGGGGK", ".KgGGGGGGPGgK", "..KKKKKKKKKK."],
  "h-winter": [".KK..........", "KWWKKK.......", "KWWKRRKKK....", ".KKRRRRRRK...", "..KRRRRRRRK..", ".KWWWWWWWWWK.", "KWWWWWWWWWWWK", ".KKKKKKKKKKK."],
  "h-chef": ["..KK.KKK.KK..", ".KWWKWWWKWWK.", "KWWWWWWWWWWWK", "KWcWWWWWWWWWK", ".KcWWWWWWWWK.", "..KccccccccK.", "..KKKKKKKKKK."],
  "h-prop": ["..KKKKKKKKK..", "..KRRRKBBBK..", "..KKKKYKKKK..", "....KKyKK....", "..KKRRRBBKK..", ".KRRRRRBBBBK.", "KRRRRRRBBBBBKK", "KKKKKKKKKKKKKK"],
  "h-berry": ["......KK......", "..KK..Kg..KK..", ".KGGKKGGKKGGK.", "..KgGGGGGGgK..", ".KRKKKKKKKKRK.", "KRYRRRYRRRRYRK", "KRRRYRRRRYRRRK", "KKKKKKKKKKKKKK"],
  "h-bow": ["KKKK...KK.", "KPPPK.KPPK", "KPpPPKKpPK", "KPPppKPppK", "KPpPPKKpPK", "KPPPKKKPPK", "KKKKKKKKK."],
  "h-pirate": ["....KKKKKK....", "..KKNNNNNNKK..", ".KNNNNNNWWNNK.", "KNNNNNNWKKWNNK", "KYNNNNNNWWNNYK", ".KYYYYYYYYYYK.", "..KKKKKKKKKK.."]};
var HAT_BACK = {
  "h-flowers": [".KYK.KPK.KYK.", "KYWYKPYPKYWYK", "KgGGGGGGGGGgK", ".KKKKKKKKKKK."],
  "h-crown": ["K....KK....K", "KYK.KYYK.KYK", "KYYKYYYYKYYK", "KYYYYYYYYYYK", "KyyyyyyyyyyK", "KKKKKKKKKKKK"],
  "h-grad": ["......KK......", "...KKKnnKKK...", ".KKnnnnnnnnKK.", "KNNNNNNNNNNNNK", "YKKNNNNNNNNKK.", "yKKNNNNNNNNK..", "Y.KKKKKKKKKK.."],
  "h-witch": [".......KK......", "......KvVK.....", "......KVVK.....", ".....KVvVVK....", ".....KvVVVK....", "....KFFFFFFK...", "KKKVVVVVVVVVKKK", ".KKKKKKKKKKKKK."],
  "h-shroom": ["....KKKKKK....", "..KKRRRRRRKK..", ".KRWWRRRRWWRK.", "KRRWWRRRRWWRRK", "KRRRRRWWRRRRRK", "KKKKKKKKKKKKKK"],
  "h-bunny": [".KK......KK.", "KWWK....KWWK", "KWWK....KWWK", "KWWK....KWWK", "KWWK....KWWK", ".KWKKKKKKWK.", "..KPPPPPPK.."],
  "h-frog": [".KKK......KKK.", "KGGGK....KGGGK", "KGGGKKKKKKGGGK", "KGGGGGGGGGGGGK", "KGGGGGGGGGGGGK", "KgGGGGGGGGGGgK", ".KKKKKKKKKKKK."],
  "h-winter": [".KK..........", "KWWKKK.......", "KWWKRRKKK....", ".KKRRRRRRK...", "..KRRRRRRRK..", ".KWWWWWWWWWK.", "KWWWWWWWWWWWK", ".KKKKKKKKKKK."],
  "h-chef": ["..KK.KKK.KK..", ".KWWKWWWKWWK.", "KWWWWWWWWWWWK", "KWcWWWWWWWWWK", ".KcWWWWWWWWK.", "..KccccccccK.", "..KKKKKKKKKK."],
  "h-prop": [".KKKK...KKKK.", "KBBBBKKKRRRRK", ".KKKKKYKKKKK.", "....KKyKK....", "..KKBBYRRKK..", ".KBBBBYRRRRK.", "KBBBBBYRRRRRK", "KKKKKKKKKKKKK"],
  "h-berry": ["......KK......", "..KK..Kg..KK..", ".KGGKKGGKKGGK.", "..KgGGGGGGgK..", ".KRKKKKKKKKRK.", "KRYRRRYRRRRYRK", "KRRRYRRRRYRRRK", "KKKKKKKKKKKKKK"],
  "h-pirate": ["...KKKKKKKK...", ".KKNNNNNNNNKK.", "KNNNNNNNNNNNNK", "KNNNNNNNNNNNNK", "KYNNNNNNNNNNYK", ".KYYYYYYYYYYK.", "..KKKKKKKKKK.."]};
var HAT_SPIN = ["....KKKKK....", "....KRKBK....", "....KKYKK...."];
var HAT_SIT = {side: [[9, 4, 3, 0]], sideWalk: [[9, 4, 3, 0], [9, 4, 3, 0], [9, 4, 3, 0], [9, 4, 3, 0]], sideBlink: [[9, 4, 3, 0]], frontWalk: [[9, 4, 3, 0], [10, 4, 3, 0], [11, 4, 3, 0], [10, 4, 3, 0]], back: [[10, 4, 3, 0]], backWalk: [[9, 4, 3, 0], [10, 4, 3, 0], [11, 4, 3, 0], [10, 4, 3, 0]], peck: [[11, 6, 5, 0], [12, 8, 7, 1], [12, 9, 8, 1]], blink: [[10, 4, 3, 0]], sleep: [[10, 5, 4, 0], [10, 6, 5, 0]], jump: [[10, 6, 5, 0], [10, 4, 3, 0], [10, 7, 6, 0]], sideJump: [[9, 6, 5, 0], [9, 4, 3, 0], [9, 7, 6, 0]]};
/* </hats> */
/* chick colors (Dec 2026): one at a time; "Yellow chick" is the normal chick, free and always owned. A color is a palette
   swap of the chick's body only: Y body, y body shade. The round glasses (F, the brown frames round the eyes) stay the
   normal brown in every color (owner, 14 Dec 2026), so no color swaps F. The black chick's body is a cool charcoal a
   little lighter than the outline, so the warm brown frames and the outline both read on it. */
P.CHICK_BODY = {Y: "#ffd65c", y: "#ecaa3e"};
P.FRAMES = "#8c5c3e";
P.COLORS = [
  {id: "c-yellow", name: "Yellow chick", price: 0, swap: null},
  {id: "c-gray", name: "Gray chick", price: 50, swap: {Y: "#d4d0c8", y: "#a9a49c"}},
  {id: "c-brown", name: "Brown chick", price: 55, swap: {Y: "#c98f5c", y: "#a36a3c"}},
  {id: "c-white", name: "White chick", price: 60, swap: {Y: "#f7f2e6", y: "#d8cdb8"}},
  {id: "c-mint", name: "Mint chick", price: 70, swap: {Y: "#a9e4c6", y: "#74c4a0"}},
  /* the pastel set (Dec 2026): the same price as Mint, so Mint is not the only soft color */
  {id: "c-pink", name: "Pink chick", price: 70, swap: {Y: "#f9bfd6", y: "#e695b8"}},
  {id: "c-sky", name: "Sky blue chick", price: 70, swap: {Y: "#b0dcf7", y: "#7fb8e2"}},
  {id: "c-lavender", name: "Lavender chick", price: 70, swap: {Y: "#d3c2f2", y: "#ab95dc"}},
  {id: "c-peach", name: "Peach chick", price: 70, swap: {Y: "#ffcfa8", y: "#f2a676"}},
  {id: "c-black", name: "Black chick", price: 80, swap: {Y: "#45435a", y: "#323045"}}
];
/* peck sparkles (Dec 2026): one at a time, none at first. A short burst of pixel shapes when the chick pecks, eats or
   gets an answer right (P.sparkle / P.sparkles below). shapes: rows in PAL letters (k = a dark outline added round them) */
P.FX = [
  {id: "fx-hearts", name: "Hearts", price: 40, move: "float", shapes: [[".R.R.", "RPRPR", "RPPPR", ".RPR.", "..R.."], [".P.P.", "PWPPP", "PPPPP", ".PPP.", "..P.."]]},
  {id: "fx-stars", name: "Stars", price: 40, move: "burst", shapes: [["..Y..", ".YWY.", "YWWWY", ".YWY.", "..Y.."], [".Y.", "YWY", ".Y."], ["..y..", "..Y..", "yYWYy", "..Y..", "..y.."]]},
  {id: "fx-seeds", name: "Seeds", price: 40, move: "fall", shapes: [[".M.", "MYM", "MMM", ".y."], [".M.", "MMM", "MYM", ".M."], ["M", "Y", "M"]]},
  {id: "fx-notes", name: "Music notes", price: 40, move: "float", shapes: [["..TT", "..TT", "..T.", "TTT.", "TTT."], ["..YY", "..Y.", "..Y.", "YYY.", "YY.."], ["..PP", "..P.", "..P.", "PPP.", "PP.."]]},
  {id: "fx-confetti", name: "Confetti", price: 40, move: "fall", plain: true, shapes: [["RRR", "RRR"], ["TT", "TT", "TT"], ["YYY", "YYY"], ["GG", "GG", "GG"], ["PPP", "PPP"], ["BB", "BB", "BB"], ["vvv", "vvv"]]}
];
/* the study-desk game device on the home page (index.html): a color and a style, each one at a time; lilac and the
   classic handheld are free and always owned. Colors: dv body, ds body shade, dk inner dark (screen frame), dp the d-pad. */
P.DEVICE = [
  {id: "d-lilac", slot: "dcolor", name: "Lilac", price: 0, dv: "#9a85cf", ds: "#7e69b6", dk: "#3d3456", dp: "#2b2440"},
  {id: "d-mint", slot: "dcolor", name: "Mint", price: 100, dv: "#8fd3b6", ds: "#6bb597", dk: "#2d5a4a", dp: "#1f4236"},
  {id: "d-peach", slot: "dcolor", name: "Pastel pink", price: 100, dv: "#f3cbd1", ds: "#d9a5ae", dk: "#7a4a56", dp: "#6a3f4a", a: ["#fffaf2", "#e4d3cc"], b: ["#b98fd0", "#946bb0"]},
  {id: "d-green", slot: "dcolor", name: "Leaf green", price: 100, dv: "#5fae4a", ds: "#458a35", dk: "#214a1c", dp: "#183615", a: ["#f5f0dc", "#d8cfae"]},
  {id: "d-teal", slot: "dcolor", name: "Teal", price: 100, dv: "#3f9a9b", ds: "#2f7879", dk: "#163f40", dp: "#0f2d2e"},
  {id: "d-cobalt", slot: "dcolor", name: "Cobalt blue", price: 100, dv: "#2f5fd0", ds: "#2347a4", dk: "#12275e", dp: "#0d1c46", a: ["#ff8a5c", "#e0653a"]},
  {id: "d-midnight", slot: "dcolor", name: "Midnight", price: 100, dv: "#3a4170", ds: "#2a3058", dk: "#12142a", dp: "#0c0e1e"},
  {id: "d-red", slot: "dcolor", name: "Ruby red", price: 100, dv: "#d63a3f", ds: "#ab272e", dk: "#561218", dp: "#3d0c11", a: ["#fff1dc", "#e2c9a4"], b: ["#ffd65c", "#e0ac34"]},
  {id: "d-orange", slot: "dcolor", name: "Orange", price: 100, dv: "#f28a34", ds: "#cc6a1c", dk: "#63300c", dp: "#472208", a: ["#fff1dc", "#e2c9a4"], b: ["#5fb8b4", "#3f9290"]},
  {id: "d-sunny", slot: "dcolor", name: "Sunny yellow", price: 100, dv: "#f2c94c", ds: "#d3a92c", dk: "#5c4515", dp: "#3f2f0c"},
  {id: "d-gold", slot: "dcolor", name: "Gold", price: 100, dv: "#d2a94e", ds: "#a67f2c", dk: "#4f3a10", dp: "#3a2a0a", a: ["#fff6dc", "#e3cf9c"], b: ["#a8553c", "#843c28"], pat: "linear-gradient(105deg,rgba(255,250,220,0) 12%,rgba(255,250,220,.55) 26%,rgba(255,250,220,0) 40%,rgba(120,80,10,.16) 60%,rgba(255,250,220,.38) 78%,rgba(255,250,220,0) 92%)"},
  {id: "d-white", slot: "dcolor", name: "Cloud white", price: 100, dv: "#f1efe9", ds: "#cfcbc0", dk: "#6c6a72", dp: "#4b4a54", a: ["#6fa8dc", "#4a83ba"], b: ["#f6968c", "#d8716a"]},
  {id: "d-grey", slot: "dcolor", name: "Classic grey", price: 100, dv: "#b9b8b4", ds: "#93928f", dk: "#4a4a58", dp: "#2a2a34", a: ["#b0305c", "#8a2046"], b: ["#b0305c", "#8a2046"]},
  {id: "d-black", slot: "dcolor", name: "Jet black", price: 100, dv: "#34343b", ds: "#212127", dk: "#0c0c10", dp: "#111116", a: ["#e0484a", "#b52f33"], b: ["#5fae4a", "#458a35"], rim: "rgba(255,255,255,.2)"},
  {id: "d-wood", slot: "dcolor", name: "Wood", price: 100, group: 1, dv: "#b47c4a", ds: "#8f5c32", dk: "#4a2e1a", dp: "#33200f", grain: true},
  {id: "d-clear", slot: "dcolor", name: "See-through purple", price: 100, group: 1, dv: "#9a5fd0", ds: "#6f3fa4", dk: "#2f1a4e", dp: "#e9defa", a: ["#e9defa", "#c0a8e0"], b: ["#e9defa", "#c0a8e0"], rim: "rgba(255,255,255,.3)", pat: "linear-gradient(rgba(38,110,96,.6),rgba(38,110,96,.6)) 4% 84%/15% 9% no-repeat,linear-gradient(rgba(38,110,96,.6),rgba(38,110,96,.6)) 95% 15%/16% 9% no-repeat,linear-gradient(rgba(40,24,70,.5),rgba(40,24,70,.5)) 6% 15%/9% 8% no-repeat,linear-gradient(rgba(40,24,70,.5),rgba(40,24,70,.5)) 94% 87%/8% 8% no-repeat,repeating-linear-gradient(0deg,rgba(255,214,92,.5) 0 1px,transparent 1px 7px) 0 50%/13% 38% no-repeat,repeating-linear-gradient(0deg,rgba(255,214,92,.5) 0 1px,transparent 1px 7px) 100% 50%/12% 38% no-repeat,linear-gradient(120deg,rgba(255,255,255,.34) 0 14%,rgba(255,255,255,0) 15% 52%,rgba(255,255,255,.2) 53% 60%,rgba(255,255,255,0) 61%)"},
  {id: "d-duo", slot: "dcolor", name: "Red and blue", price: 100, group: 1, dv: "#e8534a", ds: "#8a4a7a", dk: "#33333c", dp: "#26262e", a: ["#fff6e6", "#d8ccb4"], b: ["#ffd65c", "#e0ac34"], pat: "linear-gradient(90deg,rgba(0,0,0,0) 50%,#2f9ad6 50%)"},
  {id: "d-berry", slot: "dcolor", name: "Strawberry", price: 100, group: 1, dv: "#ee5a68", ds: "#c43e50", dk: "#2f6a3a", dp: "#2f6a3a", a: ["#fff1dc", "#e2c9a4"], b: ["#8ccb74", "#5fa24c"], pat: "radial-gradient(ellipse 1.5px 2.6px at 50% 50%,#ffe9b0 92%,transparent) 0 0/19px 17px,radial-gradient(ellipse 1.5px 2.6px at 50% 50%,#ffe9b0 92%,transparent) 9.5px 8.5px/19px 17px"},
  {id: "d-cow", slot: "dcolor", name: "Cow print", price: 100, group: 1, dv: "#f7f1e6", ds: "#d5cabb", dk: "#3b2b26", dp: "#3b2b26", a: ["#f6a8b4", "#d98494"], b: ["#f6a8b4", "#d98494"], pat: "radial-gradient(ellipse 15% 17% at 9% 13%,#3b2b26 97%,transparent),radial-gradient(ellipse 9% 12% at 19% 22%,#3b2b26 97%,transparent),radial-gradient(ellipse 12% 15% at 90% 88%,#3b2b26 97%,transparent),radial-gradient(ellipse 9% 10% at 78% 92%,#3b2b26 97%,transparent),radial-gradient(ellipse 10% 10% at 70% 6%,#3b2b26 97%,transparent),radial-gradient(ellipse 7% 11% at 97% 32%,#3b2b26 97%,transparent),radial-gradient(ellipse 10% 9% at 27% 93%,#3b2b26 97%,transparent),radial-gradient(ellipse 5% 9% at 3% 66%,#3b2b26 97%,transparent)"},
  {id: "d-splash", slot: "dcolor", name: "Paint splash", price: 100, group: 1, dv: "#3cc4b4", ds: "#25998c", dk: "#26263a", dp: "#26263a", a: ["#ffd65c", "#e0ac34"], b: ["#ff6fa8", "#d84a84"], pat: "radial-gradient(circle at 12% 18%,#ff6fa8 0 8%,transparent 8.6%),radial-gradient(circle at 21% 9%,#ff6fa8 0 3%,transparent 3.6%),radial-gradient(circle at 5% 40%,#ff6fa8 0 2.4%,transparent 3.0%),radial-gradient(circle at 88% 82%,#ff6fa8 0 9%,transparent 9.6%),radial-gradient(circle at 76% 91%,#ff6fa8 0 3.4%,transparent 4.0%),radial-gradient(circle at 16% 86%,#ffd65c 0 8%,transparent 8.6%),radial-gradient(circle at 27% 94%,#ffd65c 0 3%,transparent 3.6%),radial-gradient(circle at 86% 12%,#ffd65c 0 6.4%,transparent 7.0%),radial-gradient(circle at 75% 6%,#ffd65c 0 2.6%,transparent 3.2%),radial-gradient(circle at 97% 40%,#ffd65c 0 3%,transparent 3.6%)"},
  {id: "d-galaxy", slot: "dcolor", name: "Galaxy", price: 100, group: 1, dv: "#2c2560", ds: "#1b1642", dk: "#0c0920", dp: "#0f0b26", a: ["#f28ac8", "#c85e9e"], b: ["#7cd8e8", "#4aa8bc"], rim: "rgba(255,255,255,.2)", pat: "radial-gradient(circle 1px at 50% 50%,#fff 90%,transparent) 4px 5px/27px 23px,radial-gradient(circle .8px at 50% 50%,#ffe9a0 90%,transparent) 15px 13px/31px 29px,radial-gradient(circle .7px at 50% 50%,#bfe8ff 90%,transparent) 9px 2px/17px 19px,radial-gradient(ellipse 36% 46% at 14% 78%,rgba(214,92,190,.75),transparent),radial-gradient(ellipse 38% 48% at 88% 18%,rgba(74,150,226,.75),transparent)"},
  {id: "d-candy", slot: "dcolor", name: "Candy stripes", price: 100, group: 1, dv: "#fbd3e2", ds: "#e0a8c0", dk: "#8a5a86", dp: "#8a5a86", a: ["#7cc8e8", "#54a2c4"], b: ["#ffd65c", "#e0ac34"], pat: "repeating-linear-gradient(115deg,#ffb8d2 0 9px,#ffe3a8 9px 18px,#bfe8c4 18px 27px,#b8dcf8 27px 36px,#d8c4f4 36px 45px)"},
  {id: "ds-classic", slot: "dstyle", name: "Classic handheld", price: 0, style: "classic"},
  {id: "ds-cabinet", slot: "dstyle", name: "Mini arcade cabinet", price: 100, style: "cabinet"},
  {id: "ds-flip", slot: "dstyle", name: "Flip handheld", price: 100, style: "flip"},
  {id: "ds-cart", slot: "dstyle", name: "Retro console", price: 100, style: "cart"}
];
/* colorful animals for Cheep Town (25 Dec 2026, new colors and 18 more on 26 Dec; owner: soft and deep, not bright, not muddy; shared/friends.js draws them): of = the animal, m = its colors in pairs (the color in the drawing, then the new one: fur, shade, belly, paws, outline #3b2419, cheeks #f6968c). Each has its own dark outline and a cream or pale belly, so it does not look dyed. The player gives them a name */
P.PALS = [
  {id: "p-cat", of: "cat1", name: "Pistachio", what: "Mint cat", price: 150, group: "Sweets", m: "a8a4b4 8bc8ad 8a8598 5b9982 f4f0f8 fffdf4 3b2419 384037 f6968c ef958d"},
  {id: "p-pig", of: "pig", name: "Blueberry", what: "Periwinkle pig", price: 200, group: "Sweets", m: "f9c6bc a4abe0 f3b5aa 888fc5 e68c83 606aac d98f86 5761a4 fbd4c9 b8bde5 fde2d8 e7eafb 8a5149 374074 f6968c e792b5 3b2419 312e44"},
  {id: "p-corgi", of: "corgi", name: "Fizz", what: "Blue soda corgi", price: 200, group: "Sweets", m: "dd9146 47b3c6 fffaf0 fffdf7 f3b9a0 e7a9b3 3b2419 333d42 f6968c ee939f"},
  {id: "p-sheep", of: "sheep", name: "Plum", what: "Lavender sheep", price: 250, group: "Sweets", m: "fffcf4 cdbde5 e3d3b8 9d86c1 ebd1b0 fdf1e5 6b4a3a 6d5594 b87e74 a2607d 3b2419 44324c f6968c f097ae"},
  {id: "p-poodle", of: "poodle", name: "Taffy", what: "Cotton candy poodle", price: 250, group: "Sweets", m: "b8794e 95c4dd 925a38 db88ab e2b48a fef4f8 d9644a eac869 3b2419 3f4251 f6968c e68faa"},
  {id: "p-fox", of: "fox", name: "Sherbet", what: "Pink sherbet fox", price: 300, group: "Sweets", m: "ec7a3c d57f98 fff6e0 f6e8c4 5a3328 cd8d4e f0b48a e8b9c3 cf5f2a ba6578 f6968c ce7787 3b2419 562c34"},
  {id: "p-redpanda", of: "redpanda", name: "Jam", what: "Raspberry red panda", price: 300, group: "Sweets", m: "d4703a c97382 fff8ea fef6f0 4a302c 571f3b f3b67e e79cad a84f26 a65465 3b2419 45212b f6968c e68ea0"},
  {id: "p-bear", of: "bear", name: "Marshmallow", what: "Pastel pink bear", price: 400, group: "Sweets", m: "8a5a3a e7a2b2 6b4229 c87d90 e0b88c fdf1e8 3b2419 5f363c f6968c ce788a"},
  {id: "p-cow", of: "cow", name: "Sundae", what: "Strawberry cow", price: 400, group: "Sweets", m: "fffcf4 fefaf6 7d5544 cb7985 61402f a95664 fad0c6 f6cfcb d9644a 55945f e8cf9c e8d198 c07f74 a65364 3b2419 562d32 f6968c d57d87"},
  {id: "p-frog", of: "frog", name: "Peony", what: "Rose pink frog", price: 150, group: "Garden", m: "7fb95c e08aa7 5a9440 b1607e f0f3cc fdf1f3 f6968c d57e91 3b2419 582e39"},
  {id: "p-shiba", of: "shiba", name: "Matcha", what: "Green tea Shiba", price: 200, group: "Garden", m: "d98a45 96b467 fff4dc fefbe6 f0b48a c1d28e 3b2419 414328 f6968c ee958a"},
  {id: "p-hedgehog", of: "hedgehog", name: "Prickles", what: "Cactus hedgehog", price: 200, group: "Garden", m: "8d6549 5a965f 5f3f2d 447a4d c39a75 d47f95 ffe6c4 f6e9cb d9a878 dfb784 3b2419 34402e"},
  {id: "p-uribo", of: "uribo", name: "Melon", what: "Watermelon boar", price: 250, group: "Garden", m: "a8703f 4e8e55 f0cf96 9bc77e f6dfb4 fdf2e0 4a3024 325d39 f6968c de858a 3b2419 2f3727"},
  {id: "p-squirrel", of: "squirrel", name: "Wisteria", what: "Violet squirrel", price: 250, group: "Garden", m: "c4743c 8e77ba 9a5428 6f5a9e fff0d8 fef5fa e2a068 b7a1e0 94502a 5d4a8c f0b48a e7adc3 3b2419 3b2d49 f6968c e891ae"},
  {id: "p-duck", of: "duck", name: "Papaya", what: "Tropical duck", price: 300, group: "Garden", m: "3f8a5c 7a62a7 5fae7a 9379bf 9a5b3a ce7d5d cfc6ba eed79e a89c8e e0b665 4f78b8 489991 4a4048 4e3979 3b2419 3a283c"},
  {id: "p-beaver", of: "beaver", name: "Poppy", what: "Coral red beaver", price: 300, group: "Garden", m: "9a6239 d07c64 6f4226 a85647 ecc99a f6e6cd 5d463e 984753 806458 a85a60 3b2419 562c27 f6968c d37b7f"},
  {id: "p-tanuki", of: "tanuki", name: "Jade", what: "Teal tanuki", price: 350, group: "Garden", m: "a57a50 5fa494 fbe9c8 f6ecd1 473329 2c5c59 5e9e58 d8a359 86c072 edc973 3b2419 2e3734 f6968c ef958d"},
  {id: "p-goose", of: "goose", name: "Goldie", what: "Golden goose", price: 500, group: "Garden", m: "fffcf4 eed171 efe6da e1b85c cfc2b2 c6933b b8aca0 af791f e0604a 469488 b84634 39776e 3b2419 573a22"},
  {id: "p-tit", of: "shimaenaga", name: "Dawn", what: "Sunrise shimaenaga", price: 150, group: "Sky", m: "fffcf4 f6d5dc 3f3740 835d9e ece2d0 e7a082 d9b3a4 a886bd 3b2419 4f334b f6968c de8595"},
  {id: "p-rabbit", of: "rabbitw", name: "Bluebell", what: "Sky blue rabbit", price: 150, group: "Sky", m: "fffcf4 aac8e5 f3e9d8 7ba9d8 f6968c f399ad 8a6250 495f87 3b2419 383c50"},
  {id: "p-momonga", of: "momonga", name: "Twinkle", what: "Starlight flying squirrel", price: 250, group: "Sky", m: "b7a898 eed584 94857a dba350 fff8ea fffdf4 e8a79a e79e82 3b2419 503924 f6968c ee9684"},
  {id: "p-owl", of: "owl", name: "Twilight", what: "Night sky owl", price: 300, group: "Sky", m: "a97a50 5b62a5 80583a 3e4482 fdeccb d4d2f3 ffcb45 eacb6b 3b2419 2a2639"},
  {id: "p-otter", of: "otter", name: "Marina", what: "Ocean blue otter", price: 300, group: "Sky", m: "8f6242 409193 74492f 36777c f3d9b4 eafaf0 f6b59a e79982 d9644a c87366 3b2419 303c3c"},
  {id: "p-dachshund", of: "dachshund", name: "Dusk", what: "Sunset dachshund", price: 300, group: "Sky", m: "a35d34 ce7d5d 74401f 935181 e0ab74 edc375 d9644a 575da0 3b2419 45283d f6968c ce7780"},
  {id: "p-husky", of: "husky", name: "Aurora", what: "Northern lights husky", price: 400, group: "Sky", m: "9ba1b0 56bc9c 6b7185 5069a9 474b5c 6a569a f6f6fa f4fbfe e8a9a4 e79cb7 3b2419 303149"},
  {id: "p-wolf", of: "wolf", name: "Comet", what: "Midnight wolf", price: 400, group: "Sky", m: "a39a8f 605699 6a625c 393065 ece2d0 bdafe4 cf9a8c c87ea1 f0b23c eacb6b 3b2419 292032"},
  {id: "p-moonbear", of: "moonbear", name: "Eclipse", what: "Moonlit bear", price: 500, group: "Sky", m: "4a4048 344074 332b32 212953 d8b48c a4b1e4 fff8e6 ecd070 3b2419 23202e f6968c d98dac"}
];
/* the house in the meadow (owner: 1,000 tickets, 25 Dec 2026) with the room inside */
P.PLACES = [{id: "house", name: "IT CHICK Academy", price: 1000}];
/* Arcade skins (owner, 26 Dec 2026): each color of the game system brings its own Arcade: other colors and another world behind everything (arcade/skins.js paints it). Not sold alone: who owns the color owns the skin; system and skin are switched
   separately. h, s, l: the purples of the evening look (P.TINT) turned to this hue; gold, cream and the games keep their colors. */
P.SKINS = [
  {id: "skin-evening", dev: "d-lilac", name: "Farm evening"},
  {id: "skin-pond", dev: "d-mint", name: "Lily pond", h: 164, s: 0.8, l: 1},
  {id: "skin-blossom", dev: "d-peach", name: "Cherry blossom", h: 334, s: 0.95, l: 1.04},
  {id: "skin-forest", dev: "d-green", name: "Fern forest", h: 118, s: 0.8, l: 0.84},
  {id: "skin-sea", dev: "d-teal", name: "Under the sea", h: 184, s: 1.2, l: 0.92},
  {id: "skin-city", dev: "d-cobalt", name: "City lights", h: 220, s: 1.7, l: 1},
  {id: "skin-snow", dev: "d-midnight", name: "Snowy night", h: 226, s: 1.05, l: 0.9},
  {id: "skin-lantern", dev: "d-red", name: "Lantern festival", h: 354, s: 1.35, l: 0.92},
  {id: "skin-desert", dev: "d-orange", name: "Desert sunset", h: 14, s: 1.5, l: 0.92},
  {id: "skin-sunny", dev: "d-sunny", name: "Sunny farm", h: 208, s: 1.2, l: 1.12},
  {id: "skin-honey", dev: "d-gold", name: "Honey garden", h: 38, s: 1.35, l: 0.82},
  {id: "skin-clouds", dev: "d-white", name: "Above the clouds", h: 214, s: 0.75, l: 1.3},
  {id: "skin-rain", dev: "d-grey", name: "Rainy day", h: 222, s: 0.3, l: 1.12},
  {id: "skin-castle", dev: "d-black", name: "Moonlight castle", h: 250, s: 0.22, l: 0.72},
  {id: "skin-autumn", dev: "d-wood", name: "Autumn woods", h: 20, s: 0.95, l: 0.98},
  {id: "skin-crystal", dev: "d-clear", name: "Crystal cave", h: 276, s: 1.45, l: 1.05},
  {id: "skin-fireworks", dev: "d-duo", name: "Fireworks", h: 238, s: 1.25, l: 0.95},
  {id: "skin-berry", dev: "d-berry", name: "Strawberry field", h: 346, s: 1.3, l: 1.06},
  {id: "skin-pasture", dev: "d-cow", name: "Cow pasture", h: 96, s: 0.7, l: 0.82},
  {id: "skin-neon", dev: "d-splash", name: "Neon beach", h: 300, s: 1.3, l: 0.98},
  {id: "skin-space", dev: "d-galaxy", name: "Outer space", h: 256, s: 1.5, l: 0.85},
  {id: "skin-candy", dev: "d-candy", name: "Candy hills", h: 318, s: 0.85, l: 1.15}
];
P.TINT = "0c0918 120e24 17132b 1c1636 211a3d 2a2250 2f2657 2d2450 3a2f63 372c60 4b3f7a 564889 5d4f92 6b5fa0 7c6db4 8f7cc4 a596d4 c3b6e6 cfc3e6 e6dcf4 2a1a38 241a3c".split(" ");
var BY = {};
P.SKINS.forEach(function(x){ x.kind = "skin"; x.price = 0; BY[x.id] = x; });
P.MUSIC.forEach(function(x){ x.kind = "music"; BY[x.id] = x; });
P.STICKERS.forEach(function(x){ x.kind = "sticker"; BY[x.id] = x; });
P.HATS.forEach(function(x){ x.kind = "hat"; BY[x.id] = x; });
P.COLORS.forEach(function(x){ x.kind = "color"; BY[x.id] = x; });
P.FX.forEach(function(x){ x.kind = "fx"; BY[x.id] = x; });
P.DEVICE.forEach(function(x){ x.kind = "device"; BY[x.id] = x; });
P.PALS.forEach(function(x){ x.kind = "pal"; BY[x.id] = x; });
P.PLACES.forEach(function(x){ x.kind = "place"; BY[x.id] = x; });
/* free things everyone owns, and the defaults for the one-at-a-time slots */
var FREE = ["drive", "c-yellow", "d-lilac", "ds-classic"];
var DEF = {color: "c-yellow", dcolor: "d-lilac", dstyle: "ds-classic", skin: "skin-evening"};
P.DEF = DEF;
P.item = function(id){ return BY[id] || null; };
/* the old "Mugi's mixes" that became the game tunes above: owning one now means owning the game tune; anyone who
   bought both gets the mix's 25 tickets back */
var MERGED = {"mix-amber": "swarm", "mix-lofirun": "epoch", "prism-mix": "prism"};

/* play tokens (Dec 2026, owner-approved): only the arcade's Just for fun games cost a token, 1 a run. 3 free tokens a day
   (never more than 3), and earned ones that never expire: +1 for a lesson finished for the first time, +3 for a unit, a
   starter gift of 10 once, and a trade of 50 tickets for 3 tokens (one run wins at most about 9 tickets + the 5 daily
   bonus, so a run never pays for its own token). Lessons, lesson games and the learning modes stay free. */
var TOK = {free: 3, lesson: 1, unit: 3, gift: 10, tradeTickets: 50, tradeTokens: 3};
P.TOK = TOK;
/* the runs that cost a token: game id -> name (the board family of each Just for fun mode) */
P.FUN = {coopplay: "Coop Corners: Just for fun", colorplay: "Dye Shed: Just for fun"};

/* ---------- store ---------- */
function blankWear(){ return {hat: null, stickers: [], color: DEF.color, fx: null, dcolor: DEF.dcolor, dstyle: DEF.dstyle, skin: DEF.skin}; }
/* play tokens (Dec 2026): tok = earned tokens (never expire), free = free tokens left on freeDay (back to 3 each local day),
   gift = the starter gift was given (1), paidL / paidU = lesson and unit ids that already paid a token, chalDay = the day
   Today's Challenge used its free start, tlog = the last token changes */
function blank(){ return {v: 1, tickets: 0, earned: 0, spent: 0, day: "", dayEarned: 0, bonusDay: "", own: {drive: 1, "c-yellow": 1, "d-lilac": 1, "ds-classic": 1}, wear: blankWear(), log: [], last: null,
  tok: 0, free: 0, freeDay: "", gift: 0, paidL: {}, paidU: {}, chalDay: "", tlog: []}; }
function int(n){ n = Math.floor(+n); return isFinite(n) && n > 0 ? n : 0; }
function fill(s){
  var b = blank(); if (!s || typeof s !== "object") return b;
  for (var k in b) if (s[k] === undefined || s[k] === null && k !== "last") s[k] = b[k];
  s.tickets = int(s.tickets); s.earned = int(s.earned); s.spent = int(s.spent); s.dayEarned = int(s.dayEarned);
  if (typeof s.own !== "object" || Array.isArray(s.own)) s.own = {drive: 1};
  FREE.forEach(function(id){ s.own[id] = 1; });
  for (var old in MERGED) if (s.own[old]){ if (s.own[MERGED[old]]) s.tickets += 25; else s.own[MERGED[old]] = 1; delete s.own[old]; }
  if (!s.wear || typeof s.wear !== "object" || Array.isArray(s.wear)) s.wear = blankWear();
  if (!Array.isArray(s.wear.stickers)) s.wear.stickers = [];
  s.wear.stickers = s.wear.stickers.filter(function(id, i, a){ return BY[id] && BY[id].kind === "sticker" && s.own[id] && a.indexOf(id) === i; }).slice(0, 3);
  function okFor(id, kind, slot){ var it = typeof id === "string" && BY[id]; return !!(it && it.kind === kind && (!slot || it.slot === slot) && s.own[id]); }
  if (!s.wear.hat || !okFor(s.wear.hat, "hat")) s.wear.hat = null;
  /* Dec 2026: chick color, peck sparkles and the desk device (saves from before have none of these: the defaults) */
  if (!okFor(s.wear.color, "color")) s.wear.color = DEF.color;
  if (!okFor(s.wear.fx, "fx")) s.wear.fx = null;
  if (!okFor(s.wear.dcolor, "device", "dcolor")) s.wear.dcolor = DEF.dcolor;
  if (!okFor(s.wear.dstyle, "device", "dstyle")) s.wear.dstyle = DEF.dstyle;
  if (s.wear.skin === "skin-forest" && !s.own["d-green"] && s.own["d-mint"]) s.wear.skin = "skin-pond";   /* 26 Dec 2026: the forest moved from mint to leaf green */
  if (!(BY[s.wear.skin] && BY[s.wear.skin].kind === "skin" && s.own[BY[s.wear.skin].dev])) s.wear.skin = DEF.skin;
  if (!Array.isArray(s.log)) s.log = [];
  /* Dec 2026: play tokens (saves from before have none: no earned tokens, the 3 free ones arrive today, the gift not given yet) */
  s.tok = int(s.tok); s.free = Math.min(TOK.free, int(s.free)); s.gift = s.gift ? 1 : 0;
  if (typeof s.freeDay !== "string") s.freeDay = ""; if (typeof s.chalDay !== "string") s.chalDay = "";
  ["paidL", "paidU"].forEach(function(k){ if (!s[k] || typeof s[k] !== "object" || Array.isArray(s[k])) s[k] = {}; });
  if (!Array.isArray(s.tlog)) s.tlog = [];
  return s;
}
P.load = function(){
  if (mem) return mem;
  var s = null; try { s = JSON.parse(root.localStorage.getItem(KEY)); } catch(e){ s = null; }
  mem = fill(s); return mem;
};
P.save = function(){ try { root.localStorage.setItem(KEY, JSON.stringify(mem)); } catch(e){} emit(); };
P._reset = function(){ mem = null; };   /* tests: forget the copy in memory and read the store again */
var subs = [];
P.on = function(fn){ subs.push(fn); };
function emit(){ subs.forEach(function(fn){ try { fn(mem); } catch(e){} }); }

function today(d){ d = d || new Date(); var m = d.getMonth() + 1, x = d.getDate(); return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (x < 10 ? "0" : "") + x; }
P.today = today;

/* ---------- earning ---------- */
/* score points for one ticket, by board family (the part before the dot) */
var UNIT = {practice: 2, today: 400, blitz: 400, survival: 400, boss: 400, mix: 400,
  sprint: 80, match: 80, rain: 80, type: 80, pop: 80, prep: 80, spell: 80, pairs: 80, pairen: 80, partner: 80, build: 80, listen: 80, echo: 80, beat: 300, sprinten: 80, rainen: 80, herd: 80, builden: 80, listenen: 80, echoen: 80, beaten: 300,
  color: 1500, colorplay: 1500, bug: 1500, timeline: 1500, coop: 1500, coopplay: 1500, stress: 1000, lesson: 100};
P.UNIT = UNIT;
function fam(key){ return String(key || "").split(".")[0]; }
/* tickets for a score, before the bonuses and the day cap */
P.quote = function(key, score){
  var s = +score; if (!isFinite(s) || s <= 0) return 0;
  var f = fam(key), tier;
  if (String(key) === "pairs") tier = Math.floor((90 - s) / 12);              /* the old Pair Up board: seconds, lower is better; pairs.relaxed and the others are points */
  else tier = Math.floor(s / (UNIT[f] || 500));
  if (!isFinite(tier) || tier < 0) tier = 0;
  return 1 + Math.min(P.RULES.perRunMax, tier);
};
P.earn = function(key, score, o){
  o = o || {}; var st = P.load(), now = Date.now(), d = today(), s = +score;
  if (!isFinite(s) || s <= 0) return null;
  if (st.last && st.last.k === String(key) && st.last.s === s && now - st.last.t < 2000) return null;
  st.last = {k: String(key), s: s, t: now};
  if (st.day !== d){ st.day = d; st.dayEarned = 0; }
  var base = P.quote(key, s), best = o.best ? P.RULES.bestBonus : 0, daily = st.bonusDay !== d ? P.RULES.dailyBonus : 0;
  var room = Math.max(0, P.RULES.dayCap - st.dayEarned), n = Math.max(1, Math.min(base + best, room));
  if (daily) st.bonusDay = d;
  var mugi = o.mugi ? P.RULES.mugiBonus : 0, total = int(n + daily + mugi);
  st.tickets += total; st.earned += total; st.dayEarned += total;
  st.log.unshift({k: String(key), n: total, b: daily ? 1 : 0, t: now}); st.log = st.log.slice(0, 8);
  P.save();
  var r = {n: total, run: n, best: best && n > 1 ? best : 0, daily: daily, mugi: mugi, capped: room < base + best, tickets: st.tickets};
  toast(r); return r;
};
/* a stop of the adventure, or the same lesson's round inside the lesson (one win for both): 3 for the first clear, +2 without a mistake;
   then 1 for a replay, 5 times a day for each stop, inside the day cap. Owner's numbers, 23 Dec 2026. Gives back the number of tickets. */
P.adventure = function(id, perfect){ var st = P.load(), d = today(), a = st.adv = st.adv && typeof st.adv === "object" && !Array.isArray(st.adv) ? st.adv : {}, n; if (!a.won || typeof a.won !== "object") a.won = {}; if (a.day !== d || !a.re || typeof a.re !== "object"){ a.day = d; a.re = {}; } if (st.day !== d){ st.day = d; st.dayEarned = 0; }
  if (!a.won[id]){ a.won[id] = 1; n = 3 + (perfect ? 2 : 0); } else { if ((a.re[id] || 0) >= 5 || st.dayEarned >= P.RULES.dayCap) return 0; a.re[id] = (a.re[id] || 0) + 1; n = 1; }
  st.tickets += n; st.earned += n; st.dayEarned += n; st.log.unshift({k: "adventure", n: n, b: 0, t: Date.now()}); st.log = st.log.slice(0, 8); P.save(); return n; };
P.tickets = function(){ return P.load().tickets; };
/* "1 ticket", "0 tickets", "7 tickets" (P.tk(n, true) types capitals; the toast and strip now type sentence case and let CSS show capitals) */
P.tk = function(n, caps){ var w = n === 1 ? "ticket" : "tickets"; return n + " " + (caps ? w.toUpperCase() : w); };

/* ---------- play tokens (Dec 2026) ----------
   P.tokens()                 {free, earned, total} (free ones back to 3 on a new local day)
   P.useToken(gameId)         charge 1 token for a run that is starting (free ones first); false when there are none
   P.canPlay(gameId)          a run of gameId can start now (it costs nothing, or a token is there)
   P.addTokens(n, why)        earned tokens (+ a toast)
   P.buyTokens()              trade 50 tickets for 3 tokens; false when the tickets are short
   P.lessonDone(lid, uid)     a lesson finished for the first time (+1), and its unit too when uid is given (+3); each id pays once
   P.giveStarter(from, quiet) the starter gift (10 tokens), once ever, with a friendly note (quiet: the page shows it itself)
   P.startChallenge()         Today's Challenge: "free" (the day's free start), "token", or false (no free start, no token) */
P.tok = function(n){ return n + " " + (n === 1 ? "token" : "tokens"); };
function refill(st){ var d = today(); if (st.freeDay !== d){ st.freeDay = d; st.free = TOK.free; } return st; }
function tlog(st, n, why){ st.tlog.unshift({n: n, w: String(why || ""), t: Date.now()}); st.tlog = st.tlog.slice(0, 12); }
P.tokens = function(){ var st = refill(P.load()); return {free: st.free, earned: st.tok, total: st.free + st.tok}; };
P.costs = function(gameId){ return Object.prototype.hasOwnProperty.call(P.FUN, String(gameId)); };
P.canPlay = function(gameId){ return !P.costs(gameId) || P.tokens().total > 0; };
P.useToken = function(gameId){
  var st = refill(P.load());
  if (st.free > 0) st.free--; else if (st.tok > 0) st.tok--; else return false;
  tlog(st, -1, gameId); P.save();
  var t = P.tokens(); say("1 token used. You have " + P.tok(t.total) + " left.");
  return true;
};
P.addTokens = function(n, why, o){
  n = int(n); if (!n) return 0; var st = P.load(); st.tok += n; tlog(st, n, why); P.save();
  if (!(o && o.quiet)) tokToast(n, o && o.label); return n;
};
P.canTrade = function(){ return P.load().tickets >= TOK.tradeTickets; };
P.buyTokens = function(){
  var st = P.load(); if (st.tickets < TOK.tradeTickets) return false;
  st.tickets -= TOK.tradeTickets; st.spent += TOK.tradeTickets; st.tok += TOK.tradeTokens; tlog(st, TOK.tradeTokens, "trade"); P.save();
  say("You traded " + TOK.tradeTickets + " tickets for " + P.tok(TOK.tradeTokens) + ". You have " + P.tok(P.tokens().total) + " now.");
  return true;
};
P.lessonDone = function(lessonId, unitId){
  var st = P.load(), n = 0, parts = [], unit = false; lessonId = String(lessonId || "");
  if (lessonId && !st.paidL[lessonId]){ st.paidL[lessonId] = 1; n += TOK.lesson; parts.push("lesson +" + TOK.lesson); }
  if (unitId && !st.paidU[unitId]){ st.paidU[unitId] = 1; n += TOK.unit; parts.push("unit +" + TOK.unit); unit = true; }
  if (!n){ P.save(); return 0; }
  return P.addTokens(n, unit ? "unit" : "lesson", {label: parts.length > 1 ? parts.join(" · ") : ""});
};
P.giveStarter = function(from, quiet){
  var st = P.load(); if (st.gift) return false;
  st.gift = 1; st.giftFrom = String(from || ""); st.tok += TOK.gift; tlog(st, TOK.gift, "gift"); P.save(); if (!quiet) giftNote(); return true;
};
P.challengeFree = function(){ return P.load().chalDay !== today(); };
P.startChallenge = function(){
  var st = P.load(); if (st.chalDay !== today()){ st.chalDay = today(); P.save(); return "free"; }
  return P.useToken("today") ? "token" : false;
};

/* ---------- spending and wearing ---------- */
P.owns = function(id){ var it = BY[id]; if (it && it.kind === "skin") id = it.dev; return !!P.load().own[id]; };
P.canBuy = function(id){ var it = BY[id]; return !!it && !P.owns(id) && P.load().tickets >= it.price; };
P.buy = function(id){
  var it = BY[id], st = P.load(); if (!it || st.own[id] || st.tickets < it.price) return false;
  st.tickets -= it.price; st.spent += it.price; st.own[id] = 1;
  if (it.kind === "hat" && !st.wear.hat) st.wear.hat = id;
  if (it.kind === "sticker" && st.wear.stickers.length < 3) st.wear.stickers.push(id);
  /* a new color, sparkle or device part is put on at once when the default (or nothing) is on */
  if (it.kind === "color" && st.wear.color === DEF.color) st.wear.color = id;
  if (it.kind === "fx" && !st.wear.fx) st.wear.fx = id;
  if (it.kind === "device" && st.wear[it.slot] === DEF[it.slot]) st.wear[it.slot] = id;
  if (it.slot === "dcolor" && st.wear.skin === DEF.skin) P.SKINS.forEach(function(k){ if (k.dev === id) st.wear.skin = k.id; });   /* its Arcade skin comes with it */
  P.save(); return true;
};
P.wearing = function(){ var w = P.load().wear; return {hat: w.hat, stickers: w.stickers.slice(), color: w.color, fx: w.fx, dcolor: w.dcolor, dstyle: w.dstyle, skin: w.skin}; };
/* is this item worn / used now? */
P.isOn = function(id){
  var it = BY[id], w = P.load().wear; if (!it) return false;
  if (it.kind === "sticker") return w.stickers.indexOf(id) > -1;
  if (it.kind === "device") return w[it.slot] === id;
  return w[it.kind] === id;
};
P.wear = function(id){
  var it = BY[id], st = P.load(); if (!it || !P.owns(id)) return false;
  if (it.kind === "hat") st.wear.hat = id;
  else if (it.kind === "skin") st.wear.skin = id;
  else if (it.kind === "sticker"){ if (st.wear.stickers.indexOf(id) < 0){ if (st.wear.stickers.length >= 3) st.wear.stickers.shift(); st.wear.stickers.push(id); } }
  else if (it.kind === "color" || it.kind === "fx") st.wear[it.kind] = id;
  else if (it.kind === "device") st.wear[it.slot] = id;
  else return false;
  P.save(); return true;
};
/* take off: a hat or sticker comes off, sparkles stop, a color or device part goes back to the free default */
P.unwear = function(id){
  var st = P.load(), it = BY[id]; if (st.wear.hat === id) st.wear.hat = null;
  st.wear.stickers = st.wear.stickers.filter(function(x){ return x !== id; });
  if (st.wear.color === id) st.wear.color = DEF.color;
  if (st.wear.fx === id) st.wear.fx = null;
  if (it && it.kind === "device" && st.wear[it.slot] === id) st.wear[it.slot] = DEF[it.slot];
  P.save(); return true;
};
/* the skin in use, one evening purple in its color, and all of them as CSS colors on the page (--a-<hex>, used by arcade/os.css and osgame.css) */
P.skin = function(){ return BY[P.load().wear.skin] || BY[DEF.skin]; };
P.shade = function(hex, k){ k = k || P.skin(); if (k.h === undefined) return hex; var n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, M = Math.max(r, g, b), m = Math.min(r, g, b), L = (M + m) / 2, S = M === m ? 0 : (M - m) / (1 - Math.abs(2 * L - 1));
  S = Math.min(1, S * k.s); L = L < .6 ? L * k.l : L; var c = (1 - Math.abs(2 * L - 1)) * S, h = k.h / 60, x = c * (1 - Math.abs(h % 2 - 1)), q = h < 1 ? [c, x, 0] : h < 2 ? [x, c, 0] : h < 3 ? [0, c, x] : h < 4 ? [0, x, c] : h < 5 ? [x, 0, c] : [c, 0, x]; return "#" + q.map(function(v){ v = Math.round((v + L - c / 2) * 255); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); };
P.applySkin = function(k){ var R = root.document && document.documentElement, t; if (!R) return; k = k || P.skin(); P.TINT.forEach(function(x){ if (k.h === undefined) R.style.removeProperty("--a-" + x); else R.style.setProperty("--a-" + x, P.shade("#" + x, k)); }); R.setAttribute("data-skin", k.id.slice(5)); t = document.querySelector('meta[name="theme-color"]'); if (t) t.setAttribute("content", P.shade("#120e24", k)); };
if (root.location && /\/arcade\/|\/labs\/(kanji|chick)\.html/.test(location.pathname)) try { P.applySkin(); } catch(e){}
/* the data hook for the games (Coop Corners): the hat the chick wears, or null */
P.hat = function(){ var id = P.load().wear.hat, it = id && BY[id]; return it ? {id: it.id, name: it.name, rows: it.rows, pal: PAL, anchor: {headRow: 4, centerX: 10}} : null; };

/* the chick color (Dec 2026): P.tint(spr) gives the chick sprite (any 20 x 20 ChickPix chick canvas, or a mirrored copy)
   in the worn color: every pixel of the body colors (P.CHICK_BODY) is swapped. The plain sprite when the chick is yellow.
   Cached per sprite and color. P.chickColor() gives the worn body colors {Y, y} and the frames F (always the normal
   brown) for a game's own extra chick pixels. */
var tinted = typeof WeakMap === "function" ? new WeakMap() : null;
function hexRGB(h){ var n = parseInt(String(h).slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
P.chickColor = function(colorId){
  var id = colorId !== undefined ? colorId : P.load().wear.color, it = id && BY[id];
  var sw = it && it.kind === "color" && it.swap ? it.swap : P.CHICK_BODY;
  return {Y: sw.Y, y: sw.y, F: P.FRAMES};
};
P.tint = function(spr, colorId){
  var id = colorId !== undefined ? colorId : P.load().wear.color, it = id && BY[id];
  if (!it || it.kind !== "color" || !it.swap || !spr || !spr.width || !root.document) return spr;
  var m = tinted && tinted.get(spr); if (m && m[id]) return m[id];
  var c = document.createElement("canvas"); c.width = spr.width; c.height = spr.height; var q = c.getContext("2d");
  try {
    q.drawImage(spr, 0, 0);
    var im = q.getImageData(0, 0, c.width, c.height), d = im.data, from = [], to = [];
    for (var k in P.CHICK_BODY){ from.push(hexRGB(P.CHICK_BODY[k])); to.push(hexRGB(it.swap[k])); }
    for (var i = 0; i < d.length; i += 4){ if (d[i + 3] < 128) continue;
      for (var j = 0; j < from.length; j++){ var f = from[j]; if (d[i] === f[0] && d[i + 1] === f[1] && d[i + 2] === f[2]){ d[i] = to[j][0]; d[i + 1] = to[j][1]; d[i + 2] = to[j][2]; break; } } }
    q.putImageData(im, 0, 0);
  } catch(e){ return spr; }
  if (tinted){ if (!m){ m = {}; tinted.set(spr, m); } m[id] = c; }
  return c;
};

/* the games' hook (Dec 2026): a chick sprite (a 20 x 20 ChickPix canvas, or a mirrored copy) wearing the hat, as a new
   20 x 26 canvas with the chick at y = 6 (the head tuft taken off under the hat) and the hat's bottom row on the chick's
   row 4, centered. Draw it 6 chick px higher than the plain sprite (dress.PAD). null when no hat is worn. Cached.
   The chick is in its worn color (P.tint). Hats are at most 8 rows tall, so the tallest reaches y = 3 of the 26. */
var dressed = typeof WeakMap === "function" ? new WeakMap() : null;
P.dress = function(spr, hatId){
  var id = hatId !== undefined ? hatId : P.load().wear.hat, it = id && BY[id];
  if (!it || it.kind !== "hat" || !spr || !spr.width || !root.document) return null;
  if (spr.move && HAT_SIT[spr.move.n]) return dressMove(spr, it);
  spr = P.tint(spr);
  var m = dressed && dressed.get(spr); if (m && m[id]) return m[id];
  var pad = P.dress.PAD, c = document.createElement("canvas"); c.width = spr.width; c.height = spr.height + pad; var q = c.getContext("2d");
  q.drawImage(spr, 0, pad); q.clearRect(0, pad, spr.width, 3);
  var w = 0; it.rows.forEach(function(r){ w = Math.max(w, r.length); });
  P.sprite(q, it.rows, Math.round(spr.width / 2) - Math.floor(w / 2), pad + 5 - it.rows.length);
  if (dressed){ if (!m){ m = {}; dressed.set(spr, m); } m[id] = c; }
  return c;
};
P.dress.PAD = 6;
/* the same for a picture of a move (ChickPix.pose): the hat from that side, on the head where it is now, leaning when she pecks. Same size: 20 x 26 */
function dressMove(spr, it){
  var mv = spr.move, id = it.id, base = P.tint(spr), m = dressed && dressed.get(base); if (m && m[id]) return m[id];
  var pad = P.dress.PAD, side = /^(side|peck)/.test(mv.n), at = HAT_SIT[mv.n][mv.i], rows = side ? HAT_SIDE[id] || it.rows : /^back/.test(mv.n) ? HAT_BACK[id] || it.rows : it.rows, w = 0, X, Y;
  if (id === "h-prop" && mv.i % 2) rows = HAT_SPIN.concat(rows.slice(3));
  var c = document.createElement("canvas"); c.width = 20; c.height = 20 + pad; var q = c.getContext("2d");
  if (mv.left){ q.translate(20, 0); q.scale(-1, 1); }
  q.save(); if (mv.left){ q.translate(20, 0); q.scale(-1, 1); } q.drawImage(base, 0, pad); q.restore();
  if (mv.n === "peck" && mv.i) q.clearRect(8, 0, 12, pad + at[2]); else q.clearRect(0, 0, 20, pad + at[2]);
  rows.forEach(function(r){ w = Math.max(w, r.length); }); X = at[0] - Math.floor(w / 2); Y = pad + at[1] + 1 - rows.length;
  if (!at[3]) P.sprite(q, rows, X, Y);
  else rows.forEach(function(r, j){ for (var i = 0; i < r.length; i++) if (PAL[r[i]]){ q.fillStyle = PAL[r[i]]; q.fillRect(X + i, Y + j + (i >= w * .66 ? 1 : i < w * .33 ? -1 : 0), 1, 1); } });
  if (dressed){ if (!m){ m = {}; dressed.set(base, m); } m[id] = c; }
  return c;
}
/* draw a chick sprite at (x, y), s px wide and tall (the plain 20 x 20 size), in its color, with the worn hat if there is one */
P.drawWorn = function(g, spr, x, y, s){
  s = s || spr.width; var d = P.dress(spr), k = s / spr.width;
  if (d) g.drawImage(d, x, y - P.dress.PAD * k, s, d.height * k); else g.drawImage(P.tint(spr), x, y, s, s);
};

/* ---------- peck sparkles (Dec 2026) ----------
   One call where the chick pecks, eats or gets an answer right:  ICAPrizes.sparkle(ctx, x, y, {n, s})
   and one at the end of the game's drawing, in the same transform:  ICAPrizes.sparkles(ctx)
   n: how many (default 8), s: canvas units a sparkle pixel (default 1; Coop Corners draws its chick at half size: .5).
   Nothing happens when no sparkles are in use. Each burst lasts about 420 ms; at most 40 shapes are alive at once (the
   oldest bursts go first). Reduced motion: one small shape, still, for 160 ms. The shapes are tiny cached canvases with
   a dark outline, so they read on light and dark game screens. */
var RM = false; try { RM = !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch(e){}
P.RM = RM;
var bursts = [], FXMAX = 40, shapeC = {};
function shapeCanvas(rows, plain){
  var key = rows.join("/") + (plain ? "p" : ""); if (shapeC[key]) return shapeC[key];
  var w = 0; rows.forEach(function(r){ w = Math.max(w, r.length); });
  var o = plain ? 0 : 1, c = document.createElement("canvas"); c.width = w + 2 * o; c.height = rows.length + 2 * o; var q = c.getContext("2d");
  if (!plain){ q.fillStyle = PAL.K;
    rows.forEach(function(r, j){ for (var i = 0; i < r.length; i++) if (PAL[r[i]]){ q.fillRect(i, j, 3, 3); } }); }
  P.sprite(q, rows, o, o);
  return (shapeC[key] = c);
}
function rnd(seed){ return function(){ seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }; }
/* where the n shapes of a burst are t seconds in (the same every time for one seed, so the shop can loop a preview) */
function burstAt(b, t, draw){
  var it = BY[b.fx], r = rnd(b.seed), life = .42, s = b.s, rm = RM && !b.full, n = rm ? 1 : b.n;
  for (var i = 0; i < n; i++){
    var a = r() * Math.PI * 2, sp = 26 + r() * 30, L = life + r() * .1, sh = it.shapes[Math.floor(r() * it.shapes.length)], ph = r() * 6.28;
    if (rm){ if (t > .16) return; draw(shapeCanvas(sh, it.plain), b.x, b.y - 6 * s, s, 1); return; }
    if (t > L) continue;
    var x, y, u = t;
    if (it.move === "float"){ x = (Math.cos(a) * 14 + Math.sin(u * 14 + ph) * 3) * u * 2.2; y = -(22 + sp * .8) * u - 4; }
    else if (it.move === "fall"){ var vx = Math.cos(a) * sp * 1.1, vy = -40 - r() * 40; x = vx * u; y = vy * u + 190 * u * u; }
    else { var e = 1 - Math.pow(1 - Math.min(1, u / L), 2); x = Math.cos(a) * sp * .45 * e; y = Math.sin(a) * sp * .45 * e - 2; }
    var al = u > L * .65 ? Math.max(0, 1 - (u - L * .65) / (L * .35)) : 1;
    draw(shapeCanvas(sh, it.plain), b.x + x * s, b.y + y * s, s, al);
  }
}
function drawShape(g){ return function(c, x, y, s, al){ g.globalAlpha = al; g.drawImage(c, Math.round(x - c.width * s / 2), Math.round(y - c.height * s / 2), c.width * s, c.height * s); }; }
function now(){ return root.performance && performance.now ? performance.now() : Date.now(); }
P.sparkle = function(g, x, y, o){
  o = o || {}; var id = o.fx !== undefined ? o.fx : P.load().wear.fx, it = id && BY[id];
  if (!g || !it || it.kind !== "fx" || !root.document || !isFinite(x) || !isFinite(y)) return false;
  var n = Math.max(1, Math.min(12, o.n || 8));
  bursts.push({g: g, x: x, y: y, s: o.s || 1, n: n, fx: id, seed: (Math.random() * 1e9) | 1, t0: now()});
  var total = 0; for (var i = bursts.length - 1; i >= 0; i--){ total += RM ? 1 : bursts[i].n; if (total > FXMAX){ bursts.splice(0, i + 1); break; } }
  return true;
};
P.sparkles = function(g){
  if (!bursts.length || !g) return;
  var t = now(), a = g.globalAlpha, sm = g.imageSmoothingEnabled, dr = drawShape(g);
  g.imageSmoothingEnabled = false;
  for (var i = bursts.length - 1; i >= 0; i--){ var b = bursts[i], u = (t - b.t0) / 1000;
    if (u > (RM ? .16 : .54)){ bursts.splice(i, 1); continue; }
    if (b.g === g) burstAt(b, u, dr); }
  g.globalAlpha = a; g.imageSmoothingEnabled = sm;
};
/* the shop's preview: one burst of sparkles fx at (x, y), t seconds in (a still frame with reduced motion) */
P.drawSparkleAt = function(g, x, y, fx, t, s){ if (!BY[fx] || BY[fx].kind !== "fx") return; var a = g.globalAlpha; burstAt({fx: fx, x: x, y: y, s: s || 1, n: 9, seed: 7, full: true}, t, drawShape(g)); g.globalAlpha = a; };

/* ---------- the study-desk device on the home page (index.html) ----------
   P.paintDevice(el, colorId, styleId): el is the <span class="console"> (shared/device.css draws every style); this sets
   data-dstyle and the color variables. Without ids, the worn ones. The home page calls it in a try, so the device keeps
   its plain lilac look when this script is missing. */
P.paintDevice = function(el, colorId, styleId){
  if (!el || !el.style) return;
  var w = P.load().wear, c = BY[colorId || w.dcolor] || BY[DEF.dcolor], s = BY[styleId || w.dstyle] || BY[DEF.dstyle];
  if (c.slot !== "dcolor") c = BY[DEF.dcolor]; if (s.slot !== "dstyle") s = BY[DEF.dstyle];
  el.setAttribute("data-dstyle", s.style);
  el.setAttribute("data-dcolor", c.id.slice(2));
  el.style.setProperty("--dv", c.dv); el.style.setProperty("--ds", c.ds); el.style.setProperty("--dk", c.dk); el.style.setProperty("--dp", c.dp);
  /* a pattern over the body, buttons in other colors, a light rim for dark bodies */
  [["--grain", c.pat], ["--rim", c.rim], ["--btnA", c.a && c.a[0]], ["--btnA2", c.a && c.a[1]], ["--btnB", c.b && c.b[0]], ["--btnB2", c.b && c.b[1]]].forEach(function(v){ if (v[1]) el.style.setProperty(v[0], v[1]); else el.style.removeProperty(v[0]); });
};

/* ---------- drawing (canvas; nothing here runs unless a page asks) ---------- */
function CHICK(){ return root.ChickPix && root.ChickPix.CHICK; }
P.sprite = function(g, rows, x, y, s, pal){
  s = s || 1; pal = pal || PAL;
  for (var j = 0; j < rows.length; j++) for (var i = 0; i < rows[j].length; i++){ var c = pal[rows[j][i]] || PAL[rows[j][i]]; if (c){ g.fillStyle = c; g.fillRect(x + i*s, y + j*s, s, s); } }
};
/* the chick (20 x 20) with its hat, in a 22 x 26 box: 5 rows of headroom for a hat (o.hat, o.color: another hat or color) */
P.drawChick = function(cv, o){
  o = o || {}; var g = cv && cv.getContext && cv.getContext("2d"); if (!g) return;
  var hatId = o.hat !== undefined ? o.hat : P.load().wear.hat, hat = hatId && BY[hatId], ch = CHICK();
  var s = Math.max(1, Math.floor(Math.min(cv.width / 22, cv.height / 26))), ox = Math.floor((cv.width - 20*s) / 2), oy = cv.height - 20*s - s;
  g.clearRect(0, 0, cv.width, cv.height);
  if (ch){ var rows = hat ? ch.map(function(r, j){ return j < 3 ? r.replace(/./g, ".") : r; }) : ch; P.sprite(g, rows, ox, oy, s, P.chickColor(o.color)); }
  if (hat){ var w = 0; hat.rows.forEach(function(r){ w = Math.max(w, r.length); }); var h = hat.rows.length; P.sprite(g, hat.rows, ox + (10 - Math.floor(w/2))*s, oy + (5 - h)*s, s); }
  return {s: s, x: ox, y: oy};
};
P.drawItem = function(cv, id){
  var g = cv && cv.getContext && cv.getContext("2d"), it = BY[id]; if (!g || !it || !it.rows) return;
  var w = 0; it.rows.forEach(function(r){ w = Math.max(w, r.length); });
  var s = Math.max(1, Math.floor(Math.min(cv.width / (w + 2), cv.height / (it.rows.length + 2))));
  g.clearRect(0, 0, cv.width, cv.height);
  P.sprite(g, it.rows, Math.floor((cv.width - w*s) / 2), Math.floor((cv.height - it.rows.length*s) / 2), s);
};

/* ---------- the ticket toast in the games (a small pill at the top; no sound) ---------- */
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); }
P.TICKET_SVG = '<svg class="pz-tk" viewBox="0 0 12 8" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><path d="M0 0h12v3h-1v2h1v3H0V5h1V3H0z" fill="#ffd65c"/><path d="M0 0h12v1H0zM0 7h12v1H0zM0 0h1v3H0zM11 0h1v3h-1zM0 5h1v3H0zM11 5h1v3h-1zM4 2h1v1H4zM4 5h1v1H4z" fill="#3b2419"/></svg>';
function pill(){
  var el = document.getElementById("pz-toast");
  if (!el){ el = document.createElement("div"); el.id = "pz-toast"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite");
    el.style.cssText = "position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9999;pointer-events:none;display:flex;align-items:center;gap:8px;padding:7px 12px;background:#2b1a12;color:#ffd65c;border:3px solid #ffd65c;box-shadow:0 3px 0 #3b2419;font:700 13px/1.2 Silkscreen,'JetBrains Mono',monospace;letter-spacing:.04em;white-space:nowrap;transition:opacity .3s";
    document.body.appendChild(el); }
  return el;
}
function toast(r){
  if (!r || !root.document || !document.body || P.quiet) return;
  try {
    var el = pill();
    /* on screen: "+12 TICKETS (DAILY +5 · BEST +2)", typed in sentence case and shown in capitals by CSS; a screen reader
       hears the sentence in the hidden span instead */
    var extra = [], said = [], score = r.n - r.daily - r.best - (r.mugi || 0);
    if (r.daily) extra.push('<span style="color:#7cc4c2">daily +' + r.daily + '</span>');
    if (r.best) extra.push('<span style="color:#a3c79a">best +' + r.best + '</span>');
    if (r.mugi) extra.push('<span style="color:#f6968c">beat Mugi +' + r.mugi + '</span>');
    if (r.daily || r.best || r.mugi){ said.push(score + " for your score"); if (r.daily) said.push("a daily bonus of " + r.daily); if (r.best) said.push(r.best + " for a new best"); if (r.mugi) said.push(r.mugi + " for beating Mugi"); }
    var sr = "You won " + P.tk(r.n) + (said.length ? ": " + (said.length > 1 ? said.slice(0, -1).join(", ") + " and " + said[said.length - 1] : said[0]) : "") + ".";
    el.innerHTML = '<span aria-hidden="true" style="display:flex;align-items:center;gap:8px;text-transform:uppercase">' + P.TICKET_SVG.replace('class="pz-tk"', 'width="24" height="16"') + '<span>+' + P.tk(r.n) + '</span>' + (extra.length ? '<span>(' + extra.join(' · ') + ')</span>' : '') + '</span>' +
      '<span style="position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap">' + esc(sr) + '</span>';
    el.style.opacity = "1"; clearTimeout(toast.t); toast.t = setTimeout(function(){ el.style.opacity = "0"; }, 2600);
  } catch(e){}
}

/* ---------- tokens on screen (Dec 2026): the token icon, the token toast, the starter gift note, the title line, the
   out-of-tokens screen and the hub line. One small stylesheet for all of them is added to the page the first time. ---------- */
var COIN = ["...KKKK...", ".KKYYYYKK.", ".KYWWYYyK.", "KYWYMMMYyK", "KYYMYYYMyK", "KYYMYYYMyK", "KYYYMMMyyK", ".KYYYYyyK.", ".KKyyyyKK.", "...KKKK..."];
P.COIN = COIN;   /* the token as pixels, for P.sprite */
P.TOKEN_SVG = (function(){
  var by = {}; COIN.forEach(function(r, j){ for (var i = 0; i < r.length; i++){ var c = r[i]; if (c === ".") continue; (by[c] = by[c] || []).push("M" + i + " " + j + "h1v1h-1z"); } });
  return '<svg class="tk-coin" viewBox="0 0 10 10" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' + Object.keys(by).map(function(c){ return '<path d="' + by[c].join("") + '" fill="' + PAL[c] + '"/>'; }).join("") + '</svg>';
})();
var TKCSS = '.tk-coin{width:1.15em;height:1.15em;flex:none;vertical-align:-.2em;image-rendering:pixelated}' +
  '.tk-line{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:0;padding:7px 10px;background:#2b1a12;color:#ffd65c;border:2px solid #ffd65c;border-radius:6px;box-shadow:0 3px 0 rgba(0,0,0,.3);font:700 12.5px/1.3 Silkscreen,"JetBrains Mono",monospace;letter-spacing:.05em;text-transform:uppercase;text-align:center}' +
  '.tk-line .tk-coin{width:20px;height:20px}.tk-line .tk-sub{flex-basis:100%;font:400 13px/1.3 "Atkinson Hyperlegible",system-ui,sans-serif;letter-spacing:0;text-transform:none;color:#f6ead2}' +
  '.tk-line.zero{border-color:#f6968c;color:#f6c8c0}' +
  '.tk-out{display:grid;gap:12px;justify-items:center;text-align:center;padding:18px 16px 20px;background:#2b1a12;color:#f6ead2;border:3px solid #ffd65c;border-radius:10px;box-shadow:0 0 0 3px #3b2419,0 8px 0 rgba(0,0,0,.35);font-family:"Atkinson Hyperlegible",system-ui,sans-serif;max-width:520px;margin:8px auto;box-sizing:border-box}' +
  '.tk-out .tk-big{width:56px;height:56px}' +
  '.tk-out h2{margin:0;font:700 22px/1.15 Silkscreen,"JetBrains Mono",monospace;letter-spacing:.06em;color:#ffd65c;text-transform:uppercase}' +
  '.tk-out .tk-lead{margin:0;font:400 22px/1.15 VT323,"JetBrains Mono",monospace;color:#fffcf0}' +
  '.tk-out ul{list-style:none;margin:0;padding:0;display:grid;gap:8px;text-align:left;width:100%}' +
  '.tk-out li{display:grid;grid-template-columns:26px minmax(0,1fr);gap:8px;align-items:start;padding:8px 10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,214,92,.35);border-radius:6px;line-height:1.35;font-size:15px}' +
  '.tk-out li>span:first-child{font:700 14px/1.35 Silkscreen,monospace;color:#ffd65c;text-align:center}' +
  '.tk-out li b{color:#ffd65c}' +
  '.tk-out .tk-btns{display:grid;gap:8px;width:100%}' +
  '.tk-out .tk-btns h3{margin:6px 0 0;font:700 12px/1.3 Silkscreen,monospace;letter-spacing:.08em;color:#a3c79a;text-transform:uppercase}' +
  '.tk-out .btn{min-height:44px;justify-content:center;width:100%;box-sizing:border-box}' +
  '.tk-out .tk-buy{background:#ffd65c;color:#2b1a12;border:2px solid #ffd65c;font-weight:700}' +
  '.tk-out .tk-buy .pz-tk{width:24px;height:16px;vertical-align:-3px}' +
  '#tk-gift{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:10000;pointer-events:none;display:flex;align-items:center;gap:12px;width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;padding:12px 16px;background:#2b1a12;color:#fffcf0;border:3px solid #ffd65c;border-radius:10px;box-shadow:0 0 0 3px #3b2419,0 6px 0 rgba(0,0,0,.35);font:400 15px/1.35 "Atkinson Hyperlegible",system-ui,sans-serif;transition:opacity .4s}' +
  '#tk-gift .tk-coin{width:40px;height:40px}#tk-gift b{display:block;font:700 14px/1.3 Silkscreen,monospace;letter-spacing:.05em;color:#ffd65c;text-transform:uppercase}' +
  '.tk-hub{display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:8px 12px;background:#2b1a12;color:#f6ead2;border:2px solid #ffd65c;border-radius:8px;box-shadow:0 3px 0 rgba(0,0,0,.25);font:400 14px/1.35 "Atkinson Hyperlegible",system-ui,sans-serif}' +
  '.tk-hub .tk-coin{width:30px;height:30px}.tk-hub .tk-n{font:700 15px/1.2 Silkscreen,monospace;letter-spacing:.04em;color:#ffd65c;text-transform:uppercase;white-space:nowrap}.tk-hub .tk-n b{font-size:20px}' +
  '.tk-hub .tk-x{min-width:0}' +
  '.tk-sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}' +
  '@media (prefers-reduced-motion:reduce){#tk-gift{transition:none}}';
function css(){
  if (!root.document || document.getElementById("tk-css")) return;
  try { var st = document.createElement("style"); st.id = "tk-css"; st.textContent = TKCSS; (document.head || document.documentElement).appendChild(st); } catch(e){}
}
P.css = css;
/* a polite message for screen readers when tokens change (the toast speaks for itself) */
function say(t){
  if (!root.document || !document.body || P.quiet) return;
  try { var el = document.getElementById("tk-live");
    if (!el){ el = document.createElement("p"); el.id = "tk-live"; el.className = "tk-sr"; el.setAttribute("aria-live", "polite"); el.setAttribute("role", "status");
      el.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap"; document.body.appendChild(el); }
    el.textContent = ""; setTimeout(function(){ el.textContent = t; }, 60); } catch(e){}
}
P.say = say;
/* "+1 token", "+3 tokens": the ticket toast's pill with the token icon */
function tokToast(n, label){
  if (!root.document || !document.body || P.quiet) return;
  try {
    var el = pill();
    el.innerHTML = '<span aria-hidden="true" style="display:flex;align-items:center;gap:8px;text-transform:uppercase">' + P.TOKEN_SVG.replace('class="tk-coin"', 'width="20" height="20"') + '<span>+' + P.tok(n) + '</span>' + (label ? '<span style="color:#7cc4c2">(' + esc(label) + ')</span>' : '') + '</span>' +
      '<span style="position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap">You earned ' + P.tok(n) + ' for the arcade. You have ' + P.tok(P.tokens().total) + ' now.</span>';
    el.style.opacity = "1"; clearTimeout(toast.t); toast.t = setTimeout(function(){ el.style.opacity = "0"; }, 3200);
  } catch(e){}
}
/* the starter gift: a small card at the bottom for a few seconds (taps go through it; screen readers hear it once) */
function giftNote(){
  if (!root.document || !document.body || P.quiet) return;
  try { css();
    var el = document.getElementById("tk-gift"); if (!el){ el = document.createElement("div"); el.id = "tk-gift"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite"); document.body.appendChild(el); }
    el.innerHTML = P.TOKEN_SVG + '<span><b>A gift from Mugi: ' + P.tok(TOK.gift) + '!</b>Use tokens to play the Just for fun games in the Arcade. You also get ' + TOK.free + ' free tokens every day.</span>';
    el.style.opacity = "1"; clearTimeout(giftNote.t); giftNote.t = setTimeout(function(){ el.style.opacity = "0"; setTimeout(function(){ if (el.parentNode && el.style.opacity === "0") el.parentNode.removeChild(el); }, 500); }, 7000);
  } catch(e){}
}
P.giftNote = giftNote;
/* the line on a Just for fun title screen: "1 TOKEN TO PLAY · YOU HAVE 4" */
P.tokenLine = function(){
  css(); var t = P.tokens();
  return '<p class="tk-line' + (t.total ? '' : ' zero') + '" data-tk-line aria-live="polite">' + lineInner(t) + '</p>';
};
function lineInner(t){
  return P.TOKEN_SVG + '<span aria-hidden="true">1 token to play · you have ' + t.total + '</span>' +
    '<span class="tk-sub" aria-hidden="true">' + (t.free ? t.free + ' free today' + (t.earned ? ' + ' + t.earned + ' earned' : '') : t.earned ? t.earned + ' earned' : 'Out of tokens. ' + TOK.free + ' free tokens refill tomorrow.') + '</span>' +
    '<span class="tk-sr">One token to play. You have ' + P.tok(t.total) + (t.free ? ', ' + t.free + ' of them free today' : '') + '.</span>';
}
/* the out-of-tokens screen, in the retro style. o.game: the game's name (o.lead: a whole first line instead); o.learn: [{id or href, label}] (the free
   learning modes, as buttons with an id or links); o.base: the path to the site root ("../" from the Arcade) */
P.outHTML = function(o){
  o = o || {}; css(); var base = o.base || "../", st = P.load(), can = st.tickets >= TOK.tradeTickets;
  var learn = (o.learn || []).map(function(x){ return x.href ? '<a class="btn" href="' + esc(x.href) + '">' + esc(x.label) + '</a>' : '<button type="button" class="btn" id="' + esc(x.id) + '">' + esc(x.label) + '</button>'; }).join("");
  return '<section class="tk-out" aria-labelledby="tk-out-h" data-tk-out>' + P.TOKEN_SVG.replace('class="tk-coin"', 'class="tk-coin tk-big"') +
    '<h2 id="tk-out-h" tabindex="-1">Out of tokens</h2>' +
    '<p class="tk-lead">' + esc(o.lead || (o.game || "Just for fun") + " costs 1 token a game.") + '</p>' +
    '<ul>' +
      '<li><span aria-hidden="true">' + TOK.free + '</span><span><b>' + TOK.free + ' free tokens</b> refill tomorrow.</span></li>' +
      '<li><span aria-hidden="true">+' + TOK.lesson + '</span><span><b>Finish a lesson to earn a token.</b> Finish a whole unit for ' + TOK.unit + ' more.</span></li>' +
      '<li><span aria-hidden="true">' + TOK.tradeTickets + '</span><span><b>Trade ' + TOK.tradeTickets + ' tickets for ' + TOK.tradeTokens + ' tokens.</b> You have ' + P.tk(st.tickets) + '.' + (can ? '' : ' Win tickets in any game, the learning ones too.') + '</span></li>' +
    '</ul>' +
    '<div class="tk-btns">' + (can ? '<button type="button" class="btn tk-buy" data-tk-buy>Trade ' + TOK.tradeTickets + ' tickets for ' + TOK.tradeTokens + ' tokens</button>' : '') +
      '<h3>Always free</h3>' + learn + '<a class="btn" href="' + esc(base) + 'quests/index.html">Go to your lessons</a>' +
      '<a class="btn" href="' + esc(base) + 'arcade/index.html">Back to the Arcade</a></div></section>';
};
/* every token count on the page: [data-tk-n] gets the number, [data-tk-line] the title line */
P.paintTokens = function(){
  if (!root.document) return; var t = P.tokens();
  Array.prototype.forEach.call(document.querySelectorAll("[data-tk-n]"), function(el){ el.textContent = String(t.total); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-tk-w]"), function(el){ el.textContent = t.total === 1 ? "token" : "tokens"; });
  Array.prototype.forEach.call(document.querySelectorAll("[data-tk-line]"), function(el){ el.classList.toggle("zero", !t.total); el.innerHTML = lineInner(t); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-tk-free]"), function(el){ el.textContent = String(t.free); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-tk-earned]"), function(el){ el.textContent = String(t.earned); });
};

/* ---------- the strip on the Arcade home: <a class="pz-hub" href="prizes.html"> ... </a> is filled here ---------- */
P.paintHub = function(){
  if (!root.document) return;
  var els = document.querySelectorAll(".pz-hub:not(.md-hub)"); if (!els.length) return;
  var st = P.load();
  Array.prototype.forEach.call(els, function(a){
    var t = a.querySelector("[data-pz-tickets]"); if (t) t.textContent = String(st.tickets);
    var cv = a.querySelector("canvas.pz-chick"); if (cv) P.drawChick(cv);
    var box = a.querySelector("[data-pz-stickers]");
    if (box){ var key = st.wear.stickers.join(","); if (box.getAttribute("data-k") !== key){ box.setAttribute("data-k", key); box.innerHTML = "";
      st.wear.stickers.forEach(function(id){ var c = document.createElement("canvas"); c.width = 22; c.height = 22; c.title = BY[id].name; P.drawItem(c, id); box.appendChild(c); }); } }
    var lb = a.querySelector(".pz-ht small"); if (lb) lb.textContent = st.tickets === 1 ? "ticket" : "tickets";
    /* a new player with no tickets yet learns how to get some */
    var hint = a.querySelector("[data-pz-hint]"); if (hint) hint.hidden = st.tickets > 0;
    var ns = st.wear.stickers.length;
    a.setAttribute("aria-label", "Prize counter: " + P.tk(st.tickets) + (ns ? ", wearing " + ns + " sticker" + (ns === 1 ? "" : "s") : "") + (st.tickets ? "" : ". Play any game to win tickets."));
  });
};
if (root.document){
  var hubPaint = function(){ try { P.paintHub(); } catch(e){} try { P.paintTokens(); } catch(e){} };
  var watch = function(){
    /* the starter gift on the first Arcade visit, for anyone who skipped the intro (or had it before tokens came) */
    try { if (/\/arcade\//.test(root.location.pathname) && !P.load().gift) setTimeout(function(){ try { P.giveStarter("arcade"); } catch(e){} }, 400); } catch(e){}
    hubPaint(); P.on(hubPaint);
    try { new MutationObserver(function(ms){ for (var i = 0; i < ms.length; i++){ for (var j = 0; j < ms[i].addedNodes.length; j++){ var n = ms[i].addedNodes[j];
      if (n.nodeType === 1 && (n.classList.contains("pz-hub") || (n.querySelector && n.querySelector(".pz-hub, [data-tk-n]")))){ hubPaint(); return; } } } }).observe(document.body, {childList: true, subtree: true}); } catch(e){}
    root.addEventListener("pageshow", function(){ mem = null; hubPaint(); });
    root.addEventListener("storage", function(e){ if (e.key === KEY){ mem = null; hubPaint(); } });
  };
  if (document.body) watch(); else document.addEventListener("DOMContentLoaded", watch);
}
P.esc = esc;
root.ICAPrizes = P;
})(typeof window !== "undefined" ? window : this);
