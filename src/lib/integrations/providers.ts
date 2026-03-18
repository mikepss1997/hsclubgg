import { env } from "@/lib/config/env";
import type {
  LinkedPlayerProfile,
  PlatformKey,
  PlatformSyncResult,
} from "@/lib/integrations/platforms";

export async function syncPlayerFromProvider(
  provider: PlatformKey,
  player: LinkedPlayerProfile,
): Promise<PlatformSyncResult> {
  const missingKeyByProvider: Record<PlatformKey, string | undefined> = {
    steam: env.steamApiKey,
    faceit: env.faceitApiKey,
    gamersclub: env.gamersClubApiKey,
  };

  if (!missingKeyByProvider[provider]) {
    return {
      player,
      provider,
      success: false,
      message: `Missing API key for ${provider}.`,
    };
  }

  // Placeholder for real sync job. Will become queue workers and webhooks.
  return {
    player,
    provider,
    success: true,
    message: `${provider} sync queued.`,
  };
}
