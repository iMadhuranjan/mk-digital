import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { FAQ } from "@/src/admin/models/FAQ";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const { id } = await params;
  const faq = await FAQ.findOne({ _id: id, is_deleted: false });
  if (!faq) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ faq });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const { id } = await params;
  const body = await req.json();
  const faq = await FAQ.findByIdAndUpdate(id, body, { new: true });
  if (!faq) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ faq });
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const { id } = await params;
  await FAQ.findByIdAndUpdate(id, { is_deleted: true });
  return NextResponse.json({ success: true });
}
