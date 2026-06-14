"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useAnimation, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const VP = { once: true, amount: 0.3 } as const;

/* ── Animated brand logo ─────────────────────────────────── */
function BrandReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const controls = useAnimation();
  const [isHovered, setIsHovered] = useState(false);

  // Play once when in view
  useEffect(() => {
    if (inView) {
      controls.start("animate");
    }
  }, [inView, controls]);

  const letterVariants: Variants = {
    initial: {
      y: -30,
      opacity: 0,
      rotateX: 90,
      filter: "blur(10px)",
    },
    animate: (custom: number) => ({
      y: 0,
      opacity: 1,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        delay: custom * 0.1,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
    hover: {
      scale: 1.05,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  const underlineVariants = {
    initial: { scaleX: 0, opacity: 0 },
    animate: {
      scaleX: 1,
      opacity: 1,
      transition: {
        duration: 0.7,
        delay: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const subtitleVariants = {
    initial: { opacity: 0, y: 15 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const glowVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: {
      opacity: [0, 0.5, 0.3],
      scale: [0.8, 1.2, 1],
      transition: {
        duration: 1.5,
        delay: 0.4,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <div
      ref={ref}
      className="flex flex-col items-center select-none relative"
      style={{ lineHeight: 1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background glow effect */}
      <motion.div
        variants={glowVariants}
        initial="initial"
        animate={controls}
        className="absolute inset-0 bg-gradient-to-b from-orange-500/20 via-transparent to-transparent rounded-full blur-3xl"
        style={{ width: "200%", height: "200%", top: "-50%", left: "-50%" }}
      />

      {/* Main logo container */}
      <motion.div
        className="relative flex items-baseline"
        animate={isHovered ? { scale: 1.02 } : { scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* Decorative line left */}
        <motion.div
          variants={underlineVariants}
          initial="initial"
          animate={controls}
          className="absolute -left-8 top-1/2 w-6 h-[2px] bg-gradient-to-r from-transparent to-orange-500/50"
          style={{ transform: "translateY(-50%)" }}
        />

        {/* M */}
        <motion.span
          variants={letterVariants}
          initial="initial"
          animate={controls}
          whileHover="hover"
          custom={0}
          className="font-heading font-black relative"
          style={{
            fontSize: "clamp(5rem, 11vw, 9rem)",
            lineHeight: 0.9,
            background: "linear-gradient(135deg, #f97316 0%, #fb923c 50%, #f97316 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 20px rgba(249, 115, 22, 0.3))",
          }}
        >
          M
          {/* Hover sparkle effect */}
          <motion.span
            className="absolute -top-1 -right-1 w-2 h-2 bg-orange-400 rounded-full"
            animate={
              isHovered
                ? {
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                    y: [-5, -15],
                  }
                : { opacity: 0 }
            }
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
          />
        </motion.span>

        {/* K */}
        <motion.span
          variants={letterVariants}
          initial="initial"
          animate={controls}
          whileHover="hover"
          custom={1}
          className="font-heading font-black relative"
          style={{
            fontSize: "clamp(5rem, 11vw, 9rem)",
            lineHeight: 0.9,
            background: "linear-gradient(135deg, #fb923c 0%, #f97316 50%, #ea580c 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 20px rgba(249, 115, 22, 0.3))",
          }}
        >
          K
          {/* Hover sparkle effect */}
          <motion.span
            className="absolute -top-1 -right-1 w-2 h-2 bg-orange-400 rounded-full"
            animate={
              isHovered
                ? {
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                    y: [-5, -15],
                  }
                : { opacity: 0 }
            }
            transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
          />
        </motion.span>

        {/* Decorative line right */}
        <motion.div
          variants={underlineVariants}
          initial="initial"
          animate={controls}
          className="absolute -right-8 top-1/2 w-6 h-[2px] bg-gradient-to-l from-transparent to-orange-500/50"
          style={{ transform: "translateY(-50%)" }}
        />
      </motion.div>

      {/* Animated underline */}
      <motion.div
        variants={underlineVariants}
        initial="initial"
        animate={controls}
        className="relative mt-1"
      >
        <div className="w-full h-[3px] bg-gradient-to-r from-transparent via-orange-500 to-transparent rounded-full" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-400 to-transparent rounded-full blur-sm"
          animate={
            isHovered
              ? {
                  opacity: [0.3, 0.8, 0.3],
                  scaleX: [1, 1.1, 1],
                }
              : {}
          }
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Digital subtitle */}
      <motion.span
        variants={subtitleVariants}
        initial="initial"
        animate={controls}
        className="font-heading font-black text-white relative mt-3"
        style={{
          fontSize: "clamp(1rem, 2.2vw, 1.5rem)",
          letterSpacing: "0.25em",
        }}
      >
        <span className="relative">
          Digital
          {/* Animated dot */}
          <motion.span
            className="absolute -right-3 top-0 w-1.5 h-1.5 bg-orange-500 rounded-full"
            animate={
              isHovered
                ? {
                    opacity: [1, 0.3, 1],
                    scale: [1, 1.5, 1],
                  }
                : {}
            }
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </span>
      </motion.span>

    </div>
  );
}

/* ── About section ───────────────────────────────────────── */
export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const sectionInView = useInView(sectionRef, { once: true, amount: 0.3 });

  // phase: "logo" → logo plays → "fadeout" → logo fades → "robot" → gif shown
  const [phase, setPhase] = useState<"logo" | "fadeout" | "robot">("logo");
  const [robotSrc, setRobotSrc] = useState<string | null>(null);
  const [robotLoaded, setRobotLoaded] = useState(false);

  useEffect(() => {
    if (!sectionInView) return;

    // Logo animation takes ~1.5s — start fade-out after it's done
    const t1 = setTimeout(() => {
      setPhase("fadeout");
      // Inject gif src immediately so it downloads during fade-out (500ms window)
      setRobotSrc("/images/hello-ai.gif");
    }, 1500);

    // After fade-out (500ms), switch container to robot
    const t2 = setTimeout(() => setPhase("robot"), 2000);

    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [sectionInView]);

  return (
    <section ref={sectionRef} className="relative bg-[#0a0a0a] py-14 md:py-20 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(249,115,22,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-14">
        <div className="flex flex-row gap-12 md:gap-20 items-center">
          {/* Left — logo animates, then cross-fades to robot gif (desktop only) */}
          <div className="hidden md:flex shrink-0 items-center justify-center w-52 md:w-64" style={{ minHeight: 320 }}>
            <div className="relative w-full h-full flex items-center justify-center">

              {/* Logo — fades out after animation completes */}
              <div
                style={{
                  position: phase === "robot" ? "absolute" : "relative",
                  opacity: phase === "logo" ? 1 : 0,
                  transition: "opacity 0.5s ease",
                  pointerEvents: "none",
                }}
              >
                <BrandReveal />
              </div>

              {/* Robot gif — fades in after logo fades out */}
              {robotSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={robotSrc}
                  alt="AI assistant"
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setRobotLoaded(true)}
                  style={{
                    width: "100%",
                    height: "320px",
                    objectFit: "contain",
                    opacity: robotLoaded && phase === "robot" ? 1 : 0,
                    transition: "opacity 0.6s ease",
                    position: phase === "robot" ? "relative" : "absolute",
                  }}
                />
              )}

            </div>
          </div>

          {/* Right — heading + text */}
          <div className="flex-1">
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ duration: 0.6, ease: EASE }}
              className="font-heading font-black leading-[1.04] tracking-tight mb-10"
              style={{ fontSize: "clamp(2.8rem, 5vw, 5.5rem)" }}
            >
              <span className="text-white">Who We </span>
              <span className="text-[#f97316]">Are.</span>
            </motion.h2>

            <div className="space-y-6">
              {[
                {
                  text: "MK Digital is a results-driven digital agency for businesses that want real growth not just a beautiful website. With 5+ years in web development and SEO, we build custom websites engineered to rank, convert, and scale.",
                  delay: 0.1,
                },
                {
                  text: "AI is reshaping how the world searches and we are ahead of it. We deliver AI-ready websites, Chatbots, and Management Systems optimised for ChatGPT, Claude, Gemini, and beyond. Every site we build is both SEO and AEO optimised.",
                  delay: 0.18,
                },
                {
                  text: "From launch day, we work alongside you capturing organic traffic through SEO and paid clicks through Google Ads. One agency. One goal. Your complete online growth.",
                  delay: 0.26,
                },
              ].map(({ text, delay }, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VP}
                  transition={{ duration: 0.6, delay, ease: EASE }}
                  className="font-body text-[#ffe9e9]"
                  style={{
                    fontSize: "clamp(14px, 1.4vw, 15.5px)",
                    lineHeight: 1.82,
                  }}
                >
                  {text}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}