import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { cookies } from "next/headers";
import { dbConnect } from "@/src/libs/dbConnect";
import { Admin } from "@/src/admin/models/Admin";

const JWT_SECRET = process.env.JWT_SECRET as string;
export const COOKIE_NAME = "mk_admin_token";
export const SESSION_TTL_MS = 60 * 60 * 1000; // 1 hour

export interface AdminJwtPayload {
  adminId: string;
  email: string;
  sessionToken: string;
  iat?: number;
  exp?: number;
}

export function signAdminJwt(payload: Omit<AdminJwtPayload, "iat" | "exp">) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
}

export function verifyAdminJwt(token: string): AdminJwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AdminJwtPayload;
  } catch {
    return null;
  }
}

export function generateSessionToken() {
  return uuidv4();
}

// Server-side: verify request has valid JWT + matching session in DB
export async function getAuthenticatedAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifyAdminJwt(token);
  if (!payload) return null;

  await dbConnect();
  const admin = await Admin.findById(payload.adminId).lean();
  if (!admin) return null;

  // Session token mismatch means a newer login replaced this session
  if (admin.sessionToken !== payload.sessionToken) return null;

  // Session expiry check
  if (!admin.sessionExpiresAt || new Date() > new Date(admin.sessionExpiresAt)) return null;

  return admin;
}
