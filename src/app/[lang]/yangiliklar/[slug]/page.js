import { notFound, permanentRedirect } from "next/navigation";
import { hasLocale, getContent } from "@/i18n";
import { getSiteData } from "@/lib/content";
import { articleMetadata } from "@/lib/article";
import { NewsArticle } from "@/components/News";

// Sahifa manzildagi slug boʻyicha tuziladi (ruxsat etilgan bloklovchi render)
export const instant = false;

// Har bir yangilik barcha tillarda oldindan yaratiladi (olimpiadalar — /yutuqlar/ ichida)
export async function generateStaticParams() {
  const { news } = await getSiteData();
  return news.filter((n) => !n.olympiad).map((n) => ({ slug: n.slug }));
}

export const generateMetadata = articleMetadata("news", "yangiliklar");

export default async function NewsItemPage({ params }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getContent(lang, slug);
  // Eski havola: olimpiada natijasi endi "Yutuqlar" boʻlimida
  const olympiad = c.olympiads.find((n) => n.slug === slug);
  if (olympiad) permanentRedirect(olympiad.href);
  const item = c.news.find((n) => n.slug === slug);
  if (!item) notFound();
  return <NewsArticle c={c} item={item} />;
}
