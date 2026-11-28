"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Phone, Headset, Eye, Volume2, VolumeX, ChevronDown, Menu, X, MapPin, Clock } from "lucide-react";
import Logo from "./Logo";
import { FacebookIcon, InstagramIcon, TelegramIcon, YoutubeIcon, Flag } from "./BrandIcons";
import { site, nav, languages } from "@/data/site";

const socialLinks = [
  { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.socials.telegram, label: "Telegram", Icon: TelegramIcon },
  { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.socials.youtube, label: "YouTube", Icon: YoutubeIcon },
];

const iconBtn =
  "grid h-9 w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-green";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState("uz");
  const [a11y, setA11y] = useState(false);
  const [voice, setVoice] = useState(false);
  const langRef = useRef(null);

  // Koʻzi ojizlar rejimi
  useEffect(() => {
    document.documentElement.classList.toggle("a11y", a11y);
  }, [a11y]);

  // Ovozli rejim: belgilangan matnni ovoz chiqarib oʻqiydi
  useEffect(() => {
    if (!voice || typeof window === "undefined" || !window.speechSynthesis) return;
    const speak = () => {
      const text = window.getSelection()?.toString().trim();
      if (!text) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "ru" ? "ru-RU" : lang === "en" ? "en-US" : "uz-UZ";
      window.speechSynthesis.speak(u);
    };
    document.addEventListener("mouseup", speak);
    return () => {
      document.removeEventListener("mouseup", speak);
      window.speechSynthesis.cancel();
    };
  }, [voice, lang]);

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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-900/95 backdrop-blur supports-[backdrop-filter]:bg-navy-900/85">
      <div className="mx-auto flex max-w-[1440px] items-center gap-6 px-4 py-3 lg:px-8 lg:py-4">
        <Logo />

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          {/* 1-qator: kontaktlar + ikonkalar */}
          <div className="hidden items-center justify-between gap-6 lg:flex">
            <ul className="flex min-w-0 items-center gap-6 text-sm font-semibold text-white/90 xl:gap-8">
              <li>
                <a href={`mailto:${site.contacts.email}`} className="flex items-center gap-2 transition hover:text-brand-green">
                  <Mail className="h-4 w-4 text-white/60" /> {site.contacts.email}
                </a>
              </li>
              <li className="hidden 2xl:block">
                <a href={`mailto:${site.contacts.email2}`} className="flex items-center gap-2 transition hover:text-brand-green">
                  <Mail className="h-4 w-4 text-white/60" /> {site.contacts.email2}
                </a>
              </li>
              <li>
                <a href={`tel:${site.contacts.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 whitespace-nowrap transition hover:text-brand-green">
                  <Phone className="h-4 w-4 text-white/60" /> {site.contacts.phone}
                </a>
              </li>
              <li className="hidden xl:block">
                <a href={`tel:${site.contacts.callCenter.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 whitespace-nowrap transition hover:text-brand-green">
                  <Headset className="h-4 w-4 text-white/60" /> Call markaz: {site.contacts.callCenter}
                </a>
              </li>
            </ul>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                className={`${iconBtn} ${a11y ? "bg-white/15 text-white" : ""}`}
                onClick={() => setA11y((v) => !v)}
                aria-pressed={a11y}
                title="Koʻzi ojizlar uchun versiya"
              >
                <Eye className="h-5 w-5" />
              </button>
              <button
                type="button"
                className={`${iconBtn} ${voice ? "bg-white/15 text-white" : ""}`}
                onClick={() => setVoice((v) => !v)}
                aria-pressed={voice}
                title="Ovozli rejim: matnni belgilang — u oʻqib beriladi"
              >
                {voice ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
              </button>
              <span className="mx-3 h-6 w-px bg-white/20" aria-hidden="true" />
              {socialLinks.map(({ href, label, Icon }) => (
                <a key={label} href={href} className={iconBtn} aria-label={label} title={label}>
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* 2-qator: menyu + til + burger */}
          <div className="flex items-center justify-end gap-3 xl:justify-between">
            <nav className="hidden xl:block" aria-label="Asosiy menyu">
              <ul className="flex items-center gap-1">
                {nav.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="rounded-full px-3.5 py-2 text-[15px] font-semibold text-white/75 transition hover:bg-white/8 hover:text-white"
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
                  className="flex h-12 items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 text-[15px] font-semibold text-white transition hover:bg-white/10 sm:h-14 sm:px-5"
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
                          onClick={() => {
                            setLang(l.code);
                            setLangOpen(false);
                          }}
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
                className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10 sm:h-14 sm:w-14"
                aria-label="Menyuni ochish"
              >
                <Menu className="h-6 w-6" />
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
        aria-label="Menyu"
      >
        <div className="mx-auto flex h-full max-w-[1440px] flex-col overflow-y-auto px-4 py-4 lg:px-8 lg:py-6">
          <div className="flex items-center justify-between">
            <Logo compact />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 text-white transition hover:bg-white/10"
              aria-label="Menyuni yopish"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="mt-10 grid flex-1 gap-12 lg:mt-16 lg:grid-cols-[1.4fr_1fr]">
            <nav aria-label="Toʻliq menyu">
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
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Aloqa</p>
                <ul className="mt-4 space-y-3 text-base font-semibold">
                  <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-brand-green" /> {site.contacts.phone}</li>
                  <li className="flex items-center gap-3"><Headset className="h-4 w-4 text-brand-green" /> {site.contacts.callCenter}</li>
                  <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-brand-green" /> {site.contacts.email}</li>
                  <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-brand-green" /> {site.contacts.address}</li>
                  <li className="flex items-center gap-3"><Clock className="h-4 w-4 text-brand-green" /> {site.contacts.hours}</li>
                </ul>
              </div>
              <div className="flex gap-2">
                {socialLinks.map(({ href, label, Icon }) => (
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
                Hujjat topshirish
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
