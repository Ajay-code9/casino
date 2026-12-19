import {
  INITIAL_HISTORY_RESULTS,
  generateDemoCrashMultiplier,
} from './demoRoundGenerator';
import {
  generateDemoPlayerCount,
  generateSimulatedRoundPlayers,
  type DemoPlayerBet,
} from '../data/demoPlayers';

export type GamePhase = 'WAITING' | 'COUNTDOWN' | 'FLYING' | 'CRASHED' | 'ROUND_RESULT';

export type PanelId = 'panelOne' | 'panelTwo';

export type PanelBetStatus = 'IDLE' | 'QUEUED' | 'ACTIVE' | 'CASHED_OUT' | 'LOST';

export interface PanelBetState {
  panelId: PanelId;
  stake: number;
  status: PanelBetStatus;
  betRoundId: number | null;
  cashedOutAt: number | null;
  payout: number | null;
  modeTab: 'bet' | 'auto';
  autoEnabled: boolean;
  autoRoundsTotal: number;
  autoRoundsRemaining: number;
  autoCashoutEnabled: boolean;
  autoCashoutTarget: number;
  errorMessage: string | null;
}

export interface UserBetRecord {
  id: string;
  roundId: number;
  panelId: PanelId;
  timeLabel: string;
  stake: number;
  multiplier: number | null;
  cashout: number | null;
  status: 'QUEUED' | 'ACTIVE' | 'CASHED_OUT' | 'LOST';
}

export interface CashoutToast {
  id: string;
  panelId: PanelId;
  multiplier: number;
  payout: number;
  stake: number;
  createdAt: number;
}

export interface RoundSummary {
  roundId: number;
  crashMultiplier: number;
  cashedOutCount: number;
  totalPlayers: number;
}

export interface GameEngineState {
  currentRoundId: number;
  gameStatus: GamePhase;
  currentMultiplier: number;
  countdown: number;
  countdownDuration: number;
  crashMultiplier: number;
  previousResults: number[];
  playerCount: number;
  virtualBalance: number;
  panelOneBet: PanelBetState;
  panelTwoBet: PanelBetState;
  simulatedPlayers: DemoPlayerBet[];
  myBets: UserBetRecord[];
  lastCashoutToast: CashoutToast | null;
  lastRoundSummary: RoundSummary | null;
  soundEnabled: boolean;
}

export const INITIAL_VIRTUAL_BALANCE = 10000.0;
export const MIN_DEMO_STAKE = 10.0;
export const MAX_DEMO_STAKE = 10000.0;
export const COUNTDOWN_SECONDS = 5.0;
export const MAX_HISTORY_ITEMS = 40;

export function createInitialPanelState(panelId: PanelId): PanelBetState {
  return {
    panelId,
    stake: 10.0,
    status: 'IDLE',
    betRoundId: null,
    cashedOutAt: null,
    payout: null,
    modeTab: 'bet',
    autoEnabled: false,
    autoRoundsTotal: 10,
    autoRoundsRemaining: 0,
    autoCashoutEnabled: false,
    autoCashoutTarget: 2.0,
    errorMessage: null,
  };
}

export function createInitialGameState(
  savedBalance?: number,
  randomFn: () => number = Math.random
): GameEngineState {
  const balance =
    typeof savedBalance === 'number' && Number.isFinite(savedBalance) && savedBalance >= 0
      ? Number(savedBalance.toFixed(2))
      : INITIAL_VIRTUAL_BALANCE;

  // Give the opening round a lively flight (4.50x - 11.50x) so first-time viewers
  // always see the plane climb smoothly and simulated players cash out in green rows.
  const openingCrash = Number((4.5 + Math.min(0.999, Math.max(0, randomFn())) * 7.0).toFixed(2));

  return {
    currentRoundId: 1,
    gameStatus: 'COUNTDOWN',
    currentMultiplier: 1.0,
    countdown: COUNTDOWN_SECONDS,
    countdownDuration: COUNTDOWN_SECONDS,
    crashMultiplier: openingCrash,
    previousResults: [...INITIAL_HISTORY_RESULTS],
    playerCount: generateDemoPlayerCount(1, randomFn),
    virtualBalance: balance,
    panelOneBet: createInitialPanelState('panelOne'),
    panelTwoBet: createInitialPanelState('panelTwo'),
    simulatedPlayers: generateSimulatedRoundPlayers(1, randomFn),
    myBets: [],
    lastCashoutToast: null,
    lastRoundSummary: null,
    soundEnabled: true,
  };
}

