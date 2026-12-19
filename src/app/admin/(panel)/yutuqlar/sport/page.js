import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildSiteData, buildTexts } from "@/lib/content";
import { PageTitle } from "@/components/admin/ui";
import AlbumForm from "@/components/admin/AlbumForm";

export const instant = false;

export const metadata = { title: "Sport suratlari" };

export default async function SportPhotosAdmin() {
  await requireUser();
  const { overrides, versions } = await readContent();
  const { sportPhotos, sportCats } = buildSiteData(overrides);
  const names = buildTexts("uz", overrides).pages.achievements.sportCats;
  return (
    <>
      <PageTitle title="Sport suratlari" text="Musobaqalardan suratlar. Oʻzgarishlar “Saqlash” bosilgandan keyin saytga chiqadi." />
      <AlbumForm album="sportPhotos" photos={sportPhotos} cats={sportCats.map((key) => [key, names[key]])} version={versions["site.sportPhotos"] ?? 0} siteHref="/uz/yutuqlar/sport" />
    </>
  );
}
