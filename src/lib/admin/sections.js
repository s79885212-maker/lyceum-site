// Matnli boʻlimlar tavsifi: admin formasi ham, saqlashdagi tekshiruv ham shundan tuziladi.
// Maydon: [nomi, turi, yorligʻi, { max, optional, hint, options }]
//   "phone", "email", "telegram" (@nom), "url" (opt.hosts — ruxsat etilgan saytlar) — tarjimasiz, shakli tekshiriladi
//   "text" | "area" — 4 tilda; "number" — butun son; "plain" — tarjimasiz qisqa yozuv; "photo"; "select"
// items (boʻlmasligi mumkin) — takrorlanadigan qatorlar: { name, add, min, max, hint, fields }
const heroIcons = [["graduation", "Bitiruvchi qalpogʻi"], ["globe", "Yer shari"], ["award", "Nishon"], ["trophy", "Kubok"], ["medal", "Medal"], ["home", "Uy"]];

export const homeSections = {
  hero: {
    title: "Yuqori qism va natijalar",
    about: "Litsey nomi ostidagi matn va aylanib turadigan kartochkalar",
    href: "/uz",
    fields: [
      ["kicker", "text", "Nom ustidagi qisqa yozuv", { max: 60 }],
      ["text", "area", "Nom ostidagi matn", { max: 400 }],
    ],
    items: {
      name: "kartochka", add: "Kartochka qoʻshish", min: 3, max: 7, hint: "Litsey nomi atrofida aylanadi.",
      fields: [
        ["value", "plain", "Raqami", { max: 8, hint: "Masalan: 92% yoki 125" }],
        ["icon", "select", "Belgisi", { options: heroIcons }],
        ["photo", "photo", "Surat", { optional: true, hint: "Surat boʻlmasa, rangli fon chiqadi." }],
        ["label", "text", "Nomi", { max: 60 }],
      ],
    },
  },
  stats: {
    title: "Toʻrtta katta raqam",
    about: "Bosh sahifa va “Litsey haqida” sahifasida",
    href: "/uz#results",
    fields: [],
    items: {
      name: "raqam", min: 4, max: 4,
      fields: [
        ["value", "number", "Raqami", { max: 999999 }],
        ["suffix", "select", "Yonidagi belgi", { options: [["", "Yoʻq"], ["%", "%"], ["+", "+"]] }],
        ["label", "text", "Nomi", { max: 80 }],
      ],
    },
  },
  ticker: {
    title: "Eʼlonlar",
    about: "Bosh sahifadagi yuguruvchi qator",
    href: "/uz",
    fields: [],
    items: {
      name: "eʼlon", add: "Eʼlon qoʻshish", min: 0, max: 10,
      hint: "Qabul haqidagi eʼlonlar “Yoʻnalishlar va qabul” boʻlimidan oʻzi qoʻshiladi. Bu yerda qolganlarini yozing.",
      fields: [["text", "text", "Matni", { max: 200 }]],
    },
  },
  about: {
    title: "Litsey haqida",
    about: "Bosh sahifa va “Litsey haqida” sahifasidagi matn",
    href: "/uz/litsey-haqida",
    fields: [
      ["lead", "text", "Sahifa sarlavhasi ostidagi gap", { max: 200 }],
      ["text", "area", "Asosiy matn", { max: 2000, hint: "Boshida litsey nomi oʻzi qoʻyiladi." }],
    ],
    items: {
      name: "qism", add: "Qism qoʻshish", min: 1, max: 10,
      fields: [["title", "text", "Sarlavhasi", { max: 100 }], ["text", "area", "Matni", { max: 1500 }]],
    },
  },
  life: {
    title: "Litsey hayoti",
    about: "Bosh sahifadagi “Litsey hayoti” qismi",
    href: "/uz#life",
    fields: [],
    items: {
      name: "xabar", add: "Xabar qoʻshish", min: 2, max: 6, hint: "Birinchisi katta koʻrinadi.",
      fields: [
        ["photo", "photo", "Surat", { optional: true, hint: "Surat boʻlmasa, faqat matn chiqadi." }],
        ["tag", "text", "Mavzusi", { max: 60 }],
        ["title", "text", "Sarlavhasi", { max: 200 }],
        ["text", "area", "Matni", { max: 600 }],
      ],
    },
  },
  staff: {
    title: "Ilmiy salohiyat",
    about: "Oʻqituvchilar haqidagi raqamlar",
    href: "/uz#teachers",
    fields: [["text", "area", "Kirish matni", { max: 300 }]],
    items: {
      name: "raqam", add: "Raqam qoʻshish", min: 2, max: 10, hint: "Birinchisi katta koʻrinadi.",
      fields: [
        ["value", "number", "Soni", { max: 99999 }],
        ["label", "text", "Nomi", { max: 100 }],
        ["note", "text", "Izoh", { max: 120, optional: true }],
      ],
    },
  },
};

