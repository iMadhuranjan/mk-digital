import type { MetadataRoute } from "next";
import { dbConnect } from "@/src/libs/dbConnect";
import { Project } from "@/src/admin/models/Project";
import { ServicePage } from "@/src/admin/models/ServicePage";

export const dynamic = "force-dynamic";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mkdigital.in";

const staticRoutes: MetadataRoute.Sitemap = [
  {
    url: SITE_URL,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1.0,
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    await dbConnect();

    const [projects, servicePages] = await Promise.all([
      Project.find({ is_deleted: false, is_published: true })
        .select("slug updatedAt")
        .lean(),
      ServicePage.find({ is_deleted: false })
        .select("slug updatedAt")
        .lean(),
    ]);

    const projectRoutes: MetadataRoute.Sitemap = (projects as any[]).map((p) => ({
      url: `${SITE_URL}/projects/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

    const serviceRoutes: MetadataRoute.Sitemap = (servicePages as any[]).map((s) => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: s.updatedAt ? new Date(s.updatedAt) : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

    return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
  } catch {
    return staticRoutes;
  }
}
