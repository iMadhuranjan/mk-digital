import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "./dbConnect";
import { HeroContent } from "@/src/admin/models/HeroContent";

export interface HeroStat { value: number; suffix: string; label: string; }
export interface HeroData {
  badge:                string;
  headline_line1:       string;
  headline_line2:       string;
  headline_orange_word: string;
  subtext:              string;
  rotating_words:       string[];
  primary_btn_label:    string;
  primary_btn_href:     string;
  whatsapp_link:        string;
  stats:                HeroStat[];
}

const FALLBACK: HeroData = {
  badge:                "WEB DEVELOPMENT & AI SOLUTIONS ✦",
  headline_line1:       "MK Digital",
  headline_line2:       "",
  headline_orange_word: "Digital",
  subtext:              "From being found online to winning more customers, we build websites, SEO, and AI solutions that help your business grow.",
  rotating_words:       ["Web Applications", "E-Commerce Stores", "WordPress Websites", "AI-Powered Solutions"],
  primary_btn_label:    "See Our Work",
  primary_btn_href:     "#projects",
  whatsapp_link:        "",
  stats: [
    { value: 10, suffix: "+", label: "Happy Clients" },
    { value: 23, suffix: "+", label: "Projects Done" },
    { value: 2,  suffix: "+", label: "Yrs Experience" },
  ],
};

export async function getHero(): Promise<HeroData> {
  noStore();
  try {
    await dbConnect();
    const doc = await HeroContent.findOne().lean() as any;
    if (!doc) return FALLBACK;
    return {
      badge:                doc.badge                || FALLBACK.badge,
      headline_line1:       doc.headline_line1       || FALLBACK.headline_line1,
      headline_line2:       doc.headline_line2       || FALLBACK.headline_line2,
      headline_orange_word: doc.headline_orange_word || FALLBACK.headline_orange_word,
      subtext:              doc.subtext              || FALLBACK.subtext,
      rotating_words:       doc.rotating_words?.length ? doc.rotating_words : FALLBACK.rotating_words,
      primary_btn_label:    doc.primary_btn_label    || FALLBACK.primary_btn_label,
      primary_btn_href:     doc.primary_btn_href     || FALLBACK.primary_btn_href,
      whatsapp_link:        doc.whatsapp_link        ?? "",
      stats:                doc.stats?.length ? doc.stats : FALLBACK.stats,
    };
  } catch {
    return FALLBACK;
  }
}
