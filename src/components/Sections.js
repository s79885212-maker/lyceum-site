import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  LineChart,
  FlaskConical,
  Languages,
  Eye,
  BookOpen,
  Users,
  Building2,
  Sparkles,
  CalendarDays,
  FileText,
} from "lucide-react";
import { announcements, news, directions, teachers, site } from "@/data/site";
import AdmissionForm from "./AdmissionForm";

const directionIcons = { calculator: Calculator, chart: LineChart, flask: FlaskConical, languages: Languages };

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
        <a
          href={link.href}
          className={`group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] ${
            dark ? "text-white/70 hover:text-white" : "text-navy-800 hover:text-brand-blue"
          }`}
        >
          {link.label} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </a>
      )}
    </div>
  );
}

export function Announcements() {
  const items = [...announcements, ...announcements];
  return (
    <section className="border-b border-navy-900/10 bg-white" aria-label="Eʼlonlar">
      <div className="mx-auto flex max-w-[1440px] items-stretch">
        <p className="z-10 flex shrink-0 items-center gap-2 bg-brand-green px-4 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white sm:px-6">
          <Sparkles className="h-4 w-4" /> Eʼlonlar
        </p>
        <div className="relative flex-1 overflow-hidden">
          <ul className="marquee flex w-max items-center gap-10 py-4 pl-8">
            {items.map((a, i) => (
              <li key={i} className="flex items-center gap-3 whitespace-nowrap text-[15px]">
                <span className="font-mono text-xs font-semibold text-brand-blue">{a.date}</span>
                <a href="#news" className="font-semibold text-ink/85 hover:text-brand-blue">
                  {a.text}
                </a>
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

export function About() {
  const points = [
    { Icon: BookOpen, title: "Chuqur bilim", text: "Ixtisoslashgan fanlar boʻyicha haftasiga qoʻshimcha soatlar." },
    { Icon: Building2, title: "SamISI bilan hamkorlik", text: "Institut professorlari, laboratoriyalari va kutubxonasi." },
    { Icon: Users, title: "Tajribali ustozlar", text: "Oliy toifali oʻqituvchilar va xalqaro sertifikat egalari." },
  ];
  return (
    <section id="about" className="scroll-mt-40 bg-paper py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-4 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-8">
        <div>
          <SectionHead num="01" kicker="Litsey haqida" title="Bilimdan — natijaga." />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            {site.fullName} — 9-sinfni tamomlagan oʻquvchilarni tanlangan yoʻnalish boʻyicha chuqurlashtirib oʻqitadi va
            oliy taʼlim muassasalariga tayyorlaydi. Taʼlim jarayoni institut bazasida, zamonaviy sinfxona va laboratoriyalarda olib boriladi.
          </p>
          <a
            href="#directions"
            className="group mt-8 inline-flex items-center gap-2 border-b-2 border-brand-blue pb-1 font-semibold text-navy-800 hover:text-brand-blue"
          >
            Yoʻnalishlar bilan tanishish <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </div>
        <ul className="grid content-start gap-4">
          {points.map(({ Icon, title, text }) => (
            <li key={title} className="flex gap-5 rounded-2xl border border-navy-900/8 bg-white p-6 transition hover:border-brand-blue/30 hover:shadow-lg hover:shadow-navy-900/5">
              <span className="brand-gradient grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-lg font-bold">{title}</p>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Directions() {
  return (
    <section id="directions" className="scroll-mt-40 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
        <SectionHead num="02" kicker="Taʼlim" title="Yoʻnalishlar" link={{ label: "Qabul shartlari", href: "#admission" }} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-navy-900/10 bg-navy-900/10 sm:grid-cols-2 xl:grid-cols-4">
          {directions.map((d, i) => {
            const Icon = directionIcons[d.icon];
            return (
              <li key={d.title} className="group relative flex flex-col bg-white p-8 transition hover:bg-navy-900">
                <span className="font-mono text-xs text-muted group-hover:text-white/40">{String(i + 1).padStart(2, "0")}</span>
                <Icon className="mt-8 h-10 w-10 text-brand-blue transition group-hover:text-brand-green" strokeWidth={1.5} />
                <p className="mt-6 font-display text-2xl font-bold group-hover:text-white">{d.title}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-brand-green">{d.subjects}</p>
                <p className="mt-4 flex-1 leading-relaxed text-muted group-hover:text-white/65">{d.text}</p>
                <ArrowUpRight className="mt-8 h-6 w-6 text-navy-900/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function NewsCover({ tag, big = false }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-navy-900 ${big ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-blue/40 blur-3xl" />
      <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-brand-green/30 blur-3xl" />
      <svg className="absolute inset-0 h-full w-full opacity-20" aria-hidden="true">
        <defs>
          <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <span className="absolute left-4 top-4 bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-navy-900">
        {tag}
      </span>
      <span className="absolute bottom-4 right-5 font-display text-5xl font-extrabold text-white/10">SAMISI</span>
    </div>
  );
}

export function News() {
  const [main, ...rest] = news;
  return (
    <section id="news" className="scroll-mt-40 bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
        <SectionHead num="03" kicker="Matbuot xizmati" title="Yangiliklar" link={{ label: "Barchasi", href: "#news" }} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <article className="group">
            <NewsCover tag={main.tag} big />
            <p className="mt-6 flex items-center gap-4 font-mono text-xs text-muted">
              <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {main.date}</span>
              <span className="flex items-center gap-1.5"><Eye className="h-3.5 w-3.5" /> {main.views}</span>
            </p>
            <h3 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight group-hover:text-brand-blue sm:text-3xl">
              <a href="#news">{main.title}</a>
            </h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">{main.excerpt}</p>
          </article>

          <ol className="divide-y divide-navy-900/10 border-y border-navy-900/10">
            {rest.map((n, i) => (
              <li key={n.title}>
                <a href="#news" className="group flex gap-5 py-6">
                  <span className="font-mono text-sm text-brand-blue">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <p className="flex items-center gap-3 font-mono text-xs text-muted">
                      {n.date} <span className="text-navy-900/20">·</span> {n.tag}
                      <span className="text-navy-900/20">·</span> <Eye className="h-3.5 w-3.5" /> {n.views}
                    </p>
                    <p className="mt-2 text-lg font-bold leading-snug group-hover:text-brand-blue">{n.title}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-navy-900/25 transition group-hover:text-brand-blue" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Teachers() {
  return (
    <section id="teachers" className="scroll-mt-40 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
        <SectionHead num="04" kicker="Jamoa" title="Oʻqituvchilarimiz" link={{ label: "Barcha oʻqituvchilar", href: "#teachers" }} />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {teachers.map((t) => {
            const initials = t.name.split(" ").map((w) => w[0]).join("");
            return (
              <li key={t.name} className="group">
                <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-2xl bg-paper">
                  <div className="brand-gradient absolute inset-x-0 bottom-0 h-1/2 opacity-0 transition duration-500 group-hover:opacity-15" />
                  <span className="font-display text-6xl font-bold text-navy-900/15">{initials}</span>
                  <span className="absolute bottom-4 left-4 bg-navy-900 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-white">
                    {t.subject}
                  </span>
                </div>
                <p className="mt-4 text-lg font-bold">{t.name}</p>
                <p className="text-muted">{t.note}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Admission() {
  const steps = [
    "Onlayn ariza qoldiring yoki litseyga keling",
    "Hujjatlarni topshiring: tugʻilganlik guvohnomasi, 9-sinf tabeli, 3×4 rasm",
    "Kirish test sinovlaridan oʻting",
    "Natijalar eʼlon qilinadi va oʻqishga qabul qilinasiz",
  ];
  return (
    <section id="admission" className="scroll-mt-40 relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
      <div className="absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-brand-blue/20 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-40 left-0 h-[420px] w-[420px] rounded-full bg-brand-green/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1440px] gap-14 px-4 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHead num="05" kicker="2026/2027 oʻquv yili" title="Qabul ochiq" dark />
          <ol className="mt-10 space-y-5">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 font-mono text-sm text-brand-green">
                  {i + 1}
                </span>
                <p className="pt-2 text-lg text-white/80">{s}</p>
              </li>
            ))}
          </ol>
          <a href="#" className="mt-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/60 hover:text-white">
            <FileText className="h-4 w-4" /> Qabul nizomi (PDF)
          </a>
        </div>
        <AdmissionForm />
      </div>
    </section>
  );
}
