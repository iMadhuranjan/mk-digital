import mongoose, { Document, Model, Schema } from "mongoose";

export interface IClientLogo extends Document {
  name:         string;
  logo:         string;
  logo_height:  number;
  sort_order:   number;
  is_active:    boolean;
  is_deleted:   boolean;
  createdAt:    Date;
  updatedAt:    Date;
}

const ClientLogoSchema = new Schema<IClientLogo>(
  {
    name:        { type: String, required: true },
    logo:        { type: String, default: "" },
    logo_height: { type: Number, default: 70 },
    sort_order:  { type: Number, default: 0 },
    is_active:   { type: Boolean, default: true },
    is_deleted:  { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ClientLogo: Model<IClientLogo> =
  mongoose.models.ClientLogo ??
  mongoose.model<IClientLogo>("ClientLogo", ClientLogoSchema);
