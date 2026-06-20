import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const schema = new mongoose.Schema(
  { badge: String, headline_line1: String, headline_line2: String,
    headline_orange_word: String, subtext: String,
    primary_btn_label: String, primary_btn_href: String,
    whatsapp_link: String, stats: [{ value: Number, suffix: String, label: String }] },
  { timestamps: true }
);
const HeroContent = mongoose.models.HeroContent ?? mongoose.model("HeroContent", schema);

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI!);
  await HeroContent.deleteMany({});
  await HeroContent.create({
    badge:                "DIGITAL MARKETING AGENCY ✦",
    headline_line1:       "We Build. We Rank.",
    headline_line2:       "We Grow.",
    headline_orange_word: "Rank.",
    subtext:              "Your website should be your best salesperson. We build high-converting websites that attract customers and turn traffic into revenue. More than a website. A growth engine for your business. Built to rank, designed to convert, and optimized to scale.",
    primary_btn_label:    "See Our Work",
    primary_btn_href:     "#projects",
    whatsapp_link:        "",
    stats: [
      { value: 10, suffix: "+", label: "Happy Clients" },
      { value: 23, suffix: "+", label: "Projects Done" },
      { value: 2,  suffix: "+", label: "Yrs Experience" },
    ],
  });
  console.log("✓ Hero content seeded");
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