export function getPanelKey(panelId: PanelId): 'panelOneBet' | 'panelTwoBet' {
  return panelId === 'panelOne' ? 'panelOneBet' : 'panelTwoBet';
}

export function clampDemoStake(raw: number): number {
  if (!Number.isFinite(raw)) return MIN_DEMO_STAKE;
  const clamped = Math.min(MAX_DEMO_STAKE, Math.max(MIN_DEMO_STAKE, raw));
  return Number(clamped.toFixed(2));
}

export function updatePanelStake(
  state: GameEngineState,
  panelId: PanelId,
  newStake: number
): GameEngineState {
  const key = getPanelKey(panelId);
  const panel = state[key];
  // Do not alter stake while an active or queued bet is locked in
  if (panel.status === 'ACTIVE' || panel.status === 'QUEUED') {
    return state;
  }

  return {
    ...state,
    [key]: {
      ...panel,
      stake: clampDemoStake(newStake),
      errorMessage: null,
    },
  };
}

export function setPanelModeTab(
  state: GameEngineState,
  panelId: PanelId,
  modeTab: 'bet' | 'auto'
): GameEngineState {
  const key = getPanelKey(panelId);
  return {
    ...state,
    [key]: {
      ...state[key],
      modeTab,
      errorMessage: null,
    },
  };
}

export function configureAutoMode(
  state: GameEngineState,
  panelId: PanelId,
  updates: Partial<{
    autoEnabled: boolean;
    autoRoundsTotal: number;
    autoCashoutEnabled: boolean;
    autoCashoutTarget: number;
  }>
): GameEngineState {
  const key = getPanelKey(panelId);
  const panel = state[key];

  const nextTotal =
    updates.autoRoundsTotal !== undefined
      ? Math.max(1, Math.min(100, Math.round(updates.autoRoundsTotal)))
      : panel.autoRoundsTotal;

  const nextTarget =
    updates.autoCashoutTarget !== undefined
      ? Math.max(1.05, Math.min(100, Number(updates.autoCashoutTarget.toFixed(2))))
      : panel.autoCashoutTarget;

  const nextEnabled =
    updates.autoEnabled !== undefined ? updates.autoEnabled : panel.autoEnabled;

  let nextRemaining = panel.autoRoundsRemaining;
  if (updates.autoEnabled === true) {
    nextRemaining = nextTotal;
  } else if (updates.autoEnabled === false) {
    nextRemaining = 0;
  } else if (updates.autoRoundsTotal !== undefined && !nextEnabled) {
    nextRemaining = 0;
  }

  let nextState: GameEngineState = {
    ...state,
    [key]: {
      ...panel,
      autoEnabled: nextEnabled,
      autoRoundsTotal: nextTotal,
      autoRoundsRemaining: nextRemaining,
      autoCashoutEnabled:
        updates.autoCashoutEnabled !== undefined
          ? updates.autoCashoutEnabled
          : panel.autoCashoutEnabled,
      autoCashoutTarget: nextTarget,
      errorMessage: null,
    },
  };

  // If user starts Auto during COUNTDOWN/WAITING and panel is IDLE, immediately place the first auto bet
  if (
    updates.autoEnabled === true &&
    (nextState.gameStatus === 'COUNTDOWN' || nextState.gameStatus === 'WAITING') &&
    nextState[key].status === 'IDLE'
  ) {
    nextState = placeDemoBet(nextState, panelId, true);
  }

  return nextState;
}

