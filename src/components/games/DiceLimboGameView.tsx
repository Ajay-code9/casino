import React, { useState } from 'react';
import { ArrowLeftRight, Rocket } from 'lucide-react';
import {
  calculateDiceMetrics,
  evaluateDiceRoll,
  evaluateLimboRound,
  generateLimboResult,
} from '../../engine/miniGamesEngine';
import { soundFx } from '../../utils/soundFx';

interface DiceLimboGameViewProps {
  mode: 'dice' | 'limbo';
  balance: number;
  onAdjustBalance: (delta: number) => void;
}

export const DiceLimboGameView: React.FC<DiceLimboGameViewProps> = ({
  mode,
  balance,
  onAdjustBalance,
}) => {
  // Dice State
  const [stake, setStake] = useState(100);
  const [target, setTarget] = useState(50);
  const [direction, setDirection] = useState<'over' | 'under'>('over');
  const [lastRoll, setLastRoll] = useState<{ roll: number; won: boolean; payout: number } | null>(null);
  const [diceHistory, setDiceHistory] = useState<{ val: number; won: boolean }[]>([]);

  // Limbo State
  const [limboTarget, setLimboTarget] = useState(2.25);
  const [lastLimbo, setLastLimbo] = useState<{ result: number; won: boolean; payout: number } | null>(
    null
  );
  const [limboHistory, setLimboHistory] = useState<{ val: number; won: boolean }[]>([]);

  const { winChance, multiplier } = calculateDiceMetrics(target, direction);

  const handleRollDice = () => {
    if (balance < stake) return;
    soundFx.tap();
    onAdjustBalance(-stake);
    const roll = Number((Math.random() * 100).toFixed(2));
    const res = evaluateDiceRoll(roll, target, direction, stake);
    if (res.won) {
      onAdjustBalance(res.payout);
      soundFx.win();
    } else {
      soundFx.lose();
    }
    setLastRoll({ roll, won: res.won, payout: res.payout });
    setDiceHistory((prev) => [{ val: roll, won: res.won }, ...prev].slice(0, 10));
  };

  const limboWinChance = Number(Math.min(98, 98 / Math.max(1.01, limboTarget)).toFixed(2));

  const handleFireLimbo = () => {
    if (balance < stake) return;
    soundFx.tap();
    onAdjustBalance(-stake);
    const result = generateLimboResult();
    const res = evaluateLimboRound(result, limboTarget, stake);
    if (res.won) {
      onAdjustBalance(res.payout);
      soundFx.win();
    } else {
      soundFx.lose();
    }
    setLastLimbo({ result, won: res.won, payout: res.payout });
    setLimboHistory((prev) => [{ val: result, won: res.won }, ...prev].slice(0, 10));
  };

  if (mode === 'limbo') {
    return (
      <div className="space-y-4">
        <div className="rounded-xl bg-[radial-gradient(circle_at_top,#311B69_0%,#141716_75%)] border border-[#5B21B6]/60 p-6 text-center space-y-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD]">
            Plasma Altitude Telemetry
          </p>
          <div
            data-testid="limbo-result-readout"
            className={`font-heading text-5xl sm:text-6xl font-black tabular-nums-strict transition-colors ${
              !lastLimbo
                ? 'text-white'
                : lastLimbo.won
                  ? 'text-[#34D399]'
                  : 'text-[#FB7185]'
            }`}
          >
            {lastLimbo ? `${lastLimbo.result.toFixed(2)}x` : '1.00x'}
          </div>
          {lastLimbo && (
            <p className={`text-xs font-bold ${lastLimbo.won ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
              {lastLimbo.won
                ? `Target ${limboTarget.toFixed(2)}x Cleared! Won +${lastLimbo.payout.toFixed(2)} credits`
                : `Stopped short of ${limboTarget.toFixed(2)}x target`}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#232926] border border-[#36423D] rounded-lg p-3.5">
          <div>
            <label className="block text-[11px] font-bold text-[#9CA3AF] uppercase mb-1">
              Stake
            </label>
            <div className="grid grid-cols-4 gap-1">
              {[50, 100, 250, 500].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    soundFx.tap();
                    setStake(amt);
                  }}
                  className={`min-h-[40px] sm:min-h-[34px] py-1.5 rounded text-xs font-mono font-bold cursor-pointer ${
                    stake === amt
                      ? 'bg-[#A78BFA] text-[#110822]'
                      : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B]'
                  }`}
                >
                  {amt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="limbo-target-input" className="block text-[11px] font-bold text-[#9CA3AF] uppercase mb-1">
              Target Multiplier (Win {limboWinChance}%)
            </label>
            <input
              id="limbo-target-input"
              type="number"
              min={1.05}
              max={500}
              step={0.1}
              value={limboTarget}
              onChange={(e) => setLimboTarget(Math.max(1.05, Number(e.target.value) || 1.5))}
              className="w-full h-11 sm:h-9 px-3 rounded bg-[#161B19] border border-[#34403B] text-white font-mono text-sm font-bold focus:outline-none focus:border-[#A78BFA]"
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              disabled={balance < stake}
              onClick={handleFireLimbo}
              data-testid="limbo-fire-btn"
              className="w-full h-11 sm:h-9 rounded-md bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:brightness-110 disabled:opacity-45 text-white font-heading text-sm font-black flex items-center justify-center gap-1.5 cursor-pointer shadow"
            >
              <Rocket className="w-4 h-4" aria-hidden="true" />
              <span>Launch ({stake})</span>
            </button>
          </div>
        </div>

        {limboHistory.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {limboHistory.map((h, i) => (
              <span
                key={i}
                className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                  h.won ? 'bg-[#064E3B] text-[#6EE7B7]' : 'bg-[#3F1219] text-[#FDA4AF]'
                }`}
              >
                {h.val.toFixed(2)}x
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Slider Readout & Probability Bar */}
      <div className="rounded-xl bg-[#151917] border border-[#323E38] p-3.5 sm:p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold text-[#9CA3AF] uppercase block">Last Roll</span>
            <span
              data-testid="dice-roll-value"
              className={`font-heading text-4xl font-black tabular-nums-strict ${
                !lastRoll ? 'text-white' : lastRoll.won ? 'text-[#34D399]' : 'text-[#FB7185]'
              }`}
            >
              {lastRoll ? lastRoll.roll.toFixed(2) : '50.00'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-3 text-center w-full sm:w-auto">
            <div className="min-w-0 px-2 sm:px-3 py-2 rounded bg-[#232926] border border-[#36423D]">
              <span className="text-[10px] text-[#9CA3AF] block uppercase truncate">Multiplier</span>
              <span className="font-mono text-xs sm:text-sm font-black text-[#FBBF24]">
                {multiplier.toFixed(2)}x
              </span>
            </div>
            <div className="min-w-0 px-2 sm:px-3 py-2 rounded bg-[#232926] border border-[#36423D]">
              <span className="text-[10px] text-[#9CA3AF] block uppercase truncate">Win Chance</span>
              <span className="font-mono text-xs sm:text-sm font-black text-[#34D399]">{winChance}%</span>
            </div>
            <button
              type="button"
              onClick={() => {
                soundFx.tap();
                setDirection((d) => (d === 'over' ? 'under' : 'over'));
              }}
              className="min-w-0 px-2 sm:px-3 py-2 min-h-[44px] rounded bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{direction === 'over' ? `Over ${target}` : `Under ${target}`}</span>
            </button>
          </div>
        </div>

        {/* Visual Dual-Color Range Slider */}
        <div className="relative pt-4 pb-2">
          <div className="h-4 rounded-full overflow-hidden flex border border-[#374151]">
            <div
              style={{ width: `${target}%` }}
              className={direction === 'under' ? 'bg-[#10B981]' : 'bg-[#E11D48]'}
            />
            <div
              style={{ width: `${100 - target}%` }}
              className={direction === 'over' ? 'bg-[#10B981]' : 'bg-[#E11D48]'}
            />
          </div>

          {lastRoll && (
            <div
              style={{ left: `${Math.min(98, Math.max(2, lastRoll.roll))}%` }}
              className="absolute top-0 -translate-x-1/2 px-1.5 py-0.5 rounded bg-white text-[#111827] text-[10px] font-mono font-black shadow-lg"
            >
              {lastRoll.roll.toFixed(1)}
            </div>
          )}

          <input
            type="range"
            aria-label="Dice target threshold"
            min={5}
            max={95}
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
            className="w-full mt-2 accent-[#34D399] cursor-pointer"
          />
        </div>
      </div>

      {/* Stake & Roll Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#232926] border border-[#36423D] rounded-lg p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[50, 100, 250, 500].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => {
                soundFx.tap();
                setStake(amt);
              }}
              className={`px-3 min-h-[40px] sm:min-h-[34px] py-1.5 rounded text-xs font-mono font-bold cursor-pointer ${
                stake === amt
                  ? 'bg-[#10B981] text-[#032117]'
                  : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B]'
              }`}
            >
              {amt}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={balance < stake}
          onClick={handleRollDice}
          data-testid="dice-roll-btn"
          className="w-full sm:w-auto px-6 min-h-[44px] sm:min-h-[38px] py-2 rounded-md bg-gradient-to-r from-[#10B981] to-[#059669] hover:brightness-110 disabled:opacity-45 text-[#032117] font-heading text-sm font-black cursor-pointer shadow"
        >
          Roll Dice (₹{stake})
        </button>
      </div>

      {diceHistory.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {diceHistory.map((h, i) => (
            <span
              key={i}
              className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                h.won ? 'bg-[#064E3B] text-[#6EE7B7]' : 'bg-[#3F1219] text-[#FDA4AF]'
              }`}
            >
              {h.val.toFixed(2)}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
