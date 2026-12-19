import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildLeaders } from "@/lib/content";
import { PageTitle, primaryCls } from "@/components/admin/ui";

export const instant = false;

export const metadata = { title: "Rahbariyat" };

export default async function LeadersAdmin() {
  await requireUser();
  const leaders = buildLeaders((await readContent()).overrides);
  return (
    <>
      <PageTitle title="Rahbariyat" text="Tahrirlash uchun kishini tanlang.">
        <a href="/admin/rahbariyat/yangi" className={primaryCls}>Rahbar qoʻshish</a>
      </PageTitle>
      <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
        {leaders.map((x) => (
          <li key={x.key}>
            <a href={`/admin/rahbariyat/${x.key}`} className="flex items-center gap-4 px-2 py-3.5 transition hover:bg-white">
              <span className="h-16 w-13 shrink-0 overflow-hidden rounded-md bg-navy-900/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {x.photo && <img src={x.photo} alt="" className="h-full w-full object-cover object-top" />}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{x.names.uz.join(" ")}</span>
                <span className="mt-0.5 block text-sm text-muted">{x.titles.uz}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
