import mongoose, { Document, Model, Schema } from "mongoose";

export interface IEnquiry extends Document {
  name: string;
  email: string;
  phone: string;
  message: string;
  selected_plan: string;
  service_name: string;
  source: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  ip_address: string;
  user_agent: string;
  is_read: boolean;
  is_deleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    message: { type: String, required: true },
    selected_plan: { type: String, default: "" },
    service_name: { type: String, default: "" },
    source: { type: String, default: "homepage" },
    referrer: { type: String, default: "" },
    utm_source: { type: String, default: "" },
    utm_medium: { type: String, default: "" },
    utm_campaign: { type: String, default: "" },
    utm_term: { type: String, default: "" },
    utm_content: { type: String, default: "" },
    ip_address: { type: String, default: "" },
    user_agent: { type: String, default: "" },
    is_read: { type: Boolean, default: false },
    is_deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Enquiry: Model<IEnquiry> =
  mongoose.models.Enquiry ??
  mongoose.model<IEnquiry>("Enquiry", EnquirySchema);
