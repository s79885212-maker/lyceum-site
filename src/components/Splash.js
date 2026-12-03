"use client";

import { useEffect, useRef } from "react";
import { LogoMark } from "./Logo";

// Saytga kirishda koʻrsatiladigan yuklanish ekrani.
// Logotip atrofidagi halqa sahifa yuklanguncha toʻladi, keyin ekran yoʻqoladi.
// Bir seans davomida faqat bir marta koʻrsatiladi (sahifadan sahifaga oʻtganda takrorlanmaydi).
const MIN_MS = 900; // juda tez yuklansa ham halqa koʻrinib ulgurishi uchun
const MAX_MS = 4000; // sekin internetda ham saytni uzoq toʻsib turmaslik uchun

export default function Splash({ lines }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || document.documentElement.classList.contains("splash-seen")) return;
    const start = performance.now();
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      setTimeout(() => {
        el.dataset.state = "done"; // halqa toʻladi
        setTimeout(() => (el.dataset.state = "hidden"), 450); // ekran yoʻqoladi
        try {
          sessionStorage.setItem("splash", "1");
        } catch {}
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const timer = setTimeout(finish, MAX_MS);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, []);

  return (
    <>
      {/* Avval koʻrilgan boʻlsa, ekran birinchi kadrdayoq yashiriladi (miltillamasligi uchun) */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("splash"))document.documentElement.classList.add("splash-seen")}catch(e){}`,
        }}
      />
      <div ref={ref} id="splash" data-state="loading" aria-hidden="true" className="splash">
        <div className="splash-mark">
          <svg viewBox="0 0 120 120" className="splash-ring">
            <defs>
              <linearGradient id="splash-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2f7cf6" />
                <stop offset="100%" stopColor="#19b886" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="56" className="splash-track" />
            <circle cx="60" cy="60" r="56" className="splash-arc" pathLength="100" />
          </svg>
          <LogoMark className="h-[88px] w-[88px]" />
        </div>
        <p className="splash-name">
          {lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>
    </>
  );
}
