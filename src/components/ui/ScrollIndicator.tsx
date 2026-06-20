"use client";

import { motion } from "framer-motion";

interface Props {
  className?: string;
  delay?: number;
}

export function ScrollIndicator({ className = "", delay = 0.8 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay }}
      className={`flex flex-col items-center gap-2 ${className}`}
    >
      <span
        className="font-body uppercase tracking-[0.25em]"
        style={{ fontSize: 9, color: "rgba(255,255,255,0.15)" }}
      >
        Scroll
      </span>
      <div
        className="w-px h-8"
        style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.18), transparent)" }}
      />
    </motion.div>
  );
}
