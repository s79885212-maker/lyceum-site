// Sayt mazmuni: koddagi asl matnlar + admin panelda oʻzgartirilganlari (baza ustun turadi).
// Baza kalitlari:
//   site.<nom>            — src/data/site.js (masalan site.news, site.heroResults)
//   staffText.<til>.<nom> — src/i18n/staff.js
//   text.<til>.<boʻlim>   — src/i18n/<til>.js (masalan text.uz.about)
//   news.<slug>           — bitta yangilik: { date, tag, photos, texts: { uz, ru, en, zh } } yoki { deleted: true }
//   graduate.<id>         — bitta bitiruvchi: { name, year, uni: { uz, ru, en, zh } } yoki { deleted: true }
//   leader.<kalit>        — rahbar: { pos, photo, phone, days, hours, names: { uz: [..] }, titles: { uz } } yoki { deleted: true }
//   teacher.<id>          — oʻqituvchi: { dept, name, subject, edu, spec, category, years, certs, degree, role } yoki { deleted: true }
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

// ---------- Rahbariyat ----------
const leaderDefaults = Object.fromEntries(
  siteDefaults.menu
    .find((m) => m.key === "leadership")
    .children.map(({ key, id }, i) => {
      const perLang = (fn) => Object.fromEntries(Object.entries(textDefaults).map(([l, t]) => [l, fn(t)]));
      return [key, { id, pos: i + 1, ...siteDefaults.leaders[i], names: perLang((t) => t.pages.leadership.names[i]), titles: perLang((t) => t.menu[key]) }];
    }),
);

// Rahbarlar tartib raqami boʻyicha: [{ key, id, pos, photo, phone, days, hours, names, titles }]
export function buildLeaders(overrides) {
  const all = { ...leaderDefaults };
  // id — sahifadagi yakor (#direktor); asl rahbarlarda oʻzgarmaydi
  for (const [key, data] of entries(overrides, "leader.")) all[key] = { id: leaderDefaults[key]?.id ?? key, ...data };
  return Object.entries(all)
    .filter(([, x]) => !x.deleted)
    .map(([key, x]) => ({ key, ...x }))
    .sort((a, b) => a.pos - b.pos);
}

// ---------- Kafedralar ----------
export const deptKeys = Object.keys(staffDefaults);
const teacherDefaults = Object.fromEntries(deptKeys.flatMap((dept) => staffDefaults[dept].map((p, i) => [`${dept}-${i + 1}`, { dept, ...p }])));
const roleOrder = { director: 0, head: 1 };

// { exact: [{ id, name, ... }], languages: [...], humanities: [...] } — direktor va mudir birinchi turadi
export function buildStaff(overrides) {
  const all = { ...teacherDefaults, ...Object.fromEntries(entries(overrides, "teacher.")) };
  const people = Object.entries(all)
    .filter(([, p]) => !p.deleted)
    .map(([id, p]) => ({ id, ...p }))
    .sort((a, b) => (roleOrder[a.role] ?? 2) - (roleOrder[b.role] ?? 2));
  return Object.fromEntries(deptKeys.map((dept) => [dept, people.filter((p) => p.dept === dept)]));
}

// Fan, mutaxassislik va daraja: tayyor kalit ("math") yoki xodim yozgan matn ({ uz, ru, en, zh })
export const choiceLabel = (dict, value, lang) => (typeof value === "string" ? dict[value] : value?.[lang] || value?.uz);

export function buildSiteData(overrides) {
  const data = merge(siteDefaults, overrides, "site.");
  data.leaders = buildLeaders(overrides).map(({ key, id, photo, phone, days, hours }) => ({ key, id, photo, phone, days, hours }));
  data.menu = data.menu.map((m) => (m.key === "leadership" ? { ...m, children: data.leaders.map(({ key, id }) => ({ key, id })) } : m));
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
  const leaders = buildLeaders(overrides);
  t.menu = { ...t.menu, ...Object.fromEntries(leaders.map((x) => [x.key, x.titles[lang] || x.titles.uz])) };
  t.pages = { ...t.pages, leadership: { ...t.pages.leadership, names: leaders.map((x) => (x.names[lang]?.length ? x.names[lang] : x.names.uz)) } };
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
    staff: buildStaff(overrides),
    staffText: merge(staffTextDefaults[lang], overrides, `staffText.${lang}.`),
  };
}
