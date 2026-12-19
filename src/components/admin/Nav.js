"use client";

import { usePathname } from "next/navigation";
import { ClipboardCheck, GraduationCap, House, KeyRound, Newspaper, Send, UserRound, UsersRound } from "lucide-react";

const items = [
  ["/admin", "Bosh sahifa", House],
  ["/admin/yangiliklar", "Yangiliklar", Newspaper],
  ["/admin/bitiruvchilar", "Bitiruvchilar", GraduationCap],
  ["/admin/talim-sifati", "Taʼlim sifati", ClipboardCheck],
  ["/admin/onlayn-talim", "Onlayn taʼlim", Send],
  ["/admin/rahbariyat", "Rahbariyat", UserRound],
  ["/admin/kafedralar", "Kafedralar", UsersRound],
  ["/admin/parol", "Parol", KeyRound],
];

// Oddiy <a>: sahifa toʻliq qayta yuklanadi, formada eski maʼlumot qolib ketmaydi
export default function Nav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin panel boʻlimlari">
      <ul className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:px-4 lg:pb-0">
        {items.map(([href, label, Icon]) => {
          const active = href === "/admin" ? path === href : path.startsWith(href);
          return (
            <li key={href} className="shrink-0">
              <a
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-lg px-3.5 font-medium transition focus-visible:outline-2 focus-visible:outline-brand-sky ${active ? "bg-white text-navy-800" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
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
