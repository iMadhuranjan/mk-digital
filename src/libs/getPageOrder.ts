import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "./dbConnect";
import { PageOrder, DEFAULT_SECTION_ORDER } from "@/src/admin/models/PageOrder";

export async function getPageOrder(): Promise<string[]> {
  noStore();
  await dbConnect();
  const doc = await PageOrder.findOne().lean() as any;
  return doc?.sections ?? DEFAULT_SECTION_ORDER;
}
