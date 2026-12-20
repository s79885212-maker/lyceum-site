import { cancelInvite } from "@/lib/admin/actions";
import { requireUser } from "@/lib/admin/auth";
import { query } from "@/lib/db";
import { PageTitle, secondaryCls } from "@/components/admin/ui";
import { InviteStaffForm, StaffActions } from "@/components/admin/StaffForms";

export const instant = false;

export const metadata = { title: "Xodimlar" };

const day = new Intl.DateTimeFormat("uz-Latn-UZ", { day: "numeric", month: "long", timeZone: "Asia/Tashkent" });

export default async function StaffPage() {
  const me = await requireUser();
  const users = await query("select id, login, name, role, active from admin_users order by active desc, id");
  const invites = await query("select token_hash, name, expires_at from admin_invites where user_id is null and expires_at > now() order by expires_at desc");
  return (
    <>
      <PageTitle title="Xodimlar" text="Har bir xodim oʻz logini bilan kiradi va hamma boʻlimlarni tahrirlay oladi. Yangi xodimni istalgan xodim taklif qilishi mumkin." />
      <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
        {users.map((u) => (
          <li key={u.id} className="grid gap-4 px-2 py-5 md:grid-cols-[1fr_1.6fr] md:items-start">
            <div className="min-w-0">
              <p className="break-words font-display text-xl font-bold">{u.name}</p>
              <p className="break-words text-muted">{u.login}{!u.active && ", kirishi yopilgan"}</p>
            </div>
            {u.role === "admin" || u.id === me.id ? <p className="text-muted md:pt-2">{u.role === "admin" ? "Asosiy administrator" : "Bu siz"}</p> : <StaffActions key={String(u.active)} id={String(u.id)} active={u.active} />}
          </li>
        ))}
      </ul>

      <h2 className="mt-12 mb-5 font-display text-2xl font-bold">Xodim qoʻshish</h2>
      <InviteStaffForm />

      {invites.length > 0 && (
        <>
          <h2 className="mt-12 mb-2 font-display text-2xl font-bold">Kutilayotgan takliflar</h2>
          <p className="mb-5 text-muted">Bu xodimlar havolani hali ishlatmagan.</p>
          <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
            {invites.map((x) => (
              <li key={x.token_hash} className="flex flex-wrap items-center justify-between gap-3 px-2 py-4">
                <p><b>{x.name}</b> <span className="text-muted">{day.format(new Date(x.expires_at))}gacha amal qiladi</span></p>
                <form action={cancelInvite}>
                  <input type="hidden" name="id" value={x.token_hash} />
                  <button className={secondaryCls}>Bekor qilish</button>
                </form>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
