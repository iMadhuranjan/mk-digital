import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { FAQ } from "@/src/admin/models/FAQ";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

export async function GET() {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const faqs = await FAQ.find({ is_deleted: false }).sort({ sort_order: 1, createdAt: 1 });
  return NextResponse.json({ faqs });
}

export async function POST(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const { question, answer, sort_order, is_active } = await req.json();

  if (!question?.trim() || !answer?.trim()) {
    return NextResponse.json({ error: "Question and answer are required" }, { status: 400 });
  }

  const faq = await FAQ.create({ question, answer, sort_order: sort_order ?? 0, is_active });
  return NextResponse.json({ faq }, { status: 201 });
}
