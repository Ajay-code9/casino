import React, { useState } from 'react';
import { Flame, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  CHICKEN_DIFFICULTIES,
  generateChickenRoadRun,
  type ChickenDifficulty,
  type ChickenLaneSetup,
} from '../../engine/miniGamesEngine';
import { soundFx } from '../../utils/soundFx';

interface ChickenRoadGameViewProps {
  balance: number;
  onAdjustBalance: (delta: number) => void;
}

export const ChickenRoadGameView: React.FC<ChickenRoadGameViewProps> = ({
  balance,
  onAdjustBalance,
}) => {
  const [difficulty, setDifficulty] = useState<ChickenDifficulty>('medium');
  const [stake, setStake] = useState(100);
  const [phase, setPhase] = useState<'idle' | 'running' | 'crashed' | 'won'>('idle');
  const [lanes, setLanes] = useState<ChickenLaneSetup[]>(() => generateChickenRoadRun('medium'));
  const [currentLane, setCurrentLane] = useState(-1); // -1 = sidewalk start
  const [chosenCols, setChosenCols] = useState<Record<number, number>>({});
  const [crashCol, setCrashCol] = useState<number | null>(null);
  const [lastWin, setLastWin] = useState(0);

  const cfg = CHICKEN_DIFFICULTIES[difficulty];
  const activeMult = currentLane >= 0 ? lanes[currentLane].multiplier : 1.0;
  const currentPayout = Number((stake * activeMult).toFixed(2));

  const startRun = () => {
    if (balance < stake) return;
    soundFx.tap();
    onAdjustBalance(-stake);
    setLanes(generateChickenRoadRun(difficulty));
    setCurrentLane(-1);
    setChosenCols({});
    setCrashCol(null);
    setLastWin(0);
    setPhase('running');
  };

  const stepIntoLane = (laneIdx: number, colIdx: number) => {
    if (phase !== 'running' || laneIdx !== currentLane + 1) return;
    const lane = lanes[laneIdx];
    setChosenCols((prev) => ({ ...prev, [laneIdx]: colIdx }));

    if (lane.hazardCols.includes(colIdx)) {
      soundFx.lose();
      setCurrentLane(laneIdx);
      setCrashCol(colIdx);
      setPhase('crashed');
      return;
    }

    soundFx.gem();
    setCurrentLane(laneIdx);
    if (laneIdx === lanes.length - 1) {
      const winAmt = Number((stake * lane.multiplier).toFixed(2));
      onAdjustBalance(winAmt);
      setLastWin(winAmt);
      setPhase('won');
      soundFx.win();
    }
  };

  const cashOut = () => {
    if (phase !== 'running' || currentLane < 0) return;
    onAdjustBalance(currentPayout);
    setLastWin(currentPayout);
    setPhase('won');
    soundFx.win();
  };

  return (
    <div className="space-y-4">
      {/* Top Controls */}
      <div className="rounded-lg bg-[#232926] border border-[#36423D] p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-[#9CA3AF] uppercase">Difficulty:</span>
          {(['easy', 'medium', 'hard', 'daredevil'] as ChickenDifficulty[]).map((diff) => (
            <button
              key={diff}
              type="button"
              disabled={phase === 'running'}
              onClick={() => {
                soundFx.tap();
                setDifficulty(diff);
                setLanes(generateChickenRoadRun(diff));
                setCurrentLane(-1);
                setChosenCols({});
              }}
              className={`px-2.5 min-h-[36px] sm:min-h-[30px] py-1 rounded text-xs font-bold capitalize cursor-pointer disabled:opacity-50 ${
                difficulty === diff
                  ? 'bg-[#F59E0B] text-[#1A1002]'
                  : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B]'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {[50, 100, 250, 500].map((amt) => (
            <button
              key={amt}
              type="button"
              disabled={phase === 'running'}
              onClick={() => {
                soundFx.tap();
                setStake(amt);
              }}
              className={`px-2.5 min-h-[36px] sm:min-h-[30px] py-1 rounded text-xs font-mono font-bold cursor-pointer disabled:opacity-50 ${
                stake === amt
                  ? 'bg-[#10B981] text-[#032117]'
                  : 'bg-[#161B19] text-[#CBD5E1] border border-[#34403B]'
              }`}
            >
              {amt}
            </button>
          ))}

          {phase === 'running' ? (
            <button
              type="button"
              disabled={currentLane < 0}
              onClick={cashOut}
              data-testid="chicken-cashout-btn"
              className="w-full sm:w-auto px-4 min-h-[42px] sm:min-h-[34px] py-1.5 rounded-md bg-gradient-to-r from-[#F59E0B] to-[#D97706] disabled:opacity-45 text-[#140D02] font-heading text-xs font-black cursor-pointer shadow-md"
            >
              {currentLane >= 0 ? `Cash Out ₹${currentPayout.toFixed(2)}` : 'Hop First Lane!'}
            </button>
          ) : (
            <button
              type="button"
              disabled={balance < stake}
              onClick={startRun}
              data-testid="chicken-start-btn"
              className="w-full sm:w-auto px-4 min-h-[42px] sm:min-h-[34px] py-1.5 rounded-md bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#34D399] hover:to-[#10B981] disabled:opacity-45 text-[#032117] font-heading text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer shadow"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{phase === 'idle' ? `Start Crossing (${stake})` : `Cross Again (${stake})`}</span>
            </button>
          )}
        </div>
      </div>

      {/* Highway Crossing Canvas Grid */}
      <div className="rounded-lg bg-[linear-gradient(180deg,#1B2436_0%,#1F2937_100%)] border border-[#374151] p-3 overflow-x-auto wazir-scroll">
        <p className="sm:hidden text-[10px] font-medium text-[#94A3B8] mb-1.5">
          Swipe highway lanes sideways as you advance →
        </p>
        <div className="min-w-[640px] grid gap-2" style={{ gridTemplateColumns: `88px repeat(${lanes.length}, minmax(0, 1fr))` }}>
          {/* Sidewalk Column */}
          <div className="rounded-md bg-[#111827] border border-[#34D399]/35 p-2 flex flex-col items-center justify-center text-center">
            <div className="w-11 h-11 rounded-md bg-[#FEF08A] border-2 border-[#F59E0B] flex items-center justify-center shadow-lg">
              <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
                <circle cx="18" cy="19" r="9" fill="#FFFFFF" />
                <path d="M15 9l3-4 3 4z" fill="#EF4444" />
                <polygon points="27,18 33,20 27,22" fill="#F97316" />
                <circle cx="21" cy="16" r="1.8" fill="#111827" />
              </svg>
            </div>
            <span className="mt-1.5 text-[10px] font-bold text-[#6EE7B7] uppercase tracking-wider">
              {currentLane === -1 && phase === 'running' ? 'Ready!' : 'Start Curb'}
            </span>
          </div>

          {/* Highway Lanes */}
          {lanes.map((lane) => {
            const isNextLane = phase === 'running' && lane.laneIndex === currentLane + 1;
            const isPassed = lane.laneIndex < currentLane || (lane.laneIndex === currentLane && phase !== 'crashed');
            const isCrashedHere = phase === 'crashed' && lane.laneIndex === currentLane;
            const showHazards = phase === 'crashed' || phase === 'won' || lane.laneIndex <= currentLane;

            return (
              <div
                key={lane.laneIndex}
                className={`rounded-md p-1.5 flex flex-col gap-1.5 border transition-colors ${
                  isNextLane
                    ? 'bg-[#1E293B] border-[#FBBF24] shadow-[0_0_16px_rgba(251,191,36,0.25)]'
                    : isCrashedHere
                      ? 'bg-[#450A0A]/80 border-[#F43F5E]'
                      : isPassed
                        ? 'bg-[#064E3B]/45 border-[#34D399]/60'
                        : 'bg-[#111827]/80 border-[#334155]'
                }`}
              >
                <div className="text-center py-0.5 rounded bg-black/35 text-[11px] font-mono font-extrabold text-[#FDE047]">
                  {lane.multiplier.toFixed(2)}x
                </div>

                <div className="flex-1 flex flex-col gap-1.5 justify-center">
                  {Array.from({ length: cfg.columnsPerLane }).map((_, colIdx) => {
                    const isHazard = lane.hazardCols.includes(colIdx);
                    const wasPicked = chosenCols[lane.laneIndex] === colIdx;
                    const chickenStandingHere =
                      wasPicked && lane.laneIndex === currentLane && phase !== 'crashed';

                    return (
                      <button
                        key={colIdx}
                        type="button"
                        disabled={!isNextLane}
                        onClick={() => stepIntoLane(lane.laneIndex, colIdx)}
                        aria-label={`Lane ${lane.laneIndex + 1} spot ${colIdx + 1}`}
                        className={`h-11 sm:h-10 rounded border flex items-center justify-center transition-all cursor-pointer disabled:cursor-default ${
                          isCrashedHere && wasPicked
                            ? 'bg-[#991B1B] border-[#FDA4AF] text-white'
                            : chickenStandingHere
                              ? 'bg-[#10B981] border-[#A7F3D0] text-[#032117] scale-[1.03] shadow'
                              : wasPicked
                                ? 'bg-[#065F46] border-[#34D399] text-[#A7F3D0]'
                                : showHazards && isHazard
                                  ? 'bg-[#3F1219] border-[#F43F5E]/50 text-[#FDA4AF]'
                                  : isNextLane
                                    ? 'bg-[#334155] hover:bg-[#475569] border-[#FBBF24]/60 text-white active:scale-95'
                                    : 'bg-[#1E293B] border-[#334155] text-[#64748B]'
                        }`}
                      >
                        {chickenStandingHere ? (
                          <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
                            <circle cx="18" cy="19" r="9" fill="#FFFFFF" />
                            <path d="M15 9l3-4 3 4z" fill="#EF4444" />
                            <polygon points="27,18 33,20 27,22" fill="#F97316" />
                            <circle cx="21" cy="16" r="1.8" fill="#111827" />
                          </svg>
                        ) : showHazards && isHazard ? (
                          <Flame className="w-4 h-4 text-[#FB7185]" aria-hidden="true" />
                        ) : wasPicked ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#6EE7B7]" aria-hidden="true" />
                        ) : isNextLane ? (
                          <span className="text-[10px] font-bold text-[#FDE047]">HOP</span>
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-sm bg-[#475569]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-1">
        {phase === 'idle' && (
          <p className="text-[#94A3B8]">
            Choose difficulty &amp; stake, click <strong className="text-[#34D399]">Start Crossing</strong>, then hop lane by lane dodging hidden fire grates!
          </p>
        )}
        {phase === 'running' && (
          <p className="text-[#FDE047] font-semibold">
            Lane {currentLane + 2} of {lanes.length} active — Click any highlighted HOP pad to advance!
          </p>
        )}
        {phase === 'crashed' && (
          <p className="text-[#FDA4AF] font-bold">
            Oops! Stepped on hazard grate in Lane {currentLane + 1} (Col {(crashCol ?? 0) + 1}).
          </p>
        )}
        {phase === 'won' && (
          <p className="text-[#6EE7B7] font-bold">
            Road Cleared! Collected +{lastWin.toFixed(2)} virtual credits ({activeMult.toFixed(2)}x)!
          </p>
        )}
      </div>
    </div>
  );
};
