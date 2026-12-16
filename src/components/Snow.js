"use client";

import { useEffect, useRef } from "react";

// Qishki effekt: sahifa ustida jonli qor yogʻadi.
// - har xil naqshli qor parchalari (16 xil), 3 qatlam: uzoqdagi mayda, oʻrtadagi va yaqindagi yirik; har biri sekin aylanadi
// - shamol vaqt-vaqti bilan kuchayib-susayadi, har bir parcha oʻzicha chayqaladi
// - sichqoncha yaqinlashsa parchalar chetga suriladi, sahifa aylantirilganda qor ham siljiydi
// Faqat qishda (1-dekabr — 28/29-fevral) koʻrinadi, bosishlarga xalaqit bermaydi,
// "kamroq harakat" sozlamasi yoqilgan boʻlsa va yashirin varaqda ishlamaydi.
const isWinter = (d = new Date()) => [11, 0, 1].includes(d.getMonth());

// Qatlamlar: ulush, oʻlcham (radius, px), tezlik, shaffoflik, sahifa bilan siljish
const LAYERS = [
  { share: 0.5, r: [3, 5.5], speed: [0.3, 0.55], alpha: [0.5, 0.75], parallax: 0.05 },
  { share: 0.35, r: [6, 10], speed: [0.55, 1], alpha: [0.7, 0.92], parallax: 0.12 },
  { share: 0.15, r: [11, 17], speed: [1, 1.6], alpha: [0.75, 0.95], parallax: 0.25 },
];

const rand = ([a, b]) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Bitta qor parchasi naqshi: 6 ta bir xil shox, har birida tasodifiy shoxchalar va uchlari.
// Har safar har xil chiqadi — shuning uchun parchalar bir-biriga oʻxshamaydi.
function makeCrystal() {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const R = 52; // shox uzunligi
  const lw = rand([3, 5.5]);
  const nBranches = pick([1, 2, 2, 3, 3, 4]);
  const branches = Array.from({ length: nBranches }, (_, i) => ({
    at: 0.3 + ((i + 0.5) / nBranches) * 0.6 + rand([-0.05, 0.05]),
    len: rand([0.22, 0.42]) * (1 - i * 0.12),
    angle: (rand([40, 62]) * Math.PI) / 180,
    tip: Math.random() < 0.25,
  }));
  const tip = pick(["none", "dot", "diamond", "ring", "fork", "none"]);
  const center = pick(["none", "hex", "dot", "hexFill", "none"]);

  g.translate(size / 2, size / 2);
  g.lineCap = "round";
  g.lineJoin = "round";

  const hex = (r) => {
    g.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3 + Math.PI / 6;
      g[k ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath();
  };

  // Avval koʻk kontur (oq fonda koʻrinishi uchun), ustidan oq naqsh
  const paint = (color, pw) => {
    g.strokeStyle = g.fillStyle = color;
    g.lineWidth = pw;

    for (let k = 0; k < 6; k++) {
      g.save();
      g.rotate((k * Math.PI) / 3);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -R);
      for (const b of branches) {
        const y = -R * b.at;
        const l = R * b.len;
        for (const side of [-1, 1]) {
          const x2 = Math.sin(b.angle) * l * side;
          const y2 = y - Math.cos(b.angle) * l;
          g.moveTo(0, y);
          g.lineTo(x2, y2);
        }
      }
      g.stroke();
      for (const b of branches) {
        if (!b.tip) continue;
        const y = -R * b.at;
        const l = R * b.len;
        for (const side of [-1, 1]) {
          g.beginPath();
          g.arc(Math.sin(b.angle) * l * side, y - Math.cos(b.angle) * l, pw * 0.8, 0, Math.PI * 2);
          g.fill();
        }
      }
      if (tip === "dot") {
        g.beginPath();
        g.arc(0, -R, pw * 1.3, 0, Math.PI * 2);
        g.fill();
      } else if (tip === "diamond") {
        g.lineWidth = pw - lw;
        g.beginPath();
        g.moveTo(0, -R - 7);
        g.lineTo(5, -R + 1);
        g.lineTo(0, -R + 8);
        g.lineTo(-5, -R + 1);
        g.closePath();
        g.fill();
        if (pw > lw) g.stroke();
        g.lineWidth = pw;
      } else if (tip === "ring") {
        g.beginPath();
        g.arc(0, -R - 3, 5, 0, Math.PI * 2);
        g.lineWidth = pw * 0.7;
        g.stroke();
        g.lineWidth = pw;
      } else if (tip === "fork") {
        g.beginPath();
        g.moveTo(0, -R + 6);
        g.lineTo(-6, -R - 4);
        g.moveTo(0, -R + 6);
        g.lineTo(6, -R - 4);
        g.stroke();
      }
      g.restore();
    }
    if (center === "hex") {
      hex(R * 0.24);
      g.stroke();
    } else if (center === "hexFill") {
      hex(R * 0.18);
      g.fill();
      if (pw > lw) {
        g.lineWidth = pw - lw;
        g.stroke();
        g.lineWidth = pw;
      }
    } else if (center === "dot") {
      g.beginPath();
      g.arc(0, 0, pw * 1.6, 0, Math.PI * 2);
      g.fill();
    }
  };
  paint("rgba(42, 98, 196, 0.85)", lw + 3.2);
  paint("#ffffff", lw);
  // R + uchidagi bezak — rasmning yarmi; parcha radiusini shu nisbatda chizamiz
  return { img: c, scale: size / 2 / (R + 8) };
}

