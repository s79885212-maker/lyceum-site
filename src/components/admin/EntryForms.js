"use client";

import { useActionState } from "react";
import { acceptStaffInvite, changePassword, createFirstAdmin, login } from "@/lib/admin/actions";
import { Field, Notice, inputCls, primaryCls } from "./ui";

const passwordHint = "Kamida 10 ta belgi. Boshqa saytlardagi parolingizni ishlatmang.";
const loginProps = { name: "login", required: true, autoComplete: "username", autoCapitalize: "none", autoCorrect: "off", spellCheck: false, className: inputCls };

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="space-y-5">
      <Field label="Login">
        <input {...loginProps} defaultValue={state.login} />
      </Field>
      <Field label="Parol">
        <input name="password" type="password" required autoComplete="current-password" className={inputCls} />
      </Field>
      <Notice error={state.error} />
      <button disabled={pending} className={`${primaryCls} w-full`}>{pending ? "Tekshirilmoqda…" : "Kirish"}</button>
    </form>
  );
}

export function SetupForm() {
  const [state, action, pending] = useActionState(createFirstAdmin, {});
  return (
    <form action={action} className="space-y-5">
      <Field label="Maxfiy kod" hint="Vercel sozlamalarida oʻzingiz kiritgan kod (ADMIN_SETUP_CODE).">
        <input name="code" type="password" required autoComplete="off" className={inputCls} />
      </Field>
      <Field label="Ismingiz">
        <input name="name" required autoComplete="name" className={inputCls} defaultValue={state.name} />
      </Field>
      <Field label="Login" hint="Lotin harflari va raqamlar, masalan: admin.litsey">
        <input {...loginProps} defaultValue={state.login} />
      </Field>
      <Field label="Yangi parol" hint={passwordHint}>
        <input name="password" type="password" required minLength={10} autoComplete="new-password" className={inputCls} />
      </Field>
      <Field label="Parolni takrorlang">
        <input name="repeat" type="password" required autoComplete="new-password" className={inputCls} />
      </Field>
      <Notice error={state.error} />
      <button disabled={pending} className={`${primaryCls} w-full`}>{pending ? "Yaratilmoqda…" : "Administrator yaratish"}</button>
    </form>
  );
}

export function PasswordForm({ login: userLogin }) {
  const [state, action, pending] = useActionState(changePassword, {});
  return (
    <form action={action} className="max-w-md space-y-5">
      <input type="text" name="username" autoComplete="username" defaultValue={userLogin} hidden readOnly />
      <Field label="Hozirgi parol">
        <input name="current" type="password" required autoComplete="current-password" className={inputCls} />
      </Field>
      <Field label="Yangi parol" hint={passwordHint}>
        <input name="password" type="password" required minLength={10} autoComplete="new-password" className={inputCls} />
      </Field>
      <Field label="Yangi parolni takrorlang">
        <input name="repeat" type="password" required autoComplete="new-password" className={inputCls} />
      </Field>
      <Notice {...state} />
      <button disabled={pending} className={primaryCls}>{pending ? "Saqlanmoqda…" : "Parolni oʻzgartirish"}</button>
    </form>
  );
}

// Taklif havolasi: yangi xodim login va parol tanlaydi, parol tiklanayotganda — faqat parol
export function InviteForm({ token, login: ownLogin }) {
  const [state, action, pending] = useActionState(acceptStaffInvite, {});
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      {ownLogin ? (
        <input type="text" name="username" autoComplete="username" defaultValue={ownLogin} hidden readOnly />
      ) : (
        <Field label="Login" hint="Lotin harflari va raqamlar, masalan: aziza.karimova">
          <input {...loginProps} defaultValue={state.login} />
        </Field>
      )}
      <Field label="Yangi parol" hint={passwordHint}>
        <input name="password" type="password" required minLength={10} autoComplete="new-password" className={inputCls} />
      </Field>
      <Field label="Parolni takrorlang">
        <input name="repeat" type="password" required autoComplete="new-password" className={inputCls} />
      </Field>
      <Notice error={state.error} />
      <button disabled={pending} className={`${primaryCls} w-full`}>{pending ? "Saqlanmoqda…" : "Saqlash va kirish"}</button>
    </form>
  );
}
