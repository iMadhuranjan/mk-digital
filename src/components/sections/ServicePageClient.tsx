"use client";

import { ServiceHero } from "./service/ServiceHero";
import { ServiceAbout } from "./service/ServiceAbout";
import { ServiceFeatures } from "./service/ServiceFeatures";
import { ServiceProcess } from "./service/ServiceProcess";
import { ServicePricing } from "./service/ServicePricing";
import { ServiceFaq } from "./service/ServiceFaq";
import { ServiceCta } from "./service/ServiceCta";
import type { ServicePageData } from "@/src/libs/getServicePage";
import type { SiteSettings } from "@/src/libs/getGeneralSettings";
import type { HeroStat } from "@/src/libs/getHero";

function buildWhatsAppHref(baseUrl: string, message: string): string {
  if (!baseUrl) return "#";
  const sep = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${sep}text=${encodeURIComponent(message)}`;
}

// Short, plain-language service names for WhatsApp messages — the page's
// hero_heading is a marketing tagline (e.g. "Online Stores That Sell Around
// the Clock"), not something you'd actually say in a sentence.
const SERVICE_LABELS: Record<string, string> = {
  "web-design-development":  "Web Design & Development",
  "seo-content-marketing":   "SEO",
  "ecommerce-solutions":     "Ecommerce",
  "paid-advertising":        "Paid Advertising",
  "ai-chatbot-automation":   "AI Automation",
  "social-media-management": "Social Media Marketing",
  "custom-web-development":  "Web Development",
  "app-development":         "App Development",
};

function humanizeSlug(slug: string): string {
  return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

export function ServicePageClient({ page, settings, stats }: { page: ServicePageData; settings: SiteSettings; stats: HeroStat[] }) {
  const whatsapp = settings.whatsapp || "";
  const service  = SERVICE_LABELS[page.slug] ?? humanizeSlug(page.slug);

  const quoteHref       = buildWhatsAppHref(whatsapp, `Hi! I'm interested in your ${service} service. Can you share more details?`);
  const consultationHref = buildWhatsAppHref(whatsapp, `Hi! I'd like to book a free consultation for ${service}.`);
  const finalQuoteHref   = buildWhatsAppHref(whatsapp, `Hi! I'd like to get a free quote for ${service}.`);
  const planHref = (plan: string) =>
    buildWhatsAppHref(whatsapp, `Hi! I'm interested in the ${plan} plan for ${service}. Can you share more details?`);

  return (
    <>
      <ServiceHero page={page} whatsappHref={quoteHref} stats={stats} />
      <ServiceAbout page={page} whatsappHref={consultationHref} />
      <ServiceFeatures page={page} />
      <ServiceProcess page={page} />
      <ServicePricing page={page} getPlanHref={planHref} />
      <ServiceFaq page={page} />
      <ServiceCta whatsappHref={finalQuoteHref} />
    </>
  );
}
