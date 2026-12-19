// Matnli boʻlimlar tavsifi: admin formasi ham, saqlashdagi tekshiruv ham shundan tuziladi.
// Maydon: [nomi, turi, yorligʻi, { max, optional, hint, options }]
//   "text" | "area" — 4 tilda; "number" — butun son; "plain" — tarjimasiz qisqa yozuv; "photo"; "select"
// items — takrorlanadigan qatorlar: { name, add, min, max, hint, fields }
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

export const isLang = (type) => type === "text" || type === "area";
