"use client";

import { useState } from "react";
import { primaryCls, secondaryCls } from "./ui";

// Ikki bosqichli oʻchirish: avval savol, keyin amal
export default function DeleteButton({ question, onDelete, disabled, label = "Oʻchirish" }) {
  const [asking, setAsking] = useState(false);
  if (!asking) return <button type="button" disabled={disabled} onClick={() => setAsking(true)} className={`${secondaryCls} text-red-700`}>{label}</button>;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-medium">{question}</span>
      <button type="button" disabled={disabled} onClick={onDelete} className={`${primaryCls} bg-red-700 hover:bg-red-800`}>Ha, oʻchirish</button>
      <button type="button" onClick={() => setAsking(false)} className={secondaryCls}>Yoʻq</button>
    </div>
  );
}
