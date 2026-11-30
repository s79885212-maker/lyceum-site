import { loadContent, pageMetadata } from "@/lib/page";
import { PageHeader, Admission, Graduates, Quality } from "@/components/PageParts";
import { Directions } from "@/components/Sections";

export const generateMetadata = pageMetadata("education");

export default async function EducationPage({ params }) {
  const c = await loadContent(params);
  return (
    <>
      <PageHeader c={c} pageKey="education" lead={c.t.pages.education.lead} />
      <Directions c={c} id="yonalishlar" num="01" />
      <Admission c={c} />
      <Graduates c={c} />
      <Quality c={c} />
    </>
  );
}
