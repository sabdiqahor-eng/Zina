/* So'zdon — landing page: the live exercise, the step demo, contents and diary. */
(function () {
  "use strict";
  var SZ = window.SZ, gsap = window.gsap;
  var still = SZ.reducedMotion();
  var $ = function (id) { return document.getElementById(id); };
  var MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];

  /* ---------- the date in the margin, as a teacher writes it ---------- */
  var now = new Date();
  document.querySelector(".hero-date").textContent = now.getDate() + "-" + MONTHS[now.getMonth()];

  /* ---------- hero exercise ---------- */
  var DEMO = ["apple", "cat", "house"].map(function (en) {
    return SZ.WORDS.filter(function (w) { return w.en === en; })[0];
  });
  var pic = $("h-pic"), uz = $("h-uz"), cells = $("h-cells"), input = $("h-input"), field = $("h-field"),
    status = $("h-status"), after = $("h-after"), mark = $("h-mark"), sen = $("h-sen"), senUz = $("h-sen-uz"),
    nextRow = $("h-next-row"), nextBtn = $("h-next"), hintBtn = $("h-hint");
  var idx = 0, typer = null, hint = true, cursorEl = null, cursorState = "move";

  function pen(el, state) {
    cursorEl = el; cursorState = state === "wrong" ? cursorState : state;
    if (window.SZPen) window.SZPen.to(el, state);
  }
  document.addEventListener("sz:pen-ready", function () { if (cursorEl) window.SZPen.to(cursorEl, cursorState); });

  function show(i) {
    var w = DEMO[i];
    idx = i;
    pic.innerHTML = SZ.picture(w);
    uz.textContent = w.uz;
    after.hidden = true;
    nextRow.hidden = true;
    status.className = "status";
    status.textContent = "";
    field.classList.remove("solved");
    if (typer) typer.destroy();
    typer = SZ.Typer({
      mount: cells, input: input, text: w.en,
      onCursor: pen,
      onProgress: function () { status.className = "status"; status.textContent = ""; },
      onWrong: function (ch) {
        status.className = "status oops";
        status.textContent = "«" + ch + "» emas. Rasmga qarang yoki soʻzni eshiting.";
      },
      onDone: function (wrong) { solved(w, wrong); }
    });
    typer.setHint(hint);
  }

  function solved(w, wrong) {
    SZ.progress.markLearned(w.en);
    var g = SZ.grade(wrong, w.en.length);
    field.classList.add("solved");
    status.className = "status good";
    status.textContent = wrong ? "Toʻgʻri yozildi. Xatolar soni: " + wrong + "." : "Barakalla, bitta ham xato yoʻq.";
    sen.textContent = w.sen;
    senUz.textContent = w.senUz;
    after.hidden = false;
    SZ.drawMark(mark, g);
    nextBtn.textContent = idx < DEMO.length - 1 ? "Keyingi soʻz" : "Boshidan boshlash";
    nextRow.hidden = false;
    SZ.speak(w.en);
    renderBook();
  }

  nextBtn.addEventListener("click", function () {
    show((idx + 1) % DEMO.length);
    input.focus({ preventScroll: true });
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && typer && typer.isDone()) { e.preventDefault(); nextBtn.click(); }
  });
  hintBtn.addEventListener("click", function () {
    hint = !hint;
    hintBtn.setAttribute("aria-pressed", String(hint));
    typer.setHint(hint);
  });
  SZ.listenButton($("h-listen"), function () { return DEMO[idx].en; }, status);
  window.addEventListener("resize", function () { if (typer) typer.refresh(); });
  show(0);

  /* ---------- contents and diary ---------- */
  function renderBook() {
    $("toc-lead").textContent = SZ.TOPICS.length + " ta mavzu, " + SZ.WORDS.length + " ta soʻz. Mavzuni tanlang va darsni boshlang.";
    $("toc").innerHTML = SZ.tocHTML();
    var words = SZ.progress.count();
    $("d-words").textContent = words + " / " + SZ.WORDS.length;
    $("d-streak").textContent = SZ.progress.streak();
    $("d-topics").textContent = SZ.topicsDone() + " / " + SZ.TOPICS.length;
    $("d-empty").hidden = words > 0;
  }
  renderBook();

  /* ---------- the step demo ---------- */
  var bread = SZ.WORDS.filter(function (w) { return w.en === "bread"; })[0];
  var demo = $("demo");
  demo.querySelector(".d-pic").innerHTML = SZ.picture(bread);
  function fill(el, text) {
    el.innerHTML = text.split(" ").map(function (word) {
      return '<span class="w">' + Array.from(word).map(function (ch) {
        return '<span class="c' + (/[a-z]/i.test(ch) ? "" : " fixed") + '"><span>' + ch + "</span></span>";
      }).join("") + "</span>";
    }).join(" ");
  }
  fill(demo.querySelector(".d-word"), bread.en);
  fill(demo.querySelector(".d-sen-cells"), bread.sen);
  var demoMark = demo.querySelector(".d-mark");
  SZ.drawMark(demoMark, 5);
  demoMark.removeAttribute("aria-label");

  if (!gsap || still) return;
  gsap.registerPlugin(window.ScrollTrigger);

  /* ---------- hero entrance: one authored moment ----------
     Lead: the headline is written left to right. Support: lead text,
     exercise and actions follow with shrinking gaps. The pen lands on
     its own when the 3D module is ready. Nothing waits to be clickable. */
  var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.fromTo(".hero-title", { clipPath: "inset(-30% 100% -30% 0%)" }, { clipPath: "inset(-30% 0% -30% 0%)", duration: 0.8, ease: "power2.inOut", clearProps: "clipPath" }, 0)
    .from(".hero-lead", { opacity: 0, y: 10, duration: 0.5 }, 0.14)
    .from(".sheet", { opacity: 0, y: 16, duration: 0.6 }, 0.24)
    .from(".hero-cta", { opacity: 0, y: 6, duration: 0.45 }, 0.32)
    .from(".hero-date", { opacity: 0, duration: 0.4 }, 0);

  /* ---------- how it works: pinned and scrubbed on wide screens ---------- */
  var mm = gsap.matchMedia();
  mm.add("(min-width: 900px) and (min-height: 640px)", function () {
    var steps = gsap.utils.toArray("#steps li");
    var letters = demo.querySelectorAll(".d-word .c > span");
    var senLetters = demo.querySelectorAll(".d-sen-cells .c > span");
    var rings = demo.querySelectorAll(".spk i");
    var markPaths = demoMark.querySelectorAll("path");
    markPaths.forEach(function (p) { p.style.transition = "none"; });

    // Step 1 is already on the page when the section pins: the picture is what it shows.
    gsap.set(steps, { opacity: 0.3 });
    gsap.set(steps[0], { opacity: 1 });
    gsap.set(".d-spk", { opacity: 0, scale: 0.7 });
    gsap.set(letters, { opacity: 0 });
    gsap.set(".d-sen", { opacity: 0 });
    gsap.set(senLetters, { opacity: 0 });
    markPaths.forEach(function (p) { gsap.set(p, { strokeDashoffset: p.getTotalLength() }); });
    gsap.set(demoMark, { opacity: 0 }); // round caps would leave a dot before the stroke starts

    var t = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: "#qanday .col", start: "top 8%", end: "+=1400", pin: true, scrub: 0.6, anticipatePin: 1 }
    });
    t.to(".d-pic", { scale: 1.06, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0)
      .to(steps[0], { opacity: 0.3, duration: 0.3 }, 1)
      .to(steps[1], { opacity: 1, duration: 0.3 }, 1)
      .to(".d-spk", { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, 1)
      .fromTo(rings, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 1.7, duration: 0.6, stagger: 0.2 }, 1.3)
      .to(steps[1], { opacity: 0.3, duration: 0.3 }, 2)
      .to(steps[2], { opacity: 1, duration: 0.3 }, 2)
      .to(letters, { opacity: 1, duration: 0.12, stagger: 0.14 }, 2.1)
      .to(steps[2], { opacity: 0.3, duration: 0.3 }, 3)
      .to(steps[3], { opacity: 1, duration: 0.3 }, 3)
      .to(".d-sen", { opacity: 1, duration: 0.2 }, 3)
      .to(senLetters, { opacity: 1, duration: 0.05, stagger: 0.035 }, 3.05)
      .set(demoMark, { opacity: 1 }, 3.85)
      .to(markPaths[0], { strokeDashoffset: 0, duration: 0.35 }, 3.85)
      .to(markPaths[1], { strokeDashoffset: 0, duration: 0.4 }, 4.05)
      .to(steps[3], { opacity: 1, duration: 0.25 }, 4.3);
  });
})();
