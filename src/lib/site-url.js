// Saytning asosiy manzili (sitemap, robots va meta-teglar uchun).
// Oʻz domeni ulanganda Vercel'da NEXT_PUBLIC_SITE_URL ni qoʻying (masalan https://litsey.uz).
// Boʻlmasa Vercel avtomatik beradigan production domeni olinadi.
const raw =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";

export const siteUrl = raw.replace(/\/+$/, "");
