"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Phone, Headset, ChevronDown, Menu, X, MapPin, Clock } from "lucide-react";
import Logo from "./Logo";
import { FacebookIcon, InstagramIcon, TelegramIcon, YoutubeIcon, Flag } from "./BrandIcons";

const socialLinks = (socials) => [
  { href: socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: socials.telegram, label: "Telegram", Icon: TelegramIcon },
  { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: socials.youtube, label: "YouTube", Icon: YoutubeIcon },
];

const iconBtn =
  "grid h-9 w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-green";

// Tanlangan tilni 1 yilga eslab qolish
function saveLang(code) {
  document.cookie = `lang=${code}; path=/; max-age=31536000; samesite=lax`;
}

export default function Header({ c }) {
  const { t, lang, nav, languages, contacts: site, socials } = c;
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const socialItems = socialLinks(socials);

  // Tilni almashtirish: tanlov eslab qolinadi va /uz, /ru yoki /en ga oʻtiladi
  const changeLang = (code) => {
    setLangOpen(false);
    if (code === lang) return;
    saveLang(code);
    router.push(`/${code}${window.location.hash}`);
  };

  // Til menyusini tashqariga bosganda yopish
  useEffect(() => {
    const close = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  // Menyu ochiq boʻlsa sahifani aylantirmaslik + Esc bilan yopish
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const current = languages.find((l) => l.code === lang);

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-900">
      <div className="flex w-full items-center gap-8 px-4 py-2.5 lg:px-10 lg:py-3.5">
        <Logo lang={lang} sub={t.site.logoSub} />

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          {/* 1-qator: kontaktlar + ikonkalar */}
          <div className="hidden items-center justify-between gap-6 lg:flex">
            <ul className="flex min-w-0 items-center gap-6 text-sm font-semibold text-white/90 xl:gap-8">
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition hover:text-brand-green">
                  <Mail className="h-4 w-4 text-white/60" /> {site.email}
                </a>
              </li>
              <li className="hidden 2xl:block">
                <a href={`mailto:${site.email2}`} className="flex items-center gap-2 transition hover:text-brand-green">
                  <Mail className="h-4 w-4 text-white/60" /> {site.email2}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 whitespace-nowrap transition hover:text-brand-green">
                  <Phone className="h-4 w-4 text-white/60" /> {site.phone}
                </a>
              </li>
              <li className="hidden xl:block">
                <a href={`tel:${site.callCenter.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 whitespace-nowrap transition hover:text-brand-green">
                  <Headset className="h-4 w-4 text-white/60" /> {t.ui.callCenter}: {site.callCenter}
                </a>
              </li>
            </ul>

            <div className="flex shrink-0 items-center gap-1">
              {socialItems.map(({ href, label, Icon }) => (
                <a key={label} href={href} className={iconBtn} aria-label={label} title={label}>
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* 2-qator: menyu + til + burger */}
          <div className="flex items-center justify-end gap-3 xl:justify-between">
            <nav className="hidden xl:block" aria-label={t.ui.mainMenu}>
              <ul className="flex items-center gap-1">
                {nav.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="rounded-full px-3 py-1.5 text-[15px] font-semibold text-white/75 transition hover:bg-white/8 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <div className="relative" ref={langRef}>
                <button
                  type="button"
                  onClick={() => setLangOpen((v) => !v)}
                  aria-expanded={langOpen}
                  aria-haspopup="listbox"
                  aria-label={t.ui.language}
                  className="flex h-11 items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Flag code={lang} />
                  <span className="hidden sm:inline">{current.label}</span>
                  <ChevronDown className={`h-4 w-4 transition ${langOpen ? "rotate-180" : ""}`} />
                </button>
                {langOpen && (
                  <ul
                    role="listbox"
                    className="absolute right-0 mt-2 w-48 overflow-hidden rounded-2xl border border-white/10 bg-navy-800 p-1.5 shadow-2xl shadow-black/40"
                  >
                    {languages.map((l) => (
                      <li key={l.code}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={l.code === lang}
                          onClick={() => changeLang(l.code)}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                            l.code === lang ? "bg-white/10 text-white" : "text-white/75 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <Flag code={l.code} /> {l.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10"
                aria-label={t.ui.openMenu}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>

      {/* Toʻliq ekranli menyu (header tashqarisida — backdrop-blur fixed ni buzmasligi uchun) */}
      <div
        className={`fixed inset-0 z-[60] bg-navy-950 transition duration-300 ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={t.ui.mainMenu}
      >
        <div className="flex h-full w-full flex-col overflow-y-auto px-4 py-4 lg:px-10 lg:py-6">
          <div className="flex items-center justify-between">
            <Logo compact lang={lang} sub={t.site.logoSub} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 text-white transition hover:bg-white/10"
              aria-label={t.ui.closeMenu}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="mt-10 grid flex-1 gap-12 lg:mt-16 lg:grid-cols-[1.4fr_1fr]">
            <nav aria-label={t.ui.mainMenu}>
              <ol className="space-y-1">
                {nav.map((item, i) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline gap-5 py-2 text-white/80 transition hover:text-white"
                    >
                      <span className="font-mono text-xs text-white/35">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-3xl font-medium tracking-tight transition group-hover:translate-x-2 sm:text-4xl lg:text-5xl">
                        {item.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="space-y-8 text-white/80 lg:border-l lg:border-white/10 lg:pl-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{t.ui.contacts}</p>
                <ul className="mt-4 space-y-3 text-base font-semibold">
                  <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-brand-green" /> {site.phone}</li>
                  <li className="flex items-center gap-3"><Headset className="h-4 w-4 text-brand-green" /> {site.callCenter}</li>
                  <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-brand-green" /> {site.email}</li>
                  <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-brand-green" /> {t.site.address}</li>
                  <li className="flex items-center gap-3"><Clock className="h-4 w-4 text-brand-green" /> {t.site.hours}</li>
                </ul>
              </div>
              <div className="flex gap-2">
                {socialItems.map(({ href, label, Icon }) => (
                  <a key={label} href={href} aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white">
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
              <a
                href="#admission"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-mono text-sm font-semibold uppercase tracking-[0.15em] text-navy-900 transition hover:bg-brand-green hover:text-white"
              >
                {t.ui.apply}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
