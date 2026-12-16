"use client";

import { useEffect, useRef } from "react";

// Qishki effekt: sahifa ustida jonli qor yogʻadi.
// - 3 qatlam: uzoqdagi mayda, oʻrtadagi va yaqindagi yirik (biroz xira) parchalar
// - shamol vaqt-vaqti bilan kuchayib-susayadi, har bir parcha oʻzicha chayqaladi
// - sichqoncha yaqinlashsa parchalar chetga suriladi, sahifa aylantirilganda qor ham siljiydi
// Faqat qishda (1-dekabr — 28/29-fevral) koʻrinadi, bosishlarga xalaqit bermaydi,
// "kamroq harakat" sozlamasi yoqilgan boʻlsa va yashirin varaqda ishlamaydi.
const isWinter = (d = new Date()) => [11, 0, 1].includes(d.getMonth());

// Qatlamlar: ulush, oʻlcham, tezlik, shaffoflik, xiralik, sahifa bilan siljish
const LAYERS = [
  { share: 0.5, r: [0.8, 1.6], speed: [0.25, 0.5], alpha: [0.45, 0.7], blur: 0, parallax: 0.05 },
  { share: 0.35, r: [1.6, 2.8], speed: [0.5, 0.95], alpha: [0.65, 0.9], blur: 0, parallax: 0.12 },
  { share: 0.15, r: [3.2, 5.2], speed: [1, 1.6], alpha: [0.55, 0.8], blur: 1.5, parallax: 0.25 },
];

const rand = ([a, b]) => a + Math.random() * (b - a);

// Har bir qatlam uchun bir marta chizilgan parcha (har kadrda soya hisoblamaslik uchun)
function makeSprite(blur) {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const mid = size / 2;
  const core = 14;
  // Oq fonda ham koʻrinishi uchun yengil koʻk soya
  g.shadowColor = "rgba(30, 58, 110, 0.4)";
  g.shadowBlur = 6 + blur * 4;
  const grad = g.createRadialGradient(mid, mid, 0, mid, mid, core);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(blur ? 0.35 : 0.7, "rgba(255,255,255,0.95)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.beginPath();
  g.arc(mid, mid, core, 0, Math.PI * 2);
  g.fill();
  return { img: c, scale: size / (core * 2) };
}

export default function Snow() {
  const ref = useRef(null);

  useEffect(() => {
    if (!isWinter()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const sprites = LAYERS.map((l) => makeSprite(l.blur));
    let w = 0;
    let h = 0;
    let flakes = [];
    let frame = 0;
    let last = performance.now();
    let time = 0;
    let wind = 0;
    let gust = 0;
    let nextGust = 4000 + Math.random() * 5000;
    let scrollY = window.scrollY;
    const mouse = { x: -9999, y: -9999 };

    const make = (layer, top) => {
      const L = LAYERS[layer];
      return {
        layer,
        x: Math.random() * w,
        y: top ? -12 - Math.random() * 40 : Math.random() * h,
        r: rand(L.r),
        speed: rand(L.speed),
        alpha: rand(L.alpha),
        sway: 0.4 + Math.random() * 1.1,
        freq: 0.6 + Math.random() * 1.2,
        phase: Math.random() * Math.PI * 2,
        twinkle: Math.random() * Math.PI * 2,
        pushX: 0,
        pushY: 0,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Telefonda qor kamroq — sekinlashmasligi uchun
      const count = Math.round(Math.min(170, (w * h) / 9000));
      flakes = [];
      LAYERS.forEach((L, i) => {
        for (let k = 0; k < Math.round(count * L.share); k++) flakes.push(make(i, false));
      });
    };

    const draw = (now) => {
      const ms = Math.min(now - last, 50);
      const dt = ms / 16.7;
      last = now;
      time += ms / 1000;

      // Shamol: sekin oʻzgaradigan asosiy oqim + vaqti-vaqti bilan esadigan kuchli shamol
      nextGust -= ms;
      if (nextGust <= 0) {
        gust = (Math.random() < 0.5 ? -1 : 1) * (1.2 + Math.random() * 1.6);
        nextGust = 6000 + Math.random() * 8000;
      }
      gust *= Math.pow(0.985, dt);
      wind = Math.sin(time * 0.13) * 0.45 + Math.sin(time * 0.31 + 1) * 0.25 + gust;

      // Sahifa aylantirilganda qor ham biroz siljiydi (chuqurlik hissi)
      const sy = window.scrollY;
      const scrollDelta = sy - scrollY;
      scrollY = sy;

      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        const L = LAYERS[f.layer];
        const depth = f.layer + 1;
        f.phase += 0.016 * f.freq * dt;
        f.y += f.speed * dt - scrollDelta * L.parallax;
        f.x += (Math.sin(f.phase) * f.sway * 0.45 + wind * (0.35 + depth * 0.3)) * dt;

        // Sichqoncha yaqinida chetga surilish
        const dx = f.x - mouse.x;
        const dy = f.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 10000 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const force = ((100 - d) / 100) * 0.6 * depth;
          f.pushX += (dx / d) * force;
          f.pushY += (dy / d) * force;
        }
        f.pushX *= Math.pow(0.9, dt);
        f.pushY *= Math.pow(0.9, dt);
        f.x += f.pushX * dt;
        f.y += f.pushY * dt;

        if (f.y > h + 14) Object.assign(f, make(f.layer, true));
        else if (f.y < -60) f.y = h + 10;
        if (f.x > w + 14) f.x = -14;
        else if (f.x < -14) f.x = w + 14;

        const s = sprites[f.layer];
        const size = f.r * 2 * s.scale;
        ctx.globalAlpha = f.alpha * (0.85 + Math.sin(time * 2 + f.twinkle) * 0.15);
        ctx.drawImage(s.img, f.x - size / 2, f.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        scrollY = window.scrollY;
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
