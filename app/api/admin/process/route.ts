import { dbConnect } from "@/src/libs/dbConnect";
import { ProcessStep } from "@/src/admin/models/ProcessStep";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  const steps = await ProcessStep.find({ is_deleted: false })
    .sort({ sort_order: 1, createdAt: 1 })
    .lean();
  return NextResponse.json({ steps });
}

export async function POST(req: NextRequest) {
  await dbConnect();
  const body = await req.json();
  const { title, subtitle, desc, extra_desc, tags, img, sort_order, is_active } = body;
  if (!title?.trim()) return NextResponse.json({ error: "Title is required" }, { status: 400 });
  const step = await ProcessStep.create({
    title: title.trim(),
    subtitle:   subtitle?.trim() ?? "",
    desc:       desc?.trim()     ?? "",
    extra_desc: extra_desc?.trim() ?? "",
    tags:       Array.isArray(tags) ? tags.filter((t: string) => t?.trim()) : [],
    img:        img?.trim()      ?? "",
    sort_order: Number(sort_order) || 0,
    is_active:  is_active ?? true,
  });
  return NextResponse.json({ step }, { status: 201 });
}