function formatNowTimeLabel(): string {
  const now = new Date();
  return now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function placeDemoBet(
  state: GameEngineState,
  panelId: PanelId,
  isFromAuto = false
): GameEngineState {
  const key = getPanelKey(panelId);
  const panel = state[key];

  // Prevent repeated placement for the same panel while already queued or active
  if (panel.status === 'QUEUED' || panel.status === 'ACTIVE') {
    return state;
  }

  const stake = clampDemoStake(panel.stake);

  if (stake < MIN_DEMO_STAKE) {
    return {
      ...state,
      [key]: {
        ...panel,
        errorMessage: `Minimum virtual stake is ${MIN_DEMO_STAKE.toFixed(2)} INR`,
      },
    };
  }

  if (stake > state.virtualBalance) {
    return {
      ...state,
      [key]: {
        ...panel,
        autoEnabled: isFromAuto ? false : panel.autoEnabled,
        autoRoundsRemaining: isFromAuto ? 0 : panel.autoRoundsRemaining,
        errorMessage: 'Insufficient virtual demo credits',
      },
    };
  }

  // Determine which round this bet targets:
  // If we're in WAITING or COUNTDOWN, it enters the current upcoming round.
  // If we're already FLYING, CRASHED, or ROUND_RESULT, it queues cleanly for currentRoundId + 1.
  const targetRoundId =
    state.gameStatus === 'WAITING' || state.gameStatus === 'COUNTDOWN'
      ? state.currentRoundId
      : state.currentRoundId + 1;

  // Guard against duplicate placement on the same round after already cashing out / losing in it
  if (panel.betRoundId === targetRoundId && (panel.status === 'CASHED_OUT' || panel.status === 'LOST')) {
    return state;
  }

  const updatedBalance = Number((state.virtualBalance - stake).toFixed(2));
  const recordId = `my-${targetRoundId}-${panelId}-${Date.now()}`;

  const newRecord: UserBetRecord = {
    id: recordId,
    roundId: targetRoundId,
    panelId,
    timeLabel: formatNowTimeLabel(),
    stake,
    multiplier: null,
    cashout: null,
    status: 'QUEUED',
  };

  let nextAutoRemaining = panel.autoRoundsRemaining;
  let nextAutoEnabled = panel.autoEnabled;
  if (isFromAuto && nextAutoRemaining > 0) {
    nextAutoRemaining = nextAutoRemaining - 1;
    if (nextAutoRemaining === 0) {
      nextAutoEnabled = false;
    }
  }

  return {
    ...state,
    virtualBalance: updatedBalance,
    [key]: {
      ...panel,
      stake,
      status: 'QUEUED',
      betRoundId: targetRoundId,
      cashedOutAt: null,
      payout: null,
      autoRoundsRemaining: nextAutoRemaining,
      autoEnabled: nextAutoEnabled,
      errorMessage: null,
    },
    myBets: [newRecord, ...state.myBets].slice(0, 60),
  };
}

export function cancelDemoBet(state: GameEngineState, panelId: PanelId): GameEngineState {
  const key = getPanelKey(panelId);
  const panel = state[key];

  // Only QUEUED bets can be cancelled (cannot cancel once plane is flying and bet is ACTIVE)
  if (panel.status !== 'QUEUED') {
    return state;
  }

  const refundedBalance = Number((state.virtualBalance + panel.stake).toFixed(2));

  return {
    ...state,
    virtualBalance: refundedBalance,
    [key]: {
      ...panel,
      status: 'IDLE',
      betRoundId: null,
      errorMessage: null,
    },
    myBets: state.myBets.filter(
      (b) => !(b.roundId === panel.betRoundId && b.panelId === panelId && b.status === 'QUEUED')
    ),
  };
}

export function cashOutDemoBet(
  state: GameEngineState,
  panelId: PanelId,
  overrideMultiplier?: number
): GameEngineState {
  if (state.gameStatus !== 'FLYING') {
    return state;
  }

  const key = getPanelKey(panelId);
  const panel = state[key];

  // Prevent multiple cashouts or cashing out non-active bets
  if (panel.status !== 'ACTIVE' || panel.betRoundId !== state.currentRoundId) {
    return state;
  }

  const captureMult = Number(
    Math.min(
      state.crashMultiplier,
      Math.max(1.0, overrideMultiplier ?? state.currentMultiplier)
    ).toFixed(2)
  );
  const payout = Number((panel.stake * captureMult).toFixed(2));
  const updatedBalance = Number((state.virtualBalance + payout).toFixed(2));

  const updatedMyBets = state.myBets.map((bet) => {
    if (bet.roundId === state.currentRoundId && bet.panelId === panelId && bet.status === 'ACTIVE') {
      return {
        ...bet,
        status: 'CASHED_OUT' as const,
        multiplier: captureMult,
        cashout: payout,
      };
    }
    return bet;
  });

  const toast: CashoutToast = {
    id: `toast-${state.currentRoundId}-${panelId}-${Date.now()}`,
    panelId,
    multiplier: captureMult,
    payout,
    stake: panel.stake,
    createdAt: Date.now(),
  };

  return {
    ...state,
    virtualBalance: updatedBalance,
    [key]: {
      ...panel,
      status: 'CASHED_OUT',
      cashedOutAt: captureMult,
      payout,
      errorMessage: null,
    },
    myBets: updatedMyBets,
    lastCashoutToast: toast,
  };
}

export function transitionToFlying(state: GameEngineState): GameEngineState {
  const activatePanel = (panel: PanelBetState): PanelBetState => {
    if (panel.status === 'QUEUED' && panel.betRoundId === state.currentRoundId) {
      return { ...panel, status: 'ACTIVE', errorMessage: null };
    }
    return panel;
  };

  const nextPanelOne = activatePanel(state.panelOneBet);
  const nextPanelTwo = activatePanel(state.panelTwoBet);

  const nextMyBets = state.myBets.map((bet) => {
    if (bet.roundId === state.currentRoundId && bet.status === 'QUEUED') {
      return { ...bet, status: 'ACTIVE' as const };
    }
    return bet;
  });

  return {
    ...state,
    gameStatus: 'FLYING',
    currentMultiplier: 1.0,
    countdown: 0,
    panelOneBet: nextPanelOne,
    panelTwoBet: nextPanelTwo,
    myBets: nextMyBets,
  };
}

export function applyFlightMultiplierTick(
  state: GameEngineState,
  newMultiplier: number
): GameEngineState {
  if (state.gameStatus !== 'FLYING') return state;

  let nextState: GameEngineState = {
    ...state,
    currentMultiplier: newMultiplier,
  };

  // Update simulated players whose target multiplier has been reached
  let simChanged = false;
  const updatedSim = nextState.simulatedPlayers.map((player) => {
    if (!player.cashedOut && newMultiplier >= player.targetMultiplier) {
      simChanged = true;
      const mult = Number(player.targetMultiplier.toFixed(2));
      return {
        ...player,
        cashedOut: true,
        cashoutMultiplier: mult,
        cashoutAmount: Number((player.stake * mult).toFixed(2)),
      };
    }
    return player;
  });

  if (simChanged) {
    nextState = { ...nextState, simulatedPlayers: updatedSim };
  }

  // Trigger Auto Cash Out for either panel if configured and reached
  const panels: PanelId[] = ['panelOne', 'panelTwo'];
  for (const pid of panels) {
    const p = nextState[getPanelKey(pid)];
    if (
      p.status === 'ACTIVE' &&
      p.betRoundId === nextState.currentRoundId &&
      p.autoCashoutEnabled &&
      newMultiplier >= p.autoCashoutTarget
    ) {
      nextState = cashOutDemoBet(nextState, pid, p.autoCashoutTarget);
    }
  }

  return nextState;
}

export function resolveCrash(state: GameEngineState): GameEngineState {
  const crashMult = Number(state.crashMultiplier.toFixed(2));

  const settlePanel = (panel: PanelBetState): PanelBetState => {
    if (panel.status === 'ACTIVE' && panel.betRoundId === state.currentRoundId) {
      return {
        ...panel,
        status: 'LOST',
        cashedOutAt: null,
        payout: 0,
      };
    }
    return panel;
  };

  const nextPanelOne = settlePanel(state.panelOneBet);
  const nextPanelTwo = settlePanel(state.panelTwoBet);

  const nextMyBets = state.myBets.map((bet) => {
    if (bet.roundId === state.currentRoundId && bet.status === 'ACTIVE') {
      return {
        ...bet,
        status: 'LOST' as const,
        multiplier: crashMult,
        cashout: 0,
      };
    }
    return bet;
  });

  const cashedOutCount = state.simulatedPlayers.filter((p) => p.cashedOut).length;

  return {
    ...state,
    gameStatus: 'CRASHED',
    currentMultiplier: crashMult,
    panelOneBet: nextPanelOne,
    panelTwoBet: nextPanelTwo,
    myBets: nextMyBets,
    previousResults: [crashMult, ...state.previousResults].slice(0, MAX_HISTORY_ITEMS),
    lastRoundSummary: {
      roundId: state.currentRoundId,
      crashMultiplier: crashMult,
      cashedOutCount,
      totalPlayers: state.playerCount,
    },
  };
}

export function transitionToRoundResult(state: GameEngineState): GameEngineState {
  return {
    ...state,
    gameStatus: 'ROUND_RESULT',
  };
}

export function prepareNextWaitingRound(
  state: GameEngineState,
  randomFn: () => number = Math.random
): GameEngineState {
  const nextRoundId = state.currentRoundId + 1;

  const resetPanelForNextRound = (panel: PanelBetState): PanelBetState => {
    // Keep pre-queued bets that were placed for nextRoundId!
    if (panel.status === 'QUEUED' && panel.betRoundId === nextRoundId) {
      return panel;
    }
    return {
      ...panel,
      status: 'IDLE',
      betRoundId: null,
      cashedOutAt: null,
      payout: null,
      errorMessage: null,
    };
  };

  return {
    ...state,
    currentRoundId: nextRoundId,
    gameStatus: 'WAITING',
    currentMultiplier: 1.0,
    countdown: COUNTDOWN_SECONDS,
    crashMultiplier: generateDemoCrashMultiplier(randomFn),
    playerCount: generateDemoPlayerCount(nextRoundId, randomFn),
    simulatedPlayers: generateSimulatedRoundPlayers(nextRoundId, randomFn),
    panelOneBet: resetPanelForNextRound(state.panelOneBet),
    panelTwoBet: resetPanelForNextRound(state.panelTwoBet),
    lastCashoutToast: null,
  };
}

export function transitionToCountdown(state: GameEngineState): GameEngineState {
  let nextState: GameEngineState = {
    ...state,
    gameStatus: 'COUNTDOWN',
    countdown: COUNTDOWN_SECONDS,
  };

  // Auto-bet placement for panels with Auto mode active
  const panels: PanelId[] = ['panelOne', 'panelTwo'];
  for (const pid of panels) {
    const p = nextState[getPanelKey(pid)];
    if (p.autoEnabled && p.autoRoundsRemaining > 0 && p.status === 'IDLE') {
      nextState = placeDemoBet(nextState, pid, true);
    }
  }

  return nextState;
}

export function resetDemoCredits(state: GameEngineState): GameEngineState {
  return {
    ...state,
    virtualBalance: INITIAL_VIRTUAL_BALANCE,
    panelOneBet: { ...state.panelOneBet, errorMessage: null },
    panelTwoBet: { ...state.panelTwoBet, errorMessage: null },
  };
}
