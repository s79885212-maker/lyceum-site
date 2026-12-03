import { siteUrl } from "@/lib/site-url";

// /robots.txt — hamma qidiruv tizimlariga ruxsat + sitemap manzili
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