const sub = (parent) => ({ max: 100, hint: `“${parent}” ichida` });
const main = { max: 24 };

export const contactSections = {
  contacts: {
    title: "Aloqa maʼlumotlari",
    about: "Telefon, manzil, xarita va ijtimoiy tarmoqlar",
    href: "/uz/aloqa",
    fields: [
      ["phone", "phone", "Telefon", { max: 25 }],
      ["fax", "phone", "Faks", { max: 25, optional: true }],
      ["email", "email", "E-mail", { max: 100 }],
      ["telegram", "telegram", "Qabul uchun Telegram", { max: 100, optional: true, hint: "Masalan: @LITSEY_QABUL" }],
      ["address", "text", "Manzil", { max: 200 }],
      ["lead", "text", "“Aloqa” sahifasi sarlavhasi ostidagi gap", { max: 200 }],
      ["google", "plain", "Google xaritadagi nomi", { max: 200, hint: "Xarita litseyni shu nom boʻyicha topadi. Manzil oʻzgarmasa, tegmang." }],
      ["yandex", "plain", "Yandex xaritadagi manzil", { max: 200 }],
      ["channel", "url", "Telegram kanal", { max: 300, optional: true, hosts: ["t.me", "telegram.me"] }],
      ["facebook", "url", "Facebook", { max: 300, optional: true, hosts: ["facebook.com", "fb.com"] }],
      ["instagram", "url", "Instagram", { max: 300, optional: true, hosts: ["instagram.com"] }],
      ["youtube", "url", "YouTube", { max: 300, optional: true, hosts: ["youtube.com", "youtu.be"], hint: "Havolasi yozilmagan tarmoq saytda koʻrinmaydi." }],
    ],
  },
  menu: {
    title: "Menyu nomlari",
    about: "Yuqori menyu va sahifalar sarlavhasi",
    href: "/uz",
    intro: "Asosiy nomlarni qisqa yozing: kompyuterda ular bitta qatorga sigʻishi kerak.",
    fields: [
      ["home", "text", "Bosh sahifa", main],
      ["about", "text", "Litsey haqida", main],
      ["leadership", "text", "Rahbariyat", main],
      ["education", "text", "Taʼlim jarayoni", main],
      ["directions", "text", "Taʼlim yoʻnalishlari", sub("Taʼlim jarayoni")],
      ["admission", "text", "Qabul", sub("Taʼlim jarayoni")],
      ["graduates", "text", "Bitiruvchilar", sub("Taʼlim jarayoni")],
      ["quality", "text", "Taʼlim sifati", sub("Taʼlim jarayoni")],
      ["news", "text", "Yangiliklar", main],
      ["achievements", "text", "Yutuqlar", main],
      ["olympiads", "text", "Fan olimpiadalari", sub("Yutuqlar")],
      ["certificates", "text", "Xalqaro sertifikatlar", sub("Yutuqlar")],
      ["sport", "text", "Sport musobaqalari", sub("Yutuqlar")],
      ["departments", "text", "Kafedralar", main],
      ["exact", "text", "Aniq va tabiiy fanlar kafedrasi", sub("Kafedralar")],
      ["languages", "text", "Xorijiy tillar kafedrasi", sub("Kafedralar")],
      ["humanities", "text", "Tillar va ijtimoiy-gumanitar fanlar kafedrasi", sub("Kafedralar")],
      ["online", "text", "Onlayn taʼlim", main],
      ["gallery", "text", "Galereya", main],
      ["contacts", "text", "Aloqa", { ...main, hint: "Sahifa sarlavhasi, yuqori menyuda koʻrinmaydi." }],
    ],
  },
  useful: {
    title: "Foydali havolalar",
    about: "Sayt pastidagi roʻyxat",
    href: "/uz/aloqa",
    fields: [],
    items: {
      name: "havola", add: "Havola qoʻshish", min: 1, max: 8,
      fields: [["href", "url", "Sayt manzili", { max: 300, hint: "Masalan: https://edu.uz" }], ["label", "text", "Nomi", { max: 120 }]],
    },
  },
};

export const allSections = { ...homeSections, ...contactSections };

export const isLang = (type) => type === "text" || type === "area";
