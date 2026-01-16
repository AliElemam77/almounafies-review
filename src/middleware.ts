import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SUPPORTED_LOCALES = ["en", "ar"];
const DEFAULT_LOCALE = "ar";

const isSystemPath = (pathname: string) => {
  return (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/robots.txt") ||
    pathname.startsWith("/sitemap") ||
    (pathname.startsWith("/") && pathname.split("/")[1]?.includes(".")) ||
    pathname.startsWith("/static") ||
    pathname.startsWith("/assets") ||
    pathname.startsWith("/fonts")
  );
};

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (isSystemPath(pathname)) return NextResponse.next();

  const segments = pathname.split("/").filter(Boolean);
  const lang = segments[0];

  if (!SUPPORTED_LOCALES.includes(lang as string)) {
    const url = req.nextUrl.clone();
    segments[0] = DEFAULT_LOCALE;
    url.pathname = "/" + segments.join("/");
    return NextResponse.redirect(url, 301);
  }
 

  if (segments[1] === "countries") {
    const url = req.nextUrl.clone();
    segments[1] = "travel-guide";
    url.pathname = "/" + segments.join("/");
    return NextResponse.redirect(url, 301);
  }

  if (pathname.includes("/hotels/cairo")) {
    if (lang === "en") {
      return NextResponse.redirect(
        "https://www.almounafies.com/en/hotels/hotel-cairo",
        301
      );
    } else {
      return NextResponse.redirect(
        "https://www.almounafies.com/ar/hotels/hotel-cairo",
        301
      );
    }
  }

  if (pathname.includes("international-tour-packages/armenia/armenia-1")) {
    if (lang === "en") {
      return NextResponse.redirect(
        "https://www.almounafies.com/en/packages/international-tour-packages/armenia/tours-armenia",
        301
      );
    } else {
      return NextResponse.redirect(
        "https://www.almounafies.com/ar/packages/international-tour-packages/armenia/tours-armenia",
        301
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|robots.txt|sitemap).*)"],
};
