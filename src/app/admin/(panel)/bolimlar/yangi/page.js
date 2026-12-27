import { requireUser } from "@/lib/admin/auth";
import { menuPlaces } from "@/lib/admin/places";
import { readContent } from "@/lib/admin/store";
import { locales } from "@/i18n/locales";
import { PageTitle } from "@/components/admin/ui";
import MenuPageForm from "@/components/admin/MenuPageForm";

export const instant = false;

export const metadata = { title: "Boʻlim qoʻshish" };

export default async function NewPage() {
  await requireUser();
  const places = menuPlaces((await readContent()).overrides);
  const item = { version: 0, parent: "", after: places[""].at(-1).key, photos: [], texts: Object.fromEntries(locales.map((l) => [l, { title: "", text: "" }])) };
  return (
    <>
      <PageTitle title="Boʻlim qoʻshish" text="Nomi menyuda chiqadi, bosilganda matn va suratlar bilan alohida sahifa ochiladi." />
      <MenuPageForm item={item} places={places} />
    </>
  );
}
