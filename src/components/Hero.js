"use client";

import { useEffect, useRef } from "react";
import { GraduationCap, Trophy, Award, Globe, Medal, Plane, ArrowDown, ArrowRight } from "lucide-react";
import { heroResults } from "@/data/site";

const icons = { graduation: GraduationCap, trophy: Trophy, award: Award, globe: Globe, medal: Medal, plane: Plane };

const tile = {
  blue: "from-[#2f7cf6] to-[#1d4fc4] shadow-[#2f7cf6]/40",
  green: "from-[#19b886] to-[#0e8a64] shadow-[#19b886]/40",
  teal: "from-[#14a3a8] to-[#0b7479] shadow-[#14a3a8]/40",
  indigo: "from-[#5b6cf5] to-[#3442c7] shadow-[#5b6cf5]/40",
  emerald: "from-[#3fcf8e] to-[#1a9a62] shadow-[#3fcf8e]/40",
  sky: "from-[#38bdf8] to-[#1683c4] shadow-[#38bdf8]/40",
};

function ResultCard({ item }) {
  const Icon = icons[item.icon] ?? Award;
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className={`relative grid h-[104px] w-[104px] place-items-center rounded-[26px] bg-gradient-to-br ${tile[item.color]} p-3 text-white shadow-2xl ring-1 ring-white/25 xl:h-[120px] xl:w-[120px]`}
      >
        <Icon className="absolute left-3 top-3 h-5 w-5 opacity-80" strokeWidth={2} />
        <span className="mt-4 font-display text-[26px] font-bold leading-none tracking-tight xl:text-[30px]">
          {item.value}
        </span>
      </div>
      <span className="whitespace-nowrap bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-navy-900">
        {item.label}
      </span>
    </div>
  );
}