export default function Snow() {
  const ref = useRef(null);

  useEffect(() => {
    if (!isWinter()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const sprites = Array.from({ length: 16 }, () => makeCrystal());
    let w = 0;
    let h = 0;
    let dpr = 1;
    let flakes = [];
    let frame = 0;
    let last = performance.now();
    let time = 0;
    let wind = 0;
    let gust = 0;
    let nextGust = 4000 + Math.random() * 5000;
    let scrollY = window.scrollY;
    const mouse = { x: -9999, y: -9999 };

    const make = (layer, top) => {
      const L = LAYERS[layer];
      return {
        layer,
        x: Math.random() * w,
        y: top ? -30 - Math.random() * 40 : Math.random() * h,
        r: rand(L.r),
        speed: rand(L.speed),
        alpha: rand(L.alpha),
        sway: 0.4 + Math.random() * 1.1,
        freq: 0.6 + Math.random() * 1.2,
        phase: Math.random() * Math.PI * 2,
        twinkle: Math.random() * Math.PI * 2,
        sprite: Math.floor(Math.random() * 16),
        rot: Math.random() * Math.PI * 2,
        spin: rand([-0.012, 0.012]),
        pushX: 0,
        pushY: 0,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Telefonda qor kamroq — sekinlashmasligi uchun
      const count = Math.round(Math.min(120, (w * h) / 12000));
      flakes = [];
      LAYERS.forEach((L, i) => {
        for (let k = 0; k < Math.round(count * L.share); k++) flakes.push(make(i, false));
      });
    };

    const draw = (now) => {
      const ms = Math.min(now - last, 50);
      const dt = ms / 16.7;
      last = now;
      time += ms / 1000;

      // Shamol: sekin oʻzgaradigan asosiy oqim + vaqti-vaqti bilan esadigan kuchli shamol
      nextGust -= ms;
      if (nextGust <= 0) {
        gust = (Math.random() < 0.5 ? -1 : 1) * (1.2 + Math.random() * 1.6);
        nextGust = 6000 + Math.random() * 8000;
      }
      gust *= Math.pow(0.985, dt);
      wind = Math.sin(time * 0.13) * 0.45 + Math.sin(time * 0.31 + 1) * 0.25 + gust;

      // Sahifa aylantirilganda qor ham biroz siljiydi (chuqurlik hissi)
      const sy = window.scrollY;
      const scrollDelta = sy - scrollY;
      scrollY = sy;

      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        const L = LAYERS[f.layer];
        const depth = f.layer + 1;
        f.phase += 0.016 * f.freq * dt;
        f.y += f.speed * dt - scrollDelta * L.parallax;
        f.x += (Math.sin(f.phase) * f.sway * 0.45 + wind * (0.35 + depth * 0.3)) * dt;

        // Sichqoncha yaqinida chetga surilish
        const dx = f.x - mouse.x;
        const dy = f.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 10000 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const force = ((100 - d) / 100) * 0.6 * depth;
          f.pushX += (dx / d) * force;
          f.pushY += (dy / d) * force;
        }
        f.pushX *= Math.pow(0.9, dt);
        f.pushY *= Math.pow(0.9, dt);
        f.x += f.pushX * dt;
        f.y += f.pushY * dt;

        if (f.y > h + 30) Object.assign(f, make(f.layer, true));
        else if (f.y < -80) f.y = h + 20;
        if (f.x > w + 30) f.x = -30;
        else if (f.x < -30) f.x = w + 30;

        f.rot += f.spin * dt;
        const s = sprites[f.sprite];
        const size = f.r * 2 * s.scale;
        ctx.globalAlpha = f.alpha * (0.85 + Math.sin(time * 2 + f.twinkle) * 0.15);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.drawImage(s.img, -size / 2, -size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frame = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        scrollY = window.scrollY;
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
