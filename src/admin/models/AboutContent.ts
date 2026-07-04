import mongoose, { Document, Model, Schema } from "mongoose";

export interface IAboutContent extends Document {
  heading_white:  string;
  heading_orange: string;
  paragraphs:     string[];
  image:          string;
  cta_text:       string;
  cta_link:       string;
  updatedAt:      Date;
}

const AboutContentSchema = new Schema<IAboutContent>(
  {
    heading_white:  { type: String, default: "Who We " },
    heading_orange: { type: String, default: "Are." },
    paragraphs:     { type: [String], default: [] },
    image:          { type: String, default: "/images/about.webp" },
    cta_text:       { type: String, default: "" },
    cta_link:       { type: String, default: "" },
  },
  { timestamps: true }
);

export const AboutContent: Model<IAboutContent> =
  mongoose.models.AboutContent ??
  mongoose.model<IAboutContent>("AboutContent", AboutContentSchema);
