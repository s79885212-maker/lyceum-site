"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { saveSection } from "@/lib/admin/actions";
import { allSections, isLang } from "@/lib/admin/sections";
import LangTabs, { langs } from "./LangTabs";
import PhotoField from "./PhotoField";
import useSave from "./useSave";
import { Field, Notice, inputCls, primaryCls, secondaryCls } from "./ui";

const emptyLangs = Object.fromEntries(langs.map(([l]) => [l, ""]));
const blank = (fields) => Object.fromEntries(fields.map(([name, type, , opt]) => [name, isLang(type) ? emptyLangs : type === "photo" ? null : type === "select" ? opt.options[0][0] : ""]));
const iconBtn = "grid h-11 w-11 place-items-center rounded-lg hover:bg-navy-900/5 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-brand-blue";

const inputTypes = { phone: "tel", email: "email", url: "url" };

// Maydon turi boʻyicha kiritish oynasi. l — tanlangan til
function Input({ field: [name, type, label, opt = {}], value, l, onChange, onBusy }) {
  if (type === "photo") return <PhotoField label={label} hint={opt.hint} src={value} onChange={(p) => onChange(p?.src ?? null)} onBusy={onBusy} removable={opt.optional} className="h-28 w-40" />;
  const title = opt.optional ? `${label} (ixtiyoriy)` : label;
  if (type === "select") {
    return (
      <Field label={title} hint={opt.hint}>
        <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
          {opt.options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
        </select>
      </Field>
    );
  }
  const props = isLang(type)
    ? { value: value[l], maxLength: opt.max, onChange: (e) => onChange({ ...value, [l]: e.target.value }) }
    : { value, onChange: (e) => onChange(e.target.value), ...(type === "number" ? { type: "number", inputMode: "numeric", min: 0, max: opt.max } : { type: inputTypes[type] ?? "text", maxLength: opt.max }) };
  return <Field label={title} hint={opt.hint}>{type === "area" ? <textarea rows={opt.max > 600 ? 7 : 3} {...props} className={`${inputCls} leading-relaxed`} /> : <input {...props} name={name} className={inputCls} />}</Field>;
}

export default function SectionForm({ section, initial, version: initialVersion }) {
  const { fields, items, href, intro } = allSections[section];
  const [data, setData] = useState(initial);
  const [version, setVersion] = useState(initialVersion);
  const [uploads, setUploads] = useState(0);
  const { pending, status, touch, run } = useSave();
  const edit = (fn) => {
    touch();
    setData(fn);
  };
  const editItems = (fn) => edit((d) => ({ ...d, items: fn(d.items) }));
  const setItem = (i, patch) => editItems((list) => list.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const move = (i, d) =>
    editItems((list) => {
      const next = [...list];
      [next[i], next[i + d]] = [next[i + d], next[i]];
      return next;
    });
  const onBusy = (busy) => setUploads((n) => n + (busy ? 1 : -1));

  // Oʻzbekchasi yozilgan har bir maydonning shu tildagi tarjimasi bormi
  const done = (list, obj, l) => list.every(([name, type]) => !isLang(type) || !obj[name].uz.trim() || obj[name][l].trim());
  const filled = (l) => done(fields, data, l) && (!items || data.items.every((x) => done(items.fields, x, l)));

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run(() => saveSection({ section, version, data }), (r) => setVersion(r.version)); }}>
      <LangTabs filled={filled}>
        {(l) => (
          <div className="space-y-6">
            {intro && <p className="text-muted">{intro}</p>}
            {fields.map((f) => <Input key={f[0]} field={f} l={l} value={data[f[0]]} onChange={(v) => edit((d) => ({ ...d, [f[0]]: v }))} onBusy={onBusy} />)}
            {items?.hint && <p className="text-muted">{items.hint}</p>}
            {items && data.items.map((x, i) => (
              <fieldset key={x.id} className="rounded-xl border border-navy-900/15 bg-white p-5 sm:p-6">
                <legend className="sr-only">{i + 1}-{items.name}</legend>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="font-display text-lg font-bold" aria-hidden="true">{i + 1}-{items.name}</p>
                  <div className="flex">
                    <button type="button" className={iconBtn} disabled={i === 0} onClick={() => move(i, -1)} aria-label={`${i + 1}-${items.name}: yuqoriga`}><ArrowUp className="h-4 w-4" /></button>
                    <button type="button" className={iconBtn} disabled={i === data.items.length - 1} onClick={() => move(i, 1)} aria-label={`${i + 1}-${items.name}: pastga`}><ArrowDown className="h-4 w-4" /></button>
                    {items.min !== items.max && <button type="button" className={iconBtn} disabled={data.items.length <= items.min} onClick={() => editItems((list) => list.filter((_, j) => j !== i))} aria-label={`${i + 1}-${items.name}: olib tashlash`}><Trash2 className="h-4 w-4" /></button>}
                  </div>
                </div>
                <div className="grid items-start gap-5 sm:grid-cols-2">
                  {items.fields.map((f) => (
                    <div key={f[0]} className={f[1] === "number" || f[1] === "plain" || f[1] === "select" ? undefined : "sm:col-span-2"}>
                      <Input field={f} l={l} value={x[f[0]]} onChange={(v) => setItem(i, { [f[0]]: v })} onBusy={onBusy} />
                    </div>
                  ))}
                </div>
              </fieldset>
            ))}
            {items && data.items.length < items.max && (
              <button type="button" className={secondaryCls} onClick={() => editItems((list) => [...list, { id: crypto.randomUUID(), ...blank(items.fields) }])}>
                <Plus className="h-5 w-5" /> {items.add}
              </button>
            )}
          </div>
        )}
      </LangTabs>
      <div className="mt-8 space-y-4 border-t border-navy-900/10 pt-6">
        <Notice {...status} />
        <div className="flex flex-wrap items-center gap-5">
          <button disabled={pending || uploads > 0} className={primaryCls}>{pending ? "Saqlanmoqda…" : uploads > 0 ? "Surat yuklanmoqda…" : "Saqlash"}</button>
          <a href={href} target="_blank" rel="noopener" className="font-semibold text-brand-blue hover:underline">Saytda koʻrish</a>
        </div>
      </div>
    </form>
  );
}
