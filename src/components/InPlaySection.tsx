import React from 'react';
import { Play } from 'lucide-react';
import type { DemoMatch } from '../data/matches';
import type { SportId } from '../data/sports';
import { groupMatchesBySport, type BetSlipSelection } from '../utils/platformLogic';
import { SportIcon } from './SportIcon';
import { MatchTable } from './MatchTable';

interface InPlaySectionProps {
  matches: DemoMatch[];
  activeSport: SportId;
  liveOnly: boolean;
  virtualOnly: boolean;
  onToggleLive: () => void;
  onToggleVirtual: () => void;
  onResetFilters: () => void;
  selectedCellKeys: Set<string>;
  onSelectOddsCell: (selection: BetSlipSelection) => void;
  onSelectMatch?: (match: DemoMatch) => void;
}

export const InPlaySection: React.FC<InPlaySectionProps> = ({
  matches,
  liveOnly,
  virtualOnly,
  onToggleLive,
  onToggleVirtual,
  onResetFilters,
  selectedCellKeys,
  onSelectOddsCell,
  onSelectMatch,
}) => {
  const grouped = groupMatchesBySport(matches);

  return (
    <section
      id="in-play-section"
      aria-label="In Play Sports Schedule"
      className="rounded-md overflow-hidden border border-[#484848] bg-[#2C2C2C] shadow-md"
    >
      {/* Main In Play Green Gradient Header */}
      <div className="bg-gradient-to-r from-[#174D35] via-[#226B49] to-[#174D35] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#347C59]">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-[#4B9D6B] border border-white/25 flex items-center justify-center shrink-0 shadow-xs">
            <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-base sm:text-lg font-extrabold text-white tracking-tight">
            In Play
          </h2>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#C7E6D5]">
          <span className="font-medium">Demonstration Data</span>
          <span aria-hidden="true" className="text-[#5FD08B]">·</span>
          <span className="tabular-nums-strict font-semibold text-white">
            {matches.length} {matches.length === 1 ? 'Event' : 'Events'}
          </span>
        </div>
      </div>

      {/* Scrollable Table Wrapper for Mobile & Tablet */}
      {grouped.length === 0 ? (
        <div className="py-10 px-4 text-center bg-[#2A2A2A]">
          <p className="text-sm font-bold text-white">No demonstration events match these filters.</p>
          <p className="text-xs text-[#929292] mt-1">
            Adjust the Live/Virtual toggles, choose another sport, or clear your search query.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 px-4 py-2 rounded bg-[#4B9D6B] hover:bg-[#398557] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div>
          {grouped.map((group, groupIndex) => (
            <div key={group.sportId} className={groupIndex > 0 ? 'border-t border-[#484848]' : ''}>
              {/* Sports Category Sub-Header Bar */}
              <div className="bg-[#343434] px-3 py-2 border-b border-[#484848] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
                  <span className="w-7 h-7 rounded-md bg-[#222222] border border-[#484848] flex items-center justify-center shrink-0">
                    <SportIcon sportId={group.sportId} className="w-4 h-4" />
                  </span>
                  <h3 className="font-heading text-sm font-extrabold text-white whitespace-nowrap">
                    {group.sportName}
                  </h3>

                  {/* + Live and + Virtual filter buttons on primary category header */}
                  {groupIndex === 0 && (
                    <div className="flex items-center gap-1.5 ml-auto md:ml-2">
                      <button
                        type="button"
                        onClick={onToggleLive}
                        aria-pressed={liveOnly}
                        className={`px-2.5 py-1.5 md:py-1 min-h-[34px] md:min-h-0 rounded-xs text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                          liveOnly
                            ? 'bg-[#4B9D6B] text-white'
                            : 'bg-[#262626] text-[#C7C7C7] border border-[#484848] hover:border-[#4B9D6B] hover:text-white'
                        }`}
                      >
                        + Live
                      </button>
                      <button
                        type="button"
                        onClick={onToggleVirtual}
                        aria-pressed={virtualOnly}
                        className={`px-2.5 py-1.5 md:py-1 min-h-[34px] md:min-h-0 rounded-xs text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                          virtualOnly
                            ? 'bg-[#0E7490] text-white'
                            : 'bg-[#262626] text-[#C7C7C7] border border-[#484848] hover:border-[#38BDF8] hover:text-white'
                        }`}
                      >
                        + Virtual
                      </button>
                    </div>
                  )}
                </div>

                {/* Aligned 1 / X / 2 Column Headers (Desktop/Tablet md+) */}
                <div className="hidden md:flex items-center gap-1.5 shrink-0 text-center">
                  <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">
                    1
                  </span>
                  <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">
                    X
                  </span>
                  <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">
                    2
                  </span>
                </div>
              </div>

              {/* Dense Match Rows / Mobile Stacked Cards */}
              <MatchTable
                matches={group.items}
                source="In Play"
                selectedCellKeys={selectedCellKeys}
                onSelectOddsCell={onSelectOddsCell}
                onSelectMatch={onSelectMatch}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
