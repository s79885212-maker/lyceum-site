import { notFound } from "next/navigation";
import { loadContent, sectionMetadata } from "@/lib/page";
import { menu } from "@/data/site";
import { SubPageHeader, DepartmentStaff } from "@/components/PageParts";

// Har bir kafedra — alohida sahifa: /uz/kafedralar/xorijiy-tillar
export const instant = false;

export function generateStaticParams() {
  return menu.find((m) => m.key === "departments").children.map((ch) => ({ slug: ch.id }));
}

export const generateMetadata = sectionMetadata("departments");

export default async function DepartmentPage({ params }) {
  const { slug } = await params;
  const c = await loadContent(params);
  const child = c.nav.find((n) => n.key === "departments").children.find((ch) => ch.id === slug);
  if (!child) notFound();
  return (
    <>
      <SubPageHeader c={c} pageKey="departments" child={child} />
      <DepartmentStaff c={c} deptKey={child.key} />
    </>
  );
}
