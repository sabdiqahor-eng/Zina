/* So'zdon — lesson page: pick a topic, then each word is typed, then its sentence. */
(function () {
  "use strict";
  var SZ = window.SZ;
  var $ = function (id) { return document.getElementById(id); };

  // The topic travels in the hash (learn.html#food): it survives every host, the artifact viewer included.
  window.addEventListener("hashchange", function () { location.reload(); });
  var want = location.hash.slice(1) || new URLSearchParams(location.search).get("mavzu");
  var topic = SZ.TOPICS.filter(function (t) { return t.id === want; })[0];

  if (!topic) {
    $("t-lead").textContent = SZ.TOPICS.length + " ta mavzu, har birida " + SZ.TOPICS[0].words.length + " ta soʻz. Qaysi biridan boshlaysiz?";
    $("toc").innerHTML = SZ.tocHTML();
    $("v-topics").hidden = false;
    document.title = "Mavzuni tanlang — Soʻzdon";
    return;
  }

  document.title = topic.uz + " — Soʻzdon";
  var pic = $("pic"), uz = $("uz"), uzWrap = $("uz-wrap"), promptSen = $("prompt-sen"), phaseEl = $("phase"),
    cells = $("cells"), input = $("input"), field = $("field"), status = $("status"), after = $("after"),
    mark = $("mark"), afterText = $("after-text"), nextRow = $("next-row"), nextBtn = $("next"),
    hintBtn = $("hint"), revealBtn = $("reveal"), dots = $("dots"), counter = $("counter"), listenText = $("listen-text");

  var i = 0, phase = "word", typer = null, hint = true, mistakes = 0, results = [], cursorEl = null;

  function pen(el, state) {
    cursorEl = el;
    if (window.SZPen) window.SZPen.to(el, state);
  }
  document.addEventListener("sz:pen-ready", function () { if (cursorEl) window.SZPen.to(cursorEl, "move"); });

  function renderDots() {
    dots.innerHTML = topic.words.map(function (w, k) {
      var r = results[k];
      return '<i class="' + (k === i ? "now" : "") + '">' + (r ? r.grade : "") + "</i>";
    }).join("");
    counter.textContent = (i + 1) + "-soʻz, jami " + topic.words.length + " ta";
  }

  function word() { return topic.words[i]; }

  function startPhase(p) {
    var w = word();
    phase = p;
    after.hidden = true;
    nextRow.hidden = true;
    status.className = "status";
    status.textContent = "";
    field.classList.remove("solved");
    revealBtn.disabled = false;
    if (p === "word") {
      pic.innerHTML = SZ.picture(w);
      phaseEl.textContent = "1-qadam: soʻzni yozing";
      uzWrap.hidden = false;
      uz.textContent = w.uz;
      promptSen.hidden = true;
      cells.classList.remove("small");
      input.setAttribute("aria-label", "«" + w.uz + "» soʻzini inglizcha yozing");
      listenText.textContent = "Soʻzni eshitish";
    } else {
      phaseEl.textContent = "2-qadam: gapni yozing";
      uzWrap.hidden = true;
      promptSen.hidden = false;
      promptSen.textContent = "Bu gapni inglizcha yozing: " + w.senUz;
      cells.classList.add("small");
      input.setAttribute("aria-label", "Gapni inglizcha yozing: " + w.senUz);
      listenText.textContent = "Gapni eshitish";
    }
    if (typer) typer.destroy();
    typer = SZ.Typer({
      mount: cells, input: input, text: p === "word" ? w.en : w.sen,
      onCursor: pen,
      onProgress: function () { status.className = "status"; status.textContent = ""; },
      onWrong: function (ch) {
        status.className = "status oops";
        status.textContent = "«" + ch + "» emas. " + (phase === "word" ? "Soʻzni eshitib koʻring." : "Gapni eshitib koʻring.");
      },
      onDone: function (wrong) { finishPhase(wrong); }
    });
    typer.setHint(hint);
    renderDots();
  }

  function finishPhase(wrong) {
    var w = word();
    mistakes += wrong;
    field.classList.add("solved");
    revealBtn.disabled = true;
    if (phase === "word") {
      SZ.speak(w.en);
      status.className = "status good";
      status.textContent = wrong ? "Soʻz toʻgʻri yozildi. Xatolar soni: " + wrong + "." : "Toʻgʻri. Endi shu soʻz bilan gap yozamiz.";
      nextBtn.textContent = "Gapga oʻtish";
    } else {
      SZ.speak(w.sen);
      var letters = (w.en + w.sen).replace(/[^a-z]/gi, "").length;
      var g = SZ.grade(mistakes, letters);
      results[i] = { w: w, grade: g, mistakes: mistakes };
      SZ.progress.markLearned(w.en);
      after.hidden = false;
      SZ.drawMark(mark, g);
      afterText.textContent = mistakes ? "Xatolar soni: " + mistakes + ". Soʻz kundaligingizga yozildi." : "Bitta ham xato yoʻq. Soʻz kundaligingizga yozildi.";
      status.className = "status good";
      status.textContent = "Gap toʻgʻri yozildi.";
      nextBtn.textContent = i < topic.words.length - 1 ? "Keyingi soʻz" : "Natijani koʻrish";
      renderDots();
    }
    nextRow.hidden = false;
  }

  function next() {
    if (phase === "word") { startPhase("sentence"); input.focus({ preventScroll: true }); return; }
    mistakes = 0;
    if (i < topic.words.length - 1) {
      i++;
      startPhase("word");
      input.focus({ preventScroll: true });
    } else {
      showEnd();
    }
  }

  function showEnd() {
    if (window.SZPen && cursorEl) window.SZPen.to(cursorEl, "done");
    $("v-lesson").hidden = true;
    $("v-end").hidden = false;
    var total = results.reduce(function (s, r) { return s + r.grade; }, 0) / results.length;
    var g = total >= 4.5 ? 5 : total >= 3.5 ? 4 : 3;
    SZ.drawMark($("e-mark"), g);
    $("e-lead").textContent = "«" + topic.uz + "» mavzusidagi " + results.length + " ta soʻzni va gapni yozib chiqdingiz.";
    $("results").innerHTML = results.map(function (r) {
      return "<li>" + SZ.picture(r.w) + '<div><b lang="en">' + r.w.en + "</b> <span>" + r.w.uz + "</span></div>" +
        '<em aria-label="Baho ' + r.grade + '">' + r.grade + "</em></li>";
    }).join("");
    $("again").href = "learn.html#" + topic.id;
    $("again").onclick = function (e) { e.preventDefault(); location.reload(); };
    $("e-title").focus();
  }

  nextBtn.addEventListener("click", next);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && typer && typer.isDone()) { e.preventDefault(); next(); }
  });
  hintBtn.addEventListener("click", function () {
    hint = !hint;
    hintBtn.setAttribute("aria-pressed", String(hint));
    typer.setHint(hint);
  });
  revealBtn.addEventListener("click", function () {
    typer.reveal();
    input.focus({ preventScroll: true });
  });
  SZ.listenButton($("listen"), function () { return phase === "word" ? word().en : word().sen; }, status);
  window.addEventListener("resize", function () { if (typer) typer.refresh(); });

  $("l-title").textContent = topic.uz;
  $("v-lesson").hidden = false;
  startPhase("word");
})();
