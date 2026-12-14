/* So'zdon — shared pieces: progress storage, speech, and the grid typer. */
(function () {
  "use strict";
  var SZ = (window.SZ = window.SZ || {});
  var KEY = "sozdon_v1";

  /* ---------- progress ---------- */
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || "null");
      if (s && typeof s === "object" && s.learned && Array.isArray(s.days)) return s;
    } catch (e) { /* storage blocked or corrupt: start fresh */ }
    return { learned: {}, days: [] };
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; }
  }
  SZ.progress = {
    get: load,
    markLearned: function (en) {
      var s = load();
      s.learned[en] = true;
      var t = today();
      if (s.days.indexOf(t) < 0) s.days.push(t);
      return save(s);
    },
    count: function (list) {
      var s = load();
      return list ? list.filter(function (w) { return s.learned[w.en]; }).length : Object.keys(s.learned).length;
    },
    streak: function () {
      var s = load(), set = {}, n = 0, d = new Date();
      s.days.forEach(function (x) { set[x] = true; });
      // A streak survives until the end of today: if today is empty, count from yesterday.
      function key(dt) { return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"); }
      if (!set[key(d)]) d.setDate(d.getDate() - 1);
      while (set[key(d)]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    }
  };

  /* ---------- speech ---------- */
  var voice = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    var vs = speechSynthesis.getVoices();
    voice = vs.filter(function (v) { return /^en[-_]GB/i.test(v.lang); })[0] ||
      vs.filter(function (v) { return /^en[-_]US/i.test(v.lang); })[0] ||
      vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
  }
  if ("speechSynthesis" in window) {
    pickVoice();
    speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", pickVoice);
  }
  SZ.canSpeak = function () { return "speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function"; };
  /* Speaks English text. Calls onEnd when finished (or at once if speech is unavailable). */
  SZ.speak = function (text, onEnd) {
    if (!SZ.canSpeak()) { onEnd && onEnd(false); return false; }
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = voice ? voice.lang : "en-GB";
      if (voice) u.voice = voice;
      u.rate = text.indexOf(" ") > -1 ? 0.85 : 0.75;
      u.onend = u.onerror = function () { onEnd && onEnd(true); };
      speechSynthesis.speak(u);
      return true;
    } catch (e) { onEnd && onEnd(false); return false; }
  };

  /* Wires a listen button: toggles .is-playing while the voice talks,
     and explains in the status line when the browser has no voice. */
  SZ.listenButton = function (btn, getText, statusEl) {
    btn.addEventListener("click", function () {
      var ok = SZ.speak(getText(), function () { btn.classList.remove("is-playing"); });
      if (ok) btn.classList.add("is-playing");
      else if (statusEl) statusEl.textContent = "Bu brauzerda ovoz yoʻq. Soʻzni rasmdan va tarjimadan topib yozing.";
    });
  };

  SZ.reducedMotion = function () {
    return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  /* ---------- grid typer ----------
     Builds one grid cell per character of `text`. Letters must be typed;
     spaces split words, punctuation is pre-written. A wrong key writes
     nothing: the cell flashes red, so the learner always ends with the
     right spelling. */
  SZ.Typer = function (opts) {
    var mount = opts.mount, input = opts.input, text = opts.text;
    var cells = [], todo = [], pos = 0, wrong = 0, done = false;

    mount.innerHTML = "";
    mount.setAttribute("lang", "en");
    text.split(" ").forEach(function (word, wi, arr) {
      var w = document.createElement("span");
      w.className = "w";
      Array.from(word).forEach(function (ch) {
        var c = document.createElement("span");
        var letter = /[a-z]/i.test(ch);
        c.className = "c" + (letter ? "" : " fixed");
        c.innerHTML = "<span>" + ch.replace(/</g, "&lt;") + "</span>";
        c.dataset.ch = ch;
        w.appendChild(c);
        cells.push(c);
        if (letter) todo.push(c);
      });
      mount.appendChild(w);
      if (wi < arr.length - 1) mount.appendChild(document.createTextNode(" "));
    });

    function mark() {
      todo.forEach(function (c, i) { c.classList.toggle("cur", i === pos && !done); });
      opts.onCursor && opts.onCursor(done ? todo[todo.length - 1] : todo[pos], done ? "done" : "move");
    }
    function feed(ch) {
      if (done || ch === " " || ch === "\n") return;
      var c = todo[pos], want = c.dataset.ch;
      if (ch.toLowerCase() === want.toLowerCase()) {
        c.classList.add("ok");
        c.classList.remove("bad");
        pos++;
        if (pos >= todo.length) done = true;
        mark();
        opts.onProgress && opts.onProgress(pos, todo.length);
        if (done) opts.onDone && opts.onDone(wrong);
      } else {
        wrong++;
        c.classList.remove("bad");
        void c.offsetWidth; // restart the flash on repeated mistakes
        c.classList.add("bad");
        opts.onCursor && opts.onCursor(c, "wrong");
        opts.onWrong && opts.onWrong(ch, want);
      }
    }
    function onInput() {
      var v = input.value;
      input.value = "";
      Array.from(v).forEach(feed);
    }
    input.value = "";
    input.addEventListener("input", onInput);
    mark();

    return {
      setHint: function (on) { mount.classList.toggle("hint", !!on); },
      wrong: function () { return wrong; },
      left: function () { return todo.length - pos; },
      isDone: function () { return done; },
      /* Writes the next letter for the learner (counts as a mistake). */
      reveal: function () { if (!done) { wrong++; feed(todo[pos].dataset.ch); } },
      refresh: mark,
      destroy: function () { input.removeEventListener("input", onInput); }
    };
  };

  /* The contents page (Mundarija): one row per topic with its progress. */
  SZ.tocHTML = function () {
    var learned = load().learned;
    return SZ.TOPICS.map(function (t, i) {
      var have = t.words.filter(function (w) { return learned[w.en]; }).length;
      var cnt = have ? have + " / " + t.words.length + " yozildi" : t.words.length + " ta soʻz";
      var thumbs = t.words.slice(0, 4).map(SZ.picture).join("");
      return '<li><a href="learn.html?mavzu=' + t.id + '">' +
        '<span class="n" aria-hidden="true">' + (i + 1) + "</span><b>" + t.uz + "</b>" +
        '<span class="lead-dots" aria-hidden="true"></span><span class="cnt">' + cnt + "</span>" +
        '<span class="sub"><span>' + t.note + '</span><span class="thumbs" aria-hidden="true">' + thumbs + "</span></span></a></li>";
    }).join("");
  };
  SZ.topicsDone = function () {
    var learned = load().learned;
    return SZ.TOPICS.filter(function (t) { return t.words.every(function (w) { return learned[w.en]; }); }).length;
  };

  /* Grade in the Uzbek 5-point school scale from the number of mistakes. */
  SZ.grade = function (mistakes, letters) {
    var r = mistakes / Math.max(1, letters);
    return r <= 0.08 ? 5 : r <= 0.25 ? 4 : 3;
  };

  /* Draws the teacher's red grade into an <svg class="mark"> and animates the stroke. */
  var DIGITS = {
    5: "M58 18H30l-6 30c6-5 14-7 22-6 14 2 22 12 20 26-2 16-16 26-32 24-8-1-14-5-18-10",
    4: "M50 16L18 70h48M50 16v84",
    3: "M22 26c8-10 22-12 32-6 10 7 8 22-4 28h-8c14 0 24 8 24 22 0 16-16 26-32 24-8-1-14-5-18-10"
  };
  SZ.drawMark = function (svgEl, n) {
    svgEl.innerHTML = '<path d="' + DIGITS[n] + '"/><path class="ring" d="M44 6C16 6 4 30 6 58c2 30 24 50 50 48 30-2 46-26 42-56C94 22 72 4 44 6"/>';
    svgEl.setAttribute("aria-label", "Baho: " + n);
    var paths = svgEl.querySelectorAll("path"), still = SZ.reducedMotion();
    paths.forEach(function (p, i) {
      var len = p.getTotalLength ? p.getTotalLength() : 300;
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = still ? 0 : len;
      if (!still) {
        p.style.transition = "none";
        void p.getBoundingClientRect();
        p.style.transition = "stroke-dashoffset " + (i ? 0.5 : 0.45) + "s cubic-bezier(.3,.7,.2,1) " + (i ? 0.38 : 0) + "s";
        p.style.strokeDashoffset = 0;
      }
    });
  };
})();
