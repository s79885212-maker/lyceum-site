// Sayt mazmuni: koddagi asl matnlar + admin panelda oʻzgartirilganlari (baza ustun turadi).
// Baza kalitlari:
//   site.<nom>            — src/data/site.js (masalan site.news, site.heroResults)
//   staff.<kafedra>       — src/data/staff.js
//   staffText.<til>.<nom> — src/i18n/staff.js
//   text.<til>.<boʻlim>   — src/i18n/<til>.js (masalan text.uz.about)
//   news.<slug>           — bitta yangilik: { date, tag, photos, texts: { uz, ru, en, zh } } yoki { deleted: true }
//   graduate.<id>         — bitta bitiruvchi: { name, year, uni: { uz, ru, en, zh } } yoki { deleted: true }
//   quality               — taʼlim sifati: { items: [{ uz: { title, text }, ... }] }
//   online                — onlayn taʼlim: { links: { <fan>: "https://t.me/..." } }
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
  return buildSiteData(await loadOverrides());
}

export async function getTexts(lang) {
  return buildTexts(lang, await loadOverrides());
}

// ---------- Sayt va admin panel uchun umumiy hisoblash ----------

// Kalit boshi boʻyicha yozuvlar: entries(o, "news.") -> [[slug, data], ...]
export const entries = (overrides, prefix) =>
  Object.entries(overrides)
    .filter(([key]) => key.startsWith(prefix))
    .map(([key, data]) => [key.slice(prefix.length), data]);

export const SPORT_TAG = "Sport";

// Yangilik turlari: oʻzbekcha nomi -> 4 tildagi tarjimasi (xodim faqat turini tanlaydi, tarjima tayyor)
export const newsTags = {};
for (const { slug, olympiad } of siteDefaults.news) {
  const tag = uz.newsItems[slug].tag;
  if (!olympiad) newsTags[tag] ??= Object.fromEntries(Object.entries(textDefaults).map(([l, t]) => [l, t.newsItems[slug].tag]));
}
newsTags[SPORT_TAG] = { uz: "Sport", ru: "Спорт", en: "Sport", zh: "体育" };

export function buildSiteData(overrides) {
  const data = merge(siteDefaults, overrides, "site.");
  const edited = new Map(entries(overrides, "news."));
  data.news = [
    ...data.news.filter((n) => !edited.has(n.slug)),
    ...[...edited].filter(([, n]) => !n.deleted).map(([slug, n]) => ({ slug, date: n.date, photos: n.photos, sport: n.tag === SPORT_TAG })),
  ];
  data.graduates = entries(overrides, "graduate.")
    .filter(([, g]) => !g.deleted)
    .map(([id, g]) => ({ id, ...g }))
    .sort((a, b) => b.year - a.year || a.name.localeCompare(b.name, "uz"));
  const links = overrides.online?.links;
  if (links) data.onlineSubjects = data.onlineSubjects.map((s) => ({ ...s, link: links[s.key] ?? "" }));
  return data;
}

export function buildTexts(lang, overrides) {
  const t = merge(textDefaults[lang] ?? uz, overrides, `text.${lang}.`);
  // Tarjima kiritilmagan boʻlsa — oʻzbekcha matn chiqadi
  t.newsItems = { ...t.newsItems };
  for (const [slug, n] of entries(overrides, "news.")) {
    if (n.deleted) continue;
    const own = n.texts[lang];
    t.newsItems[slug] = {
      tag: newsTags[n.tag]?.[lang] ?? n.tag,
      title: own?.title || n.texts.uz.title,
      text: own?.text?.length ? own.text : n.texts.uz.text,
    };
  }
  if (overrides.quality) {
    const items = overrides.quality.items;
    const education = t.pages.education;
    const quality = {
      ...education.quality,
      items: items.map((x) => x[lang]?.title || x.uz.title),
      texts: items.map((x) => x[lang]?.text || x.uz.text),
    };
    t.pages = { ...t.pages, education: { ...education, quality } };
  }
  return t;
}

// Kafedralar: oʻqituvchilar roʻyxati va ular uchun soʻzlar
export async function getStaff(lang) {
  const overrides = await loadOverrides();
  return {
    staff: merge(staffDefaults, overrides, "staff."),
    staffText: merge(staffTextDefaults[lang], overrides, `staffText.${lang}.`),
  };
}
