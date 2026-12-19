import { notFound } from "next/navigation";
import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildSiteData, buildStaff, buildTexts, deptKeys } from "@/lib/content";
import { staffText } from "@/i18n/staff";
import { PageTitle } from "@/components/admin/ui";
import TeacherForm from "@/components/admin/TeacherForm";

export const instant = false;

export const metadata = { title: "Oʻqituvchi" };

export default async function EditTeacher({ params, searchParams }) {
  await requireUser();
  const { id } = await params;
  const { saqlandi } = await searchParams;
  const { overrides, versions } = await readContent();
  const isNew = id === "yangi";
  const p = isNew ? { dept: deptKeys[0], name: "", subject: null, edu: null, spec: null, category: null, years: "", certs: [], degree: null, role: null } : Object.values(buildStaff(overrides)).flat().find((x) => x.id === id);
  if (!p) notFound();
  const st = staffText.uz;
  const { menu } = buildTexts("uz", overrides);
  const section = buildSiteData(overrides).menu.find((m) => m.key === "departments");
  return (
    <>
      <PageTitle title={isNew ? "Oʻqituvchi qoʻshish" : "Oʻqituvchi maʼlumoti"} />
      <TeacherForm
        teacher={{ ...p, version: versions[`teacher.${id}`] ?? 0, years: String(p.years), certs: p.certs.join(", ") }}
        options={{
          depts: deptKeys.map((key) => [key, menu[key]]),
          subjects: Object.entries(st.subjects),
          edu: Object.entries(st.edu),
          specs: Object.entries(st.specs),
          categories: Object.entries(st.categories),
          degrees: Object.entries(st.degrees),
          roles: Object.entries(st.roles),
        }}
        deptHrefs={Object.fromEntries(section.children.map((ch) => [ch.key, `/uz/${section.slug}/${ch.id}`]))}
        justSaved={Boolean(saqlandi)}
      />
    </>
  );
}
