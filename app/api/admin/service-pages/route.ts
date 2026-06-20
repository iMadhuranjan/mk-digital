import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { ServicePage } from "@/src/admin/models/ServicePage";

export async function GET() {
  await dbConnect();
  const pages = await ServicePage.find({ is_deleted: { $ne: true } })
    .select("slug hero_heading is_published sort_order createdAt")
    .sort({ sort_order: 1, createdAt: 1 })
    .lean();
  return NextResponse.json(pages);
}

export async function POST(req: NextRequest) {
  await dbConnect();
  const body = await req.json();

  if (!body.slug) {
    return NextResponse.json({ error: "slug is required" }, { status: 400 });
  }

  const slug = String(body.slug)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-");

  const existing = await ServicePage.findOne({ slug, is_deleted: { $ne: true } });
  if (existing) {
    return NextResponse.json({ error: "A service page with this slug already exists" }, { status: 409 });
  }

  const page = await ServicePage.create({ ...body, slug });
  return NextResponse.json(page, { status: 201 });
}
