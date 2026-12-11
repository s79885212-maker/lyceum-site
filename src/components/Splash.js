"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { LogoMark } from "./Logo";

// Saytga kirishda koʻrsatiladigan yuklanish ekrani.
// Logotip atrofidagi halqa sahifa yuklanguncha toʻladi, keyin ekran yoʻqoladi.
// Bir seans davomida faqat bir marta koʻrsatiladi (sahifadan sahifaga oʻtganda takrorlanmaydi).
const MIN_MS = 900; // juda tez yuklansa ham halqa koʻrinib ulgurishi uchun
const MAX_MS = 4000; // sekin internetda ham saytni uzoq toʻsib turmaslik uchun

function seenBefore() {
  try {
    return sessionStorage.getItem("splash") === "1";
  } catch {
    return false;
  }
}

const noop = () => () => {};

export default function Splash({ lines }) {
  // Shu seansda koʻrilganmi? Serverda — yoʻq; brauzerda — sessionStorage'dan.
  // (404 kabi faqat brauzerda chiziladigan sahifalarda ham darhol yashirinadi)
  const seen = useSyncExternalStore(noop, seenBefore, () => false);
  const [progress, setProgress] = useState("loading"); // loading -> done -> hidden
  const state = seen ? "hidden" : progress;

  useEffect(() => {
    if (seenBefore()) return;
    const start = performance.now();
    const timers = [];
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      timers.push(
        setTimeout(() => {
          setProgress("done"); // halqa toʻladi
          timers.push(
            setTimeout(() => {
              setProgress("hidden"); // ekran yoʻqoladi
              try {
                sessionStorage.setItem("splash", "1");
              } catch {}
            }, 450)
          );
        }, wait)
      );
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    timers.push(setTimeout(finish, MAX_MS));
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("load", finish);
    };
  }, []);

  return (
    <div id="splash" data-state={state} aria-hidden="true" className="splash">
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
  );
}
