// Maʼlumotlar bazasi. Vercel'da — Neon (DATABASE_URL), kompyuterda — .local-db papkasidagi sinov bazasi,
// shunda sinov paytida haqiqiy saytning maʼlumotlariga tegilmaydi.
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
const useLocal = !url && process.env.NODE_ENV === "development";

export const hasDb = Boolean(url) || useLocal;

async function openLocal() {
  const [{ PGlite }, { readFile }, path] = await Promise.all([import("@electric-sql/pglite"), import("node:fs/promises"), import("node:path")]);
  const root = /* turbopackIgnore: true */ process.cwd();
  const db = new PGlite(path.join(root, ".local-db"));
  await db.exec(await readFile(path.join(root, "db", "schema.sql"), "utf8"));
  return db;
}

// query("select * from content where key = $1", [key]) -> qatorlar
export async function query(text, params = []) {
  if (url) return neon(url).query(text, params);
  if (!useLocal) throw new Error("Maʼlumotlar bazasi ulanmagan (DATABASE_URL)");
  globalThis.__localDb ??= openLocal();
  const db = await globalThis.__localDb;
  return (await db.query(text, params)).rows;
}
