/* BL@CK:LOTUS — interactions */
(() => {
  "use strict";

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- petals / fireflies canvas ---------- */
  const cv = document.getElementById("petals");
  const ctx = cv.getContext("2d");
  let W, H, parts = [];

  function resize() {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
  }
  resize();
  addEventListener("resize", resize);

  const COLORS = ["168,85,247", "255,47,179", "34,228,255"];
  function spawn() {
    return {
      x: Math.random() * W,
      y: H + 20,
      r: Math.random() * 2.2 + 0.6,
      vy: Math.random() * 0.5 + 0.15,
      vx: Math.sin(Math.random() * Math.PI) * 0.3,
      ph: Math.random() * Math.PI * 2,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      a: Math.random() * 0.5 + 0.15
    };
  }
  for (let i = 0; i < 70; i++) {
    const p = spawn();
    p.y = Math.random() * H;
    parts.push(p);
  }

  function tick(t) {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.y -= p.vy;
      p.x += Math.sin(t / 1600 + p.ph) * 0.35 + p.vx * 0.2;
      if (p.y < -20) Object.assign(p, spawn());
      const flicker = 0.55 + 0.45 * Math.sin(t / 300 + p.ph * 3);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},${p.a * flicker})`;
      ctx.shadowColor = `rgba(${p.c},1)`;
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    requestAnimationFrame(tick);
  }
  if (!reduced) requestAnimationFrame(tick);

  /* ---------- hero 3D parallax ---------- */
  const scene = document.getElementById("hero-scene");
  const hero = document.querySelector(".hero");
  if (scene && hero && !reduced) {
    hero.addEventListener("pointermove", (e) => {
      const rx = (e.clientY / innerHeight - 0.5) * -8;
      const ry = (e.clientX / innerWidth - 0.5) * 10;
      scene.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    hero.addEventListener("pointerleave", () => {
      scene.style.transform = "rotateX(0) rotateY(0)";
    });
  }

  /* ---------- card tilt ---------- */
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const b = el.getBoundingClientRect();
      const rx = ((e.clientY - b.top) / b.height - 0.5) * -7;
      const ry = ((e.clientX - b.left) / b.width - 0.5) * 9;
      el.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("shown"), io.unobserve(e.target))),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- FRZ — freeze mode + random freeze frames ---------- */
  const freezeBtn = document.getElementById("freeze-btn");
  const flash = document.getElementById("freeze-flash");
  const heroBg = document.querySelector(".hero-bg");

  function strobeFreeze() {
    heroBg.style.setProperty("--fz-top", ((Math.random() * 40) | 0) + "%");
    heroBg.style.setProperty("--fz-bot", ((Math.random() * 40) | 0) + "%");
    heroBg.classList.add("frozen");
    flash.classList.remove("on");
    void flash.offsetWidth;
    flash.classList.add("on");
    setTimeout(() => heroBg.classList.remove("frozen"), 90 + Math.random() * 140);
  }
  if (!reduced) setInterval(() => Math.random() < 0.45 && strobeFreeze(), 4000);

  freezeBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("freeze");
    freezeBtn.classList.toggle("active", on);
    freezeBtn.textContent = on ? "❄ FRZ·ON" : "❄ FRZ";
    if (on) strobeFreeze();
  });

  /* ---------- ambient drone (WebAudio) ---------- */
  let amb = null;
  const ambBtn = document.getElementById("ambient-btn");
  ambBtn.addEventListener("click", () => {
    if (amb) {
      amb.gain.gain.linearRampToValueAtTime(0.0001, amb.ctx.currentTime + 1.2);
      setTimeout(() => { amb.ctx.close(); amb = null; }, 1300);
      ambBtn.classList.remove("active");
      return;
    }
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.Q.value = 0.8;
    const delay = ctx.createDelay(1.5);
    delay.delayTime.value = 0.55;
    const fb = ctx.createGain();
    fb.gain.value = 0.35;
    filter.connect(gain);
    gain.connect(ctx.destination);
    filter.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(gain);

    const freqs = [55, 55.4, 110, 164.8];
    const oscs = freqs.map((f, i) => {
      const o = ctx.createOscillator();
      o.type = i % 2 ? "triangle" : "sawtooth";
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.5 : 0.22;
      o.connect(g);
      g.connect(filter);
      o.start();
      return o;
    });

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    gain.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 2.5);
    amb = { ctx, gain, oscs, lfo };
    ambBtn.classList.add("active");
  });

  /* ---------- burger ---------- */
  const burger = document.getElementById("burger");
  const links = document.getElementById("nav-links");
  burger.addEventListener("click", () => links.classList.toggle("open"));
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") links.classList.remove("open");
  });
})();
