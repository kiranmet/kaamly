/**
 * Route protection stub — full Auth.js session checks in Phase 2.
 */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ROLE_GATED = ["/customer", "/professional", "/admin"] as const;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isGated = ROLE_GATED.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (!isGated) {
    return NextResponse.next();
  }

  // Phase 2: inspect session cookie and redirect unauthenticated users to /login
  return NextResponse.next();
}

export const config = {
  matcher: ["/customer/:path*", "/professional/:path*", "/admin/:path*"],
};
