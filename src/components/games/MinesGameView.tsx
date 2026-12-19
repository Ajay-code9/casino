import React, { useState } from 'react';
import { RotateCcw, Shuffle, Bomb } from 'lucide-react';
import { computeMinesMultiplier, generateMinesSet } from '../../engine/miniGamesEngine';
import { soundFx } from '../../utils/soundFx';

interface MinesGameViewProps {
  balance: number;
  onAdjustBalance: (delta: number) => void;
}

export const MinesGameView: React.FC<MinesGameViewProps> = ({ balance, onAdjustBalance }) => {
  const [stake, setStake] = useState(100);
  const [minesCount, setMinesCount] = useState(4);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'boom' | 'cashed'>('idle');
  const [minesSet, setMinesSet] = useState<Set<number>>(() => generateMinesSet(4));
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [hitMineIdx, setHitMineIdx] = useState<number | null>(null);
  const [lastWin, setLastWin] = useState(0);

  const safeCount = Array.from(revealed).filter((idx) => !minesSet.has(idx)).length;
  const currentMultiplier = computeMinesMultiplier(minesCount, safeCount);
  const nextMultiplier = computeMinesMultiplier(minesCount, safeCount + 1);
  const cashoutValue = Number((stake * currentMultiplier).toFixed(2));

  const startRound = () => {
    if (balance < stake) return;
    soundFx.tap();
    onAdjustBalance(-stake);
    setMinesSet(generateMinesSet(minesCount));
    setRevealed(new Set());
    setHitMineIdx(null);
    setLastWin(0);
    setPhase('playing');
  };

  const tapTile = (idx: number) => {
    if (phase !== 'playing' || revealed.has(idx)) return;
    const next = new Set(revealed);
    next.add(idx);
    setRevealed(next);

    if (minesSet.has(idx)) {
      soundFx.lose();
      setHitMineIdx(idx);
      setPhase('boom');
      return;
    }

    soundFx.gem();
    const newSafe = Array.from(next).filter((i) => !minesSet.has(i)).length;
    if (newSafe >= 25 - minesCount) {
      const fullMult = computeMinesMultiplier(minesCount, newSafe);
      const payout = Number((stake * fullMult).toFixed(2));
      onAdjustBalance(payout);
      setLastWin(payout);
      setPhase('cashed');
      soundFx.win();
    }
  };

  const handleCashout = () => {
    if (phase !== 'playing' || safeCount === 0) return;
    onAdjustBalance(cashoutValue);
    setLastWin(cashoutValue);
    setPhase('cashed');
    soundFx.win();
  };

  const handlePickRandom = () => {
    if (phase !== 'playing') return;
    const candidates = Array.from({ length: 25 }, (_, i) => i).filter((i) => !revealed.has(i));
    if (candidates.length === 0) return;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    tapTile(pick);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 items-start">
      {/* Left Control Column */}
      <div className="rounded-lg bg-[#232926] border border-[#36423D] p-2.5 sm:p-3.5 space-y-2.5 sm:space-y-3.5">
        <div>
          <label className="block text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider mb-1.5">
            Virtual Stake
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[50, 100, 250, 500].map((amt) => (
              <button
                key={amt}
                type="button"
                disabled={phase === 'playing'}
                onClick={() => {
                  soundFx.tap();
                  setStake(amt);
                }}
                className={`min-h-[40px] sm:min-h-[34px] py-1.5 rounded text-xs font-mono font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                  stake === amt
                    ? 'bg-[#10B981] text-[#032117]'
                    : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B] hover:border-[#34D399]'
                }`}
              >
                {amt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider mb-1.5">
            Mines Count ({minesCount})
          </label>
          <div className="grid grid-cols-5 gap-1.5">
            {[1, 3, 5, 8, 12].map((count) => (
              <button
                key={count}
                type="button"
                disabled={phase === 'playing'}
                onClick={() => {
                  soundFx.tap();
                  setMinesCount(count);
                }}
                className={`min-h-[40px] sm:min-h-[34px] py-1.5 rounded text-xs font-mono font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                  minesCount === count
                    ? 'bg-[#E11D48] text-white'
                    : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B] hover:border-[#F43F5E]'
                }`}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-md bg-[#161B19] border border-[#2F3B35] p-2.5 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[#94A3B8]">Current Mult</span>
            <span className="font-mono font-extrabold text-[#34D399]">
              {currentMultiplier.toFixed(2)}x
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#94A3B8]">Next Gem</span>
            <span className="font-mono font-bold text-[#FBBF24]">
              {nextMultiplier > 0 ? `${nextMultiplier.toFixed(2)}x` : 'MAX'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#94A3B8]">Gems Found</span>
            <span className="font-mono font-bold text-white">
              {safeCount} / {25 - minesCount}
            </span>
          </div>
        </div>

        {phase === 'playing' ? (
          <div className="space-y-2">
            <button
              type="button"
              disabled={safeCount === 0}
              onClick={handleCashout}
              data-testid="mines-cashout-btn"
              className="w-full min-h-[44px] py-2.5 rounded-md bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#FBBF24] hover:to-[#F59E0B] disabled:opacity-45 text-[#140D02] font-heading text-sm font-black shadow-lg cursor-pointer transition-all"
            >
              {safeCount > 0 ? `Cash Out ₹${cashoutValue.toFixed(2)}` : 'Pick a Tile'}
            </button>
            <button
              type="button"
              onClick={handlePickRandom}
              className="w-full min-h-[40px] py-2 rounded-md bg-[#2A332F] hover:bg-[#35423C] border border-[#45544D] text-xs font-bold text-[#D1FAE5] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
              Pick Random Tile
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={balance < stake}
            onClick={startRound}
            data-testid="mines-start-btn"
            className="w-full min-h-[44px] py-2.5 rounded-md bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#34D399] hover:to-[#10B981] disabled:opacity-45 text-[#032117] font-heading text-sm font-black shadow-[0_6px_18px_rgba(16,185,129,0.3)] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{phase === 'idle' ? `Start Round (${stake})` : `Play Again (${stake})`}</span>
          </button>
        )}
      </div>

      {/* Right 5x5 Vault Matrix */}
      <div className="rounded-lg bg-[#141816] border border-[#2D3833] p-2.5 sm:p-4 flex flex-col items-center justify-center">
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5 w-full max-w-[360px]">
          {Array.from({ length: 25 }).map((_, idx) => {
            const isOpen = revealed.has(idx);
            const isMine = minesSet.has(idx);
            const revealEnd = phase === 'boom' || phase === 'cashed';
            const showMine = isMine && (isOpen || revealEnd);
            const showGem = !isMine && (isOpen || revealEnd);
            const dimmed = revealEnd && !isOpen;

            return (
              <button
                key={idx}
                type="button"
                disabled={phase !== 'playing' || isOpen}
                onClick={() => tapTile(idx)}
                aria-label={`Vault tile ${idx + 1}`}
                className={`aspect-square rounded-lg border-2 flex items-center justify-center transition-all duration-150 cursor-pointer disabled:cursor-default ${
                  showMine
                    ? idx === hitMineIdx
                      ? 'bg-[#7F1D1D] border-[#FB7185] shadow-[0_0_18px_rgba(244,63,94,0.65)] scale-[1.03]'
                      : 'bg-[#450A0A]/80 border-[#E11D48]/60 opacity-75'
                    : showGem
                      ? dimmed
                        ? 'bg-[#0C291E]/75 border-[#10B981]/35 opacity-60'
                        : 'bg-gradient-to-br from-[#065F46] to-[#04402F] border-[#34D399] shadow-[0_0_14px_rgba(52,211,153,0.4)]'
                      : phase === 'playing'
                        ? 'bg-[#262E2A] hover:bg-[#313D37] hover:border-[#34D399]/70 border-[#3A4741] shadow-inner active:scale-95'
                        : 'bg-[#212724] border-[#303935]'
                }`}
              >
                {showMine ? (
                  <Bomb className="w-6 h-6 text-[#FDA4AF]" aria-hidden="true" />
                ) : showGem ? (
                  <svg viewBox="0 0 28 28" className="w-7 h-7 drop-shadow" aria-hidden="true">
                    <polygon points="14,3 24,10 14,25 4,10" fill="#34D399" />
                    <polygon points="14,3 24,10 14,13 4,10" fill="#A7F3D0" />
                    <polygon points="14,13 24,10 14,25" fill="#059669" />
                  </svg>
                ) : (
                  <span className="w-2 h-2 rounded-full bg-[#3E4C46]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Status Banner */}
        <div className="mt-4 min-h-[32px] flex items-center justify-center">
          {phase === 'idle' && (
            <p className="text-xs text-[#94A3B8]">
              Select mines &amp; stake on the left, then click <strong className="text-[#34D399]">Start Round</strong>.
            </p>
          )}
          {phase === 'playing' && (
            <p className="text-xs font-semibold text-[#A7F3D0]">
              Tap glowing vault tiles to uncover diamonds — avoid {minesCount} hidden bombs!
            </p>
          )}
          {phase === 'boom' && (
            <p className="text-xs font-bold text-[#FDA4AF]">
              Boom! Hidden mine triggered on tile #{(hitMineIdx ?? 0) + 1}. Try another vault!
            </p>
          )}
          {phase === 'cashed' && (
            <p className="text-xs font-bold text-[#6EE7B7]">
              Cashed Out +{lastWin.toFixed(2)} virtual credits ({currentMultiplier.toFixed(2)}x)!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
