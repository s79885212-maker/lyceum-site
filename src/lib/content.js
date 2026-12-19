// Sayt mazmuni: koddagi asl matnlar + admin panelda oʻzgartirilganlari (baza ustun turadi).
// Baza kalitlari:
//   site.<nom>            — src/data/site.js (masalan site.news, site.heroResults)
//   staff.<kafedra>       — src/data/staff.js
//   staffText.<til>.<nom> — src/i18n/staff.js
//   text.<til>.<boʻlim>   — src/i18n/<til>.js (masalan text.uz.about)
import { cacheLife, cacheTag } from "next/cache";
import { hasDb, query } from "@/lib/db";
import * as siteDefaults from "@/data/site";
import { staff as staffDefaults } from "@/data/staff";
import { staffText as staffTextDefaults } from "@/i18n/staff";
import uz from "@/i18n/uz";
import ru from "@/i18n/ru";
import en from "@/i18n/en";
import zh from "@/i18n/zh";

const textDefaults = { uz, ru, en, zh };

export const CONTENT_TAG = "content";

// Oʻzgartirilgan boʻlimlar. Admin panel saqlaganda CONTENT_TAG yangilanadi va sahifalar qayta tuziladi.
// Baza javob bermasa, xato ataylab ushlanmaydi: aks holda sahifa eski, oʻzgartirilmagan matn bilan tuzilib qolardi.
async function loadOverrides() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  if (!hasDb) return {};
  const rows = await query("select key, data from content");
  return Object.fromEntries(rows.map((r) => [r.key, r.data]));
}

// { news: [...], about: {...} } ichidagi har bir boʻlimni bazadagi nusxasi bilan almashtiradi
function merge(defaults, overrides, prefix) {
  const out = { ...defaults };
  for (const [key, data] of Object.entries(overrides)) {
    if (key.startsWith(prefix)) out[key.slice(prefix.length)] = data;
  }
  return out;
}

export async function getSiteData() {
  return merge(siteDefaults, await loadOverrides(), "site.");
}

export async function getTexts(lang) {
  return merge(textDefaults[lang] ?? uz, await loadOverrides(), `text.${lang}.`);
}

// Kafedralar: oʻqituvchilar roʻyxati va ular uchun soʻzlar
export async function getStaff(lang) {
  const overrides = await loadOverrides();
  return {
    staff: merge(staffDefaults, overrides, "staff."),
    staffText: merge(staffTextDefaults[lang], overrides, `staffText.${lang}.`),
  };
}
