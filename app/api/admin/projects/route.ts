import { dbConnect } from "@/src/libs/dbConnect";
import { Project } from "@/src/admin/models/Project";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  const docs = await Project.find({ is_deleted: false }).sort({ order: 1, createdAt: -1 }).lean();
  return NextResponse.json(docs);
}

export async function POST(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const body = await req.json();

  const slug = (body.slug ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  if (!body.title?.trim()) return NextResponse.json({ error: "Title is required" }, { status: 400 });
  if (!slug)               return NextResponse.json({ error: "Slug is required" }, { status: 400 });

  const exists = await Project.findOne({ slug, is_deleted: false });
  if (exists) return NextResponse.json({ error: "Slug already taken" }, { status: 400 });

  const doc = await Project.create({
    title:          body.title.trim(),
    slug,
    categories:     body.categories      ?? ["Website"],
    tagline:        body.tagline        ?? "",
    about:          body.about          ?? "",
    images:         body.images         ?? [],
    featured_image: body.featured_image ?? "",
    tech_stack:     body.tech_stack     ?? [],
    results:        body.results        ?? [],
    live_url:       body.live_url       ?? "",
    is_published:   body.is_published   ?? false,
    is_featured:    body.is_featured    ?? false,
    order:          body.order          ?? 0,
  });

  return NextResponse.json(doc, { status: 201 });
}
