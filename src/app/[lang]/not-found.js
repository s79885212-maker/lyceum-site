"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";

// 404 — sahifa topilmadi (header va footer layout'dan keladi)
const text = {
  uz: {
    title: "Bunday sahifa yoʻq",
    text: "Manzil notoʻgʻri yozilgan yoki sahifa koʻchirilgan boʻlishi mumkin. Bosh sahifaga qayting yoki menyudan kerakli boʻlimni tanlang.",
    home: "Bosh sahifaga qaytish",
  },
  ru: {
    title: "Такой страницы нет",
    text: "Возможно, адрес набран с ошибкой или страница была перемещена. Вернитесь на главную или выберите нужный раздел в меню.",
    home: "Вернуться на главную",
  },
  en: {
    title: "This page doesn't exist",
    text: "The address may be mistyped or the page may have moved. Go back to the home page or pick a section from the menu.",
    home: "Back to home page",
  },
  zh: {
    title: "该页面不存在",
    text: "网址可能输入有误，或页面已被移动。请返回首页，或从菜单中选择所需栏目。",
    home: "返回首页",
  },
};

export default function NotFound() {
  const pathname = usePathname() ?? "";
  const lang = ["uz", "ru", "en", "zh"].find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)) ?? "uz";
  const t = text[lang];
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-blue/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-1/4 h-[420px] w-[420px] rounded-full bg-brand-green/15 blur-3xl" />
      <div className="relative flex min-h-[70vh] w-full flex-col justify-center px-4 py-20 lg:px-10">
        <p className="brand-text font-display text-[7rem] font-extrabold leading-none tracking-tight sm:text-[10rem] lg:text-[13rem]">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">{t.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{t.text}</p>
        <Link
          href={`/${lang}`}
          className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-navy-900 transition hover:bg-white/90"
        >
          <ArrowLeft className="h-4 w-4" /> {t.home}
        </Link>
      </div>
    </section>
  );
}
