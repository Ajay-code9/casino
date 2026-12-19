import React from 'react';
import { AmountSelector } from './AmountSelector';
import { AutoControls } from './AutoControls';
import type { GamePhase, PanelBetState } from '../engine/gameState';
import { formatCurrencyINR, formatMultiplier } from '../engine/demoRoundGenerator';

interface BettingPanelProps {
  panelLabel: string;
  panel: PanelBetState;
  gameStatus: GamePhase;
  currentMultiplier: number;
  currentRoundId: number;
  onChangeStake: (nextStake: number) => void;
  onChangeModeTab: (tab: 'bet' | 'auto') => void;
  onPlaceBet: () => void;
  onCancelBet: () => void;
  onCashOut: () => void;
  onUpdateAuto: (
    updates: Partial<{
      autoEnabled: boolean;
      autoRoundsTotal: number;
      autoCashoutEnabled: boolean;
      autoCashoutTarget: number;
    }>
  ) => void;
}

export const BettingPanel: React.FC<BettingPanelProps> = ({
  panelLabel,
  panel,
  gameStatus,
  currentMultiplier,
  currentRoundId,
  onChangeStake,
  onChangeModeTab,
  onPlaceBet,
  onCancelBet,
  onCashOut,
  onUpdateAuto,
}) => {
  const isLocked = panel.status === 'QUEUED' || panel.status === 'ACTIVE';
  const isQueuedForNext =
    panel.status === 'QUEUED' && panel.betRoundId !== null && panel.betRoundId > currentRoundId;
  const isActiveFlying = panel.status === 'ACTIVE' && gameStatus === 'FLYING';
  const liveCashoutValue = Number((panel.stake * currentMultiplier).toFixed(2));

  const renderPrimaryButton = () => {
    if (isActiveFlying) {
      return (
        <button
          type="button"
          onClick={onCashOut}
          data-testid={`cashout-btn-${panel.panelId}`}
          aria-label={`Cash out ${panelLabel} at ${formatMultiplier(currentMultiplier)} for ${formatCurrencyINR(liveCashoutValue)} INR`}
          className="w-full h-full min-h-[76px] sm:min-h-[82px] rounded-[12px] bg-[#D97706] hover:bg-[#EA8A0C] active:bg-[#B45309] border border-[#FBBF24]/70 shadow-[0_4px_18px_rgba(217,119,6,0.35)] flex flex-col items-center justify-center gap-0.5 text-white transition-all cursor-pointer select-none px-3"
        >
          <span className="font-heading text-sm sm:text-base font-extrabold uppercase tracking-wider leading-tight">
            CASH OUT
          </span>
          <span className="font-mono tabular-nums text-base sm:text-lg font-extrabold leading-tight">
            {formatCurrencyINR(liveCashoutValue)} <span className="text-xs font-bold opacity-90">INR</span>
          </span>
        </button>
      );
    }

    if (panel.status === 'QUEUED') {
      return (
        <button
          type="button"
          onClick={onCancelBet}
          data-testid={`cancel-btn-${panel.panelId}`}
          aria-label={`Cancel queued demo bet on ${panelLabel}`}
          className="w-full h-full min-h-[76px] sm:min-h-[82px] rounded-[12px] bg-[#C81B3E] hover:bg-[#E02148] active:bg-[#A61432] border border-[#FF5C7C]/60 shadow-[0_4px_16px_rgba(233,30,72,0.28)] flex flex-col items-center justify-center gap-0.5 text-white transition-all cursor-pointer select-none px-3"
        >
          <span className="font-heading text-sm sm:text-base font-extrabold uppercase tracking-wider leading-tight">
            CANCEL
          </span>
          <span className="text-[11px] font-medium text-[#FFD5DE]">
            {isQueuedForNext ? 'Waiting for next round' : 'Bet placed · Click to cancel'}
          </span>
        </button>
      );
    }

    const willQueueNext =
      gameStatus === 'FLYING' || gameStatus === 'CRASHED' || gameStatus === 'ROUND_RESULT';

    // Already settled this round while flying -> disable duplicate placement until next round
    const alreadySettledThisRound =
      (panel.status === 'CASHED_OUT' || panel.status === 'LOST') &&
      panel.betRoundId === currentRoundId &&
      gameStatus === 'FLYING';

    return (
      <button
        type="button"
        onClick={onPlaceBet}
        disabled={alreadySettledThisRound}
        data-testid={`bet-btn-${panel.panelId}`}
        aria-label={`Place virtual demo bet of ${formatCurrencyINR(panel.stake)} INR on ${panelLabel}`}
        className="w-full h-full min-h-[76px] sm:min-h-[82px] rounded-[12px] bg-[#24B900] hover:bg-[#29CC00] active:bg-[#138C00] disabled:bg-[#1E4716] disabled:border-[#24B900]/25 disabled:opacity-65 disabled:cursor-not-allowed border border-[#4AE623]/65 shadow-[0_4px_18px_rgba(36,185,0,0.28)] flex flex-col items-center justify-center gap-0.5 text-white transition-all cursor-pointer select-none px-3"
      >
        <span className="font-heading text-base sm:text-lg font-extrabold uppercase tracking-wider leading-tight">
          BET
        </span>
        <span className="font-mono tabular-nums text-sm sm:text-base font-bold leading-tight">
          {formatCurrencyINR(panel.stake)} <span className="text-xs font-semibold opacity-90">INR</span>
        </span>
        {willQueueNext && !alreadySettledThisRound && (
          <span className="text-[10px] font-semibold text-[#D6FFD0] uppercase tracking-wider mt-0.5">
            Next Round
          </span>
        )}
      </button>
    );
  };

  return (
    <div
      data-testid={`betting-panel-${panel.panelId}`}
      className="flex flex-col justify-start bg-[#1C1D1F] border border-[#303134] rounded-[14px] px-3.5 py-3 min-h-[162px] lg:min-h-[172px]"
    >
      {/* Top Row: Bet / Auto Segmented Switcher + Live Status Cue */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div
          role="tablist"
          aria-label={`${panelLabel} betting mode`}
          className="inline-grid grid-cols-2 p-0.5 rounded-full bg-[#131416] border border-[#2B2C30] w-[168px] mx-auto sm:mx-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={panel.modeTab === 'bet'}
            onClick={() => onChangeModeTab('bet')}
            className={`h-6 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              panel.modeTab === 'bet'
                ? 'bg-[#2C2D31] text-white'
                : 'text-[#929292] hover:text-white'
            }`}
          >
            Bet
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={panel.modeTab === 'auto'}
            onClick={() => onChangeModeTab('auto')}
            className={`h-6 rounded-full text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1 ${
              panel.modeTab === 'auto'
                ? 'bg-[#2C2D31] text-white'
                : 'text-[#929292] hover:text-white'
            }`}
          >
            <span>Auto</span>
            {panel.autoEnabled && (
              <span className="font-mono text-[10px] text-[#24B900] font-bold">ON</span>
            )}
          </button>
        </div>

        {/* Concise panel status indicator */}
        <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium">
          {panel.status === 'CASHED_OUT' && panel.cashedOutAt && panel.payout !== null ? (
            <span className="text-[#5CF038] font-mono tabular-nums font-semibold">
              Won {formatCurrencyINR(panel.payout)} INR ({formatMultiplier(panel.cashedOutAt)})
            </span>
          ) : panel.status === 'LOST' ? (
            <span className="text-[#FF6B8A] font-semibold">Round crashed · Virtual stake lost</span>
          ) : panel.status === 'ACTIVE' ? (
            <span className="text-[#F59E0B] font-semibold">Active in flight</span>
          ) : panel.status === 'QUEUED' ? (
            <span className="text-[#5CC6FF] font-semibold">Queued · {formatCurrencyINR(panel.stake)} INR</span>
          ) : (
            <span className="text-[#7E8088]">{panelLabel} · Virtual</span>
          )}
        </div>
      </div>

      {/* Main Controls Grid: Left Amount Selector + Right Large Green BET / CASH OUT Button */}
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-3 items-stretch">
        <AmountSelector
          panelLabel={panelLabel}
          stake={panel.stake}
          disabled={isLocked}
          onChangeStake={onChangeStake}
        />

        <div className="flex flex-col justify-center">
          {renderPrimaryButton()}
        </div>
      </div>

      {/* Inline Validation Message */}
      {panel.errorMessage && (
        <p role="alert" className="mt-2 text-[11px] font-semibold text-[#FF6B8A]">
          {panel.errorMessage}
        </p>
      )}

      {/* Auto Mode Configuration Strip */}
      {panel.modeTab === 'auto' && (
        <AutoControls
          panelLabel={panelLabel}
          panel={panel}
          onUpdateAuto={onUpdateAuto}
        />
      )}
    </div>
  );
};
