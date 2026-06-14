"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

// Height of the floating navbar (top-6 + pill height ≈ 88px)
const NAV_OFFSET = 88;

/* ── Card that stacks behind the active one ──────────────── */
function StackCard({
  children,
  index,
  total,
  progress,
}: {
  children: React.ReactNode;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const seg = 1 / total;

  const pts:    number[] = [];
  const yVals:  string[] = [];
  const scVals: number[] = [];
  const opVals: number[] = [];

  // ── Slide-in phase ───────────────────────────────────────
  if (index === 0) {
    pts.push(0);
    yVals.push("0%");
    scVals.push(1);
    opVals.push(1);
  } else {
    pts.push(0);
    yVals.push("105%");
    scVals.push(1);
    opVals.push(1);

    // Begin sliding up — larger window = smoother transition
    pts.push(Math.max(0, index * seg - seg * 0.25));
    yVals.push("105%");
    scVals.push(1);
    opVals.push(1);

    // Fully active
    pts.push(index * seg);
    yVals.push("0%");
    scVals.push(1);
    opVals.push(1);
  }

  // ── Stack-behind phase ───────────────────────────────────
  // Only rank 1 (immediately behind active) is faintly visible.
  // All others are opacity 0 — no bleed-through ever.
  for (let j = index + 1; j < total; j++) {
    const rank = j - index;
    pts.push(j * seg);
    yVals.push(`${-22 * rank}px`);
    scVals.push(Math.max(0.88, 1 - rank * 0.06));
    opVals.push(rank === 1 ? 0.12 : 0);
  }

  // ── Pad to progress = 1 ──────────────────────────────────
  if (pts[pts.length - 1] < 1) {
    pts.push(1);
    const fr = total - 1 - index;
    yVals.push(`${-22 * fr}px`);
    scVals.push(Math.max(0.88, 1 - fr * 0.06));
    opVals.push(fr === 1 ? 0.12 : 0);
  }

  const y       = useTransform(progress, pts, yVals);
  const scale   = useTransform(progress, pts, scVals);
  const opacity = useTransform(progress, pts, opVals);

  return (
    <motion.div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0.75rem 1rem",
        y,
        scale,
        opacity,
        zIndex: index,
        willChange: "transform, opacity",
      }}
    >
      {children}
    </motion.div>
  );
}

/* ── Pass-through wrapper ────────────────────────────────── */
export function ScrollStackItem({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/* ── Root container ──────────────────────────────────────── */
export default function ScrollStack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const items = React.Children.toArray(children);
  const viewH = `calc(100vh - ${NAV_OFFSET}px)`;

  return (
    <div ref={ref} style={{ height: `${items.length * 75}vh`, position: "relative" }}>
      {/*
        clipPath: inset(0) clips all children including transforms.
        Unlike overflow:hidden it does NOT create a scroll container,
        so position:sticky works correctly in all browsers.
      */}
      <div
        style={{
          position: "sticky",
          top: NAV_OFFSET,
          height: viewH,
          clipPath: "inset(0 0 0 0)",
        }}
      >
        {items.map((child, i) => (
          <StackCard key={i} index={i} total={items.length} progress={scrollYProgress}>
            {child}
          </StackCard>
        ))}
      </div>
    </div>
  );
}
