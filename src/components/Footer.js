import { Mail, Phone, Headset, MapPin, Clock } from "lucide-react";
import Logo from "./Logo";
import { FacebookIcon, InstagramIcon, TelegramIcon, YoutubeIcon } from "./BrandIcons";
import { site, nav } from "@/data/site";

const useful = [
  { label: "Samarqand iqtisodiyot va servis instituti", href: "https://sies.uz" },
  { label: "Maktabgacha va maktab taʼlimi vazirligi", href: "https://uzedu.uz" },
  { label: "Bilim va malakalarni baholash agentligi", href: "https://uzbmb.uz" },
  { label: "Yagona interaktiv davlat xizmatlari portali", href: "https://my.gov.uz" },
];

export default function Footer() {
  const socials = [
    [FacebookIcon, "Facebook", site.socials.facebook],
    [TelegramIcon, "Telegram", site.socials.telegram],
    [InstagramIcon, "Instagram", site.socials.instagram],
    [YoutubeIcon, "YouTube", site.socials.youtube],
  ];
  return (
    <footer id="contacts" className="scroll-mt-40 bg-navy-900 text-white/70">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:px-8 lg:py-20">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm leading-relaxed">{site.fullName}</p>
          <div className="mt-6 flex gap-2">
            {socials.map(([Icon, label, href]) => (
              <a key={label} href={href} aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:bg-white/10 hover:text-white">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Boʻlimlar</p>
          <ul className="mt-5 space-y-2.5">
            {nav.slice(1).map((n) => (
              <li key={n.label}>
                <a href={n.href} className="transition hover:text-white">{n.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Foydali havolalar</p>
          <ul className="mt-5 space-y-2.5">
            {useful.map((u) => (
              <li key={u.href}>
                <a href={u.href} target="_blank" rel="noreferrer" className="transition hover:text-white">{u.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Aloqa</p>
          <ul className="mt-5 space-y-3">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" /> {site.contacts.address}</li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" /> {site.contacts.phone}</li>
            <li className="flex gap-3"><Headset className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" /> {site.contacts.callCenter}</li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" /> {site.contacts.email}</li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" /> {site.contacts.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-3 px-4 py-6 font-mono text-xs text-white/40 lg:px-8">
          <p>© 2026 {site.name}. Barcha huquqlar himoyalangan.</p>
          <p>SAMISI · Samarqand</p>
        </div>
      </div>
    </footer>
  );
}
