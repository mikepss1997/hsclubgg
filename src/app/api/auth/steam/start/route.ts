import { NextResponse } from "next/server";

import { getSteamLoginUrl } from "@/lib/auth/steam";

export async function GET() {
  return NextResponse.redirect(getSteamLoginUrl());
}
