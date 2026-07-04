import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { Service } from "@/src/admin/models/Service";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

export async function GET() {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const services = await Service.find({ is_deleted: false }).sort({ sort_order: 1, createdAt: 1 });
  return NextResponse.json({ services });
}

export async function POST(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const { title, desc, features, icon, link, sort_order, is_active, show_in_footer } = await req.json();

  if (!title?.trim() || !desc?.trim()) {
    return NextResponse.json({ error: "Title and description are required" }, { status: 400 });
  }

  const service = await Service.create({
    title, desc,
    features: Array.isArray(features) ? features.filter(Boolean) : [],
    icon: icon ?? "",
    link: link ?? "",
    sort_order: sort_order ?? 0,
    is_active,
    show_in_footer: show_in_footer ?? false,
  });
  return NextResponse.json({ service }, { status: 201 });
}
