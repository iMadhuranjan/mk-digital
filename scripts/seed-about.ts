import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const schema = new mongoose.Schema(
  { heading_white: String, heading_orange: String, paragraphs: [String], cta_text: String, cta_link: String },
  { timestamps: true }
);
const AboutContent = mongoose.models.AboutContent ?? mongoose.model("AboutContent", schema);

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI!);
  await AboutContent.deleteMany({});
  await AboutContent.create({
    heading_white:  "Who We ",
    heading_orange: "Are.",
    paragraphs: [
      "MK Digital is a results-driven digital agency for businesses that want real growth — not just a beautiful website. With 5+ years in web development and SEO, we build custom websites engineered to rank, convert, and scale.",
      "AI is reshaping how the world searches and we are ahead of it. We deliver AI-ready websites, Chatbots, and Management Systems optimised for ChatGPT, Claude, Gemini, and beyond. Every site we build is both SEO and AEO optimised.",
      "From launch day, we work alongside you — capturing organic traffic through SEO and paid clicks through Google Ads. One agency. One goal. Your complete online growth.",
    ],
    cta_text: "",
    cta_link: "",
  });
  console.log("✓ About content seeded");
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
