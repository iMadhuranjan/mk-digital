import mongoose, { Document, Model, Schema } from "mongoose";

export interface IProcessStep extends Document {
  title:      string;
  subtitle:   string;
  desc:       string;
  extra_desc: string;
  tags:       string[];
  img:        string;
  sort_order: number;
  is_active:  boolean;
  is_deleted: boolean;
  createdAt:  Date;
  updatedAt:  Date;
}

const ProcessStepSchema = new Schema<IProcessStep>(
  {
    title:      { type: String, required: true },
    subtitle:   { type: String, default: "" },
    desc:       { type: String, default: "" },
    extra_desc: { type: String, default: "" },
    tags:       { type: [String], default: [] },
    img:        { type: String, default: "" },
    sort_order: { type: Number, default: 0 },
    is_active:  { type: Boolean, default: true },
    is_deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ProcessStep: Model<IProcessStep> =
  mongoose.models.ProcessStep ??
  mongoose.model<IProcessStep>("ProcessStep", ProcessStepSchema);
