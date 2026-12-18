(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const TOTAL = 8;
  const START = new Date(2023, 11, 19); // 19 Dec 2023
  const PHONE_TEXT = "I like you 🙈\nIf you smile, it will count as a yes.";

  /* ------------------------------------------------------------------ */
  /*  Bears (original characters drawn in SVG)                           */
  /* ------------------------------------------------------------------ */
  const LOOK = {
    kaju:     { fur: "#bb855b", line: "#8a5b3a", muzzle: "#f3dfc6", ear: "#e2a98e", belly: "#e9c9a5" },
    kishmish: { fur: "#fffaf2", line: "#dcc6ab", muzzle: "#ffffff", ear: "#ffc7d5", belly: "#fff0f3" },
  };
  const INK = "#4a3020";

  const FACES = {
    happy: `
      <circle cx="44" cy="54" r="3.8" fill="${INK}"/><circle cx="45.2" cy="52.8" r="1.1" fill="#fff"/>
      <circle cx="76" cy="54" r="3.8" fill="${INK}"/><circle cx="77.2" cy="52.8" r="1.1" fill="#fff"/>
      <path d="M60 67 v3 M54 71 Q57 75 60 70.5 Q63 75 66 71" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    surprised: `
      <circle cx="44" cy="54" r="4.2" fill="${INK}"/><circle cx="45.4" cy="52.6" r="1.3" fill="#fff"/>
      <circle cx="76" cy="54" r="4.2" fill="${INK}"/><circle cx="77.4" cy="52.6" r="1.3" fill="#fff"/>
      <ellipse cx="60" cy="74" rx="3" ry="3.6" fill="#c2556a"/>`,
    smile: `
      <path d="M38 56 Q44 48 50 56" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M70 56 Q76 48 82 56" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M52 70 Q60 84 68 70 Z" fill="#c2556a" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M55.5 76 Q60 79.5 64.5 76" fill="#ff8fa6"/>`,
    sad1: `
      <path d="M37 47 L49 44" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M71 44 L83 47" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="44" cy="55" r="3.8" fill="${INK}"/><circle cx="45.2" cy="53.8" r="1.1" fill="#fff"/>
      <circle cx="76" cy="55" r="3.8" fill="${INK}"/><circle cx="77.2" cy="53.8" r="1.1" fill="#fff"/>
      <path d="M54 75 Q60 72 66 75" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    sad2: `
      <path d="M36 49 L49 43" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M71 43 L84 49" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="44" cy="56" r="5" fill="${INK}"/><circle cx="45.8" cy="54.2" r="1.8" fill="#fff"/><circle cx="42.6" cy="58" r="0.9" fill="#fff"/>
      <circle cx="76" cy="56" r="5" fill="${INK}"/><circle cx="77.8" cy="54.2" r="1.8" fill="#fff"/><circle cx="74.6" cy="58" r="0.9" fill="#fff"/>
      <path d="M53 77 Q60 70 67 77" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    sad3: `
      <path d="M36 49 L49 43" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M71 43 L84 49" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="44" cy="56" r="5.4" fill="${INK}"/><circle cx="46" cy="54" r="2" fill="#fff"/><circle cx="42.4" cy="58.2" r="1" fill="#fff"/>
      <circle cx="76" cy="56" r="5.4" fill="${INK}"/><circle cx="78" cy="54" r="2" fill="#fff"/><circle cx="74.4" cy="58.2" r="1" fill="#fff"/>
      <path class="tear" d="M40 62 Q37 67 40 69 Q43 67 40 62 Z" fill="#7cc4ff"/>
      <path d="M52 78 Q56 73 60 75 Q64 73 68 78" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    crying: `
      <path d="M36 48 L49 44" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M71 44 L84 48" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M38 54 Q44 59 50 54" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M70 54 Q76 59 82 54" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path class="tear" d="M41 59 Q38 64 41 66 Q44 64 41 59 Z" fill="#7cc4ff"/>
      <path class="tear t2" d="M79 59 Q76 64 79 66 Q82 64 79 59 Z" fill="#7cc4ff"/>
      <path d="M51 80 Q60 69 69 80 Q60 77 51 80 Z" fill="#c2556a" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`,
  };

  function bearSVG(who) {
    const c = LOOK[who];
    const bow = who === "kishmish"
      ? `<g transform="translate(82 18) rotate(18)">
           <path d="M0 0 L-11 -7 L-11 7 Z M0 0 L11 -7 L11 7 Z" fill="#ff7fa3" stroke="#e04a7a" stroke-width="1.4" stroke-linejoin="round"/>
           <circle r="3.6" fill="#ff5c8a"/>
         </g>`
      : "";
    return `
<svg viewBox="0 0 140 150" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="60" cy="146" rx="40" ry="4" fill="rgba(122,53,82,0.12)"/>
  <ellipse cx="44" cy="139" rx="13" ry="8" fill="${c.fur}" stroke="${c.line}" stroke-width="2"/>
  <ellipse cx="76" cy="139" rx="13" ry="8" fill="${c.fur}" stroke="${c.line}" stroke-width="2"/>
  <ellipse cx="60" cy="111" rx="33" ry="28" fill="${c.fur}" stroke="${c.line}" stroke-width="2"/>
  <ellipse cx="60" cy="115" rx="19" ry="16" fill="${c.belly}"/>
  <ellipse cx="29" cy="108" rx="9" ry="14" transform="rotate(22 29 108)" fill="${c.fur}" stroke="${c.line}" stroke-width="2"/>
  <circle cx="25" cy="25" r="14" fill="${c.fur}" stroke="${c.line}" stroke-width="2"/>
  <circle cx="25" cy="25" r="7" fill="${c.ear}"/>
  <circle cx="95" cy="25" r="14" fill="${c.fur}" stroke="${c.line}" stroke-width="2"/>
  <circle cx="95" cy="25" r="7" fill="${c.ear}"/>
  <ellipse cx="60" cy="56" rx="44" ry="37" fill="${c.fur}" stroke="${c.line}" stroke-width="2"/>
  ${bow}
  <g class="blush">
    <ellipse cx="32" cy="67" rx="7.5" ry="4.2" fill="#ff8fab" opacity="0.65"/>
    <ellipse cx="88" cy="67" rx="7.5" ry="4.2" fill="#ff8fab" opacity="0.65"/>
  </g>
  <ellipse cx="60" cy="69" rx="16" ry="11.5" fill="${c.muzzle}"/>
  <ellipse cx="60" cy="63.5" rx="5.6" ry="4" fill="${INK}"/>
  <g class="face">${FACES.happy}</g>
  <g class="arm">
    <g class="item racket">
      <path d="M99 94 L110 70" stroke="#9a7158" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M110 70 L113 64" stroke="#ff6f98" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="117" cy="51" rx="11" ry="15" transform="rotate(20 117 51)" fill="rgba(255,255,255,0.6)" stroke="#ff6f98" stroke-width="3"/>
      <path d="M110 46 L124 52 M109 52 L122 58 M112 40 L125 46 M113 39 L108 57 M118 40 L113 62 M123 43 L118 63" stroke="#ffb3c8" stroke-width="0.9"/>
    </g>
    <g class="item phone">
      <g transform="rotate(-12 108 74)">
        <rect x="97" y="56" width="24" height="38" rx="5" fill="#3b2a33"/>
        <rect x="99.5" y="60" width="19" height="29" rx="2.5" fill="#fff0f5"/>
        <path d="M109 80 C 103 76, 103 71, 106 70 C 107.6 69.5, 109 70.6, 109 72 C 109 70.6, 110.4 69.5, 112 70 C 115 71, 115 76, 109 80 Z" fill="#ff5c8a"/>
      </g>
    </g>
    <g class="item heart">
      <path d="M108 96 C 94 87, 92 76, 99.5 72.5 C 103.5 70.8, 107 73, 108 76 C 109 73, 112.5 70.8, 116.5 72.5 C 124 76, 122 87, 108 96 Z" fill="#ff5c8a" stroke="#e04a7a" stroke-width="2"/>
    </g>
    <ellipse cx="92" cy="101" rx="9" ry="14" transform="rotate(-48 92 101)" fill="${c.fur}" stroke="${c.line}" stroke-width="2"/>
  </g>
</svg>`;
  }

  const bears = {
    kishmish: $("#kishmish"),
    kaju: $("#kaju"),
  };
  for (const [who, el] of Object.entries(bears)) {
    $(".bear-art", el).innerHTML = bearSVG(who);
  }

  function mood(who, m, { blush = false } = {}) {
    const el = bears[who];
    $(".face", el).innerHTML = FACES[m] || FACES.happy;
    el.classList.toggle("blushing", blush);
  }
  const hold = (who, item) => (bears[who].dataset.hold = item);
  function say(who, text) {
    const el = bears[who];
    const b = $(".bubble", el);
    if (text) { b.textContent = text; el.classList.add("talking"); }
    else el.classList.remove("talking");
  }
  function swing(who) {
    const el = bears[who];
    el.classList.remove("swing", "hop");
    void el.offsetWidth; // restart animation
    el.classList.add("swing", "hop");
    setTimeout(() => el.classList.remove("swing", "hop"), 450);
  }

  /* ------------------------------------------------------------------ */
  /*  Badminton rally                                                    */
  /* ------------------------------------------------------------------ */
  const court = $("#court");
  const shuttle = $("#shuttle");
  const rally = { on: false, from: "kishmish", raf: 0, timer: 0 };
  const HEAD = { x: 117 / 140, y: 51 / 150 };

  function racketPoint(who) {
    const r = $(".bear-art", bears[who]).getBoundingClientRect();
    const c = court.getBoundingClientRect();
    const fx = who === "kaju" ? 1 - HEAD.x : HEAD.x;
    return { x: r.left - c.left + r.width * fx, y: r.top - c.top + r.width * HEAD.y };
  }

  function placeShuttle(x, y, angle) {
    shuttle.style.transform = `translate(${x}px, ${y}px) rotate(${angle}rad)`;
  }

  function hit() {
    if (!rally.on) return;
    const from = rally.from;
    const to = from === "kishmish" ? "kaju" : "kishmish";
    const p0 = racketPoint(from);
    const p1 = racketPoint(to);
    const h = Math.max(50, court.clientHeight * 0.5);
    const dur = 1150 + Math.random() * 250;
    const t0 = performance.now();
    let swung = false;

    const step = (now) => {
      if (!rally.on) return;
      const t = Math.min(1, (now - t0) / dur);
      const x = p0.x + (p1.x - p0.x) * t;
      const y = p0.y + (p1.y - p0.y) * t - 4 * h * t * (1 - t);
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y - 4 * h * (1 - 2 * t);
      placeShuttle(x, y, Math.atan2(dy, dx));
      if (!swung && t > 1 - 230 / dur) { swing(to); swung = true; }
      if (t >= 1) { rally.from = to; hit(); return; }
      rally.raf = requestAnimationFrame(step);
    };
    rally.raf = requestAnimationFrame(step);
  }

  function startRally() {
    if (rally.on) return;
    hold("kishmish", "racket");
    hold("kaju", "racket");
    shuttle.classList.remove("floating");
    rally.on = true;
    clearTimeout(rally.timer);
    // wait for bears to walk back into place before serving
    rally.timer = setTimeout(() => {
      if (!rally.on) return;
      shuttle.classList.add("on");
      swing(rally.from);
      hit();
    }, 500);
  }

  function stopRally({ freeze = false } = {}) {
    rally.on = false;
    clearTimeout(rally.timer);
    cancelAnimationFrame(rally.raf);
    if (freeze) {
      const w = court.clientWidth;
      placeShuttle(w / 2, court.clientHeight * 0.18, 0);
      shuttle.classList.add("on", "floating");
    } else {
      shuttle.classList.remove("on", "floating");
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Scenes for each slide                                              */
  /* ------------------------------------------------------------------ */
  let noCount = 0;

  function kajuQuestionMood() {
    const steps = ["happy", "sad1", "sad2", "sad3", "crying"];
    const words = ["", "🥺", "😢", "😭", "💔", "💔", "💔"];
    mood("kaju", steps[Math.min(noCount, steps.length - 1)]);
    say("kaju", words[Math.min(noCount, words.length - 1)]);
    bears.kaju.classList.toggle("raining", noCount >= 5);
    bears.kaju.style.setProperty("--droop", 1 - Math.min(noCount, 6) * 0.025);
  }

  let sceneTimers = [];
  const later = (fn, ms) => sceneTimers.push(setTimeout(fn, ms));

  function scene(i) {
    sceneTimers.forEach(clearTimeout);
    sceneTimers = [];
    court.dataset.scene = i;
    court.classList.remove("thoughts", "close", "hug");
    say("kishmish", "");
    say("kaju", "");
    bears.kaju.classList.remove("raining");
    mood("kishmish", "happy");
    mood("kaju", "happy");

    switch (i) {
      case 0:
      case 4:
        startRally();
        break;
      case 1:
        court.classList.add("thoughts");
        startRally();
        break;
      case 2:
        stopRally({ freeze: true });
        hold("kishmish", "racket");
        hold("kaju", "racket");
        later(() => say("kaju", "💍?"), 300);
        later(() => {
          say("kishmish", "🙈");
          mood("kishmish", "surprised", { blush: true });
        }, 1100);
        break;
      case 3:
        stopRally();
        court.classList.add("close");
        hold("kishmish", "phone");
        hold("kaju", "none");
        mood("kishmish", "happy", { blush: true });
        mood("kaju", "surprised");
        break;
      case 5:
        stopRally();
        court.classList.add("close");
        hold("kishmish", "none");
        hold("kaju", "heart");
        mood("kishmish", "surprised");
        break;
      case 6:
        stopRally();
        court.classList.add("close");
        hold("kishmish", "none");
        hold("kaju", "heart");
        kajuQuestionMood();
        break;
      case 7:
        stopRally();
        court.classList.add("hug");
        hold("kishmish", "none");
        hold("kaju", "none");
        mood("kishmish", "smile", { blush: true });
        mood("kaju", "smile", { blush: true });
        break;
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Slides                                                             */
  /* ------------------------------------------------------------------ */
  const screens = $$(".screen");
  const progress = $("#progress");
  progress.innerHTML = "<i></i>".repeat(TOTAL - 2);
  let current = 0;

  function go(i) {
    if (i === current) return;
    const prev = screens[current];
    prev.classList.add("leaving");
    prev.classList.remove("active");
    setTimeout(() => prev.classList.remove("leaving"), 650);
    current = i;
    const next = screens[i];
    next.scrollTop = 0;
    next.classList.add("active");
    document.body.dataset.slide = i;
    $$("i", progress).forEach((d, k) => d.classList.toggle("on", k === i - 1));
    scene(i);
    onEnter(i);
  }

  function onEnter(i) {
    if (i === 3) startPhone();
    if (i === 6) resetQuestion();
    if (i === 7) celebrate();
  }

  $$(".next").forEach((b) => b.addEventListener("click", () => go(current + 1)));

  // Envelope
  const envelope = $("#envelope");
  envelope.addEventListener("click", () => {
    if (envelope.classList.contains("open")) return;
    envelope.classList.add("open");
    setTimeout(() => go(1), 1500);
  });

  /* ---------- phone slide ---------- */
  const typed = $("#typed");
  const revealBtn = $("#revealBtn");
  const smiled = $("#smiled");
  const phoneNext = $("#phoneNext");
  let typeTimer = 0;

  function startPhone() {
    clearTimeout(typeTimer);
    typed.textContent = "";
    typed.classList.remove("done");
    revealBtn.classList.add("hidden");
    smiled.classList.remove("show");
    phoneNext.classList.add("hidden");
    const chars = [...PHONE_TEXT];
    let k = 0;
    const tick = () => {
      if (current !== 3) return;
      typed.textContent += chars[k++];
      if (k < chars.length) typeTimer = setTimeout(tick, chars[k - 1] === "\n" ? 450 : 55);
      else {
        typed.classList.add("done");
        typeTimer = setTimeout(() => revealBtn.classList.remove("hidden"), 600);
      }
    };
    typeTimer = setTimeout(tick, 900);
  }

  revealBtn.addEventListener("click", () => {
    revealBtn.classList.add("hidden");
    mood("kaju", "smile", { blush: true });
    say("kaju", "😊");
    sparkles(bears.kaju);
    smiled.classList.add("show");
    setTimeout(() => phoneNext.classList.remove("hidden"), 900);
  });

  function sparkles(el) {
    const c = court.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    for (let k = 0; k < 10; k++) {
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = k % 3 ? "✨" : "💗";
      s.style.left = r.left - c.left + r.width / 2 + "px";
      s.style.top = r.top - c.top + r.height * 0.35 + "px";
      const a = (Math.PI * 2 * k) / 10;
      s.style.setProperty("--sx", Math.cos(a) * 60 + "px");
      s.style.setProperty("--sy", Math.sin(a) * 50 - 20 + "px");
      court.appendChild(s);
      setTimeout(() => s.remove(), 1100);
    }
  }

  /* ---------- question ---------- */
  const yesBtn = $("#yesBtn");
  const noBtn = $("#noBtn");
  const MAX_NO = 6;

  function sizeButtons() {
    const yes = Math.min(1.25 * (1 + 0.32 * noCount), 3.4);
    yesBtn.style.fontSize = yes + "rem";
    const no = 1.1 * (1 - 0.15 * noCount);
    noBtn.style.fontSize = Math.max(no, 0.2) + "rem";
    noBtn.style.padding = `${0.6 * (1 - noCount / MAX_NO) + 0.1}em ${1.4 * (1 - noCount / MAX_NO) + 0.3}em`;
    noBtn.classList.toggle("hidden", noCount >= MAX_NO);
  }

  function resetQuestion() {
    noCount = 0;
    sizeButtons();
  }

  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    noCount = Math.min(noCount + 1, MAX_NO);
    sizeButtons();
    kajuQuestionMood();
    noBtn.classList.remove("shake");
    void noBtn.offsetWidth;
    noBtn.classList.add("shake");
  });

  yesBtn.addEventListener("click", () => go(7));

  /* ---------- celebration ---------- */
  const confetti = $("#confetti");
  let confettiTimer = 0;
  const BITS = ["💖", "💕", "🏸", "💗", "✨", "🌸", "💞"];

  function piece() {
    const p = document.createElement("span");
    p.className = "piece";
    p.textContent = BITS[(Math.random() * BITS.length) | 0];
    p.style.left = Math.random() * 100 + "vw";
    p.style.fontSize = 14 + Math.random() * 18 + "px";
    p.style.setProperty("--dx", (Math.random() - 0.5) * 120 + "px");
    p.style.setProperty("--rot", (Math.random() - 0.5) * 720 + "deg");
    p.style.animationDuration = 3 + Math.random() * 3 + "s";
    p.addEventListener("animationend", () => p.remove());
    confetti.appendChild(p);
  }

  function celebrate() {
    for (let k = 0; k < 45; k++) setTimeout(piece, k * 45);
    clearInterval(confettiTimer);
    confettiTimer = setInterval(() => { if (current === 7) piece(); }, 450);
    if (navigator.vibrate) navigator.vibrate([60, 40, 60]);

    const days = Math.floor((new Date().setHours(0, 0, 0, 0) - START) / 86400000);
    const out = $("#days");
    const t0 = performance.now();
    const run = (now) => {
      const t = Math.min(1, (now - t0) / 1800);
      out.textContent = Math.round(days * (1 - Math.pow(1 - t, 3))).toLocaleString("en-IN");
      if (t < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  }

  $("#replay").addEventListener("click", () => {
    clearInterval(confettiTimer);
    envelope.classList.remove("open");
    go(0);
  });

  /* ------------------------------------------------------------------ */
  /*  Fairy lights                                                       */
  /* ------------------------------------------------------------------ */
  const lights = $("#lights");
  const N = 12;
  for (let k = 0; k < N; k++) {
    const x = (k + 0.5) / N;
    const t = (x * 2) % 1;
    const y = 6 + 88 * t * (1 - t); // matches the quadratic curve of the wire
    const s = document.createElement("span");
    s.className = "star";
    s.textContent = "★";
    s.style.left = x * 100 + "%";
    s.style.top = (y / 44) * 100 + "%";
    s.style.animationDelay = -(Math.random() * 2.4) + "s";
    lights.appendChild(s);
  }

  /* ---------- start ---------- */
  scene(0);
})();
