import {
  computeMultiplierAtElapsed,
  computeRawMultiplierAtElapsed,
} from './demoRoundGenerator';
import {
  COUNTDOWN_SECONDS,
  applyFlightMultiplierTick,
  cancelDemoBet,
  cashOutDemoBet,
  configureAutoMode,
  createInitialGameState,
  placeDemoBet,
  prepareNextWaitingRound,
  resetDemoCredits,
  resolveCrash,
  setPanelModeTab,
  transitionToCountdown,
  transitionToFlying,
  transitionToRoundResult,
  updatePanelStake,
  type GameEngineState,
  type PanelId,
} from './gameState';
import { playAviatorSound } from '../utils/aviatorAudio';

const BALANCE_STORAGE_KEY = 'wazirwin_aviator_demo_balance_v1';

export interface FrameTelemetry {
  gameStatus: GameEngineState['gameStatus'];
  rawMultiplier: number;
  displayMultiplier: number;
  flightElapsedSec: number;
  crashElapsedSec: number;
  countdownRemaining: number;
  countdownDuration: number;
  waitingProgress: number;
  roundId: number;
}

type StateListener = (state: GameEngineState) => void;
type FrameListener = (frame: FrameTelemetry) => void;

const WAITING_DURATION_SEC = 1.1;
const CRASHED_DURATION_SEC = 2.4;
const RESULT_DURATION_SEC = 1.4;

function loadSavedBalance(): number | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const raw = window.localStorage.getItem(BALANCE_STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed >= 0) {
      return parsed;
    }
  } catch {
    // Ignore storage read errors in restricted frames
  }
  return undefined;
}

function saveBalance(balance: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BALANCE_STORAGE_KEY, balance.toFixed(2));
  } catch {
    // Ignore storage write errors
  }
}

/**
 * Centralized single-loop Aviator simulated demo engine.
 * Guarantees synchronized round phases across the canvas, sidebar, history bar,
 * and both independent betting panels with zero duplicate timers.
 */
export class DemoGameEngine {
  private state: GameEngineState;
  private stateListeners = new Set<StateListener>();
  private frameListeners = new Set<FrameListener>();

  private rafId: number | null = null;
  private lastTimestamp: number | null = null;
  private phaseElapsedSec = 0;
  private lastStateBroadcastMs = 0;
  private rawMultiplier = 1.0;
  private isRunning = false;

  constructor() {
    this.state = createInitialGameState(loadSavedBalance());
  }

  public getState(): GameEngineState {
    return this.state;
  }

  public getFrameTelemetry(): FrameTelemetry {
    const status = this.state.gameStatus;
    return {
      gameStatus: status,
      rawMultiplier: status === 'FLYING' ? this.rawMultiplier : this.state.currentMultiplier,
      displayMultiplier: this.state.currentMultiplier,
      flightElapsedSec: status === 'FLYING' ? this.phaseElapsedSec : 0,
      crashElapsedSec:
        status === 'CRASHED' || status === 'ROUND_RESULT' ? this.phaseElapsedSec : 0,
      countdownRemaining:
        status === 'COUNTDOWN'
          ? Math.max(0, COUNTDOWN_SECONDS - this.phaseElapsedSec)
          : 0,
      countdownDuration: COUNTDOWN_SECONDS,
      waitingProgress:
        status === 'WAITING'
          ? Math.min(1, this.phaseElapsedSec / WAITING_DURATION_SEC)
          : 0,
      roundId: this.state.currentRoundId,
    };
  }

  public subscribeState(listener: StateListener): () => void {
    this.stateListeners.add(listener);
    return () => {
      this.stateListeners.delete(listener);
    };
  }

  public subscribeFrame(listener: FrameListener): () => void {
    this.frameListeners.add(listener);
    listener(this.getFrameTelemetry());
    return () => {
      this.frameListeners.delete(listener);
    };
  }

