"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function MetaPixel() {
  const pathname = usePathname();
  const seen = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;
    const first = seen.current === null;
    seen.current = pathname;
    if (first) return;
    window.fbq?.("track", "PageView");
  }, [pathname]);

  return null;
}
