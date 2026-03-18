const requiredServerEnvs = [
  "MONGODB_URI",
  "DISCORD_GUILD_INVITE",
  "SESSION_SECRET",
] as const;

type RequiredServerEnv = (typeof requiredServerEnvs)[number];

function getRequiredEnv(key: RequiredServerEnv): string {
  const value = process.env[key];

  if (!value || value.trim().length === 0) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

export const env = {
  mongodbUri: process.env.MONGODB_URI,
  appUrl: process.env.APP_URL,
  sessionSecret: process.env.SESSION_SECRET,
  discordGuildInvite:
    process.env.DISCORD_GUILD_INVITE ?? "https://discord.gg/hsclubgg",
  discordClientId: process.env.DISCORD_CLIENT_ID,
  discordClientSecret: process.env.DISCORD_CLIENT_SECRET,
  discordRedirectUri: process.env.DISCORD_REDIRECT_URI,
  steamApiKey: process.env.STEAM_API_KEY,
  faceitApiKey: process.env.FACEIT_API_KEY,
  gamersClubApiKey: process.env.GAMERSCLUB_API_KEY,
  allstarApiKey: process.env.ALLSTAR_API_KEY,
  oddsApiKey: process.env.ODDS_API_KEY,
  hltvRankingUrl: process.env.HLTV_RANKING_URL,
  valveRankingUrl: process.env.VALVE_RANKING_URL,
  assertServerEnv() {
    requiredServerEnvs.forEach((key) => {
      getRequiredEnv(key);
    });
  },
};
