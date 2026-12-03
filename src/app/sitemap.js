import { locales } from "@/i18n";
import { menu } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

// /sitemap.xml — barcha sahifalar 3 tilda, har biri uchun boshqa tillardagi versiyalari bilan
export default function sitemap() {
  const now = new Date();
  return menu.flatMap(({ slug }) => {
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
}
