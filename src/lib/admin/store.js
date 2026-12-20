// Admin panel uchun bazani oʻqish va saqlash (keshsiz — xodim doim eng yangi holatni koʻradi)
import { query } from "@/lib/db";
import { hasDefault, toOverrides } from "@/lib/content";

// { overrides: { kalit: maʼlumot }, versions: { kalit: raqam } }
export async function readContent() {
  const rows = await query("select key, data, version from content");
  return {
    overrides: toOverrides(rows),
    versions: Object.fromEntries(rows.map((r) => [r.key, r.version])),
  };
}

// Saqlash va tarixga yozish — bitta buyruqda (hech narsa oʻzgarmagan boʻlsa, tarixga yozilmaydi). version — xodim formani ochgandagi holat:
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
         where data is distinct from (select data from content where key = $1)
     )
     select version from saved`,
    [key, JSON.stringify(data), version, login],
  );
  return rows[0]?.version ?? null;
}

// ---------- Tarix ----------
// prev — shu oʻzgarishdan oldingi holat (yoʻq boʻlsa null), latest — yozuvning oxirgi oʻzgarishimi
const HISTORY = `
  select h.id, h.key, h.data, h.saved_at, coalesce(u.name, h.saved_by) as who, p.data as prev, c.version,
    not exists (select 1 from content_history n where n.key = h.key and n.id > h.id) as latest
  from content_history h
  join content c on c.key = h.key
  left join admin_users u on u.login = h.saved_by
  left join lateral (select data from content_history o where o.key = h.key and o.id < h.id and o.data is distinct from h.data order by o.id desc limit 1) p on true`;

// before — shu raqamdan oldingilari; deleted — faqat hozir oʻchirilgan yozuvlar
export const readHistory = ({ before = null, deleted = false, limit }) =>
  query(
    `select * from (${HISTORY}) x where ($1::bigint is null or x.id < $1::bigint) and (not $2::boolean or (x.latest and x.data ->> 'deleted' = 'true')) order by x.id desc limit $3::int`,
    [before, deleted, limit],
  );

// Tarixdagi yozuv tugmasi bosilganda qaysi holat qaytadi: { key, data } yoki null
export async function restorePoint(id) {
  const [row] = await query(`select * from (${HISTORY}) x where x.id = $1::bigint`, [id]);
  if (!row) return null;
  if (!row.latest) return row.data?.deleted ? null : { key: row.key, data: row.data };
  // Oxirgi oʻzgarish bekor qilinadi: oldingi holat, u boʻlmasa — koddagi asl matn
  return { key: row.key, data: row.prev ?? (hasDefault(row.key) ? { reset: true } : { deleted: true }) };
}
