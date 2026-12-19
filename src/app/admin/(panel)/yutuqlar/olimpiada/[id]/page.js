import { notFound } from "next/navigation";
import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildOlympiads, olympiadStage } from "@/lib/content";
import { locales } from "@/i18n/locales";
import { staffText } from "@/i18n/staff";
import uz from "@/i18n/uz";
import { PageTitle } from "@/components/admin/ui";
import OlympiadForm from "@/components/admin/OlympiadForm";

export const instant = false;

export const metadata = { title: "Olimpiada natijasi" };

const allLangs = (value) => Object.fromEntries(locales.map((l) => [l, value?.[l] ?? ""]));

function blank() {
  const date = new Date(Date.now() + 5 * 3600_000).toISOString().slice(0, 10); // Toshkent vaqti
  const year = Number(date.slice(0, 4)) - (Number(date.slice(5, 7)) < 9 ? 1 : 0);
  return { date, year: `${year}/${year + 1}`, subject: null, stage: olympiadStage, photos: [], results: [{ place: 1, score: "", name: {} }], texts: {} };
}

export default async function EditOlympiad({ params, searchParams }) {
  await requireUser();
  const { id } = await params;
  const { saqlandi } = await searchParams;
  const { overrides, versions } = await readContent();
  const isNew = id === "yangi";
  const x = isNew ? blank() : buildOlympiads(overrides).find((o) => o.slug === id);
  if (!x) notFound();
  const item = {
    ...x,
    version: versions[`olympiad.${id}`] ?? 0,
    subject: x.subject && typeof x.subject === "object" ? allLangs(x.subject) : x.subject,
    stage: allLangs(x.stage),
    results: x.results.map((r) => ({ ...r, name: allLangs(r.name) })),
    texts: Object.fromEntries(locales.map((l) => [l, { title: x.texts[l]?.title ?? "", text: (x.texts[l]?.text ?? []).join("\n\n") }])),
  };
  return (
    <>
      <PageTitle title={isNew ? "Olimpiada natijasini qoʻshish" : "Olimpiada natijasi"} />
      <OlympiadForm item={item} subjects={Object.entries(staffText.uz.subjects)} places={uz.pages.achievements.places} justSaved={Boolean(saqlandi)} />
    </>
  );
}
