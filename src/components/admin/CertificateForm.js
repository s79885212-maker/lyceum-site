"use client";

import { useState } from "react";
import { deleteCertificate, saveCertificate } from "@/lib/admin/actions";
import ItemActions, { useItem } from "./ItemActions";
import LangTabs from "./LangTabs";
import PhotoField from "./PhotoField";
import { Field, inputCls } from "./ui";

// item: { id?, version, place, photo: { src, w, h } | null, name: { uz, ... }, scores: "IELTS 8.0, SAT 1550" }
export default function CertificateForm({ item: initial, justSaved }) {
  const [form, setForm] = useState(initial);
  const [uploading, setUploading] = useState(false);
  const item = useItem({ base: "/admin/yutuqlar/sertifikat", home: "/admin/yutuqlar", id: initial.id, version: initial.version, justSaved });
  const set = (patch) => {
    item.touch();
    setForm((f) => ({ ...f, ...patch }));
  };
  return (
    <form noValidate className="space-y-9" onSubmit={(e) => { e.preventDefault(); item.submit((ref) => saveCertificate({ ...form, ...ref })); }}>
      <PhotoField label="Poster" hint="Saytda toʻliq, kesilmasdan chiqadi." src={form.photo?.src} onChange={(photo) => set({ photo })} onBusy={setUploading} className="h-40 w-60">
        <span className="text-sm text-muted">Surat yoʻq</span>
      </PhotoField>
      <LangTabs filled={(l) => Boolean(form.name[l].trim())}>
        {(l) => (
          <Field key={l} label="Oʻquvchining ism-familiyasi">
            <input value={form.name[l]} maxLength={120} onChange={(e) => set({ name: { ...form.name, [l]: e.target.value } })} className={inputCls} />
          </Field>
        )}
      </LangTabs>
      <div className="grid items-start gap-5 sm:grid-cols-2">
        <Field label="Natijasi" hint="Vergul bilan: IELTS 8.0, SAT 1550. Ism va natija poster ostida koʻrinmaydi, ularni Google va koʻzi ojizlar dasturi oʻqiydi.">
          <input value={form.scores} maxLength={200} onChange={(e) => set({ scores: e.target.value })} className={inputCls} />
        </Field>
        <Field label="Tartib raqami" hint="1 — roʻyxatda birinchi.">
          <input type="number" inputMode="numeric" min="1" max="99" value={form.place} onChange={(e) => set({ place: e.target.value })} className={inputCls} />
        </Field>
      </div>
      <ItemActions item={item} disabled={uploading} siteHref="/uz/yutuqlar/sertifikatlar" question="Sertifikat saytdan oʻchirilsinmi?" onDelete={deleteCertificate} />
    </form>
  );
}
