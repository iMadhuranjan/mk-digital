import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { ServicePage } from "@/src/admin/models/ServicePage";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  await dbConnect();
  const { slug } = await params;
  const page = await ServicePage.findOne({ slug, is_deleted: { $ne: true } }).lean();
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(page);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  await dbConnect();
  const { slug } = await params;
  const body = await req.json();

  if (body.slug && body.slug !== slug) {
    const conflict = await ServicePage.findOne({ slug: body.slug, is_deleted: { $ne: true } });
    if (conflict) {
      return NextResponse.json({ error: "Slug already in use" }, { status: 409 });
    }
  }

  const page = await ServicePage.findOneAndUpdate(
    { slug, is_deleted: { $ne: true } },
    { $set: body },
    { new: true }
  );
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(page);
}

// Soft delete only — never removes from DB
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  await dbConnect();
  const { slug } = await params;
  await ServicePage.findOneAndUpdate({ slug }, { $set: { is_deleted: true, is_published: false } });
  return NextResponse.json({ ok: true });
}
