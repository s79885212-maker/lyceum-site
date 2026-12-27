import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import NewsPhotos from "./NewsPhotos";
import { PageHeader, SubPageHeader } from "./PageParts";

// Xodimlar admin panelda qoʻshgan boʻlim: sarlavha, matn, suratlar va ichki boʻlimlariga havolalar
export default function OwnPage({ c, page }) {
  const { title, text, photos } = page;
  const [first] = photos;
  const inside = c.nav.find((n) => n.key === page.key)?.submenu ?? [];
  return (
    <>
      {page.parent ? <SubPageHeader c={c} pageKey={page.parent} child={{ label: title }} /> : <PageHeader c={c} pageKey={page.key} />}
      <article className="space-y-12 bg-white py-12 lg:py-16">
        {text.length > 0 && (
          <div className="mx-auto w-full max-w-4xl space-y-5 break-words px-4 text-lg leading-relaxed text-ink/85">
            {text.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}
        {inside.length > 0 && (
          <ul className="mx-auto w-full max-w-4xl px-4">
            {inside.map((ch) => (
              <li key={ch.key} className="border-t border-navy-900/10 last:border-b">
                <Link href={ch.href} className="group flex items-center justify-between gap-4 py-5 font-display text-xl font-bold transition hover:text-brand-blue">
                  {ch.label} <ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        )}
        {photos.length > 1 && (
          <div className="mx-auto w-full max-w-5xl px-4">
            <NewsPhotos photos={photos} title={title} t={c.t.pages.gallery} />
          </div>
        )}
        {/* Bitta surat kesilmasdan, toʻliq koʻrinadi */}
        {photos.length === 1 && (
          <div className="mx-auto w-full max-w-4xl px-4">
            <Image src={first.src} alt={title} width={first.w} height={first.h} sizes="(min-width: 896px) 896px, 100vw" className="mx-auto h-auto max-h-[85vh] w-auto max-w-full rounded-2xl" />
          </div>
        )}
      </article>
    </>
  );
}
