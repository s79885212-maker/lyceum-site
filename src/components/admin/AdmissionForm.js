"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveAdmission } from "@/lib/admin/actions";
import { admissionTexts } from "@/lib/admission";
import LangTabs from "./LangTabs";
import useSave from "./useSave";
import { Field, Notice, inputCls, primaryCls, secondaryCls } from "./ui";

const icons = [["chart", "Grafik"], ["calculator", "Kalkulyator"], ["languages", "Tillar"], ["landmark", "Bino (tarix)"]];
const empty = { uz: "", ru: "", en: "", zh: "" };

// initial: { open, from, to, years, perks: [{ uz, ... }], directions: [{ icon, places, ru, title, subjects }] }
export default function AdmissionForm({ initial, version: initialVersion }) {
  const [form, setForm] = useState(initial);
  const [version, setVersion] = useState(initialVersion);
  const { pending, status, touch, run } = useSave();
  const set = (patch) => {
    touch();
    setForm((f) => ({ ...f, ...(typeof patch === "function" ? patch(f) : patch) }));
  };
  const setDirection = (i, patch) => set((f) => ({ directions: f.directions.map((d, j) => (j === i ? { ...d, ...patch } : d)) }));
  const setPerk = (i, l, value) => set((f) => ({ perks: f.perks.map((x, j) => (j === i ? { ...x, [l]: value } : x)) }));
  const total = form.directions.reduce((n, d) => n + (Number(d.places) || 0), 0);

  // Saytda qanday chiqishi: xuddi shu hisob saytda ham ishlaydi
  const ready = form.from && form.to && Number(form.years) > 0;
  const preview = ready && admissionTexts({ ...form, years: Number(form.years), directions: [] }, "uz");

  return (
    <form noValidate className="space-y-10" onSubmit={(e) => { e.preventDefault(); run(() => saveAdmission({ ...form, version }), (r) => setVersion(r.version)); }}>
      <fieldset className="space-y-5">
        <legend className="font-display text-xl font-bold">Qabul muddati</legend>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
          <input type="checkbox" checked={form.open} onChange={(e) => set({ open: e.target.checked })} className="h-5 w-5 accent-brand-blue" />
          Qabul eʼlon qilingan
        </label>
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Birinchi kuni"><input type="date" value={form.from} onChange={(e) => set({ from: e.target.value })} className={inputCls} /></Field>
          <Field label="Oxirgi kuni"><input type="date" value={form.to} onChange={(e) => set({ to: e.target.value })} className={inputCls} /></Field>
          <Field label="Oʻqish muddati (yil)"><input type="number" inputMode="numeric" min="1" max="9" value={form.years} onChange={(e) => set({ years: e.target.value })} className={inputCls} /></Field>
        </div>
        {preview && (
          <div className="rounded-lg bg-white px-4 py-3 text-muted">
            <p className="text-sm">Saytda shunday chiqadi, tarjimasi ham oʻzi yoziladi:</p>
            <p className="mt-1 font-semibold text-ink">{preview.lead}{form.open && ` ${preview.announcements[1]}.`}</p>
          </div>
        )}
      </fieldset>

      <fieldset>
        <legend className="font-display text-xl font-bold">Oʻrinlar</legend>
        <p className="mt-1 text-muted">Jami: {total} oʻrin. Bu son saytda hamma joyda oʻzi yangilanadi.</p>
        <ul className="mt-5 space-y-6">
          {form.directions.map((d, i) => (
            <li key={i} className="flex flex-wrap items-end gap-3">
              <span className="w-full font-semibold">{d.title.uz || `${i + 1}-yoʻnalish`}</span>
              <label className="w-28"><span className="mb-1.5 block text-sm">Jami oʻrin</span><input type="number" inputMode="numeric" min="1" value={d.places} onChange={(e) => setDirection(i, { places: e.target.value })} className={inputCls} /></label>
              <label className="w-36"><span className="mb-1.5 block text-sm">Shundan rus guruhi</span><input type="number" inputMode="numeric" min="0" value={d.ru} onChange={(e) => setDirection(i, { ru: e.target.value })} className={inputCls} /></label>
              <label className="w-40"><span className="mb-1.5 block text-sm">Belgisi</span>
                <select value={d.icon} onChange={(e) => setDirection(i, { icon: e.target.value })} className={inputCls}>
                  {icons.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
                </select>
              </label>
              <button type="button" disabled={form.directions.length === 1} aria-label={`${d.title.uz || `${i + 1}-yoʻnalish`}: olib tashlash`} onClick={() => set((f) => ({ directions: f.directions.filter((_, j) => j !== i) }))} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-navy-900/5 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-brand-blue">
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
        {form.directions.length < 8 && (
          <button type="button" className={`${secondaryCls} mt-5`} onClick={() => set((f) => ({ directions: [...f.directions, { icon: "chart", places: "", ru: "0", title: empty, subjects: empty }] }))}>
            <Plus className="h-5 w-5" /> Yoʻnalish qoʻshish
          </button>
        )}
      </fieldset>

      <fieldset>
        <legend className="font-display text-xl font-bold">Nomlari va matnlar</legend>
        <div className="mt-4">
          <LangTabs filled={(l) => form.directions.every((d) => d.title[l].trim() && d.subjects[l].trim()) && form.perks.every((x) => x[l].trim())}>
            {(l) => (
              <div key={l} className="space-y-6">
                {form.directions.map((d, i) => (
                  <div key={i} className="grid gap-5 sm:grid-cols-2">
                    <Field label={`${i + 1}-yoʻnalish nomi`}><input value={d.title[l]} maxLength={120} onChange={(e) => setDirection(i, { title: { ...d.title, [l]: e.target.value } })} className={inputCls} /></Field>
                    <Field label="Fanlari (vergul bilan)"><input value={d.subjects[l]} maxLength={200} onChange={(e) => setDirection(i, { subjects: { ...d.subjects, [l]: e.target.value } })} className={inputCls} /></Field>
                  </div>
                ))}
                {form.perks.map((x, i) => (
                  <Field key={i} label={["Yotoqxona va ovqatlanish haqida", "Imtihonlar haqida"][i]} hint="Qabul sahifasida va bosh sahifadagi eʼlonlar qatorida chiqadi.">
                    <textarea rows={2} value={x[l]} maxLength={300} onChange={(e) => setPerk(i, l, e.target.value)} className={inputCls} />
                  </Field>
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
          <a href="/uz/talim-jarayoni/qabul" target="_blank" rel="noopener" className="font-semibold text-brand-blue hover:underline">Saytda koʻrish</a>
        </div>
      </div>
    </form>
  );
}
