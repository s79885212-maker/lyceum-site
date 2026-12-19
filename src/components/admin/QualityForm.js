"use client";

import { useState } from "react";
import { saveQuality } from "@/lib/admin/actions";
import LangTabs from "./LangTabs";
import useSave from "./useSave";
import { Field, Notice, inputCls, primaryCls } from "./ui";

// items: 4 ta blok, har biri { uz: { title, text }, ru: ..., en: ..., zh: ... }
export default function QualityForm({ items: initial, version: initialVersion }) {
  const [items, setItems] = useState(initial);
  const [version, setVersion] = useState(initialVersion);
  const { pending, status, touch, run } = useSave();
  const set = (i, l, patch) => {
    touch();
    setItems((list) => list.map((x, j) => (j === i ? { ...x, [l]: { ...x[l], ...patch } } : x)));
  };
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run(() => saveQuality({ items, version }), (r) => setVersion(r.version)); }}>
      <LangTabs filled={(l) => items.every((x) => x[l].title.trim() && (x[l].text.trim() || !x.uz.text.trim()))}>
        {(l) => (
          <div key={l} className="space-y-8">
            {items.map((x, i) => (
              <fieldset key={i} className="space-y-4 rounded-xl border border-navy-900/15 bg-white p-5 sm:p-7">
                <legend className="sr-only">{i + 1}-blok: {x.uz.title}</legend>
                <Field label={`${i + 1}-blok nomi`}>
                  <input value={x[l].title} maxLength={120} onChange={(e) => set(i, l, { title: e.target.value })} className={inputCls} />
                </Field>
                <Field label="Matn">
                  <textarea rows={5} value={x[l].text} maxLength={3000} onChange={(e) => set(i, l, { text: e.target.value })} className={`${inputCls} leading-relaxed`} />
                </Field>
              </fieldset>
            ))}
          </div>
        )}
      </LangTabs>
      <div className="mt-8 space-y-4">
        <Notice {...status} />
        <div className="flex flex-wrap items-center gap-5">
          <button disabled={pending} className={primaryCls}>{pending ? "Saqlanmoqda…" : "Saqlash"}</button>
          <a href="/uz/talim-jarayoni/talim-sifati" target="_blank" rel="noopener" className="font-semibold text-brand-blue hover:underline">Saytda koʻrish</a>
        </div>
      </div>
    </form>
  );
}
