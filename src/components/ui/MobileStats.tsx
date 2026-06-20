"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { animate } from "framer-motion";
import type { HeroStat } from "@/src/libs/getHero";

export function StatCount({ to, suffix = "+" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const ctrl = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate(v) { node.textContent = Math.round(v) + suffix; },
    });
    return () => ctrl.stop();
  }, [to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export function MobileStats({ stats }: { stats: HeroStat[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
      className="md:hidden flex items-start pt-16"
    >
      {stats.map(({ value, suffix, label }, i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 1.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 flex flex-col"
        >
          <span className="font-heading font-black text-white text-[1.75rem] leading-none">
            <StatCount to={value} suffix={suffix} />
          </span>
          <span className="font-body text-[#555] text-[11px] mt-1.5 leading-tight tracking-wide uppercase">
            {label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}
