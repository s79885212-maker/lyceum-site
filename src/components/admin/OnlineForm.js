"use client";

import { useState } from "react";
import { saveOnline } from "@/lib/admin/actions";
import useSave from "./useSave";
import { Field, Notice, inputCls, primaryCls } from "./ui";

// subjects: [{ key, name, link }]
export default function OnlineForm({ subjects, version: initialVersion }) {
  const [links, setLinks] = useState(() => Object.fromEntries(subjects.map((s) => [s.key, s.link])));
  const [version, setVersion] = useState(initialVersion);
  const { pending, status, touch, run } = useSave();
  function submit(e) {
    e.preventDefault();
    run(
      () => saveOnline({ links, version }),
      (r) => {
        setVersion(r.version);
        setLinks(r.links);
      },
    );
  }
  return (
    <form noValidate onSubmit={submit}>
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {subjects.map((s) => (
          <Field key={s.key} label={s.name}>
            <input
              type="url"
              inputMode="url"
              placeholder="https://t.me/kanal_nomi"
              value={links[s.key]}
              aria-invalid={status.field === s.key || undefined}
              onChange={(e) => {
                touch();
                setLinks((l) => ({ ...l, [s.key]: e.target.value }));
              }}
              className={`${inputCls} ${status.field === s.key ? "border-red-600" : ""}`}
            />
          </Field>
        ))}
      </div>
      <div className="mt-8 space-y-4">
        <Notice {...status} error={status.error && (status.field ? `${subjects.find((s) => s.key === status.field).name}: ${status.error}` : status.error)} />
        <div className="flex flex-wrap items-center gap-5">
          <button disabled={pending} className={primaryCls}>{pending ? "Saqlanmoqda…" : "Saqlash"}</button>
          <a href="/uz/onlayn-talim" target="_blank" rel="noopener" className="font-semibold text-brand-blue hover:underline">Saytda koʻrish</a>
        </div>
      </div>
    </form>
  );
}
