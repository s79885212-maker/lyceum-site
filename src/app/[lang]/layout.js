import { notFound } from "next/navigation";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { locales, hasLocale, getContent } from "@/i18n";
import "../globals.css";

// Matn uchun
const inter = Inter({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
});

// Sarlavhalar uchun
const interTight = Inter_Tight({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
});

// /uz, /ru, /en sahifalarini oldindan yaratish
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { t } = getContent(lang);
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${inter.variable} ${interTight.variable} ${jetbrains.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
