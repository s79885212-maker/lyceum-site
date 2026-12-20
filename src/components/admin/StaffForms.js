"use client";

import { useActionState, useState } from "react";
import { inviteStaff, resetStaffPassword, setStaffAccess } from "@/lib/admin/actions";
import { Field, Notice, inputCls, primaryCls, secondaryCls } from "./ui";

// Bir martalik havola: faqat hozir koʻrinadi, nusxa olib xodimga yuboriladi
function InviteLink({ name, token }) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/admin/taklif/${token}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div role="status" className="space-y-3 rounded-lg bg-emerald-50 p-4 text-emerald-950">
      <p><b>{name}</b> uchun havola tayyor. Uni faqat shu xodimning oʻziga yuboring: havola 7 kun va bir marta ishlaydi, keyin bu yerda koʻrinmaydi.</p>
      <input readOnly value={url} aria-label="Havola" onFocus={(e) => e.target.select()} className={inputCls} />
      <button type="button" onClick={copy} className={primaryCls}>{copied ? "Nusxa olindi" : "Havoladan nusxa olish"}</button>
    </div>
  );
}

export function InviteStaffForm() {
  const [state, action, pending] = useActionState(inviteStaff, {});
  return (
    <div className="max-w-xl space-y-5">
      <form action={action} className="space-y-5">
        <Field label="Xodimning ismi" hint="Login va parolni xodim havolani ochib, oʻzi oʻylab topadi.">
          <input name="name" required maxLength={80} autoComplete="off" className={inputCls} />
        </Field>
        <Notice error={state.error} />
        <button disabled={pending} className={primaryCls}>{pending ? "Tayyorlanmoqda…" : "Havola yaratish"}</button>
      </form>
      {state.token && <InviteLink key={state.token} name={state.name} token={state.token} />}
    </div>
  );
}

export function StaffActions({ id, active }) {
  const [state, reset, pending] = useActionState(resetStaffPassword, {});
  const [asking, setAsking] = useState(false);
  if (!active) {
    return (
      <form action={setStaffAccess}>
        <input type="hidden" name="id" value={id} />
        <button name="active" value="1" className={secondaryCls}>Kirishni ochish</button>
      </form>
    );
  }
  return (
    <div className="space-y-4">
      {asking ? (
        <form action={setStaffAccess} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="id" value={id} />
          <span className="font-medium">Kirish yopilsinmi? Xodim darhol chiqariladi.</span>
          <button name="active" value="0" className={`${primaryCls} bg-red-700 hover:bg-red-800`}>Ha, yopish</button>
          <button type="button" onClick={() => setAsking(false)} className={secondaryCls}>Yoʻq</button>
        </form>
      ) : (
        <div className="flex flex-wrap gap-2">
          <form action={reset}>
            <input type="hidden" name="id" value={id} />
            <button disabled={pending} className={secondaryCls}>Parolni tiklash havolasi</button>
          </form>
          <button type="button" onClick={() => setAsking(true)} className={`${secondaryCls} text-red-700`}>Kirishni yopish</button>
        </div>
      )}
      <Notice error={state.error} />
      {state.token && <InviteLink key={state.token} name={state.name} token={state.token} />}
    </div>
  );
}
