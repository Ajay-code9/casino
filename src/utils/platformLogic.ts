import type { DemoMatch } from '../data/matches';
import type { FeaturedGame, GameTabId } from '../data/games';
import type { SportId } from '../data/sports';

export interface MatchFilterOptions {
  activeSport: SportId;
  searchQuery: string;
  liveOnly: boolean;
  virtualOnly: boolean;
}

/**
 * Normalizes search query; search filtering only activates at 3+ non-whitespace characters
 * to match the header search contract ("Search Events (At least 3 letters)...").
 */
export function getEffectiveSearchTerm(rawQuery: string): string {
  const trimmed = rawQuery.trim().toLowerCase();
  return trimmed.length >= 3 ? trimmed : '';
}

/**
 * Filters matches by active sport, live/virtual toggles, and 3-character search query.
 */
export function filterMatches(matches: DemoMatch[], options: MatchFilterOptions): DemoMatch[] {
  const term = getEffectiveSearchTerm(options.searchQuery);

  return matches.filter((match) => {
    // Sport filter: 'home', 'sportsbook', 'aviator', 'fantasy11' show broad overview unless a specific sport is chosen
    const showsAllSports =
      options.activeSport === 'home' ||
      options.activeSport === 'sportsbook' ||
      options.activeSport === 'aviator' ||
      options.activeSport === 'fantasy11';

    if (!showsAllSports && match.sportId !== options.activeSport) {
      return false;
    }

    if (options.liveOnly && !match.isLive) {
      return false;
    }

    if (options.virtualOnly && !match.isVirtual) {
      return false;
    }

    if (term) {
      const haystack = `${match.teamA} ${match.teamB} ${match.competition} ${match.sportName}`.toLowerCase();
      if (!haystack.includes(term)) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Groups filtered matches by sportId preserving deterministic order (Cricket first, then Football, Tennis, etc.).
 */
export function groupMatchesBySport(
  matches: DemoMatch[]
): Array<{ sportId: SportId; sportName: string; items: DemoMatch[] }> {
  const map = new Map<SportId, { sportId: SportId; sportName: string; items: DemoMatch[] }>();
  for (const m of matches) {
    const existing = map.get(m.sportId);
    if (existing) {
      existing.items.push(m);
    } else {
      map.set(m.sportId, { sportId: m.sportId, sportName: m.sportName, items: [m] });
    }
  }
  return Array.from(map.values());
}

/**
 * Filters featured games by active tab and optional 3-char search query.
 */
export function filterFeaturedGames(
  games: FeaturedGame[],
  activeTab: GameTabId,
  searchQuery: string
): FeaturedGame[] {
  const term = getEffectiveSearchTerm(searchQuery);
  if (term) {
    // Deduplicate by title across tabs when actively searching
    const seen = new Set<string>();
    return games.filter((g) => {
      const matchesTerm =
        g.title.toLowerCase().includes(term) || g.provider.toLowerCase().includes(term);
      if (!matchesTerm || seen.has(g.title)) {
        return false;
      }
      seen.add(g.title);
      return true;
    });
  }
  return games.filter((g) => g.tab === activeTab);
}

/**
 * Computes a wrapped carousel slice of `windowSize` items starting at `offset`.
 */
export function getCarouselWindow<T>(items: T[], offset: number, windowSize: number): T[] {
  if (items.length === 0 || windowSize <= 0) return [];
  if (items.length <= windowSize) return items;

  const normalizedOffset = ((offset % items.length) + items.length) % items.length;
  const result: T[] = [];
  for (let i = 0; i < windowSize; i++) {
    result.push(items[(normalizedOffset + i) % items.length]);
  }
  return result;
}

/**
 * Formats a Date into compact header date & 24-hour live clock strings.
 */
export function formatHeaderDateTime(date: Date): { dateStr: string; timeStr: string } {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(date.getDate()).padStart(2, '0');
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return {
    dateStr: `${day} ${month} ${year}`,
    timeStr: `${hours}:${minutes}:${seconds}`,
  };
}

export interface BetSlipSelection {
  key: string;
  matchLabel: string;
  outcomeLabel: string;
  side: 'Back' | 'Lay';
  price: string;
  source?: string;
}

/**
 * Toggles a sample odds selection in the Bet Slip list.
 * Clicking an already-selected cell removes it; clicking a new cell appends it.
 */
export function toggleBetSlipSelection(
  current: BetSlipSelection[],
  item: BetSlipSelection
): BetSlipSelection[] {
  const exists = current.some((entry) => entry.key === item.key);
  if (exists) {
    return current.filter((entry) => entry.key !== item.key);
  }
  return [...current, item];
}

/**
 * Removes a single selection from the Bet Slip by its cell key.
 */
export function removeBetSlipSelection(
  current: BetSlipSelection[],
  key: string
): BetSlipSelection[] {
  return current.filter((entry) => entry.key !== key);
}

/**
 * Toggles an ID inside an array of expanded accordion/category IDs independently
 * so multiple items can be open simultaneously.
 */
export function toggleExpandedId(currentIds: string[], id: string): string[] {
  if (currentIds.includes(id)) {
    return currentIds.filter((item) => item !== id);
  }
  return [...currentIds, id];
}

export interface DetailMarketRow {
  id: string;
  runnerLabel: string;
  subLabel?: string;
  backPrice: string;
  backVol: string;
  layPrice: string;
  layVol: string;
}

export interface DetailMarketGroup {
  id: string;
  title: string;
  tag: string;
  backHeader: string;
  layHeader: string;
  rows: DetailMarketRow[];
}

/**
 * Generates deterministic, sport-tailored sample markets for the in-place Match Detail view.
 */
export function buildMatchDetailMarkets(match: DemoMatch): DetailMarketGroup[] {
  const matchOddsRows: DetailMarketRow[] = [
    {
      id: `${match.id}-mo-1`,
      runnerLabel: match.teamA,
      subLabel: 'Outcome 1',
      backPrice: match.outcome1.back?.price ?? '1.90',
      backVol: match.outcome1.back?.volume ?? '20.0K',
      layPrice: match.outcome1.lay?.price ?? '1.94',
      layVol: match.outcome1.lay?.volume ?? '16.5K',
    },
    ...(match.outcomeX.back && match.outcomeX.lay
      ? [
          {
            id: `${match.id}-mo-x`,
            runnerLabel: 'Draw / Tie',
            subLabel: 'Outcome X',
            backPrice: match.outcomeX.back.price,
            backVol: match.outcomeX.back.volume,
            layPrice: match.outcomeX.lay.price,
            layVol: match.outcomeX.lay.volume,
          },
        ]
      : []),
    {
      id: `${match.id}-mo-2`,
      runnerLabel: match.teamB,
      subLabel: 'Outcome 2',
      backPrice: match.outcome2.back?.price ?? '2.10',
      backVol: match.outcome2.back?.volume ?? '18.0K',
      layPrice: match.outcome2.lay?.price ?? '2.14',
      layVol: match.outcome2.lay?.volume ?? '14.2K',
    },
  ];

  const groups: DetailMarketGroup[] = [
    {
      id: `${match.id}-match-odds`,
      title: 'Match Odds',
      tag: 'Sample Exchange',
      backHeader: 'Back',
      layHeader: 'Lay',
      rows: matchOddsRows,
    },
  ];

  if (match.sportId === 'cricket') {
    groups.push(
      {
        id: `${match.id}-bookmaker`,
        title: 'Bookmaker 0% Margin (Sample)',
        tag: 'BM',
        backHeader: 'Back',
        layHeader: 'Lay',
        rows: [
          {
            id: `${match.id}-bm-1`,
            runnerLabel: match.teamA,
            subLabel: 'Instant Settlement Demo',
            backPrice: match.outcome1.back?.price ?? '1.80',
            backVol: '85.0K',
            layPrice: match.outcome1.lay?.price ?? '1.82',
            layVol: '72.0K',
          },
          {
            id: `${match.id}-bm-2`,
            runnerLabel: match.teamB,
            subLabel: 'Instant Settlement Demo',
            backPrice: match.outcome2.back?.price ?? '2.16',
            backVol: '64.0K',
            layPrice: match.outcome2.lay?.price ?? '2.20',
            layVol: '58.0K',
          },
        ],
      },
      {
        id: `${match.id}-fancy`,
        title: 'Fancy & Session Runs (Sample)',
        tag: 'Fancy',
        backHeader: 'Yes',
        layHeader: 'No',
        rows: [
          {
            id: `${match.id}-fn-6ov`,
            runnerLabel: '6-Over Powerplay Runs',
            subLabel: 'Line: 49.5 Runs',
            backPrice: '50 / 100',
            backVol: '25.0K',
            layPrice: '49 / 100',
            layVol: '22.0K',
          },
          {
            id: `${match.id}-fn-10ov`,
            runnerLabel: '10-Over Session Runs',
            subLabel: 'Line: 84.5 Runs',
            backPrice: '85 / 100',
            backVol: '34.5K',
            layPrice: '84 / 100',
            layVol: '29.0K',
          },
          {
            id: `${match.id}-fn-innings`,
            runnerLabel: '1st Innings Total Runs',
            subLabel: 'Line: 174.5 Runs',
            backPrice: '175 / 100',
            backVol: '41.2K',
            layPrice: '174 / 100',
            layVol: '38.0K',
          },
        ],
      }
    );
  } else if (match.sportId === 'football') {
    groups.push(
      {
        id: `${match.id}-totals`,
        title: 'Over / Under 2.5 Goals (Sample)',
        tag: 'Totals',
        backHeader: 'Back',
        layHeader: 'Lay',
        rows: [
          { id: `${match.id}-ou-over`, runnerLabel: 'Over 2.5 Goals', subLabel: '90 Mins + Injury Time', backPrice: '1.92', backVol: '32.4K', layPrice: '1.96', layVol: '27.1K' },
          { id: `${match.id}-ou-under`, runnerLabel: 'Under 2.5 Goals', subLabel: '90 Mins + Injury Time', backPrice: '2.04', backVol: '29.8K', layPrice: '2.08', layVol: '24.6K' },
        ],
      },
      {
        id: `${match.id}-btts`,
        title: 'Both Teams To Score (Sample)',
        tag: 'Specials',
        backHeader: 'Back',
        layHeader: 'Lay',
        rows: [
          { id: `${match.id}-btts-yes`, runnerLabel: 'Yes — Both Score', backPrice: '1.78', backVol: '21.5K', layPrice: '1.82', layVol: '18.4K' },
          { id: `${match.id}-btts-no`, runnerLabel: 'No — Clean Sheet', backPrice: '2.20', backVol: '19.2K', layPrice: '2.26', layVol: '15.9K' },
        ],
      }
    );
  } else if (match.sportId === 'tennis' || match.sportId === 'table-tennis') {
    groups.push({
      id: `${match.id}-set-winner`,
      title: 'Next Set / Game Winner (Sample)',
      tag: 'Set Market',
      backHeader: 'Back',
      layHeader: 'Lay',
      rows: [
        { id: `${match.id}-sw-1`, runnerLabel: `${match.teamA} — Next Set`, backPrice: '1.74', backVol: '14.2K', layPrice: '1.78', layVol: '11.8K' },
        { id: `${match.id}-sw-2`, runnerLabel: `${match.teamB} — Next Set`, backPrice: '2.28', backVol: '12.6K', layPrice: '2.34', layVol: '10.1K' },
      ],
    });
  } else {
    groups.push({
      id: `${match.id}-totals-generic`,
      title: 'Match Totals & Handicap (Sample)',
      tag: 'Extra Market',
      backHeader: 'Back',
      layHeader: 'Lay',
      rows: [
        { id: `${match.id}-gen-1`, runnerLabel: `${match.teamA} (-1.5 Handicap)`, backPrice: '2.05', backVol: '16.4K', layPrice: '2.10', layVol: '13.8K' },
        { id: `${match.id}-gen-2`, runnerLabel: `${match.teamB} (+1.5 Handicap)`, backPrice: '1.88', backVol: '15.9K', layPrice: '1.93', layVol: '12.7K' },
      ],
    });
  }

  return groups;
}

export interface FantasySquadSummary {
  count: number;
  maxPlayers: number;
  creditsUsed: number;
  creditsLeft: number;
  maxCredits: number;
  roleCounts: Record<'WK' | 'BAT' | 'AR' | 'BOWL', number>;
  isReady: boolean;
}

export const FANTASY_MAX_PLAYERS = 11;
export const FANTASY_MAX_CREDITS = 100;

/**
 * Pure helper to toggle a player in/out of a Fantasy 11 demo squad while respecting the 11-player
 * and 100-credit budget constraints.
 */
export function toggleFantasyPlayerSelection<T extends { id: string; credits: number }>(
  selectedIds: string[],
  player: T,
  allPlayers: T[]
): { nextIds: string[]; error: string | null } {
  if (selectedIds.includes(player.id)) {
    return { nextIds: selectedIds.filter((id) => id !== player.id), error: null };
  }
  if (selectedIds.length >= FANTASY_MAX_PLAYERS) {
    return { nextIds: selectedIds, error: 'Maximum 11 players reached. Remove a player to swap.' };
  }
  const byId = new Map(allPlayers.map((p) => [p.id, p]));
  const currentCredits = selectedIds.reduce((sum, id) => sum + (byId.get(id)?.credits ?? 0), 0);
  if (Number((currentCredits + player.credits).toFixed(1)) > FANTASY_MAX_CREDITS) {
    return { nextIds: selectedIds, error: 'Not enough virtual credits left (100.0 max).' };
  }
  return { nextIds: [...selectedIds, player.id], error: null };
}

/**
 * Pure summary calculation for Fantasy 11 squad builder UI and tests.
 */
export function evaluateFantasySquad<
  T extends { id: string; credits: number; role: 'WK' | 'BAT' | 'AR' | 'BOWL' }
>(selectedIds: string[], allPlayers: T[], captainId: string | null, viceCaptainId: string | null): FantasySquadSummary {
  const byId = new Map(allPlayers.map((p) => [p.id, p]));
  const roleCounts: Record<'WK' | 'BAT' | 'AR' | 'BOWL', number> = {
    WK: 0,
    BAT: 0,
    AR: 0,
    BOWL: 0,
  };
  let creditsUsed = 0;

  for (const id of selectedIds) {
    const p = byId.get(id);
    if (!p) continue;
    creditsUsed += p.credits;
    roleCounts[p.role] += 1;
  }

  creditsUsed = Number(creditsUsed.toFixed(1));
  const creditsLeft = Number((FANTASY_MAX_CREDITS - creditsUsed).toFixed(1));
  const hasValidCaptain = Boolean(captainId && selectedIds.includes(captainId));
  const hasValidViceCaptain = Boolean(
    viceCaptainId && selectedIds.includes(viceCaptainId) && viceCaptainId !== captainId
  );

  return {
    count: selectedIds.length,
    maxPlayers: FANTASY_MAX_PLAYERS,
    creditsUsed,
    creditsLeft,
    maxCredits: FANTASY_MAX_CREDITS,
    roleCounts,
    isReady: selectedIds.length === FANTASY_MAX_PLAYERS && hasValidCaptain && hasValidViceCaptain,
  };
}


