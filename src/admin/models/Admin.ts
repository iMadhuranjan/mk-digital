import mongoose, { Document, Schema } from "mongoose";

export interface IAdmin extends Document {
  name: string;
  username: string;
  email: string;
  password: string;
  photo: string;
  role: string;
  sessionToken: string | null;
  sessionExpiresAt: Date | null;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const AdminSchema = new Schema<IAdmin>(
  {
    name: { type: String, required: true, default: "Admin" },
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    photo: { type: String, default: "" },
    role: { type: String, default: "admin" },
    sessionToken: { type: String, default: null },
    sessionExpiresAt: { type: Date, default: null },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const Admin =
  mongoose.models.Admin ?? mongoose.model<IAdmin>("Admin", AdminSchema);
