"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// "Yuqoriga" tugmasi: sahifa bir ekrandan koʻproq pastga aylantirilganda paydo boʻladi
export default function BackToTop({ label }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={label}
      title={label}
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      // Telefonda — chapda (oʻngda aloqa tugmalari), kompyuterda — oʻng pastda
      className={`fixed bottom-4 left-3 z-40 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-navy-800/95 text-white shadow-xl shadow-navy-900/30 backdrop-blur transition duration-300 hover:bg-navy-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green sm:left-4 lg:left-auto lg:right-4 lg:bottom-6 ${
        shown ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
