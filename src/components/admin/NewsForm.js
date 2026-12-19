"use client";

import { useState } from "react";
import { deleteNews, saveNews } from "@/lib/admin/actions";
import DeleteButton from "./DeleteButton";
import LangTabs from "./LangTabs";
import PhotoPicker from "./PhotoPicker";
import useSave from "./useSave";
import { Field, Notice, inputCls, primaryCls } from "./ui";

// item: { slug?, version, date, tag, photos, texts: { uz: { title, text }, ... } }
export default function NewsForm({ item, tags, justSaved }) {
  const [form, setForm] = useState(item);
  const [uploading, setUploading] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const { pending, status, touch, run } = useSave();
  const set = (patch) => {
    touch();
    setForm((f) => ({ ...f, ...(typeof patch === "function" ? patch(f) : patch) }));
  };
  const setText = (l, patch) => set((f) => ({ texts: { ...f.texts, [l]: { ...f.texts[l], ...patch } } }));

  function submit(e) {
    e.preventDefault();
    run(
      () => saveNews(form),
      (r) => {
        // Yangi yangilik: endi uning oʻz sahifasida davom etamiz
        // (slug darhol yoziladi: “Saqlash” yana bosilsa, nusxa yaratilmaydi)
        setForm((f) => ({ ...f, slug: r.slug, version: r.version }));
        if (!form.slug) {
          setLeaving(true);
          setTimeout(() => window.location.replace(`/admin/yangiliklar/${r.slug}?saqlandi=1`));
        }
      },
    );
  }

  return (
    <form onSubmit={submit} className="space-y-9" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Sana">
          <input type="date" required value={form.date} onChange={(e) => set({ date: e.target.value })} className={inputCls} />
        </Field>
        <Field label="Turi" hint={form.tag === "Sport" ? "Bu yangilik Yutuqlar ichidagi Sport boʻlimida ham chiqadi." : "Turining tarjimasi tayyor. Sport yangiligi uchun “Sport”ni tanlang."}>
          <select value={form.tag} onChange={(e) => set({ tag: e.target.value })} className={inputCls}>
            {tags.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>

      <LangTabs filled={(l) => Boolean(form.texts[l].title.trim() && form.texts[l].text.trim())}>
        {(l) => (
          <div className="space-y-5" key={l}>
            <Field label="Sarlavha">
              <input value={form.texts[l].title} maxLength={300} onChange={(e) => setText(l, { title: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Matn" hint="Yangi xatboshi uchun Enter tugmasini bosing.">
              <textarea rows={11} value={form.texts[l].text} maxLength={20000} onChange={(e) => setText(l, { text: e.target.value })} className={`${inputCls} leading-relaxed`} />
            </Field>
          </div>
        )}
      </LangTabs>

      <PhotoPicker photos={form.photos} onChange={(fn) => set((f) => ({ photos: fn(f.photos) }))} onBusy={setUploading} />

      <div className="space-y-4 border-t border-navy-900/10 pt-6">
        <Notice {...status} ok={status.ok ?? (justSaved ? "Yangilik saytga qoʻshildi." : undefined)} />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5">
            <button disabled={pending || uploading || leaving} className={primaryCls}>{pending || leaving ? "Saqlanmoqda…" : uploading ? "Suratlar yuklanmoqda…" : "Saqlash"}</button>
            {form.slug && <a href={`/uz/yangiliklar/${form.slug}`} target="_blank" rel="noopener" className="font-semibold text-brand-blue hover:underline">Saytda koʻrish</a>}
          </div>
          {form.slug && (
            <DeleteButton
              question="Yangilik saytdan oʻchirilsinmi?"
              disabled={pending}
              onDelete={() => run(() => deleteNews(form.slug, form.version), () => setTimeout(() => window.location.replace("/admin/yangiliklar")), "Oʻchirildi.")}
            />
          )}
        </div>
      </div>
    </form>
  );
}
