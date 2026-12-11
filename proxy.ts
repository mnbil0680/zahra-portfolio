import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, isLocale, localeCookie, locales } from "@/lib/i18n";

const hasLocale = new RegExp(`^/(${locales.join("|")})(?=/|$)`);

/**
 * Unprefixed paths are sent to the remembered language, defaulting to Arabic.
 * Already-prefixed paths pass through untouched.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (hasLocale.test(pathname)) return NextResponse.next();

  const remembered = request.cookies.get(localeCookie)?.value;
  const locale = remembered && isLocale(remembered) ? remembered : defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip framework assets, API routes and anything that looks like a file.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
