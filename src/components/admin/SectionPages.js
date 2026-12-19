import { notFound } from "next/navigation";
import { requireUser } from "@/lib/admin/auth";
import { isLang } from "@/lib/admin/sections";
import { readContent } from "@/lib/admin/store";
import { buildHome } from "@/lib/content";
import { locales } from "@/i18n/locales";
import { PageTitle } from "./ui";
import SectionForm from "./SectionForm";

// Boʻlim qismlari roʻyxati
export async function SectionList({ title, text, path, sections }) {
  await requireUser();
  return (
    <>
      <PageTitle title={title} text={text} />
      <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
        {Object.entries(sections).map(([key, x]) => (
          <li key={key}>
            <a href={`${path}/${key}`} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-2 py-5 transition hover:bg-white">
              <span className="font-display text-xl font-bold">{x.title}</span>
              <span className="text-muted">{x.about}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

// Forma uchun: tarjimasi yoʻq joylar boʻsh, sonlar matn koʻrinishida
const toForm = (fields, data) =>
  Object.fromEntries(
    fields.map(([name, type]) => {
      const v = data[name];
      if (isLang(type)) return [name, Object.fromEntries(locales.map((l) => [l, v?.[l] ?? ""]))];
      return [name, type === "photo" ? (v ?? null) : String(v ?? "")];
    }),
  );

// Bitta qismni tahrirlash
export async function SectionEditor({ params, sections }) {
  await requireUser();
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();
  const { title, about, fields, items } = sections[section];
  const { overrides, versions } = await readContent();
  const data = buildHome(overrides)[section];
  const initial = toForm(fields, data);
  if (items) initial.items = data.items.map((x, i) => ({ id: `q${i}`, ...toForm(items.fields, x) }));
  return (
    <>
      <PageTitle title={title} text={`${about}.`} />
      <SectionForm section={section} initial={initial} version={versions[`home.${section}`] ?? 0} />
    </>
  );
}
