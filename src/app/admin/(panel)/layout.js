import { requireUser } from "@/lib/admin/auth";
import { logout } from "@/lib/admin/actions";
import Nav from "@/components/admin/Nav";

export const instant = false;

export default async function PanelLayout({ children }) {
  const user = await requireUser();
  return (
    <div className="lg:grid lg:min-h-screen lg:grid-cols-[16rem_1fr]">
      <aside className="bg-navy-800 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto [scrollbar-color:rgba(255,255,255,0.25)_transparent] [scrollbar-width:thin]">
        <div className="flex items-center justify-between gap-3 px-4 py-4 lg:block lg:px-7 lg:py-5">
          <a href="/admin" className="flex items-center gap-3 font-display text-lg font-bold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.jpg" alt="" width="36" height="36" className="h-9 w-9 rounded-full" /> Admin panel
          </a>
          <form action={logout} className="lg:hidden">
            <button className="min-h-11 rounded-lg px-3 font-medium text-white/80 hover:text-white">Chiqish</button>
          </form>
        </div>
        <Nav admin={user.role === "admin"} />
        <div className="mt-auto hidden px-7 py-5 lg:block">
          <p className="truncate font-medium">{user.name}</p>
          <form action={logout}>
            <button className="mt-1 text-white/70 underline-offset-4 hover:text-white hover:underline">Chiqish</button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 px-4 py-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
