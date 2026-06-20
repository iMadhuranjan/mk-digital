import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const schema = new mongoose.Schema(
  { title: String, subtitle: String, desc: String, extra_desc: String,
    tags: [String], img: String, sort_order: { type: Number, default: 0 },
    is_active: { type: Boolean, default: true }, is_deleted: { type: Boolean, default: false } },
  { timestamps: true }
);
const ProcessStep = mongoose.models.ProcessStep ?? mongoose.model("ProcessStep", schema);

const STEPS = [
  {
    title: "Discovery",
    subtitle: "We listen before we build.",
    desc: "We start by deeply understanding your business, your audience, and the competitive landscape. Through focused discovery sessions we map your current digital presence, identify growth gaps, and define what success looks like for you.",
    extra_desc: "Nothing is assumed. Every campaign, every page, every decision is rooted in verified data and real market insight — not best guesses.",
    tags: ["Business Audit", "Audience Research", "Competitor Analysis"],
    img: "/images/icons/1.webp",
    sort_order: 1,
  },
  {
    title: "Strategy",
    subtitle: "Your custom digital roadmap.",
    desc: "Based on what we learn, we craft a precise roadmap aligned to your goals — right channels, right message, right timeline. From channel selection and budget allocation to KPI setting, every element is built to maximise ROI.",
    extra_desc: "You get a clear, actionable plan with milestones you can hold us to — not a generic template that could belong to any business.",
    tags: ["Goal Mapping", "Channel Strategy", "Budget Planning"],
    img: "/images/icons/2.webp",
    sort_order: 2,
  },
  {
    title: "Build",
    subtitle: "Crafted with precision.",
    desc: "Our team designs and builds your digital assets — fast, pixel-perfect, and performance-first. Every decision prioritises conversion, every line of code is optimised for speed, and every page is built to rank on Google from day one.",
    extra_desc: "Whether it's a full website, a landing page, or a campaign set — we build it to represent your brand at its absolute best.",
    tags: ["UI / UX Design", "Performance Dev", "SEO Architecture"],
    img: "/images/icons/3.webp",
    sort_order: 3,
  },
  {
    title: "Launch & Grow",
    subtitle: "We don't just ship — we scale.",
    desc: "After launch we monitor results in real time, run continuous optimisations, and make data-driven improvements every month. You receive clear, honest performance reports with forward-looking next steps.",
    extra_desc: "The best digital results compound — and we're with you every step of the way to make sure they do, month after month.",
    tags: ["Live Monitoring", "Monthly Reports", "Continuous Growth"],
    img: "/images/icons/4.webp",
    sort_order: 4,
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI!);
  console.log("Connected to MongoDB");
  const inserted = await ProcessStep.insertMany(
    STEPS.map((s) => ({ ...s, is_active: true, is_deleted: false }))
  );
  console.log(`✓ Inserted ${inserted.length} process steps`);
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
