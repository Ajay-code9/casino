import React, { useEffect, useRef, useState } from 'react';
import { Zap, RotateCcw } from 'lucide-react';
import type { FeaturedGame } from '../../data/games';
import {
  KENO_PAYOUT_TABLE,
  countBingoLines,
  drawUniqueNumbers,
  evaluateKeno,
  generateBingoCard,
} from '../../engine/miniGamesEngine';
import { soundFx } from '../../utils/soundFx';

interface LotteryBingoGameViewProps {
  game: FeaturedGame;
  balance: number;
  onAdjustBalance: (delta: number) => void;
}

const BALL_COLORS = ['#EF4444', '#3B82F6', '#10B981', '#F59E0B', '#A855F7', '#EC4899'];

export const LotteryBingoGameView: React.FC<LotteryBingoGameViewProps> = ({
  game,
  balance,
  onAdjustBalance,
}) => {
  const mode: 'keno' | 'bingo' | 'megaball' =
    game.id.includes('keno') || game.id.includes('lucky-number')
      ? 'keno'
      : game.id.includes('bingo')
        ? 'bingo'
        : 'megaball';

  const [stake, setStake] = useState(100);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  // --- KENO STATE ---
  const [kenoPicks, setKenoPicks] = useState<number[]>([7, 14, 21, 28]);
  const [kenoDrawn, setKenoDrawn] = useState<number[]>([]);
  const [kenoDrawing, setKenoDrawing] = useState(false);
  const [kenoOutcome, setKenoOutcome] = useState<{
    hits: number[];
    multiplier: number;
    payout: number;
  } | null>(null);

  // --- BINGO STATE ---
  const [bingoCard, setBingoCard] = useState<(number | 'FREE')[][]>(() => generateBingoCard());
  const [bingoCalled, setBingoCalled] = useState<number[]>([]);
  const [bingoDrawing, setBingoDrawing] = useState(false);
  const [bingoResult, setBingoResult] = useState<{ lines: number; payout: number } | null>(null);

  // --- MEGA BALL / LUCKY 6 STATE ---
  const [megaPicks, setMegaPicks] = useState<number[]>([3, 9, 14, 21, 27, 35]);
  const [megaDrawn, setMegaDrawn] = useState<number[]>([]);
  const [megaBonusBall, setMegaBonusBall] = useState<number | null>(null);
  const [megaDrawing, setMegaDrawing] = useState(false);
  const [megaResult, setMegaResult] = useState<{ matches: number; payout: number } | null>(null);

  if (mode === 'keno') {
    const togglePick = (n: number) => {
      if (kenoDrawing) return;
      soundFx.tap();
      setKenoPicks((prev) => {
        if (prev.includes(n)) return prev.filter((x) => x !== n);
        if (prev.length >= 5) return [...prev.slice(1), n];
        return [...prev, n];
      });
    };

    const runKenoDraw = () => {
      if (kenoDrawing || kenoPicks.length === 0 || balance < stake) return;
      soundFx.tap();
      onAdjustBalance(-stake);
      setKenoDrawing(true);
      setKenoDrawn([]);
      setKenoOutcome(null);

      const final10 = drawUniqueNumbers(10, 40);
      let idx = 0;
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = window.setInterval(() => {
        idx++;
        soundFx.tick();
        const slice = final10.slice(0, idx);
        setKenoDrawn(slice);
        if (idx >= final10.length) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setKenoDrawing(false);
          const res = evaluateKeno(kenoPicks, final10, stake);
          setKenoOutcome(res);
          if (res.payout > 0) {
            onAdjustBalance(res.payout);
            soundFx.win();
          } else {
            soundFx.lose();
          }
        }
      }, 130);
    };

    const table = KENO_PAYOUT_TABLE[Math.max(1, Math.min(5, kenoPicks.length))] ?? {};

    return (
      <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-4 items-start">
        <div className="rounded-lg bg-[#232926] border border-[#36423D] p-3.5 space-y-3">
          <div>
            <span className="block text-[11px] font-bold text-[#9CA3AF] uppercase mb-1.5">
              Stake
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {[50, 100, 250, 500].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  disabled={kenoDrawing}
                  onClick={() => setStake(amt)}
                  className={`min-h-[40px] sm:min-h-[34px] py-1.5 rounded text-xs font-mono font-bold cursor-pointer ${
                    stake === amt
                      ? 'bg-[#2DD4BF] text-[#042325]'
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
            disabled={kenoDrawing}
            onClick={() => {
              soundFx.tap();
              setKenoPicks(drawUniqueNumbers(4, 40));
              setKenoDrawn([]);
              setKenoOutcome(null);
            }}
            className="w-full min-h-[40px] py-1.5 rounded bg-[#161B19] hover:bg-[#222B27] border border-[#36423D] text-xs font-bold text-[#2DD4BF] cursor-pointer"
          >
            Quick Pick 4
          </button>

          <button
            type="button"
            disabled={kenoDrawing || kenoPicks.length === 0 || balance < stake}
            onClick={runKenoDraw}
            data-testid="keno-draw-btn"
            className="w-full min-h-[44px] py-2.5 rounded-md bg-gradient-to-r from-[#14B8A6] to-[#0D9488] hover:brightness-110 disabled:opacity-45 text-[#031F1D] font-heading text-sm font-black flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Zap className="w-4 h-4" aria-hidden="true" />
            <span>{kenoDrawing ? 'Drawing 10 Balls...' : `Draw 10 Balls (₹${stake})`}</span>
          </button>

          <div className="rounded bg-[#161B19] border border-[#2E3A35] p-2.5 space-y-1 text-xs">
            <p className="text-[10px] font-bold text-[#9CA3AF] uppercase">
              Payouts ({kenoPicks.length} Picks)
            </p>
            {Object.entries(table)
              .filter(([, m]) => m > 0)
              .map(([hits, m]) => (
                <div key={hits} className="flex justify-between">
                  <span className="text-[#CBD5E1]">{hits} Hits</span>
                  <span className="font-mono font-bold text-[#FBBF24]">{m}x</span>
                </div>
              ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-5 sm:grid-cols-8 gap-1.5 sm:gap-2 bg-[#141816] border border-[#2F3B35] p-2.5 sm:p-3 rounded-lg">
            {Array.from({ length: 40 }, (_, i) => i + 1).map((num) => {
              const picked = kenoPicks.includes(num);
              const drawn = kenoDrawn.includes(num);
              const hit = picked && drawn;
              return (
                <button
                  key={num}
                  type="button"
                  disabled={kenoDrawing}
                  onClick={() => togglePick(num)}
                  className={`min-h-[44px] sm:min-h-[38px] aspect-square rounded-md text-xs font-mono font-extrabold border transition-all cursor-pointer ${
                    hit
                      ? 'bg-[#10B981] border-[#A7F3D0] text-[#032117] scale-105 shadow-[0_0_12px_rgba(16,185,129,0.7)]'
                      : picked
                        ? 'bg-[#1D4ED8] border-[#93C5FD] text-white'
                        : drawn
                          ? 'bg-[#F59E0B]/25 border-[#F59E0B] text-[#FDE68A]'
                          : 'bg-[#212724] border-[#34403B] text-[#CBD5E1] hover:border-[#2DD4BF]'
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </div>

          {kenoOutcome && (
            <div
              className={`rounded-md px-3 py-2 text-xs font-bold border ${
                kenoOutcome.payout > 0
                  ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
                  : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
              }`}
            >
              {kenoOutcome.payout > 0
                ? `Matched ${kenoOutcome.hits.length} numbers (${kenoOutcome.multiplier}x)! Won +${kenoOutcome.payout.toFixed(2)} credits.`
                : `Matched ${kenoOutcome.hits.length} of ${kenoPicks.length} picks. Try another draw!`}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'bingo') {
    const calledSet = new Set(bingoCalled);
    const runBingoRound = () => {
      if (bingoDrawing || balance < stake) return;
      soundFx.tap();
      onAdjustBalance(-stake);
      const freshCard = generateBingoCard();
      setBingoCard(freshCard);
      setBingoCalled([]);
      setBingoResult(null);
      setBingoDrawing(true);

      const draw32 = drawUniqueNumbers(32, 75);
      let idx = 0;
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = window.setInterval(() => {
        idx++;
        soundFx.tick();
        const slice = draw32.slice(0, idx);
        setBingoCalled(slice);
        if (idx >= draw32.length) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setBingoDrawing(false);
          const lines = countBingoLines(freshCard, new Set(draw32));
          const mult = lines === 0 ? 0 : lines === 1 ? 2.5 : lines === 2 ? 7.5 : 22;
          const payout = Number((stake * mult).toFixed(2));
          setBingoResult({ lines, payout });
          if (payout > 0) {
            onAdjustBalance(payout);
            soundFx.win();
          } else {
            soundFx.lose();
          }
        }
      }, 95);
    };

    const headers = ['B', 'I', 'N', 'G', 'O'];

    return (
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 items-center">
        <div className="rounded-lg bg-[#232926] border border-[#36423D] p-3.5 space-y-3">
          <div className="grid grid-cols-4 gap-1.5">
            {[50, 100, 250, 500].map((amt) => (
              <button
                key={amt}
                type="button"
                disabled={bingoDrawing}
                onClick={() => setStake(amt)}
                className={`min-h-[40px] sm:min-h-[34px] py-1.5 rounded text-xs font-mono font-bold cursor-pointer ${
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
            disabled={bingoDrawing || balance < stake}
            onClick={runBingoRound}
            data-testid="bingo-play-btn"
            className="w-full min-h-[44px] py-2.5 rounded-md bg-gradient-to-r from-[#E11D48] to-[#9F1239] hover:brightness-110 disabled:opacity-45 text-white font-heading text-sm font-black cursor-pointer"
          >
            {bingoDrawing ? `Calling (${bingoCalled.length}/32)...` : `Call 32 Balls (₹${stake})`}
          </button>

          <div className="rounded bg-[#161B19] border border-[#2E3A35] p-2.5 text-xs space-y-1">
            <p className="text-[10px] font-bold text-[#9CA3AF] uppercase">Latest Balls</p>
            <div className="flex flex-wrap gap-1 min-h-[54px]">
              {bingoCalled.slice(-8).map((b) => (
                <span
                  key={b}
                  className="w-6 h-6 rounded-full bg-[#F59E0B] text-[#140D02] font-mono text-[10px] font-black flex items-center justify-center"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          {bingoResult && (
            <div
              className={`p-2 rounded text-xs font-bold border ${
                bingoResult.payout > 0
                  ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
                  : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
              }`}
            >
              {bingoResult.payout > 0
                ? `BINGO! ${bingoResult.lines} Line(s) — Won +${bingoResult.payout.toFixed(2)} credits!`
                : 'No completed lines this round — try a fresh card!'}
            </div>
          )}
        </div>

        <div className="max-w-[360px] w-full mx-auto bg-[#161B19] border-2 border-[#F59E0B]/60 rounded-xl p-3 space-y-2 shadow-xl">
          <div className="grid grid-cols-5 gap-1.5 text-center">
            {headers.map((h) => (
              <div
                key={h}
                className="py-1 rounded bg-[#9F1239] font-heading text-sm font-black text-white"
              >
                {h}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {bingoCard.flat().map((cell, idx) => {
              const marked = cell === 'FREE' || calledSet.has(cell);
              return (
                <div
                  key={idx}
                  className={`aspect-square rounded-md flex items-center justify-center font-mono text-xs font-black border transition-all ${
                    cell === 'FREE'
                      ? 'bg-[#F59E0B] border-[#FDE68A] text-[#140D02] text-[10px]'
                      : marked
                        ? 'bg-[#10B981] border-[#A7F3D0] text-[#032117] scale-105'
                        : 'bg-[#232926] border-[#36423D] text-white'
                  }`}
                >
                  {cell}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // MEGA BALL / LUCKY 6 / MEGA DRAW MODE
  const toggleMegaPick = (n: number) => {
    if (megaDrawing) return;
    soundFx.tap();
    setMegaPicks((prev) => {
      if (prev.includes(n)) return prev.filter((x) => x !== n);
      if (prev.length >= 6) return [...prev.slice(1), n];
      return [...prev, n];
    });
  };

  const runMegaDraw = () => {
    if (megaDrawing || megaPicks.length < 6 || balance < stake) return;
    soundFx.tap();
    onAdjustBalance(-stake);
    setMegaDrawing(true);
    setMegaDrawn([]);
    setMegaBonusBall(null);
    setMegaResult(null);

    const drawn6 = drawUniqueNumbers(6, 36);
    const bonusPool = [2, 3, 5, 10];
    const bonusMult = bonusPool[Math.floor(Math.random() * bonusPool.length)];

    let idx = 0;
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      idx++;
      soundFx.tick();
      setMegaDrawn(drawn6.slice(0, idx));
      if (idx >= drawn6.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setMegaBonusBall(bonusMult);
        setMegaDrawing(false);
        const matches = megaPicks.filter((p) => drawn6.includes(p)).length;
        const baseMult =
          matches === 0 ? 0 : matches === 1 ? 0.5 : matches === 2 ? 2 : matches === 3 ? 6 : matches === 4 ? 18 : matches === 5 ? 60 : 250;
        const totalMult = baseMult * (matches >= 2 ? bonusMult : 1);
        const payout = Number((stake * totalMult).toFixed(2));
        setMegaResult({ matches, payout });
        if (payout > 0) {
          onAdjustBalance(payout);
          soundFx.win();
        } else {
          soundFx.lose();
        }
      }
    }, 240);
  };

  return (
    <div className="space-y-4">
      {/* Animated Draw Tumbler Display */}
      <div className="rounded-xl bg-[radial-gradient(circle_at_top,#312E81_0%,#141716_75%)] border border-[#4F46E5]/50 p-4 flex flex-col items-center gap-3">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#A5B4FC]">
          Studio Ball Tumbler · Pick 6 Numbers (1–36)
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 min-h-[52px]">
          {Array.from({ length: 6 }).map((_, idx) => {
            const val = megaDrawn[idx];
            const isHit = val !== undefined && megaPicks.includes(val);
            return (
              <div
                key={idx}
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-mono text-sm sm:text-base font-black border-2 transition-all ${
                  val !== undefined
                    ? isHit
                      ? 'ring-2 ring-[#34D399] scale-110 text-white shadow-lg'
                      : 'text-white shadow-md border-white/40'
                    : 'bg-[#1E1B4B]/70 border-[#4338CA]/50 text-[#6366F1]'
                }`}
                style={
                  val !== undefined
                    ? { backgroundColor: BALL_COLORS[idx % BALL_COLORS.length] }
                    : undefined
                }
              >
                {val ?? '?'}
              </div>
            );
          })}

          <div
            className={`px-2.5 sm:px-3 h-10 sm:h-12 rounded-md flex items-center justify-center font-heading text-xs sm:text-sm font-black border-2 ${
              megaBonusBall
                ? 'bg-gradient-to-r from-[#F59E0B] to-[#EA580C] border-[#FDE047] text-[#140D02] shadow-[0_0_20px_rgba(245,158,11,0.5)]'
                : 'bg-[#1E1B4B]/70 border-[#F59E0B]/40 text-[#FBBF24]'
            }`}
          >
            {megaBonusBall ? `${megaBonusBall}x MEGA` : 'BONUS'}
          </div>
        </div>
      </div>

      {/* Controls + 36-Number Selector Grid */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#232926] border border-[#36423D] rounded-lg p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[50, 100, 250, 500].map((amt) => (
            <button
              key={amt}
              type="button"
              disabled={megaDrawing}
              onClick={() => setStake(amt)}
              className={`px-3 min-h-[38px] sm:min-h-[32px] rounded text-xs font-mono font-bold cursor-pointer ${
                stake === amt
                  ? 'bg-[#818CF8] text-[#0F172A]'
                  : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B]'
              }`}
            >
              {amt}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <button
            type="button"
            disabled={megaDrawing}
            onClick={() => {
              soundFx.tap();
              setMegaPicks(drawUniqueNumbers(6, 36));
              setMegaDrawn([]);
              setMegaBonusBall(null);
              setMegaResult(null);
            }}
            className="px-3 min-h-[42px] sm:min-h-[34px] py-1.5 rounded bg-[#161B19] border border-[#36423D] text-xs font-bold text-[#A5B4FC] flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Quick Pick
          </button>
          <button
            type="button"
            disabled={megaDrawing || megaPicks.length < 6 || balance < stake}
            onClick={runMegaDraw}
            data-testid="megaball-draw-btn"
            className="px-4 min-h-[42px] sm:min-h-[34px] py-1.5 rounded-md bg-gradient-to-r from-[#6366F1] to-[#4F46E5] hover:brightness-110 disabled:opacity-45 text-white font-heading text-xs font-black flex items-center gap-1.5 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{megaDrawing ? 'Drawing...' : `Draw Balls (₹${stake})`}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5 bg-[#141816] border border-[#2F3B35] p-2.5 sm:p-3 rounded-lg">
        {Array.from({ length: 36 }, (_, i) => i + 1).map((n) => {
          const picked = megaPicks.includes(n);
          const drawn = megaDrawn.includes(n);
          const hit = picked && drawn;
          return (
            <button
              key={n}
              type="button"
              disabled={megaDrawing}
              onClick={() => toggleMegaPick(n)}
              className={`h-11 sm:h-9 rounded text-xs font-mono font-bold border cursor-pointer ${
                hit
                  ? 'bg-[#10B981] border-[#A7F3D0] text-[#032117]'
                  : picked
                    ? 'bg-[#4F46E5] border-[#A5B4FC] text-white'
                    : drawn
                      ? 'bg-[#F59E0B]/30 border-[#F59E0B] text-[#FDE68A]'
                      : 'bg-[#212724] border-[#34403B] text-[#CBD5E1]'
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>

      {megaResult && (
        <div
          className={`rounded-md px-3 py-2 text-xs font-bold border ${
            megaResult.payout > 0
              ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
              : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
          }`}
        >
          {megaResult.payout > 0
            ? `${megaResult.matches} Matches + ${megaBonusBall}x Mega Multiplier! Won +${megaResult.payout.toFixed(2)} credits.`
            : `${megaResult.matches} Matches — 2+ matches win! Try another spin.`}
        </div>
      )}
    </div>
  );
};
