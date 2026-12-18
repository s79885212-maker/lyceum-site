"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { GraduationCap, Trophy, Award, Globe, Medal, House, ArrowRight } from "lucide-react";

const icons = { graduation: GraduationCap, trophy: Trophy, award: Award, globe: Globe, medal: Medal, home: House };

const tile = {
  blue: "from-[#2f7cf6] to-[#1d4fc4] shadow-[#2f7cf6]/40",
  green: "from-[#19b886] to-[#0e8a64] shadow-[#19b886]/40",
  teal: "from-[#14a3a8] to-[#0b7479] shadow-[#14a3a8]/40",
  indigo: "from-[#5b6cf5] to-[#3442c7] shadow-[#5b6cf5]/40",
  emerald: "from-[#3fcf8e] to-[#1a9a62] shadow-[#3fcf8e]/40",
  sky: "from-[#38bdf8] to-[#1683c4] shadow-[#38bdf8]/40",
};

// Natija kartasi: yutuq rasmi + raqam (small — telefon uchun)
function ResultCard({ item, small = false }) {
  const Icon = icons[item.icon] ?? Award;
  return (
    <div className={`flex flex-col items-center ${small ? "gap-1.5" : "gap-3"}`}>
      <div
        className={`relative overflow-hidden bg-navy-800 text-white shadow-2xl ring-1 ring-white/25 ${
          small ? "h-[62px] w-[84px] rounded-[14px]" : "h-[112px] w-[150px] rounded-[22px] xl:h-[132px] xl:w-[176px]"
        }`}
      >
        {item.photo ? (
          <>
            <Image src={item.photo} alt="" fill sizes={small ? "84px" : "176px"} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
          </>
        ) : (
          // Rasmi yoʻq natija — rangli fon
          <div className={`absolute inset-0 bg-gradient-to-br opacity-90 ${tile[item.color]}`} />
        )}
        <span
          className={`absolute grid place-items-center bg-gradient-to-br ${tile[item.color]} ${
            small ? "left-1.5 top-1.5 h-5 w-5 rounded-md" : "left-2.5 top-2.5 h-8 w-8 rounded-lg"
          }`}
        >
          <Icon className={small ? "h-3 w-3" : "h-4 w-4"} strokeWidth={2.2} />
        </span>
        <span
          className={`absolute font-display font-bold leading-none tracking-tight drop-shadow ${
            small ? "bottom-1.5 left-2 text-[17px]" : "bottom-2.5 left-3 text-[28px] xl:text-[32px]"
          }`}
        >
          {item.value}
        </span>
      </div>
      <span
        className={
          small
            ? "max-w-[96px] bg-white px-1.5 py-0.5 text-center font-mono text-[8.5px] font-medium uppercase leading-tight tracking-[0.1em] text-navy-900"
            : "whitespace-nowrap bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-navy-900"
        }
      >
        {item.label}
      </span>
    </div>
  );
}

// Kartalarni ellips boʻylab sekin aylantiradi.
// rx, ry — ellips radiuslari (konteyner oʻlchamiga nisbatan), fade — markazdan oʻtganda xiralashish
function useOrbit(n, { rx, ry, maxRx = 760, fade = true }) {
  const wrapRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let size = { w: wrap.clientWidth, h: wrap.clientHeight };
    const ro = new ResizeObserver(() => (size = { w: wrap.clientWidth, h: wrap.clientHeight }));
    ro.observe(wrap);

    let raf;
    let angle0 = -Math.PI / 2 + 0.35;
    let last = performance.now();

    const place = () => {
      const cx = size.w / 2;
      const cy = size.h / 2;
      const a = Math.min(size.w * rx, maxRx);
      const b = size.h * ry;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const t = angle0 + (i * Math.PI * 2) / n;
        const x = cx + a * Math.cos(t);
        const y = cy + b * Math.sin(t);
        const depth = (Math.sin(t) + 1) / 2; // 0 = orqada (tepada), 1 = oldinda (pastda)
        const scale = 0.72 + depth * 0.28;
        // Markazdan (matn ustidan) oʻtayotganda karta xiralashib, matn ortiga "yashirinadi"
        const side = fade ? Math.min(Math.max((Math.abs(Math.cos(t)) - 0.2) / 0.35, 0), 1) : 1;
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
  }, [n, rx, ry, maxRx, fade]);

  return { wrapRef, itemRefs };
}

// Katta ekran: natijalar butun hero atrofida aylanadi
function Orbit({ heroResults }) {
  const { wrapRef, itemRefs } = useOrbit(heroResults.length, { rx: 0.43, ry: 0.47 });
  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
      {heroResults.map((item, i) => (
        <div
          key={item.value}
          ref={(el) => (itemRefs.current[i] = el)}
          className="pointer-events-auto absolute left-0 top-0 transition-[filter] will-change-transform hover:brightness-110"
        >
          <ResultCard item={item} />
        </div>
      ))}
    </div>
  );
}

