// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
const CANON = "minecraftpulse.ru";

export function middleware(req: NextRequest) {
  const url = new URL(req.url);
  if (url.hostname.startsWith("www.")) {
    url.hostname = CANON;
    return NextResponse.redirect(url, 308);
  }
  if (url.pathname.endsWith("/") && url.pathname !== "/") {
    url.pathname = url.pathname.slice(0, -1);
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next|static|favicon.ico).*)"] };
