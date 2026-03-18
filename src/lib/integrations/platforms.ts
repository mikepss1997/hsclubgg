export type PlatformKey = "steam" | "faceit" | "gamersclub";

export type PlatformAccount = {
  platform: PlatformKey;
  playerId: string;
  username?: string;
  level?: number;
  elo?: number;
  metadata?: Record<string, unknown>;
  syncedAt?: string;
};

export type LinkedPlayerProfile = {
  internalPlayerId: string;
  displayName: string;
  avatarUrl?: string;
  platformAccounts: PlatformAccount[];
};

export type PlatformSyncResult = {
  player: LinkedPlayerProfile;
  provider: PlatformKey;
  success: boolean;
  message?: string;
};
