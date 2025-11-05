import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";


export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/api/soundcloud/")) {
    return NextResponse.next();
  }

  if (pathname === "/api/soundcloud/me") {
    return NextResponse.next();
  }

  const token = request.cookies.get("sc_access_token");
  if (!token) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/soundcloud/:path*"],
};
