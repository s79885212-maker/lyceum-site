import { Mail, MapPin } from "lucide-react";
import { FacebookIcon, InstagramIcon, TelegramIcon, YoutubeIcon } from "./BrandIcons";

// Ekranning oʻng tomonida doim koʻrinib turadigan pochta va ijtimoiy tarmoq tugmalari
export default function FloatingContacts({ c }) {
  const { contacts, socials, map, t } = c;
  const items = [
    { href: `mailto:${contacts.email}`, label: contacts.email, Icon: Mail },
    { href: socials.telegram, label: "Telegram", Icon: TelegramIcon },
    { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: socials.youtube, label: "YouTube", Icon: YoutubeIcon },
    { href: map.google, label: t.contact.mapTitle, Icon: MapPin, sameTab: true },
  ].filter((i) => i.href);

  return (
    <ul className="fixed right-3 bottom-4 z-40 flex flex-col gap-1 rounded-full border border-white/15 bg-navy-800/95 p-1.5 shadow-xl shadow-navy-900/30 backdrop-blur sm:right-4 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2">
      {items.map(({ href, label, Icon, sameTab }) => (
        <li key={label}>
          <a
            href={href === "#" ? undefined : href} // "#" — havola hali berilmagan
            target={href.startsWith("http") && !sameTab ? "_blank" : undefined}
            rel={href.startsWith("http") && !sameTab ? "noopener noreferrer" : undefined}
            aria-label={label}
            title={label}
            className="grid h-10 w-10 place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-green"
          >
            <Icon className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
