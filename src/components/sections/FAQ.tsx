"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const FAQS = [
  {
    q: "What services does MK Digital offer?",
    a: "We specialize in web design & development, Shopify e-commerce, SEO & digital marketing, brand identity, and AI-powered solutions — everything your business needs to grow online, under one roof.",
  },
  {
    q: "How long does a typical project take?",
    a: "A standard website takes 2–4 weeks. Complex e-commerce or custom platforms typically take 4–8 weeks. We always provide a clear timeline upfront — no surprises, ever.",
  },
  {
    q: "What does MK Digital charge for a website?",
    a: "Our projects start from ₹25,000 for simple websites and scale with complexity. We offer flexible payment plans and 100% transparent pricing — zero hidden fees, guaranteed.",
  },
  {
    q: "Do you work with international clients?",
    a: "Absolutely. We work with clients across India, UAE, UK, USA, and beyond. All communication and delivery is handled seamlessly online — no disruption to quality or timelines.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We regularly take over existing websites, audit what's hurting conversions, and rebuild them to load faster and perform better — from day one.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Every project includes a 30-day post-launch support window. We also offer monthly retainer packages for ongoing updates, SEO, and performance monitoring.",
  },
  {
    q: "How do I get started with MK Digital?",
    a: "Reach out via our contact form or WhatsApp. We'll schedule a free discovery call, understand your goals, and deliver a custom proposal within 24 hours.",
  },
  {
    q: "What sets MK Digital apart from other agencies?",
    a: "We blend deep technical skill with genuine business understanding. Every project is custom-built — no templates, no shortcuts. Our success is measured by your results.",
  },
];

const COL_A = FAQS.slice(0, 4);
const COL_B = FAQS.slice(4, 8);

function PlusIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <motion.div
      animate={{ rotate: isOpen ? 45 : 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      style={{
        width: 28,
        height: 28,
        borderRadius: "50%",
        border: `1.5px solid ${isOpen ? "rgba(249,115,22,0.6)" : "rgba(255,255,255,0.12)"}`,
        background: isOpen ? "rgba(249,115,22,0.12)" : "rgba(255,255,255,0.04)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transition: "border-color 0.26s ease, background 0.26s ease",
      }}
    >
      <svg width={10} height={10} viewBox="0 0 10 10" fill="none">
        <line x1="5" y1="0.5" x2="5" y2="9.5" stroke={isOpen ? "#f97316" : "rgba(255,255,255,0.55)"} strokeWidth="1.5" strokeLinecap="round" style={{ transition: "stroke 0.22s" }} />
        <line x1="0.5" y1="5" x2="9.5" y2="5" stroke={isOpen ? "#f97316" : "rgba(255,255,255,0.55)"} strokeWidth="1.5" strokeLinecap="round" style={{ transition: "stroke 0.22s" }} />
      </svg>
    </motion.div>
  );
}

