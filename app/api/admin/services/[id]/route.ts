import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { Service } from "@/src/admin/models/Service";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const { id } = await params;
  const service = await Service.findOne({ _id: id, is_deleted: false });
  if (!service) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ service });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const { id } = await params;
  const body = await req.json();
  if (Array.isArray(body.features)) {
    body.features = body.features.filter(Boolean);
  }
  const service = await Service.findByIdAndUpdate(id, body, { new: true });
  if (!service) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ service });
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const { id } = await params;
  await Service.findByIdAndUpdate(id, { is_deleted: true });
  return NextResponse.json({ success: true });
}
