// Qabul haqidagi iboralar: xodim sana, oʻrin va muddatni bir marta kiritadi, gaplar 4 tilda oʻzi tuziladi.
// admission: { open, from: "2026-06-10", to: "2026-07-10", years: 2, perks: [{ uz }, { uz }], directions: [{ icon, places, ru, title, subjects }] }
const months = {
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};
const ruRules = new Intl.PluralRules("ru");
const ruYears = (n) => `${n} ${{ one: "год", few: "года" }[ruRules.select(n)] ?? "лет"}`;

const phrases = {
  uz: {
    day: (d, m) => `${d}-${months.uz[m]}`,
    range: (a, b) => `${a} — ${b}`,
    years: (n) => `${n} yil`,
    lead: (y) => `${y} oʻquv yiliga qabul eʼlon qilinadi`,
    closed: "Keyingi oʻquv yiliga qabul muddati keyinroq eʼlon qilinadi",
    news: (a, b) => `Qabul ${a}dan ${b}gacha davom etadi`,
    meta: (y, a, b) => ` ${y} oʻquv yiliga qabul: ${a}dan ${b}gacha.`,
    study: (s) => `Oʻqish muddati — ${s}`,
    total: (n) => `Jami qabul — ${n} oʻrin`,
    period: (r) => `Qabul: ${r}`,
    facts: ["Qabul muddati", "Oʻqish muddati", "Jami oʻrin"],
    groups: { both: "Oʻzbek va rus guruhlari", uz: "Oʻzbek guruhlari", ru: "Rus guruhlari" },
  },
  ru: {
    day: (d, m) => `${d} ${months.ru[m]}`,
    range: (a, b) => `${a} — ${b}`,
    years: ruYears,
    lead: (y) => `Объявлен приём на ${y} учебный год`,
    closed: "Сроки приёма на следующий учебный год будут объявлены позже",
    news: (a, b) => `Приём документов — с ${a} по ${b}`,
    meta: (y, a, b) => ` Приём на ${y} учебный год: с ${a} по ${b}.`,
    study: (s) => `Срок обучения — ${s}`,
    total: (n) => `Всего мест — ${n}`,
    period: (r) => `Приём: ${r}`,
    facts: ["Сроки приёма", "Срок обучения", "Всего мест"],
    groups: { both: "Узбекские и русские группы", uz: "Узбекские группы", ru: "Русские группы" },
  },
  en: {
    day: (d, m) => `${months.en[m]} ${d}`,
    range: (a, b) => `${a} – ${b}`,
    years: (n) => `${n} ${n === 1 ? "year" : "years"}`,
    lead: (y) => `Admission for the ${y} academic year is announced`,
    closed: "Admission dates for the next academic year will be announced later",
    news: (a, b) => `Applications are accepted from ${a} to ${b}`,
    meta: (y, a, b) => ` Admission for ${y}: ${a} – ${b}.`,
    study: (s) => `Study period — ${s}`,
    total: (n) => `Total intake — ${n} places`,
    period: (r) => `Admission: ${r}`,
    facts: ["Application period", "Study period", "Total places"],
    groups: { both: "Uzbek and Russian groups", uz: "Uzbek groups", ru: "Russian groups" },
  },
  zh: {
    day: (d, m) => `${m + 1} 月 ${d} 日`,
    range: (a, b) => `${a}至 ${b}`,
    years: (n) => `${n} 年`,
    lead: (y) => `${y} 学年招生已开始`,
    closed: "下一学年的招生时间将另行公布",
    news: (a, b) => `报名时间：${a}至 ${b}`,
    meta: (y, a, b) => `${y} 学年招生：${a}至 ${b}。`,
    study: (s) => `学制 ${s}`,
    studyDash: (s) => `学制 — ${s}`,
    total: (n) => `总招生名额 — ${n} 个`,
    period: (r) => `招生时间：${r}`,
    facts: ["报名时间", "学制", "总名额"],
    groups: { both: "乌兹别克语班和俄语班", uz: "乌兹别克语班", ru: "俄语班" },
  },
};

export function admissionTexts(x, lang) {
  const p = phrases[lang];
  const own = (v) => v[lang] || v.uz;
  const day = (iso) => p.day(Number(iso.slice(8)), Number(iso.slice(5, 7)) - 1);
  const from = day(x.from);
  const to = day(x.to);
  const range = p.range(from, to);
  const start = Number(x.to.slice(0, 4));
  const study = p.years(x.years);
  const total = x.directions.reduce((n, d) => n + d.places, 0);
  const year = `${start}–${start + 1}`;
  const lead = x.open ? p.lead(year) : p.closed;
  const perks = x.perks.map(own);
  return {
    items: x.directions.map((d) => ({
      title: own(d.title),
      subjects: own(d.subjects),
      groups: p.groups[d.ru === 0 ? "uz" : d.ru === d.places ? "ru" : "both"],
    })),
    summary: [p.total(total), (p.studyDash ?? p.study)(study), ...(x.open ? [p.period(range)] : [])],
    lead: lead + (lang === "zh" ? "。" : "."),
    facts: [...(x.open ? [[p.facts[0], range]] : []), [p.facts[1], study], [p.facts[2], String(total)]],
    perks,
    // Qidiruv tizimlari uchun tavsifning oxirgi gapi
    meta: x.open ? p.meta(year, from, to) : "",
    // Bosh sahifadagi yuguruvchi eʼlonlar
    announcements: [lead, ...(x.open ? [p.news(from, to)] : []), ...perks, p.study(study)],
  };
}
