"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

// Height of the floating navbar
const NAV_OFFSET = 88;

// How much scroll distance each card gets (more = smoother, slower)
const SCROLL_PER_CARD = 90; // vh per card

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

  // ── Slide-in phase ──────────────────────────────────────────────
  if (index === 0) {
    // First card: already in place from the start
    pts.push(0);    yVals.push("0%");    scVals.push(1); opVals.push(1);
  } else {
    // Start fully off-screen
    pts.push(0);
    yVals.push("108%"); scVals.push(1); opVals.push(1);

    // Begin sliding up — wide window = smooth, gradual entry
    // 0.55 of the segment gives the card plenty of scroll to ease in
    const slideStart = Math.max(0, index * seg - seg * 0.55);
    pts.push(slideStart);
    yVals.push("108%"); scVals.push(1); opVals.push(1);

    // Fully active (y = 0) at its own segment boundary
    pts.push(index * seg);
    yVals.push("0%"); scVals.push(1); opVals.push(1);
  }

  // ── Stack-behind phase ──────────────────────────────────────────
  // Only rank-1 (the one immediately behind the active card) is faintly visible.
  // All others: opacity 0, no bleed-through.
  for (let j = index + 1; j < total; j++) {
    const rank = j - index;
    pts.push(j * seg);
    yVals.push(`${-18 * rank}px`);
    scVals.push(Math.max(0.9, 1 - rank * 0.05));
    opVals.push(rank === 1 ? 0.10 : 0);
  }

  // ── Pad to progress = 1 ─────────────────────────────────────────
  if (pts[pts.length - 1] < 1) {
    pts.push(1);
    const fr = total - 1 - index;
    yVals.push(`${-18 * fr}px`);
    scVals.push(Math.max(0.9, 1 - fr * 0.05));
    opVals.push(fr === 1 ? 0.10 : 0);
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

export function ScrollStackItem({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export default function ScrollStack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const items = React.Children.toArray(children);
  const viewH = `calc(100vh - ${NAV_OFFSET}px)`;

  return (
    <div ref={ref} style={{ height: `${items.length * SCROLL_PER_CARD}vh`, position: "relative" }}>
      {/*
        clipPath clips all children transforms without creating a scroll container.
        overflow:hidden on a sticky element breaks Safari sticky — do NOT use it.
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
