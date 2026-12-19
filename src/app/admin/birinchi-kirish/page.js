import { redirect } from "next/navigation";
import { hasUsers } from "@/lib/admin/auth";
import { EntryScreen } from "@/components/admin/ui";
import { SetupForm } from "@/components/admin/EntryForms";

export const instant = false;

export const metadata = { title: "Birinchi administrator" };

// Faqat bir marta ochiladi: administrator yaratilgach, bu sahifa yopiladi
export default async function SetupPage() {
  const closed = await hasUsers();
  if (!process.env.ADMIN_SETUP_CODE || closed) redirect("/admin/kirish");
  return (
    <EntryScreen title="Birinchi administrator" text="Admin panel hali ishga tushirilmagan. Oʻzingiz uchun login va parol oʻylab toping.">
      <SetupForm />
    </EntryScreen>
  );
}
