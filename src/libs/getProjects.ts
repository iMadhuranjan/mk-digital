import { dbConnect } from "./dbConnect";
import { Project } from "@/src/admin/models/Project";

export interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  categories: string[];
  tagline: string;
  about: string;
  images: string[];
  featured_image: string;
  tech_stack: string[];
  results: { label: string; value: string }[];
  live_url: string;
  is_featured: boolean;
  order: number;
}

export async function getProjects(): Promise<ProjectItem[]> {
  try {
    await dbConnect();
    const docs = await Project.find({ is_deleted: false, is_published: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return (docs as any[]).map((d) => ({
      _id:            d._id.toString(),
      title:          d.title,
      slug:           d.slug,
      categories:     d.categories ?? [],
      tagline:        d.tagline,
      about:          d.about,
      images:         d.images ?? [],
      featured_image: d.featured_image ?? "",
      tech_stack:     d.tech_stack ?? [],
      results:        d.results ?? [],
      live_url:       d.live_url ?? "",
      is_featured:    d.is_featured ?? false,
      order:          d.order ?? 0,
    }));
  } catch {
    return [];
  }
}
