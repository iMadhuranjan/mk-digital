import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const ServiceSchema = new mongoose.Schema(
  { title: String, desc: String, features: [String], icon: String,
    sort_order: { type: Number, default: 0 },
    is_active: { type: Boolean, default: true }, is_deleted: { type: Boolean, default: false } },
  { timestamps: true }
);
const Service = mongoose.models.Service ?? mongoose.model("Service", ServiceSchema);

const SERVICES = [
  {
    title: "Web Design & Development",
    desc: "Custom websites engineered to rank, convert, and scale from day one.",
    features: ["Custom UI/UX design", "Mobile-first & lightning fast", "SEO-ready architecture"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 8l3 3-3 3"/><path d="M13 14h4"/></svg>`,
    sort_order: 1,
  },
  {
    title: "E-commerce Development",
    desc: "High-converting online stores built to sell 24/7 without limits.",
    features: ["Shopify & WooCommerce builds", "Secure payment integration", "Inventory & order management"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>`,
    sort_order: 2,
  },
  {
    title: "SEO & AEO",
    desc: "Rank on Google and get cited by ChatGPT, Claude & Gemini.",
    features: ["Technical SEO audit & fixes", "AI answer optimisation (AEO)", "Monthly performance reports"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>`,
    sort_order: 3,
  },
  {
    title: "Paid Advertising",
    desc: "ROI-driven Google & Meta campaigns that deliver qualified leads daily.",
    features: ["Google Ads management", "Meta (Instagram / Facebook) Ads", "A/B testing & optimisation"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    sort_order: 4,
  },
  {
    title: "AI Chatbots & Systems",
    desc: "Intelligent automation that works for your business around the clock.",
    features: ["Custom AI chatbots", "CRM & management systems", "Workflow automation"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></svg>`,
    sort_order: 5,
  },
  {
    title: "Social Media Marketing",
    desc: "Content strategy & community building that turns followers into paying clients.",
    features: ["Content creation & strategy", "Instagram, Facebook & LinkedIn", "Analytics & growth reports"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    sort_order: 6,
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI!);
  console.log("Connected to MongoDB");
  const inserted = await Service.insertMany(SERVICES.map((s) => ({ ...s, is_active: true, is_deleted: false })));
  console.log(`✓ Inserted ${inserted.length} services`);
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
