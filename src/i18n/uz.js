// Oʻzbekcha matnlar (manba: litseyning 2026-yilgi bukleti)
const uz = {
  meta: {
    title: "Samarqand iqtisodiyot va servis instituti akademik litseyi",
    description:
      "Samarqand iqtisodiyot va servis instituti akademik litseyining rasmiy veb-sayti. 2026–2027 oʻquv yiliga qabul: 10-iyundan 10-iyulgacha.",
  },
  site: {
    name: "Samarqand iqtisodiyot va servis instituti akademik litseyi",
    fullName: "Samarqand iqtisodiyot va servis instituti akademik litseyi",
    address: "140100, Samarqand sh., Amir Temur koʻchasi, 70-uy",
    logoLines: ["Samarqand iqtisodiyot va servis", "instituti akademik litseyi"],
    heroLines: ["Samarqand iqtisodiyot", "va servis instituti", "akademik litseyi"],
  },
  ui: {
    openMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
    toTop: "Yuqoriga",
    mainMenu: "Asosiy menyu",
    contacts: "Aloqa",
    language: "Til",
    phone: "Telefon",
    fax: "Faks",
    email: "E-mail",
    address: "Manzil",
  },
  menu: {
    home: "Bosh sahifa",
    about: "Litsey haqida",
    leadership: "Rahbariyat",
    education: "Taʼlim jarayoni",
    news: "Yangiliklar",
    achievements: "Yutuqlar",
    departments: "Kafedralar",
    online: "Onlayn taʼlim",
    gallery: "Galereya",
    contacts: "Aloqa",
    director: "Direktor",
    deputyStudy: "Oʻquv ishlari boʻyicha direktor oʻrinbosari",
    deputyYouth: "Yoshlar bilan ishlash boʻyicha direktor oʻrinbosari",
    qualitySpecialist: "Taʼlim sifati nazorati boʻlimi bosh mutaxassisi",
    directions: "Taʼlim yoʻnalishlari",
    admission: "Qabul",
    graduates: "Bitiruvchilar",
    quality: "Taʼlim sifati",
    olympiads: "Fan olimpiadalari",
    sport: "Sport musobaqalari",
    certificates: "Xalqaro sertifikatlar",
    contests: "Koʻrik-tanlovlar",
    exact: "Aniq va tabiiy fanlar kafedrasi",
    languages: "Xorijiy tillar kafedrasi",
    humanities: "Tillar va ijtimoiy-gumanitar fanlar kafedrasi",
  },
  hero: {
    kicker: "2005-yildan buyon",
    text: "Iqtidorli yoshlarni oliy taʼlimga puxta tayyorlaydigan, natijaga yoʻnaltirilgan taʼlim maskani. Oʻqish muddati — 2 yil.",
    directions: "Yoʻnalishlar",
    allResults: "Barcha natijalarimiz bilan tanishing",
    results: "Natijalar",
  },
  results: ["OTMga kirish", "Xalqaro oltin medal", "Stipendiya sohibi", "Respublika medali", "Yotoqxona oʻrni"],
  stats: ["Oʻquvchi oʻrni", "Oʻqituvchi", "Taʼlim yoʻnalishi", "OTMga kirish (oʻrtacha)"],
  announcementsTitle: "Eʼlonlar",
  about: {
    kicker: "Litsey haqida",
    title: "Bilimdan — natijaga.",
    text: "OʻMKHT Markazining 2005-yil 3-avgustdagi 175-sonli buyrugʻi bilan tashkil etilgan. Asosiy maqsadimiz — iqtidorli, qiziquvchan yoshlarni tanlab olish, ularga oliy taʼlimda oʻqishni davom ettirish uchun mustahkam ilmiy-nazariy tayyorgarlik berish hamda jismoniy, maʼnaviy va estetik rivojlanishi uchun keng imkoniyatlar yaratish.",
    link: "Yoʻnalishlar bilan tanishish",
    photo: "Litsey binosi",
    points: [
      {
        title: "Yotoqxona va oshxona",
        text: "240 oʻrinli turar joy (2, 3 va 4 kishilik xonalar) va 200 oʻrinli oshxona. Viloyat va tumanlardan kelganlar imtiyozli ovqatlanish bilan taʼminlanadi.",
      },
      {
        title: "Axborot-resurs markazi",
        text: "17 434 nusxa kitob, 600 dan ortiq elektron darslik, 50 oʻrinli oʻquv zali. 2018-yilda viloyat va respublika tanlovi gʻolibi.",
      },
      {
        title: "Sport",
        text: "Sport zali, trenajyor zali va 8 ta toʻgarak — ularda 312 nafar oʻquvchi shugʻullanadi.",
      },
    ],
  },
  // Qabul muddati, jami oʻrin va shu kabi gaplar: src/lib/admission.js
  directions: {
    kicker: "Taʼlim",
    title: "Yoʻnalishlar",
    places: "oʻrin",
    ruGroup: "shundan rus guruhi",
    items: [
      { title: "Aniq fanlar (iqtisod)", subjects: "Matematika · Xorijiy til" },
      { title: "Aniq fanlar (texnik)", subjects: "Matematika · Fizika" },
      { title: "Xorijiy filologiya", subjects: "Xorijiy til · Ona tili" },
      { title: "Ijtimoiy-gumanitar fanlar", subjects: "Tarix · Xorijiy til" },
    ],
  },
  life: {
    kicker: "Hayotimizdan",
    title: "Litsey hayoti",
    items: [
      {
        tag: "Iqtidorli oʻquvchilar",
        title: "125 nafar oʻquvchi “Akademik litseyimiz iftixori” va “Rektor stipendiyasi” bilan taqdirlandi",
        text: "2022-yilda 45, 2023-yilda 40, 2024-yilda 40 nafar oʻquvchi. 2024-yil yakunlari boʻyicha institut oʻqituvchi va oʻquvchilarni ragʻbatlantirishga 1 mlrd 50 mln soʻm ajratdi.",
      },
      {
        tag: "Sport",
        title: "Oxirgi 3 yilda — 3 ta xalqaro oltin va 10 ta respublika medali",
        text: "Respublika miqyosida 2 ta oltin, 5 ta kumush, 3 ta bronza. “Barkamol avlod-2024” musobaqalarida 1 ta oltin va 2 ta kumush medal.",
      },
      {
        tag: "Turizm",
        title: "Eng faol oʻquvchilar uchun har chorakda respublika boʻylab sayohat",
        text: "Fan olimpiadalari gʻoliblari, sport chempionlari va jamoat ishlarida faol oʻquvchilar uchun ichki turizm tashkil etiladi.",
      },
      {
        tag: "CEFR",
        title: "CEFR imtihonlarini bepul topshirish imkoniyati",
        text: "Oʻquvchilarimiz xalqaro til sertifikatlarini litseyda bepul topshira oladi.",
      },
    ],
  },
  staff: {
    kicker: "Jamoa",
    title: "Ilmiy salohiyat",
    text: "Litseyda 63 nafar oʻqituvchi faoliyat yuritadi, ularning barchasi oliy maʼlumotli.",
    items: [
      { label: "Oʻqituvchi", note: "shundan 31 nafari ayollar" },
      { label: "Oliy maʼlumotli", note: "jamoaning 100 foizi" },
      { label: "Fan nomzodi, dotsent", note: "ilmiy darajali ustozlar" },
      { label: "Bosh oʻqituvchi", note: "" },
      { label: "Yetakchi oʻqituvchi", note: "" },
      { label: "OʻMKHT aʼlochisi", note: "" },
      { label: "Xalq taʼlimi aʼlochisi", note: "" },
    ],
  },
  contact: {
    kicker: "Aloqa",
    title: "Bizning manzilimiz",
    route: "Yoʻnalish olish",
    mapTitle: "Litsey xaritada",
  },
  pages: {
    soon: "Maʼlumot tez orada qoʻshiladi",
    more: "Batafsil",
    about: { lead: "2005-yildan buyon iqtidorli yoshlarni oliy taʼlimga tayyorlaymiz." },
    leadership: {
      lead: "Litsey rahbariyati va taʼlim sifati nazorati boʻlimi.",
      phone: "Telefon",
      reception: "Qabul kunlari",
      days: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma"],
      // Tartib: direktor, oʻquv ishlari, yoshlar bilan ishlash, taʼlim sifati
      names: [
        ["Barotov Adizjon", "Sadiyevich"],
        ["Rasulova Lutfiya", "Abduraxmanovna"],
        ["Tuxtamishov Alisher", "Jonizokovich"],
        ["Xushvaktov Alimardon", "Abduraimovich"],
      ],
    },
    education: {
      lead: "Taʼlim yoʻnalishlari, qabul tartibi, bitiruvchilar va taʼlim sifati.",
      admission: {
        table: ["Yoʻnalish", "Jami", "Oʻzbek", "Rus", "Yoʻnalish fanlari"],
        total: "Jami",
        perks: [
          "Viloyat va tumanlardan kelganlar yotoqxona va imtiyozli ovqatlanish bilan taʼminlanadi",
          "CEFR imtihonlarini bepul topshirish imkoniyati mavjud",
        ],
        ask: "Qabul boʻyicha savollar uchun",
      },
      graduates: {
        lead: "Bitiruvchilarimizning oʻrtacha 92 foizi oliy taʼlim muassasalariga oʻqishga kiradi.",
        admitted: "{year}-yilda oʻqishga kirganlar",
        stat: "OTMga kirish (oʻrtacha)",
      },
      quality: {
        lead: "Taʼlim sifatini nazorat qilish va oshirish tizimi.",
        items: ["Ichki baholash", "Monitoring", "Takomillashtirish", "Akkreditatsiya"],
      },
    },
    news: { lead: "Litsey hayotidagi voqealar va yutuqlar.", latest: "Soʻnggi yangiliklar", back: "Barcha yangiliklar", photos: "Fotosuratlar", read: "Batafsil" },
    achievements: {
      lead: "Oʻquvchilarimizning fan olimpiadalari, xalqaro sertifikatlar va sport musobaqalaridagi natijalari.",
      olympiads: "Fan olimpiadalari Respublika bosqichi gʻoliblari va eng yuqori oʻzlashtirish koʻrsatkichiga erishgan oʻquvchilar “Akademik litseyimiz iftixori” va “Rektor stipendiyasi” bilan taqdirlanadi.",
      years: [["2022", "45 nafar"], ["2023", "40 nafar"], ["2024", "40 nafar"]],
      sport: "Oxirgi 3 yil davomida:",
      sportNews: "Sport yangiliklari",
      sportPhotos: "Musobaqalardan suratlar",
      sportCats: { football: "Futbol", volleyball: "Voleybol", tennis: "Stol tennisi", chess: "Shaxmat va shashka", combat: "Yakkakurash", archery: "Kamondan otish", basketball: "Basketbol", athletics: "Yengil atletika", swimming: "Suzish", other: "Boshqa" },
      medals: [
        ["3", "Xalqaro miqyosda oltin medal"],
        ["2 · 5 · 3", "Respublika miqyosida oltin, kumush va bronza medal"],
        ["1 · 2", "“Barkamol avlod-2024”: oltin va kumush medal"],
      ],
      certificates: {
        lead: "Oʻquvchilarimiz IELTS, SAT va milliy sertifikat imtihonlarida yuqori natijalarni qoʻlga kiritmoqda.",
        student: "Litsey oʻquvchisi",
        points: "ball",
        exams: { math: "Matematika" },
        names: ["Ilxomjonov Asadbek Djonibekovich", "Mamadiyorov Davlatbek Umirilloyevich", "Majidov Azizbek Roziqovich"],
      },
      back: "Barcha yutuqlar",
      winners: "Olimpiada gʻoliblari",
      places: ["1-oʻrin", "2-oʻrin", "3-oʻrin", "4-oʻrin"],
      points: "ball",
      contests: "Axborot-resurs markazimiz 2018-yilda viloyat va respublika koʻrik-tanlovida gʻolib boʻlgan.",
    },
    departments: {
      lead: "Litseyda 3 ta kafedra faoliyat yuritadi.",
      text: "Kafedra mudiri, oʻqituvchilar va fanlar haqida maʼlumot tez orada qoʻshiladi.",
    },
    online: {
      lead: "Har bir fan boʻyicha video darslar va materiallar Telegram kanallarida. Fanni tanlang.",
      soon: "Tez orada",
      open: "Telegramda ochish",
    },
    gallery: {
      lead: "Litsey binosi, oʻquv xonalari va yotoqxona suratlarda.",
      all: "Hammasi",
      close: "Yopish",
      prev: "Oldingi",
      next: "Keyingi",
      cats: { building: "Bino", hall: "Majlislar zali", classes: "Oʻquv xonalari", computers: "Kompyuter xonalari", library: "Axborot-resurs markazi", dorm: "Yotoqxona", canteen: "Oshxona", gym: "Sport zali", other: "Boshqa" },
    },
    contacts: { lead: "Savollaringiz boʻlsa, biz bilan bogʻlaning." },
  },
  // Yangiliklar (slug boʻyicha; rasmlar va sana — src/data/site.js)
  newsItems: {
    "olimpiada-matematika": {
      winners: ["Majidov Azizbek Roziqovich", "Saydullayev Sardor Komil oʻgʻli"],
      subject: "Matematika",
      stage: "Asosiy olimpiada, hududiy bosqich",
      tag: "Olimpiada",
      title: "Oʻquvchilarimiz matematika olimpiadasining hududiy bosqichida faxrli oʻrinlarni egalladi",
      text: [
        "Samarqand iqtisodiyot va servis instituti akademik litseyi oʻquvchilari matematika fanidan asosiy olimpiadaning uchinchi (hududiy) bosqichida yuqori bilim va salohiyatlarini namoyon etib, faxrli oʻrinlarni egalladilar:",
        "2-oʻrin — Majidov Azizbek Roziqovich, 2-bosqich oʻquvchisi (50,1 ball); 4-oʻrin — Saydullayev Sardor Komil oʻgʻli, 2-bosqich oʻquvchisi (35,5 ball).",
        "Oʻquvchilarimizning mazkur natijalari xalqaro olimpiadalarda ishtirok etuvchi terma jamoaga nomzodlarni saralash bosqichida qatnashish imkoniyatini berishi bilan ahamiyatlidir.",
        "Oʻquvchilarimizga kelgusi bosqichlarda ham omad yor boʻlishini tilab qolamiz!",
      ],
    },
    "olimpiada-davlat-tili-2": {
      winners: ["Xayitova Aminabegim Lochinbekovna"],
      subject: "Davlat tili",
      stage: "Asosiy olimpiada, hududiy bosqich",
      tag: "Olimpiada",
      title: "Xayitova Aminabegim davlat tili olimpiadasining hududiy bosqichida 2-oʻrinni egalladi",
      text: [
        "Samarqand iqtisodiyot va servis instituti akademik litseyi 1-bosqich oʻquvchisi Xayitova Aminabegim Lochinbekovna davlat tili fanidan asosiy olimpiadaning uchinchi (hududiy) bosqichida yuqori bilim va salohiyatini namoyon etib, faxrli 2-oʻrinni egalladi.",
        "Oʻquvchimiz 58,7 ball toʻpladi. Ustozi — Umarova Adiba Akramovna.",
        "Oʻquvchilarimizga kelgusi bosqichlarda ham omad yor boʻlishini tilab qolamiz!",
      ],
    },
    "olimpiada-davlat-tili": {
      winners: ["Baxromova Moxida Nizomiddin qizi"],
      subject: "Davlat tili",
      stage: "Asosiy olimpiada, hududiy bosqich",
      tag: "Olimpiada",
      title: "Baxromova Moxida davlat tili olimpiadasining hududiy bosqichida 1-oʻrinni egalladi",
      text: [
        "Samarqand iqtisodiyot va servis instituti akademik litseyi 2-bosqich oʻquvchisi Baxromova Moxida Nizomiddin qizi davlat tili fanidan asosiy olimpiadaning uchinchi (hududiy) bosqichida yuqori bilim va salohiyatini namoyon etib, faxrli 1-oʻrinni egalladi.",
        "Oʻquvchimiz 74,2 ball toʻpladi. Ustozi — Tirkasheva Maftuna Uktamovna.",
        "Oʻquvchilarimizga kelgusi bosqichlarda ham omad yor boʻlishini tilab qolamiz!",
      ],
    },
    "bilimlar-kuni": {
      tag: "Tadbir",
      title: "Litseyda Bilimlar kuni tantanali nishonlandi",
      text: [
        "Samarqand iqtisodiyot va servis instituti akademik litseyida yangi 2026/2027-oʻquv yilining boshlanishi munosabati bilan “Yagona Vatan, yagona xalq boʻlib, yangi hayot va yangi kelajak yaratamiz!” shiori ostida Bilimlar kuniga bagʻishlangan tantanali tadbir oʻtkazildi.",
        "Tadbirda litsey rahbariyati, professor-oʻqituvchilar, oʻquvchilar hamda ularning ota-onalari ishtirok etdi. Yangi oʻquv yilining maqsad va vazifalari, yoshlarning sifatli taʼlim olishi, bilim va koʻnikmalarini rivojlantirishi hamda Vatan ravnaqiga munosib hissa qoʻshishi haqida fikrlar bildirildi.",
        "Bayram davomida oʻquvchilar Vatanga muhabbat, tinchlik va birlikni tarannum etuvchi sheʼrlar, kuy-qoʻshiqlar va badiiy chiqishlarni namoyish etdi. Yangi oʻquv yili barcha oʻquvchi va ustozlar uchun yangi bilimlar, ulkan marralar va yorqin kelajak sari dadil qadamlar yili boʻlishiga tilaklar bildirildi.",
      ],
    },
    "milliy-liboslar": {
      tag: "Maʼnaviyat",
      title: "“Milliy liboslar — bizning faxrimiz” chellenji oʻtkazildi",
      text: [
        "Samarqand iqtisodiyot va servis instituti akademik litseyida yoshlar oʻrtasida milliy qadriyatlarimizga boʻlgan eʼtiborni yanada kuchaytirish maqsadida “Milliy liboslar — bizning faxrimiz” nomli chellenj oʻtkazildi.",
      ],
    },
    "ustozlar-kuni": {
      tag: "Bayram",
      title: "1-oktabr — Oʻqituvchi va murabbiylar kuni nishonlandi",
      text: [
        "Joriy yilning 30-sentabr kuni Samarqand iqtisodiyot va servis instituti akademik litseyida ustoz va murabbiylarga bagʻishlangan bayram tadbiri koʻtarinki kayfiyatda tashkil etildi.",
        "Tadbirda ustozlarning yosh avlodni bilimli, maʼnaviy yetuk va vatanparvar insonlar etib tarbiyalashdagi beqiyos mehnati alohida eʼtirof etildi. Ustozlarga samimiy tilaklar, ezgu soʻzlar va bayram tabriklari bildirildi.",
        "Bayram dasturidagi kuy-qoʻshiqlar, sheʼrlar, sahna koʻrinishlari va oʻquvchilarning ijodiy chiqishlari tadbirga oʻzgacha fayz bagʻishladi. Yakunda barcha ustoz va murabbiylarga mustahkam sogʻliq, oilaviy xotirjamlik va kasbiy faoliyatlarida ulkan muvaffaqiyatlar tilandi.",
        "Ustozga hurmat — kelajakka hurmat!",
      ],
    },
    "mualliflik-huquqi": {
      tag: "Ochiq dars",
      title: "“Sening gʻoyang, sening ijoding, sening huquqing” ochiq darsi",
      text: [
        "Samarqand iqtisodiyot va servis instituti akademik litseyining 109-guruhida 6-oktabr kuni “Mualliflik huquqini himoya qilish oyligi” doirasida “Sening gʻoyang, sening ijoding, sening huquqing” mavzusida ochiq dars tashkil etildi.",
        "Darsda oʻquvchilar mualliflik huquqi va intellektual mulk tushunchalari, internet va ijtimoiy tarmoqlarda mualliflik huquqiga rioya etish masalalari bilan tanishdi, kundalik hayotdan misollar keltirildi.",
        "Mavzu yuzasidan qiziqarli savol-javoblar va muhokamalar oʻtkazilib, oʻquvchilarning huquqiy bilimlari mustahkamlandi. Bunday darslarni koʻproq tashkil etishga kelishib olindi.",
      ],
    },
    "tabiiy-ofatlar": {
      tag: "Xavfsizlik",
      title: "Tabiiy ofatlar xavfini kamaytirish boʻyicha davra suhbati",
      text: [
        "13-oktabr — Xalqaro tabiiy ofatlar xavfini kamaytirish kuni munosabati bilan Samarqand iqtisodiyot va servis instituti akademik litseyida davra suhbati tashkil etildi.",
        "Tadbirda Samarqand viloyati Favqulodda vaziyatlar boshqarmasining hayot faoliyati xavfsizligi mutaxassisi Turdiqulov Anvar Abdujamilovich oʻquvchilarga zilzila, sel va togʻ koʻchkilari vaqtida xavfsizlik qoidalari, aholini evakuatsiya qilish tartibi hamda favqulodda vaziyatlarda toʻgʻri harakatlanish haqida maʼlumot berdi.",
        "Davra suhbati oʻquvchilarning hayot faoliyati xavfsizligi boʻyicha bilimlarini oshirish va favqulodda vaziyatlarda toʻgʻri qaror qabul qilish koʻnikmalarini shakllantirishga xizmat qildi.",
      ],
    },
    "sichuan-korgazmasi": {
      tag: "Xalqaro aloqalar",
      title: "Oʻquvchilarimiz “Sichuan provinsiyasi taʼlim koʻrgazmasi”da ishtirok etdi",
      text: [
        "27–30-oktabr kunlari Xitoy Xalq Respublikasi Sichuan provinsiyasi vakillarining Oʻzbekistonga tashrifi doirasida 30-oktabr kuni Samarqand davlat chet tillari institutida “Sichuan provinsiyasi taʼlim koʻrgazmasi” taqdimoti boʻlib oʻtdi.",
        "Taqdimotda Samarqand iqtisodiyot va servis instituti akademik litseyi oʻquvchilari ham ishtirok etdi.",
      ],
    },
    "xavfsiz-yurt": {
      tag: "Profilaktika",
      title: "“Xavfsiz va sogʻlom yurt” oyligi doirasida profilaktik tadbir",
      text: [
        "1–30-noyabr kunlari respublikamiz boʻylab oʻtkazilayotgan “Xavfsiz va sogʻlom yurt” profilaktik oyligi doirasida Samarqand iqtisodiyot va servis instituti akademik litseyida oʻquvchi-yoshlar ishtirokida profilaktik tadbir tashkil etildi.",
        "Tadbirga Samarqand shahar Yoʻl harakati xavfsizligi boʻlimi boshligʻi podpolkovnik Z.T. Axmedov, matbuot kotibi katta serjant X. Safarov hamda akademik litsey psixolog inspektorlari podpolkovnik B. Xayitov va katta leytenant I. Abdullayev tashrif buyurdi.",
      ],
    },
    "davlat-bayrogi": {
      tag: "Kelajak soati",
      title: "Davlat bayrogʻimiz tarixi haqida “Kelajak soati”",
      text: [
        "Samarqand iqtisodiyot va servis instituti akademik litseyida “Kelajak soati” doirasida 18-noyabr — Oʻzbekiston Respublikasi Davlat bayrogʻi qabul qilingan kun munosabati bilan tadbir oʻtkazildi.",
        "Tarix fani oʻqituvchisi Muslimov Sherzod Akbarovich oʻquvchilarga bayrogʻimiz tarixi, qabul qilinishi va u haqidagi umumiy maʼlumotlarni yetkazdi.",
      ],
    },
    "nabiramga-maktub": {
      tag: "Maʼnaviyat",
      title: "“Nabiramga maktub” mavzusida maʼnaviy-maʼrifiy tadbir",
      text: [
        "2026-yil 26-noyabr kuni Samarqand iqtisodiyot va servis instituti akademik litseyida oʻquvchilar ishtirokida “Nabiramga maktub” mavzusida maʼnaviy-maʼrifiy tadbir tashkil etildi.",
        "Tadbirda Oʻzbekiston Respublikasi Prezidenti Shavkat Mirziyoyevning nabirasi Shavkatbekka yoʻllagan maktubining mazmun-mohiyati oʻquvchilarga tushuntirildi.",
      ],
    },
    "tibbiy-korik": {
      tag: "Salomatlik",
      title: "Litseyda tibbiy koʻrik oʻtkazildi",
      text: [
        "Samarqand iqtisodiyot va servis instituti akademik litseyida oʻquvchi-yoshlarning salomatligini muhofaza qilish, kasalliklarning oldini olish hamda sogʻlom turmush tarzini shakllantirish maqsadida tibbiy koʻrik tashkil etildi.",
        "Tibbiy koʻrik davomida oʻquvchilarning umumiy salomatligi mutaxassis shifokorlar tomonidan tekshirildi, zarur tibbiy tavsiyalar va maslahatlar berildi. Shuningdek, sogʻlom ovqatlanish, shaxsiy gigiyena qoidalariga rioya qilish hamda kasalliklarning profilaktikasi yuzasidan tushuntirish ishlari olib borildi.",
        "Bunday tadbirlar yosh avlod salomatligini mustahkamlash, sogʻlom va barkamol avlodni tarbiyalash hamda oʻquvchilarda sogʻlom turmush tarziga oid koʻnikmalarni shakllantirishda muhim ahamiyat kasb etadi.",
      ],
    },
  },
  footer: {
    sections: "Boʻlimlar",
    useful: "Foydali havolalar",
    contacts: "Aloqa",
    rights: "Barcha huquqlar himoyalangan.",
    city: "Samarqand",
    usefulLinks: [
      "Samarqand iqtisodiyot va servis instituti",
      "Oliy taʼlim, fan va innovatsiyalar vazirligi",
      "Bilim va malakalarni baholash agentligi",
      "Yagona interaktiv davlat xizmatlari portali",
    ],
  },
};

export default uz;
