import { notFound } from "next/navigation";
import { requireUser } from "@/lib/admin/auth";
import { readContent } from "@/lib/admin/store";
import { buildCertificates } from "@/lib/content";
import { locales } from "@/i18n/locales";
import uz from "@/i18n/uz";
import { PageTitle } from "@/components/admin/ui";
import CertificateForm from "@/components/admin/CertificateForm";

export const instant = false;

export const metadata = { title: "Sertifikat" };

export default async function EditCertificate({ params, searchParams }) {
  await requireUser();
  const { id } = await params;
  const { saqlandi } = await searchParams;
  const { overrides, versions } = await readContent();
  const list = buildCertificates(overrides);
  const isNew = id === "yangi";
  const x = isNew ? null : list.find((c) => c.id === id);
  if (!isNew && !x) notFound();
  const { exams } = uz.pages.achievements.certificates;
  const item = {
    id: x?.id,
    version: versions[`certificate.${id}`] ?? 0,
    place: String(x ? list.indexOf(x) + 1 : 1),
    photo: x ? { src: x.photo, w: x.w, h: x.h } : null,
    name: Object.fromEntries(locales.map((l) => [l, x?.name[l] ?? ""])),
    scores: (x?.scores ?? []).map((s) => `${exams[s.exam] ?? s.exam} ${s.score}`).join(", "),
  };
  return (
    <>
      <PageTitle title={isNew ? "Sertifikat qoʻshish" : "Sertifikat"} />
      <CertificateForm item={item} justSaved={Boolean(saqlandi)} />
    </>
  );
}
