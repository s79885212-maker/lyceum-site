import { requireUser } from "@/lib/admin/auth";
import { newsTags } from "@/lib/content";
import { locales } from "@/i18n/locales";
import { PageTitle } from "@/components/admin/ui";
import NewsForm from "@/components/admin/NewsForm";

export const instant = false;

export const metadata = { title: "Yangilik qoʻshish" };

export default async function NewNews() {
  await requireUser();
  const tags = Object.keys(newsTags);
  const item = {
    version: 0,
    date: new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Samarkand" }).format(new Date()),
    tag: tags.includes("Tadbir") ? "Tadbir" : tags[0],
    photos: [],
    texts: Object.fromEntries(locales.map((l) => [l, { title: "", text: "" }])),
  };
  return (
    <>
      <PageTitle title="Yangilik qoʻshish" text="Oʻzbekcha matn va kamida bitta surat kerak. Tarjimalarni hozir yoki keyinroq qoʻshish mumkin." />
      <NewsForm item={item} tags={tags} />
    </>
  );
}
