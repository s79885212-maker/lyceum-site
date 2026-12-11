import { loadContent, pageMetadata } from "@/lib/page";
import { PageHeader } from "@/components/PageParts";
import Gallery from "@/components/Gallery";

export const generateMetadata = pageMetadata("gallery");

export default async function GalleryPage({ params }) {
  const c = await loadContent(params);
  const g = c.t.pages.gallery;
  return (
    <>
      <PageHeader c={c} pageKey="gallery" lead={g.lead} />
      <Gallery photos={c.gallery} cats={c.galleryCats} t={g} />
    </>
  );
}
