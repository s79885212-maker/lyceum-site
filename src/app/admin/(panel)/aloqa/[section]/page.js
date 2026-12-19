import { contactSections } from "@/lib/admin/sections";
import { SectionEditor } from "@/components/admin/SectionPages";

export const instant = false;

export const metadata = { title: "Aloqa va menyu" };

export default function Page({ params }) {
  return <SectionEditor params={params} sections={contactSections} />;
}
