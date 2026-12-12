"use client";

import { useEffect, useRef, useState } from "react";

// Raqam ekranga chiqqanda 0 dan sanab chiqadi
function Counter({ value, suffix, lang }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (now) => {
          const p = reduce ? 1 : Math.min(Math.max((now - start) / dur, 0), 1);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString(lang === "en" || lang === "zh" ? "en-US" : "ru-RU")}
      {suffix}
    </span>
  );
}

export default function Stats({ c }) {
  const { stats, lang } = c;
  return (
    <section id="results" className="relative border-t border-white/10 bg-navy-900 text-white">
      <div className="grid w-full grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-4 py-10 sm:px-8 lg:px-10 lg:py-14 ${i % 2 === 1 ? "border-l border-white/10" : ""} ${
              i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l" : ""}`}
          >
            <p className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <Counter value={s.value} suffix={s.suffix} lang={lang} />
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55 sm:text-xs">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
