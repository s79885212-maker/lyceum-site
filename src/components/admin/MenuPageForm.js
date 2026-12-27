"use client";

import { useState } from "react";
import { deletePage, savePage } from "@/lib/admin/actions";
import DeleteButton from "./DeleteButton";
import LangTabs from "./LangTabs";
import PhotoPicker from "./PhotoPicker";
import useSave from "./useSave";
import { Field, Notice, inputCls, primaryCls } from "./ui";

// item: { slug?, version, parent, after, photos, texts: { uz: { title, text }, ... } }
// places: { "": [{ key, label }], <boʻlim>: [...] } — boʻlim qoʻyish mumkin boʻlgan joylar
export default function MenuPageForm({ item, places, justSaved }) {
  const [form, setForm] = useState(item);
  const [uploading, setUploading] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const { pending, status, touch, run } = useSave();
  const set = (patch) => {
    touch();
    setForm((f) => ({ ...f, ...(typeof patch === "function" ? patch(f) : patch) }));
  };
  const setText = (l, patch) => set((f) => ({ texts: { ...f.texts, [l]: { ...f.texts[l], ...patch } } }));
  const siblings = places[form.parent];

  function submit(e) {
    e.preventDefault();
    run(
      () => savePage(form),
      (r) => {
        setForm((f) => ({ ...f, slug: r.slug, version: r.version }));
        if (!form.slug) {
          setLeaving(true);
          setTimeout(() => window.location.replace(`/admin/bolimlar/${r.slug}?saqlandi=1`));
        }
      },
    );
  }

  return (
    <form onSubmit={submit} className="space-y-9" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Qayerda turadi">
          <select value={form.parent} onChange={(e) => set({ parent: e.target.value, after: places[e.target.value].at(-1)?.key ?? "" })} className={inputCls}>
            <option value="">Yuqori menyuda alohida</option>
            {places[""].filter((x) => places[x.key]).map((x) => <option key={x.key} value={x.key}>“{x.label}” ichida</option>)}
          </select>
        </Field>
        {siblings.length > 0 && (
          <Field label="Qaysi boʻlimdan keyin">
            <select value={form.after} onChange={(e) => set({ after: e.target.value })} className={inputCls}>
              {form.parent && <option value="">Birinchi boʻlib tursin</option>}
              {siblings.map((x) => <option key={x.key} value={x.key}>{x.label}</option>)}
            </select>
          </Field>
        )}
      </div>

      <LangTabs filled={(l) => Boolean(form.texts[l].title.trim() && (form.texts[l].text.trim() || !form.texts.uz.text.trim()))}>
        {(l) => (
          <div className="space-y-5" key={l}>
            <Field label="Nomi" hint="Menyuda va sahifa sarlavhasida chiqadi. Bir-ikki soʻz bilan qisqa yozing.">
              <input value={form.texts[l].title} maxLength={60} onChange={(e) => setText(l, { title: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Matn" hint="Yangi xatboshi uchun Enter tugmasini bosing.">
              <textarea rows={11} value={form.texts[l].text} maxLength={20000} onChange={(e) => setText(l, { text: e.target.value })} className={`${inputCls} leading-relaxed`} />
            </Field>
          </div>
        )}
      </LangTabs>

      <PhotoPicker photos={form.photos} onChange={(fn) => set((f) => ({ photos: fn(f.photos) }))} onBusy={setUploading} hint="Suratlar matn ostida chiqadi va oʻzi kichrayadi. Suratsiz ham boʻladi." />

      <div className="space-y-4 border-t border-navy-900/10 pt-6">
        <Notice {...status} ok={status.ok ?? (justSaved ? "Boʻlim menyuga qoʻshildi." : undefined)} />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5">
            <button disabled={pending || uploading || leaving} className={primaryCls}>{pending || leaving ? "Saqlanmoqda…" : uploading ? "Suratlar yuklanmoqda…" : "Saqlash"}</button>
            {form.slug && <a href={`/uz/${form.slug}`} target="_blank" rel="noopener" className="font-semibold text-brand-blue hover:underline">Saytda koʻrish</a>}
          </div>
          {form.slug && (
            <DeleteButton
              question="Boʻlim menyudan va saytdan oʻchirilsinmi?"
              disabled={pending}
              onDelete={() => run(() => deletePage(form.slug, form.version), () => setTimeout(() => window.location.replace("/admin/bolimlar")), "Oʻchirildi.")}
            />
          )}
        </div>
      </div>
    </form>
  );
}
