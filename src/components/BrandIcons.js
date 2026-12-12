// Ijtimoiy tarmoqlar va bayroqlar uchun kichik SVG ikonkalar

export function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M13.5 21.5V13.5h2.5l.4-3h-2.9V8.8c0-.9.3-1.5 1.5-1.5h1.5V4.7a19 19 0 0 0-2.2-.1c-2.2 0-3.7 1.3-3.7 3.8v2.1H8.2v3h2.4v8" />
    </svg>
  );
}

export function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TelegramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" {...props}>
      <path d="M21.5 3.5 2.8 10.7c-.9.4-.9 1.6.1 1.9l4.6 1.4 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.8 3.5c.7.5 1.7.1 1.9-.8l3-15.4c.2-.9-.7-1.6-1.6-1.3Z" />
      <path d="m7.5 14 10-6.5-7.2 7.8" />
    </svg>
  );
}

export function YoutubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="m10 9 5 3-5 3Z" fill="currentColor" />
    </svg>
  );
}

export function Flag({ code, className = "h-4 w-6" }) {
  if (code === "uz") {
    return (
      <svg viewBox="0 0 30 20" className={`${className} overflow-hidden rounded-[3px]`} aria-hidden="true">
        <rect width="30" height="7" fill="#0099b5" />
        <rect y="7" width="30" height="6" fill="#fff" />
        <rect y="13" width="30" height="7" fill="#1eb53a" />
        <rect y="6.6" width="30" height="0.7" fill="#ce1126" />
        <rect y="12.7" width="30" height="0.7" fill="#ce1126" />
        <circle cx="4.8" cy="3.5" r="2.2" fill="#fff" />
        <circle cx="5.7" cy="3.5" r="2" fill="#0099b5" />
      </svg>
    );
  }
  if (code === "zh") {
    const star = (cx, cy, r, rot = 0) =>
      Array.from({ length: 10 }, (_, i) => {
        const a = ((i * 36 + rot - 90) * Math.PI) / 180;
        const rr = i % 2 ? r * 0.38 : r;
        return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`;
      }).join(" ");
    return (
      <svg viewBox="0 0 30 20" className={`${className} overflow-hidden rounded-[3px]`} aria-hidden="true">
        <rect width="30" height="20" fill="#de2910" />
        <g fill="#ffde00">
          <polygon points={star(5, 5, 3)} />
          <polygon points={star(10, 2, 1)} />
          <polygon points={star(12, 4, 1)} />
          <polygon points={star(12, 7, 1)} />
          <polygon points={star(10, 9, 1)} />
        </g>
      </svg>
    );
  }
  if (code === "ru") {
    return (
      <svg viewBox="0 0 30 20" className={`${className} overflow-hidden rounded-[3px]`} aria-hidden="true">
        <rect width="30" height="6.67" fill="#fff" />
        <rect y="6.67" width="30" height="6.67" fill="#0039a6" />
        <rect y="13.33" width="30" height="6.67" fill="#d52b1e" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 30 20" className={`${className} overflow-hidden rounded-[3px]`} aria-hidden="true">
      <rect width="30" height="20" fill="#012169" />
      <path d="M0 0 30 20M30 0 0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0 30 20M30 0 0 20" stroke="#c8102e" strokeWidth="1.5" />
      <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" />
      <path d="M15 0v20M0 10h30" stroke="#c8102e" strokeWidth="3" />
    </svg>
  );
}
