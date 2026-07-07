"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function CustomCursor() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  // Default to "touch" (cursor hidden) until we've confirmed a real fine-pointer
  // device — avoids a flash of the custom cursor on mobile during the first render.
  const [isTouch, setIsTouch] = useState(true);
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const active = !isAdmin && !isTouch;

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (!active) return;
    // Hide the native cursor on the public site
    document.documentElement.style.cursor = "none";
    document.body.style.cursor = "none";
    const hideStyle = document.createElement("style");
    hideStyle.id = "public-cursor-none";
    hideStyle.textContent = "*, *::before, *::after { cursor: none !important; }";
    document.head.appendChild(hideStyle);
    return () => {
      document.documentElement.style.cursor = "";
      document.body.style.cursor = "";
      document.getElementById("public-cursor-none")?.remove();
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const mouse = { x: -200, y: -200 };
    const pos   = { x: -200, y: -200 }; // ring lerped position
    let scale   = 1;                     // ring scale (lerped)
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element).closest(
        "a, button, [role='button'], input, textarea, select, label, [data-hover]"
      );
      scale = el ? 2.4 : 1;
    };

    const RING_SIZE = 38;
    const DOT_SIZE  = 6;

    const tick = () => {
      const dot  = dotRef.current!;
      const ring = ringRef.current!;

      // dot: snaps exactly
      dot.style.transform = `translate(${mouse.x - DOT_SIZE / 2}px, ${mouse.y - DOT_SIZE / 2}px)`;

      // ring position: lerp
      pos.x += (mouse.x - pos.x) * 0.1;
      pos.y += (mouse.y - pos.y) * 0.1;

      // ring scale: lerp (separate ref so no CSS transition conflict)
      const cur = parseFloat(ring.dataset.scale ?? "1");
      const next = cur + (scale - cur) * 0.12;
      ring.dataset.scale = String(next);

      ring.style.transform = `translate(${pos.x - RING_SIZE / 2}px, ${pos.y - RING_SIZE / 2}px) scale(${next})`;

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      {/* dot */}
      <div
        ref={dotRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#f97316",
          pointerEvents: "none",
          zIndex: 99999,
          willChange: "transform",
        }}
      />

      {/* ring */}
      <div
        ref={ringRef}
        aria-hidden
        data-scale="1"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 38,
          height: 38,
          borderRadius: "50%",
          border: "1px solid rgba(249,115,22,0.6)",
          pointerEvents: "none",
          zIndex: 99999,
          willChange: "transform",
        }}
      />
    </>
  );
}
