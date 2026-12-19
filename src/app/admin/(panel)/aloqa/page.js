import { contactSections } from "@/lib/admin/sections";
import { SectionList } from "@/components/admin/SectionPages";

export const instant = false;

export const metadata = { title: "Aloqa va menyu" };

export default function Page() {
  return <SectionList title="Aloqa va menyu" text="Oʻzgartirish uchun qismini tanlang." path="/admin/aloqa" sections={contactSections} />;
}
