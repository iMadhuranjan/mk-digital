import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "./dbConnect";
import { ClientLogo } from "@/src/admin/models/ClientLogo";

export interface ClientLogoItem {
  _id:         string;
  name:        string;
  logo:        string;
  logo_height: number;
}

export async function getActiveClientLogos(): Promise<ClientLogoItem[]> {
  noStore();
  try {
    await dbConnect();
    const docs = await ClientLogo.find({ is_active: true, is_deleted: false })
      .sort({ sort_order: 1, createdAt: 1 })
      .select("name logo logo_height")
      .lean();
    return docs.map((d: any) => ({
      _id:         String(d._id),
      name:        d.name,
      logo:        d.logo        ?? "",
      logo_height: d.logo_height ?? 70,
    }));
  } catch {
    return [];
  }
}
