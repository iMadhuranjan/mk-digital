import mongoose from "mongoose";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const TestimonialSchema = new mongoose.Schema(
  {
    quote:      String,
    name:       String,
    role:       String,
    photo:      { type: String, default: "" },
    accent:     { type: String, default: "#f97316" },
    is_active:  { type: Boolean, default: true },
    is_deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Testimonial =
  mongoose.models.Testimonial ?? mongoose.model("Testimonial", TestimonialSchema);

const SLIDES = [
  {
    quote: "MK Digital completely transformed our e-commerce. Revenue jumped 180% in the first 90 days. Their work is beyond anything we imagined possible.",
    name: "Raj Sharma",
    role: "CEO, FashionHub India",
    photo: "https://i.pravatar.cc/800?img=11",
    accent: "#f97316",
  },
  {
    quote: "From page 5 to position 1 on Google for every keyword in just 3 months. The SEO strategy they built is unlike anything we have experienced before.",
    name: "Priya Kapoor",
    role: "Director, MediCare Clinic",
    photo: "https://i.pravatar.cc/800?img=47",
    accent: "#fb923c",
  },
  {
    quote: "Our Shopify redesign delivered 220% more revenue in two months. Best investment we have ever made — without a single doubt.",
    name: "David Chen",
    role: "Owner, StyleBox",
    photo: "https://i.pravatar.cc/800?img=15",
    accent: "#f97316",
  },
  {
    quote: "Delivered ahead of schedule and exceeded every expectation. Our conversion rate doubled in the first two weeks. Truly an exceptional team.",
    name: "Emma Thompson",
    role: "Managing Director, LuxeConsult",
    photo: "https://i.pravatar.cc/800?img=45",
    accent: "#fb923c",
  },
  {
    quote: "They understood our brand vision from the very first call and built exactly what we imagined — then made it even better.",
    name: "Sarah Williams",
    role: "CMO, ExportBridge Global",
    photo: "https://i.pravatar.cc/800?img=38",
    accent: "#f97316",
  },
  {
    quote: "Our platform has been flawless since launch. Professional, talented, and genuinely invested in your success as a business.",
    name: "Neha Singh",
    role: "CEO, PropertyKing",
    photo: "https://i.pravatar.cc/800?img=51",
    accent: "#fb923c",
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI!);
  console.log("Connected to MongoDB");

  const inserted = await Testimonial.insertMany(
    SLIDES.map((s) => ({ ...s, is_active: true, is_deleted: false }))
  );
  console.log(`✓ Inserted ${inserted.length} testimonials`);

  await mongoose.disconnect();
}

seed().catch((e) => { console.error(e); process.exit(1); });
