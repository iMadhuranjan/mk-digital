import { dbConnect } from "@/src/libs/dbConnect";
import { HeroContent } from "@/src/admin/models/HeroContent";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextRequest, NextResponse } from "next/server";

const DEFAULTS = {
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

export async function GET() {
  await dbConnect();
  const doc = await HeroContent.findOne().lean();
  return NextResponse.json({ hero: doc ?? DEFAULTS });
}

export async function PATCH(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();
  const body = await req.json();
  const hero = await HeroContent.findOneAndUpdate(
    {},
    {
      badge:                body.badge?.trim()                ?? DEFAULTS.badge,
      headline_line1:       body.headline_line1?.trim()       ?? DEFAULTS.headline_line1,
      headline_line2:       body.headline_line2?.trim()       ?? DEFAULTS.headline_line2,
      headline_orange_word: body.headline_orange_word?.trim() ?? DEFAULTS.headline_orange_word,
      subtext:              body.subtext?.trim()              ?? DEFAULTS.subtext,
      rotating_words: Array.isArray(body.rotating_words)
        ? body.rotating_words.map((w: string) => String(w).trim()).filter(Boolean)
        : DEFAULTS.rotating_words,
      primary_btn_label:    body.primary_btn_label?.trim()    ?? DEFAULTS.primary_btn_label,
      primary_btn_href:     body.primary_btn_href?.trim()     ?? DEFAULTS.primary_btn_href,
      whatsapp_link:        body.whatsapp_link?.trim()        ?? "",
      stats: Array.isArray(body.stats)
        ? body.stats.map((s: any) => ({ value: Number(s.value) || 0, suffix: s.suffix ?? "+", label: s.label ?? "" }))
        : DEFAULTS.stats,
    },
    { upsert: true, new: true }
  );
  return NextResponse.json({ hero });
}
