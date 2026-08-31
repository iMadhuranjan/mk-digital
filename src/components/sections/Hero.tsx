"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { MobileStats } from "@/src/components/ui/MobileStats";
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
        <span key={i} className="inline-block overflow-hidden mr-[0.38em] last:mr-0">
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

/* ── Rotating word swap ──────────────────────────────────── */
function RotatingWords({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);

  if (!words.length) return null;

  return (
    <span
      className="relative inline-block overflow-hidden align-bottom"
      style={{ height: "1.5em", lineHeight: 1.5 }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          className="block whitespace-nowrap text-[#f97316] font-semibold leading-normal"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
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
    <section className="relative md:min-h-screen bg-[#0a0a0a] overflow-hidden flex flex-col">

      {/* Hero background image — desktop only */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0 hidden md:block"
      >
        <Image src="/images/hero-bg.webp" alt="" fill priority sizes="100vw" className="object-cover" />
      </motion.div>

      <div className="absolute inset-0 z-1 pointer-events-none"
        style={{ background: "rgba(10,10,10,0.32)" }} />

      {/* Film grain */}
      <div className="absolute inset-0 z-4 pointer-events-none"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          opacity: 0.05,
          mixBlendMode: "overlay",
        }} />

      {/* ── Content ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-between md:justify-center w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-14 pt-32 pb-12.5 md:pt-28 md:pb-20 lg:pt-32">

        <div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-body inline-flex items-center gap-2 mb-6 sm:mb-8 rounded-full"
            style={{
              background: "rgba(249,115,22,0.06)",
              border: "1px solid rgba(249,115,22,0.18)",
              padding: "5px 14px",
              fontSize: 10,
              letterSpacing: "0.14em",
              color: "#f97316",
            }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#f97316] opacity-75 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#f97316]" />
            </span>
            {hero.badge}
          </motion.div>

          {/* ── MOBILE headline ── */}
          {(() => {
            const allWords = [
              ...hero.headline_line1.split(" "),
              ...(hero.headline_line2 ? hero.headline_line2.split(" ") : []),
            ];
            const mobileLines: string[] = [];
            let cur = "";
            allWords.forEach((w) => {
              cur = cur ? cur + " " + w : w;
              if (w.endsWith(".") || w.endsWith("!") || w.endsWith("?")) { mobileLines.push(cur); cur = ""; }
            });
            if (cur) mobileLines.push(cur);
            const sizes = ["3.9rem", "3.5rem", "3rem", "2.6rem"];
            const delays = [0.18, 0.30, 0.42, 0.54];
            return (
              <div className="md:hidden mb-6">
                <h2 className="font-heading font-black leading-[1.04] tracking-tight">
                  {mobileLines.map((line, i) => {
                    const lineWords = line.split(" ");
                    return (
                      <motion.span key={i}
                        className="block"
                        style={{ fontSize: sizes[i] ?? "2.4rem" }}
                        initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: delays[i] ?? 0.6, ease: [0.22, 1, 0.36, 1] }}>
                        {lineWords.map((w, wi) => (
                          <span key={wi} className={w === hero.headline_orange_word ? "text-[#f97316]" : "text-white"}>
                            {w}{wi < lineWords.length - 1 ? " " : ""}
                          </span>
                        ))}
                      </motion.span>
                    );
                  })}
                </h2>
              </div>
            );
          })()}

          {/* ── DESKTOP headline ── */}
          <h2
            className="hidden md:block font-heading font-black leading-[0.98] tracking-tight mb-5"
            style={{ fontSize: "clamp(3.6rem, 7.5vw, 8rem)" }}
          >
            <span className="block">
              <SplitText words={hero.headline_line1.split(" ")} orangeWord={hero.headline_orange_word} delay={0.18} />
            </span>
            {hero.headline_line2 && (
              <span className="block">
                <SplitText words={hero.headline_line2.split(" ")} orangeWord={hero.headline_orange_word} delay={0.54} />
              </span>
            )}
          </h2>

          {/* Rotating "We build ___" */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading font-extrabold text-white mb-6 sm:mb-8 flex flex-wrap items-center gap-x-3 tracking-tight"
            style={{ fontSize: "clamp(1.6rem, 3.6vw, 2.6rem)" }}
          >
            <span>We build</span>
            <RotatingWords words={hero.rotating_words} />
          </motion.div>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.75, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-[#eaeaec] mb-8 sm:mb-10 max-w-2xl font-normal md:font-bold text-[15px] md:text-[16px]"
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
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.113.549 4.1 1.508 5.83L.057 23.625a.75.75 0 0 0 .92.92l5.878-1.48A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.698 9.698 0 0 1-4.908-1.326l-.352-.21-3.638.916.944-3.553-.228-.365A9.706 9.706 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/></svg>
                  WhatsApp Us
                </motion.a>
              </BeamBorder>
            </motion.div>
          </motion.div>

          <MobileStats stats={hero.stats} />

          {/* Hero image — mobile only, shown below the content instead of as a background */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden relative mt-10 rounded-2xl overflow-hidden"
            style={{ aspectRatio: "16/10", border: "1px solid rgba(249,115,22,0.16)" }}
          >
            <Image src="/images/hero-bg.webp" alt="" fill sizes="100vw" className="object-cover" />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
