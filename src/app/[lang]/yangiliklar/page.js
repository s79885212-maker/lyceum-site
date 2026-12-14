import { loadContent, pageMetadata } from "@/lib/page";
import { PageHeader } from "@/components/PageParts";
import { Life } from "@/components/Sections";
import { NewsList } from "@/components/News";

export const generateMetadata = pageMetadata("news");

export default async function NewsPage({ params }) {
  const c = await loadContent(params);
  return (
    <>
      <PageHeader c={c} pageKey="news" lead={c.t.pages.news.lead} />
      <NewsList c={c} />
      <Life c={c} num="01" />
    </>
  );
}
