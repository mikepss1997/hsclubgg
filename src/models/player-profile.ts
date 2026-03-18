import { Schema, model, models } from "mongoose";

const platformAccountSchema = new Schema(
  {
    platform: {
      type: String,
      enum: ["steam", "faceit", "gamersclub"],
      required: true,
    },
    playerId: { type: String, required: true },
    username: String,
    level: Number,
    elo: Number,
    metadata: Schema.Types.Mixed,
    syncedAt: Date,
  },
  { _id: false },
);

const playerProfileSchema = new Schema(
  {
    steamId: { type: String, unique: true, required: true },
    displayName: { type: String, required: true, index: true },
    avatarUrl: String,
    discordUserId: { type: String, unique: true, sparse: true },
    rankingPoints: { type: Number, default: 0, index: true },
    platformAccounts: {
      type: [platformAccountSchema],
      default: [],
    },
    preferences: {
      profileTheme: { type: String, default: "default" },
      isPublic: { type: Boolean, default: true },
      discordUsername: String,
      discordAvatarUrl: String,
    },
  },
  {
    timestamps: true,
  },
);

export const PlayerProfile =
  models.PlayerProfile || model("PlayerProfile", playerProfileSchema);
