import React, { useEffect, useRef, useState } from 'react';
import { RotateCw, Trash2 } from 'lucide-react';
import {
  DREAM_CATCHER_SEGMENTS,
  evaluateDreamCatcherPayout,
  type DreamCatcherWedgeValue,
} from '../../engine/miniGamesEngine';
import { soundFx } from '../../utils/soundFx';

interface DreamCatcherGameViewProps {
  balance: number;
  onAdjustBalance: (delta: number) => void;
}

const BET_WEDGES: { value: '1' | '2' | '5' | '10' | '20' | '40'; color: string; border: string }[] = [
  { value: '1', color: '#F59E0B', border: '#FDE68A' },
  { value: '2', color: '#2563EB', border: '#93C5FD' },
  { value: '5', color: '#9333EA', border: '#D8B4FE' },
  { value: '10', color: '#16A34A', border: '#86EFAC' },
  { value: '20', color: '#EA580C', border: '#FDBA74' },
  { value: '40', color: '#DC2626', border: '#FCA5A5' },
];

export const DreamCatcherGameView: React.FC<DreamCatcherGameViewProps> = ({
  balance,
  onAdjustBalance,
}) => {
  const [chipSize, setChipSize] = useState(100);
  const [bets, setBets] = useState<Partial<Record<'1' | '2' | '5' | '10' | '20' | '40', number>>>({
    '1': 100,
    '2': 100,
  });
  const [bonusMult, setBonusMult] = useState(1);
  const [spinning, setSpinning] = useState(false);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [lastResult, setLastResult] = useState<{
    value: DreamCatcherWedgeValue;
    payout: number;
    isBonus: boolean;
  } | null>(null);
  const [history, setHistory] = useState<DreamCatcherWedgeValue[]>(['2', '1', '5', '1', '10']);

  const animRef = useRef<number | null>(null);
  const currentAngleRef = useRef(0);

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const totalStake = Object.values(bets).reduce((sum, v) => sum + (v ?? 0), 0);

  const placeChip = (wedge: '1' | '2' | '5' | '10' | '20' | '40') => {
    if (spinning) return;
    soundFx.tap();
    setBets((prev) => ({
      ...prev,
      [wedge]: (prev[wedge] ?? 0) + chipSize,
    }));
  };

  const clearBets = () => {
    if (spinning) return;
    soundFx.tap();
    setBets({});
  };

  const spinWheel = () => {
    if (spinning || totalStake <= 0 || balance < totalStake) return;
    soundFx.tap();
    onAdjustBalance(-totalStake);
    setSpinning(true);
    setLastResult(null);

    const segCount = DREAM_CATCHER_SEGMENTS.length; // 54
    const segAngle = 360 / segCount;
    const targetIndex = Math.floor(Math.random() * segCount);
    const landed = DREAM_CATCHER_SEGMENTS[targetIndex];

    // Pointer sits at top (-90deg / 270deg). Segment i center is at i * segAngle
    // To align segment targetIndex under top pointer (0deg local wheel top), rotate wheel by:
    const targetAlign = (360 - targetIndex * segAngle) % 360;
    const startAngle = currentAngleRef.current;
    const extraSpins = 360 * (5 + Math.floor(Math.random() * 2));
    const jitter = (Math.random() - 0.5) * (segAngle * 0.55);
    const currentMod = ((startAngle % 360) + 360) % 360;
    const deltaMod = ((targetAlign - currentMod + 360) % 360) + extraSpins + jitter;
    const finalAngle = startAngle + deltaMod;

    const durationMs = 4200;
    const startTime = performance.now();
    let lastTickSeg = Math.floor(startAngle / segAngle);

    const tickFrame = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3.3);
      const angle = startAngle + deltaMod * eased;
      currentAngleRef.current = angle;
      setRotationDeg(angle);

      const curSeg = Math.floor(angle / segAngle);
      if (curSeg !== lastTickSeg) {
        lastTickSeg = curSeg;
        if (t < 0.94) soundFx.tick();
      }

      if (t < 1) {
        animRef.current = requestAnimationFrame(tickFrame);
      } else {
        currentAngleRef.current = finalAngle;
        setRotationDeg(finalAngle);
        setSpinning(false);
        const evalRes = evaluateDreamCatcherPayout(bets, landed.value, bonusMult);
        if (evalRes.totalReturn > 0) {
          onAdjustBalance(evalRes.totalReturn);
          soundFx.win();
        } else if (evalRes.isBonus) {
          soundFx.gem();
        } else {
          soundFx.lose();
        }
        setBonusMult(evalRes.nextBonusMultiplier);
        setLastResult({
          value: landed.value,
          payout: evalRes.totalReturn,
          isBonus: evalRes.isBonus,
        });
        setHistory((prev) => [landed.value, ...prev].slice(0, 12));
      }
    };

    animRef.current = requestAnimationFrame(tickFrame);
  };

  // Build SVG wedge paths (54 wedges around center 160,160 radius 148)
  const segCount = DREAM_CATCHER_SEGMENTS.length;
  const segAngle = 360 / segCount;

  const describeWedge = (idx: number) => {
    const startDeg = idx * segAngle - segAngle / 2 - 90;
    const endDeg = startDeg + segAngle;
    const r = 148;
    const cx = 160;
    const cy = 160;
    const rad1 = (startDeg * Math.PI) / 180;
    const rad2 = (endDeg * Math.PI) / 180;
    const x1 = cx + r * Math.cos(rad1);
    const y1 = cy + r * Math.sin(rad1);
    const x2 = cx + r * Math.cos(rad2);
    const y2 = cy + r * Math.sin(rad2);
    return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-4 items-center">
      {/* Studio Wheel */}
      <div className="flex flex-col items-center justify-center rounded-lg bg-[radial-gradient(circle_at_center,#2B1F0E_0%,#141716_75%)] border border-[#4D3B1E] p-3 sm:p-4 relative">
        {bonusMult > 1 && (
          <div className="mb-2 px-3 py-1 rounded-md bg-[#2B210B] border border-[#F59E0B]/70 text-xs font-black text-[#FDE68A]">
            Bonus Multiplier Active: {bonusMult}x
          </div>
        )}

        <div className="relative w-full max-w-[260px] sm:max-w-[310px] aspect-square">
          {/* Top Pointer Flapper */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1.5 z-20 drop-shadow-[0_3px_6px_rgba(0,0,0,0.8)]">
            <svg viewBox="0 0 28 32" className="w-7 h-8" aria-hidden="true">
              <polygon points="14,31 3,3 25,3" fill="#FDE047" stroke="#78350F" strokeWidth="2.5" />
            </svg>
          </div>

          <svg
            viewBox="0 0 320 320"
            className="w-full h-full drop-shadow-[0_12px_30px_rgba(0,0,0,0.75)]"
            style={{ transform: `rotate(${rotationDeg}deg)` }}
          >
            <circle cx="160" cy="160" r="154" fill="#78350F" stroke="#FDE047" strokeWidth="4" />
            {DREAM_CATCHER_SEGMENTS.map((seg) => {
              const midDeg = seg.index * segAngle - 90;
              const rad = (midDeg * Math.PI) / 180;
              const tx = 160 + 124 * Math.cos(rad);
              const ty = 160 + 124 * Math.sin(rad);
              return (
                <g key={seg.index}>
                  <path d={describeWedge(seg.index)} fill={seg.color} stroke="#111827" strokeWidth="0.8" />
                  <text
                    x={tx}
                    y={ty}
                    fill={seg.textColor}
                    fontSize="8.5"
                    fontWeight="900"
                    textAnchor="middle"
                    dominantBaseline="central"
                    transform={`rotate(${seg.index * segAngle} ${tx} ${ty})`}
                  >
                    {seg.value}
                  </text>
                </g>
              );
            })}
            <circle cx="160" cy="160" r="36" fill="#1F2937" stroke="#FDE047" strokeWidth="4" />
            <circle cx="160" cy="160" r="16" fill="#F59E0B" />
          </svg>
        </div>

        {/* History Pills */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
          {history.map((val, i) => (
            <span
              key={`${val}-${i}`}
              className="px-2 py-0.5 rounded text-[11px] font-mono font-black bg-[#262E2A] border border-[#3E4C46] text-white"
            >
              {val}
            </span>
          ))}
        </div>
      </div>

      {/* Betting Console */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#232926] border border-[#36423D] rounded-lg p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-[#9CA3AF] uppercase mr-1">Chip:</span>
            {[50, 100, 250, 500].map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={spinning}
                onClick={() => {
                  soundFx.tap();
                  setChipSize(chip);
                }}
                className={`px-3 min-h-[38px] sm:min-h-[34px] rounded-md text-xs font-mono font-black cursor-pointer ${
                  chipSize === chip
                    ? 'bg-[#F59E0B] text-[#140D02] ring-2 ring-[#FDE68A]'
                    : 'bg-[#161B19] text-[#CBD5E1] border border-[#36423D]'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={spinning || totalStake === 0}
            onClick={clearBets}
            className="inline-flex items-center gap-1 min-h-[38px] px-2 text-xs font-bold text-[#94A3B8] hover:text-white cursor-pointer disabled:opacity-40"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            Clear ({totalStake})
          </button>
        </div>

        {/* 6 Number Wedges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
          {BET_WEDGES.map((w) => {
            const staked = bets[w.value] ?? 0;
            return (
              <button
                key={w.value}
                type="button"
                disabled={spinning}
                onClick={() => placeChip(w.value)}
                data-testid={`dc-wedge-${w.value}`}
                className="relative rounded-lg p-3 min-h-[68px] border-2 text-center transition-transform active:scale-95 cursor-pointer disabled:opacity-65 shadow-md"
                style={{
                  backgroundColor: `${w.color}28`,
                  borderColor: staked > 0 ? w.border : `${w.color}88`,
                }}
              >
                <div className="font-heading text-xl sm:text-2xl font-black text-white">{w.value}x</div>
                <div className="text-[11px] font-semibold text-[#D1D5DB] mt-0.5">
                  Pays {w.value}:1
                </div>
                {staked > 0 && (
                  <span className="mt-1.5 inline-block px-2 py-0.5 rounded bg-[#111827] border border-[#FDE047] text-[11px] font-mono font-black text-[#FDE047]">
                    ₹{staked}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={spinning || totalStake <= 0 || balance < totalStake}
          onClick={spinWheel}
          data-testid="dc-spin-btn"
          className="w-full min-h-[48px] py-3 rounded-lg bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#D97706] hover:brightness-110 disabled:opacity-45 text-[#1A1002] font-heading text-base font-black tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_24px_rgba(245,158,11,0.35)]"
        >
          <RotateCw className={`w-5 h-5 ${spinning ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{spinning ? 'Spinning Wheel...' : `Spin Wheel (₹${totalStake})`}</span>
        </button>

        {lastResult && (
          <div
            className={`rounded-md px-3 py-2 text-xs font-bold border ${
              lastResult.isBonus
                ? 'bg-[#312E81]/60 border-[#818CF8] text-[#E0E7FF]'
                : lastResult.payout > 0
                  ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
                  : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
            }`}
          >
            {lastResult.isBonus
              ? `Wheel landed on ${lastResult.value}! Next win multiplied by ${bonusMult}X — Spin Again!`
              : lastResult.payout > 0
                ? `Wheel stopped on ${lastResult.value}! Won +${lastResult.payout.toFixed(2)} virtual credits!`
                : `Wheel stopped on ${lastResult.value}. Place chips or spin again!`}
          </div>
        )}
      </div>
    </div>
  );
};
