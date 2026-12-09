/* Debrief runtime: gives the app its storage, sign-in, AI, voice and download features
   using this site's own API and the browser. Loaded before debrief.js. */
(function () {
  'use strict';
  var P = 'debrief.';
  function coded(code, msg) { var e = new Error(msg || code); e.code = code; return e; }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function clearLocal() {
    try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf(P) === 0) localStorage.removeItem(k); }); } catch (e) {}
  }

  /* ---- who is signed in ---- */
  var me = window.__me;
  if (me === null) { location.replace('/login'); return; }
  if (!me) me = lsGet(P + 'me', null); // opened offline
  if (!me) { location.replace('/login'); return; }
  try {
    if (localStorage.getItem(P + 'uid') !== me.id) { clearLocal(); localStorage.setItem(P + 'uid', me.id); }
    lsSet(P + 'me', me);
  } catch (e) {}

  /* ---- requests ---- */
  function jf(url, opt) {
    opt = opt || {};
    var o = { method: opt.method || 'GET', credentials: 'same-origin', headers: {} };
    if (opt.body !== undefined) { o.body = JSON.stringify(opt.body); o.headers['Content-Type'] = 'application/json'; }
    return fetch(url, o).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401) { location.href = '/login'; throw coded('not_signed_in'); }
        if (!r.ok) { var e = coded((j && j.code) || 'http_' + r.status, (j && j.error) || 'HTTP ' + r.status); e.status = r.status; throw e; }
        return j;
      });
    });
  }

  /* ---- change watching (replaces live database listeners) ---- */
  function makeWatch(cfg) {
    var st = { ver: {}, cb: null, timer: 0, busy: false, first: true };
    function sigVer() { return Object.keys(st.ver).sort().map(function (k) { return k + '@' + st.ver[k]; }).join('|'); }
    function sigRows(rows) { return rows.map(function (r) { return r.id + '@' + cfg.verOf(r); }).sort().join('|'); }
    function snap(rows) {
      return { metadata: { fromCache: false }, docs: rows.map(function (r) { return { id: r.id, data: function () { return r.data; } }; }) };
    }
    function full() {
      return jf(cfg.url).then(function (rows) {
        st.ver = {}; rows.forEach(function (r) { st.ver[r.id] = cfg.verOf(r); });
        st.first = false;
        if (st.cb) st.cb(snap(rows));
      });
    }
    function tick(force) {
      if (st.busy || !st.cb) return;
      st.busy = true;
      var p = cfg.metaUrl && !force && !st.first
        ? jf(cfg.metaUrl).then(function (meta) {
            var s = meta.map(function (r) { return r.id + '@' + String(r.v == null ? '' : r.v); }).sort().join('|');
            if (s !== sigVer()) return full();
          })
        : full();
      p.then(function () { st.busy = false; }, function () { st.busy = false; });
    }
    function loop() {
      clearTimeout(st.timer);
      st.timer = setTimeout(function () { if (!document.hidden && navigator.onLine !== false) tick(); loop(); }, cfg.every);
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
    window.addEventListener('online', function () { tick(true); });
    return {
      subscribe: function (cb) { st.cb = cb; tick(true); loop(); return function () { st.cb = null; clearTimeout(st.timer); }; },
      set: function (id, v) { st.ver[id] = String(v == null ? '' : v); },
      del: function (id) { delete st.ver[id]; }
    };
  }
  var items = makeWatch({ url: '/api/items', metaUrl: '/api/items?meta=1', every: 20000, verOf: function (r) { return String(r.data && r.data.updated != null ? r.data.updated : ''); } });
  var board = makeWatch({ url: '/api/board', every: 60000, verOf: function (r) { return String(r.data && r.data.at != null ? r.data.at : ''); } });

  var db = {
    collection: function (path) {
      if (path === 'board') return { onSnapshot: function (cb) { return board.subscribe(cb); } };
      return {
        doc: function (id) {
          return {
            set: function (body) {
              return jf('/api/items/' + encodeURIComponent(id), { method: 'PUT', body: body }).then(function () { items.set(id, body && body.updated); });
            },
            delete: function () {
              return jf('/api/items/' + encodeURIComponent(id), { method: 'DELETE' }).then(function () { items.del(id); });
            }
          };
        },
        onSnapshot: function (cb) { return items.subscribe(cb); }
      };
    },
    doc: function () {
      return {
        set: function (body) { return jf('/api/board', { method: 'PUT', body: body }).then(function (r) { board.set(me.id, r && r.at); }); },
        delete: function () { return jf('/api/board', { method: 'DELETE' }).then(function () { board.del(me.id); }); }
      };
    }
  };
  var user = {
    id: function () { return Promise.resolve(me.id); },
    me: function () { return Promise.resolve({ name: me.name, email: me.email }); }
  };

  /* ---- AI coach (server side, your Anthropic key) ---- */
  function toDataUrl(b) {
    if (typeof b === 'string') return Promise.resolve(b);
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { res(fr.result); };
      fr.onerror = function () { rej(coded('images_unavailable')); };
      fr.readAsDataURL(b);
    });
  }
  function ai(prompt, o, asJson) {
    o = o || {};
    return Promise.all((o.images || []).map(toDataUrl)).then(function (images) {
      return fetch('/api/ai', {
        method: 'POST', credentials: 'same-origin', signal: o.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt, images: images, json: !!asJson, tier: o.modelTier === 'quick' ? 'quick' : 'default' })
      });
    }).then(function (r) {
      if (!r.ok) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.status === 401) { location.href = '/login'; }
          throw coded(r.status === 429 ? 'rate_limited' : r.status === 503 ? 'not_granted' : (j && j.code) || 'upstream_error');
        });
      }
      if (asJson) return r.json().then(function (j) { return j.json; });
      if (!r.body || !r.body.getReader) return r.text().then(function (t) { if (o.onText) o.onText({ text: t }); return t; });
      var rd = r.body.getReader(), dec = new TextDecoder(), acc = '';
      function pump() {
        return rd.read().then(function (x) {
          if (x.done) return acc;
          acc += dec.decode(x.value, { stream: true });
          if (o.onText) o.onText({ text: acc });
          return pump();
        });
      }
      return pump();
    });
  }
  var sample = function (p, o) { return ai(p, o, false); };
  sample.json = function (p, o) { return ai(p, o, true); };
  sample.limits = function () { return Promise.resolve({ images: { maxCount: 6 } }); };
  function aiCap() {
    return fetch('/api/ai/status', { credentials: 'same-origin' })
      .then(function (r) { return r.ok ? r.json() : { enabled: false }; })
      .then(function (j) { lsSet(P + 'ai', !!j.enabled); return j.enabled ? sample : null; })
      .catch(function () { return lsGet(P + 'ai', false) ? sample : null; });
  }

  /* ---- voice in and out (the browser's own speech features) ---- */
  function dictation() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    var rec = null, state = 'idle', pCb = null, fCb = null, sCb = null;
    function set(s, reason) { state = s; if (sCb) sCb({ state: s, reason: reason }); }
    return {
      onPartial: function (f) { pCb = f; }, onFinal: function (f) { fCb = f; }, onState: function (f) { sCb = f; },
      start: function () {
        return new Promise(function (res, rej) {
          if (rec) { try { rec.abort(); } catch (e) {} }
          var r = rec = new SR(), began = false;
          r.continuous = true; r.interimResults = true; r.lang = navigator.language || 'en-US';
          r.onstart = function () { began = true; set('listening'); res(); };
          r.onresult = function (ev) {
            var interim = '';
            for (var i = ev.resultIndex; i < ev.results.length; i++) {
              var x = ev.results[i];
              if (x.isFinal) { var t = x[0].transcript.trim(); if (t && fCb) fCb({ text: ' ' + t }); }
              else interim += x[0].transcript;
            }
            if (pCb) pCb({ text: interim });
          };
          r.onerror = function (ev) {
            if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { set('idle', 'not_granted'); if (!began) rej(coded('not_granted')); }
            else if (ev.error !== 'no-speech' && ev.error !== 'aborted') set('idle', 'upstream_error');
          };
          r.onend = function () { if (state !== 'idle') set('idle'); };
          set('connecting');
          try { r.start(); } catch (e) { set('idle'); rej(coded('unavailable')); }
        });
      },
      stop: function () { try { if (rec) rec.stop(); } catch (e) {} set('idle'); return Promise.resolve(); }
    };
  }
  function tts() {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return null;
    var gen = 0;
    return {
      speak: function (text) {
        var mine = ++gen;
        return new Promise(function (res) {
          try {
            speechSynthesis.cancel();
            // Phones and Bluetooth speakers take a moment to wake up and clip the first words.
            // A silent lead-in utterance wakes the audio first; the real text follows it.
            var warm = new SpeechSynthesisUtterance(' . ');
            warm.volume = 0; warm.rate = 1;
            speechSynthesis.speak(warm);
            setTimeout(function () {
              if (mine !== gen) { res(); return; }
              var u = new SpeechSynthesisUtterance(String(text));
              u.rate = 0.97; u.onend = res; u.onerror = res;
              speechSynthesis.speak(u);
            }, 250);
          } catch (e) { res(); }
        });
      },
      stop: function () { gen++; try { speechSynthesis.cancel(); } catch (e) {} return Promise.resolve(); }
    };
  }
  var downloads = {
    save: function (o) {
      return new Promise(function (res, rej) {
        try {
          var ext = String(o.filename).split('.').pop().toLowerCase();
          var type = { json: 'application/json', txt: 'text/plain', csv: 'text/csv', png: 'image/png', jpg: 'image/jpeg' }[ext] || 'application/octet-stream';
          var blob = o.data instanceof Blob ? o.data : new Blob([String(o.data)], { type: type });
          var url = URL.createObjectURL(blob), a = document.createElement('a');
          a.href = url; a.download = o.filename; document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
          res();
        } catch (e) { rej(coded('unavailable')); }
      });
    }
  };

  window.claude = {
    use: function (name) {
      if (name === 'db') return Promise.resolve(db);
      if (name === 'user') return Promise.resolve(user);
      if (name === 'sample') return aiCap();
      if (name === 'dictation') return Promise.resolve(dictation());
      if (name === 'tts') return Promise.resolve(tts());
      if (name === 'downloads') return Promise.resolve(downloads);
      return Promise.resolve(null);
    }
  };

  window.debriefAuth = {
    logout: function () {
      return fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }).catch(function () {}).then(function () { clearLocal(); location.href = '/login'; });
    },
    remove: function (password) {
      return jf('/api/auth/delete', { method: 'POST', body: { password: password } }).then(function () { clearLocal(); location.href = '/login'; });
    }
  };

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }
})();
