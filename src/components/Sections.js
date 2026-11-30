import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  LineChart,
  Languages,
  Landmark,
  BookOpen,
  BedDouble,
  Dumbbell,
  Sparkles,
  MapPin,
  Phone,
  Printer,
  Mail,
  Navigation,
} from "lucide-react";
import { TelegramIcon } from "./BrandIcons";

const directionIcons = { calculator: Calculator, chart: LineChart, languages: Languages, landmark: Landmark };

export function SectionHead({ num, kicker, title, link, dark = false }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] ${dark ? "text-white/50" : "text-muted"}`}>
          <span className={dark ? "text-brand-green" : "text-brand-blue"}>{num}</span>
          <span className={`h-px w-8 ${dark ? "bg-white/25" : "bg-navy-900/20"}`} />
          {kicker}
        </p>
        <h2 className={`mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${dark ? "text-white" : "text-ink"}`}>
          {title}
        </h2>
      </div>
      {link && (
        <Link
          href={link.href}
          className={`group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] ${
            dark ? "text-white/70 hover:text-white" : "text-navy-800 hover:text-brand-blue"
          }`}
        >
          {link.label} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

export function Announcements({ c }) {
  const { t, announcements } = c;
  const items = [...announcements, ...announcements];
  return (
    <section className="border-b border-navy-900/10 bg-white" aria-label={t.announcementsTitle}>
      <div className="flex w-full items-stretch">
        <p className="z-10 flex shrink-0 items-center gap-2 bg-brand-green px-4 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white sm:px-6">
          <Sparkles className="h-4 w-4" /> {t.announcementsTitle}
        </p>
        <div className="relative flex-1 overflow-hidden">
          <ul className="marquee flex w-max items-center gap-10 py-4 pl-8">
            {items.map((text, i) => (
              <li key={i} className="flex items-center gap-10 whitespace-nowrap text-[15px]" aria-hidden={i >= announcements.length}>
                <span className="font-semibold text-ink/85">{text}</span>
                <span className="text-brand-green" aria-hidden="true">✦</span>
              </li>
            ))}
          </ul>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white" />
        </div>
      </div>
    </section>
  );
}

const aboutIcons = [BedDouble, BookOpen, Dumbbell];

export function About({ c, num = "01" }) {
  const a = c.t.about;
  const points = a.points.map((p, i) => ({ ...p, Icon: aboutIcons[i] }));
  return (
    <section id="about" className="scroll-mt-28 bg-paper py-20 lg:py-28">
      <div className="grid w-full gap-14 px-4 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-10">
        <div>
          <SectionHead num={num} kicker={a.kicker} title={a.title} />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            <span className="font-semibold text-ink">{c.t.site.fullName}</span> {a.text}
          </p>
          <a
            href="#directions"
            className="group mt-8 inline-flex items-center gap-2 border-b-2 border-brand-blue pb-1 font-semibold text-navy-800 hover:text-brand-blue"
          >
            {a.link} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <figure className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl bg-navy-900">
            <Image src="/photos/building.jpg" alt={a.photo} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <figcaption className="absolute bottom-4 left-4 bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-navy-900">
              {a.photo}
            </figcaption>
          </figure>
        </div>
        <ul className="grid content-start gap-4">
          {points.map(({ Icon, title, text }) => (
            <li key={title} className="flex gap-5 rounded-2xl border border-navy-900/8 bg-white p-6 transition hover:border-brand-blue/30 hover:shadow-lg hover:shadow-navy-900/5">
              <span className="brand-gradient grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-lg font-bold">{title}</p>
                <p className="mt-1 leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Directions({ c, id = "directions", num = "02", link }) {
  const { t, directions } = c;
  const d0 = t.directions;
  return (
    <section id={id} className="scroll-mt-28 bg-white py-20 lg:py-28">
      <div className="w-full px-4 lg:px-10">
        <SectionHead num={num} kicker={d0.kicker} title={d0.title} link={link} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-navy-900/10 bg-navy-900/10 sm:grid-cols-2 xl:grid-cols-4">
          {directions.map((d, i) => {
            const Icon = directionIcons[d.icon];
            return (
              <li key={d.title} className="group relative flex flex-col bg-white p-8 transition hover:bg-navy-900">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-muted group-hover:text-white/40">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-right">
                    <span className="font-display text-4xl font-bold text-navy-900 group-hover:text-white">{d.places}</span>
                    <span className="ml-1.5 font-mono text-xs uppercase tracking-[0.15em] text-muted group-hover:text-white/50">{d0.places}</span>
                  </p>
                </div>
                <Icon className="mt-6 h-10 w-10 text-brand-blue transition group-hover:text-brand-green" strokeWidth={1.5} />
                <p className="mt-6 font-display text-2xl font-bold group-hover:text-white">{d.title}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-brand-green">{d.subjects}</p>
                <p className="mt-4 flex-1 leading-relaxed text-muted group-hover:text-white/65">
                  {d.groups}
                  {d.ru > 0 && (
                    <>
                      <br />
                      <span className="text-sm">
                        {d0.ruGroup}: {d.ru}
                      </span>
                    </>
                  )}
                </p>
                <ArrowUpRight className="mt-8 h-6 w-6 text-navy-900/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
              </li>
            );
          })}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-3">
          {d0.summary.map((s) => (
            <li key={s} className="rounded-full border border-navy-900/10 bg-paper px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-navy-800">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Life({ c, id = "life", num = "03", title, link }) {
  const { t, life } = c;
  const [main, ...rest] = life;
  return (
    <section id={id} className="scroll-mt-28 bg-paper py-20 lg:py-28">
      <div className="w-full px-4 lg:px-10">
        <SectionHead num={num} kicker={t.life.kicker} title={title ?? t.life.title} link={link} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <article>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-navy-900">
              <Image src={main.image} alt={main.title} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              <span className="absolute left-4 top-4 bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-navy-900">
                {main.tag}
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl">{main.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">{main.text}</p>
          </article>

          <ol className="divide-y divide-navy-900/10 border-y border-navy-900/10">
            {rest.map((n) => (
              <li key={n.title} className="flex gap-5 py-6">
                <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-navy-900 sm:w-40">
                  <Image src={n.image} alt={n.title} fill sizes="160px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-brand-blue">{n.tag}</p>
                  <p className="mt-2 text-lg font-bold leading-snug">{n.title}</p>
                  <p className="mt-2 hidden leading-relaxed text-muted sm:block">{n.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Staff({ c, num = "04" }) {
  const { t, staff } = c;
  const [lead, ...rest] = staff;
  return (
    <section id="teachers" className="scroll-mt-28 bg-white py-20 lg:py-28">
      <div className="w-full px-4 lg:px-10">
        <SectionHead num={num} kicker={t.staff.kicker} title={t.staff.title} />
        <p className="mt-6 max-w-2xl text-lg text-muted">{t.staff.text}</p>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_2fr]">
          <div className="brand-gradient relative overflow-hidden rounded-3xl p-8 text-white lg:p-10">
            <p className="font-display text-7xl font-bold tracking-tight lg:text-8xl">{lead.value}</p>
            <p className="mt-4 text-xl font-bold">{lead.label}</p>
            <p className="mt-1 text-white/80">{lead.note}</p>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {rest.map((s) => (
              <li key={s.label} className="rounded-3xl border border-navy-900/10 bg-paper p-6">
                <p className="font-display text-4xl font-bold text-navy-900 lg:text-5xl">{s.value}</p>
                <p className="mt-3 font-semibold leading-snug">{s.label}</p>
                {s.note && <p className="mt-1 text-sm text-muted">{s.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Contact({ c, num = "05" }) {
  const { t, contacts, map } = c;
  const tel = (n) => `tel:${n.replace(/[^\d+]/g, "")}`;
  const rows = [
    { Icon: MapPin, label: t.ui.address, value: t.site.address },
    { Icon: Phone, label: t.ui.phone, value: contacts.phone, href: tel(contacts.phone) },
    { Icon: Printer, label: t.ui.fax, value: contacts.fax },
    { Icon: Mail, label: t.ui.email, value: contacts.email, href: `mailto:${contacts.email}` },
    { Icon: TelegramIcon, label: "Telegram", value: contacts.telegram, href: c.socials.telegram },
  ];
  return (
    <section id="contacts" className="scroll-mt-28 bg-paper py-20 lg:py-28">
      <div className="w-full px-4 lg:px-10">
        <SectionHead num={num} kicker={t.contact.kicker} title={t.contact.title} />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col rounded-3xl bg-navy-900 p-8 text-white lg:p-10">
            <ul className="space-y-6">
              {rows.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-green">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block break-words font-semibold transition hover:text-brand-green">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 break-words font-semibold">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              <a
                href={map.google}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-navy-900 transition hover:bg-brand-green hover:text-white"
              >
                <Navigation className="h-4 w-4" /> {t.contact.route}
              </a>
              <a
                href={map.yandex}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:border-white"
              >
                Yandex
              </a>
            </div>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-navy-900/10 bg-white lg:min-h-[520px]">
            <iframe
              src={map.embed}
              title={t.contact.mapTitle}
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
