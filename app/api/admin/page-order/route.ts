import { dbConnect } from "@/src/libs/dbConnect";
import { PageOrder, DEFAULT_SECTION_ORDER } from "@/src/admin/models/PageOrder";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  const doc = await PageOrder.findOne().lean() as any;
  return NextResponse.json({ sections: doc?.sections ?? DEFAULT_SECTION_ORDER });
}

export async function PATCH(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();
  const { sections } = await req.json();
  if (!Array.isArray(sections)) return NextResponse.json({ error: "sections must be an array" }, { status: 400 });
  const doc = await PageOrder.findOneAndUpdate(
    {},
    { sections },
    { upsert: true, new: true }
  );
  return NextResponse.json({ sections: doc.sections });
}
