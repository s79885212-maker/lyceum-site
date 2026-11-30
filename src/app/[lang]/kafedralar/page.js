import { loadContent, pageMetadata } from "@/lib/page";
import { PageHeader, Departments } from "@/components/PageParts";

export const generateMetadata = pageMetadata("departments");

export default async function DepartmentsPage({ params }) {
  const c = await loadContent(params);
  return (
    <>
      <PageHeader c={c} pageKey="departments" lead={c.t.pages.departments.lead} />
      <Departments c={c} />
    </>
  );
}
