import { locales, hasLocale, getContent } from "@/i18n";

// Yangilik yoki olimpiada sahifasi uchun sarlavha, tavsif va havola rasmi
// list — "news" yoki "olympiads", section — manzildagi boʻlim ("yangiliklar" / "yutuqlar")
export function articleMetadata(list, section) {
  return async function generateMetadata({ params }) {
    const { lang, slug } = await params;
    if (!hasLocale(lang)) return {};
    const c = await getContent(lang, slug);
    const item = c[list].find((n) => n.slug === slug);
    if (!item) return {};
    const path = `/${section}/${slug}`;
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
  };
}
