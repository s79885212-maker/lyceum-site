"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Trash2 } from "lucide-react";
import { secondaryCls } from "./ui";

const MAX_SIDE = 1600;

// Suratni brauzerda kichraytiradi: sayt tez ochiladi, suratdagi joylashuv (GPS) maʼlumoti ham oʻchadi
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * k));
    const h = Math.max(1, Math.round(img.naturalHeight * k));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
    if (!blob) throw new Error();
    return { blob, w, h };
  } catch {
    throw new Error(`«${file.name}» ochilmadi. JPG yoki PNG surat tanlang.`);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function upload(file) {
  const { blob, w, h } = await shrink(file);
  let res;
  try {
    res = await fetch("/api/admin/upload", { method: "POST", headers: { "Content-Type": "image/jpeg" }, body: blob });
  } catch {
    throw new Error("Surat yuklanmadi. Internetni tekshiring.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Surat yuklanmadi.");
  return { src: data.src, w, h };
}

// onChange(fn) — fn eski roʻyxatdan yangisini qaytaradi
export default function PhotoPicker({ photos, onChange, onBusy, hint = "Birinchi surat yangiliklar roʻyxatida chiqadi. Suratlar oʻzi kichrayadi." }) {
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState("");

  async function add(e) {
    const files = [...e.target.files];
    e.target.value = "";
    if (!files.length) return;
    setError("");
    onBusy(true);
    const errors = [];
    for (const [i, file] of files.entries()) {
      setProgress(`${i + 1} / ${files.length}`);
      try {
        const photo = await upload(file);
        onChange((list) => [...list, photo]);
      } catch (err) {
        errors.push(err.message);
      }
    }
    setError(errors.join(" "));
    setProgress(null);
    onBusy(false);
  }

  const move = (i, d) =>
    onChange((list) => {
      const next = [...list];
      [next[i], next[i + d]] = [next[i + d], next[i]];
      return next;
    });
  const iconBtn = "grid h-11 w-11 place-items-center rounded-lg text-navy-800 hover:bg-navy-900/5 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-brand-blue";

  return (
    <fieldset>
      <legend className="font-semibold">Suratlar</legend>
      <p className="mt-1 text-sm text-muted">{hint}</p>
      {photos.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {photos.map((p, i) => (
            <li key={p.src} className="overflow-hidden rounded-lg border border-navy-900/15 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={`${i + 1}-surat`} loading="lazy" className="aspect-[4/3] w-full bg-navy-900/5 object-cover" />
              <div className="flex justify-between">
                <button type="button" className={iconBtn} disabled={i === 0} onClick={() => move(i, -1)} aria-label={`${i + 1}-suratni oldinga surish`}><ArrowLeft className="h-4 w-4" /></button>
                <button type="button" className={iconBtn} onClick={() => onChange((list) => list.filter((x) => x.src !== p.src))} aria-label={`${i + 1}-suratni oʻchirish`}><Trash2 className="h-4 w-4" /></button>
                <button type="button" className={iconBtn} disabled={i === photos.length - 1} onClick={() => move(i, 1)} aria-label={`${i + 1}-suratni orqaga surish`}><ArrowRight className="h-4 w-4" /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <label className={`${secondaryCls} mt-4 cursor-pointer focus-within:outline-2 focus-within:outline-brand-blue ${progress ? "pointer-events-none opacity-60" : ""}`}>
        <ImagePlus className="h-5 w-5" /> {progress ? `Yuklanmoqda: ${progress}` : "Surat qoʻshish"}
        <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={add} disabled={Boolean(progress)} />
      </label>
      {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-4 py-3 text-red-800">{error}</p>}
    </fieldset>
  );
}
