"use server";

// Admin paneldagi barcha amallar. Har biri avval foydalanuvchini tekshiradi, keyin kelgan maʼlumotni.
import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { query } from "@/lib/db";
import { locales } from "@/i18n/locales";
import { CONTENT_TAG, buildSiteData, newsTags } from "@/lib/content";
import { checkLogin, clearAttempts, endSession, getUser, hashPassword, hasUsers, normalizeLogin, requireUser, sameSecret, startSession, tooManyAttempts } from "./auth";
import { readContent, saveContent } from "./store";
import { isOwnPhoto } from "./photos";

const BLOCKED = "Juda koʻp urinish. 15 daqiqadan keyin qayta urinib koʻring.";
// Yozilgan matn yoʻqolmasligi uchun boshqa sahifaga oʻtkazmaymiz, faqat xabar beramiz
const EXPIRED = "Kirish muddati tugagan. Boshqa oynada admin panelga qaytadan kiring, keyin shu yerda yana “Saqlash”ni bosing.";
const CONFLICT = "Bu maʼlumotni hozirgina boshqa xodim oʻzgartirdi. Sahifani yangilang va oʻzgarishni qayta kiriting.";

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const ver = (v) => (Number.isInteger(v) && v >= 0 ? v : 0);

// ---------- Kirish ----------
export async function login(_, form) {
  const name = normalizeLogin(form.get("login")).slice(0, 60);
  const password = String(form.get("password") ?? "").slice(0, 200);
  if (!name || !password) return { error: "Login va parolni kiriting." };
  if (await tooManyAttempts(name)) return { error: BLOCKED, login: name };
  const id = await checkLogin(name, password);
  if (!id) return { error: "Login yoki parol notoʻgʻri.", login: name };
  await clearAttempts(name);
  await startSession(id);
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/kirish");
}

function passwordError(password, repeat) {
  if (password.length < 10) return "Parol kamida 10 ta belgidan iborat boʻlsin.";
  if (password.length > 200) return "Parol juda uzun.";
  if (password !== repeat) return "Parollar bir xil emas.";
  return null;
}

// Birinchi administrator: faqat bazada hali hech kim boʻlmasa va Vercel'dagi maxfiy kod toʻgʻri kiritilsa
export async function createFirstAdmin(_, form) {
  const secret = process.env.ADMIN_SETUP_CODE;
  const values = { name: str(form.get("name"), 80), login: normalizeLogin(form.get("login")) };
  const fail = (error) => ({ error, ...values });
  if (!secret || (await hasUsers())) redirect("/admin/kirish");
  if (await tooManyAttempts("setup")) return fail(BLOCKED);
  if (!sameSecret(String(form.get("code") ?? "").trim(), secret.trim())) return fail("Maxfiy kod notoʻgʻri.");
  if (!values.name) return fail("Ismingizni kiriting.");
  if (!/^[a-z0-9._-]{3,40}$/.test(values.login)) return fail("Login 3–40 ta belgi: lotin harflari, raqam, nuqta yoki chiziqcha.");
  const password = String(form.get("password") ?? "");
  const bad = passwordError(password, String(form.get("repeat") ?? ""));
  if (bad) return fail(bad);
  const [user] = await query(
    "insert into admin_users (login, name, password_hash) select $1, $2, $3 where not exists (select 1 from admin_users) returning id",
    [values.login, values.name, await hashPassword(password)],
  );
  if (!user) redirect("/admin/kirish");
  await startSession(user.id);
  redirect("/admin");
}

export async function changePassword(_, form) {
  const user = await requireUser();
  if (await tooManyAttempts(`parol:${user.login}`)) return { error: BLOCKED };
  if (!(await checkLogin(user.login, String(form.get("current") ?? "").slice(0, 200)))) return { error: "Hozirgi parol notoʻgʻri." };
  const password = String(form.get("password") ?? "");
  const bad = passwordError(password, String(form.get("repeat") ?? ""));
  if (bad) return { error: bad };
  await query("update admin_users set password_hash = $1 where id = $2", [await hashPassword(password), user.id]);
  // Boshqa qurilmalardagi seanslar yopiladi
  await query("delete from admin_sessions where user_id = $1", [user.id]);
  await clearAttempts(`parol:${user.login}`);
  await startSession(user.id);
  return { ok: "Parol oʻzgartirildi. Boshqa qurilmalarda qaytadan kirish kerak boʻladi." };
}

// ---------- Saqlash ----------
async function store(key, data, version, user) {
  const next = await saveContent(key, data, ver(version), user.login);
  if (next === null) return { error: CONFLICT };
  updateTag(CONTENT_TAG);
  return { ok: true, version: next };
}

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[ʻʼ‘’'`´]/g, "")
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/, "");

const validSlug = (s) => typeof s === "string" && /^[a-z0-9-]{1,80}$/.test(s);

function validDate(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(s);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(s) && s >= "2005-01-01" && s <= "2100-01-01";
}

