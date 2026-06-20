import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const a = admin as { name: string; username: string; email: string; photo: string; role: string };
  return NextResponse.json({
    admin: { name: a.name, username: a.username, email: a.email, photo: a.photo, role: a.role },
  });
}
