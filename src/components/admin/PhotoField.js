"use client";

import { useState } from "react";
import { upload } from "./PhotoPicker";
import { secondaryCls } from "./ui";

// Bitta surat: yuklash, almashtirish, olib tashlash. children — surat boʻlmaganda chiqadigan belgi
export default function PhotoField({ label, hint, src, onChange, onBusy, removable, className, children }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function pick(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    setBusy(true);
    onBusy(true);
    try {
      onChange(await upload(file));
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
    onBusy(false);
  }

  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className={`grid place-items-center overflow-hidden rounded-lg bg-navy-900/5 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {src ? <img src={src} alt={label} className="h-full w-full object-cover object-top" /> : children}
      </div>
      <div className="space-y-3">
        <p className="font-semibold">{label}</p>
        <p className="max-w-xs text-sm text-muted">{hint}</p>
        <div className="flex flex-wrap gap-2">
          <label className={`${secondaryCls} cursor-pointer focus-within:outline-2 focus-within:outline-brand-blue ${busy ? "pointer-events-none opacity-60" : ""}`}>
            {busy ? "Yuklanmoqda…" : src ? "Suratni almashtirish" : "Surat yuklash"}
            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={pick} disabled={busy} />
          </label>
          {removable && src && <button type="button" className={secondaryCls} onClick={() => onChange(null)}>Suratni olib tashlash</button>}
        </div>
        {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-800">{error}</p>}
      </div>
    </div>
  );
}
