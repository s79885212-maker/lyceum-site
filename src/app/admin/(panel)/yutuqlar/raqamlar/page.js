import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildAchievements } from "@/lib/content";
import { locales } from "@/i18n/locales";
import { PageTitle } from "@/components/admin/ui";
import AchievementsForm from "@/components/admin/AchievementsForm";

export const instant = false;

export const metadata = { title: "Yutuqlar raqamlarda" };

export default async function AchievementNumbersAdmin() {
  await requireUser();
  const { overrides, versions } = await readContent();
  const { years, medals } = buildAchievements(overrides);
  return (
    <>
      <PageTitle title="Yutuqlar raqamlarda" />
      <AchievementsForm
        years={years.map(([year, n]) => ({ year, n: String(n) }))}
        medals={medals.map((m) => ({ value: m.value, label: Object.fromEntries(locales.map((l) => [l, m.label[l] ?? ""])) }))}
        version={versions.achievements ?? 0}
      />
    </>
  );
}
