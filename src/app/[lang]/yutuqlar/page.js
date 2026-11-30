import { loadContent, pageMetadata } from "@/lib/page";
import { PageHeader, Achievements } from "@/components/PageParts";

export const generateMetadata = pageMetadata("achievements");

export default async function AchievementsPage({ params }) {
  const c = await loadContent(params);
  return (
    <>
      <PageHeader c={c} pageKey="achievements" lead={c.t.pages.achievements.lead} />
      <Achievements c={c} />
    </>
  );
}
