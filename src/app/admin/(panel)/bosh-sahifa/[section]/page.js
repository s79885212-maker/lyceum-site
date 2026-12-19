import { notFound } from "next/navigation";
import { requireUser } from "@/lib/admin/auth";
import { homeSections, isLang } from "@/lib/admin/sections";
import { readContent } from "@/lib/admin/store";
import { buildHome } from "@/lib/content";
import { locales } from "@/i18n/locales";
import { PageTitle } from "@/components/admin/ui";
import SectionForm from "@/components/admin/SectionForm";

export const instant = false;

export const metadata = { title: "Bosh sahifa" };

// Forma uchun: tarjimasi yoʻq joylar boʻsh, sonlar matn koʻrinishida
const toForm = (fields, data) =>
  Object.fromEntries(
    fields.map(([name, type]) => {
      const v = data[name];
      if (isLang(type)) return [name, Object.fromEntries(locales.map((l) => [l, v?.[l] ?? ""]))];
      return [name, type === "photo" ? (v ?? null) : String(v ?? "")];
    }),
  );

export default async function EditHomeSection({ params }) {
  await requireUser();
  const { section } = await params;
  if (!Object.hasOwn(homeSections, section)) notFound();
  const { title, about, fields, items } = homeSections[section];
  const { overrides, versions } = await readContent();
  const data = buildHome(overrides)[section];
  const initial = { ...toForm(fields, data), items: data.items.map((x, i) => ({ id: `q${i}`, ...toForm(items.fields, x) })) };
  return (
    <>
      <PageTitle title={title} text={`${about}.`} />
      <SectionForm section={section} initial={initial} version={versions[`home.${section}`] ?? 0} />
    </>
  );
}
