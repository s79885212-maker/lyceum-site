// Barcha tillar uchun umumiy maʼlumotlar (raqamlar, kontaktlar, ikonkalar).
// Matnlar esa src/i18n/uz.js, ru.js, en.js fayllarida.
// Keyinchalik bular admin paneldan (Payload CMS) olinadi.
// ⚠️ Hozircha raqamlar va kontaktlar — namunaviy (vaqtinchalik).

export const contacts = {
  email: "info@samisi-litsey.uz",
  email2: "qabul@samisi-litsey.uz",
  phone: "+998 66 000-00-00",
  callCenter: "+998 66 000-00-01",
};

export const socials = {
  facebook: "#",
  instagram: "#",
  telegram: "#",
  youtube: "#",
};

export const languages = [
  { code: "uz", label: "Oʻzbekcha" },
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
];

// Menyu havolalari (nomlari tarjimada, tartibi bir xil)
export const navHrefs = ["#", "#about", "#directions", "#results", "#news", "#teachers", "#admission", "#contacts"];

// Hero atrofida aylanib yuradigan natijalar
export const heroResults = [
  { value: "96%", icon: "graduation", color: "blue" },
  { value: "47", icon: "trophy", color: "green" },
  { value: "212", icon: "award", color: "teal" },
  { value: "7.0+", icon: "globe", color: "indigo" },
  { value: "№1", icon: "medal", color: "emerald" },
  { value: "38", icon: "plane", color: "sky" },
];

export const stats = [
  { value: 850, suffix: "+" },
  { value: 64, suffix: "+" },
  { value: 4, suffix: "" },
  { value: 96, suffix: "%" },
];

export const announcementDates = ["28.11", "25.11", "22.11", "18.11", "15.11"];

export const news = [
  { date: "26.11.2026", views: 214 },
  { date: "24.11.2026", views: 157 },
  { date: "20.11.2026", views: 189 },
  { date: "18.11.2026", views: 132 },
  { date: "14.11.2026", views: 241 },
];

export const directionIcons = ["calculator", "chart", "flask", "languages"];

export const teachers = [
  { name: "Karimova Dilnoza" },
  { name: "Rahimov Bekzod" },
  { name: "Yusupova Malika" },
  { name: "Toshmatov Jahongir" },
];

export const usefulHrefs = ["https://sies.uz", "https://uzedu.uz", "https://uzbmb.uz", "https://my.gov.uz"];
