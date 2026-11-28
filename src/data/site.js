// Barcha matnlar va raqamlar shu yerda.
// Keyinchalik bular admin paneldan (Payload CMS) olinadi.
// ⚠️ Hozircha raqamlar va kontaktlar — namunaviy (vaqtinchalik).

export const site = {
  shortName: "SAMISI",
  name: "SAMISI akademik litseyi",
  fullName: "Samarqand iqtisodiyot va servis instituti huzuridagi akademik litsey",
  contacts: {
    email: "info@samisi-litsey.uz",
    email2: "qabul@samisi-litsey.uz",
    phone: "+998 66 000-00-00",
    callCenter: "+998 66 000-00-01",
    address: "Samarqand shahri",
    hours: "Dush–Shan, 08:00–17:00",
  },
  socials: {
    facebook: "#",
    instagram: "#",
    telegram: "#",
    youtube: "#",
  },
};

export const languages = [
  { code: "uz", label: "Oʻzbekcha" },
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
];

export const nav = [
  { label: "Bosh sahifa", href: "#" },
  { label: "Litsey haqida", href: "#about" },
  { label: "Yoʻnalishlar", href: "#directions" },
  { label: "Natijalar", href: "#results" },
  { label: "Yangiliklar", href: "#news" },
  { label: "Oʻqituvchilar", href: "#teachers" },
  { label: "Qabul", href: "#admission" },
  { label: "Aloqa", href: "#contacts" },
];

// Hero atrofida aylanib yuradigan natijalar
export const heroResults = [
  { value: "96%", label: "OTMga kirgan", icon: "graduation", color: "blue" },
  { value: "47", label: "Olimpiada sovrindori", icon: "trophy", color: "green" },
  { value: "212", label: "Davlat granti", icon: "award", color: "teal" },
  { value: "7.0+", label: "IELTS natija", icon: "globe", color: "indigo" },
  { value: "№1", label: "Viloyat reytingi", icon: "medal", color: "emerald" },
  { value: "38", label: "Xorijiy OTM talabasi", icon: "plane", color: "sky" },
];

export const stats = [
  { value: 850, suffix: "+", label: "Oʻquvchilar" },
  { value: 64, suffix: "+", label: "Oʻqituvchilar" },
  { value: 4, suffix: "", label: "Taʼlim yoʻnalishlari" },
  { value: 96, suffix: "%", label: "OTMga kirish koʻrsatkichi" },
];

export const announcements = [
  { date: "28.11", text: "2026/2027 oʻquv yili uchun qabul hujjatlari qabul qilinmoqda" },
  { date: "25.11", text: "Ota-onalar majlisi 5-dekabr kuni soat 15:00 da boʻlib oʻtadi" },
  { date: "22.11", text: "Fan olimpiadalarining maktab bosqichi natijalari eʼlon qilindi" },
  { date: "18.11", text: "Qishki taʼtil 30-dekabrdan 13-yanvargacha" },
  { date: "15.11", text: "IELTS tayyorlov kurslariga roʻyxatdan oʻtish davom etmoqda" },
];

export const news = [
  {
    date: "26.11.2026",
    tag: "Olimpiada",
    title: "Oʻquvchilarimiz viloyat matematika olimpiadasida 1-oʻrinni egalladi",
    excerpt:
      "Litseyimizning 2-kurs oʻquvchilari viloyat bosqichida yuqori natija koʻrsatib, respublika bosqichiga yoʻllanma oldi.",
    views: 214,
  },
  {
    date: "24.11.2026",
    tag: "Tadbir",
    title: "“Konstitutsiya — taraqqiyot asosi” mavzusida davra suhbati oʻtkazildi",
    views: 157,
  },
  {
    date: "20.11.2026",
    tag: "Hamkorlik",
    title: "SamISI professorlari litsey oʻquvchilari uchun ochiq dars oʻtkazdi",
    views: 189,
  },
  {
    date: "18.11.2026",
    tag: "Sport",
    title: "Mini-futbol boʻyicha litseylararo turnirda kumush medal",
    views: 132,
  },
  {
    date: "14.11.2026",
    tag: "Taʼlim",
    title: "Yangi zamonaviy kimyo va biologiya laboratoriyasi ishga tushirildi",
    views: 241,
  },
];

export const directions = [
  {
    icon: "calculator",
    title: "Aniq fanlar",
    subjects: "Matematika · Fizika",
    text: "Texnika va IT yoʻnalishidagi oliy taʼlim muassasalariga chuqur tayyorgarlik.",
  },
  {
    icon: "chart",
    title: "Iqtisodiyot",
    subjects: "Matematika · Ingliz tili",
    text: "SamISI bilan hamkorlikda iqtisodiyot, moliya va biznes asoslari.",
  },
  {
    icon: "flask",
    title: "Tabiiy fanlar",
    subjects: "Kimyo · Biologiya",
    text: "Tibbiyot va farmatsevtika OTMlariga kirish uchun laboratoriya mashgʻulotlari.",
  },
  {
    icon: "languages",
    title: "Xorijiy tillar",
    subjects: "Ingliz tili · Ona tili",
    text: "IELTS va CEFR sertifikatlariga tayyorgarlik, xorijiy OTMlarga yoʻl.",
  },
];

export const teachers = [
  { name: "Karimova Dilnoza", subject: "Matematika", note: "Oliy toifa · 18 yil tajriba" },
  { name: "Rahimov Bekzod", subject: "Fizika", note: "Oliy toifa · 14 yil tajriba" },
  { name: "Yusupova Malika", subject: "Ingliz tili", note: "IELTS 8.5 · 11 yil tajriba" },
  { name: "Toshmatov Jahongir", subject: "Kimyo", note: "1-toifa · 9 yil tajriba" },
];
