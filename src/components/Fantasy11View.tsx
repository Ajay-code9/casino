import React, { useMemo, useState } from 'react';
import { ChevronRight, Trophy, Users, Shuffle, RotateCcw, CheckCircle2 } from 'lucide-react';
import {
  FANTASY_MATCHES,
  SPORT_PAGE_META,
  type FantasyRole,
} from '../data/sportPagesData';
import {
  evaluateFantasySquad,
  toggleFantasyPlayerSelection,
} from '../utils/platformLogic';
import { SportIcon } from './SportIcon';

interface Fantasy11ViewProps {
  onBackHome: () => void;
  onNotify: (title: string, description: string) => void;
}

const ROLE_TABS: Array<{ id: 'ALL' | FantasyRole; label: string }> = [
  { id: 'ALL', label: 'All Players' },
  { id: 'WK', label: 'WK' },
  { id: 'BAT', label: 'BAT' },
  { id: 'AR', label: 'AR' },
  { id: 'BOWL', label: 'BOWL' },
];

export const Fantasy11View: React.FC<Fantasy11ViewProps> = ({ onBackHome, onNotify }) => {
  const meta = SPORT_PAGE_META.fantasy11;
  const [selectedMatchId, setSelectedMatchId] = useState<string>(FANTASY_MATCHES[0].id);
  const [roleFilter, setRoleFilter] = useState<'ALL' | FantasyRole>('ALL');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [captainId, setCaptainId] = useState<string | null>(null);
  const [viceCaptainId, setViceCaptainId] = useState<string | null>(null);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  const activeMatch = useMemo(
    () => FANTASY_MATCHES.find((m) => m.id === selectedMatchId) ?? FANTASY_MATCHES[0],
    [selectedMatchId]
  );

  const squad = useMemo(
    () => evaluateFantasySquad(selectedIds, activeMatch.players, captainId, viceCaptainId),
    [selectedIds, activeMatch.players, captainId, viceCaptainId]
  );

  const visiblePlayers = useMemo(() => {
    if (roleFilter === 'ALL') return activeMatch.players;
    return activeMatch.players.filter((p) => p.role === roleFilter);
  }, [activeMatch.players, roleFilter]);

  const handleSwitchMatch = (matchId: string) => {
    setSelectedMatchId(matchId);
    setSelectedIds([]);
    setCaptainId(null);
    setViceCaptainId(null);
    setRoleFilter('ALL');
    setFeedbackError(null);
  };

  const handleTogglePlayer = (player: (typeof activeMatch.players)[number]) => {
    const { nextIds, error } = toggleFantasyPlayerSelection(
      selectedIds,
      player,
      activeMatch.players
    );
    setFeedbackError(error);
    if (!error) {
      setSelectedIds(nextIds);
      if (!nextIds.includes(captainId ?? '')) setCaptainId(null);
      if (!nextIds.includes(viceCaptainId ?? '')) setViceCaptainId(null);
    }
  };

  const handleAutoPick = () => {
    // Deterministically pick 11 balanced players under 100 credits
    const sorted = [...activeMatch.players].sort((a, b) => a.credits - b.credits);
    const picked = sorted.slice(0, 11).map((p) => p.id);
    setSelectedIds(picked);
    setCaptainId(picked[picked.length - 1] ?? null);
    setViceCaptainId(picked[picked.length - 2] ?? null);
    setFeedbackError(null);
  };

  const handleResetSquad = () => {
    setSelectedIds([]);
    setCaptainId(null);
    setViceCaptainId(null);
    setFeedbackError(null);
  };

  const handleSaveSquad = () => {
    if (!squad.isReady) {
      setFeedbackError('Select 11 players and assign both a Captain (C) and Vice-Captain (VC).');
      return;
    }
    setFeedbackError(null);
    const capName = activeMatch.players.find((p) => p.id === captainId)?.name ?? 'Captain';
    const vcName = activeMatch.players.find((p) => p.id === viceCaptainId)?.name ?? 'Vice-Captain';
    onNotify(
      `Virtual Squad Saved — ${activeMatch.teamACode} v ${activeMatch.teamBCode}`,
      `11 demo players locked (${squad.creditsUsed}/100 credits). Captain: ${capName}, Vice-Captain: ${vcName}. Virtual showcase only.`
    );
  };

  return (
    <div
      data-testid="sport-center-view-fantasy11"
      aria-label="Fantasy 11 Center View"
      className="space-y-4"
    >
      {/* Header Banner */}
      <section className="rounded-md overflow-hidden border border-[#454545] bg-[#2A2A2A]">
        <div className="bg-gradient-to-r from-[#174D35] via-[#206545] to-[#174D35] px-4 py-3.5 border-b border-[#347C59]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-[#C7E6D5] mb-2">
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-white hover:underline cursor-pointer font-semibold"
            >
              Home
            </button>
            <ChevronRight className="w-3 h-3 text-[#7AC498]" aria-hidden="true" />
            <span className="text-white font-bold">Fantasy 11</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-md bg-[#123B29] border border-[#4B9868]/70 flex items-center justify-center shrink-0">
                <SportIcon sportId="fantasy11" className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <h1 className="font-heading text-lg sm:text-xl font-black text-white tracking-tight truncate">
                  Fantasy 11 Lobby
                </h1>
                <p className="text-xs text-[#C7E6D5] mt-0.5 truncate">{meta.tagline}</p>
              </div>
            </div>
            <span className="text-xs text-[#C7E6D5]">100.0 Virtual Credits</span>
          </div>
        </div>

        {/* Upcoming Fantasy Match Selector */}
        <div className="p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#242424]">
          {FANTASY_MATCHES.map((m) => {
            const active = m.id === activeMatch.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSwitchMatch(m.id)}
                className={`p-3 rounded-md text-left border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1D3528] border-[#55B985]'
                    : 'bg-[#2C2C2C] border-[#424242] hover:border-[#55B985]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#B5B5B5]">
                  <span className="truncate">{m.tournament}</span>
                  <span className="text-[#5FD08B] font-bold shrink-0">{m.startsIn}</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="font-heading text-sm font-extrabold text-white">
                    {m.teamA} <span className="text-[#8E8E8E] font-normal">v</span> {m.teamB}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#9E9E9E]">
                  {m.contests.length} Sample Contests · {m.players.length} Demo Players
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Sample Contest Preview Strip */}
      <section className="rounded-md border border-[#454545] bg-[#2A2A2A] overflow-hidden">
        <div className="px-4 py-2.5 bg-[#323232] border-b border-[#454545] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#F5C563]" aria-hidden="true" />
            <h2 className="font-heading text-sm font-extrabold text-white">
              Virtual Contests — {activeMatch.teamACode} v {activeMatch.teamBCode}
            </h2>
          </div>
          <span className="text-[11px] text-[#9E9E9E]">Zero entry fee · Demo points only</span>
        </div>

        <div className="p-3 grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {activeMatch.contests.map((contest) => (
            <div
              key={contest.id}
              className="p-3 rounded border border-[#404040] bg-[#242424] flex flex-col justify-between gap-2"
            >
              <div>
                <p className="text-xs font-bold text-white">{contest.title}</p>
                <p className="font-heading text-sm font-black text-[#55B985] mt-0.5 tabular-nums-strict">
                  {contest.virtualPoolLabel}
                </p>
              </div>
              <div className="pt-2 border-t border-[#363636] flex items-center justify-between text-[11px] text-[#9E9E9E]">
                <span>{contest.spotsLabel}</span>
                <span className="text-[#C7C7C7] font-semibold">{contest.formatLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Virtual 11 Squad Builder */}
      <section
        data-testid="fantasy-squad-builder"
        className="rounded-md border border-[#454545] bg-[#2A2A2A] overflow-hidden"
      >
        <div className="px-4 py-2.5 bg-[#323232] border-b border-[#454545] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#55B985]" aria-hidden="true" />
            <h2 className="font-heading text-sm font-extrabold text-white">
              Build Your Virtual 11
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAutoPick}
              data-testid="fantasy-autopick-btn"
              className="px-3 py-1.5 min-h-[38px] rounded bg-[#1E4A35] hover:bg-[#276145] border border-[#4B9868] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              Auto-Pick 11
            </button>
            <button
              type="button"
              onClick={handleResetSquad}
              className="px-3 py-1.5 min-h-[38px] rounded bg-[#262626] hover:bg-[#383838] border border-[#454545] text-[#C7C7C7] hover:text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Squad Counters */}
        <div className="px-4 py-2.5 bg-[#232323] border-b border-[#3C3C3C] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <span>
              Selected:{' '}
              <strong data-testid="fantasy-count" className="text-white tabular-nums-strict">
                {squad.count}/{squad.maxPlayers}
              </strong>
            </span>
            <span>
              Credits Left:{' '}
              <strong className="text-[#55B985] tabular-nums-strict">
                {squad.creditsLeft.toFixed(1)}
              </strong>{' '}
              <span className="text-[#8E8E8E]">/ 100.0</span>
            </span>
            <span className="text-[11px] text-[#B5B5B5] tabular-nums-strict">
              WK {squad.roleCounts.WK} · BAT {squad.roleCounts.BAT} · AR {squad.roleCounts.AR} · BOWL {squad.roleCounts.BOWL}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSaveSquad}
            data-testid="fantasy-save-btn"
            className={`px-3.5 py-1.5 rounded text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              squad.isReady
                ? 'bg-[#4B9868] hover:bg-[#398557] text-white'
                : 'bg-[#333333] text-[#9E9E9E] border border-[#454545] hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            Save Virtual Squad
          </button>
        </div>

        {feedbackError && (
          <div className="px-4 py-2 bg-[#3A2226] border-b border-[#7F3440] text-xs text-[#F5B7C1]">
            {feedbackError}
          </div>
        )}

        {/* Role Filter Bar */}
        <div className="px-3 sm:px-4 py-2 bg-[#2B2B2B] border-b border-[#3E3E3E] flex items-center gap-1.5 overflow-x-auto wazir-scroll">
          {ROLE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setRoleFilter(tab.id)}
              className={`px-3 py-1.5 min-h-[36px] rounded text-xs font-bold whitespace-nowrap cursor-pointer ${
                roleFilter === tab.id
                  ? 'bg-[#4B9868] text-white'
                  : 'bg-[#222222] text-[#B5B5B5] border border-[#3E3E3E] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Player Selection Rows */}
        <div className="divide-y divide-[#3D3D3D] max-h-[420px] overflow-y-auto wazir-scroll">
          {visiblePlayers.map((player) => {
            const isPicked = selectedIds.includes(player.id);
            const isCaptain = captainId === player.id;
            const isVice = viceCaptainId === player.id;

            return (
              <div
                key={player.id}
                className={`px-3 sm:px-4 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 transition-colors ${
                  isPicked ? 'bg-[#1F3428]' : 'bg-[#2A2A2A] hover:bg-[#323232]'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold text-[#55B985] w-9 shrink-0">
                      {player.role}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white truncate">
                      {player.name}
                    </span>
                    <span className="text-[11px] text-[#9E9E9E] shrink-0">
                      {player.teamCode}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#9E9E9E] pl-11 tabular-nums-strict">
                    Sample Pts: {player.samplePts} · Picked by {player.selectedPct}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 w-full sm:w-auto shrink-0">
                  {isPicked && (
                    <div className="flex items-center gap-1.5 mr-1">
                      <button
                        type="button"
                        onClick={() => {
                          setCaptainId(player.id);
                          if (viceCaptainId === player.id) setViceCaptainId(null);
                        }}
                        aria-label={`Set ${player.name} as Captain`}
                        className={`w-9 h-9 sm:w-8 sm:h-8 rounded text-xs font-extrabold cursor-pointer transition-colors ${
                          isCaptain
                            ? 'bg-[#F5C563] text-[#141414]'
                            : 'bg-[#222222] text-[#B5B5B5] border border-[#454545] hover:text-white'
                        }`}
                      >
                        C
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setViceCaptainId(player.id);
                          if (captainId === player.id) setCaptainId(null);
                        }}
                        aria-label={`Set ${player.name} as Vice Captain`}
                        className={`w-9 h-9 sm:w-8 sm:h-8 rounded text-xs font-extrabold cursor-pointer transition-colors ${
                          isVice
                            ? 'bg-[#A9D7F3] text-[#141414]'
                            : 'bg-[#222222] text-[#B5B5B5] border border-[#454545] hover:text-white'
                        }`}
                      >
                        VC
                      </button>
                    </div>
                  )}

                  <span className="text-xs font-mono tabular-nums font-bold text-white w-12 text-right">
                    {player.credits.toFixed(1)} Cr
                  </span>

                  <button
                    type="button"
                    onClick={() => handleTogglePlayer(player)}
                    className={`px-3.5 py-1.5 min-h-[40px] sm:min-h-[34px] rounded text-xs font-bold min-w-[78px] transition-colors cursor-pointer ${
                      isPicked
                        ? 'bg-[#45272B] hover:bg-[#5E3238] text-[#F2C2D1] border border-[#7D414A]'
                        : 'bg-[#4B9868] hover:bg-[#398557] text-white'
                    }`}
                  >
                    {isPicked ? 'Remove' : 'Add'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
