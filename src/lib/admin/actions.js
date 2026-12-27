"use server";

// Admin paneldagi barcha amallar. Har biri avval foydalanuvchini tekshiradi, keyin kelgan maʼlumotni.
import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { query } from "@/lib/db";
import { locales } from "@/i18n/locales";
import { CONTENT_TAG, buildCertificates, buildLeaders, buildMenu, buildOlympiads, buildPages, buildSiteData, buildStaff, deptKeys, newsTags, siteSlugs } from "@/lib/content";
import { staffText } from "@/i18n/staff";
import uz from "@/i18n/uz";
import { acceptInvite, checkLogin, clearAttempts, createInvite, endSession, findInvite, getUser, hashPassword, hasUsers, normalizeLogin, requireUser, sameSecret, startSession, tooManyAttempts } from "./auth";
import { readContent, restorePoint, saveContent } from "./store";
import { isOwnPhoto } from "./photos";
import { allSections, isLang } from "./sections";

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

const LOGIN = /^[a-z0-9._-]{3,40}$/;
const BAD_LOGIN = "Login 3–40 ta belgi: lotin harflari, raqam, nuqta yoki chiziqcha.";

// Birinchi administrator: faqat bazada hali hech kim boʻlmasa va Vercel'dagi maxfiy kod toʻgʻri kiritilsa
export async function createFirstAdmin(_, form) {
  const secret = process.env.ADMIN_SETUP_CODE;
  const values = { name: str(form.get("name"), 80), login: normalizeLogin(form.get("login")) };
  const fail = (error) => ({ error, ...values });
  if (!secret || (await hasUsers())) redirect("/admin/kirish");
  if (await tooManyAttempts("setup")) return fail(BLOCKED);
  if (!sameSecret(String(form.get("code") ?? "").trim(), secret.trim())) return fail("Maxfiy kod notoʻgʻri.");
  if (!values.name) return fail("Ismingizni kiriting.");
  if (!LOGIN.test(values.login)) return fail(BAD_LOGIN);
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

// ---------- Xodimlar ----------
// Hamma xodim boshqalarni taklif qila oladi. Asosiy administratorning (role = admin) kirishi va paroliga tegib boʻlmaydi
// Taklif havolasi faqat shu javobda koʻrinadi: bazada uning xeshi qoladi
export async function inviteStaff(_, form) {
  await requireUser();
  const name = str(form.get("name"), 80);
  if (!name) return { error: "Xodimning ismini yozing." };
  return { name, token: await createInvite(name) };
}

export async function resetStaffPassword(_, form) {
  await requireUser();
  const [user] = await query("select id, name from admin_users where id = $1::bigint and active and role <> 'admin'", [staffId(form)]);
  if (!user) return { error: "Xodim topilmadi. Sahifani yangilang." };
  return { name: user.name, token: await createInvite(user.name, user.id) };
}

const staffId = (form) => (/^\d{1,15}$/.test(form.get("id")) ? form.get("id") : null);

// Kirishni yopish yoki qayta ochish. Yopilganda xodim darhol hamma qurilmadan chiqariladi
export async function setStaffAccess(form) {
  const me = await requireUser();
  const active = form.get("active") === "1";
  const [user] = await query("update admin_users set active = $2::boolean where id = $1::bigint and role <> 'admin' and id <> $3::bigint returning id", [staffId(form), active, me.id]);
  if (user && !active) {
    await query("delete from admin_sessions where user_id = $1", [user.id]);
    await query("delete from admin_invites where user_id = $1", [user.id]);
  }
  redirect("/admin/xodimlar");
}

export async function cancelInvite(form) {
  await requireUser();
  await query("delete from admin_invites where token_hash = $1 and user_id is null", [String(form.get("id") ?? "")]);
  redirect("/admin/xodimlar");
}

// Xodim havolani ochib, login va parolni oʻzi tanlaydi (parol tiklanayotganda — faqat parolni)
export async function acceptStaffInvite(_, form) {
  const token = String(form.get("token") ?? "");
  const login = normalizeLogin(form.get("login"));
  const fail = (error) => ({ error, login });
  const invite = await findInvite(token);
  if (!invite) return fail("Havola eskirgan yoki ishlatib boʻlingan. Hamkasbingizdan yangisini soʻrang.");
  if (!invite.login && !LOGIN.test(login)) return fail(BAD_LOGIN);
  const password = String(form.get("password") ?? "");
  const bad = passwordError(password, String(form.get("repeat") ?? ""));
  if (bad) return fail(bad);
  const TAKEN = "Bu login band. Boshqasini oʻylab toping.";
  if (!invite.login && (await query("select 1 from admin_users where login = $1", [login])).length) return fail(TAKEN);
  let id;
  try {
    id = await acceptInvite(token, invite.login ? null : login, password);
  } catch (e) {
    if (/duplicate key/i.test(e.message)) return fail(TAKEN);
    throw e;
  }
  if (!id) return fail("Havola eskirgan yoki ishlatib boʻlingan. Hamkasbingizdan yangisini soʻrang.");
  await startSession(id);
  redirect("/admin");
}

// ---------- Tarix ----------
export async function restoreContent(id, version) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const point = /^\d{1,15}$/.test(id) ? await restorePoint(id) : null;
  if (!point) return { error: "Bu holatni qaytarib boʻlmaydi. Sahifani yangilang." };
  return store(point.key, point.data, version, user);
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

// Yangilik va olimpiada manzillari bitta roʻyxatda: oʻchirilganlari ham band hisoblanadi
const RESERVED = ["olimpiadalar", "sertifikatlar", "sport"];
function freeSlug(title, fallback, overrides) {
  const used = Object.keys(overrides).map((k) => k.match(/^(?:news|olympiad)\.(.+)$/)?.[1]);
  const taken = new Set([...RESERVED, ...used, ...buildSiteData({}).news.map((n) => n.slug)]);
  const base = slugify(title) || fallback;
  let slug = base;
  for (let i = 2; taken.has(slug); i++) slug = `${base}-${i}`;
  return slug;
}

const BAD_PHOTO = "Suratlardan biri notoʻgʻri. Uni oʻchirib, qayta yuklang.";
// [{ src, w, h }]; birortasi notoʻgʻri boʻlsa — null
function parsePhotos(list, max) {
  const photos = (Array.isArray(list) ? list : []).slice(0, max).map((p) => ({ src: p?.src, w: Math.round(Number(p?.w)), h: Math.round(Number(p?.h)) }));
  return photos.some((p) => !isOwnPhoto(p.src) || !(p.w > 0 && p.w < 20000) || !(p.h > 0 && p.h < 20000)) ? null : photos;
}

// { uz: "...", ru: "..." } — boʻsh tarjimalar yozilmaydi
const parseLangs = (value, max) => Object.fromEntries(locales.map((l) => [l, str(value?.[l], max)]).filter(([, v]) => v));

// Sarlavha va matn 4 tilda: { texts } yoki { error }
function parseArticle(input) {
  const texts = {};
  for (const l of locales) {
    const title = str(input?.texts?.[l]?.title, 300);
    const text = str(input?.texts?.[l]?.text, 20000).split(/\n+/).map((p) => p.trim()).filter(Boolean);
    if (title || text.length) texts[l] = { title, text };
  }
  if (!texts.uz?.title) return { error: "Oʻzbekcha sarlavhani yozing." };
  if (!texts.uz.text.length) return { error: "Oʻzbekcha matnni yozing." };
  return { texts };
}

// Xodim roʻyxatdagi oʻrnini yozadi (1, 2, 3...); natija — ikki qoʻshni orasidagi son, boshqa yozuvlar oʻzgarmaydi
function placePos(others, place, pos) {
  const before = others[Math.min(place, others.length + 1) - 2]?.pos;
  const after = others[place - 1]?.pos;
  if (pos !== undefined && pos > (before ?? -Infinity) && pos < (after ?? Infinity)) return pos;
  if (before !== undefined && after !== undefined) return (before + after) / 2;
  return before !== undefined ? before + 1 : (after ?? 2) - 1;
}
const BAD_PLACE = "Tartib raqami 1 dan 99 gacha boʻlsin.";
const validPlace = (n) => Number.isInteger(n) && n >= 1 && n <= 99;

// input: { slug?, version, date, tag, photos, texts: { uz: { title, text }, ... } }
export async function saveNews(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const { texts, error } = parseArticle(input);
  if (error) return { error };
  if (!validDate(input.date)) return { error: "Sanani toʻgʻri kiriting." };
  if (typeof input.tag !== "string" || !Object.hasOwn(newsTags, input.tag)) return { error: "Yangilik turini tanlang." };
  const photos = parsePhotos(input.photos, 30);
  if (!photos) return { error: BAD_PHOTO };
  if (!photos.length) return { error: "Kamida bitta surat qoʻshing." };

  const { overrides } = await readContent();
  const all = buildSiteData(overrides).news;
  let slug = input.slug;
  if (slug) {
    const current = validSlug(slug) && all.find((n) => n.slug === slug);
    if (!current || current.olympiad) return { error: "Bu yangilik topilmadi. Roʻyxatga qaytib, sahifani yangilang." };
  } else slug = freeSlug(texts.uz.title, "yangilik", overrides);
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

// ---------- Rahbariyat ----------
const NOT_FOUND = "Yozuv topilmadi. Roʻyxatga qaytib, sahifani yangilang.";
const PHONE = /^[+\d][\d\s()-]{4,24}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

// input: { key?, version, pos, photo, phone, days: [0..4], from, to, names: { uz: [familiya-ism, otasining ismi] }, titles: { uz } }
export async function saveLeader(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const names = {};
  const titles = {};
  for (const l of locales) {
    const name = [str(input?.names?.[l]?.[0], 80), str(input?.names?.[l]?.[1], 80)].filter(Boolean);
    const title = str(input?.titles?.[l], 200);
    if (name.length) names[l] = name;
    if (title) titles[l] = title;
  }
  if (!str(input?.names?.uz?.[0], 80)) return { error: "Oʻzbekcha familiya va ismni yozing." };
  if (!titles.uz) return { error: "Oʻzbekcha lavozimni yozing." };
  const phone = str(input.phone, 30);
  if (phone && !PHONE.test(phone)) return { error: "Telefon raqami notoʻgʻri. Namuna: +998 66 233-95-50" };
  const days = [0, 1, 2, 3, 4].filter((d) => Array.isArray(input.days) && input.days.includes(d));
  if (Boolean(input.from) !== Boolean(input.to)) return { error: "Qabul vaqtining boshini ham, oxirini ham yozing." };
  if (input.from && (!TIME.test(input.from) || !TIME.test(input.to) || input.from >= input.to)) return { error: "Qabul vaqti notoʻgʻri." };
  if (input.from && !days.length) return { error: "Qabul kunini belgilang." };
  const photo = input.photo || null;
  if (photo && !isOwnPhoto(photo)) return { error: "Surat notoʻgʻri. Uni qayta yuklang." };
  const place = Number(input.pos);
  if (!validPlace(place)) return { error: BAD_PLACE };

  const leaders = buildLeaders((await readContent()).overrides);
  const current = leaders.find((x) => x.key === input.key);
  if (input.key && !current) return { error: NOT_FOUND };
  const key = input.key || `rahbar-${randomUUID().slice(0, 8)}`;
  const pos = placePos(leaders.filter((x) => x !== current), place, current?.pos);
  const data = { pos, photo, phone, days, hours: input.from ? `${input.from}–${input.to}` : "", names, titles };
  const result = await store(`leader.${key}`, data, input.key ? input.version : 0, user);
  return result.ok ? { ...result, id: key } : result;
}

export async function deleteLeader(key, version) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const leaders = buildLeaders((await readContent()).overrides);
  if (!leaders.some((x) => x.key === key)) return { error: NOT_FOUND };
  if (leaders.length === 1) return { error: "Rahbariyatda kamida bitta kishi qolishi kerak." };
  return store(`leader.${key}`, { deleted: true }, version, user);
}

// ---------- Oʻqituvchilar ----------
// Tayyor kalit yoki xodimning oʻz matni ({ uz, ru, en, zh }); notoʻgʻri boʻlsa — null
function choice(dict, value) {
  if (typeof value === "string") return Object.hasOwn(dict, value) ? value : null;
  const own = parseLangs(value, 200);
  return own.uz ? own : null;
}

// input: { id?, version, dept, name, subject, edu, spec, category, years, certs: "C1, TKT", degree, role }
export async function saveTeacher(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const dict = staffText.uz;
  const name = str(input?.name, 120);
  if (!name) return { error: "Oʻqituvchining F.I.Sh.ni yozing." };
  if (!deptKeys.includes(input.dept)) return { error: "Kafedrani tanlang." };
  const subject = choice(dict.subjects, input.subject);
  if (!subject) return { error: "Fanni tanlang yoki oʻzbekcha nomini yozing." };
  if (typeof input.edu !== "string" || !Object.hasOwn(dict.edu, input.edu)) return { error: "Maʼlumotini tanlang." };
  const spec = choice(dict.specs, input.spec);
  if (!spec) return { error: "Mutaxassisligini tanlang yoki oʻzbekcha yozing." };
  if (typeof input.category !== "string" || !Object.hasOwn(dict.categories, input.category)) return { error: "Toifasini tanlang." };
  const years = Number(input.years);
  if (input.years === "" || !Number.isInteger(years) || years < 0 || years > 80) return { error: "Ish stajini yillarda yozing (0 dan 80 gacha)." };
  const certs = [...new Set(str(input.certs, 300).split(/[,;]/).map((x) => x.trim().slice(0, 30)).filter(Boolean))].slice(0, 8);
  const degree = input.degree ? choice(dict.degrees, input.degree) : null;
  if (input.degree && !degree) return { error: "Ilmiy darajani tanlang yoki oʻzbekcha yozing." };
  const role = ["head", "director"].includes(input.role) ? input.role : null;

  const staff = buildStaff((await readContent()).overrides);
  const people = Object.values(staff).flat();
  if (input.id && !people.some((p) => p.id === input.id)) return { error: NOT_FOUND };
  // Kafedrada bitta mudir, litseyda bitta direktor
  const same = role === "head" ? staff[input.dept] : role ? people : [];
  const other = same.find((p) => p.role === role && p.id !== input.id);
  if (other) return { error: `${dict.roles[role]}: ${other.name}. Avval uning lavozimini olib tashlang.` };

  const id = input.id ?? randomUUID();
  const result = await store(`teacher.${id}`, { dept: input.dept, name, subject, edu: input.edu, spec, category: input.category, years, certs, degree, role }, input.id ? input.version : 0, user);
  return result.ok ? { ...result, id } : result;
}

export async function deleteTeacher(id, version) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  if (!Object.values(buildStaff((await readContent()).overrides)).flat().some((p) => p.id === id)) return { error: NOT_FOUND };
  return store(`teacher.${id}`, { deleted: true }, version, user);
}

