import { dbConnect } from "@/src/libs/dbConnect";
import { TechItem } from "@/src/admin/models/TechItem";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await dbConnect();
  const item = await TechItem.findOne({ _id: id, is_deleted: false }).lean();
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ item });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  const body = await req.json();
  const { name, icon, row, sort_order, is_active } = body;
  const item = await TechItem.findOneAndUpdate(
    { _id: id, is_deleted: false },
    {
      name:       name?.trim(),
      icon:       icon?.trim() ?? "",
      row:        Number(row) === 2 ? 2 : 1,
      sort_order: Number(sort_order) || 0,
      is_active,
    },
    { new: true }
  );
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ item });
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  await TechItem.findByIdAndUpdate(id, { is_deleted: true });
  return NextResponse.json({ ok: true });
}
