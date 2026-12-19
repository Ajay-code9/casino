import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { PlaneAnimation } from './PlaneAnimation';
import { GameStatus } from './GameStatus';
import type { CashoutToast, GamePhase, RoundSummary } from '../engine/gameState';
import { formatCurrencyINR, formatMultiplier } from '../engine/demoRoundGenerator';

interface GameCanvasProps {
  roundId: number;
  gameStatus: GamePhase;
  currentMultiplier: number;
  countdown: number;
  countdownDuration: number;
  playerCount: number;
  lastCashoutToast: CashoutToast | null;
  lastRoundSummary: RoundSummary | null;
  onDismissToast: () => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  roundId,
  gameStatus,
  currentMultiplier,
  countdown,
  countdownDuration,
  playerCount,
  lastCashoutToast,
  lastRoundSummary,
  onDismissToast,
}) => {
  return (
    <section
      aria-label="Aviator Game Flight Canvas"
      data-testid="aviator-stage"
      data-game-status={gameStatus}
      data-round-id={roundId}
      data-multiplier={currentMultiplier.toFixed(2)}
      className="relative w-full h-[270px] sm:h-[340px] lg:h-full lg:min-h-[350px] bg-[#0D0E10] border border-[#303134] rounded-[14px] overflow-hidden"
    >
      {/* HTML5 Canvas flight trajectory, radial rays, and red airplane */}
      <PlaneAnimation />

      {/* Top subtle virtual credits label */}
      <div className="pointer-events-none absolute top-2.5 left-3 z-20 flex items-center gap-2 text-[11px] font-medium text-[#929292]">
        <span>Virtual Credits</span>
      </div>

      {/* Cashout Success Toast Banner */}
      <AnimatePresence>
        {lastCashoutToast && (
          <motion.div
            key={lastCashoutToast.id}
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            data-testid="cashout-toast"
            className="absolute top-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2 rounded-[10px] bg-[#133A14] border border-[#24B900] shadow-[0_8px_28px_rgba(36,185,0,0.28)] max-w-[92%]"
          >
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] text-[#B8F2AD] font-medium">
                You have cashed out!
              </span>
              <span className="font-mono tabular-nums text-sm font-extrabold text-white">
                {formatMultiplier(lastCashoutToast.multiplier)}
              </span>
            </div>
            <div className="h-6 w-px bg-[#24B900]/40" aria-hidden="true" />
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] text-[#9BE68E] uppercase font-semibold">
                Virtual Win
              </span>
              <span className="font-mono tabular-nums text-sm font-extrabold text-[#5CF038]">
                +{formatCurrencyINR(lastCashoutToast.payout)} INR
              </span>
            </div>
            <button
              type="button"
              onClick={onDismissToast}
              aria-label="Dismiss cashout notice"
              className="ml-1 p-1 rounded-full text-[#9BE68E] hover:text-white hover:bg-[#1D521E] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Game State & Live Multiplier Overlay */}
      <GameStatus
        gameStatus={gameStatus}
        currentMultiplier={currentMultiplier}
        countdown={countdown}
        countdownDuration={countdownDuration}
        lastRoundSummary={lastRoundSummary}
      />

      {/* Bottom-Right Live Player Count Indicator */}
      <div
        data-testid="canvas-player-count"
        className="pointer-events-none absolute bottom-6 right-3.5 z-20 flex items-center gap-2 px-2.5 py-1 rounded-[6px] bg-[#171819]/90 border border-[#303134]"
      >
        <div className="flex -space-x-1.5" aria-hidden="true">
          <span className="w-4 h-4 rounded-full bg-[#C0392B] border border-[#171819] flex items-center justify-center text-[8px] font-bold text-white">
            X
          </span>
          <span className="w-4 h-4 rounded-full bg-[#2980B9] border border-[#171819] flex items-center justify-center text-[8px] font-bold text-white">
            Y
          </span>
          <span className="w-4 h-4 rounded-full bg-[#8E44AD] border border-[#171819] flex items-center justify-center text-[8px] font-bold text-white">
            6
          </span>
        </div>
        <span className="font-mono tabular-nums text-xs font-bold text-white">
          {playerCount}
        </span>
      </div>
    </section>
  );
};
