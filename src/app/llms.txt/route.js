import { getContent, locales } from "@/i18n";
import { describeSchool } from "@/lib/about-site";
import { siteUrl } from "@/lib/site-url";

// /llms.txt — sunʼiy intellekt yordamchilari uchun litsey haqida qisqacha, 4 tilda (llmstxt.org)
export async function GET() {
  const all = await Promise.all(locales.map((l) => getContent(l)));
  const en = all.find((c) => c.lang === "en").t;
  const text = [`# ${all[0].t.site.fullName}`, `> ${en.meta.description} ${en.about.text}`, `Sitemap: ${siteUrl}/sitemap.xml`, ...all.map(describeSchool)].join("\n\n");
  return new Response(`${text}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
