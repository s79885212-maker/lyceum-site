"use client";

import { useState } from "react";
import { Check } from "lucide-react";

// Hozircha forma hech qayerga yubormaydi.
// Admin panel ulangach, arizalar "Arizalar" boʻlimiga tushadi.
export default function AdmissionForm({ f, directions }) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-3xl bg-white p-10 text-center text-ink">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-green text-white">
          <Check className="h-7 w-7" />
        </span>
        <p className="mt-5 text-2xl font-extrabold">{f.sentTitle}</p>
        <p className="mt-2 text-muted">{f.sentText}</p>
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
        <span className="mb-1.5 block text-sm font-semibold">{f.name}</span>
        <input required name="name" className={field} placeholder={f.namePh} />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-semibold">{f.phone}</span>
        <input required name="phone" type="tel" className={field} placeholder="+998 __ ___-__-__" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-semibold">{f.school}</span>
        <input name="school" className={field} placeholder={f.schoolPh} />
      </label>
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold">{f.direction}</span>
        <select name="direction" className={field} defaultValue="">
          <option value="" disabled>
            {f.choose}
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
        {f.submit}
      </button>
    </form>
  );
}
