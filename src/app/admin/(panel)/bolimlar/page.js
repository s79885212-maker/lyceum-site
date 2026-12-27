import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildMenu, buildTexts } from "@/lib/content";
import { PageTitle, primaryCls } from "@/components/admin/ui";

export const instant = false;

export const metadata = { title: "Menyu boʻlimlari" };

// Butun menyu saytdagi tartibida: xodimlar qoʻshgan boʻlimlar — tahrirlash havolasi, asl boʻlimlar — oddiy yozuv
export default async function PagesAdmin() {
  await requireUser();
  const { overrides } = await readContent();
  const { menu } = buildTexts("uz", overrides);
  const name = (x, cls) =>
    x.key.startsWith("page:") ? (
      <a href={`/admin/bolimlar/${x.slug}`} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-2 py-3 transition hover:bg-white">
        <span className={`${cls} break-words text-brand-blue`}>{menu[x.key]}</span>
        <span className="text-sm text-muted">Tahrirlash</span>
      </a>
    ) : (
      <span className={`${cls} block px-2 py-3`}>{menu[x.key]}</span>
    );
  return (
    <>
      <PageTitle title="Menyu boʻlimlari" text="Saytning yuqori menyusi. Siz qoʻshgan boʻlimlar koʻk rangda, ularni bosib tahrirlash mumkin.">
        <a href="/admin/bolimlar/yangi" className={primaryCls}>Boʻlim qoʻshish</a>
      </PageTitle>
      <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
        {buildMenu(overrides).filter((m) => !m.hidden).map((m) => (
          <li key={m.key}>
            {name(m, "text-lg font-bold")}
            {m.submenu.length > 0 && <ul className="mb-3 ml-3 border-l border-navy-900/15 pl-3">{m.submenu.map((ch) => <li key={ch.key}>{name(ch, "font-medium")}</li>)}</ul>}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-muted">Asl boʻlimlarning nomi <a href="/admin/aloqa/menu" className="font-semibold text-brand-blue hover:underline">Menyu nomlari</a> sahifasida oʻzgaradi.</p>
    </>
  );
}
