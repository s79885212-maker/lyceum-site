import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import { Announcements, About, Directions, News, Teachers, Admission } from "@/components/Sections";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Announcements />
        <About />
        <Directions />
        <News />
        <Teachers />
        <Admission />
      </main>
      <Footer />
    </>
  );
}
