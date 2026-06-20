import { dbConnect } from "@/src/libs/dbConnect";
import { Enquiry } from "@/src/admin/models/Enquiry";
import { Project } from "@/src/admin/models/Project";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { NextResponse } from "next/server";

export async function GET() {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const fourteenDaysAgo = new Date(now.getTime() - 13 * 24 * 60 * 60 * 1000);
  fourteenDaysAgo.setHours(0, 0, 0, 0);

  const [
    totalEnquiries,
    unreadEnquiries,
    todayEnquiries,
    liveProjects,
    totalProjects,
    last14Raw,
    byServiceRaw,
    recentEnquiries,
  ] = await Promise.all([
    Enquiry.countDocuments({ is_deleted: false }),
    Enquiry.countDocuments({ is_deleted: false, is_read: false }),
    Enquiry.countDocuments({ is_deleted: false, createdAt: { $gte: startOfToday } }),
    Project.countDocuments({ is_deleted: false, is_published: true }),
    Project.countDocuments({ is_deleted: false }),

    // enquiries per day last 14 days
    Enquiry.aggregate([
      { $match: { is_deleted: false, createdAt: { $gte: fourteenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),

    // enquiries by service
    Enquiry.aggregate([
      { $match: { is_deleted: false } },
      {
        $group: {
          _id: { $ifNull: ["$service_name", "Unknown"] },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]),

    // recent enquiries
    Enquiry.find({ is_deleted: false })
      .sort({ createdAt: -1 })
      .limit(7)
      .select("name email service_name selected_plan is_read createdAt")
      .lean(),
  ]);

  // Fill in missing days so the chart has a value for every day
  const last14Days: { date: string; count: number }[] = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(fourteenDaysAgo.getTime() + i * 24 * 60 * 60 * 1000);
    const key = d.toISOString().slice(0, 10);
    const found = (last14Raw as { _id: string; count: number }[]).find((x) => x._id === key);
    last14Days.push({ date: key, count: found ? found.count : 0 });
  }

  const byService = (byServiceRaw as { _id: string; count: number }[])
    .filter((x) => x._id && x._id.trim())
    .map((x) => ({ service: x._id, count: x.count }));

  return NextResponse.json({
    stats: { totalEnquiries, unreadEnquiries, todayEnquiries, liveProjects, totalProjects },
    last14Days,
    byService,
    recentEnquiries,
  });
}
