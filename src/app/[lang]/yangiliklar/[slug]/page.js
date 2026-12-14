import { notFound } from "next/navigation";
import { locales, hasLocale, getContent } from "@/i18n";
import { news } from "@/data/site";
import { NewsArticle } from "@/components/News";

// Sahifa manzildagi slug boʻyicha tuziladi (ruxsat etilgan bloklovchi render)
export const instant = false;

// Har bir yangilik barcha tillarda oldindan yaratiladi
export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const c = getContent(lang);
  const item = c.news.find((n) => n.slug === slug);
  if (!item) return {};
  const path = `/yangiliklar/${slug}`;
  return {
    title: item.title,
    description: item.text[0],
    openGraph: {
      type: "article",
      siteName: c.t.site.fullName,
      title: item.title,
      description: item.text[0],
      url: `/${lang}${path}`,
      publishedTime: item.date,
      images: [{ url: item.photos[0].src, width: item.photos[0].w, height: item.photos[0].h, alt: item.title }],
    },
    alternates: {
      canonical: `/${lang}${path}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    },
  };
}

export default async function NewsItemPage({ params }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getContent(lang);
  const item = c.news.find((n) => n.slug === slug);
  if (!item) notFound();
  return <NewsArticle c={c} item={item} />;
}
