import { NextRequest, NextResponse } from "next/server";

import { upsertSteamPlayer } from "@/lib/auth/player";
import { issueSessionCookie } from "@/lib/auth/session";
import {
  getBaseUrl,
  getSteamSummary,
  verifySteamAssertion,
} from "@/lib/auth/steam";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);

  const steamId = await verifySteamAssertion({
    params: requestUrl.searchParams,
  });

  if (!steamId) {
    return NextResponse.redirect(`${getBaseUrl()}/?auth=steam_error`);
  }

  const summary = await getSteamSummary(steamId);
  const displayName = summary?.displayName ?? `Steam-${steamId.slice(-6)}`;

  const profile = await upsertSteamPlayer({
    steamId,
    displayName,
    avatarUrl: summary?.avatarUrl,
  });

  await issueSessionCookie({
    profileId: String(profile._id),
    steamId,
    discordLinked: Boolean(profile.discordUserId),
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
    displayName,
    avatarUrl: summary?.avatarUrl,
  });

  return NextResponse.redirect(`${getBaseUrl()}/?auth=steam_ok`);
}
