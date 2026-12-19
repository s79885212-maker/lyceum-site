import { homeSections } from "@/lib/admin/sections";
import { SectionEditor } from "@/components/admin/SectionPages";

export const instant = false;

export const metadata = { title: "Bosh sahifa" };

export default function Page({ params }) {
  return <SectionEditor params={params} sections={homeSections} />;
}
