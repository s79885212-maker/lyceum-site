import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildOlympiads, buildPages, buildSiteData, buildStaff } from "@/lib/content";
import { PageTitle, primaryCls } from "@/components/admin/ui";

export const instant = false;

export default async function AdminHome() {
  const user = await requireUser();
  const { overrides } = await readContent();
  const data = buildSiteData(overrides);
  const filled = overrides.quality?.items.filter((x) => x.uz.text).length ?? 0;
  const pages = buildPages(overrides).length;
  const rows = [
    ["/admin/bosh-sahifa", "Bosh sahifa", "Matnlar, raqamlar, suratlar va “Litsey haqida”"],
    ["/admin/yangiliklar", "Yangiliklar", `${data.news.filter((n) => !n.olympiad).length} ta yangilik saytda`],
    ["/admin/qabul", "Yoʻnalishlar va qabul", `${data.directions.length} ta yoʻnalish, ${data.directions.reduce((n, d) => n + d.places, 0)} oʻrin`],
    ["/admin/bitiruvchilar", "Bitiruvchilar", data.graduates.length ? `${data.graduates.length} nafar bitiruvchi` : "Roʻyxat hali boʻsh"],
    ["/admin/talim-sifati", "Taʼlim sifati", `4 ta blokdan ${filled} tasida matn bor`],
    ["/admin/onlayn-talim", "Onlayn taʼlim", `${data.onlineSubjects.length} ta fandan ${data.onlineSubjects.filter((s) => s.link).length} tasida havola bor`],
    ["/admin/rahbariyat", "Rahbariyat", `${data.leaders.length} nafar rahbar`],
    ["/admin/kafedralar", "Kafedralar", `${Object.values(buildStaff(overrides)).flat().length} nafar oʻqituvchi`],
    ["/admin/yutuqlar", "Yutuqlar", `${buildOlympiads(overrides).length} ta olimpiada, ${data.certificates.length} ta sertifikat`],
    ["/admin/galereya", "Galereya", `${data.gallery.length} ta surat`],
    ["/admin/bolimlar", "Menyu boʻlimlari", pages ? `${pages} ta qoʻshilgan boʻlim` : "Saytga yangi boʻlim qoʻshish"],
    ["/admin/aloqa", "Aloqa va menyu", "Telefon, manzil, ijtimoiy tarmoqlar va menyu nomlari"],
  ];
  return (
    <>
      <PageTitle title={`Salom, ${user.name}!`} text="Boʻlimni tanlang. Saqlangan oʻzgarishlar saytda bir necha soniyada koʻrinadi.">
        <a href="/admin/yangiliklar/yangi" className={primaryCls}>Yangilik qoʻshish</a>
      </PageTitle>
      <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
        {rows.map(([href, title, text]) => (
          <li key={href}>
            <a href={href} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-2 py-5 transition hover:bg-white">
              <span className="font-display text-xl font-bold">{title}</span>
              <span className="text-muted">{text}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8"><a href="/admin/qollanma" className="font-semibold text-brand-blue hover:underline">Qoʻllanmani oʻqish</a></p>
      <p className="mt-3"><a href="/uz" target="_blank" rel="noopener" className="font-semibold text-brand-blue hover:underline">Saytga oʻtish</a></p>
    </>
  );
}
