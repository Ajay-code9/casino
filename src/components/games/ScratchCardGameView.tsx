import React, { useEffect, useRef, useState } from 'react';
import { Eye, Ticket } from 'lucide-react';
import type { FeaturedGame } from '../../data/games';
import {
  SCRATCH_SYMBOLS,
  evaluateScratchGrid,
  generateScratchGrid,
  type ScratchSymbolDef,
} from '../../engine/miniGamesEngine';
import { soundFx } from '../../utils/soundFx';

interface ScratchCardGameViewProps {
  game: FeaturedGame;
  balance: number;
  onAdjustBalance: (delta: number) => void;
}

export const ScratchCardGameView: React.FC<ScratchCardGameViewProps> = ({
  game,
  balance,
  onAdjustBalance,
}) => {
  const [stake, setStake] = useState(100);
  const [ticketBought, setTicketBought] = useState(false);
  const [grid, setGrid] = useState<ScratchSymbolDef[]>(() => generateScratchGrid());
  const [revealedCells, setRevealedCells] = useState<boolean[]>(() => Array(9).fill(false));
  const [settled, setSettled] = useState(false);
  const [outcome, setOutcome] = useState<{
    matchedSymbol: ScratchSymbolDef | null;
    payout: number;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);

  // Paint metallic scratch foil whenever a new ticket is bought
  const paintFoilLayer = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'source-over';
    const w = canvas.width;
    const h = canvas.height;
    const foil = ctx.createLinearGradient(0, 0, w, h);
    foil.addColorStop(0, '#D4D4D8');
    foil.addColorStop(0.35, game.accentHex);
    foil.addColorStop(0.7, '#FDE047');
    foil.addColorStop(1, '#A1A1AA');
    ctx.fillStyle = foil;
    ctx.fillRect(0, 0, w, h);

    // Subtle engraved diamond lattice lines + "SCRATCH HERE" stamps
    ctx.strokeStyle = 'rgba(0,0,0,0.16)';
    ctx.lineWidth = 1.5;
    for (let x = -h; x < w + h; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const cx = ((c + 0.5) * w) / 3;
        const cy = ((r + 0.5) * h) / 3;
        ctx.fillText('SCRATCH', cx, cy + 5);
      }
    }
  };

  useEffect(() => {
    paintFoilLayer();
  }, [game.id, grid]);

  const finalizeTicket = (currentRevealed: boolean[]) => {
    if (settled || !ticketBought) return;
    if (!currentRevealed.every(Boolean)) return;
    const res = evaluateScratchGrid(grid, stake);
    setSettled(true);
    setOutcome(res);
    if (res.payout > 0) {
      onAdjustBalance(res.payout);
      soundFx.win();
    } else {
      soundFx.lose();
    }
  };

  const buyNewTicket = () => {
    if (balance < stake) return;
    soundFx.tap();
    onAdjustBalance(-stake);
    const nextGrid = generateScratchGrid();
    setGrid(nextGrid);
    setRevealedCells(Array(9).fill(false));
    setTicketBought(true);
    setSettled(false);
    setOutcome(null);
  };

  const revealAll = () => {
    if (!ticketBought || settled) return;
    soundFx.gem();
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    const all = Array(9).fill(true);
    setRevealedCells(all);
    finalizeTicket(all);
  };

  const scratchAtClientPoint = (clientX: number, clientY: number) => {
    if (!ticketBought || settled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    // Mark touched 3x3 cell index as scratched
    const col = Math.min(2, Math.max(0, Math.floor((x / canvas.width) * 3)));
    const row = Math.min(2, Math.max(0, Math.floor((y / canvas.height) * 3)));
    const idx = row * 3 + col;

    setRevealedCells((prev) => {
      if (prev[idx]) return prev;
      soundFx.tick();
      const next = prev.map((v, i) => (i === idx ? true : v));
      if (next.every(Boolean)) {
        // Delay slightly so user sees the 9th scratch before banner pops
        window.setTimeout(() => finalizeTicket(next), 120);
      }
      return next;
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 items-center">
      {/* Left Paytable & Ticket Controls */}
      <div className="rounded-lg bg-[#232926] border border-[#36423D] p-3.5 space-y-3.5">
        <div>
          <label className="block text-[11px] font-bold text-[#9CA3AF] uppercase mb-1.5">
            Ticket Price
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[50, 100, 250, 500].map((amt) => (
              <button
                key={amt}
                type="button"
                disabled={ticketBought && !settled}
                onClick={() => {
                  soundFx.tap();
                  setStake(amt);
                }}
                className={`min-h-[40px] sm:min-h-[34px] py-1.5 rounded text-xs font-mono font-bold cursor-pointer disabled:opacity-50 ${
                  stake === amt
                    ? 'bg-[#FBBF24] text-[#1A1002]'
                    : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B]'
                }`}
              >
                {amt}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={(ticketBought && !settled) || balance < stake}
          onClick={buyNewTicket}
          data-testid="scratch-buy-btn"
          className="w-full min-h-[44px] py-2.5 rounded-md bg-gradient-to-r from-[#10B981] to-[#059669] hover:brightness-110 disabled:opacity-45 text-[#032117] font-heading text-sm font-black flex items-center justify-center gap-1.5 cursor-pointer shadow"
        >
          <Ticket className="w-4 h-4" aria-hidden="true" />
          <span>{ticketBought && !settled ? 'Scratch Card Now!' : `Buy Card (₹${stake})`}</span>
        </button>

        {ticketBought && !settled && (
          <button
            type="button"
            onClick={revealAll}
            data-testid="scratch-reveal-all-btn"
            className="w-full min-h-[42px] py-2 rounded-md bg-[#2A332F] hover:bg-[#36423D] border border-[#45544D] text-xs font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#FDE047]" aria-hidden="true" />
            Quick Reveal All
          </button>
        )}

        {/* Match-3 Paytable */}
        <div className="rounded-md bg-[#161B19] border border-[#2F3B35] p-2.5 space-y-1">
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Match 3 Symbols</p>
          {SCRATCH_SYMBOLS.map((sym) => (
            <div key={sym.id} className="flex items-center justify-between text-xs">
              <span className="text-[#E2E8F0]">
                <span className="mr-1.5">{sym.glyph}</span>
                {sym.label}
              </span>
              <span className="font-mono font-bold text-[#FBBF24]">{sym.multiplier}x</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Interactive Foil Card */}
      <div className="flex flex-col items-center justify-center">
        <div
          className={`relative w-full max-w-[300px] sm:max-w-[360px] aspect-square rounded-xl p-2.5 sm:p-3 bg-gradient-to-br ${game.fallbackGradient} border-2 shadow-2xl overflow-hidden`}
          style={{ borderColor: game.accentHex }}
        >
          {/* Underlying 3x3 Symbol Grid */}
          <div className="grid grid-cols-3 grid-rows-3 gap-2 w-full h-full">
            {grid.map((sym, idx) => {
              const isMatch =
                settled && outcome?.matchedSymbol && outcome.matchedSymbol.id === sym.id;
              return (
                <div
                  key={idx}
                  className={`rounded-lg flex flex-col items-center justify-center border transition-all ${
                    isMatch
                      ? 'bg-[#064E3B] border-[#34D399] shadow-[0_0_16px_rgba(52,211,153,0.65)] scale-[1.03]'
                      : 'bg-[#121614]/90 border-white/15'
                  }`}
                >
                  <span className="text-3xl font-black text-white">{sym.glyph}</span>
                  <span className="text-[10px] font-mono font-bold text-[#FBBF24] mt-0.5">
                    {sym.multiplier}x
                  </span>
                </div>
              );
            })}
          </div>

          {/* Interactive HTML5 Canvas Foil Overlay */}
          <canvas
            ref={canvasRef}
            width={360}
            height={360}
            onPointerDown={(e) => {
              isDrawingRef.current = true;
              scratchAtClientPoint(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current) return;
              scratchAtClientPoint(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
            }}
            onPointerLeave={() => {
              isDrawingRef.current = false;
            }}
            className={`absolute inset-0 w-full h-full touch-none ${
              ticketBought && !settled ? 'cursor-crosshair' : 'pointer-events-none'
            } ${!ticketBought ? 'opacity-95' : ''}`}
          />

          {!ticketBought && (
            <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px] flex flex-col items-center justify-center p-4 text-center">
              <Ticket className="w-8 h-8 text-[#FDE047] mb-2" aria-hidden="true" />
              <p className="font-heading text-base font-black text-white">
                {game.title}
              </p>
              <p className="text-xs text-[#E2E8F0] mt-1">
                Click &ldquo;Buy Card&rdquo; then swipe to scratch away the metallic foil!
              </p>
            </div>
          )}
        </div>

        <div className="mt-3 min-h-[24px] text-xs font-bold">
          {settled && outcome && (
            <span className={outcome.payout > 0 ? 'text-[#6EE7B7]' : 'text-[#CBD5E1]'}>
              {outcome.payout > 0 && outcome.matchedSymbol
                ? `3x ${outcome.matchedSymbol.label}! Won +${outcome.payout.toFixed(2)} virtual credits!`
                : 'No triple match on this card — buy another ticket!'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
