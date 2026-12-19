"use client";

import { useEffect, useState, useTransition } from "react";

const OFFLINE = "Saqlanmadi. Internetni tekshirib, qayta urinib koʻring. Yozganlaringiz shu sahifada turibdi.";

// Saqlash holati: kutish, xabar va saqlanmagan oʻzgarishlar haqida ogohlantirish
export default function useSave() {
  const [pending, start] = useTransition();
  const [status, setStatus] = useState({});
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const touch = () => {
    setDirty(true);
    setStatus({});
  };
  const run = (action, onOk, message = "Saqlandi. Oʻzgarish bir necha soniyada saytda koʻrinadi.") =>
    start(async () => {
      let r;
      try {
        r = await action();
      } catch {
        r = { error: OFFLINE };
      }
      if (r?.error) return setStatus(r);
      setDirty(false);
      setStatus({ ok: message });
      onOk?.(r);
    });
  return { pending, status, setStatus, touch, run };
}
