"use client";

import { useState, useTransition } from "react";
import { restoreContent } from "@/lib/admin/actions";
import { Notice, primaryCls, secondaryCls } from "./ui";

// Ikki bosqich: avval savol, keyin qaytarish. Tugagach sahifa yangilanadi
export default function RestoreButton({ id, version, label, question }) {
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState();
  const [pending, start] = useTransition();
  const restore = () =>
    start(async () => {
      const r = await restoreContent(id, version).catch(() => ({ error: "Saqlanmadi. Internetni tekshirib, qayta urinib koʻring." }));
      if (r.error) return setError(r.error);
      window.location.assign("/admin/tarix?tayyor=1");
      await new Promise(() => {}); // sahifa yangilanguncha tugma oʻchiq turadi
    });
  if (!asking) return <button type="button" onClick={() => setAsking(true)} className={secondaryCls}>{label}</button>;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-medium">{question}</span>
        <button type="button" disabled={pending} onClick={restore} className={primaryCls}>{pending ? "Qaytarilmoqda…" : "Ha"}</button>
        <button type="button" disabled={pending} onClick={() => { setAsking(false); setError(); }} className={secondaryCls}>Yoʻq</button>
      </div>
      <Notice error={error} />
    </div>
  );
}
