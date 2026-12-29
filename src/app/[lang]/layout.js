import { notFound } from "next/navigation";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { locales, hasLocale, getContent } from "@/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Splash from "@/components/Splash";
import FloatingContacts from "@/components/FloatingContacts";
import BackToTop from "@/components/BackToTop";
import Snow from "@/components/Snow";
import JsonLd from "@/components/JsonLd";
import { describe, schoolJsonLd } from "@/lib/about-site";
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
  const { t } = await getContent(lang);
  const description = `${t.meta.description} ${describe(t, t.hero.text)}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: `%s — ${t.meta.title}` },
    description,
    // Havola yuborilganda (Telegram, Facebook ...) chiqadigan rasm va matn
    openGraph: {
      type: "website",
      siteName: t.site.fullName,
      title: t.meta.title,
      description,
      locale: { uz: "uz_UZ", ru: "ru_RU", en: "en_US", zh: "zh_CN" }[lang],
      url: `/${lang}`,
      images: [{ url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: t.site.fullName }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description,
      images: [`/og-${lang}.jpg`],
    },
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
  const c = await getContent(lang);

  return (
    <html lang={lang} suppressHydrationWarning className={`${inter.variable} ${interTight.variable} ${jetbrains.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        {/* Yuklanish ekrani shu seansda koʻrilgan boʻlsa, birinchi kadrdayoq yashiriladi */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("splash"))document.documentElement.classList.add("splash-seen")}catch(e){}`,
          }}
        />
        <JsonLd data={await schoolJsonLd(c)} />
        <Splash lines={c.t.site.logoLines} />
        <Header c={c} />
        <main className="flex-1">{children}</main>
        <Footer c={c} />
        <FloatingContacts c={c} />
        <BackToTop label={c.t.ui.toTop} />
        <Snow />
      </body>
    </html>
  );
}
