import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "./dbConnect";
import { Service } from "@/src/admin/models/Service";
import { AboutContent } from "@/src/admin/models/AboutContent";
import { FAQ } from "@/src/admin/models/FAQ";
import { TechItem } from "@/src/admin/models/TechItem";
import { ServicePage } from "@/src/admin/models/ServicePage";

function slugFromLink(link: string): string {
  return link.replace(/^\/services\//, "").replace(/\/$/, "");
}

/** Builds the business-data block injected into Cynthia's system prompt. Fetched fresh per conversation — not on every message. */
const FALLBACK_CONTEXT = `
=== MK DIGITAL — SERVICES ===
No services listed yet.

=== ABOUT MK DIGITAL ===
MK Digital is a results-driven digital agency helping businesses grow online.

=== TECHNOLOGIES WE BUILD WITH ===
Next.js, React, and modern web technologies.

=== FREQUENTLY ASKED QUESTIONS ===
No FAQs listed yet.
`.trim();

export async function getChatbotContext(): Promise<string> {
  noStore();
  try {
    await dbConnect();
  } catch {
    return FALLBACK_CONTEXT;
  }

  const [services, about, faqs, techItems, servicePages] = await Promise.all([
    Service.find({ is_active: true, is_deleted: false })
      .sort({ sort_order: 1, createdAt: 1 })
      .select("title desc features link")
      .lean(),
    AboutContent.findOne().lean(),
    FAQ.find({ is_active: true, is_deleted: false })
      .sort({ sort_order: 1, createdAt: 1 })
      .select("question answer")
      .lean(),
    TechItem.find({ is_active: true, is_deleted: false })
      .select("name")
      .lean(),
    ServicePage.find({ is_published: true, is_deleted: false })
      .select("slug pricing_tiers")
      .lean(),
  ]);

  const startingPriceBySlug = new Map<string, string>();
  for (const page of servicePages as any[]) {
    const tiers = Array.isArray(page.pricing_tiers) ? page.pricing_tiers : [];
    const withPrice = tiers.filter((t: any) => t.price);
    if (!withPrice.length) continue;
    const cheapest = withPrice.reduce((min: any, t: any) =>
      parseFloat(t.price.replace(/[^\d.]/g, "")) < parseFloat(min.price.replace(/[^\d.]/g, "")) ? t : min
    );
    startingPriceBySlug.set(page.slug, `${cheapest.price}${cheapest.price_note ? ` (${cheapest.price_note})` : ""}`);
  }

  const servicesBlock = (services as any[])
    .map((s, i) => {
      const features = Array.isArray(s.features) && s.features.length
        ? `\n  Features: ${s.features.join(", ")}`
        : "";
      const slug = s.link ? slugFromLink(s.link) : "";
      const startingPrice = slug ? startingPriceBySlug.get(slug) : undefined;
      const price = startingPrice ? `\n  Starting price: ${startingPrice}` : "";
      return `${i + 1}. ${s.title}\n  ${s.desc}${features}${price}`;
    })
    .join("\n\n");

  const aboutDoc = about as any;
  const aboutBlock = aboutDoc?.paragraphs?.length
    ? aboutDoc.paragraphs.join("\n\n")
    : "MK Digital is a results-driven digital agency helping businesses grow online.";

  const faqBlock = (faqs as any[])
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n\n");

  const techBlock = (techItems as any[]).map((t) => t.name).join(", ");

  return `
=== MK DIGITAL — SERVICES ===
${servicesBlock || "No services listed yet."}

=== ABOUT MK DIGITAL ===
${aboutBlock}

=== TECHNOLOGIES WE BUILD WITH ===
${techBlock || "Next.js, React, and modern web technologies."}

=== FREQUENTLY ASKED QUESTIONS ===
${faqBlock || "No FAQs listed yet."}
`.trim();
}
