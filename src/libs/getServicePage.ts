import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "@/src/libs/dbConnect";
import { ServicePage } from "@/src/admin/models/ServicePage";
import type { IServicePage, IFeature, IProcessStep, IPricingTier, IFaqItem } from "@/src/admin/models/ServicePage";

export type { IFeature, IProcessStep, IPricingTier, IFaqItem };
export type ServicePageData = Omit<IServicePage, keyof Document> & { _id: string };

export async function getServicePage(slug: string): Promise<ServicePageData | null> {
  noStore();
  try {
    await dbConnect();
    const doc = await ServicePage.findOne({ slug, is_published: true, is_deleted: { $ne: true } }).lean();
    if (!doc) return null;
    return JSON.parse(JSON.stringify(doc));
  } catch {
    return null;
  }
}

export async function getAllPublishedServiceSlugs(): Promise<string[]> {
  noStore();
  try {
    await dbConnect();
    const docs = await ServicePage.find({ is_published: true, is_deleted: { $ne: true } }).select("slug").lean();
    return docs.map((d) => d.slug);
  } catch {
    return [];
  }
}
