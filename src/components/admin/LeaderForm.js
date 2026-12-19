"use client";

import { useState } from "react";
import { UserRound } from "lucide-react";
import { deleteLeader, saveLeader } from "@/lib/admin/actions";
import ItemActions, { useItem } from "./ItemActions";
import LangTabs from "./LangTabs";
import { upload } from "./PhotoPicker";
import { Field, inputCls, secondaryCls } from "./ui";

const dayNames = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma"];

// leader: { key?, version, pos, photo, phone, days, from, to, names: { uz: ["", ""] }, titles: { uz: "" } }
export default function LeaderForm({ leader, justSaved }) {
  const [form, setForm] = useState(leader);
  const [uploading, setUploading] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const item = useItem({ base: "/admin/rahbariyat", id: leader.key, version: leader.version, justSaved });
  const set = (patch) => {
    item.touch();
    setForm((f) => ({ ...f, ...patch }));
  };
  const setName = (l, i, value) => set({ names: { ...form.names, [l]: form.names[l].map((x, j) => (j === i ? value : x)) } });

  async function pick(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setPhotoError("");
    setUploading(true);
    try {
      const { src } = await upload(file);
      set({ photo: src });
    } catch (err) {
      setPhotoError(err.message);
    }
    setUploading(false);
  }

  return (
    <form noValidate className="space-y-9" onSubmit={(e) => { e.preventDefault(); item.submit((ref) => saveLeader({ ...form, key: ref.id, version: ref.version, pos: Number(form.pos) })); }}>
      <div className="flex flex-wrap items-center gap-6">
        <div className="relative grid h-44 w-36 place-items-center overflow-hidden rounded-lg bg-navy-900/5">
          {form.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form.photo} alt="Rahbar surati" className="h-full w-full object-cover object-top" />
          ) : (
            <UserRound aria-hidden="true" className="h-14 w-14 text-navy-900/25" strokeWidth={1.25} />
          )}
        </div>
        <div className="space-y-3">
          <p className="font-semibold">Surat</p>
          <p className="max-w-xs text-sm text-muted">Tik (portret) surat yaxshi koʻrinadi. Surat boʻlmasa, saytda belgi chiqadi.</p>
          <div className="flex flex-wrap gap-2">
            <label className={`${secondaryCls} cursor-pointer focus-within:outline-2 focus-within:outline-brand-blue ${uploading ? "pointer-events-none opacity-60" : ""}`}>
              {uploading ? "Yuklanmoqda…" : form.photo ? "Suratni almashtirish" : "Surat yuklash"}
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={pick} disabled={uploading} />
            </label>
            {form.photo && <button type="button" className={secondaryCls} onClick={() => set({ photo: null })}>Suratni olib tashlash</button>}
          </div>
          {photoError && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-800">{photoError}</p>}
        </div>
      </div>

      <LangTabs filled={(l) => Boolean(form.names[l][0].trim() && form.titles[l].trim())}>
        {(l) => (
          <div key={l} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Familiya va ism">
                <input value={form.names[l][0]} maxLength={80} onChange={(e) => setName(l, 0, e.target.value)} className={inputCls} />
              </Field>
              <Field label="Otasining ismi">
                <input value={form.names[l][1]} maxLength={80} onChange={(e) => setName(l, 1, e.target.value)} className={inputCls} />
              </Field>
            </div>
            <Field label="Lavozimi" hint="Menyudagi “Rahbariyat” roʻyxatida ham shu nom chiqadi.">
              <input value={form.titles[l]} maxLength={200} onChange={(e) => set({ titles: { ...form.titles, [l]: e.target.value } })} className={inputCls} />
            </Field>
          </div>
        )}
      </LangTabs>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Telefon">
          <input type="tel" value={form.phone} maxLength={25} placeholder="+998 66 233-95-50" onChange={(e) => set({ phone: e.target.value })} className={inputCls} />
        </Field>
        <Field label="Tartib raqami" hint="1 — roʻyxatda birinchi.">
          <input type="number" inputMode="numeric" min="1" max="99" value={form.pos} onChange={(e) => set({ pos: e.target.value })} className={inputCls} />
        </Field>
      </div>

      <fieldset>
        <legend className="font-semibold">Qabul kunlari</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {dayNames.map((name, d) => (
            <label key={name} className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-navy-900/20 bg-white px-3.5 has-checked:border-brand-blue has-checked:bg-brand-blue/5">
              <input
                type="checkbox"
                checked={form.days.includes(d)}
                onChange={(e) => set({ days: e.target.checked ? [...form.days, d].sort() : form.days.filter((x) => x !== d) })}
                className="h-4 w-4 accent-brand-blue"
              />
              {name}
            </label>
          ))}
        </div>
        <div className="mt-5 grid max-w-sm grid-cols-2 gap-5">
          <Field label="Soat … dan"><input type="time" value={form.from} onChange={(e) => set({ from: e.target.value })} className={inputCls} /></Field>
          <Field label="Soat … gacha"><input type="time" value={form.to} onChange={(e) => set({ to: e.target.value })} className={inputCls} /></Field>
        </div>
      </fieldset>

      <ItemActions item={item} disabled={uploading} siteHref="/uz/rahbariyat" question="Rahbariyatdan oʻchirilsinmi?" onDelete={deleteLeader} />
    </form>
  );
}
