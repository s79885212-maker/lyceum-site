import { findInvite, getUser } from "@/lib/admin/auth";
import { logout } from "@/lib/admin/actions";
import { EntryScreen, secondaryCls } from "@/components/admin/ui";
import { InviteForm } from "@/components/admin/EntryForms";

export const instant = false;

export const metadata = { title: "Taklif", referrer: "no-referrer" };

export default async function InvitePage({ params }) {
  const { token } = await params;
  const invite = await findInvite(token);
  if (!invite) {
    return (
      <EntryScreen title="Havola ishlamaydi" text="U eskirgan yoki ishlatib boʻlingan. Administratordan yangi havola soʻrang.">
        <a href="/admin/kirish" className={secondaryCls}>Kirish sahifasi</a>
      </EntryScreen>
    );
  }
  const user = await getUser();
  if (user) {
    return (
      <EntryScreen title={`Havola: ${invite.name}`} text={`Hozir bu brauzerda ${user.name} kirgan. Havola sizga tegishli boʻlmasa, uni xodimga yuboring. Sizniki boʻlsa, avval chiqing va havolani qayta oching.`}>
        <form action={logout}><button className={secondaryCls}>Chiqish</button></form>
      </EntryScreen>
    );
  }
  return (
    <EntryScreen
      title={`Salom, ${invite.name}!`}
      text={invite.login ? `Loginingiz: ${invite.login}. Yangi parol oʻylab toping.` : "Litsey saytini tahrirlash uchun login va parol oʻylab toping. Ularni hech kimga bermang."}
    >
      <InviteForm token={token} login={invite.login} />
    </EntryScreen>
  );
}
