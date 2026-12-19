// Decoupled pure game math, evaluators, and round simulators for all WazirWin virtual demo games.
// Strictly non-monetary demonstration credits only.

export type Suit = 'spades' | 'hearts' | 'diamonds' | 'clubs';
export type RankValue = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14; // 11=J, 12=Q, 13=K, 14=A

export interface PlayingCard {
  id: string;
  suit: Suit;
  rank: string;
  value: RankValue;
}

export const SUIT_SYMBOLS: Record<Suit, string> = {
  spades: '♠',
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
};

export function isRedSuit(suit: Suit): boolean {
  return suit === 'hearts' || suit === 'diamonds';
}

const RANK_LABELS: Record<RankValue, string> = {
  2: '2',
  3: '3',
  4: '4',
  5: '5',
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  10: '10',
  11: 'J',
  12: 'Q',
  13: 'K',
  14: 'A',
};

export function createDeck(minRank: RankValue = 2): PlayingCard[] {
  const suits: Suit[] = ['spades', 'hearts', 'diamonds', 'clubs'];
  const ranks: RankValue[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
  const deck: PlayingCard[] = [];
  for (const suit of suits) {
    for (const value of ranks) {
      if (value < minRank) continue;
      const rank = RANK_LABELS[value];
      deck.push({ id: `${rank}-${suit}`, suit, rank, value });
    }
  }
  return deck;
}

export function shuffleDeck(deck: PlayingCard[], rng: () => number = Math.random): PlayingCard[] {
  const copy = [...deck];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ============================================================================
 * 1. MINES ENGINE
 * ========================================================================== */

export function computeMinesMultiplier(minesCount: number, safeRevealed: number): number {
  const safeMines = Math.max(1, Math.min(20, Math.floor(minesCount)));
  if (safeRevealed <= 0) return 1.0;
  let survivalProb = 1;
  for (let i = 0; i < safeRevealed; i++) {
    const remainingTotal = 25 - i;
    const remainingSafe = 25 - safeMines - i;
    if (remainingSafe <= 0) return 0;
    survivalProb *= remainingSafe / remainingTotal;
  }
  const raw = 0.97 / survivalProb;
  return Number(Math.max(1.01, raw).toFixed(2));
}

export function generateMinesSet(
  minesCount: number,
  rng: () => number = Math.random
): Set<number> {
  const count = Math.max(1, Math.min(20, Math.floor(minesCount)));
  const indices = Array.from({ length: 25 }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return new Set(indices.slice(0, count));
}

/* ============================================================================
 * 2. CHICKEN ROAD 2 ENGINE
 * ========================================================================== */

export type ChickenDifficulty = 'easy' | 'medium' | 'hard' | 'daredevil';

export interface ChickenDifficultyConfig {
  id: ChickenDifficulty;
  label: string;
  lanes: number;
  columnsPerLane: number;
  hazardsPerLane: number;
  multipliers: number[];
}

export const CHICKEN_DIFFICULTIES: Record<ChickenDifficulty, ChickenDifficultyConfig> = {
  easy: {
    id: 'easy',
    label: 'Easy',
    lanes: 8,
    columnsPerLane: 5,
    hazardsPerLane: 1,
    multipliers: [1.2, 1.5, 1.88, 2.35, 2.94, 3.68, 4.6, 5.75],
  },
  medium: {
    id: 'medium',
    label: 'Medium',
    lanes: 8,
    columnsPerLane: 4,
    hazardsPerLane: 1,
    multipliers: [1.29, 1.72, 2.29, 3.05, 4.07, 5.43, 7.24, 9.65],
  },
  hard: {
    id: 'hard',
    label: 'Hard',
    lanes: 8,
    columnsPerLane: 3,
    hazardsPerLane: 1,
    multipliers: [1.45, 2.18, 3.27, 4.9, 7.35, 11.0, 16.5, 24.8],
  },
  daredevil: {
    id: 'daredevil',
    label: 'Daredevil',
    lanes: 7,
    columnsPerLane: 3,
    hazardsPerLane: 2,
    multipliers: [2.85, 8.2, 23.5, 67.5, 190.0, 520.0, 1000.0],
  },
};

export interface ChickenLaneSetup {
  laneIndex: number;
  multiplier: number;
  hazardCols: number[];
}

export function generateChickenRoadRun(
  difficulty: ChickenDifficulty,
  rng: () => number = Math.random
): ChickenLaneSetup[] {
  const cfg = CHICKEN_DIFFICULTIES[difficulty];
  return Array.from({ length: cfg.lanes }, (_, laneIndex) => {
    const cols = Array.from({ length: cfg.columnsPerLane }, (_, c) => c);
    for (let i = cols.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [cols[i], cols[j]] = [cols[j], cols[i]];
    }
    return {
      laneIndex,
      multiplier: cfg.multipliers[laneIndex],
      hazardCols: cols.slice(0, cfg.hazardsPerLane),
    };
  });
}

/* ============================================================================
 * 3. DREAM CATCHER WHEEL ENGINE (54 SEGMENTS)
 * ========================================================================== */

export type DreamCatcherWedgeValue = '1' | '2' | '5' | '10' | '20' | '40' | '2X' | '7X';

export interface DreamCatcherSegment {
  index: number;
  value: DreamCatcherWedgeValue;
  color: string;
  textColor: string;
}

const DREAM_CATCHER_SEQUENCE: DreamCatcherWedgeValue[] = [
  '1', '2', '1', '5', '1', '2', '10', '1', '2',
  '1', '5', '1', '20', '1', '2', '1', '2X', '2',
  '1', '5', '1', '2', '10', '1', '2', '1', '40',
  '1', '2', '1', '5', '1', '2', '10', '1', '2',
  '1', '5', '1', '20', '1', '2', '1', '7X', '2',
  '1', '5', '1', '2', '10', '1', '2', '5', '1',
];

const SEGMENT_COLORS: Record<DreamCatcherWedgeValue, { bg: string; text: string }> = {
  '1': { bg: '#F59E0B', text: '#1F1303' },
  '2': { bg: '#2563EB', text: '#FFFFFF' },
  '5': { bg: '#9333EA', text: '#FFFFFF' },
  '10': { bg: '#16A34A', text: '#FFFFFF' },
  '20': { bg: '#EA580C', text: '#FFFFFF' },
  '40': { bg: '#DC2626', text: '#FFFFFF' },
  '2X': { bg: '#111827', text: '#FDE047' },
  '7X': { bg: '#1E1B4B', text: '#38BDF8' },
};

export const DREAM_CATCHER_SEGMENTS: DreamCatcherSegment[] = DREAM_CATCHER_SEQUENCE.map(
  (value, index) => ({
    index,
    value,
    color: SEGMENT_COLORS[value].bg,
    textColor: SEGMENT_COLORS[value].text,
  })
);

export function evaluateDreamCatcherPayout(
  bets: Partial<Record<'1' | '2' | '5' | '10' | '20' | '40', number>>,
  landedValue: DreamCatcherWedgeValue,
  activeBonusMultiplier: number = 1
): { totalReturn: number; nextBonusMultiplier: number; isBonus: boolean } {
  if (landedValue === '2X') {
    return {
      totalReturn: 0,
      nextBonusMultiplier: activeBonusMultiplier * 2,
      isBonus: true,
    };
  }
  if (landedValue === '7X') {
    return {
      totalReturn: 0,
      nextBonusMultiplier: activeBonusMultiplier * 7,
      isBonus: true,
    };
  }

  const stakeOnHit = Number(bets[landedValue] ?? 0);
  if (stakeOnHit <= 0) {
    return { totalReturn: 0, nextBonusMultiplier: 1, isBonus: false };
  }

  const baseNumber = Number(landedValue);
  // Stake + (number * activeBonusMultiplier * stake)
  const payout = Number((stakeOnHit + stakeOnHit * baseNumber * activeBonusMultiplier).toFixed(2));
  return { totalReturn: payout, nextBonusMultiplier: 1, isBonus: false };
}

/* ============================================================================
 * 4. PLINKO ENGINE
 * ========================================================================== */

export type PlinkoRows = 8 | 12 | 16;
export type PlinkoRisk = 'low' | 'medium' | 'high';

export const PLINKO_MULTIPLIERS: Record<PlinkoRows, Record<PlinkoRisk, number[]>> = {
  8: {
    low: [5.6, 2.1, 1.1, 1, 0.5, 1, 1.1, 2.1, 5.6],
    medium: [13, 3, 1.3, 0.7, 0.4, 0.7, 1.3, 3, 13],
    high: [29, 4, 1.5, 0.3, 0.2, 0.3, 1.5, 4, 29],
  },
  12: {
    low: [10, 3, 1.6, 1.4, 1.1, 1, 0.5, 1, 1.1, 1.4, 1.6, 3, 10],
    medium: [33, 11, 4, 2, 1.1, 0.6, 0.3, 0.6, 1.1, 2, 4, 11, 33],
    high: [120, 24, 8.1, 2, 0.7, 0.2, 0.2, 0.2, 0.7, 2, 8.1, 24, 120],
  },
  16: {
    low: [16, 9, 2, 1.4, 1.4, 1.2, 1.1, 1, 0.5, 1, 1.1, 1.2, 1.4, 1.4, 2, 9, 16],
    medium: [110, 41, 10, 5, 3, 1.5, 1, 0.5, 0.3, 0.5, 1, 1.5, 3, 5, 10, 41, 110],
    high: [420, 130, 26, 9, 4, 2, 0.2, 0.2, 0.2, 0.2, 0.2, 2, 4, 9, 26, 130, 420],
  },
};

export function generatePlinkoPath(
  rows: PlinkoRows,
  rng: () => number = Math.random
): { directions: (-1 | 1)[]; slotIndex: number } {
  const directions: (-1 | 1)[] = [];
  let rights = 0;
  for (let i = 0; i < rows; i++) {
    const goRight = rng() >= 0.5;
    directions.push(goRight ? 1 : -1);
    if (goRight) rights++;
  }
  return { directions, slotIndex: rights };
}

/* ============================================================================
 * 5. DICE & LIMBO ENGINE
 * ========================================================================== */

export function calculateDiceMetrics(
  target: number,
  direction: 'over' | 'under'
): { winChance: number; multiplier: number } {
  const clamped = Math.max(2, Math.min(98, Math.round(target)));
  const winChance = direction === 'over' ? 100 - clamped : clamped;
  const safeChance = Math.max(2, Math.min(98, winChance));
  const multiplier = Number((98 / safeChance).toFixed(2));
  return { winChance: safeChance, multiplier };
}

export function evaluateDiceRoll(
  roll: number,
  target: number,
  direction: 'over' | 'under',
  stake: number
): { won: boolean; multiplier: number; payout: number } {
  const { multiplier } = calculateDiceMetrics(target, direction);
  const won = direction === 'over' ? roll > target : roll < target;
  return {
    won,
    multiplier,
    payout: won ? Number((stake * multiplier).toFixed(2)) : 0,
  };
}

export function generateLimboResult(rng: () => number = Math.random): number {
  const u = Math.min(0.9999, Math.max(0.0001, rng()));
  const raw = 0.98 / (1 - u);
  return Number(Math.min(1000, Math.max(1.0, raw)).toFixed(2));
}

export function evaluateLimboRound(
  resultMultiplier: number,
  targetMultiplier: number,
  stake: number
): { won: boolean; payout: number; winChance: number } {
  const safeTarget = Math.max(1.01, Math.min(1000, targetMultiplier));
  const winChance = Number(Math.min(98, 98 / safeTarget).toFixed(2));
  const won = resultMultiplier >= safeTarget;
  return {
    won,
    payout: won ? Number((stake * safeTarget).toFixed(2)) : 0,
    winChance,
  };
}

/* ============================================================================
 * 6. SCRATCH CARD ENGINE
 * ========================================================================== */

export interface ScratchSymbolDef {
  id: string;
  glyph: string;
  label: string;
  multiplier: number;
}

export const SCRATCH_SYMBOLS: ScratchSymbolDef[] = [
  { id: 'crown', glyph: '♛', label: 'Royal Crown', multiplier: 25 },
  { id: 'diamond', glyph: '◆', label: 'Sapphire Gem', multiplier: 12 },
  { id: 'seven', glyph: '7', label: 'Triple Seven', multiplier: 8 },
  { id: 'clover', glyph: '♣', label: 'Lucky Clover', multiplier: 5 },
  { id: 'star', glyph: '★', label: 'Gold Star', multiplier: 3 },
  { id: 'coin', glyph: '🪙', label: 'Gold Coin', multiplier: 2 },
];

export function generateScratchGrid(rng: () => number = Math.random): ScratchSymbolDef[] {
  // Choose weighted winner ~42% of tickets for lively demo play
  const roll = rng();

  const shuffleArray = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  if (roll < 0.42) {
    // Guaranteed 3-of-a-kind match (tiered rarity)
    const tierRoll = rng();
    const winner =
      tierRoll < 0.06
        ? SCRATCH_SYMBOLS[0]
        : tierRoll < 0.16
          ? SCRATCH_SYMBOLS[1]
          : tierRoll < 0.32
            ? SCRATCH_SYMBOLS[2]
            : tierRoll < 0.55
              ? SCRATCH_SYMBOLS[3]
              : tierRoll < 0.78
                ? SCRATCH_SYMBOLS[4]
                : SCRATCH_SYMBOLS[5];

    const others = SCRATCH_SYMBOLS.filter((s) => s.id !== winner.id);
    // Pool has at most 2 copies of each non-winner symbol (5 * 2 = 10 >= 6 needed)
    const fillerPool = shuffleArray([...others, ...others]).slice(0, 6);
    return shuffleArray([winner, winner, winner, ...fillerPool]);
  }

  // No-triple ticket (pool has 2 copies of every symbol = 12 >= 9 needed)
  return shuffleArray([...SCRATCH_SYMBOLS, ...SCRATCH_SYMBOLS]).slice(0, 9);
}

export function evaluateScratchGrid(
  grid: ScratchSymbolDef[],
  stake: number
): { matchedSymbol: ScratchSymbolDef | null; payout: number } {
  const counts = new Map<string, { sym: ScratchSymbolDef; count: number }>();
  for (const sym of grid) {
    const prev = counts.get(sym.id);
    counts.set(sym.id, { sym, count: (prev?.count ?? 0) + 1 });
  }
  let best: ScratchSymbolDef | null = null;
  for (const entry of counts.values()) {
    if (entry.count >= 3 && (!best || entry.sym.multiplier > best.multiplier)) {
      best = entry.sym;
    }
  }
  return {
    matchedSymbol: best,
    payout: best ? Number((stake * best.multiplier).toFixed(2)) : 0,
  };
}

/* ============================================================================
 * 7. LOTTERY / KENO / BINGO ENGINE
 * ========================================================================== */

export function drawUniqueNumbers(
  count: number,
  maxNumber: number,
  rng: () => number = Math.random
): number[] {
  const pool = Array.from({ length: maxNumber }, (_, i) => i + 1);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, maxNumber));
}

export const KENO_PAYOUT_TABLE: Record<number, Record<number, number>> = {
  1: { 0: 0, 1: 3.6 },
  2: { 0: 0, 1: 1.0, 2: 5.2 },
  3: { 0: 0, 1: 0, 2: 2.5, 3: 16.0 },
  4: { 0: 0, 1: 0, 2: 1.5, 3: 6.5, 4: 42.0 },
  5: { 0: 0, 1: 0, 2: 1.1, 3: 4.0, 4: 18.0, 5: 120.0 },
};

export function evaluateKeno(
  picks: number[],
  drawn: number[],
  stake: number
): { hits: number[]; multiplier: number; payout: number } {
  const drawnSet = new Set(drawn);
  const hits = picks.filter((n) => drawnSet.has(n));
  const pickCount = Math.max(1, Math.min(5, picks.length));
  const table = KENO_PAYOUT_TABLE[pickCount] ?? {};
  const multiplier = table[hits.length] ?? 0;
  return {
    hits,
    multiplier,
    payout: Number((stake * multiplier).toFixed(2)),
  };
}

export function generateBingoCard(rng: () => number = Math.random): (number | 'FREE')[][] {
  // 5x5 standard B(1-15), I(16-30), N(31-45), G(46-60), O(61-75)
  const columns: number[][] = [0, 1, 2, 3, 4].map((colIdx) => {
    const start = colIdx * 15 + 1;
    const pool = Array.from({ length: 15 }, (_, k) => start + k);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, 5);
  });

  const rows: (number | 'FREE')[][] = [];
  for (let r = 0; r < 5; r++) {
    const row: (number | 'FREE')[] = [];
    for (let c = 0; c < 5; c++) {
      row.push(r === 2 && c === 2 ? 'FREE' : columns[c][r]);
    }
    rows.push(row);
  }
  return rows;
}

