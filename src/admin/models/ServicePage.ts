import mongoose, { Schema, Document, models, model } from "mongoose";

/* ── Sub-schemas ─────────────────────────────────────────── */

export interface IFeature {
  icon: string;
  title: string;
  description: string;
}

export interface IProcessStep {
  title: string;
  description: string;
}

export interface IPricingTier {
  name: string;
  is_recommended: boolean;
  old_price: string;   // e.g. "₹49,999" — empty = no strikethrough shown
  price: string;   // e.g. "₹29,999"
  price_note: string;   // e.g. "one-time" or "per month"
  features: string[];
  cta_label: string;
}

export interface IFaqItem {
  question: string;
  answer: string;
}

/* ── Main document ───────────────────────────────────────── */

export interface IServicePage extends Document {
  slug: string;
  is_published: boolean;

  // Hero
  hero_badge: string;
  hero_heading: string;
  hero_subtext: string;
  hero_cta_label: string;

  // About
  about_heading: string;
  about_body: string;
  about_image: string;

  // Features (what's included)
  features: IFeature[];

  // Process
  process_heading: string;
  process_steps: IProcessStep[];

  // Pricing
  pricing_heading: string;
  pricing_tiers: IPricingTier[];

  // FAQ
  faqs: IFaqItem[];

  // SEO
  meta_title: string;
  meta_description: string;

  sort_order: number;
  is_deleted: boolean;
}

/* ── Schema ──────────────────────────────────────────────── */

const FeatureSchema = new Schema<IFeature>({
  icon: { type: String, default: "" },
  title: { type: String, default: "" },
  description: { type: String, default: "" },
}, { _id: false });

const ProcessStepSchema = new Schema<IProcessStep>({
  title: { type: String, default: "" },
  description: { type: String, default: "" },
}, { _id: false });

const PricingTierSchema = new Schema<IPricingTier>({
  name: { type: String, default: "" },
  is_recommended: { type: Boolean, default: false },
  old_price: { type: String, default: "" },
  price: { type: String, default: "" },
  price_note: { type: String, default: "one-time" },
  features: { type: [String], default: [] },
  cta_label: { type: String, default: "Get Started" },
}, { _id: false });

const FaqItemSchema = new Schema<IFaqItem>({
  question: { type: String, default: "" },
  answer: { type: String, default: "" },
}, { _id: false });

const ServicePageSchema = new Schema<IServicePage>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    is_published: { type: Boolean, default: false },

    hero_badge: { type: String, default: "" },
    hero_heading: { type: String, default: "" },
    hero_subtext: { type: String, default: "" },
    hero_cta_label: { type: String, default: "Get a Free Quote" },

    about_heading: { type: String, default: "" },
    about_body: { type: String, default: "" },
    about_image: { type: String, default: "" },

    features: { type: [FeatureSchema], default: [] },

    process_heading: { type: String, default: "How We Do It" },
    process_steps: { type: [ProcessStepSchema], default: [] },

    pricing_heading: { type: String, default: "Simple, Transparent Pricing" },
    pricing_tiers: { type: [PricingTierSchema], default: [] },

    faqs: { type: [FaqItemSchema], default: [] },

    meta_title: { type: String, default: "" },
    meta_description: { type: String, default: "" },

    sort_order:  { type: Number,  default: 0 },
    is_deleted:  { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ServicePage =
  (models.ServicePage as mongoose.Model<IServicePage>) ||
  model<IServicePage>("ServicePage", ServicePageSchema);
