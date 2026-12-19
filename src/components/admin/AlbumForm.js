"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronsLeft, ImagePlus, Trash2 } from "lucide-react";
import { saveAlbum } from "@/lib/admin/actions";
import { upload } from "./PhotoPicker";
import useSave from "./useSave";
import { Field, Notice, inputCls, primaryCls, secondaryCls } from "./ui";

const iconBtn = "grid h-11 flex-1 place-items-center text-navy-800 hover:bg-navy-900/5 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-brand-blue";

// Albom: koʻp surat, har birining boʻlimi bor. album — "gallery" yoki "sportPhotos", cats: [[kalit, nomi], ...]
export default function AlbumForm({ album, photos: initial, cats, version: initialVersion, siteHref }) {
  const [photos, setPhotos] = useState(initial);
  const [version, setVersion] = useState(initialVersion);
  const [cat, setCat] = useState("");
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState("");
  const { pending, status, touch, run } = useSave();
  const edit = (fn) => {
    touch();
    setPhotos(fn);
  };
  const move = (from, to) =>
    edit((list) => {
      const next = [...list];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });

  async function add(e) {
    const files = [...e.target.files];
    e.target.value = "";
    if (!files.length) return;
    setError("");
    const errors = [];
    let at = 0;
    for (const [i, file] of files.entries()) {
      setProgress(`${i + 1} / ${files.length}`);
      try {
        const photo = { ...(await upload(file)), cat };
        const index = at++;
        edit((list) => list.toSpliced(index, 0, photo));
      } catch (err) {
        errors.push(err.message);
      }
    }
    setError(errors.join(" "));
    setProgress(null);
  }

  return (
    <form noValidate className="space-y-8" onSubmit={(e) => { e.preventDefault(); run(() => saveAlbum({ album, photos, version }), (r) => setVersion(r.version)); }}>
      <div className="rounded-xl border border-navy-900/15 bg-white p-5">
        <div className="flex flex-wrap items-end gap-4">
          <div className="w-full sm:w-64">
            <Field label="Yangi suratlar boʻlimi">
              <select value={cat} onChange={(e) => setCat(e.target.value)} className={inputCls}>
                <option value="">Avval boʻlimni tanlang</option>
                {cats.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
              </select>
            </Field>
          </div>
          <label className={`${secondaryCls} cursor-pointer focus-within:outline-2 focus-within:outline-brand-blue ${progress || !cat ? "pointer-events-none opacity-60" : ""}`}>
            <ImagePlus className="h-5 w-5" /> {progress ? `Yuklanmoqda: ${progress}` : "Surat qoʻshish"}
            <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={add} disabled={Boolean(progress) || !cat} />
          </label>
        </div>
        <p className="mt-3 text-sm text-muted">Bir nechta suratni birdan tanlash mumkin. Yangilari albom boshiga qoʻshiladi.</p>
        {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-4 py-3 text-red-800">{error}</p>}
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.src} className="overflow-hidden rounded-lg border border-navy-900/15 bg-white">
            <Image src={p.src} alt={`${i + 1}-surat`} width={p.w} height={p.h} sizes="(min-width: 640px) 300px, 50vw" className="aspect-[4/3] w-full bg-navy-900/5 object-cover" />
            <select aria-label={`${i + 1}-surat boʻlimi`} value={p.cat} onChange={(e) => edit((list) => list.map((x) => (x.src === p.src ? { ...x, cat: e.target.value } : x)))} className="h-11 w-full border-b border-navy-900/10 bg-white px-2.5 text-base focus-visible:outline-2 focus-visible:outline-brand-blue">
              {cats.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
            </select>
            <div className="flex">
              <button type="button" className={iconBtn} disabled={i === 0} onClick={() => move(i, 0)} aria-label={`${i + 1}-suratni birinchi qilish`} title="Birinchi qilish"><ChevronsLeft className="h-4 w-4" /></button>
              <button type="button" className={iconBtn} disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`${i + 1}-suratni oldinga surish`} title="Oldinga"><ArrowLeft className="h-4 w-4" /></button>
              <button type="button" className={iconBtn} disabled={i === photos.length - 1} onClick={() => move(i, i + 1)} aria-label={`${i + 1}-suratni orqaga surish`} title="Orqaga"><ArrowRight className="h-4 w-4" /></button>
              <button type="button" className={iconBtn} onClick={() => edit((list) => list.filter((x) => x.src !== p.src))} aria-label={`${i + 1}-suratni oʻchirish`} title="Oʻchirish"><Trash2 className="h-4 w-4" /></button>
            </div>
          </li>
        ))}
      </ul>

      <div className="sticky bottom-0 space-y-3 border-t border-navy-900/10 bg-paper py-4">
        <Notice {...status} />
        <div className="flex flex-wrap items-center gap-5">
          <button disabled={pending || Boolean(progress)} className={primaryCls}>{pending ? "Saqlanmoqda…" : progress ? "Suratlar yuklanmoqda…" : "Saqlash"}</button>
          <a href={siteHref} target="_blank" rel="noopener" className="font-semibold text-brand-blue hover:underline">Saytda koʻrish</a>
          <span className="text-muted">{photos.length} ta surat</span>
        </div>
      </div>
    </form>
  );
}