// ---------- Olimpiadalar ----------
// input: { slug?, version, date, year, subject, stage: { uz }, photos, results: [{ place, score, name: { uz } }], texts }
export async function saveOlympiad(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const list = Array.isArray(input?.results) ? input.results.slice(0, 20) : [];
  if (!list.length) return { error: "Kamida bitta gʻolibni qoʻshing." };
  const results = list.map((r) => ({ place: Number(r?.place), score: str(r?.score, 10).replace(".", ","), name: parseLangs(r?.name, 120) }));
  if (results.some((r) => !r.name.uz)) return { error: "Har bir gʻolibning oʻzbekcha ism-familiyasini yozing." };
  if (results.some((r) => !Number.isInteger(r.place) || !uz.pages.achievements.places[r.place - 1])) return { error: "Oʻrinni tanlang." };
  if (results.some((r) => r.score && !/^\d{1,4}(,\d{1,2})?$/.test(r.score))) return { error: "Ball faqat raqam bilan yoziladi. Namuna: 74,2" };
  const subject = choice(staffText.uz.subjects, input.subject);
  if (!subject) return { error: "Fanni tanlang yoki oʻzbekcha nomini yozing." };
  const stage = parseLangs(input.stage, 200);
  if (!stage.uz) return { error: "Olimpiada bosqichini oʻzbekcha yozing." };
  const [, from, to] = str(input.year, 9).match(/^(\d{4})\/(\d{4})$/) ?? [];
  if (!from || Number(to) !== Number(from) + 1) return { error: "Oʻquv yilini toʻgʻri yozing. Namuna: 2026/2027" };
  if (!validDate(input.date)) return { error: "Sanani toʻgʻri kiriting." };
  const { texts, error } = parseArticle(input);
  if (error) return { error };
  const photos = parsePhotos(input.photos, 30);
  if (!photos) return { error: BAD_PHOTO };
  if (!photos.length) return { error: "Kamida bitta surat qoʻshing." };

  const { overrides } = await readContent();
  if (input.slug && !buildOlympiads(overrides).some((x) => x.slug === input.slug)) return { error: NOT_FOUND };
  const slug = input.slug || freeSlug(texts.uz.title, "olimpiada", overrides);
  const result = await store(`olympiad.${slug}`, { date: input.date, year: `${from}/${to}`, subject, stage, photos, results, texts }, input.slug ? input.version : 0, user);
  return result.ok ? { ...result, id: slug } : result;
}

