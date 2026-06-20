import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { dbConnect } from "@/src/libs/dbConnect";
import { Admin } from "@/src/admin/models/Admin";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

export async function GET() {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const admin = await Admin.findById((auth as { _id: unknown })._id).select("-password -sessionToken");
  return NextResponse.json({ admin });
}

export async function PATCH(req: NextRequest) {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, username, photo, currentPassword, newPassword } = body;

  await dbConnect();
  const admin = await Admin.findById((auth as { _id: unknown })._id);
  if (!admin) return NextResponse.json({ error: "Admin not found" }, { status: 404 });

  // Update basic fields
  if (name?.trim())     admin.name     = name.trim();
  if (username?.trim()) admin.username = username.trim();
  if (photo !== undefined) admin.photo = photo;

  // Password change
  if (newPassword) {
    if (!currentPassword) {
      return NextResponse.json({ error: "Current password required" }, { status: 400 });
    }
    const valid = await bcrypt.compare(currentPassword, admin.password);
    if (!valid) {
      return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 });
    }
    if (newPassword.length < 8) {
      return NextResponse.json({ error: "New password must be at least 8 characters" }, { status: 400 });
    }
    admin.password = await bcrypt.hash(newPassword, 12);
  }

  try {
    await admin.save();
  } catch (err: unknown) {
    if (typeof err === "object" && err !== null && "code" in err && (err as { code: number }).code === 11000) {
      const mongoErr = err as unknown as { keyPattern?: Record<string, unknown> };
      const key = Object.keys(mongoErr.keyPattern ?? {})[0] ?? "field";
      return NextResponse.json({ error: `That ${key} is already taken.` }, { status: 409 });
    }
    throw err;
  }

  return NextResponse.json({
    admin: {
      name: admin.name, username: admin.username,
      email: admin.email, photo: admin.photo, role: admin.role,
    },
  });
}
