import React, { useMemo, useState } from 'react';
import { ChevronRight, Play, CalendarClock, Layers } from 'lucide-react';
import type { SportId } from '../data/sports';
import type { DemoMatch } from '../data/matches';
import { SPORT_PAGE_META } from '../data/sportPagesData';
import {
  groupMatchesBySport,
  type BetSlipSelection,
} from '../utils/platformLogic';
import { SportIcon } from './SportIcon';
import { MatchTable } from './MatchTable';

interface SportCenterViewProps {
  sportId: Exclude<SportId, 'home' | 'aviator' | 'fantasy11' | 'horse' | 'greyhound'>;
  inPlayMatches: DemoMatch[];
  upcomingMatches: DemoMatch[];
  liveOnly: boolean;
  virtualOnly: boolean;
  onToggleLive: () => void;
  onToggleVirtual: () => void;
  onResetFilters: () => void;
  onBackHome: () => void;
  selectedCellKeys: Set<string>;
  onSelectOddsCell: (selection: BetSlipSelection) => void;
  onSelectMatch: (match: DemoMatch) => void;
}

const SPORTSBOOK_FILTER_TABS: Array<{ id: 'all' | SportId; label: string }> = [
  { id: 'all', label: 'All Sports' },
  { id: 'cricket', label: 'Cricket' },
  { id: 'football', label: 'Football' },
  { id: 'tennis', label: 'Tennis' },
  { id: 'kabaddi', label: 'Kabaddi' },
  { id: 'basketball', label: 'Basketball' },
  { id: 'baseball', label: 'Baseball' },
  { id: 'table-tennis', label: 'Table Tennis' },
];

