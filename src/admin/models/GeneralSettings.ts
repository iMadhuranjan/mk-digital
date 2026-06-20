import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IGeneralSettings extends Document {
  phone:     string;
  email:     string;
  address:   string;
  whatsapp:  string;
  instagram: string;
  linkedin:  string;
  facebook:  string;
  twitter:   string;
  youtube:   string;
}

const GeneralSettingsSchema = new Schema<IGeneralSettings>(
  {
    phone:     { type: String, default: "" },
    email:     { type: String, default: "" },
    address:   { type: String, default: "" },
    whatsapp:  { type: String, default: "" },
    instagram: { type: String, default: "" },
    linkedin:  { type: String, default: "" },
    facebook:  { type: String, default: "" },
    twitter:   { type: String, default: "" },
    youtube:   { type: String, default: "" },
  },
  { timestamps: true }
);

export const GeneralSettings =
  (models.GeneralSettings as mongoose.Model<IGeneralSettings>) ||
  model<IGeneralSettings>("GeneralSettings", GeneralSettingsSchema);