// Natijalar ellips boʻylab sekin aylanadi
function Orbit() {
  const wrapRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = heroResults.length;
    let size = { w: wrap.clientWidth, h: wrap.clientHeight };
    const ro = new ResizeObserver(() => (size = { w: wrap.clientWidth, h: wrap.clientHeight }));
    ro.observe(wrap);

    let raf;
    let angle0 = -Math.PI / 2 + 0.35;
    let last = performance.now();

    const place = () => {
      const cx = size.w / 2;
      const cy = size.h * 0.5;
      const a = Math.min(size.w * 0.43, 760);
      const b = size.h * 0.47;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const t = angle0 + (i * Math.PI * 2) / n;
        const x = cx + a * Math.cos(t);
        const y = cy + b * Math.sin(t);
        const depth = (Math.sin(t) + 1) / 2; // 0 = orqada (tepada), 1 = oldinda (pastda)
        const scale = 0.72 + depth * 0.28;
        // Markazdan (matn ustidan) oʻtayotganda karta xiralashib, matn ortiga "yashirinadi"
        const side = Math.min(Math.max((Math.abs(Math.cos(t)) - 0.2) / 0.35, 0), 1);
        el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`;
        el.style.opacity = String((0.6 + depth * 0.4) * (0.08 + side * 0.92));
        el.style.filter = side < 1 ? `blur(${(1 - side) * 3}px)` : "";
        el.style.zIndex = String(Math.round(depth * 10));
      });
    };

    const loop = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      angle0 += dt * 0.00006; // tezlik
      place();
      raf = requestAnimationFrame(loop);
    };

    place();
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
      {heroResults.map((item, i) => (
        <div
          key={item.label}
          ref={(el) => (itemRefs.current[i] = el)}
          className="pointer-events-auto absolute left-0 top-0 transition-[filter] will-change-transform hover:brightness-110"
        >
          <ResultCard item={item} />
        </div>
      ))}
    </div>
  );
}

function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute left-1/2 top-[46%] h-[900px] w-[1300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,124,246,0.16),transparent)]" />
      <svg className="absolute left-1/2 top-[46%] h-[1500px] w-[1500px] -translate-x-1/2 -translate-y-1/2" viewBox="0 0 1500 1500">
        <g fill="none" stroke="rgba(255,255,255,0.05)">
          <circle cx="750" cy="750" r="330" />
          <circle cx="750" cy="750" r="520" />
          <circle cx="750" cy="750" r="700" />
        </g>
        <g className="spin-slow" style={{ transformOrigin: "750px 750px" }} fill="none" strokeLinecap="round">
          <circle cx="750" cy="750" r="520" stroke="url(#arc-blue)" strokeWidth="2" strokeDasharray="700 2567" />
          <circle cx="750" cy="750" r="700" stroke="url(#arc-green)" strokeWidth="2" strokeDasharray="900 3498" strokeDashoffset="-1900" />
        </g>
        <g className="spin-slower" style={{ transformOrigin: "750px 750px" }} fill="none" strokeLinecap="round">
          <circle cx="750" cy="750" r="330" stroke="url(#arc-sky)" strokeWidth="1.5" strokeDasharray="380 1693" strokeDashoffset="-900" />
        </g>
        <defs>
          <linearGradient id="arc-blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2f7cf6" stopOpacity="0" />
            <stop offset="1" stopColor="#2f7cf6" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="arc-green" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#19b886" stopOpacity="0" />
            <stop offset="1" stopColor="#19b886" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="arc-sky" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0.7" />
          </linearGradient>
        </defs>
      </svg>
      {/* oʻng tomondagi chizgʻich */}
      <div className="absolute right-0 top-8 hidden h-[calc(100%-4rem)] w-6 flex-col justify-between lg:flex">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className={`ml-auto h-px bg-white/25 ${i % 5 === 0 ? "w-6" : "w-3"}`} />
        ))}
      </div>
      {/* nozik shovqin chiziqlari */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(4,11,30,0.6))]" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Backdrop />
      <Orbit />

      <div className="relative z-20 mx-auto flex min-h-[calc(100svh-72px)] max-w-[1440px] flex-col items-center justify-center px-4 py-20 text-center md:min-h-[820px] lg:px-8">
        <p className="fade-up font-mono text-[11px] uppercase tracking-[0.28em] text-white/55 sm:text-xs">
          Samarqand iqtisodiyot va servis instituti huzuridagi
        </p>

        <h1
          className="fade-up mt-6 font-display text-[clamp(64px,15vw,210px)] font-extrabold leading-[0.88] tracking-[-0.045em]"
          style={{ animationDelay: "80ms" }}
        >
          <span className="bg-gradient-to-b from-white via-white to-white/70 bg-clip-text text-transparent">SAMISI</span>
        </h1>

        <p
          className="fade-up mt-6 text-[clamp(28px,4.2vw,56px)] font-extrabold leading-tight tracking-tight"
          style={{ animationDelay: "160ms" }}
        >
          Akademik <span className="brand-text">litsey.</span>
        </p>

        <p
          className="fade-up mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60 sm:text-xl"
          style={{ animationDelay: "240ms" }}
        >
          Oʻquvchilarni oliy taʼlimga chuqur tayyorlaydigan, natijaga yoʻnaltirilgan zamonaviy taʼlim maskani.
        </p>

        <div
          className="fade-up mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
          style={{ animationDelay: "320ms" }}
        >
          <a
            href="#admission"
            className="inline-flex items-center justify-center gap-3 bg-white px-8 py-5 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-navy-900 transition hover:bg-brand-green hover:text-white"
          >
            <ArrowDown className="h-4 w-4" /> Hujjat topshirish
          </a>
          <a
            href="#directions"
            className="inline-flex items-center justify-center gap-3 border border-white/30 px-8 py-5 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white/5"
          >
            Yoʻnalishlar <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <p className="fade-up mt-5 font-mono text-xs uppercase tracking-[0.22em] text-white/45" style={{ animationDelay: "380ms" }}>
          2026/2027 oʻquv yili · qabul ochiq
        </p>
        <a
          href="#results"
          className="fade-up mt-3 text-base text-white/70 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
          style={{ animationDelay: "420ms" }}
        >
          Barcha natijalarimiz bilan tanishing
        </a>

        {/* Mobil: natijalar lentasi */}
        <div className="mt-12 w-screen overflow-hidden md:hidden" aria-label="Natijalar">
          <div className="marquee flex w-max gap-6 px-4">
            {[...heroResults, ...heroResults].map((item, i) => (
              <div key={i} className="scale-90">
                <ResultCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <nav className="absolute bottom-10 right-10 z-20 hidden text-right 2xl:block" aria-label="Tezkor havolalar">
        {[
          ["Yoʻnalishlar", "#directions"],
          ["Natijalar", "#results"],
          ["Oʻqituvchilar", "#teachers"],
          ["Qabul", "#admission"],
          ["Aloqa", "#contacts"],
        ].map(([label, href]) => (
          <a key={href} href={href} className="block font-display text-lg font-medium uppercase leading-snug tracking-wide text-white/45 transition hover:text-white">
            {label}
          </a>
        ))}
      </nav>
    </section>
  );
}