export function countBingoLines(
  card: (number | 'FREE')[][],
  calledSet: Set<number>
): number {
  const isMarked = (r: number, c: number) => {
    const val = card[r][c];
    return val === 'FREE' || calledSet.has(val);
  };
  let lines = 0;
  for (let r = 0; r < 5; r++) {
    if ([0, 1, 2, 3, 4].every((c) => isMarked(r, c))) lines++;
  }
  for (let c = 0; c < 5; c++) {
    if ([0, 1, 2, 3, 4].every((r) => isMarked(r, c))) lines++;
  }
  if ([0, 1, 2, 3, 4].every((i) => isMarked(i, i))) lines++;
  if ([0, 1, 2, 3, 4].every((i) => isMarked(i, 4 - i))) lines++;
  return lines;
}

/* ============================================================================
 * 8. EUROPEAN ROULETTE ENGINE
 * ========================================================================== */

export const EUROPEAN_WHEEL_ORDER = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24,
  16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
];

export const ROULETTE_RED_SET = new Set([
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
]);

export type RouletteColor = 'green' | 'red' | 'black';

export function getRouletteColor(num: number): RouletteColor {
  if (num === 0) return 'green';
  return ROULETTE_RED_SET.has(num) ? 'red' : 'black';
}

export type RouletteBetKey =
  | 'red'
  | 'black'
  | 'even'
  | 'odd'
  | 'low'
  | 'high'
  | 'dozen1'
  | 'dozen2'
  | 'dozen3'
  | `straight:${number}`;

