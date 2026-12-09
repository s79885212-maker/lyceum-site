import { notFound } from "next/navigation";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { locales, hasLocale, getContent } from "@/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Splash from "@/components/Splash";
import FloatingContacts from "@/components/FloatingContacts";
import { siteUrl } from "@/lib/site-url";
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
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: `%s — ${t.meta.title}` },
    description: t.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  // c — tanlangan tildagi barcha matn va maʼlumotlar (header va footer uchun)
  const c = getContent(lang);

  return (
    <html lang={lang} suppressHydrationWarning className={`${inter.variable} ${interTight.variable} ${jetbrains.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <Splash lines={c.t.site.logoLines} />
        <Header c={c} />
        <main className="flex-1">{children}</main>
        <Footer c={c} />
        <FloatingContacts c={c} />
      </body>
    </html>
  );
}
