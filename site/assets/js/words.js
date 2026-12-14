/* So'zdon — word list. Every picture is an authored SVG (viewBox 0 0 120 120),
   drawn in one stroke weight so the set reads as one hand. */
(function () {
  "use strict";

  var P = {
    apple: '<path d="M60 38c-10-8-34-8-38 16-4 22 12 46 26 46 6 0 8-3 12-3s6 3 12 3c14 0 30-24 26-46-4-24-28-24-38-16z" fill="#d94a3d"/><path d="M60 38c0-10 4-18 10-22" fill="none"/><path d="M64 28c8-10 22-9 25-4-6 9-18 9-25 4z" fill="#5aa04a"/><path d="M38 56c0-6 4-10 8-11" fill="none" stroke="#f3a197" stroke-width="4"/>',
    bread: '<circle cx="60" cy="62" r="42" fill="#d79a52"/><circle cx="60" cy="62" r="22" fill="#ecc483"/><g fill="#a8692c" stroke="none"><circle cx="52" cy="54" r="2.4"/><circle cx="60" cy="50" r="2.4"/><circle cx="68" cy="54" r="2.4"/><circle cx="50" cy="63" r="2.4"/><circle cx="60" cy="62" r="2.4"/><circle cx="70" cy="63" r="2.4"/><circle cx="55" cy="71" r="2.4"/><circle cx="65" cy="71" r="2.4"/></g><path d="M28 48c4-8 10-14 18-17M94 76c-4 8-10 13-18 16" fill="none" stroke="#f0c98d" stroke-width="4"/>',
    milk: '<path d="M46 18h28v14l9 14v54a6 6 0 0 1-6 6H43a6 6 0 0 1-6-6V46l9-14z" fill="#fff"/><path d="M46 18h28v9H46z" fill="#4c7fd1"/><path d="M37 62h46v24H37z" fill="#cfe0f7"/><path d="M50 74h20" fill="none"/>',
    egg: '<ellipse cx="60" cy="64" rx="31" ry="40" fill="#fbf1df"/><path d="M44 50c2-8 7-14 13-17" fill="none" stroke="#fff" stroke-width="5"/>',
    grapes: '<path d="M60 14v14" fill="none"/><path d="M62 22c8-8 22-8 26-2-8 8-18 8-26 2z" fill="#5aa04a"/><g fill="#7b4fa0"><circle cx="46" cy="40" r="11"/><circle cx="68" cy="40" r="11"/><circle cx="57" cy="57" r="11"/><circle cx="35" cy="56" r="10"/><circle cx="79" cy="56" r="10"/><circle cx="46" cy="73" r="10"/><circle cx="68" cy="73" r="10"/><circle cx="57" cy="89" r="10"/></g>',
    melon: '<ellipse cx="60" cy="64" rx="48" ry="31" fill="#e7c64c"/><path d="M24 54c22-6 50-6 72 0M18 66c26-4 58-4 84 0M24 76c22 5 50 5 72 0" fill="none" stroke="#b59420" stroke-width="2.5"/><path d="M106 62c4-6 6-10 4-14" fill="none"/>',
    tea: '<path d="M22 54h76c0 26-17 40-38 40S22 80 22 54z" fill="#fff"/><path d="M30 64c10 6 20-6 30 0s20 6 30 0" fill="none" stroke="#2f6fc0" stroke-width="3"/><path d="M42 94h36" fill="none"/><path d="M48 42c-4-6 4-10 0-16M60 40c-4-6 4-10 0-16M72 42c-4-6 4-10 0-16" fill="none" stroke="#8a93a8" stroke-width="2.5"/>',
    water: '<path d="M34 22h52l-7 80H41z" fill="#eef5fd"/><path d="M37.6 50h44.8L79 102H41z" fill="#8ec3ee"/><path d="M46 62v26" fill="none" stroke="#fff" stroke-width="4"/>',

    cat: '<path d="M28 98V52l9-30 18 17h10l18-17 9 30v46z" fill="#f0a64a"/><path d="M37 32l7 13M83 32l-7 13" fill="none" stroke="#e2873a"/><g fill="#27304a" stroke="none"><ellipse cx="47" cy="62" rx="4" ry="6"/><ellipse cx="73" cy="62" rx="4" ry="6"/></g><path d="M56 74h8l-4 5z" fill="#e5737c"/><path d="M60 79v5M60 84c-3 4-8 4-10 1M60 84c3 4 8 4 10 1M44 76l-16-3M44 81l-16 3M76 76l16-3M76 81l16 3" fill="none" stroke-width="2.5"/>',
    dog: '<ellipse cx="60" cy="64" rx="28" ry="32" fill="#c98d5a"/><path d="M34 40c-14 2-18 26-10 38 6-2 10-12 12-22zM86 40c14 2 18 26 10 38-6-2-10-12-12-22z" fill="#8a5a33"/><ellipse cx="60" cy="80" rx="14" ry="11" fill="#e6bf94"/><g fill="#27304a" stroke="none"><circle cx="49" cy="58" r="4"/><circle cx="71" cy="58" r="4"/><ellipse cx="60" cy="74" rx="6" ry="4.5"/></g><path d="M60 78v6M54 86c3 3 9 3 12 0" fill="none" stroke-width="2.5"/>',
    horse: '<path d="M40 104V64c0-24 14-40 34-42l6-10 5 11c10 6 16 18 18 31 1 6-1 10-6 11l-12-2-13 13v30z" fill="#9b6a43"/><path d="M74 22c-14 4-26 18-28 40l8-6c0-14 6-26 20-34z" fill="#5a3a22"/><circle cx="80" cy="42" r="3.2" fill="#27304a" stroke="none"/><path d="M95 62h-2" fill="none" stroke-width="4"/>',
    cow: '<path d="M34 34c-8-4-14-12-14-18 8 0 14 6 18 12M86 34c8-4 14-12 14-18-8 0-14 6-18 12" fill="#e9d9b8"/><rect x="34" y="28" width="52" height="66" rx="24" fill="#fff"/><path d="M36 44c8 0 14 6 12 14-6 2-12-2-13-8zM84 50c-6-2-12 4-10 10 6 1 10-3 10-10z" fill="#3a3f4e"/><ellipse cx="60" cy="84" rx="20" ry="13" fill="#f0b1b6"/><g fill="#27304a" stroke="none"><circle cx="48" cy="60" r="3.6"/><circle cx="72" cy="60" r="3.6"/><circle cx="53" cy="84" r="2.6"/><circle cx="67" cy="84" r="2.6"/></g>',
    bird: '<ellipse cx="56" cy="64" rx="32" ry="24" fill="#4c8fd6"/><circle cx="80" cy="48" r="16" fill="#4c8fd6"/><path d="M95 46l14 5-14 5z" fill="#f2a33a"/><path d="M40 62c10-2 22 2 26 12-12 4-22 0-26-12z" fill="#2f6fc0"/><path d="M24 58l-12-8 2 16z" fill="#2f6fc0"/><circle cx="84" cy="45" r="3" fill="#27304a" stroke="none"/><path d="M50 88v12M62 88v12M46 100h8M58 100h8" fill="none" stroke="#f2a33a"/>',
    fish: '<path d="M18 60c16-24 52-28 72 0-20 28-56 24-72 0z" fill="#f08a3c"/><path d="M90 60l20-18v36z" fill="#f08a3c"/><path d="M50 40c6 6 8 14 6 20M52 80c4-4 6-10 4-16" fill="none" stroke="#c9631f" stroke-width="2.5"/><circle cx="34" cy="56" r="3.6" fill="#27304a" stroke="none"/>',
    sheep: '<g fill="#fff"><circle cx="40" cy="56" r="14"/><circle cx="58" cy="48" r="15"/><circle cx="76" cy="56" r="14"/><circle cx="48" cy="72" r="14"/><circle cx="70" cy="72" r="14"/></g><rect x="44" y="84" width="7" height="18" fill="#3a3f4e"/><rect x="66" y="84" width="7" height="18" fill="#3a3f4e"/><ellipse cx="92" cy="52" rx="11" ry="14" fill="#3a3f4e"/><circle cx="95" cy="48" r="2.6" fill="#fff" stroke="none"/>',
    chicken: '<path d="M30 66c0-20 14-34 32-34 6-12 22-12 24 0 10 6 14 18 12 30-2 22-18 34-36 34S30 86 30 66z" fill="#fff"/><path d="M66 28c0-8 6-14 10-10 4-4 10 0 8 8z" fill="#d94a3d"/><path d="M96 54l12 5-12 5z" fill="#f2a33a"/><path d="M94 66c2 6-2 10-6 8" fill="#d94a3d"/><circle cx="86" cy="50" r="3" fill="#27304a" stroke="none"/><path d="M42 70c8-2 18 2 22 10-10 4-18 0-22-10z" fill="#ece6da"/><path d="M54 100v10M70 100v10" fill="none" stroke="#f2a33a"/>',

    house: '<rect x="28" y="54" width="64" height="48" fill="#ecd7aa"/><path d="M18 58l42-36 42 36z" fill="#c4473a"/><rect x="52" y="72" width="16" height="30" fill="#8a5a33"/><rect x="34" y="64" width="12" height="12" fill="#cfe6fb"/><rect x="74" y="64" width="12" height="12" fill="#cfe6fb"/>',
    door: '<rect x="34" y="14" width="52" height="92" rx="3" fill="#a8693c"/><rect x="42" y="24" width="36" height="28" rx="2" fill="#b97b4c"/><rect x="42" y="60" width="36" height="36" rx="2" fill="#b97b4c"/><circle cx="76" cy="58" r="4" fill="#e3b341"/><path d="M26 106h68" fill="none"/>',
    window: '<rect x="22" y="20" width="76" height="78" fill="#fff"/><rect x="28" y="26" width="64" height="66" fill="#cfe6fb"/><path d="M60 26v66M28 59h64" fill="none"/><path d="M36 50c6-10 14-14 18-14" fill="none" stroke="#fff" stroke-width="4"/><path d="M16 98h88" fill="none" stroke-width="4"/>',
    chair: '<path d="M38 16h12v52H38zM38 60h48v10H38z" fill="#c78a4a"/><path d="M40 70v34M84 70v34M50 70v26M76 70v26" fill="none" stroke-width="4"/><path d="M40 28h10M40 42h10" fill="none" stroke="#9c6630"/>',
    table: '<path d="M14 44h92l-6 10H20z" fill="#c78a4a"/><path d="M24 54v50M96 54v50M36 54v40M84 54v40" fill="none" stroke-width="4"/><rect x="48" y="30" width="18" height="14" rx="2" fill="#4c8fd6"/>',
    bed: '<path d="M16 50v54M104 70v34" fill="none" stroke-width="5"/><rect x="16" y="70" width="88" height="20" fill="#c78a4a"/><rect x="22" y="56" width="24" height="14" rx="6" fill="#fff"/><path d="M42 58h62v14H42z" fill="#6aa5e8"/><path d="M50 58v14M64 58v14M78 58v14M92 58v14" fill="none" stroke="#4a86cf" stroke-width="2.5"/>',
    lamp: '<path d="M40 18h40l14 40H26z" fill="#f2c94c"/><path d="M60 58v34" fill="none" stroke-width="4"/><path d="M38 100c0-8 10-10 22-10s22 2 22 10z" fill="#3a3f4e"/><path d="M50 30h20" fill="none" stroke="#fff3c4" stroke-width="4"/>',
    key: '<circle cx="36" cy="60" r="18" fill="#e3b341"/><circle cx="36" cy="60" r="7" fill="#fff"/><path d="M54 54h54v12H54z" fill="#e3b341"/><path d="M86 66v12h8V66M100 66v8h6v-8" fill="#e3b341"/>',

    book: '<path d="M60 30c-12-8-30-10-44-6v70c14-4 32-2 44 6z" fill="#fff"/><path d="M60 30c12-8 30-10 44-6v70c-14-4-32-2-44 6z" fill="#fff"/><path d="M16 24v70c14-4 32-2 44 6 12-8 30-10 44-6V24" fill="none"/><path d="M60 30v70" fill="none"/><path d="M26 42c8-2 18-1 26 2M26 54c8-2 18-1 26 2M26 66c8-2 18-1 26 2M68 44c8-3 18-4 26-2M68 56c8-3 18-4 26-2M68 68c8-3 18-4 26-2" fill="none" stroke="#9dbbe0" stroke-width="2.5"/><path d="M16 94v8c14-4 32-2 44 6 12-8 30-10 44-6v-8" fill="#2f6fc0"/>',
    pen: '<path d="M30 96l8-22 58-58 14 14-58 58z" fill="#dfe9f5"/><path d="M84 28l14 14 6-6c4-4 4-10 0-14s-10-4-14 0z" fill="#1f3a93"/><path d="M30 96l8-22 14 14z" fill="#b8bcc4"/><path d="M30 96l3-9 6 6z" fill="#27304a"/><path d="M50 70l38-38" fill="none" stroke="#1f3a93" stroke-width="2.5"/>',
    bag: '<path d="M40 34c0-12 8-18 20-18s20 6 20 18" fill="none" stroke-width="5"/><rect x="26" y="32" width="68" height="74" rx="14" fill="#2e8a6a"/><rect x="38" y="68" width="44" height="28" rx="6" fill="#3aa580"/><path d="M38 76h44" fill="none"/><path d="M26 54h68" fill="none" stroke="#226b52"/>',
    clock: '<circle cx="60" cy="62" r="42" fill="#fff"/><circle cx="60" cy="62" r="42" fill="none" stroke="#d94a3d" stroke-width="6"/><path d="M60 62V36M60 62l18 10" fill="none" stroke-width="4"/><g fill="#27304a" stroke="none"><circle cx="60" cy="28" r="2.5"/><circle cx="94" cy="62" r="2.5"/><circle cx="60" cy="96" r="2.5"/><circle cx="26" cy="62" r="2.5"/><circle cx="60" cy="62" r="4"/></g>',
    ball: '<circle cx="60" cy="60" r="42" fill="#fff"/><path d="M60 44l15 11-6 18H51l-6-18z" fill="#27304a"/><path d="M60 44V22M75 55l20-8M69 73l12 18M51 73L39 91M45 55l-20-8" fill="none"/><path d="M47 20l13 2 13-2M96 40l-1 7 4 12M93 86l-12 5-2 12M27 86l12 5 2 12M24 40l1 7-4 12" fill="none" stroke-width="2.5"/>',
    pencil: '<path d="M26 100l6-22 62-62 16 16-62 62z" fill="#f2c94c"/><path d="M88 22l16 16 6-6c3-3 3-8 0-11l-5-5c-3-3-8-3-11 0z" fill="#e5737c"/><path d="M82 28l16 16" fill="none" stroke-width="5" stroke="#b8bcc4"/><path d="M26 100l6-22 16 16z" fill="#ecd7aa"/><path d="M26 100l2.6-9.5 7 7z" fill="#27304a"/>',
    ruler: '<rect x="10" y="44" width="100" height="32" rx="3" fill="#f2d06b"/><path d="M20 44v12M30 44v8M40 44v12M50 44v8M60 44v16M70 44v8M80 44v12M90 44v8M100 44v12" fill="none" stroke-width="2.5"/>',
    desk: '<path d="M18 40l84-8v14l-84 8z" fill="#2e8a6a"/><path d="M24 54v48M96 46v56" fill="none" stroke-width="5"/><path d="M24 74h72" fill="none" stroke-width="4"/><rect x="40" y="26" width="26" height="8" rx="2" transform="rotate(-5 53 30)" fill="#4c8fd6"/>'
  };

  function svg(id, label) {
    return '<svg class="pic" viewBox="0 0 120 120" role="img" aria-label="' + label + '" ' +
      'stroke="#27304a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' + P[id] + "</svg>";
  }

  var TOPICS = [
    { id: "food", uz: "Ovqat", note: "Dasturxon ustidagi narsalar", words: [
      ["apple", "olma", "I eat an apple.", "Men olma yeyman."],
      ["bread", "non", "We buy bread every day.", "Biz har kuni non olamiz."],
      ["milk", "sut", "The milk is cold.", "Sut sovuq."],
      ["egg", "tuxum", "I have one egg.", "Menda bitta tuxum bor."],
      ["grapes", "uzum", "The grapes are sweet.", "Uzum shirin."],
      ["melon", "qovun", "This melon is big.", "Bu qovun katta."],
      ["tea", "choy", "My mother drinks tea.", "Onam choy ichadi."],
      ["water", "suv", "Can I have some water?", "Menga suv bera olasizmi?"]
    ] },
    { id: "animals", uz: "Hayvonlar", note: "Hovlida va dalada", words: [
      ["cat", "mushuk", "The cat is on the chair.", "Mushuk stul ustida."],
      ["dog", "it", "My dog likes to run.", "Itim yugurishni yaxshi koʻradi."],
      ["horse", "ot", "The horse is fast.", "Ot tez yuguradi."],
      ["cow", "sigir", "The cow gives milk.", "Sigir sut beradi."],
      ["bird", "qush", "A bird is in the tree.", "Daraxtda qush bor."],
      ["fish", "baliq", "The fish can swim.", "Baliq suza oladi."],
      ["sheep", "qoʻy", "The sheep is white.", "Qoʻy oq."],
      ["chicken", "tovuq", "The chicken is in the yard.", "Tovuq hovlida."]
    ] },
    { id: "home", uz: "Uy", note: "Xonadagi narsalar", words: [
      ["house", "uy", "This is my house.", "Bu mening uyim."],
      ["door", "eshik", "Please close the door.", "Iltimos, eshikni yoping."],
      ["window", "deraza", "Open the window, please.", "Derazani oching, iltimos."],
      ["chair", "stul", "Sit on the chair.", "Stulga oʻtiring."],
      ["table", "stol", "The book is on the table.", "Kitob stol ustida."],
      ["bed", "karavot", "I go to bed at ten.", "Men soat oʻnda yotaman."],
      ["lamp", "chiroq", "Turn on the lamp.", "Chiroqni yoqing."],
      ["key", "kalit", "I lost my key.", "Men kalitimni yoʻqotdim."]
    ] },
    { id: "school", uz: "Maktab", note: "Sumkadagi va sinfdagi narsalar", words: [
      ["book", "kitob", "I read a book.", "Men kitob oʻqiyman."],
      ["pen", "ruchka", "I write with a pen.", "Men ruchka bilan yozaman."],
      ["bag", "sumka", "My bag is green.", "Sumkam yashil."],
      ["clock", "soat", "The clock is on the wall.", "Soat devorda."],
      ["ball", "toʻp", "Kick the ball!", "Toʻpni tep!"],
      ["pencil", "qalam", "I need a pencil.", "Menga qalam kerak."],
      ["ruler", "chizgʻich", "My ruler is long.", "Chizgʻichim uzun."],
      ["desk", "parta", "I sit at my desk.", "Men partamda oʻtiraman."]
    ] }
  ];

  var ALL = [];
  TOPICS.forEach(function (t) {
    t.words = t.words.map(function (w) {
      var o = { en: w[0], uz: w[1], sen: w[2], senUz: w[3], topic: t.id };
      ALL.push(o);
      return o;
    });
  });

  window.SZ = window.SZ || {};
  window.SZ.TOPICS = TOPICS;
  window.SZ.WORDS = ALL;
  window.SZ.picture = function (w) { return svg(w.en, "Rasm: " + w.uz); };
})();