export function evaluateRouletteBets(
  bets: Partial<Record<RouletteBetKey, number>>,
  winningNumber: number
): { totalStaked: number; totalReturn: number; netProfit: number } {
  let totalStaked = 0;
  let totalReturn = 0;
  const color = getRouletteColor(winningNumber);

  for (const [key, rawAmt] of Object.entries(bets)) {
    const amt = Number(rawAmt ?? 0);
    if (amt <= 0) continue;
    totalStaked += amt;

    if (key.startsWith('straight:')) {
      const targetNum = Number(key.split(':')[1]);
      if (targetNum === winningNumber) totalReturn += amt * 36;
    } else if (key === 'red' && color === 'red') {
      totalReturn += amt * 2;
    } else if (key === 'black' && color === 'black') {
      totalReturn += amt * 2;
    } else if (key === 'even' && winningNumber > 0 && winningNumber % 2 === 0) {
      totalReturn += amt * 2;
    } else if (key === 'odd' && winningNumber > 0 && winningNumber % 2 === 1) {
      totalReturn += amt * 2;
    } else if (key === 'low' && winningNumber >= 1 && winningNumber <= 18) {
      totalReturn += amt * 2;
    } else if (key === 'high' && winningNumber >= 19 && winningNumber <= 36) {
      totalReturn += amt * 2;
    } else if (key === 'dozen1' && winningNumber >= 1 && winningNumber <= 12) {
      totalReturn += amt * 3;
    } else if (key === 'dozen2' && winningNumber >= 13 && winningNumber <= 24) {
      totalReturn += amt * 3;
    } else if (key === 'dozen3' && winningNumber >= 25 && winningNumber <= 36) {
      totalReturn += amt * 3;
    }
  }

  return {
    totalStaked: Number(totalStaked.toFixed(2)),
    totalReturn: Number(totalReturn.toFixed(2)),
    netProfit: Number((totalReturn - totalStaked).toFixed(2)),
  };
}

