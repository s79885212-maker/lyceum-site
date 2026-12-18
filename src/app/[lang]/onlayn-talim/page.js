import { loadContent, pageMetadata } from "@/lib/page";
import { PageHeader, OnlineSubjects } from "@/components/PageParts";

export const generateMetadata = pageMetadata("online");

export default async function OnlinePage({ params }) {
  const c = await loadContent(params);
  return (
    <>
      <PageHeader c={c} pageKey="online" lead={c.t.pages.online.lead} />
      <OnlineSubjects c={c} />
    </>
  );
}
