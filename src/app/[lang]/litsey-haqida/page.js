import { loadContent, pageMetadata } from "@/lib/page";
import { PageHeader } from "@/components/PageParts";
import { About, Staff } from "@/components/Sections";
import Stats from "@/components/Stats";

export const generateMetadata = pageMetadata("about");

export default async function AboutPage({ params }) {
  const c = await loadContent(params);
  return (
    <>
      <PageHeader c={c} pageKey="about" lead={c.t.pages.about.lead} />
      <About c={c} />
      <Stats c={c} />
      <Staff c={c} num="02" />
    </>
  );
}
