import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const schema = new mongoose.Schema(
  { name: String, icon: String, row: { type: Number, enum: [1, 2], default: 1 },
    sort_order: { type: Number, default: 0 },
    is_active: { type: Boolean, default: true }, is_deleted: { type: Boolean, default: false } },
  { timestamps: true }
);
const TechItem = mongoose.models.TechItem ?? mongoose.model("TechItem", schema);

// Real brand color by default. Pure-black brand marks (Next.js, Vercel) stay
// white — otherwise they're invisible against the site's near-black background.
const si      = (slug: string) => `https://cdn.simpleicons.org/${slug}`;
const siWhite = (slug: string) => `https://cdn.simpleicons.org/${slug}/ffffff`;

const ITEMS = [
  { name: "HTML5",        icon: si("html5"),       row: 1, sort_order: 1 },
  { name: "CSS3",         icon: si("css3"),         row: 1, sort_order: 2 },
  { name: "JavaScript",   icon: si("javascript"),   row: 1, sort_order: 3 },
  { name: "React",        icon: si("react"),        row: 1, sort_order: 4 },
  { name: "Next.js",      icon: siWhite("nextdotjs"), row: 1, sort_order: 5 },
  { name: "Tailwind CSS", icon: si("tailwindcss"),  row: 1, sort_order: 6 },
  { name: "TypeScript",   icon: si("typescript"),   row: 1, sort_order: 7 },
  { name: "WordPress",    icon: si("wordpress"),    row: 2, sort_order: 1 },
  { name: "Node.js",      icon: si("nodedotjs"),    row: 2, sort_order: 2 },
  { name: "AI / OpenAI",  icon: si("openai"),       row: 2, sort_order: 3 },
  { name: "Shopify",      icon: si("shopify"),      row: 2, sort_order: 4 },
  { name: "SEO",          icon: si("semrush"),      row: 2, sort_order: 5 },
  { name: "WooCommerce",  icon: si("woocommerce"),  row: 2, sort_order: 6 },
  { name: "Figma",        icon: si("figma"),        row: 2, sort_order: 7 },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI!);
  console.log("Connected to MongoDB");
  const inserted = await TechItem.insertMany(
    ITEMS.map((i) => ({ ...i, is_active: true, is_deleted: false }))
  );
  console.log(`✓ Inserted ${inserted.length} tech items`);
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
