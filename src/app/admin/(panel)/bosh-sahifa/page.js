import { requireUser } from "@/lib/admin/auth";
import { homeSections } from "@/lib/admin/sections";
import { PageTitle } from "@/components/admin/ui";

export const instant = false;

export const metadata = { title: "Bosh sahifa" };

export default async function HomeAdmin() {
  await requireUser();
  return (
    <>
      <PageTitle title="Bosh sahifa" text="Saytda joylashgan tartibda. Oʻzgartirish uchun qismini tanlang." />
      <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
        {Object.entries(homeSections).map(([key, x]) => (
          <li key={key}>
            <a href={`/admin/bosh-sahifa/${key}`} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-2 py-5 transition hover:bg-white">
              <span className="font-display text-xl font-bold">{x.title}</span>
              <span className="text-muted">{x.about}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
