import { NextResponse } from "next/server";

import { env } from "@/lib/config/env";

export async function GET() {
  return NextResponse.json({
    app: "hsclub-portal",
    status: "ok",
    timestamp: new Date().toISOString(),
    integrations: {
      discordInvite: env.discordGuildInvite,
      steam: Boolean(env.steamApiKey),
      faceit: Boolean(env.faceitApiKey),
      gamersclub: Boolean(env.gamersClubApiKey),
      allstar: Boolean(env.allstarApiKey),
      oddsProvider: Boolean(env.oddsApiKey),
    },
  });
}
