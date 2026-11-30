import { loadContent, pageMetadata } from "@/lib/page";
import { PageHeader, Leadership } from "@/components/PageParts";

export const generateMetadata = pageMetadata("leadership");

export default async function LeadershipPage({ params }) {
  const c = await loadContent(params);
  return (
    <>
      <PageHeader c={c} pageKey="leadership" lead={c.t.pages.leadership.lead} />
      <Leadership c={c} />
    </>
  );
}
