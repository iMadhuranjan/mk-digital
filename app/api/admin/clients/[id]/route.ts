import { dbConnect } from "@/src/libs/dbConnect";
import { ClientLogo } from "@/src/admin/models/ClientLogo";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await dbConnect();
  const client = await ClientLogo.findOne({ _id: id, is_deleted: false }).lean();
  if (!client) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ client });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  const body = await req.json();
  const { name, logo, logo_height, sort_order, is_active } = body;
  const client = await ClientLogo.findOneAndUpdate(
    { _id: id, is_deleted: false },
    {
      name:        name?.trim(),
      logo:        logo?.trim()       ?? "",
      logo_height: Number(logo_height) || 70,
      sort_order:  Number(sort_order)  || 0,
      is_active,
    },
    { new: true }
  );
  if (!client) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ client });
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  await ClientLogo.findByIdAndUpdate(id, { is_deleted: true });
  return NextResponse.json({ ok: true });
}
