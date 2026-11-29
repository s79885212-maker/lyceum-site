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

// lines — litsey nomi ikki qatorda (tarjimalarda: site.logoLines)
export default function Logo({ compact = false, lang = "uz", lines = [] }) {
  return (
    <a href={`/${lang}`} className="flex min-w-0 items-center gap-2.5 text-white sm:gap-3" aria-label={lines.join(" ")}>
      <LogoMark className={compact ? "h-9 w-9" : "h-8 w-8 sm:h-9 sm:w-9 lg:h-11 lg:w-11"} />
      <span className="font-sans text-[11px] font-bold uppercase leading-[1.25] tracking-[0.02em] sm:text-[13px] lg:text-[15px]">
        {lines.map((line) => (
          <span key={line} className="block whitespace-nowrap">
            {line}
          </span>
        ))}
      </span>
    </a>
  );
}
