import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "./dbConnect";
import { AboutContent } from "@/src/admin/models/AboutContent";

export interface AboutData {
  heading_white:  string;
  heading_orange: string;
  paragraphs:     string[];
  image:          string;
  cta_text:       string;
  cta_link:       string;
}

const FALLBACK: AboutData = {
  heading_white:  "Who We ",
  heading_orange: "Are.",
  paragraphs: [
    "MK Digital is a results-driven digital agency for businesses that want real growth — not just a beautiful website. With 5+ years in web development and SEO, we build custom websites engineered to rank, convert, and scale.",
    "AI is reshaping how the world searches and we are ahead of it. We deliver AI-ready websites, Chatbots, and Management Systems optimised for ChatGPT, Claude, Gemini, and beyond. Every site we build is both SEO and AEO optimised.",
    "From launch day, we work alongside you — capturing organic traffic through SEO and paid clicks through Google Ads. One agency. One goal. Your complete online growth.",
  ],
  image: "/images/about.webp",
  cta_text: "",
  cta_link: "",
};

export async function getAbout(): Promise<AboutData> {
  noStore();
  try {
    await dbConnect();
    const doc = await AboutContent.findOne().lean() as any;
    if (!doc) return FALLBACK;
    return {
      heading_white:  doc.heading_white  || FALLBACK.heading_white,
      heading_orange: doc.heading_orange || FALLBACK.heading_orange,
      paragraphs:     doc.paragraphs?.length ? doc.paragraphs : FALLBACK.paragraphs,
      image:          doc.image || FALLBACK.image,
      cta_text:       doc.cta_text ?? "",
      cta_link:       doc.cta_link ?? "",
    };
  } catch {
    return FALLBACK;
  }
}
