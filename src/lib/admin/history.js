// Tarixdagi yozuvni odam tilida tushuntirish: qaysi boʻlim, qaysi yozuv va nima qilingan
import { buildCertificates, buildLeaders, buildOlympiads, buildStaff, hasDefault } from "@/lib/content";
import uz from "@/i18n/uz";
import { contactSections, homeSections } from "./sections";

const single = {
  achievements: ["Yutuqlar raqamlari", "/admin/yutuqlar/raqamlar"],
  "site.gallery": ["Galereya", "/admin/galereya"],
  "site.sportPhotos": ["Sport suratlari", "/admin/yutuqlar/sport"],
  admission: ["Yoʻnalishlar va qabul", "/admin/qabul"],
  quality: ["Taʼlim sifati", "/admin/talim-sifati"],
  online: ["Onlayn taʼlim", "/admin/onlayn-talim"],
};

// Yozuvlar: [boʻlim nomi, sahifasi, maʼlumotdan nomini olish, koddagi asl nusxasi]
const kinds = {
  news: ["Yangilik", (id) => `/admin/yangiliklar/${id}`, (x) => x.texts?.uz?.title, (id) => uz.newsItems[id]?.title],
  olympiad: ["Olimpiada", (id) => `/admin/yutuqlar/olimpiada/${id}`, (x) => x.texts?.uz?.title, (id) => buildOlympiads({}).find((x) => x.slug === id)?.texts.uz.title],
  certificate: ["Sertifikat", (id) => `/admin/yutuqlar/sertifikat/${id}`, (x) => x.name?.uz, (id) => buildCertificates({}).find((x) => x.id === id)?.name.uz],
  leader: ["Rahbar", (id) => `/admin/rahbariyat/${id}`, (x) => x.names?.uz?.join(" "), (id) => buildLeaders({}).find((x) => x.key === id)?.names.uz.join(" ")],
  teacher: ["Oʻqituvchi", (id) => `/admin/kafedralar/${id}`, (x) => x.name, (id) => Object.values(buildStaff({})).flat().find((x) => x.id === id)?.name],
  page: ["Menyu boʻlimi", (id) => `/admin/bolimlar/${id}`, (x) => x.texts?.uz?.title, () => undefined],
  graduate: ["Bitiruvchi", () => "/admin/bitiruvchilar", (x) => x.name, () => undefined],
};

export function describe({ key, data, prev }) {
  const [, kind, id] = key.match(/^([a-z]+)\.(.+)$/) ?? [];
  const did = data.deleted ? "oʻchirdi" : data.reset ? "asl holatiga qaytardi" : prev?.deleted ? "qaytardi" : !prev && !hasDefault(key) ? "qoʻshdi" : "oʻzgartirdi";
  if (kind === "home") {
    const own = Object.hasOwn(homeSections, id);
    return { section: own ? "Bosh sahifa" : "Aloqa va menyu", title: (homeSections[id] ?? contactSections[id])?.title ?? id, href: `/admin/${own ? "bosh-sahifa" : "aloqa"}/${id}`, did };
  }
  if (kinds[kind]) {
    const [section, href, name, original] = kinds[kind];
    return { section, title: name(data) || (prev && name(prev)) || original(id) || "Nomsiz", href: href(id), did };
  }
  const [title, href] = single[key] ?? [key, "/admin"];
  return { title, href, did };
}
