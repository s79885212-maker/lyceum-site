import { Mail, Phone, Printer, MapPin } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";
import { FacebookIcon, InstagramIcon, TelegramIcon, YoutubeIcon } from "./BrandIcons";
export default function Footer({ c }) {
  const { t, nav, useful, lang, contacts } = c;
  const f = t.footer;
  const socials = [
    [FacebookIcon, "Facebook", c.socials.facebook],
    [TelegramIcon, "Telegram", c.socials.telegram],
    [InstagramIcon, "Instagram", c.socials.instagram],
    [YoutubeIcon, "YouTube", c.socials.youtube],
    [MapPin, t.contact.mapTitle, c.map.google],
  ].filter(([, , href]) => href);
  return (
    <footer className="bg-navy-900 text-white/70">
      <div className="grid w-full gap-12 px-4 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:px-10 lg:py-20">
        <div>
          <Logo lang={lang} lines={t.site.logoLines} />
          <p className="mt-6 max-w-sm leading-relaxed">{t.site.fullName}</p>
          <div className="mt-6 flex gap-2">
            {socials.map(([Icon, label, href]) => (
              <a key={label} href={href === "#" ? undefined : href} aria-label={label} title={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:bg-white/10 hover:text-white">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{f.sections}</p>
          <ul className="mt-5 space-y-2.5">
            {nav.slice(1).filter((n) => !n.hidden).map((n) => (
              <li key={n.key}>
                <Link href={n.href} className="transition hover:text-white">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{f.useful}</p>
          <ul className="mt-5 space-y-2.5">
            {useful.map((u, i) => (
              <li key={i}>
                <a href={u.href} target="_blank" rel="noreferrer" className="transition hover:text-white">{u.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{f.contacts}</p>
          <ul className="mt-5 space-y-3">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" /> {t.site.address}</li>
            <li><a href={`tel:${contacts.phone.replace(/[^\d+]/g, "")}`} className="flex gap-3 transition hover:text-white"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" /> {contacts.phone}</a></li>
            {contacts.fax && <li className="flex gap-3"><Printer className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" /> {t.ui.fax}: {contacts.fax}</li>}
            <li><a href={`mailto:${contacts.email}`} className="flex gap-3 transition hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" /> {contacts.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="flex w-full flex-wrap justify-between gap-3 px-4 py-6 font-mono text-xs text-white/40 lg:px-10">
          <p>© 2026 {t.site.name}. {f.rights}</p>
          <p>{f.city} · 2005</p>
        </div>
      </div>
    </footer>
  );
}
