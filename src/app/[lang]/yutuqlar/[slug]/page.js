import { notFound } from "next/navigation";
import { hasLocale, getContent } from "@/i18n";
import { getSiteData } from "@/lib/content";
import { articleMetadata } from "@/lib/article";
import { sectionMetadata } from "@/lib/page";
import { NewsArticle } from "@/components/News";
import { SubPageHeader, OlympiadsSection, CertificatesSection, SportSection } from "@/components/PageParts";

// /uz/yutuqlar/<slug>: ichki boʻlim (olimpiadalar, sertifikatlar, sport) yoki olimpiada gʻolibi sahifasi
export const instant = false;

const sections = {
  olimpiadalar: (c) => <OlympiadsSection c={c} bare />,
  sertifikatlar: (c) => <CertificatesSection c={c} bare />,
  sport: (c) => <SportSection c={c} bare />,
};

export async function generateStaticParams() {
  const { menu, news } = await getSiteData();
  const parts = menu.find((m) => m.key === "achievements").children.map((ch) => ({ slug: ch.id }));
  return [...parts, ...news.filter((n) => n.olympiad).map((n) => ({ slug: n.slug }))];
}

const olympiadMetadata = articleMetadata("olympiads", "yutuqlar");
const partMetadata = sectionMetadata("achievements");
export async function generateMetadata(props) {
  const { slug } = await props.params;
  return sections[slug] ? partMetadata(props) : olympiadMetadata(props);
}

export default async function AchievementsSlugPage({ params }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getContent(lang, slug);
  const parts = c.nav.find((n) => n.key === "achievements").children;
  const child = parts.find((ch) => ch.id === slug);
  if (child && sections[slug]) {
    return (
      <>
        <SubPageHeader c={c} pageKey="achievements" child={child} />
        {sections[slug](c)}
      </>
    );
  }
  const item = c.olympiads.find((n) => n.slug === slug);
  if (!item) notFound();
  const olympiads = parts.find((ch) => ch.key === "olympiads");
  const parent = { href: olympiads.href, label: olympiads.label, back: c.t.pages.achievements.back };
  return <NewsArticle c={c} item={item} parent={parent} />;
}
