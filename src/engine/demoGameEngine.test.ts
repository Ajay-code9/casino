import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeElapsedForMultiplier,
  computeMultiplierAtElapsed,
  generateDemoCrashMultiplier,
  getMultiplierTier,
} from './demoRoundGenerator';
import {
  INITIAL_VIRTUAL_BALANCE,
  applyFlightMultiplierTick,
  cancelDemoBet,
  cashOutDemoBet,
  configureAutoMode,
  createInitialGameState,
  placeDemoBet,
  prepareNextWaitingRound,
  resolveCrash,
  transitionToCountdown,
  transitionToFlying,
  updatePanelStake,
} from './gameState';

test('multiplier growth curve starts at 1.00x and increases monotonically', () => {
  assert.equal(computeMultiplierAtElapsed(0), 1.0);
  const t2 = computeMultiplierAtElapsed(2);
  const t6 = computeMultiplierAtElapsed(6);
  const t12 = computeMultiplierAtElapsed(12);
  assert.ok(t2 > 1.0 && t6 > t2 && t12 > t6);

  const inv = computeElapsedForMultiplier(5.0);
  const roundTrip = computeMultiplierAtElapsed(inv);
  assert.ok(Math.abs(roundTrip - 5.0) <= 0.02);
});

test('multiplier tier classifies blue (<2x), purple (2x-9.99x), and magenta (>=10x)', () => {
  assert.equal(getMultiplierTier(1.0), 'blue');
  assert.equal(getMultiplierTier(1.99), 'blue');
  assert.equal(getMultiplierTier(2.0), 'purple');
  assert.equal(getMultiplierTier(9.99), 'purple');
  assert.equal(getMultiplierTier(10.0), 'magenta');
  assert.equal(getMultiplierTier(12.95), 'magenta');
});

test('crash multiplier generator stays within valid bounds', () => {
  for (let i = 0; i < 100; i++) {
    const m = generateDemoCrashMultiplier(() => (i + 0.5) / 100);
    assert.ok(m >= 1.0 && m <= 35.0, `Unexpected crash value: ${m}`);
  }
});

test('dual independent betting panels place, validate, cancel, and prevent duplicate bets', () => {
  let state = createInitialGameState(INITIAL_VIRTUAL_BALANCE, () => 0.5);
  state = updatePanelStake(state, 'panelOne', 200);
  state = updatePanelStake(state, 'panelTwo', 500);

  // Place Panel 1 bet
  state = placeDemoBet(state, 'panelOne');
  assert.equal(state.virtualBalance, 9800);
  assert.equal(state.panelOneBet.status, 'QUEUED');
  assert.equal(state.panelTwoBet.status, 'IDLE');
  assert.equal(state.myBets.length, 1);

  // Duplicate placement on Panel 1 is blocked
  const afterDup = placeDemoBet(state, 'panelOne');
  assert.equal(afterDup.virtualBalance, 9800);
  assert.equal(afterDup.myBets.length, 1);

  // Place Panel 2 independently
  state = placeDemoBet(state, 'panelTwo');
  assert.equal(state.virtualBalance, 9300);
  assert.equal(state.panelTwoBet.status, 'QUEUED');
  assert.equal(state.myBets.length, 2);

  // Cancel Panel 2 refunds exact stake
  state = cancelDemoBet(state, 'panelTwo');
  assert.equal(state.virtualBalance, 9800);
  assert.equal(state.panelTwoBet.status, 'IDLE');
  assert.equal(state.myBets.length, 1);
});

test('cashout resolves return accurately, blocks double cashout, and crash resolves unpaid bets as lost', () => {
  let state = createInitialGameState(1000, () => 0.85);
  state = { ...state, crashMultiplier: 4.5 };
  state = updatePanelStake(state, 'panelOne', 100);
  state = updatePanelStake(state, 'panelTwo', 200);
  state = placeDemoBet(state, 'panelOne');
  state = placeDemoBet(state, 'panelTwo');
  assert.equal(state.virtualBalance, 700);

  // Transition to flying
  state = transitionToFlying(state);
  assert.equal(state.panelOneBet.status, 'ACTIVE');
  assert.equal(state.panelTwoBet.status, 'ACTIVE');

  // Tick to 2.50x and cash out Panel 1
  state = applyFlightMultiplierTick(state, 2.5);
  state = cashOutDemoBet(state, 'panelOne');
  assert.equal(state.panelOneBet.status, 'CASHED_OUT');
  assert.equal(state.panelOneBet.payout, 250);
  assert.equal(state.virtualBalance, 950);

  // Second cashout on Panel 1 is ignored
  const doubleCashout = cashOutDemoBet(state, 'panelOne');
  assert.equal(doubleCashout.virtualBalance, 950);

  // Crash resolves Panel 2 as LOST and prepends crash multiplier to history
  const prevHistoryLen = state.previousResults.length;
  state = resolveCrash(state);
  assert.equal(state.gameStatus, 'CRASHED');
  assert.equal(state.panelTwoBet.status, 'LOST');
  assert.equal(state.virtualBalance, 950);
  assert.equal(state.previousResults[0], 4.5);
  assert.ok(state.previousResults.length >= prevHistoryLen);
});

test('auto mode places bets automatically across rounds, decrements counter, and triggers auto cashout', () => {
  let state = createInitialGameState(1000, () => 0.85);
  state = { ...state, crashMultiplier: 5.0 };
  state = updatePanelStake(state, 'panelOne', 100);

  // Enable Auto for 2 rounds with Auto Cashout at 2.00x during COUNTDOWN
  state = configureAutoMode(state, 'panelOne', {
    autoEnabled: true,
    autoRoundsTotal: 2,
    autoCashoutEnabled: true,
    autoCashoutTarget: 2.0,
  });

  // Immediately places round 1 bet and decrements remaining from 2 -> 1
  assert.equal(state.panelOneBet.status, 'QUEUED');
  assert.equal(state.panelOneBet.autoRoundsRemaining, 1);
  assert.equal(state.virtualBalance, 900);

  // Fly and cross 2.00x -> auto cashout triggers at 2.00x
  state = transitionToFlying(state);
  state = applyFlightMultiplierTick(state, 2.15);
  assert.equal(state.panelOneBet.status, 'CASHED_OUT');
  assert.equal(state.panelOneBet.cashedOutAt, 2.0);
  assert.equal(state.virtualBalance, 1100);

  // Crash and move to next round countdown -> places 2nd auto bet and finishes auto cycle
  state = resolveCrash(state);
  state = prepareNextWaitingRound(state, () => 0.5);
  state = transitionToCountdown(state);
  assert.equal(state.panelOneBet.status, 'QUEUED');
  assert.equal(state.panelOneBet.autoRoundsRemaining, 0);
  assert.equal(state.panelOneBet.autoEnabled, false);
  assert.equal(state.virtualBalance, 1000);
});
