import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";
import { Admin } from "@/src/admin/models/Admin";
import { dbConnect } from "@/src/libs/dbConnect";
import { COOKIE_NAME } from "@/src/admin/lib/adminAuth";

export async function POST() {
  const admin = await getAuthenticatedAdmin();

  if (admin) {
    await dbConnect();
    // Invalidate session in DB
    await Admin.findByIdAndUpdate((admin as { _id: unknown })._id, {
      sessionToken:     null,
      sessionExpiresAt: null,
    });
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set(COOKIE_NAME, "", { maxAge: 0, path: "/" });
  return res;
}
