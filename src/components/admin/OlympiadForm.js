"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { deleteOlympiad, saveOlympiad } from "@/lib/admin/actions";
import ItemActions, { useItem } from "./ItemActions";
import LangTabs from "./LangTabs";
import PhotoPicker from "./PhotoPicker";
import { Choice } from "./TeacherForm";
import { Field, inputCls, secondaryCls } from "./ui";

const empty = { uz: "", ru: "", en: "", zh: "" };

// item: { slug?, version, date, year, subject, stage, photos, results: [{ place, score, name }], texts }
export default function OlympiadForm({ item: initial, subjects, places, justSaved }) {
  const [form, setForm] = useState(initial);
  const [uploading, setUploading] = useState(false);
  const item = useItem({ base: "/admin/yutuqlar/olimpiada", home: "/admin/yutuqlar", id: initial.slug, version: initial.version, justSaved });
  const set = (patch) => {
    item.touch();
    setForm((f) => ({ ...f, ...(typeof patch === "function" ? patch(f) : patch) }));
  };
  const setResult = (i, patch) => set((f) => ({ results: f.results.map((r, j) => (j === i ? { ...r, ...patch } : r)) }));
  const setText = (l, patch) => set((f) => ({ texts: { ...f.texts, [l]: { ...f.texts[l], ...patch } } }));

  return (
    <form noValidate className="space-y-9" onSubmit={(e) => { e.preventDefault(); item.submit((ref) => saveOlympiad({ ...form, slug: ref.id, version: ref.version })); }}>
      <div className="grid items-start gap-5 sm:grid-cols-2">
        <Field label="Sana">
          <input type="date" value={form.date} onChange={(e) => set({ date: e.target.value })} className={inputCls} />
        </Field>
        <Field label="Oʻquv yili">
          <input value={form.year} maxLength={9} placeholder="2026/2027" onChange={(e) => set({ year: e.target.value })} className={inputCls} />
        </Field>
        <div className="sm:col-span-2">
          <Choice label="Fan" options={subjects} value={form.subject} onChange={(subject) => set({ subject })} empty="Tanlang" />
        </div>
      </div>

      <fieldset>
        <legend className="font-semibold">Oʻrin va ball</legend>
        <p className="mt-1 text-sm text-muted">Har bir gʻolib saytda alohida kartochkada chiqadi. Ismlari pastda, til yorliqlarida yoziladi.</p>
        <ul className="mt-4 space-y-3">
          {form.results.map((r, i) => (
            <li key={i} className="flex flex-wrap items-end gap-3">
              <span className="w-full font-semibold sm:w-24 sm:pb-3">{i + 1}-gʻolib</span>
              <label className="w-36">
                <span className="mb-1.5 block text-sm">Oʻrni</span>
                <select value={r.place} onChange={(e) => setResult(i, { place: e.target.value })} className={inputCls}>
                  {places.map((name, n) => <option key={name} value={n + 1}>{name}</option>)}
                </select>
              </label>
              <label className="w-28">
                <span className="mb-1.5 block text-sm">Bali</span>
                <input inputMode="decimal" value={r.score} maxLength={10} placeholder="74,2" onChange={(e) => setResult(i, { score: e.target.value })} className={inputCls} />
              </label>
              {form.results.length > 1 && (
                <button type="button" aria-label={`${i + 1}-gʻolibni olib tashlash`} onClick={() => set((f) => ({ results: f.results.filter((_, j) => j !== i) }))} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-navy-900/5 focus-visible:outline-2 focus-visible:outline-brand-blue">
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </li>
          ))}
        </ul>
        <button type="button" className={`${secondaryCls} mt-4`} onClick={() => set((f) => ({ results: [...f.results, { place: 1, score: "", name: empty }] }))}>
          <Plus className="h-5 w-5" /> Gʻolib qoʻshish
        </button>
      </fieldset>

      <LangTabs filled={(l) => Boolean(form.texts[l].title.trim() && form.texts[l].text.trim() && form.results.every((r) => r.name[l].trim()))}>
        {(l) => (
          <div key={l} className="space-y-5">
            {form.results.map((r, i) => (
              <Field key={i} label={`${i + 1}-gʻolibning ism-familiyasi`}>
                <input value={r.name[l]} maxLength={120} onChange={(e) => setResult(i, { name: { ...r.name, [l]: e.target.value } })} className={inputCls} />
              </Field>
            ))}
            <Field label="Olimpiada bosqichi">
              <input value={form.stage[l]} maxLength={200} onChange={(e) => set({ stage: { ...form.stage, [l]: e.target.value } })} className={inputCls} />
            </Field>
            <Field label="Sarlavha">
              <input value={form.texts[l].title} maxLength={300} onChange={(e) => setText(l, { title: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Matn" hint="Yangi xatboshi uchun Enter tugmasini bosing.">
              <textarea rows={9} value={form.texts[l].text} maxLength={20000} onChange={(e) => setText(l, { text: e.target.value })} className={`${inputCls} leading-relaxed`} />
            </Field>
          </div>
        )}
      </LangTabs>

      <PhotoPicker photos={form.photos} onChange={(fn) => set((f) => ({ photos: fn(f.photos) }))} onBusy={setUploading} hint="Oʻquvchi suratini qoʻying. Bayonnoma va diplom nusxasini yuklamang: ularda shaxsiy maʼlumotlar bor." />

      <ItemActions item={item} disabled={uploading} siteHref={item.id ? `/uz/yutuqlar/${item.id}` : "/uz/yutuqlar/olimpiadalar"} question="Bu natija saytdan oʻchirilsinmi?" onDelete={deleteOlympiad} />
    </form>
  );
}
