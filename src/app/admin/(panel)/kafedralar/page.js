import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildStaff, buildTexts, choiceLabel } from "@/lib/content";
import { staffText } from "@/i18n/staff";
import { PageTitle, primaryCls } from "@/components/admin/ui";

export const instant = false;

export const metadata = { title: "Kafedralar" };

export default async function DepartmentsAdmin() {
  await requireUser();
  const { overrides } = await readContent();
  const { menu } = buildTexts("uz", overrides);
  const st = staffText.uz;
  return (
    <>
      <PageTitle title="Kafedralar" text="Maʼlumotini oʻzgartirish uchun oʻqituvchini tanlang.">
        <a href="/admin/kafedralar/yangi" className={primaryCls}>Oʻqituvchi qoʻshish</a>
      </PageTitle>
      <div className="space-y-5">
        {Object.entries(buildStaff(overrides)).map(([dept, people]) => (
          <details key={dept} className="group rounded-xl border border-navy-900/15 bg-white">
            <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-xl px-5 py-4 focus-visible:outline-2 focus-visible:outline-brand-blue">
              <span className="font-display text-xl font-bold">{menu[dept]}</span>
              <span className="text-muted">{people.length} nafar oʻqituvchi</span>
            </summary>
            <ul className="divide-y divide-navy-900/10 border-t border-navy-900/10 px-3 pb-2">
              {people.map((p) => (
                <li key={p.id}>
                  <a href={`/admin/kafedralar/${p.id}`} className="block px-2 py-3 transition hover:bg-paper">
                    <span className="font-semibold">{p.name}</span>
                    <span className="block text-sm text-muted">
                      {p.role && `${st.roles[p.role]}, `}{choiceLabel(st.subjects, p.subject, "uz")}, {st.years(p.years)} staj
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </>
  );
}