// Telefon: natijalar litsey logotipi atrofida aylanadi
function MiniOrbit({ heroResults, label, lang }) {
  const { wrapRef, itemRefs } = useOrbit(heroResults.length, { rx: 0.37, ry: 0.36, fade: false });
  return (
    <div
      ref={wrapRef}
      className="relative mx-auto mt-10 aspect-square w-full max-w-[380px] md:hidden"
      role="img"
      aria-label={`${label}: ${heroResults.map((r) => `${r.value} ${r.label}`).join(", ")}`}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
        <ellipse cx="50" cy="50" rx="37" ry="36" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.3" />
        <ellipse cx="50" cy="50" rx="24" ry="24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />
      </svg>
      <div className="absolute left-1/2 top-1/2 h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,124,246,0.35),transparent)] blur-xl" />
      <span className="absolute left-1/2 top-1/2 z-[5] block h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-white shadow-2xl ring-2 ring-white/20">
        <Image src={`/logos/logo-${lang}.png`} alt="" fill sizes="110px" className="object-cover" />
      </span>
      {heroResults.map((item, i) => (
        <div key={item.value} ref={(el) => (itemRefs.current[i] = el)} className="absolute left-0 top-0 will-change-transform" aria-hidden="true">
          <ResultCard item={item} small />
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

export default function Hero({ c }) {
  const { t, heroResults } = c;
  const h = t.hero;
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Backdrop />
      <Orbit heroResults={heroResults} />

      <div className="relative z-20 flex min-h-[calc(100svh-72px)] w-full flex-col items-center justify-center px-4 py-20 text-center md:min-h-[820px] lg:px-10">
        {/* Litsey muhri — sayt tiliga mos variant (public/logos/logo-<til>.png) */}
        <div className="fade-up relative mb-7 h-36 w-36 sm:h-44 sm:w-44 xl:h-56 xl:w-56">
          <span className="absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,rgba(47,124,246,0.4),transparent)] blur-2xl" aria-hidden="true" />
          <Image
            src={`/logos/logo-${c.lang}.png`}
            alt=""
            fill
            priority
            sizes="(min-width: 1280px) 224px, (min-width: 640px) 176px, 144px"
            className="rounded-full object-contain shadow-2xl shadow-black/50 ring-1 ring-white/20"
          />
        </div>
        <p className="fade-up font-mono text-[11px] uppercase tracking-[0.28em] text-white/55 sm:text-xs">
          {h.kicker}
        </p>

        <h1
          className="fade-up mt-6 font-display text-[clamp(32px,6vw,104px)] font-extrabold leading-[0.98] tracking-[-0.035em]"
          style={{ animationDelay: "80ms" }}
        >
          {t.site.heroLines.map((line, i, all) =>
            i === all.length - 1 ? (
              <span key={line} className="brand-text block pb-[0.08em]">{line}</span>
            ) : (
              <span key={line} className="block bg-gradient-to-b from-white via-white to-white/80 bg-clip-text text-transparent">
                {line}
              </span>
            ),
          )}
        </h1>

        <p
          className="fade-up mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60 sm:text-xl"
          style={{ animationDelay: "240ms" }}
        >
          {h.text}
        </p>

        <div
          className="fade-up mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
          style={{ animationDelay: "320ms" }}
        >
          <a
            href="#directions"
            className="inline-flex items-center justify-center gap-3 bg-white px-8 py-5 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-navy-900 transition hover:bg-brand-green hover:text-white"
          >
            {h.directions} <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center gap-3 border border-white/30 px-8 py-5 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white/5"
          >
            {c.nav[1].label}
          </a>
        </div>
        <a
          href="#results"
          className="fade-up mt-6 text-base text-white/70 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
          style={{ animationDelay: "420ms" }}
        >
          {h.allResults}
        </a>

        {/* Telefon: natijalar logotip atrofida aylanadi */}
        <MiniOrbit heroResults={heroResults} label={h.results} lang={c.lang} />
      </div>

      <nav className="absolute bottom-10 right-10 z-20 hidden text-right 2xl:block" aria-label={t.ui.mainMenu}>
        {c.nav.filter((n) => ["education", "achievements", "departments", "gallery"].includes(n.key)).map(({ label, href }) => (
          <a key={href} href={href} className="block font-display text-lg font-medium uppercase leading-snug tracking-wide text-white/45 transition hover:text-white">
            {label}
          </a>
        ))}
      </nav>
    </section>
  );
}