/* ============================================================================
 * 9. CARD & TABLE EVALUATORS (POKER, TEEN PATTI, ANDAR BAHAR, DRAGON TIGER, LUCKY 7, 32 CARDS)
 * ========================================================================== */

export interface HandEvalResult {
  rankName: string;
  tier: number;
  score: number;
  payoutMultiplier: number;
}

export function evaluatePoker5(cards: PlayingCard[]): HandEvalResult {
  if (cards.length !== 5) {
    return { rankName: 'Invalid Hand', tier: 0, score: 0, payoutMultiplier: 0 };
  }
  const vals = cards.map((c) => c.value).sort((a, b) => b - a);
  const suits = cards.map((c) => c.suit);
  const isFlush = suits.every((s) => s === suits[0]);

  const countsMap = new Map<number, number>();
  for (const v of vals) countsMap.set(v, (countsMap.get(v) ?? 0) + 1);
  const groups = Array.from(countsMap.entries()).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return b[0] - a[0];
  });

  // Straight check (normal + wheel A-2-3-4-5)
  const uniqueDesc = Array.from(new Set(vals)).sort((a, b) => b - a);
  let straightHigh = 0;
  if (uniqueDesc.length === 5) {
    if (uniqueDesc[0] - uniqueDesc[4] === 4) {
      straightHigh = uniqueDesc[0];
    } else if (
      uniqueDesc[0] === 14 &&
      uniqueDesc[1] === 5 &&
      uniqueDesc[2] === 4 &&
      uniqueDesc[3] === 3 &&
      uniqueDesc[4] === 2
    ) {
      straightHigh = 5;
    }
  }
  const isStraight = straightHigh > 0;

  const tieScore = groups.reduce((acc, [v], idx) => acc + v * Math.pow(15, 4 - idx), 0);

  if (isFlush && isStraight && straightHigh === 14) {
    return { rankName: 'Royal Flush', tier: 9, score: 9e7 + tieScore, payoutMultiplier: 50 };
  }
  if (isFlush && isStraight) {
    return { rankName: 'Straight Flush', tier: 8, score: 8e7 + straightHigh, payoutMultiplier: 25 };
  }
  if (groups[0][1] === 4) {
    return { rankName: 'Four of a Kind', tier: 7, score: 7e7 + tieScore, payoutMultiplier: 15 };
  }
  if (groups[0][1] === 3 && groups[1]?.[1] === 2) {
    return { rankName: 'Full House', tier: 6, score: 6e7 + tieScore, payoutMultiplier: 8 };
  }
  if (isFlush) {
    return { rankName: 'Flush', tier: 5, score: 5e7 + tieScore, payoutMultiplier: 5 };
  }
  if (isStraight) {
    return { rankName: 'Straight', tier: 4, score: 4e7 + straightHigh, payoutMultiplier: 4 };
  }
  if (groups[0][1] === 3) {
    return { rankName: 'Three of a Kind', tier: 3, score: 3e7 + tieScore, payoutMultiplier: 3 };
  }
  if (groups[0][1] === 2 && groups[1]?.[1] === 2) {
    return { rankName: 'Two Pair', tier: 2, score: 2e7 + tieScore, payoutMultiplier: 2 };
  }
  if (groups[0][1] === 2) {
    const pairVal = groups[0][0];
    const mult = pairVal >= 11 ? 1.5 : 1.0; // Jacks or Better pays 1.5x, lower pair returns stake
    return { rankName: 'One Pair', tier: 1, score: 1e7 + tieScore, payoutMultiplier: mult };
  }
  return { rankName: 'High Card', tier: 0, score: tieScore, payoutMultiplier: 0 };
}

