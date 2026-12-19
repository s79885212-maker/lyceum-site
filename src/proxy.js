import { NextResponse } from "next/server";
import { locales, defaultLocale } from "@/i18n/locales";

// Tilni aniqlash: avval tanlangan til (cookie), keyin brauzer tili, boʻlmasa — oʻzbekcha
function getLocale(request) {
  const saved = request.cookies.get("lang")?.value;
  if (locales.includes(saved)) return saved;

  const accept = request.headers.get("accept-language") ?? "";
  for (const part of accept.split(",")) {
    const code = part.split(";")[0].trim().slice(0, 2).toLowerCase();
    if (locales.includes(code)) return code;
  }
  return defaultLocale;
}

// Manzilda til boʻlmasa (masalan "/"), "/uz", "/ru" yoki "/en" ga yoʻnaltiradi
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  request.nextUrl.pathname = `/${getLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // _next, api, admin va fayllarni (favicon.ico, rasm va h.k.) oʻtkazib yuboradi
  matcher: ["/((?!_next|api|admin(?:/|$)|.*\\..*).*)"],
};
