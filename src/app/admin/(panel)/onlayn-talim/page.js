import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildSiteData } from "@/lib/content";
import { staffText } from "@/i18n/staff";
import { PageTitle } from "@/components/admin/ui";
import OnlineForm from "@/components/admin/OnlineForm";

export const instant = false;

export const metadata = { title: "Onlayn taʼlim" };

export default async function OnlineAdmin() {
  await requireUser();
  const { overrides, versions } = await readContent();
  const subjects = buildSiteData(overrides).onlineSubjects.map((s) => ({ key: s.key, link: s.link, name: staffText.uz.subjects[s.key] }));
  return (
    <>
      <PageTitle title="Onlayn taʼlim" text="Har bir fanning Telegram kanali. Havola boʻsh boʻlsa, saytda “Tez orada” deb chiqadi." />
      <OnlineForm subjects={subjects} version={versions.online ?? 0} />
    </>
  );
}
