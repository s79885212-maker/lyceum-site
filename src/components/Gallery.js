"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Galereya: kategoriya boʻyicha filtr + rasmni katta qilib koʻrish (strelkalar, Esc)
export default function Gallery({ photos, cats, t, bare }) {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState(-1); // ochilgan rasm indeksi (-1 — yopiq)
  const list = cat === "all" ? photos : photos.filter((p) => p.cat === cat);
  const label = (key) => cats.find((c) => c.key === key)?.label ?? "";

  const close = useCallback(() => setOpen(-1), []);
  const step = useCallback((d) => setOpen((i) => (i + d + list.length) % list.length), [list.length]);

  useEffect(() => {
    if (open < 0) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const tabs = [{ key: "all", label: t.all }, ...cats];
  const current = list[open];

  return (
    <section className={bare ? undefined : "bg-white py-12 lg:py-20"}>
      <div className={bare ? undefined : "w-full px-4 lg:px-10"}>
        {/* Kategoriyalar */}
        <div className="flex flex-wrap gap-2" role="tablist">
          {tabs.map((tab) => {
            const count = tab.key === "all" ? photos.length : photos.filter((p) => p.cat === tab.key).length;
            const active = tab.key === cat;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCat(tab.key)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active ? "bg-navy-800 text-white" : "bg-paper text-navy-800 hover:bg-navy-900/10"
                }`}
              >
                {tab.label} <span className={active ? "text-white/60" : "text-muted"}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Rasmlar */}
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-4">
          {list.map((p, i) => (
            // Birinchi rasm (vertikal fasad) — ikki qator balandlikda
            <li key={p.src} className={i === 0 && p.h > p.w ? "row-span-2" : undefined}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className={`group relative block w-full overflow-hidden ${i === 0 && p.h > p.w ? "h-full min-h-full" : "aspect-[4/3]"} rounded-2xl bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue`}
                aria-label={label(p.cat)}
              >
                <Image
                  src={p.src}
                  alt={label(p.cat)}
                  fill
                  sizes="(min-width: 1536px) 25vw, (min-width: 1024px) 33vw, 50vw"
                  className={`object-cover transition duration-500 group-hover:scale-[1.03] ${p.h > p.w && i !== 0 ? "object-[50%_20%]" : ""}`}
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/70 to-transparent px-4 pb-3 pt-10 text-left text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">
                  {label(p.cat)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Katta koʻrinish */}
      {current && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={label(current.cat)}
          onClick={close}
        >
          <div className="relative h-full max-h-[85vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={label(current.cat)} fill sizes="100vw" className="object-contain" priority />
          </div>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm font-semibold text-white/80">
            {label(current.cat)} · {open + 1} / {list.length}
          </p>
          <button type="button" onClick={close} aria-label={t.close} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X className="h-6 w-6" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label={t.prev} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <ChevronLeft className="h-7 w-7" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label={t.next} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>
      )}
    </section>
  );
}
