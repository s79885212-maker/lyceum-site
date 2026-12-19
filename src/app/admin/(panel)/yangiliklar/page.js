import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildSiteData, buildTexts } from "@/lib/content";
import { PageTitle, primaryCls } from "@/components/admin/ui";

export const instant = false;

export const metadata = { title: "Yangiliklar" };

export default async function NewsAdmin() {
  await requireUser();
  const { overrides } = await readContent();
  const texts = buildTexts("uz", overrides).newsItems;
  const news = buildSiteData(overrides).news.filter((n) => !n.olympiad).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageTitle title="Yangiliklar" text="Tahrirlash uchun yangilikni tanlang. Eng yangisi birinchi turadi.">
        <a href="/admin/yangiliklar/yangi" className={primaryCls}>Yangilik qoʻshish</a>
      </PageTitle>
      <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
        {news.map((n) => (
          <li key={n.slug}>
            <a href={`/admin/yangiliklar/${n.slug}`} className="flex items-center gap-4 px-2 py-3.5 transition hover:bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={n.photos[0].src} alt="" loading="lazy" className="h-14 w-20 shrink-0 rounded-md bg-navy-900/5 object-cover" />
              <span className="min-w-0">
                <span className="line-clamp-2 font-semibold">{texts[n.slug].title}</span>
                <span className="mt-0.5 block text-sm text-muted">{n.date.split("-").reverse().join(".")}, {texts[n.slug].tag}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
