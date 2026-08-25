import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "./dbConnect";
import { TechItem } from "@/src/admin/models/TechItem";

export interface TechBadgeItem {
  _id:  string;
  name: string;
  icon: string;
}

export async function getTechStack(): Promise<{ row1: TechBadgeItem[]; row2: TechBadgeItem[] }> {
  noStore();
  try {
    await dbConnect();
    const docs = await TechItem.find({ is_active: true, is_deleted: false })
      .sort({ row: 1, sort_order: 1, createdAt: 1 })
      .select("name icon row")
      .lean();

    const row1 = docs.filter((d: any) => d.row === 1).map((d: any) => ({ _id: String(d._id), name: d.name, icon: d.icon ?? "" }));
    const row2 = docs.filter((d: any) => d.row === 2).map((d: any) => ({ _id: String(d._id), name: d.name, icon: d.icon ?? "" }));
    return { row1, row2 };
  } catch {
    return { row1: [], row2: [] };
  }
}
