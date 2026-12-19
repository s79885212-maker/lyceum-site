"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Mail, Phone, Printer, ChevronDown, Menu, X, MapPin } from "lucide-react";
import Logo from "./Logo";
import { FacebookIcon, InstagramIcon, TelegramIcon, YoutubeIcon, Flag } from "./BrandIcons";

const socialLinks = (socials) => [
  { href: socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: socials.telegram, label: "Telegram", Icon: TelegramIcon },
  { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: socials.youtube, label: "YouTube", Icon: YoutubeIcon },
].filter((s) => s.href); // havolasi yoʻqlari koʻrsatilmaydi

// Kompyuter menyusida ochiladigan ichki roʻyxati bor boʻlimlar
const DROPDOWNS = ["education", "achievements", "departments"];

// Tanlangan tilni 1 yilga eslab qolish
function saveLang(code) {
  document.cookie = `lang=${code}; path=/; max-age=31536000; samesite=lax`;
}

export default function Header({ c }) {
  const { t, lang, nav, languages, contacts: site, socials } = c;
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const socialItems = socialLinks(socials);

  // Tilni almashtirish: tanlov eslab qolinadi va /uz, /ru yoki /en ga oʻtiladi
  const changeLang = (code) => {
    setLangOpen(false);
    if (code === lang) return;
    saveLang(code);
    // Joriy sahifada qolib, faqat tilni almashtiramiz: /uz/yutuqlar -> /ru/yutuqlar
    const rest = pathname.replace(/^\/(uz|ru|en|zh)(?=\/|$)/, "");
    router.push(`/${code}${rest}${window.location.hash}`);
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
    <header className="sticky top-0 z-50 border-b border-white/15 bg-navy-800 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.55)]">
      <div className="flex w-full items-center gap-3 px-4 lg:gap-8 py-2 lg:px-10 lg:py-2">
        <Logo lang={lang} lines={t.site.logoLines} />

        <div className="flex min-w-max flex-1 flex-col gap-1 lg:min-w-0 lg:flex-row lg:items-center lg:gap-4">
          {/* 1-qator: kontaktlar + ikonkalar */}
          <div className="hidden min-w-0 flex-1 items-center justify-between gap-6 lg:flex">
            <ul className="flex min-w-0 items-center gap-6 text-[13px] font-semibold text-white xl:gap-8">
              <li>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 whitespace-nowrap transition hover:text-brand-green">
                  <Phone className="h-4 w-4 text-white/85" /> {site.phone}
                </a>
              </li>
              <li className="hidden xl:block">
                <Link href={c.pages.contacts} className="flex items-center gap-2 whitespace-nowrap transition hover:text-brand-green">
                  <MapPin className="h-4 w-4 text-white/85" /> {t.site.address}
                </Link>
              </li>
            </ul>

          </div>

          {/* 2-qator: til + burger */}
          <div className="flex shrink-0 items-center justify-end gap-3">

            <div className="flex items-center gap-3">
              <div className="relative" ref={langRef}>
                <button
                  type="button"
                  onClick={() => setLangOpen((v) => !v)}
                  aria-expanded={langOpen}
                  aria-haspopup="listbox"
                  aria-label={t.ui.language}
                  className="flex h-9 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Flag code={lang} />
                  <span className="hidden sm:inline">{current.label}</span>
                  <ChevronDown className={`h-4 w-4 transition ${langOpen ? "rotate-180" : ""}`} />
                </button>
                {langOpen && (
                  <ul
                    role="listbox"
                    className="absolute right-0 z-[60] mt-2 w-48 overflow-hidden rounded-2xl border border-white/10 bg-navy-800 p-1.5 shadow-2xl shadow-black/40"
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
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
                aria-label={t.ui.openMenu}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

        {/* 3-qator: asosiy menyu (kompyuterda) */}
        <nav className="hidden border-t border-white/15 lg:block" aria-label={t.ui.mainMenu}>
          <ul className={`flex w-full items-center justify-between gap-1 px-6 py-0.5 xl:mx-auto min-[1400px]:w-[90%] min-[1700px]:w-[75%] xl:px-7`}>
            {nav.filter((n) => !n.hidden).map((item) => {
              const active = item.key === "home" ? pathname === item.href : pathname.startsWith(item.href);
              // Faqat shu boʻlimlarda ochiladigan ichki menyu bor
              const sub = DROPDOWNS.includes(item.key) ? item.children : [];
              return (
                <li key={item.key} className="group/item relative">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 font-semibold xl:px-3 transition hover:bg-white/8 ${lang === "zh" ? "text-base tracking-wide" : "text-sm xl:text-base"} hover:text-white ${
                      active ? "text-white" : "text-white/95"
                    }`}
                  >
                    {item.label}
                    {sub.length > 0 && (
                      <ChevronDown className="h-3.5 w-3.5 opacity-90 transition group-hover/item:rotate-180" />
                    )}
                  </Link>
                  {sub.length > 0 && (
                    <div className={`invisible absolute ${item.key === "departments" ? "right-0" : "left-0"} top-full z-50 pt-3 opacity-0 transition group-focus-within/item:visible group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:opacity-100`}>
                      <ul className="w-72 rounded-2xl border border-white/10 bg-navy-700 p-2 shadow-2xl shadow-black/40">
                        {sub.map((ch) => (
                          <li key={ch.key}>
                            <Link
                              href={ch.href}
                              className="block rounded-xl px-3.5 py-2.5 text-sm font-medium leading-snug text-white/90 transition hover:bg-white/8 hover:text-white"
                            >
                              {ch.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
              </ul>
        </nav>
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
            <Logo compact lang={lang} lines={t.site.logoLines} />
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
              <ol className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {nav.filter((n) => !n.hidden).map((item, i) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline gap-4 text-white/85 transition hover:text-white"
                    >
                      <span className="font-mono text-xs text-white/35">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-2xl font-semibold tracking-tight transition group-hover:translate-x-1 lg:text-3xl">
                        {item.label}
                      </span>
                    </Link>
                    {/* Ichki boʻlimlar (Taʼlim jarayoni, Yutuqlar) — telefonda ham alohida sahifalarga oʻtish */}
                    {DROPDOWNS.includes(item.key) && item.children.length > 0 && (
                      <ul className="mt-3 ml-9 space-y-1 border-l border-white/10 pl-4">
                        {item.children.map((ch) => (
                          <li key={ch.key}>
                            <Link
                              href={ch.href}
                              onClick={() => setMenuOpen(false)}
                              className={`block rounded-lg py-1.5 text-base font-medium transition hover:text-white ${
                                pathname === ch.href ? "text-brand-green" : "text-white/60"
                              }`}
                            >
                              {ch.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <div className="space-y-8 text-white/80 lg:border-l lg:border-white/10 lg:pl-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{t.ui.contacts}</p>
                <ul className="mt-4 space-y-3 text-base font-semibold">
                  <li><a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-3 hover:text-white"><Phone className="h-4 w-4 shrink-0 text-brand-green" /> {site.phone}</a></li>
                  {site.fax && <li className="flex items-center gap-3"><Printer className="h-4 w-4 shrink-0 text-brand-green" /> {t.ui.fax}: {site.fax}</li>}
                  <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white"><Mail className="h-4 w-4 shrink-0 text-brand-green" /> {site.email}</a></li>
                  <li className="flex items-start gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-green" /> {t.site.address}</li>
                </ul>
              </div>
              <div className="flex gap-2">
                {socialItems.map(({ href, label, Icon }) => (
                  <a key={label} href={href === "#" ? undefined : href} aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white">
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
