import { dbConnect } from "@/src/libs/dbConnect";
import { ClientLogo } from "@/src/admin/models/ClientLogo";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  const clients = await ClientLogo.find({ is_deleted: false })
    .sort({ sort_order: 1, createdAt: 1 })
    .lean();
  return NextResponse.json({ clients });
}

export async function POST(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();
  const body = await req.json();
  const { name, logo, logo_height, sort_order, is_active } = body;
  if (!name?.trim()) return NextResponse.json({ error: "Name is required" }, { status: 400 });
  const client = await ClientLogo.create({
    name:        name.trim(),
    logo:        logo?.trim()       ?? "",
    logo_height: Number(logo_height) || 70,
    sort_order:  Number(sort_order)  || 0,
    is_active:   is_active ?? true,
  });
  return NextResponse.json({ client }, { status: 201 });
}
