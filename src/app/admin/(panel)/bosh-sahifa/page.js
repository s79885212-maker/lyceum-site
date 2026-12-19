import { homeSections } from "@/lib/admin/sections";
import { SectionList } from "@/components/admin/SectionPages";

export const instant = false;

export const metadata = { title: "Bosh sahifa" };

export default function Page() {
  return <SectionList title="Bosh sahifa" text="Saytda joylashgan tartibda. Oʻzgartirish uchun qismini tanlang." path="/admin/bosh-sahifa" sections={homeSections} />;
}
