import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { GeneralSettings } from "@/src/admin/models/GeneralSettings";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

export async function GET() {
  await dbConnect();
  const doc = await GeneralSettings.findOne().lean();
  return NextResponse.json(doc ?? {});
}

export async function PATCH(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();
  const body = await req.json();
  const allowed = ["phone","email","address","whatsapp","instagram","linkedin","facebook","twitter","youtube"];
  const update: Record<string, string> = {};
  for (const key of allowed) {
    if (typeof body[key] === "string") update[key] = body[key].trim();
  }
  const doc = await GeneralSettings.findOneAndUpdate(
    {},
    { $set: update },
    { upsert: true, new: true }
  );
  return NextResponse.json(doc);
}
