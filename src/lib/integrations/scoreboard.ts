export type LiveMatch = {
  id: string;
  league: string;
  teamA: string;
  teamB: string;
  scoreA: number;
  scoreB: number;
  map: string;
  status: "scheduled" | "live" | "finished";
  startsAt: string;
};

export async function fetchLiveOfficialMatches(): Promise<LiveMatch[]> {
  // Placeholder response while official providers are integrated.
  return [
    {
      id: "hsclub-showmatch-001",
      league: "HS Club Invitational",
      teamA: "Alpha Five",
      teamB: "Breach Core",
      scoreA: 9,
      scoreB: 7,
      map: "de_inferno",
      status: "live",
      startsAt: new Date().toISOString(),
    },
  ];
}
