"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { BookOpen, CalendarCheck, ClipboardCheck, GraduationCap, History, House, Images, KeyRound, LayoutDashboard, Newspaper, Phone, Send, Trophy, UserCog, UserRound, UsersRound } from "lucide-react";

const items = [
  ["/admin", "Boshqaruv", LayoutDashboard],
  ["/admin/bosh-sahifa", "Bosh sahifa", House],
  ["/admin/yangiliklar", "Yangiliklar", Newspaper],
  ["/admin/qabul", "Yoʻnalishlar va qabul", CalendarCheck],
  ["/admin/bitiruvchilar", "Bitiruvchilar", GraduationCap],
  ["/admin/talim-sifati", "Taʼlim sifati", ClipboardCheck],
  ["/admin/onlayn-talim", "Onlayn taʼlim", Send],
  ["/admin/rahbariyat", "Rahbariyat", UserRound],
  ["/admin/kafedralar", "Kafedralar", UsersRound],
  ["/admin/yutuqlar", "Yutuqlar", Trophy],
  ["/admin/galereya", "Galereya", Images],
  ["/admin/aloqa", "Aloqa va menyu", Phone],
  ["/admin/tarix", "Oʻzgarishlar tarixi", History],
  ["/admin/xodimlar", "Xodimlar", UserCog, true], // faqat asosiy administratorga
  ["/admin/qollanma", "Qoʻllanma", BookOpen],
  ["/admin/parol", "Parol", KeyRound],
];

// Oddiy <a>: sahifa toʻliq qayta yuklanadi, formada eski maʼlumot qolib ketmaydi
export default function Nav({ admin }) {
  const path = usePathname();
  const list = useRef(null);
  // Telefonda menyu yonga suriladi: ochiq boʻlim koʻrinib tursin
  useEffect(() => {
    const el = list.current?.querySelector("[aria-current]");
    if (el) list.current.scrollLeft = el.offsetLeft - 16;
  }, [path]);
  return (
    <nav aria-label="Admin panel boʻlimlari">
      <ul ref={list} className="relative flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:px-4 lg:pb-0">
        {items.filter(([, , , adminOnly]) => admin || !adminOnly).map(([href, label, Icon]) => {
          const active = href === "/admin" ? path === href : path.startsWith(href);
          return (
            <li key={href} className="shrink-0">
              <a
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-lg px-3.5 lg:min-h-9 font-medium transition focus-visible:outline-2 focus-visible:outline-brand-sky ${active ? "bg-white text-navy-800" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
              >
                <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} /> {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
