"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { directions } from "@/data/site";

// Hozircha forma hech qayerga yubormaydi.
// Admin panel ulangach, arizalar "Arizalar" boʻlimiga tushadi.
export default function AdmissionForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-3xl bg-white p-10 text-center text-ink">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-green text-white">
          <Check className="h-7 w-7" />
        </span>
        <p className="mt-5 text-2xl font-extrabold">Arizangiz qabul qilindi</p>
        <p className="mt-2 text-muted">Tez orada siz bilan bogʻlanamiz.</p>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-navy-900/10 bg-paper px-4 py-3.5 text-ink outline-none transition placeholder:text-muted/70 focus:border-brand-blue focus:bg-white focus:ring-4 focus:ring-brand-blue/10";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-4 rounded-3xl bg-white p-6 text-ink sm:grid-cols-2 sm:p-8"
    >
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold">Oʻquvchining F.I.Sh.</span>
        <input required name="name" className={field} placeholder="Masalan: Aliyev Sardor" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-semibold">Telefon raqam</span>
        <input required name="phone" type="tel" className={field} placeholder="+998 __ ___-__-__" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-semibold">Maktab va sinf</span>
        <input name="school" className={field} placeholder="12-maktab, 9-sinf" />
      </label>
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold">Yoʻnalish</span>
        <select name="direction" className={field} defaultValue="">
          <option value="" disabled>
            Tanlang
          </option>
          {directions.map((d) => (
            <option key={d.title}>{d.title} ({d.subjects})</option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="mt-2 bg-navy-900 px-8 py-4 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-brand-blue sm:col-span-2"
      >
        Ariza yuborish
      </button>
    </form>
  );
}