export async function deleteOlympiad(slug, version) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  if (!buildOlympiads((await readContent()).overrides).some((x) => x.slug === slug)) return { error: NOT_FOUND };
  return store(`olympiad.${slug}`, { deleted: true }, version, user);
}

// ---------- Sertifikatlar ----------
// "IELTS 8.0, Matematika A+" -> [{ exam: "IELTS", score: "8.0" }, { exam: "math", score: "A+" }]; notoʻgʻri boʻlsa — null
function parseScores(value) {
  const parts = str(value, 200).split(/[;\n]|,(?=\s)/).map((x) => x.trim()).filter(Boolean);
  const { exams } = uz.pages.achievements.certificates;
  const scores = parts.map((x) => {
    const [, name, score] = x.match(/^(.+?)\s+(\S+)$/) ?? [];
    const key = Object.keys(exams).find((k) => exams[k].toLowerCase() === name?.toLowerCase());
    return { exam: key ?? name, score };
  });
  return scores.length && scores.every((x) => x.exam) ? scores : null;
}

// input: { id?, version, place, photo: { src, w, h }, name: { uz }, scores: "IELTS 8.0, SAT 1550" }
export async function saveCertificate(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const photos = parsePhotos([input?.photo], 1);
  if (!photos) return { error: "Poster suratini yuklang." };
  const name = parseLangs(input.name, 120);
  if (!name.uz) return { error: "Oʻquvchining oʻzbekcha ism-familiyasini yozing." };
  const scores = parseScores(input.scores);
  if (!scores) return { error: "Natijani yozing: imtihon nomi va ball. Namuna: IELTS 8.0, SAT 1550" };
  const place = Number(input.place);
  if (!validPlace(place)) return { error: BAD_PLACE };
  const list = buildCertificates((await readContent()).overrides);
  const current = list.find((x) => x.id === input.id);
  if (input.id && !current) return { error: NOT_FOUND };
  const id = input.id || randomUUID();
  const { src, w, h } = photos[0];
  const pos = placePos(list.filter((x) => x !== current), place, current?.pos);
  const result = await store(`certificate.${id}`, { pos, photo: src, w, h, name, scores }, input.id ? input.version : 0, user);
  return result.ok ? { ...result, id } : result;
}

