import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "./dbConnect";
import { ProcessStep } from "@/src/admin/models/ProcessStep";

export interface ProcessStepItem {
  _id:        string;
  title:      string;
  subtitle:   string;
  desc:       string;
  extra_desc: string;
  tags:       string[];
  img:        string;
  sort_order: number;
}

export async function getActiveProcessSteps(): Promise<ProcessStepItem[]> {
  noStore();
  try {
    await dbConnect();
    const docs = await ProcessStep.find({ is_active: true, is_deleted: false })
      .sort({ sort_order: 1, createdAt: 1 })
      .select("title subtitle desc extra_desc tags img sort_order")
      .lean();
    return docs.map((d: any) => ({
      _id:        String(d._id),
      title:      d.title,
      subtitle:   d.subtitle   ?? "",
      desc:       d.desc       ?? "",
      extra_desc: d.extra_desc ?? "",
      tags:       d.tags       ?? [],
      img:        d.img        ?? "",
      sort_order: d.sort_order ?? 0,
    }));
  } catch {
    return [];
  }
}
