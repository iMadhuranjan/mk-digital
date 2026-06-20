import { dbConnect } from "@/src/libs/dbConnect";
import { Enquiry } from "@/src/admin/models/Enquiry";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  // Honeypot — bots fill this, humans don't
  if (body._hp && body._hp.trim() !== "") {
    // Silent fake success so bots don't retry
    return NextResponse.json({ ok: true });
  }

  const { name, email, phone, message, source, referrer,
          utm_source, utm_medium, utm_campaign, utm_term, utm_content } = body;

  if (!name?.trim() || !email?.trim()) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }

  // IP address
  const forwarded = req.headers.get("x-forwarded-for");
  const ip_address = forwarded?.split(",")[0]?.trim()
    ?? req.headers.get("x-real-ip")
    ?? "unknown";

  const user_agent = req.headers.get("user-agent") ?? "";

  await dbConnect();
  await Enquiry.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone?.trim() ?? "",
    message: message?.trim() ?? "",
    source: source ?? "homepage",
    referrer: referrer ?? "",
    utm_source:   utm_source   ?? "",
    utm_medium:   utm_medium   ?? "",
    utm_campaign: utm_campaign ?? "",
    utm_term:     utm_term     ?? "",
    utm_content:  utm_content  ?? "",
    ip_address,
    user_agent,
  });

  return NextResponse.json({ ok: true });
}
