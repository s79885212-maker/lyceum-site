import { redirect } from "next/navigation";
import { getUser, hasUsers } from "@/lib/admin/auth";
import { EntryScreen } from "@/components/admin/ui";
import { LoginForm } from "@/components/admin/EntryForms";

export const instant = false;

export const metadata = { title: "Kirish" };

export default async function LoginPage() {
  if (await getUser()) redirect("/admin");
  if (process.env.ADMIN_SETUP_CODE && !(await hasUsers())) redirect("/admin/birinchi-kirish");
  return (
    <EntryScreen title="Admin panelga kirish" text="Litsey saytini tahrirlash uchun login va parolingizni kiriting.">
      <LoginForm />
    </EntryScreen>
  );
}
