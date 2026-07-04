import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { v4 as uuidv4 } from "uuid";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

export async function POST(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });

  const MIME_TO_EXT: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png":  "png",
    "image/webp": "webp",
    "image/gif":  "gif",
  };
  const ext = MIME_TO_EXT[file.type];
  if (!ext) return NextResponse.json({ error: "Invalid file type" }, { status: 400 });

  const filename = `${uuidv4()}.${ext}`;

  const blob = await put(`uploads/${filename}`, file, {
    access: "public",
    contentType: file.type,
  });

  return NextResponse.json({ path: blob.url });
}
