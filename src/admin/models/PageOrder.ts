import mongoose, { Document, Model, Schema } from "mongoose";

export const DEFAULT_SECTION_ORDER = [
  "hero", "clients", "about", "services", "process",
  "world_evolving", "techstack", "testimonials", "faq", "contact",
];

export interface IPageOrder extends Document {
  sections: string[];
  updatedAt: Date;
}

const PageOrderSchema = new Schema<IPageOrder>(
  { sections: { type: [String], default: DEFAULT_SECTION_ORDER } },
  { timestamps: true }
);

export const PageOrder: Model<IPageOrder> =
  mongoose.models.PageOrder ??
  mongoose.model<IPageOrder>("PageOrder", PageOrderSchema);
