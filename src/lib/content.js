// Sayt mazmuni: koddagi asl matnlar + admin panelda oʻzgartirilganlari (baza ustun turadi).
// Baza kalitlari:
//   site.<nom>            — src/data/site.js (masalan site.news, site.heroResults)
//   staffText.<til>.<nom> — src/i18n/staff.js
//   text.<til>.<boʻlim>   — src/i18n/<til>.js (masalan text.uz.about)
//   news.<slug>           — bitta yangilik: { date, tag, photos, texts: { uz, ru, en, zh } } yoki { deleted: true }
//   graduate.<id>         — bitta bitiruvchi: { name, year, uni: { uz, ru, en, zh } } yoki { deleted: true }
//   leader.<kalit>        — rahbar: { pos, photo, phone, days, hours, names: { uz: [..] }, titles: { uz } } yoki { deleted: true }
//   teacher.<id>          — oʻqituvchi: { dept, name, subject, edu, spec, category, years, certs, degree, role } yoki { deleted: true }
//   olympiad.<slug>       — olimpiada natijasi: { date, year, subject, stage: { uz }, photos, results: [{ place, score, name: { uz } }], texts } yoki { deleted: true }
//   certificate.<id>      — sertifikat: { pos, photo, w, h, name: { uz }, scores: [{ exam, score }] } yoki { deleted: true }
//   achievements          — raqamlar: { years: [["2024", 40]], medals: [{ value, label: { uz } }] }
//   site.gallery, site.sportPhotos — albomlar: [{ src, cat, w, h }]
//   admission             — yoʻnalishlar va qabul: src/lib/admission.js
//   home.<boʻlim>         — hero, stats, ticker, about, life, staff va contacts, menu, useful (maydonlari: src/lib/admin/sections.js)
//   quality               — taʼlim sifati: { items: [{ uz: { title, text }, ... }] }
//   page.<slug>           — xodim qoʻshgan menyu boʻlimi: { parent, pos, photos, texts: { uz: { title, text } } } yoki { deleted: true }
//   online                — onlayn taʼlim: { links: { <fan>: "https://t.me/..." } }
import { cacheLife, cacheTag } from "next/cache";
import { hasDb, query } from "@/lib/db";
import { admissionTexts } from "@/lib/admission";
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
// scope — manzildagi slug (faqat /[slug] sahifalarida beriladi). Aks holda xodim endigina qoʻshgan sahifani birinchi
// ochgan odam 404 koʻradi: Next.js unga deploy paytidagi eski nusxani beradi. Slug bilan esa yozuv alohida, yangi oʻqiladi.
async function loadOverrides(scope = "") {
  "use cache";
  cacheTag(CONTENT_TAG, `${CONTENT_TAG}:${scope.slice(0, 100)}`);
  cacheLife("max");
  if (!hasDb) return {};
  const rows = await query("select key, data from content");
  return toOverrides(rows);
}

// { reset: true } — boʻlim tarixdan koddagi asl holatiga qaytarilgan
export const toOverrides = (rows) => Object.fromEntries(rows.filter((r) => !r.data?.reset).map((r) => [r.key, r.data]));

// { news: [...], about: {...} } ichidagi har bir boʻlimni bazadagi nusxasi bilan almashtiradi
function merge(defaults, overrides, prefix) {
  const out = { ...defaults };
  for (const [key, data] of Object.entries(overrides)) {
    if (key.startsWith(prefix)) out[key.slice(prefix.length)] = data;
  }
  return out;
}

export async function getSiteData(scope) {
  return buildSiteData(await loadOverrides(scope));
}

