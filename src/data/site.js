// Barcha tillar uchun umumiy maʼlumotlar (raqamlar, kontaktlar, ikonkalar, rasmlar).
// Matnlar esa src/i18n/uz.js, ru.js, en.js fayllarida.
// Manba: litseyning 2026-yilgi bukleti. Keyinchalik bular admin paneldan olinadi.

export const contacts = {
  phone: "+998 66 233-95-55",
  fax: "+998 66 233-95-56",
  email: "samisi_al@mail.ru",
  telegram: "@LITSEY_QABUL",
};

// Xarita: Samarqand sh., Amir Temur koʻchasi, 70.
// Google Maps'da litsey alohida joy sifatida bor — nuqta aniq shu joyga tushishi uchun nomi bilan qidiramiz.
export const mapSearch = { google: "Samarkand Academic lyceum under SIES, Samarkand", yandex: "Samarqand, Amir Temur ko'chasi 70" };
export const mapLinks = ({ google, yandex }) => ({
  embed: `https://maps.google.com/maps?q=${encodeURIComponent(google)}&z=17&output=embed`,
  google: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(google)}`,
  yandex: `https://yandex.uz/maps/?text=${encodeURIComponent(yandex)}`,
});

// "" — yashiriladi; "#" — ikonka koʻrinadi, lekin hozircha havola yoʻq (keyin haqiqiy manzil qoʻyiladi)
export const socials = {
  telegram: "https://t.me/litsey_matbuot_xizmati", // rasmiy kanal (qabul: @LITSEY_QABUL)
  facebook: "https://www.facebook.com/profile.php?id=61550120025286",
  instagram: "",
  youtube: "",
};

export const languages = [
  { code: "uz", label: "Oʻzbekcha" },
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
  { code: "zh", label: "中文" },
];

// Sayt menyusi (menyu.docx asosida). Nomlari tarjimada: t.menu[key].
// slug — sahifa manzili (/uz/<slug>), children — sahifa ichidagi boʻlimlar (#id)
// subpages: true — har bir ichki boʻlim alohida sahifada ochiladi (/uz/<slug>/<id>)
export const menu = [
  { key: "home", slug: "" },
  { key: "about", slug: "litsey-haqida" },
  {
    key: "leadership",
    slug: "rahbariyat",
    children: [
      { key: "director", id: "direktor" },
      { key: "deputyStudy", id: "oquv-ishlari" },
      { key: "deputyYouth", id: "yoshlar-bilan-ishlash" },
      { key: "qualitySpecialist", id: "talim-sifati-nazorati" },
    ],
  },
  {
    key: "education",
    slug: "talim-jarayoni",
    subpages: true,
    children: [
      { key: "directions", id: "yonalishlar" },
      { key: "admission", id: "qabul" },
      { key: "graduates", id: "bitiruvchilar" },
      { key: "quality", id: "talim-sifati" },
    ],
  },
  { key: "news", slug: "yangiliklar" },
  {
    key: "achievements",
    slug: "yutuqlar",
    subpages: true,
    children: [
      { key: "olympiads", id: "olimpiadalar" },
      { key: "certificates", id: "sertifikatlar" },
      { key: "sport", id: "sport" },
    ],
  },
  {
    key: "departments",
    slug: "kafedralar",
    subpages: true,
    children: [
      { key: "exact", id: "aniq-va-tabiiy-fanlar" },
      { key: "languages", id: "xorijiy-tillar" },
      { key: "humanities", id: "ijtimoiy-gumanitar" },
    ],
  },
  { key: "online", slug: "onlayn-talim" },
  { key: "gallery", slug: "galereya" },
  // Aloqa sahifasi bor, lekin asosiy menyuda koʻrsatilmaydi (hidden)
  { key: "contacts", slug: "aloqa", hidden: true },
];

