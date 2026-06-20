import mongoose, { Document, Model, Schema } from "mongoose";

export interface ITechItem extends Document {
  name:       string;
  icon:       string; // full URL — simpleicons or custom
  row:        1 | 2;
  sort_order: number;
  is_active:  boolean;
  is_deleted: boolean;
  createdAt:  Date;
  updatedAt:  Date;
}

const TechItemSchema = new Schema<ITechItem>(
  {
    name:       { type: String, required: true },
    icon:       { type: String, default: "" },
    row:        { type: Number, enum: [1, 2], default: 1 },
    sort_order: { type: Number, default: 0 },
    is_active:  { type: Boolean, default: true },
    is_deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const TechItem: Model<ITechItem> =
  mongoose.models.TechItem ??
  mongoose.model<ITechItem>("TechItem", TechItemSchema);
