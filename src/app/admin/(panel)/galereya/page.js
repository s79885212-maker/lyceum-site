import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildSiteData, buildTexts } from "@/lib/content";
import { PageTitle } from "@/components/admin/ui";
import AlbumForm from "@/components/admin/AlbumForm";

export const instant = false;

export const metadata = { title: "Galereya" };

export default async function GalleryAdmin() {
  await requireUser();
  const { overrides, versions } = await readContent();
  const { gallery, galleryCats } = buildSiteData(overrides);
  const names = buildTexts("uz", overrides).pages.gallery.cats;
  return (
    <>
      <PageTitle title="Galereya" text="Litsey suratlari. Oʻzgarishlar “Saqlash” bosilgandan keyin saytga chiqadi." />
      <AlbumForm album="gallery" photos={gallery} cats={galleryCats.map((key) => [key, names[key]])} version={versions["site.gallery"] ?? 0} siteHref="/uz/galereya" />
    </>
  );
}
