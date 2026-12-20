// Admin panelga kirish: parol xeshi, seanslar va urinishlar chegarasi. Faqat serverda ishlaydi.
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { query } from "@/lib/db";

const COOKIE = "admin_session";
const SESSION_DAYS = 7;
const scryptAsync = promisify(scrypt);
const COST = { N: 32768, r: 8, p: 1, maxmem: 128 * 1024 * 1024 };

const sha256 = (s) => createHash("sha256").update(s).digest("hex");

export async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = await scryptAsync(password.normalize("NFKC"), salt, 64, COST);
  return `${salt.toString("hex")}:${key.toString("hex")}`;
}

async function verifyPassword(password, stored) {
  const [salt, key] = stored.split(":").map((x) => Buffer.from(x, "hex"));
  const actual = await scryptAsync(password.normalize("NFKC"), salt, 64, COST);
  return timingSafeEqual(actual, key);
}

// Bir xil vaqtda solishtirish (kod uzunligi ham bilinmasin)
export const sameSecret = (a, b) => timingSafeEqual(Buffer.from(sha256(a), "hex"), Buffer.from(sha256(b), "hex"));

// ---------- Urinishlar chegarasi ----------
const WINDOW = "15 minutes";
const clientIp = async () => (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";

// Urinish avval yoziladi, keyin sanaladi: bir vaqtda yuborilgan soʻrovlar ham chegaradan oʻta olmaydi
export async function tooManyAttempts(name) {
  const ip = await clientIp();
  const limits = [[`${name}|${ip}`, 5], [`ip|${ip}`, 20], [`name|${name}`, 50]];
  await query(`delete from admin_attempts where at < now() - interval '${WINDOW}'`);
  for (const [bucket] of limits) await query("insert into admin_attempts (bucket) values ($1)", [bucket]);
  for (const [bucket, max] of limits) {
    const [{ n }] = await query(`select count(*)::int as n from admin_attempts where bucket = $1 and at > now() - interval '${WINDOW}'`, [bucket]);
    if (n > max) return true;
  }
  return false;
}

export async function clearAttempts(name) {
  await query("delete from admin_attempts where bucket = $1", [`${name}|${await clientIp()}`]);
}

// ---------- Foydalanuvchi ----------
export const normalizeLogin = (s) => String(s ?? "").trim().toLowerCase();

export async function hasUsers() {
  await connection();
  return (await query("select 1 from admin_users limit 1")).length > 0;
}

// Login topilmasa ham xesh hisoblanadi: javob vaqtidan login bor-yoʻqligi bilinmaydi
let dummyHash;
export async function checkLogin(login, password) {
  const [user] = await query("select id, password_hash from admin_users where login = $1 and active", [login]);
  dummyHash ??= hashPassword(randomBytes(16).toString("hex"));
  const ok = await verifyPassword(password, user?.password_hash ?? (await dummyHash));
  return ok && user ? user.id : null;
}

// ---------- Seans ----------
export async function startSession(userId) {
  const token = randomBytes(32).toString("base64url");
  await query("delete from admin_sessions where expires_at < now()");
  await query(`insert into admin_sessions (token_hash, user_id, expires_at) values ($1, $2, now() + interval '${SESSION_DAYS} days')`, [sha256(token), userId]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await query("delete from admin_sessions where token_hash = $1", [sha256(token)]);
  jar.delete(COOKIE);
}

export const getUser = cache(async () => {
  await connection();
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [user] = await query(
    "select u.id, u.login, u.name, u.role from admin_sessions s join admin_users u on u.id = s.user_id where s.token_hash = $1 and s.expires_at > now() and u.active",
    [sha256(token)],
  );
  return user ?? null;
});

// Har bir sahifa va har bir amal shu tekshiruvdan boshlanadi
export async function requireUser() {
  return (await getUser()) ?? redirect("/admin/kirish");
}

// Xodimlar roʻyxatini faqat asosiy administrator boshqaradi
export async function requireAdmin() {
  const user = await requireUser();
  return user.role === "admin" ? user : redirect("/admin");
}

// ---------- Bir martalik havolalar ----------
export const INVITE_DAYS = 7;

// userId berilsa — shu xodim parolini yangilaydi, berilmasa — yangi xodim qoʻshiladi. Havoladagi kalit qaytadi
export async function createInvite(name, userId = null) {
  const token = randomBytes(32).toString("base64url");
  await query("delete from admin_invites where expires_at < now() or user_id = $1::bigint", [userId]);
  await query(`insert into admin_invites (token_hash, name, user_id, expires_at) values ($1, $2, $3::bigint, now() + interval '${INVITE_DAYS} days')`, [sha256(token), name, userId]);
  return token;
}

// { name, login } yoki null. login — faqat parol tiklanayotganda
export async function findInvite(token) {
  await connection();
  if (typeof token !== "string" || !/^[\w-]{43}$/.test(token)) return null;
  const [invite] = await query(
    "select i.name, u.login from admin_invites i left join admin_users u on u.id = i.user_id where i.token_hash = $1 and i.expires_at > now() and (i.user_id is null or u.active)",
    [sha256(token)],
  );
  return invite ?? null;
}

// Havola bir marta ishlaydi: oʻchirish va xodimni yozish bitta buyruqda. Xodim raqami yoki null qaytadi
export async function acceptInvite(token, login, password) {
  const hash = await hashPassword(password);
  const [user] = login
    ? await query(
        `with used as (delete from admin_invites where token_hash = $1 and expires_at > now() and user_id is null returning name)
         insert into admin_users (login, name, password_hash, role) select $2, name, $3, 'staff' from used returning id`,
        [sha256(token), login, hash],
      )
    : await query(
        `with used as (delete from admin_invites where token_hash = $1 and expires_at > now() returning user_id)
         update admin_users u set password_hash = $2 from used where u.id = used.user_id and u.active returning u.id`,
        [sha256(token), hash],
      );
  if (!user) return null;
  await query("delete from admin_sessions where user_id = $1", [user.id]);
  return user.id;
}
