import mongoose, { Schema, Document, Model } from "mongoose";

export interface IService extends Document {
  title: string;
  desc: string;
  features: string[];
  icon: string;
  link: string;
  sort_order: number;
  is_active: boolean;
  is_deleted: boolean;
  show_in_footer: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    title: { type: String, required: true },
    desc: { type: String, required: true },
    features: { type: [String], default: [] },
    icon: { type: String, default: "" },
    link: { type: String, default: "" },
    sort_order: { type: Number, default: 0 },
    is_active: { type: Boolean, default: true },
    is_deleted: { type: Boolean, default: false },
    show_in_footer: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Service: Model<IService> =
  mongoose.models.Service ?? mongoose.model<IService>("Service", ServiceSchema);
