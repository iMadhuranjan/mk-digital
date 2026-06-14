"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const VP   = { once: true, amount: 0.1 } as const;

const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};
const cardV = {
  hidden: { opacity: 0, y: 48 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

const SERVICES = [
  {
    title: "Web Design & Development",
    desc: "Custom websites engineered to rank, convert, and scale from day one.",
    features: ["Custom UI/UX design", "Mobile-first & lightning fast", "SEO-ready architecture"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M7 8l3 3-3 3" /><path d="M13 14h4" />
      </svg>
    ),
  },
  {
    title: "E-commerce Development",
    desc: "High-converting online stores built to sell 24/7 without limits.",
    features: ["Shopify & WooCommerce builds", "Secure payment integration", "Inventory & order management"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
    ),
  },
  {
    title: "SEO & AEO",
    desc: "Rank on Google and get cited by ChatGPT, Claude & Gemini.",
    features: ["Technical SEO audit & fixes", "AI answer optimisation (AEO)", "Monthly performance reports"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
        <path d="M11 8v6M8 11h6" />
      </svg>
    ),
  },
  {
    title: "Paid Advertising",
    desc: "ROI-driven Google & Meta campaigns that deliver qualified leads daily.",
    features: ["Google Ads management", "Meta (Instagram / Facebook) Ads", "A/B testing & optimisation"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: "AI Chatbots & Systems",
    desc: "Intelligent automation that works for your business around the clock.",
    features: ["Custom AI chatbots", "CRM & management systems", "Workflow automation"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        <path d="M8 10h.01M12 10h.01M16 10h.01" />
      </svg>
    ),
  },
  {
    title: "Social Media Marketing",
    desc: "Content strategy & community building that turns followers into paying clients.",
    features: ["Content creation & strategy", "Instagram, Facebook & LinkedIn", "Analytics & growth reports"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    ),
  },
];

/* ── Beam border button ──────────────────────────────────── */
function LearnMoreBtn() {
  return (
    <motion.div
      className="btn-beam self-start mt-6 p-px rounded-full inline-block"
      whileHover={{ scale: 1.12 }}
      transition={{ duration: 0.2 }}
      onMouseEnter={e => {
        const el = e.currentTarget;
        el.classList.remove("btn-beam");
        el.style.background = "rgba(249,115,22,0.85)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget;
        el.style.background = "";
        el.classList.add("btn-beam");
      }}
    >
      <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-[12px] tracking-[0.04em] text-[#f97316] bg-[#0c0c0c]">
        Learn More
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </motion.div>
  );
}

/* ── Glass tilt card ─────────────────────────────────────── */
function TiltCard({
  title, desc, features, icon, index,
}: {
  title: string; desc: string; features: string[]; icon: React.ReactNode; index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const num = String(index + 1).padStart(2, "0");

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width  - 0.5;
    const y = (e.clientY - top)  / height - 0.5;
    el.style.transform = `perspective(700px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px)`;
  };

  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform = "perspective(700px) rotateY(0deg) rotateX(0deg) translateY(0px)";
  };

  return (
    <motion.div variants={cardV} className="h-full">
      <div
        ref={ref}
        onMouseMove={onMove}
        className="group h-full relative flex flex-col p-7 rounded-2xl overflow-hidden"
        style={{
          background: "linear-gradient(150deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.02) 100%)",
          border: "1px solid rgba(255,255,255,0.09)",
          backdropFilter: "blur(20px) saturate(1.5)",
          WebkitBackdropFilter: "blur(20px) saturate(1.5)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
          transition: "transform 0.14s ease, border-color 0.35s ease, box-shadow 0.35s ease",
          transformStyle: "preserve-3d",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = "rgba(249,115,22,0.32)";
          e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(249,115,22,0.1), inset 0 1px 0 rgba(255,255,255,0.12)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)";
          e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)";
          onLeave();
        }}
      >
        {/* Top orange reveal line */}
        <div
          className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full pointer-events-none"
          style={{
            background: "linear-gradient(to right, #f97316, #fb923c)",
            transition: "width 0.45s cubic-bezier(0.22,1,0.36,1)",
          }}
        />

        {/* Faint number */}
        <span
          className="absolute top-5 right-6 font-heading font-black select-none pointer-events-none text-white/[0.055]"
          style={{ fontSize: "3.5rem", lineHeight: 1 }}
        >
          {num}
        </span>

        {/* Subtle corner glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 10% 0%, rgba(249,115,22,0.08) 0%, transparent 55%)",
            transition: "opacity 0.4s ease",
          }}
        />

        <div className="relative flex flex-col flex-1" style={{ transform: "translateZ(16px)" }}>
          {/* Icon */}
          <div
            className="w-11 h-11 mb-6 text-[#f97316] shrink-0"
            style={{ filter: "drop-shadow(0 0 10px rgba(249,115,22,0.55))" }}
          >
            {icon}
          </div>

          {/* Title */}
          <h3
            className="font-heading font-black text-white mb-3 leading-[1.15]"
            style={{ fontSize: "clamp(1.1rem, 1.45vw, 1.25rem)" }}
          >
            {title}
          </h3>

          {/* Description */}
          <p
            className="font-body text-white/55 mb-5"
            style={{ fontSize: "clamp(13px, 1vw, 14px)", lineHeight: 1.78 }}
          >
            {desc}
          </p>

          {/* Divider */}
          <div className="h-px mb-5 bg-white/[0.07]" />

          {/* Features */}
          <ul className="space-y-2.5 mb-auto">
            {features.map(f => (
              <li key={f} className="flex items-center gap-3">
                <span
                  className="shrink-0 w-[5px] h-[5px] rounded-full bg-[#f97316]"
                  style={{ boxShadow: "0 0 6px rgba(249,115,22,0.65)" }}
                />
                <span className="font-body text-white/50" style={{ fontSize: "13px" }}>
                  {f}
                </span>
              </li>
            ))}
          </ul>

          <LearnMoreBtn />
        </div>
      </div>
    </motion.div>
  );
}

/* ── Section ─────────────────────────────────────────────── */
export function Services() {
  return (
    <section className="relative bg-[#0a0a0a] pt-14 pb-8 md:py-20 overflow-hidden">
      {/* <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 45% at 50% 0%, rgba(249,115,22,0.06) 0%, transparent 68%)",
        }}
      /> */}

      <div className="relative z-10 max-w-7xl mx-auto px-3">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VP}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-14 md:mb-16 px-4"
        >
          <p
            className="font-body uppercase text-white/25 mb-3"
            style={{ fontSize: "10px", letterSpacing: "0.25em" }}
          >
            What we offer
          </p>
          <h2
            className="font-heading font-black leading-[1.04] tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 5vw, 5.5rem)" }}
          >
            <span className="text-white">What We </span>
            <span className="text-[#f97316]">Do.</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 items-stretch"
          variants={containerV}
          initial="hidden"
          whileInView="show"
          viewport={VP}
        >
          {SERVICES.map((s, i) => (
            <TiltCard key={s.title} {...s} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
