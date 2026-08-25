import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "./dbConnect";
import { Testimonial } from "@/src/admin/models/Testimonial";

export interface TestimonialSlide {
  _id: string;
  quote: string;
  name: string;
  role: string;
  photo: string;
  accent: string;
}

export async function getActiveTestimonials(): Promise<TestimonialSlide[]> {
  noStore(); // always fetch fresh from DB — no Next.js cache
  try {
    await dbConnect();
    const docs = await Testimonial.find({ is_active: true, is_deleted: false })
      .sort({ sort_order: 1, createdAt: 1 })
      .select("quote name role photo accent sort_order")
      .lean();

    return docs.map((d: any) => ({
      _id: String(d._id),
      quote: d.quote,
      name: d.name,
      role: d.role,
      photo: d.photo ?? "",
      accent: d.accent || "#f97316",
    }));
  } catch {
    return [];
  }
}
