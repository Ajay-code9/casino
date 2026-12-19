export interface DemoPlayerBet {
  id: string;
  username: string;
  avatarBg: string;
  avatarText: string;
  stake: number;
  targetMultiplier: number;
  cashedOut: boolean;
  cashoutMultiplier: number | null;
  cashoutAmount: number | null;
  isCurrentUser?: boolean;
}

interface SeedPlayerTemplate {
  username: string;
  avatarBg: string;
  avatarText: string;
  baseStake: number;
  baseTarget: number;
}

const AVATAR_PALETTES = [
  '#3B5998',
  '#8E44AD',
  '#2E7D32',
  '#C0392B',
  '#D35400',
  '#16A085',
  '#2980B9',
  '#7F5AF0',
  '#B83280',
  '#2C7A7B',
  '#6B46C1',
  '#9C4221',
];

export const SEED_DEMO_PLAYERS: SeedPlayerTemplate[] = [
  { username: 'x***a', avatarBg: '#C0392B', avatarText: 'XA', baseStake: 7160.0, baseTarget: 6.12 },
  { username: 'y***u', avatarBg: '#2980B9', avatarText: 'YU', baseStake: 5890.0, baseTarget: 1.49 },
  { username: '6***g', avatarBg: '#8E44AD', avatarText: '6G', baseStake: 5610.0, baseTarget: 9.18 },
  { username: 'k***r', avatarBg: '#2E7D32', avatarText: 'KR', baseStake: 4850.0, baseTarget: 2.15 },
  { username: 'a***9', avatarBg: '#D35400', avatarText: 'A9', baseStake: 4200.0, baseTarget: 1.34 },
  { username: 'm***n', avatarBg: '#16A085', avatarText: 'MN', baseStake: 3900.0, baseTarget: 3.45 },
  { username: 'r***7', avatarBg: '#3B5998', avatarText: 'R7', baseStake: 3500.0, baseTarget: 1.82 },
  { username: 'd***s', avatarBg: '#7F5AF0', avatarText: 'DS', baseStake: 3200.0, baseTarget: 4.6 },
  { username: 'v***2', avatarBg: '#B83280', avatarText: 'V2', baseStake: 2800.0, baseTarget: 1.26 },
  { username: 's***h', avatarBg: '#2C7A7B', avatarText: 'SH', baseStake: 2500.0, baseTarget: 2.74 },
  { username: 'p***1', avatarBg: '#6B46C1', avatarText: 'P1', baseStake: 2200.0, baseTarget: 1.65 },
  { username: 'n***4', avatarBg: '#9C4221', avatarText: 'N4', baseStake: 1950.0, baseTarget: 5.1 },
  { username: 't***k', avatarBg: '#2980B9', avatarText: 'TK', baseStake: 1800.0, baseTarget: 1.42 },
  { username: 'j***e', avatarBg: '#2E7D32', avatarText: 'JE', baseStake: 1600.0, baseTarget: 2.08 },
  { username: 'b***5', avatarBg: '#C0392B', avatarText: 'B5', baseStake: 1450.0, baseTarget: 1.95 },
  { username: 'z***q', avatarBg: '#8E44AD', avatarText: 'ZQ', baseStake: 1200.0, baseTarget: 3.2 },
  { username: 'h***3', avatarBg: '#D35400', avatarText: 'H3', baseStake: 1000.0, baseTarget: 1.55 },
  { username: 'f***w', avatarBg: '#16A085', avatarText: 'FW', baseStake: 950.0, baseTarget: 2.4 },
  { username: 'c***8', avatarBg: '#3B5998', avatarText: 'C8', baseStake: 800.0, baseTarget: 1.22 },
  { username: 'g***v', avatarBg: '#7F5AF0', avatarText: 'GV', baseStake: 750.0, baseTarget: 4.15 },
  { username: 'l***m', avatarBg: '#B83280', avatarText: 'LM', baseStake: 600.0, baseTarget: 1.78 },
  { username: 'u***0', avatarBg: '#2C7A7B', avatarText: 'U0', baseStake: 500.0, baseTarget: 2.9 },
  { username: 'e***p', avatarBg: '#6B46C1', avatarText: 'EP', baseStake: 400.0, baseTarget: 1.31 },
  { username: 'w***6', avatarBg: '#9C4221', avatarText: 'W6', baseStake: 350.0, baseTarget: 6.8 },
  { username: 'q***d', avatarBg: '#2980B9', avatarText: 'QD', baseStake: 300.0, baseTarget: 1.48 },
  { username: 'i***y', avatarBg: '#2E7D32', avatarText: 'IY', baseStake: 250.0, baseTarget: 2.25 },
  { username: 'o***z', avatarBg: '#C0392B', avatarText: 'OZ', baseStake: 200.0, baseTarget: 1.62 },
  { username: '4***b', avatarBg: '#8E44AD', avatarText: '4B', baseStake: 150.0, baseTarget: 3.85 },
  { username: '9***c', avatarBg: '#D35400', avatarText: '9C', baseStake: 100.0, baseTarget: 1.9 },
  { username: '2***f', avatarBg: '#16A085', avatarText: '2F', baseStake: 100.0, baseTarget: 5.5 },
];

/**
 * Builds the simulated player list for a given round.
 * Round 1 starts with deterministic high-stake spotlight entries matching the reference screenshot.
 */
export function generateSimulatedRoundPlayers(
  roundId: number,
  randomFn: () => number = Math.random
): DemoPlayerBet[] {
  return SEED_DEMO_PLAYERS.map((tpl, index) => {
    const jitter = roundId === 1 && index < 3 ? 1 : 0.75 + randomFn() * 0.55;
    const stakeRaw = roundId === 1 && index < 3 ? tpl.baseStake : Math.round((tpl.baseStake * jitter) / 10) * 10;
    const stake = Math.max(50, stakeRaw);

    const targetRaw =
      roundId === 1 && index < 3
        ? tpl.baseTarget
        : Number((1.12 + Math.pow(randomFn(), 1.9) * 8.5).toFixed(2));

    return {
      id: `sim-r${roundId}-${index}`,
      username: tpl.username,
      avatarBg: tpl.avatarBg || AVATAR_PALETTES[index % AVATAR_PALETTES.length],
      avatarText: tpl.avatarText,
      stake,
      targetMultiplier: targetRaw,
      cashedOut: false,
      cashoutMultiplier: null,
      cashoutAmount: null,
    };
  }).sort((a, b) => b.stake - a.stake);
}

/**
 * Generates a realistic live player count centered around 166.
 */
export function generateDemoPlayerCount(roundId: number, randomFn: () => number = Math.random): number {
  if (roundId === 1) return 166;
  return Math.round(142 + randomFn() * 48);
}
