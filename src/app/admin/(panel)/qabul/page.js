import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildAdmission } from "@/lib/content";
import { locales } from "@/i18n/locales";
import { PageTitle } from "@/components/admin/ui";
import AdmissionForm from "@/components/admin/AdmissionForm";

export const instant = false;

export const metadata = { title: "Yoʻnalishlar va qabul" };

const allLangs = (value, fn = (v) => v) => Object.fromEntries(locales.map((l) => [l, fn(value[l] ?? "")]));

export default async function AdmissionAdmin() {
  await requireUser();
  const { overrides, versions } = await readContent();
  const x = buildAdmission(overrides);
  const initial = {
    ...x,
    years: String(x.years),
    perks: x.perks.map((p) => allLangs(p)),
    directions: x.directions.map((d) => ({
      icon: d.icon,
      places: String(d.places),
      ru: String(d.ru),
      title: allLangs(d.title),
      subjects: allLangs(d.subjects, (v) => v.replaceAll(" · ", ", ")),
    })),
  };
  return (
    <>
      <PageTitle title="Yoʻnalishlar va qabul" />
      <AdmissionForm initial={initial} version={versions.admission ?? 0} />
    </>
  );
}
