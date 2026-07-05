import mongoose, { Document, Model, Schema } from "mongoose";

export interface IChatLogMessage {
  role: "user" | "bot";
  text: string;
}

export interface IChatLog extends Document {
  enquiry_id: mongoose.Types.ObjectId;
  messages: IChatLogMessage[];
  createdAt: Date;
  updatedAt: Date;
}

const ChatLogMessageSchema = new Schema<IChatLogMessage>(
  {
    role: { type: String, enum: ["user", "bot"], required: true },
    text: { type: String, required: true },
  },
  { _id: false }
);

const ChatLogSchema = new Schema<IChatLog>(
  {
    enquiry_id: { type: Schema.Types.ObjectId, ref: "Enquiry", required: true, index: true },
    messages: { type: [ChatLogMessageSchema], default: [] },
  },
  { timestamps: true }
);

export const ChatLog: Model<IChatLog> =
  mongoose.models.ChatLog ?? mongoose.model<IChatLog>("ChatLog", ChatLogSchema);
