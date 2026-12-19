import React, { useEffect, useRef, useState } from 'react';
import { Rocket } from 'lucide-react';
import type { FeaturedGame } from '../../data/games';
import { soundFx } from '../../utils/soundFx';

interface CrashArcadeGameViewProps {
  game: FeaturedGame;
  balance: number;
  onAdjustBalance: (delta: number) => void;
}

export const CrashArcadeGameView: React.FC<CrashArcadeGameViewProps> = ({
  game,
  balance,
  onAdjustBalance,
}) => {
  const [stake, setStake] = useState(100);
  const [autoCashout, setAutoCashout] = useState(2.5);
  const [autoEnabled, setAutoEnabled] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'flying' | 'crashed' | 'cashed'>('idle');
  const [mult, setMult] = useState(1.0);
  const [crashAt, setCrashAt] = useState(1.0);
  const [history, setHistory] = useState<number[]>([2.41, 1.32, 6.84, 1.85, 3.12]);
  const [winAmt, setWinAmt] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const multRef = useRef(1.0);
  const phaseRef = useRef<'idle' | 'flying' | 'crashed' | 'cashed'>('idle');
  phaseRef.current = phase;

  const adjustRef = useRef(onAdjustBalance);
  adjustRef.current = onAdjustBalance;

  const drawCanvasScene = (currentMult: number, status: 'idle' | 'flying' | 'crashed' | 'cashed') => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Space / Radar gradient backdrop tinted to the selected crash game
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#090D16');
    bg.addColorStop(1, '#111827');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle radar grid
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 32; y < h; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Starfield particles
    for (let i = 0; i < 24; i++) {
      const sx = ((i * 97 + currentMult * 18) % w);
      const sy = ((i * 53 + currentMult * 6) % h);
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(sx, sy, 2, 2);
    }

    const progress = Math.min(1, Math.log(Math.max(1, currentMult)) / Math.log(12));
    const endX = 48 + progress * (w - 120);
    const endY = h - 34 - Math.pow(progress, 0.85) * (h - 90);

    // Shaded area under curve
    ctx.beginPath();
    ctx.moveTo(32, h - 28);
    ctx.quadraticCurveTo(32 + (endX - 32) * 0.55, h - 30, endX, endY);
    ctx.lineTo(endX, h - 28);
    ctx.closePath();
    ctx.fillStyle = status === 'crashed' ? 'rgba(244,63,94,0.18)' : `${game.accentHex}33`;
    ctx.fill();

    // Glowing Flight Arc
    ctx.beginPath();
    ctx.moveTo(32, h - 28);
    ctx.quadraticCurveTo(32 + (endX - 32) * 0.55, h - 30, endX, endY);
    ctx.strokeStyle = status === 'crashed' ? '#F43F5E' : game.accentHex;
    ctx.lineWidth = 4;
    ctx.shadowColor = status === 'crashed' ? '#F43F5E' : game.accentHex;
    ctx.shadowBlur = 12;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Craft Icon at Tip (Rocket / Jet / Astronaut silhouette)
    if (status !== 'crashed') {
      ctx.save();
      ctx.translate(endX, endY);
      ctx.rotate(-0.45);
      // Thruster flame
      ctx.beginPath();
      ctx.moveTo(-14, -4);
      ctx.lineTo(-26 - (Math.sin(performance.now() * 0.04) * 5), 0);
      ctx.lineTo(-14, 4);
      ctx.closePath();
      ctx.fillStyle = '#FBBF24';
      ctx.fill();

      // Craft body
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(-12, -9);
      ctx.lineTo(-8, 0);
      ctx.lineTo(-12, 9);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.restore();
    } else {
      // Explosion burst
      ctx.beginPath();
      ctx.arc(endX, endY, 18, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(244, 63, 94, 0.45)';
      ctx.fill();
    }
  };

  useEffect(() => {
    drawCanvasScene(1.0, 'idle');
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [game.id]);

  const cashOutFlight = (atMult?: number) => {
    if (phaseRef.current !== 'flying') return;
    const locked = atMult ?? multRef.current;
    const payout = Number((stake * locked).toFixed(2));
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    adjustRef.current(payout);
    setWinAmt(payout);
    setPhase('cashed');
    setHistory((prev) => [Number(locked.toFixed(2)), ...prev].slice(0, 10));
    drawCanvasScene(locked, 'cashed');
    soundFx.win();
  };

  const launchFlight = () => {
    if (phase === 'flying' || balance < stake) return;
    soundFx.tap();
    adjustRef.current(-stake);

    // Fair crash point distribution
    const r = Math.random();
    const crashPoint =
      r < 0.08
        ? 1.04
        : Number(Math.min(45, Math.max(1.12, 0.96 / (1 - r))).toFixed(2));

    setCrashAt(crashPoint);
    setWinAmt(0);
    setMult(1.0);
    multRef.current = 1.0;
    setPhase('flying');

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      const cur = Number(Math.exp(elapsedSec * 0.24).toFixed(2));
      multRef.current = cur;
      setMult(cur);

      if (autoEnabled && cur >= autoCashout) {
        cashOutFlight(autoCashout);
        return;
      }

      if (cur >= crashPoint) {
        setMult(crashPoint);
        setPhase('crashed');
        setHistory((prev) => [crashPoint, ...prev].slice(0, 10));
        drawCanvasScene(crashPoint, 'crashed');
        soundFx.lose();
        return;
      }

      drawCanvasScene(cur, 'flying');
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <div className="space-y-3.5">
      {/* Recent Multipliers Strip */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold text-[#9CA3AF] uppercase mr-1">History:</span>
        {history.map((m, i) => (
          <span
            key={i}
            className={`px-2 py-0.5 rounded-[5px] text-[11px] font-mono font-extrabold ${
              m >= 5
                ? 'bg-[#7E22CE] text-white'
                : m >= 2
                  ? 'bg-[#065F46] text-[#6EE7B7]'
                  : 'bg-[#1F2937] text-[#93C5FD]'
            }`}
          >
            {m.toFixed(2)}x
          </span>
        ))}
      </div>

      {/* Flight Telemetry Canvas */}
      <div className="relative rounded-xl overflow-hidden border border-[#334155] bg-[#090D16]">
        <canvas ref={canvasRef} width={760} height={260} className="w-full h-auto block" />
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
          <span
            data-testid="crash-arcade-mult"
            className={`font-heading text-4xl sm:text-6xl font-black tabular-nums-strict drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] ${
              phase === 'crashed'
                ? 'text-[#FB7185]'
                : phase === 'cashed'
                  ? 'text-[#34D399]'
                  : 'text-white'
            }`}
          >
            {mult.toFixed(2)}x
          </span>
          {phase === 'crashed' && (
            <span className="mt-1 px-3 py-0.5 rounded-md bg-[#9F1239] text-white text-xs font-black uppercase">
              Flew Away at {crashAt.toFixed(2)}x!
            </span>
          )}
          {phase === 'cashed' && (
            <span className="mt-1 px-3 py-0.5 rounded-md bg-[#065F46] text-[#6EE7B7] text-xs font-black uppercase">
              Ejected! +{winAmt.toFixed(2)} Credits
            </span>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-3 items-center bg-[#232926] border border-[#36423D] rounded-lg p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[50, 100, 250, 500].map((amt) => (
            <button
              key={amt}
              type="button"
              disabled={phase === 'flying'}
              onClick={() => {
                soundFx.tap();
                setStake(amt);
              }}
              className={`px-3 min-h-[40px] sm:min-h-[34px] py-1.5 rounded text-xs font-mono font-bold cursor-pointer disabled:opacity-50 ${
                stake === amt
                  ? 'bg-[#10B981] text-[#032117]'
                  : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B]'
              }`}
            >
              {amt}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-[#CBD5E1]">
          <input
            type="checkbox"
            checked={autoEnabled}
            disabled={phase === 'flying'}
            onChange={(e) => setAutoEnabled(e.target.checked)}
            className="w-4 h-4 accent-[#10B981]"
          />
          <span>Auto Eject</span>
          <input
            type="number"
            step={0.2}
            min={1.2}
            max={50}
            value={autoCashout}
            disabled={phase === 'flying'}
            onChange={(e) => setAutoCashout(Math.max(1.1, Number(e.target.value) || 2.0))}
            className="w-16 h-9 px-2 py-1 rounded bg-[#161B19] border border-[#34403B] text-white font-mono text-xs"
          />
          <span>x</span>
        </label>

        {phase === 'flying' ? (
          <button
            type="button"
            onClick={() => cashOutFlight()}
            data-testid="crash-cashout-btn"
            className="w-full sm:w-auto px-6 min-h-[44px] py-2.5 rounded-md bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#140D02] font-heading text-sm font-black cursor-pointer shadow-lg"
          >
            Cash Out ₹{(stake * mult).toFixed(2)}
          </button>
        ) : (
          <button
            type="button"
            disabled={balance < stake}
            onClick={launchFlight}
            data-testid="crash-launch-btn"
            className="w-full sm:w-auto px-6 min-h-[44px] py-2.5 rounded-md bg-gradient-to-r from-[#10B981] to-[#059669] hover:brightness-110 disabled:opacity-45 text-[#032117] font-heading text-sm font-black flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Rocket className="w-4 h-4" aria-hidden="true" />
            <span>Launch ({stake})</span>
          </button>
        )}
      </div>
    </div>
  );
};
