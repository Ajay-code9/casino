import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownCircle } from 'lucide-react';
import {
  PLINKO_MULTIPLIERS,
  generatePlinkoPath,
  type PlinkoRisk,
  type PlinkoRows,
} from '../../engine/miniGamesEngine';
import { soundFx } from '../../utils/soundFx';

interface PlinkoGameViewProps {
  balance: number;
  onAdjustBalance: (delta: number) => void;
}

interface ActiveBall {
  id: number;
  directions: (-1 | 1)[];
  slotIndex: number;
  stake: number;
  rows: PlinkoRows;
  risk: PlinkoRisk;
  progress: number; // 0 .. rows
}

export const PlinkoGameView: React.FC<PlinkoGameViewProps> = ({ balance, onAdjustBalance }) => {
  const [rows, setRows] = useState<PlinkoRows>(12);
  const [risk, setRisk] = useState<PlinkoRisk>('medium');
  const [stake, setStake] = useState(100);
  const [lastHitSlot, setLastHitSlot] = useState<number | null>(null);
  const [recentWins, setRecentWins] = useState<{ mult: number; payout: number }[]>([]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ballsRef = useRef<ActiveBall[]>([]);
  const ballIdRef = useRef(1);
  const balanceRef = useRef(balance);
  balanceRef.current = balance;
  const adjustRef = useRef(onAdjustBalance);
  adjustRef.current = onAdjustBalance;

  const multipliers = PLINKO_MULTIPLIERS[rows][risk];

  const dropBall = () => {
    if (balanceRef.current < stake) return;
    soundFx.tap();
    adjustRef.current(-stake);
    const { directions, slotIndex } = generatePlinkoPath(rows);
    ballsRef.current.push({
      id: ballIdRef.current++,
      directions,
      slotIndex,
      stake,
      rows,
      risk,
      progress: 0,
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const getPegPos = (row: number, col: number, totalRows: number, w: number, h: number) => {
      const topPad = 32;
      const bottomPad = 48;
      const rowSpacing = (h - topPad - bottomPad) / totalRows;
      const maxCols = totalRows + 2;
      const colSpacing = Math.min(34, (w - 40) / maxCols);
      const pinsInRow = row + 3;
      const startX = w / 2 - ((pinsInRow - 1) * colSpacing) / 2;
      return {
        x: startX + col * colSpacing,
        y: topPad + row * rowSpacing,
        colSpacing,
        rowSpacing,
      };
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Background subtle radial glow
      const grad = ctx.createRadialGradient(w / 2, h * 0.4, 20, w / 2, h * 0.5, w * 0.65);
      grad.addColorStop(0, '#172554');
      grad.addColorStop(1, '#090D16');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Draw Peg Pyramid for currently selected rows
      for (let r = 0; r < rows; r++) {
        const pinsInRow = r + 3;
        for (let c = 0; c < pinsInRow; c++) {
          const pos = getPegPos(r, c, rows, w, h);
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, rows === 16 ? 3.2 : 4.2, 0, Math.PI * 2);
          ctx.fillStyle = '#E2E8F0';
          ctx.shadowColor = '#38BDF8';
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Advance & draw active balls
      const remainingBalls: ActiveBall[] = [];
      for (const ball of ballsRef.current) {
        ball.progress += dt * (ball.rows === 16 ? 8.2 : 6.4);
        if (ball.progress >= ball.rows) {
          const table = PLINKO_MULTIPLIERS[ball.rows][ball.risk];
          const mult = table[ball.slotIndex] ?? 1;
          const payout = Number((ball.stake * mult).toFixed(2));
          adjustRef.current(payout);
          setLastHitSlot(ball.slotIndex);
          setRecentWins((prev) => [{ mult, payout }, ...prev].slice(0, 6));
          if (mult >= 2) soundFx.win();
          else soundFx.gem();
          continue;
        }

        const stepIdx = Math.floor(ball.progress);
        const frac = ball.progress - stepIdx;

        // Compute horizontal step displacement smoothly across pegs
        const topPad = 32;
        const bottomPad = 48;
        const rowSpacing = (h - topPad - bottomPad) / ball.rows;
        const colSpacing = Math.min(34, (w - 40) / (ball.rows + 2));

        let xBefore = w / 2;
        for (let k = 0; k < stepIdx; k++) {
          xBefore += ball.directions[k] * (colSpacing / 2);
        }
        const dir = ball.directions[stepIdx] ?? 1;
        const xAfter = xBefore + dir * (colSpacing / 2);

        const bx = xBefore + (xAfter - xBefore) * frac;
        const bounceArc = Math.sin(frac * Math.PI) * 5;
        const by = topPad + (stepIdx + frac) * rowSpacing - bounceArc;

        ctx.beginPath();
        ctx.arc(bx, by, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#38BDF8';
        ctx.shadowColor = '#7DD3FC';
        ctx.shadowBlur = 14;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(bx - 2, by - 2, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        remainingBalls.push(ball);
      }
      ballsRef.current = remainingBalls;

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [rows]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-4 items-start">
      {/* Controls */}
      <div className="rounded-lg bg-[#232926] border border-[#36423D] p-3.5 space-y-3.5">
        <div>
          <label className="block text-[11px] font-bold text-[#9CA3AF] uppercase mb-1.5">
            Stake per Ball
          </label>
          <div className="grid grid-cols-4 gap-1.5">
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
                    ? 'bg-[#38BDF8] text-[#041726]'
                    : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B]'
                }`}
              >
                {amt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-[#9CA3AF] uppercase mb-1.5">
            Risk Profile
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {(['low', 'medium', 'high'] as PlinkoRisk[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  soundFx.tap();
                  setRisk(r);
                }}
                className={`min-h-[40px] sm:min-h-[34px] py-1.5 rounded text-xs font-bold capitalize cursor-pointer ${
                  risk === r
                    ? 'bg-[#10B981] text-[#032117]'
                    : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-[#9CA3AF] uppercase mb-1.5">
            Pyramid Rows
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {([8, 12, 16] as PlinkoRows[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  soundFx.tap();
                  setRows(r);
                  setLastHitSlot(null);
                }}
                className={`min-h-[40px] sm:min-h-[34px] py-1.5 rounded text-xs font-mono font-bold cursor-pointer ${
                  rows === r
                    ? 'bg-[#F59E0B] text-[#140D02]'
                    : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={balance < stake}
          onClick={dropBall}
          data-testid="plinko-drop-btn"
          className="w-full min-h-[44px] py-2.5 rounded-md bg-gradient-to-r from-[#38BDF8] to-[#2563EB] hover:brightness-110 disabled:opacity-45 text-white font-heading text-sm font-black flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_6px_20px_rgba(56,189,248,0.3)]"
        >
          <ArrowDownCircle className="w-4 h-4" aria-hidden="true" />
          <span>Drop Ball (₹{stake})</span>
        </button>

        {recentWins.length > 0 && (
          <div className="space-y-1 pt-1 border-t border-[#36423D]">
            <p className="text-[10px] font-bold text-[#9CA3AF] uppercase">Recent Drops</p>
            <div className="flex flex-wrap gap-1">
              {recentWins.map((w, i) => (
                <span
                  key={i}
                  className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
                    w.mult >= 2
                      ? 'bg-[#064E3B] text-[#6EE7B7] border border-[#34D399]/50'
                      : 'bg-[#161B19] text-[#CBD5E1] border border-[#334155]'
                  }`}
                >
                  {w.mult}x
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Peg Pyramid Canvas + Multiplier Buckets */}
      <div className="rounded-lg bg-[#090D16] border border-[#23324D] p-3 flex flex-col items-center">
        <canvas
          ref={canvasRef}
          width={580}
          height={330}
          className="w-full max-w-[580px] h-auto rounded-md"
        />
        <div
          className="w-full max-w-[560px] grid gap-0.5 sm:gap-1 mt-1"
          style={{ gridTemplateColumns: `repeat(${multipliers.length}, minmax(0, 1fr))` }}
        >
          {multipliers.map((mult, idx) => {
            const isEdge = mult >= 10;
            const isMid = mult >= 2 && mult < 10;
            const isHit = lastHitSlot === idx;
            return (
              <div
                key={idx}
                className={`py-1.5 px-0.5 rounded text-center font-mono text-[8.5px] sm:text-[11px] font-black leading-tight transition-transform ${
                  isHit ? 'scale-110 ring-2 ring-white' : ''
                } ${
                  isEdge
                    ? 'bg-[#DC2626] text-white'
                    : isMid
                      ? 'bg-[#EA580C] text-white'
                      : 'bg-[#F59E0B] text-[#1A1002]'
                }`}
              >
                {mult}x
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