export async function deleteCertificate(id, version) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  if (!buildCertificates((await readContent()).overrides).some((x) => x.id === id)) return { error: NOT_FOUND };
  return store(`certificate.${id}`, { deleted: true }, version, user);
}

// ---------- Yutuqlar raqamlari ----------
// input: { version, years: [{ year, n }], medals: [3 ta { value, label: { uz } }] }
export async function saveAchievements(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const years = (Array.isArray(input?.years) ? input.years : []).slice(0, 12).map((x) => [str(x?.year, 4), x?.n === "" ? NaN : Number(x?.n)]);
  if (!years.length) return { error: "Kamida bitta yilni qoldiring." };
  if (years.some(([y, n]) => !/^20\d\d$/.test(y) || !Number.isInteger(n) || n < 0 || n > 9999)) return { error: "Yil va oʻquvchilar sonini raqam bilan yozing. Namuna: 2025 va 40" };
  if (new Set(years.map(([y]) => y)).size !== years.length) return { error: "Bitta yil ikki marta yozilgan." };
  if (!Array.isArray(input.medals) || input.medals.length !== 3) return { error: "Maʼlumot notoʻgʻri." };
  const medals = input.medals.map((m) => ({ value: str(m?.value, 20), label: parseLangs(m?.label, 200) }));
  if (medals.some((m) => !m.value || !m.label.uz)) return { error: "Har bir medal qatorida soni va oʻzbekcha nomi boʻlsin." };
  return store("achievements", { years: years.sort((a, b) => a[0].localeCompare(b[0])), medals }, input.version, user);
}

