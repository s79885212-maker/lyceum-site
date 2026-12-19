// Suratlarni saqlash: Vercel'da — Blob ombori, kompyuterda — public/uploads (GitHub'ga yuklanmaydi)
import { randomUUID } from "node:crypto";

const store = process.env.BLOB_STORE_ID?.replace(/^store_/, "").toLowerCase();
const blobHost = store && `${store}.public.blob.vercel-storage.com`;

// Saytda faqat oʻzimizning suratlar ishlatiladi: public/ ichidagi yoki oʻz omborimizdagi
export function isOwnPhoto(src) {
  if (typeof src !== "string" || src.length > 400) return false;
  if (/^\/(news|sport|photos|gallery|leaders|certificates|uploads)\/[\w.-]+$/.test(src)) return true;
  return Boolean(blobHost) && src.startsWith(`https://${blobHost}/`);
}

export async function savePhoto(buffer) {
  const name = `${randomUUID()}.jpg`;
  if (blobHost) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`photos/${name}`, buffer, { access: "public", contentType: "image/jpeg", cacheControlMaxAge: 31536000 });
    return new URL(blob.url).href;
  }
  if (process.env.NODE_ENV !== "development") throw new Error("Surat ombori ulanmagan (BLOB_STORE_ID)");
  const [{ mkdir, writeFile }, path] = await Promise.all([import("node:fs/promises"), import("node:path")]);
  const dir = path.join(/* turbopackIgnore: true */ process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), buffer);
  return `/uploads/${name}`;
}
