import { loadContent, pageMetadata } from "@/lib/page";
import { PageHeader } from "@/components/PageParts";
import { Contact } from "@/components/Sections";

export const generateMetadata = pageMetadata("contacts");

export default async function ContactsPage({ params }) {
  const c = await loadContent(params);
  return (
    <>
      <PageHeader c={c} pageKey="contacts" lead={c.t.pages.contacts.lead} />
      <Contact c={c} num="01" />
    </>
  );
}
