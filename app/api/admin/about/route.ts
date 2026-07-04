import { dbConnect } from "@/src/libs/dbConnect";
import { AboutContent } from "@/src/admin/models/AboutContent";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextRequest, NextResponse } from "next/server";

const DEFAULT = {
  heading_white:  "Who We ",
  heading_orange: "Are.",
  paragraphs:     [],
  image:          "/images/about.webp",
  cta_text:       "",
  cta_link:       "",
};

export async function GET() {
  await dbConnect();
  const doc = await AboutContent.findOne().lean();
  return NextResponse.json({ about: doc ?? DEFAULT });
}

export async function PATCH(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();
  const body = await req.json();
  const { heading_white, heading_orange, paragraphs, image, cta_text, cta_link } = body;

  const about = await AboutContent.findOneAndUpdate(
    {},
    {
      heading_white:  heading_white?.trim()  ?? "Who We",
      heading_orange: heading_orange?.trim() ?? "Are.",
      paragraphs:     Array.isArray(paragraphs)
        ? paragraphs.map((p: string) => p.trim()).filter(Boolean)
        : [],
      image:    image?.trim()    || "/images/about.webp",
      cta_text: cta_text?.trim()  ?? "",
      cta_link: cta_link?.trim()  ?? "",
    },
    { upsert: true, new: true }
  );

  return NextResponse.json({ about });
}
