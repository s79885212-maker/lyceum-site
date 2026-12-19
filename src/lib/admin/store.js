// Admin panel uchun bazani oʻqish va saqlash (keshsiz — xodim doim eng yangi holatni koʻradi)
import { query } from "@/lib/db";

// { overrides: { kalit: maʼlumot }, versions: { kalit: raqam } }
export async function readContent() {
  const rows = await query("select key, data, version from content");
  return {
    overrides: Object.fromEntries(rows.map((r) => [r.key, r.data])),
    versions: Object.fromEntries(rows.map((r) => [r.key, r.version])),
  };
}

// Saqlash va tarixga yozish — bitta buyruqda. version — xodim formani ochgandagi holat:
// oradan boshqa xodim saqlagan boʻlsa, hech narsa yozilmaydi va null qaytadi.
export async function saveContent(key, data, version, login) {
  const rows = await query(
    `with saved as (
       insert into content as c (key, data, version, updated_by) values ($1, $2::jsonb, 1, $4)
       on conflict (key) do update set data = excluded.data, version = c.version + 1, updated_at = now(), updated_by = excluded.updated_by
         where c.version = $3::int
       returning key, data, version
     ), history as (
       insert into content_history (key, data, version, saved_by) select key, data, version, $4 from saved
     )
     select version from saved`,
    [key, JSON.stringify(data), version, login],
  );
  return rows[0]?.version ?? null;
}
