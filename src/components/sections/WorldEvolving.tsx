"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const SLIDE_EASE = [0.76, 0, 0.24, 1] as const;

function makeWordVariants(delay: number) {
  return {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.85, delay, ease: SLIDE_EASE },
    },
  };
}

const LINE1 = ["The", "World", "Is"];
const LINE2 = ["Going", "Digital."];

export function WorldEvolving() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  // Lazy-load: only fetch video bytes when section enters viewport
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !inView) return;
    video.src = "/video/hyperspeed.webm";
    video.load();
    video.play().catch(() => {});
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ height: "100vh", background: "#080604" }}
    >
      {/* Background video — lazy loaded on enter */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Radial vignette behind text */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% 28%, rgba(8,6,4,0.82) 0%, rgba(8,6,4,0.38) 52%, transparent 100%)",
        }}
      />
      {/* Hard top so navbar stays dark */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.96) 0%, transparent 26%)" }}
      />

      {/* Bottom fade into TechStack */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-20"
        style={{ height: "28%", background: "linear-gradient(to top, #080808 0%, rgba(8,8,8,0.7) 50%, transparent 100%)" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center w-full px-5 pt-10 md:pt-24">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="font-body uppercase text-white/30 mb-7"
          style={{ fontSize: "9px", letterSpacing: "0.38em" }}
        >
          Wake up call
        </motion.p>

        {/* Line 1 — "The World Is" */}
        <div className="flex items-end justify-center" style={{ marginBottom: "0.14em", gap: "clamp(10px, 1.4vw, 22px)" }}>
          {LINE1.map((word, i) => (
            <span
              key={word}
              className="inline-block overflow-hidden"
              style={{ paddingBottom: "0.1em" }}
            >
              <motion.span
                className="inline-block font-heading font-black leading-none tracking-tight"
                style={{
                  fontSize: "clamp(2.2rem, 4.5vw, 5.2rem)",
                  color: "#ffffff",
                }}
                variants={makeWordVariants(0.15 + i * 0.1)}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>

        {/* Line 2 — "Going Digital." */}
        <div className="flex items-end justify-center" style={{ gap: "clamp(6px, 2.2vw, 36px)" }}>
          {LINE2.map((word, i) => (
            <span
              key={word}
              className="inline-block overflow-hidden"
              style={{ paddingBottom: "0.08em" }}
            >
              <motion.span
                className="inline-block font-heading font-black leading-none tracking-tight"
                style={{
                  fontSize: "clamp(2.7rem, 9.5vw, 9.5rem)",
                  color: "transparent",
                  WebkitTextStroke: "2px rgba(249,115,22,1)",
                }}
                variants={makeWordVariants(0.45 + i * 0.13)}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
