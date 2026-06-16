"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const si = (slug: string) => `https://cdn.simpleicons.org/${slug}/ffffff`;

const ROW1 = [
  { name: "HTML5",        icon: si("html5")       },
  { name: "CSS3",         icon: si("css3")        },
  { name: "JavaScript",   icon: si("javascript")  },
  { name: "React",        icon: si("react")       },
  { name: "Next.js",      icon: si("nextdotjs")   },
  { name: "Tailwind CSS", icon: si("tailwindcss") },
  { name: "TypeScript",   icon: si("typescript")  },
];

const ROW2 = [
  { name: "WordPress",   icon: si("wordpress")          },
  { name: "Node.js",     icon: si("nodedotjs")          },
  { name: "AI / OpenAI", icon: si("openai")             },
  { name: "Shopify",     icon: si("shopify")            },
  { name: "SEO",         icon: si("semrush")            },
  { name: "WooCommerce", icon: si("woocommerce")        },
  { name: "Figma",       icon: si("figma")              },
];

function TechBadge({ name, icon }: { name: string; icon: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="shrink-0 select-none"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        margin: "0 10px",
        padding: "15px 28px",
        position: "relative",
        overflow: "hidden",
        borderRadius: 14,
        background: "linear-gradient(135deg,rgba(22,18,14,0.96) 0%,rgba(14,11,8,0.96) 100%)",
        border: `1px solid ${hovered ? "rgba(249,115,22,0.9)" : "rgba(249,115,22,0.2)"}`,
        boxShadow: hovered
          ? "0 0 0 4px rgba(249,115,22,0.10), 0 0 50px rgba(249,115,22,0.30), 0 2px 0 rgba(255,255,255,0.08) inset"
          : "0 2px 0 rgba(255,255,255,0.04) inset, 0 4px 20px rgba(0,0,0,0.28)",
        transform: hovered ? "translateY(-5px) scale(1.03)" : "translateY(0) scale(1)",
        transition:
          "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.28s cubic-bezier(0.34,1.56,0.64,1)",
        cursor: "default",
      }}
    >


      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={icon}
        alt={name}
        width={32}
        height={32}
        style={{
          width: 32,
          height: 32,
          objectFit: "contain",
          flexShrink: 0,
          position: "relative",
          zIndex: 1,
          opacity: hovered ? 1 : 0.85,
          filter: hovered ? "drop-shadow(0 0 6px rgba(249,115,22,0.5))" : "none",
          transition: "opacity 0.25s ease, filter 0.25s ease",
        }}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
        }}
      />

      {/* text — hidden on mobile, visible on md+ */}
      <span
        className="font-body font-semibold whitespace-nowrap hidden md:block"
        style={{
          fontSize: 14,
          letterSpacing: "0.02em",
          position: "relative",
          zIndex: 1,
          color: hovered ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.78)",
          transition: "color 0.25s ease",
        }}
      >
        {name}
      </span>
    </div>
  );
}

function MarqueeRow({ items, reverse }: { items: typeof ROW1; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    /* padding-block creates space for the hover lift + glow; negative margin keeps layout tight */
    <div
      className="overflow-hidden w-full"
      style={{ paddingBlock: "20px", marginBlock: "-20px" }}
    >
      <div className={reverse ? "marquee-track-rev" : "marquee-track"}>
        {doubled.map((item, i) => (
          <TechBadge key={`${item.name}-${i}`} {...item} />
        ))}
      </div>
    </div>
  );
}

export function TechStack() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "#080808", paddingTop: "96px", paddingBottom: "108px" }}
    >
      {/* Left / right fade masks */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10"
        style={{ width: "10%", background: "linear-gradient(to right,#080808,transparent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10"
        style={{ width: "10%", background: "linear-gradient(to left,#080808,transparent)" }}
      />

      {/* Ambient orange glow behind the rows */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 z-0"
        style={{
          bottom: "18%",
          transform: "translateX(-50%)",
          width: "65%",
          height: "260px",
          background:
            "radial-gradient(ellipse at center,rgba(249,115,22,0.11) 0%,rgba(249,115,22,0.04) 50%,transparent 75%)",
          filter: "blur(18px)",
        }}
      />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center px-5"
        style={{ marginBottom: "clamp(36px, 5vw, 68px)" }}
      >
        <p
          className="font-body uppercase text-white/30 mb-4"
          style={{ fontSize: 9, letterSpacing: "0.38em" }}
        >
          What we build with
        </p>
        <h2
          className="font-heading font-black leading-[1.04] tracking-tight"
          style={{ fontSize: "clamp(1.8rem, 5.5vw, 5.5rem)" }}
        >
          <span className="text-white">Our </span>
          <span style={{ color: "#f97316" }}>Tech Stack</span>
        </h2>
      </motion.div>

      {/* Marquee rows */}
      <div className="relative z-10 flex flex-col gap-4">
        <MarqueeRow items={ROW1} />
        <MarqueeRow items={ROW2} reverse />
      </div>
    </section>
  );
}