function FAQItem({
  item,
  globalIndex,
  colIndex,
  isOpen,
  onClick,
}: {
  item: { q: string; a: string };
  globalIndex: number;
  colIndex: number;
  isOpen: boolean;
  onClick: () => void;
}) {
  const [hov, setHov] = useState(false);
  const num = String(globalIndex + 1).padStart(2, "0");

  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, ease: EASE, delay: colIndex * 0.06 }}
      style={{ marginBottom: 10 }}
    >
      <div
        onClick={onClick}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          position: "relative",
          borderRadius: 14,
          padding: "clamp(14px,1.8vw,22px) clamp(14px,2vw,24px)",
          background: isOpen
            ? "linear-gradient(145deg, rgba(249,115,22,0.07) 0%, rgba(16,15,15,0.98) 100%)"
            : hov
            ? "rgba(255,255,255,0.024)"
            : "rgba(255,255,255,0.017)",
          border: `1px solid ${
            isOpen
              ? "rgba(249,115,22,0.35)"
              : hov
              ? "rgba(249,115,22,0.14)"
              : "rgba(255,255,255,0.07)"
          }`,
          boxShadow: isOpen ? "0 6px 24px rgba(249,115,22,0.07), inset 0 1px 0 rgba(249,115,22,0.08)" : "none",
          transition: "background 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease",
          cursor: "pointer",
          overflow: "hidden",
        }}
      >
        {/* Left orange accent bar */}
        <motion.div
          animate={{ scaleY: isOpen ? 1 : 0, opacity: isOpen ? 1 : 0 }}
          initial={{ scaleY: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE }}
          style={{
            position: "absolute",
            left: 0,
            top: "10%",
            bottom: "10%",
            width: 3,
            borderRadius: "0 3px 3px 0",
            background: "linear-gradient(to bottom, #fb923c, #f97316)",
            transformOrigin: "top",
          }}
        />

        {/* Question row */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, position: "relative", zIndex: 1 }}>
          {/* Number badge */}
          <span
            className="font-body"
            style={{
              fontSize: "clamp(8px, 0.85vw, 10px)",
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: isOpen ? "#f97316" : "rgba(255,255,255,0.22)",
              flexShrink: 0,
              paddingTop: 2,
              transition: "color 0.26s ease",
              minWidth: "clamp(18px, 1.5vw, 22px)",
            }}
          >
            {num}
          </span>

          {/* Question text */}
          <p
            className="font-heading font-semibold"
            style={{
              fontSize: "clamp(13.5px, 1.25vw, 15px)",
              lineHeight: 1.48,
              color: isOpen ? "#ffffff" : hov ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.82)",
              flex: 1,
              transition: "color 0.22s ease",
            }}
          >
            {item.q}
          </p>

          <PlusIcon isOpen={isOpen} />
        </div>

        {/* Expandable answer */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              style={{ overflow: "hidden", position: "relative", zIndex: 1 }}
            >
              <p
                className="font-body"
                style={{
                  fontSize: "clamp(13px, 1.15vw, 13.5px)",
                  lineHeight: 1.8,
                  color: "rgba(255,255,255,0.68)",
                  paddingTop: 12,
                  paddingLeft: "clamp(18px, 1.5vw, 22px)",
                  paddingRight: 4,
                }}
              >
                {item.a}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section
      style={{
        background: "#0a0a0a",
        padding: "clamp(80px,10vw,140px) clamp(20px,7vw,96px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient top glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "5%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "65%",
          height: "55%",
          background: "radial-gradient(ellipse at 50% 20%, rgba(249,115,22,0.05) 0%, transparent 65%)",
          filter: "blur(48px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div style={{ maxWidth: 1260, margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.62, ease: EASE }}
          style={{ textAlign: "center", marginBottom: "clamp(40px,6.5vw,80px)" }}
        >
          <p
            className="font-body uppercase"
            style={{ fontSize: 9, letterSpacing: "0.38em", color: "rgba(255,255,255,0.28)", marginBottom: 16 }}
          >
            Frequently Asked
          </p>

          <h2
            className="font-heading font-black leading-[1.06] tracking-tight"
            style={{ fontSize: "clamp(1.9rem,5vw,4.8rem)" }}
          >
            <span style={{ color: "#fff" }}>Got questions?</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #fb923c 0%, #f97316 55%, #ea580c 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              We&apos;ve got answers.
            </span>
          </h2>
        </motion.div>

        {/* Two-column grid — 1 col mobile, 2 cols desktop */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{
            gap: "0 clamp(10px,2.5vw,36px)",
            alignItems: "start",
          }}
        >
          <div>
            {COL_A.map((item, i) => (
              <FAQItem
                key={i}
                item={item}
                globalIndex={i}
                colIndex={i}
                isOpen={open === i}
                onClick={() => toggle(i)}
              />
            ))}
          </div>
          <div>
            {COL_B.map((item, i) => (
              <FAQItem
                key={i + 4}
                item={item}
                globalIndex={i + 4}
                colIndex={i}
                isOpen={open === i + 4}
                onClick={() => toggle(i + 4)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