// Hero atrofida aylanib yuradigan natijalar (rasm — yutuq surati)
export const heroResults = [
  { value: "92%", icon: "graduation", color: "blue", photo: "/photos/tourism.jpg" },
  { value: "3", icon: "globe", color: "green", photo: "/sport/sport-571-4.jpg" },
  { value: "125", icon: "award", color: "indigo", photo: "/photos/stipend.jpg" },
  { value: "10", icon: "trophy", color: "teal", photo: "/photos/cefr.jpg" },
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

// Rahbariyat (menyudagi tartibda). days: 0 — dushanba ... 4 — juma. Ismlar tarjimada.
export const leaders = [
  { photo: "/leaders/barotov.jpg", phone: "+998 66 233-95-50", days: [1, 3], hours: "14:00–16:00" },
  { photo: "/leaders/rasulova.jpg", phone: "+998 66 233-95-52", days: [0, 2], hours: "14:00–16:00" },
  { photo: "/leaders/tuxtamishov.jpg", phone: "+998 66 233-95-56", days: [1, 4], hours: "14:00–16:00" },
  { photo: "/leaders/xushvaktov.jpg", phone: "+998 66 233-95-55", days: [0, 3], hours: "14:00–16:00" },
];

// Ilmiy salohiyat — raqamlar (nomlari tarjimada)
export const staff = [63, 63, 4, 34, 9, 5, 3];

// "Hayotimizdan" boʻlimi rasmlari
// Xalqaro sertifikatlar: ismlar tarjimada (pages.achievements.certificates.names), tartib bir xil.
// photo — oʻquvchi posteri toʻliq (public/certificates), w/h — oʻlchami
// exam: "IELTS", "SAT" yoki tarjimadagi kalit ("math")
export const certificates = [
  { photo: "/certificates/ilxomjonov.jpg", w: 1280, h: 853, initials: "AI", scores: [{ exam: "IELTS", score: "8.0" }, { exam: "SAT", score: "1550" }] },
  { photo: "/certificates/mamadiyorov.jpg", w: 1280, h: 853, initials: "DM", scores: [{ exam: "SAT", score: "1580" }] },
  { photo: "/certificates/majidov.jpg", w: 1254, h: 1254, initials: "AM", scores: [{ exam: "IELTS", score: "7.0" }, { exam: "SAT", score: "1430" }, { exam: "math", score: "A+" }] },
];

// Yangiliklar: eng yangisi birinchi. Matnlar — tarjimada (newsItems[slug])
export const news = [
  {
    slug: "olimpiada-matematika",
    date: "2026-12-01",
    photos: [{ src: "/news/olimpiada-matematika.jpg", w: 1200, h: 900 }],
    olympiad: { year: "2026/2027", results: [{ place: 2, score: "50,1" }, { place: 4, score: "35,5" }] },
  },
  {
    slug: "olimpiada-davlat-tili-2",
    date: "2026-12-04",
    photos: [{ src: "/news/olimpiada-davlat-tili-2.jpg", w: 1200, h: 900 }],
    olympiad: { year: "2026/2027", results: [{ place: 2, score: "58,7" }] },
  },
  {
    slug: "olimpiada-davlat-tili",
    date: "2026-12-05",
    // Olimpiada natijasi — "Yutuqlar > Fan olimpiadalari" boʻlimida ham chiqadi
    olympiad: { year: "2026/2027", results: [{ place: 1, score: "74,2" }] },
    photos: [{ src: "/news/olimpiada-davlat-tili.jpg", w: 1200, h: 900 }],
  },
  {
    slug: "tibbiy-korik",
    date: "2026-12-11",
    photos: [1, 2, 3, 4, 5].map((n) => ({ src: `/news/tibbiy-korik-${n}.jpg`, w: 960, h: 1280 })),
  },
  // Telegram kanalidan (t.me/litsey_matbuot_xizmati), 2-sentabrdan
  {
    slug: "nabiramga-maktub",
    date: "2026-11-26",
    photos: [{ src: "/news/nabiramga-maktub-1.jpg", w: 800, h: 600 }, { src: "/news/nabiramga-maktub-2.jpg", w: 800, h: 600 }, { src: "/news/nabiramga-maktub-3.jpg", w: 800, h: 600 }, { src: "/news/nabiramga-maktub-4.jpg", w: 800, h: 600 }, { src: "/news/nabiramga-maktub-5.jpg", w: 800, h: 600 }, { src: "/news/nabiramga-maktub-6.jpg", w: 800, h: 600 }, { src: "/news/nabiramga-maktub-7.jpg", w: 800, h: 600 }, { src: "/news/nabiramga-maktub-8.jpg", w: 800, h: 600 }],
  },
  {
    slug: "davlat-bayrogi",
    date: "2026-11-16",
    photos: [{ src: "/news/davlat-bayrogi-1.jpg", w: 800, h: 600 }, { src: "/news/davlat-bayrogi-2.jpg", w: 800, h: 600 }, { src: "/news/davlat-bayrogi-3.jpg", w: 800, h: 600 }, { src: "/news/davlat-bayrogi-4.jpg", w: 800, h: 600 }, { src: "/news/davlat-bayrogi-5.jpg", w: 800, h: 600 }, { src: "/news/davlat-bayrogi-6.jpg", w: 800, h: 600 }, { src: "/news/davlat-bayrogi-7.jpg", w: 800, h: 600 }],
  },
  {
    slug: "xavfsiz-yurt",
    date: "2026-11-04",
    photos: [{ src: "/news/xavfsiz-yurt-1.jpg", w: 800, h: 600 }, { src: "/news/xavfsiz-yurt-2.jpg", w: 800, h: 600 }, { src: "/news/xavfsiz-yurt-3.jpg", w: 800, h: 600 }, { src: "/news/xavfsiz-yurt-4.jpg", w: 600, h: 800 }],
  },
  {
    slug: "sichuan-korgazmasi",
    date: "2026-10-30",
    photos: [{ src: "/news/sichuan-korgazmasi-1.jpg", w: 800, h: 451 }, { src: "/news/sichuan-korgazmasi-2.jpg", w: 800, h: 451 }, { src: "/news/sichuan-korgazmasi-3.jpg", w: 800, h: 451 }, { src: "/news/sichuan-korgazmasi-4.jpg", w: 451, h: 800 }, { src: "/news/sichuan-korgazmasi-5.jpg", w: 800, h: 451 }, { src: "/news/sichuan-korgazmasi-6.jpg", w: 451, h: 800 }],
  },
  {
    slug: "tabiiy-ofatlar",
    date: "2026-10-14",
    photos: [{ src: "/news/tabiiy-ofatlar-1.jpg", w: 800, h: 600 }, { src: "/news/tabiiy-ofatlar-2.jpg", w: 800, h: 600 }, { src: "/news/tabiiy-ofatlar-3.jpg", w: 800, h: 600 }, { src: "/news/tabiiy-ofatlar-4.jpg", w: 800, h: 600 }, { src: "/news/tabiiy-ofatlar-5.jpg", w: 800, h: 600 }, { src: "/news/tabiiy-ofatlar-6.jpg", w: 800, h: 600 }],
  },
  {
    slug: "mualliflik-huquqi",
    date: "2026-10-07",
    photos: [{ src: "/news/mualliflik-huquqi-1.jpg", w: 800, h: 600 }, { src: "/news/mualliflik-huquqi-2.jpg", w: 800, h: 600 }, { src: "/news/mualliflik-huquqi-3.jpg", w: 800, h: 600 }, { src: "/news/mualliflik-huquqi-4.jpg", w: 800, h: 600 }, { src: "/news/mualliflik-huquqi-5.jpg", w: 800, h: 600 }, { src: "/news/mualliflik-huquqi-6.jpg", w: 800, h: 600 }],
  },
  {
    slug: "ustozlar-kuni",
    date: "2026-09-30",
    photos: [{ src: "/news/ustozlar-kuni-1.jpg", w: 800, h: 688 }, { src: "/news/ustozlar-kuni-2.jpg", w: 800, h: 600 }, { src: "/news/ustozlar-kuni-3.jpg", w: 800, h: 600 }, { src: "/news/ustozlar-kuni-4.jpg", w: 800, h: 600 }, { src: "/news/ustozlar-kuni-5.jpg", w: 800, h: 600 }, { src: "/news/ustozlar-kuni-6.jpg", w: 800, h: 600 }, { src: "/news/ustozlar-kuni-7.jpg", w: 800, h: 600 }, { src: "/news/ustozlar-kuni-8.jpg", w: 800, h: 600 }, { src: "/news/ustozlar-kuni-9.jpg", w: 800, h: 600 }],
  },
  {
    slug: "milliy-liboslar",
    date: "2026-09-25",
    photos: [{ src: "/news/milliy-liboslar-1.jpg", w: 800, h: 450 }, { src: "/news/milliy-liboslar-2.jpg", w: 800, h: 600 }, { src: "/news/milliy-liboslar-3.jpg", w: 800, h: 600 }, { src: "/news/milliy-liboslar-4.jpg", w: 600, h: 800 }],
  },
  {
    slug: "bilimlar-kuni",
    date: "2026-09-02",
    photos: [{ src: "/news/bilimlar-kuni-1.jpg", w: 800, h: 600 }, { src: "/news/bilimlar-kuni-2.jpg", w: 800, h: 600 }, { src: "/news/bilimlar-kuni-3.jpg", w: 800, h: 600 }, { src: "/news/bilimlar-kuni-4.jpg", w: 800, h: 600 }, { src: "/news/bilimlar-kuni-5.jpg", w: 800, h: 600 }, { src: "/news/bilimlar-kuni-6.jpg", w: 800, h: 600 }, { src: "/news/bilimlar-kuni-7.jpg", w: 800, h: 600 }],
  },
];

export const life = [null, null, "/photos/tourism.jpg", "/photos/cefr.jpg"];

export const usefulHrefs = ["https://sies.uz", "https://edu.uz", "https://uzbmb.uz", "https://my.gov.uz"];

// Galereya: rasm, kategoriya va oʻlchami (kategoriya nomlari tarjimada: pages.gallery.cats)
export const galleryCats = ["building", "hall", "classes", "computers", "library", "dorm", "canteen", "gym", "other"]; // suratsiz kategoriya saytda koʻrinmaydi
export const gallery = [
  // Tartib: eng chiroyli rasmlar boshida, oddiylari oxirida
  { src: "/gallery/building-9203.jpg", cat: "building", w: 1200, h: 1600 },
  { src: "/gallery/building-9208.jpg", cat: "building", w: 1600, h: 1200 },
  { src: "/gallery/hall-9132.jpg", cat: "hall", w: 1600, h: 1200 },
  { src: "/gallery/hall-9136.jpg", cat: "hall", w: 1600, h: 1200 },
  { src: "/gallery/hall-9129.jpg", cat: "hall", w: 1600, h: 1200 },
  { src: "/gallery/building-9162.jpg", cat: "building", w: 1200, h: 1600 },
  { src: "/gallery/hall-9127.jpg", cat: "hall", w: 1600, h: 1200 },
  { src: "/gallery/classes-9232.jpg", cat: "classes", w: 1600, h: 1200 },
  { src: "/gallery/classes-9233.jpg", cat: "classes", w: 1600, h: 1200 },
  { src: "/gallery/computers-9147.jpg", cat: "computers", w: 1600, h: 1200 },
  { src: "/gallery/hall-9130.jpg", cat: "hall", w: 1600, h: 1200 },
  { src: "/gallery/building-9177.jpg", cat: "building", w: 1600, h: 1200 },
  { src: "/gallery/library-9253.jpg", cat: "library", w: 1600, h: 1200 },
  { src: "/gallery/computers-9148.jpg", cat: "computers", w: 1600, h: 1200 },
  { src: "/gallery/classes-9188.jpg", cat: "classes", w: 1600, h: 1200 },
  { src: "/gallery/classes-9183.jpg", cat: "classes", w: 1600, h: 1200 },
  { src: "/gallery/classes-9190.jpg", cat: "classes", w: 1600, h: 1200 },
  { src: "/gallery/library-9245.jpg", cat: "library", w: 1600, h: 1200 },
  { src: "/gallery/library-9248.jpg", cat: "library", w: 1600, h: 1200 },
  { src: "/gallery/computers-9143.jpg", cat: "computers", w: 1600, h: 1200 },
  { src: "/gallery/computers-9150.jpg", cat: "computers", w: 1600, h: 1200 },
  { src: "/gallery/computers-9145.jpg", cat: "computers", w: 1600, h: 1200 },
  { src: "/gallery/building-9133.jpg", cat: "building", w: 1600, h: 1200 },
  { src: "/gallery/building-9192.jpg", cat: "building", w: 1600, h: 1200 },
  { src: "/gallery/building-9195.jpg", cat: "building", w: 1600, h: 1200 },
  { src: "/gallery/building-9138.jpg", cat: "building", w: 1200, h: 1600 },
  { src: "/gallery/building-9180.jpg", cat: "building", w: 1600, h: 1200 },
  { src: "/gallery/dorm-9238.jpg", cat: "dorm", w: 1600, h: 1200 },
  { src: "/gallery/dorm-9239.jpg", cat: "dorm", w: 1600, h: 1200 },
  { src: "/gallery/dorm-9243.jpg", cat: "dorm", w: 1600, h: 1200 },
  { src: "/gallery/building-9152.jpg", cat: "building", w: 1600, h: 1200 },
  { src: "/gallery/building-9159.jpg", cat: "building", w: 1600, h: 1200 },
  { src: "/gallery/library-9249.jpg", cat: "library", w: 1600, h: 1200 },
  { src: "/gallery/library-9252.jpg", cat: "library", w: 1600, h: 1200 },
];

// Sport musobaqalari suratlari (litsey Telegram kanalidan), yangilari birinchi
export const sportCats = ["football", "volleyball", "tennis", "chess", "combat", "archery", "basketball", "athletics", "swimming", "other"];
export const sportPhotos = [
  { src: "/sport/sport-854-1.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-854-2.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-854-3.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-847-1.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-847-2.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-847-3.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-847-4.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-847-5.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-847-6.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-834-1.jpg", cat: "chess", w: 800, h: 534 },
  { src: "/sport/sport-834-2.jpg", cat: "chess", w: 800, h: 534 },
  { src: "/sport/sport-834-3.jpg", cat: "chess", w: 800, h: 534 },
  { src: "/sport/sport-810-1.jpg", cat: "chess", w: 800, h: 591 },
  { src: "/sport/sport-651-1.jpg", cat: "combat", w: 800, h: 600 },
  { src: "/sport/sport-571-1.jpg", cat: "combat", w: 600, h: 800 },
  { src: "/sport/sport-571-2.jpg", cat: "combat", w: 600, h: 800 },
  { src: "/sport/sport-571-4.jpg", cat: "combat", w: 800, h: 600 },
  { src: "/sport/sport-550-1.jpg", cat: "archery", w: 600, h: 800 },
  { src: "/sport/sport-548-1.jpg", cat: "football", w: 800, h: 450 },
  { src: "/sport/sport-548-2.jpg", cat: "football", w: 800, h: 450 },
  { src: "/sport/sport-384-1.jpg", cat: "football", w: 800, h: 533 },
  { src: "/sport/sport-384-2.jpg", cat: "football", w: 800, h: 533 },
  { src: "/sport/sport-384-3.jpg", cat: "football", w: 800, h: 533 },
  { src: "/sport/sport-384-4.jpg", cat: "football", w: 800, h: 533 },
  { src: "/sport/sport-381-1.jpg", cat: "chess", w: 800, h: 533 },
  { src: "/sport/sport-381-2.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-381-3.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-364-1.jpg", cat: "tennis", w: 800, h: 600 },
  { src: "/sport/sport-364-2.jpg", cat: "tennis", w: 800, h: 600 },
  { src: "/sport/sport-364-3.jpg", cat: "tennis", w: 800, h: 600 },
  { src: "/sport/sport-364-4.jpg", cat: "volleyball", w: 800, h: 739 },
  { src: "/sport/sport-364-5.jpg", cat: "volleyball", w: 800, h: 600 },
  { src: "/sport/sport-364-6.jpg", cat: "volleyball", w: 800, h: 666 },
  { src: "/sport/sport-360-1.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-360-2.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-360-3.jpg", cat: "chess", w: 800, h: 600 },
  { src: "/sport/sport-360-4.jpg", cat: "chess", w: 600, h: 800 },
  { src: "/sport/sport-345-1.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-345-2.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-345-3.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-345-4.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-345-5.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-345-6.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-284-1.jpg", cat: "archery", w: 600, h: 800 },
  { src: "/sport/sport-25-1.jpg", cat: "chess", w: 800, h: 450 },
  { src: "/sport/sport-25-3.jpg", cat: "chess", w: 800, h: 450 },
  { src: "/sport/sport-20-1.jpg", cat: "volleyball", w: 800, h: 600 },
  { src: "/sport/sport-20-2.jpg", cat: "volleyball", w: 800, h: 600 },
  { src: "/sport/sport-20-3.jpg", cat: "volleyball", w: 800, h: 600 },
  { src: "/sport/sport-20-4.jpg", cat: "volleyball", w: 800, h: 600 },
  { src: "/sport/sport-20-5.jpg", cat: "volleyball", w: 800, h: 600 },
  { src: "/sport/sport-9-1.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-9-2.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-9-3.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-9-4.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-9-5.jpg", cat: "football", w: 800, h: 600 },
  { src: "/sport/sport-9-6.jpg", cat: "football", w: 800, h: 600 },
];

// Onlayn taʼlim: har bir fan — Telegram kanal/guruh havolasi.
// link: "" — havola hali berilmagan (kartada "Tez orada" yoziladi). Nomi: src/i18n/staff.js -> subjects
export const onlineSubjects = [
  { key: "math", icon: "calculator", link: "" },
  { key: "physics", icon: "atom", link: "" },
  { key: "chemistry", icon: "flask", link: "" },
  { key: "biology", icon: "dna", link: "" },
  { key: "it", icon: "monitor", link: "https://t.me/inforsamisial" },
  { key: "uzbek", icon: "book", link: "" },
  { key: "russian", icon: "book", link: "" },
  { key: "english", icon: "languages", link: "" },
  { key: "german", icon: "languages", link: "" },
  { key: "chinese", icon: "languages", link: "" },
  { key: "history", icon: "landmark", link: "" },
  { key: "geography", icon: "globe", link: "" },
];
