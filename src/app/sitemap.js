import { locales } from "@/i18n/locales";
import { getSiteData } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";

// /sitemap.xml — barcha sahifalar 3 tilda, har biri uchun boshqa tillardagi versiyalari bilan
export default async function sitemap() {
  const { menu, menuTree, news } = await getSiteData();
  const own = menuTree.flatMap((m) => [m, ...m.submenu]).filter((x) => x.key.startsWith("page:"));
  const now = new Date();
  const pages = [...menu, ...own].flatMap(({ slug }) => {
    const path = slug ? `/${slug}` : "";
    const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`]));
    return locales.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      lastModified: now,
      changeFrequency: slug ? "monthly" : "weekly",
      priority: slug ? 0.7 : 1,
      alternates: { languages },
    }));
  });
  // Yangiliklar va olimpiada sahifalari
  const articles = news.flatMap(({ slug, date, olympiad }) => {
    const path = `/${olympiad ? "yutuqlar" : "yangiliklar"}/${slug}`;
    const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`]));
    return locales.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      lastModified: new Date(date),
      changeFrequency: "yearly",
      priority: 0.6,
      alternates: { languages },
    }));
  });
  // Ichki boʻlim sahifalari: /uz/talim-jarayoni/qabul, /uz/yutuqlar/sport ...
  const parts = menu
    .filter((m) => m.subpages)
    .flatMap((m) =>
      m.children.flatMap(({ id }) => {
        const path = `/${m.slug}/${id}`;
        const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`]));
        return locales.map((lang) => ({ url: `${siteUrl}/${lang}${path}`, lastModified: now, changeFrequency: "monthly", priority: 0.6, alternates: { languages } }));
      }),
    );
  return [...pages, ...parts, ...articles];
}