  public start(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTimestamp = null;

    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      this.rafId = window.requestAnimationFrame(this.loop);
    }
  }

  public stop(): void {
    this.isRunning = false;
    if (this.rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastTimestamp = null;
  }

  private emitState(nextState: GameEngineState): void {
    const prevBalance = this.state.virtualBalance;
    this.state = nextState;
    if (prevBalance !== nextState.virtualBalance) {
      saveBalance(nextState.virtualBalance);
    }
    for (const listener of this.stateListeners) {
      listener(this.state);
    }
  }

  private emitFrame(): void {
    const frame = this.getFrameTelemetry();
    for (const listener of this.frameListeners) {
      listener(frame);
    }
  }

  private loop = (timestamp: number): void => {
    if (!this.isRunning) return;

    if (this.lastTimestamp === null) {
      this.lastTimestamp = timestamp;
    }

    // Clamp dt <= 0.15s so background tab switches never cause jumps while
    // keeping 1:1 real-time flight pacing on lower-FPS devices
    const rawDt = (timestamp - this.lastTimestamp) / 1000;
    const dt = Math.min(0.15, Math.max(0, rawDt));
    this.lastTimestamp = timestamp;

    this.step(dt, timestamp);
    this.emitFrame();

    this.rafId = window.requestAnimationFrame(this.loop);
  };

  private step(dt: number, nowMs: number): void {
    this.phaseElapsedSec += dt;

    switch (this.state.gameStatus) {
      case 'WAITING': {
        if (this.phaseElapsedSec >= WAITING_DURATION_SEC) {
          this.phaseElapsedSec = 0;
          this.emitState(transitionToCountdown(this.state));
        }
        break;
      }

      case 'COUNTDOWN': {
        const remaining = Math.max(0, COUNTDOWN_SECONDS - this.phaseElapsedSec);
        const roundedDisplay = Number(remaining.toFixed(1));

        if (remaining <= 0) {
          this.phaseElapsedSec = 0;
          this.rawMultiplier = 1.0;
          this.emitState(transitionToFlying(this.state));
          if (this.state.soundEnabled) {
            playAviatorSound('takeoff');
          }
        } else if (nowMs - this.lastStateBroadcastMs >= 100 || Math.ceil(remaining) !== Math.ceil(this.state.countdown)) {
          this.lastStateBroadcastMs = nowMs;
          this.emitState({
            ...this.state,
            countdown: roundedDisplay,
          });
        }
        break;
      }

      case 'FLYING': {
        this.rawMultiplier = computeRawMultiplierAtElapsed(this.phaseElapsedSec);
        const displayMult = computeMultiplierAtElapsed(this.phaseElapsedSec);

        if (displayMult >= this.state.crashMultiplier) {
          this.phaseElapsedSec = 0;
          this.rawMultiplier = this.state.crashMultiplier;
          this.emitState(resolveCrash(this.state));
          if (this.state.soundEnabled) {
            playAviatorSound('crash');
          }
          break;
        }

        // Broadcast React state at ~15Hz (every ~66ms) for smooth Cash Out payout labels
        // and real-time simulated player cashouts without saturating React reconciliation.
        if (nowMs - this.lastStateBroadcastMs >= 66 && displayMult !== this.state.currentMultiplier) {
          this.lastStateBroadcastMs = nowMs;
          const prevToastId = this.state.lastCashoutToast?.id;
          const next = applyFlightMultiplierTick(this.state, displayMult);
          this.emitState(next);
          if (next.lastCashoutToast && next.lastCashoutToast.id !== prevToastId && next.soundEnabled) {
            playAviatorSound('cashout');
          }
        }
        break;
      }

      case 'CRASHED': {
        if (this.phaseElapsedSec >= CRASHED_DURATION_SEC) {
          this.phaseElapsedSec = 0;
          this.emitState(transitionToRoundResult(this.state));
        }
        break;
      }

      case 'ROUND_RESULT': {
        if (this.phaseElapsedSec >= RESULT_DURATION_SEC) {
          this.phaseElapsedSec = 0;
          this.rawMultiplier = 1.0;
          this.emitState(prepareNextWaitingRound(this.state));
        }
        break;
      }
    }
  }

  // --- Public UI Actions ---

  public setStake(panelId: PanelId, stake: number): void {
    this.emitState(updatePanelStake(this.state, panelId, stake));
  }

  public setModeTab(panelId: PanelId, modeTab: 'bet' | 'auto'): void {
    this.emitState(setPanelModeTab(this.state, panelId, modeTab));
  }

  public placeBet(panelId: PanelId): void {
    const prevStatus =
      panelId === 'panelOne' ? this.state.panelOneBet.status : this.state.panelTwoBet.status;
    const next = placeDemoBet(this.state, panelId, false);
    this.emitState(next);
    const newStatus =
      panelId === 'panelOne' ? next.panelOneBet.status : next.panelTwoBet.status;
    if (prevStatus !== 'QUEUED' && newStatus === 'QUEUED' && next.soundEnabled) {
      playAviatorSound('bet');
    }
  }

  public cancelBet(panelId: PanelId): void {
    this.emitState(cancelDemoBet(this.state, panelId));
  }

  public cashOut(panelId: PanelId): void {
    const exactMult =
      this.state.gameStatus === 'FLYING'
        ? computeMultiplierAtElapsed(this.phaseElapsedSec)
        : this.state.currentMultiplier;
    const prevToast = this.state.lastCashoutToast?.id;
    const next = cashOutDemoBet(this.state, panelId, exactMult);
    this.emitState(next);
    if (next.lastCashoutToast && next.lastCashoutToast.id !== prevToast && next.soundEnabled) {
      playAviatorSound('cashout');
    }
  }

  public updateAutoConfig(
    panelId: PanelId,
    updates: Partial<{
      autoEnabled: boolean;
      autoRoundsTotal: number;
      autoCashoutEnabled: boolean;
      autoCashoutTarget: number;
    }>
  ): void {
    this.emitState(configureAutoMode(this.state, panelId, updates));
  }

  public dismissToast(): void {
    if (!this.state.lastCashoutToast) return;
    this.emitState({ ...this.state, lastCashoutToast: null });
  }

  public toggleSound(): void {
    this.emitState({ ...this.state, soundEnabled: !this.state.soundEnabled });
  }

  public resetCredits(): void {
    this.emitState(resetDemoCredits(this.state));
  }
}

// Single shared engine instance across the application
let sharedEngine: DemoGameEngine | null = null;

export function getSharedDemoGameEngine(): DemoGameEngine {
  if (!sharedEngine) {
    sharedEngine = new DemoGameEngine();
  }
  return sharedEngine;
}
