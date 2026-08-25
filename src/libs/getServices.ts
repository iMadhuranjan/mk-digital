import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "./dbConnect";
import { Service } from "@/src/admin/models/Service";

export interface ServiceItem {
  _id: string;
  title: string;
  desc: string;
  features: string[];
  icon: string;
  link: string;
  sort_order: number;
}

export async function getActiveServices(): Promise<ServiceItem[]> {
  noStore();
  try {
    await dbConnect();
    const docs = await Service.find({ is_active: true, is_deleted: false })
      .sort({ sort_order: 1, createdAt: 1 })
      .select("title desc features icon link sort_order")
      .lean();

    return docs.map((d: any) => ({
      _id:        String(d._id),
      title:      d.title,
      desc:       d.desc,
      features:   d.features ?? [],
      icon:       d.icon ?? "",
      link:       d.link ?? "",
      sort_order: d.sort_order ?? 0,
    }));
  } catch {
    return [];
  }
}

export interface FooterServiceItem {
  _id: string;
  title: string;
  link: string;
}

export async function getFooterServices(): Promise<FooterServiceItem[]> {
  noStore();
  try {
    await dbConnect();
    const docs = await Service.find({ is_active: true, is_deleted: false, show_in_footer: true })
      .sort({ sort_order: 1, createdAt: 1 })
      .select("title link")
      .lean();

    return docs.map((d: any) => ({
      _id:   String(d._id),
      title: d.title,
      link:  d.link || "#services",
    }));
  } catch {
    return [];
  }
}
