import { requireUser } from "@/lib/admin/auth";
import { describe } from "@/lib/admin/history";
import { readHistory } from "@/lib/admin/store";
import { Notice, PageTitle, secondaryCls } from "@/components/admin/ui";
import RestoreButton from "@/components/admin/RestoreButton";

export const instant = false;

export const metadata = { title: "Oʻzgarishlar tarixi" };

const PAGE = 40;
const time = new Intl.DateTimeFormat("uz-Latn-UZ", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tashkent" });

// Oxirgi oʻzgarish bekor qilinadi, eskirogʻi esa oʻsha paytdagi holatiga qaytariladi
function action({ latest, data }) {
  if (latest && data.deleted) return { label: "Qaytarish", question: "Oʻchirilgan maʼlumot saytga qaytsinmi?" };
  if (latest) return { label: "Bekor qilish", question: "Shu oʻzgarishdan oldingi holat qaytsinmi?" };
  if (data.deleted) return null;
  return { label: "Shu holatga qaytarish", question: "Keyingi oʻzgarishlar oʻrniga shu holat qaytsinmi?" };
}

export default async function HistoryPage({ searchParams }) {
  await requireUser();
  const { oldin, ochirilgan, tayyor } = await searchParams;
  const deleted = ochirilgan === "1";
  const found = await readHistory({ before: /^\d{1,15}$/.test(oldin) ? oldin : null, deleted, limit: PAGE + 1 });
  const rows = found.slice(0, PAGE);
  const tab = (on) => `inline-flex min-h-11 items-center border-b-2 px-1 font-semibold ${on ? "border-brand-blue text-ink" : "border-transparent text-muted hover:text-ink"}`;
  return (
    <>
      <PageTitle title="Oʻzgarishlar tarixi" text="Kim, qachon va nimani oʻzgartirgani. Xato boʻlsa, oldingi holatini qaytarish mumkin." />
      {tayyor && <div className="mb-6"><Notice ok="Qaytarildi. Oʻzgarish bir necha soniyada saytda koʻrinadi." /></div>}
      <div className="flex gap-6">
        <a href="/admin/tarix" aria-current={deleted ? undefined : "page"} className={tab(!deleted)}>Hamma oʻzgarishlar</a>
        <a href="/admin/tarix?ochirilgan=1" aria-current={deleted ? "page" : undefined} className={tab(deleted)}>Oʻchirilganlar</a>
      </div>
      {rows.length === 0 && <p className="border-t border-navy-900/10 py-8 text-muted">{deleted ? "Oʻchirilgan maʼlumot yoʻq." : "Hali oʻzgarish yoʻq."}</p>}
      <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
        {rows.map((row) => {
          const { section, title, href, did } = describe(row);
          const button = action(row);
          return (
            <li key={row.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-2 py-5">
              <div className="min-w-0 flex-1 basis-72">
                <p className="break-words text-lg font-bold">
                  {row.latest && !row.data.deleted ? <a href={href} className="hover:underline">{title}</a> : title}
                </p>
                <p className="mt-0.5 text-muted">
                  {section && `${section}. `}<span className="font-medium text-ink">{row.who}</span> {did}, <span className="whitespace-nowrap">{time.format(new Date(row.saved_at))}</span>
                </p>
              </div>
              {button && <RestoreButton id={String(row.id)} version={row.version} {...button} />}
            </li>
          );
        })}
      </ul>
      {found.length > PAGE && (
        <a href={`/admin/tarix?oldin=${rows.at(-1).id}${deleted ? "&ochirilgan=1" : ""}`} className={`${secondaryCls} mt-6`}>Oldingilarini koʻrsatish</a>
      )}
    </>
  );
}
