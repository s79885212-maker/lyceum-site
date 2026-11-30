import Image from "next/image";

// Litseyning rasmiy logotipi (public/logo.jpg)
export function LogoMark({ className = "h-12 w-12" }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-white/20 ${className}`}>
      <Image src="/logo.jpg" alt="" fill sizes="56px" className="scale-[1.06] object-cover" priority />
    </span>
  );
}

// lines — litsey nomi ikki qatorda (tarjimalarda: site.logoLines)
export default function Logo({ compact = false, lang = "uz", lines = [] }) {
  return (
    <a href={`/${lang}`} className="flex min-w-0 items-center gap-2.5 text-white sm:gap-3" aria-label={lines.join(" ")}>
      <LogoMark className={compact ? "h-10 w-10" : "h-9 w-9 sm:h-10 sm:w-10 lg:h-12 lg:w-12"} />
      <span className="min-w-0 font-sans text-[10px] font-bold uppercase leading-[1.2] tracking-[0.01em] sm:text-[12px] sm:leading-[1.25] lg:text-[14px] 2xl:text-[15px]">
        {lines.map((line) => (
          <span key={line} className="block sm:whitespace-nowrap">
            {line}
          </span>
        ))}
      </span>
    </a>
  );
}
