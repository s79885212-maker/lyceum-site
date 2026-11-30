// Barcha tillar uchun umumiy maʼlumotlar (raqamlar, kontaktlar, ikonkalar, rasmlar).
// Matnlar esa src/i18n/uz.js, ru.js, en.js fayllarida.
// Manba: litseyning 2026-yilgi bukleti. Keyinchalik bular admin paneldan olinadi.

export const contacts = {
  phone: "+998 93 356-89-31",
  fax: "+998 66 233-95-56",
  email: "samisi_al@mail.ru",
  telegram: "@LITSEY_QABUL",
};

// Xarita: Samarqand sh., Amir Temur koʻchasi, 70
const mapQuery = encodeURIComponent("Samarqand, Amir Temur ko'chasi 70");
export const map = {
  embed: `https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`,
  google: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  yandex: `https://yandex.uz/maps/?text=${mapQuery}`,
};

// Faqat haqiqiy havolasi borlari koʻrsatiladi ("" — yashiriladi)
export const socials = {
  telegram: "https://t.me/LITSEY_QABUL",
  facebook: "",
  instagram: "",
  youtube: "",
};

export const languages = [
  { code: "uz", label: "Oʻzbekcha" },
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
];

// Menyu havolalari (nomlari tarjimada, tartibi bir xil)
export const navHrefs = ["#", "#about", "#directions", "#results", "#life", "#teachers", "#contacts"];

// Hero atrofida aylanib yuradigan natijalar (rasm — yutuq surati)
export const heroResults = [
  { value: "92%", icon: "graduation", color: "blue", photo: "/photos/cefr.jpg" },
  { value: "3", icon: "globe", color: "green", photo: "/photos/sport.jpg" },
  { value: "125", icon: "award", color: "indigo", photo: "/photos/awards.jpg" },
  { value: "10", icon: "trophy", color: "teal", photo: "/photos/tourism.jpg" },
  { value: "240", icon: "home", color: "sky", photo: "/photos/building.jpg" },
];

export const stats = [
  { value: 572, suffix: "" },
  { value: 63, suffix: "" },
  { value: 4, suffix: "" },
  { value: 92, suffix: "%" },
];

// Yoʻnalishlar: ikonka, qabul oʻrinlari (jami / shundan rus guruhi)
export const directions = [
  { icon: "chart", places: 156, ru: 26 },
  { icon: "calculator", places: 26, ru: 0 },
  { icon: "languages", places: 78, ru: 26 },
  { icon: "landmark", places: 26, ru: 0 },
];

// Ilmiy salohiyat — raqamlar (nomlari tarjimada)
export const staff = [63, 63, 4, 34, 9, 5, 3];

// "Hayotimizdan" boʻlimi rasmlari
export const life = ["/photos/awards.jpg", "/photos/sport.jpg", "/photos/tourism.jpg", "/photos/cefr.jpg"];

export const usefulHrefs = ["https://sies.uz", "https://edu.uz", "https://uzbmb.uz", "https://my.gov.uz"];
