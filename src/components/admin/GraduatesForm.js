"use client";

import { useState } from "react";
import { deleteGraduate, saveGraduate } from "@/lib/admin/actions";
import DeleteButton from "./DeleteButton";
import LangTabs from "./LangTabs";
import useSave from "./useSave";
import { Field, Notice, inputCls, primaryCls, secondaryCls } from "./ui";

// list: [{ id, version, name, year, uni: { uz, ru, en, zh } }]
export default function GraduatesForm({ list: initial, year }) {
  const blank = (y) => ({ version: 0, name: "", year: String(y), uni: { uz: "", ru: "", en: "", zh: "" } });
  const [list, setList] = useState(initial);
  const [form, setForm] = useState(() => blank(year));
  const { pending, status, setStatus, touch, run } = useSave();
  const set = (patch) => {
    touch();
    setForm((f) => ({ ...f, ...patch }));
  };
  const open = (g) => {
    setStatus({});
    setForm({ ...g, year: String(g.year), uni: { uz: "", ru: "", en: "", zh: "", ...g.uni } });
    document.getElementById("forma").scrollIntoView();
  };

  function submit(e) {
    e.preventDefault();
    const isNew = !form.id;
    run(
      () => saveGraduate({ ...form, year: Number(form.year) }),
      (r) => {
        const saved = { ...form, id: r.id, version: r.version, name: form.name.trim(), year: Number(form.year) };
        setList((l) => [...l.filter((x) => x.id !== r.id), saved].sort((a, b) => b.year - a.year || a.name.localeCompare(b.name, "uz")));
        // Keyingi oʻquvchini tez qoʻshish uchun yil saqlanib qoladi
        setForm(isNew ? blank(form.year) : saved);
      },
      isNew ? "Qoʻshildi. Keyingi bitiruvchini yozishingiz mumkin." : undefined,
    );
  }

  const remove = () =>
    run(
      () => deleteGraduate(form.id, form.version),
      () => {
        setList((l) => l.filter((x) => x.id !== form.id));
        setForm(blank(form.year));
      },
      "Oʻchirildi.",
    );

  return (
    <>
      <form id="forma" onSubmit={submit} noValidate className="scroll-mt-6 space-y-5 rounded-xl border border-navy-900/15 bg-white p-5 sm:p-7">
        <h2 className="font-display text-xl font-bold">{form.id ? "Maʼlumotni tahrirlash" : "Bitiruvchi qoʻshish"}</h2>
        <div className="grid gap-5 sm:grid-cols-[1fr_9rem]">
          <Field label="Ism-familiyasi">
            <input value={form.name} maxLength={120} onChange={(e) => set({ name: e.target.value })} className={inputCls} />
          </Field>
          <Field label="Yil">
            <input type="number" inputMode="numeric" min="2005" max="2100" value={form.year} onChange={(e) => set({ year: e.target.value })} className={inputCls} />
          </Field>
        </div>
        <LangTabs filled={(l) => Boolean(form.uni[l].trim())}>
          {(l) => (
            <Field key={l} label="Qayerga oʻqishga kirdi" hint="Oliygoh va yoʻnalish, masalan: Samarqand davlat universiteti, Matematika">
              <input value={form.uni[l]} maxLength={300} onChange={(e) => set({ uni: { ...form.uni, [l]: e.target.value } })} className={inputCls} />
            </Field>
          )}
        </LangTabs>
        <Notice {...status} />
        <div className="flex flex-wrap items-center gap-3">
          <button disabled={pending} className={primaryCls}>{pending ? "Saqlanmoqda…" : "Saqlash"}</button>
          {form.id && <button type="button" className={secondaryCls} onClick={() => { setStatus({}); setForm(blank(year)); }}>Bekor qilish</button>}
          {form.id && <DeleteButton key={form.id} question="Roʻyxatdan oʻchirilsinmi?" disabled={pending} onDelete={remove} />}
        </div>
      </form>

      <h2 className="mt-12 font-display text-xl font-bold">Roʻyxat{list.length > 0 && `: ${list.length} nafar`}</h2>
      {list.length === 0 ? (
        <p className="mt-3 text-muted">Hali hech kim qoʻshilmagan. Birinchi bitiruvchini yuqoridagi formaga yozing.</p>
      ) : (
        <ul className="mt-4 divide-y divide-navy-900/10 border-y border-navy-900/10">
          {list.map((g) => (
            <li key={g.id}>
              <button type="button" onClick={() => open(g)} className="flex w-full flex-wrap items-baseline gap-x-5 gap-y-1 px-2 py-3.5 text-left transition hover:bg-white">
                <span className="tabular-nums text-muted">{g.year}</span>
                <span className="font-semibold">{g.name}</span>
                <span className="text-muted">{g.uni.uz}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