// ---------- Albomlar (galereya va sport suratlari) ----------
// input: { album: "gallery" | "sportPhotos", version, photos: [{ src, cat, w, h }] }
export async function saveAlbum(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const site = buildSiteData({});
  const cats = { gallery: site.galleryCats, sportPhotos: site.sportCats }[input?.album];
  if (!cats) return { error: "Maʼlumot notoʻgʻri." };
  const photos = parsePhotos(input.photos, 400);
  if (!photos) return { error: BAD_PHOTO };
  if (!photos.length) return { error: "Albomda kamida bitta surat qolsin." };
  if (input.photos.length > 400) return { error: "Albomga 400 tagacha surat sigʻadi. Eskilarini oʻchiring." };
  const full = photos.map((p, i) => ({ ...p, cat: input.photos[i].cat }));
  if (full.some((p) => !cats.includes(p.cat))) return { error: "Har bir surat uchun boʻlimni tanlang." };
  return store(`site.${input.album}`, full, input.version, user);
}

// ---------- Yoʻnalishlar va qabul ----------
const DIRECTION_ICONS = ["chart", "calculator", "languages", "landmark"];
const whole = (v, max) => (v === "" || v === null || !Number.isInteger(Number(v)) || Number(v) < 0 || Number(v) > max ? null : Number(v));

