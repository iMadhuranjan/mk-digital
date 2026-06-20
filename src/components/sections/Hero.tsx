"use client";

import { useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  animate,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { ArrowDown } from "lucide-react";
import DarkVeil from "@/src/components/ui/DarkVeil";
import type { HeroData } from "@/src/libs/getHero";

/* ── SplitText (desktop one-liner) ──────────────────────── */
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
        <span key={i} className="inline-block overflow-hidden mr-[0.16em] last:mr-0">
          <motion.span
            className={`inline-block ${word === orangeWord ? "text-[#f97316]" : "text-white"}`}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.55, delay: delay + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </>
  );
}

/* ── Magnetic button hook ────────────────────────────────── */
function useMagnetic() {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 16 });
  const sy = useSpring(y, { stiffness: 180, damping: 16 });
  function onMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.22);
  }
  function onLeave() { x.set(0); y.set(0); }
  return { ref, sx, sy, onMove, onLeave };
}

/* ── Mobile stat count-up ────────────────────────────────── */
function StatCount({ to, suffix = "+" }: { to: number; suffix?: string }) {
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

function MobileStats({ stats }: { stats: HeroData["stats"] }) {
  const items = stats.map((s) => ({ to: s.value, suffix: s.suffix, label: s.label }));
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
      className="md:hidden pt-11 flex items-start"
    >
      {items.map(({ to, suffix, label }, i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 1.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 flex flex-col"
        >
          <span className="font-heading font-black text-white text-[1.75rem] leading-none">
            <StatCount to={to} suffix={suffix} />
          </span>
          <span className="font-body text-[#555] text-[11px] mt-1.5 leading-tight tracking-wide uppercase">
            {label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ── BeamBorder ──────────────────────────────────────────── */
function BeamBorder({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative inline-flex p-[1.5px] rounded-full overflow-hidden"
      style={{ background: "rgba(255,255,255,0.2)" }}
    >
      <motion.div
        className="absolute inset-[-120%]"
        style={{
          background: "conic-gradient(from 0deg, transparent 0deg, transparent 312deg, rgba(255,255,255,0.88) 356deg, transparent 360deg)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      {children}
    </div>
  );
}

/* ── Hero ────────────────────────────────────────────────── */
export function Hero({ hero, whatsapp = "" }: { hero: HeroData; whatsapp?: string }) {
  const waLink = whatsapp || hero.whatsapp_link || "";
  const router = useRouter();
  const { scrollY } = useScroll();
  const indicatorOpacity = useTransform(scrollY, [0, 100], [1, 0]);
  const primaryMag = useMagnetic();
  const secondaryMag = useMagnetic();

  return (
    <section className="relative min-h-screen bg-[#0a0a0a] overflow-hidden flex flex-col">

      {/* DarkVeil */}
      <div className="absolute inset-0 z-0">
        <DarkVeil hueShift={-150} noiseIntensity={0} scanlineIntensity={0}
          speed={0.5} scanlineFrequency={0} warpAmount={0} resolutionScale={1} />
      </div>

      <div className="absolute inset-0 z-1 pointer-events-none"
        style={{ background: "rgba(10,10,10,0.52)" }} />
      <div className="absolute inset-0 z-2 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 55% 45% at 28% 52%, rgba(249,115,22,0.055) 0%, transparent 70%)" }} />

      {/* ── Content ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-between md:justify-center w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-14 pt-32 pb-10 md:pt-28 md:pb-20 lg:pt-32">

        <div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-body inline-flex items-center gap-2 mb-5 sm:mb-6 rounded-full"
            style={{
              background: "rgba(249,115,22,0.06)",
              border: "1px solid rgba(249,115,22,0.18)",
              padding: "5px 14px",
              fontSize: 10,
              letterSpacing: "0.14em",
              color: "#f97316",
            }}
          >
            {hero.badge}
          </motion.div>

          {/* ── MOBILE headline ── */}
          {(() => {
            const allWords = [...hero.headline_line1.split(" "), ...hero.headline_line2.split(" ")];
            const mobileLines: string[] = [];
            let cur = "";
            allWords.forEach((w) => {
              cur = cur ? cur + " " + w : w;
              if (w.endsWith(".") || w.endsWith("!") || w.endsWith("?")) { mobileLines.push(cur); cur = ""; }
            });
            if (cur) mobileLines.push(cur);
            const sizes = ["4rem", "3.5rem", "3rem", "2.6rem"];
            const delays = [0.18, 0.30, 0.42, 0.54];
            return (
              <div className="md:hidden mb-5">
                <h2 className="font-heading font-black leading-[1.08] tracking-tight">
                  {mobileLines.map((line, i) => (
                    <motion.span key={i}
                      className={`block ${line.includes(hero.headline_orange_word) ? "text-[#f97316]" : "text-white"}`}
                      style={{ fontSize: sizes[i] ?? "2.4rem" }}
                      initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: delays[i] ?? 0.6, ease: [0.22, 1, 0.36, 1] }}>
                      {line}
                    </motion.span>
                  ))}
                </h2>
              </div>
            );
          })()}

          {/* ── DESKTOP headline ── */}
          <h2
            className="hidden md:block font-heading font-black leading-[1.04] tracking-tight mb-7"
            style={{ fontSize: "clamp(2.8rem, 5.5vw, 5.5rem)" }}
          >
            <span className="block">
              <SplitText words={hero.headline_line1.split(" ")} orangeWord={hero.headline_orange_word} delay={0.18} />
            </span>
            <span className="block">
              <SplitText words={hero.headline_line2.split(" ")} orangeWord={hero.headline_orange_word} delay={0.54} />
            </span>
          </h2>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.75, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-[#c0c0c2] mb-8 sm:mb-10 max-w-2xl font-normal md:font-bold md:-mt-5 text-[13px] md:text-[15px]"
            style={{ lineHeight: 1.72 }}
          >
            {hero.subtext}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-row items-center gap-2 sm:gap-3 flex-wrap"
          >
            {/* Primary */}
            <motion.div
              ref={primaryMag.ref as React.RefObject<HTMLDivElement>}
              onMouseMove={primaryMag.onMove}
              onMouseLeave={primaryMag.onLeave}
              style={{ x: primaryMag.sx, y: primaryMag.sy }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="inline-flex"
            >
              <BeamBorder>
                <motion.button
                  onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                  whileHover={{ backgroundColor: "#1e1e1e" }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 font-body inline-flex items-center justify-center gap-2 rounded-full text-white font-bold cursor-pointer px-5 py-3 text-[13px] sm:px-7 sm:py-3.5 sm:text-[14px]"
                  style={{ background: "#131313" }}
                  onClick={() => {
                    const href = hero.primary_btn_href;
                    if (href.startsWith("#")) document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
                    else router.push(href);
                  }}
                >
                  {hero.primary_btn_label}
                </motion.button>
              </BeamBorder>
            </motion.div>

            {/* Secondary */}
            <motion.div
              ref={secondaryMag.ref as React.RefObject<HTMLDivElement>}
              onMouseMove={secondaryMag.onMove}
              onMouseLeave={secondaryMag.onLeave}
              style={{ x: secondaryMag.sx, y: secondaryMag.sy }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="inline-flex"
            >
              <BeamBorder>
                <motion.a
                  href={waLink || "#contact"}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ backgroundColor: "#1e1e1e" }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 font-body inline-flex items-center justify-center gap-2 rounded-full text-white font-semibold cursor-pointer px-5 py-3 text-[13px] sm:px-7 sm:py-3.5 sm:text-[14px]"
                  style={{ background: "#131313" }}
                >
                  <FaWhatsapp size={15} color="#25D366" className="sm:w-4.25 sm:h-4.25" />
                  WhatsApp Us
                </motion.a>
              </BeamBorder>
            </motion.div>
          </motion.div>

          <MobileStats stats={hero.stats} />

        </div>


      </div>
    </section>
  );
}
