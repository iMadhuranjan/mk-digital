import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITestimonial extends Document {
  quote: string;
  name: string;
  role: string;
  photo: string;
  accent: string;
  sort_order: number;
  is_active: boolean;
  is_deleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    quote: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    photo: { type: String, default: "" },
    accent: { type: String, default: "#f97316" },
    sort_order: { type: Number, default: 0 },
    is_active: { type: Boolean, default: true },
    is_deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Testimonial: Model<ITestimonial> =
  mongoose.models.Testimonial ??
  mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);
