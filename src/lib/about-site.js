import { getContent, locales } from "@/i18n";
import { siteUrl } from "@/lib/site-url";

// Qidiruv tizimlari va sunʼiy intellekt (ChatGPT, Claude, Gemini, Perplexity ...) uchun litsey haqidagi maʼlumot.
// Hammasi sayt matnlaridan olinadi: xodim admin panelda oʻzgartirsa, bu yerda ham oʻzgaradi.

const absolute = (path) => new URL(path, siteUrl).href;
const schoolId = `${siteUrl}/#school`;

// Sahifa tavsifi: shu sahifaning oʻz gapi + litsey nomi va manzili
export const describe = (t, lead) => (lead ? `${lead} ${t.site.fullName}, ${t.site.address}` : t.meta.description);

// Litsey — taʼlim muassasasi (schema.org)
export async function schoolJsonLd(c) {
  const names = await Promise.all(locales.filter((l) => l !== c.lang).map(async (l) => (await getContent(l)).t.site.fullName));
  const { t, contacts, socials } = c;
  return {
    "@context": "https://schema.org",
    "@type": ["HighSchool", "EducationalOrganization"],
    "@id": schoolId,
    name: t.site.fullName,
    // Google Maps'da litsey shu nom bilan ham turadi
    alternateName: [...names, "Samarkand Academic lyceum under SIES"],
    description: `${t.about.text} ${t.hero.text}`,
    url: absolute(`/${c.lang}`),
    logo: absolute("/logo.jpg"),
    image: absolute(`/og-${c.lang}.jpg`),
    foundingDate: "2005-08-03",
    telephone: contacts.phone,
    ...(contacts.fax && { faxNumber: contacts.fax }),
    email: contacts.email,
    address: { "@type": "PostalAddress", streetAddress: t.site.address, addressLocality: "Samarkand", addressCountry: "UZ" },
    hasMap: c.map.google,
    sameAs: Object.values(socials).filter((x) => /^https?:/.test(x)),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.directions.title,
      itemListElement: c.directions.map((d) => ({ "@type": "Course", name: d.title, description: `${d.subjects}. ${d.groups}`, provider: { "@id": schoolId } })),
    },
  };
}

// Yangilik yoki olimpiada natijasi
export const articleJsonLd = (c, item) => ({
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: item.title,
  description: item.text[0],
  datePublished: item.date,
  inLanguage: c.lang,
  image: item.photos.slice(0, 3).map((p) => absolute(p.src)),
  mainEntityOfPage: absolute(item.href),
  author: { "@id": schoolId, "@type": "EducationalOrganization", name: c.t.site.fullName },
  publisher: { "@id": schoolId, "@type": "EducationalOrganization", name: c.t.site.fullName },
});

// /llms.txt dagi bitta til boʻlimi
export function describeSchool(c) {
  const { t, contacts } = c;
  const { admission, graduates } = t.pages.education;
  const line = (label, value) => `- ${label}: ${value}`;
  return [
    `## ${t.site.fullName}`,
    `${t.about.text} ${t.hero.text}`,
    `### ${t.directions.title}`,
    ...c.directions.map((d) => line(d.title, `${d.subjects}; ${d.groups}; ${d.places} ${t.directions.places}`)),
    `### ${t.menu.admission}`,
    `- ${admission.lead}`,
    ...admission.facts.map(([label, value]) => line(label, value)),
    ...admission.perks.map((x) => `- ${x}`),
    `### ${t.menu.about}`,
    ...t.about.points.map((x) => line(x.title, x.text)),
    `- ${t.staff.text}`,
    `### ${t.menu.achievements}`,
    `- ${graduates.lead}`,
    ...t.life.items.map((x) => `- ${x.title}. ${x.text}`),
    `### ${t.ui.contacts}`,
    line(t.ui.address, t.site.address),
    line(t.ui.phone, contacts.phone),
    line(t.ui.email, contacts.email),
    ...(contacts.telegram ? [line("Telegram", contacts.telegram)] : []),
    `### ${t.ui.mainMenu}`,
    ...c.nav.map((n) => `- [${n.label}](${absolute(n.href)})`),
  ].join("\n");
}
