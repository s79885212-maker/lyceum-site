// Ichki sahifalar uchun bloklar (Rahbariyat, Taʼlim jarayoni, Yutuqlar, Kafedralar ...)
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  CalendarDays,
  GraduationCap,

  BedDouble,
  BadgeCheck,
  ClipboardCheck,
  LineChart,
  TrendingUp,
  ShieldCheck,
  Trophy,
  Medal,
  Award,
  FlaskConical,
  Languages,
  Landmark,
  Phone,
  Calculator,
  Atom,
  Dna,
  Monitor,
  BookOpen,
  Globe,
  UserRound,
} from "lucide-react";
import { SectionHead } from "./Sections";
import Gallery from "./Gallery";
import { NewsCard } from "./News";
import { choiceLabel, getSiteData, getStaff } from "@/lib/content";
import { TelegramIcon } from "./BrandIcons";

// Sahifa sarlavhasi: yoʻl (breadcrumb), nom, qisqa matn va boʻlimlarga tezkor havolalar
export function PageHeader({ c, pageKey, lead }) {
  const item = c.nav.find((n) => n.key === pageKey);
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-blue/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-1/4 h-[420px] w-[420px] rounded-full bg-brand-green/15 blur-3xl" />
      <div className="relative w-full px-4 pb-14 pt-10 lg:px-10 lg:pb-20 lg:pt-14">
        <nav aria-label="breadcrumb" className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-white/50">
          <Link href={c.pages.home} className="transition hover:text-white">{c.t.menu.home}</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white/80">{item.label}</span>
        </nav>
        <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl">{item.label}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/65">{lead}</p>}
      </div>
    </section>
  );
}

// Ichki boʻlim sahifasi sarlavhasi: Bosh sahifa › Boʻlim › Ichki boʻlim
export function SubPageHeader({ c, pageKey, child, lead }) {
  const parent = c.nav.find((n) => n.key === pageKey);
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-blue/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-1/4 h-[420px] w-[420px] rounded-full bg-brand-green/15 blur-3xl" />
      <div className="relative w-full px-4 pb-14 pt-10 lg:px-10 lg:pb-20 lg:pt-14">
        <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-white/50">
          <Link href={c.pages.home} className="transition hover:text-white">{c.t.menu.home}</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href={parent.href} className="transition hover:text-white">{parent.label}</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white/80">{child.label}</span>
        </nav>
        <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl">{child.label}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/65">{lead}</p>}
      </div>
    </section>
  );
}

function Block({ id, bg = "bg-white", children }) {
  return (
    <section id={id} className={`scroll-mt-28 py-16 lg:py-24 ${bg}`}>
      <div className="w-full px-4 lg:px-10">{children}</div>
    </section>
  );
}

const childOf = (c, pageKey) => c.nav.find((n) => n.key === pageKey).children;