// input: { version, open, from, to, years, perks: [2 ta { uz }], directions: [{ icon, places, ru, title: { uz }, subjects: { uz: "Matematika, Fizika" } }] }
export async function saveAdmission(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  if (!validDate(input?.from) || !validDate(input.to)) return { error: "Qabul sanalarini toʻgʻri kiriting." };
  if (input.from >= input.to) return { error: "Qabulning oxirgi kuni birinchi kunidan keyin boʻlsin." };
  if (input.from.slice(0, 4) !== input.to.slice(0, 4)) return { error: "Qabul bir yil ichida boshlanib, tugashi kerak." };
  const years = whole(input.years, 9);
  if (!years) return { error: "Oʻqish muddatini yillarda yozing." };
  if (!Array.isArray(input.perks) || input.perks.length !== 2) return { error: "Maʼlumot notoʻgʻri." };
  const perks = input.perks.map((x) => parseLangs(x, 300));
  if (perks.some((x) => !x.uz)) return { error: "Ikkala imkoniyatni ham oʻzbekcha yozing." };
  const list = Array.isArray(input.directions) ? input.directions.slice(0, 8) : [];
  if (!list.length) return { error: "Kamida bitta yoʻnalish qolsin." };
  const directions = [];
  for (const [i, d] of list.entries()) {
    const title = parseLangs(d?.title, 120);
    const subjects = Object.fromEntries(
      Object.entries(parseLangs(d?.subjects, 200))
        .map(([l, v]) => [l, v.split(/[·,;，、]/).map((x) => x.trim()).filter(Boolean).join(" · ")])
        .filter(([, v]) => v),
    );
    const places = whole(d?.places, 9999);
    const ru = whole(d?.ru, 9999);
    const name = title.uz || `${i + 1}-yoʻnalish`;
    if (!title.uz) return { error: `${name}: oʻzbekcha nomini yozing.` };
    if (!subjects.uz) return { error: `${name}: fanlarini oʻzbekcha yozing.` };
    if (!places) return { error: `${name}: jami oʻrin sonini yozing.` };
    if (ru === null || ru > places) return { error: `${name}: rus guruhidagi oʻrin jami oʻrindan koʻp boʻlmasin. Boʻlmasa, 0 yozing.` };
    if (!DIRECTION_ICONS.includes(d.icon)) return { error: `${name}: belgisini tanlang.` };
    directions.push({ icon: d.icon, places, ru, title, subjects });
  }
  if (new Set(directions.map((d) => d.title.uz)).size !== directions.length) return { error: "Ikkita yoʻnalishning nomi bir xil." };
  return store("admission", { open: input.open === true, from: input.from, to: input.to, years, perks, directions }, input.version, user);
}