// input: { slug?, version, date, tag, photos, texts: { uz: { title, text }, ... } }
export async function saveNews(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const texts = {};
  for (const l of locales) {
    const title = str(input?.texts?.[l]?.title, 300);
    const text = str(input?.texts?.[l]?.text, 20000).split(/\n+/).map((p) => p.trim()).filter(Boolean);
    if (title || text.length) texts[l] = { title, text };
  }
  if (!texts.uz?.title) return { error: "Oʻzbekcha sarlavhani yozing." };
  if (!texts.uz.text.length) return { error: "Oʻzbekcha matnni yozing." };
  if (!validDate(input.date)) return { error: "Sanani toʻgʻri kiriting." };
  if (typeof input.tag !== "string" || !Object.hasOwn(newsTags, input.tag)) return { error: "Yangilik turini tanlang." };
  const photos = (Array.isArray(input.photos) ? input.photos : []).slice(0, 30).map((p) => ({ src: p?.src, w: Math.round(Number(p?.w)), h: Math.round(Number(p?.h)) }));
  if (!photos.length) return { error: "Kamida bitta surat qoʻshing." };
  if (photos.some((p) => !isOwnPhoto(p.src) || !(p.w > 0 && p.w < 20000) || !(p.h > 0 && p.h < 20000))) return { error: "Suratlardan biri notoʻgʻri. Uni oʻchirib, qayta yuklang." };

  const { overrides } = await readContent();
  const all = buildSiteData(overrides).news;
  let slug = input.slug;
  if (slug) {
    const current = validSlug(slug) && all.find((n) => n.slug === slug);
    if (!current || current.olympiad) return { error: "Bu yangilik topilmadi. Roʻyxatga qaytib, sahifani yangilang." };
  } else {
    const taken = new Set([...all.map((n) => n.slug), ...Object.keys(overrides).filter((k) => k.startsWith("news.")).map((k) => k.slice(5))]);
    const base = slugify(texts.uz.title) || "yangilik";
    slug = base;
    for (let i = 2; taken.has(slug); i++) slug = `${base}-${i}`;
  }
  const result = await store(`news.${slug}`, { date: input.date, tag: input.tag, photos, texts }, input.slug ? input.version : 0, user);
  return result.ok ? { ...result, slug } : result;
}

export async function deleteNews(slug, version) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const item = validSlug(slug) && buildSiteData((await readContent()).overrides).news.find((n) => n.slug === slug);
  if (!item || item.olympiad) return { error: "Bu yangilik topilmadi." };
  return store(`news.${slug}`, { deleted: true }, version, user);
}

// input: { id?, version, name, year, uni: { uz, ru, en, zh } }
export async function saveGraduate(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const name = str(input?.name, 120);
  const year = Number(input?.year);
  const uni = Object.fromEntries(locales.map((l) => [l, str(input?.uni?.[l], 300)]).filter(([, v]) => v));
  if (!name) return { error: "Bitiruvchining ism-familiyasini yozing." };
  if (!Number.isInteger(year) || year < 2005 || year > 2100) return { error: "Yilni toʻgʻri kiriting." };
  if (!uni.uz) return { error: "Qayerga oʻqishga kirganini yozing." };
  const id = input.id ?? randomUUID();
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/.test(id)) return { error: "Yozuv topilmadi." };
  const result = await store(`graduate.${id}`, { name, year, uni }, input.id ? input.version : 0, user);
  return result.ok ? { ...result, id } : result;
}

export async function deleteGraduate(id, version) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  if (typeof id !== "string" || !Object.hasOwn((await readContent()).overrides, `graduate.${id}`)) return { error: "Yozuv topilmadi." };
  return store(`graduate.${id}`, { deleted: true }, version, user);
}

// input: { version, items: [4 ta { uz: { title, text }, ... }] }
export async function saveQuality(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  if (!Array.isArray(input?.items) || input.items.length !== 4) return { error: "Maʼlumot notoʻgʻri." };
  const items = input.items.map((x) =>
    Object.fromEntries(locales.map((l) => [l, { title: str(x?.[l]?.title, 120), text: str(x?.[l]?.text, 3000) }]).filter(([l, v]) => l === "uz" || v.title || v.text)),
  );
  if (items.some((x) => !x.uz.title)) return { error: "Har bir blokning oʻzbekcha nomi boʻlishi kerak." };
  return store("quality", { items }, input.version, user);
}

// "t.me/kanal", "@kanal" -> "https://t.me/kanal"; notoʻgʻri boʻlsa — null
function telegramLink(value) {
  const s = str(value, 200);
  if (!s) return "";
  const m = s.match(/^(?:https?:\/\/)?(?:www\.)?(?:t\.me|telegram\.me)\/([\w+/-]*[\w-])\/?$/i) ?? s.match(/^@(\w+)$/);
  return m ? `https://t.me/${m[1]}` : null;
}

// input: { version, links: { math: "...", ... } }
export async function saveOnline(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const subjects = buildSiteData((await readContent()).overrides).onlineSubjects;
  const links = {};
  for (const { key } of subjects) {
    links[key] = telegramLink(input?.links?.[key]);
    if (links[key] === null) return { error: "Havola notoʻgʻri. Namuna: https://t.me/kanal_nomi", field: key };
  }
  const result = await store("online", { links }, input.version, user);
  return result.ok ? { ...result, links } : result;
}
