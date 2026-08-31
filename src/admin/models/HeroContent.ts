import mongoose, { Document, Model, Schema } from "mongoose";

export interface IHeroStat {
  value:  number;
  suffix: string;
  label:  string;
}

export interface IHeroContent extends Document {
  badge:              string;
  headline_line1:     string; // e.g. "We Build. We Rank."
  headline_line2:     string; // e.g. "We Grow."
  headline_orange_word: string; // e.g. "Rank."
  subtext:            string;
  rotating_words:     string[]; // e.g. ["Web Applications", "E-Commerce Stores"]
  primary_btn_label:  string;
  primary_btn_href:   string;
  whatsapp_link:      string;
  stats:              IHeroStat[];
  updatedAt:          Date;
}

const HeroStatSchema = new Schema<IHeroStat>(
  { value: { type: Number, default: 0 }, suffix: { type: String, default: "+" }, label: { type: String, default: "" } },
  { _id: false }
);

const HeroContentSchema = new Schema<IHeroContent>(
  {
    badge:                { type: String, default: "WEB DEVELOPMENT & AI SOLUTIONS ✦" },
    headline_line1:       { type: String, default: "MK Digital" },
    headline_line2:       { type: String, default: "" },
    headline_orange_word: { type: String, default: "Digital" },
    subtext:              { type: String, default: "" },
    rotating_words:       { type: [String], default: ["Web Applications", "E-Commerce Stores", "WordPress Websites", "AI-Powered Solutions"] },
    primary_btn_label:    { type: String, default: "See Our Work" },
    primary_btn_href:     { type: String, default: "#projects" },
    whatsapp_link:        { type: String, default: "" },
    stats:                { type: [HeroStatSchema], default: [] },
  },
  { timestamps: true }
);

export const HeroContent: Model<IHeroContent> =
  mongoose.models.HeroContent ??
  mongoose.model<IHeroContent>("HeroContent", HeroContentSchema);
