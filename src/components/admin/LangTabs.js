"use client";

import { useState } from "react";

export const langs = [["uz", "Oʻzbekcha"], ["ru", "Ruscha"], ["en", "Inglizcha"], ["zh", "Xitoycha"]];

// Til yorliqlari. filled(lang) — shu tilda matn kiritilganmi; children(lang) — shu tilning maydonlari
export default function LangTabs({ filled, children }) {
  const [lang, setLang] = useState("uz");
  return (
    <div>
      <div role="group" aria-label="Til" className="flex flex-wrap gap-1 border-b border-navy-900/15">
        {langs.map(([l, label]) => (
          <button
            key={l}
            type="button"
            aria-pressed={l === lang}
            onClick={() => setLang(l)}
            className={`-mb-px min-h-11 border-b-2 px-3 text-left font-semibold transition sm:px-4 ${l === lang ? "border-brand-blue text-ink" : "border-transparent text-muted hover:text-ink"}`}
          >
            {label}
            {l !== "uz" && !filled(l) && <span className="ml-2 text-sm font-normal text-amber-700">boʻsh</span>}
          </button>
        ))}
      </div>
      <div className="pt-5">
        {lang !== "uz" && !filled(lang) && <p className="mb-5 rounded-lg bg-amber-50 px-4 py-3 text-amber-900">Tarjima yozilmasa, saytning shu tilidagi sahifasida oʻzbekcha matn chiqadi.</p>}
        {children(lang)}
      </div>
    </div>
  );
}
