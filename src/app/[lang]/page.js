import { notFound } from "next/navigation";
import { hasLocale, getContent } from "@/i18n";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import { Announcements, About, Directions, Life, Staff, Contact } from "@/components/Sections";

export default async function Home({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  // c — tanlangan tildagi barcha matn va maʼlumotlar
  const c = await getContent(lang);

  return (
    <>
      <Hero c={c} />
      <Stats c={c} />
      <Announcements c={c} />
      <About c={c} />
      <Directions c={c} link={{ label: c.t.pages.more, href: c.pages.education }} />
      <Life c={c} link={{ label: c.t.pages.more, href: c.pages.news }} />
      <Staff c={c} />
      <Contact c={c} />
    </>
  );
}
