import crypto from "node:crypto";

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { env } from "@/lib/config/env";
import { readSessionCookie } from "@/lib/auth/session";
import { getBaseUrl } from "@/lib/auth/steam";

const DISCORD_STATE_COOKIE = "hsclub_discord_state";

function buildDiscordAuthUrl(state: string) {
  const callback =
    env.discordRedirectUri ?? `${getBaseUrl()}/api/auth/discord/callback`;
  const authUrl = new URL("https://discord.com/api/oauth2/authorize");

  authUrl.searchParams.set("client_id", env.discordClientId ?? "");
  authUrl.searchParams.set("redirect_uri", callback);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "identify");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("prompt", "consent");

  return authUrl.toString();
}

export async function GET() {
  const session = await readSessionCookie();

  if (!session) {
    return NextResponse.redirect(
      `${getBaseUrl()}/?auth=discord_requires_login`,
    );
  }

  if (!env.discordClientId || !env.discordClientSecret) {
    return NextResponse.redirect(
      `${getBaseUrl()}/?auth=discord_not_configured`,
    );
  }

  const state = crypto.randomBytes(24).toString("hex");
  const cookieStore = await cookies();

  cookieStore.set(DISCORD_STATE_COOKIE, state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/",
  });

  return NextResponse.redirect(buildDiscordAuthUrl(state));
}
