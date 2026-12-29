import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, ChevronRight } from "lucide-react";
import { articleJsonLd } from "@/lib/about-site";
import JsonLd from "./JsonLd";
import NewsPhotos from "./NewsPhotos";

// Roʻyxatdagi bitta yangilik
export function NewsCard({ n, read }) {
  return (
    <Link
      href={n.href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-paper transition hover:border-brand-blue/40 hover:shadow-xl hover:shadow-navy-900/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
        <Image
          src={n.photos[0].src}
          alt={n.title}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-[50%_35%] transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-900">{n.tag}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <time dateTime={n.date} className="flex items-center gap-2 text-sm text-muted">
          <CalendarDays className="h-4 w-4" /> {n.dateLabel}
        </time>
        <h3 className="mt-3 text-xl font-bold leading-snug">{n.title}</h3>
        <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{n.text[0]}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-5 font-semibold text-brand-blue">
          {read} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

// Yangiliklar roʻyxati: har bir yangilik — rasm, sana, sarlavha va qisqa matn
export function NewsList({ c }) {
  const { t, news } = c;
  if (news.length === 0) return null;
  return (
    <section id="latest" className="scroll-mt-28 bg-white py-16 lg:py-24">
      <div className="w-full px-4 lg:px-10">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{t.pages.news.latest}</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {news.map((n) => (
            <li key={n.slug}>
              <NewsCard n={n} read={t.pages.news.read} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Bitta yangilik sahifasi
// parent — yuqoridagi boʻlim (yoʻl va "orqaga" tugmasi uchun): yangiliklar yoki yutuqlar
export function NewsArticle({ c, item, parent }) {
  const { t } = c;
  const up = parent ?? { href: c.pages.news, label: t.menu.news, back: t.pages.news.back };
  return (
    <>
      <JsonLd data={articleJsonLd(c, item)} />
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-blue/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 left-1/4 h-[420px] w-[420px] rounded-full bg-brand-green/15 blur-3xl" />
        <div className="relative mx-auto w-full max-w-4xl px-4 pb-12 pt-10 lg:pb-16 lg:pt-14">
          <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-white/50">
            <Link href={c.pages.home} className="transition hover:text-white">{t.menu.home}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={up.href} className="transition hover:text-white">{up.label}</Link>
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/70">
            <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white">{item.tag}</span>
            <time dateTime={item.date} className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" /> {item.dateLabel}
            </time>
          </div>
          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{item.title}</h1>
        </div>
      </section>

      <article className="bg-white py-12 lg:py-16">
        <div className="mx-auto w-full max-w-4xl space-y-5 px-4 text-lg leading-relaxed text-ink/85">
          {item.text.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {item.photos.length > 1 ? (
          <div className="mx-auto mt-12 w-full max-w-5xl px-4">
            <h2 className="mb-6 font-display text-2xl font-bold tracking-tight">{t.pages.news.photos}</h2>
            <NewsPhotos photos={item.photos} title={item.title} t={t.pages.gallery} />
          </div>
        ) : (
          <div className="mx-auto mt-12 w-full max-w-4xl px-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-900">
              <Image src={item.photos[0].src} alt={item.title} fill sizes="(min-width: 896px) 896px, 100vw" className="object-cover" />
            </div>
          </div>
        )}
        <div className="mx-auto mt-12 w-full max-w-4xl px-4">
          <Link href={up.href} className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 px-5 py-2.5 font-semibold text-navy-900 transition hover:border-brand-blue hover:text-brand-blue">
            <ArrowLeft className="h-4 w-4" /> {up.back}
          </Link>
        </div>
      </article>
    </>
  );
}
