import { notFound } from "next/navigation";
import { requireUser } from "@/lib/admin/auth";
import { menuPlaces } from "@/lib/admin/places";
import { readContent } from "@/lib/admin/store";
import { buildMenu, buildPages } from "@/lib/content";
import { locales } from "@/i18n/locales";
import { PageTitle } from "@/components/admin/ui";
import MenuPageForm from "@/components/admin/MenuPageForm";

export const instant = false;

export const metadata = { title: "Boʻlimni tahrirlash" };

export default async function EditPage({ params, searchParams }) {
  await requireUser();
  const { slug } = await params;
  const { saqlandi } = await searchParams;
  const { overrides, versions } = await readContent();
  const page = buildPages(overrides).find((x) => x.slug === slug);
  if (!page) notFound();
  const tree = buildMenu(overrides).filter((m) => !m.hidden);
  const siblings = page.parent ? tree.find((m) => m.key === page.parent).submenu : tree;
  const item = {
    slug,
    version: versions[`page.${slug}`],
    parent: page.parent,
    after: siblings[siblings.findIndex((x) => x.key === page.key) - 1]?.key ?? "",
    photos: page.photos,
    texts: Object.fromEntries(locales.map((l) => [l, { title: page.texts[l]?.title ?? "", text: (page.texts[l]?.text ?? []).join("\n\n") }])),
  };
  return (
    <>
      <PageTitle title="Boʻlimni tahrirlash" />
      <MenuPageForm item={item} places={menuPlaces(overrides, page.key)} justSaved={Boolean(saqlandi)} />
    </>
  );
}
