import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { Testimonial } from "@/src/admin/models/Testimonial";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

export async function GET() {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const testimonials = await Testimonial.find({ is_deleted: false }).sort({ sort_order: 1, createdAt: -1 });
  return NextResponse.json({ testimonials });
}

export async function POST(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const body = await req.json();
  const { quote, name, role, photo, accent, sort_order, is_active } = body;

  if (!quote?.trim() || !name?.trim() || !role?.trim()) {
    return NextResponse.json({ error: "Quote, name and role are required" }, { status: 400 });
  }

  const testimonial = await Testimonial.create({ quote, name, role, photo, accent, sort_order: sort_order ?? 0, is_active });
  return NextResponse.json({ testimonial }, { status: 201 });
}
