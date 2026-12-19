"use client";

import { useState } from "react";
import { deleteTeacher, saveTeacher } from "@/lib/admin/actions";
import ItemActions, { useItem } from "./ItemActions";
import { langs } from "./LangTabs";
import { Field, inputCls } from "./ui";

const OWN = "__own";

// Tayyor roʻyxatdan tanlash (tarjimasi bor) yoki oʻz matnini 4 tilda yozish
export function Choice({ label, options, value, onChange, empty }) {
  const own = value !== null && typeof value === "object";
  return (
    <div>
      <Field label={label}>
        <select value={own ? OWN : (value ?? "")} onChange={(e) => onChange(e.target.value === OWN ? { uz: "", ru: "", en: "", zh: "" } : e.target.value || null)} className={inputCls}>
          <option value="">{empty}</option>
          {options.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          <option value={OWN}>Boshqa: oʻzim yozaman</option>
        </select>
      </Field>
      {own && (
        <div className="mt-3 space-y-3 rounded-lg border border-navy-900/15 bg-white p-4">
          {langs.map(([l, name]) => (
            <Field key={l} label={name}>
              <input value={value[l] ?? ""} maxLength={200} onChange={(e) => onChange({ ...value, [l]: e.target.value })} className={inputCls} />
            </Field>
          ))}
          <p className="text-sm text-muted">Tarjima yozilmasa, oʻzbekchasi chiqadi.</p>
        </div>
      )}
    </div>
  );
}

const Select = ({ label, options, value, onChange, hint, empty }) => (
  <Field label={label} hint={hint}>
    <select value={value ?? ""} onChange={(e) => onChange(e.target.value || null)} className={inputCls}>
      {empty && <option value="">{empty}</option>}
      {options.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
    </select>
  </Field>
);

// options: { depts, subjects, edu, specs, categories, degrees, roles } — har biri [[kalit, nomi], ...]
export default function TeacherForm({ teacher, options, deptHrefs, justSaved }) {
  const [form, setForm] = useState(teacher);
  const item = useItem({ base: "/admin/kafedralar", id: teacher.id, version: teacher.version, justSaved });
  const set = (key) => (value) => {
    item.touch();
    setForm((f) => ({ ...f, [key]: value }));
  };
  return (
    <form noValidate className="space-y-9" onSubmit={(e) => { e.preventDefault(); item.submit((ref) => saveTeacher({ ...form, ...ref })); }}>
      <div className="grid items-start gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="F.I.Sh." hint="Barcha tillarda shu yozuv chiqadi.">
            <input value={form.name} maxLength={120} onChange={(e) => set("name")(e.target.value)} className={inputCls} />
          </Field>
        </div>
        <Select label="Kafedra" options={options.depts} value={form.dept} onChange={set("dept")} />
        <Choice label="Fani" options={options.subjects} value={form.subject} onChange={set("subject")} empty="Tanlang" />
        <Select label="Maʼlumoti" options={options.edu} value={form.edu} onChange={set("edu")} empty="Tanlang" />
        <Choice label="Mutaxassisligi" options={options.specs} value={form.spec} onChange={set("spec")} empty="Tanlang" />
        <Select label="Toifasi" options={options.categories} value={form.category} onChange={set("category")} empty="Tanlang" />
        <Field label="Ish staji (yil)">
          <input type="number" inputMode="numeric" min="0" max="80" value={form.years} onChange={(e) => set("years")(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Sertifikatlari" hint="Bir nechta boʻlsa, vergul bilan: C1, TKT. Yoʻq boʻlsa, boʻsh qoldiring.">
          <input value={form.certs} maxLength={300} onChange={(e) => set("certs")(e.target.value)} className={inputCls} />
        </Field>
        <Choice label="Ilmiy darajasi" options={options.degrees} value={form.degree} onChange={set("degree")} empty="Yoʻq" />
        <Select label="Lavozimi" options={options.roles} value={form.role} onChange={set("role")} empty="Oʻqituvchi" />
      </div>
      <ItemActions item={item} siteHref={deptHrefs[form.dept]} question="Oʻqituvchi roʻyxatdan oʻchirilsinmi?" onDelete={deleteTeacher} />
    </form>
  );
}
