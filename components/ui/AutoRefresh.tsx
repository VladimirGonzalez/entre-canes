"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Vuelve a consultar la página cada 10 s, hasta 5 minutos. */
export function AutoRefresh() {
  const router = useRouter();
  useEffect(() => {
    let intentos = 0;
    const timer = setInterval(() => {
      if (++intentos >= 30) clearInterval(timer);
      router.refresh();
    }, 10_000);
    return () => clearInterval(timer);
  }, [router]);
  return null;
}
