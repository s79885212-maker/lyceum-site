import { notFound } from "next/navigation";
import { hasLocale, getContent } from "@/i18n";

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
    return { title: getContent(lang).t.menu[key] };
  };
}
