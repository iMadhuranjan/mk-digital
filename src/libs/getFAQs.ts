import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "./dbConnect";
import { FAQ } from "@/src/admin/models/FAQ";

export interface FAQItem {
  _id: string;
  question: string;
  answer: string;
  sort_order: number;
}

export async function getActiveFAQs(): Promise<FAQItem[]> {
  noStore();
  try {
    await dbConnect();
    const docs = await FAQ.find({ is_active: true, is_deleted: false })
      .sort({ sort_order: 1, createdAt: 1 })
      .select("question answer sort_order")
      .lean();

    return docs.map((d: any) => ({
      _id:        String(d._id),
      question:   d.question,
      answer:     d.answer,
      sort_order: d.sort_order ?? 0,
    }));
  } catch {
    return [];
  }
}