export async function getTexts(lang, scope) {
  return buildTexts(lang, await loadOverrides(scope));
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

const perLang = (fn) => Object.fromEntries(Object.entries(textDefaults).map(([l, t]) => [l, fn(t)]));

// ---------- Olimpiadalar ----------
const olympiadDefaults = siteDefaults.news
  .filter((n) => n.olympiad)
  .map(({ slug, date, photos, olympiad }) => ({
    slug,
    date,
    photos,
    year: olympiad.year,
    subject: perLang((t) => t.newsItems[slug].subject),
    stage: perLang((t) => t.newsItems[slug].stage),
    results: olympiad.results.map((r, i) => ({ ...r, name: perLang((t) => t.newsItems[slug].winners[i]) })),
    texts: perLang((t) => ({ title: t.newsItems[slug].title, text: t.newsItems[slug].text })),
  }));
const olympiadTag = perLang((t) => t.newsItems[olympiadDefaults[0].slug].tag);
export const olympiadStage = olympiadDefaults[0].stage;

export function buildOlympiads(overrides) {
  const edited = new Map(entries(overrides, "olympiad."));
  const own = new Set(olympiadDefaults.map((x) => x.slug));
  return [
    ...olympiadDefaults.map((x) => (edited.has(x.slug) ? { slug: x.slug, ...edited.get(x.slug) } : x)),
    ...[...edited].filter(([slug]) => !own.has(slug)).map(([slug, x]) => ({ slug, ...x })),
  ].filter((x) => !x.deleted);
}

// ---------- Sertifikatlar ----------
const certificateDefaults = Object.fromEntries(
  siteDefaults.certificates.map(({ photo, w, h, scores }, i) => [
    `sertifikat-${i + 1}`,
    { pos: i + 1, photo, w, h, scores, name: perLang((t) => t.pages.achievements.certificates.names[i]) },
  ]),
);

export function buildCertificates(overrides) {
  return Object.entries({ ...certificateDefaults, ...Object.fromEntries(entries(overrides, "certificate.")) })
    .filter(([, x]) => !x.deleted)
    .map(([id, x]) => ({ id, ...x }))
    .sort((a, b) => a.pos - b.pos);
}

// ---------- Yutuqlar raqamlari ----------
// Iqtidorli oʻquvchilar soni: tarjimasi tayyor
const ruStudents = new Intl.PluralRules("ru");
const students = {
  uz: (n) => `${n} nafar`,
  ru: (n) => `${n} ${{ one: "ученик", few: "ученика" }[ruStudents.select(n)] ?? "учеников"}`,
  en: (n) => `${n} ${n === 1 ? "student" : "students"}`,
  zh: (n) => `${n} 名学生`,
};
const achievementDefaults = {
  years: uz.pages.achievements.years.map(([year, n]) => [year, parseInt(n, 10)]),
  medals: uz.pages.achievements.medals.map(([value], i) => ({ value, label: perLang((t) => t.pages.achievements.medals[i][1]) })),
};
export const buildAchievements = (overrides) => overrides.achievements ?? achievementDefaults;

// ---------- Yoʻnalishlar va qabul ----------
const admissionDefaults = {
  open: true,
  from: "2026-06-10",
  to: "2026-07-10",
  years: 2,
  perks: uz.pages.education.admission.perks.map((_, i) => perLang((t) => t.pages.education.admission.perks[i])),
  directions: siteDefaults.directions.map((d, i) => ({
    ...d,
    title: perLang((t) => t.directions.items[i].title),
    subjects: perLang((t) => t.directions.items[i].subjects),
  })),
};
export const buildAdmission = (overrides) => overrides.admission ?? admissionDefaults;

// ---------- Bosh sahifa va litsey haqida ----------
const heroColors = ["blue", "green", "indigo", "teal", "sky", "emerald"];
const homeDefaults = {
  hero: {
    kicker: perLang((t) => t.hero.kicker),
    text: perLang((t) => t.hero.text),
    items: siteDefaults.heroResults.map(({ value, icon, photo }, i) => ({ value, icon, photo, label: perLang((t) => t.results[i]) })),
  },
  stats: { items: siteDefaults.stats.map((s, i) => ({ ...s, label: perLang((t) => t.stats[i]) })) },
  ticker: { items: [] },
  about: {
    lead: perLang((t) => t.pages.about.lead),
    text: perLang((t) => t.about.text),
    items: uz.about.points.map((_, i) => ({ title: perLang((t) => t.about.points[i].title), text: perLang((t) => t.about.points[i].text) })),
  },
  life: {
    items: siteDefaults.life.map((photo, i) => ({ photo, tag: perLang((t) => t.life.items[i].tag), title: perLang((t) => t.life.items[i].title), text: perLang((t) => t.life.items[i].text) })),
  },
  staff: {
    text: perLang((t) => t.staff.text),
    items: siteDefaults.staff.map((value, i) => ({ value, label: perLang((t) => t.staff.items[i].label), note: perLang((t) => t.staff.items[i].note) })),
  },
  contacts: {
    ...siteDefaults.contacts,
    address: perLang((t) => t.site.address),
    lead: perLang((t) => t.pages.contacts.lead),
    ...siteDefaults.mapSearch,
    channel: siteDefaults.socials.telegram,
    facebook: siteDefaults.socials.facebook,
    instagram: siteDefaults.socials.instagram,
    youtube: siteDefaults.socials.youtube,
  },
  // Rahbarlarning lavozimlari bu yerda emas: ular "leader." yozuvlarida
  menu: Object.fromEntries(
    siteDefaults.menu
      .flatMap((m) => [m, ...(m.key === "leadership" ? [] : (m.children ?? []))])
      .map(({ key }) => [key, perLang((t) => t.menu[key])]),
  ),
  useful: { items: siteDefaults.usefulHrefs.map((href, i) => ({ href, label: perLang((t) => t.footer.usefulLinks[i]) })) },
};
export const buildHome = (overrides) => merge(homeDefaults, overrides, "home.");

// ---------- Rahbariyat ----------
const leaderDefaults = Object.fromEntries(
  siteDefaults.menu
    .find((m) => m.key === "leadership")
    .children.map(({ key, id }, i) => {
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

// ---------- Xodimlar qoʻshgan menyu boʻlimlari ----------
// parent — qaysi boʻlim ichida ("" — yuqori menyuning oʻzida). Ichki boʻlimning ichida yana boʻlim boʻlmaydi
const pageKey = (slug) => `page:${slug}`;
export function buildPages(overrides) {
  const all = entries(overrides, "page.").filter(([, x]) => !x.deleted).map(([slug, x]) => ({ slug, key: pageKey(slug), ...x }));
  const top = new Set([...siteDefaults.menu.filter((m) => !m.hidden && m.slug).map((m) => m.key), ...all.filter((x) => !x.parent).map((x) => x.key)]);
  // Boʻlimi oʻchirilgan boʻlsa (tarixdan qaytarilganda), sahifa yoʻqolmaydi — yuqori menyuga chiqadi
  return all.map((x) => (top.has(x.parent) ? x : { ...x, parent: "" }));
}

// Menyu daraxti: [{ key, slug, hidden, pos, submenu: [{ key, slug yoki id, pos }] }] — tartib raqami boʻyicha
export function buildMenu(overrides) {
  const pages = buildPages(overrides);
  const byPos = (a, b) => a.pos - b.pos;
  const inside = (key) => pages.filter((x) => x.parent === key);
  return [
    ...siteDefaults.menu.map((m, pos) => ({ key: m.key, slug: m.slug, hidden: Boolean(m.hidden), pos, submenu: [...(m.subpages ? m.children.map((ch, i) => ({ ...ch, pos: i })) : []), ...inside(m.key)].sort(byPos) })),
    ...inside("").map((x) => ({ key: x.key, slug: x.slug, hidden: false, pos: x.pos, submenu: inside(x.key).sort(byPos) })),
  ].sort(byPos);
}

export const siteSlugs = siteDefaults.menu.map((m) => m.slug).filter(Boolean);
const pageLabel = (x, lang) => x.texts[lang]?.title || x.texts.uz.title;

// Bitta qoʻshilgan boʻlim sahifasi; bunday boʻlim boʻlmasa — undefined
export async function getPage(lang, slug) {
  const page = buildPages(await loadOverrides(slug)).find((x) => x.slug === slug);
  return page && { key: page.key, parent: page.parent, photos: page.photos, title: pageLabel(page, lang), text: page.texts[lang]?.text?.length ? page.texts[lang].text : page.texts.uz.text };
}

export function buildSiteData(overrides) {
  const data = merge(siteDefaults, overrides, "site.");
  data.leaders = buildLeaders(overrides).map(({ key, id, photo, phone, days, hours }) => ({ key, id, photo, phone, days, hours }));
  data.menu = data.menu.map((m) => (m.key === "leadership" ? { ...m, children: data.leaders.map(({ key, id }) => ({ key, id })) } : m));
  data.menuTree = buildMenu(overrides);
  const home = buildHome(overrides);
  data.heroResults = home.hero.items.map(({ value, icon, photo }, i) => ({ value, icon, color: heroColors[i % heroColors.length], photo }));
  data.stats = home.stats.items.map(({ value, suffix }) => ({ value, suffix }));
  data.life = home.life.items.map((x) => x.photo);
  data.staff = home.staff.items.map((x) => x.value);
  const { phone, fax, email, telegram, google, yandex, channel, facebook, instagram, youtube } = home.contacts;
  data.contacts = { phone, fax, email, telegram };
  data.map = siteDefaults.mapLinks({ google, yandex });
  data.socials = { telegram: channel, facebook, instagram, youtube };
  data.usefulHrefs = home.useful.items.map((x) => x.href);
  data.directions = buildAdmission(overrides).directions.map(({ icon, places, ru }) => ({ icon, places, ru }));
  data.certificates = buildCertificates(overrides).map(({ id, photo, w, h, scores }) => ({ id, photo, w, h, scores }));
  const edited = new Map(entries(overrides, "news."));
  data.news = [
    ...buildOlympiads(overrides).map(({ slug, date, photos, year, results }) => ({ slug, date, photos, olympiad: { year, results: results.map(({ place, score }) => ({ place, score })) } })),
    ...data.news.filter((n) => !n.olympiad && !edited.has(n.slug)),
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
  for (const x of buildOlympiads(overrides)) {
    const own = x.texts[lang];
    t.newsItems[x.slug] = {
      winners: x.results.map((r) => r.name[lang] || r.name.uz),
      subject: choiceLabel(staffTextDefaults[lang].subjects, x.subject, lang),
      stage: x.stage[lang] || x.stage.uz,
      tag: olympiadTag[lang],
      title: own?.title || x.texts.uz.title,
      text: own?.text?.length ? own.text : x.texts.uz.text,
    };
  }
  const leaders = buildLeaders(overrides);
  const home = buildHome(overrides);
  const own = (v) => v?.[lang] || v?.uz || "";
  t.menu = { ...t.menu, ...Object.fromEntries(Object.entries(home.menu).map(([key, v]) => [key, own(v)])), ...Object.fromEntries(leaders.map((x) => [x.key, x.titles[lang] || x.titles.uz])), ...Object.fromEntries(buildPages(overrides).map((x) => [x.key, pageLabel(x, lang)])) };
  t.pages = { ...t.pages, leadership: { ...t.pages.leadership, names: leaders.map((x) => (x.names[lang]?.length ? x.names[lang] : x.names.uz)) } };
  const { items, summary, lead, facts, perks, announcements, meta } = admissionTexts(buildAdmission(overrides), lang);
  const ownItems = (items, ...names) => items.map((x) => Object.fromEntries(names.map((name) => [name, own(x[name])])));
  t.meta = { ...t.meta, description: t.meta.description + meta };
  t.announcements = [...home.ticker.items.map((x) => own(x.text)), ...announcements];
  t.site = { ...t.site, address: own(home.contacts.address) };
  t.pages.contacts = { ...t.pages.contacts, lead: own(home.contacts.lead) };
  t.footer = { ...t.footer, usefulLinks: home.useful.items.map((x) => own(x.label)) };
  t.hero = { ...t.hero, kicker: own(home.hero.kicker), text: own(home.hero.text) };
  t.results = home.hero.items.map((x) => own(x.label));
  t.stats = home.stats.items.map((x) => own(x.label));
  t.about = { ...t.about, text: own(home.about.text), points: ownItems(home.about.items, "title", "text") };
  t.pages.about = { ...t.pages.about, lead: own(home.about.lead) };
  t.life = { ...t.life, items: ownItems(home.life.items, "tag", "title", "text") };
  t.staff = { ...t.staff, text: own(home.staff.text), items: ownItems(home.staff.items, "label", "note") };
  t.directions = { ...t.directions, items, summary };
  t.pages.education = { ...t.pages.education, admission: { ...t.pages.education.admission, lead, facts, perks } };
  const { years, medals } = buildAchievements(overrides);
  const achievements = t.pages.achievements;
  t.pages.achievements = {
    ...achievements,
    years: years.map(([year, n]) => [year, students[lang](n)]),
    medals: medals.map((m) => [m.value, m.label[lang] || m.label.uz]),
    certificates: { ...achievements.certificates, names: buildCertificates(overrides).map((x) => x.name[lang] || x.name.uz) },
  };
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

// Koddagi asl nusxasi bor kalitlar (qolganlarini xodimlar yaratgan)
const itemDefaults = {
  news: siteDefaults.news.filter((n) => !n.olympiad).map((n) => n.slug),
  olympiad: olympiadDefaults.map((x) => x.slug),
  certificate: Object.keys(certificateDefaults),
  leader: Object.keys(leaderDefaults),
  teacher: Object.keys(teacherDefaults),
  graduate: [],
  page: [],
};
export function hasDefault(key) {
  const [, kind, id] = key.match(/^([a-z]+)\.(.+)$/) ?? [];
  return itemDefaults[kind]?.includes(id) ?? true;
}
