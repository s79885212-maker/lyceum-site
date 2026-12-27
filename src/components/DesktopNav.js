"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const GAP = 4; // gap-1

// Ochiladigan roʻyxat (ustiga borilganda yoki klaviatura bilan tanlanganda)
function Dropdown({ right, children }) {
  return (
    <div className={`invisible absolute ${right ? "right-0" : "left-0"} top-full z-50 pt-3 opacity-0 transition group-focus-within/item:visible group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:opacity-100`}>
      <ul className="w-72 rounded-2xl border border-white/10 bg-navy-700 p-2 shadow-2xl shadow-black/40">{children}</ul>
    </div>
  );
}

// Kompyuterdagi asosiy menyu. Xodimlar qoʻshgan boʻlimlar bir qatorga sigʻmasa, oxirgilari “Yana” ichiga oʻtadi
export default function DesktopNav({ nav, lang, t }) {
  const pathname = usePathname();
  const items = nav.filter((n) => !n.hidden);
  const extended = items.some((n) => n.own);
  const list = useRef(null);
  const ruler = useRef(null);
  const [fit, setFit] = useState(null); // nechta boʻlim sigʻadi; null — hali oʻlchanmagan

  useIsoLayoutEffect(() => {
    if (!extended) return;
    const measure = () => {
      const style = getComputedStyle(list.current);
      const room = list.current.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      if (room <= 0) return; // telefonda bu menyu yashirin
      const widths = [...ruler.current.children].map((el) => el.getBoundingClientRect().width);
      const more = widths.pop();
      let used = widths.reduce((sum, w) => sum + w + GAP, -GAP);
      let n = widths.length;
      if (used > room) {
        used += more + GAP;
        while (n > 1 && used > room) used -= widths[--n] + GAP;
      }
      setFit(n);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(list.current);
    observer.observe(ruler.current);
    measure();
    return () => observer.disconnect();
  }, [extended, nav]);

  const cls = `flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 font-semibold xl:px-3 transition hover:bg-white/8 ${lang === "zh" ? "text-base tracking-wide" : "text-sm xl:text-base"} hover:text-white`;
  const isActive = (item) => (item.key === "home" ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`));
  const sub = "block rounded-xl px-3.5 py-2.5 text-sm leading-snug transition hover:bg-white/8 hover:text-white";
  const shown = extended && fit !== null ? items.slice(0, fit) : items;
  const rest = items.slice(shown.length);
  const arrow = <ChevronDown className="h-3.5 w-3.5 opacity-90 transition group-hover/item:rotate-180" />;

  return (
    <nav className={`hidden border-t border-white/15 lg:block${extended && fit === null ? " overflow-x-clip" : ""}`} aria-label={t.ui.mainMenu}>
      <ul ref={list} className={`flex w-full items-center justify-between gap-1 px-6 py-0.5 xl:mx-auto min-[1400px]:w-[90%] min-[1700px]:w-[75%] xl:px-7`}>
        {shown.map((item, i) => (
          <li key={item.key} className="group/item relative">
            <Link href={item.href} className={`${cls} ${isActive(item) ? "text-white" : "text-white/95"}`}>
              {item.label}
              {item.submenu.length > 0 && arrow}
            </Link>
            {item.submenu.length > 0 && (
              <Dropdown right={i > 5}>
                {item.submenu.map((ch) => (
                  <li key={ch.key}>
                    <Link href={ch.href} className={`${sub} font-medium text-white/90`}>{ch.label}</Link>
                  </li>
                ))}
              </Dropdown>
            )}
          </li>
        ))}
        {rest.length > 0 && (
          <li className="group/item relative">
            <button type="button" className={`${cls} text-white/95`}>{t.ui.more}{arrow}</button>
            <Dropdown right>
              {rest.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className={`${sub} font-semibold text-white`}>{item.label}</Link>
                  {item.submenu.length > 0 && (
                    <ul className="mb-1 ml-3.5 border-l border-white/15 pl-1">
                      {item.submenu.map((ch) => (
                        <li key={ch.key}>
                          <Link href={ch.href} className={`${sub} font-medium text-white/80`}>{ch.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </Dropdown>
          </li>
        )}
      </ul>
      {/* Koʻrinmas nusxa: har bir nomning kengligini oʻlchash uchun, oxirgisi — “Yana” */}
      {extended && (
        <div aria-hidden="true" className="invisible h-0 overflow-hidden">
          <div ref={ruler} className="flex w-max">
            {[...items, { key: "more", label: t.ui.more, submenu: [1] }].map((item) => (
              <span key={item.key} className={cls}>{item.label}{item.submenu.length > 0 && <ChevronDown className="h-3.5 w-3.5" />}</span>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
