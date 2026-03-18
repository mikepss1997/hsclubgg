import { env } from "@/lib/config/env";

const STEAM_OPENID_ENDPOINT = "https://steamcommunity.com/openid/login";

type VerifySteamAssertionInput = {
  params: URLSearchParams;
};

export function getBaseUrl() {
  const rawBaseUrl = env.appUrl ?? "http://localhost:3000";
  return rawBaseUrl.endsWith("/") ? rawBaseUrl.slice(0, -1) : rawBaseUrl;
}

export function getSteamLoginUrl() {
  const callbackUrl = `${getBaseUrl()}/api/auth/steam/callback`;

  const query = new URLSearchParams({
    "openid.ns": "http://specs.openid.net/auth/2.0",
    "openid.mode": "checkid_setup",
    "openid.return_to": callbackUrl,
    "openid.realm": getBaseUrl(),
    "openid.identity": "http://specs.openid.net/auth/2.0/identifier_select",
    "openid.claimed_id": "http://specs.openid.net/auth/2.0/identifier_select",
  });

  return `${STEAM_OPENID_ENDPOINT}?${query.toString()}`;
}

export async function verifySteamAssertion({
  params,
}: VerifySteamAssertionInput) {
  const body = new URLSearchParams(params);
  body.set("openid.mode", "check_authentication");

  const verificationResponse = await fetch(STEAM_OPENID_ENDPOINT, {
    method: "POST",
    body,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    cache: "no-store",
  });

  const verificationText = await verificationResponse.text();

  if (!verificationText.includes("is_valid:true")) {
    return null;
  }

  const claimedId = params.get("openid.claimed_id");

  if (!claimedId) {
    return null;
  }

  const steamId = claimedId.split("/").pop();

  if (!steamId) {
    return null;
  }

  return steamId;
}

export async function getSteamSummary(steamId: string) {
  if (!env.steamApiKey) {
    return null;
  }

  const requestUrl = new URL(
    "https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/",
  );
  requestUrl.searchParams.set("key", env.steamApiKey);
  requestUrl.searchParams.set("steamids", steamId);

  const response = await fetch(requestUrl, {
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as {
    response?: {
      players?: Array<{
        personaname?: string;
        avatarfull?: string;
      }>;
    };
  };

  const firstPlayer = data.response?.players?.[0];

  if (!firstPlayer) {
    return null;
  }

  return {
    displayName: firstPlayer.personaname ?? `Player-${steamId.slice(-4)}`,
    avatarUrl: firstPlayer.avatarfull,
  };
}
