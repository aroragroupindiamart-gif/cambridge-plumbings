import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Fast-path reject common vulnerability scanners before booting App Router SSR (saves Worker CPU)
  if (
    /\.(php|env|git|sql|bak|asp|aspx|cgi|ini|log)$/i.test(pathname) ||
    pathname.startsWith("/wp-") ||
    pathname.startsWith("/.well-known/acme-challenge") === false && pathname.startsWith("/.")
  ) {
    return new NextResponse(null, { status: 404 });
  }

  // Normalize uppercase state/city paths (e.g. /TX/austin -> /tx/austin) with 308 permanent redirect
  if (/^\/[A-Z]{2}(\/|$)/.test(pathname)) {
    const lowerUrl = new URL(request.url);
    lowerUrl.pathname = pathname.toLowerCase();
    return NextResponse.redirect(lowerUrl, 308);
  }

  // Intercept crawler artifacts: /&, /$, /{state}/{city}, or any un-interpolated template variables
  if (
    pathname === "/&" ||
    pathname === "/$" ||
    pathname.includes("{") ||
    pathname.includes("}") ||
    pathname.includes("%7B") ||
    pathname.includes("%7D")
  ) {
    return NextResponse.redirect(new URL("/", request.url), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
