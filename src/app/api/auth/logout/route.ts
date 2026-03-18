import { NextResponse } from "next/server";

import { clearSessionCookie } from "@/lib/auth/session";
import { getBaseUrl } from "@/lib/auth/steam";

export async function GET() {
  await clearSessionCookie();
  return NextResponse.redirect(`${getBaseUrl()}/?auth=logout`);
}
