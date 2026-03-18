import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import { attachDiscordToProfile } from "@/lib/auth/player";
import { readSessionCookie, issueSessionCookie } from "@/lib/auth/session";
import { getBaseUrl } from "@/lib/auth/steam";
import { env } from "@/lib/config/env";

const DISCORD_STATE_COOKIE = "hsclub_discord_state";

type DiscordTokenResponse = {
  access_token: string;
  token_type: string;
  error?: string;
  error_description?: string;
};

type DiscordUserResponse = {
  id: string;
  username: string;
  avatar?: string;
};

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const state = requestUrl.searchParams.get("state");
  const code = requestUrl.searchParams.get("code");

  const session = await readSessionCookie();
  const cookieStore = await cookies();
  const expectedState = cookieStore.get(DISCORD_STATE_COOKIE)?.value;

  cookieStore.delete(DISCORD_STATE_COOKIE);

  if (!session) {
    return NextResponse.redirect(
      `${getBaseUrl()}/?auth=discord_requires_login`,
    );
  }

  if (!state || !expectedState || state !== expectedState) {
    return NextResponse.redirect(`${getBaseUrl()}/?auth=discord_state_error`);
  }

  if (!code || !env.discordClientId || !env.discordClientSecret) {
    return NextResponse.redirect(`${getBaseUrl()}/?auth=discord_config_error`);
  }

  const callbackUrl =
    env.discordRedirectUri ?? `${getBaseUrl()}/api/auth/discord/callback`;

  const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: env.discordClientId,
      client_secret: env.discordClientSecret,
      grant_type: "authorization_code",
      code,
      redirect_uri: callbackUrl,
    }),
    cache: "no-store",
  });

  if (!tokenResponse.ok) {
    const tokenErrorText = await tokenResponse.text();
    let errorCode = "unknown";

    try {
      const parsedError = JSON.parse(tokenErrorText) as {
        error?: string;
      };

      if (parsedError.error) {
        errorCode = parsedError.error;
      }
    } catch {
      errorCode = tokenErrorText.slice(0, 48) || "unknown";
    }

    return NextResponse.redirect(
      `${getBaseUrl()}/?auth=discord_token_error&reason=${encodeURIComponent(errorCode)}`,
    );
  }

  const token = (await tokenResponse.json()) as DiscordTokenResponse;

  const discordUserResponse = await fetch("https://discord.com/api/users/@me", {
    headers: {
      Authorization: `${token.token_type} ${token.access_token}`,
    },
    cache: "no-store",
  });

  if (!discordUserResponse.ok) {
    return NextResponse.redirect(`${getBaseUrl()}/?auth=discord_user_error`);
  }

  const discordUser = (await discordUserResponse.json()) as DiscordUserResponse;

  const profile = await attachDiscordToProfile(session.profileId, discordUser);

  if (!profile) {
    return NextResponse.redirect(`${getBaseUrl()}/?auth=discord_profile_error`);
  }

  await issueSessionCookie({
    profileId: String(profile._id),
    steamId: session.steamId,
    discordLinked: true,
    expiresAt: session.expiresAt,
    displayName: session.displayName,
    avatarUrl: session.avatarUrl,
  });

  return NextResponse.redirect(`${getBaseUrl()}/?auth=discord_ok`);
}
