/* Beat Challenge's word sets, and the maker for your own (moved here from arcade/index.html, 25 Dec 2026).
   Own sets are kept in the learner's store (arcade.jp.beatCustom), so they come along with Drive sync: {id: "c-…", name, icon, words: [[picture, Japanese, English], …]}; a picture is an emoji or a photo made small (80 px). */
(function(root){
"use strict";
function esc(s){ return ICA.esc(s); }
function $$(q, el){ return [].slice.call((el || document).querySelectorAll(q)); }
function jp(){ return root.JPGames.store(ICA.load()); }
var BSETS = {
  num:["🔢 Numbers", [["1️⃣","いち","one"],["2️⃣","に","two"],["3️⃣","さん","three"],["4️⃣","よん","four"],["5️⃣","ご","five"],["6️⃣","ろく","six"],["7️⃣","なな","seven"],["8️⃣","はち","eight"],["9️⃣","きゅう","nine"],["🔟","じゅう","ten"]]],
  col:["🌈 Colors", [["🔴","あか","red"],["🔵","あお","blue"],["🟡","きいろ","yellow"],["🟢","みどり","green"],["⚪","しろ","white"],["⚫","くろ","black"],["🟤","ちゃいろ","brown"],["🟣","むらさき","purple"],["🟠","オレンジ","orange"],["🌸","ピンク","pink"]]],
  ani:["🐾 Animals", [["🐱","ねこ","cat"],["🐶","いぬ","dog"],["🐦","とり","bird"],["🐟","さかな","fish"],["🐰","うさぎ","rabbit"],["🐻","くま","bear"],["🐴","うま","horse"],["🐷","ぶた","pig"],["🐵","さる","monkey"],["🐘","ぞう","elephant"]]],
  food:["🍙 Food", [["🍣","すし","sushi"],["🍜","ラーメン","ramen"],["🍞","パン","bread"],["🍚","ごはん","rice"],["🍎","りんご","apple"],["🍊","みかん","mandarin"],["🥚","たまご","egg"],["🍰","ケーキ","cake"],["🍵","おちゃ","tea"],["💧","みず","water"]]],
  wx:["⛅ Weather", [["☀️","はれ","sunny"],["🌧️","あめ","rain"],["☁️","くもり","cloudy"],["❄️","ゆき","snow"],["💨","かぜ","wind"],["🥵","あつい","hot"],["🥶","さむい","cold"],["⛈️","かみなり","thunder"]]],
  body:["✋ Body", [["👁️","め","eye"],["👂","みみ","ear"],["👃","はな","nose"],["👄","くち","mouth"],["✋","て","hand"],["🦶","あし","foot"],["🦷","は","tooth"],["💪","うで","arm"]]],
  town:["🏙️ Around town", [["🏠","いえ","house"],["🏫","がっこう","school"],["🚉","えき","station"],["🏥","びょういん","hospital"],["🏦","ぎんこう","bank"],["🏪","コンビニ","konbini"],["🏞️","こうえん","park"],["🚌","バス","bus"],["🚃","でんしゃ","train"],["📚","としょかん","library"]]]
};
/* the English game's sets (26 Dec 2026): everyday words, A1 to A2, with things people know everywhere; the Japanese is small print when it is switched on */
var ESETS = {
  num: BSETS.num, col: BSETS.col, ani: BSETS.ani,
  food:["🍕 Food and drinks", [["🍎","りんご","apple"],["🍌","バナナ","banana"],["🍞","パン","bread"],["🧀","チーズ","cheese"],["🥚","たまご","egg"],["🍕","ピザ","pizza"],["🍗","とり肉","chicken"],["🥗","サラダ","salad"],["☕","コーヒー","coffee"],["🥛","牛乳","milk"]]],
  wx:["⛅ Weather", [["☀️","はれ","sunny"],["🌧️","雨","rainy"],["☁️","くもり","cloudy"],["❄️","雪","snowy"],["💨","風が強い","windy"],["⛈️","あらし","stormy"],["🥵","暑い","hot"],["🥶","寒い","cold"]]],
  body:BSETS.body,
  town:["🏙️ Around town", [["🏠","家","house"],["🏫","学校","school"],["🚉","駅","station"],["🏥","病院","hospital"],["🏦","銀行","bank"],["🏪","店","store"],["🏞️","公園","park"],["✈️","空港","airport"],["📚","図書館","library"],["🏨","ホテル","hotel"]]],
  home:["🛋️ At home", [["🛏️","ベッド","bed"],["🪑","いす","chair"],["🚪","ドア","door"],["🪟","窓","window"],["🔑","かぎ","key"],["☂️","かさ","umbrella"],["📱","スマホ","phone"],["💻","パソコン","laptop"],["⏰","時計","clock"],["🛁","おふろ","bath"]]],
  job:["🧑‍🍳 Jobs", [["🧑‍🏫","先生","teacher"],["🧑‍⚕️","医者","doctor"],["🧑‍🍳","料理人","cook"],["🧑‍🌾","農家","farmer"],["🧑‍🎨","画家","artist"],["🧑‍✈️","パイロット","pilot"],["🧑‍🚒","消防士","firefighter"],["🧑‍🔧","整備士","mechanic"],["🧑‍🔬","科学者","scientist"],["🧑‍💼","会社員","manager"]]],
  verb:["🏃 Actions", [["🏃","走る","run"],["🏊","泳ぐ","swim"],["💃","踊る","dance"],["🎤","歌う","sing"],["😴","寝る","sleep"],["🍽️","食べる","eat"],["📖","読む","read"],["✍️","書く","write"],["🚶","歩く","walk"],["🛒","買い物をする","shop"]]],
  feel:["😊 Feelings", [["😊","うれしい","happy"],["😢","悲しい","sad"],["😡","怒っている","angry"],["😴","眠い","sleepy"],["😨","こわい","scared"],["😲","おどろいた","surprised"],["🤒","具合が悪い","sick"],["🥱","たいくつな","bored"]]]
};
function eKeys(){ return Object.keys(ESETS); }
function enSet(k){ if (ESETS[k]) return ESETS[k]; var c = mine(k); return c ? [(c.icon || "⭐") + " " + c.name, c.words.map(function(w){ return [w[0], w[1], w[2] || w[1]]; })] : ESETS.num; }
function enList(){ return eKeys().map(function(k){ return [k, ESETS[k][0]]; }).concat(beatCustom().map(function(x){ return [x.id, (x.icon || "⭐") + " " + x.name]; })); }
function lvKey(){ return root.LangGames && root.LangGames.en ? "beaten" : "beat"; }
var BEAT_MAXSETS = 12, BEAT_MAXWORDS = 30;
function beatCustom(){ var j = jp(); if (!Array.isArray(j.beatCustom)) j.beatCustom = []; return j.beatCustom; }
function beatSet(k){ if (BSETS[k]) return BSETS[k]; var c = beatCustom().filter(function(x){ return x.id === k; })[0]; return c ? [(c.icon || "⭐") + " " + c.name, c.words] : BSETS.num; }
function beatLevels(){ return Object.keys(BSETS).map(function(k){ return [k, BSETS[k][0]]; }).concat(beatCustom().map(function(x){ return [x.id, (x.icon || "⭐") + " " + x.name]; })); }
function beatPic(p){ p = String(p || ""); return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(p) ? '<img src="' + p + '" alt="">' : esc(p); }
function beatShrink(file, cb){
  var fr = new FileReader();
  fr.onload = function(){ var im = new Image(); im.onload = function(){
      var m = 80, w = im.width, h = im.height, k = Math.min(1, m / Math.max(w, h)), cv = document.createElement("canvas");
      cv.width = Math.max(1, Math.round(w*k)); cv.height = Math.max(1, Math.round(h*k)); cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
      var u = cv.toDataURL("image/webp", .82); if (!/^data:image\/webp/.test(u)) u = cv.toDataURL("image/jpeg", .85); cb(u); };
    im.onerror = function(){ cb(null); }; im.src = fr.result; };
  fr.onerror = function(){ cb(null); }; fr.readAsDataURL(file);
}
function beatBuilder(edit, done){
  var back = document.activeElement, ov = document.createElement("div");
  ov.className = "bbuild"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "bbh");
  ov.innerHTML = '<div class="bb-in"><h2 id="bbh">' + (edit ? "EDIT YOUR SET" : "MAKE A WORD SET") + '</h2>' +
    '<p class="bb-note">Your sets are saved with your progress on this device, and in Drive if you sync.</p>' +
    '<label class="bb-f">Set name<input id="bbname" maxlength="24" autocomplete="off"></label>' +
    '<label class="bb-f">Icon (one emoji, if you like)<input id="bbicon" maxlength="4" autocomplete="off" placeholder="⭐"></label>' +
    '<p class="bb-l">Words: a picture (an emoji or a photo), the Japanese and the English</p><div id="bbrows"></div>' +
    '<button type="button" class="btn" id="bbadd">＋ Add a word</button><p class="bb-err" id="bberr" role="alert"></p>' +
    '<div class="row bb-foot"><button type="button" class="btn" id="bbcancel">Cancel</button><button type="button" class="btn primary" id="bbsave">' + (edit ? "Save changes" : "Save set") + '</button></div></div>';
  document.body.appendChild(ov); document.body.classList.add("bbOpen");
  var rows = ov.querySelector("#bbrows"), err = ov.querySelector("#bberr");
  ov.querySelector("#bbname").value = edit ? edit.name : ""; ov.querySelector("#bbicon").value = edit && edit.icon !== "⭐" ? edit.icon : "";
  function addRow(w){
    if (rows.children.length >= BEAT_MAXWORDS){ err.textContent = "A set can have up to " + BEAT_MAXWORDS + " words."; return; }
    w = w || ["", "", ""]; var r = document.createElement("div"); r.className = "bbrow"; r._pic = /^data:image\//.test(w[0]) ? w[0] : "";
    r.innerHTML = '<span class="bbpic" aria-hidden="true"></span><div class="bbcol"><div class="bbline"><input class="bbe" maxlength="4" placeholder="Emoji" aria-label="Picture: an emoji">' +
      '<button type="button" class="bbph">📷 Photo</button><input type="file" accept="image/*" hidden></div>' +
      '<input class="bbj" lang="ja" maxlength="20" placeholder="日本語" aria-label="Japanese"><input class="bben" maxlength="24" placeholder="English" aria-label="English"></div>' +
      '<button type="button" class="bbrm" aria-label="Remove this word">✕</button>';
    rows.appendChild(r);
    var e = r.querySelector(".bbe"), pic = r.querySelector(".bbpic"), f = r.querySelector("input[type=file]");
    e.value = r._pic ? "" : w[0]; r.querySelector(".bbj").value = w[1]; r.querySelector(".bben").value = w[2];
    function paint(){ pic.innerHTML = r._pic ? beatPic(r._pic) : (esc(e.value) || "🖼️"); }
    paint(); e.oninput = function(){ if (e.value) r._pic = ""; paint(); };
    r.querySelector(".bbph").onclick = function(){ f.click(); };
    f.onchange = function(){ var fl = f.files[0]; if (!fl) return; beatShrink(fl, function(u){ if (u){ r._pic = u; e.value = ""; paint(); } else err.textContent = "That picture couldn’t be read. Try another one."; }); f.value = ""; };
    r.querySelector(".bbrm").onclick = function(){ r.remove(); };
  }
  (edit ? edit.words : [0, 0, 0, 0]).forEach(function(w){ addRow(w || null); });
  function close(){ ov.remove(); document.body.classList.remove("bbOpen"); if (back && back.focus) back.focus({preventScroll: true}); }
  ov.querySelector("#bbadd").onclick = function(){ addRow(null); var l = rows.lastElementChild; if (l) l.querySelector(".bbe").focus(); };
  ov.querySelector("#bbcancel").onclick = close;
  ov.addEventListener("keydown", function(ev){ if (ev.key === "Escape"){ ev.preventDefault(); close(); } });
  ov.querySelector("#bbsave").onclick = function(){
    var name = ov.querySelector("#bbname").value.trim(), icon = ov.querySelector("#bbicon").value.trim() || "⭐", words = [];
    $$(".bbrow", ov).forEach(function(r){ var p = r._pic || r.querySelector(".bbe").value.trim(), jw = r.querySelector(".bbj").value.trim(), ew = r.querySelector(".bben").value.trim(); if (jw || ew) words.push([p, jw, ew]); });
    if (!name){ err.textContent = "Give your set a name."; ov.querySelector("#bbname").focus(); return; }
    if (words.length < 2){ err.textContent = "Add at least two words, each with its Japanese or English."; return; }
    var j = jp(), list = beatCustom(), set = {id: edit ? edit.id : "c-" + Date.now().toString(36), name: name, icon: icon, words: words};
    if (edit) list[list.map(function(x){ return x.id; }).indexOf(edit.id)] = set; else list.push(set);
    j.lv2 = j.lv2 || {}; j.lv2[lvKey()] = set.id; ICA.save();
    try { localStorage.setItem("itchick-academy-v1", JSON.stringify(ICA.load())); } catch(e2){ err.textContent = "There isn’t room to save that. Try fewer or smaller photos."; if (!edit) list.pop(); return; }
    close(); if (done) done(); ICA.toast("Saved “" + name + "”.");
  };
  ov.querySelector("#bbname").focus();
}

function mine(k){ return beatCustom().filter(function(x){ return x.id === k; })[0] || null; }
root.BeatSets = {en: enSet, enList: enList, get: beatSet, list: beatLevels, pic: beatPic, mine: mine,
  make: function(done){ if (beatCustom().length >= BEAT_MAXSETS){ ICA.toast("You have " + BEAT_MAXSETS + " sets, the most there is room for. Delete one to make another."); return; } beatBuilder(null, done); },
  edit: function(k, done){ var s = mine(k); if (s) beatBuilder(s, done); },
  del: function(k){ var j = jp(); j.beatCustom = beatCustom().filter(function(x){ return x.id !== k; }); j.lv2 = j.lv2 || {}; ["beat", "beaten"].forEach(function(b){ if (j.lv2[b] === k) j.lv2[b] = "num"; }); ICA.save(); },
  speed: function(){ var j = jp(); return (j.sp2 && j.sp2.beat) || 1; }, setSpeed: function(v){ var j = jp(); j.sp2 = j.sp2 || {}; j.sp2.beat = +v; ICA.save(); }};
})(window);
