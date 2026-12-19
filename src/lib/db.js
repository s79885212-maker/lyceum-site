// Maʼlumotlar bazasi. Vercel'da — Neon (DATABASE_URL), kompyuterda — sinov bazasi (scripts/dev.mjs),
// shunda sinov paytida haqiqiy saytning maʼlumotlariga tegilmaydi.
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
const localUrl = !url && process.env.NODE_ENV === "development" ? process.env.LOCAL_DB_URL : undefined;

export const hasDb = Boolean(url || localUrl);

// query("select * from content where key = $1", [key]) -> qatorlar
export async function query(text, params = []) {
  if (url) return neon(url).query(text, params);
  if (!localUrl) throw new Error("Maʼlumotlar bazasi ulanmagan (DATABASE_URL)");
  const res = await fetch(localUrl, { method: "POST", headers: { "x-local-db": "1" }, body: JSON.stringify({ text, params }) });
  if (!res.ok) throw new Error(`Sinov bazasi: ${await res.text()}`);
  return res.json();
}
