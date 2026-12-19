"use client";

import { useState } from "react";
import DeleteButton from "./DeleteButton";
import useSave from "./useSave";
import { Notice, primaryCls } from "./ui";

// Bitta yozuv formasi (rahbar, oʻqituvchi): saqlash, oʻchirish va yangi yozuvdan keyin oʻz sahifasiga oʻtish.
// id va version shu yerda saqlanadi: “Saqlash” qayta bosilsa, nusxa yaratilmaydi.
// home — oʻchirilgandan keyin qaytiladigan roʻyxat
export function useItem({ base, home = base, id: initialId, version: initialVersion, justSaved }) {
  const [ref, setRef] = useState({ id: initialId, version: initialVersion });
  const [leaving, setLeaving] = useState(false);
  const save = useSave();
  const go = (url) => {
    setLeaving(true);
    setTimeout(() => window.location.replace(url));
  };
  return {
    ...ref,
    touch: save.touch,
    busy: save.pending || leaving,
    status: save.status.ok || save.status.error || !justSaved ? save.status : { ok: "Qoʻshildi. Bir necha soniyada saytda koʻrinadi." },
    submit: (action) =>
      save.run(
        () => action(ref),
        (r) => {
          setRef({ id: r.id, version: r.version });
          if (!ref.id) go(`${base}/${r.id}?saqlandi=1`);
        },
      ),
    remove: (action) => save.run(() => action(ref.id, ref.version), () => go(home), "Oʻchirildi."),
  };
}

export default function ItemActions({ item, siteHref, question, onDelete, disabled }) {
  return (
    <div className="space-y-4 border-t border-navy-900/10 pt-6">
      <Notice {...item.status} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5">
          <button disabled={item.busy || disabled} className={primaryCls}>{item.busy ? "Saqlanmoqda…" : "Saqlash"}</button>
          <a href={siteHref} target="_blank" rel="noopener" className="font-semibold text-brand-blue hover:underline">Saytda koʻrish</a>
        </div>
        {item.id && <DeleteButton question={question} disabled={item.busy} onDelete={() => item.remove(onDelete)} />}
      </div>
    </div>
  );
}