export function evaluateTeenPatti3(cards: PlayingCard[]): HandEvalResult {
  if (cards.length !== 3) {
    return { rankName: 'Invalid', tier: 0, score: 0, payoutMultiplier: 0 };
  }
  const sorted = [...cards].sort((a, b) => b.value - a.value);
  const [v1, v2, v3] = sorted.map((c) => c.value);
  const isFlush = cards[0].suit === cards[1].suit && cards[1].suit === cards[2].suit;

  // Check Trail (3 of a kind)
  if (v1 === v2 && v2 === v3) {
    return {
      rankName: 'Trail (Trio)',
      tier: 6,
      score: 6e6 + v1,
      payoutMultiplier: 12,
    };
  }

  // Sequence check (A-K-Q highest, then A-2-3 in Teen Patti, then standard consecutive)
  let seqRank = 0;
  if (v1 === 14 && v2 === 13 && v3 === 12) seqRank = 14;
  else if (v1 === 14 && v2 === 3 && v3 === 2) seqRank = 13.5;
  else if (v1 - v2 === 1 && v2 - v3 === 1) seqRank = v1;

  const isSequence = seqRank > 0;
  const kickerScore = v1 * 225 + v2 * 15 + v3;

  if (isFlush && isSequence) {
    return {
      rankName: 'Pure Sequence',
      tier: 5,
      score: 5e6 + seqRank * 100,
      payoutMultiplier: 8,
    };
  }
  if (isSequence) {
    return {
      rankName: 'Sequence',
      tier: 4,
      score: 4e6 + seqRank * 100,
      payoutMultiplier: 5,
    };
  }
  if (isFlush) {
    return {
      rankName: 'Color (Flush)',
      tier: 3,
      score: 3e6 + kickerScore,
      payoutMultiplier: 3,
    };
  }
  if (v1 === v2 || v2 === v3 || v1 === v3) {
    const pairVal = v1 === v2 ? v1 : v2 === v3 ? v2 : v1;
    const singleVal = v1 === v2 ? v3 : v2 === v3 ? v1 : v2;
    return {
      rankName: 'Pair',
      tier: 2,
      score: 2e6 + pairVal * 20 + singleVal,
      payoutMultiplier: 2,
    };
  }
  return {
    rankName: 'High Card',
    tier: 1,
    score: 1e6 + kickerScore,
    payoutMultiplier: 1.95,
  };
}

