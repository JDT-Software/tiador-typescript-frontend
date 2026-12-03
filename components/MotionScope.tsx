"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { initMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

/**
 * The page's <main>. Runs every GSAP animation inside it (see lib/motion.ts).
 * useGSAP runs client-only and reverts every tween and ScrollTrigger on
 * unmount; initMotion's own matchMedia cleanup is returned on top of that.
 */
export function MotionScope({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      return initMotion(ref.current);
    },
    { scope: ref },
  );

  return (
    <main id="top" ref={ref} tabIndex={-1}>
      {children}
    </main>
  );
}
