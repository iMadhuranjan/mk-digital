import { dbConnect } from "@/src/libs/dbConnect";
import { Enquiry } from "@/src/admin/models/Enquiry";
import { ChatLog } from "@/src/admin/models/ChatLog";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  const doc = await Enquiry.findById(id).lean();
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const chatLog = (doc as any).source === "chat-widget"
    ? await ChatLog.findOne({ enquiry_id: id }).select("messages createdAt").lean()
    : null;

  return NextResponse.json({ enquiry: doc, chatLog });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  const body = await req.json();
  const doc = await Enquiry.findByIdAndUpdate(id, body, { new: true });
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ enquiry: doc });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  await Enquiry.findByIdAndUpdate(id, { is_deleted: true });
  return NextResponse.json({ ok: true });
}
