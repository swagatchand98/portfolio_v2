/**
 * Fetches GitHub contribution data from the public, no-auth
 * github-contributions-api (jogruber). Returns a normalized shape the
 * Contributions component can render directly. Never throws — on any failure
 * it returns an empty dataset so the page degrades gracefully.
 */

export type ContributionDay = {
  date: string;
  count: number;
  /** 0 (none) … 4 (most) */
  level: number;
};

export type ContributionData = {
  total: number;
  /** Flat list of the last ~year of days, oldest → newest. */
  days: ContributionDay[];
};

type ApiResponse = {
  total: Record<string, number>;
  contributions: { date: string; count: number; level: number }[];
};

const EMPTY: ContributionData = { total: 0, days: [] };

export async function getContributions(
  username: string,
): Promise<ContributionData> {
  const url = `https://github-contributions-api.jogruber.de/v4/${username}?y=last`;

  try {
    const res = await fetch(url, {
      // Revalidate hourly — keeps the heatmap fresh without hammering the API.
      next: { revalidate: 3600 },
    });

    if (!res.ok) return EMPTY;

    const data = (await res.json()) as ApiResponse;
    const days = data.contributions ?? [];

    // Keep only the trailing 53 weeks (371 days) for a clean grid.
    const trimmed = days.slice(-371);
    const total = trimmed.reduce((sum, d) => sum + (d.count ?? 0), 0);

    return {
      total,
      days: trimmed.map((d) => ({
        date: d.date,
        count: d.count ?? 0,
        level: d.level ?? 0,
      })),
    };
  } catch {
    return EMPTY;
  }
}

/** Groups a flat day list into weeks (columns), each padded to 7 days. */
export function toWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];

  // Pad the front so the first column starts on Sunday.
  const firstDow = new Date(days[0].date).getUTCDay(); // 0 = Sunday
  const padded: (ContributionDay | null)[] = [
    ...Array(firstDow).fill(null),
    ...days,
  ];

  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    const week = padded.slice(i, i + 7);
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }
  return weeks;
}
