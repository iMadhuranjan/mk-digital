import { NextRequest, NextResponse, after } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { Enquiry } from "@/src/admin/models/Enquiry";
import { ChatLog } from "@/src/admin/models/ChatLog";
import { sendLeadEmail } from "@/src/libs/sendLeadEmail";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface TranscriptMessage {
  role: "user" | "bot";
  text: string;
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, phone, email, reason, transcript } = body;

  if (!name?.trim())  return NextResponse.json({ error: "Name is required.", field: "name" },  { status: 400 });
  if (!phone?.trim()) return NextResponse.json({ error: "Phone is required.", field: "phone" }, { status: 400 });
  if (phone.replace(/\D/g, "").length < 10) return NextResponse.json({ error: "Enter a valid phone number.", field: "phone" }, { status: 400 });
  if (email?.trim() && !EMAIL_RE.test(email.trim())) return NextResponse.json({ error: "Enter a valid email.", field: "email" }, { status: 400 });

  let enquiryId: string;
  try {
    await dbConnect();
    const enquiry = await Enquiry.create({
      name: name.trim(),
      email: email?.trim() || "not-provided@lead.chat",
      phone: phone.trim(),
      message: reason?.trim() || "Lead captured via chat widget",
      source: "chat-widget",
    });
    enquiryId = String(enquiry._id);
  } catch {
    return NextResponse.json({ error: "Could not save your details. Please try again." }, { status: 500 });
  }

  if (Array.isArray(transcript) && transcript.length) {
    try {
      const messages = (transcript as TranscriptMessage[])
        .filter((m) => (m.role === "user" || m.role === "bot") && typeof m.text === "string" && m.text.trim())
        .map((m) => ({ role: m.role, text: m.text }));
      if (messages.length) {
        await ChatLog.create({ enquiry_id: enquiryId, messages });
      }
    } catch {
      // The lead itself is already saved — don't fail the request if only the transcript save fails.
    }
  }

  after(() => sendLeadEmail({
    name: name.trim(),
    email: email?.trim() || "not-provided@lead.chat",
    phone: phone.trim(),
    message: reason?.trim() || "Lead captured via chat widget",
    source: "chat-widget",
  }));

  return NextResponse.json({ ok: true });
}