export const SportCenterView: React.FC<SportCenterViewProps> = ({
  sportId,
  inPlayMatches,
  upcomingMatches,
  liveOnly,
  virtualOnly,
  onToggleLive,
  onToggleVirtual,
  onResetFilters,
  onBackHome,
  selectedCellKeys,
  onSelectOddsCell,
  onSelectMatch,
}) => {
  const meta = SPORT_PAGE_META[sportId];
  const isSportsbook = sportId === 'sportsbook';

  const [selectedCompetition, setSelectedCompetition] = useState<string>('all');
  const [sportsbookSubSport, setSportsbookSubSport] = useState<'all' | SportId>('all');
  const [scheduleFilter, setScheduleFilter] = useState<'all' | 'in-play' | 'upcoming'>('all');

  const competitions = useMemo(() => {
    const set = new Set<string>();
    for (const m of [...inPlayMatches, ...upcomingMatches]) {
      set.add(m.competition);
    }
    return Array.from(set);
  }, [inPlayMatches, upcomingMatches]);

  const activeComp = competitions.includes(selectedCompetition) ? selectedCompetition : 'all';

  const visibleInPlay = useMemo(() => {
    return inPlayMatches.filter((m) => {
      if (isSportsbook && sportsbookSubSport !== 'all' && m.sportId !== sportsbookSubSport) {
        return false;
      }
      if (!isSportsbook && activeComp !== 'all' && m.competition !== activeComp) {
        return false;
      }
      return true;
    });
  }, [inPlayMatches, isSportsbook, sportsbookSubSport, activeComp]);

  const visibleUpcoming = useMemo(() => {
    return upcomingMatches.filter((m) => {
      if (isSportsbook && sportsbookSubSport !== 'all' && m.sportId !== sportsbookSubSport) {
        return false;
      }
      if (!isSportsbook && activeComp !== 'all' && m.competition !== activeComp) {
        return false;
      }
      return true;
    });
  }, [upcomingMatches, isSportsbook, sportsbookSubSport, activeComp]);

  const groupedInPlay = useMemo(() => groupMatchesBySport(visibleInPlay), [visibleInPlay]);
  const groupedUpcoming = useMemo(() => groupMatchesBySport(visibleUpcoming), [visibleUpcoming]);

  const totalLive = visibleInPlay.filter((m) => m.isLive).length;
  const totalFixtures = visibleInPlay.length + visibleUpcoming.length;

  const showInPlayBlock = scheduleFilter === 'all' || scheduleFilter === 'in-play';
  const showUpcomingBlock = scheduleFilter === 'all' || scheduleFilter === 'upcoming';

  const handleResetLocal = () => {
    setSelectedCompetition('all');
    setSportsbookSubSport('all');
    setScheduleFilter('all');
    onResetFilters();
  };

  return (
    <div
      data-testid={`sport-center-view-${sportId}`}
      aria-label={`${meta.title} Center View`}
      className="space-y-4"
    >
      {/* Sport Contextual Header Banner */}
      <section className="rounded-md overflow-hidden border border-[#454545] bg-[#2A2A2A]">
        <div className="bg-gradient-to-r from-[#174D35] via-[#206545] to-[#174D35] px-4 py-3.5 border-b border-[#347C59]">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-[#C7E6D5] mb-2">
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-white hover:underline cursor-pointer font-semibold"
            >
              Home
            </button>
            <ChevronRight className="w-3 h-3 text-[#7AC498]" aria-hidden="true" />
            <span className="text-white font-bold">{meta.title}</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-md bg-[#123B29] border border-[#4B9868]/70 flex items-center justify-center shrink-0">
                <SportIcon sportId={sportId} className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <h1 className="font-heading text-lg sm:text-xl font-black text-white tracking-tight truncate">
                  {meta.title}
                </h1>
                <p className="text-xs text-[#C7E6D5] mt-0.5 truncate">{meta.tagline}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#D6EFE1] shrink-0">
              <span className="tabular-nums-strict font-bold text-white">{totalLive} Live</span>
              <span aria-hidden="true" className="text-[#5FD08B]">·</span>
              <span className="tabular-nums-strict font-semibold">{totalFixtures} Sample Events</span>
            </div>
          </div>
        </div>

        {/* Toolbar: Schedule Tabs + Live/Virtual + Competition/Sport Filters */}
        <div className="px-4 py-2.5 bg-[#252525] flex flex-wrap items-center justify-between gap-2.5 border-b border-[#3A3A3A]">
          {/* Schedule Mode Segmented Buttons */}
          <div className="flex items-center gap-1 bg-[#1D1D1D] p-1 rounded border border-[#3C3C3C]">
            {(
              [
                { id: 'all', label: 'All Events' },
                { id: 'in-play', label: `In Play (${visibleInPlay.length})` },
                { id: 'upcoming', label: `Upcoming (${visibleUpcoming.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScheduleFilter(tab.id)}
                className={`px-2.5 py-1 rounded-xs text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  scheduleFilter === tab.id
                    ? 'bg-[#4B9868] text-white'
                    : 'text-[#B5B5B5] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* + Live & + Virtual Filters */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleLive}
              aria-pressed={liveOnly}
              className={`px-2.5 py-1 rounded-xs text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                liveOnly
                  ? 'bg-[#4B9868] text-white'
                  : 'bg-[#303030] text-[#C7C7C7] border border-[#454545] hover:border-[#55B985] hover:text-white'
              }`}
            >
              + Live
            </button>
            <button
              type="button"
              onClick={onToggleVirtual}
              aria-pressed={virtualOnly}
              className={`px-2.5 py-1 rounded-xs text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                virtualOnly
                  ? 'bg-[#0E7490] text-white'
                  : 'bg-[#303030] text-[#C7C7C7] border border-[#454545] hover:border-[#38BDF8] hover:text-white'
              }`}
            >
              + Virtual
            </button>
          </div>
        </div>

        {/* Sub-Filter Strip: Sport Tabs (Sportsbook) OR Competition Filters (Single Sport) */}
        <div className="px-4 py-2 bg-[#2B2B2B] flex items-center gap-1.5 overflow-x-auto wazir-scroll">
          {isSportsbook ? (
            SPORTSBOOK_FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSportsbookSubSport(tab.id)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  sportsbookSubSport === tab.id
                    ? 'bg-[#1D4D35] text-[#5FD08B] border border-[#4B9868]'
                    : 'bg-[#222222] text-[#B5B5B5] border border-[#3E3E3E] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))
          ) : (
            <>
              <button
                type="button"
                onClick={() => setSelectedCompetition('all')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  activeComp === 'all'
                    ? 'bg-[#1D4D35] text-[#5FD08B] border border-[#4B9868]'
                    : 'bg-[#222222] text-[#B5B5B5] border border-[#3E3E3E] hover:text-white'
                }`}
              >
                All Competitions
              </button>
              {competitions.map((comp) => (
                <button
                  key={comp}
                  type="button"
                  onClick={() => setSelectedCompetition(comp)}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    activeComp === comp
                      ? 'bg-[#1D4D35] text-[#5FD08B] border border-[#4B9868]'
                      : 'bg-[#222222] text-[#B5B5B5] border border-[#3E3E3E] hover:text-white'
                  }`}
                >
                  {comp}
                </button>
              ))}
            </>
          )}
        </div>
      </section>

      {/* Hint bar */}
      <div className="px-3.5 py-2 rounded bg-[#282828] border border-[#3E3E3E] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#B5B5B5]">
        <span>
          Click any <strong className="text-white">match name</strong> to open Bookmaker, Fancy &amp; extra sample markets in place.
        </span>
        <span className="text-[#8E8E8E]">Fictional sample odds only</span>
      </div>

      {/* Empty State */}
      {totalFixtures === 0 && (
        <div className="rounded-md border border-[#454545] bg-[#2A2A2A] py-10 px-4 text-center">
          <Layers className="w-6 h-6 text-[#55B985] mx-auto mb-2" aria-hidden="true" />
          <p className="text-sm font-bold text-white">No {meta.title} sample events match these filters.</p>
          <p className="text-xs text-[#9E9E9E] mt-1">
            Reset filters or clear your search query to inspect all available fixtures.
          </p>
          <button
            type="button"
            onClick={handleResetLocal}
            className="mt-4 px-4 py-2 rounded bg-[#4B9868] hover:bg-[#398557] text-white text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* IN-PLAY BOARD */}
      {showInPlayBlock && groupedInPlay.length > 0 && (
        <section
          aria-label={`${meta.title} In Play`}
          className="rounded-md overflow-hidden border border-[#454545] bg-[#2C2C2C]"
        >
          <div className="bg-[#343434] px-3.5 py-2.5 border-b border-[#454545] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Play className="w-3.5 h-3.5 text-[#55B985] fill-[#55B985]" aria-hidden="true" />
              <h2 className="font-heading text-sm font-extrabold text-white">
                {meta.title} — In Play &amp; Featured
              </h2>
              <span className="text-xs text-[#B5B5B5] tabular-nums-strict">({visibleInPlay.length})</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-center shrink-0">
              <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">1</span>
              <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">X</span>
              <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">2</span>
            </div>
          </div>

          <div>
            {groupedInPlay.map((group, idx) => (
              <div key={group.sportId} className={idx > 0 ? 'border-t border-[#454545]' : ''}>
                {isSportsbook && (
                  <div className="px-3 py-1.5 bg-[#262626] border-b border-[#3E3E3E] flex items-center gap-2">
                    <SportIcon sportId={group.sportId} className="w-3.5 h-3.5" />
                    <span className="font-heading text-xs font-bold text-[#55B985]">
                      {group.sportName}
                    </span>
                    <span className="text-[11px] text-[#9E9E9E] tabular-nums-strict">
                      ({group.items.length})
                    </span>
                  </div>
                )}
                <MatchTable
                  matches={group.items}
                  source={`${group.sportName} · In Play`}
                  selectedCellKeys={selectedCellKeys}
                  onSelectOddsCell={onSelectOddsCell}
                  onSelectMatch={onSelectMatch}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* UPCOMING BOARD */}
      {showUpcomingBlock && groupedUpcoming.length > 0 && (
        <section
          aria-label={`${meta.title} Upcoming`}
          className="rounded-md overflow-hidden border border-[#454545] bg-[#2C2C2C]"
        >
          <div className="bg-[#343434] px-3.5 py-2.5 border-b border-[#454545] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-[#55B985]" aria-hidden="true" />
              <h2 className="font-heading text-sm font-extrabold text-white">
                {meta.title} — Upcoming Schedule
              </h2>
              <span className="text-xs text-[#B5B5B5] tabular-nums-strict">({visibleUpcoming.length})</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-center shrink-0">
              <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">1</span>
              <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">X</span>
              <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">2</span>
            </div>
          </div>

          <div>
            {groupedUpcoming.map((group, idx) => (
              <div key={group.sportId} className={idx > 0 ? 'border-t border-[#454545]' : ''}>
                {isSportsbook && (
                  <div className="px-3 py-1.5 bg-[#262626] border-b border-[#3E3E3E] flex items-center gap-2">
                    <SportIcon sportId={group.sportId} className="w-3.5 h-3.5" />
                    <span className="font-heading text-xs font-bold text-[#55B985]">
                      {group.sportName}
                    </span>
                    <span className="text-[11px] text-[#9E9E9E] tabular-nums-strict">
                      ({group.items.length})
                    </span>
                  </div>
                )}
                <MatchTable
                  matches={group.items}
                  source={`${group.sportName} · Upcoming`}
                  selectedCellKeys={selectedCellKeys}
                  onSelectOddsCell={onSelectOddsCell}
                  onSelectMatch={onSelectMatch}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
