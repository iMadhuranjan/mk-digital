import { dbConnect } from "@/src/libs/dbConnect";
import { Enquiry } from "@/src/admin/models/Enquiry";
import { sendLeadEmail } from "@/src/libs/sendLeadEmail";
import { NextRequest, NextResponse, after } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const body = await req.json();

  // Honeypot — silent fake success so bots don't retry
  if (body.company_website_url && body.company_website_url.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const {
    name, email, phone, message,
    selected_plan, service_name,
    source, referrer,
    utm_source, utm_medium, utm_campaign, utm_term, utm_content,
  } = body;

  if (!name?.trim())                         return NextResponse.json({ error: "Name is required.", field: "name" },    { status: 400 });
  if (!email?.trim())                        return NextResponse.json({ error: "Email is required.", field: "email" },   { status: 400 });
  if (!EMAIL_RE.test(email.trim()))          return NextResponse.json({ error: "Enter a valid email.", field: "email" }, { status: 400 });
  if (!phone?.trim())                        return NextResponse.json({ error: "Phone is required.", field: "phone" },   { status: 400 });
  if (phone.replace(/\D/g, "").length < 10) return NextResponse.json({ error: "Enter a valid phone number.", field: "phone" }, { status: 400 });
  if (!message?.trim())                      return NextResponse.json({ error: "Message is required.", field: "message" }, { status: 400 });
  if (message.trim().length < 10)            return NextResponse.json({ error: "Message must be at least 10 characters.", field: "message" }, { status: 400 });

  const forwarded  = req.headers.get("x-forwarded-for");
  const ip_address = forwarded?.split(",")[0]?.trim() ?? req.headers.get("x-real-ip") ?? "unknown";
  const user_agent = req.headers.get("user-agent") ?? "";

  try {
    await dbConnect();
    await Enquiry.create({
      name:          name.trim(),
      email:         email.trim().toLowerCase(),
      phone:         phone.trim(),
      message:       message.trim(),
      selected_plan: selected_plan ?? "",
      service_name:  service_name  ?? "",
      source:        source        ?? "homepage",
      referrer:      referrer      ?? "",
      utm_source:    utm_source    ?? "",
      utm_medium:    utm_medium    ?? "",
      utm_campaign:  utm_campaign  ?? "",
      utm_term:      utm_term      ?? "",
      utm_content:   utm_content   ?? "",
      ip_address,
      user_agent,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not save your message. Please try again.", field: null },
      { status: 500 }
    );
  }

  after(() => sendLeadEmail({
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    message: message.trim(),
    source: source ?? "homepage",
    serviceName: service_name ?? "",
    selectedPlan: selected_plan ?? "",
  }));

  return NextResponse.json({ ok: true });
}
