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
    return {
      title: getContent(lang).t.menu[key],
      // Google/Yandex uchun: shu sahifaning asosiy manzili va boshqa tillardagi versiyalari
      alternates: {
        canonical: `/${lang}${path}`,
        languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
      },
    };
  };
}
