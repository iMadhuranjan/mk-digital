"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname  = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Stop/start Lenis when a modal opens/closes
    const onModalOpen  = () => lenis.stop();
    const onModalClose = () => lenis.start();
    window.addEventListener("modal:open",  onModalOpen);
    window.addEventListener("modal:close", onModalClose);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("modal:open",  onModalOpen);
      window.removeEventListener("modal:close", onModalClose);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      // Give the page sections time to mount, then scroll to the hash
      const timer = setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          lenisRef.current?.scrollTo(el as HTMLElement, { duration: 1.2 });
        } else {
          lenisRef.current?.scrollTo(0, { immediate: true });
        }
      }, 200);
      return () => clearTimeout(timer);
    } else {
      lenisRef.current?.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return <>{children}</>;
}