// ---------- Rahbariyat ----------
export function Leadership({ c }) {
  const p = c.t.pages.leadership;
  const people = childOf(c, "leadership").map((ch, i) => ({ ...ch, ...c.leaders[i] }));
  return (
    <Block>
      <ul className="grid gap-6 xl:grid-cols-2">
        {people.map((m) => (
          <li
            key={m.key}
            id={m.id}
            className="scroll-mt-28 flex overflow-hidden rounded-2xl bg-navy-800 shadow-lg shadow-navy-900/10"
          >
            {/* Rasm */}
            <div className="relative w-[38%] shrink-0 bg-paper sm:w-[34%]">
              {m.photo ? (
                <Image
                  src={m.photo}
                  alt={m.name.join(" ")}
                  fill
                  sizes="(min-width: 1280px) 260px, (min-width: 640px) 34vw, 38vw"
                  className="object-cover object-top"
                />
              ) : (
                <UserRound aria-hidden="true" className="absolute inset-0 m-auto h-20 w-20 text-navy-900/20" strokeWidth={1.25} />
              )}
            </div>

            {/* Maʼlumot */}
            <div className="relative flex min-h-[240px] flex-1 flex-col bg-gradient-to-br from-navy-800 via-navy-700 to-[#0f3d6e] p-5 text-white sm:min-h-[280px] sm:p-7">
              <span className="brand-gradient absolute inset-x-0 top-0 h-1" />
              <h3 className="font-display text-lg font-bold leading-tight sm:text-2xl">
                {m.name.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </h3>
              <p className="mt-2 text-sm font-medium leading-snug text-white/75 sm:text-base">{m.label}</p>

              <dl className="mt-auto space-y-3 pt-6 text-sm sm:text-[15px]">
                {m.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <div>
                      <dt className="sr-only">{p.phone}</dt>
                      <dd>
                        <a href={`tel:${m.phone.replace(/[^\d+]/g, "")}`} className="font-semibold hover:text-brand-green">
                          {m.phone}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}
                {m.days.length > 0 && (
                  <div className="flex items-start gap-3">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <div>
                      <dt className="text-white/60">{p.reception}</dt>
                      <dd className="font-semibold">
                        {m.days.join(", ")}{m.hours && ` · ${m.hours}`}
                      </dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </Block>
  );
}

// ---------- Taʼlim jarayoni: Qabul ----------
export function Admission({ c, bare }) {
  const a = c.t.pages.education.admission;
  const ch = childOf(c, "education").find((x) => x.key === "admission");
  const rows = c.directions;
  const sum = (f) => rows.reduce((n, d) => n + f(d), 0);
  return (
    <Block id={ch.id} bg="bg-paper">
      {!bare && <SectionHead num="02" kicker={c.t.menu.education} title={ch.label} />}
      <p className="mt-6 max-w-2xl text-lg text-muted">{a.lead}</p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-3">
        {a.facts.map(([k, v]) => (
          <li key={k} className="rounded-3xl bg-navy-900 p-6 text-white">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">{k}</p>
            <p className="mt-3 font-display text-3xl font-bold">{v}</p>
          </li>
        ))}
      </ul>

      <div className="mt-6 overflow-x-auto rounded-3xl border border-navy-900/10 bg-white">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-b border-navy-900/10 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
              {a.table.map((h, i) => (
                <th key={h} className={`px-6 py-4 font-medium ${i > 0 && i < 4 ? "text-right" : ""}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-900/10">
            {rows.map((d) => (
              <tr key={d.title}>
                <td className="px-6 py-4 font-semibold">{d.title}</td>
                <td className="px-6 py-4 text-right font-display text-xl font-bold">{d.places}</td>
                <td className="px-6 py-4 text-right">{d.places - d.ru}</td>
                <td className="px-6 py-4 text-right">{d.ru}</td>
                <td className="px-6 py-4 text-muted">{d.subjects}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-navy-900/15 bg-paper font-bold">
              <td className="px-6 py-4">{a.total}</td>
              <td className="px-6 py-4 text-right font-display text-xl">{sum((d) => d.places)}</td>
              <td className="px-6 py-4 text-right">{sum((d) => d.places - d.ru)}</td>
              <td className="px-6 py-4 text-right">{sum((d) => d.ru)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1fr_0.9fr]">
        {a.perks.map((text, i) => {
          const Icon = [BedDouble, BadgeCheck][i];
          return (
            <div key={text} className="flex gap-4 rounded-3xl border border-navy-900/10 bg-white p-6">
              <span className="brand-gradient grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white">
                <Icon className="h-5 w-5" />
              </span>
              <p className="font-semibold leading-relaxed">{text}</p>
            </div>
          );
        })}
        <div className="rounded-3xl bg-brand-green p-6 text-white">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">{a.ask}</p>
          <a href={`tel:${c.contacts.phone.replace(/[^\d+]/g, "")}`} className="mt-3 flex items-center gap-2 font-bold hover:underline">
            <Phone className="h-4 w-4" /> {c.contacts.phone}
          </a>
          {c.contacts.telegram && (
            <a href={`https://t.me/${c.contacts.telegram.slice(1)}`} className="mt-2 flex items-center gap-2 font-bold hover:underline">
              <TelegramIcon className="h-4 w-4" /> {c.contacts.telegram}
            </a>
          )}
        </div>
      </div>
    </Block>
  );
}

// ---------- Taʼlim jarayoni: Bitiruvchilar ----------
export function Graduates({ c, bare }) {
  const g = c.t.pages.education.graduates;
  const years = [...new Set(c.graduates.map((x) => x.year))];
  const ch = childOf(c, "education").find((x) => x.key === "graduates");
  return (
    <Block id={ch.id}>
      {!bare && <SectionHead num="03" kicker={c.t.menu.education} title={ch.label} />}
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <div className="brand-gradient rounded-3xl p-8 text-white lg:p-10">
          <GraduationCap className="h-10 w-10" />
          <p className="mt-6 font-display text-7xl font-bold tracking-tight lg:text-8xl">92%</p>
          <p className="mt-3 text-lg font-semibold text-white/85">{g.stat}</p>
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-navy-900/10 bg-paper p-8 lg:p-10">
          <p className="text-xl leading-relaxed">{g.lead}</p>
        </div>
      </div>
      {years.map((year) => (
        <div key={year} className="mt-12">
          <h3 className="font-display text-2xl font-bold tracking-tight">{g.admitted.replace("{year}", year)}</h3>
          <ul className="mt-5 grid gap-x-10 border-t border-navy-900/10 md:grid-cols-2 xl:grid-cols-3">
            {c.graduates
              .filter((x) => x.year === year)
              .map((x) => (
                <li key={x.id} className="border-b border-navy-900/10 py-4">
                  <p className="text-lg font-bold leading-snug">{x.name}</p>
                  <p className="mt-1 text-muted">{x.uni}</p>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </Block>
  );
}

// ---------- Taʼlim jarayoni: Taʼlim sifati ----------
export function Quality({ c, bare }) {
  const q = c.t.pages.education.quality;
  const ch = childOf(c, "education").find((x) => x.key === "quality");
  const icons = [ClipboardCheck, LineChart, TrendingUp, ShieldCheck];
  return (
    <Block id={ch.id} bg="bg-paper">
      {!bare && <SectionHead num="04" kicker={c.t.menu.education} title={ch.label} />}
      <p className="mt-6 max-w-2xl text-lg text-muted">{q.lead}</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {q.items.map((title, i) => {
          const Icon = icons[i];
          return (
            <li key={i} className="flex flex-col rounded-3xl border border-navy-900/10 bg-white p-6">
              <Icon className="h-9 w-9 text-brand-blue" strokeWidth={1.5} />
              <p className="mt-5 font-display text-xl font-bold">{title}</p>
              {q.texts?.[i] && <p className="mt-3 whitespace-pre-line leading-relaxed text-muted">{q.texts[i]}</p>}
            </li>
          );
        })}
      </ul>
    </Block>
  );
}

// ---------- Yutuqlar ----------
// Olimpiada gʻoliblari (yangiliklardan): har bir natija — alohida kartochka, bosilsa yangilik ochiladi
const medal = [
  "from-[#ffe49a] via-[#f2b632] to-[#b9801a] text-[#7a4f06]",
  "from-white via-[#c9d1dc] to-[#8a96a8] text-[#3c4656]",
  "from-[#f3c39a] via-[#cd7f32] to-[#8c5321] text-[#4a2a0c]",
];
function OlympiadWinners({ c }) {
  const p = c.t.pages.achievements;
  const results = c.olympiads
    .flatMap((n) => n.olympiad.results.map((r, i) => ({ ...r, key: `${n.slug}-${i}`, news: n, name: n.winners[i] })))
    .sort((a, b) => b.news.olympiad.year.localeCompare(a.news.olympiad.year) || a.place - b.place);
  if (results.length === 0) return null;
  return (
    <div className="mt-14">
      <h3 className="font-display text-2xl font-bold tracking-tight">{p.winners}</h3>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {results.map(({ key, place, score, news: n, name }) => (
          <li key={key}>
            <Link
              href={n.href}
              className="group flex h-full items-start gap-5 rounded-2xl border border-navy-900/10 bg-paper p-6 transition hover:border-brand-blue/40 hover:shadow-lg hover:shadow-navy-900/10"
            >
              <span
                className={`grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br font-display text-2xl font-extrabold shadow-md ${
                  medal[place - 1] ?? "from-navy-600 to-navy-800 text-white"
                }`}
              >
                {place}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-brand-blue">
                  {p.places[place - 1]}{score && ` · ${score} ${p.points}`}
                </p>
                <p className="mt-1 text-lg font-bold leading-snug">{name}</p>
                <p className="mt-1 text-muted">{n.subject}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {n.stage} · {n.olympiad.year}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Xalqaro sertifikatlar: oʻquvchi posterlari toʻliq koʻrinishda
function Certificates({ c }) {
  return (
    <ul className="mt-10 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
      {c.certificates.map((x) => (
        <li key={x.id}>
          <div className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-navy-900/10">
            <Image
              src={x.photo}
              alt={`${x.name}: ${x.scores.map((sc) => `${sc.label} ${sc.score}`).join(", ")}`}
              width={x.w}
              height={x.h}
              sizes="(min-width: 1280px) 31vw, (min-width: 768px) 48vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

// Yutuqlar boʻlimlari: har biri alohida sahifada ham chiqadi (bare — sarlavhasiz)
const achievementsPart = (c, key) => childOf(c, "achievements").find((x) => x.key === key);

export function OlympiadsSection({ c, bare }) {
  const p = c.t.pages.achievements;
  const olympiads = achievementsPart(c, "olympiads");
  return (
    <Block id={olympiads.id}>
      {!bare && <SectionHead num="01" kicker={c.t.menu.achievements} title={olympiads.label} />}
      <div className="mt-10 max-w-3xl">
        <div>
          <p className="text-lg leading-relaxed text-muted">{p.olympiads}</p>
          <ul className="mt-8 grid grid-cols-3 gap-3">
            {p.years.map(([year, n]) => (
              <li key={year} className="rounded-2xl bg-paper p-5">
                <p className="font-mono text-xs text-brand-blue">{year}</p>
                <p className="mt-2 font-display text-2xl font-bold">{n}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <OlympiadWinners c={c} />
    </Block>
  );
}

export function CertificatesSection({ c, bare }) {
  const p = c.t.pages.achievements;
  const certificates = achievementsPart(c, "certificates");
  return (
    <Block id={certificates.id} bg="bg-paper">
      {!bare && <SectionHead num="02" kicker={c.t.menu.achievements} title={certificates.label} />}
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{p.certificates.lead}</p>
      <Certificates c={c} />
    </Block>
  );
}

export async function SportSection({ c, bare }) {
  const { sportCats, sportPhotos } = await getSiteData();
  const p = c.t.pages.achievements;
  const sport = achievementsPart(c, "sport");
  const sportNews = c.news.filter((n) => n.sport);
  return (
    <Block id={sport.id}>
      {!bare && <SectionHead num="03" kicker={c.t.menu.achievements} title={sport.label} />}
      <div className="mt-10 max-w-3xl">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{p.sport}</p>
          <ul className="mt-6 space-y-4">
            {p.medals.map(([value, label], i) => {
              const Icon = [Trophy, Medal, Award][i];
              return (
                <li key={label} className="flex items-center gap-5 rounded-3xl border border-navy-900/10 bg-white p-6">
                  <span className="brand-gradient grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-display text-3xl font-bold">{value}</p>
                    <p className="mt-1 text-muted">{label}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {sportNews.length > 0 && (
        <div className="mt-14">
          <h3 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">{p.sportNews}</h3>
          <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {sportNews.map((n) => (
              <li key={n.slug}>
                <NewsCard n={n} read={c.t.pages.news.read} />
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-14">
        <h3 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">{p.sportPhotos}</h3>
        <div className="mt-6">
          <Gallery
            bare
            photos={sportPhotos}
            cats={sportCats.filter((key) => sportPhotos.some((x) => x.cat === key)).map((key) => ({ key, label: p.sportCats[key] }))}
            t={c.t.pages.gallery}
          />
        </div>
      </div>
    </Block>
  );
}

export function Achievements({ c }) {
  return (
    <>
      <OlympiadsSection c={c} />
      <CertificatesSection c={c} />
      <SportSection c={c} />
    </>
  );
}

function Photo({ src, alt }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-navy-900">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

// ---------- Kafedralar ----------
const deptIcons = { exact: FlaskConical, languages: Languages, humanities: Landmark };

// Kafedralar roʻyxati: har biri alohida sahifaga olib boradi (/uz/kafedralar/<id>)
export async function Departments({ c }) {
  const { staff, staffText: st } = await getStaff(c.lang);
  return (
    <Block>
      <ul className="grid gap-6 lg:grid-cols-3">
        {childOf(c, "departments").map((ch, i) => {
          const Icon = deptIcons[ch.key];
          const people = staff[ch.key] ?? [];
          const head = people.find((p) => p.role === "head");
          return (
            <li key={ch.key} id={ch.id} className="scroll-mt-28">
              <Link
                href={ch.href}
                className="group flex h-full flex-col rounded-3xl border border-navy-900/10 bg-white p-8 transition hover:border-brand-blue/30 hover:shadow-lg hover:shadow-navy-900/5 focus-visible:outline-2 focus-visible:outline-brand-blue"
              >
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <Icon className="mt-6 h-11 w-11 text-brand-blue" strokeWidth={1.5} />
                <p className="mt-6 font-display text-2xl font-bold leading-tight">{ch.label}</p>
                {people.length > 0 ? (
                  <>
                    {head && (
                      <p className="mt-4 text-muted">
                        {st.head}: <span className="font-semibold text-navy-900">{head.name}</span>
                      </p>
                    )}
                    <p className="mt-2 text-muted">
                      {st.teachers}: <span className="font-semibold text-navy-900">{people.length}</span>
                    </p>
                  </>
                ) : (
                  <p className="mt-4 text-muted">{st.soon}</p>
                )}
                <span className="mt-auto flex items-center gap-1.5 pt-8 font-semibold text-brand-blue">
                  {st.open}
                  <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Block>
  );
}

// Bitta kafedra oʻqituvchilari: fanlar boʻyicha guruhlangan
export async function DepartmentStaff({ c, deptKey }) {
  const { staff, staffText: st } = await getStaff(c.lang);
  const people = staff[deptKey] ?? [];
  if (people.length === 0) {
    return (
      <Block>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">{st.soon}</p>
      </Block>
    );
  }
  const groups = Object.groupBy(people, (p) => (typeof p.subject === "string" ? p.subject : p.subject.uz));
  const summary = [
    [st.teachers, people.length],
    [st.withCerts, people.filter((p) => p.certs.length > 0).length],
    [st.withDegree, people.filter((p) => p.degree).length],
  ].filter(([, n]) => n > 0);
  return (
    <Block>
      <ul className="grid grid-cols-3 gap-3 sm:max-w-xl">
        {summary.map(([label, n]) => (
          <li key={label} className="rounded-2xl bg-paper p-5">
            <p className="font-display text-3xl font-bold">{n}</p>
            <p className="mt-1 text-sm leading-snug text-muted">{label}</p>
          </li>
        ))}
      </ul>

      <div className="mt-14 space-y-14">
        {Object.entries(groups).map(([subject, list]) => (
          <section key={subject} aria-labelledby={`fan-${subject}`}>
            <h2 id={`fan-${subject}`} className="flex items-baseline gap-3 border-b border-navy-900/10 pb-4 font-display text-2xl font-bold tracking-tight">
              {choiceLabel(st.subjects, list[0].subject, c.lang)}
              <span className="font-mono text-sm font-normal text-muted">{list.length}</span>
            </h2>
            <div aria-hidden="true" className="hidden gap-x-8 border-b border-navy-900/10 py-3 text-sm font-semibold text-muted lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_9rem_8rem]">
              <span>{st.nameCol}</span>
              <span>{st.eduCol}</span>
              <span>{st.experience}</span>
              <span>{st.certs}</span>
            </div>
            <ul className="divide-y divide-navy-900/10">
              {list.map((p) => (
                <li key={p.id} className="grid gap-x-8 gap-y-2 py-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_9rem_8rem]">
                  <div>
                    <p className="text-lg font-bold leading-snug">{p.name}</p>
                    {p.role && <p className="mt-1 font-semibold text-brand-green">{st.roles[p.role]}</p>}
                    <p className="mt-1 text-muted">{st.categories[p.category]}</p>
                  </div>
                  <div className="text-muted">
                    <p>{st.edu[p.edu]}, {choiceLabel(st.specs, p.spec, c.lang)}</p>
                    {p.degree && <p className="mt-1 font-semibold text-navy-900">{choiceLabel(st.degrees, p.degree, c.lang)}</p>}
                  </div>
                  <p className="text-muted">
                    <span className="lg:hidden">{st.experience}: </span>
                    <span className="font-semibold text-navy-900">{st.years(p.years)}</span>
                  </p>
                  <div className="flex flex-wrap items-start gap-1.5">
                    {p.certs.map((x) => (
                      <span key={x} title={st.certs} className="rounded-md bg-brand-blue/10 px-2 py-0.5 font-mono text-sm font-semibold text-brand-blue">
                        {x}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Block>
  );
}

// ---------- Onlayn taʼlim ----------
const subjectIcons = { calculator: Calculator, atom: Atom, flask: FlaskConical, dna: Dna, monitor: Monitor, book: BookOpen, languages: Languages, landmark: Landmark, globe: Globe };

// Fanlar roʻyxati: bosilganda shu fanning Telegram kanali ochiladi (havola boʻlmasa — "Tez orada")
export async function OnlineSubjects({ c }) {
  const [{ onlineSubjects }, { staffText }] = await Promise.all([getSiteData(), getStaff(c.lang)]);
  const names = staffText.subjects;
  const o = c.t.pages.online;
  return (
    <Block>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {onlineSubjects.map((s) => {
          const Icon = subjectIcons[s.icon];
          const body = (
            <>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue">
                <Icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <p className="mt-5 font-display text-xl font-bold leading-tight">{names[s.key]}</p>
              {s.link ? (
                <span className="mt-auto flex items-center gap-2 pt-6 font-semibold text-brand-blue">
                  <TelegramIcon className="h-4 w-4" />
                  {o.open}
                  <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              ) : (
                <span className="mt-auto pt-6 text-sm text-muted">{o.soon}</span>
              )}
            </>
          );
          const cls = "flex h-full flex-col rounded-3xl border border-navy-900/10 bg-white p-6";
          return (
            <li key={s.key}>
              {s.link ? (
                <a href={s.link} target="_blank" rel="noopener noreferrer" className={`group ${cls} transition hover:border-brand-blue/30 hover:shadow-lg hover:shadow-navy-900/5 focus-visible:outline-2 focus-visible:outline-brand-blue`}>
                  {body}
                </a>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Block>
  );
}
