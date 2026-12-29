import { notFound } from "next/navigation";
import { locales, hasLocale, getContent } from "@/i18n";
import { getSiteData } from "@/lib/content";
import { describe } from "@/lib/about-site";

// Ichki sahifa uchun: tilni tekshiradi va maʼlumotlarni qaytaradi
export async function loadContent(params) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return getContent(lang);
}

// Brauzer vkladkasidagi sarlavha: "Yutuqlar — <litsey nomi>"
export function pageMetadata(key) {
  return async function generateMetadata({ params }) {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    const { menu } = await getSiteData();
    const path = `/${menu.find((m) => m.key === key).slug}`;
    const { t } = await getContent(lang);
    const description = describe(t, t.pages[key]?.lead);
    const title = `${t.menu[key]} — ${t.meta.title}`;
    return {
      title: t.menu[key],
      description,
      // Havola yuborilganda: sahifa nomi + litsey rasmi
      openGraph: {
        type: "website",
        siteName: t.site.fullName,
        title,
        description,
        url: `/${lang}${path}`,
        images: [{ url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: t.site.fullName }],
      },
      // Google/Yandex uchun: shu sahifaning asosiy manzili va boshqa tillardagi versiyalari
      alternates: {
        canonical: `/${lang}${path}`,
        languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
      },
    };
  };
}

// Ichki boʻlim sahifasi (/uz/talim-jarayoni/qabul): sarlavha — boʻlim nomi
export function sectionMetadata(key) {
  return async function generateMetadata({ params }) {
    const { lang, slug } = await params;
    if (!hasLocale(lang)) return null;
    const { menu } = await getSiteData();
    const item = menu.find((m) => m.key === key);
    const ch = item.children.find((x) => x.id === slug);
    if (!ch) return null;
    const { t } = await getContent(lang);
    const path = `/${item.slug}/${ch.id}`;
    // Ichki boʻlimning oʻz gapi boʻlmasa — katta boʻlimniki
    const description = describe(t, `${t.menu[ch.key]}. ${t.pages[key][ch.key]?.lead ?? t.pages[key].lead}`);
    return {
      title: t.menu[ch.key],
      description,
      openGraph: {
        type: "website",
        siteName: t.site.fullName,
        title: `${t.menu[ch.key]} — ${t.meta.title}`,
        description,
        url: `/${lang}${path}`,
        images: [{ url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: t.site.fullName }],
      },
      alternates: {
        canonical: `/${lang}${path}`,
        languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
      },
    };
  };
}
