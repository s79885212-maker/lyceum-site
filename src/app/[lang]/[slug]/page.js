import { notFound } from "next/navigation";
import { getContent, hasLocale, locales } from "@/i18n";
import { getPage, getSiteData } from "@/lib/content";
import OwnPage from "@/components/OwnPage";

// Sahifa manzildagi slug boʻyicha tuziladi (ruxsat etilgan bloklovchi render)
export const instant = false;

// Qoʻshilgan boʻlimlar barcha tillarda oldindan yaratiladi. Roʻyxat boʻsh boʻlmasligi kerak: birinchisi — 404 sahifasining oʻzi
export async function generateStaticParams() {
  const { menuTree } = await getSiteData();
  const own = menuTree.flatMap((m) => [m, ...m.submenu]).filter((x) => x.key.startsWith("page:"));
  return [{ slug: "404" }, ...own.map((x) => ({ slug: x.slug }))];
}

// Xodimlar admin panelda qoʻshgan boʻlim (/uz/<slug>); bunday boʻlim boʻlmasa — 404
async function find(params) {
  const { lang, slug } = await params;
  return { lang, slug, page: hasLocale(lang) ? await getPage(lang, slug) : undefined };
}

export async function generateMetadata({ params }) {
  const { lang, slug, page } = await find(params);
  if (!page) return {};
  const { t } = await getContent(lang, slug);
  const description = page.text[0] ?? t.meta.description;
  const [photo] = page.photos;
  return {
    title: page.title,
    description,
    openGraph: {
      type: "website",
      siteName: t.site.fullName,
      title: `${page.title} — ${t.meta.title}`,
      description,
      url: `/${lang}/${slug}`,
      images: [photo ? { url: photo.src, width: photo.w, height: photo.h, alt: page.title } : { url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: t.site.fullName }],
    },
    alternates: {
      canonical: `/${lang}/${slug}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/${slug}`])),
    },
  };
}

export default async function Page({ params }) {
  const { lang, slug, page } = await find(params);
  if (!page) notFound();
  return <OwnPage c={await getContent(lang, slug)} page={page} />;
}
