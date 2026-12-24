/* IT CHICK Academy service worker.
   Online: tries the network first (so updates show at once) and keeps a copy of each file it fetches.
   Slow or no signal: if the network hasn't answered within a few seconds, or the phone is offline, it serves the saved
   copy instead. "Use offline" in Settings fills the same cache with the whole app ahead of time.
   Audio is served with byte ranges from the cache, because Safari asks for audio in pieces.
   Versions (14 Dec 2026): a file asked for as "x.js?v=5" is saved with its version. If the saved copy is an older
   version, a slow network is waited for instead of serving the old copy, so a new page never runs with old code (that
   showed "undefined" and no prizes on the Prize Counter). The old copy is used only when the network really fails.
   Course data, and since 25 Dec 2026 every shared script and style: "data/x.js?v=h0123456789" names the content itself (a SHA-256 hash, written by tools/stamp.py). If the
   saved copy has exactly that content, it opens at once and nothing is downloaded. The hash is always worked out from the bytes
   we really have, never taken from the address, so a late or half-finished update can't leave an old copy behind. */
var CACHE = "itchick-v19";                 // the same cache the Settings download writes to (ICA.offline)
var FONTS = "itchick-fonts";
var MEDIA = "https://media.it-chick.academy/";   // voice clips on R2; kept in the cache under this site's own audio/ path (see ICA.clipUrl)
var WAIT_MS = 3500;                        // how long a weak signal gets before we use the saved copy

self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return /^itchick-v/.test(k) && k !== CACHE; }).map(function(k){ return caches.delete(k); })); })
    .then(function(){ return self.clients.claim(); }));
});

function key(url){ if (url.indexOf(MEDIA) === 0) url = new URL(url.slice(MEDIA.length), self.registration.scope).href; var u = url.split("#")[0].split("?")[0]; return /\/$/.test(u) ? u + "index.html" : u; }   // "/it-chick/" is index.html
var CONTENT = /^h[0-9a-f]{10}$/;           // a version that is a content hash
function hashOf(buf){ return crypto.subtle.digest("SHA-256", buf).then(function(d){ return "h" + Array.prototype.map.call(new Uint8Array(d).slice(0, 5), function(b){ return (b < 16 ? "0" : "") + b.toString(16); }).join(""); }); }
/* the saved copy, if its content is exactly the one asked for; null if not (or if anything goes wrong) */
function exact(hit, want){
  var h = hit.headers.get("X-ICA-H"); if (h) return Promise.resolve(h === want ? hit : null);
  return hit.clone().arrayBuffer().then(hashOf).then(function(x){ return x === want ? hit : null; }).catch(function(){ return null; });
}
function saved(r){ return caches.match(key(r.url)); }

function ranged(req, res){
  var h = req.headers.get("range"); if (!h || !res || res.status !== 200) return res;
  var m = /bytes=(\d*)-(\d*)/.exec(h); if (!m) return res;
  return res.arrayBuffer().then(function(buf){
    var size = buf.byteLength, start = m[1] ? +m[1] : size - +m[2], end = m[1] && m[2] ? +m[2] : size - 1;
    if (!m[1]) end = size - 1;
    start = Math.max(0, start); end = Math.min(size - 1, end);
    return new Response(buf.slice(start, end + 1), {status: 206, statusText: "Partial Content", headers: {
      "Content-Type": res.headers.get("Content-Type") || "audio/mpeg", "Content-Range": "bytes " + start + "-" + end + "/" + size,
      "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes"}});
  });
}

function fromNetwork(r){
  var plain = r.headers.get("range") ? new Request(r.url, r.url.indexOf(MEDIA) === 0 ? {mode: "cors", credentials: "omit"} : {credentials: "same-origin"}) : r;   // cache whole files only
  return fetch(plain).then(function(res){
    if (res && res.ok && res.status === 200){ var copy = res.clone(), v = new URL(r.url).searchParams.get("v");
      (CONTENT.test(v || "") ? copy.arrayBuffer().then(function(b){ return hashOf(b).catch(function(){ return ""; }).then(function(x){ var h = new Headers(copy.headers); h.set("X-ICA-V", v); if (x) h.set("X-ICA-H", x); return new Response(b, {status: 200, statusText: "OK", headers: h}); }); })
       : v ? copy.blob().then(function(b){ var h = new Headers(copy.headers); h.set("X-ICA-V", v); return new Response(b, {status: 200, statusText: "OK", headers: h}); }) : Promise.resolve(copy))
        .then(function(save){ caches.open(CACHE).then(function(c){ c.put(key(r.url), save); }); }); }
    return res;
  });
}

self.addEventListener("fetch", function(e){
  var r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  // Google Fonts: keep a copy, use it when offline
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com"){
    e.respondWith(caches.open(FONTS).then(function(c){ return c.match(r).then(function(hit){
      var net = fetch(r).then(function(res){ if (res && (res.ok || res.type === "opaque")) c.put(r, res.clone()); return res; }).catch(function(){ return hit; });
      return hit || net;
    }); }));
    return;
  }
  if (r.url.indexOf(MEDIA) === 0){ if (r.mode === "no-cors" && !r.headers.get("range")) return; }      // a plain <audio> without CORS goes straight to the network
  else if (u.origin !== self.location.origin) return;
  if (/\.epub$/.test(u.pathname)) return;   // big downloads (Reader EPUBs) go straight to the network and are not cached
  var cv = u.searchParams.get("v") || "";
  e.respondWith(saved(r).then(function(hit){ return hit && CONTENT.test(cv) ? exact(hit, cv).then(function(same){ return same || rest(hit); }) : rest(hit); }));
  function rest(hit){
    if (hit && self.navigator && self.navigator.onLine === false) return ranged(r, hit);
    var net = fromNetwork(r);
    var want = u.searchParams.get("v");
    var has = hit && hit.headers.get("X-ICA-V");                     /* no version: a copy from "Use offline", which gets the short wait below */
    if (hit && want && (has ? has !== want : CONTENT.test(want)))    /* the saved copy is another version: wait for the network */
      return net.then(function(res){ return res && res.ok ? (r.headers.get("range") && res.status === 200 ? ranged(r, res) : res) : ranged(r, hit); }, function(){ return ranged(r, hit); });
    if (!hit) return net.catch(function(){ return Response.error(); }).then(function(res){ return r.headers.get("range") && res.status === 200 ? ranged(r, res) : res; });
    var timer = new Promise(function(ok){ setTimeout(function(){ ok(null); }, WAIT_MS); });
    return Promise.race([net.catch(function(){ return null; }), timer]).then(function(res){
      if (res && res.ok) return r.headers.get("range") && res.status === 200 ? ranged(r, res) : res;
      return ranged(r, hit);
    });
  }
});
