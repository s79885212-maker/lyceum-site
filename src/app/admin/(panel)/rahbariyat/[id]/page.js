import { notFound } from "next/navigation";
import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildLeaders } from "@/lib/content";
import { locales } from "@/i18n/locales";
import { PageTitle } from "@/components/admin/ui";
import LeaderForm from "@/components/admin/LeaderForm";

export const instant = false;

export const metadata = { title: "Rahbariyat" };

export default async function EditLeader({ params, searchParams }) {
  await requireUser();
  const { id } = await params;
  const { saqlandi } = await searchParams;
  const { overrides, versions } = await readContent();
  const leaders = buildLeaders(overrides);
  const isNew = id === "yangi";
  const x = isNew ? { days: [], names: {}, titles: {} } : leaders.find((l) => l.key === id);
  if (!x) notFound();
  const [from = "", to = ""] = x.hours ? x.hours.split("–") : [];
  const leader = {
    key: isNew ? undefined : x.key,
    version: versions[`leader.${id}`] ?? 0,
    pos: String(isNew ? leaders.length + 1 : leaders.indexOf(x) + 1),
    photo: x.photo ?? null,
    phone: x.phone ?? "",
    days: x.days,
    from,
    to,
    names: Object.fromEntries(locales.map((l) => [l, [x.names[l]?.[0] ?? "", x.names[l]?.[1] ?? ""]])),
    titles: Object.fromEntries(locales.map((l) => [l, x.titles[l] ?? ""])),
  };
  return (
    <>
      <PageTitle title={isNew ? "Rahbar qoʻshish" : "Rahbar maʼlumoti"} />
      <LeaderForm leader={leader} justSaved={Boolean(saqlandi)} />
    </>
  );
}
