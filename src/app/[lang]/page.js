import { notFound } from "next/navigation";
import { hasLocale, getContent } from "@/i18n";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import { Announcements, About, Directions, News, Teachers, Admission } from "@/components/Sections";
import Footer from "@/components/Footer";

export default async function Home({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  // c — tanlangan tildagi barcha matn va maʼlumotlar
  const c = getContent(lang);

  return (
    <>
      <Header c={c} />
      <main>
        <Hero c={c} />
        <Stats c={c} />
        <Announcements c={c} />
        <About c={c} />
        <Directions c={c} />
        <News c={c} />
        <Teachers c={c} />
        <Admission c={c} />
      </main>
      <Footer c={c} />
    </>
  );
}
