import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { ServicePage } from "@/src/admin/models/ServicePage";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await dbConnect();
  const { id } = await params;
  const page = await ServicePage.findById(id).lean();
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(page);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await dbConnect();
  const { id } = await params;
  const body = await req.json();

  if (body.slug) {
    const conflict = await ServicePage.findOne({ slug: body.slug, _id: { $ne: id }, is_deleted: { $ne: true } });
    if (conflict) return NextResponse.json({ error: "Slug already in use" }, { status: 409 });
    body.slug = String(body.slug).toLowerCase().trim().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-");
  }

  const page = await ServicePage.findByIdAndUpdate(id, { $set: body }, { new: true });
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(page);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await dbConnect();
  const { id } = await params;
  await ServicePage.findByIdAndUpdate(id, { $set: { is_deleted: true, is_published: false } });
  return NextResponse.json({ ok: true });
}
