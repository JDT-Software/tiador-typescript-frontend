"use client";

import { useEffect, useRef } from "react";
import { initMotion } from "@/lib/motion";

/** The page's <main>. Runs every GSAP animation inside it (see lib/motion.ts). */
export function MotionScope({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return initMotion(ref.current);
  }, []);

  return (
    <main id="top" ref={ref}>
      {children}
    </main>
  );
}