// ---------- Menyu boʻlimlari ----------
const HAS_INSIDE = "Bu boʻlimning ichida boshqa boʻlimlar bor. Avval ularni boshqa joyga koʻchiring.";

// input: { slug?, version, parent: "" | menyu kaliti, after: "" | qaysi boʻlimdan keyin, photos, texts: { uz: { title, text } } }
export async function savePage(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const texts = {};
  for (const l of locales) {
    const title = str(input?.texts?.[l]?.title, 60).replace(/\s+/g, " ");
    const text = str(input?.texts?.[l]?.text, 20000).split(/\n+/).map((p) => p.trim()).filter(Boolean);
    if (title || text.length) texts[l] = { title, text };
  }
  if (!texts.uz?.title) return { error: "Boʻlimning oʻzbekcha nomini yozing." };
  const photos = parsePhotos(input.photos, 60);
  if (!photos) return { error: BAD_PHOTO };

  const { overrides } = await readContent();
  const pages = buildPages(overrides);
  const current = pages.find((x) => x.slug === input.slug);
  if (input.slug && !current) return { error: NOT_FOUND };
  const inside = current && pages.some((x) => x.parent === current.key);
  if (!texts.uz.text.length && !photos.length && !inside) return { error: "Oʻzbekcha matn yozing yoki surat qoʻshing: boʻlim boʻsh boʻlmasin." };

  const tree = buildMenu(overrides).filter((m) => !m.hidden);
  const parent = input.parent || "";
  if (parent && inside) return { error: HAS_INSIDE };
  const home = parent && tree.find((m) => m.key === parent && m.slug && m.key !== current?.key);
  if (parent && !home) return { error: "Boʻlim joyini tanlang." };
  const others = (home ? home.submenu : tree).filter((x) => x.key !== current?.key);
  const place = others.findIndex((x) => x.key === input.after) + 1;
  if (!place && (input.after || !parent)) return { error: "Qaysi boʻlimdan keyin turishini tanlang." };
  const pos = placePos(others, place + 1, current?.parent === parent ? current.pos : undefined);

  let slug = current?.slug;
  if (!slug) {
    // Oʻchirilgan boʻlimlarning manzili ham band: tarixdan qaytarish mumkin
    const taken = new Set([...siteSlugs, "404", ...Object.keys(overrides).filter((k) => k.startsWith("page.")).map((k) => k.slice(5))]);
    const base = slugify(texts.uz.title) || "bolim";
    slug = base;
    for (let i = 2; taken.has(slug); i++) slug = `${base}-${i}`;
  }
  const result = await store(`page.${slug}`, { parent, pos, photos, texts }, current ? input.version : 0, user);
  return result.ok ? { ...result, slug } : result;
}

export async function deletePage(slug, version) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  const pages = buildPages((await readContent()).overrides);
  const current = pages.find((x) => x.slug === slug);
  if (!current) return { error: NOT_FOUND };
  if (pages.some((x) => x.parent === current.key)) return { error: HAS_INSIDE };
  return store(`page.${slug}`, { deleted: true }, version, user);
}

