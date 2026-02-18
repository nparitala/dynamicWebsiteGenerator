import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, decodeSession } from "@/lib/auth";

export function proxy(request: NextRequest) {
  const session = decodeSession(request.cookies.get(SESSION_COOKIE)?.value ?? null);
  const { pathname, search } = request.nextUrl;

  if (pathname.startsWith("/studio")) {
    if (!session || session.role !== "admin") {
      const loginUrl = new URL(`/login?next=${encodeURIComponent(pathname + search)}&role=admin`, request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (pathname.startsWith("/checkout")) {
    if (!session || session.role !== "user") {
      const loginUrl = new URL(`/login?next=${encodeURIComponent(pathname + search)}&role=user`, request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/studio/:path*", "/checkout/:path*"]
};
