import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

import { env } from "@/lib/config/env";

const SESSION_COOKIE_NAME = "hsclub_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export type UserSession = {
  profileId: string;
  steamId: string;
  discordLinked: boolean;
  expiresAt: string;
  displayName?: string;
  avatarUrl?: string;
};

function getSessionSecret() {
  const secret = env.sessionSecret;

  if (!secret) {
    throw new Error("SESSION_SECRET is not defined.");
  }

  return new TextEncoder().encode(secret);
}

export async function issueSessionCookie(session: UserSession) {
  const token = await new SignJWT(session)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getSessionSecret());

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE_SECONDS,
    path: "/",
  });
}

export async function readSessionCookie() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, getSessionSecret());

    return {
      profileId: String(payload.profileId),
      steamId: String(payload.steamId),
      discordLinked: Boolean(payload.discordLinked),
      expiresAt: String(payload.expiresAt),
      displayName:
        typeof payload.displayName === "string"
          ? payload.displayName
          : undefined,
      avatarUrl:
        typeof payload.avatarUrl === "string" ? payload.avatarUrl : undefined,
    } satisfies UserSession;
  } catch {
    cookieStore.delete(SESSION_COOKIE_NAME);
    return null;
  }
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
