// Vaqtinchalik logotip. Litseyning haqiqiy logotipi boʻlsa — shu yerga qoʻyamiz.
export function LogoMark({ className = "h-12 w-12" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#2f7cf6" />
          <stop offset="1" stopColor="#19b886" />
        </linearGradient>
      </defs>
      {/* zinapoya — bilim sari yoʻl */}
      <path d="M6 40 L6 30 L16 26 L16 40 Z" fill="url(#logo-g)" opacity="0.65" />
      <path d="M19 40 L19 22 L29 18 L29 40 Z" fill="url(#logo-g)" opacity="0.85" />
      <path d="M32 40 L32 14 L42 10 L42 40 Z" fill="url(#logo-g)" />
      <path d="M6 22 L24 8 L42 4" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}

export default function Logo({ compact = false, lang = "uz", sub = "Akademik litsey" }) {
  return (
    <a href={`/${lang}`} className="flex items-center gap-3 text-white" aria-label="SAMISI">
      <LogoMark className={compact ? "h-9 w-9" : "h-10 w-10 lg:h-12 lg:w-12"} />
      <span className="leading-none">
        <span className="block font-display text-xl font-bold tracking-wide lg:text-2xl">SAMISI</span>
        <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
          {sub}
        </span>
      </span>
    </a>
  );
}
