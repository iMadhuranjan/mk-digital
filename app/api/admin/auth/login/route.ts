import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { dbConnect } from "@/src/libs/dbConnect";
import { Admin } from "@/src/admin/models/Admin";
import {
  signAdminJwt,
  generateSessionToken,
  COOKIE_NAME,
  SESSION_TTL_MS,
} from "@/src/admin/lib/adminAuth";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    // Step 1: Validate against ENV credentials
    const envEmail    = process.env.ADMIN_EMAIL?.toLowerCase().trim();
    const envPassword = process.env.ADMIN_PASSWORD?.trim();

    if (!envEmail || !envPassword) {
      return NextResponse.json({ error: "Admin credentials not configured" }, { status: 500 });
    }

    if (email.toLowerCase().trim() !== envEmail) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Step 2: Check DB
    await dbConnect();
    let admin = await Admin.findOne({ email: envEmail });

    if (!admin) {
      // First ever login — verify against ENV password, then seed the DB entry
      if (password.trim() !== envPassword) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }
      const hashedPassword = await bcrypt.hash(envPassword, 12);
      admin = await Admin.create({
        name:     "MK Admin",
        username: "mkadmin",
        email:    envEmail,
        password: hashedPassword,
        photo:    "",
        role:     "admin",
      });
    } else {
      // Admin exists — always verify against the DB hash so profile password changes work
      const passwordValid = await bcrypt.compare(password.trim(), admin.password);
      if (!passwordValid) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }
    }

    // Step 3: Generate new session token (invalidates any previous session)
    const sessionToken     = generateSessionToken();
    const sessionExpiresAt = new Date(Date.now() + SESSION_TTL_MS);

    await Admin.findByIdAndUpdate(admin._id, {
      sessionToken,
      sessionExpiresAt,
      lastLoginAt: new Date(),
    });

    // Step 4: Sign JWT embedding the session token
    const jwt = signAdminJwt({
      adminId:      String(admin._id),
      email:        admin.email,
      sessionToken,
    });

    // Step 5: Set httpOnly cookie
    const res = NextResponse.json({
      success: true,
      admin: {
        name:  admin.name,
        email: admin.email,
        photo: admin.photo,
        role:  admin.role,
      },
    });

    res.cookies.set(COOKIE_NAME, jwt, {
      httpOnly: true,
      secure:   process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge:   SESSION_TTL_MS / 1000,
      path:     "/",
    });

    return res;
  } catch (err) {
    console.error("[admin/login]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
