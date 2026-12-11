import { notFound } from "next/navigation";
import { locales, hasLocale, getContent } from "@/i18n";
import { menu } from "@/data/site";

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
    const path = `/${menu.find((m) => m.key === key).slug}`;
    const { t } = getContent(lang);
    const title = `${t.menu[key]} — ${t.meta.title}`;
    return {
      title: t.menu[key],
      // Havola yuborilganda: sahifa nomi + litsey rasmi
      openGraph: {
        type: "website",
        siteName: t.site.fullName,
        title,
        description: t.meta.description,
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
