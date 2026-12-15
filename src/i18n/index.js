import uz from "./uz";
import ru from "./ru";
import en from "./en";
import zh from "./zh";
import * as data from "@/data/site";

export const locales = ["uz", "ru", "en", "zh"];
export const defaultLocale = "uz";

const dictionaries = { uz, ru, en, zh };

const dateLocales = { uz: "uz-Latn-UZ", ru: "ru-RU", en: "en-GB", zh: "zh-CN" };
function formatDate(iso, lang) {
  return new Intl.DateTimeFormat(dateLocales[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
}

export const hasLocale = (lang) => locales.includes(lang);

// Tarjima matnlari + umumiy raqamlarni bitta obyektga birlashtiradi
export function getContent(lang) {
  const t = dictionaries[lang] ?? dictionaries[defaultLocale];
  return {
    lang,
    t,
    contacts: data.contacts,
    map: data.map,
    socials: data.socials,
    languages: data.languages,
    // Menyu: { key, label, href, children: [{ key, label, href }] }
    nav: data.menu.map((m) => {
      const href = m.slug ? `/${lang}/${m.slug}` : `/${lang}`;
      return {
        key: m.key,
        label: t.menu[m.key],
        hidden: Boolean(m.hidden),
        href,
        children: (m.children ?? []).map((ch) => ({ key: ch.key, id: ch.id, label: t.menu[ch.key], href: m.subpages ? `${href}/${ch.id}` : `${href}#${ch.id}` })),
      };
    }),
    heroResults: data.heroResults.map((r, i) => ({ ...r, label: t.results[i] })),
    stats: data.stats.map((s, i) => ({ ...s, label: t.stats[i] })),
    announcements: t.announcements,
    life: data.life.map((image, i) => ({ image, ...t.life.items[i] })),
    // sahifa manzillari: pages.achievements -> /uz/yutuqlar
    pages: Object.fromEntries(data.menu.map((m) => [m.key, m.slug ? `/${lang}/${m.slug}` : `/${lang}`])),
    directions: t.directions.items.map((d, i) => ({ ...d, ...data.directions[i] })),
    // Rahbariyat: rasm, telefon, qabul kunlari + ism va lavozim (tarjimada)
    leaders: data.leaders.map((l, i) => ({
      ...l,
      name: t.pages.leadership.names[i],
      days: l.days.map((d) => t.pages.leadership.days[d]),
    })),
    // Yangiliklar: sana tilga mos yoziladi
    // Yangiliklar va olimpiada natijalari alohida: olimpiada — "Yutuqlar" ichida oʻz sahifasida
    // Yangiliklar — eng yangisi birinchi
    news: data.news
      .filter((n) => !n.olympiad)
      .toSorted((a, b) => b.date.localeCompare(a.date))
      .map((n) => ({ ...n, ...t.newsItems[n.slug], href: `/${lang}/yangiliklar/${n.slug}`, dateLabel: formatDate(n.date, lang) })),
    olympiads: data.news
      .filter((n) => n.olympiad)
      .map((n) => ({ ...n, ...t.newsItems[n.slug], href: `/${lang}/yutuqlar/${n.slug}`, dateLabel: formatDate(n.date, lang) })),
    certificates: data.certificates.map((x, i) => ({
      ...x,
      name: t.pages.achievements.certificates.names[i],
      scores: x.scores.map((sc) => ({ ...sc, label: t.pages.achievements.certificates.exams[sc.exam] ?? sc.exam })),
    })),
    gallery: data.gallery,
    galleryCats: data.galleryCats.map((key) => ({ key, label: t.pages.gallery.cats[key] })),
    staff: data.staff.map((value, i) => ({ value, ...t.staff.items[i] })),
    useful: data.usefulHrefs.map((href, i) => ({ href, label: t.footer.usefulLinks[i] })),
  };
}
