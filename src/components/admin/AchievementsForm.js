"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveAchievements } from "@/lib/admin/actions";
import LangTabs from "./LangTabs";
import useSave from "./useSave";
import { Field, Notice, inputCls, primaryCls, secondaryCls } from "./ui";

// years: [{ year, n }], medals: 3 ta { value, label: { uz, ... } }
export default function AchievementsForm({ years: initialYears, medals: initialMedals, version: initialVersion }) {
  const [years, setYears] = useState(initialYears);
  const [medals, setMedals] = useState(initialMedals);
  const [version, setVersion] = useState(initialVersion);
  const { pending, status, touch, run } = useSave();
  const editYears = (fn) => {
    touch();
    setYears(fn);
  };
  const setYear = (i, patch) => editYears((list) => list.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const setMedal = (i, patch) => {
    touch();
    setMedals((list) => list.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  };
  return (
    <form noValidate className="space-y-10" onSubmit={(e) => { e.preventDefault(); run(() => saveAchievements({ years, medals, version }), (r) => setVersion(r.version)); }}>
      <fieldset>
        <legend className="font-display text-xl font-bold">Taqdirlangan oʻquvchilar soni</legend>
        <p className="mt-1 text-muted">“Fan olimpiadalari” sahifasidagi yillar. Soʻzlarning tarjimasi oʻzi chiqadi.</p>
        <ul className="mt-5 space-y-3">
          {years.map((x, i) => (
            <li key={i} className="flex items-end gap-3">
              <label className="w-28"><span className="mb-1.5 block text-sm">Yil</span><input inputMode="numeric" value={x.year} maxLength={4} onChange={(e) => setYear(i, { year: e.target.value })} className={inputCls} /></label>
              <label className="w-36"><span className="mb-1.5 block text-sm">Oʻquvchilar soni</span><input type="number" inputMode="numeric" min="0" value={x.n} onChange={(e) => setYear(i, { n: e.target.value })} className={inputCls} /></label>
              <button type="button" aria-label={`${x.year}-yilni olib tashlash`} disabled={years.length === 1} onClick={() => editYears((list) => list.filter((_, j) => j !== i))} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-navy-900/5 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-brand-blue"><Trash2 className="h-4 w-4" /></button>
            </li>
          ))}
        </ul>
        <button type="button" className={`${secondaryCls} mt-4`} onClick={() => editYears((list) => [...list, { year: String(Math.max(...list.map((x) => Number(x.year) || 0)) + 1), n: "" }])}><Plus className="h-5 w-5" /> Yil qoʻshish</button>
      </fieldset>

      <fieldset>
        <legend className="font-display text-xl font-bold">Sport medallari</legend>
        <p className="mt-1 text-muted">“Sport” sahifasidagi uchta qator.</p>
        <div className="mt-5">
          <LangTabs filled={(l) => medals.every((m) => m.label[l].trim())}>
            {(l) => (
              <div key={l} className="space-y-5">
                {medals.map((m, i) => (
                  <div key={i} className="grid gap-x-4 gap-y-3 sm:grid-cols-[9rem_1fr]">
                    <Field label="Soni"><input value={m.value} maxLength={20} onChange={(e) => setMedal(i, { value: e.target.value })} className={inputCls} /></Field>
                    <Field label="Nomi"><input value={m.label[l]} maxLength={200} onChange={(e) => setMedal(i, { label: { ...m.label, [l]: e.target.value } })} className={inputCls} /></Field>
                  </div>
                ))}
              </div>
            )}
          </LangTabs>
        </div>
      </fieldset>

      <div className="space-y-4 border-t border-navy-900/10 pt-6">
        <Notice {...status} />
        <div className="flex flex-wrap items-center gap-5">
          <button disabled={pending} className={primaryCls}>{pending ? "Saqlanmoqda…" : "Saqlash"}</button>
          <a href="/uz/yutuqlar" target="_blank" rel="noopener" className="font-semibold text-brand-blue hover:underline">Saytda koʻrish</a>
        </div>
      </div>
    </form>
  );
}
