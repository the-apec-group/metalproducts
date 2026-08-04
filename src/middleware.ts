import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const redirects: Record<string, string> = {
  "/sample-page": "/",
  "/home": "/",
  "/hello-world": "/",
  "/category/uncategorized": "/",
  "/feed": "/",
  "/privacy": "/privacy-policy",
  "/about-us": "/about",
  "/terms": "/terms-of-use",
  "/contact-us": "/contact",
  "/above-ground-tank": "/above-ground-tanks",
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  if (redirects[pathname]) {
    const url = request.nextUrl.clone();
    url.pathname = redirects[pathname];
    return NextResponse.redirect(url, 301);
  }
  
  return NextResponse.next();
}

// NOTE: `matcher` must be a static literal so Next.js can analyze it at build time.
// Keep this list in sync with `redirects` keys above.
export const config = {
  matcher: [
    "/sample-page",
    "/home",
    "/hello-world",
    "/category/uncategorized",
    "/feed",
    "/privacy",
    "/about-us",
    "/terms",
    "/contact-us",
    "/above-ground-tank",
  ],
};
