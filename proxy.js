import { NextResponse } from "next/server";

const SITE_UNLOCK_AT = Date.parse("2026-07-01T00:00:00+03:00");
const PUBLIC_FILE = /\.[^/]+$/;

function isPublicPath(pathname) {
  return (
    pathname === "/locked" ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    PUBLIC_FILE.test(pathname)
  );
}

export function proxy(request) {
  const { pathname, search } = request.nextUrl;

  if (
    Date.now() >= SITE_UNLOCK_AT ||
    request.nextUrl.searchParams.get("previewSite") === "1" ||
    isPublicPath(pathname)
  ) {
    return NextResponse.next();
  }

  const lockedUrl = request.nextUrl.clone();
  lockedUrl.pathname = "/locked";
  lockedUrl.search = "";
  lockedUrl.searchParams.set("next", `${pathname}${search}`);

  return NextResponse.redirect(lockedUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
