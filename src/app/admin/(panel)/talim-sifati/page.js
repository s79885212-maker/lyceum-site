import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildTexts } from "@/lib/content";
import { locales } from "@/i18n/locales";
import { PageTitle } from "@/components/admin/ui";
import QualityForm from "@/components/admin/QualityForm";

export const instant = false;

export const metadata = { title: "Taʼlim sifati" };

export default async function QualityAdmin() {
  await requireUser();
  const { overrides, versions } = await readContent();
  const saved = overrides.quality?.items;
  const items = [0, 1, 2, 3].map((i) =>
    Object.fromEntries(
      locales.map((l) => {
        const x = saved ? saved[i][l] : { title: buildTexts(l, overrides).pages.education.quality.items[i] };
        return [l, { title: x?.title ?? "", text: x?.text ?? "" }];
      }),
    ),
  );
  return (
    <>
      <PageTitle title="Taʼlim sifati" text="Saytdagi toʻrtta blok. Matn yozilmagan blokda faqat nomi chiqadi." />
      <QualityForm items={items} version={versions.quality ?? 0} />
    </>
  );
}
