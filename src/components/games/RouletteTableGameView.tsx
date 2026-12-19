import React, { useEffect, useRef, useState } from 'react';
import { RotateCw, Trash2 } from 'lucide-react';
import {
  EUROPEAN_WHEEL_ORDER,
  evaluateRouletteBets,
  getRouletteColor,
  type RouletteBetKey,
} from '../../engine/miniGamesEngine';
import { soundFx } from '../../utils/soundFx';

interface RouletteTableGameViewProps {
  balance: number;
  onAdjustBalance: (delta: number) => void;
}

const FELT_ROWS = [
  [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36],
  [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35],
  [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34],
];

export const RouletteTableGameView: React.FC<RouletteTableGameViewProps> = ({
  balance,
  onAdjustBalance,
}) => {
  const [chip, setChip] = useState(100);
  const [bets, setBets] = useState<Partial<Record<RouletteBetKey, number>>>({ red: 100 });
  const [spinning, setSpinning] = useState(false);
  const [wheelDeg, setWheelDeg] = useState(0);
  const [ballDeg, setBallDeg] = useState(0);
  const [lastNumber, setLastNumber] = useState<number | null>(null);
  const [lastReturn, setLastReturn] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([17, 32, 0, 8, 23, 11]);

  const animRef = useRef<number | null>(null);
  const wheelAngleRef = useRef(0);

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const totalStake = Object.values(bets).reduce<number>((sum, v) => sum + (v ?? 0), 0);

  const toggleOrAddBet = (key: RouletteBetKey) => {
    if (spinning) return;
    soundFx.tap();
    setBets((prev) => ({
      ...prev,
      [key]: (prev[key] ?? 0) + chip,
    }));
  };

  const spinRoulette = () => {
    if (spinning || totalStake <= 0 || balance < totalStake) return;
    soundFx.tap();
    onAdjustBalance(-totalStake);
    setSpinning(true);
    setLastReturn(null);

    const pocketIdx = Math.floor(Math.random() * EUROPEAN_WHEEL_ORDER.length);
    const winningNum = EUROPEAN_WHEEL_ORDER[pocketIdx];
    const pocketAngle = 360 / EUROPEAN_WHEEL_ORDER.length;

    const wheelStart = wheelAngleRef.current;
    const wheelDelta = 360 * 3 + Math.random() * 140;
    const finalWheelAngle = wheelStart + wheelDelta;

    // Land ball cleanly at pocketIdx relative to the wheel's final orientation
    const targetPocketWorld = finalWheelAngle + pocketIdx * pocketAngle;
    const ballStart = 0;
    const ballEnd = targetPocketWorld - 360 * 6;

    const duration = 3600;
    const startTime = performance.now();
    let lastStep = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3.2);
      const curWheel = wheelStart + wheelDelta * ease;
      const curBall = ballStart + (ballEnd - ballStart) * ease;
      wheelAngleRef.current = curWheel;
      setWheelDeg(curWheel);
      setBallDeg(curBall);

      const s = Math.floor(ease * 38);
      if (s !== lastStep) {
        lastStep = s;
        if (t < 0.9) soundFx.tick();
      }

      if (t < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        setSpinning(false);
        setLastNumber(winningNum);
        setHistory((prev) => [winningNum, ...prev].slice(0, 12));
        const res = evaluateRouletteBets(bets, winningNum);
        setLastReturn(res.totalReturn);
        if (res.totalReturn > 0) {
          onAdjustBalance(res.totalReturn);
          soundFx.win();
        } else {
          soundFx.lose();
        }
      }
    };

    animRef.current = requestAnimationFrame(step);
  };

  const pocketCount = EUROPEAN_WHEEL_ORDER.length;
  const pocketAngle = 360 / pocketCount;

  const describePocket = (idx: number) => {
    const startDeg = idx * pocketAngle - pocketAngle / 2 - 90;
    const endDeg = startDeg + pocketAngle;
    const r = 140;
    const cx = 150;
    const cy = 150;
    const rad1 = (startDeg * Math.PI) / 180;
    const rad2 = (endDeg * Math.PI) / 180;
    return `M ${cx} ${cy} L ${(cx + r * Math.cos(rad1)).toFixed(2)} ${(cy + r * Math.sin(rad1)).toFixed(2)} A ${r} ${r} 0 0 1 ${(cx + r * Math.cos(rad2)).toFixed(2)} ${(cy + r * Math.sin(rad2)).toFixed(2)} Z`;
  };

  // Compute ball SVG coordinate
  const ballRad = ((ballDeg - 90) * Math.PI) / 180;
  const ballRadius = spinning ? 118 : 108;
  const ballX = 150 + ballRadius * Math.cos(ballRad);
  const ballY = 150 + ballRadius * Math.sin(ballRad);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-4 items-center">
        {/* European Roulette Wheel */}
        <div className="rounded-xl bg-[radial-gradient(circle_at_center,#063826_0%,#0B120F_80%)] border border-[#2C4A3B] p-3 flex flex-col items-center">
          <div className="relative w-full max-w-[220px] sm:max-w-[240px] aspect-square">
            <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-2xl">
              <circle cx="150" cy="150" r="146" fill="#451A03" stroke="#D97706" strokeWidth="5" />
              <g style={{ transform: `rotate(${wheelDeg}deg)`, transformOrigin: '150px 150px' }}>
                {EUROPEAN_WHEEL_ORDER.map((num, idx) => {
                  const col = getRouletteColor(num);
                  const fill =
                    col === 'green' ? '#059669' : col === 'red' ? '#DC2626' : '#111827';
                  const midRad = ((idx * pocketAngle - 90) * Math.PI) / 180;
                  const tx = 150 + 123 * Math.cos(midRad);
                  const ty = 150 + 123 * Math.sin(midRad);
                  return (
                    <g key={num}>
                      <path d={describePocket(idx)} fill={fill} stroke="#D97706" strokeWidth="0.6" />
                      <text
                        x={tx}
                        y={ty}
                        fill="#FFFFFF"
                        fontSize="7"
                        fontWeight="800"
                        textAnchor="middle"
                        dominantBaseline="central"
                        transform={`rotate(${idx * pocketAngle} ${tx} ${ty})`}
                      >
                        {num}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Inner Turret */}
              <circle cx="150" cy="150" r="88" fill="#1F2937" stroke="#F59E0B" strokeWidth="2.5" />
              <circle cx="150" cy="150" r="34" fill="#78350F" stroke="#FDE047" strokeWidth="2" />
              <line x1="116" y1="150" x2="184" y2="150" stroke="#FDE047" strokeWidth="3" />
              <line x1="150" y1="116" x2="150" y2="184" stroke="#FDE047" strokeWidth="3" />

              {/* Orbiting Ivory Ball */}
              <circle cx={ballX} cy={ballY} r="6.5" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1" />
            </svg>
          </div>

          <div className="mt-2 flex flex-wrap justify-center gap-1">
            {history.map((n, idx) => {
              const c = getRouletteColor(n);
              return (
                <span
                  key={`${n}-${idx}`}
                  className={`w-6 h-6 rounded text-[11px] font-mono font-black flex items-center justify-center ${
                    c === 'green'
                      ? 'bg-[#059669] text-white'
                      : c === 'red'
                        ? 'bg-[#DC2626] text-white'
                        : 'bg-[#111827] text-white border border-[#374151]'
                  }`}
                >
                  {n}
                </span>
              );
            })}
          </div>
        </div>

        {/* Interactive Casino Felt Table */}
        <div className="space-y-3">
          {/* Chip & Spin Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#232926] border border-[#36423D] rounded-lg p-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {[25, 100, 250, 500].map((val) => (
                <button
                  key={val}
                  type="button"
                  disabled={spinning}
                  onClick={() => {
                    soundFx.tap();
                    setChip(val);
                  }}
                  className={`px-3 min-h-[38px] sm:min-h-[32px] rounded-md text-xs font-mono font-black cursor-pointer ${
                    chip === val
                      ? 'bg-[#F59E0B] text-[#140D02] ring-2 ring-[#FDE68A]'
                      : 'bg-[#161B19] text-[#CBD5E1] border border-[#36423D]'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
              <button
                type="button"
                disabled={spinning || totalStake === 0}
                onClick={() => setBets({})}
                className="inline-flex items-center gap-1 min-h-[38px] px-2 text-xs font-bold text-[#94A3B8] hover:text-white cursor-pointer disabled:opacity-40"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Clear
              </button>
              <button
                type="button"
                disabled={spinning || totalStake <= 0 || balance < totalStake}
                onClick={spinRoulette}
                data-testid="roulette-spin-btn"
                className="px-4 min-h-[42px] sm:min-h-[34px] py-1.5 rounded-md bg-gradient-to-r from-[#10B981] to-[#059669] hover:brightness-110 disabled:opacity-45 text-[#032117] font-heading text-xs font-black flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCw className={`w-3.5 h-3.5 ${spinning ? 'animate-spin' : ''}`} aria-hidden="true" />
                <span>{spinning ? 'Spinning...' : `Spin (₹${totalStake})`}</span>
              </button>
            </div>
          </div>

          {/* 0 + 3x12 Felt Grid */}
          <div className="rounded-lg bg-[#0B3B27] border-2 border-[#D97706]/55 p-2.5 space-y-2.5">
            <p className="sm:hidden text-[10px] font-medium text-[#A7F3D0]">
              Swipe number grid sideways to pick individual numbers ↔
            </p>
            <div className="overflow-x-auto wazir-scroll pb-1">
              <div className="min-w-[460px] flex gap-1.5">
              <button
                type="button"
                disabled={spinning}
                onClick={() => toggleOrAddBet('straight:0')}
                className={`w-10 rounded bg-[#059669] hover:brightness-110 border text-white font-mono text-sm font-black flex flex-col items-center justify-center cursor-pointer ${
                  lastNumber === 0 ? 'ring-2 ring-[#FDE047]' : 'border-white/25'
                }`}
              >
                <span>0</span>
                {(bets['straight:0'] ?? 0) > 0 && (
                  <span className="text-[9px] bg-black/60 px-1 rounded text-[#FDE047]">
                    {bets['straight:0']}
                  </span>
                )}
              </button>

              <div className="flex-1 grid grid-rows-3 gap-1">
                {FELT_ROWS.map((row, rIdx) => (
                  <div key={rIdx} className="grid grid-cols-12 gap-1">
                    {row.map((num) => {
                      const col = getRouletteColor(num);
                      const key = `straight:${num}` as RouletteBetKey;
                      const amt = bets[key] ?? 0;
                      return (
                        <button
                          key={num}
                          type="button"
                          disabled={spinning}
                          onClick={() => toggleOrAddBet(key)}
                          className={`h-10 sm:h-9 rounded text-[11px] font-mono font-black border flex flex-col items-center justify-center leading-none cursor-pointer ${
                            col === 'red' ? 'bg-[#B91C1C]' : 'bg-[#111827]'
                          } ${
                            lastNumber === num
                              ? 'ring-2 ring-[#FDE047] scale-105 z-10'
                              : amt > 0
                                ? 'border-[#FDE047]'
                                : 'border-white/20 hover:border-white/60'
                          }`}
                        >
                          <span>{num}</span>
                          {amt > 0 && (
                            <span className="text-[8px] text-[#FDE047] mt-0.5">{amt}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              </div>
            </div>

            {/* Outside Bets — responsive grids that fit mobile natively */}
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { key: 'dozen1', label: '1st 12 (3x)' },
                  { key: 'dozen2', label: '2nd 12 (3x)' },
                  { key: 'dozen3', label: '3rd 12 (3x)' },
                ] as const
              ).map((d) => (
                <button
                  key={d.key}
                  type="button"
                  disabled={spinning}
                  onClick={() => toggleOrAddBet(d.key)}
                  className={`min-h-[42px] sm:min-h-[34px] py-1.5 px-1 rounded border text-[11px] sm:text-xs font-bold flex flex-wrap items-center justify-center gap-1 cursor-pointer ${
                    (bets[d.key] ?? 0) > 0
                      ? 'bg-[#065F46] border-[#FDE047] text-white'
                      : 'bg-[#092C1D] border-white/20 text-[#D1FAE5] hover:border-white/50'
                  }`}
                >
                  <span>{d.label}</span>
                  {(bets[d.key] ?? 0) > 0 && (
                    <span className="px-1.5 rounded bg-black/50 text-[10px] font-mono text-[#FDE047]">
                      {bets[d.key]}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {(
                [
                  { key: 'low', label: '1–18', cls: 'bg-[#092C1D]' },
                  { key: 'even', label: 'EVEN', cls: 'bg-[#092C1D]' },
                  { key: 'red', label: 'RED', cls: 'bg-[#B91C1C]' },
                  { key: 'black', label: 'BLACK', cls: 'bg-[#111827]' },
                  { key: 'odd', label: 'ODD', cls: 'bg-[#092C1D]' },
                  { key: 'high', label: '19–36', cls: 'bg-[#092C1D]' },
                ] as const
              ).map((o) => (
                <button
                  key={o.key}
                  type="button"
                  disabled={spinning}
                  onClick={() => toggleOrAddBet(o.key)}
                  className={`min-h-[44px] sm:min-h-[38px] py-2 rounded border text-xs font-black flex flex-col items-center justify-center cursor-pointer ${o.cls} ${
                    (bets[o.key] ?? 0) > 0 ? 'border-[#FDE047] ring-1 ring-[#FDE047]' : 'border-white/20'
                  }`}
                >
                  <span>{o.label}</span>
                  {(bets[o.key] ?? 0) > 0 && (
                    <span className="text-[9px] font-mono text-[#FDE047]">{bets[o.key]}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {lastNumber !== null && lastReturn !== null && (
            <div
              className={`rounded-md px-3 py-2 text-xs font-bold border ${
                lastReturn > 0
                  ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
                  : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
              }`}
            >
              Ball landed on <strong className="text-white">{lastNumber}</strong> ({getRouletteColor(lastNumber).toUpperCase()}).{' '}
              {lastReturn > 0 ? `Returned +${lastReturn.toFixed(2)} virtual credits!` : 'Place chips to spin again.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