// ---------- Matnli boʻlimlar: bosh sahifa, aloqa, menyu ----------
const EMAIL = /^[^\s@"<>?&]+@[^\s@"<>?&]+\.[a-z]{2,}$/i;

// "edu.uz" -> "https://edu.uz"; faqat http(s) va (berilgan boʻlsa) ruxsat etilgan saytlar; notoʻgʻri boʻlsa — null
function webLink(s, hosts) {
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(s) ? s : `https://${s}`);
    if (!/^https?:$/.test(url.protocol) || /\s/.test(s) || url.username || !/\.[a-z]{2,}$/i.test(url.hostname)) return null;
    if (hosts && (url.pathname.length < 2 || !hosts.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`)))) return null;
    return url.href.replace(/^([^/]+\/\/[^/]+)\/$/, "$1");
  } catch {
    return null;
  }
}

// "https://t.me/nom", "nom" -> "@nom"
const telegramName = (s) => {
  const m = s.match(/^(?:(?:https?:\/\/)?t\.me\/|@)?(\w{4,32})\/?$/i);
  return m ? `@${m[1]}` : null;
};

// Maydonlarni tavsif boʻyicha tekshiradi: { data } yoki { error }. where — xatoda koʻrsatiladigan joy
function parseFields(fields, input, where) {
  const data = {};
  for (const [name, type, label, { max, optional, options, hosts } = {}] of fields) {
    const value = input?.[name];
    const fail = (text) => ({ error: `${where}${label}: ${text}` });
    if (isLang(type)) {
      data[name] = Object.fromEntries(Object.entries(parseLangs(value, max)).map(([l, v]) => [l, v.replace(/\s+/g, " ")]));
      if (!data[name].uz && !optional) return fail("oʻzbekcha yozing.");
    } else if (type === "number") {
      data[name] = whole(value, max);
      if (data[name] === null) return fail("butun son yozing.");
    } else if (type === "plain") {
      data[name] = str(value, max);
      if (!data[name] && !optional) return fail("toʻldiring.");
    } else if (type === "phone" || type === "email" || type === "telegram" || type === "url") {
      const s = str(value, max);
      data[name] = !s ? "" : type === "url" ? webLink(s, hosts) : type === "telegram" ? telegramName(s) : (type === "phone" ? PHONE : EMAIL).test(s) ? s : null;
      if (data[name] === null) return fail(type === "url" && hosts ? `havola notoʻgʻri. Namuna: https://${hosts[0]}/nomi` : "notoʻgʻri yozilgan.");
      if (!s && !optional) return fail("toʻldiring.");
    } else if (type === "select") {
      if (!options.some(([key]) => key === value)) return fail("roʻyxatdan tanlang.");
      data[name] = value;
    } else if (type === "photo") {
      data[name] = value || null;
      if (data[name] ? !isOwnPhoto(value) : !optional) return fail("suratni yuklang.");
    }
  }
  return { data };
}

// input: { section, version, data: { ...maydonlar, items: [...] } }
export async function saveSection(input) {
  const user = await getUser();
  if (!user) return { error: EXPIRED };
  if (typeof input?.section !== "string" || !Object.hasOwn(allSections, input.section)) return { error: "Maʼlumot notoʻgʻri." };
  const { fields, items } = allSections[input.section];
  const top = parseFields(fields, input.data, "");
  if (top.error) return top;
  if (!items) return store(`home.${input.section}`, top.data, input.version, user);
  const list = Array.isArray(input.data?.items) ? input.data.items : [];
  if (list.length < items.min || list.length > items.max) return { error: `Qatorlar soni ${items.min} dan ${items.max} tagacha boʻlsin.` };
  const parsed = [];
  for (const [i, x] of list.entries()) {
    const { data, error } = parseFields(items.fields, x, `${i + 1}-${items.name}. `);
    if (error) return { error };
    parsed.push(data);
  }
  return store(`home.${input.section}`, { ...top.data, items: parsed }, input.version, user);
}
