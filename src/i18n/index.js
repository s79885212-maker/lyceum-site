import { getSiteData, getTexts } from "@/lib/content";

export { locales, defaultLocale, hasLocale } from "./locales";

const dateLocales = { uz: "uz-Latn-UZ", ru: "ru-RU", en: "en-GB", zh: "zh-CN" };
function formatDate(iso, lang) {
  return new Intl.DateTimeFormat(dateLocales[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
}

// Tarjima matnlari + umumiy raqamlarni bitta obyektga birlashtiradi. scope — /[slug] sahifalarida slug (src/lib/content.js)
export async function getContent(lang, scope) {
  const [data, t] = await Promise.all([getSiteData(scope), getTexts(lang, scope)]);
  return {
    lang,
    t,
    contacts: data.contacts,
    map: data.map,
    socials: data.socials,
    languages: data.languages,
    // Menyu: { key, label, href, children, submenu }. children — sahifa ichidagi boʻlimlar (kodda),
    // submenu — yuqori menyuda ochiladigan roʻyxat (xodimlar qoʻshgan boʻlimlar bilan)
    nav: data.menuTree.map((m) => {
      const base = data.menu.find((x) => x.key === m.key);
      const href = m.slug ? `/${lang}/${m.slug}` : `/${lang}`;
      return {
        key: m.key,
        label: t.menu[m.key],
        hidden: m.hidden,
        href,
        own: !base,
        children: (base?.children ?? []).map((ch) => ({ key: ch.key, id: ch.id, label: t.menu[ch.key], href: base.subpages ? `${href}/${ch.id}` : `${href}#${ch.id}` })),
        submenu: m.submenu.map((ch) => ({ key: ch.key, label: t.menu[ch.key], href: ch.slug ? `/${lang}/${ch.slug}` : `${href}/${ch.id}` })),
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
    graduates: data.graduates.map((g) => ({ id: g.id, name: g.name, year: g.year, uni: g.uni[lang] || g.uni.uz })),
    gallery: data.gallery,
    galleryCats: data.galleryCats.filter((key) => data.gallery.some((p) => p.cat === key)).map((key) => ({ key, label: t.pages.gallery.cats[key] })),
    staff: data.staff.map((value, i) => ({ value, ...t.staff.items[i] })),
    useful: data.usefulHrefs.map((href, i) => ({ href, label: t.footer.usefulLinks[i] })),
  };
}
