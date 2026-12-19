import { notFound } from "next/navigation";
import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildSiteData, buildTexts, newsTags } from "@/lib/content";
import { locales } from "@/i18n/locales";
import { PageTitle } from "@/components/admin/ui";
import NewsForm from "@/components/admin/NewsForm";

export const instant = false;

export const metadata = { title: "Yangilikni tahrirlash" };

export default async function EditNews({ params, searchParams }) {
  await requireUser();
  const { slug } = await params;
  const { saqlandi } = await searchParams;
  const { overrides, versions } = await readContent();
  const n = buildSiteData(overrides).news.find((x) => x.slug === slug && !x.olympiad);
  if (!n) notFound();
  const saved = overrides[`news.${slug}`];
  // Saqlangan boʻlsa — aynan kiritilgan matnlar (boʻsh tarjima boʻsh koʻrinadi), aks holda koddagi asl matn
  const texts = Object.fromEntries(
    locales.map((l) => {
      const x = saved ? saved.texts[l] : buildTexts(l, overrides).newsItems[slug];
      return [l, { title: x?.title ?? "", text: (x?.text ?? []).join("\n\n") }];
    }),
  );
  const item = { slug, version: versions[`news.${slug}`] ?? 0, date: n.date, tag: saved?.tag ?? buildTexts("uz", overrides).newsItems[slug].tag, photos: n.photos, texts };
  return (
    <>
      <PageTitle title="Yangilikni tahrirlash" />
      <NewsForm item={item} tags={Object.keys(newsTags)} justSaved={Boolean(saqlandi)} />
    </>
  );
}
