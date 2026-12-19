import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildCertificates, buildOlympiads, buildSiteData } from "@/lib/content";
import uz from "@/i18n/uz";
import { PageTitle, secondaryCls } from "@/components/admin/ui";

export const instant = false;

export const metadata = { title: "Yutuqlar" };

const { places, certificates } = uz.pages.achievements;

function List({ title, add, addHref, items }) {
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold">{title}</h2>
        <a href={addHref} className={secondaryCls}>{add}</a>
      </div>
      {items.length ? (
        <ul className="mt-4 divide-y divide-navy-900/10 border-y border-navy-900/10">
          {items.map((x) => (
            <li key={x.href}>
              <a href={x.href} className="flex items-center gap-4 px-2 py-3.5 transition hover:bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.photo} alt="" loading="lazy" className="h-14 w-20 shrink-0 rounded-md bg-navy-900/5 object-cover" />
                <span className="min-w-0">
                  <span className="block font-semibold">{x.title}</span>
                  <span className="mt-0.5 block text-sm text-muted">{x.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-muted">Roʻyxat hali boʻsh.</p>
      )}
    </section>
  );
}

export default async function AchievementsAdmin() {
  await requireUser();
  const { overrides } = await readContent();
  const links = [
    ["/admin/yutuqlar/sport", "Sport suratlari", `${buildSiteData(overrides).sportPhotos.length} ta surat`],
    ["/admin/yutuqlar/raqamlar", "Yutuqlar raqamlarda", "Yillar va medallar soni"],
  ];
  return (
    <>
      <PageTitle title="Yutuqlar" text="Sport yangiliklari “Yangiliklar” boʻlimida qoʻshiladi: turini “Sport” qilib tanlang." />
      <div className="space-y-12">
        <List
          title="Olimpiada gʻoliblari"
          add="Natija qoʻshish"
          addHref="/admin/yutuqlar/olimpiada/yangi"
          items={buildOlympiads(overrides).toSorted((a, b) => b.date.localeCompare(a.date)).map((x) => ({
            href: `/admin/yutuqlar/olimpiada/${x.slug}`,
            photo: x.photos[0].src,
            title: x.texts.uz.title,
            text: x.results.map((r) => `${r.name.uz}, ${places[r.place - 1]}`).join("; "),
          }))}
        />
        <List
          title="Sertifikatlar"
          add="Sertifikat qoʻshish"
          addHref="/admin/yutuqlar/sertifikat/yangi"
          items={buildCertificates(overrides).map((x) => ({
            href: `/admin/yutuqlar/sertifikat/${x.id}`,
            photo: x.photo,
            title: x.name.uz,
            text: x.scores.map((s) => `${certificates.exams[s.exam] ?? s.exam} ${s.score}`).join(", "),
          }))}
        />
        <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
          {links.map(([href, title, text]) => (
            <li key={href}>
              <a href={href} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-2 py-5 transition hover:bg-white">
                <span className="font-display text-xl font-bold">{title}</span>
                <span className="text-muted">{text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
