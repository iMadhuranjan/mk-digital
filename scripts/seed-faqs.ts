import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const FAQSchema = new mongoose.Schema(
  { question: String, answer: String, sort_order: { type: Number, default: 0 },
    is_active: { type: Boolean, default: true }, is_deleted: { type: Boolean, default: false } },
  { timestamps: true }
);
const FAQ = mongoose.models.FAQ ?? mongoose.model("FAQ", FAQSchema);

const FAQS = [
  { question: "What services does MK Digital offer?", answer: "We specialize in web design & development, Shopify e-commerce, SEO & digital marketing, brand identity, and AI-powered solutions — everything your business needs to grow online, under one roof.", sort_order: 1 },
  { question: "How long does a typical project take?", answer: "A standard website takes 2–4 weeks. Complex e-commerce or custom platforms typically take 4–8 weeks. We always provide a clear timeline upfront — no surprises, ever.", sort_order: 2 },
  { question: "What does MK Digital charge for a website?", answer: "Our projects start from ₹25,000 for simple websites and scale with complexity. We offer flexible payment plans and 100% transparent pricing — zero hidden fees, guaranteed.", sort_order: 3 },
  { question: "Do you work with international clients?", answer: "Absolutely. We work with clients across India, UAE, UK, USA, and beyond. All communication and delivery is handled seamlessly online — no disruption to quality or timelines.", sort_order: 4 },
  { question: "Can you redesign my existing website?", answer: "Yes. We regularly take over existing websites, audit what's hurting conversions, and rebuild them to load faster and perform better — from day one.", sort_order: 5 },
  { question: "Do you provide support after launch?", answer: "Every project includes a 30-day post-launch support window. We also offer monthly retainer packages for ongoing updates, SEO, and performance monitoring.", sort_order: 6 },
  { question: "How do I get started with MK Digital?", answer: "Reach out via our contact form or WhatsApp. We'll schedule a free discovery call, understand your goals, and deliver a custom proposal within 24 hours.", sort_order: 7 },
  { question: "What sets MK Digital apart from other agencies?", answer: "We blend deep technical skill with genuine business understanding. Every project is custom-built — no templates, no shortcuts. Our success is measured by your results.", sort_order: 8 },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI!);
  console.log("Connected to MongoDB");
  const inserted = await FAQ.insertMany(FAQS.map((f) => ({ ...f, is_active: true, is_deleted: false })));
  console.log(`✓ Inserted ${inserted.length} FAQs`);
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
