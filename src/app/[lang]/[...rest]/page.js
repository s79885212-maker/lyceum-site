import { notFound } from "next/navigation";

// Bu sahifa har doim 404 beradi — tezkor oʻtish tekshiruvi kerak emas
export const instant = false;

// Mavjud boʻlmagan har qanday manzil (/uz/nimadir) — 404 sahifasiga
export default function CatchAll() {
  notFound();
}
