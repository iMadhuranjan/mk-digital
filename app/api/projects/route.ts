import { dbConnect } from "@/src/libs/dbConnect";
import { Project } from "@/src/admin/models/Project";
import { NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  const docs = await Project.find({ is_deleted: false, is_published: true })
    .sort({ order: 1, createdAt: -1 })
    .lean();
  return NextResponse.json(docs);
}
