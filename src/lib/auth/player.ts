import { connectMongo } from "@/lib/db/mongoose";
import { PlayerProfile } from "@/models/player-profile";

type SteamIdentity = {
  steamId: string;
  displayName: string;
  avatarUrl?: string;
};

export async function upsertSteamPlayer(identity: SteamIdentity) {
  await connectMongo();

  const existing = await PlayerProfile.findOne({ steamId: identity.steamId });

  if (existing) {
    existing.displayName = identity.displayName;
    existing.avatarUrl = identity.avatarUrl;

    const hasSteamAccount = existing.platformAccounts.some(
      (account: { platform: string; playerId: string }) =>
        account.platform === "steam" && account.playerId === identity.steamId,
    );

    if (!hasSteamAccount) {
      existing.platformAccounts.push({
        platform: "steam",
        playerId: identity.steamId,
        username: identity.displayName,
        syncedAt: new Date(),
      });
    }

    await existing.save();
    return existing;
  }

  return PlayerProfile.create({
    steamId: identity.steamId,
    displayName: identity.displayName,
    avatarUrl: identity.avatarUrl,
    platformAccounts: [
      {
        platform: "steam",
        playerId: identity.steamId,
        username: identity.displayName,
        syncedAt: new Date(),
      },
    ],
  });
}

export async function attachDiscordToProfile(
  profileId: string,
  discordUser: { id: string; username: string; avatar?: string },
) {
  await connectMongo();

  const avatarUrl = discordUser.avatar
    ? `https://cdn.discordapp.com/avatars/${discordUser.id}/${discordUser.avatar}.png`
    : undefined;

  const profile = await PlayerProfile.findByIdAndUpdate(
    profileId,
    {
      discordUserId: discordUser.id,
      $set: {
        "preferences.discordUsername": discordUser.username,
        ...(avatarUrl ? { "preferences.discordAvatarUrl": avatarUrl } : {}),
      },
    },
    { new: true },
  );

  return profile;
}

export async function getProfileIdentity(profileId: string) {
  await connectMongo();

  return PlayerProfile.findById(profileId)
    .select("displayName avatarUrl steamId discordUserId")
    .lean<{
      displayName?: string;
      avatarUrl?: string;
      steamId?: string;
      discordUserId?: string;
    } | null>();
}
