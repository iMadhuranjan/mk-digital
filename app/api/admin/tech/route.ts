import { dbConnect } from "@/src/libs/dbConnect";
import { TechItem } from "@/src/admin/models/TechItem";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  const items = await TechItem.find({ is_deleted: false })
    .sort({ row: 1, sort_order: 1, createdAt: 1 })
    .lean();
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();
  const body = await req.json();
  const { name, icon, row, sort_order, is_active } = body;
  if (!name?.trim()) return NextResponse.json({ error: "Name is required" }, { status: 400 });
  const item = await TechItem.create({
    name:       name.trim(),
    icon:       icon?.trim() ?? "",
    row:        Number(row) === 2 ? 2 : 1,
    sort_order: Number(sort_order) || 0,
    is_active:  is_active ?? true,
  });
  return NextResponse.json({ item }, { status: 201 });
}
