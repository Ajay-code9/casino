import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMultiplierAnimation } from '../hooks/useMultiplierAnimation';
import type { GamePhase, RoundSummary } from '../engine/gameState';
import { formatMultiplier } from '../engine/demoRoundGenerator';

interface GameStatusProps {
  gameStatus: GamePhase;
  currentMultiplier: number;
  countdown: number;
  countdownDuration: number;
  lastRoundSummary: RoundSummary | null;
}

const PropellerSpinner: React.FC = () => (
  <svg
    viewBox="0 0 64 64"
    className="w-12 h-12 sm:w-14 sm:h-14 animate-spin"
    style={{ animationDuration: '2.4s' }}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="28" fill="none" stroke="#E91E48" strokeWidth="2.5" strokeDasharray="16 8" opacity="0.5" />
    <path
      d="M32 8 C37 16, 37 24, 32 32 C27 24, 27 16, 32 8 Z"
      fill="#E91E48"
    />
    <path
      d="M32 56 C27 48, 27 40, 32 32 C37 40, 37 48, 32 56 Z"
      fill="#E91E48"
    />
    <path
      d="M8 32 C16 27, 24 27, 32 32 C24 37, 16 37, 8 32 Z"
      fill="#FF466C"
    />
    <path
      d="M56 32 C48 37, 40 37, 32 32 C40 27, 48 27, 56 32 Z"
      fill="#FF466C"
    />
    <circle cx="32" cy="32" r="5" fill="#FFFFFF" />
    <circle cx="32" cy="32" r="2.2" fill="#E91E48" />
  </svg>
);

export const GameStatus: React.FC<GameStatusProps> = ({
  gameStatus,
  currentMultiplier,
  countdown,
  countdownDuration,
  lastRoundSummary,
}) => {
  const liveMultiplierRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const countdownNumberRef = useRef<HTMLSpanElement | null>(null);

  // Direct 60fps DOM mutation for buttery-smooth multiplier and countdown bar without React re-renders
  useMultiplierAnimation((frame) => {
    if (frame.gameStatus === 'FLYING' && liveMultiplierRef.current) {
      liveMultiplierRef.current.textContent = `${frame.rawMultiplier.toFixed(2)}x`;
    }

    if (frame.gameStatus === 'COUNTDOWN') {
      const ratio = Math.max(0, Math.min(1, frame.countdownRemaining / frame.countdownDuration));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (countdownNumberRef.current) {
        countdownNumberRef.current.textContent = `${Math.ceil(frame.countdownRemaining)}s`;
      }
    }
  });

  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center select-none z-10">
      <AnimatePresence mode="wait">
        {gameStatus === 'WAITING' && (
          <motion.div
            key="waiting"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="flex flex-col items-center gap-3"
          >
            <PropellerSpinner />
            <p className="font-heading text-sm sm:text-base font-bold tracking-wider uppercase text-white">
              WAITING FOR NEXT ROUND
            </p>
            <div className="w-44 sm:w-52 h-1.5 rounded bg-[#242527] overflow-hidden border border-[#303134]">
              <div className="h-full w-2/5 bg-[#E91E48]" />
            </div>
          </motion.div>
        )}

        {gameStatus === 'COUNTDOWN' && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="flex flex-col items-center gap-2.5"
          >
            <PropellerSpinner />
            <div className="flex items-center gap-2">
              <span className="font-heading text-sm sm:text-base font-bold tracking-wider uppercase text-white">
                WAITING FOR NEXT ROUND
              </span>
              <span
                ref={countdownNumberRef}
                data-testid="countdown-value"
                className="font-mono tabular-nums text-sm sm:text-base font-bold text-[#E91E48]"
              >
                {Math.ceil(countdown)}s
              </span>
            </div>
            <div className="w-48 sm:w-56 h-1.5 rounded-full bg-[#26272B] overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-[#E91E48] origin-left"
                style={{
                  transform: `scaleX(${Math.max(0, Math.min(1, countdown / countdownDuration))})`,
                }}
              />
            </div>
            <p className="text-[11px] text-[#929292] tracking-wide">
              Place your demo virtual bets before takeoff
            </p>
          </motion.div>
        )}

        {gameStatus === 'FLYING' && (
          <motion.div
            key="flying"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col items-center"
          >
            <div
              ref={liveMultiplierRef}
              data-testid="live-multiplier"
              className="font-heading tabular-nums text-[52px] sm:text-[68px] lg:text-[82px] leading-none font-extrabold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
            >
              {formatMultiplier(currentMultiplier)}
            </div>
          </motion.div>
        )}

        {gameStatus === 'CRASHED' && (
          <motion.div
            key="crashed"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="flex flex-col items-center gap-1.5"
          >
            <span className="font-heading text-lg sm:text-2xl font-extrabold tracking-widest uppercase text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              FLEW AWAY!
            </span>
            <div
              data-testid="crash-multiplier"
              className="font-heading tabular-nums text-[52px] sm:text-[68px] lg:text-[82px] leading-none font-extrabold tracking-tight text-[#E91E48] drop-shadow-[0_4px_24px_rgba(233,30,72,0.45)]"
            >
              {formatMultiplier(currentMultiplier)}
            </div>
            <span className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#FF7A94]">
              CRASHED
            </span>
          </motion.div>
        )}

        {gameStatus === 'ROUND_RESULT' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-[#929292]">
              ROUND #{lastRoundSummary?.roundId ?? 1} RESULT
            </span>
            <div className="font-heading tabular-nums text-4xl sm:text-5xl font-extrabold text-[#E91E48]">
              {formatMultiplier(lastRoundSummary?.crashMultiplier ?? currentMultiplier)}
            </div>
            <p className="text-xs text-[#C7C7C7]">
              Preparing next simulated round...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
