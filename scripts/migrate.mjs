// Deploydan oldin jadvallarni tayyorlaydi (npm run build). Baza ulanmagan boʻlsa — hech narsa qilmaydi.
import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

if (!url) {
  console.log("migrate: baza ulanmagan, oʻtkazib yuborildi");
} else {
  const sql = neon(url);
  const schema = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");
  // Izohlarni olib tashlab, buyruqlarga boʻlamiz (Neon HTTP bitta soʻrovda bitta buyruq qabul qiladi)
  const statements = schema
    .replace(/--.*$/gm, "")
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);
  await sql.transaction(statements.map((s) => sql.query(s)));
  console.log(`migrate: tayyor (${statements.length} ta buyruq)`);
}
