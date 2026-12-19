// Admin panelning umumiy koʻrinishlari
export const inputCls =
  "w-full rounded-lg border border-navy-900/20 bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted/60 focus:border-brand-blue focus:outline-2 focus:outline-offset-0 focus:outline-brand-blue/30";
export const primaryCls =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-navy-700 px-5 py-2.5 font-semibold text-white transition hover:bg-navy-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:opacity-60";
export const secondaryCls =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-navy-900/20 bg-white px-4 py-2.5 font-semibold text-navy-800 transition hover:border-navy-900/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:opacity-60";

export function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-sm text-muted">{hint}</span>}
    </label>
  );
}

export function Notice({ error, ok }) {
  return (
    <div role="status" aria-live="polite">
      {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-red-800">{error}</p>}
      {!error && ok && <p className="rounded-lg bg-emerald-50 px-4 py-3 text-emerald-900">{ok}</p>}
    </div>
  );
}

export function PageTitle({ title, text, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">{title}</h1>
        {text && <p className="mt-2 max-w-2xl text-muted">{text}</p>}
      </div>
      {children}
    </div>
  );
}

// Kirish va parol sahifalari uchun markazdagi oyna
export function EntryScreen({ title, text, children }) {
  return (
    <main className="grid min-h-screen place-items-center bg-navy-800 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 sm:p-9">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.jpg" alt="" width="56" height="56" className="h-14 w-14 rounded-full" />
        <h1 className="mt-5 font-display text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-muted">{text}</p>
        <div className="mt-7">{children}</div>
      </div>
    </main>
  );
}