export interface AndarBaharRound {
  joker: PlayingCard;
  andarCards: PlayingCard[];
  baharCards: PlayingCard[];
  winner: 'andar' | 'bahar';
  totalDealt: number;
}

export function simulateAndarBaharRound(rng: () => number = Math.random): AndarBaharRound {
  const deck = shuffleDeck(createDeck(2), rng);
  const joker = deck[0];
  const andarCards: PlayingCard[] = [];
  const baharCards: PlayingCard[] = [];
  let winner: 'andar' | 'bahar' = 'andar';

  for (let i = 1; i < deck.length; i++) {
    const card = deck[i];
    const isAndar = i % 2 === 1;
    if (isAndar) {
      andarCards.push(card);
    } else {
      baharCards.push(card);
    }
    if (card.value === joker.value) {
      winner = isAndar ? 'andar' : 'bahar';
      break;
    }
  }

  return {
    joker,
    andarCards,
    baharCards,
    winner,
    totalDealt: andarCards.length + baharCards.length,
  };
}

export function dragonTigerCardPoints(card: PlayingCard): number {
  // Ace is lowest (1) in Dragon Tiger
  return card.value === 14 ? 1 : card.value;
}

export function evaluateDragonTiger(
  dragon: PlayingCard,
  tiger: PlayingCard
): { winner: 'dragon' | 'tiger' | 'tie'; suitedTie: boolean } {
  const d = dragonTigerCardPoints(dragon);
  const t = dragonTigerCardPoints(tiger);
  if (d > t) return { winner: 'dragon', suitedTie: false };
  if (t > d) return { winner: 'tiger', suitedTie: false };
  return { winner: 'tie', suitedTie: dragon.suit === tiger.suit };
}

export function evaluateLucky7(card: PlayingCard): 'low' | 'seven' | 'high' {
  const pts = dragonTigerCardPoints(card);
  if (pts < 7) return 'low';
  if (pts === 7) return 'seven';
  return 'high';
}

export interface ThirtyTwoCardsRound {
  hands: { playerId: 8 | 9 | 10 | 11; card: PlayingCard; total: number }[];
  winnerId: 8 | 9 | 10 | 11;
}

export function simulate32CardsRound(rng: () => number = Math.random): ThirtyTwoCardsRound {
  const deck = shuffleDeck(createDeck(6), rng);
  const bases: (8 | 9 | 10 | 11)[] = [8, 9, 10, 11];
  const hands = bases.map((playerId, idx) => {
    const card = deck[idx];
    const pts = card.value; // 6..14
    return {
      playerId,
      card,
      total: playerId + pts,
    };
  });

  // Break exact ties by giving a slight bonus card order or picking highest
  let winner = hands[0];
  for (const h of hands) {
    if (h.total >= winner.total) {
      winner = h;
    }
  }
  return { hands, winnerId: winner.playerId };
}
