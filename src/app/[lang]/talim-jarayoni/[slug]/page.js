import { notFound } from "next/navigation";
import { loadContent, sectionMetadata } from "@/lib/page";
import { getSiteData } from "@/lib/content";
import { SubPageHeader, Admission, Graduates, Quality } from "@/components/PageParts";
import { Directions } from "@/components/Sections";

// Taʼlim jarayoni ichki boʻlimlari — har biri alohida sahifa: /uz/talim-jarayoni/qabul
export const instant = false;

const sections = {
  yonalishlar: (c) => <Directions c={c} id="yonalishlar" bare />,
  qabul: (c) => <Admission c={c} bare />,
  bitiruvchilar: (c) => <Graduates c={c} bare />,
  "talim-sifati": (c) => <Quality c={c} bare />,
};

export async function generateStaticParams() {
  const { menu } = await getSiteData();
  return menu.find((m) => m.key === "education").children.map((ch) => ({ slug: ch.id }));
}

export const generateMetadata = sectionMetadata("education");

export default async function EducationSectionPage({ params }) {
  const { slug } = await params;
  const c = await loadContent(params);
  const child = c.nav.find((n) => n.key === "education").children.find((ch) => ch.id === slug);
  if (!child || !sections[slug]) notFound();
  return (
    <>
      <SubPageHeader c={c} pageKey="education" child={child} />
      {sections[slug](c)}
    </>
  );
}
