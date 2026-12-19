import { requireUser } from "@/lib/admin/auth";
import { PageTitle } from "@/components/admin/ui";
import { PasswordForm } from "@/components/admin/EntryForms";

export const instant = false;

export const metadata = { title: "Parol" };

export default async function PasswordPage() {
  const user = await requireUser();
  return (
    <>
      <PageTitle title="Parolni oʻzgartirish" text={`Login: ${user.login}`} />
      <PasswordForm login={user.login} />
    </>
  );
}
