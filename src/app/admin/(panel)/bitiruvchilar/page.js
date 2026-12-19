import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildSiteData } from "@/lib/content";
import { PageTitle } from "@/components/admin/ui";
import GraduatesForm from "@/components/admin/GraduatesForm";

export const instant = false;

export const metadata = { title: "Bitiruvchilar" };

export default async function GraduatesAdmin() {
  await requireUser();
  const { overrides, versions } = await readContent();
  const list = buildSiteData(overrides).graduates.map((g) => ({ ...g, version: versions[`graduate.${g.id}`] }));
  return (
    <>
      <PageTitle title="Bitiruvchilar" text="Oliygohga kirgan bitiruvchilar roʻyxati. Ismlar saytda hammaga koʻrinadi, shuning uchun oʻquvchining roziligini oling." />
      <GraduatesForm list={list} year={new Date().getFullYear()} />
    </>
  );
}
