import { notFound } from "next/navigation";
import { hasLocale, getContent } from "@/i18n";
import { news } from "@/data/site";
import { articleMetadata } from "@/lib/article";
import { NewsArticle } from "@/components/News";

// Olimpiada gʻolibi sahifasi: /uz/yutuqlar/<slug>
export const instant = false;

export function generateStaticParams() {
  return news.filter((n) => n.olympiad).map((n) => ({ slug: n.slug }));
}

export const generateMetadata = articleMetadata("olympiads", "yutuqlar");

export default async function OlympiadPage({ params }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getContent(lang);
  const item = c.olympiads.find((n) => n.slug === slug);
  if (!item) notFound();
  const parent = { href: `${c.pages.achievements}#olimpiadalar`, label: c.t.menu.achievements, back: c.t.pages.achievements.back };
  return <NewsArticle c={c} item={item} parent={parent} />;
}
