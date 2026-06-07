"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";

const WA_LINK = "https://wa.me/91XXXXXXXXXX";

const METRICS = [
  { icon: "🌐", label: "12+ Websites Built" },
  { icon: "📈", label: "8x Average Traffic Growth" },
  { icon: "⭐", label: "100% Client Satisfaction" },
];

const HEADLINE_WORDS = ["We", "Build.", "We", "Rank.", "We", "Grow."];

/* ── SplitText ─────────────────────────────────────────── */
function SplitText({
  words,
  orangeWord,
  delay = 0,
}: {
  words: string[];
  orangeWord: string;
  delay?: number;
}) {
  return (
    <>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span
            className={`inline-block ${word === orangeWord ? "text-[#f97316]" : "text-white"}`}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: delay + i * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </>
  );
}

/* ── Magnetic helpers ─────────────────────────────────── */
function useMagnetic() {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 16 });
  const sy = useSpring(y, { stiffness: 180, damping: 16 });
  function onMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  }
  function onLeave() { x.set(0); y.set(0); }
  return { ref, sx, sy, onMove, onLeave };
}

/* ── Hero ─────────────────────────────────────────────── */
export function Hero() {
  const { scrollY } = useScroll();
  const indicatorOpacity = useTransform(scrollY, [0, 100], [1, 0]);

  const primaryMag = useMagnetic();
  const secondaryMag = useMagnetic();

  function scrollToProjects() {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="relative min-h-screen bg-[#0a0a0a] flex items-center overflow-hidden">

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      {/* Radial center glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 40%, rgba(249,115,22,0.07) 0%, transparent 70%)",
        }}
      />

      {/* ── Two-column grid ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* ── LEFT: Content ── */}
          <div className="lg:col-span-7 flex flex-col items-start">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-body inline-flex items-center gap-2 mb-8 rounded-full"
              style={{
                background: "rgba(249,115,22,0.06)",
                border: "1px solid rgba(249,115,22,0.15)",
                padding: "6px 16px",
                fontSize: 11,
                letterSpacing: "0.15em",
                color: "#f97316",
              }}
            >
              DIGITAL MARKETING AGENCY ✦
            </motion.div>

            {/* Headline */}
            <h1
              className="font-heading font-black leading-[1.05] tracking-tight mb-6"
              style={{ fontSize: "clamp(2.8rem, 5.5vw, 5rem)" }}
            >
              <SplitText
                words={HEADLINE_WORDS}
                orangeWord="Rank."
                delay={0.18}
              />
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-body text-[#71717a] max-w-lg mb-10"
              style={{ fontSize: 16, lineHeight: 1.7 }}
            >
              Professional websites, top Google rankings and local visibility
              for Indian businesses
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.button
                ref={primaryMag.ref as React.RefObject<HTMLButtonElement>}
                onClick={scrollToProjects}
                style={{ x: primaryMag.sx, y: primaryMag.sy, padding: "14px 28px", fontSize: 14 }}
                onMouseMove={primaryMag.onMove}
                onMouseLeave={primaryMag.onLeave}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(249,115,22,0.4)",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="font-body rounded-full bg-[#f97316] text-black font-bold cursor-pointer"
              >
                See Our Work
              </motion.button>

              <motion.a
                ref={secondaryMag.ref as React.RefObject<HTMLAnchorElement>}
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  x: secondaryMag.sx,
                  y: secondaryMag.sy,
                  borderColor: "rgba(255,255,255,0.12)",
                  padding: "14px 28px",
                  fontSize: 14,
                }}
                onMouseMove={secondaryMag.onMove}
                onMouseLeave={secondaryMag.onLeave}
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(255,255,255,0.4)",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="font-body rounded-full border bg-transparent text-white font-semibold cursor-pointer inline-flex items-center"
              >
                WhatsApp Us
              </motion.a>
            </motion.div>
          </div>

          {/* ── RIGHT: Floating card ── */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">

              {/* Orange glow behind card */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(249,115,22,0.18) 0%, transparent 70%)",
                  filter: "blur(80px)",
                  opacity: 0.15,
                  transform: "scale(1.3)",
                }}
              />

              {/* Floating card */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 24,
                  padding: 32,
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  minWidth: 280,
                  maxWidth: 340,
                }}
              >
                {/* Card header */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="font-body text-[11px] text-[#52525b] uppercase tracking-[0.15em] mb-5"
                >
                  Our results
                </motion.p>

                {/* Metric pills */}
                <div className="flex flex-col gap-3">
                  {METRICS.map((m, i) => (
                    <motion.div
                      key={m.label}
                      initial={{ opacity: 0, x: 32 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.7 + i * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-center gap-3 rounded-xl px-4 py-3"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        borderLeft: "2px solid #f97316",
                      }}
                    >
                      <span className="text-base leading-none">{m.icon}</span>
                      <span
                        className="font-body text-white/80 font-medium"
                        style={{ fontSize: 13 }}
                      >
                        {m.label}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom accent */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1 }}
                  className="mt-5 pt-4 flex items-center gap-2"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span
                    className="font-body text-[#52525b]"
                    style={{ fontSize: 11 }}
                  >
                    Actively taking new clients
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity: indicatorOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span
          className="font-body text-[#52525b]"
          style={{ fontSize: 10, letterSpacing: "0.3em" }}
        >
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-[#f97316]" />
        </motion.div>
      </motion.div>

    </section>
  );
}
