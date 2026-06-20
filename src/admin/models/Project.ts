import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProject extends Document {
  title: string;
  slug: string;
  categories: string[];
  tagline: string;
  about: string;
  images: string[];
  featured_image: string;
  tech_stack: string[];
  results: { label: string; value: string }[];
  live_url: string;
  is_published: boolean;
  is_featured: boolean;
  order: number;
  is_deleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ResultSchema = new Schema<{ label: string; value: string }>(
  { label: { type: String, default: "" }, value: { type: String, default: "" } },
  { _id: false }
);

const ProjectSchema = new Schema<IProject>(
  {
    title:          { type: String, required: true },
    slug:           { type: String, required: true },
    categories:     { type: [String], default: ["Website"] },
    tagline:        { type: String, default: "" },
    about:          { type: String, default: "" },
    images:         { type: [String], default: [] },
    featured_image: { type: String, default: "" },
    tech_stack:     { type: [String], default: [] },
    results:        { type: [ResultSchema], default: [] },
    live_url:       { type: String, default: "" },
    is_published:   { type: Boolean, default: false },
    is_featured:    { type: Boolean, default: false },
    order:          { type: Number, default: 0 },
    is_deleted:     { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Project: Model<IProject> =
  mongoose.models.Project ?? mongoose.model<IProject>("Project", ProjectSchema);
