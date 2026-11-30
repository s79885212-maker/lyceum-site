import uz from "./uz";
import ru from "./ru";
import en from "./en";
import * as data from "@/data/site";

export const locales = ["uz", "ru", "en"];
export const defaultLocale = "uz";

const dictionaries = { uz, ru, en };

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
    nav: t.nav.map((label, i) => ({ label, href: data.navHrefs[i] })),
    heroResults: data.heroResults.map((r, i) => ({ ...r, label: t.results[i] })),
    stats: data.stats.map((s, i) => ({ ...s, label: t.stats[i] })),
    announcements: t.announcements,
    life: data.life.map((image, i) => ({ image, ...t.life.items[i] })),
    directions: t.directions.items.map((d, i) => ({ ...d, ...data.directions[i] })),
    staff: data.staff.map((value, i) => ({ value, ...t.staff.items[i] })),
    useful: data.usefulHrefs.map((href, i) => ({ href, label: t.footer.usefulLinks[i] })),
  };
}
