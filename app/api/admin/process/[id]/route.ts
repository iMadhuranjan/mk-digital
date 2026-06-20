import { dbConnect } from "@/src/libs/dbConnect";
import { ProcessStep } from "@/src/admin/models/ProcessStep";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await dbConnect();
  const step = await ProcessStep.findOne({ _id: id, is_deleted: false }).lean();
  if (!step) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ step });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  const body = await req.json();
  const { title, subtitle, desc, extra_desc, tags, img, sort_order, is_active } = body;
  const step = await ProcessStep.findOneAndUpdate(
    { _id: id, is_deleted: false },
    {
      title: title?.trim(),
      subtitle:   subtitle?.trim()   ?? "",
      desc:       desc?.trim()       ?? "",
      extra_desc: extra_desc?.trim() ?? "",
      tags:       Array.isArray(tags) ? tags.filter((t: string) => t?.trim()) : [],
      img:        img?.trim()        ?? "",
      sort_order: Number(sort_order) || 0,
      is_active,
    },
    { new: true }
  );
  if (!step) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ step });
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  await ProcessStep.findByIdAndUpdate(id, { is_deleted: true });
  return NextResponse.json({ ok: true });
}
