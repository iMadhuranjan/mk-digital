import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "mk_admin_token";
const SIGNIN_PATH  = "/admin/signin";

async function isAuthenticated(req: NextRequest): Promise<boolean> {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) return false;
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? "");
    await jwtVerify(token, secret);
    return true;
  } catch {
    return false;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!pathname.startsWith("/admin")) return NextResponse.next();

  const authed = await isAuthenticated(req);

  // /admin/signin
  if (pathname.startsWith(SIGNIN_PATH)) {
    // Already logged in → go to dashboard
    if (authed) return NextResponse.redirect(new URL("/admin", req.url));
    // Not logged in → show the login page
    return NextResponse.next();
  }

  // All other /admin/* routes
  if (!authed) {
    // Visitors who don't know the login URL get sent home
    const res = NextResponse.redirect(new URL("/", req.url));
    res.cookies.set(COOKIE_NAME, "", { maxAge: 0, path: "/" });
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
