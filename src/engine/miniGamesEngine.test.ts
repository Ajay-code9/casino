import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeMinesMultiplier,
  generateMinesSet,
  generateChickenRoadRun,
  evaluateDreamCatcherPayout,
  PLINKO_MULTIPLIERS,
  generatePlinkoPath,
  calculateDiceMetrics,
  evaluateDiceRoll,
  evaluateLimboRound,
  generateScratchGrid,
  evaluateScratchGrid,
  evaluateKeno,
  generateBingoCard,
  countBingoLines,
  evaluateRouletteBets,
  getRouletteColor,
  evaluatePoker5,
  evaluateTeenPatti3,
  simulateAndarBaharRound,
  evaluateDragonTiger,
  evaluateLucky7,
  simulate32CardsRound,
  type PlayingCard,
} from './miniGamesEngine';

const card = (rank: string, value: PlayingCard['value'], suit: PlayingCard['suit']): PlayingCard => ({
  id: `${rank}-${suit}`,
  rank,
  value,
  suit,
});

test('Mines multiplier grows monotonically with gems and mine count', () => {
  assert.equal(computeMinesMultiplier(3, 0), 1.0);
  const m1 = computeMinesMultiplier(3, 1);
  const m5 = computeMinesMultiplier(3, 5);
  const mHigh = computeMinesMultiplier(10, 5);
  assert.ok(m1 > 1.05);
  assert.ok(m5 > m1);
  assert.ok(mHigh > m5);
  assert.equal(generateMinesSet(5).size, 5);
});

test('Chicken Road 2 generates exact lane count and hazard count per lane', () => {
  const lanes = generateChickenRoadRun('hard');
  assert.equal(lanes.length, 8);
  for (const lane of lanes) {
    assert.equal(lane.hazardCols.length, 1);
    assert.ok(lane.hazardCols[0] >= 0 && lane.hazardCols[0] < 3);
  }
});

test('Dream Catcher handles normal wedges and bonus 2X/7X multiplier carryover', () => {
  const bonusHit = evaluateDreamCatcherPayout({ '10': 100 }, '7X', 1);
  assert.equal(bonusHit.isBonus, true);
  assert.equal(bonusHit.nextBonusMultiplier, 7);

  const boostedWin = evaluateDreamCatcherPayout({ '10': 100 }, '10', bonusHit.nextBonusMultiplier);
  assert.equal(boostedWin.totalReturn, 7100);
  assert.equal(boostedWin.nextBonusMultiplier, 1);
});

test('Plinko path slot index matches number of rightward bounces', () => {
  const path = generatePlinkoPath(12, () => 0.9);
  assert.equal(path.directions.length, 12);
  assert.equal(path.slotIndex, 12);
  assert.equal(PLINKO_MULTIPLIERS[12].high.length, 13);
});

test('Dice and Limbo probability math and payout resolution', () => {
  const metrics = calculateDiceMetrics(50, 'over');
  assert.equal(metrics.winChance, 50);
  assert.equal(metrics.multiplier, 1.96);

  const diceWin = evaluateDiceRoll(72.5, 50, 'over', 100);
  assert.equal(diceWin.won, true);
  assert.equal(diceWin.payout, 196);

  const limboLoss = evaluateLimboRound(1.8, 2.5, 100);
  assert.equal(limboLoss.won, false);
  assert.equal(limboLoss.payout, 0);
});

test('Scratch card generator always builds 9 symbols and evaluates matches cleanly', () => {
  const winningGrid = generateScratchGrid(() => 0.1);
  assert.equal(winningGrid.length, 9);
  const res = evaluateScratchGrid(winningGrid, 100);
  assert.ok(res.matchedSymbol !== null);
  assert.ok(res.payout >= 200);
});

test('Keno and Bingo evaluate hits and winning lines accurately', () => {
  const kenoRes = evaluateKeno([4, 8, 15, 22], [4, 15, 22, 31, 39], 100);
  assert.deepEqual(kenoRes.hits, [4, 15, 22]);
  assert.equal(kenoRes.multiplier, 6.5);
  assert.equal(kenoRes.payout, 650);

  const bingoCard = generateBingoCard();
  assert.equal(bingoCard[2][2], 'FREE');
  const firstRowNums = bingoCard[0].filter((x): x is number => x !== 'FREE');
  const lines = countBingoLines(bingoCard, new Set(firstRowNums));
  assert.ok(lines >= 1);
});

test('European Roulette color and multi-bet settlement works cleanly', () => {
  assert.equal(getRouletteColor(0), 'green');
  assert.equal(getRouletteColor(32), 'red');
  assert.equal(getRouletteColor(15), 'black');

  const res = evaluateRouletteBets({ red: 100, 'straight:32': 50, dozen3: 100 }, 32);
  // red wins 200, straight:32 wins 1800, dozen3 wins 300 => total 2300 on 250 staked
  assert.equal(res.totalStaked, 250);
  assert.equal(res.totalReturn, 2300);
  assert.equal(res.netProfit, 2050);
});

test('Poker 5-card and Teen Patti 3-card evaluators rank hands properly', () => {
  const royal = evaluatePoker5([
    card('A', 14, 'spades'),
    card('K', 13, 'spades'),
    card('Q', 12, 'spades'),
    card('J', 11, 'spades'),
    card('10', 10, 'spades'),
  ]);
  assert.equal(royal.rankName, 'Royal Flush');

  const trail = evaluateTeenPatti3([
    card('A', 14, 'spades'),
    card('A', 14, 'hearts'),
    card('A', 14, 'clubs'),
  ]);
  const pureSeq = evaluateTeenPatti3([
    card('A', 14, 'hearts'),
    card('2', 2, 'hearts'),
    card('3', 3, 'hearts'),
  ]);
  assert.equal(trail.rankName, 'Trail (Trio)');
  assert.equal(pureSeq.rankName, 'Pure Sequence');
  assert.ok(trail.score > pureSeq.score);
});

test('Indian card table simulators produce valid outcomes', () => {
  const ab = simulateAndarBaharRound();
  assert.ok(ab.totalDealt >= 1);
  assert.ok(ab.winner === 'andar' || ab.winner === 'bahar');

  const dtTie = evaluateDragonTiger(card('7', 7, 'hearts'), card('7', 7, 'hearts'));
  assert.equal(dtTie.winner, 'tie');
  assert.equal(dtTie.suitedTie, true);

  assert.equal(evaluateLucky7(card('7', 7, 'spades')), 'seven');
  assert.equal(evaluateLucky7(card('A', 14, 'spades')), 'low');

  const round32 = simulate32CardsRound();
  assert.equal(round32.hands.length, 4);
});
