"use client";

import { useEffect, useRef } from "react";

// Qishki effekt: sahifa ustida yengil qor yogʻadi.
// Faqat qishda (1-dekabr — 28/29-fevral) koʻrinadi, bosishlarga xalaqit bermaydi,
// "kamroq harakat" sozlamasi yoqilgan boʻlsa va yashirin varaqda ishlamaydi.
const isWinter = (d = new Date()) => [11, 0, 1].includes(d.getMonth());

export default function Snow() {
  const ref = useRef(null);

  useEffect(() => {
    if (!isWinter()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let flakes = [];
    let frame = 0;
    let last = performance.now();

    const make = (top) => ({
      x: Math.random() * w,
      y: top ? -10 - Math.random() * h * 0.2 : Math.random() * h,
      r: 1.2 + Math.random() * 2.6,
      speed: 0.35 + Math.random() * 0.9,
      drift: 0.3 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.55 + Math.random() * 0.4,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Telefonda qor kamroq — sekinlashmasligi uchun
      const count = Math.round(Math.min(110, (w * h) / 14000));
      flakes = Array.from({ length: count }, () => make(false));
    };

    const draw = (now) => {
      const dt = Math.min((now - last) / 16.7, 3);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += 0.01 * dt;
        f.y += f.speed * dt;
        f.x += Math.sin(f.phase) * f.drift * 0.5 * dt;
        if (f.y > h + 10) Object.assign(f, make(true));
        if (f.x > w + 10) f.x = -10;
        if (f.x < -10) f.x = w + 10;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        // Oq fonda ham koʻrinishi uchun yengil koʻk soya
        ctx.shadowColor = "rgba(30, 58, 110, 0.35)";
        ctx.shadowBlur = 3;
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
