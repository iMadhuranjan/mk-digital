import { NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { Project } from "@/src/admin/models/Project";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

/* ─────────────────────────────────────────────────────────────
   Sample projects — shows the PROPER way to add a project.
   Uses upsert: if slug already exists → skip (never overwrites
   your real projects). Only creates if slug is new.
───────────────────────────────────────────────────────────── */
const SAMPLE_PROJECTS = [
  /* ── 1. SEO + Website project ───────────────────────────── */
  {
    slug: "rajwada-spices-seo-website",
    title: "Rajwada Spices — SEO & Web Redesign",
    categories: ["Website", "SEO"],
    tagline: "Took a local spice brand from page 5 to position #1 on Google in 4 months.",
    about: "Rajwada Spices is a 30-year-old family-run spice business in Indore that was losing customers to newer online competitors. Their old website was slow, not mobile-friendly, and had zero SEO presence.\n\nWe redesigned their website from scratch — mobile-first, fast-loading, and built around the keywords their customers were already searching. Simultaneously we ran a 4-month SEO campaign targeting high-intent terms like 'buy whole spices online India' and 'pure masala brand Indore'.\n\nThe results: #1 on Google for 6 target keywords, 340% increase in organic traffic, and a 28% jump in direct online orders — all without any paid advertising.",
    images: [],
    featured_image: "",
    tech_stack: ["Technical SEO", "Core Web Vitals", "Schema Markup", "Google Search Console", "Local SEO", "Next.js"],
    results: [
      { value: "#1", label: "Google Ranking" },
      { value: "340%", label: "Organic Traffic Growth" },
      { value: "28%", label: "More Online Orders" },
      { value: "4mo", label: "To First Page" },
    ],
    live_url: "",
    is_published: false,
    is_featured: false,
    order: 10,
  },

  /* ── 2. E-commerce project ──────────────────────────────── */
  {
    slug: "urbanthreads-ecommerce",
    title: "UrbanThreads — Fashion E-commerce Store",
    categories: ["Ecommerce"],
    tagline: "Built a full-stack Shopify store for a D2C fashion brand — live in 5 weeks, ₹8L in sales in month one.",
    about: "UrbanThreads is a homegrown streetwear brand from Mumbai targeting Gen Z buyers. They had great products but were selling only on Instagram DMs — losing sales to payment friction and no inventory tracking.\n\nWe built them a custom Shopify store with a bold, mobile-first design that matched their brand identity. We integrated Razorpay (UPI + cards), set up automated WhatsApp order confirmations, abandoned cart recovery, and connected everything to a clean admin panel.\n\nLaunched in 5 weeks. In their first month, they processed ₹8 lakhs in orders with a 4.2% conversion rate — more than double the industry average for D2C fashion.",
    images: [],
    featured_image: "",
    tech_stack: ["Shopify", "Razorpay", "WhatsApp Business API", "Google Analytics 4", "Meta Pixel", "Conversion Rate Optimisation"],
    results: [
      { value: "₹8L", label: "Month 1 Revenue" },
      { value: "4.2%", label: "Conversion Rate" },
      { value: "5wk", label: "Time to Launch" },
      { value: "2.1s", label: "Page Load Time" },
    ],
    live_url: "",
    is_published: false,
    is_featured: false,
    order: 11,
  },

  /* ── 3. Local SEO project ───────────────────────────────── */
  {
    slug: "dr-mehta-clinic-local-seo",
    title: "Dr. Mehta's Clinic — Local SEO Dominance",
    categories: ["SEO"],
    tagline: "A dermatology clinic went from invisible online to 120+ monthly appointment bookings from Google.",
    about: "Dr. Mehta runs a well-regarded dermatology clinic in Pune but had no online presence. Patients were finding competitors first on Google and the clinic had no Google Business Profile, no reviews, and a broken website.\n\nWe started with a full local SEO audit and built from the ground up: optimised Google Business Profile, local keyword targeting for 'dermatologist in Pune' and 15 related terms, on-page optimisation, and a review generation strategy.\n\nWithin 6 months, the clinic appeared in the Google Local Pack (top 3 map results) for all primary keywords and went from 0 to 120+ appointment bookings per month sourced directly from Google — with no paid ads.",
    images: [],
    featured_image: "",
    tech_stack: ["Local SEO", "Google Business Profile", "Review Management", "Citation Building", "AEO", "Google Analytics"],
    results: [
      { value: "120+", label: "Monthly Bookings from Google" },
      { value: "Top 3", label: "Google Maps Pack" },
      { value: "6mo", label: "To Full Results" },
      { value: "0", label: "Ad Spend Required" },
    ],
    live_url: "",
    is_published: false,
    is_featured: false,
    order: 12,
  },

  /* ── 4. Website + Branding project ─────────────────────── */
  {
    slug: "verdant-realty-website-branding",
    title: "Verdant Realty — Brand Identity & Website",
    categories: ["Website", "Branding"],
    tagline: "Complete brand identity and website for a premium real estate firm launching in Bangalore.",
    about: "Verdant Realty is a new premium residential real estate firm in Bangalore. They needed a brand that conveyed trust, sophistication, and quality — and a website that would convert high-intent buyers visiting from referrals and ads.\n\nWe developed their full brand identity from scratch: logo, colour system, typography, stationery, and brand guidelines. Then we built a website that reflected the premium positioning — smooth animations, property showcase with 3D floor plan viewer, WhatsApp integration for quick enquiries, and a CRM-connected lead form.\n\nThe site launched to a 6.8% lead conversion rate on referral traffic and the client reported that visitors consistently commented on how 'premium' the brand felt versus competitors.",
    images: [],
    featured_image: "",
    tech_stack: ["Brand Identity", "Next.js", "Framer Motion", "CRM Integration", "WhatsApp API", "Lead Generation"],
    results: [
      { value: "6.8%", label: "Lead Conversion Rate" },
      { value: "100%", label: "Custom Brand from Scratch" },
      { value: "3wk", label: "Brand Identity Delivered" },
      { value: "4wk", label: "Website Live" },
    ],
    live_url: "",
    is_published: false,
    is_featured: false,
    order: 13,
  },
];

export async function POST() {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();
  const results = [];

  for (const p of SAMPLE_PROJECTS) {
    try {
      const existing = await Project.findOne({ slug: p.slug, is_deleted: false });
      if (existing) {
        results.push({ slug: p.slug, status: "skipped — already exists" });
      } else {
        await Project.create(p);
        results.push({ slug: p.slug, status: "created" });
      }
    } catch (e: any) {
      results.push({ slug: p.slug, status: "error", error: e?.message });
    }
  }

  return NextResponse.json({ ok: true, results });
}
